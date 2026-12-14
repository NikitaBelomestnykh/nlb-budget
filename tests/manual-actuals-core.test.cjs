const { test } = require('node:test');
const assert = require('node:assert/strict');
const A = require('../assets/manual-actuals-core.js');

test('manual actual is independent of legacy paid data and does not mutate the source', () => {
  const line = { id: 'line-1', actual: '125', vendorId: 'legacy', paymentStatus: 'unpaid', raw: { actual: '125' } };
  const before = JSON.stringify(line);
  const updated = A.withActual(line, '150.25');
  assert.equal(JSON.stringify(line), before);
  assert.equal(updated.manualActualCents, 15025);
  assert.equal(updated.actual, '125');
  assert.equal(updated.paymentStatus, 'unpaid');
  assert.equal(updated.vendorId, 'legacy');
  assert.deepEqual(A.compare(updated, 20000), { budgetCents: 20000, actualCents: 15025, varianceCents: -4975 });
  assert.equal(A.actualCents(JSON.parse(JSON.stringify(updated))), 15025);
});

test('blank is not zero, and clearing an actual does not touch payment information', () => {
  assert.equal(A.actualCents({ actual: '500' }), null);
  const zero = A.withActual({ paymentStatus: 'paid' }, '0');
  assert.equal(A.actualCents(zero), 0);
  assert.equal(A.compare(zero, 500).varianceCents, -500);
  const cleared = A.withActual(zero, '');
  assert.equal(A.actualCents(cleared), null);
  assert.equal(A.compare(cleared, 500).varianceCents, null);
  assert.equal(cleared.paymentStatus, 'paid');
});

test('invalid or unsafe values never mutate a record', () => {
  for (const input of ['-1', '1.001', 'NaN', 'Infinity', '1e4', '$5', '90071992547410']) {
    const line = { id: 'l', manualActualCents: 7, paymentStatus: 'paid' };
    assert.throws(() => A.withActual(line, input));
    assert.deepEqual(line, { id: 'l', manualActualCents: 7, paymentStatus: 'paid' });
  }
});
test('accepts properly grouped and fractional currency input', () => {
  assert.equal(A.parseCents('1,250.50'),125050);assert.equal(A.parseCents('.5'),50);assert.equal(A.parseCents('0005'),500);assert.throws(()=>A.parseCents('1,25.00'));
});
