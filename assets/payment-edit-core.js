/* Corrections retain their before/after values and a required reason. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./payment-core.js'),require('./lifecycle-core.js'));else root.NLBPaymentEdit=factory(root.NLBPaymentCore,root.NLBLifecycle);})(typeof window!=='undefined'?window:globalThis,function(PC,LC){
'use strict';
const clone=x=>JSON.parse(JSON.stringify(x));
function amount(v){const s=String(v??'').trim();if(!/^(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?|\.\d{1,2})$/.test(s))throw Error('Enter a valid amount with at most two decimal places.');const n=Number(s.replace(/,/g,''));if(!(n>0)||!Number.isSafeInteger(Math.round(n*100)))throw Error('Enter a positive amount.');return PC.money(n);}
function reason(x){const s=String(x||'').trim();if(!s)throw Error('A reason for this edit is required.');return s;}
function date(x){if(!PC.validDate(x))throw Error('Enter a valid date.');return x;}
function distribute(total,alloc,minimum){
 const cells=alloc.flatMap(a=>['base','fringe'].map(k=>({id:a.lineId,k,old:Math.round(a[k]*100),min:Math.max(0,Math.round((minimum(a.lineId,k)||0)*100))})));
 const required=cells.reduce((s,x)=>s+x.min,0),available=Math.round(total*100)-required;
 if(available<0)throw Error('The amount is below amounts already recorded. Correct those records first.');
 let weights=cells.map(x=>Math.max(0,x.old-x.min));if(!weights.some(Boolean))weights=cells.map(x=>x.old);
 const split=LC.split(available/100,weights);
 const out=alloc.map(a=>({lineId:a.lineId,base:0,fringe:0}));cells.forEach((x,i)=>out.find(a=>a.lineId===x.id)[x.k]=(x.min+Math.round(split[i]*100))/100);return out;
}
function existingAllocation(b,calc,p){
 const cf=PC.ensure(b),settled=(lineId,k)=>PC.sum(cf.ledger.filter(e=>e.scheduleId===p.id&&(!p.settlementFixed||e.kind!=='refund')),e=>PC.sum(e.allocations,a=>a.lineId===lineId?a[k]:0));
 if(p.mode==='fixed')return clone(p.allocations);
 let basis=b,plan=p;if(p.cancelled||(PC.meta(b,p.lineId)||{}).closed){basis=clone(b);plan=PC.ensure(basis).schedules.find(x=>x.id===p.id);plan.cancelled=false;if(PC.meta(basis,p.lineId))PC.meta(basis,p.lineId).closed=false;}
 return PC.parts(basis,plan,calc).map(a=>({lineId:a.lineId,base:PC.money(a.base+Math.max(0,settled(a.lineId,'base'))),fringe:PC.money(a.fringe+Math.max(0,settled(a.lineId,'fringe')))}));
}
function scheduledAmount(b,calc,p){return PC.sum(existingAllocation(b,calc,p),a=>a.base+a.fringe);}
function schedule(b,calc,id,values){
 const cf=PC.ensure(b),p=cf.schedules.find(x=>x.id===id);if(!p)throw Error('Payment no longer exists.');const why=reason(values.reason),label=String(values.label||'').trim(),due=values.due?date(values.due):'',total=amount(values.amount);if(!label)throw Error('Enter a payment name.');
 const before=clone(p),oldDue=PC.date(b,p);const settled=(lineId,k)=>PC.sum(cf.ledger.filter(e=>e.scheduleId===id&&(!p.settlementFixed||e.kind!=='refund')),e=>PC.sum(e.allocations,a=>a.lineId===lineId?a[k]:0));
 let oldAlloc=existingAllocation(b,calc,p);
 if(!oldAlloc.length)throw Error('This payment has no valid budget line to edit.');const oldTotal=PC.sum(oldAlloc,a=>a.base+a.fringe),invoice=p.invoiceId?(cf.invoices||[]).find(i=>i.id===p.invoiceId):null;if(p.invoiceId&&!invoice)throw Error('The linked invoice is missing.');
 let next={...p,label};if(due!==oldDue){next.dateMode='fixed';next.due=due;if(next.journeySimple){if(next.journeyStatus==='confirmed')next.confirmedDue=due;else next.expectedDue=due;}}
 if(Math.abs(total-oldTotal)>.009){
  let alloc;const breakdown=invoice?PC.sum(Object.values(invoice.fringeBreakdown||{}),n=>Number(n)||0):0;
  if(breakdown>.009){const originalFringe=PC.sum(oldAlloc,a=>a.fringe);if(Math.abs(originalFringe-breakdown)>.009)throw Error('The invoice fringe breakdown needs review before changing this amount.');if(oldAlloc.some(a=>settled(a.lineId,'fringe')>a.fringe+.009))throw Error('Recorded fringe payments exceed the invoice allocation.');const baseTotal=PC.money(total-originalFringe);if(baseTotal<0)throw Error('The amount cannot be below the invoice fringe breakdown.');const hasBase=oldAlloc.some(a=>a.base>0),weights=oldAlloc.map(a=>({lineId:a.lineId,base:hasBase?a.base:1,fringe:0})),baseParts=distribute(baseTotal,weights,(id,k)=>k==='base'?settled(id,k):0);alloc=oldAlloc.map((a,i)=>({lineId:a.lineId,base:baseParts[i].base,fringe:a.fringe}));}
  else alloc=distribute(total,oldAlloc,settled);
  next={...next,mode:'fixed',total,allocations:alloc};delete next.percent;next.additionalCostConfirmed=true;
 }
 if(next.mode==='fixed'&&(!next.allocations.length||next.allocations.some(a=>!PC.lines(b).some(r=>r.line.id===a.lineId)||a.base<0||a.fringe<0)||Math.abs(PC.sum(next.allocations,a=>a.base+a.fringe)-next.total)>.009))throw Error('Invalid payment allocations.');
 if(invoice){invoice.total=next.total;invoice.allocations=clone(next.allocations);invoice.base=PC.sum(next.allocations,a=>a.base);invoice.fringe=PC.sum(next.allocations,a=>a.fringe);if(due!==oldDue)invoice.due=due;}
 const prior=Array.isArray(p.editHistory)?p.editHistory:[];delete before.editHistory;const after=clone(next);delete after.editHistory;next.editHistory=[...prior,{at:new Date().toISOString(),reason:why,oldAmount:oldTotal,newAmount:total,oldDate:oldDue,newDate:due,before,after}];Object.assign(p,next);return p;
}
function paid(b,id,values){
 const cf=PC.ensure(b),e=cf.ledger.find(x=>x.id===id&&x.kind==='payment');if(!e)throw Error('Recorded payment no longer exists.');const why=reason(values.reason),when=date(values.date),total=amount(values.amount),adjustments=cf.ledger.filter(x=>x.of===id);if(adjustments.some(x=>x.date<when))throw Error('Paid date cannot be later than an existing refund or correction.');
 const minimum=(lineId,k)=>-PC.sum(adjustments,x=>PC.sum(x.allocations,a=>a.lineId===lineId?a[k]:0));const alloc=distribute(total,e.allocations,minimum),before=clone(e);delete before.editHistory;const next={...e,date:when,amount:total,allocations:alloc};const after=clone(next);delete after.editHistory;next.editHistory=[...(e.editHistory||[]),{at:new Date().toISOString(),reason:why,before,after}];Object.assign(e,next);return e;
}
return {schedule,paid,scheduledAmount};
});
