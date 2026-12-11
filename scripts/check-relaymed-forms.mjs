import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const window={};
const ctx={window,document:{addEventListener(){}}};
const start=index.indexOf('window.LAB_ORDER_SETS = {');
vm.runInNewContext(index.slice(start,index.indexOf('</script><script>',start)),ctx);
vm.runInNewContext(fs.readFileSync(new URL('../poc-kit-guide.js',import.meta.url),'utf8'),ctx);
const api=window.LAB_POC_KITS;
const opts={allowsTest:()=>true,orderSets:id=>window.LAB_ORDER_SETS[id]||[]};
const expected={
 ua:['Glucose','Bilirubin','Ketone','Ketone','Specific Gravity','Blood','pH','Protein','Urobilinogen','Nitrate','Leukocytes','Color','Clarity'].map(s=>s+' *'),
 hcg:['Internal Control *','Urine HCG *'],
 strep:['Strep A *','Internal Control *'],
 sars:['Result *','Internal Control *'],
 rsv:['Rapid RSV *'],
 flu:['Flu A *','Flu B *','Internal Control *'],
 occult:['Fecal Occult *','Internal Control *'],
 hemocue:['Hemoglobin in Blood (gm/dl) *'],
 mono:['Internal Control *','Mono Spot *'],
 'drug-screen':['Amphetamine','Barbiturates','Benzodiazepines','Buprenorphine','Cocaine','Ecstasy','Marijuana','Methamphetamine','Methadone','Opiates / Morphine','Oxycodone','PCP','Propoxyphene','Tricyclic Anti-Depressants'].map(s=>s+' *'),
 glucose:['Blood Glucose (Mg/dL) *','Internal Control *'],
 febridx:['CRP (Gray) *','MxA (Red) *','Control (Blue) *','Interpretation *']
};
for(const [id,fields] of Object.entries(expected)){
 const html=api.manualEntry(id,opts);
 const result=html.slice(html.indexOf('id="rm-step-5"'),html.indexOf('id="rm-step-6"'));
 const actual=Array.from(result.matchAll(/data-rm-field="([^"]+)"/g),m=>m[1]).filter(s=>s!=='Location *');
 assert.deepEqual(actual,[...fields,'Specimen source'],id);
 assert.ok(result.includes('data-rm-test="'+id+'"'));
 assert.equal((html.match(/class="rm-menu-match"/g)||[]).length,1,id);
 for(const field of fields)assert.ok(result.includes('data-rm-field="'+field+'" data-rm-type="'+(/^(Hemoglobin in Blood|Blood Glucose|Color|Clarity)/.test(field)?'text':'dropdown')+'"'),id+' '+field);
}
for(const id of ['adeno','hiv']){
 const html=api.manualEntry(id,opts);
 assert.ok(html.includes('Test-specific screen not yet documented'),id);
 assert.ok(!html.includes('data-rm-field="Result *"'),id);
}
const overview=api.manualEntry('overview',opts);
assert.ok(overview.includes('rm-test-sidebar'));
assert.ok(overview.includes('rm-empty-state'));
assert.ok(overview.includes('Choose a test to get started'));
assert.ok(!overview.includes('aria-current="page"'));
assert.ok(!overview.includes('rm-order-drawer'));
assert.equal((overview.match(/data-relaymed-test="/g)||[]).length,14);
const selected=api.manualEntry('sars',opts);
assert.ok(selected.includes('data-relaymed-test="sars" aria-current="page"'));
assert.equal((selected.match(/aria-current="page"/g)||[]).length,1);
assert.ok(selected.includes('rm-order-pair'));
assert.ok(selected.includes('437258'));
assert.ok(!selected.includes('rm-empty-state'));
assert.ok(!overview.includes('BioFire RP2.1-EZ Panel'));
assert.ok(!Object.hasOwn(api.relaymedTests,'biofire-rp21'));
assert.ok(api.manualEntry('ua',opts).includes('two Ketone fields'));
assert.ok(overview.includes("when electronic laboratory reporting (ELR) is enabled"));
assert.equal((overview.match(/class="rm-step" id=/g)||[]).length,0);
assert.equal((selected.match(/class="rm-step" id=/g)||[]).length,7);
const ny=api.manualEntry('overview',{...opts,allowsTest:id=>!['hiv','hemocue','drug-screen','adeno'].includes(id)});
assert.ok(!ny.includes('data-relaymed-test="hemocue"'));
assert.ok(!ny.includes('href="#relaymed/drug-screen"'));
console.log('Verified twelve screenshot-based forms, exact field order and types, menu highlights, unverified fallbacks, and market restrictions.');
