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
assert.equal((defaultMenu.match(/data-pmd-detail="coverage" aria-expanded="false"/g)||[]).length,12);
assert.equal((defaultMenu.match(/class="pmd-full-detail pmd-coverage-details" id="[^"]+" hidden/g)||[]).length,12);

assert.equal((defaultMenu.match(/data-pmd-detail="specimen" aria-expanded="false"/g)||[]).length,12);
assert.ok(!/<details class="pmd-menu-card/.test(defaultMenu));
assert.match(defaultMenu,/Throat swab<\/span><\/span><span class="pmd-specimen-mini-note">Confirm site/);
assert.equal((defaultMenu.match(/class="pmd-specimen-mini-row"/g)||[]).length,12);
assert.ok(defaultMenu.includes('class="pmd-specimen-mini-icon"'));
assert.ok(defaultMenu.includes('Tonsillar / oropharyngeal swab'));
assert.ok(defaultMenu.includes('Wound swab / nail clipping'));
assert.ok(!defaultMenu.includes('Site swab · White-top tube'));
assert.ok(defaultMenu.includes('<ul class="pmd-targets pmd-targets-long">'));
assert.ok(defaultMenu.includes('<ul class="pmd-targets pmd-targets-medium">'));
assert.ok(defaultMenu.includes('<ul class="pmd-targets">'));
assert.ok(defaultMenu.includes('<li class="pmd-target">'));
assert.ok(!defaultMenu.includes('<span class="pmd-target">'));

assert.equal((defaultMenu.match(/class="pmd-full-detail pmd-specimen-details" id="[^"]+" hidden/g)||[]).length,12);

// Both buttons keep their own state and control separate full-width regions.
const regions={'pmd-coverage-gi':{hidden:true},'pmd-specimen-gi':{hidden:true}};
document.getElementById=id=>regions[id]||null;
const toggle=(kind)=>{
 const attrs={'aria-controls':'pmd-'+kind+'-gi','aria-expanded':'false'};
 return {getAttribute:k=>attrs[k],setAttribute:(k,v)=>{attrs[k]=v}};
};
const coverage=toggle('coverage'),specimen=toggle('specimen');
const activate=button=>handlers.click({target:{closest:s=>s.includes('[data-pmd-detail]')?button:null}});
activate(coverage);assert.equal(regions['pmd-coverage-gi'].hidden,false);assert.equal(regions['pmd-specimen-gi'].hidden,true);
activate(specimen);assert.equal(regions['pmd-specimen-gi'].hidden,false);assert.equal(regions['pmd-coverage-gi'].hidden,false);
activate(coverage);assert.equal(regions['pmd-coverage-gi'].hidden,true);assert.equal(regions['pmd-specimen-gi'].hidden,false);
document.getElementById=()=>null;
api.searchForPathogen('Cyclospora');
assert.ok(api.render().includes('data-pmd-detail="coverage" aria-expanded="true"'));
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
click('data-pmd-preset',{pmdPreset:'resp-plus,resp-limited'});
assert.ok(api.render().includes('colspan="3"'));
assert.ok(!api.render().includes('colspan="4"'));
assert.equal((api.render().match(/data-pmd-compare="[01]"/g)||[]).length,2);
assert.ok(!api.render().includes('Panel 3'));
click('data-pmd-compare-view',{pmdCompareView:'differences'});
assert.ok(api.render().includes('data-pmd-compare-view="differences" aria-pressed="true"'));
console.log('Verified 12 exact order-set searches, updated targets and comparison presets/selection.');
