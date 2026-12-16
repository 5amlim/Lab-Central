import assert from 'node:assert/strict';
const handlers={};
globalThis.window={};
globalThis.document={addEventListener(name,fn){handlers[name]=fn},getElementById(){return null},querySelector(){return null}};
await import('../pathmd-reference.js');
const api=window.LAB_PATHMD_REFERENCE;
const byId=Object.fromEntries(api.panels.map(p=>[p.id,p]));
assert.equal(api.panels.length,11);
assert.equal(new Set(api.panels.map(p=>p.order)).size,11);
const expectedOrders={
  "resp-plus": "PCR PathMD - Respiratory Plus Panel",
  "strep-a": "PCR PathMD - Strep A Panel",
  "peds-resp": "PCR PathMD - Pediatrics Respiratory Panel",
  "resp-limited": "PCR PathMD - Limited Respiratory Panel",
  "gi-plus": "PCR PathMD - Gastrointestinal Plus Pathogen Panel (17 - with cyclospora)",
  "wound": "PCR PathMD - Comprehensive Wound Panel",
  "uti-standard": "PCR PathMD - UTI Standard",
  "uti": "PCR PathMD - Urinary Tract Pathogen Detection (UTI + STI)",
  "sti": "PCR PathMD - STI Pathogen Detection Test",
  "sti-vaginitis": "PCR PathMD - STI with Vaginitis Pathogen Detection",
  "fungal": "PCR PathMD - Fungal Panel"
};
assert.deepEqual(Object.fromEntries(api.panels.map(p=>[p.id,p.order])),expectedOrders);
const defaultMenu=api.render();
assert.equal((defaultMenu.match(/<article class="pmd-menu-card/g)||[]).length,11);
assert.equal((defaultMenu.match(/<section class="pmd-panel-target-section"/g)||[]).length,11);
assert.equal((defaultMenu.match(/data-pmd-detail="coverage" aria-expanded="false"/g)||[]).length,11);
assert.equal((defaultMenu.match(/class="pmd-full-detail pmd-coverage-details" id="[^"]+" hidden/g)||[]).length,11);

assert.equal((defaultMenu.match(/data-pmd-detail="specimen" aria-expanded="false"/g)||[]).length,11);
assert.ok(!/<details class="pmd-menu-card/.test(defaultMenu));
for(const id of ['resp-plus','peds-resp','resp-limited','strep-a']){
 const card=defaultMenu.split('data-pmd-panel-id="'+id+'">')[1].split('</article>')[0];
 const label=id==='strep-a'?'Throat swab only':'Nasopharyngeal (NP) or throat swab';
 assert.ok(card.includes('<span>'+label+'</span>'),id+' specimen summary');
 assert.ok(card.includes('Source: '+label+'.'),id+' collection details');
 assert.doesNotMatch(card,/Confirm site/);
 assert.equal(card.includes('Do not use a nasopharyngeal swab'),id==='strep-a');
}
api.searchForPathogen('nasopharyngeal');
assert.match(api.render(),/<strong>3<\/strong> of 11 panels/);
assert.doesNotMatch(api.render(),/data-pmd-panel-id="strep-a"/);
api.searchForPathogen('');

assert.equal((defaultMenu.match(/class="pmd-specimen-mini-row"/g)||[]).length,11);
assert.ok(defaultMenu.includes('class="pmd-specimen-mini-icon"'));
assert.ok(defaultMenu.includes('Nasopharyngeal (NP) or throat swab'));
assert.ok(defaultMenu.includes('Wound swab / nail clipping'));
assert.ok(!defaultMenu.includes('Site swab · White-top tube'));
assert.ok(defaultMenu.includes('<ul class="pmd-targets pmd-targets-long">'));
assert.ok(defaultMenu.includes('<ul class="pmd-targets pmd-targets-medium">'));
assert.ok(defaultMenu.includes('<ul class="pmd-targets">'));
assert.ok(defaultMenu.includes('<li class="pmd-target">'));
assert.ok(!defaultMenu.includes('<span class="pmd-target">'));

assert.equal((defaultMenu.match(/class="pmd-full-detail pmd-specimen-details" id="[^"]+" hidden/g)||[]).length,11);

// Both buttons keep their own state and control separate full-width regions.
const regions={'pmd-coverage-gi-plus':{hidden:true},'pmd-specimen-gi-plus':{hidden:true}};
document.getElementById=id=>regions[id]||null;
const toggle=(kind)=>{
 const attrs={'aria-controls':'pmd-'+kind+'-gi-plus','aria-expanded':'false'};
 return {getAttribute:k=>attrs[k],setAttribute:(k,v)=>{attrs[k]=v}};
};
const coverage=toggle('coverage'),specimen=toggle('specimen');
const activate=button=>handlers.click({target:{closest:s=>s.includes('[data-pmd-detail]')?button:null}});
activate(coverage);assert.equal(regions['pmd-coverage-gi-plus'].hidden,false);assert.equal(regions['pmd-specimen-gi-plus'].hidden,true);
activate(specimen);assert.equal(regions['pmd-specimen-gi-plus'].hidden,false);assert.equal(regions['pmd-coverage-gi-plus'].hidden,false);
activate(coverage);assert.equal(regions['pmd-coverage-gi-plus'].hidden,true);assert.equal(regions['pmd-specimen-gi-plus'].hidden,false);
document.getElementById=()=>null;
api.searchForPathogen('Cyclospora');
assert.ok(api.render().includes('data-pmd-detail="coverage" aria-expanded="true"'));
for(const p of api.panels){
 assert.ok(p.order.startsWith('PCR PathMD'));
 api.searchForPathogen(p.order);
 assert.ok(api.render().includes('<strong>1</strong> of 11 panels'),p.order);
 assert.ok(api.render().includes('data-pmd-copy="'+p.id+'"'));
}
assert.ok(byId['gi-plus'].groups.parasitic.includes('Cyclospora'));
assert.equal(byId.gi,undefined);
assert.equal(api.selectPanel('gi'),false);
assert.equal(api.panels.filter(p=>p.category==='Gastrointestinal').length,1);
assert.doesNotMatch(defaultMenu,/Gastrointestinal Pathogen Panel \(16\)/);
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
assert.doesNotMatch(markup,/Gastrointestinal Pathogen Panel \(16\)|data-pmd-preset="gi,gi-plus"/);
assert.match(markup,/data-pmd-preset="resp-plus,resp-limited" aria-pressed="true"/);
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
console.log('Verified 11 exact order-set searches, updated targets and comparison presets/selection.');

const workflow=api.procedureForPrint();
assert.match(workflow,/ATHENA<\/span> · DEFAULT/);
assert.match(workflow,/PATHMD · BACKUP/);
assert.ok(workflow.indexOf('Electronic order sets')<workflow.indexOf('Paper requisition'));
assert.match(workflow,/will not automatically match to the Athena order/);
assert.doesNotMatch(workflow,/Coming soon|Not active yet/i);
assert.doesNotMatch(defaultMenu,/Coming soon|upcoming Athena order set/i);
console.log('Verified Athena-first ordering, backup paper workflow and unmatched-result warning.');

const expectedICD={
  "resp-plus": [
    "R05.1",
    "J06.9"
  ],
  "peds-resp": [
    "R05.1",
    "J06.9"
  ],
  "resp-limited": [
    "R05.1",
    "J06.9"
  ],
  "gi-plus": [
    "R19.7",
    "R10.84"
  ],
  "strep-a": [
    "J02.9",
    "J02.8"
  ],
  "wound": [
    "L08.9",
    "L08.89"
  ],
  "fungal": [
    "B49",
    "L08.9"
  ],
  "uti": [
    "N39.0",
    "R30.0",
    "R82.9"
  ],
  "uti-standard": [
    "N39.0",
    "R30.0",
    "R82.9"
  ],
  "sti": [
    "Z20.2",
    "A64",
    "Z11.3"
  ],
  "sti-vaginitis": [
    "N89.8",
    "N76.0"
  ]
};
assert.deepEqual(Object.fromEntries(api.panels.map(p=>[p.id,p.icd10])),expectedICD);
assert.equal((defaultMenu.match(/class="pmd-suggested-icd"/g)||[]).length,11);
assert.match(defaultMenu,/Use only codes supported by the member’s documented condition/);
assert.match(defaultMenu,/Coverage is not guaranteed/);
console.log("Verified all 11 suggested ICD-10 mappings and coding disclaimer.");

for(const market of ['norcal','fl']){
 api.setLocation(market,null);
 const guide=api.procedureForPrint();
 assert.match(guide,/insulated PathMD transport bag with a cold pack/);
 assert.match(guide,/printed Athena lab slip in a separate sealed plastic bag or in the outer FedEx bag/);
 assert.doesNotMatch(guide,/Verify transport conditions/);
 assert.equal(api.regionalPacking(market).length,2);
}
for(const market of ['socal','ny',null]){
 api.setLocation(market,null);
 assert.equal(api.regionalPacking(market).length,0);
 assert.doesNotMatch(api.procedureForPrint(),/Keep the printed lab slip dry/);
}
api.setLocation('socal',null);
assert.match(api.procedureForPrint(),/Automatic local courier pickup/);
assert.doesNotMatch(api.procedureForPrint(),/Verify transport conditions|Confirm the temperature-control and packaging instructions/);
console.log('Verified NorCal and Florida packaging only; SoCal local courier unchanged.');

for(const market of ['socal','norcal','fl']){
 api.setLocation(market,null);
 const rendered=api.procedureForPrint();
 const example=rendered.match(/<div class="pmd-order-example">[\s\S]*?<\/div>/)[0];
 assert.ok(example.includes(byId['gi-plus'].order));
 assert.doesNotMatch(example,/data-pmd-copy|Copy order/);
 assert.equal((rendered.match(/class="pmd-shipping-phase"/g)||[]).length,3);
 assert.equal((rendered.match(/data-pmd-shipping-art=/g)||[]).length,market==='socal'?6:market==='norcal'?9:8);
 assert.equal(rendered.includes('data-pmd-shipping-art="cold"'),market!=='socal');
 assert.equal(rendered.includes('data-pmd-shipping-art="dry"'),market!=='socal');
 assert.equal(rendered.includes('data-pmd-shipping-art="courier"'),market==='socal');
}
console.log('Verified GI-17 example without copy button and illustrated shipping layouts for all supported markets.');
for(const market of ['socal','norcal','fl']){
 api.setLocation(market,null);
 for(const markup of [api.procedureForPrint(),api.workflowReference(market)]){
  const start=markup.indexOf('class="pmd-shipping-guide"');
  const process=markup.indexOf('Prepare the specimen',start);
  const urine=markup.indexOf('pmd-processing-urine',process);
  const genital=markup.indexOf('pmd-processing-genital',process);
  const stool=markup.indexOf('pmd-processing-stool',process);
  const label=markup.indexOf('Label the specimen container',start);
  const collect=markup.indexOf('Collect into the correct specimen container',start);
  assert.ok(start>=0&&collect>start&&process>collect&&urine>process&&genital>urine&&stool>genital&&label>stool);
  const rectal=markup.indexOf('pmd-processing-rectal',stool);
  const wound=markup.indexOf('pmd-processing-wound',rectal);
  const nail=markup.indexOf('pmd-processing-nail',wound);
  assert.ok(rectal>stool&&wound>rectal&&nail>wound&&label>nail);
  const block=markup.slice(process,markup.indexOf('</li>',rectal));
  assert.match(block,/If sending multiple specimens, prepare each separately/);
  assert.match(block,/pmd-processing-np/);
  assert.match(block,/pmd-processing-throat/);
  assert.match(block,/Not for standalone Strep A/);
  assert.match(block,/Required for standalone Strep A/);
  assert.equal((block.match(/class="pmd-specimen-badge"/g)||[]).length,8);
  const accordionSummaries=[...block.matchAll(/<details class="pmd-shipping-processing[^>]*>(<summary[^>]*>[\s\S]*?<\/summary>)/g)];
  assert.equal(accordionSummaries.length,8);
  for(const [full,summary] of accordionSummaries){
   assert.doesNotMatch(full.slice(0,full.indexOf('>')), /\sopen(?:\s|$)/);
   assert.match(summary,/pmd-processing-panel/);
   assert.match(summary,/pmd-processing-container/);
   assert.match(summary,/<\/span><span class="pmd-processing-tags pmd-processing-container-group">[\s\S]*?<\/span><\/span><span class="pmd-processing-toggle"/);
   assert.match(summary,/White-top tube|Sterile specimen cup/);
  }
  assert.equal((markup.slice(start).match(/data-pmd-shipping-art="specimen-processing"/g)||[]).length,1);
  assert.match(block,/pmd-processing-urine/);
  assert.match(block,/Collect genital swab/);
  assert.match(block,/Vaginal swab for STI with Vaginitis/);
  assert.match(block,/pmd-processing-stool/);
  assert.doesNotMatch(block,/type="radio"/);
  assert.match(block,/mix 10 times/);
  assert.match(block,/No transfer pipette is needed/);

  assert.match(block,/visible stool specimen on the tip/);
  assert.match(block,/WITH the collected stool on it/);
  assert.equal((block.match(/class="pmd-collection-step"/g)||[]).length,17);
  assert.equal((block.match(/<svg viewBox="0 0 190 118"/g)||[]).length,15);
  assert.equal((block.match(/<svg viewBox="0 0 240 155"/g)||[]).length,2);
 }
}
console.log('Verified eight specimen alternatives in one shared preparation step, with seventeen illustrated substeps across supported markets.');

for(const market of ['norcal','fl']){
 api.setLocation(market,null);
 const guide=api.procedureForPrint();
 assert.match(guide,/Collection & FedEx shipping/);
 assert.match(guide,/Prepare the FedEx package/);
 if(market==='fl'){
  assert.match(guide,/Schedule FedEx pickup/);
  assert.match(guide,/Document FedEx handoff/);
  assert.doesNotMatch(guide,/pmd-clinic-pickup-route--sf|pmd-clinic-pickup-route--pa/);
 }else{
  assert.match(guide,/STEP 06<\/span><strong>Lab Personnel \/ RN: Complete the Sendout Log/);
  assert.match(guide,/STEP 07<\/span><strong>FDC: Prepare the FedEx package/);
  assert.match(guide,/STEP 08<\/span><strong>FDC: Arrange pickup/);
  assert.match(guide,/STEP 09<\/span><strong>FDC: Verify actual pickup/);
  assert.doesNotMatch(guide,/<strong>First:<\/strong> Complete the Sendout Log/);
  assert.match(guide,/pmd-clinic-pickup-route--sf/);
  assert.match(guide,/Every day, 4:00–6:30 PM/);
  assert.match(guide,/pmd-clinic-pickup-route--pa/);
  assert.match(guide,/Group text required/);
  assert.match(guide,/Alexa Antone/);
  assert.match(guide,/Turquoise Glenn/);
  assert.match(guide,/Text the pickup location only/);
  assert.match(guide,/FDC: Verify actual pickup/);
  assert.doesNotMatch(guide,/Schedule FedEx pickup|Document FedEx handoff|package count and ready time/);
 }
 assert.doesNotMatch(guide,/Use only when FedEx shipping is the approved routing|Verify service activation|Confirm transport procedure/);
}
api.setLocation('socal',null);
assert.match(api.procedureForPrint(),/Automatic local courier pickup/);
assert.doesNotMatch(api.procedureForPrint(),/Schedule FedEx pickup|FedEx packaging reference/);
console.log('Verified Florida FedEx pickup, NorCal clinic-specific pickup, and SoCal automatic courier pickup.');
for(const [clinic,expected,excluded] of [['sf','sf','pa'],['pa','pa','sf']]){
 api.setLocation('norcal',clinic);
 const guide=api.procedureForPrint();
 assert.ok(guide.includes('pmd-clinic-pickup-route--'+expected));
 assert.ok(!guide.includes('pmd-clinic-pickup-route--'+excluded));
 assert.equal((guide.match(/class="pmd-supply-art"/g)||[]).length,3);
 const firstStep=guide.slice(guide.indexOf('data-pmd-shipping-art="collect"'),guide.indexOf('data-pmd-shipping-art="specimen-processing"'));
 assert.match(firstStep,/<details class="pmd-supply-disclosure"><summary>/);
 assert.match(firstStep,/Where to find PathMD supplies/);
 assert.doesNotMatch(firstStep,/<details class="pmd-supply-disclosure"[^>]* open/);
 assert.equal(guide.includes('Text the pickup location only'),clinic==='pa');
 assert.equal(guide.includes('scheduled PathMD pickup'),clinic==='pa');
 assert.equal(guide.includes('Sollis cell phone'),clinic==='pa');
 assert.equal(guide.includes('No additional text needed.'),clinic==='pa');
 assert.equal(guide.includes('Text for next-day pickup.'),clinic==='pa');
 assert.equal(guide.includes('Every day, 4:00–6:30 PM'),clinic==='sf');
}
console.log('Verified SF and PA pickup and supply locations respect the selected clinic.');
const pickupCards=api.norcalPickupCards();
assert.match(pickupCards,/pmd-clinic-pickup-route--sf/);
assert.match(pickupCards,/pmd-clinic-pickup-route--pa/);
assert.match(pickupCards,/Every day, 4:00–6:30 PM/);
assert.match(pickupCards,/scheduled PathMD pickup/);
assert.doesNotMatch(pickupCards,/data-nc-pickup-mode|nc-pickup-seg/);

for(const market of ['socal','norcal','fl']){
 const ref=api.workflowReference(market);
 assert.match(ref,/Order in Athena/);
 assert.match(ref,/Results will not automatically match/);
 assert.equal((ref.match(/class="pmd-suggested-icd"/g)||[]).length,11);
 assert.equal(ref.includes('Schedule FedEx pickup'),market==='fl');
 assert.equal(ref.includes('FDC: Arrange pickup'),market==='norcal');
 assert.equal(ref.includes('Automatic local courier pickup'),market==='socal');
}
assert.equal(api.workflowReference('ny'),'');
console.log('Verified workflow details share all 11 orders, codes and market-specific transport.');

api.setLocation('socal',null);
assert.match(api.procedureForPrint(),/No pickup request is needed/);
assert.match(api.workflowReference('socal'),/La Cienega has no weekend pickup; Manhattan Beach has no Sunday pickup/);
assert.doesNotMatch(api.workflowReference('socal'),/Arrange local courier pickup/);

api.setLocation('socal',null);
for(const markup of [api.procedureForPrint(),api.workflowReference('socal')]){
 assert.match(markup,/STEP 05<\/span><strong>Complete the Lab Sendout Log/);
 assert.match(markup,/STEP 06<\/span><strong>Automatic local courier pickup/);
 assert.doesNotMatch(markup,/Document transfer|pickup confirmation under the Lab Sendout Log/);
}
console.log('Verified SoCal Sendout Log precedes automatic courier pickup.');

for(const days of ['Sunday','Saturday or Sunday']){
 const notice=api.pickupClosedNotice('No pickup '+days+' (clinic closed).');
 assert.match(notice,/class="pmd-pickup-closed"/);
 assert.ok(notice.includes('No pickup: '+days));
 assert.match(notice,/<small>Clinic closed<\/small>/);
}
console.log('Verified shared closure notice formatting for both clinics.');

const previousMarkets=window.LAB_SENDOUT_MARKETS;
window.LAB_SENDOUT_MARKETS={socalPickupSchedule:()=>[['annex','La Cienega','Mon–Fri, before 5 PM. Use the designated lockbox after 6 PM (clinic closing). No pickup Saturday or Sunday (clinic closed).']]};
api.setLocation('socal',null);
const lcSchedule=api.procedureForPrint();
assert.match(lcSchedule,/Use the designated lockbox after 6 PM/);
assert.match(lcSchedule,/No pickup: Saturday or Sunday/);
assert.match(lcSchedule,/before 5 PM/);
window.LAB_SENDOUT_MARKETS=previousMarkets;
console.log('Verified La Cienega lockbox and weekend closure.');

for(const market of ['socal','norcal','fl']){
 api.setLocation(market,null);
 for(const markup of [api.procedureForPrint(),api.workflowReference(market)]){
  for(const kind of ['delivery','matching','review'])assert.match(markup,new RegExp('data-pmd-result-art="'+kind+'"'));
  assert.match(markup,/will not automatically match to the original Athena order/);
  assert.match(markup,/Review and reconcile the unmatched order/);
 }
}
console.log('Verified illustrated result delivery, chart matching and aftercare in all supported markets.');

assert.doesNotMatch(api.render(),/\$150/);
const pricingButton={dataset:{pmdTab:'rates'}};
handlers.click({target:{closest(selector){return selector.includes('[data-pmd-tab]')?pricingButton:null}}});
const pricingMarkup=api.render();
assert.match(pricingMarkup,/\$125 <small>\/ test maximum/);
assert.match(pricingMarkup,/Amounts over \$125/);
assert.match(pricingMarkup,/class="pmd-vendor-rates" open/);
assert.match(pricingMarkup,/\$125 maximum per test/);
assert.doesNotMatch(pricingMarkup,/\$150/);
assert.match(pricingMarkup,/\$450/);
console.log('Verified $125 cash-pay cap; original vendor list prices retained.');

for(const market of ['socal','norcal','fl']){
 api.setLocation(market,null);
 const result=api.procedureForPrint();
 assert.match(result,/class="pmd-result-layout"/);
 assert.equal((result.match(/class="pmd-result-stage"/g)||[]).length,3);
 assert.match(result,/Not matched<\/text>.*with order<\/text>/);
 assert.match(result,/Review &amp; reconcile/);
}
console.log('Verified balanced three-stage result layout and labeled workflow illustrations.');

const interpretation=api.procedureForPrint();
assert.match(interpretation,/class="pmd-aftercare-reference pmd-interpretation" open/);
assert.match(interpretation,/first-line/i);
assert.match(interpretation,/second-line/i);
assert.match(interpretation,/third-line \(when applicable\)/i);
assert.doesNotMatch(interpretation,/class="pmd-therapy-lines"/);
assert.match(interpretation,/Review each pathogen individually/);
assert.match(interpretation,/Decision support only, not automatic treatment orders/);
console.log('Verified visible, structured vendor report interpretation guidance.');

assert.match(api.render(),/class="pmd-downloads" open/);
for(const kind of ['guide','menu','billing'])assert.match(api.render(),new RegExp('pmd-doc-'+kind));
assert.match(api.render(),/\$125 maximum per test/);
console.log('Verified expanded reference documents with distinct PDF icons.');

for(const market of ['norcal','fl','socal']){
 api.setLocation(market,null);
 for(const markup of [api.procedureForPrint(),api.workflowReference(market)]){
  assert.equal(markup.includes('tel:+18004633339'),market==='fl');
  assert.equal(markup.includes('Call for pickup required'),market==='fl');
 }
}
console.log('Verified FedEx phone pickup requirements only in Florida; NorCal clinic-specific pickup and SoCal unchanged.');

assert.match(defaultMenu,/Nail clipping: sterile cup/);
assert.match(defaultMenu,/Place nail clippings directly into a sterile cup/);
assert.match(defaultMenu,/Do not place nail clippings in the white-top swab tube/);
for(const market of ['socal','norcal','fl']){
 api.setLocation(market,null);
 for(const markup of [api.procedureForPrint(),api.workflowReference(market)])assert.match(markup,/Place nail clippings directly into a sterile cup/);
}
console.log('Verified fungal nail clipping sterile-cup guidance across markets.');

api.searchForPathogen('Gastrointestinal');
assert.match(api.render(),/<strong>1<\/strong> of 11 panels/);
assert.match(api.render(),/Gastrointestinal Plus Pathogen Panel/);
for(const market of ['socal','norcal','fl']){
 const ref=api.workflowReference(market);
 assert.match(ref,/All 11 Athena order sets/);
 assert.doesNotMatch(ref,/Gastrointestinal Pathogen Panel \(16\)/);
}
console.log('Verified GI-16 hidden across active menus, comparison, search and workflow while GI-17 remains unchanged.');

for(const market of ['socal','norcal','fl']){
 api.setLocation(market,null);
 for(const markup of [api.procedureForPrint(),api.workflowReference(market)]){
  assert.match(markup,/Nasopharyngeal \(NP\)/);
  assert.match(markup,/Throat \(oropharyngeal\)/);
  assert.match(markup,/Not for standalone Strep A/);
  assert.match(markup,/Required for standalone Strep A/);
 }
}
console.log('Verified respiratory specimen rule across menu, collection, search, print and supported market workflows.');

// STI specimen alternatives and Dymo labeling across both guide entry points.
for(const [id,label] of [['sti','Urine or genital swab'],['sti-vaginitis','Urine or vaginal swab']]){
 const card=defaultMenu.split('data-pmd-panel-id="'+id+'">')[1].split('</article>')[0];
 assert.ok(card.includes('<span>'+label+'</span>'));
 assert.ok(card.includes('Urine is accepted for this panel.'));
 assert.match(card,/mix 10 times/);
 assert.match(card,/class="pmd-specimen-badge">Urine specimen<\/h5>/);
 assert.ok(card.includes('class="pmd-specimen-badge">'+(id==='sti'?'Genital swab':'Vaginal swab')+'</h5>'));
 assert.match(card,/Dymo label/);
 assert.ok(card.indexOf("pmd-label-instruction")>card.indexOf("pmd-collection-path"));
}
for(const market of ['socal','norcal','fl']){
 api.setLocation(market,null);
 for(const markup of [api.procedureForPrint(),api.workflowReference(market)]){
  assert.match(markup,/UTI and STI panels/);
  assert.match(markup,/Apply the patient’s Dymo label/);
  assert.match(markup,/<strong>Source:<\/strong> Write the actual source/);
  assert.doesNotMatch(markup,/Do not cover the barcode|Keep the barcode readable|following the approved kit instructions/i);
 }
}
console.log('Verified STI urine options and Dymo labeling across supported markets.');

assert.match(defaultMenu,/viewBox="0 0 240 100"[^>]*aria-label="Example specimen label: Urine"/);
assert.match(defaultMenu,/SOURCE: URINE<\/text>/);
assert.match(defaultMenu,/viewBox="0 0 180 105"[^>]*aria-label="Example specimen label: Nail clipping"/);
console.log('Verified horizontal tube source label and upright nail specimen cup.');

const giCard=defaultMenu.split('data-pmd-panel-id="gi-plus">')[1].split('</article>')[0];
assert.match(giCard,/Stool or rectal swab/);
assert.match(giCard,/Collect rectal swab/);
assert.match(giCard,/class="pmd-specimen-badge">Stool specimen<\/h5>/);
assert.match(giCard,/class="pmd-specimen-badge">Rectal swab<\/h5>/);
assert.match(giCard,/SOURCE: RECTAL SWAB/);
console.log('Verified GI-17 stool and rectal swab collection alternatives.');

for(const [id,badge] of [["wound","Wound swab"],["uti","Urine"],["uti-standard","Urine"]]){
 const card=defaultMenu.split('data-pmd-panel-id="'+id+'">')[1].split("</article>")[0];
 assert.ok(card.includes('class="pmd-specimen-badge">'+badge+"</h5>"));
}
for(const market of ["socal","norcal","fl"]){
 api.setLocation(market,null);
 for(const markup of [api.procedureForPrint(),api.workflowReference(market)]){
  assert.match(markup,/pmd-processing-wound/);
  assert.match(markup,/pmd-processing-nail/);
  assert.match(markup,/Do not place nail clippings in the white-top swab tube/);
 }
}
console.log("Verified single-source badges and wound/nail preparation across supported markets.");
