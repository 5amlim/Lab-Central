/* Concise, instrument-specific proficiency testing references. */
(function(){
"use strict";
const e=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cms="https://www.cms.gov/medicare/health-safety-standards/clinical-laboratory-improvement-amendments-clia/clia-regulations-compliance/proficiency-testing-program-requirements-general-cytology";
const adapter="https://imgcdn.mckesson.com/CumulusWeb/Images/Item_Detail/1086170_front.jpg";
const adapterPage="https://mms.mckesson.com/product/1086170/Sysmex-America-44230512";
const configs={
 sysmex:{label:"HSY",mode:"Patient run · green adapter",steps:[
 ["Confirm HSY hematology sample","Match the HSY specimen ID to the assigned API Hematology - 3S event. Prepare the simulated whole-blood sample exactly as directed by the current kit instructions."],
 ["Fit green adapter","Seat the small PT vial in the approved green pocH adapter. Check the fit before closing the holder."],
 ["Run and print","Run the usual CBC patient test, not QC. Enter the actual HSY sample ID, check CBC/differential and flags, then print all reports."]]},
 triage:{label:"CM",mode:"Miscellaneous Test",steps:[
 ["Confirm CM PT sample","Match the CM cardiac markers vial and exact sample ID to the current API event sheet. Prepare the specimen as instructed."],
 ["Select Miscellaneous Test","On the Triage MeterPro select MISC. TEST and enter the exact CM PT specimen ID. Use the normal sample-testing workflow, not QC mode."],
 ["Run both assays and print","Run Troponin I and D-dimer using their separate cartridges. Confirm each result's units, flags, and sample ID, then print both reports for the CM event."]]},
 piccolo:{label:"CH / CRP",mode:"Analyze → Control",steps:[
 ["Identify the two PT sample types","CH identifies the Chemistry - Comprehensive PT sample (API #122); CRP is the separate C-reactive protein PT material (API #431). Confirm each vial and the assigned disc before testing."],
 ["Prepare and choose Control","Load the appropriate disc as usual, avoiding bubbles. In Analyze, select Control instead of Patient and enter the assigned PT sample ID."],
 ["Review and print","Run the assigned disc for each material, verify the requested analytes and units, then print every result. Do not treat PT as routine QC grading."]]},
 torch:{label:"GIP",mode:"GI patient-testing run",steps:[
 ["Verify GIP material","Match the GI PT sample ID and pouch. Prepare the material per the current event sheet."],
 ["Prepare and run GI pouch","Use the regular TORCH GI patient steps for hydration, buffer, transfer and pouch loading. Enter the actual GIP code as the sample ID."],
 ["Review and print","Confirm a valid run and internal controls. Print the complete GI pathogen report for each sample."]]},
 hiv:{label:"HV",mode:"Abbott Determine HIV-1/2 Ag/Ab Combo",steps:[
 ["Verify HV event, specimen and Abbott kit","Match the HV vial ID, current API event sheet, specimen type, preparation and permitted Abbott Determine HIV-1/2 Ag/Ab Combo method. Do not assume an unknown PT matrix is compatible. Verify kit expiry and acceptable controls."],
 ["Prepare test strip and PT specimen","Separate the Abbott test strip, reseal unused test units in the original pouch with desiccant, remove the foil, and lay the device flat. Prepare the PT material exactly as the API worksheet specifies and confirm the approved matrix."],
 ["Apply 50 µL and follow matrix-specific buffer rule","Apply precisely 50 µL to the arrow-marked pad. For compatible WHOLE BLOOD, wait 1 minute after complete transfer then add one drop of chase buffer. For SERUM or EDTA PLASMA add NO buffer. Do not change specimen preparation to obtain a preferred result."],
 ["Read and photograph between 20 and 30 minutes","Start timing after buffer for whole blood or after the specimen for serum/plasma. At 20–30 minutes verify Control, Ag and Ab lines; record both Ag and combined Ab results, and photograph the valid result with the HV sample ID. The Ab line does not distinguish HIV-1 from HIV-2."]] },
 pathfast:{label:"CM",mode:"Routine PATHFAST SAMPLE run",steps:[
 ["Confirm CM PT sample","Match the CM cardiac markers vial and exact specimen ID to the current API event sheet. Prepare the assigned sample as directed before testing."],
 ["Prepare and run SAMPLE","Use the routine PATHFAST patient SAMPLE workflow with the exact CM specimen ID. Run hs-Troponin I, D-dimer and NT-proBNP using their respective test cartridges, following the active event and SOP."],
 ["Review and print","Check hs-Troponin I, D-dimer and NT-proBNP results, units and flags. Print the reports for all three assays and compare them with the API event worksheet before submission."]]}
};
const remembered=new Map();
const stepsSaved=new Map();
/* PT is assigned only to these five analyzers and the Abbott HIV POC method.
   Never create PT tabs merely because an instrument belongs to Analyzers or
   Point of care. SPOTFIRE and Clinitek are analyzers with no assigned PT. */
const ptAnalyzers=new Set(["sysmex","triage","piccolo","torch","pathfast"]);
function supports(sec){
 return !!sec&&!sec.archived&&(
  (sec.category==="Analyzers"&&ptAnalyzers.has(sec.id))||
  (sec.category==="Point of care"&&sec.id==="hiv"&&window.LAB_MARKET?.allowsHiv?.()!==false)
 );
}
function patientGroup(sec,groups){
 const x=(groups||[]).find(g=>/^(patient|patient-testing|ua-strip|running-samples|running-patient-samples|running-tests)(-|$)/i.test(g.id)||/^Running (Patient )?Samples|^Running tests|^Patient testing/i.test(g.title));
 return x?(sec.id==="clinitek"?"ua-strip":x.id):null;
}
function stateFor(id,length){
 const v=remembered.get(id)||{step:0,mode:"all",code:"",material:""};
 return {...v,step:Math.max(0,Math.min(length-1,v.step))};
}

function fileSteps(id){
 return [
  ["Capture original PT results",id==="hiv"?
   "Photograph the actual Abbott strip at the 20–30 minute read time. Show the HV sample ID and Control, Ag and Ab areas. Record both Ag and Ab separately, including any invalid result.":
   "Keep the original analyzer printout for every assigned test. Confirm specimen ID, all analyte values, units, flags and testing date. Do not use a patient MRN or replace source data with only transcribed values."],
  ["Notify, file and verify API submission",(id==="hiv"?"Attach labeled result photographs":"Attach original analyzer printouts")+" to blank paper with double-sided tape where needed, keeping IDs and results visible. Send a legible image to the Lab Supervisor, then file the original under the matching year, API event, kit/shipment and test code. Filing is separate from formal transmission to API."]
 ];
}
function vialSvg(label,code,color){
 return '<svg class="ptg-vial-svg" viewBox="0 0 130 180" role="img" aria-label="Illustration of '+e(label)+' PT vial, not an actual API vial photo" xmlns="http://www.w3.org/2000/svg">'+
 '<ellipse cx="65" cy="167" rx="33" ry="6" fill="#dce9ed"/>'+
 '<rect x="42" y="20" width="46" height="127" rx="9" fill="#f9fcfe" stroke="#9db7c2" stroke-width="2.5"/>'+
 '<rect x="39" y="11" width="52" height="30" rx="6" fill="'+color+'"/>'+
 '<path d="M45 98h40v38q-20 10-40 0z" fill="#e8f3f4"/>'+
 '<rect x="44" y="64" width="42" height="41" rx="5" fill="white" stroke="#d9e6ea"/>'+
 '<text x="65" y="79" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#23757c">'+e(code||"PT")+'</text>'+
 '<text x="65" y="94" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" fill="#527887">SAMPLE</text></svg>';
}
/* Program names are reference choices, not evidence of enrollment.
   Never equate a drawing's cap color or shape with the shipped PT material. */
const materials={
 pathfast:[{id:"CM",name:"CM · Cardiac Markers",code:"CM",catalogNumber:"CM #140",samplesPerShipment:5,color:"#5c91a3",note:"The CM sample is used for hs-Troponin I, D-dimer and NT-proBNP on PATHFAST. Confirm the exact specimen ID, preparation and reporting units against the active API event."}],
 piccolo:[
  {id:"CH",name:"CH · Chemistry - Comprehensive",code:"CH",catalogNumber:"CH #122",samplesPerShipment:5,color:"#598f9e",note:"Run the CH Chemistry - Comprehensive PT sample on both MetLyte Plus CRP and MetLac 12 discs, following this site's assigned event and analytes. CH is the sample prefix; API catalog #122 identifies the program, not the vial."},
  {id:"CRP",name:"CRP · C-reactive protein PT sample",code:"CRP",catalogNumber:"CRP #431",samplesPerShipment:2,color:"#927aa7",note:"This is a separate CRP PT specimen. Use the assigned CRP-capable disc and event worksheet."}
 ],
 sysmex:[{id:"HSY",name:"HSY · Hematology - 3S",code:"HSY",catalogNumber:"HSY #227",samplesPerShipment:5,color:"#a47f9a",note:"API Hematology - 3S (catalog 227) is the program listed for Sysmex pocH-100i. HSY is the specimen ID prefix, not the program name. Use the approved green adapter shown in the next step."}],
 triage:[{id:"CM",name:"CM · Cardiac Markers",code:"CM",catalogNumber:"CM #140",samplesPerShipment:5,color:"#548fa2",note:"Use the CM vial for Troponin I and D-dimer on Triage MeterPro. Match the specimen ID and reporting units to the current API event sheet."}],
 torch:[{id:"GIP",name:"GIP · Gastrointestinal Pathogens",code:"GIP",catalogNumber:"GIP #369",samplesPerShipment:5,color:"#598fa0",note:"Use the assigned gastrointestinal pathogen event and pouch. Prepare the sample per the event sheet; do not assume it arrives in Cary-Blair."}],
 hiv:[{id:"HV",name:"HV · HIV Antigen/Antibody Rapid Test",code:"HV",catalogNumber:"HV #433",samplesPerShipment:2,color:"#a27a97",note:"Use the assigned HV proficiency specimen with the clinic's approved HIV Ag/Ab test kit. Verify sample preparation, method compatibility, read window and reportable results against the event and product insert."}],

};
function selectedMaterial(id,st){
 if(id==="pathfast"||id==="triage")return materials[id][0]; // Ignore prior saved PSC or other selections for CM-only instruments.
 const options=materials[id]||[];
 if(st.material==="OTHER")return {id:"OTHER",name:"Other assigned PT material",code:"EVENT",color:"#839aa0",note:"Use the actual specimen ID, test and preparation from the current shipment."};
 return options.find(o=>o.id===st.material)||(options.length===1?options[0]:null);
}
function sampleLabel(o){
 return String(o.name||"PT sample").replace(/^[^·]+ · /,"");
}
/* The PT sample chooser is shared by every instrument. Single assigned samples
   use the same visual language as the dropdown trigger but are not interactive. */
function staticPicker(o){
 return '<div class="ptg-static-sample" aria-label="PT sample: '+e(o.code||"PT")+', '+e(sampleLabel(o))+'">'+
 '<span class="ptg-picker-caption">PT sample</span>'+
 '<div class="ptg-static-sample-row"><span class="ptg-picker-code">'+e(o.code||"PT")+'</span>'+
 '<strong>'+e(sampleLabel(o))+'</strong>'+ 
 (o.catalogNumber?'<small class="ptg-picker-catalog ptg-static-catalog">API catalog · '+e(o.catalogNumber)+'</small>':'')+'</div></div>';
}
function pickerRow(label,field,options,value,aria){
 const selected=options.find(o=>o.value===value);
 const menuOptions=options.map(o=>({value:o.value,label:o.label,badge:o.badge,catalogNumber:o.catalogNumber}));
 return '<div class="ptg-picker-field"><span class="ptg-picker-caption">'+e(label)+'</span>'+
 '<button type="button" class="ptg-picker-trigger'+(selected?' has-selection':'')+'"'+
 ' data-ptg-dropdown-trigger="'+e(field)+'" data-ptg-value="'+e(selected?.value||"")+'"'+
 ' data-ptg-options="'+e(JSON.stringify(menuOptions))+'" aria-haspopup="listbox" aria-expanded="false"'+
 ' aria-label="'+e(aria)+'">'+
 (selected?'<span class="ptg-picker-code">'+e(selected.badge||selected.value)+'</span>':'')+
 '<span class="ptg-picker-value'+(selected?'':' is-placeholder')+'">'+e(selected?.label||label+"…")+'</span>'+ 
  (selected?.catalogNumber?'<small class="ptg-picker-catalog">API catalog · '+e(selected.catalogNumber)+'</small>':'')+
 '<span class="ptg-picker-chevron" aria-hidden="true"></span></button></div>';
}
function materialPicker(id,st){
 const options=materials[id]||[{id:"EVENT",name:"Assigned PT sample",code:"PT",color:"#79989c",note:"Verify the event instructions and sample code."}];
 if(options.length===1)return staticPicker(options[0]);
 const choices=options.map(o=>({value:o.id,badge:o.code||o.id,label:sampleLabel(o),catalogNumber:o.catalogNumber}));
 return '<div class="ptg-header-controls">'+
  pickerRow("Choose PT sample","material",choices,st.material,"Choose PT sample for "+id)+'</div>';
}
/* The vial is a reference illustration. Reagent selection follows the actual assigned event. */
function reagentFor(id,st){
 const mat=selectedMaterial(id,st)?.id;
 if(id==="sysmex")return null; // HSY uses an adapter, not a reagent cartridge.
 if((materials[id]||[]).length>1&&!mat)return null;
 if(id==="pathfast")return {
   kind:"multi",type:"PATHFAST test cartridges",
   name:"Three types of cardiac marker cartridges",badge:"ALL 3 TYPES OF CARTRIDGES",style:"pathfast",
   note:"CM: run hs-Troponin I, D-dimer and NT-proBNP using the corresponding PATHFAST assay cartridges. Match each result and reporting unit to the actual API event worksheet.",
   items:[
    {name:"hs-Troponin I",badge:"hs-TnI",tone:"troponin",art:"pathfast",note:"High-sensitivity Troponin I"},
    {name:"D-dimer",badge:"D-DIMER",tone:"ddimer",art:"pathfast",note:"Verify reporting units"},
    {name:"NT-proBNP",badge:"NT-proBNP",tone:"ntprobnp",art:"pathfast",note:"Not the same as BNP"}
   ]
  };
 if(id==="triage")return {
   kind:"multi",type:"Triage MeterPro test cartridges",style:"triage",
   name:"Troponin I + D-dimer",badge:"TWO CARTRIDGES",
   note:"For CM, run and print results from both cartridges. Match the PT specimen ID and result units to the API event worksheet.",
   items:[
    {name:"Troponin I",badge:"TROPONIN I",tone:"triage-troponin",art:"triage",note:"Blue identification stripe · separate assay device"},
    {name:"D-dimer",badge:"D-DIMER",tone:"triage-ddimer",art:"triage",note:"Yellow identification stripe · separate assay device"}
   ]
  };
 if(id==="piccolo"){
  if(mat==="CRP")return {
   name:"MetLyte Plus CRP",type:"Piccolo reagent disc",tone:"metlyte",
   note:"Use the MetLyte Plus CRP disc for the separate CRP proficiency sample. Confirm reporting units on the API event worksheet.",art:"disc"
  };
  if(mat==="CH")return {
   kind:"multi",type:"Piccolo reagent discs",
   name:"Both CH reagent discs",note:"Use both discs for the CH chemistry proficiency sample. Check the assigned analytes and reporting units on the API event worksheet.",
   items:[
    {name:"MetLyte Plus CRP",badge:"METLYTE + CRP",tone:"metlyte",art:"disc",note:"Chemistry / CRP disc"},
    {name:"MetLac 12",badge:"METLAC 12",tone:"metlac",art:"disc",note:"Chemistry / lactate disc"}
   ]
  };
  return null;
 }
 const named={
  torch:{name:"BIOFIRE FILMARRAY GI Panel pouch",type:"BioFire TORCH · GI Panel",note:"Single-use clear FilmArray GI pouch with a barcode label, reagent fitment and PCR array. Confirm the printed panel/version and lot match the GIP event before loading it into TORCH.",art:"gi-pouch"},
  hiv:{name:"Abbott Determine HIV-1/2 Ag/Ab Combo",type:"Abbott rapid Ag/Ab test strip",note:"Use the Abbott Determine strip with its distinct Control, Ag and Ab readout areas. Confirm that the HV material is compatible with the kit and its 50 µL method. Read results at 20–30 minutes.",art:"abbott-hiv"}
 };
 return named[id]||null;
}
/* Compact, intentionally schematic test consumables. Never use artwork for product identification. */
/* Keep the Triage PT devices consistent with the detailed physical cartridge
   illustration in the main Triage training page. Render a self-contained
   cartridge if that guide script has not initialized yet. */
function triagePtCartridgeSvg(assay){
 const id=assay==="triage-ddimer"?"ddimer":"troponin";
 const existing=window.LAB_TRIAGE_VISUAL?.cassetteSvg?.(id,false);
 if(existing)return existing;
 const dd=id==="ddimer",label=dd?"D-dimer":"Troponin I",band=dd?"#f0c631":"#8b9fcf";
 return '<svg viewBox="0 0 160 375" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of Quidel Triage '+e(label)+' cartridge, with vertical magenta label, '+(dd?'yellow':'blue')+' identification stripe and lower sample well">'+
 '<defs><linearGradient id="ptg-tri-case-'+id+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffffff"/><stop offset=".55" stop-color="#f5f8f9"/><stop offset="1" stop-color="#dce3e7"/></linearGradient></defs>'+
 '<ellipse cx="80" cy="367" rx="67" ry="6" fill="#d6e1e5"/>'+
 '<path d="M77 12 Q22 13 18 63 L18 311 Q18 345 53 351 H106 Q141 349 142 314 V64 Q138 13 87 12 Z" fill="url(#ptg-tri-case-'+id+')" stroke="#b9c6cc" stroke-width="2.5"/>'+
 '<path d="M30 84 L80 25 L130 84 H105 V269 H55 V84 Z" fill="#9b005e"/>'+
 '<rect x="70" y="48" width="20" height="213" rx="9" fill="#edf3f5" stroke="#acbbc3" stroke-width="2"/>'+
 '<rect x="76" y="56" width="8" height="197" rx="4" fill="#c6d2d7"/>'+
 '<rect x="44" y="91" width="30" height="168" rx="2" fill="#9b005e"/>'+
 '<text x="0" y="0" transform="translate(65 225) rotate(-90)" fill="white" font-size="22" font-family="Arial,sans-serif" font-weight="700">'+e(label)+'</text>'+
 '<path d="M113 96 V254" stroke="#9b005e" stroke-width="6" stroke-linecap="round"/>'+
 '<text x="80" y="279" text-anchor="middle" fill="#9b005e" font-size="16" font-weight="700" font-family="Arial,sans-serif">Triage</text>'+
 '<path d="M30 287 H130" stroke="'+band+'" stroke-width="7"/>'+
 '<path d="M38 315 Q80 288 124 315 L112 334 Q80 345 49 333 Z" fill="none" stroke="#b10c67" stroke-width="5"/>'+
 '<ellipse cx="81" cy="320" rx="30" ry="10" fill="#e4eef1" stroke="#93aab5" stroke-width="2"/>'+
 '<path d="M28 305 H43 L37 298 V312 Z" fill="#b10c67"/></svg>';
}
/* The TORCH GI cartridge is a translucent, horizontal FILMARRAY pouch, not a
   small square cassette. Original vector drawing informed by the manufacturer's
   FilmArray GI pouch diagram and physical pouch references; never identify a
   reagent lot or panel version from the illustration alone. */
function giPtPouchSvg(){
 const wells=Array.from({length:12},(_,i)=>{
  const x=98+i*38;
  return '<g><rect x="'+x+'" y="151" width="31" height="38" rx="15" fill="#f1f5f3" fill-opacity=".65" stroke="#bdc8c9" stroke-width="2"/>'+
   '<path d="M'+(x+5)+' 165v16M'+(x+11)+' 160v23" stroke="#fff" stroke-width="3" opacity=".8"/>'+
   '<path d="M'+(x+15)+' 188v22" stroke="#9eafb5" stroke-width="3" fill="none" opacity=".75"/></g>';
 }).join("");
 const barcode=Array.from({length:29},(_,i)=>{
  const x=480+i*3.4,w=i%5===0?2.5:i%3===0?1.9:1.0;
  return '<rect x="'+x.toFixed(1)+'" y="76" width="'+w+'" height="24" fill="#35444a"/>';
 }).join("");
 const array=Array.from({length:9},(_,row)=>Array.from({length:9},(_,col)=>{
  const x=512+col*8.9,y=225+row*7.3,dx=col-4,dy=row-4;
  return dx*dx+dy*dy<21?'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="2.4" fill="#f7fcfc" opacity="'+(0.87+(row%3)*.04)+'"/>':"";
 }).join("")).join("");
 return '<svg class="ptg-gi-pouch-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 355" role="img" aria-label="Realistic schematic of BioFire FilmArray GI Panel translucent, wide reagent pouch. White barcode label across the top, twelve clear reagent blisters, red sample-mix and blue hydration markings, transparent fluid chambers and black PCR array on the right.">'+
 '<defs><linearGradient id="ptg-gi-shell" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f8fbfa" stop-opacity=".98"/><stop offset=".48" stop-color="#e5eeec" stop-opacity=".80"/><stop offset="1" stop-color="#c7d5d4" stop-opacity=".8"/></linearGradient>'+
 '<linearGradient id="ptg-gi-fluid" x1="0" x2=".8" y1="0" y2="1"><stop stop-color="#f9fdfb"/><stop offset=".55" stop-color="#e5eeed"/><stop offset="1" stop-color="#b2c6c8"/></linearGradient>'+
 '<linearGradient id="ptg-gi-foil" x1="0" x2="1"><stop stop-color="#fbfdfc"/><stop offset=".4" stop-color="#e8eeeb"/><stop offset="1" stop-color="#edf2ef"/></linearGradient></defs>'+
 '<ellipse cx="338" cy="324" rx="298" ry="13" fill="#d8e6e9" opacity=".68"/>'+
 '<path d="M67 52H607Q619 52 622 66L642 277Q642 294 627 302H56Q42 295 45 277L54 68Q55 53 67 52Z" fill="url(#ptg-gi-shell)" stroke="#a8b9be" stroke-width="3"/>'+
 '<path d="M66 119H614L630 280Q630 292 617 293H67Q56 292 58 282Z" fill="#f0f7f4" fill-opacity=".43" stroke="#c8d7d5" stroke-width="2"/>'+
 '<path d="M78 134H609M75 291H623" fill="none" stroke="#fff" stroke-width="4" opacity=".86"/>'+
 '<rect x="76" y="60" width="530" height="53" rx="8" fill="#fff" stroke="#c7d0d1" stroke-width="2"/>'+
 '<text x="92" y="81" font-size="16" font-family="Arial,sans-serif" fill="#263f4b" font-weight="800">FilmArray GI Panel</text>'+
 '<text x="93" y="99" font-size="9.5" font-family="Arial,sans-serif" fill="#627d88">BIOFIRE  •  VERIFY PANEL / LOT ON ACTUAL POUCH</text>'+
 barcode+
 '<rect x="95" y="120" width="145" height="14" rx="2" fill="#d84654"/><text x="167" y="131" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="9" font-weight="800">SAMPLE MIX</text>'+
 '<rect x="435" y="120" width="148" height="14" rx="2" fill="#3199c6"/><text x="509" y="131" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="9" font-weight="800">HYDRATION SOLUTION</text>'+
 '<path d="M87 150H582" stroke="#d5e2e0" stroke-width="7" opacity=".5"/>'+
 wells+
 '<path d="M115 209v15h61v12h48M235 208v24h87M356 209v24h70M468 209v20h60" stroke="#aabcc0" stroke-width="4" opacity=".7" fill="none" stroke-linecap="round"/>'+
 '<path d="M82 220L165 220 190 288H92Z" fill="url(#ptg-gi-fluid)" stroke="#b6c8c8" stroke-width="2.5"/>'+
 '<ellipse cx="246" cy="247" rx="34" ry="31" fill="url(#ptg-gi-fluid)" stroke="#aebfc1" stroke-width="3"/>'+
 '<ellipse cx="316" cy="270" rx="29" ry="26" fill="#ebf2ef" stroke="#abbcc1" stroke-width="3"/>'+
 '<ellipse cx="388" cy="248" rx="35" ry="31" fill="url(#ptg-gi-fluid)" stroke="#aec0c2" stroke-width="3"/>'+
 '<ellipse cx="435" cy="284" rx="24" ry="18" fill="#e0eaeb" stroke="#b0c0c0" stroke-width="2"/>'+
 '<path d="M186 245l26 0M280 254l21 7M347 260l7-5M422 261l20 10M421 242l45 0" stroke="#a9b9bb" stroke-width="4" opacity=".75"/>'+
 '<rect x="469" y="210" width="133" height="95" rx="10" fill="#252d33" stroke="#72858c" stroke-width="3"/>'+
 '<rect x="479" y="220" width="113" height="75" rx="6" fill="#0c141a" stroke="#526571" stroke-width="2"/>'+
 array+
 '<circle cx="483" cy="292" r="3" fill="#f4f9fa"/><circle cx="589" cy="292" r="3" fill="#f4f9fa"/>'+
 '<path d="M76 137Q67 210 75 278" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>'+
 '<path d="M620 137Q630 206 626 278" fill="none" stroke="#fff" stroke-width="4" opacity=".75"/>'+
 '</svg>';
}
function reagentSvg(kind,name,tone){
 const safe=e(name);
 if(kind==="triage")return triagePtCartridgeSvg(tone);
 if(kind==="gi-pouch")return giPtPouchSvg();
 if(kind==="abbott-hiv"){
  return '<svg viewBox="0 0 200 260" role="img" aria-label="Schematic Abbott Determine HIV-1/2 Ag/Ab Combo rapid strip with separate Control Ag and Ab line areas and sample pad">'+
   '<ellipse cx="100" cy="251" rx="62" ry="5" fill="#dce8e9"/>'+
   '<rect x="73" y="6" width="54" height="237" rx="5" fill="#f2f8f7" stroke="#9bbac0" stroke-width="2"/>'+
   '<rect x="76" y="6" width="48" height="33" rx="3" fill="#0a9ca8"/>'+
   '<text x="100" y="19" font-size="7.5" text-anchor="middle" fill="#fff" font-weight="700">Determine</text>'+
   '<text x="100" y="30" font-size="7" text-anchor="middle" fill="#fff">HIV Ag/Ab</text>'+
   '<rect x="82" y="45" width="36" height="135" fill="#fff4f2" stroke="#cdd8d6"/>'+
   '<path d="M84 64H116" stroke="#cd5963" stroke-width="3"/>'+
   '<path d="M84 104H116" stroke="#cd5963" stroke-width="3"/>'+
   '<path d="M84 149H116" stroke="#cd5963" stroke-width="3"/>'+
   '<g fill="#316e76" font-size="11" font-weight="700" font-family="Arial,sans-serif" text-anchor="middle"><text x="100" y="58">C</text><text x="100" y="98">Ag</text><text x="100" y="142">Ab</text></g>'+
   '<rect x="77" y="195" width="46" height="41" fill="#0a9ca8"/>'+
   '<text x="100" y="211" font-size="8" text-anchor="middle" fill="#fff">SAMPLE</text>'+
   '<path d="M100 216v13" stroke="#fff" stroke-width="2"/><path d="M95 223l5 6 5-6" stroke="#fff" stroke-width="2" fill="none"/>'+
   '</svg>';
 }
 
 if(kind==="disc"){
  const ring=tone==="metlyte"?"#e9b41e":tone==="metlac"?"#4b4da5":"#8fb4c4";
  const port=tone==="metlyte"?"#dfb429":tone==="metlac"?"#586cb9":"#4c8e9f";
  const wellStroke=tone==="metlyte"?"#e5c76f":tone==="metlac"?"#9fb4e2":"#a9c6d1";
  const wells=Array.from({length:24},(_,i)=>{
   const a=i*Math.PI/12,x=112+67*Math.cos(a),y=83+67*Math.sin(a);
   return '<rect x="'+(x-4).toFixed(1)+'" y="'+(y-9).toFixed(1)+'" width="8" height="18" rx="2" fill="#e8f1f4" stroke="'+wellStroke+'" stroke-width="1.2" transform="rotate('+(i*15+90)+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>';
  }).join("");
  return '<svg viewBox="0 0 230 165" role="img" aria-label="Schematic of Piccolo reagent disc for '+safe+'">'+
   '<ellipse cx="113" cy="155" rx="94" ry="7" fill="#dbe7ec"/><circle cx="112" cy="83" r="76" fill="#fcffff" stroke="'+ring+'" stroke-width="4"/>'+
   wells+'<circle cx="112" cy="83" r="48" fill="#edf6f9" stroke="#bbd3dd" stroke-width="3"/>'+
   '<circle cx="112" cy="83" r="24" fill="#e2eef2" stroke="#97b6c4" stroke-width="3"/>'+
   '<circle cx="112" cy="83" r="10" fill="#cce0e8" stroke="#8eb0bf" stroke-width="2"/>'+
   '<circle cx="144" cy="68" r="7" fill="#b7d8e1" stroke="'+port+'" stroke-width="2"/></svg>';
 }
 if(kind==="pathfast"){
  return '<svg viewBox="0 0 230 150" role="img" aria-label="Schematic of PATHFAST test reagent cartridge for '+safe+'">'+
   '<ellipse cx="114" cy="122" rx="101" ry="7" fill="#dbe7ec"/>'+
   '<path d="M17 66L204 47L217 83L32 105Z" fill="#24323b" stroke="#102a37" stroke-width="3"/>'+
   '<path d="M29 68L204 51L209 60L34 78Z" fill="#526773"/>'+
   [0,1,2,3,4,5].map(i=>'<rect x="'+(63+i*22)+'" y="'+(66-i*2)+'" width="13" height="20" rx="4" transform="rotate(-6 '+(69+i*22)+' '+(76-i*2)+')" fill="#dcecf1" stroke="#99bbc9" stroke-width="1.6"/>').join("")+
   '<path d="M19 67L40 65L49 101L28 106Z" fill="#e6f2f6" stroke="#8eafbf" stroke-width="2"/>'+
   '<path d="M30 78L43 75L46 95L33 99Z" fill="#bf5162"/><path d="M196 48L207 47L221 82L211 86Z" fill="#a53e53"/></svg>';
 }
 if(kind==="pouch"){
  return '<svg viewBox="0 0 230 150" role="img" aria-label="Schematic of '+safe+' pouch">'+
   '<ellipse cx="116" cy="135" rx="78" ry="6" fill="#dce8ed"/>'+
   '<rect x="53" y="14" width="125" height="116" rx="8" fill="#eaf5f8" stroke="#8fb7c8" stroke-width="3"/>'+
   '<path d="M55 32H176M55 113H176" stroke="#9abdc9" stroke-width="5" stroke-dasharray="4 4"/>'+
   '<rect x="71" y="48" width="88" height="47" rx="6" fill="#fff" stroke="#b7cdd7"/>'+
   '<circle cx="113" cy="71" r="15" fill="#e1f1f4" stroke="#81b4c0" stroke-width="2"/>'+
   '<path d="M105 71h16M113 63v16" stroke="#277f8e" stroke-width="3"/></svg>';
 }
 if(kind==="strip"){
  return '<svg viewBox="0 0 230 150" role="img" aria-label="Schematic of '+safe+' test strip">'+
   '<ellipse cx="112" cy="128" rx="93" ry="7" fill="#dbe8ed"/>'+
   '<rect x="21" y="63" width="186" height="22" rx="6" fill="#fff" stroke="#89acbb" stroke-width="2.5"/>'+
   [0,1,2,3,4,5].map(i=>'<rect x="'+(35+i*22)+'" y="66" width="17" height="16" rx="2" fill="'+["#a5c7ac","#e0c3b7","#dfd2a0","#aabdd5","#d2bacf","#a8cecf"][i]+'"/>').join("")+
   '<rect x="174" y="64" width="25" height="20" rx="3" fill="#dceaf1"/></svg>';
 }
 if(kind==="cuvette"){
  return '<svg viewBox="0 0 230 150" role="img" aria-label="Schematic of '+safe+'">'+
   '<ellipse cx="115" cy="128" rx="75" ry="5" fill="#dbe8ed"/><path d="M71 25H159V92H128V115H100V92H71Z" fill="#eaf5f8" stroke="#7daabd" stroke-width="4"/>'+
   '<rect x="89" y="45" width="51" height="23" rx="3" fill="#b7d9e2" stroke="#85b1c0" stroke-width="2"/></svg>';
 }
 return '<svg viewBox="0 0 230 150" role="img" aria-label="Schematic of '+safe+' test cassette">'+
  '<ellipse cx="113" cy="121" rx="104" ry="7" fill="#dce9ed"/>'+
  '<rect x="12" y="45" width="206" height="58" rx="13" fill="#f9fcfe" stroke="#9ebecb" stroke-width="3"/>'+
  '<rect x="35" y="59" width="87" height="28" rx="5" fill="#e5f2f5" stroke="#adcbd3" stroke-width="2"/>'+
  '<path d="M68 66v14M86 66v14" stroke="#b25d82" stroke-width="3"/><circle cx="169" cy="74" r="12" fill="#dfecf1" stroke="#9fbecb" stroke-width="2"/></svg>';
}
/* One single-use test consumable per assigned sample and assay.
   These counts are minimum planned quantities, subject to the current event. */
function reagentCountBadge(count,unit){
 if(!Number.isInteger(count)||count<=0||!unit)return "";
 const title="Minimum for one run per assigned PT sample on this assay. Verify the current API event and approved SOP.";
 return '<div class="ptg-sample-count ptg-reagent-count" title="'+e(title)+'" aria-label="'+e(count)+' '+e(unit.toLowerCase())+' needed for the assigned PT event">'+
  '<strong>'+e(count)+'</strong><span>'+e(unit)+'<small>NEEDED</small></span></div>';
}
function reagentReference(reagent,count){
 const unit=reagent.kind==="multi"?
   (reagent.type==="Piccolo reagent discs"?"DISCS":"CARTRIDGES"):
   (reagent.art==="gi-pouch"?"POUCHES":reagent.art==="abbott-hiv"?"STRIPS":"DISCS");
 if(reagent.kind==="multi"){
  return '<div class="ptg-reference-tile ptg-reagent-tile ptg-reagent-multi'+(reagent.style==="pathfast"?' ptg-pathfast-multi':reagent.style==="triage"?' ptg-triage-multi':'')+'">'+
   '<span class="ptg-reference-eyebrow">02 · TEST CARTRIDGE / REAGENT</span>'+
   '<div class="ptg-multi-reagent-head"><div><span class="ptg-reference-badge ptg-reagent-badge">'+e(reagent.badge||"BOTH DISCS REQUIRED")+'</span>'+
   '<strong class="ptg-multi-reagent-title">'+e(reagent.name)+'</strong></div></div>'+
   '<div class="ptg-multi-reagent-grid">'+reagent.items.map(item=>
     '<div class="ptg-mini-reagent ptg-mini-reagent--'+e(item.tone)+'">'+
      '<div class="ptg-mini-reagent-art">'+reagentSvg(item.art,item.name,item.tone)+reagentCountBadge(count,unit)+'</div>'+
      '<div class="ptg-mini-reagent-info"><span class="ptg-mini-reagent-code">'+e(item.badge)+'</span>'+
       '<strong>'+e(item.name)+'</strong><p>'+e(item.note)+'</p></div></div>'
    ).join('')+'</div>'+
   '<p class="ptg-multi-reagent-note">'+e(reagent.note)+'</p></div>';
 }
 if(reagent.art==="gi-pouch"){
  return '<div class="ptg-reference-tile ptg-reagent-tile ptg-torch-gi-reagent">'+
   '<span class="ptg-reference-eyebrow">02 · BIOFIRE GI PANEL POUCH</span>'+
   '<div class="ptg-torch-gi-visual">'+reagentSvg("gi-pouch",reagent.name)+reagentCountBadge(count,unit)+'</div>'+
   '<div class="ptg-torch-gi-copy"><span class="ptg-reference-badge ptg-reagent-badge">'+e(reagent.type)+'</span>'+
   '<strong class="ptg-reagent-name">'+e(reagent.name)+'</strong>'+
   '<p>'+e(reagent.note)+'</p></div></div>';
 }
 return '<div class="ptg-reference-tile ptg-reagent-tile'+(reagent.tone==="metlyte"?' ptg-reagent-tile--metlyte':reagent.tone==="metlac"?' ptg-reagent-tile--metlac':'')+'"><span class="ptg-reference-eyebrow">02 · TEST CARTRIDGE / REAGENT</span>'+
  '<div class="ptg-reference-layout"><div class="ptg-reference-art ptg-reagent-art">'+reagentSvg(reagent.art,reagent.name,reagent.tone)+reagentCountBadge(count,unit)+'</div>'+
  '<div class="ptg-reference-copy"><span class="ptg-reference-badge ptg-reagent-badge">'+e(reagent.type)+'</span>'+
  '<strong class="ptg-reagent-name">'+e(reagent.name)+'</strong><p>'+e(reagent.note)+'</p></div></div></div>';
}
function materialPreview(id,st){
 const requiresChoice=(materials[id]||[]).length>1&&!selectedMaterial(id,st);
 if(requiresChoice){
  const prompt="Choose PT sample above to view the vial and matching test reagent.";
  return '<section class="ptg-specimen-reference" aria-label="PT sample selection required">'+
   '<div class="ptg-specimen-label">PT sample &amp; test reagent</div>'+
   '<div class="ptg-selection-prompt"><span class="ptg-selection-prompt-mark">?</span><p>'+e(prompt)+'</p></div></section>';
 }
 let name,code,color,note,small;
 const m=selectedMaterial(id,st)||{name:"Assigned PT material",code:"PT",color:"#79989c",note:"Confirm the event sheet."};
 name=sampleLabel(m);code=m.code;color=m.color;note=m.note;
 small="Check the actual vial, sample code and preparation against the API event.";
 const reagent=reagentFor(id,st);
 const sample='<div class="ptg-reference-tile ptg-sample-tile"><div class="ptg-reference-top"><span class="ptg-reference-eyebrow">01 · PT SAMPLE</span>'+
   (m.catalogNumber?'<small class="ptg-reference-catalog">API catalog · '+e(m.catalogNumber)+'</small>':"")+
   '</div>'+
  '<div class="ptg-reference-layout"><div class="ptg-reference-art ptg-sample-art">'+vialSvg(name,code,color)+
   (m.samplesPerShipment?'<div class="ptg-sample-count" aria-label="'+e(m.samplesPerShipment)+' samples per event"><strong>'+e(m.samplesPerShipment)+'</strong><span>SAMPLES<small>PER EVENT</small></span></div>':'')+'</div>'+
  '<div class="ptg-reference-copy"><span class="ptg-reference-badge">'+e(code)+'</span><strong>'+e(name)+'</strong>'+
  '<p>'+e(note)+'</p></div></div></div>';
 const test=reagent?reagentReference(reagent,m.samplesPerShipment):"";
 return '<section class="ptg-specimen-reference" aria-label="PT vial and reagent reference">'+
  '<div class="ptg-specimen-label">'+(reagent?'PT sample &amp; test reagent':'PT sample reference')+'</div>'+
  '<div class="ptg-reference-grid'+(reagent?' has-reagent':' sample-only')+'">'+sample+test+'</div>'+
  '<p class="ptg-reference-disclaimer">Illustrations only. '+e(small)+
  (reagent?' Confirm the cartridge or disc label before loading.':'')+'</p></section>';
}
function adapterReference(){
 return '<div class="ptg-adapter"><div><strong>Green pocH adapter</strong><p>For the smaller HSY PT vial. Confirm the actual vial fits before running.</p><img loading="lazy" src="'+adapter+'" alt="Reference photo of the green Sysmex adapter"/><a href="'+adapterPage+'" target="_blank" rel="noopener noreferrer">Adapter reference ↗</a></div></div>';
}

function documentation(id,phase){
 const capture=phase==="capture";
 const cards=capture?(id==="hiv"?[
  ["Photo","Actual test strip, HV specimen ID, Control / Ag / Ab areas and valid read time."],
  ["Interpret","Record antigen and antibody separately. Missing Control = invalid, not negative."],
  ["Identify","Include testing date, operator, test lot and API event on the record."]
 ]:[
  ["Print","Original result for each assigned test, including instrument flags and units."],
  ["Match","Specimen ID on each report matches the current API event worksheet."],
  ["Identify","Keep date, operator, instrument and reagent/lot information."]
 ]):[
  ["Prepare","Mount printouts or labeled photos without hiding identifiers or results."],
  ["Notify","Send a clear image of the PT record to the Lab Supervisor using an internal staff message. Do not include patient identifiers."],
  ["Retain","Binder tab: year, event, kit/shipment, test code. Add the signed attestation, transmitted forms and later evaluation."]
 ];
 return '<div class="ptg-fileline ptg-fileline-detail">'+cards.map((c,i)=>
  '<div class="ptg-file-instruction"><b>'+String(i+1)+'</b><div><strong>'+e(c[0])+'</strong><p>'+e(c[1])+'</p></div></div>').join('')+'</div>';
}
function recordVisual(id,phase){
 const capture=phase==="capture",hiv=id==="hiv";
 return '<figure class="ptg-record-visual"><div class="ptg-record-top"><b>'+(capture?"ORIGINAL TEST EVIDENCE":"API EVENT BINDER")+'</b><span>Illustration only</span></div>'+
 '<div class="ptg-record-area"><div class="ptg-record-page"><strong>'+(capture?(hiv?"HIV RESULT PHOTO":"ANALYZER PRINTOUT"):"PT EVENT RECORD")+'</strong>'+
 '<p>Year / event / kit: _________</p><p>PT sample ID: __________</p>'+
 (capture&&hiv?'<div class="ptg-record-hiv"><span>Control</span><span>Ag</span><span>Ab</span></div>':'<div class="ptg-record-rows"><i></i><i></i><i></i></div>')+
 '<p>Date / operator: ________</p></div>'+
 '<div class="ptg-record-explain"><strong>'+(capture?(hiv?"Photograph the actual strip":"Keep the unedited output"):"File under the correct event tab")+'</strong>'+
 '<p>'+(capture?(hiv?"These labels show result areas only, not an expected PT result. Capture the real lines within the correct window.":"Keep all raw analytes, numerical values, reportable units, sample IDs and flags."):
 "The official API submission, signed attestation and later evaluation belong with the original testing evidence. Records must be retained at least 2 years.")+'</p></div></div></figure>';
}
function neutralHivReading(){
 return '<figure class="ptg-record-visual"><div class="ptg-record-top"><b>ABBOTT DETERMINE · RESULT AREAS</b><span>Not a PT result</span></div>'+
 '<div class="ptg-result-areas"><div class="ptg-result-strip"><b>DETERMINE HIV Ag/Ab</b>'+
 '<div class="ptg-result-window"><span>Control</span><span>Ag</span><span>Ab</span></div><small>SAMPLE ↓</small></div>'+
 '<div><strong>Read between 20 and 30 minutes</strong><p>The Control line must be present. Assess p24 Ag and combined HIV-1/2 Ab separately. The drawn labels are positions only, not reactive lines. Do not read after 30 minutes.</p></div></div></figure>';
}
function methodVisual(id,i,choice){
 const piccoloVial=choice?.id==="CRP"?"CRP vial":choice?.id==="CH"?"CH vial":"Selected PT vial";
 const flow={
  sysmex:[null,["HSY vial","Green pocH adapter","Routine patient CBC"],["Actual HSY ID","CBC + differential","Original printed reports"]],
  triage:[null,["CM sample","MISC. TEST mode","Patient-style test"],["CM sample ID","Troponin I + D-dimer","Two cartridge reports"]],
  piccolo:[null,[piccoloVial,"Assigned Piccolo disc","Analyze → Control"],["Correct PT identifier","Assigned CH / CRP panels","Original disc printouts"]],
  torch:[null,["GIP sample ID","GI pouch + hydration","Routine patient run"],["GI run / internal controls","Requested pathogens","Complete GI report"]],
  pathfast:[null,["CM sample ID","SAMPLE run","Patient-style testing"],["hs-TnI / D-dimer / NT-proBNP","Results + units + flags","Original assay printouts"]]
 }[id]?.[i];
 if(!flow)return "";
 return '<figure class="ptg-method-visual"><div class="ptg-record-top"><b>ASSAY-SPECIFIC TEST SEQUENCE</b><span>Workflow reference, not an analyzer screenshot</span></div>'+
 '<div class="ptg-method-steps">'+flow.map((x,j)=>'<div class="ptg-method-step"><b>'+String(j+1)+'</b><span>'+e(x)+'</span></div>').join('<div class="ptg-method-chevron" aria-hidden="true">→</div>')+
 '</div></figure>';
}
function ptVisual(id,i,length,item,choice){
 if(i===length-2)return recordVisual(id,"capture");
 if(i===length-1)return recordVisual(id,"file");
 if(id==="hiv"&&i===3)return neutralHivReading();
 if(id==="hiv"&&window.LAB_HIV_GUIDE_ART?.visual)return '<div class="ptg-hiv-step-visual">'+window.LAB_HIV_GUIDE_ART.visual(item[0],"pt-testing")+'</div>';
 return methodVisual(id,i,choice);
}
function workflow(id,sequence){
 const st=stateFor(id,sequence.length);
 remembered.set(id,st);stepsSaved.set(id,sequence);
 const all=st.mode==="all";
 const nav='<div class="ptg-transport" role="group" aria-label="PT step navigation">'+
  '<button type="button" data-ptg-step="'+(st.step-1)+'"'+(st.step===0?' disabled':'')+' aria-label="Previous PT step">← Previous</button>'+
  (st.step<sequence.length-1?'<button type="button" class="ptg-next" data-ptg-step="'+(st.step+1)+'" aria-label="Next PT step">Next step →</button>':
   '<button type="button" class="ptg-next" data-ptg-mode="all">View all steps ↗</button>')+'</div>';
 const stepTitle=(item,i)=>{
  if(i!==0)return item[0];
  const v=selectedMaterial(id,st);
  if(id==="piccolo")return v?"Confirm "+v.id+" · "+sampleLabel(v):"Choose PT sample";
  if(id==="hiv"||!v)return item[0]; // Keep the HIV specimen and Abbott-kit verification title.
  return (id==="torch"?"Verify ":"Confirm ")+v.id+" · "+sampleLabel(v);
 };
 const stage=(item,i,focused=false)=>{
  const choice=selectedMaterial(id,st);
  const desc=id==="piccolo"&&i===0?(!choice?"Choose CH or CRP above. Match the selected PT vial and reagent disc to the current API event sheet.":choice.id==="CRP"?
   "Match the CRP proficiency vial to the API event and prepare the CRP-capable disc specified on its worksheet.":
   "Match the CH chemistry vial to the API event. Prepare and run both MetLyte Plus CRP and MetLac 12 reagent discs as assigned."):item[1];
  return '<article class="ptg-stage'+(i===sequence.length-1?' ptg-stage-final':'')+'">'+
   '<header class="ptg-stage-head"><span class="ptg-number">'+String(i+1)+'</span>'+
   '<div class="ptg-stage-heading"><span class="ptg-stage-kicker">STEP '+(i+1)+' OF '+sequence.length+'</span><h3>'+e(stepTitle(item,i))+'</h3></div>'+
   (focused?nav:"")+'</header>'+
   '<div class="ptg-stage-body">'+(window.LAB_PROCEDURE_ACTIONS?.render(desc,'ptg-stage-description',e)||'<p class="ptg-stage-description">'+e(desc)+'</p>')+
   (i===0?materialPreview(id,st):"")+
   ptVisual(id,i,sequence.length,item,choice)+
   (i===1&&id==="sysmex"?adapterReference():"")+
   (i>=sequence.length-2?documentation(id,i===sequence.length-2?"capture":"file"):"")+
   '</div></article>';
 };
 const strip=sequence.map((item,i)=>
  '<button type="button" data-ptg-step="'+i+'" class="ptg-step-tab'+(st.step===i&&!all?' is-active':'')+'" '+
  (st.step===i&&!all?'aria-current="step"':'')+
  ' title="'+e(stepTitle(item,i))+'" aria-label="Step '+(i+1)+': '+e(stepTitle(item,i))+'">'+
  '<span class="ptg-step-num">'+String(i+1)+'</span><span class="ptg-step-name">'+e(stepTitle(item,i))+'</span></button>').join("");
 const controls='<div class="ptg-controls" role="group" aria-label="PT procedure display mode">'+
  '<button type="button" data-ptg-mode="guided" aria-pressed="'+(!all)+'" class="'+(!all?'is-active':'')+'">Step by step</button>'+
  '<button type="button" data-ptg-mode="all" aria-pressed="'+all+'" class="'+(all?'is-active':'')+'">All steps</button></div>';
 return '<div class="ptg-workflow-head"><div class="ptg-workflow-status"><span class="ptg-status-dot" aria-hidden="true"></span><strong>'+
  sequence.length+' steps · '+(all?'Complete procedure':'Focused step view')+'</strong></div>'+controls+'</div>'+
  '<nav class="ptg-step-strip" aria-label="Jump to a PT step">'+strip+'</nav>'+
  '<div class="ptg-progress" role="progressbar" aria-label="PT procedure progress" aria-valuemin="0" aria-valuemax="'+sequence.length+'" aria-valuenow="'+(all?sequence.length:st.step+1)+'">'+
  '<span style="width:'+((all?sequence.length:st.step+1)/sequence.length*100)+'%"></span></div>'+
  '<div class="ptg-focused-stage" id="ptg-current-step" tabindex="-1">'+
  (all?'<div class="ptg-all-steps">'+sequence.map((item,i)=>stage(item,i)).join('')+'</div>':stage(sequence[st.step],st.step,true))+'</div>'+
  '<div class="ptg-print-only">'+sequence.map((item,i)=>stage(item,i)).join('')+'</div>';
}
function actions(patient){
 return '<div class="ptg-links">'+(patient?'<button type="button" data-gotab="'+e(patient)+'">Patient testing ↗</button>':'')+
 '<button type="button" data-go="api" data-target-tab="pt-handling">API handling & categories ↗</button>'+
 '<button type="button" data-go="api" data-target-tab="submit-results">Submit and verify API results ↗</button></div>';
}
function render(sec,groups){
 if(!supports(sec))return "";
 const cfg=configs[sec.id];
 if(!cfg)return ""; // Safety check: never invent a PT workflow for other instruments.
 const full=[...cfg.steps,...fileSteps(sec.id)];
 const patient=patientGroup(sec,groups);
 const st=stateFor(sec.id,full.length);
 return '<section class="ptg-page"><header class="ptg-head"><div class="ptg-title"><span>API · PROFICIENCY TESTING</span>'+
  '<h2>Proficiency testing</h2><p>Follow the routine patient method with the assigned PT sample and its exact event ID.</p></div>'+
  '<div class="ptg-heading-picker'+((materials[sec.id]||[{id:"EVENT"}]).length===1?' ptg-heading-static':'')+'" data-ptg-picker="'+e(sec.id)+'">'+materialPicker(sec.id,st)+'</div></header>'+
  '<div class="ptg-workflow" data-ptg-workflow="'+e(sec.id)+'">'+workflow(sec.id,full)+'</div>'+
  actions(patient)+
  '<p class="ptg-foot">Code badges identify sample prefixes or guide assay shorthand, not API catalog numbers. Always match the actual kit, event worksheet and enrollment. Test PT as patient specimens, without grading-driven repeats or referral. File under the correct event tab and retain records for at least two years. Photos and binder filing do not submit results to API; verify transmission in Event History. <a target="_blank" rel="noopener noreferrer" href="'+cms+'">CMS requirements ↗</a></p></section>';
}
function refresh(host,id,field,preserveNavigation=false){
 const seq=stepsSaved.get(id);if(!seq)return;
 const page=host.closest(".ptg-page");
 const heading=page?.querySelector("[data-ptg-picker]");
 if(field&&heading)heading.innerHTML=materialPicker(id,stateFor(id,seq.length));
 if(preserveNavigation&&!field){
  const live=host.querySelector("#ptg-current-step .ptg-stage");
  const temp=document.createElement("template");
  temp.innerHTML=workflow(id,seq);
  const fresh=temp.content.querySelector("#ptg-current-step .ptg-stage");
  const liveNav=live?.querySelector(".ptg-transport");
  const freshNav=fresh?.querySelector(".ptg-transport");
  if(live&&fresh&&liveNav&&freshNav){
   live.classList.toggle("ptg-stage-final",fresh.classList.contains("ptg-stage-final"));
   for(const selector of [".ptg-number",".ptg-stage-heading",".ptg-stage-body"]){
    const part=live.querySelector(selector),replacement=fresh.querySelector(selector);
    if(part&&replacement)part.innerHTML=replacement.innerHTML;
   }
   const freshButtons=freshNav.querySelectorAll("button");
   liveNav.querySelectorAll("button").forEach((button,i)=>{
    const replacement=freshButtons[i];if(!replacement)return;
    button.textContent=replacement.textContent;button.disabled=replacement.disabled;
    button.className=replacement.className;
    for(const attr of ["data-ptg-step","data-ptg-mode","aria-label"]){
     if(replacement.hasAttribute(attr))button.setAttribute(attr,replacement.getAttribute(attr));
     else button.removeAttribute(attr);
    }
   });
   const st=stateFor(id,seq.length);
   host.querySelectorAll(".ptg-step-tab").forEach(tab=>{
    const current=Number(tab.getAttribute("data-ptg-step"))===st.step;
    tab.classList.toggle("is-active",current);
    if(current)tab.setAttribute("aria-current","step");else tab.removeAttribute("aria-current");
   });
   const bar=host.querySelector(".ptg-progress");
   if(bar){
    bar.setAttribute("aria-valuenow",String(st.step+1));
    const fill=bar.querySelector("span");
    if(fill)fill.style.width=((st.step+1)/seq.length*100)+"%";
   }
   return;
  }
 }
 host.innerHTML=workflow(id,seq);
 if(field){
  const trigger=heading?.querySelector('[data-ptg-dropdown-trigger="'+field+'"]');
  if(trigger&&typeof trigger.focus==="function")trigger.focus({preventScroll:true});
 }
 // Step navigation does not move the browser's viewport.
}
/* Portal-level chooser: appends to body, beyond clipped pages, with code badges
   visible beside every option. Accessible through keyboard, pointer and touch. */
let activePickerPortal=null;
function closePickerPortal(refocus=false){
 if(!activePickerPortal)return;
 const {trigger,menu}=activePickerPortal;
 activePickerPortal=null;
 if(trigger){
  trigger.setAttribute("aria-expanded","false");
  trigger.removeAttribute("aria-controls");
  trigger.classList.remove("is-open");
 }
 if(menu?.parentNode)menu.parentNode.removeChild(menu);
 if(refocus&&trigger?.isConnected)trigger.focus({preventScroll:true});
}
function positionPickerPortal(){
 if(!activePickerPortal)return;
 const {trigger,menu}=activePickerPortal;
 if(!trigger?.isConnected){closePickerPortal();return;}
 const r=trigger.getBoundingClientRect();
 const h=window.innerHeight||document.documentElement.clientHeight;
 const w=window.innerWidth||document.documentElement.clientWidth;
 const margin=8, gap=7;
 const availableBelow=h-r.bottom-margin-gap;
 const availableAbove=r.top-margin-gap;
 const above=availableBelow<190&&availableAbove>availableBelow;
 const space=Math.max(110,above?availableAbove:availableBelow);
 menu.style.width=Math.max(0,Math.min(r.width,w-2*margin))+"px";
 menu.style.maxHeight=Math.min(320,space)+"px";
 const menuHeight=menu.getBoundingClientRect().height;
 menu.style.left=Math.round(Math.max(margin,Math.min(r.left,w-margin-menu.getBoundingClientRect().width)))+"px";
 menu.style.top=Math.round(Math.max(margin,Math.min(above?r.top-gap-menuHeight:r.bottom+gap,h-margin-menuHeight)))+"px";
}
function openPickerPortal(trigger){
 if(activePickerPortal?.trigger===trigger){closePickerPortal(true);return;}
 closePickerPortal();
 let options=[];
 try{options=JSON.parse(trigger.getAttribute("data-ptg-options")||"[]");}catch(_){return;}
 if(!Array.isArray(options)||!options.length)return;
 const page=trigger.closest(".ptg-page");
 const host=page?.querySelector("[data-ptg-workflow]");
 if(!host)return;
 const id=host.getAttribute("data-ptg-workflow");
 const field=trigger.getAttribute("data-ptg-dropdown-trigger");
 const selected=trigger.getAttribute("data-ptg-value")||"";
 const menu=document.createElement("div");
 const menuId="ptg-portal-listbox";
 menu.className="ptg-picker-portal";
 menu.id=menuId;
 menu.setAttribute("role","listbox");
 menu.setAttribute("aria-label",trigger.getAttribute("aria-label")||"PT choices");
 menu.innerHTML=options.map(o=>
   '<button type="button" role="option" class="ptg-picker-option'+(selected===o.value?' is-selected':'')+'"'+
   ' data-ptg-option-value="'+e(o.value)+'" data-ptg-option-field="'+e(field)+'" aria-selected="'+(selected===o.value)+'">'+
   '<span class="ptg-picker-code">'+e(o.badge||o.value)+'</span>'+
   '<span class="ptg-picker-option-label">'+e(o.label)+'</span>'+ 
    (o.catalogNumber?'<small class="ptg-picker-option-catalog">API catalog · '+e(o.catalogNumber)+'</small>':'')+
   (selected===o.value?'<span class="ptg-picker-option-check" aria-hidden="true">✓</span>':'')+'</button>'
 ).join("");
 document.body.appendChild(menu);
 activePickerPortal={trigger,menu,id,host,field};
 trigger.classList.add("is-open");
 trigger.setAttribute("aria-expanded","true");
 trigger.setAttribute("aria-controls",menuId);
 positionPickerPortal();
 const current=menu.querySelector('.ptg-picker-option.is-selected')||menu.querySelector('.ptg-picker-option');
 current?.focus({preventScroll:true});
}
function choosePickerOption(button){
 if(!activePickerPortal)return;
 const {host,id,field}=activePickerPortal;
 const seq=stepsSaved.get(id);
 if(!seq){closePickerPortal();return;}
 const value=button.getAttribute("data-ptg-option-value");
 if(field==="material"&&!(materials[id]||[]).some(o=>o.id===value))return;
 if(field==="code")return;
 const st=stateFor(id,seq.length);
 st[field]=value;
 st.step=0;
 remembered.set(id,st);
 closePickerPortal();
 refresh(host,id,field);
}
document.addEventListener("click",event=>{
 const option=event.target.closest("[data-ptg-option-value]");
 if(option&&activePickerPortal?.menu.contains(option)){
  event.preventDefault();
  choosePickerOption(option);
  return;
 }
 const trigger=event.target.closest("[data-ptg-dropdown-trigger]");
 if(trigger){
  event.preventDefault();
  openPickerPortal(trigger);
  return;
 }
 if(activePickerPortal)closePickerPortal();
 const btn=event.target.closest("[data-ptg-step],[data-ptg-mode]");
 if(!btn)return;
 const host=btn.closest(".ptg-page")?.querySelector("[data-ptg-workflow]");
 if(!host)return;
 const id=host.getAttribute("data-ptg-workflow"),seq=stepsSaved.get(id);
 if(!seq)return;
 const st=stateFor(id,seq.length);
 const wasGuided=st.mode==="guided";
 if(btn.hasAttribute("data-ptg-mode")){
  const m=btn.getAttribute("data-ptg-mode");
  if(m!=="guided"&&m!=="all")return;
  st.mode=m;
 }else{
  const num=Number(btn.getAttribute("data-ptg-step"));
  if(!Number.isInteger(num)||num<0||num>=seq.length)return;
  st.step=num;st.mode="guided";
 }
 remembered.set(id,st);refresh(host,id,undefined,wasGuided&&st.mode==="guided"&&btn.hasAttribute("data-ptg-step"));
});
document.addEventListener("keydown",event=>{
 if(!activePickerPortal)return;
 if(event.key==="Escape"){
  event.preventDefault();
  closePickerPortal(true);
  return;
 }
 const {menu}=activePickerPortal;
 const items=Array.from(menu.querySelectorAll(".ptg-picker-option"));
 if(!items.length)return;
 const active=items.indexOf(document.activeElement);
 if(event.key==="ArrowDown"||event.key==="ArrowUp"){
  event.preventDefault();
  items[(active+(event.key==="ArrowDown"?1:-1)+items.length)%items.length].focus();
 }else if(event.key==="Home"){
  event.preventDefault();items[0].focus();
 }else if(event.key==="End"){
  event.preventDefault();items[items.length-1].focus();
 }else if(event.key==="Tab"){
  closePickerPortal();
 }
});
window.addEventListener("resize",positionPickerPortal);
document.addEventListener("scroll",positionPickerPortal,true);
window.LAB_PT_TESTING={supports,render,patientGroup};
})();