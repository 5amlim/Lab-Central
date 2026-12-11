import assert from 'node:assert/strict';
globalThis.window={};
globalThis.document={addEventListener(){},querySelector(){return null},getElementById(){return null}};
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
