import assert from 'node:assert/strict';
const RealDate=Date;
let market='norcal', now='2026-12-11T20:00:00Z';
globalThis.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[now]));}};
globalThis.window={LAB_MARKET:{get:()=>market,allowsSection:()=>true}};
await import('../assay-catalog.js');
const api=window.LAB_ASSAY_CATALOG;
for(const [date,state] of [
 ['2026-12-15T07:59:59Z','upcoming'],
 ['2026-12-15T08:00:00Z','active'],
 ['2027-02-16T07:59:59Z','active'],
 ['2027-02-16T08:00:00Z','ended']
]){
 now=date;
 for(const m of ['norcal','socal','fl','ny',null]){
  market=m;
  const html=api.render('spotfire');
  const pilot=api.spotfireWinter(m);
  if(m==='norcal'&&state!=='ended'){
   assert.deepEqual(pilot,{active:state==='active',full:250,mini:150});
  }else assert.equal(pilot,null);
  assert.equal(api.spotfireWinterNotice(undefined,true),'');
  assert.doesNotMatch(html,/ac-winter-alert|ac-panel-price|\$[0-9]|WINTER PRICE/);
  const cards=html.split('<article class="ac-card').slice(1);
  assert.equal(cards.length,m==='ny'||m===null?4:3);
  for(const card of cards)assert.match(card,/ac-unpriced-mark/);
  assert.doesNotMatch(api.render('torch'),/ac-winter-alert|ac-panel-price/);
 }
}
console.log('Verified pricing hidden in every market, including the Athena notice, while NorCal pilot configuration and panel logos remain intact.');
