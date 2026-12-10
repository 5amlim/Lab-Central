import assert from 'node:assert/strict';
const handlers={};
globalThis.window={};
globalThis.document={addEventListener(name,fn){handlers[name]=fn},getElementById(){return null},querySelector(){return null}};
await import('../pathmd-reference.js');
const api=window.LAB_PATHMD_REFERENCE;
const byId=Object.fromEntries(api.panels.map(p=>[p.id,p]));
assert.equal(api.panels.length,12);
assert.equal(new Set(api.panels.map(p=>p.order)).size,12);
const defaultMenu=api.render();
assert.equal((defaultMenu.match(/<article class="pmd-menu-card/g)||[]).length,12);
assert.equal((defaultMenu.match(/<section class="pmd-panel-target-section"/g)||[]).length,12);
assert.equal((defaultMenu.match(/<details class="pmd-specimen-details"><summary>/g)||[]).length,12);
assert.ok(!/<details class="pmd-menu-card/.test(defaultMenu));
assert.ok(!/<details class="pmd-specimen-details"[^>]*\bopen\b/.test(defaultMenu));

for(const p of api.panels){
 assert.ok(p.order.startsWith('PCR PathMD'));
 api.searchForPathogen(p.order);
 assert.ok(api.render().includes('<strong>1</strong> of 12 panels'),p.order);
 assert.ok(api.render().includes('data-pmd-copy="'+p.id+'"'));
}
assert.deepEqual(byId['gi-plus'].groups.parasitic.filter(x=>!byId.gi.groups.parasitic.includes(x)),['Cyclospora']);
assert.equal(byId['uti-standard'].groups.bacterial.length,16);
assert.ok(!byId['uti-standard'].groups.parasitic);
assert.ok(byId.uti.groups.parasitic.includes('Trichomonas vaginalis'));
assert.equal(byId.wound.groups.resistance.length,19);
assert.ok(byId.wound.groups.viral.includes('Varicella Zoster Virus (VZV)'));
assert.equal(Object.entries(byId.wound.groups).filter(([k])=>k!=='resistance').flatMap(([,v])=>v).length,25);
assert.ok(!byId.wound.groups.bacterial.includes('Chlamydia trachomatis'));
function click(attr,dataset){handlers.click({target:{closest(sel){return sel.includes(attr)?{dataset}:null}}})}
click('data-pmd-tab',{pmdTab:'compare'});
let markup=api.render();
assert.ok(markup.includes('pmd-compare-table'));
assert.match(markup,/Cyclospora<\/th><td><span class="pmd-not-listed"[^>]*>–<\/span><\/td><td><span class="pmd-covered"/);
click('data-pmd-preset',{pmdPreset:'uti-standard,uti'});
markup=api.render();
assert.match(markup,/Chlamydia trachomatis<\/th><td><span class="pmd-not-listed"[^>]*>–<\/span><\/td><td><span class="pmd-covered"/);
click('data-pmd-preset',{pmdPreset:'resp-plus,peds-resp,resp-limited'});
assert.ok(api.render().includes('colspan="4"'));
handlers.change({target:{closest(){return {dataset:{pmdCompare:'2'},value:''}}}});
assert.ok(api.render().includes('colspan="3"'));
console.log('Verified 12 exact order-set searches, updated targets and comparison presets/selection.');
