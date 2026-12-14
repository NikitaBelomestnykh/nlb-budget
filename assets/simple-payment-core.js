/* Simplified workflow adapter over the existing payment ledger.
   Existing schedules, allocations, documents and ledger entries stay in place. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports)
    module.exports = factory(require('./payment-core.js'), require('./lifecycle-core.js'));
  else root.NLBSimplePaymentCore = factory(root.NLBPaymentCore, root.NLBLifecycle);
})(typeof window !== 'undefined' ? window : globalThis, function (PC, LC) {
  'use strict';
  function amount(value) {
    const raw = String(value == null ? '' : value).trim();
    if (!/^(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?|\.\d{1,2})$/.test(raw)) throw Error('Enter a valid amount with at most two decimal places.');
    const n = Number(raw.replace(/,/g, ''));
    if (!Number.isSafeInteger(Math.round(n * 100)) || n <= 0) throw Error('Enter a positive amount.');
    return PC.money(n);
  }
  function plan(b, calc, options) {
    const { lineId, id } = options;
    if (!id || PC.ensure(b).schedules.some(p => p.id === id)) throw Error('Payment identifier is missing or already used.');
    const row = PC.lines(b).find(r => r.line.id === lineId);
    if (!row) throw Error('Budget line no longer exists.');
    if (!PC.validDate(options.due)) throw Error('Choose a valid due date.');
    const total = amount(options.amount);
    const available = PC.unscheduled(b, calc).find(r => r.line.id === lineId);
    const availableTotal = available ? PC.money(available.base + available.fringe) : 0;
    if (total > availableTotal + .009 && !options.allowOverage)
      throw Error('This exceeds the unscheduled balance. Review existing payments; confirm it is an additional cost if needed.');
    const expected = PC.expected(b, lineId, calc);
    const weights = availableTotal > 0 ? [available.base, available.fringe] : [expected.base, expected.fringe];
    const parts = LC.split(total, weights.some(x => x > 0) ? weights : [1, 0]);
    const label = String(options.label || row.line.description || 'Payment').trim();
    if (!label) throw Error('Enter a payment label.');
    const schedule = { id, label, mode: 'fixed', lineId, component: 'both', dateMode: 'fixed', due: options.due,
      total, allocations: [{ lineId, base: parts[0], fringe: parts[1] }], cancelled: false, recipientTbd: true,
      simplified: true, settlementFixed: true, additionalCostConfirmed: total > availableTotal + .009 };
    PC.validateSchedule(b, schedule, calc);
    return schedule;
  }
  function markPaid(b, calc, options) {
    const cf = PC.ensure(b);
    const p = cf.schedules.find(x => x.id === options.scheduleId);
    if (!p || p.cancelled) throw Error('This scheduled payment is unavailable.');
    const paid = amount(options.amount);
    const entry = PC.record(b, p, paid, options.date, calc, options.id, String(options.note || '').trim());
    // Retain existing payment routing for old records, but never require a contact.
    entry.payeeId = p.payeeId || p.vendorId || '';
    entry.receiptIds = [];
    entry.receiptSkipped = true;
    return entry;
  }
  return { plan, markPaid };
});
