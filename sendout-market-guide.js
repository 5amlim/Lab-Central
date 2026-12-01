/* Region / site picker shared by Lab Send-outs and the Sendout Log. */
(function(){
"use strict";
const E=s=>String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const markets={
 socal:{name:"Southern California",sites:[["bh","Beverly Hills Flagship"],["annex","Beverly Hills Annex"],["sm","Santa Monica"],["mb","Manhattan Beach"]],labs:["quest","labcorp","cedars","pathmd"]},
 norcal:{name:"Northern California",sites:[["sf","San Francisco"],["pa","Palo Alto"]],labs:["quest","labcorp","pathmd"]},
 fl:{name:"Florida",sites:[["boca","Boca Raton"],["palm","Palm Beach"],["coral","Coral Gables"]],labs:["quest","labcorp"]},
 ny:{name:"New York",sites:[["ues","Upper East Side"],["tribeca","Tribeca"],["hamptons","Hamptons"],["fifth","5th Avenue"],["gramercy","Gramercy"]],labs:["quest","labcorp"]}
};
const labs={
 quest:{title:"Quest Diagnostics",eyebrow:"QUEST",desc:"Use the Quest test directory and its exact test codes. Match requisition, collection and transport requirements.",steps:["Verify tests and specimen requirements using the Quest directory or approved regional STAT menu.","Separate routine and STAT bags and confirm temperature and QuantiFERON handling when ordered.","Place the sealed Quest-specific bag in the approved pickup area, refrigerator or freezer as required. Use a lockbox only if applicable to the clinic, receiving lab and specimen temperature."],href:"https://testdirectory.questdiagnostics.com/test/home"},
 labcorp:{title:"Labcorp",eyebrow:"LABCORP",desc:"Check the Labcorp test menu for container, processing and sendout requirements.",steps:["Prepare each specimen with the Labcorp calculator and confirm the matching order form.","Package according to temperature and priority; do not mix Labcorp specimens with another receiving lab.","Use the approved LabcorpLink pickup process or the site's scheduled courier."],href:"https://www.labcorplink.com/ui/"},
 cedars:{title:"Cedars-Sinai",eyebrow:"CEDARS",desc:"Southern California only. Cedars does not accept HMO patients. Use the Cedars lab guide to look up tests and confirm the appropriate collection containers.",steps:["Check Cedars acceptance and use the lab guide as a reference for the requested test and specimen source.","Choose the correct tube, swab or collection kit; confirm processing and temperature requirements.","Use the approved Cedars courier or Apollo procedure at the selected clinic."]},
 pathmd:{title:"PathMD",eyebrow:"TRIAL WORKFLOW",desc:"One white-top PathMD tube per ordered panel, plus Athena aftercare order and paper requisition.",steps:["In Athena, submit an Aftercare order to follow up on the exact PathMD panel name.","Complete the paper requisition: full patient name and DOB (Dymo label), provider name and signature (Dr. B by default), one panel name, ICD-10 code(s), collection date and specimen source.","Use a PathMD white-top tube. For urine, mix the thick swab in a sterile urine cup 10 times and place the swab in the tube, no transfer pipette. For GI, collect a good amount of stool on the thick swab from a sterile cup and put the swab with stool into the tube.","Label the tube with patient name, DOB, collection date and time, specimen source, and collector initials. Follow the approved clinic courier workflow and document handoff. Results are faxed through Athena and matched by name and DOB."]}
};
let market=window.LAB_MARKET?.get()||"socal",site="bh",open="",focusedLab=null;
const validSite=()=>markets[market].sites.some(x=>x[0]===site);
const selectedSite=()=>markets[market].sites.find(x=>x[0]===site)?.[1]||"Select location";
const form=()=>window.LAB_SENDOUT_FORMS?.[market];
const chevron='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function dropdown(field,label,value,choices){
 return '<div class="lc-select-box"><div class="lc-select-label">'+E(label)+'</div>'+
 '<button type="button" class="lc-select-trigger" data-lc-select="'+field+'" aria-haspopup="true" aria-expanded="'+(open===field)+'">'+
 '<strong>'+E(value)+'</strong>'+chevron+'</button>'+
 (open===field?'<div class="lc-options" role="group" aria-label="'+E(label)+'">'+choices.map(([id,text])=>{
  const chosen=field==="market"?id===market:id===site;
  return '<button type="button" role="option" aria-selected="'+chosen+'" class="lc-option '+(chosen?"chosen":"")+'" data-lc-choice="'+field+'" data-lc-value="'+E(id)+'">'+E(text)+(chosen?'<span aria-hidden="true">✓</span>':'')+'</button>';
 }).join("")+'</div>':"")+'</div>';
}
function selection(mode="guide"){
 const logOnly=mode==="log",locked=Boolean(window.LAB_MARKET?.get());
 if(logOnly&&locked)return '';
 return '<div class="lc-market-choice"><div class="lc-picker-lead"><strong>'+(locked?'Choose clinic':logOnly?'Choose market':'Choose market and clinic')+'</strong><p>'+(logOnly?'Choose a market for routine send-outs, STAT or special pickups, and shipped test kits. Select the clinic within the Microsoft Form.':locked?'The market follows the sidebar. Select your clinic below for site-specific courier and packaging details.':'The receiving lab, packaging rules, courier and documentation depend on your site.')+'</p></div>'+
 '<div class="lc-picker-fields">'+(window.LAB_MARKET?.get()?'':dropdown("market","Market",markets[market].name,Object.entries(markets).map(([k,v])=>[k,v.name])))+
 (logOnly?'':dropdown("site","Clinic location",selectedSite(),markets[market].sites))+'</div></div>';
}
function labInfo(l){
 const m=labs[l],regional=market==="socal";
 let extra="";
 if(regional&&l==="cedars")extra='<div class="lc-site-note"><strong>Cedars timing</strong><p>Follow the site courier schedule and aim for weekday pickup before noon; confirm weekend Apollo cutoff (before 4 PM) through the site procedure.</p></div>';
 if(regional&&l==="pathmd"){
  const timing=site==="sm"?"Santa Monica: Monday through Friday, 11:00-11:30 PM. Use the designated lockbox if applicable; otherwise confirm the approved handoff location.":"Local courier pickup is arranged daily. Confirm site-specific handoff time and location.";
  extra="<div class=\"lc-site-note\"><strong>PathMD local courier</strong><p>"+E(timing)+"</p></div>";
 }
 if(regional&&l==="labcorp")extra='<div class="lc-site-note"><strong>Labcorp timing</strong><p>Verify pickup before 5 PM or the current site-specific scheduled time.</p></div>';
 if(regional&&l==="quest")extra='<div class="lc-site-note"><strong>Quest handoff</strong><p>'+(site==="bh"?"Use Beverly Hills evening pickup and check the lockbox if applicable.":site==="sm"?"Confirm the Santa Monica evening pickup and designated handoff location (lockbox if applicable).":site==="mb"?"Manhattan Beach may require calling for pickup; verify the approved handoff location (lockbox if applicable) and cold bags.":"Annex pickups are not established. Confirm account readiness and courier before use.")+'</p></div>';
 if(!regional&&l!=="pathmd")extra='<div class="lc-site-note"><strong>Site verification required</strong><p>This market’s courier windows and activated receiving labs are not confirmed here. Use the current local SOP and vendor directory; do not assume SoCal pickup times apply.</p></div>';
 return '<details class="lc-lab-detail" '+(l===(focusedLab||markets[market].labs[0])?'open':'')+'><summary><span class="lc-lab-sign">'+E(m.eyebrow)+'</span><span class="lc-lab-heading"><strong>'+E(m.title)+'</strong><small>'+E(m.desc)+'</small></span><span class="lc-lab-chevron">'+chevron+'</span></summary><div class="lc-lab-content">'+
 '<ol>'+m.steps.map(v=>'<li>'+E(v)+'</li>').join("")+'</ol>'+extra+
 (m.href?'<a class="lc-lab-resource" target="_blank" rel="noopener noreferrer" href="'+m.href+'">Open receiving lab directory ↗</a>':'')+
 '</div></details>';
}
// Scheduling is required before moving prepared bags into a pickup bin or lockbox.
// Standing courier routes are verified, not booked a second time.
const pickupLead="Lab personnel notify Front Desk when specimens are processed, packed and logged. Front Desk reviews the receiving laboratory, clinic, priority and specimen temperature. Verify an existing standing pickup or request a courier if needed; record confirmation/tracking through the approved site workflow when applicable. Notify lab personnel once pickup arrangements are confirmed. Until then, keep specimens at the required temperature and do not place bags in the pickup bin or lockbox. Escalate an unconfirmed or missed pickup through the local procedure.";
function pickupSchedulingLead(region){
 return pickupLead+(region==="fl"||region==="ny"?" Use the current local courier procedure; clinic-specific pickup windows and dispatch arrangements are not confirmed here.":"");
}
// Kit-specific carrier instructions shared across all markets.
function kitPickupLabs(region){return [
 {id:'galleri',name:'Galleri (FedEx)',sub:'Multi-cancer early detection tests',method:'Online request',modes:{
  main:{method:'FedEx online request',url:'https://www.fedex.com/secure-login/#/credentials',steps:[
   'Sign in to FedEx using the approved clinic account.',
   'Find Today’s pickups and select SCHEDULE A PICKUP.',
   'Under Step 1, choose the approved clinic contact and pickup address.',
   'Under Step 2, select the package type shown on the shipping label.',
   'Enter the total number of packages and their actual weight (the reference specifies 1 for the usual kit).',
   'Select the appropriate pickup date.',
   region==='norcal'?'Select 8:00 AM for Ready time and verify the staffed latest pickup time; the reference lists 12:00 AM (midnight).':'Select the actual ready time and latest staffed pickup time for the selected clinic. Confirm the kit shipping deadline.',
   'Click Schedule pickup and confirm the request. Record the confirmation or tracking number and notify lab personnel.'],cues:{1:['Today’s pickups','VIEW MY PICKUPS','SCHEDULE A PICKUP'],2:['1. Pickup Address','Contact name: approved clinic contact','Pickup address: selected clinic'],7:['FedEx pickup','Schedule pickup']}}}},
 {id:'wyndly',name:'Wyndly Allergy (USPS)',sub:'Allergy tests',method:'Online request',modes:{
  main:{method:'USPS online request',url:'https://www.usps.com/',steps:[
   'Sign in to USPS using the approved clinic account.',
   'Under Quick Tools, click Schedule a Pickup.',
   'Click Check Availability.',
   'Under Step 2, select Reception.',
   'Under Step 3, select Pickup during regular mail delivery and choose the date.',
   'Under Step 4, enter the quantity for each package type listed on the label.',
   'Enter the estimated total weight (the reference specifies 1 lb for the usual kit).',
   'Make the hazardous-material declaration only if accurate.',
   'Read and accept the Terms & Conditions, then complete the request. Record the confirmation or tracking number and notify lab personnel.'],cues:{1:['Quick Tools','Track a Package · Find USPS Locations','Schedule a Pickup'],6:['Package details','Estimate the total weight (lbs)']}}}}
];}
function pickupSchedulingLabs(region){
 if(!["socal","fl","ny"].includes(region))return [];
 const socal=region==="socal";
 const labs=[
 {id:"quest",name:"Quest Diagnostics",sub:"Routine and STAT pickups",method:"Online or phone",modes:{
  routine:{label:"Routine",method:"Verify standing pickup or request online",url:"https://physician.quanum.questdiagnostics.com/home",steps:[
   "Confirm the clinic's standing Quest pickup and staffed handoff time. Do not submit a duplicate request.",
   ...(socal?["Beverly Hills Flagship: daily 5–7 PM. Santa Monica: standing pickup Monday–Friday at 8 PM and Saturday–Sunday at 8:30 PM; use the lockbox after closing, leave a note on the clinic door and use appropriate temperature sleeves. Manhattan Beach and La Cienega: call for pickup."]:[]),
   ...(socal?["If no standing pickup is confirmed, call Quest at 866-697-8378 for standard pickup or sign in to Quanum using the approved clinic account."]:["If no standing pickup is confirmed, sign in to Quanum using the approved clinic account."]),
   "Select Specimen Pickup, then start a new request.",
   "Select the specimen temperature and correct pickup location.",
   "Confirm the staffed closing time, submit and record confirmation."]},
  stat:{label:"STAT",method:"Phone call",phone:"866-697-8378",steps:[
   "Call Quest at 866-697-8378 to request a STAT courier.",
   "Provide the correct clinic account, pickup address, phone number and specimen temperature.",
   "Confirm the pickup number and ETA. Keep STAT bags separate from routine pickup."]}}},
 {id:"labcorp",name:"Labcorp",sub:"Routine and STAT pickups",method:"Online or local dispatch",modes:{
  routine:{label:"Routine",method:"Verify standing pickup or request online",url:"https://link.labcorp.com/dashboard",steps:[
   "Confirm the standing courier if one is established; do not request duplicate pickup.",
   ...(socal?["All SoCal clinics: call 800-859-7001 or schedule online before 5 PM. Specify in-office or lockbox handoff as applicable; Beverly Hills Flagship uses in-office pickup. For Santa Monica weekend pickup, request a call for building access."]:[]),
   "If pickup is not confirmed, sign in to Labcorp Link with the approved clinic account.",
   "Select Specimen Pickup, verify the clinic and request details, then click Submit Request. Alternatively, use the approved local dispatch contact.",
   "Confirm the pickup arrangement and notify lab personnel."]},
  stat:{label:"STAT",method:"Approved local STAT dispatch",steps:[
   "Request a dedicated STAT courier through the approved clinic-specific Labcorp STAT process.",
   "Provide the clinic account, pickup address, specimen temperature and contact details.",
   "Confirm ETA and pickup confirmation; do not rely on routine pickup."]}}}
 ];
 if(socal)labs.push(
 {id:"cedars",name:"Cedars-Sinai",sub:"Weekday and weekend courier",method:"Local courier or Apollo",modes:{
  weekday:{label:"Weekday",method:"Approved local courier",steps:["Beverly Hills Flagship: daily at 5 PM. Santa Monica: call Cedars specimen pickup at 310-423-2233 Monday–Friday before noon; specify pickup at the clinic and delivery to the Cedars main lab. Manhattan Beach and La Cienega: arrange Apollo pickup.","Confirm courier availability, clinic cutoff and specimen temperature before staging."]},
  weekend:{label:"Weekend / additional",method:"Approved Apollo procedure",steps:["Call Apollo at 800-873-3444, option 2, for after-hours specimens. Santa Monica: call before 4 PM. Beverly Hills Flagship: request morning Apollo pickup for specimens from the previous day/night. Manhattan Beach and La Cienega: call Apollo.","Confirm the clinic-specific cutoff, courier availability and specimen temperature before staging."]}}},
 {id:"pathmd",name:"PathMD",sub:"Local courier · if applicable",method:"Site-specific courier",modes:{main:{method:"Verify active service and local courier",steps:[
  "Only use at clinics with active PathMD service. Confirm approved collection and packaging.",
  "Beverly Hills Flagship: daily at 12:30 PM, inside the lab.",
  "Santa Monica: daily at 11:30 PM, designated lockbox.",
  "Manhattan Beach: daily 4:30–5:30 PM, use the lockbox after closing. La Cienega: daily before closing (5 PM).",
  "Confirm local courier, pickup time and handoff location; request pickup if not already arranged. Do not use another laboratory's shipping process."]}}},
 {id:"kits",name:"Special test kits",sub:"If applicable",method:"Kit-specific carrier",modes:{main:{method:"Approved carrier procedure",steps:["Follow the specific kit's approved carrier and pickup procedure.","Request pickup if required and verify clinic address, package count, ready time, and tracking or confirmation number before handoff."]}}}
 );
 labs.push(...kitPickupLabs(region));
 return labs;
}
function pickupSchedulingPoints(region){
 const available=pickupSchedulingLabs(region);
 return available.length?[["Verify or request pickup",pickupSchedulingLead(region)],...available.flatMap(l=>Object.values(l.modes).map(m=>[l.name+(m.label?" · "+m.label:""),m.steps.join(" "),m.url]))]:[];
}
function pickupSchedulingHtml(region){
 return '<ul class="collection-handoff-list">'+pickupSchedulingPoints(region).map(([title,desc,url])=>'<li><strong>'+E(title)+'</strong> '+E(desc)+(url?' <a class="collection-handoff-inline-guide" href="'+E(url)+'" target="_blank" rel="noopener noreferrer">Open portal ↗</a>':'')+'</li>').join('')+'</ul>';
}
function pickupConfirmation(){
 if(market!=="norcal")return "";
 return '<div class="lc-site-note lc-norcal-pickup" data-norcal-pickup="true"><strong>Front Desk · Pickup confirmation (NorCal only)</strong>'+
 '<p>After the Sendout Log is submitted, update each entry as pickup progresses:</p>'+
 '<ol><li>React with a ⏰ to each corresponding entry in the <strong>NoCal Sendout Log</strong> group chat once pickup has been scheduled.</li>'+
 '<li>Reply to the bot with the tracking number or pickup confirmation number, if applicable.</li>'+
 '<li>React with a ✅ to each corresponding entry in the <strong>NoCal Sendout Log</strong> group chat for the specimens that were picked up.</li></ol></div>';
}
function guide(){
 const f=form(),l=markets[market].labs;
 return '<div class="lc-sendout" id="lcSendoutGuide">'+selection()+
 '<div class="lc-guide-intro"><span class="lc-guide-eyebrow">SELECTED SITE · '+E(markets[market].name)+'</span><h2>'+E(selectedSite())+' sendouts</h2>'+
 '<p>Begin with the Lab Calculator, verify the receiving laboratory and test-specific instructions, then use the relevant lab section below. These sections are independent, not one combined sendout procedure.</p></div>'+
 '<div class="lc-sendout-actions"><button type="button" data-go="calculators">Open Lab Calculators ↗</button><button type="button" data-go="sendout-log">Open Lab Sendout Log ↗</button></div>'+
 '<div class="lc-lab-accordions"><div class="lc-guide-eyebrow">RECEIVING LABS · SELECT ONE</div>'+l.map(labInfo).join("")+'</div>'+
 pickupConfirmation()+
 '<p class="lc-guide-warning">Not every receiving lab is activated at every clinic. Verify current site approval, collection requirements and pickup arrangements before processing.</p></div>';
}
function log(){
 const f=form(),valid=Boolean(f&&/^https:\/\/forms\.cloud\.microsoft\/r\/[A-Za-z0-9]+$/.test(f.url));
 return '<div class="lc-sendout lc-sendout-log" id="lcSendoutGuide">'+selection("log")+
 '<div class="lc-log-outcome"><span class="lc-guide-eyebrow">LAB SENDOUT LOG</span>'+
 '<h2>'+E(markets[market].name)+'</h2><p>Use the <strong>'+E(markets[market].name)+'</strong> Sendout Log for routine specimens, STAT or special pickups, and special test kits shipped by UPS or FedEx. Choose the clinic within the form. Enter any pickup confirmation, carrier and shipment tracking details under <strong>Confirmation Number</strong>.</p>'+
 (valid?'<a class="lc-open-form" href="'+E(f.url)+'" target="_blank" rel="noopener noreferrer">Open '+E(markets[market].name)+' Sendout Log ↗</a>':'<p>Approved form link is not configured for this market.</p>')+
 '</div></div>';
}
function render(mode){if(!validSite())site=markets[market].sites[0][0];return mode==="log"?log():guide();}
function refresh(){
 const target=document.getElementById("lcSendoutGuide");if(!target)return;
 target.outerHTML=render(target.classList.contains("lc-sendout-log")?"log":"guide");
 const pickup=document.getElementById('lcNorcalPickupWorkflow');
 if(pickup)pickup.innerHTML=pickupConfirmation();
}
document.addEventListener("click",e=>{
 const trigger=e.target.closest("[data-lc-select]"),choice=e.target.closest("[data-lc-choice]");
 if(trigger){const field=trigger.dataset.lcSelect;open=open===field?"":field;refresh();const b=document.querySelector('[data-lc-select="'+field+'"]');if(b)b.focus();return;}
 if(choice){
  const field=choice.dataset.lcChoice,val=choice.dataset.lcValue;
  if(field==="market"&&markets[val]){market=val;site=markets[market].sites[0][0];focusedLab=null;}
  if(field==="site"&&markets[market].sites.some(x=>x[0]===val)){site=val;focusedLab=null;}
  open="";refresh();return;
 }
 if(open&&!e.target.closest(".lc-select-box")){open="";refresh();}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open){open="";refresh();}});
function select(nextMarket,nextClinic,nextLab){
 const locked=window.LAB_MARKET?.get();
 if((locked&&locked!==nextMarket)||!markets[nextMarket])return false;
 const ids={"bh-satellite":"annex","palo-alto":"pa","palm-beach":"palm","coral-gables":"coral"};
 market=nextMarket;
 const preferred=ids[nextClinic]||nextClinic;
 site=markets[market].sites.some(c=>c[0]===preferred)?preferred:markets[market].sites[0][0];
 open="";
 focusedLab=markets[market].labs.includes(nextLab)?nextLab:null;
 return true;
}
document.addEventListener('labcentral:marketchange',event=>{
 const next=event.detail?.market;
 if(!markets[next]||next===market)return;
 market=next;
 site=markets[market].sites[0][0];
 open='';
 focusedLab=null;
});
window.LAB_SENDOUT_MARKETS={render,select,pickupConfirmation,pickupSchedulingPoints,pickupSchedulingHtml,pickupSchedulingLabs,pickupSchedulingLead,kitPickupLabs};
})();