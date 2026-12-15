/* Lab Central operational guide: home collection, drop-off and Sendout Log. */
(function(){
"use strict";
var formURL=String(window.LAB_SENDOUT_FORM_URL||"").trim();
var formReady=/^https:\/\/[^\s<>"']+$/i.test(formURL)&&!/^https:\/\/(?:forms\.office\.com|forms\.microsoft\.com)\/?$/i.test(formURL);
function isNY(){return window.LAB_MARKET?.get()==='ny';}
function allows(lab){const m=window.LAB_MARKET?.get();return !!m&&window.LAB_MARKET?.availability?.[lab]?.includes(m);}
function heading(k,t,d){return '<section class="ops-page"><div class="ops-kicker">'+k+'</div><h1>'+t+'</h1><p class="ops-lead">'+d+'</p>';}
function notice(t,type){return '<div class="ops-info '+(type||'')+'"><span class="ops-info-icon" aria-hidden="true">'+(type==="amber"?"!":"i")+'</span><div>'+t+'</div></div>';}
function steps(items,start=1){return '<div class="ops-flow">'+items.map(function(s,i){return '<div class="ops-step"><span class="ops-step-index">'+String(i+start).padStart(2,"0")+'</span><div class="ops-step-body">'+(s[0]?'<span class="ops-role">'+s[0]+'</span>':'')+'<strong>'+s[1]+'</strong><p>'+s[2]+'</p></div></div>';}).join("")+'</div>';}
function list(items,ordered){var tag=ordered?"ol":"ul";return '<'+tag+'>'+items.map(function(x){return '<li>'+x+'</li>';}).join("")+'</'+tag+'>';}
function card(title,body,color,tag){return '<article class="ops-card '+(color||"teal")+'">'+(tag?'<div class="ops-card-label">'+tag+'</div>':'')+'<h3>'+title+'</h3>'+body+'</article>';}
function accordion(title,body,opened){return '<details class="ops-accordion" '+(opened?"open":"")+'><summary>'+title+'</summary><div class="ops-accordion-content">'+body+'</div></details>';}
function action(route,label,color){return '<button type="button" class="ops-action '+(color||"")+'" data-go="'+route+'">'+label+' <span aria-hidden="true">→</span></button>';}
function handout(id,label){var market=window.LAB_MARKET?.get();return '<a class="ops-print-link" href="collection-handouts.html?guide='+id+(market?'&amp;market='+encodeURIComponent(market):'')+'&amp;v=20261210-regional-phone" target="_blank" rel="noopener noreferrer">'+(label||'Open illustrated patient guide')+' ↗</a>';}
var selectedHandout='biofire-stool';
function handoutURL(id,embed){var market=window.LAB_MARKET?.get();return 'collection-handouts.html?guide='+encodeURIComponent(id)+(market?'&market='+encodeURIComponent(market):'')+(embed?'&embed=1':'')+'&v=20261210-regional-phone';}
 function handoutPrintURL(id){return handoutURL(id,false)+'&print=1&newtab=1&return='+encodeURIComponent(location.search+location.hash);}
function handoutGroups(){return [
 ['BioFire (in-house)',[['biofire-stool','TORCH stool']]],
 ...(allows('pathmd')?[['PathMD',[['pathmd-stool','Stool collection'],['pathmd-urine','Urine collection']]]]:[]),
 ...(allows('cedars')?[['Cedars',[['cedars-stool','Stool collection'],['cedars-urine-culture','Urine culture'],['cedars-urine-ua','Urinalysis'],['cedars-urine-ua-culture','UA with urine culture']]]]:[]),
 ['Specimen return',[['dropoff','Specimen drop-off']]]
];}
function handoutIcon(type){
 var paths={stool:'<path d="M5 8h14l-1 12H6L5 8ZM4 5h16v3H4zM9 13h6"/>',urine:'<path d="M12 3C9 7 6 10 6 14a6 6 0 0 0 12 0c0-4-3-7-6-11Z"/><path d="M9 15c0 2 1 3 3 3"/>',return:'<path d="M7 7h10l3 5v8H4v-8l3-5Z M4 12h16M9 16h6M12 3v7m-3-3 3 3 3-3"/>',biofire:'<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 8h8v5H8zM9 17h6"/>'};
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[type]+'</svg>';
}
function handoutDisplayLabel(lab,label){return lab==='Specimen return'?label:lab.replace(' (in-house)','')+' '+label;}
function printHandoutPanel(){
 var groups=handoutGroups(),items=groups.flatMap(g=>g[1]);
 if(!items.some(x=>x[0]===selectedHandout))selectedHandout=items[0][0];
 var menu=groups.map(([lab,entries])=>'<div class="ops-handout-group"><span class="ops-handout-lab-heading">'+lab+'</span>'+entries.map(([id,label])=>{var type=id==='dropoff'?'return':id.endsWith('-stool')?'stool':'urine';return '<button type="button" data-handout-id="'+id+'" aria-pressed="'+(id===selectedHandout)+'"><span class="ops-handout-specimen-icon '+type+'">'+handoutIcon(type)+'</span><span class="ops-handout-item-label">'+handoutDisplayLabel(lab,label)+'</span><span aria-hidden="true">›</span></button>';}).join('')+'</div>').join('');
 var mobileOptions=groups.map(([lab,entries])=>'<div class="handout-picker-group"><span>'+lab+'</span>'+entries.map(([id,label])=>'<button type="button" data-handout-id="'+id+'" aria-pressed="'+(id===selectedHandout)+'"><span>'+handoutDisplayLabel(lab,label)+'</span><span class="handout-picker-check" aria-hidden="true">✓</span></button>').join('')+'</div>').join('');
 var selectedLabel=groups.map(([lab,entries])=>entries.filter(x=>x[0]===selectedHandout).map(x=>handoutDisplayLabel(lab,x[1]))).flat()[0];
 return '<section class="ops-print-panel ops-handout-panel" aria-label="Patient handout printouts"><strong>Print an illustrated patient handout</strong><p>Choose the correct lab and specimen to preview the one-page patient instructions.</p><div class="ops-handout-layout"><nav class="ops-handout-nav" aria-label="Patient handouts by lab">'+menu+'</nav><div class="ops-handout-mobile-picker"><span>Choose a patient handout</span><details class="handout-portal-picker"><summary><span data-handout-value>'+selectedLabel+'</span><span class="handout-picker-chevron" aria-hidden="true"></span></summary><div class="handout-picker-options" aria-label="Patient handouts by lab">'+mobileOptions+'</div></details></div><div class="ops-handout-preview"><div class="ops-handout-tools"><span>Patient handout preview</span><div><a class="ops-handout-open" href="'+handoutURL(selectedHandout,false).replaceAll('&','&amp;')+'" target="_blank" rel="noopener noreferrer">Open full size ↗</a><a class="ops-handout-print" data-handout-print href="'+handoutPrintURL(selectedHandout).replaceAll('&','&amp;')+'" target="_blank" rel="noopener noreferrer" style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center">Print handout</a></div></div><iframe title="Selected patient collection handout" src="'+handoutURL(selectedHandout,true).replaceAll('&','&amp;')+'" tabindex="-1"></iframe></div></div></section>';
}
document.addEventListener('click',function(e){
 var button=e.target.closest('[data-handout-id]');if(!button)return;
 var panel=button.closest('.ops-handout-panel');if(!panel)return;
 selectHandout(panel,button.dataset.handoutId);
});
function selectHandout(panel,id){
 if(!handoutGroups().some(g=>g[1].some(x=>x[0]===id)))return;
 selectedHandout=id;panel.querySelectorAll('[data-handout-id]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.handoutId===id)));
 var picker=panel.querySelector('.handout-portal-picker');var group=handoutGroups().find(g=>g[1].some(x=>x[0]===id));var label=group[1].find(x=>x[0]===id)[1];picker.querySelector('[data-handout-value]').textContent=handoutDisplayLabel(group[0],label); if(picker.open){picker.open=false;picker.querySelector('summary').focus({preventScroll:true});}
 panel.querySelector('iframe').src=handoutURL(id,true);panel.querySelector('.ops-handout-open').href=handoutURL(id,false);panel.querySelector('[data-handout-print]').href=handoutPrintURL(id);
}
document.addEventListener('click',function(e){document.querySelectorAll('.handout-portal-picker[open]').forEach(p=>{if(!p.contains(e.target))p.open=false;});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){const p=e.target.closest('.handout-portal-picker[open]');if(p){p.open=false;p.querySelector('summary').focus();}}});
function tabs(active){return '<div class="ops-tabs" role="group" aria-label="Home collection topics">'+[
['staff','Preparing take-home kits'],['stool','Stool instructions'],['urine','Urine instructions']
].map(function(x){return '<button type="button" data-ops-tab="'+x[0]+'" class="'+(active===x[0]?'active':'')+'" aria-pressed="'+(active===x[0])+'">'+x[1]+'</button>';}).join("")+'<button type="button" data-go="specimen-dropoff">Specimen drop-off ↗</button></div>';}
function kit(){
var h=notice('<strong>Before discharge:</strong> Give the patient the instruction handout with the appropriate collection highlighted. Select the correct medium, and place patient labels and specimen type on every container.');
h+='<h2 class="ops-section-heading">Prepare the take-home kit</h2>';
h+=steps([
['Lab Personnel / RN','Verify the requested test','Identify stool versus urine, the receiving lab and the exact ordered test. Do not substitute collection media.'],
['Lab Personnel / RN','Select the proper devices','Match the kit to the ordered in-house GI BioFire test or approved receiving laboratory. Never substitute collection media or a different laboratory kit.'],
['Lab Personnel / RN','Pack and label the kit','Label all containers with the specimen type. Pack the collection tools, a biohazard bag, and the external bag provided.'],
['Lab Personnel / RN','Explain and highlight instructions','Print the illustrated handout for the exact lab and collection kit. Explain how to collect, label and return the specimen.'],
['Lab Personnel / RN','Explain specimen return','Advise prompt return per the specific test; patient returns will follow the new Athena specimen drop-off appointment workflow.']
]);
h+='<h2 class="ops-section-heading">Supplies for all tests</h2>';
h+=card('Include with every kit',list(['Patient instructions, with applicable collection section highlighted','Collection hat for stool or urine when the collection kit requires one','Standard urine cup for urine collection','Patient labels, including specimen type, on every container','Gloves and tongue depressor','Biohazard bag and the external bag provided']),"blue","KIT CHECKLIST");
h+='<h2 class="ops-section-heading">Match the container to the test</h2><div class="ops-grid">';
h+=card('GI BioFire TORCH stool','<span class="ops-tag">In-house</span><p>Para-Pak C&amp;S vial with orange lid and red liquid. Add stool to the marked line with lid scoop or tongue depressor and seal.</p>','teal','STOOL');
if(allows('pathmd'))h+=card('PathMD stool','<span class="ops-tag">Send-out</span><p>PathMD white-top tube and thick swab. Collect visible stool on the swab, place the swab in the white-top tube and seal. No BioFire vial. GI-17 also accepts a clinician-collected rectal swab.</p>','purple','STOOL');
if(allows('cedars'))h+=card('Cedars stool','<span class="ops-tag">Send-out</span><p>For orders using the three-vial Para-Pak kit, include yellow-cap C&amp;S medium, pink-cap 10% formalin, and the white-cap clean vial. Verify the kit against the order before sending it home.</p>','amber','STOOL');
if(allows('pathmd'))h+=card('PathMD urine','<span class="ops-tag">Send-out</span><p>Urine is accepted for PathMD UTI and STI panels, including STI with Vaginitis. Collect urine in a sterile cup, stir the thick swab in urine <strong>10 times</strong>, then place the swab into the PathMD white-top tube. No pipette.</p>','purple','URINE');
if(allows('cedars'))h+=card('Cedars urine','<span class="ops-tag">Send-out</span><p>For urine culture, use the gray-top C&S tube; for urinalysis, use the red/yellow swirl-top UA tube. For UA with culture, give the patient both tubes and the combined handout. Some transfer devices contain concealed needles and require instruction.</p>','amber','URINE');
h+=card('Urine dip at home','<span class="ops-tag">In-house</span><p>Home collection for an in-house dipstick is not recommended. Use preservative tube and send out. An exception with a standard cup requires immediate refrigeration and same-day return.</p>','blue','URINE');
h+='</div><h2 class="ops-section-heading">Frequently asked questions</h2>';

h+=accordion('May a patient return a standard specimen cup?','A plain cup has limited stability and might not be accepted. Contact the clinic for the exact test-specific transfer, temperature and timing requirements. Do not assume delayed transfer is acceptable.',true);
h+=accordion('Can the patient return a specimen the next day?','Same-day return is preferred. Next-day stability and storage temperature depend on the exact specimen, assay and transport medium. Confirm with the current receiving lab directory.');
h+=accordion('What if staff do not yet know which stool test is needed?','Verify the order before issuing the final kit. Different tests use different collection media. Do not substitute a container or process an unconfirmed order.');
h+=notice('<strong>Specimen handling:</strong> Confirm collection media, refrigeration and specimen stability in the current receiving laboratory directory.','amber');
return h;
}
var stoolSteps=[
['','Urinate first','Urinate before starting the stool collection.'],
['','Position the collection hat','Place the hat under the back of the toilet seat.'],
['','Collect stool','Do not contaminate the specimen with urine or toilet paper.'],
['','Transfer to the designated container','Follow the specific collection medium instructions below.'],
['','Seal, label and bag','Seal tightly, write collection date and time on the sticker, place in the biohazard bag, then in the external bag provided.'],
['','Return promptly','Return to clinic the same day for best accuracy.']
];
var urineSteps=[
['','Clean the collection area','Wipe the urethra with the supplied cleansing cloth. The wipe is not flushable.'],
['','Open the specimen cup','Avoid touching the edges.'],
['','Position the cup or hat','If using a collection hat, place it toward the front of the toilet; omit when using a cup.'],
['','Collect a midstream urine specimen','Start urinating first, then collect urine, filling the cup about halfway.'],
['','Transfer into the designated medium','For PathMD, stir the thick swab in urine ten times and place it in the white-top tube. Cedars uses order-specific collection tubes.'],
['','Seal, label and bag','Record the date/time; put the sealed container in the biohazard bag, then in the external bag provided. Discard extra urine.'],
['','Return promptly','Return to clinic the same day for best accuracy.']
];
function patient(type){
var stool=type==="stool";
var h=notice('<strong>Patient reference:</strong> Highlight the correct test and container on the handout. The handout recommends same-day specimen return. For questions, call the clinic and ask for a nurse.','green');
h+='<h2 class="ops-section-heading">'+(stool?'Stool':'Urine')+' collection steps</h2>'+steps(stool?stoolSteps:urineSteps.map((step,i)=>i===4&&(!allows('pathmd')||!allows('cedars'))?[step[0],step[1],(allows('pathmd')?'For PathMD, stir the thick swab in urine ten times and place it in the white-top tube. ':'')+'Use the order-specific collection container and follow the receiving laboratory instructions.']:step));
h+='<h2 class="ops-section-heading">By test and collection device</h2>';

if(stool){
h+=accordion('GI BioFire: orange-lid Para-Pak C&S vial',list(['The vial contains liquid; avoid spilling it.','Use the lid scoop or tongue depressor to add stool to the line.','Seal tightly.'],true),true);
if(allows('pathmd'))h+=accordion('PathMD: stool thick swab and white-top tube',list(['Collect stool in the hat, avoiding urine and toilet water.','Open the thick swab without touching its tip. Pick up visible stool on the tip.','Place the stool-coated swab into the white-top PathMD tube and close securely. Do not pour out the medium.'],true),true);
if(allows('cedars'))h+=accordion('Cedars: three-vial Para-Pak stool kit',list(['When the order calls for the three-vial kit, include C&amp;S medium (yellow), 10% formalin (pink), and a clean vial (white).','Use the vial labels to identify the contents. Keep each preservative in its original vial.','Follow each vial’s fill instructions, then seal and label all three. For a different kit, follow the order-specific instructions.'],true)+handout('cedars-stool','Open the three-vial patient handout'));
}else{
if(allows('pathmd'))h+=accordion('PathMD: urine thick swab and white-top tube',list(['Urine is accepted for PathMD UTI and STI panels, including STI with Vaginitis. Collect urine into a sterile cup using the ordered collection method.','Place the thick swab in the urine and stir 10 times.','Place the swab into the white-top PathMD tube and seal. No pipette.'],true),true);
if(allows('cedars'))h+=accordion('Cedars: blue-lid specimen cup transfer',list(['<strong>Needle hazard:</strong> the transfer device uses a needle.','Remove the yellow label from the blue lid.','Holding the rubber-top tube downward, insert it into the opening and wait until filling stops.','Repeat only if the order requires another tube.'],true));
if(allows('cedars'))h+=accordion('Cedars: transfer straw alternative',list(['<strong>Needle hazard:</strong> the device uses a needle.','Unpack the transfer straw and put its white tip in urine.','Insert the stopper end of the tube into the cup end of the device; allow it to fill until it stops.','Repeat with the other tube.'],true));
if(allows('cedars'))h+=accordion('Cedars gray-top: urine culture (C&S)',list(['Use the short gray-top C&S preservative tube only when urine culture is ordered.','After the protected transfer, check the indicated fill line and shake the gray tube vigorously.','Use the illustrated Cedars urine-culture patient handout, not the UA handout.'],true));
if(allows('cedars'))h+=accordion('Cedars red/yellow swirl-top: urinalysis (UA)',list(['Use the taller, tapered-bottom red/yellow swirl-top UA preservative tube for urinalysis.','After the protected transfer, check MIN/MAX fill lines and invert 8–10 times.','Use the illustrated Cedars UA patient handout, not the gray culture handout.'],true));
if(allows('cedars'))h+=accordion('Cedars: UA with urine culture',list(['Use one sterile urine cup and provide both labeled tubes.','For the BD protected transfer system, fill and mix the gray culture tube first, then fill the red/yellow UA tube and invert it 8–10 times.','Confirm the indicated fill level on both tubes. Demonstrate the device before asking the patient to transfer at home.'],true)+handout('cedars-urine-ua-culture','Open the combined patient handout'));
}
h+=notice('<strong>At specimen return:</strong> Clinic staff must create an Athena drop-off appointment, and the provider must place a new order for the returned specimen.','amber');
h+='<div class="ops-action-row">'+action('specimen-dropoff','Specimen drop-off workflow','primary')+action('outside','Kit preparation')+'</div>';
h+='<p class="ops-citation">Print the matching patient handout. Verify specimen stability, storage and acceptance against the current receiving lab directory.</p>';
return h;
}
function home(tab){
var selected=['staff','stool','urine'].includes(tab)?tab:'staff';
var h=heading('HOME COLLECTION / STAFF & PATIENT INSTRUCTIONS','Home Collection','Take-home kits, specimen-specific patient instructions, and container guidance. These are at-home collections, not specimens collected by clinic staff.');
h+=printHandoutPanel();
h+=tabs(selected);
h+=selected==='staff'?kit():patient(selected);
h+='<div class="ops-link-card"><div><strong>Patient returning with a specimen?</strong><p>Use the Athena drop-off appointment and new-provider-order workflow.</p></div><button data-go="specimen-dropoff" type="button">Drop-off steps →</button></div>';
return h+'</section>';
}
function dropoff(){
var h=heading('HOME COLLECTION / RETURN ENCOUNTER','Specimen drop-off','Document every returned home-collected stool or urine specimen through a new Athena drop-off appointment and a new provider order.');
h+='<div class="ops-tabs"><button type="button" data-go="outside">← Home collection</button><button type="button" class="active" data-go="specimen-dropoff">Specimen drop-off</button></div>';
h+='<div class="ops-print-panel"><strong>Patient specimen return handout</strong><p>Instructions for labeling, double-bagging and returning stool or urine to clinic staff.</p><div class="ops-print-links">'+handout('dropoff','Print specimen drop-off instructions')+'</div></div>';
h+=notice('<strong>Required before processing:</strong> FDC creates an Athena appointment for the drop-off; the provider places a <strong>new order</strong> for the returned specimen. Do not rely only on the previous encounter.','amber');
h+=steps([
['FDC','Create a drop-off appointment in Athena','Set up the specimen drop-off appointment so the return can be documented in a chart encounter.'],
['Lab Personnel / RN','Check the returned specimen','Review patient identifiers, label, medium, collection date/time and test-specific stability. Escalate labeling, timing or container concerns before testing.'],
['Provider','Place a new order','The provider must enter a new order in Athena for the drop-off encounter, regardless of the prior visit.'],
['Clinical team','Document the drop-off in the chart','Document collection details and drop-off handling in the encounter. RN documentation uses the approved .rn phrase when applicable.'],
['Lab Personnel / RN','Direct to in-house testing or send-out','Use the corresponding instrument procedure for in-house specimens. For send-outs, use the receiving lab calculator and sendout documentation process.']
]);
h+='<h2 class="ops-section-heading">Choose the next route</h2><div class="ops-specimen-route">';
h+='<div class="ops-route"><strong>In-house test</strong><p>Verify the new order and follow the instrument-specific SOP.</p>'+action('home','Instrument guides')+'</div>';
h+='<div class="ops-route"><strong>Send-out test</strong><p>Verify the new order, prepare the Lab Calculator, and follow the lab personnel sendout steps.</p>'+action('sendout-log','Sendout Log workflow')+'</div></div>';
h+=notice('Follow current Athena documentation requirements and approved procedures for specimen acceptance.');
return h+'</section>';
}
function sendout(){
 var h=heading('SEND-OUTS / LAB PERSONNEL DOCUMENTATION','Lab Sendout Log','Use this log for routine send-outs, STAT or special pickups, and special test kits sent by the approved carrier. Process the specimens, photograph each bag and document the handoff.');
 h+='<div class="ops-action-row">'+action('calculators','Open Lab Calculators','blue')+action('sendout','Lab Pickup Logistics')+'</div>';
 h+=window.LAB_SENDOUT_MARKETS.render("log");
 h+='<h2 class="ops-section-heading">Lab personnel workflow</h2>';
 const sendoutSteps=[
 ['Lab personnel','Process specimens according to the Lab Calculator','Confirm the receiving lab and ordered tests. Check tube labels, specimen volumes, processing and transport requirements against the approved test directory. Follow kit-specific instructions for special tests.'],
 ['Lab personnel','Separate and label transport bags','Follow the Lab Calculator printout: place room-temperature, refrigerated and frozen specimens in separate bags. Separate STAT or special-handling specimens when required. Put the matching requisition in each bag\'s document sleeve and seal the bag.'],
 ['Lab personnel','Photograph each bag separately','Take a clear photo of the labeled specimens and matching requisition, plus one photo of each sealed transport bag. You can attach up to 10 photos to the regional Sendout Log. Include the Lab Calculator printout if requested.'],
 ['Lab personnel','Complete the regional Sendout Log','Select your market, then choose the clinic in the secure Microsoft Form. Enter the receiving lab, specimen and bag details. Under Confirmation Number in the form, enter the pickup confirmation or reference number for STAT/special pickups. For carrier test kits, enter the carrier, tracking number and pickup or drop-off confirmation there. Attach your photos.'],
 ['Lab personnel','Submit the form and verify the entry','Check that the requisition, specimens, temperature groups and documentation match. Submit the form and confirm it was received. Verify any applicable pickup or shipping details.'],
 ['Lab personnel','Place the bags or kits in the approved handoff area','Use the appropriate refrigerated or frozen sleeve when required by the Lab Calculator or receiving-lab instructions. For confirmed lockbox pickups, place sealed bags in the designated lockbox. Where couriers pick up inside the lab, place bags in the appropriate receiving-lab collection bin. For STAT/special pickups or carrier kits, follow the approved courier handoff or drop-off procedure and retain the confirmation or tracking reference.'],
 [(window.LAB_MARKET?.get()==='norcal'?'FDC':'Lab Personnel / RN · FDC (Galleri / Wyndly)'),'Schedule specimen pickup','Verify the standing pickup or request a courier. Galleri and Wyndly: FDC schedules pickup.'+(window.LAB_MARKET?.get()==='norcal'?' Notify lab personnel once pickup is confirmed.':'')+' Record the pickup confirmation or tracking number if the carrier issues one. Keep the specimen at its required transport temperature until handoff.']
 ];
 h+='<div class="ops-sendout-photo-route">';
 h+='<div class="ops-sendout-first-steps">'+steps(sendoutSteps.slice(0,2))+'</div>';
 h+='<div class="ops-sendout-followup">'+steps(sendoutSteps.slice(2),3)+
 '<a class="ops-sendout-photo-arrow" href="#ops-sendout-photo-guide" aria-label="Jump to illustrated photo examples for the Sendout Log">'+
 '<span class="ops-sendout-photo-arrow-label">Photo examples</span>'+
 '<span class="ops-sendout-arrow-track" aria-hidden="true"></span>'+
 '<span class="ops-sendout-arrow-end" aria-hidden="true">↓</span></a></div>';
 h+=window.LAB_SENDOUT_VISUAL.examples();
 h+='</div>';
 h+='<div id="lcNorcalPickupWorkflow">'+(window.LAB_SENDOUT_MARKETS.pickupConfirmation?.()||'')+'</div>';
 h+=accordion('What needs to be photographed?', 'Photograph all labeled specimens, each separately sealed transport bag, and the matching requisition. You may attach up to 10 photos in the Sendout Log, including the Lab Calculator printout when requested. Separate temperature and STAT/special bags according to the Lab Calculator printout, and photograph each bag individually.',true);
 h+=accordion('How do I group and store multiple bags?', 'Follow the Lab Calculator printout: separate specimens by receiving lab, temperature (room temperature, refrigerated or frozen), and routine versus STAT or special handling when required. Use the designated secure pickup, storage or temperature-controlled area and follow the receiving lab directory.');
 h+=accordion('Does the log include special courier pickups and shipped kits?', 'Yes. Complete the regional Sendout Log for routine send-outs, STAT or special pickups, and special test kits shipped using the approved carrier. Enter pickup confirmation or reference information when applicable, or carrier and tracking number for shipped kits. Use the approved handoff process and secure documentation.');
 h+=notice('<strong>Before submitting:</strong> Match every bag to the requisition and Lab Calculator. Include photos of each bag (up to 10 total) and any applicable pickup confirmation or carrier tracking information.','amber');
 h+='<div class="ops-link-card"><div><strong>Need specific receiving-lab or courier instructions?</strong><p>'+(isNY()?'Open Lab Pickup Logistics for Quest and Labcorp.':'Open Lab Pickup Logistics for the receiving laboratories available in your market.')+'</p></div><button type="button" data-go="sendout">Lab Pickup Logistics →</button></div>';
 return h+'</section>';
}

window.LAB_OPS={render:function(page,tab){if(page==='outside')return home(tab);if(page==='specimen-dropoff')return dropoff();if(page==='sendout-log')return sendout();return '';},titles:{outside:'Home Collection','specimen-dropoff':'Specimen drop-off','sendout-log':'Lab Sendout Log'}};
})();
