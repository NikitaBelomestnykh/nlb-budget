const { test } = require('node:test');
const assert = require('node:assert/strict');
const PC = require('../assets/payment-core.js');
const SP = require('../assets/simple-payment-core.js');
const calc = { base: l => l.budget, fringe: () => 0 };
function fixture() {
  return { accounts: [{ id:'a', subAccounts:[{ id:'s', lines:[{id:'l', description:'Location', kind:'line', budget:100, actual:'0', manualActualCents:8750}]}] }],
    cashflow: { lineMeta:{l:{openingBase:0,openingFringe:0}}, schedules:[], ledger:[], funding:[], documents:[{id:'doc'}], milestones:[], phases:{}, openingCash:0,openingDate:'' } };
}
test('simple scheduling retains legacy obligations and rejects duplicate allocation', () => {
  const b=fixture(), cf=b.cashflow;
  cf.schedules.push({id:'old',label:'Legacy installment',mode:'fixed',dateMode:'fixed',due:'2026-12-15',total:60,allocations:[{lineId:'l',base:60,fringe:0}],cancelled:false,payeeId:'old-person'});
  assert.throws(()=>SP.plan(b,calc,{id:'new',lineId:'l',amount:'41',due:'2026-12-20'}), /unscheduled balance/);
  const p=SP.plan(b,calc,{id:'new',lineId:'l',amount:'40',due:'2026-12-20'});cf.schedules.push(p);
  assert.equal(p.recipientTbd,true);assert.equal(PC.events(b,calc).filter(e=>e.type==='planned payment').length,2);
  assert.equal(cf.documents[0].id,'doc');assert.equal(cf.schedules[0].payeeId,'old-person');
});
test('legacy installment can be partially paid without changing independent actuals', () => {
  const b=fixture(),cf=b.cashflow;cf.schedules.push({id:'old',label:'Legacy installment',mode:'fixed',dateMode:'fixed',due:'2026-12-15',total:100,allocations:[{lineId:'l',base:100,fringe:0}],cancelled:false,payeeId:'legacy',invoiceId:'inv'});
  const x=SP.markPaid(b,calc,{id:'posted',scheduleId:'old',amount:'40',date:'2026-12-16'});
  assert.equal(x.amount,40);assert.equal(x.payeeId,'legacy');assert.equal(PC.pending(b,cf.schedules[0],calc),60);
  assert.equal(b.accounts[0].subAccounts[0].lines[0].manualActualCents,8750);
  assert.equal(cf.schedules[0].invoiceId,'inv');assert.equal(cf.documents[0].id,'doc');
  assert.throws(()=>SP.markPaid(b,calc,{id:'posted',scheduleId:'old',amount:'1',date:'2026-12-16'}),/already recorded/);
  assert.equal(cf.ledger.length,1);
});
test('invalid dates and overpayments do not post or alter actuals', () => {
  const b=fixture(),cf=b.cashflow,p=SP.plan(b,calc,{id:'p',lineId:'l',amount:'100',due:'2026-12-15'});cf.schedules.push(p);
  for(const x of [{amount:'101',date:'2026-12-16'},{amount:'1',date:'2026-02-30'},{amount:'0',date:'2026-12-16'}]) assert.throws(()=>SP.markPaid(b,calc,{...x,id:'x',scheduleId:'p'}));
  assert.equal(cf.ledger.length,0);assert.equal(b.accounts[0].subAccounts[0].lines[0].manualActualCents,8750);
});
test('additional costs require explicit confirmation and remain separate from existing plans', () => {
  const b=fixture();b.cashflow.schedules.push({id:'old',label:'Existing',mode:'fixed',dateMode:'fixed',due:'2026-12-15',total:100,allocations:[{lineId:'l',base:100,fringe:0}],cancelled:false});
  assert.throws(()=>SP.plan(b,calc,{id:'extra',lineId:'l',amount:'20',due:'2026-12-20'}),/unscheduled balance/);
  const extra=SP.plan(b,calc,{id:'extra',lineId:'l',amount:'20',due:'2026-12-20',allowOverage:true});
  assert.equal(extra.additionalCostConfirmed,true);assert.equal(extra.allocations[0].base,20);assert.equal(b.cashflow.schedules.length,1);
});
test('a shared legacy installment keeps proportional allocations and past evidence', () => {
  const b=fixture(), cf=b.cashflow; b.accounts[0].subAccounts[0].lines.push({id:'l2',description:'Second line',kind:'line',budget:100,manualActualCents:9000});cf.lineMeta.l2={openingBase:0,openingFringe:0};
  const old={id:'shared',label:'Shared payment',mode:'fixed',dateMode:'fixed',due:'2026-12-15',total:200,allocations:[{lineId:'l',base:100,fringe:0},{lineId:'l2',base:100,fringe:0}],cancelled:false,payeeId:'legacy'};cf.schedules.push(old);
  cf.ledger.push({id:'earlier',kind:'payment',date:'2026-12-10',scheduleId:'shared',label:'Shared payment',amount:40,allocations:[{lineId:'l',base:20,fringe:0},{lineId:'l2',base:20,fringe:0}],receiptIds:['doc']});
  const paid=SP.markPaid(b,calc,{id:'later',scheduleId:'shared',amount:'60',date:'2026-12-16'});
  assert.deepEqual(paid.allocations,[{lineId:'l',base:30,fringe:0},{lineId:'l2',base:30,fringe:0}]);
  assert.equal(PC.pending(b,old,calc),100);assert.deepEqual(cf.ledger[0].receiptIds,['doc']);assert.equal(b.accounts[0].subAccounts[0].lines[1].manualActualCents,9000);
});
test('a received refund does not recreate a paid simplified installment', () => {
  const b=fixture(),cf=b.cashflow,p=SP.plan(b,calc,{id:'payment',lineId:'l',amount:'100',due:'2026-12-15'});cf.schedules.push(p);
  SP.markPaid(b,calc,{id:'paid',scheduleId:p.id,amount:'100',date:'2026-12-16'});
  PC.adjustment(b,'paid','refund',20,'2026-12-17','refund','Partial refund received');
  assert.equal(PC.pending(b,p,calc),0);assert.equal(cf.ledger.length,2);assert.equal(b.accounts[0].subAccounts[0].lines[0].manualActualCents,8750);
});
test('payment amounts accept common currency formatting', () => {
  const b=fixture();b.accounts[0].subAccounts[0].lines[0].budget=2000;
  const p=SP.plan(b,calc,{id:'p',lineId:'l',amount:'1,250.50',due:'2026-12-15'});assert.equal(p.total,1250.5);
  assert.throws(()=>SP.plan(b,calc,{id:'x',lineId:'l',amount:'1,25',due:'2026-12-15'}),/valid amount/);
});
