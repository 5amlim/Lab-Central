/* Region / site picker shared by Lab Send-outs and the Sendout Log. */
(function(){
"use strict";
const E=s=>String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const markets={
 socal:{name:"Southern California",sites:[["bh","Beverly Hills Flagship"],["annex","Beverly Hills La Cienega"],["sm","Santa Monica"],["mb","Manhattan Beach"]],labs:["quest","labcorp","cedars","pathmd"]},
 norcal:{name:"Northern California",sites:[["sf","San Francisco"],["pa","Palo Alto"]],labs:["quest","labcorp","pathmd"]},
 fl:{name:"Florida",sites:[["boca","Boca Raton"],["palm","Palm Beach"],["coral","Coral Gables"]],labs:["quest","labcorp","pathmd"]},
 ny:{name:"New York",sites:[["ues","Upper East Side"],["tribeca","Tribeca"],["hamptons","Hamptons"],["fifth","5th Avenue"],["gramercy","Gramercy"],["hudson","Hudson Yards"]],labs:["quest","labcorp"]}
};
// Official clinic street addresses, verified December 15, 2026.
const clinicAddresses={
 bh:'155 N San Vicente Blvd, Beverly Hills, CA 90211',
 annex:'99 N La Cienega Blvd, Suite 306, Beverly Hills, CA 90211',
 sm:'2811 Wilshire Blvd, Suite 850, Santa Monica, CA 90403',
 mb:'1000 N Sepulveda Blvd, Suite 150, Manhattan Beach, CA 90266',
 sf:'1005 Van Ness Ave, San Francisco, CA 94109',
 pa:'555 Middlefield Rd, Suite 102, Palo Alto, CA 94301',
 ues:'170 East 77th St, Lower Level, New York, NY 10075',
 fifth:'945 Fifth Avenue, New York, NY 10021',
 tribeca:'255 Greenwich St, 5th Floor, New York, NY 10007',
 gramercy:'11 East 22nd Street, 3rd Floor, New York, NY 10010',
 hudson:'503 West 35th Street, 3rd Floor, New York, NY 10001',
 hamptons:'760 Montauk Highway, Suite 2C, Water Mill, NY 11976',
 palm:'324 Royal Palm Way, Suite 100, Palm Beach, FL 33480',
 boca:'1905 Clint Moore Rd, Suite 303, Boca Raton, FL 33496',
 coral:'2333 Ponce de Leon Boulevard, Suite 302, Coral Gables, FL 33134'
};
const clinicAddress=id=>clinicAddresses[id]||'';
function clinicAddressRecords(region){
 return Object.entries(markets).filter(([key])=>!region||region===key)
  .flatMap(([market,m])=>m.sites.map(([id,name])=>({id,name,market,address:clinicAddress(id)})))
  .filter(x=>x.address);
}
function clinicAddressDirectory(region,excluded=[]){
 const rows=clinicAddressRecords(region).filter(x=>!excluded.includes(x.id));
 if(!rows.length)return '';
 return '<details class="clinic-address-directory"><summary>Clinic pickup addresses</summary><div class="clinic-address-list">'+rows.map(r=>
  '<div class="clinic-address-entry"><strong>'+E(r.name)+'</strong><span>'+E(r.address)+'</span><button type="button" data-nc-pickup-copy="'+E(r.address)+'" aria-label="Copy address for '+E(r.name)+'">Copy address</button><span class="nc-pickup-status" role="status"></span></div>'
 ).join('')+'</div><a class="clinic-address-source" href="https://www.sollishealth.com/locations" target="_blank" rel="noopener noreferrer">Sollis clinic directory ↗</a></details>';
}
const labs={
 quest:{title:"Quest Diagnostics",eyebrow:"QUEST",desc:"Use the Quest Lab Calculator to plan collection, select tubes and determine processing and transport requirements. Match the requisition to the ordered tests.",steps:["Enter the ordered tests in the Quest Lab Calculator. Review tube counts, specimen volumes, processing and temperature requirements. Verify any unclear requirements against the current Quest directory or approved regional STAT menu.","Separate routine and STAT bags and confirm temperature and QuantiFERON handling when ordered.","Separate sealed Quest bags by transport temperature: ambient bags in the clinic pickup bin, refrigerated bags in the refrigerator and frozen bags in the freezer. Use a lockbox only at clinics with a confirmed lockbox pickup that maintains the required temperature."],href:"https://testdirectory.questdiagnostics.com/test/home"},
 labcorp:{title:"Labcorp",eyebrow:"LABCORP",desc:"Use the Labcorp Lab Calculator to plan collection, select tubes and determine processing and transport requirements.",steps:["Enter the ordered tests in the Labcorp Lab Calculator. Review tube counts, specimen volumes, processing and temperature requirements, and confirm the matching order form.","Package according to temperature and priority; do not mix Labcorp specimens with another receiving lab.","Use the approved LabcorpLink pickup process or the site's scheduled courier."],href:"https://www.labcorplink.com/ui/"},
 cedars:{title:"Cedars-Sinai",eyebrow:"CEDARS",desc:"Southern California only. Cedars does not accept HMO patients. Use the Cedars Lab Calculator to look up tests and plan collection and processing.",steps:["Check Cedars acceptance and use the lab guide as a reference for the requested test and specimen source.","Choose the correct tube, swab or collection kit; confirm processing and temperature requirements.","Use the approved Cedars courier or Apollo procedure at the selected clinic."]},
 pathmd:{title:"PathMD",eyebrow:"TRIAL WORKFLOW",desc:"One approved specimen container per panel. Default ordering: Athena PCR PathMD order sets. Results go to the member’s chart but will not automatically match to the order.",steps:["Place the corresponding PCR PathMD order set in Athena for the requested panel.","If a paper requisition is needed as backup or required locally, complete it with full patient name and DOB (Dymo label), provider name and signature (Dr. B by default in SoCal; use the approved ordering provider in other markets), one panel name, ICD-10 code(s), collection date and specimen source.","Use a PathMD white-top tube for swab-based panels. Place fungal nail clippings directly into a sterile cup. Urine is accepted for PathMD UTI and STI panels, including STI with Vaginitis. For urine, mix the thick swab in a sterile urine cup 10 times and place the swab in the tube, no transfer pipette. For GI-17, collect stool on the thick swab from a sterile cup and place it into the tube, or collect a rectal swab and place it into the white-top tube.","Apply the patient’s Dymo label with name and DOB to the specimen container. Record collection date and time, actual specimen source, and collector initials. Follow the approved clinic courier workflow and document handoff. Results are faxed through Athena and matched to the chart by name and DOB, not automatically to the order."]}
};
let market=window.LAB_MARKET?.get()||"socal",site="bh",open="",focusedLab=null;
const validSite=()=>markets[market].sites.some(x=>x[0]===site);
const form=()=>window.LAB_SENDOUT_FORMS?.[market];
const chevron='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function dropdown(field,label,value,choices){
 return '<div class="lc-select-box"><div class="lc-select-label">'+E(label)+'</div>'+
 '<button type="button" class="lc-select-trigger" data-lc-select="'+field+'" aria-haspopup="true" aria-expanded="'+(open===field)+'">'+
 '<strong>'+E(value)+'</strong>'+chevron+'</button>'+
 (open===field?'<div class="lc-options" role="group" aria-label="'+E(label)+'">'+choices.map(([id,text])=>{
  const chosen=id===market;
  return '<button type="button" role="option" aria-selected="'+chosen+'" class="lc-option '+(chosen?"chosen":"")+'" data-lc-choice="'+field+'" data-lc-value="'+E(id)+'">'+E(text)+(chosen?'<span aria-hidden="true">✓</span>':'')+'</button>';
 }).join("")+'</div>':"")+'</div>';
}
function selection(mode="guide"){
 if(window.LAB_MARKET?.get())return "";
 const description=mode==="log"?"Choose a market to open its Sendout Log. Select the clinic within the Microsoft Form.":"Choose a market to view receiving labs and clinic pickup instructions.";
 return '<div class="lc-market-choice"><div class="lc-picker-lead"><strong>Choose market</strong><p>'+E(description)+'</p></div>'+
 '<div class="lc-picker-fields">'+dropdown("market","Market",markets[market].name,Object.entries(markets).map(([k,v])=>[k,v.name]))+'</div></div>';
}
function receivingLabSteps(l,region){
 const steps=labs[l].steps;
 const packing=l==="pathmd"?window.LAB_PATHMD_REFERENCE?.regionalPacking(region)||[]:[];
 return packing.length?[...steps.slice(0,-1),...packing.map(([title,body])=>title+": "+body),region==="norcal"?"Lab personnel or RN complete the Sendout Log before the outer FedEx bag is sealed. FDC places the insulated bag and protected lab slip inside the outer FedEx bag, seals it and applies the PathMD shipping label. San Francisco has scheduled pickup every day from 4:00–6:30 PM; no routine request is needed. Palo Alto schedules pickup from the Sollis cell phone by group texting Alexa Antone at (510) 703-7045 and Turquoise Glenn at (469) 722-1906 after the first specimen of the day. Text the pickup location only. If FedEx pickup is already scheduled and pending, no additional text is needed. If FedEx already picked up today, text to arrange pickup for the next day. Once scheduled, post ‘scheduled PathMD pickup’ in the NorCal Sendout Log group. Record the pickup confirmation when applicable and verify actual collection before closing. Follow up in the group text if pickup is missed.":"Seal the insulated bag and protected lab slip inside the outer FedEx bag. Apply the PathMD shipping label, call FedEx at 800-463-3339 to schedule pickup, and record the tracking number and confirmation in the Sendout Log.",steps.at(-1).replace("Apply the patient’s Dymo label with name and DOB to the specimen container. Record collection date and time, actual specimen source, and collector initials. Follow the approved clinic courier workflow and document handoff. ","")]:l==="pathmd"&&region==="socal"?steps.map(t=>t.replace("Apply the patient’s Dymo label with name and DOB to the specimen container. Record collection date and time, actual specimen source, and collector initials. Follow the approved clinic courier workflow and document handoff.","Complete the Lab Sendout Log before placing specimens in the designated pickup area for the automatic local courier; no pickup request is needed. Follow the clinic operating-day schedule.")):steps;
}
function receivingLabReference(l,region=market,clinic=site){
 const m=labs[l];if(!m)return null;
 const row=region==='socal'?socalPickupSchedule(l).find(r=>r[0]===clinic):null;
 return {title:m.title,description:m.desc,steps:receivingLabSteps(l,region),href:m.href||'',schedule:row?.[2]||''};
}
function labInfo(l){
 const m=labs[l],regional=market==="socal";
 let extra="";
 if(regional){
  const schedule=socalPickupSchedule(l);
  const row=schedule.find(r=>r[0]===site);
  if(row)extra='<div class="lc-site-note"><strong>Pickup · '+E(row[1])+'</strong><p>'+E(row[2])+'</p></div>';
 }
 if(!regional&&(l!=="pathmd"||market==="fl"))extra='<div class="lc-site-note"><strong>Site verification required</strong><p>Courier windows and activated receiving labs are not listed for this market. Open the receiving lab’s pickup instructions and call dispatch to confirm the clinic address, pickup window and STAT availability before staging specimens.</p></div>';
 return '<details class="lc-lab-detail" '+(l===(focusedLab||markets[market].labs[0])?'open':'')+'><summary><span class="lc-lab-sign">'+E(m.eyebrow)+'</span><span class="lc-lab-heading"><strong>'+E(m.title)+'</strong>'+(window.LAB_MARKET?.marketTag?.(l)?'<span class="lc-market-tag">'+E(window.LAB_MARKET.marketTag(l))+'</span>':'')+'<small>'+E(m.desc)+'</small></span><span class="lc-lab-chevron">'+chevron+'</span></summary><div class="lc-lab-content">'+
 '<ol>'+receivingLabSteps(l,market).map(v=>'<li>'+E(v)+'</li>').join("")+'</ol>'+extra+
 (m.href?'<a class="lc-lab-resource" target="_blank" rel="noopener noreferrer" href="'+m.href+'">Open receiving lab directory ↗</a>':'')+
 '</div></details>';
}
// Keep staged specimens at the required temperature until courier handoff.
// Standing courier routes are verified, not booked a second time.
const pickupLead="After processing, packing and completing the Sendout Log, verify the standing pickup or schedule a courier. Record any confirmation or tracking number. Keep staged specimens at the required temperature until handoff.";
function pickupOwner(region,lab){return lab==="cpmc"?"Lab Personnel / RN":region==="norcal"||["galleri","wyndly"].includes(lab)?"FDC":"Lab Personnel / RN";}
function pickupSchedulingLead(region){
 return pickupLead+(region==="fl"||region==="ny"?" Follow the clinic’s local pickup schedule.":"");
}
const socalSchedules={
 quest:[
 ["bh","Beverly Hills Flagship","Daily, 5–7 PM."],
 ["sm","Santa Monica","Mon–Fri, 8 PM; Sat–Sun, 8:30 PM. After closing, use the designated lockbox, leave a note on the clinic door and use appropriate temperature sleeves. Arrange building access."],
 ["mb","Manhattan Beach","Call 866-697-8378 to request pickup."],
 ["annex","La Cienega","Call 866-697-8378 to request pickup."]
 ],
 labcorp:[
 ["bh","Beverly Hills Flagship","Schedule by phone or online before 5 PM. Specify in-office pickup."],
 ["sm","Santa Monica","Schedule before 5 PM. Specify in-office or lockbox handoff; on weekends, request a call for building access."],
 ["mb","Manhattan Beach","Schedule before 5 PM. Specify in-office or lockbox handoff."],
 ["annex","La Cienega","Schedule before 5 PM. Specify in-office or lockbox handoff."]
 ],
 cedars:[
 ["bh","Beverly Hills Flagship","Routine pickup: Daily at 5 PM. After hours: Call Apollo the next morning for specimens collected after pickup."],
 ["sm","Santa Monica","Routine pickup: Call Cedars Mon–Fri before noon. Additional pickup: Call Apollo before 4 PM. Courier instructions: Request clinic pickup and delivery to the Cedars main lab."],
 ["mb","Manhattan Beach","Call Apollo for pickup."],
 ["annex","La Cienega","Call Apollo for pickup."]
 ],
 pathmd:[
 ["bh","Beverly Hills Flagship","Daily at 12:30 AM, inside the lab."],
 ["sm","Santa Monica","Daily at 11:30 PM, designated lockbox."],
 ["mb","Manhattan Beach","Mon–Sat, 4:30–5:30 PM. Use the designated lockbox after closing. No pickup Sunday (clinic closed)."],
 ["annex","La Cienega","Mon–Fri, before 5 PM. Use the designated lockbox after 6 PM (clinic closing). No pickup Saturday or Sunday (clinic closed)."]
 ]
};
function socalPickupSchedule(lab){return socalSchedules[lab]||[];}
// Quest account references by market and clinic.
const questClinicAccounts={
 socal:[['bh','Beverly Hills Flagship','90211393'],['sm','Santa Monica','90401021'],['mb','Manhattan Beach','90266060'],['annex','La Cienega (Beverly Hills Annex)','90211560']],
 norcal:[['sf','San Francisco','94109026'],['pa','Palo Alto','94301027']],
 ny:[['ues','Upper East Side','48000151','48046353'],['tribeca','Tribeca','48050010'],['hamptons','Hamptons','48049895'],['fifth','5th Avenue','48002624'],['gramercy','Gramercy','48053433'],['hudson','Hudson Yards','48006907'],['hq','NY - HQ','48000143']],
 fl:[['palm','Palm Beach','39725605'],['boca','Boca Raton','11560194'],['coral','Coral Gables','11560194']]
};
const labcorpClinicAccounts={bh:'04153125',sm:'04166630'};
function clinicPickupSchedule(region,lab){
 if(region==='socal'&&lab==='labcorp')return socalPickupSchedule(lab).map(([id,name,schedule])=>[id,name,schedule,labcorpClinicAccounts[id]?[{label:'Labcorp account',number:labcorpClinicAccounts[id]}]:[]]);
 if(region==='norcal'&&lab==='quest')return [];
 if(lab!=='quest')return region==='socal'?socalPickupSchedule(lab):[];
 return (questClinicAccounts[region]||[]).map(([id,name,current,legacy])=>{
  const schedule=region==='socal'?socalPickupSchedule('quest').find(row=>row[0]===id)?.[2]:null;
  return [id,name,schedule||'Pickup instructions pending update. Confirm the local pickup arrangements.',[{label:legacy?'Current account':'Quest account',number:current},...(legacy?[{label:'Legacy account',number:legacy}]:[])]];
 });
}

function socalPickupText(lab,clinic){
 const aliases={"bh-satellite":"annex","lc":"annex","bh-annex":"annex"};
 const row=socalPickupSchedule(lab).find(r=>r[0]===(aliases[clinic]||clinic));
 return row?row[2]:"Confirm the clinic’s approved pickup schedule.";
}
// Kit-specific carrier instructions shared across all markets.
function kitPickupLabs(region){const notify=region==='norcal'?' Notify lab personnel once pickup is confirmed.':'';return [
 {id:'galleri',name:'Galleri (FedEx)',sub:'Multi-cancer early detection tests',method:'Online or phone',modes:{
  online:{label:'Online',method:'FedEx online request',url:'https://www.fedex.com/secure-login/#/credentials',steps:[
   'Sign in to FedEx using the clinic account.',
   'Under Today’s pickups, select SCHEDULE A PICKUP.',
   'Choose the clinic contact and pickup address.',
   'Select the package type from the shipping label.',
   'Enter the package count and weight.',
   'Choose the pickup date.',
   'Enter the actual ready time and staffed closing time.',
   'Select Schedule pickup and save the confirmation.'],cues:{1:['Today’s pickups','VIEW MY PICKUPS','SCHEDULE A PICKUP'],2:['1. Pickup Address','Contact name: approved clinic contact','Pickup address: selected clinic'],7:['FedEx pickup','Schedule pickup']},
   after:'Record the tracking number and pickup confirmation in the Sendout Log.'+notify,
   timing:'Collection days: Monday–Friday. Avoid routine weekend draws.\nBefore drawing: Request FedEx pickup before noon (local time) and confirm same-day shipment.\nFridays & holidays: Check your clinic’s pickup cutoff, especially on Fridays and before holidays.\nIf shipping is delayed: Keep the collected kit at room temperature. Do not refrigerate or freeze. Call GRAIL at 833-694-2553.'},
  phone:{label:'Phone',method:'Call FedEx',phone:'800-463-3339',phoneLabel:'FedEx pickup',phoneSource:pickupContactSources.fedex,
   ready:['Prepaid label and tracking number','Clinic address, contact name and phone','Package count, weight and service on label','Ready time, closing time and pickup location'],
   steps:['Call FedEx and say “Schedule a pickup.”','Provide the prepaid label tracking number and clinic details. Confirm any pickup charges before accepting.','Confirm the pickup window and request a confirmation number.'],
   script:'Hi, this is Sollis Health. I need a pickup for a prepaid FedEx shipment containing a lab specimen. I have the tracking number ready. Our clinic is at [address], the package is ready at [time], and we close at [time]. Pickup is at [location]. Can you confirm the pickup window and give me a confirmation number?',
   after:'Record the tracking number and pickup confirmation in the Sendout Log.'+notify,
   timing:'Collection days: Monday–Friday. Avoid routine weekend draws.\nBefore drawing: Request FedEx pickup before noon (local time) and confirm same-day shipment.\nFridays & holidays: Check your clinic’s pickup cutoff, especially on Fridays and before holidays.\nIf shipping is delayed: Keep the collected kit at room temperature. Do not refrigerate or freeze. Call GRAIL at 833-694-2553.'
  }}},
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
   'Read and accept the Terms & Conditions, then complete the request. Record the confirmation or tracking number.'+notify],cues:{1:['Quick Tools','Track a Package · Find USPS Locations','Schedule a Pickup'],6:['Package details','Estimate the total weight (lbs)']}}}}
];}

function kitIcon(type){
 const shapes={
  calendar:'<rect x="5" y="7" width="26" height="24" rx="3"/><path d="M5 14h26M12 4v6M24 4v6M11 21h4m6 0h4m-14 5h4"/>',
  clock:'<circle cx="18" cy="18" r="13"/><path d="M18 10v9l6 3"/>',
  alert:'<path d="M18 5 33 30H3L18 5Z" stroke-linejoin="round"/><path d="M18 14v7m0 4v1"/>',
  clipboard:'<rect x="8" y="6" width="21" height="26" rx="3"/><rect x="13" y="3" width="11" height="7" rx="2" fill="#fff"/><path d="m12 17 2 2 4-4m-6 10 2 2 4-4m3-5h4m-4 8h4"/>',
  tubes:'<rect x="7" y="7" width="9" height="25" rx="4"/><rect x="21" y="7" width="9" height="25" rx="4"/><path d="M7 20h9m5 0h9" stroke="#a7607d"/><path d="M6 5h11v6H6zM20 5h11v6H20z" fill="#b6a6a1" stroke="#82716e"/>',
  box:'<path d="m4 12 14-7 14 7-14 7-14-7Zm0 0v15l14 6 14-6V12M18 19v14M11 9l14 7v7"/>',
  handoff:'<rect x="3" y="9" width="19" height="17" rx="2"/><path d="M22 15h6l5 6v5H22M3 26h3m8 0h10"/><circle cx="10" cy="27" r="4" fill="#fff"/><circle cx="28" cy="27" r="4" fill="#fff"/>',
  drop:'<path d="M18 4c-4 7-11 13-11 19a11 11 0 0 0 22 0c0-6-7-12-11-19Z"/><path d="M12 24a6 6 0 0 0 6 5"/>'
 };
 return '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(shapes[type]||shapes.clipboard)+'</svg>';
}
// These visual cues summarize the existing written instructions; the kit IFU remains authoritative.
function galleriStepVisual(i){
 const tick='<path d="m3 7 3 3 6-7" fill="none" stroke="#4e8b79" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
 const check=(label)=>'<span class="galleri-visual-check"><svg viewBox="0 0 15 15" aria-hidden="true">'+tick+'</svg>'+label+'</span>';
 const tube=(x)=>'<g transform="translate('+x+' 0)"><rect x="7" y="15" width="18" height="62" rx="8" fill="#fff" stroke="#a99aa4" stroke-width="1.5"/><path d="M8 38h16v30a8 8 0 0 1-16 0Z" fill="#b96b86" opacity=".8"/><rect x="5" y="9" width="22" height="12" rx="3" fill="#b5a7a1" stroke="#8b7e78"/><rect x="8" y="29" width="16" height="22" rx="2" fill="#faf7f5" stroke="#d8ccca"/><path d="M11 34h10m-10 4h10m-10 4h6" stroke="#aa9c9a" stroke-width="1.2"/></g>';
 const frame=(body)=>'<svg viewBox="0 0 154 84" aria-hidden="true" class="galleri-diagram">'+body+'</svg>';
 const visuals=[
  '<div class="galleri-visual-checks">'+check('Order &amp; patient ID')+check('Requisition &amp; tube expiry')+check('Same-day pickup confirmed')+'</div><div class="galleri-visual-note"><b>Before 12 PM</b> Request pickup</div>',
  '<div class="galleri-draw-visual">'+frame(tube(9)+tube(44)+'<g transform="translate(97 19)" fill="none" stroke="#7e729c" stroke-width="2" stroke-linecap="round"><path d="M4 24a19 19 0 1 1 27 13"/><path d="m27 29 4 8 9-2"/><g transform="translate(18 11) rotate(45 6 13)"><rect x="2" y="4" width="9" height="25" rx="4" fill="#fff"/><rect x="1" y="1" width="11" height="6" rx="1" fill="#b5a7a1" stroke="#8b7e78"/></g></g>')+'<div class="galleri-draw-labels"><span><b>2 × 10 mL</b>Streck cfDNA tubes</span><span><b>10 inversions</b>Per tube, gently</span></div></div>',
  '<a class="galleri-packing-visual" href="assets/specialty-kits/galleri-packing.webp" data-image-zoom aria-label="Enlarge manufacturer packing instructions"><img src="assets/specialty-kits/galleri-packing.webp" alt="Manufacturer diagram: tubes in specimen bag, bag with gel pack, pouch in return box" loading="lazy"><span>View packing diagram ↗</span></a><div class="galleri-visual-note"><b>Ambient only</b> No centrifuge, fridge or freezer</div>',
  '<div class="galleri-visual-checks">'+check('Complete Sendout Log')+check('Notify FDC if pickup is not yet confirmed')+check('Record tracking / confirmation')+'</div><div class="galleri-visual-note"><b>Same-day shipment</b> Confirm pickup</div>',
  '<div class="galleri-delay-visual">'+frame('<circle cx="40" cy="40" r="27" fill="#fff" stroke="#b4a4bf" stroke-width="2"/><path d="M40 22v18l12 7" stroke="#75618f" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(89 12)" stroke="#847594" stroke-width="1.7" fill="none"><rect x="1" y="0" width="35" height="59" rx="6" fill="#fff"/><path d="M13 7h11M14 51h9" stroke-linecap="round"/><path d="M12 18c-5 9 7 21 15 17l-3-7-5 2-5-6 2-5Z" fill="#eee8f4"/></g>')+'<div class="galleri-visual-note"><b>Call GRAIL</b> 833-694-2553</div><small>Keep packed kit at room temperature.</small></div>'
 ];
 return '<div class="galleri-instruction-visual">'+(visuals[i]||'')+'</div>';
}
function galleriOverview(){
 return `<section class="galleri-clinical galleri-overview" data-galleri-clinical-facts aria-label="Galleri clinical information">
  <header class="galleri-clinical-heading">
   <div class="galleri-heading-main">
    <span class="galleri-overview-art" aria-hidden="true"><svg viewBox="0 0 116 78" fill="none"><rect x="1" y="1" width="114" height="76" rx="14" fill="#f7f4fa"/><circle cx="82" cy="38" r="27" fill="#f0edf7"/><g transform="translate(15 9) rotate(-18 18 30)" stroke-linejoin="round"><rect x="10" y="13" width="17" height="48" rx="8.5" fill="#fff" stroke="#9b8eab" stroke-width="1.5"/><path d="M11 39h15v13a7.5 7.5 0 0 1-15 0Z" fill="#dca8be"/><rect x="8" y="8" width="21" height="11" rx="3" fill="#c2b3be" stroke="#a797a4" stroke-width="1.2"/><path d="M15 25v8" stroke="#ddd5e5" stroke-width="2" stroke-linecap="round"/></g><g stroke-linecap="round" stroke-width="2"><path d="M70 12c0 16 22 18 22 30S70 57 70 66" stroke="#8270a4"/><path d="M92 12c0 16-22 18-22 30s22 15 22 24" stroke="#ba87a6"/><path d="M72 17h18m-13 10h8m-10 23h12m-15 10h18" stroke="#c0b4cf" stroke-width="1.4"/></g><circle cx="49" cy="22" r="2" fill="#c5b5d6"/><circle cx="54" cy="55" r="3" fill="#e1c8d9"/></svg></span>
    <div class="galleri-heading-copy"><h3>About Galleri</h3><p class="galleri-overview-subtitle">Multi-cancer early detection</p></div>
   </div>
   <a class="galleri-pdf" href="assets/reference-pdfs/galleri-facts.pdf" target="_blank" rel="noopener noreferrer" aria-label="View Galleri Facts PDF, opens in a new tab"><span class="galleri-pdf-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M9 13h6m-6 4h6"/></svg></span><span class="galleri-pdf-copy"><strong>Galleri Facts</strong><small>Pre-approval reference · PDF</small></span><span class="galleri-pdf-arrow" aria-hidden="true">↗</span></a>
  </header>
  <div class="galleri-approval">
   <div class="galleri-approval-main">
    <span class="galleri-approval-check" aria-hidden="true">✓</span>
    <div>
     <div class="galleri-approval-title"><strong>FDA approved</strong><span>December 15, 2026 · PMA P260005</span></div>
     <p>Previously offered as a laboratory-developed test (LDT) since 2021.</p>
    </div>
   </div>
   <a class="galleri-fda-link" href="https://www.fda.gov/medical-devices/recently-approved-devices/galleri-p260005" target="_blank" rel="noopener noreferrer">FDA approval &amp; labeling <span aria-hidden="true">↗</span></a>
  </div>
  <p class="galleri-description">Galleri is a prescription-only multi-cancer detection blood test that looks for cancer-associated methylation patterns in cell-free DNA. GRAIL reports detection of signals from approximately <strong>100 cancer types and subtypes</strong>; detection varies by type and stage.</p>
  <div class="galleri-use-grid">
   <div class="galleri-use-item">
    <h4>Who is it for?</h4>
    <strong>Adults age 50 and older</strong>
    <p>Not for patients already being checked for possible cancer or referred for further cancer testing.</p>
   </div>
   <div class="galleri-use-item">
    <h4>What does it do?</h4>
    <strong>Screens for signs of cancer</strong>
    <p>Galleri cannot diagnose cancer. Patients should still get their recommended cancer screenings.</p>
   </div>
   <div class="galleri-use-item galleri-use-extra">
    <h4>History of cancer</h4>
    <strong>A past cancer diagnosis alone is not an automatic exclusion</strong>
    <ul class="galleri-use-points">
     <li><b>Diagnosed within the past 3 years:</b> Test performance has not been studied in patients with invasive cancer or blood cancer.</li>
     <li><b>Cytotoxic chemotherapy or therapeutic radiation:</b> Do not use Galleri during treatment or within 12 months of receiving either.</li>
    </ul>
    <a class="galleri-use-source" href="https://www.accessdata.fda.gov/cdrh_docs/pdf26/P260005b.pdf#page=2" target="_blank" rel="noopener noreferrer">FDA contraindications and limitations ↗</a>
   </div>
   <div class="galleri-use-item galleri-use-extra">
    <h4>Insurance coverage</h4>
    <strong>FDA approval does not guarantee coverage</strong>
    <p>Coverage is limited. TRICARE covers eligible beneficiaries with prior authorization. Patients with other insurance should confirm coverage before testing.</p>
    <p>Continue the collection and pickup steps below.</p>
    <a class="galleri-use-source" href="https://tricare.mil/CoveredServices/IsItCovered/GRAIL-Galleri" target="_blank" rel="noopener noreferrer">TRICARE coverage and eligibility ↗</a>
   </div>
  </div>
  <details class="galleri-details"><summary><span>Clinical performance &amp; result interpretation</span></summary><div class="galleri-details-body"><p><b>PATHFINDER 2 (PMA data, reported by GRAIL):</b> False-positive rate 0.15%; positive predictive value 77%; predicted Cancer Signal Origin accuracy 94.3%. Among cancers detected by Galleri, 49% were stage I or II. These are study-specific estimates, not individual patient probabilities.</p><p><b>Limitations:</b> Sensitivity varies by cancer type and stage. A cancer mortality benefit has not been established. Both false-positive and false-negative results are possible.</p><ul><li><b>No Cancer Signal Detected:</b> Cancer remains possible. Continue recommended routine screening and evaluate symptoms when clinically indicated.</li><li><b>Cancer Signal Detected:</b> Requires diagnostic evaluation to establish whether cancer is present. The predicted Cancer Signal Origin can help guide that evaluation.</li></ul><p><b>Payment:</b> GRAIL announced a new direct self-pay price of $799 (previously $949) on December 15, 2026. Sollis-specific pricing has not been confirmed. Patients may confirm HSA/FSA eligibility with their plan administrator.</p><p><small>Sources: <a href="https://www.fda.gov/medical-devices/recently-approved-devices/galleri-p260005" target="_blank" rel="noopener noreferrer">FDA approval record</a> and <a href="https://grail.com/press-releases/fda-approves-grails-galleri-as-the-first-and-only-approved-multi-cancer-detection-test/" target="_blank" rel="noopener noreferrer">GRAIL announcement, December 15, 2026</a>. The existing Galleri Facts PDF predates FDA approval and may contain older indications or performance figures.</small></p></div></details>
 </section>`;
}

function wyndlyOverview(){
 const art='<svg viewBox="0 0 116 78" fill="none" aria-hidden="true"><rect x="1" y="1" width="114" height="76" rx="14" fill="#edf5fb"/><rect x="15" y="15" width="53" height="49" rx="5" fill="#fff" stroke="#9bb2c9" stroke-width="1.5"/><path d="M23 23h37M23 28h25" stroke="#a7bbce" stroke-width="2" stroke-linecap="round"/><circle cx="34" cy="43" r="7" fill="#b96d83" opacity=".8"/><circle cx="51" cy="43" r="7" fill="#b96d83" opacity=".8"/><path d="M87 16c-4 8-12 17-12 25a12 12 0 0 0 24 0c0-8-8-17-12-25Z" fill="#d4a0b2" stroke="#af7188" stroke-width="1.5"/><path d="M81 42a6 6 0 0 0 6 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
 const doc='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M9 13h6m-6 4h6"/></svg>';
 return '<section class="galleri-clinical wyndly-clinical" aria-label="Wyndly test information"><header class="galleri-clinical-heading"><div class="galleri-heading-main"><span class="galleri-overview-art">'+art+'</span><div class="galleri-heading-copy"><span class="galleri-kicker">ENVIRONMENTAL ALLERGY TESTING</span><div class="galleri-title-line"><h3>About Wyndly</h3><span class="galleri-screening-tag">Fingerstick kit</span></div></div></div><a class="galleri-pdf" href="https://www.wyndly.com/pages/allergy-test-how-to" target="_blank" rel="noopener noreferrer"><span class="galleri-pdf-icon">'+doc+'</span><span class="galleri-pdf-copy"><strong>Collection guide</strong><small>Wyndly · Manufacturer instructions</small></span><span class="galleri-pdf-arrow" aria-hidden="true">↗</span></a></header><p>The standard Wyndly environmental allergy kit uses a fingerstick blood sample collected on the supplied collection card. Verify the kit type before collecting and follow its specific instructions.</p><div class="galleri-eligibility wyndly-registration"><div><b>Register the kit before collection</b><p>Registration is required for processing. Verify the patient and kit information.</p></div><a class="specialty-log-link" href="https://register.wyndly.com/" target="_blank" rel="noopener noreferrer">Register kit ↗</a></div></section>';
}
function wyndlyStepVisual(i){
 const check=label=>'<span class="galleri-visual-check"><svg viewBox="0 0 15 15" aria-hidden="true"><path d="m3 7 3 3 6-7" fill="none" stroke="#4e8b79" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'+label+'</span>';
 const frame=body=>'<svg viewBox="0 0 154 84" aria-hidden="true" class="galleri-diagram">'+body+'</svg>';
 const visuals=[
  '<div class="galleri-visual-checks">'+check('Verify order &amp; patient ID')+check('Confirm kit type')+check('Register the kit')+'</div><div class="galleri-visual-note"><b>Required</b><a href="https://register.wyndly.com/" target="_blank" rel="noopener noreferrer">Register kit ↗</a></div>',
  '<a class="galleri-packing-visual" href="assets/specialty-kits/wyndly-collection.webp" data-image-zoom aria-label="Enlarge Wyndly fingerstick collection instructions"><img src="assets/specialty-kits/wyndly-collection.webp" alt="Wyndly manufacturer diagram showing fingerstick and blood placement on the collection card" loading="lazy"><span>View collection diagram ↗</span></a><div class="galleri-visual-note"><b>Fill the circles</b> Do not smear. Label with name and DOB.</div>',
  frame('<rect x="8" y="12" width="66" height="59" rx="5" fill="#fff" stroke="#a5b8cd" stroke-width="1.5"/><path d="M16 20h50m-50 6h32" stroke="#a5b8cd" stroke-width="1.5"/><circle cx="27" cy="43" r="8" fill="#bc788d"/><circle cx="52" cy="43" r="8" fill="#bc788d"/><path d="M18 65h45" stroke="#a5b8cd"/><circle cx="113" cy="42" r="27" fill="#fff" stroke="#91a9c3" stroke-width="2"/><path d="M113 23v19l12 7" stroke="#53799e" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M27 77h26" stroke="#a5b8cd" stroke-width="1.5"/>')+'<div class="galleri-visual-note"><b>Air dry at least 20 min</b> Wait until fully dry before packing.</div><div class="wyndly-pack-sequence"><span>Specimen bag</span><span aria-hidden="true">→</span><span>Protective box</span><span aria-hidden="true">→</span><span>Prepaid mailer</span></div>',
  '<div class="galleri-visual-checks">'+check('Complete Sendout Log')+check('Notify FDC if pickup is not yet confirmed')+check('Record tracking / confirmation')+'</div><div class="galleri-visual-note"><b>USPS</b> Schedule pickup and mail promptly.</div>'
 ];
 return '<div class="galleri-instruction-visual wyndly-instruction-visual">'+(visuals[i]||'')+'</div>';
}
function specialtyTesting(selectedKit,logoTile,separatePickup=false){
 const region=window.LAB_MARKET?.get(),notify=region==='norcal'?' Notify lab personnel once pickup is confirmed.':'';
 const guideData={
  galleri:{title:"Galleri",subtitle:"Multi-cancer early detection · FedEx",
   images:[
    ["galleri-kit.webp","Galleri specimen collection kit box","Galleri standard collection kit","Photo from GRAIL’s clinician guide","https://assets.galleri.com/statics/Downloads/Galleri-Discussion-Guide-for-HCPs_FINAL.pdf#page=4"],
    ["galleri-packing.webp","GRAIL diagrams showing the two blood tubes entering the biohazard bag, the bag and gel pack, and the pouch entering the return box","Packing the standard kit","Illustrations from GRAIL’s kit instructions","https://assets.galleri.com/statics/Downloads/Standard-Galleri-Kit-Sample-Collection-Instructions_V2_pages.pdf#page=5"]
   ],recommendation:[["Monday–Friday","Schedule FedEx pickup before 12:00 PM local time to allow for same-day shipment. Confirm pickup before drawing."],["Friday draws","Verify the clinic’s pickup cutoff and transit arrangements before collection."],["Avoid","Routine weekend draws and collections before shipping holidays."]],
   steps:[
    ["Before collection","Verify the provider order, patient identifiers, current kit instructions, requisition and tube expiration. Request FedEx pickup before noon and confirm same-day shipment before drawing."],
    ["Collect and label","Use the supplied two 10 mL Streck cell-free DNA tubes for the standard kit. Fill both completely and gently invert each 10 times. Complete the kit labels and paper or electronic requisition according to the current instructions."],
    ["Pack at ambient temperature","Use the supplied biohazard bag, absorbent material, ambient gel pack, foil pouch and return box. Do not centrifuge, refrigerate or freeze. Follow the kit instructions for packing and seal the box."],
    ["Document and hand off","Lab personnel, RN, or Front Desk complete the Sendout Log. Notify FDC if pickup is not yet confirmed. FDC confirms pickup and records tracking and pickup confirmation."+notify+" Keep the sealed kit at the required transport temperature until the courier arrives; confirm the handoff location with FDC."],
    ["If pickup is delayed","Contact GRAIL at 833-694-2553 for instructions. Keep the packed kit at room temperature. The laboratory requests shipment within 24 hours; the standard kit directs same-day shipping. Specimen stability is not permission to hold for a weekend."]],
   resources:[["FDA approval & labeling (P260005)","https://www.fda.gov/medical-devices/recently-approved-devices/galleri-p260005"],["GRAIL approval announcement","https://grail.com/press-releases/fda-approves-grails-galleri-as-the-first-and-only-approved-multi-cancer-detection-test/"],["Galleri Facts (pre-approval PDF)","assets/reference-pdfs/galleri-facts.pdf"],["GRAIL specimen collection instructions","https://assets.galleri.com/statics/Downloads/Standard-Galleri-Kit-Sample-Collection-Instructions_V2_pages.pdf"],["GRAIL laboratory and holiday guidance","https://www.galleri.com/lab-info"]],support:"GRAIL Customer Service: 833-694-2553 · customerservice@grail.com"},
  wyndly:{title:"Wyndly Allergy",subtitle:"Environmental allergy testing · USPS",
   images:[
    ["wyndly-kit.webp","Wyndly Allergy Test Kit box with the collection card, lancets, gauze and supplies","Wyndly Allergy Test Kit","Photo from Wyndly","https://www.wyndly.com/products/at-home-allergy-test"],
    ["wyndly-collection.webp","Wyndly diagram showing lancet placement at the side of the finger and correct blood placement on the collection card","Fingerstick and collection card","Illustration from Wyndly’s kit guide","https://www.wyndly.com/pages/allergy-test-how-to"]
   ],recommendation:[["Before testing","Confirm current kit instructions and USPS collection availability."],["Preferred timing","Collect on weekdays and mail promptly."],["Shipping","Follow Wyndly’s kit-specific shipping instructions."]],
   steps:[
    ["Before collection","Verify the order, patient identity and kit type. Register the kit with Wyndly; registration is required for processing."],
    ["Collect the specimen","For the standard fingerstick kit, follow Wyndly’s instructions and fill the collection card circles with blood drops without smearing. Label the card with the patient name and date of birth. If a different kit is supplied, follow its specific instructions."],
    ["Dry and pack","Allow the card to air dry for at least 20 minutes or until fully dry. Place it in the provided specimen bag, protective box and prepaid mailer."],
    ["Document and hand off","Lab personnel, RN, or Front Desk complete the Sendout Log. Notify FDC if pickup is not yet confirmed. FDC schedules USPS pickup and records tracking or confirmation."+notify]],
   resources:[["Wyndly collection and shipping guide","https://www.wyndly.com/pages/allergy-test-how-to"],["Wyndly registration","https://register.wyndly.com/"]],support:"Wyndly: text 720-730-9988 · care@wyndly.com"}
 };
 const shots={galleri:{1:["fedex-todays-pickups.webp","FedEx pickup menu"],2:["fedex-pickup-address.png","FedEx pickup address"],7:["fedex-schedule-pickup.webp","FedEx schedule pickup"]},wyndly:{1:["usps-quick-tools.webp","USPS Quick Tools"],6:["usps-package-weight.webp","USPS package weight"]}};

 const esc=E, kit=kitPickupLabs(region).find(k=>k.id===selectedKit);
 if(!kit)return '';
 const g=guideData[kit.id],keys=Object.keys(kit.modes),defaultMethod=kit.id==='galleri'?'online':keys[0];
 const methodNames={online:'FedEx online',phone:'Call FedEx',main:'USPS online'};
 const images=g.images.map(([file,alt,title,credit,url])=>{
  const path='assets/specialty-kits/'+file;
  return '<figure class="specialty-kit-figure"><a href="'+path+'" data-image-zoom aria-label="Zoom '+esc(title)+'">'+
   '<img src="'+path+'" alt="'+esc(alt)+'"></a><figcaption><strong>'+esc(title)+'</strong> <a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(credit)+'</a></figcaption></figure>';
 }).join('');
 const stepLabels={
  online:['Sign in to FedEx','Schedule a pickup','Confirm pickup address','Select package type','Enter count and weight','Choose pickup date','Set ready and closing times','Submit and save confirmation'],
  phone:['Call FedEx','Provide shipment details','Confirm pickup window'],
  main:['Sign in to USPS','Schedule a pickup','Check availability','Select reception','Choose pickup date','Enter package quantities','Enter estimated weight','Complete materials declaration','Submit and record confirmation']
 };
 const methodPanel=(l,key,m)=>{
  return '<div class="specialty-method-content" id="specialty-pickup-'+key+'" data-specialty-method-panel="'+key+'"'+(key===defaultMethod?'':' hidden')+'>'+
   (m.url?'<div class="specialty-carrier-bar">'+(l.id==="galleri"?'<span class="pickup-fedex-wordmark" aria-label="FedEx"><span>Fed</span><span>Ex</span></span>':'<span class="specialty-usps-brand">USPS</span>')+'<a class="nc-pickup-portal" href="'+esc(m.url)+'" target="_blank" rel="noopener noreferrer">Open '+(l.id==="galleri"?"FedEx":"USPS")+' portal ↗</a></div>':'')+
   (m.phone?'<div class="nc-pickup-key"><span class="pickup-fedex-wordmark" aria-hidden="true"><span>Fed</span><span>Ex</span></span><small>FEDEX PICKUP</small><a href="tel:'+esc(m.phone)+'">'+esc(m.phone)+'</a></div>':'')+
   (m.ready?.length?'<div class="nc-galleri-ready"><strong>Have ready</strong><ul>'+m.ready.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>':'')+
   (m.script?'<div class="nc-galleri-script"><strong>What to say</strong><p>'+esc(m.script)+'</p></div>':'')+
   '<ol class="nc-pickup-steps">'+m.steps.map((step,i)=>{const shot=key!=="phone"&&shots[l.id]?.[i];return '<li data-pickup-step-label="'+esc(stepLabels[key]?.[i]||step)+'"><span aria-hidden="true">'+(i+1)+'</span><div>'+esc(step)+(shot?'<div class="nc-pickup-cue"><small>ACTUAL PORTAL SCREEN · MAY 2026</small><a href="assets/pickup-screens/'+shot[0]+'" target="_blank" rel="noopener noreferrer"><img loading="lazy" src="assets/pickup-screens/'+shot[0]+'" alt="'+esc(shot[1])+'" style="display:block;max-width:100%;height:auto"></a></div>':'')+'</div></li>';}).join('')+'</ol>'+
   (m.after?'<div class="nc-galleri-after"><strong>After scheduling</strong><p>'+esc(m.after)+'</p></div>':'')+'</div>';
 };
 return '<div class="lc-sendout specialty-testing" data-specialty-testing><div class="specialty-body">'+
  '<section class="specialty-kit" data-specialty-kit-panel="'+kit.id+'" aria-labelledby="specialty-kit-title">'+
  '<header class="specialty-kit-heading">'+(separatePickup?'':logoTile(kit.id,'package'))+'<div><h2 id="specialty-kit-title">'+esc(separatePickup?'Collection & testing':g.title)+'</h2><p>'+esc(g.subtitle)+'</p></div>'+
  (separatePickup?'':'<a class="specialty-log-link specialty-jump" href="#specialty-pickup-heading" data-specialty-jump>Pickup &amp; scheduling</a>')+'</header>'+
  (kit.id==='galleri'?galleriOverview():wyndlyOverview())+
  '<div class="specialty-kit-photos">'+images+'</div>'+
  '<div class="specialty-recommendation specialty-timing"><strong>Collection recommendation</strong><ul>'+g.recommendation.map(([label,detail],i)=>'<li><span class="specialty-timing-icon" aria-hidden="true">'+kitIcon(i===0?'calendar':i===1?'clock':'alert')+'</span><div><b>'+esc(label)+'</b><p>'+esc(detail)+'</p></div></li>').join('')+'</ul></div>'+
  '<section class="nc-pickup-panel specialty-section"><header class="nc-pickup-head"><div><h3>Collection &amp; handoff</h3><span class="specialty-owner">Lab Personnel / RN</span></div><button type="button" class="specialty-log-link" data-go="sendout-log">Sendout Log</button></header>'+
  '<ol class="nc-pickup-steps specialty-collection-steps'+(kit.id==='galleri'?' galleri-collection-steps':' galleri-collection-steps wyndly-collection-steps')+'">'+g.steps.map(([t,d],i)=>'<li><span aria-hidden="true">'+(i+1)+'</span><div><strong>'+esc(t)+'</strong><p>'+esc(d)+'</p></div>'+(kit.id==='galleri'?galleriStepVisual(i):wyndlyStepVisual(i))+'</li>').join('')+'</ol></section>'+
  (separatePickup?'':'<section class="nc-pickup-panel specialty-section" data-specialty-scheduling><header class="nc-pickup-head"><div><h3 id="specialty-pickup-heading" tabindex="-1">Schedule specimen pickup</h3><span class="specialty-owner">FDC</span></div>'+
  '<div class="nc-pickup-seg" role="group" aria-label="Scheduling method">'+keys.map(key=>'<button type="button" data-specialty-method="'+key+'" aria-controls="specialty-pickup-'+key+'" aria-pressed="'+String(key===defaultMethod)+'">'+esc(methodNames[key])+'</button>').join('')+'</div></header>'+
  keys.map(key=>methodPanel(kit,key,kit.modes[key])).join('')+'</section>')+
  '<section class="specialty-resources"><h3>Manufacturer resources</h3><p>'+esc(g.support)+'</p><div>'+g.resources.map(([t,u])=>'<a class="nc-pickup-portal" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+' ↗</a>').join('')+'</div></section></section></div></div>';
}
document.addEventListener("click",e=>{
 const button=e.target.closest?.("[data-specialty-method],[data-specialty-jump]");
 if(!button)return;
 const root=button.closest("[data-specialty-testing]");
 if(!root)return;
 if(button.hasAttribute("data-specialty-jump")){
  e.preventDefault();
  const heading=root.querySelector("#specialty-pickup-heading");
  heading?.focus({preventScroll:true});
  heading?.scrollIntoView({block:"start"});
  return;
 }
 const section=button.closest("[data-specialty-scheduling]");
 if(!section)return;
 const key=button.dataset.specialtyMethod;
 section.querySelectorAll("[data-specialty-method]").forEach(t=>t.setAttribute("aria-pressed",String(t===button)));
 section.querySelectorAll("[data-specialty-method-panel]").forEach(p=>p.hidden=p.dataset.specialtyMethodPanel!==key);
});
// Publicly listed regional support contacts; not confirmed Sollis-account dispatch lines.
const pickupContactSources={
 quest:'https://www.questdiagnostics.com/contact-us/schedule-specimen-pickup-by-courier',
 labcorp:'https://www.labcorp.com/providers/resources/lab-certifications-accreditations',
 cedars:'https://www.cedars-sinai.org/med-pros/laboratory-services-outreach-program.html',
 apollo:'https://www.apollomedicallogistics.com/contact-form',
 fedex:'https://www.fedex.com/en-us/shipping/schedule-manage-pickups.html'
};
function labcorpPickupContact(region){
 const c={socal:['800-859-7001','Labcorp 24h'],norcal:['800-859-7001','Labcorp 24h'],fl:['800-877-5227','Florida regional support'],ny:['800-745-0233','Northeast regional support']}[region];
 return c?{phone:c[0],phoneLabel:c[1],...(c[0]==='800-859-7001'?{phoneNote:'Ask for Logistics / specimen pickup.'}:{phoneSource:pickupContactSources.labcorp,phoneNote:'Public regional contact, not a confirmed clinic-specific dispatch line. Ask for Logistics / specimen pickup and verify routing for your clinic account.'})}:{};
}
function pickupSchedulingLabs(region){
 if(!["socal","fl","ny"].includes(region))return [];
 const socal=region==="socal";
 const contact=labcorpPickupContact(region);
 const labs=[
 {id:"quest",name:"Quest Diagnostics",sub:"Routine and STAT pickups",method:"Online or phone",modes:{
  routine:{label:"Routine",method:"Online or phone",phone:"866-697-8378",phoneLabel:"Specimen pickup dispatch",phoneSource:pickupContactSources.quest,url:"https://physician.quanum.questdiagnostics.com/home",steps:[
   "Confirm the clinic's standing Quest pickup and staffed handoff time. Do not submit a duplicate request.",
   "If pickup is not confirmed, call 866-697-8378 and say “specimen pickup” to reach dispatch, or sign in to Quanum using the approved clinic account.",
   "Select Specimen Pickup, then start a new request.",
   "Select the specimen temperature and correct pickup location.",
   "Confirm the staffed closing time, submit and record confirmation."]},
  stat:{label:"STAT",method:"Phone call",phone:"866-697-8378",phoneLabel:"Specimen pickup dispatch",phoneSource:pickupContactSources.quest,steps:[
   "Call Quest at 866-697-8378, say “specimen pickup” and request STAT service; confirm local availability.",
   "Provide the correct clinic account, pickup address, phone number and specimen temperature.",
   "Confirm the pickup number and ETA. Keep STAT bags separate from routine pickup."]}}},
 {id:"labcorp",name:"Labcorp",sub:"Routine and STAT pickups",method:"Online or phone",modes:{
  routine:{label:"Routine",method:"Online or phone",...contact,url:"https://link.labcorp.com/dashboard",steps:[
   "Confirm the standing courier if one is established; do not request duplicate pickup.",
   "If pickup is not confirmed, use Labcorp Link with the approved clinic account or call "+contact.phone+" and ask for specimen pickup / Logistics.",
   "Select Specimen Pickup, verify the clinic and request details, then click Submit Request. Alternatively, use the approved local dispatch contact.",
   "Record the pickup confirmation."]},
  stat:{label:"STAT",method:"Phone call",...contact,steps:[
   "Call "+contact.phone+" and ask for Logistics to arrange a STAT courier; confirm routing and STAT availability for your clinic.",
   "Provide the clinic account, pickup address, specimen temperature and contact details.",
   "Confirm ETA and pickup confirmation; do not rely on routine pickup."]}}}
 ];
 if(socal)labs.push(
 {id:"cedars",name:"Cedars-Sinai",sub:"Regular and after-hours courier",method:"Local courier or Apollo",modes:{
  weekday:{method:"Local courier or Apollo",phone:"310-423-2233",phoneLabel:"Cedars courier",alternatePhone:"800-873-3444",alternatePhoneLabel:"Apollo 24h Courier",alternateOption:"2",account:"1301",accountLabel:"Apollo account",deliveryDestination:"Cedars main lab",steps:[]}}}
 );
 if(region==="fl")labs.push({id:'pathmd',name:'PathMD',sub:'FedEx shipping · Call for pickup required',method:'Call FedEx',modes:{
  main:{method:'Call FedEx to schedule pickup',phone:'800-463-3339',phoneLabel:'FedEx pickup',phoneSource:'https://www.fedex.com/en-us/shipping/schedule-manage-pickups.html',ready:['PathMD shipping label and tracking number','Clinic address and contact details','Package count, ready time and closing time'],steps:['Place the insulated PathMD bag and dry printed lab slip in the outer FedEx bag. Seal it and attach the PathMD shipping label.','Call 800-463-3339 and say “Schedule a pickup.” Provide the shipment and clinic details, and confirm the pickup window.','Record the FedEx tracking number and pickup confirmation in the Sendout Log.']}}});
 if(socal)labs.push(
 {id:"pathmd",name:"PathMD",sub:"Automatic local courier",method:"Automatic pickup",modes:{main:{method:"Standing courier pickup",steps:[
  "Complete the Lab Sendout Log before staging specimens. PathMD courier pickup is automatic on the scheduled clinic operating days. No pickup request is needed.",
  "Place the packed specimen in the designated pickup location according to the clinic schedule below. Maintain required specimen conditions until pickup."]}}}
 );
 labs.push(...kitPickupLabs(region));
 if(socal)labs.push({id:"kits",name:"Special test kits",sub:"If applicable",method:"Kit-specific carrier",modes:{main:{method:"Approved carrier procedure",steps:["Select the kit by name in Lab Calculators & Guides, then open Pickup info for its carrier and scheduling steps.","If a standing pickup is not confirmed, schedule pickup. Verify the clinic address, package count, ready time, and tracking or confirmation number before handoff."]}}});
 return labs;
}
function pickupModeText(m){
 return [m.phone?(m.phoneLabel||'Phone')+': '+m.phone+'.':'',m.phoneNote||'',m.alternatePhone?(m.alternatePhoneLabel||'Alternate courier')+': '+m.alternatePhone+(m.alternateOption?', option '+m.alternateOption:'')+'.':'',m.account?(m.accountLabel||'Account')+': '+m.account+'.':'',m.deliveryDestination?'Deliver to: '+m.deliveryDestination+'.':'',m.ready?.length?'Have ready: '+m.ready.join('; ')+'.':'',m.steps.join(' '),m.script?'Call script: '+m.script:'',m.after||'',(m.timing||'').replace(/\n/g,' ')].filter(Boolean).join(' ');
}
function pickupSchedulingPoints(region){
 const available=pickupSchedulingLabs(region);
 return available.length?[["Verify or request pickup",pickupSchedulingLead(region)],...available.flatMap(l=>[...Object.values(l.modes).map(m=>[l.name+(m.label?" · "+m.label:""),"Owner: "+pickupOwner(region,l.id)+". "+pickupModeText(m),m.url]),...(region==="socal"?clinicPickupSchedule(region,l.id).map(r=>[l.name+" · "+r[1],r[2]+(r[3]?.length?" "+r[3].map(a=>a.label+": "+a.number+".").join(" "):"")]):[])])]:[];
}
function pickupSchedulingHtml(region){
 return '<ul class="collection-handoff-list">'+pickupSchedulingPoints(region).map(([title,desc,url])=>'<li><strong>'+E(title)+'</strong> '+E(desc)+(url?' <a class="collection-handoff-inline-guide" href="'+E(url)+'" target="_blank" rel="noopener noreferrer">Open portal ↗</a>':'')+'</li>').join('')+'</ul>';
}
function pickupConfirmation(){
 if(market!=="norcal")return "";
 return '<div class="lc-site-note lc-norcal-pickup" data-norcal-pickup="true"><strong>FDC · Pickup confirmation (NorCal only)</strong>'+
 '<p>After lab personnel or RN submit the Sendout Log, FDC updates each entry as pickup progresses:</p>'+
 '<ol><li>React with a ⏰ to each corresponding entry in the <strong>NorCal Sendout Log</strong> group chat once pickup has been scheduled.</li>'+
 '<li>Reply to the bot with the tracking or pickup confirmation number when the carrier provides one.</li>'+
 '<li>Check that the specimens were actually picked up before clinic closing. Follow up with the pickup contacts if they have not been collected.</li><li>React with a ✅ to each corresponding entry in the <strong>NorCal Sendout Log</strong> group chat only after verifying pickup.</li></ol></div>';
}
function guide(){
 const l=markets[market].labs;
 const pickup=window.LAB_LOGISTICS_PICKUP?.(market);
 return '<div class="lc-sendout" id="lcSendoutGuide">'+selection()+
 '<div class="lc-guide-intro"><span class="lc-guide-eyebrow">REGIONAL REFERENCE</span><h2>'+E(markets[market].name)+' sendouts</h2>'+
 '<p>Begin with the Lab Calculator or Lab Guide to verify the receiving laboratory and test-specific instructions, then use the relevant lab section below. Each section is a separate sendout procedure.</p></div>'+
 '<div class="lc-sendout-actions"><button type="button" data-go="sendout-log">Open Lab Sendout Log ↗</button></div>'+
 (pickup||'<div class="lc-lab-accordions"><div class="lc-guide-eyebrow">RECEIVING LABS · SELECT ONE</div>'+l.map(labInfo).join("")+'</div>')+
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
window.LAB_SENDOUT_MARKETS={render,select,clinicAddress,clinicAddressRecords,clinicAddressDirectory,receivingLabReference,getSelection:()=>({market,site,sites:markets[market].sites}),specialtyTesting,pickupConfirmation,pickupSchedulingPoints,pickupSchedulingHtml,pickupSchedulingLabs,pickupSchedulingLead,kitPickupLabs,clinicPickupSchedule,socalPickupSchedule,socalPickupText,pickupModeText,pickupOwner,labcorpPickupContact,pickupContactSources};
})();