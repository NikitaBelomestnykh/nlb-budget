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

  // Budget is a forecast until the user says no further payments are expected.
  // Paid amounts include only this line's allocated ledger records; corrections
  // and refunds carry negative allocations and are included in the net.
  function paymentActualCents(line, budgetCents, ledger) {
    if (!Number.isSafeInteger(budgetCents)) throw new Error('Invalid budget amount.');
    if (line.remainingPaymentExpected !== false) return budgetCents;
    let cents = 0;
    for (const entry of ledger || []) for (const allocation of entry.allocations || []) {
      if (allocation.lineId === line.id) cents += Math.round(Number(allocation.base || 0) * 100) + Math.round(Number(allocation.fringe || 0) * 100);
    }
    return cents;
  }

  return { parseCents, actualCents, withActual, compare, paymentActualCents };
});
