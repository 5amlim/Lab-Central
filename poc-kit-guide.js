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
  relay:'Rapid Influenza A & B w/ IQC',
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
// Portal labels transcribed from the supplied December 2026 screen captures.
const relaymedNames={
 glucose:'Blood Glucose w/ IQC',ua:'Clinitek Multistix 10SG',febridx:'FebriDx',
 occult:'Fecal Occult w/ IQC',hemocue:'Hemoglobin','drug-screen':'McKesson 14 Panel Drug Screen',
 mono:'Mono Spot w/ IQC',flu:'Rapid Influenza A & B w/ IQC',rsv:'Rapid RSV',
 sars:'Rapid SARS Antigen Test w/ IQC',strep:'Strep A w/ IQC',hcg:'Urine HCG w/ IQC'
};
const relaymedMenu=Object.values(relaymedNames);
// Result-field order and input types transcribed from the supplied test-specific forms.
const rmControl=['Internal Control *','down'];
const rmDropdown=label=>[label+' *','down'];
const rmForms={
 ua:{fields:[...['Glucose','Bilirubin','Ketone','Ketone','Specific Gravity','Blood','pH','Protein','Urobilinogen','Nitrate','Leukocytes'].map(rmDropdown),['Color *',''],['Clarity *','']],note:'The portal shows two Ketone fields and a field labeled Nitrate. Confirm these mappings with the lab team before manual submission.'},
 hcg:{fields:[rmControl,rmDropdown('Urine HCG')],note:'Enter Internal Control first, then the observed Urine HCG result.'},
 strep:{fields:[rmDropdown('Strep A'),rmControl],note:'Enter the Strep A result and Internal Control separately.'},
 sars:{fields:[rmDropdown('Result'),rmControl],note:'Enter Result and Internal Control separately.'},
 rsv:{fields:[rmDropdown('Rapid RSV')],note:'This screen has a Rapid RSV result field and no separate Internal Control field. Perform and document controls according to the approved SOP.'},
 flu:{fields:[rmDropdown('Flu A'),rmDropdown('Flu B'),rmControl],note:'Enter Flu A and Flu B independently, then Internal Control.'},
 occult:{fields:[rmDropdown('Fecal Occult'),rmControl],note:'Enter Fecal Occult and Internal Control separately.'},
 hemocue:{fields:[['Hemoglobin in Blood (gm/dl) *','']],note:'Enter the actual numeric hemoglobin value in g/dL. There is no separate Internal Control field on this screen.'},
 mono:{fields:[rmControl,rmDropdown('Mono Spot')],note:'Internal Control appears first, followed by Mono Spot.'},
 'drug-screen':{fields:['Amphetamine','Barbiturates','Benzodiazepines','Buprenorphine','Cocaine','Ecstasy','Marijuana','Methamphetamine','Methadone','Opiates / Morphine','Oxycodone','PCP','Propoxyphene','Tricyclic Anti-Depressants'].map(rmDropdown),note:'Enter all 14 individual results. Match each field to the corresponding strip or analyte; do not assume the same result for every drug.'},
 glucose:{fields:[['Blood Glucose (Mg/dL) *',''],rmControl],note:'Enter the actual numeric blood glucose value in mg/dL and Internal Control.',locationBlank:true},
 febridx:{fields:['CRP (Gray)','MxA (Red)','Control (Blue)','Interpretation'].map(rmDropdown),note:'Record all three observed lines and the interpretation according to the approved FebriDx procedure.',locationBlank:true}
};
const rmIcon=(name)=>({search:'⌕',edit:'✎',down:'▾',up:'▴',date:'▦',time:'◷',add:'+',document:'▤'}[name]||'');
function rmField(label,value='',icon='',active=false){
 return '<div class="rm-field'+(active?' rm-focus':'')+'"><span class="rm-field-label">'+esc(label)+'</span><span class="rm-field-value">'+esc(value)+(icon?'<i aria-hidden="true">'+rmIcon(icon)+'</i>':'')+'</span></div>';
}
function rmDashboard(filled){
 const card=(title,body,active=false)=>'<div class="rm-dashboard-card'+(active?' rm-focus':'')+'"><strong>'+title+'</strong>'+body+'</div>';
 return '<div class="rm-screen rm-dashboard"><div class="rm-screen-top"><b class="rm-wordmark">my.<span>relaymed.</span></b><span>◉ &nbsp; ? &nbsp; <b>Training operator</b></span></div><div class="rm-dashboard-body"><div class="rm-sidebar"><b>▦ &nbsp; Dashboard</b><span>△ &nbsp; Action Required</span><span>◉ &nbsp; Manual Review</span><span>◈ &nbsp; Compliance</span><span>▤ &nbsp; Saved Tests</span><span>☷ &nbsp; Settings</span></div><div class="rm-dashboard-grid">'+card('Action Required','<div class="rm-dash-status rm-red">Issues to review</div><span class="rm-btn">View</span>')+card('Manual Review','<div class="rm-dash-status rm-amber">Tests to review</div><span class="rm-btn">View</span>')+card('Compliance','<div class="rm-dash-status">Quality controls</div><span class="rm-btn">View</span>')+card('Manual Tests',rmField('Patient ID',filled?'0000000':'','',true)+'<div class="rm-dash-actions"><span class="rm-btn '+(filled?'rm-focus':'rm-disabled')+'">Enter results</span><span class="rm-outline">▤ +</span></div>',true)+card('Saved Tests','<div class="rm-dash-status">Recently sent tests</div><span class="rm-btn">View</span>')+'<div class="rm-dashboard-settings"><strong>Settings</strong><small>DEVICE CONNECTIVITY &nbsp; · &nbsp; EHR</small><span>Relaymed Link &nbsp; · &nbsp; EHR connection</span><span>Devices &nbsp; · &nbsp; EHR Mapping</span><span>Locations</span></div></div></div></div>';
}
function rmModalTop(warning=true,locationBlank=false){
 return '<h4>Enter results</h4><div class="rm-patient">Patient ID <b>0000000</b> <span aria-hidden="true">✎</span></div>'+(warning?'<div class="rm-warning">⚠ &nbsp; We can&#39;t find this patient in your EHR. Check the ID or continue.</div>':'')+'<div class="rm-location-fields">'+(locationBlank?rmEmptyField('Location *','down'):rmField('Location *','Beverly Hills Flagship','down'))+rmField('Operator *','Training operator')+'</div>';
}
function rmEmptyField(label,icon=''){
 return '<div class="rm-field rm-empty-field" data-rm-field="'+esc(label)+'" data-rm-type="'+(icon?'dropdown':'text')+'"><span>'+esc(label)+'</span>'+(icon?'<i aria-hidden="true">'+rmIcon(icon)+'</i>':'')+'</div>';
}
function rmTestFields(dropdown=false,id='sars'){
 const chosen=relaymedNames[id],form=rmForms[id];
 if(!dropdown&&!form)return '<div class="rm-unverified-form"><strong>Test-specific screen not yet documented</strong><p>'+(chosen?esc(chosen)+' is listed in the supplied dropdown.':'This test name was not shown in the supplied dropdown.')+' The result fields have not been verified. Use the actual Relaymed screen and approved mapping; do not use a different test as a substitute.</p></div>';
 const testValue=dropdown?'':chosen;
 return '<div class="rm-test-box" data-rm-test="'+esc(id)+'"><h5>'+esc(dropdown?'New test':chosen)+'<span>⌃</span></h5><div class="rm-test-fields"><div class="rm-test-select">'+rmField('Test *',testValue,'down',true)+(dropdown?'<div class="rm-menu">'+relaymedMenu.map(t=>'<div'+(t===chosen?' class="rm-menu-match"':'')+'>'+esc(t)+'</div>').join('')+'</div>':'')+'</div>'+rmField('Test date *','12/10/2026','date')+rmField('Test time *','07:59 PM','time')+'</div>'+(dropdown?'':'<div class="rm-result-fields rm-specific-fields">'+form.fields.map(([label,icon])=>rmEmptyField(label,icon)).join('')+'</div><div class="rm-source">'+rmEmptyField('Specimen source')+'</div>')+'</div>';
}
function rmActions(){
 return '<div class="rm-actions"><span class="rm-outline">＋ &nbsp; Add another test</span><div><span class="rm-outline">Cancel</span><span class="rm-btn rm-focus">Send (1)</span></div></div>';
}
function rmVisual(kind,id){
 if(kind==='blank'||kind==='filled')return rmDashboard(kind==='filled');
 if(kind==='review')return '<div class="rm-screen rm-dialog">'+rmModalTop()+'</div>';
 if(kind==='select')return '<div class="rm-screen rm-dialog rm-select-dialog">'+rmModalTop()+rmTestFields(true,id)+'</div>';
 if(kind==='result')return '<div class="rm-screen rm-dialog rm-specific-dialog">'+(rmForms[id]?rmModalTop(true,Boolean(rmForms[id].locationBlank)):'')+rmTestFields(false,id)+(rmForms[id]?rmActions():'')+'</div>';
 if(kind==='send')return '<div class="rm-screen rm-dialog">'+rmActions()+'</div>';
 return '<div class="rm-screen rm-verify-flow" aria-label="Result verification diagram"><div class="rm-verify-node"><div class="rm-verify-brand">'+pocBrand('relaymed')+'<b>Relaymed</b></div><div class="rm-verify-mini"><span class="rm-verify-mini-title">Saved Tests</span><span>Find the submitted test</span><strong>'+esc(relaymedNames[id]||'Selected test')+'</strong><div class="rm-verify-mini-line"><i></i><i></i></div></div><small>Check whether the result was sent.</small></div><span class="rm-verify-arrow" aria-hidden="true">→</span><div class="rm-verify-node"><div class="rm-verify-brand">'+pocBrand('athena')+'</div><div class="rm-verify-mini rm-verify-chart"><span class="rm-verify-mini-title">Member chart</span><div><span>Patient identifiers</span><b>✓</b></div><div><span>Correct lab order</span><b>✓</b></div><div><span>Result and units</span><b>✓</b></div><div><span>Test date / time</span><b>✓</b></div></div><small>Compare with the original test result.</small></div><div class="rm-verify-exception"><strong>Result missing or incorrect?</strong><p>Check Action Required and Manual Review in Relaymed. Resolve any error before submitting again; contact the lab supervisor if the issue persists.</p></div></div>';
}
function relaymedGuide(instructions,id) {
 const body='<div class="poc-relay-body"><div class="rm-step-list">'+instructions.map(([heading,bullets,examples],i)=>'<article class="rm-step" id="rm-step-'+(i+1)+'"><div class="rm-step-copy"><span class="poc-relay-step-no">'+(i+1)+'</span><div><h3>'+esc(heading)+'</h3><ul>'+bullets.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div></div><div class="rm-step-visuals'+(examples.length>1?' rm-pair':'')+'">'+examples.map(([kind,caption])=>'<figure>'+rmVisual(kind,id)+'<figcaption>'+esc(caption)+'</figcaption></figure>').join('')+'</div></article>').join('')+'</div></div>';
 return '<section class="poc-guide-card poc-relay poc-relay-standalone"><header class="poc-relay-header"><div>'+pocBrand('relaymed')+'<h2>Enter results</h2><p>Dashboard → Manual Tests</p></div>'+external('https://portal.myrelaymed.com/','Open my.relaymed ↗')+'</header><p class="rm-demo-note">Illustrations recreate the supplied portal screens. Example ID, date, operator and result are for training only. Field options may vary by test and location.</p>'+body+'<div class="poc-action-row">'+external('https://relaymed.com/features/manual-test-entry/','Relaymed manual entry reference')+'</div></section>';
}
const relaymedTests = {
 glucose:{name:'Blood glucose',entry:'Confirm the approved Athena order and copy the verified value and units from the actual test.'},
 ua:{name:'Urinalysis dipstick',guide:'#clinitek',entry:'Use manual entry only when authorized. Record each observed strip parameter; do not duplicate an interfaced result.'},
 occult:{name:'Fecal occult blood',entry:'Confirm the approved Athena order, method and control findings before reporting.'},
 hcg:{name:'Urine pregnancy test',guide:'#clinitek',entry:'Use manual entry only when authorized; match the actual qualitative urine hCG result and control.'},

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
// The overview deliberately has no selected test. Deep links still open their test.
const rmGroups=[
 ['Rapid antigen & infectious disease',['sars','flu','rsv','strep','mono','adeno','hiv']],
 ['Urine testing',['ua','hcg','drug-screen']],
 ['Blood & other tests',['hemocue','glucose','febridx','occult']]
];
function rmEmptyState(){
 return '<section class="rm-empty-state" aria-labelledby="rm-empty-title"><div class="rm-empty-art" aria-hidden="true"><svg viewBox="0 0 320 210" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="165" cy="105" r="86" fill="#edf5f5"/><circle cx="165" cy="105" r="101" stroke="#deebed" stroke-dasharray="4 7"/><g class="rm-empty-order"><rect x="33" y="36" width="143" height="128" rx="12" fill="white" stroke="#d6e5e8" stroke-width="1.5"/><rect x="45" y="48" width="119" height="24" rx="6" fill="#e8f2ef"/><path d="m56 59 4 4 8-8" stroke="#44877a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="78" y="57" width="65" height="6" rx="3" fill="#86b3a7"/><rect x="47" y="85" width="101" height="7" rx="3.5" fill="#dce7eb"/><rect x="47" y="101" width="82" height="7" rx="3.5" fill="#dce7eb"/><rect x="47" y="120" width="109" height="29" rx="6" fill="#f5f9fa" stroke="#dce7eb"/><rect x="56" y="130" width="77" height="7" rx="3.5" fill="#b1c8cd"/></g><g class="rm-empty-screen"><rect x="144" y="76" width="145" height="112" rx="12" fill="white" stroke="#d8cce4" stroke-width="1.5"/><rect x="156" y="88" width="121" height="23" rx="5" fill="#f1eaf6"/><circle cx="167" cy="99.5" r="4" fill="#9367aa"/><rect x="179" y="96" width="75" height="7" rx="3.5" fill="#b69ac5"/><rect x="156" y="122" width="56" height="21" rx="4" stroke="#c9b7d7"/><rect x="219" y="122" width="58" height="21" rx="4" stroke="#c9b7d7"/><rect x="156" y="153" width="74" height="7" rx="3.5" fill="#e2d7eb"/><rect x="236" y="153" width="41" height="22" rx="5" fill="#5d2875"/><path d="m248 164 4 4 11-11" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g class="rm-empty-spark"><path d="M239 32v18m-9-9h18M26 173v12m-6-6h12" stroke="#6ea69c" stroke-width="2" stroke-linecap="round"/></g></svg></div><span class="rm-empty-kicker">MANUAL RESULT ENTRY</span><h2 id="rm-empty-title">Choose a test to get started</h2><p>Select a test from the list to view its Athena order, exact Relaymed test name, and illustrated step-by-step instructions.</p><div class="rm-empty-hint"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg><span>Choose a test</span></div></section>';
}
function manualEntry(tab,{allowsTest,orderSets}){
 const available=Object.entries(relaymedTests).filter(([id])=>allowsTest(id));
 const test=available.find(([id])=>id===tab)?.[1];
 const exampleId=test?tab:null;
 const exampleForm=rmForms[exampleId];
 const ordersFor=id=>['ua','hcg'].includes(id)?orderSets('clinitek').filter(order=>id==='ua'?/^urinalysis/i.test(order.name):/^beta-HCG/i.test(order.name)):Object.hasOwn(kits,id)?orderSets('poc').filter(order=>order.kit===id):orderSets(id);
 const compactOrders=id=>{
  const orders=ordersFor(id);
  return orders.length?orders.map(order=>'<div class="rm-order-line"><span>'+esc(order.name)+'</span>'+(order.code?'<small>Code '+esc(order.code)+'</small>':'')+'</div>').join(''):'<span class="rm-order-pending">Athena order not confirmed</span>';
 };
 const mapping=id=>'<span class="rm-mapping-label'+(relaymedNames[id]?'':' rm-mapping-pending')+'">'+esc(relaymedNames[id]||'Relaymed name not confirmed')+'</span>';
 const guidance=test?'<section class="poc-guide-card rm-selected-reference"><header><div><span class="rm-selected-kicker">SELECTED TEST</span><h2>'+esc(test.name)+'</h2></div>'+(test.guide?'<a class="poc-action" href="'+esc(test.guide)+'">Open test guide</a>':'')+'</header><div class="rm-order-pair"><div><div class="rm-pair-label">'+pocBrand('athena')+'<span>Athena order</span></div>'+compactOrders(tab)+'</div><span class="rm-pair-arrow" aria-hidden="true">→</span><div><div class="rm-pair-label">'+pocBrand('relaymed')+'<span>Select in Relaymed</span></div>'+mapping(tab)+'</div></div><p class="rm-reference-note">'+esc(test.entry)+' Confirm the active clinic mapping before sending.</p></section>':'';
 const sidebar='<aside class="rm-test-sidebar" aria-label="Relaymed tests"><header><div><span class="rm-selected-kicker">TEST DIRECTORY</span><h2>Choose a test</h2></div><span class="rm-sidebar-count">'+available.length+'</span></header><nav aria-label="Manual result tests">'+rmGroups.map(([label,ids])=>{
  const entries=ids.map(id=>available.find(([key])=>key===id)).filter(Boolean);
  if(!entries.length)return '';
  return '<section class="rm-sidebar-group"><h3>'+esc(label)+'</h3>'+entries.map(([id,details])=>'<a href="#relaymed/'+esc(id)+'" data-relaymed-test="'+esc(id)+'"'+(test&&tab===id?' aria-current="page"':'')+'><span class="rm-test-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h8m-6 0v10l-5 6a1 1 0 0 0 1 2h12a1 1 0 0 0 1-2l-5-6V3M8 16h8"/></svg></span><span class="rm-test-nav-label"><strong>'+esc(details.name)+'</strong>'+(!rmForms[id]?'<small>Mapping to confirm</small>':'')+'</span><span class="rm-nav-arrow" aria-hidden="true">›</span></a>').join('')+'</section>';
 }).join('')+'</nav>'+(test?'<a class="rm-clear-test" href="#relaymed" data-relaymed-test="overview">Clear selection <span aria-hidden="true">×</span></a>':'')+'</aside>';
 const instructions=[
  ['Find Manual Tests',['Verify two patient identifiers and the intended Athena order.','From Dashboard, locate the Manual Tests card.'],[['blank','Patient ID blank: Enter results is disabled.']]],
  ['Enter the patient ID',['Enter the correct Athena patient ID (MRN).','Select Enter results.'],[['filled','Example only: 0000000 is not a real patient ID.']]],
  ['Confirm patient, location and operator',['Check the patient ID and identity against Athena.','If the EHR cannot find the patient, stop and resolve the mismatch before sending.','Verify Location and Operator.'],[['review','The warning is shown here because a demonstration ID was used.']]],
  ['Select the matching test',['Open the Test dropdown.','Compare the exact test label with the Athena order shown above.','Do not use an approximate or different assay mapping.'],[['select',relaymedNames[exampleId]?'Current manual-entry options in portal order. Highlighted: '+relaymedNames[exampleId]+'.':'Current manual-entry options in portal order. This test was not visible in the supplied list.']]],
  ['Complete the result fields',['Enter the actual Test date and Test time.','Enter the observed result and internal control status; enter the actual specimen source when the Relaymed form has a specimen-source field.','Resolve invalid controls before reporting a patient result.',exampleForm?exampleForm.note:'The exact result fields are not yet documented. Confirm the actual screen.'],[['result',exampleForm?(test?'Test-specific screen: ':'Overview example: ')+relaymedNames[exampleId]+'. Blank results are intentional.':'No verified test-specific result screen available.']]],
  ['Review and send',['Use Add another test only for another verified test on the same patient.','Review all entries, then select Send once.'],[['send','Send (1) indicates one test entry.']]],
  ['Confirm the result in Athena',['Open the member’s chart in Athena and locate the matching lab order.','Compare the reported result, units (if applicable), and test date/time with the original result.','If the result is missing, check Saved Tests, Action Required and Manual Review in Relaymed. If incorrect or unresolved, notify the lab supervisor before resending.'],[['verify','Illustrated verification checklist.']]]
 ];
 return '<div class="poc-kit-page relaymed-manual-page"><button type="button" class="back-link" data-go="home">‹ &nbsp;Back to all references</button>'+
  '<div class="eyebrow">RESULT REPORTING</div><h1 class="page-h1">Relaymed Manual Entry</h1><p class="lede">Enter manual results and match the correct Athena order.</p><div class="rm-reporting-note"><span class="rm-reporting-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12z"/><path d="m9 12 2 2 4-4"/></svg></span><div><strong>Electronic public health reporting</strong><p>Relaymed automatically sends eligible reportable results to state or local public health agencies when electronic laboratory reporting (ELR) is enabled. Verify submission status and follow site-specific reporting requirements.</p></div><a href="https://relaymed.com/features/state-reporting/" target="_blank" rel="noopener noreferrer">Learn more ↗</a></div>'+
  '<div class="rm-workspace">'+sidebar+'<section class="rm-workspace-content" id="rm-workspace-content" aria-label="Selected test instructions" tabindex="-1">'+(test?guidance+relaymedGuide(instructions,exampleId):rmEmptyState())+'</section></div>'+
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
  return '<figure class="poc-pamphlet-page"><a href="'+path+'" data-image-zoom aria-label="Enlarge '+esc(kit.name)+' procedure card, page '+(i+1)+'"><img src="'+path+'" loading="lazy" decoding="async" alt="'+esc(kit.name)+' illustrated procedure card, page '+(i+1)+'"></a><figcaption><span>Page '+(i+1)+' of '+count+'</span><a href="'+path+'" data-image-zoom>Zoom ⊕</a></figcaption></figure>';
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
   ['Before testing','Confirm the kit, lot, expiry, package integrity, and approved specimen. Run positive and negative controls for each new lot and shipment; check the kit-specific QC section for any additional triggers before patient testing.'],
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
