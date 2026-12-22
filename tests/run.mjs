import {routeQuestion,decide,runAgent,checkpointSummary,DEMO_SCENARIOS} from '../src/agent.js';
import {callSubnet} from '../src/subnets.js';
import assert from 'node:assert';
let n=0; const ok=(fn)=>{fn();n++};
ok(()=>assert.equal(routeQuestion('egg feed price?').arm,'poultry'));
ok(()=>assert.equal(routeQuestion('pond fish sell?').arm,'fishing'));
ok(()=>assert.equal(routeQuestion('maize crop rain?').arm,'crop'));
ok(()=>assert.equal(routeQuestion('x').steps.length,4));
ok(()=>assert.match(decide({priceNow:100,priceForecast:120,cost:70,stock:10}).action,/HOLD/));
ok(()=>assert.match(decide({priceNow:100,priceForecast:80,cost:70,stock:10}).action,/SELL now/));
ok(()=>assert.equal(decide({priceNow:100,priceForecast:101,cost:70,stock:10}).sellNowQty,5));
ok(()=>assert.throws(()=>decide({priceNow:-1,priceForecast:1,cost:1,stock:1}),/Invalid priceNow/));
for (const arm of ['poultry','fishing','crop']) {
  const r=runAgent(DEMO_SCENARIOS[arm].question);
  ok(()=>assert.equal(r.arm,arm));
  ok(()=>assert.equal(r.receipts.length,4));
  ok(()=>assert.ok(r.receipts.every(x=>x.mode==='DEMO' && /not a live/.test(x.label))));
  ok(()=>assert.equal(r.decision.sellNowQty+r.decision.keepQty,r.inputs.stock));
}
const summary=checkpointSummary(DEMO_SCENARIOS.fishing.question);
ok(()=>assert.match(summary,/Track 3/));
ok(()=>assert.match(summary,/DEMO mode.*no live subnet call claimed/));
ok(()=>assert.ok(['Zeus SN18','Desearch SN22','Cascade SN91','Chutes SN64'].every(s=>summary.includes(s))));
const r=await callSubnet('Chutes SN64',{q:'hi'});
ok(()=>assert.equal(r.mode,'DEMO'));
console.log(`bittensor tests PASS ${n}/${n}`);
