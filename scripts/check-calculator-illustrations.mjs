import assert from 'node:assert/strict';
const marketHandlers={};
const marketAvailability={
 quest:['socal','norcal','fl','ny'],labcorp:['socal','norcal','fl','ny'],
 cedars:['socal'],pathmd:['socal','norcal','fl'],cpmc:['norcal'],
 galleri:['socal','norcal','fl','ny'],wyndly:['socal','norcal','fl','ny']
};
globalThis.window={LAB_MARKET:{get:()=>null,availability:marketAvailability}};
globalThis.document={addEventListener(name,handler){(marketHandlers[name]??=[]).push(handler)},querySelector(){return null},getElementById(){return null}};
await import('../lab-calculators-guide.js');
const api=window.LAB_CALCULATORS_GUIDE;
for(const lab of ['quest','labcorp']){
 assert.ok(api.selectLab(lab));
 const topics=api.functionTopicsForPrint();
 assert.equal(topics.length,9);
 const expected=topics.reduce((n,t)=>n+t.steps.length,0);
 const html=api.functionGuide();
 const arts=[...html.matchAll(/data-calc-fn-art="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(arts.length,expected);
 assert.equal(new Set(arts).size,expected);
 assert.ok(!arts.includes('undefined'));
 assert.equal((html.match(/class="calc-fn-step-copy"/g)||[]).length,expected);
 for(const topic of topics)assert.ok(html.includes('data-calc-fn-topic="'+topic.id+'"'));
 assert.ok(html.includes(lab==='quest'?'Show STAT tests':'STAT routing info'));
 console.log('Verified '+lab+': '+expected+' distinct step illustrations across '+topics.length+' topics.');
}

// Verify the calculator selector lists every lab available in each market.
for(const market of ['socal','norcal','fl','ny']){
 for(const handler of marketHandlers['labcentral:marketchange'])handler({detail:{market}});
 const categories={reference:['quest','labcorp'],hospital:['cedars','cpmc'],molecular:['pathmd'],kits:['galleri','wyndly']};
 const expected=Object.values(categories).flat().filter(id=>marketAvailability[id].includes(market));
 const markup=api.tabs();
 const expectedGroups=Object.keys(categories).filter(key=>categories[key].some(id=>expected.includes(id)));
 assert.deepEqual(Array.from(markup.matchAll(/data-lab-category="([^"]+)"/g),m=>m[1]),expectedGroups);
 for(const group of expectedGroups){
  const block=markup.slice(markup.indexOf('data-lab-category="'+group+'"'));
  const end=block.indexOf('</div></div>');
  const ids=Array.from(block.slice(0,end).matchAll(/data-calc2-lab="([^"]+)"/g),m=>m[1]);
  assert.deepEqual(ids,categories[group].filter(id=>expected.includes(id)));
 }
 const tabs=Array.from(api.tabs().matchAll(/data-calc2-lab="([^"]+)"/g),m=>m[1]);
 assert.deepEqual(tabs,expected);
 assert.equal(api.count(),expected.length);
 for(const id of expected){
  assert.ok(api.selectLab(id));
  assert.match(api.tabs(),new RegExp('id="calc2-tab-'+id+'"[^>]*aria-selected="true"'));
 }
 for(const id of Object.keys(marketAvailability).filter(id=>!expected.includes(id)))assert.equal(api.selectLab(id),false);
}
console.log('Verified calculator/guide tabs and market restrictions for all four markets.');
