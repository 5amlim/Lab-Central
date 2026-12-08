/* Kit-specific POC references. Athena display names come from LAB_ORDER_SETS. */
(function(){
'use strict';
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const quidel='https://www.quidelortho.com/us/en/products/quickvue-rapid-lateral-flow-tests/quickvue-';
const docs='https://techdocs.quidelortho.com/tdhome?culture=en-us';
const kits={
 flu:{
  title:'Influenza A+B',name:'QuickVue Influenza A+B',ref:'20183',icon:'test-tube-2',
  specimen:'Nasal or nasopharyngeal swab',read:'10 minutes',storage:'15–30 °C',target:'Influenza A and B antigen, reported separately',
  insert:'https://maxanim.com/content/quidel/quickvue-influenzaa-b-test-package-insert.pdf',product:quidel+'influenza-a-b-test',
  relay:'Influenza A/B w/ IQC',
  run:[
   ['Collect and prepare','Use the swab and specimen type approved for the kit. Use the swab procedure for swabs. The insert lists separate instructions for nasal wash and aspirate specimens.'],
   ['Extract the swab','Use the kit reagent tube. Rotate and press the swab against the tube at least three times, let it extract for one minute, then express liquid while withdrawing the swab.'],
   ['Develop and read','Place the strip arrows-down. Leave it undisturbed and read at 10 minutes. The linked insert specifies that later readings should not be used.']
  ],
  results:[['Influenza A detected','A pink-to-red line above the blue control line, with arrows pointing down.'],['Influenza B detected','A pink-to-red line below the blue control line. If both test lines are present with a valid control, record both targets as detected.'],['Neither detected','The blue control line is the only line. A negative antigen result is presumptive.'],['Invalid','The control line is absent or the background prevents interpretation. Follow the insert’s repeat procedure using a new specimen and test strip.']],
  qc:'Run the kit’s positive and negative control swabs using the nasal-swab procedure. Check both A and B patterns as specified in the controls labeling.',
  entry:'Enter Flu A and Flu B separately. Complete Internal Control and record the actual specimen source in the mapped field.'
 },
 rsv:{
  title:'RSV',name:'QuickVue RSV',ref:'20193',icon:'test-tube-2',
  specimen:'Nasopharyngeal swab',read:'15 minutes',storage:'15–30 °C',target:'RSV antigen in symptomatic pediatric patients 18 years or younger',
  insert:'https://eadn-wc02-8525791.nxedge.io/cdn/media/d3/f8/40/1774532685/QuickVue_RSV_Rapid_Test_Kit_Box_of_20_1297f60d-e342-4908-aa44-7e0e38849082_Instructions.pdf',
  product:quidel+'rsv-test',
  run:[
   ['Verify eligibility','Confirm the pediatric indication and the ordered specimen source. The insert lists separate instructions for nasopharyngeal aspirate and wash specimens.'],
   ['Extract an NP swab','Fill the extraction tube to its marked line. Rotate the swab while compressing the tube at least five times. Leave it in the reagent for 1–2 minutes, then squeeze out the liquid as the swab is removed.'],
   ['Develop and read','Insert the strip arrows-down and leave it in the tube for 15 minutes. Use that read point and the linked insert’s interpretation criteria.']
  ],
  results:[['Detected','Pink-to-red test line with a blue control line.'],['Not detected','Blue control line only. Discuss any need for follow-up testing through the site workflow.'],['Invalid','Blue control absent, or background prevents reading. Repeat using the kit instructions.']],
  qc:'Use the manufacturer’s positive and negative RSV control material and control procedure.',
  entry:'Choose the clinic’s mapped RSV manual test and use the actual specimen source. The Athena order shown is the nasopharyngeal entry.'
 },
 strep:{
  title:'Strep A',name:'QuickVue Dipstick Strep A',ref:'20108',icon:'test-tube-2',
  specimen:'Throat swab',read:'5 minutes',storage:'15–30 °C',target:'Group A streptococcal antigen',
  insert:'https://maxanim.com/content/quidel/quickvue-dipstick-strep-a-package-insert.pdf',product:quidel+'dipstick-strep-a-test',
  notice:['FDA recall Z-2169-2026','Check REF 20108 stock for lots 225788, 228322, and 233274 and follow the manufacturer’s correction and your site’s lot disposition.','https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfRES/res.cfm?ID=219550'],
  run:[
   ['Collect a throat swab','Sample the tonsillar areas and posterior pharynx using the approved swab. Avoid touching other oral surfaces.'],
   ['Extract','Combine three drops each of reagents A and B in the tube for this dipstick model. Check the reagent color against the insert, extract for one minute, and express the swab before removing it.'],
   ['Develop and read','Place the dipstick arrows-down and read at five minutes under good lighting. Use the matching insert if your site stocks another QuickVue Strep A format.']
  ],
  results:[['Detected','Pink test line with a blue control line.'],['Not detected','Blue control line only. Follow the clinic’s backup testing pathway where indicated.'],['Invalid','The blue control is absent or the background prevents reading. Repeat per the site SOP and kit insert.']],
  qc:'Run the kit’s positive and negative controls with the matching extraction reagents. The insert describes the reagent mixture color, control line, and cleared background checks.',
  entry:'Use the mapped Strep A manual test and enter the actual throat-swab result and internal control when prompted.'
 },
 sars:{
  title:'SARS-CoV-2 antigen',name:'QuickVue SARS Antigen',ref:'20387',icon:'test-tube-2',
  specimen:'Direct anterior nasal swab',read:'10–15 minutes',storage:'15–30 °C',target:'SARS-CoV-2 nucleocapsid antigen',
  insert:'https://www.fda.gov/media/144668/download',product:quidel+'sars-antigen-test',
  authorizationReference:'https://www.fda.gov/medical-devices/covid-19-emergency-use-authorizations-medical-devices/in-vitro-diagnostics-euas-antigen-diagnostic-tests-sars-cov-2',
  run:[
   ['Verify the kit and specimen','Use the approved anterior nasal swab for REF 20387. The Athena order’s broader specimen wording does not change the kit’s collection requirements.'],
   ['Extract','Dissolve the tube reagent using the supplied solution. Place and rotate the swab against the tube, extract for one minute, and express the swab while removing it.'],
   ['Develop and read','Insert the strip arrows-down. At 10 minutes remove and read it within the 10–15 minute window.']
  ],
  results:[['Detected','A pink test line with the blue procedural control, within the valid read window.'],['Not detected','Blue control line only. Follow the kit’s current serial-testing instructions and clinic pathway.'],['Invalid','No blue control, or background prevents interpretation. Resolve and repeat per the insert.']],
  qc:'Use the kit-specific positive and negative control swabs. Document the procedural control and complete new-lot or shipment controls per the site SOP.',
  entry:'Select the mapped professional SARS-CoV-2 antigen manual test and document the actual anterior nasal specimen source.'
 },
 adeno:{
  title:'Adenoviral conjunctivitis',name:'QuickVue Adenoviral Conjunctivitis',ref:'20324',icon:'scan',
  specimen:'Tear fluid from palpebral conjunctiva',read:'At least 10 minutes',storage:'Verify storage on kit label',target:'Adenovirus antigen in tear fluid',
  insert:'https://s3.amazonaws.com/cdn.bernell.com/downloads/QVTK10_PackageInsert.pdf',product:quidel+'adenoviral-conjunctivitis-test',
  run:[
   ['Prepare the collector','Identify the supplied fleece collector, cassette, and buffer. Follow the insert’s wait interval after any topical eye medication.'],
   ['Collect and assemble','Sample the palpebral conjunctiva with the kit fleece. Confirm adequate saturation, then seat the collector in the cassette. Follow the insert’s illustrations for sampling and assembly.'],
   ['Develop and read','Immerse only the absorbent tip in buffer for at least 20 seconds and lay the capped cassette flat. Interpret once 10 minutes have elapsed and the background is clear. Follow the insert’s additional development and repeat steps when indicated.']
  ],
  results:[['Detected','Red test line with a blue control line. The insert addresses faint, incomplete, or uneven red lines.'],['Not detected','Blue control line only after the insert’s specified development and background checks.'],['Invalid','The blue line is absent. Follow the kit-specific re-immersion and repeat instructions. Hold the patient result until resolved.']],
  qc:'Use the kit-specific external controls. The Quidel insert recommends checks for new lots, new shipments, and newly trained operators before patient testing.',
  entry:'Confirm the authorized Athena order and Relaymed mapping with the lab supervisor before entering a patient result.'
 },
 mono:{
  title:'Mononucleosis',name:'McKesson Consult Mono',ref:'5012',icon:'droplet',
  specimen:'Whole blood for routine clinic testing',read:'8 minutes',storage:'Verify storage on kit label',target:'Heterophile antibodies',
  insert:'https://imgcdn.mckesson.com/CumulusWeb/Click_and_learn/Consult_MFR_5012_CLSI_Procedure_2022.pdf',
  insertLabel:'Open instruction pamphlet (PDF)',product:'https://mms.mckesson.com/product/951314/McKesson-Brand-5012',
  run:[
   ['Prepare the cassette','Use the site-approved whole-blood workflow and the red-line 25 µL pipette for patient specimens.'],
   ['Add specimen and developer','Apply the measured whole blood and 2–3 drops of developer per the procedure card.'],
   ['Read the cassette','Read at eight minutes and do not interpret after 15 minutes. Use the dedicated Mono guide for illustrated steps and QC.']
  ],
  results:[['Reactive','Test line present with a valid control.'],['Nonreactive','Control line only. Interpret through the clinic’s approved pathway.'],['Invalid','Control line absent. Repeat per the kit procedure.']],
  qc:'Use the black-line 10 µL pipette with the included liquid controls as directed by the McKesson procedure.',
  entry:'Use the clinic’s mapped heterophile antibody manual test and document the actual whole-blood specimen source.',
  guide:'mono'
 }
};
const external=(href,label,extra='')=>'<a class="poc-action '+extra+'" href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
const rows=items=>'<dl class="poc-guide-rows">'+items.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>';
const steps=items=>'<ol class="poc-guide-steps">'+items.map(([label,value])=>'<li><strong>'+esc(label)+'</strong><p>'+esc(value)+'</p></li>').join('')+'</ol>';
function ordersMarkup(orders){
 if(!orders.length)return '<p>No verified Athena order is listed for this test. Confirm the approved entry with the lab team.</p>';
 const groups=[['poc','Point Of Care Tests'],['set','Order Sets']];
 return '<div class="athena-order-groups poc-athena-order-groups">'+groups.map(([kind,label])=>{
  const entries=orders.filter(order=>(order.kind||'set')===kind);
  if(!entries.length)return '';
  return '<section class="athena-order-group" aria-label="'+esc(label)+'"><h3 class="athena-order-group-title">'+esc(label)+' <span>('+entries.length+')</span></h3><div class="athena-order-rows">'+entries.map(order=>'<div class="athena-order-row"><span class="athena-order-name">'+esc(order.name)+'</span>'+(order.code?'<small>Athena order code: '+esc(order.code)+'</small>':'')+(order.note?'<small>'+esc(order.note)+'</small>':'')+'</div>').join('')+'</div></section>';
 }).join('')+'</div>';
}
const figures=[
 ['dashboard','Open Dashboard','Relaymed navigation with Dashboard selected'],
 ['manual-tests','Find Manual Tests','Manual Tests card before a patient ID is entered'],
 ['patient-id','Enter a patient ID','Manual Tests card with the demonstration ID 000000 and Enter results enabled'],
 ['flu-entry','Review the flu example','Influenza A/B w/ IQC form showing the separate Flu A and Flu B fields, Internal Control, Specimen source, and Send']
];
function relaymedGuide(instructions,images) {
 const figure=([file,caption,alt])=>'<figure><a href="assets/relaymed-manual/'+file+'.webp" target="_blank" rel="noopener"><img src="assets/relaymed-manual/'+file+'.webp" alt="'+esc(alt)+'"></a><figcaption>'+esc(caption)+'</figcaption></figure>';
 const body='<div class="poc-relay-body"><div class="poc-relay-steps">'+instructions.map(([heading,copy],i)=>{
  const examples=images[i]||[];
  return '<article class="poc-relay-step"><div class="poc-relay-step-heading"><span class="poc-relay-step-no" aria-hidden="true">'+(i+1)+'</span><div><h3>'+esc(heading)+'</h3><p>'+esc(copy)+'</p></div></div>'+
   (examples.length?'<div class="poc-relay-figures'+(examples.some(([file])=>file==='flu-entry')?' poc-relay-result-example':'')+'">'+examples.map(figure).join('')+'</div>':'')+'</article>';
 }).join('')+'</div><div class="poc-action-row">'+external('https://portal.myrelaymed.com/','Open my.relaymed')+external('https://relaymed.com/features/manual-test-entry/','Relaymed manual entry reference')+'</div></div>';
 return '<section class="poc-guide-card poc-relay poc-relay-standalone"><header class="poc-relay-header">'+pocBrand('relaymed')+'<h2>Enter results</h2><p>Dashboard → Manual Tests</p></header>'+body+'</section>';
}
const relaymedTests = {
 ...Object.fromEntries(Object.entries(kits).map(([id,kit])=>[id,{
  name:kit.name, entry:(kit.relay?'In Relaymed, use '+kit.relay+' if it matches your clinic’s approved mapping. ':'')+kit.entry, guide:id==='mono'?'#mono/patient-testing':'#poc/'+id
 }])),
 'drug-screen':{
  name:'McKesson 14-panel drug screen', guide:'#drug-screen/patient-testing',
  entry:'Match each result to its analyte abbreviation in the clinic’s mapped drug screen. Review the panel against the original read before sending.'
 },
 hiv:{
  name:'Abbott Determine HIV Ag/Ab', guide:'#hiv/patient-testing',
  entry:'Use the site’s approved HIV Ag/Ab mapping. Verify the observed antigen, antibody and control findings against the approved reporting workflow, including any required notification and follow-up.'
 },
 febridx:{
  name:'FebriDx', guide:'#febridx/patient-testing',
  entry:'Use the site’s mapped FebriDx test. Verify the observed MxA and CRP findings and procedural control against the fields configured for your clinic.'
 },
 hemocue:{
  name:'HemoCue Hb 201+', guide:'#hemocue/patient-testing',
  entry:'Select the mapped hemoglobin test and copy the verified numeric value and units as displayed on the analyzer. If the units differ, check with the lab team before sending.'
 }
};
function relaymedShortcut(test){
 return '<div class="poc-kit-page poc-action-row relaymed-guide-shortcut"><a class="poc-action" href="#relaymed/'+esc(test)+'">Open Relaymed Manual Entry</a></div>';
}
function manualEntry(tab,{allowsTest,orderSets}){
 const available=Object.entries(relaymedTests).filter(([id])=>allowsTest(id));
 const test=available.find(([id])=>id===tab)?.[1];
 const ordersFor=id=>Object.hasOwn(kits,id)?orderSets('poc').filter(order=>order.kit===id):orderSets(id);
 const orderCard=id=>'<div class="relaymed-athena-orders"><div class="poc-branded-title">'+pocBrand('athena')+'<h3>Athena orders</h3></div>'+ordersMarkup(ordersFor(id))+'</div>';
 const guidance=test?'<section class="poc-guide-card relaymed-test-note"><h2>'+esc(test.name)+'</h2><p>'+esc(test.entry)+'</p>'+orderCard(tab)+'<a class="poc-action" href="'+test.guide+'">Open test guide</a></section>':'';
 const orderDirectory=!test?'<section class="poc-guide-card relaymed-order-directory"><div class="poc-branded-title">'+pocBrand('athena')+'<h2>Athena orders by test</h2></div><div class="relaymed-order-grid">'+available.map(([id,details])=>'<article><h3>'+esc(details.name)+'</h3>'+ordersMarkup(ordersFor(id))+'</article>').join('')+'</div></section>':'';
 const instructions=[
  ['Verify the patient and order','Use two patient identifiers and confirm the Athena order. Open the Relaymed Dashboard and find Manual Tests.'],
  ['Open the patient’s entry form','Enter the Patient ID, select Enter results and confirm the patient match. If the patient or order is missing, verify the ID and site before sending anything.'],
  ['Enter the observed result','Confirm location, operator and test date and time. Choose the clinic’s approved test mapping. Enter the observed result and complete any required control, specimen or unit fields. If the mapping is missing, check with the lab team.'],
  ['Send once and verify in Athena','Review the patient, test and result, then select Send. Verify that the result posted to the intended Athena order. If it is missing or incorrect, check the Relaymed status and follow the clinic’s correction process before re-entering.']
 ];
 return '<div class="poc-kit-page relaymed-manual-page"><button type="button" class="back-link" data-go="home">‹ &nbsp;Back to all references</button>'+
  '<h1 class="page-h1">Relaymed Manual Entry</h1>'+
  '<div class="relaymed-test-filter"><span id="relaymed-test-label">Choose a test</span><details class="relaymed-test-picker"><summary id="relaymed-test" aria-labelledby="relaymed-test-label relaymed-test-value"'+(!test?' data-selection-prompt':'')+'><span id="relaymed-test-value">'+esc(test?.name||'All tests')+'</span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="relaymed-test-options" aria-label="Available tests">'+
  [['overview',{name:'All tests'}],...available].map(([id,details])=>'<button type="button" data-relaymed-test="'+esc(id)+'" aria-pressed="'+(id===(test?tab:'overview'))+'">'+esc(details.name)+(id===(test?tab:'overview')?'<span aria-hidden="true">✓</span>':'')+'</button>').join('')+
  '</div></details></div>'+guidance+relaymedGuide(instructions,[[figures[0]],figures.slice(1,3),tab==='flu'?[figures[3]]:[]])+orderDirectory+
  '</div>';
}
const procedureCards={
  "flu": {
    "url": "https://www.vitalitymedical.com/pub/pdf/assets-1/instructions-quickvue-influenza-a-b-test.pdf",
    "label": "Manufacturer illustrated procedure card"
  },
  "rsv": {
    "url": "https://www.jantdx.com/wp-content/uploads/2022/11/QuickVue-RSV-Quick-Reference-Instructions.pdf",
    "label": "Manufacturer quick reference instructions"
  },
  "strep": {
    "url": "https://maxanim.com/content/quidel/quickvue-dipstick-strep-a-brochure.pdf#page=2",
    "label": "Manufacturer illustrated procedure (brochure, page 2)",
    "note": "The exact enclosed procedure card has not been verified online. This is the manufacturer's illustrated procedure for REF 20108, reproduced in its product brochure."
  },
  "sars": {
    "url": "https://www.fda.gov/media/144668/download#page=19",
    "label": "Manufacturer quick reference instructions (FDA PDF, page 19)",
    "note": "The FDA-hosted document opens at the quick reference card on page 19; use the current kit labeling to verify applicability."
  },
  "adeno": {
    "url": "https://s3.amazonaws.com/cdn.bernell.com/downloads/QVTK10_QuickReferenceInstructions.pdf",
    "label": "Manufacturer quick reference instructions"
  },
  "mono": {
    "url": "https://static.webareacontrol.com/CommonFile/mononucleosis-cassette-test-procedure-1677639286778.pdf",
    "label": "Manufacturer REF 5012 illustrated procedure card"
  }
};
function pamphletMarkup(kit){
 const key=Object.keys(kits).find(key=>kits[key]===kit);
 const card=procedureCards[key];
 if(!card)return '';
 const pageCounts={flu:1,rsv:2,strep:1,sars:4,adeno:2,mono:2};
 const count=pageCounts[key];
 const previews=Array.from({length:count},(_,i)=>{
  const path='assets/poc-pamphlets/'+key+'-'+(i+1)+'.png';
  return '<figure class="poc-pamphlet-page"><a href="'+path+'" target="_blank" rel="noopener noreferrer" aria-label="Enlarge '+esc(kit.name)+' procedure card, page '+(i+1)+'"><img src="'+path+'" loading="lazy" decoding="async" alt="'+esc(kit.name)+' illustrated procedure card, page '+(i+1)+'"></a><figcaption><span>Page '+(i+1)+' of '+count+'</span><a href="'+path+'" target="_blank" rel="noopener noreferrer">Enlarge ↗</a></figcaption></figure>';
 }).join('');
 return '<details class="poc-guide-card poc-pamphlet" data-poc-pamphlet><summary>'+
  '<span class="poc-pamphlet-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/></svg></span>'+
  '<span class="poc-pamphlet-copy"><strong>Illustrated procedure card</strong><small>'+esc(card.label)+'</small></span>'+
  '<svg class="poc-pamphlet-chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>'+
  '<div class="poc-pamphlet-body"><div class="poc-pamphlet-toolbar"><span>REF '+esc(kit.ref)+' · '+esc(kit.name)+'</span>'+external(card.url,'Open illustrated card ↗')+external(kit.insert,'Full manufacturer instructions ↗')+'</div>'+
  '<div class="poc-pamphlet-pages">'+previews+'</div>'+
  '<p class="poc-pamphlet-note">'+(card.note?esc(card.note)+' ':'')+'Preview from the linked source document. Confirm the card matches the kit REF and current revision; use the complete manufacturer instructions for QC, limitations and full procedures.</p></div></details>';
}
// Local page images avoid cross-origin PDF viewer restrictions.
document.addEventListener('error',event=>{
 const image=event.target;
 if(!image.matches?.('.poc-pamphlet-page img'))return;
 const page=image.closest('.poc-pamphlet-page');
 if(!page)return;
 page.classList.add('is-unavailable');
 image.parentElement.hidden=true;
 const message=document.createElement('p');
 message.className='poc-pamphlet-load-error';
 message.textContent='Preview could not load. Use Open illustrated card above to view the source document.';
 page.prepend(message);
},true);
function kitMarkup(id,kit,orders){
 return '<article class="poc-kit-detail" aria-label="'+esc(kit.name)+'"><div class="poc-kit-header"><div class="poc-kit-heading-copy">'+pocBrand(kit.name.startsWith('McKesson')?'mckesson':'quidel')+'<'+(id==='mono'?'h1':'h2')+' class="page-h1">'+esc(kit.name)+'</'+(id==='mono'?'h1':'h2')+'><p>REF '+esc(kit.ref)+' · '+esc(kit.target)+'</p></div><div class="poc-action-row">'+external(kit.product,'Manufacturer reference')+'</div></div>'+
  '<div class="poc-kit-facts">'+rows([['Specimen',kit.specimen],['Read time',kit.read],['Kit storage',kit.storage]])+'</div>'+
  (kit.notice?'<aside class="poc-kit-notice"><strong>'+esc(kit.notice[0])+'</strong><p>'+esc(kit.notice[1])+'</p>'+external(kit.notice[2],'FDA reference')+'</aside>':'')+
  pamphletMarkup(kit)+
  '<div class="poc-kit-columns"><section class="poc-guide-card"><h3>Run the test</h3>'+steps(kit.run)+'</section><section class="poc-guide-card"><h3>Read the result</h3>'+rows(kit.results)+'</section>'+
  '<section class="poc-guide-card"><h3>Quality control</h3>'+steps([
   ['Before testing','Confirm the kit, lot, expiry, package integrity, and approved specimen. Run positive and negative controls for new lots and shipments per the approved SOP and insert.'],
   ['Kit-specific controls',kit.qc],
   ['Document and resolve','Record lot, expiry, control results, date, operator and corrective action in the approved QC log. Hold patient testing if controls fail and resolve the issue before reporting.']
  ])+'</section><section class="poc-guide-card"><h3>Athena orders</h3>'+ordersMarkup(orders)+(kit.guide?'<a class="poc-action" href="#'+kit.guide+'">Open detailed Mono guide</a>':'')+'</section></div>'+
  '<details class="poc-guide-card"><summary><strong>Troubleshooting</strong></summary><div class="poc-relay-body">'+steps([
   ['Missing control or unreadable background','Hold the result. Check storage, expiry, extraction, volumes and timing against the kit insert before repeating.'],
   ['Faint or ambiguous line','Read in the approved window with adequate light. Use the insert’s valid control and line criteria. Escalate an ambiguous reading rather than entering an assumed result.'],
   ['Result missing in Athena','Verify the patient ID, encounter order and test mapping in Relaymed. Check the result status before sending another entry.']
  ])+'</div></details>'+relaymedShortcut(id)+
  '<p class="poc-reference-links">'+external(docs,'QuidelOrtho document library')+(kit.authorizationReference?' '+external(kit.authorizationReference,'FDA EUA reference'):'')+'</p></article>';
}
const pocBrandUrls={quidel:'https://upload.wikimedia.org/wikipedia/commons/2/27/QuidelOrtho_logo.svg',mckesson:'https://upload.wikimedia.org/wikipedia/commons/d/d9/McKesson_logo.svg',relaymed:'https://relaymed.com/wp-content/uploads/2024/02/Relaymed_Master-Icon.png',athena:'assets/lab-logos/athenahealth.webp'};
function pocBrand(id,fallback=''){
 const src=pocBrandUrls[id];if(!src)return fallback;
 return '<span class="poc-brand-image poc-brand-'+id+'"><img src="'+esc(src)+'" alt="" referrerpolicy="no-referrer" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>'+fallback+'</span></span>';
}
function render(tab,{orders,icon,favorite}){
 const allowed=id=>window.LAB_MARKET?.allowsSection?.(id)!==false;
 if(!allowed(tab))tab='overview';
 const kit=Object.hasOwn(kits,tab)?kits[tab]:null;
 const quickVueKits=Object.entries(kits).filter(([id])=>id!=='mono'&&allowed(id));
 const quickVueOrders=orders.filter(order=>order.kit!=='mono'&&allowed(order.kit));
 const chevron='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
 const utility=(id,label,caption,glyph)=>'<a class="poc-utility" href="'+(id==='relaymed'?'#relaymed':'#poc/'+id)+'"'+(tab===id?' aria-current="page"':'')+'><span class="poc-utility-icon" aria-hidden="true">'+pocBrand(id==='relaymed'?'relaymed':'athena',icon(glyph))+'</span><span><strong>'+esc(label)+'</strong><small>'+esc(caption)+'</small></span>'+chevron+'</a>';
 const nav='<section class="poc-selector-section" aria-labelledby="poc-selector-heading"><div class="poc-section-heading"><h2 id="poc-selector-heading">Select a test</h2><span>'+quickVueKits.length+' tests</span></div><nav class="poc-kit-selector" aria-label="Choose a QuickVue test">'+quickVueKits.map(([id,k])=>
  '<button type="button" data-gotab="'+id+'"'+(kit===k?' aria-current="page"':'')+'><span class="poc-kit-symbol" aria-hidden="true">'+icon(k.icon)+'</span><span class="poc-kit-choice-copy"><strong>'+esc(k.title)+'</strong><small>'+esc(k.specimen)+'</small></span><span class="poc-kit-chevron">'+chevron+'</span></button>'
 ).join('')+'</nav></section>';
 const emptyState='<section class="qv-empty-panel poc-kit-prompt" aria-label="Test guide preview">'+
  '<header class="qv-empty-header"><span>Test guide</span><span class="qv-empty-status"><i aria-hidden="true"></i>No test selected</span></header>'+
  '<div class="qv-empty-body"><div class="qv-empty-illustration" aria-hidden="true"><svg viewBox="0 0 160 112" fill="none"><rect x="49" y="10" width="76" height="89" rx="10" fill="#edf5f5" stroke="#b7d5d5"/><rect x="34" y="19" width="76" height="85" rx="10" fill="white" stroke="#a8caca" stroke-width="1.5"/><rect x="48" y="32" width="23" height="9" rx="3" fill="#c6e3e1"/><path d="M48 53h47M48 62h37M48 78h47M48 87h29" stroke="#a6bfc9" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="85" r="19" fill="#e4f2ef" stroke="#a8d0c7"/><path d="M106 85l5 5 10-11" stroke="#3b8a7f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'+
  '<h2>Select a QuickVue test</h2><p>Choose a test from the sidebar to view its complete procedure and reporting reference.</p>'+
  '<div class="qv-empty-topics">'+[['test-tube','Specimen & timing'],['book-open','Test procedure'],['clipboard-check','Quality control'],['file-text','Orders & results']].map(([glyph,label])=>'<div>'+icon(glyph)+'<span>'+esc(label)+'</span></div>').join('')+'</div></div>'+
  '<footer class="qv-empty-footer">'+icon('info')+'<span>Choose the kit that matches the ordered test and specimen.</span></footer></section>';
 const content=kit?kitMarkup(tab,kit,orders.filter(order=>order.kit===tab)):
  tab==='order-sets'?'<section class="poc-guide-card"><div class="poc-branded-title">'+pocBrand('athena',icon('file-text'))+'<h2>Athena orders</h2></div>'+ordersMarkup(quickVueOrders)+'</section>':
  emptyState;
 if(tab==='mono')return '<div class="poc-kit-page"><button type="button" class="back-link" data-go="poc">‹ &nbsp;Back to QuickVue</button>'+content+'</div>';
 return '<div class="poc-kit-page qv-page"><button type="button" class="back-link" data-go="home">‹ &nbsp;Back to all references</button>'+
  '<header class="poc-page-header"><div><h1 class="page-h1">QuickVue</h1><p class="poc-page-intro">Rapid test procedures, quality control and result entry.</p></div>'+
  '<button type="button" class="icon-button" data-favorite="poc" aria-label="Favorite QuickVue" aria-pressed="'+favorite+'">'+(favorite?'★':'☆')+'</button></header>'+
  '<nav class="poc-utility-grid" aria-label="Ordering and result entry">'+utility('order-sets','Athena orders','Find the correct order name','file-text')+utility('relaymed','Relaymed manual entry','Enter and verify test results','clipboard-check')+'</nav>'+'<div class="qv-test-layout'+(!kit&&tab!=='order-sets'?' qv-is-empty':'')+'">'+nav+'<div class="qv-test-content" id="qv-test-content">'+content+'</div></div></div>';
}
window.LAB_POC_KITS={render,manualEntry,relaymedShortcut,relaymedTests,get sidebarKits(){return Object.entries(kits).filter(([id])=>id!=='mono'&&window.LAB_MARKET?.allowsSection?.(id)!==false)}};
})();
