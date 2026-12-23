/* Independent, optional per-line actual costs. This module does not post payments. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NLBManualActuals = factory();
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  // Amounts are explicit total currency amounts, represented in integer cents.
  // Missing/cleared is different from a confirmed zero.
  function parseCents(value) {
    if (value === null || value === undefined || String(value).trim() === '') return null;
    const raw = String(value).trim();
    if (!/^(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?|\.\d{1,2})$/.test(raw)) throw new Error('Enter a non-negative amount with at most two decimal places.');
    const [whole, fraction = ''] = raw.replace(/,/g, '').split('.');
    const cents = Number(whole) * 100 + Number((fraction + '00').slice(0, 2));
    if (!Number.isSafeInteger(cents)) throw new Error('Amount is too large.');
    return cents;
  }

  function actualCents(line) {
    return Number.isSafeInteger(line?.manualActualCents) && line.manualActualCents >= 0
      ? line.manualActualCents : null;
  }

  function withActual(line, input) {
    if (!line || typeof line !== 'object' || Array.isArray(line)) throw new Error('A budget line is required.');
    const cents = parseCents(input);
    const next = { ...line };
    if (cents === null) delete next.manualActualCents;
    else next.manualActualCents = cents;
    return next;
  }

  function compare(line, budgetCents) {
    if (!Number.isSafeInteger(budgetCents) || budgetCents < 0) throw new Error('Invalid budget amount.');
    const actual = actualCents(line);
    return { budgetCents, actualCents: actual, varianceCents: actual === null ? null : actual - budgetCents };
  }

  // Actual includes net paid plus outstanding scheduled allocations.
  // When more payment is expected, budget is a floor. Refunds and reversals
  // carry negative allocations; partially paid schedules must supply only the unpaid remainder.
  function paymentActualCents(line, budgetCents, ledger, scheduledCents = 0) {
    if (!Number.isSafeInteger(budgetCents)) throw new Error('Invalid budget amount.');
    if (!Number.isSafeInteger(scheduledCents)) throw new Error('Invalid scheduled amount.');
    let cents = scheduledCents;
    for (const entry of ledger || []) for (const allocation of entry.allocations || []) {
      if (allocation.lineId === line.id) cents += Math.round(Number(allocation.base || 0) * 100) + Math.round(Number(allocation.fringe || 0) * 100);
    }
    return line.remainingPaymentExpected !== false ? Math.max(budgetCents,cents) : cents;
  }

  return { parseCents, actualCents, withActual, compare, paymentActualCents };
});
