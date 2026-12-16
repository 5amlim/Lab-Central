/* Original SVG equipment silhouettes for Lab Central.
   Visual orientation only. Illustrations are simplified and intentionally unlabeled at component level. */
(function(){
"use strict";
const specs={
 sysmex:{label:"CBC ANALYZER",shape:"tower",accent:"#348b9c",tip:"EDTA whole blood"},
 piccolo:{label:"CHEMISTRY ANALYZER",shape:"rotor",accent:"#247d98",tip:"Green-top lithium heparin"},
 pathfast:{label:"CARDIAC ASSAYS",shape:"pathfast",accent:"#247a94",tip:"Lithium heparin whole blood / plasma"},
 triage:{label:"CARDIAC MARKERS",shape:"reader",accent:"#31658d",tip:"Assay-specific sample"},
 clinitek:{label:"URINALYSIS",shape:"urine",accent:"#358c88",tip:"Urine sample"},
 torch:{label:"GI PANEL",shape:"torch",accent:"#387c9a",tip:"Stool / Cary Blair"},
 spotfire:{label:"RESPIRATORY PANEL",shape:"modules",accent:"#386f9d",tip:"UTM / eSwab"},
 febridx:{label:"HOST-RESPONSE TEST",shape:"febridx",accent:"#9267a4",tip:"Fingerstick capillary blood · integrated collection tube"},
 "drug-screen":{label:"URINE DRUG SCREEN",shape:"cup",accent:"#8370a0",tip:"Urine sample"},
 coagsense:{label:"PT / INR",shape:"coag",accent:"#387e90",tip:"Fingerstick"},
 poc:{label:"RAPID TEST MENU",shape:"tests",accent:"#377f89",tip:"Specimen varies by test"},
 sofia:{label:"RAPID ANTIGEN TESTING",shape:"sofia",accent:"#237ab8",tip:"Respiratory / throat swab"},
 hemocue:{label:"HEMOGLOBIN",shape:"hemocue",accent:"#3b8c91",tip:"Fingerstick"},
 visby:{label:"ARCHIVED PLATFORM",shape:"visby",accent:"#8d939e",tip:"Archived"},
 idnow:{label:"ARCHIVED PLATFORM",shape:"idnow",accent:"#8d939e",tip:"Archived"}
};
function g(s){return '<g>'+s+'</g>'}
function rect(x,y,w,h,r,fill,stroke,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'" stroke-width="'+(sw||2)+'"':'')+'/>'}
function circle(x,y,r,fill,stroke){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'" stroke-width="2"':'')+'/>'}
function line(x1,y1,x2,y2,color,w){return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+color+'" stroke-width="'+(w||3)+'" stroke-linecap="round"/>'}
function txt(x,y,t,size,color,weight){return '<text x="'+x+'" y="'+y+'" font-size="'+(size||12)+'" fill="'+(color||'#314e62')+'" font-weight="'+(weight||750)+'" font-family="Arial,sans-serif" text-anchor="middle">'+t+'</text>'}
function screen(x,y,w,h,accent){return rect(x,y,w,h,9,"#243a49","#7c939f",2)+rect(x+12,y+12,w-24,h-24,5,"#e7f1f3")+rect(x+24,y+24,w-48,13,3,accent)+line(x+24,y+53,x+w-38,y+53,"#aec8d1",3)+line(x+24,y+68,x+w-56,y+68,"#c0d4dc",3)}

/* Shared Piccolo Xpress silhouette, based on the user-supplied front reference.
   Reuse it in the overview, sample-loading guide, and final run confirmation.
   On-screen instructions are schematic; physical enclosure is front-oriented. */
function piccoloDeviceMarkup(mode){
 const isRunning=mode==="running"||mode==="running-plain",drawer=mode==="drawer";
 const screenInner=isRunning
 ? '<rect x="268" y="77" width="157" height="206" rx="3" fill="#d5e8f4" stroke="#87a6ba" stroke-width="2"/>'+
   '<rect x="271" y="80" width="151" height="38" fill="#315f91"/>'+
   txt(347,104,"piccolo xpress",14,"#fff",840)+
   txt(347,154,"Analyzing",17,"#32647c",850)+
   '<rect x="288" y="177" width="119" height="17" rx="8" fill="#b5d5e3"/>'+
   '<rect x="288" y="177" width="73" height="17" rx="8" fill="#23998b"/>'+
   txt(347,227,"Run in progress",12,"#547a8c",690)
 : drawer
 ? '<rect x="268" y="77" width="157" height="206" rx="3" fill="#d5e8f4" stroke="#87a6ba" stroke-width="2"/>'+
   '<rect x="271" y="80" width="151" height="38" fill="#315f91"/>'+
   txt(347,104,"piccolo xpress",14,"#fff",840)+
   txt(347,152,"Load Disc",18,"#316a81",850)+
   txt(347,177,"Place disc in drawer",12,"#547a8c",690)+
   '<rect x="287" y="209" width="121" height="32" rx="7" fill="#e7f3f6" stroke="#aac4d1"/>'+
   txt(347,230,"Close drawer",12,"#416f84",800)
 : '<rect x="268" y="77" width="157" height="206" rx="3" fill="url(#lcpx-screen)" stroke="#536e84" stroke-width="2"/>'+
   '<path d="M278 79H308L406 279H375Z" fill="#a1c4d8" opacity=".09"/>';
 const body=
 '<defs><linearGradient id="lcpx-black" x1="0" x2=".92" y1="0" y2="1"><stop stop-color="#263342"/><stop offset=".42" stop-color="#111d2e"/><stop offset="1" stop-color="#111928"/></linearGradient>'+
 '<linearGradient id="lcpx-blue" x1="0" x2="1" y1="0" y2=".9"><stop stop-color="#277dbf"/><stop offset=".45" stop-color="#1766a9"/><stop offset="1" stop-color="#15518a"/></linearGradient>'+
 '<linearGradient id="lcpx-screen" x1="0" x2=".8" y1="0" y2="1"><stop stop-color="#394657"/><stop offset="1" stop-color="#0b1726"/></linearGradient>'+
 '<radialGradient id="lcpx-button"><stop stop-color="#f8fcff"/><stop offset=".6" stop-color="#bfcfd9"/><stop offset="1" stop-color="#819aaa"/></radialGradient></defs>'+
 '<ellipse cx="348" cy="'+(drawer?541:510)+'" rx="152" ry="10" fill="#cedde6" opacity=".6"/>'+
 // Tray and the royal-blue lower cabinet remain visible under the upper black facade.
 '<path d="M246 311Q231 312 231 329V469Q232 486 252 486H443Q463 485 463 465V329Q463 312 447 311Z" fill="url(#lcpx-blue)" stroke="#1d5686" stroke-width="3"/>'+
 '<path d="M245 333Q267 348 285 349H446" fill="none" stroke="#5da8d4" stroke-width="3" opacity=".58"/>'+
 '<path d="M239 468H456V489H239Z" fill="url(#lcpx-blue)" stroke="#1d5686" stroke-width="2"/>'+
 // Tall near-vertical black front, rounded top and bottom, flush with the top of the blue base.
 '<path d="M255 16H439Q462 16 463 45V318Q463 336 444 337H252Q231 336 231 317V46Q231 16 255 16Z" fill="url(#lcpx-black)" stroke="#1b527c" stroke-width="3"/>'+
 '<path d="M258 20H440Q456 20 458 44" fill="none" stroke="#5b768f" stroke-width="2" opacity=".5"/>'+
 '<path d="M241 284H456" fill="none" stroke="#4e5d6a" stroke-width="1.8" opacity=".82"/>'+
 // Actual analyzer reference places the small ABAXIS logo above the tall display.
 txt(347,35,"a product of",7.7,"#b7c3cf",550)+
 txt(347,48,"ABAXIS",13,"#edf2f5",850)+
 '<path d="M365 39l9 -4 5 3" fill="none" stroke="#bc4b5b" stroke-width="2.2"/>'+
 screenInner+
 // Keep logo on the black bezel, not on the colored lower cabinet.
 txt(335,313,"piccolo",19,"#2994dd",850)+
 txt(386,312,"xpress",11,"#e9f1f6",850)+
 '<path d="M388 302l13 -6" stroke="#bf525c" stroke-width="2.2" stroke-linecap="round"/>'+
 txt(347,323,"chemistry analyzer",7.5,"#a7b7c6",520)+
 '<path d="M250 342H445" stroke="#4e8bb7" stroke-width="3" opacity=".35"/>'+
 // Button is low and on the right of the blue front panel.
 '<circle cx="432" cy="438" r="10" fill="#8ba6b5" stroke="#325b77" stroke-width="2"/>'+
 '<circle cx="432" cy="438" r="7" fill="url(#lcpx-button)" stroke="#e3eff5" stroke-width="1.7"/>';
 if(!drawer)return body;
 // The disc is visible only when the lower tray is pulled outward.
 const disc='<ellipse cx="347" cy="522" rx="73" ry="19" fill="#f2f7f8" stroke="#a1bac6" stroke-width="3"/>'+
 '<ellipse cx="347" cy="522" rx="60" ry="15" fill="#d3e4ec" stroke="#8da8b8" stroke-width="2"/>'+
 Array.from({length:16},function(_,i){const a=i*2*Math.PI/16,x=347+49*Math.cos(a),y=522+12*Math.sin(a);return '<ellipse cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" rx="4" ry="3" fill="#f6fafb" stroke="#b5c8cf" stroke-width=".8"/>';}).join('')+
 '<ellipse cx="347" cy="522" rx="10" ry="4" fill="#edf7fa" stroke="#8caebc" stroke-width="2"/>';
 return body+
 '<path d="M247 491H449L475 515Q476 535 459 539H238Q221 537 221 521Z" fill="#ecf1f4" stroke="#a3bac6" stroke-width="3"/>'+
 disc+
 '<path d="M250 536H446" stroke="#b5cbd5" stroke-width="3"/>';
}
function piccoloDeviceSvg(mode){
 const m=mode||"ready",view=m==="running"?"160 0 560 540":"165 0 385 550";
 let check="";
 if(m==="running")check=
 '<circle cx="595" cy="218" r="54" fill="#e7f6ee" stroke="#66bc9f" stroke-width="4"/>'+
 '<path d="M568 218l20 20 35-40" fill="none" stroke="#178e68" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>'+
 txt(595,302,"RUN STARTED",18,"#177e69",900)+
 txt(595,328,"Run initiation only",12,"#587a89",700)+
 txt(595,345,"Verify final results and QC",11,"#587a89",640);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" role="img" aria-label="'+(m==="running"?"Piccolo Xpress analyzer with analysis in progress and successful run-start confirmation":m==="running-plain"?"Piccolo Xpress analyzer with analysis in progress":m==="drawer"?"Piccolo Xpress analyzer with lower reagent disc tray extended":"Piccolo Xpress analyzer, front view")+'">'+piccoloDeviceMarkup(m)+check+'</svg>';
}


/* One reference-matched pocH-100i housing throughout Lab Central. The photo
   supplied for this project shows an off-white, upright CBC analyzer with a
   left upper touchscreen, lower left service panel, purple right-front sample
   bay, and a right-side accessory shelf with reagent bottles/tubing.
   Menu content remains illustrative, never an exact analyzer screenshot. */
function sysmexDeviceMarkup(mode,showAccessory=true){
 const m=String(mode||"ready").toLowerCase(),off=m==="switch";
 const states={
  ready:["MAIN / WB","Sample ID     #####","WB     QC     Run"],
  patient:["MAIN / WB","Sample ID     #####","WB  •  Confirm tube"],
  qc:["QC","Control level 1 / 2 / 3","Review QC status"],
  running:["MAIN / WB","Analyzing sample","Run in progress"],
  shutdown:["SHUTDOWN","Shutdown complete","Safe to power off"],
  switch:["SHUTDOWN","Shutdown complete","Safe to power off"],
  waste:["MAINTENANCE","Discard waste","Execute / Cancel"],
  transducer:["MAINTENANCE","Clean transducer","Execute / Cancel"],
  reagent:["MAINTENANCE","Replace reagent","Check lot / Execute"],
  other:["MAINTENANCE","Select maintenance","Follow actual prompt"]
 };
 const lines=states[m]||states.ready;
 const t=(x,y,v,size=15,color="#3e6077",weight=750,anchor="middle")=>
  '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="'+weight+'" fill="'+color+'" font-family="Arial,sans-serif">'+v+'</text>';
 let h=
 '<defs>'+
 '<linearGradient id="sx-cabinet" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fbfcfa"/><stop offset=".52" stop-color="#e7e9e5"/><stop offset="1" stop-color="#cdd1ce"/></linearGradient>'+
 '<linearGradient id="sx-side" x1="0" x2="1"><stop stop-color="#e9ebe9"/><stop offset="1" stop-color="#b9c2c4"/></linearGradient>'+
 '<linearGradient id="sx-door" x1="0" x2="1"><stop stop-color="#5e337d" stop-opacity=".92"/><stop offset=".55" stop-color="#8b58a0" stop-opacity=".83"/><stop offset="1" stop-color="#4b226e" stop-opacity=".95"/></linearGradient>'+
 '<linearGradient id="sx-bottle" x1="0" x2="1"><stop stop-color="#fafafa"/><stop offset=".58" stop-color="#e8ecec"/><stop offset="1" stop-color="#d3dada"/></linearGradient>'+
 '</defs>'+
 '<ellipse cx="367" cy="450" rx="'+(showAccessory?294:204)+'" ry="11" fill="#dce7eb"/>'+
 // Instrument cabinet: broad white face with rounded but not overly domed top.
 '<path d="M105 37Q105 18 127 16H385Q414 17 420 44L430 408Q430 438 400 440H118Q94 439 94 412L90 74Q90 50 105 37Z" fill="url(#sx-cabinet)" stroke="#9eabb0" stroke-width="4"/>'+
 '<path d="M389 20Q419 23 422 58L430 405Q430 432 401 438L393 436Z" fill="url(#sx-side)" stroke="#a3b1b8" stroke-width="2"/>'+
 '<path d="M112 32Q124 23 155 24H366" fill="none" stroke="#fff" stroke-width="7" opacity=".76"/>'+
 // Angular recessed display bezel and the screen mounted in upper LEFT.
 '<path d="M133 79L146 67H356L367 81V252L350 264H135L124 251V94Z" fill="#bac4c5" stroke="#a0adaf" stroke-width="3"/>'+
 (window.LAB_SYSMEX_LCD ? '<svg x="139" y="89" width="213" height="164" viewBox="0 0 424 324">'+window.LAB_SYSMEX_LCD.lcd(
  ({ready:'main',patient:'main',qc:'files',running:'running',shutdown:'complete',switch:'complete',waste:'maintenance',transducer:'maintenance',reagent:'reagent',other:'maintenance'})[m]||'main'
 ).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')+'</svg>' : '<rect x="139" y="89" width="213" height="164" rx="3" fill="#e7f1f4" stroke="#526b7d" stroke-width="4"/>'+
 '<rect x="146" y="96" width="199" height="24" rx="2" fill="#b9dfe0"/>'+
 '<rect x="149" y="124" width="195" height="122" rx="2" fill="#d5e7f2"/>'+
 t(154,113,"sysmex",11,"#2f8198",900,"start")+
 t(340,113,m==="running"?"Running":"Not Ready",10,m==="running"?"#178f74":"#57788b",740,"end")+
 t(246,143,lines[0],13,"#3e6880",900)+
 '<rect x="167" y="154" width="166" height="33" rx="5" fill="#f4f9fa" stroke="#b3cdd8" stroke-width="2"/>'+
 t(250,176,lines[1],14,"#47667b",780)+
 '<rect x="169" y="198" width="51" height="31" rx="5" fill="#e7b3cb" stroke="#b8a1ba"/>'+
 '<rect x="226" y="198" width="48" height="31" rx="5" fill="#d3eaf2" stroke="#a8c5d5"/>'+
 '<rect x="280" y="198" width="51" height="31" rx="5" fill="#a6dedc" stroke="#83b6b4"/>'+
 t(194,218,m==="qc"?"QC":"ID",11,"#4c6982",850)+
 t(250,218,"WB",11,"#4c6982",850)+
 t(306,218,m==="running"?"Run":"OK",11,"#2e797b",850))+
 // Manufacturer wordmark below screen, NOT a fictional upper body logo.
 t(137,296,"pocH-100i",23,"#596164",780,"start")+
 '<path d="M160 306q25 13 53 1" fill="none" stroke="#707b7d" stroke-width="5"/>'+
 // Bottom-left solid panel and separation line.
 '<path d="M103 321H281V431H117Q103 428 103 410Z" fill="#e9ebe9" stroke="#b8c1c2" stroke-width="2.5"/>'+
 '<path d="M105 322H281" stroke="#a3afb1" stroke-width="3"/>'+
 // Tall purple translucent patient sample door, correct position at lower-right front.
 '<path d="M293 302Q296 286 314 284H385Q403 284 404 303V436H294Z" fill="url(#sx-door)" stroke="#6a4c84" stroke-width="3"/>'+
 '<path d="M307 312H390V429H308Z" fill="#392058" fill-opacity=".54"/>'+
 '<rect x="316" y="322" width="64" height="30" rx="5" fill="#7d559a" opacity=".72"/>'+
 '<path d="M325 366Q348 356 366 368L375 415H321Z" fill="#221739" fill-opacity=".74"/>'+
 '<rect x="330" y="387" width="35" height="39" rx="6" fill="#c49bcf" fill-opacity=".59"/>'+
 '<path d="M310 291Q350 282 391 292" fill="none" stroke="#c7a9d5" stroke-width="4" opacity=".38"/>';
 // Capped tube enters the protected front sample chamber, not the outer bottle.
 if(m==="patient")h+='<rect x="337" y="372" width="21" height="48" rx="5" fill="#e9f1f4" fill-opacity=".9" stroke="#b6cbd2" stroke-width="1.7"/>'+
 '<rect x="334" y="364" width="27" height="11" rx="4" fill="#ae86c4"/>';
 if(m==="running"&&!window.LAB_SYSMEX_LCD)h+='<rect x="176" y="239" width="128" height="5" rx="2" fill="#c2dce3"/>'+
 '<rect x="176" y="239" width="76" height="5" rx="2" fill="#2c9a8f"/>';
 // Right-side power switch sits alongside the upper display, near the Not Ready indicator.
 if(off)h+='<rect x="416" y="135" width="24" height="53" rx="5" fill="#242c36" stroke="#101820" stroke-width="3"/>'+
 '<rect x="421" y="142" width="15" height="39" rx="3" fill="#101923"/>'+
 '<path d="M422 167l13-6" stroke="#f7fcfe" stroke-width="2.5"/>';
 if(showAccessory&&!off){
  // Photo-matched accessory assembly: blue and red rear connectors, clear
  // smoothly routed tubes, purple top fitting, and a WHITE reagent bottle
  // with its deep PURPLE band. Do not color the bottle body purple or depict
  // loose lines that end in mid-air.
  h+=
  '<defs><linearGradient id="sx-bottle-photo" x1="0" y1="0" x2="1" y2="0">'+
  '<stop stop-color="#e2e7e7"/><stop offset=".26" stop-color="#fff"/>'+
  '<stop offset=".72" stop-color="#f9fbfa"/><stop offset="1" stop-color="#d9e0e0"/>'+
  '</linearGradient></defs>'+
  // Equipment shelf remains physically attached to the analyzer base.
  '<path d="M425 272H444Q451 252 471 252H607L642 279V431H425Z" fill="#edf0ef" stroke="#b4c0c1" stroke-width="3"/>'+
  '<path d="M443 272V427H641" fill="none" stroke="#fff" stroke-width="5" opacity=".75"/>'+
  '<path d="M443 428H642" stroke="#c4cdce" stroke-width="4"/>'+
  // Reagent/vial tubing is organized BEHIND the bottles.
  // Translucent BLUE line descends into its actual blue-coded fitting.
  '<path d="M423 161C427 141 439 120 455 107C463 99 474 90 486 84" fill="none" stroke="#c6d5d9" stroke-width="10" stroke-linecap="round"/>'+
  '<path d="M423 161C427 141 439 120 455 107C463 99 474 90 486 84" fill="none" stroke="#729bab" stroke-width="4" stroke-linecap="round"/>'+
  // RED line curves into the red-coded fitting without crossing the blue line.
  '<path d="M510 91C520 65 542 62 551 92" fill="none" stroke="#c2d1d0" stroke-width="9" stroke-linecap="round"/>'+
  '<path d="M510 91C520 65 542 62 551 92" fill="none" stroke="#ba6e72" stroke-width="4" stroke-linecap="round"/>'+
  // Small white secondary reservoir and both top connectors.
  '<rect x="471" y="115" width="111" height="116" rx="20" fill="url(#sx-bottle-photo)" stroke="#b5c5c7" stroke-width="3"/>'+
  '<path d="M485 139H572" stroke="#fff" stroke-width="5" opacity=".75"/>'+
  '<rect x="480" y="91" width="34" height="35" rx="6" fill="#e9f0f1" stroke="#b0c0c4" stroke-width="2"/>'+
  '<rect x="483" y="77" width="28" height="27" rx="5" fill="#3f8fa9" stroke="#3c7a94" stroke-width="2"/>'+
  '<rect x="487" y="80" width="19" height="6" rx="2" fill="#84bdd0" opacity=".66"/>'+
  '<path d="M498 104V122" stroke="#88abb7" stroke-width="4"/>'+
  '<rect x="541" y="95" width="35" height="35" rx="6" fill="#e8eff0" stroke="#b4c1c5" stroke-width="2"/>'+
  '<rect x="542" y="84" width="33" height="28" rx="5" fill="#b9434c" stroke="#9b3943" stroke-width="2"/>'+
  '<rect x="545" y="87" width="23" height="6" rx="2" fill="#e28b91" opacity=".6"/>'+
  '<path d="M558 112V132" stroke="#cc858b" stroke-width="4"/>'+
  // Behind the foreground bottle: correct purple connector and tubing.
  '<path d="M554 132C559 148 559 158 556 181" fill="none" stroke="#c2ced1" stroke-width="9" stroke-linecap="round"/>'+
  '<path d="M554 132C559 148 559 158 556 181" fill="none" stroke="#9c8ba4" stroke-width="3.5" stroke-linecap="round"/>'+
  // Larger reagent bottle: WHITE plastic with a DEEP PURPLE label band.
  '<path d="M515 212H574Q586 212 595 226L609 251V367Q606 390 580 394H502Q481 390 479 371V250L493 226Q500 214 515 212Z" fill="url(#sx-bottle-photo)" stroke="#abbcbe" stroke-width="3"/>'+
  '<path d="M503 222Q495 241 493 264V370" fill="none" stroke="#fff" stroke-width="5" opacity=".72"/>'+
  '<rect x="516" y="194" width="69" height="34" rx="9" fill="#edf1f1" stroke="#b4c5c9" stroke-width="2.5"/>'+
  '<rect x="531" y="183" width="41" height="25" rx="6" fill="#703d92" stroke="#593177" stroke-width="2"/>'+
  '<path d="M537 188H565" stroke="#b093c5" stroke-width="3" opacity=".7"/>'+
  // Bottle's photographed purple band is one unbroken horizontal stripe.
  '<path d="M483 282H604V303H483Z" fill="#57337b"/>'+
  '<path d="M487 283H600" stroke="#a88bc0" stroke-width="2" opacity=".66"/>'+
  '<rect x="500" y="316" width="91" height="59" rx="6" fill="#fdfdfc" stroke="#d5dddf" stroke-width="2"/>'+
  '<path d="M514 329H578M514 340H578M514 351H565M514 361H572" fill="none" stroke="#b6c0c6" stroke-width="2.2" stroke-linecap="round"/>'+
  t(545,373,"REAGENT",9,"#829097",720);
 }
 return h;
}
function sysmexDeviceSvg(mode,showAccessory=true){
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="50 0 650 465" role="img" aria-label="Sysmex pocH-100i CBC analyzer with upper left screen, white cabinet, lower purple sample chamber'+(showAccessory?' and right-hand reagent bottle':'')+'">'+sysmexDeviceMarkup(mode,showAccessory)+'</svg>';
}


/* Shared Siemens CLINITEK Status+ housing, matched to supplied reference photo.
   The white angled housing has a wide upper gray screen, top printer slot,
   power button on screen-right, branding beneath and an actual pull-out
   black test table under the right-front face.
   The strip and CLINITEST hCG cassette use DISTINCT removable table inserts. */
function clinitekDeviceMarkup(mode="empty",screenOptions={}){
 const m=String(mode||"empty").toLowerCase();
 const stripMode=/^(strip|start-strip|qc-strip)$/.test(m),cassetteMode=/^(cassette|start-cassette|qc-cassette)$/.test(m),trayOut=!/reading|result|closed|analyzing/.test(m);
 const T=(x,y,t,size=13,color="#425b69",weight=750,anchor="middle")=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" font-family="Arial,sans-serif" font-weight="'+weight+'" fill="'+color+'">'+t+'</text>';
 let art=
 '<defs>'+
 '<linearGradient id="cl-status-case" x1="0" x2=".94" y1="0" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#f5f6f1"/><stop offset="1" stop-color="#d6dad7"/></linearGradient>'+
 '<linearGradient id="cl-status-glass" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#eef0ed"/><stop offset="1" stop-color="#bfc9cb"/></linearGradient>'+
 '<linearGradient id="cl-status-table" x1="0" x2=".9" y1="0" y2="1"><stop stop-color="#353d44"/><stop offset="1" stop-color="#0e151d"/></linearGradient>'+
 '</defs>'+
 '<ellipse cx="303" cy="363" rx="215" ry="10" fill="#dfe8ec"/>'+
 // Top printer recess, as in the source photo.
 '<path d="M132 56L152 25Q166 14 192 14H407Q440 16 453 41L479 287Q477 311 458 316H123Q101 316 101 292L109 91Q112 66 132 56Z" fill="url(#cl-status-case)" stroke="#c7cfce" stroke-width="3"/>'+
 '<path d="M179 40L189 24H394L404 42Z" fill="#e7ebe8" stroke="#d3d9d5" stroke-width="2"/>'+
 '<path d="M208 28H371L361 39H216Z" fill="#c8cfce"/>'+
 '<path d="M125 71Q138 55 157 52L421 50" fill="none" stroke="#fff" stroke-width="7" opacity=".7"/>'+
 // Sloped screen recess, wide and gray.
 '<path d="M152 89L162 80H421L432 91V205L424 216H149L141 208V104Z" fill="#c1c9c8" stroke="#aab7b8" stroke-width="3"/>'+
 '<path d="M156 96L167 91H411L419 101V201H157Z" fill="url(#cl-status-glass)" stroke="#8a9da2" stroke-width="2.5"/>'+
 '<path d="M162 98H404L412 124L404 187H161Z" fill="#e6eae7" opacity=".3"/>'+ ((m==="empty")?'<path d="M157 97L167 92H409L418 101V199H157Z" fill="#303b42" stroke="#596e79" stroke-width="2"/>' : '')+
 // Shared 4:3 LCD reference, inset in the existing display recess.
 (m!=="empty"&&window.LAB_CLINITEK_LCD?.lcd?'<svg x="214" y="94" width="148" height="111" viewBox="0 0 320 240">'+window.LAB_CLINITEK_LCD.lcd(/result|reading/.test(m)?"results":m==="analyzing"?"analyzing":/start/.test(m)?"prepare":m==="qc"?"qctype":"ready",{kind:/cassette/.test(m)?"hcg":"ua",qc:m==="qc",...screenOptions}).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')+'</svg>':(((m==="empty"||m==="ready")?'':(
 '<rect x="185" y="117" width="204" height="67" rx="4" fill="#dfe9ec" opacity=".92"/>'+
 T(287,137,(/cassette/.test(m))?"Cassette Test":(/strip/.test(m))?"Strip Test":m==="qc"?"QC Test":/start/.test(m)?"READY / START":/result|reading/.test(m)?"Results":m==="analyzing"?"Analyzing":"CLINITEK Status+",13,"#426679",850)+
 '<rect x="199" y="147" width="172" height="23" rx="4" fill="#c9e8e7" stroke="#b1cdd2"/>'+
 T(285,163,(/cassette/.test(m))?"CLINITEST hCG":(/strip/.test(m))?"Urinalysis strip":m==="qc"?"Confirm control ID":/result|reading/.test(m)?"Review report":m==="analyzing"?"In progress":"Follow screen prompts",11,"#376577",700)
 ))+
 (m==="analyzing"?
  '<rect x="211" y="176" width="144" height="5" rx="2.5" fill="#c1d3d7"/>'+
  '<rect x="211" y="176" width="75" height="5" rx="2.5" fill="#2c9890"/>':"")))+
 // Correct CLINITEK Status+ / Siemens branding and power button.
 T(162,244,"CLINITEK Status+",19,"#273944",820,"start")+
 T(255,260,"Analyzer",9,"#647681",620)+
 T(164,291,"SIEMENS",22,"#3299b0",900,"start")+
 '<circle cx="434" cy="242" r="19" fill="#abb6b8" stroke="#86999d" stroke-width="3"/>'+
 '<circle cx="434" cy="241" r="14" fill="#ecf1f0" stroke="#bdc9c9" stroke-width="2"/>'+
 '<path d="M434 230V241M426 238A10 10 0 1 0 442 238" stroke="#6c8085" stroke-width="2.5" fill="none" stroke-linecap="round"/>'+
 // Pictogram on real face, subtle and non-instructional.
 '<rect x="307" y="264" width="125" height="32" rx="3" fill="#fcfbf8" stroke="#d2d9d7"/>'+
 '<rect x="316" y="270" width="29" height="18" fill="#f4f8f8" stroke="#c38e9e"/>'+
 '<rect x="351" y="270" width="33" height="18" fill="#eef1f1" stroke="#b5c2c5"/>'+
 '<path d="M391 273h32m-16-6v23" stroke="#a6b8c0" stroke-width="2"/>'+
 // Instrument base feet, not a fictional hinged right-side drawer.
 '<path d="M132 316H457V329Q455 341 443 341H142Q131 340 132 330Z" fill="#c9d2d3" stroke="#acb8bb" stroke-width="2"/>'+
 '<path d="M146 337H220M379 337H452" stroke="#8f9b9f" stroke-width="4"/>'+
 // Real black test-table slot at bottom-right front.
 '<path d="M330 306H449V325H330Z" fill="#111a22" stroke="#5d6871" stroke-width="2"/>';
 if(trayOut){
  // Narrow black tray, approximately 20 percent slimmer, consistent with
  // photos of the real CLINITEK Status+ table insert.
  art+='<g transform="translate(83 0) scale(.8 1)">';
  // One reversible test-table insert protrudes from the LOWER RIGHT front.
  // UA uses the narrow strip-side track; CLINITEST hCG uses the opposite face.
  // The same full-length black tray is shown empty or with one distinct device.
  art+='<path d="M349 319L455 319L467 338L467 439Q464 453 447 455H364Q349 451 348 440Z" fill="url(#cl-status-table)" stroke="#26343c" stroke-width="4"/>'+
   '<path d="M360 329H451L456 344V436Q451 444 444 444H369Q360 444 360 433Z" fill="#171e24" stroke="#55646d" stroke-width="2.5"/>'+
   '<path d="M374 337H438V433H374Z" fill="#0d141b" stroke="#35434b" stroke-width="1.8"/>'+
   '<path d="M353 448H462" stroke="#10181e" stroke-width="5" stroke-linecap="round"/>'+
   '<path d="M371 340L371 429M443 340V432" stroke="#687681" stroke-width="2" opacity=".5"/>';
  if(stripMode){
   // Pad end enters the analyzer; the white handle extends toward the viewer.
   // Reagent squares run lengthwise in ONE aligned central row, pads facing up.
   const pads=['#f7e69b','#a3c8a9','#e2c579','#9bacc7','#d1aa96','#98b1a8','#d9c3b6','#a7bc97'];
   art+='<g aria-label="Siemens urinalysis dipstick centered lengthwise in its black tray, reagent pads upward">'+
    '<path d="M394 332H412V448H394Z" fill="#fbfcf8" stroke="#a9bbbd" stroke-width="1.7"/>'+
    '<rect x="396" y="335" width="14" height="16" rx="1.5" fill="#e7e8e1"/>'+
    pads.map((col,i)=>'<rect x="396" y="'+(354+i*8)+'" width="14" height="7" rx="1" fill="'+col+'" stroke="#ffffff" stroke-width=".65"/>').join('')+
    '<path d="M399 418h9m-9 4h9m-9 4h9" stroke="#aab9bd" stroke-width="1.1"/>'+
    '</g>';
  }
  if(cassetteMode){
   // Flipped table side accepts the CLINITEST hCG cassette, NOT a UA strip.
   // Long rectangular card and sample well match the loaded-cassette photo.
   art+='<g aria-label="CLINITEST hCG cassette on the flipped, cassette-side insert">'+
    '<path d="M371 332L437 330L440 442L373 444Z" fill="#f7f9f8" stroke="#a4b4bc" stroke-width="2.8"/>'+
    '<path d="M375 338H435V355H375Z" fill="#ecf0f0"/>'+
    '<text x="405" y="347" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" fill="#3e5565" font-weight="750">CLINITEST hCG</text>'+
    '<rect x="384" y="365" width="39" height="35" rx="3" fill="#edf4f5" stroke="#b8ced0" stroke-width="1.7"/>'+
    '<path d="M390 376h27m-27 8h27m-27 8h27" stroke="#b6c6cb" stroke-width="1.7"/>'+
    '<circle cx="408" cy="420" r="8" fill="#e0e9ec" stroke="#879eab" stroke-width="2"/>'+
    '<circle cx="408" cy="420" r="3" fill="#f7f6e8"/>'+
    '<path d="M383 434H426" stroke="#b0bfc1" stroke-width="2"/>'+
    '</g>';
  }
  art+='</g>';
 }else art+='<path d="M341 321H445V335H341Z" fill="#253039" stroke="#66747b" stroke-width="2"/>';
 return art;
}
function clinitekDeviceSvg(mode="empty"){
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="45 0 500 470" role="img" aria-label="Siemens CLINITEK Status+ front view with wide touchscreen and '+(/^(strip|start-strip|qc-strip)$/.test(mode)?"urinalysis strip seated lengthwise on the strip-side test table":/^(cassette|start-cassette|qc-cassette)$/.test(mode)?"CLINITEST hCG cassette on the flipped reversible test-table insert":"empty black pull-out test table")+'">'+clinitekDeviceMarkup(mode)+'</svg>';
}


/* Reference-matched Coag-Sense PT/INR meter.
   Reusable art for overview, instrument cards, and illustrated operating steps.
   The default display depicts the actual color-coded HOME layout, not an
   invented analyzer screen. The graphic is an illustration, not a photograph. */
function coagSenseDeviceMarkup(mode="home"){
 const test=mode==="test",running=mode==="running",result=mode==="result";
 const tx=(x,y,copy,size,color,weight,anchor="middle")=>'<text x="'+x+'" y="'+y+'" font-family="Arial,Helvetica,sans-serif" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'" text-anchor="'+anchor+'">'+copy+'</text>';
 const shape='<defs>'+
  '<linearGradient id="lc-coag-case" x1=".08" y1="0" x2=".92" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".42" stop-color="#fff"/><stop offset=".87" stop-color="#f1f2f2"/><stop offset="1" stop-color="#d9dddf"/></linearGradient>'+
  '<linearGradient id="lc-coag-bezel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0d151b"/><stop offset=".56" stop-color="#090d13"/><stop offset="1" stop-color="#06090e"/></linearGradient>'+
  '<linearGradient id="lc-coag-slit" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0b171a"/><stop offset=".65" stop-color="#101d21"/><stop offset="1" stop-color="#1f2629"/></linearGradient>'+
  '</defs>'+
  '<ellipse cx="386" cy="298" rx="103" ry="7.5" fill="#9fb0ba" opacity=".24"/>'+
  // Widened, softly rounded ivory casing and two feet flanking the lower port.
  '<path d="M379 9 Q328 9 311 31 Q290 51 289 109 L289 234 Q289 283 314 291 Q319 294 343 294 Q358 294 364 279 L364 253 Q364 237 379 236 L391 236 Q405 236 405 253 L405 278 Q411 294 426 294 L448 294 Q475 292 482 261 Q487 245 486 225 L486 108 Q486 54 467 31 Q448 9 393 9Z" fill="url(#lc-coag-case)" stroke="#d6dce0" stroke-width="2.2"/>'+
  '<path d="M309 39 Q328 17 368 16 L410 16 Q450 17 468 42" fill="none" stroke="#fff" stroke-width="5" opacity=".93"/>'+
  '<path d="M298 109 L298 238 Q298 267 308 277" fill="none" stroke="#fff" stroke-width="4.5" opacity=".8"/>'+
  '<path d="M475 112 L475 224 Q475 266 467 278" fill="none" stroke="#cbd3d8" stroke-width="3" opacity=".55"/>'+
  // Rounded deep-black touchscreen surround.
  '<rect x="308" y="36" width="156" height="133" rx="31" fill="url(#lc-coag-bezel)" stroke="#232b31" stroke-width="2.6"/>'+
  '<rect x="319" y="45" width="135" height="104" rx="3" fill="#202b34"/>'+
  '<rect x="322" y="47" width="129" height="11" fill="#55484e"/>'+
  tx(327,55,'12.08.2017  4:06 PM',5.1,'#c9bfc0',500,'start')+
  tx(444,55,'⌁  ◉ ▰',6.5,'#d9cecb',750,'end');
 let panels;
 if(running||result){
  panels='<rect x="324" y="60" width="125" height="82" rx="3" fill="#0389b5"/>'+
   tx(386,83,running?'Testing':'Test Result',12,'#fff',700)+
   tx(386,106,running?'Please wait':'INR  ·  ·  ·',11,'#f5feff',760)+
   tx(386,131,running?'Do not disturb':'Review result',8,'#effafe',600);
 }else{
  panels='<rect x="324" y="60" width="125" height="45" rx="2" fill="'+(test?'#0479a1':'#0088b8')+'" stroke="'+(test?'#d2f6ff':'#2b8fb4')+'" stroke-width="'+(test?1.8:0.6)+'"/>'+
   // Patient and drop icon on large cyan Test tile.
   '<circle cx="359" cy="74" r="5.8" stroke="#f6fbff" stroke-width="1.6" fill="none"/>'+
   '<path d="M352 85 Q353 79 359 79 Q366 79 366 86 V94 H353" stroke="#f8ffff" stroke-width="1.7" fill="none" stroke-linejoin="round"/>'+
   '<path d="M348 82 Q344 88 348 91 Q353 92 352 88 Z" fill="#fff"/>'+
   tx(405,85,'Test',12,'#ffffff',600)+
   '<rect x="324" y="107" width="40" height="35" rx="2" fill="#ef7622"/>'+
   '<rect x="366" y="107" width="40" height="35" rx="2" fill="#129a52"/>'+
   '<rect x="408" y="107" width="41" height="35" rx="2" fill="#905872"/>'+
   // Control syringe; Results report; Settings gear.
   '<path d="M338 117 l7 7 m-4 0 l10 -10 m-9 13 l-4 4 m10-15 l3 -3 M341 114 l5 5" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>'+
   '<path d="M375 115 h5 M375 120 h22 M375 126 h22 M375 132 h22" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/>'+
   '<circle cx="376" cy="115" r="2" fill="#fff"/>'+
   '<circle cx="426" cy="121" r="8" fill="none" stroke="#fff" stroke-width="3.6" stroke-dasharray="3.5 2"/>'+
   '<circle cx="426" cy="121" r="3.1" fill="#fff"/>'+
   tx(344,138,'Control',7.4,'#fff',650)+
   tx(386,138,'Results',7.4,'#fff',650)+
   tx(429,138,'Settings',7.4,'#fff',650);
 }
 const screen=panels+
  '<rect x="319" y="145" width="135" height="20" rx="0" fill="#0b1015"/>'+
  // Curved Back, square Home, and three-line Menu buttons below display.
  '<path d="M357 151 q-6 -4 -8 2 q-2 5 5 5 l4 -1 M353 148 l-4 4 l4 2" fill="none" stroke="#9da5a7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<rect x="381" y="149" width="9" height="10" rx="2" fill="none" stroke="#9da5a7" stroke-width="1.5"/>'+
  '<path d="M418 150 h10 M418 154 h10 M418 158 h10" fill="none" stroke="#9da5a7" stroke-width="1.8" stroke-linecap="round"/>';
 const logo=
  // Red Coag-Sense circle and wordmark below the glass.
  '<circle cx="360" cy="190" r="12" fill="none" stroke="#c52626" stroke-width="4.5"/>'+
  '<path d="M370 183 Q359 178 352 184" stroke="#ed352c" stroke-width="3.1" fill="none"/>'+
  '<text x="359" y="196" fill="#be292d" font-family="Arial,Helvetica,sans-serif" font-size="7" font-style="italic" font-weight="900">C</text>'+
  '<text x="374" y="195" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="850" font-style="italic" fill="#273944">oag-Sense</text>'+
  // Small circular radio-wave icon on lower left (not a physical sample port).
  '<g fill="none" stroke="#8ba4af" stroke-width=".75" opacity=".93">'+
  '<circle cx="331" cy="219" r="10"/><circle cx="331" cy="219" r="7.2"/><circle cx="331" cy="219" r="4.5"/><circle cx="331" cy="219" r="1.7"/></g>';
 const port=
  '<path d="M365 251 Q365 236 378 235 L392 235 Q405 235 405 251 L405 288 L365 288Z" fill="url(#lc-coag-slit)"/>'+
  '<path d="M366 258 L366 285 L404 285 L404 258" fill="#101b1f"/>'+
  '<path d="M365 286 L405 286 L402 293 L368 293Z" fill="#c3c9cc"/>'+
  '<path d="M369 286 L401 286" stroke="#7d8b8e" stroke-width="1.5"/>';
 return shape+screen+logo+port;
}
function coagSenseDeviceSvg(mode="home"){
 return '<svg viewBox="265 0 245 306" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coag-Sense PT INR analyzer, white rounded housing, black touchscreen with cyan Test, orange Control, green Results and purple Settings, front strip opening">'+coagSenseDeviceMarkup(mode)+'</svg>';
}

function body(shape,a){
 let v="";
 if(shape==="tower"){
 /* Shared reference-based pocH: no alternate cabinet geometry. */
 v='<g transform="translate(135 -8) scale(.61)">'+sysmexDeviceMarkup("ready",true)+'</g>';
 }else if(shape==="rotor"){
 /* Reuse the same reference-matched tall, narrow Piccolo art as procedure steps. */
 v='<g transform="translate(176 4) scale(.56)">'+piccoloDeviceMarkup("running")+'</g>';
 }else if(shape==="pathfast"){
 // Curved white PATHFAST compact analyzer, left touchscreen/printer, large
 // teal-blue transparent right chamber and central blue handle.
 v='<defs>'+
 '<linearGradient id="pf-case-p" x1="0" y1="0" x2="1" y2=".7"><stop stop-color="#fcfefd"/><stop offset=".65" stop-color="#e5edef"/><stop offset="1" stop-color="#cddde2"/></linearGradient>'+
 '<linearGradient id="pf-cover-p" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#123a54"/><stop offset=".45" stop-color="#176d88"/><stop offset="1" stop-color="#0c3d56"/></linearGradient>'+
 '<linearGradient id="pf-glass-p" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#b6e7ee" stop-opacity=".62"/><stop offset=".5" stop-color="#a3d4e1" stop-opacity=".12"/><stop offset="1" stop-color="#7fc8da" stop-opacity=".38"/></linearGradient>'+
 '</defs>'+
 '<ellipse cx="368" cy="335" rx="169" ry="12" fill="#dce6ea" opacity=".6"/>'+
 '<path d="M243 304 L237 153 Q238 74 265 64 Q310 50 331 38 Q353 17 389 18 L460 21 Q496 26 514 63 Q535 106 530 295 Q529 316 511 322 Q493 329 470 329 H272 Q246 327 243 304Z" fill="url(#pf-case-p)" stroke="#9eb4be" stroke-width="3"/>'+
 '<path d="M250 145 Q246 76 276 70 Q328 63 348 42 Q376 22 422 30" fill="none" stroke="#fff" stroke-width="6" opacity=".8"/>'+
 '<rect x="254" y="154" width="86" height="98" rx="8" fill="#d7e4e8" stroke="#91a7b4" stroke-width="2.4"/>'+
 '<rect x="260" y="161" width="73" height="79" rx="3" fill="#b5d7e1" stroke="#799eb2" stroke-width="2"/>'+
 '<rect x="263" y="164" width="67" height="13" fill="#4f9eb8"/>'+
 '<text x="298" y="173" font-family="Arial" font-size="7" font-weight="850" text-anchor="middle" fill="#fff">ASSAY HOME</text>'+
 '<rect x="267" y="182" width="59" height="13" rx="2" fill="#def2f5"/>'+
 '<rect x="267" y="198" width="28" height="15" rx="3" fill="#e9f7f7" stroke="#80b5c1"/>'+
 '<rect x="299" y="198" width="27" height="15" rx="3" fill="#e9f7f7" stroke="#80b5c1"/>'+
 '<path d="M267 223h51 M267 231h42" stroke="#8bb8c8" stroke-width="3"/>'+
 '<rect x="258" y="254" width="78" height="24" rx="4" fill="#f8faf9" stroke="#c0cdd1" stroke-width="2"/>'+
 '<rect x="268" y="258" width="54" height="12" rx="2" fill="#8b9da7"/>'+
 '<rect x="274" y="264" width="41" height="4" fill="#eef6f6"/>'+
 '<path d="M262 276v-12 M333 276v-12" stroke="#d0dcdf" stroke-width="2"/>'+
 '<circle cx="331" cy="145" r="4" fill="#318b76"/>'+
 '<path d="M375 76 Q379 54 405 53 L466 54 Q498 59 502 94 L502 239 Q498 261 475 265 L391 266 Q364 260 364 234 L363 108 Q363 85 375 76Z" fill="#4bacc3" stroke="#67b7cc" stroke-width="4"/>'+
 '<path d="M378 87 Q386 64 407 65 L466 66 Q485 70 490 95 L491 228 Q489 247 472 252 H389 Q377 250 375 227 L374 109Z" fill="url(#pf-cover-p)" stroke="#2e91ad" stroke-width="3"/>'+
 Array.from({length:6},(_,i)=>'<path d="M'+(394+i*14)+' 119 v116" stroke="#8cbfd1" stroke-width="5" opacity=".3"/>').join("")+
 '<path d="M391 228 L473 228 L478 243 L384 243Z" fill="#9cbbc5" opacity=".65"/>'+
 '<path d="M388 77 Q390 65 400 65 L448 66" stroke="#f5ffff" stroke-opacity=".46" stroke-width="7" stroke-linecap="round" fill="none"/>'+
 '<path d="M464 85 Q485 94 482 135 L482 224" stroke="#8dd3e4" stroke-width="5" opacity=".24" fill="none"/>'+
 '<path d="M375 107 L377 222 Q378 248 398 254 H455" stroke="#167ba1" stroke-width="4" opacity=".6" fill="none"/>'+
 '<path d="M386 111 Q421 98 454 105 L472 120 L466 195 Q459 207 399 205 L386 189Z" fill="url(#pf-glass-p)"/>'+
 '<text x="433" y="176" text-anchor="middle" font-family="Arial" fill="#f4ffff" font-size="17" letter-spacing="2" font-weight="900">PATHFAST</text>'+
 '<path d="M396 252 Q420 243 469 251 L467 268 Q431 280 400 267Z" fill="#51b3cb" stroke="#368eac" stroke-width="3"/>'+
 '<path d="M399 264 Q435 277 467 264" stroke="#b7e8f1" stroke-width="3" fill="none"/>'+
 '<path d="M240 240 H223 Q217 240 217 250 V278" fill="none" stroke="#abbcc4" stroke-width="3"/>'+
 '<path d="M200 276 Q219 269 230 277" stroke="#c8d6dd" stroke-width="4" fill="none"/>'+
 // Extended PATHFAST bottom case, panel seam, and low molded feet.
 '<path d="M245 278Q248 299 267 301L502 301Q524 300 529 278" fill="none" stroke="#bccbd1" stroke-width="2.4" opacity=".9"/>'+
 '<path d="M254 304Q259 316 278 317H487Q510 315 518 305" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>'+
 '<path d="M262 330H285V334H265Z" fill="#596f79" opacity=".7"/>'+
 '<path d="M477 330H499V334H478Z" fill="#596f79" opacity=".7"/>';
}else if(shape==="reader"){
 v=rect(192,68,350,197,14,"#edf2f5","#a6b7bf",3)+rect(206,82,329,107,5,"#b4c0c7")+rect(215,96,200,80,3,"#d7e2e8","#7f99a5",2)+rect(427,98,101,73,8,"#d8e4e9")+Array.from({length:5},(_,i)=>circle(451+(i%3)*24,111+Math.floor(i/3)*25,8,"#eaf1f4","#92a8b5")).join("")+rect(217,194,230,59,7,"#f5f8fa","#c3d0d7")+Array.from({length:12},(_,i)=>txt(237+(i%4)*53,209+Math.floor(i/4)*17,i===9?"0":String(i+1),10,"#4c6472",750)).join("")+rect(454,224,66,25,6,"#2d3d46")+txt(300,88,"Triage MeterPro",11,"#fff",790)+txt(476,215,"Quidel",12,"#92a9b6",810);
 }else if(shape==="urine"){
 v='<g transform="translate(115 0) scale(.66)">'+clinitekDeviceMarkup("empty")+'</g>';
 }else if(shape==="torch"){
 // Keep the device illustration consistent in any non-primary fallback view.
 // Nested SVG retains the exact shared two-door TORCH reference shape.
 const visual=window.LAB_BIOFIRE_ART?.analyzer?.("torch")||"";
 v=visual.replace("<svg ","<svg x=\"52\" y=\"8\" width=\"630\" height=\"295\" ");
 }else if(shape==="modules"){
 v=rect(194,104,215,166,18,"#eef3f6","#9cadb9",3)+rect(211,119,180,99,10,"#d9e5ea","#b7cbd4",2)+'<path d="M260 135 H330 V151 H280 V192 H260Z" fill="#293847" stroke="#c84f4f" stroke-width="4"/>'+rect(214,228,179,29,7,"#dae6eb")+txt(303,245,"BIOFIRE SPOTFIRE",11,"#2a809b",840)+rect(404,59,120,196,17,"#f3f7f9","#9db3bf",3)+rect(417,81,95,154,6,"#263c4b")+rect(427,94,75,119,3,"#e1edf2")+txt(465,131,"Available",13,"#356b86",850)+circle(464,243,7,"#4a91aa");
 }else if(shape==="febridx"){
  v='<g transform="translate(286 2) scale(.38)">'+febridxDeviceMarkup("ready")+'</g>';
 }else if(shape==="sofia"){
 v='<path d="M210 92 Q219 62 262 59 L460 69 Q507 76 519 126 L524 241 Q522 258 503 264 L253 266 Q218 258 214 230Z" fill="#223440" stroke="#1a313d" stroke-width="4"/>'+'<path d="M205 119 L223 77 Q245 60 270 59 L270 263 L237 264Z" fill="#117b9b"/>'+rect(284,87,204,121,15,"#1d2835","#638ca1",2)+rect(303,106,166,80,7,"#d9e9ef")+circle(387,146,24,"#edb76c")+txt(388,153,"+",29,"#fff",800)+rect(390,216,103,36,8,"#0d283a")+rect(415,220,55,27,6,"#1587a5")+txt(329,236,"Sofia 2",16,"#e5edf2",800);
 }else if(shape==="hemocue"){
  v='<g transform="translate(264 21) scale(1.07)">'+(window.LAB_HEMOCUE_ART?.analyzer()||'')+'</g>';
 }else if(shape==="coag"){
 v=coagSenseDeviceMarkup("home");
 }else if(shape==="cup"){
 v=rect(290,84,177,175,20,"#edf3f7","#91a5b2",3)+rect(280,69,198,33,11,"#b9cdd6","#829aa8")+Array.from({length:7},(_,i)=>rect(312+i*19,117,10,98,4,"#f5fafb","#c0d3db")+rect(315+i*19,160,4,16,2,i%2?a:"#c9b6d7")).join("")+rect(328,227,102,12,4,"#aac2cf");
 }else if(shape==="cassette"||shape==="tests"){
 const count=shape==="tests"?3:1;
 v=Array.from({length:count},(_,i)=>{const x=shape==="tests"?190+i*140:260;const y=shape==="tests"?110:94;const w=shape==="tests"?115:245;return rect(x,y,w,113,18,"#f4f8fa","#9ab0bc",3)+rect(x+16,y+23,w-32,22,6,"#d5e4eb")+rect(x+18,y+69,w-36,22,8,"#e0eaee")+rect(x+26,y+75,w-52,10,4,"#d7c0dc")+rect(x+39,y+76,5,10,2,a)}).join("");
 }else if(shape==="visby"){
 v=rect(247,79,245,178,24,"#f1f4f6","#b3bbc3",3)+rect(268,97,201,28,10,"#dbe2e7")+circle(368,188,56,"#ebf0f3","#9eacb8")+circle(368,188,23,"#b6c8d0","#8a9ca8");
 }else if(shape==="idnow"){
 v='<path d="M228 239 L238 108 Q245 68 277 61 L477 61 Q506 72 514 115 L520 236 Q513 259 492 263 L252 263 Q232 261 228 239Z" fill="#eff4f5" stroke="#9bafb8" stroke-width="3"/>'
 +rect(382,91,109,111,9,"#536d7d","#9cb7c4",2)+rect(390,99,92,92,5,"#d8e8ed")
 +rect(260,105,107,128,15,"#e3ebef","#c2d0d7",2)
 +txt(436,225,"ID NOW",17,"#4e6471",850)+txt(437,243,"Abbott",11,"#2672a3",840);

 }
 return v;
}

/* Keep the Piccolo overview display consistent with the Step 6 analyzing
   illustration. The run-completion check overlay belongs to the guide only. */
function piccoloMainReferenceSvg(){
 return piccoloDeviceSvg("running-plain").replace("<svg ", '<svg class="equipment-svg piccolo-main-svg" ');
}

function render(sec,footerAction=""){
 if(!sec||!Object.prototype.hasOwnProperty.call(specs,sec.id))return "";
 const item=specs[sec.id],a=item.accent,label=item.label;
 const core=(sec.id==="torch"||sec.id==="spotfire")?"":body(item.shape,a);
 const svg=sec.id==="piccolo"?piccoloMainReferenceSvg():
 sec.id==="sysmex"?sysmexDeviceSvg("ready",true).replace("<svg ","<svg class=\"equipment-svg\" "):
 sec.id==="febridx"?febridxDeviceSvg("ready").replace("<svg ","<svg class=\"equipment-svg\" "):
 (sec.id==="torch"||sec.id==="spotfire")&&window.LAB_BIOFIRE_ART?.analyzer
   ?window.LAB_BIOFIRE_ART.analyzer(sec.id,"ready").replace('<svg ','<svg class="equipment-svg" ')
   :'<svg class="equipment-svg" viewBox="'+(sec.id==="pathfast"?"0 0 740 350":"0 0 740 310")+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simplified illustration of '+String(sec.title).replace(/"/g,"&quot;")+' instrument">'+
 '<defs><linearGradient id="equip-white" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#cfdee5"/></linearGradient></defs>'+
 '<ellipse cx="376" cy="273" rx="230" ry="16" fill="#b7cad5" opacity=".23"/>'+core+'</svg>';
 return '<section class="equipment-overview '+(sec.id==="torch"?"torch-overview":sec.id==="piccolo"?"piccolo-overview":sec.id==="spotfire"?"spotfire-overview":sec.id==="sysmex"?"sysmex-overview":sec.id==="pathfast"?"pathfast-overview":"")+'" aria-label="'+String(sec.title).replace(/"/g,"&quot;")+' visual reference"><div class="equipment-art">'+svg+'</div>'+
 '<div class="equipment-information"><div class="equipment-overline">EQUIPMENT REFERENCE</div><h2>'+sec.title+'</h2><p>'+label+'</p>'+
 '<dl><div><dt>Specimen</dt><dd>'+item.tip+'</dd></div><div><dt>Instructions</dt><dd>Use the procedure tabs for operation, QC and handling.</dd></div>'+(window.LAB_QC_OVERVIEW?.row?.(sec.id)||'')+'</dl>'+
 (footerAction?'<div class="equipment-reference-action">'+footerAction+'</div>':'')+
 '</div></section>';
}

/* Piccolo-specific teaching images. User-supplied disc and gray transfer-tool photos are embedded at reduced resolution. */
const piccoloImages={
 tip:"data:image/webp;base64,UklGRqgCAABXRUJQVlA4IJwCAABwIACdASrwAPAAPtVqrFCoJyknJdapQSAaiWlu+E489z8DsM7aCHBILgvq4oym+w9sgXvyttgbvNLS+hOZeekO7fKLBTnd6kteZJF4FmqKJKhn5gdNRtMPv1xSbBw5f5iqXnjwr3XOEYx81KtsPSgRoM+pP3R2sQyJFnwAQGYRtPCfe4QS28kG/zEAK5Fsu5dZGCLfA8E7Gy5tFOsi8MEGbJkgGyS+jzxko1wY9z7ZUDVpU3E1keiAy+2m6YJuqEA0IMH1z0/NwiUD7J3m5vdm388VzV6/a0wKD5I4Xx/DxMHZvkiq3fKcETSkARrJSl0YOyF7qUBHUqDzXuXysQv5187SZ+uSG+Zb1MkAAP7yPAACx5qKiIAEgYR/7lG03yJfONgSKgp5+Vu60qkNFwV6d/qslsvNpp/2Vo+LRXTfnAllxzsLoB4T6x4r8kV/CiemXtQQqMZqC6X99QPC66dabPdkl2ZIYD47M3Y8X5FoLgbI1Yktwpnrc8cBNkxwUaKEBCxCpvPnBDC8ufkxHSLLk2E2XJVN2bjkaFR0k5Pb3Xp4qJn/KgUyk102K0BbXz2CPMKJruVl/y+TNA9vzvQmsB4h0mCkY5kcQI0/nxvb/6otNCNsyIrbhQGb1/SEsZPMGU5wbqiEHyIv/q+ztQ8IMtjoYFgQ2xccGFXGlCzjok8MczkUMCozAEs4546D6tklAL27V19G7OrAqRlSmuNhUCcWv+g/7iVtqVZgHQMxdueNSmkPd4Z3A/AfH1g7nDlIdUscoNY1sxrDDzbEkjmC6J0k/sia0sQbgs6XDSZRpsww2Aa/OpmtUuqrDlbuMJWwAFRJtsbKn2rruQJZfOv6vb0ZAlVcbpsNcpJJDDwCWsFg1+rYLVOAAAAAAA==",
 disc:"data:image/webp;base64,UklGRhgGAABXRUJQVlA4IAwGAAAwQQCdASrbAA4BPtViqVAoJSijJ1HLyRAaiWludcVT+2N0DljG5t/Mcrfr51+p1MsyQOKkTHeiuKi2nQfH4/hRy2jd5upRWod0ELTscnpSOYOzxyy6YRYzu5K27bLEKK4MZbvRwOSs2EDZ6ahh4ExhoJZxfRCKqJEC30GcLMjRedafhdpuEX+AiphNLVM3OZT1OLqs2xbgNzJnm+BzLuQZ6Aw6N50BoIwZz2uk1Hd1hQflbkkw615TZWEVvWBO+PlmPMlK86ILHIRuQeBTTwa7MxxZFh3o4tOQ4tVkJ8yLzKrb5mVw1ir4TAS+KI5cVMlCVGQNahnxygcmVMRAlvyBE4OETmDXksoTJF4WzvsmatxhERhgiKlnUFQ1owIdN5gsK9AXXA3jBOAI/QWVraVJklCNnQb7CpExY5TatGrv7NknHyUmaLIcNYgRjxevLkssVEWMWGNyf2mkznbBWCWcSUg9AzQPe6sQ+h6grKnYvNAmFNxaXtBdBTkTIDN4Vo2McqOSjnU1SkcW4mQWolZ+BcnA3e+QnjlN67qRQFIHCgYei4naud4ZEfK/YluCvd2CDRfF4Vhzh+yPCOSHl2yPAwYzKPr489IjZmNtJwSEakbcuxYfui/fwZmuhVoGU+3xxboto+gDP9seCOWzB6SNnDv6l5PVDuPegluQ0F8Ki3FKqz/Z1K9pIHFSJjvRXFQoAAD+9qdOAFCAvkUp53dHJoXgAAxdQfqz96GgoKAE4GPEStU4pfqpJ8nlTCn5qkmo2fZgL61KjcNlaQ13Le40MyYAyLFOIZvfgZAVG2aczOfnnZQoQQ1GYwWEFOjpW55n6fOAAqgZUEYXDOJC0/okEtIYupQzD85v3PxLttAKkKlZ0sgdjazYthxQjmplyuDLsZ+Ma1njzspmPbutE/VgkQfaHEqJGGgaNLU7wkfE+1bFfgdB6TJYu+iLOFU48PwsmSfop+VL82tffdcMDdIFHQqAvz7Dyggz+30hkjlvioDfgmdH1Hrwq0GidC4XfKru1OMyqtqZVOtLIWTpk5FLiXRQ6L+82VXwropEpRdAVqp5MCv7PNfLr9WAsUwQv4sNomXGkedh190jw5toz0fOKKWFBj28Fhd7XXU0xN33qlhm51m3P7G/1KGXx/UOWm8buCk33ejBnK3u4cBCOBBDHL+a3zQFr4m/R784c3tOXmflZLCGnGkXUQoJGi5ujemCeu9HaYNxDHPt7MIJ7g5+E6OJSOHSvn9lJp4D1DxXUq3A9dztn9cvjflkRTAi6gpijJQLIt5UErOgWihNZcoPxQn9qQ15/BtXdK7NiF9hOsD3sQgApfueBoqBO63itPZak4wBcyXoM8L1K+ct9Sz/QsxXNXMe6j3m62bDZhFWUFONd/sqq2vVh9vh4YhjPqEOfl/V7qInf5FMx+/NVrIHJJ4PVu80b4QkkZwKtMLjsfekimBMgXqsuciuucLxQn1dMf8XUZ/+ot1YkFqDSaI9bwgy/jWnUZ1oBbzg1GrwbRudp9cEqPtWW98ost140bGoMflLoVt+CfKMJmxEyUji5xZfXf9cFBNIHmP0h32ZQtFXaYoJPDgAIIh2Ia38fuVYPZ9S6QGG7y394RbFxkK14E77w4H5vUVXrGRxeKS98r/IOhMcvNv+yp5+rqUSTFFkZLg/Do7qYLZ60PPCsYhNlQ3Y6rlRwfZtNB9XIvIuZNO9hOrF0HLZGbTcrjmiHi3DfpgY8PzejFUk4w/p6ywH7sRtqXRyF2PP63dJOmhboUYV+oIQVqn68LzSBUGohhNynENV+d6ENgLAdkSo52ZcIFPpqjcDOBGAsi6B1O5d55XJaO6Su+vVcpId17OQZf74fWtOtAaUVZbnGLHd3YKgJ7EIGqDiNzZnOsSICxzGX/Uu39WXRoRmeai8sLIBHKhTY717niGl4eerS0K6MgvhM1iE1pJ+j0wiJCT3D2A6Pq05MqkJb6sk3h4MIDQXdmpoSeD5fRpfEnLGCuSW89oChT1F5cGmJ80xBTc2RYtAny0Ltsf6waqGmkLocegoGBkGlVs4PtaAAAAAAAA=",
 port:"data:image/webp;base64,UklGRtQEAABXRUJQVlA4IMgEAACwHACdASpaAFoAP0WIs1WwKSQyM5xdIkAoiWUANRAt6zcgq+eneK8LNQI0wk3MQi43CAoTYUpa5b6CCxondO9dEzxYNjraQDagUFa/XbqTZXLqsZL63+d+omPD+BaI660VG1f0P4lSZMyimfn6mr7yPPBITtuQ0k0rIzyZFBhj6t4yjxRg3czKd1lI1KzSdXI743mzgnnsjkee1eN9zw7+beNXeRebJbkJByxgKZknTEMN7qoQKdOITKDfaHEUuwqkXncSUv/T9ky33905ilr/KdKLfRMvkWo8I+0m3RoKVTbXxdpYeJEXgLx4zxIAAP7CrSDTWJXbFeFHQXoKQftZjBSwfNquN20zX25shBeQuABpHwu2i3NEOnCrYm8T+gyuLUdscsrM6uBaleFomCzdEy694/k5riD/8CeDzOmZO1P0fZZBvUguUdcK8C4UrItV9TuEdFuR/UCHS42Xi0PB+xzsXqBhB2D2+foErGh1bCOQzZhKaiyDpQFXHIiM5kGKIOXqrfiBTlhosbJ07Wtxj2LBm3dXStVgBqE5BQL8A1GfIT+gaSAvutrARYjAwidSTJ8oKa1O9RBaZqXsmfGnA4AygP/THlOyAiYmeT4boqeuSOnHPXk9rJJTM9KlFWTTskcNGd8Mm10rkjS1SK7yiHJIclC0/s1f8N1K0IIYewuDquWTkmxckyP18OiGZEisjx9N/oojJF2BQJXqFz+4CAI/FbDQm4fg0vokCWwbCL+ot1AKZGIeuRQYVslop3/sOkh2DZoQq8WgJW5+YShAqIlV/uJEL1I3PPfkbjRSfLr8gFsupjPR9fEbxloWODyN5mO7p1zxQ2HfC7ldWaMtxyFtLthJn1pfoSO6jmP5EU+I33Ta0LGaUJlG5hmUy/EFnF36vWqEBbkcqakYgGejEEXAaWz69BdDTmA8Gkjo02xpH1tRKaqQJg0srVEd1sSoyVUj2p0OeYJCAXBTGGMvZRt6P8xwDyL3GDzRulZu3iEeBgYCO2BjFbImz9dN7bguiCtG8mCBk6vhrW7/QyHQMJ1wKbq7qRl+425TKMYDdaNRJ6DrDvgqqn0Kv2CBofVzpaQ1pSPsbv0282alcZNXgcGFJvdUlxSd7kqxKiTzziBLo//doChXgyvZu06CPCm9HJDC7lv4TTqlGm/qdlmIG0T1yF9SRpTR9qrcV6GSieaYzlB6OxxPgSRF9mrFstXYlov9kvtcZNtrTofqZlOBq0nLmubxGi3W0+HROT1+8jkR3+FMQhLTt3HPhWHhLe/Gpgksh8XMP14vTTW01xAT7UpOTVCsSrEc2A9kMqn8cpgOu4xdNq8EIg5/84N5ViuNsrUaq0OdJk6+ZuJz5nM58vf3hX6v36muQE749vaMmomyNkiQTU+/AtFSiGJsSdYBazMPZGFcy0Tsi5Ixvw43s03shFV2PJrNul9H1F8CoB7l2gIap8EnuEaJqeeMBgx54VtoNZpweHNX3P7lpHzQkwmE4J8Occv5dVO9O5oHPcz49mvbveKcps+SNHpRwS5zmfTH72cs4LWMdwr0GyU72Wee3bKNe1nR7fxoPtTvSr1HHf/tj1m8NS93i+saVBmX2JyQLbJ0ZKeG02O6eyDBD2/AAmgAAAA="
};
function piccoloDiscSvg(filled=false){
 const spokes=Array.from({length:32},(_,i)=>{
  const angle=i*360/32;
  return '<rect x="163" y="23" width="13" height="32" rx="2" transform="rotate('+angle+' 170 159)" fill="#e7f1f5" stroke="#b6cbd7" stroke-width="1.4"/>';
 }).join('');
 const blood=filled?'<path d="M193 142 Q199 137 207 142 L218 155 Q220 169 211 177 H191Z" fill="#b63d4a" opacity=".84"/><ellipse cx="201" cy="152" rx="7" ry="4" fill="#ce5b64"/>':'';
 return '<svg class="pic-disc-svg" viewBox="0 0 530 324" role="img" aria-label="Piccolo reagent disc top view with near-center sample entry port and its fill chamber'+(filled?', with blood in the chamber':' empty')+'">'+
 '<ellipse cx="170" cy="302" rx="150" ry="9" fill="#e6eff3"/>'+
 '<circle cx="170" cy="159" r="141" fill="#f9fcfd" stroke="#91b2c2" stroke-width="6"/>'+
 '<circle cx="170" cy="159" r="128" fill="#f5fafc" stroke="#c6dbe5" stroke-width="2"/>'+
 spokes+
 '<circle cx="170" cy="159" r="101" fill="#edf6f9" stroke="#aac8d5" stroke-width="4"/>'+
 '<circle cx="170" cy="159" r="67" fill="#f9fcfd" stroke="#b5d0db" stroke-width="4"/>'+
 '<circle cx="170" cy="159" r="28" fill="#e2eff4" stroke="#9cb8c5" stroke-width="3"/>'+
 '<circle cx="170" cy="159" r="12" fill="#c2d8e2" stroke="#8eacbb" stroke-width="2"/>'+
 '<path d="M190 136 Q209 131 221 146 L229 160 L220 185 Q202 193 185 179 L186 144Z" fill="#e5f1f5" stroke="#82a9bb" stroke-width="2.5"/>'+blood+
 '<ellipse cx="201" cy="150" rx="7" ry="5.5" fill="'+(filled?'#b63a48':'#366c88')+'" stroke="#fff" stroke-width="2"/>'+
 '<path d="M206 148 L298 92 H344" fill="none" stroke="#2c8b9e" stroke-width="3"/>'+
 '<text x="353" y="89" fill="#286f83" font-size="13" font-family="Arial" font-weight="850">SAMPLE ENTRY</text>'+
 '<text x="353" y="106" fill="#607f91" font-size="11" font-family="Arial">Adjacent to center hub</text>'+
 '<path d="M217 178 L296 213 H344" fill="none" stroke="#b94a57" stroke-width="2.5"/>'+
 '<text x="353" y="208" fill="#a94754" font-size="13" font-family="Arial" font-weight="850">SAMPLE CHAMBER</text>'+
 '<text x="353" y="224" fill="#657f8f" font-size="11" font-family="Arial">'+(filled?'Sample loaded':'Fill to molded markers')+'</text>'+
 '<path d="M188 142 v-9 M221 177 v9" stroke="#427e94" stroke-width="2.5"/>'+
 '<text x="170" y="317" font-size="11" fill="#7893a2" font-family="Arial" text-anchor="middle">'+(filled?'AFTER LOADING':'BEFORE LOADING')+'</text></svg>';
}
function piccoloPipetteSvg(){
 return '<svg class="pic-pipette-svg" viewBox="0 0 440 180" role="img" aria-label="Gray Piccolo transfer pipette, separate disposable sample tip, and a 100 microliter sample">'+
 '<rect x="21" y="71" width="62" height="22" rx="8" fill="#a9afb6" stroke="#737c84" stroke-width="2"/>'+
 '<rect x="78" y="62" width="8" height="40" rx="3" fill="#8d989e"/>'+
 '<rect x="86" y="67" width="160" height="31" rx="12" fill="#aeb6ba" stroke="#77858b" stroke-width="2"/>'+
 '<path d="M246 72 L312 76 L312 88 L246 94Z" fill="#b9c0c4" stroke="#76858c" stroke-width="2"/>'+
 '<path d="M319 82 L410 85 L410 87 L319 88Z" fill="#d6e3e9" stroke="#809baa" stroke-width="2"/>'+
 '<rect x="315" y="79" width="12" height="11" rx="4" fill="#c5d0d5"/>'+
 '<path d="M341 84 L410 85 L410 87 L341 87Z" fill="#c03a43" opacity=".7"/>'+
 '<text x="220" y="45" text-anchor="middle" font-size="12" fill="#385b6d" font-weight="850">GRAY PIPETTE + TRANSFER TIP</text>'+
 '<path d="M160 48 L160 63" stroke="#7894a3" stroke-width="2"/>'+
 '<text x="308" y="136" font-size="12" fill="#276c7e" font-weight="850">DISPOSABLE TIP</text>'+
 '<path d="M344 122 L357 90" stroke="#238a9a" stroke-width="2"/>'+
 '<text x="240" y="164" font-size="10.5" fill="#68869a" text-anchor="middle">Use the specified 100 µL pipette and a fresh matching tip</text></svg>';
}
function piccoloLoadingSvg(){
 const chambers=Array.from({length:30},(_,i)=>'<rect x="201" y="28" width="11" height="28" rx="2" transform="rotate('+(i*12)+' 207 170)" fill="#e3eef3" stroke="#bfd3dd" stroke-width="1.2"/>').join('');
 return '<svg class="pic-loading-svg" viewBox="0 0 660 350" role="img" aria-label="Piccolo reagent disc viewed from above while transfer pipette dispenses into the near-center sample chamber">'+
 '<ellipse cx="208" cy="328" rx="173" ry="10" fill="#e5eef3"/>'+
 '<circle cx="207" cy="170" r="149" fill="#f8fbfd" stroke="#94b4c3" stroke-width="6"/>'+
 '<circle cx="207" cy="170" r="136" fill="#f4fafb" stroke="#c2d9e2" stroke-width="2"/>'+chambers+
 '<circle cx="207" cy="170" r="107" fill="#edf7fa" stroke="#aec9d6" stroke-width="4"/>'+
 '<circle cx="207" cy="170" r="68" fill="#f9fcfd" stroke="#b1cad5" stroke-width="4"/>'+
 '<circle cx="207" cy="170" r="28" fill="#dcebf1" stroke="#93b3c2" stroke-width="3"/>'+
 '<circle cx="207" cy="170" r="11" fill="#bad4df" stroke="#8baaba" stroke-width="2"/>'+
 '<path d="M229 146 Q249 142 260 156 L268 172 L258 192 Q244 201 226 188Z" fill="#e1eff5" stroke="#7aa8b9" stroke-width="3"/>'+
 '<path d="M235 165 Q245 161 256 168 L259 184 Q245 189 232 181Z" fill="#bd4350" opacity=".7"/>'+
 '<circle cx="241" cy="158" r="7" fill="#b83646" stroke="#fff" stroke-width="2"/>'+
 '<g transform="translate(243 157) rotate(55)">'+
 '<path d="M0 -189 H27 L31 -65 H30 L25 -13 L15 0 L7 -12 L1 -65Z" fill="#b5bfc5" stroke="#7f9ca9" stroke-width="3"/>'+
 '<path d="M10 -184 V-67" stroke="#f4fbfd" stroke-width="5" opacity=".7"/>'+
 '<path d="M7 -13 L15 0 L25 -13" fill="#d8eaf0" stroke="#7ca6b5" stroke-width="2"/>'+
 '</g>'+
 '<path d="M249 157 L390 135 H470" stroke="#2a899d" stroke-width="3" fill="none"/>'+
 '<text x="480" y="131" fill="#286f82" font-size="15" font-family="Arial" font-weight="900">SAMPLE PORT</text>'+
 '<text x="480" y="151" fill="#637f90" font-size="12" font-family="Arial">Near center hub</text>'+
 '<path d="M259 187 L391 253 H474" stroke="#b94c59" stroke-width="3" fill="none"/>'+
 '<text x="484" y="250" fill="#aa4552" font-size="14" font-family="Arial" font-weight="850">FILL CHAMBER</text>'+
 '<text x="484" y="270" fill="#6c8796" font-size="11.5" font-family="Arial">Follow molded markers</text>'+
 '<text x="35" y="23" font-family="Arial" fill="#2c7386" font-size="14" font-weight="850">DISPENSE INTO CENTER-ADJACENT WELL</text>'+
 '<text x="35" y="341" font-family="Arial" fill="#678493" font-size="11">Keep the sample port visible and avoid bubbles.</text>'+
 '</svg>';
}
function piccoloVisual(text){
 const t=String(text).toLowerCase();
 const take=t.includes("grab the")&&(t.includes("disc")||t.includes("reagent"));
 const add=(t.includes("load")&&(t.includes("disc sample port")||t.includes("sample into the disc")||t.includes("controls into the disc")));
 const analyzer=t.includes("insert the filled disc")||t.includes("click analyze")||t.includes("start the analysis");
 const qc=t.includes("qc")||t.includes("controls");
 if(!take&&!add&&!analyzer)return '';
 let pieces='';
 if(take){
  pieces='<article class="pic-vis-card"><strong>Reagent disc (top view)</strong><img loading="lazy" class="pic-user-photo" src="'+piccoloImages.disc+'" alt="User-supplied photograph of a clear Piccolo reagent disc"/><span>Inspect the sealed disc; keep level and handle by the edges.</span></article>'+
  '<article class="pic-vis-card"><strong>Locate the sample port</strong><img loading="lazy" class="pic-user-photo pic-photo-port" src="'+piccoloImages.port+'" alt="User-provided annotated Piccolo disc diagram highlighting the sample chamber in red"/>'+piccoloDiscSvg(false)+'<span>Use the small sample inlet near the disc hub, not any outer reagent chamber.</span></article>';
 }else if(add){
  pieces='<article class="pic-vis-card"><strong>Gray transfer device and disposable tip</strong><img loading="lazy" class="pic-user-photo pic-photo-tip" src="'+piccoloImages.tip+'" alt="User-supplied photograph of gray Piccolo transfer component"/>'+piccoloPipetteSvg()+'<span>Fit a fresh compatible tip. Avoid bubbles during aspiration.</span></article>'+
  (qc?'<article class="pic-vis-card"><strong>Dispense QC material into the sample port</strong>'+piccoloDiscSvg(false)+'<span>Transfer the appropriate QC material using the approved QC procedure and verify the chamber is properly filled.</span></article>':
  '<article class="pic-vis-card"><strong>Dispense blood into the sample port</strong>'+piccoloLoadingSvg()+'<span>Place the transfer tip into the near-center sample port and dispense into the marked sample chamber. Do not introduce bubbles.</span></article>'+
  '<article class="pic-vis-card"><strong>Disc after blood loading</strong>'+piccoloDiscSvg(true)+'<span>The red region illustrates blood in the near-center sample chamber. Start analysis within 10 minutes of filling the disc.</span></article>');
 }else{
  pieces='<article class="pic-vis-card"><strong>Place disc in analyzer drawer</strong>'+piccoloAnalyzerSvg()+'<span>Position the filled disc in the front drawer, then close the drawer and follow the analyzer prompts.</span></article>';
 }
 return '<section class="pic-step-visual" aria-label="Piccolo sample preparation images"><div class="pic-step-head"><strong>PICCOLO · VISUAL REFERENCE</strong><span>Follow each pictured action</span></div><div class="pic-vis-grid">'+pieces+'</div></section>';
}
function piccoloAnalyzerSvg(){
 return piccoloDeviceSvg("drawer");
}



/* Procedure-linked consumable and collection media references.
   All graphics are schematic, not device screens or direct photographs. */
const collection={
 sysmex:[["lavender","EDTA whole blood","Lavender-top tube"]],
 piccolo:[["green","Lithium-heparin whole blood","Green-top tube; approved plasma option"]],
 pathfast:[["green","Lithium-heparin whole blood","Green-top tube or prepared plasma"]],
 triage:[["lavender","EDTA blood","For troponin I, BNP and D-dimer cardiac testing"]],
 clinitek:[["urine","Fresh urine","Clean collection cup"]],
 torch:[["stool","Stool in Cary Blair","GI panel transport medium"]],
 spotfire:[["utm","Respiratory swab","3 mL of approved UTM/VTM."],["eswab","Throat eSwab","1 mL of approved liquid Amies (eSwab). Sore throat menu only."]],
 febridx:[["finger","Fingerstick capillary blood","Use the integrated blood collection tube on the FebriDx device"]],
 "drug-screen":[["urine","Urine specimen","Screening collection cup"]],
 coagsense:[["finger","Fingerstick capillary blood","Transfer tube; no EDTA tube"]],
 poc:[["varies","Specimen varies","Confirm the specific assay IFU"]],
 sofia:[["sofia-kit-swab","Kit-supplied collection swab","Use the swab and collection site specified by the selected Sofia assay"]],
 hemocue:[["finger","Capillary whole blood","Direct-fill microcuvette; no tube"]],
 visby:[["swab","Assay-specific swab","Archived platform"]],
 idnow:[["swab","Direct swab","Archived; use assay-specific IFU"]]
};
function visualEsc(x){return String(x||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function illustratedSvg(inner,label,view="0 0 320 210"){
 return '<svg viewBox="'+view+'" role="img" aria-label="'+visualEsc(label)+'" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><linearGradient id="equip-white" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#cfdee5"/></linearGradient></defs>'+inner+'</svg>';
}
/* Shared cotton-tipped Sofia collection swab used in the kit reference and
   patient collection/extraction illustrations. This is not the analyzer art. */
function sofiaSwabMarkup(x,y,angle=0,scale=1){
 return '<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+scale+')">'+
  '<path d="M8 0 H237" stroke="#b9c9d1" stroke-width="7" fill="none" stroke-linecap="round"/>'+
  '<path d="M19 -2 H224" stroke="#eef4f7" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>'+
  '<path d="M-27 0 C-27 -8 -17 -11 -7 -11 C3 -11 14 -7 17 -3 Q21 0 17 3 C14 7 3 11 -7 11 C-17 11 -27 8 -27 0Z" fill="#fafdff" stroke="#9eb6c2" stroke-width="2.1" stroke-linejoin="round"/>'+
  '<path d="M-20 -5 Q-13 -8 -4 -7 M-20 4 Q-12 7 -4 7 M2 -6 Q9 -4 12 -1" stroke="#dae6eb" stroke-width="1.8" fill="none" stroke-linecap="round"/>'+
 '</g>';
}
function mediaSvg(kind){
 if(kind==="sofia-kit-swab"){
  return illustratedSvg(
   '<ellipse cx="164" cy="186" rx="40" ry="6" fill="#e7eef2"/>'+
   sofiaSwabMarkup(143,33,74,.68)+
   '<path d="M118 183 H212" stroke="#c4d2da" stroke-width="2" opacity=".65"/>'+
   '<text x="160" y="209" font-size="12" font-family="Arial" font-weight="800" text-anchor="middle" fill="#4b788d">KIT-SUPPLIED SWAB</text>',
   "Sofia assay kit sterile collection swab alone, without a collection or transport tube",
   "100 4 130 208");
 }
 const caps={green:"#37966e",lavender:"#9568b3",red:"#c65b5d",blue:"#548eb6"};
 if(caps[kind]){
  return illustratedSvg('<ellipse cx="160" cy="174" rx="39" ry="7" fill="#e7eef2"/>'+
   '<rect x="135" y="41" width="50" height="133" rx="12" fill="#f0f8fa" fill-opacity=".78" stroke="#96b8c7" stroke-width="3"/>'+
   '<path d="M138 99 H182 V157 Q182 170 172 170 H148 Q138 170 138 155Z" fill="#ac3548" opacity=".67"/>'+
   '<rect x="130" y="27" width="60" height="30" rx="8" fill="'+caps[kind]+'" stroke="#718f9f" stroke-width="3"/>'+
   '<rect x="139" y="105" width="42" height="37" rx="3" fill="#fff" opacity=".96"/>'+
   '<text x="160" y="118" text-anchor="middle" font-size="7.6" fill="#405e72" font-weight="800">'+(kind==="green"?"LI-HEP":"EDTA")+'</text>'+
   '<text x="160" y="132" text-anchor="middle" font-size="7" fill="#6a8393">BLOOD</text>',
   kind+"-top whole blood collection tube","103 15 114 178");
 }
 if(kind==="finger")return illustratedSvg(
 '<defs><linearGradient id="finger-pad-skin" x1="0" y1="0" x2="1" y2=".5"><stop stop-color="#e1ad95"/><stop offset=".48" stop-color="#f6d7c4"/><stop offset="1" stop-color="#e9b69d"/></linearGradient><linearGradient id="finger-pad-lancet" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#c9dee5"/><stop offset=".5" stop-color="#f8fcfd"/><stop offset="1" stop-color="#b2cbd5"/></linearGradient></defs>'+
 '<ellipse cx="113" cy="198" rx="71" ry="5" fill="#e5edf0"/>'+
 '<path d="M45 193V142C45 128 53 118 66 119L82 121V193Z" fill="#e7b49e" stroke="#bf8d78" stroke-width="1.8"/>'+
 '<path d="M68 194L69 135C70 120 78 113 91 113L107 117V194Z" fill="#edc1ad" stroke="#bf8d78" stroke-width="1.8"/>'+
 '<path d="M91 194L93 72C93 42 110 24 134 24C158 24 176 42 176 70L173 144C173 164 167 179 163 194Z" fill="url(#finger-pad-skin)" stroke="#b78472" stroke-width="2.4" stroke-linejoin="round"/>'+
 '<path d="M105 73C105 49 117 36 134 36C151 36 164 50 164 70" fill="none" stroke="#fce9dd" stroke-width="3.5" stroke-linecap="round"/>'+
 '<path d="M104 116Q132 124 162 115M108 124Q133 132 159 123" fill="none" stroke="#c99480" stroke-width="1.7" stroke-linecap="round" opacity=".76"/>'+
 '<path d="M108 151Q132 156 157 149" fill="none" stroke="#ce9c88" stroke-width="1.6" stroke-linecap="round" opacity=".65"/>'+
 '<path d="M123 49Q135 43 147 49M119 55Q135 47 151 55M117 62Q134 53 153 62" fill="none" stroke="#d7a590" stroke-width="1.1" stroke-linecap="round" opacity=".65"/>'+
 '<path d="M151 64C148 71 141 78 141 84C141 91 146 95 152 95C159 95 164 90 164 84C164 78 156 71 151 64Z" fill="#b42b42" stroke="#92243a" stroke-width="1.5"/>'+
 '<path d="M148 79Q145 84 149 87" fill="none" stroke="#f7a0a6" stroke-width="2" stroke-linecap="round"/>'+
 '<g transform="translate(194 45) rotate(40)"><rect x="-15" y="-31" width="30" height="66" rx="8" fill="url(#finger-pad-lancet)" stroke="#718e9b" stroke-width="2"/><rect x="-15" y="-31" width="30" height="15" rx="7" fill="#438995" stroke="#306b79" stroke-width="1.5"/><path d="M-9 6V20M0 6V20M9 6V20" stroke="#98b2bd" stroke-width="2" stroke-linecap="round"/><rect x="-10" y="30" width="20" height="12" rx="4" fill="#eaf2f5" stroke="#718e9b" stroke-width="1.5"/></g>'+
 '<path d="M163 92H205L216 105" fill="none" stroke="#a34452" stroke-width="1.6" stroke-linecap="round"/>'+
 '<text x="216" y="119" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="700" fill="#923a4c">Blood drop</text>',
 "Close-up of an off-center finger pad with a small capillary blood drop and a separate safety lancet","25 0 250 210");
 if(["urine","stool"].includes(kind)){
  const stool=kind==="stool";
  return illustratedSvg('<ellipse cx="159" cy="182" rx="66" ry="8" fill="#e7eef2"/>'+
   '<rect x="96" y="63" width="128" height="112" rx="15" fill="#edf6f8" stroke="#93acba" stroke-width="3"/>'+
   '<path d="M104 115 H216 V152 Q216 169 203 169 H118 Q104 167 104 151Z" fill="'+(stool?"#b94b58":"#e0b861")+'" opacity=".54"/>'+
   '<rect x="91" y="47" width="138" height="30" rx="9" fill="'+(stool?"#c9474a":"#fafbfc")+'" stroke="#9bb2bd" stroke-width="3"/>'+
   (stool?'<path d="M116 145 q12 -15 24 -6 t26 1 t24 4 t20 -4" fill="none" stroke="#654534" stroke-width="9" stroke-linecap="round" opacity=".92"/><ellipse cx="126" cy="158" rx="8" ry="5" fill="#74503a"/><ellipse cx="187" cy="162" rx="7" ry="4" fill="#76513c"/><ellipse cx="169" cy="137" rx="9" ry="4" fill="#74503a"/>':'')+
   '<rect x="117" y="94" width="86" height="28" rx="4" fill="white"/>'+
   '<text x="160" y="111" font-size="12" fill="#486a7c" text-anchor="middle" font-weight="800">'+(stool?"CARY BLAIR":"URINE")+'</text>',
   stool?"Stool Cary Blair transport container":"Urine collection cup","77 39 170 160");
 }
 if(["utm","eswab","swab"].includes(kind)){
  return illustratedSvg('<ellipse cx="157" cy="179" rx="66" ry="8" fill="#e7eef2"/>'+
   '<rect x="139" y="62" width="41" height="112" rx="13" fill="#eef7fa" stroke="#9ab8c7" stroke-width="3"/>'+
   '<path d="M144 132 H175 V158 Q175 170 166 171 H151 Q144 169 144 158Z" fill="#a9d7e2" opacity=".65"/>'+
   '<rect x="134" y="49" width="52" height="22" rx="7" fill="'+(kind==="eswab"?"#dde8ef":"#c57a8b")+'" stroke="#89a6b6" stroke-width="3"/>'+
   '<path d="M215 32 L213 140" stroke="#ae9d89" stroke-width="5" stroke-linecap="round"/>'+
   '<ellipse cx="213" cy="146" rx="9" ry="16" fill="#f8fcfd" stroke="#b8cad3"/>'+
   '<text x="118" y="34" font-size="11" text-anchor="middle" fill="#486f83" font-weight="800">'+(kind==="utm"?"UTM / VTM":kind==="eswab"?"ESWAB":"SWAB")+'</text>',
   "Swab with sample transport tube or extraction vial","107 23 157 166");
 }
 return illustratedSvg('<rect x="94" y="65" width="135" height="95" rx="13" fill="#f3f7f9" stroke="#abc1cd" stroke-width="3"/>'+
 '<path d="M109 90 H215 M109 112 H202 M109 134 H188" stroke="#a4c3d0" stroke-width="5" stroke-linecap="round"/>'+
 '<text x="160" y="178" font-size="11" fill="#537a90" text-anchor="middle">VERIFY ASSAY</text>',
 "Assay-specific specimen collection reference");
}

/* Dedicated FebriDx fingerstick reference. The two actions are shown separately:
   puncture/wipe the first drop, then fill the integrated tube using a new drop.
   Layout and labels follow the manufacturer’s current U.S. collection guidance. */
function febridxCollectionGuide(){
 const fingerArt=illustratedSvg([
  '<defs>',
  '<linearGradient id="fbskin1" x1=".08" y1="0" x2=".95" y2=".3"><stop stop-color="#dca392"/><stop offset=".23" stop-color="#f4c8b9"/><stop offset=".72" stop-color="#f8d8c8"/><stop offset="1" stop-color="#d9a295"/></linearGradient>',
  '<linearGradient id="fblancet1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8fbfc"/><stop offset="1" stop-color="#bed0d8"/></linearGradient>',
  '</defs>',
  '<ellipse cx="165" cy="238" rx="111" ry="7" fill="#e5edf0"/>',
  // Palm-facing fingertip pad. The puncture mark must stay in the fleshy pad, away from the nail fold.
  '<path d="M102 237L105 161Q106 126 117 103Q127 86 151 82Q182 79 201 106Q207 115 204 138L201 238Z" fill="url(#fbskin1)" stroke="#b98777" stroke-width="2.8"/>',
  '<path d="M114 175Q108 130 126 109Q144 89 170 95" stroke="#fff2e6" stroke-width="7" opacity=".5" fill="none" stroke-linecap="round"/>',
  // Curved fingerprint ridges make the palmar surface unmistakable: no fingernail is depicted.
  '<path d="M127 117Q136 102 155 102Q179 102 188 119" stroke="#c99083" stroke-width="1.45" opacity=".5" fill="none" stroke-linecap="round"/>',
  '<path d="M122 132Q137 113 158 115Q177 116 185 129" stroke="#c99083" stroke-width="1.35" opacity=".44" fill="none" stroke-linecap="round"/>',
  '<path d="M122 148Q138 131 158 132Q173 132 180 145" stroke="#c99083" stroke-width="1.25" opacity=".4" fill="none" stroke-linecap="round"/>',
  '<path d="M127 162Q141 149 160 150Q169 152 172 157" stroke="#c99083" stroke-width="1.2" opacity=".36" fill="none" stroke-linecap="round"/>',
  '<path d="M113 200Q134 213 161 205M115 223Q155 230 189 220" stroke="#d49f91" opacity=".28" stroke-width="1.5" fill="none"/>',
  // Puncture on the flesh of the fingertip pad, slightly right of center but not on the extreme edge.
  '<circle cx="180" cy="146" r="4" fill="#b83b50" stroke="#fff4e9" stroke-width="1.5"/><circle cx="179" cy="145" r="1" fill="#fce3e0"/>',
  // Move the integrated lancet closer to the safe off-center pad site.
  '<g transform="translate(-24 0) rotate(-24 234 132)">',
  '<rect x="223" y="87" width="28" height="64" rx="8" fill="url(#fblancet1)" stroke="#819ca8" stroke-width="2.2"/>',
  '<rect x="227" y="88" width="20" height="22" rx="5" fill="#268b75" stroke="#317767" stroke-width="1"/>',
  '<path d="M226 114H249" stroke="#edf6f8" stroke-width="2"/>',
  '<path d="M235 151V159" stroke="#7c949c" stroke-width="3" stroke-linecap="round"/>',
  '</g>',
  // Wipe-away gauze is a separate handling step, not in contact during puncture.
  '<g transform="rotate(12 275 201)">',
  '<rect x="263" y="180" width="56" height="48" rx="5" fill="#f9fcfc" stroke="#b8c9d1" stroke-width="1.7"/>',
  '<path d="M267 190L312 218M270 218L313 186M277 183V224M296 182V225" stroke="#d5e2e5" stroke-width="1.2"/>',
  '<circle cx="288" cy="204" r="7" fill="#b84a59" opacity=".82"/>',
  '</g>',
  '<path d="M214 176Q241 190 257 196" stroke="#9caeb7" stroke-width="1.7" stroke-dasharray="5 5" fill="none"/>',
  '<path d="M250 190L258 197L248 199" fill="none" stroke="#9caeb7" stroke-width="1.7"/>',
  '<text x="29" y="39" font-size="11" font-family="Arial,Helvetica,sans-serif" font-weight="800" fill="#57788a" letter-spacing=".35">FLESHY FINGER PAD</text>',
  '<text x="29" y="54" font-size="9" font-family="Arial,Helvetica,sans-serif" font-weight="750" fill="#648798" letter-spacing=".25">PALM SIDE · OFF-CENTER</text>',
  '<path d="M162 57L174 91L181 140" fill="none" stroke="#5d8d9f" stroke-width="1.6"/>',
  '<circle cx="180" cy="146" r="6.5" fill="none" stroke="#5d8d9f" stroke-width="1.35"/>'
 ].join(""),"FebriDx fingerstick: off-center puncture on the fleshy palmar fingertip pad, away from the nail and finger edge, followed by wiping the first drop","0 0 355 255");
 const collectArt=illustratedSvg([
  '<defs>',
  '<linearGradient id="fbskin2" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#fff0e2"/><stop offset=".45" stop-color="#f1c5b4"/><stop offset="1" stop-color="#d6a192"/></linearGradient>',
  '<linearGradient id="fbglass2" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#e7f4f8" stop-opacity=".75"/><stop offset=".4" stop-color="#fff" stop-opacity=".88"/><stop offset="1" stop-color="#b6d2df" stop-opacity=".65"/></linearGradient>',
  '</defs>',
  '<ellipse cx="161" cy="241" rx="121" ry="7" fill="#e5edf0"/>',
  // Resting fingertip seen from the side, with natural curved finger pad.
  '<path d="M28 90Q66 92 111 86L207 79Q246 77 258 102Q268 121 263 140Q256 159 229 161L99 167Q58 164 28 158Z" fill="url(#fbskin2)" stroke="#b98679" stroke-width="2.7"/>',
  '<path d="M35 101Q109 98 202 90Q237 89 248 108" fill="none" stroke="#fff2e9" stroke-width="5" opacity=".68"/>',
  '<path d="M180 84Q204 80 230 85Q244 92 246 111Q221 116 188 110Q177 103 180 84Z" fill="#ffe6d9" stroke="#c79688" stroke-width="1.7"/>',
  '<path d="M193 88Q218 84 235 96" stroke="#fff9f2" stroke-width="2.5" fill="none"/>',
  // A new large hanging blood drop from the underside of the pad.
  '<path d="M247 159C245 171 235 188 235 201Q236 218 251 220Q267 219 267 202Q266 189 257 172Q252 163 247 159Z" fill="#bb334b" stroke="#9e2d40" stroke-width="1.8"/>',
  '<path d="M241 192Q240 201 245 208" stroke="#f2a6a9" stroke-width="3.8" opacity=".7" fill="none" stroke-linecap="round"/>',
  // Slim integrated capillary tube with red blood column, angled up into the drop.
  '<g transform="rotate(-44 270 219)">',
  '<rect x="264" y="217" width="16" height="81" rx="6" fill="url(#fbglass2)" stroke="#7d9eaa" stroke-width="2"/>',
  '<rect x="267.7" y="225" width="8.6" height="62" rx="3" fill="#ba3950" opacity=".93"/>',
  '<rect x="261" y="292" width="22" height="20" rx="5" fill="#e5ebee" stroke="#94aab4" stroke-width="1.8"/>',
  '<path d="M266 224V295" stroke="#fff" stroke-width="1.5" opacity=".65"/>',
  '</g>',
  // Callouts are outside the skin and sample, with careful leader placement.
  '<text x="28" y="34" font-size="12" fill="#547d8d" font-family="Arial,Helvetica,sans-serif" font-weight="800">HANGING BLOOD DROP</text>',
  '<path d="M147 40L217 60L245 180" stroke="#6d98a9" stroke-width="1.7" fill="none"/>',
  '<circle cx="245" cy="180" r="3" fill="#6d98a9"/>',
  '<text x="23" y="213" font-size="11" fill="#287f76" font-family="Arial,Helvetica,sans-serif" font-weight="800">NO SKIN CONTACT</text>',
  '<path d="M154 210L216 215L234 218" stroke="#359486" stroke-width="1.7" fill="none" stroke-dasharray="4 4"/>',
  '<text x="265" y="65" font-size="10.5" fill="#547d8d" font-family="Arial,Helvetica,sans-serif" font-weight="800">TUBE</text>',
  '<text x="265" y="78" font-size="10.5" fill="#547d8d" font-family="Arial,Helvetica,sans-serif" font-weight="800">FULL</text>',
  '<path d="M283 82L304 161L292 205" stroke="#6d98a9" stroke-width="1.5" fill="none"/>'
 ].join(""),"FebriDx collection: the integrated capillary tube fills from a new hanging blood drop without touching finger skin, and must be completely filled","0 0 355 255");
 return '<section class="device-collection-guide febridx-collection-guide" aria-label="FebriDx fingerstick specimen collection reference">'+
  '<div class="device-collection-heading"><div><span class="device-collection-kicker">SPECIMEN &amp; COLLECTION</span><h3>What to collect</h3><p>Fingerstick capillary whole blood, collected with the FebriDx device’s integrated blood collection tube. No separate blood tube.</p></div></div>'+
  '<div class="device-collection-frame febridx-collection-frame"><div class="device-collection-main"><div class="febridx-collection-grid">'+
   '<article class="febridx-collection-panel"><div class="febridx-collection-panel-title"><span>01</span><strong>Lance and wipe the first drop</strong></div><div class="febridx-collection-figure">'+fingerArt+'</div><p>Use the fleshy, palm-facing pad of the middle or ring fingertip, slightly off-center and away from the nail fold or extreme edge. Clean and dry the site, remove the protective lancet tab and puncture with the integrated lancet. Wipe away the first drop with clean gauze.</p></article>'+
   '<article class="febridx-collection-panel"><div class="febridx-collection-panel-title"><span>02</span><strong>Fill the collection tube completely</strong></div><div class="febridx-collection-figure">'+collectArt+'</div><p>Massage from the base of the finger to form a new, large hanging drop. Touch the integrated tube to <strong>the drop only</strong>, never the skin, and fill it completely.</p></article>'+
  '</div>'+
  '<p class="febridx-collection-reminder"><strong>Critical:</strong> Incomplete filling can cause erroneous results. Follow the current FebriDx IFU for the exact collection and transfer sequence. <a href="https://arcview-lumosdiagnostics.s3.ap-southeast-2.amazonaws.com/lumosdiagnostics.com/assets/documents/2026/04/PM-127.5-IFU-FebriDx-US.pdf" target="_blank" rel="noopener noreferrer">View manufacturer instructions ↗</a></p></div>'+
 '</section>';
}

/* Reuse the same specimen collection and stability card in overview and patient testing. */
/* Research-checked specimen handling. Times describe the patient specimen,
   not cartridge/reagent shelf life. Current installed US IFU/SOP governs. */
const collectionTestWindows={
 sysmex:"EDTA blood: preferably test ≤4 h; ≤8 h at room temp or ≤24 h refrigerated (2–8°C). Warm and mix before testing.",
 piccolo:"Lactate (MetLac 12): Run as soon as possible after collection; if testing is delayed, promptly separate lithium-heparin plasma using the approved nonwaived workflow. Do not apply the 60-minute limit to lactate. Routine whole blood: Run within 60 min at room temperature; do not refrigerate. Delays can raise potassium and lower glucose. Keep tubes capped until ready to test; total CO₂ can decrease after exposure to air. Separated plasma/serum: Use only specimens allowed by the exact disc and test complexity. General manual limits for most analytes are 5 h at room temperature after separation or 48 h at 2–8°C; these are not universal disc or lactate limits. Loaded disc: Start within 10 min of filling. Reject / recollect: Visible clots, wrong anticoagulant, insufficient volume or expired specimen stability. Do not use delayed whole blood for lactate without review.",
 pathfast:"hs-Troponin I: Lithium-heparin whole blood within 4 h; lithium-heparin plasma within 24 h (US FDA clearance documentation). NT-proBNP / D-dimer: Existing guide limits are whole blood within 4 h and heparin plasma within 24 h at 2–25°C; do not extend these limits. Verify against the current US kit insert before using stored specimens. Loaded cartridge: Start immediately after dispensing; do not let filled cartridges sit. Reject / recollect: Do not test visibly clotted, wrong-tube, insufficient or expired specimens for patient reporting. For suspected interference, notify the provider and contact the Lab Supervisor before any same-tube plasma investigation.",
 triage:"Operational timing: Run promptly; continue the existing one-hour limit for troponin and D-dimer until any change is approved. Manufacturer reference limits below are not permission to extend local testing deadlines. Troponin I (Cardiac Panel): 4 h from collection; if longer storage is needed, separate plasma and freeze at −20°C (manufacturer quick guide). BNP (98000XR): EDTA whole blood or plasma within 24 h at room temperature or chilled (2018 insert). D-dimer: EDTA whole blood within 24 h; if longer storage is needed, separate plasma and freeze at −20°C (2020 insert). Before testing: Bring chilled specimens to room temperature; remix gently. Reject / recollect: Clotted, severely hemolyzed, wrong-tube, underfilled or expired specimens. Confirm current kit catalog and insert before using stored plasma or extending local deadlines.",
 clinitek:"Urinalysis: ≤2 h. hCG urine: ≤2 h or refrigerate ≤72 h (2–8°C); bring to room temp before testing.",
 torch:"GI stool in Cary-Blair: ≤4 days at room temp (15–25°C) or refrigerated (2–8°C).",
 spotfire:"Respiratory swab (UTM/VTM): ≤4 h at 15–25°C, ≤3 days refrigerated (2–8°C), or ≤30 days frozen (−15°C or colder). Throat eSwab (1 mL liquid Amies): ≤4 h at 15–25°C, ≤3 days refrigerated (2–8°C), or ≤30 days frozen (−15°C or colder). Use panel-specific transport medium.",
 febridx:"Fresh fingerstick only. Transfer immediately; no sample storage interval. Read at 10 min, not after 1 h.",
 "drug-screen":"Test urine promptly. For delayed storage, follow the specific cup IFU and SOP.",
 coagsense:"Fresh fingerstick blood: transfer to the strip immediately after collecting.",
 poc:"Test promptly. Storage and stability limits vary by kit; follow the specific assay IFU.",
 sofia:"Flu + SARS dry nasal/NP swabs: ≤48 h at room temp or 2–8°C. RSV: ≤24 h in validated transport medium. Strep A+ dry throat swabs: ≤24 h room temp, ≤48 h refrigerated. Check kit IFU.",
 hemocue:"Hb 201 microcuvette: test as soon as possible, within 10 min of filling."
};
const collectionStabilitySources={
 sysmex:[["Procedure reference","https://www.scribd.com/document/981273870/Lab-3A-Sysmex-PocH-100i-Operations-Manual-1-1"]],
 piccolo:[["MetLac 12 IFU · specimen collection","https://piccolo-xpress.sirv.com/instructions-for-use/piccolo-xpress-metlac-12-panel-ifu-en.pdf"],["Operator manual (manufacturer library)","https://www.abaxis.com/resources/category/manuals-and-drivers/"],["Operator manual · sample requirements","https://www.activeforever.com/pdf/chemistry-analyzer-owner-manual.pdf"]],
 pathfast:[["US FDA hs-Troponin I stability comparison","https://www.accessdata.fda.gov/cdrh_docs/pdf24/K240984.pdf"],["Manufacturer assay IFUs (EU reference)","https://www.phchd.com/eu/ivd/pathfast/ifu/english"],["US customer resources","https://info.polymedco.com/customer-portal"]],
 triage:[["BNP 98000XR insert","https://imgcdn.mckesson.com/CumulusWeb/Click_and_learn/Quidel_Triage_BNP_Test_Product_Insert.pdf"],["D-dimer insert","https://imgcdn.mckesson.com/CumulusWeb/Click_and_learn/Quidel_Triage_D-Dimer_Test_Product_Insert.pdf"],["Cardiac Panel quick guide","https://www.cliawaived.com/amfile/file/download/file/1830/product/4892/"]],
 clinitek:[["Siemens hCG instructions","https://www.siemens-healthineers.com/en-us/point-of-care-testing/featured-topics-in-poct/urinalysis-featured-topics/clinitest-hcg-proper-testing"]],
 torch:[["GI panel IFU","https://dgs.virginia.gov/content/dam/site-assets/dcls/MRG%20Documents/RFIT-PRT-0143%20FilmArray%20GI%20Panel%20IVD%20Instruction%20Booklet%20EN.pdf"]],
 spotfire:[["FDA specimen study","https://www.accessdata.fda.gov/cdrh_docs/clia_waivers/CW240014.pdf"]],
 febridx:[["FebriDx instructions","https://www.lumosdiagnostics.com/products/febridx/usa/how-to-use"]],
 coagsense:[["Professional manual","https://coag-sense.com/wp-content/uploads/2023/12/PN200220_RevAF_CoagSense-PT2-User-Manual-PRO-4x5-fscreen.pdf"]],
 sofia:[["Flu + SARS IFU","https://www.fda.gov/media/142704/download"],["Strep A+ package insert","https://maxanim.com/content/quidel/sofia-strepa-insert.PDF"],["RSV reference","https://maxanim.com/content/quidel/sofia-rsv-fia-faq.PDF"]],
 hemocue:[["HemoCue Hb 201+ manufacturer guide","https://hemocue.com/us/products/hematology/hemocue-hb-201plus-system/"]]
};
/* Label boundaries for the shared stability card.
   Keep the source sentences intact and change only the HTML presentation. */
const collectionStabilityLabels={
 sysmex:["EDTA blood:"],
 piccolo:["Lactate (MetLac 12):","Routine whole blood:","Separated plasma/serum:","Loaded disc:","Reject / recollect:"],
 pathfast:["hs-Troponin I:","NT-proBNP / D-dimer:","Loaded cartridge:","Reject / recollect:"],
 triage:["Operational timing:","Troponin I (Cardiac Panel):","BNP (98000XR):","D-dimer:","Before testing:","Reject / recollect:"],
 clinitek:["Urinalysis:","hCG urine:"],
 torch:["GI stool in Cary-Blair:"],
 spotfire:["Respiratory swab (UTM/VTM):","Throat eSwab (1 mL liquid Amies):"],
 febridx:["Fresh fingerstick only."],
 "drug-screen":["Test urine promptly."],
 coagsense:["Fresh fingerstick blood:"],
 poc:["Test promptly."],
 hemocue:["Hb 201 microcuvette:"]
};
function collectionStabilityBullets(id,showThroat){
 const original=collectionTestWindows[id];
 const labels=collectionStabilityLabels[id]||[];
 if(!original||!labels.length)return '<p>'+visualEsc(original||"")+'</p>';
 const starts=labels.map(label=>original.indexOf(label));
 if(starts[0]!==0||starts.some((start,i)=>start<0||(i>0&&start<=starts[i-1])))
  return '<p>'+visualEsc(original)+'</p>';
 const visibleLabels=id==='spotfire'&&!showThroat?labels.slice(0,1):labels;
 return '<ul class="device-collection-stability-list">'+visibleLabels.map((label,i)=>{
  const part=original.slice(starts[i],i+1<labels.length?starts[i+1]:original.length).trim();
  return '<li><b>'+visualEsc(label)+'</b>'+visualEsc(part.slice(label.length))+'</li>';
 }).join('')+'</ul>';
}
function collectionTestWindow(sec,showThroat=true){
 if(sec.archived||!collectionTestWindows[sec.id])return "";
 const refs=(collectionStabilitySources[sec.id]||[]).map(x=>
  '<a href="'+visualEsc(x[1])+'" target="_blank" rel="noopener noreferrer">'+visualEsc(x[0])+' ↗</a>').join('');
 const details=sec.id==='sofia'
  ?'<ul class="device-collection-stability-list">'+
   '<li><b>Flu + SARS:</b> Dry nasal/NP swabs, ≤48 h at room temperature or 2–8°C.</li>'+
   '<li><b>RSV:</b> ≤24 h in validated transport medium.</li>'+
   '<li><b>Strep A+:</b> Dry throat swabs, ≤24 h at room temperature or ≤48 h refrigerated.</li>'+
   '</ul><p class="device-collection-stability-note">Check the current kit IFU.</p>'
  :collectionStabilityBullets(sec.id,showThroat);
 return '<aside class="device-collection-stability" aria-label="Specimen stability"><strong>Specimen stability</strong>'+details+
  (refs?'<div class="device-collection-stability-sources">'+refs+'</div>':'')+'</aside>';
}
/* Keep collection illustrations intact; preview the matching gallery photo on hover.
   PATHFAST uses the staff-supplied photo in preference to the generic green tube. */
const collectionPhotoMap={lavender:"lavender-edta",green:"green-lithium",urine:"urine-cup",stool:"stool-cary",utm:"utm",eswab:"e-swab"};
function collectionPhotoMarkup(sec,kind,title){
 const galleryId=sec.id==="pathfast"&&kind==="green"?"pathfast-green":collectionPhotoMap[kind];
 const gallery=window.LAB_CONTAINER_REFERENCE;
 const hasPhoto=galleryId==="pathfast-green"?!!window.LAB_PATHFAST_COLLECTION_PHOTO:
   !!(galleryId&&gallery?.photoForId?.(galleryId));
 const a=hasPhoto?' class="device-media-picture device-media-has-photo" tabindex="0" role="button" data-collection-photo="'+visualEsc(galleryId)+'" aria-label="View reference photo: '+visualEsc(title)+'" title="Hover or click to view reference photo"':' class="device-media-picture"';
 return '<div'+a+'>'+mediaSvg(kind)+'</div>';
}
function collectionPanelBadge(mark,mini,title,specimen,nyOnly=false){
 return '<span class="device-collection-panel device-collection-panel-detail"><span class="collection-pouch-mark'+(mini?' collection-pouch-mini':'')+'" aria-hidden="true"><span class="collection-pouch-face"><strong>'+visualEsc(mark)+'</strong>'+(mini?'<small>MINI</small>':'')+'</span></span><span class="collection-panel-copy"><span>'+visualEsc(title)+(nyOnly?' <b>NY only</b>':'')+'</span><small>'+visualEsc(specimen)+'</small></span></span>';
}
function specimenGuide(sec){
 if(!sec||!collection[sec.id])return "";
 if(sec.id==="febridx")return febridxCollectionGuide().replace(/<\/section>$/,""+collectionTestWindow(sec)+"</div></section>");
 // Keep both SPOTFIRE collection references visible; assay availability is market-specific.
 const items=collection[sec.id];
 const arch=!!sec.archived;
 return '<section class="device-collection-guide" aria-label="Collection container reference">'+
 '<div class="device-collection-heading"><div><span class="device-collection-kicker">SPECIMEN & COLLECTION</span><h3>What to collect</h3><p>'+(sec.id==='pathfast'?'Use lithium-heparin whole blood or prepared plasma as permitted by the assay IFU.':'Use the assay-specific container and approved collection volume.')+'</p></div>'+
 (arch?'<span class="device-historical-mark">ARCHIVED</span>':'')+'</div>'+
 '<div class="device-collection-frame"><div class="device-collection-main"><div class="device-collection-list">'+items.map(x=>'<article class="device-collection-item">'+collectionPhotoMarkup(sec,x[0],x[1])+'<div class="device-collection-copy"><strong>'+visualEsc(x[1])+'</strong><span>'+visualEsc(x[2])+'</span>'+
 (sec.id==='pathfast'?'<p class="device-collection-label-warning"><b>IMPORTANT:</b> Collection Date and Time</p>':'')+
 (sec.id==='spotfire'?'<div class="device-collection-panels" aria-label="Compatible SPOTFIRE panel options">'+
  (x[0]==='utm'?collectionPanelBadge('R',false,'Full respiratory panel','Nasopharyngeal swab only')+collectionPanelBadge('R',true,'R/ST Mini respiratory panel','Nasopharyngeal or anterior nasal swab'):
   collectionPanelBadge('ST',false,'Full sore throat panel','Throat swab only',true)+collectionPanelBadge('ST',true,'Mini sore throat panel','Throat swab only'))+
 '</div>'+(x[0]==='utm'?'<p class="device-collection-caveat">Respiratory-only Mini kits require a nasopharyngeal swab.</p>':''):'')+'</div></article>').join('')+'</div>'+
 (sec.id==='triage'||sec.id==='spotfire'||sec.id==='poc'||sec.id==='sofia'?'<p class="device-collection-caveat">Specimen and kit depend on the selected assay. Confirm the current assay IFU and approved site SOP.</p>':'')+
 '</div>'+collectionTestWindow(sec)+'</div></section>';
}



/* Separate CLINITEK Status+ consumables. A strip and an hCG cassette must
   never be represented as one combined test device. */
function clinitekKit(kind,filled){
 const name=kind==="hcg"?"CLINITEST hCG cassette":"Siemens urinalysis dipstick";
 if(kind==="hcg"){
  const cassette='<ellipse cx="154" cy="173" rx="121" ry="11" fill="#e9eff2"/>'+
   '<rect x="39" y="67" width="236" height="92" rx="17" fill="#f7fafb" stroke="#94abb9" stroke-width="3.5"/>'+
   '<path d="M50 78 H262" stroke="#e4ebef" stroke-width="3"/>'+
   '<rect x="70" y="97" width="101" height="35" rx="6" fill="#e1ebee" stroke="#b2c7d1" stroke-width="2"/>'+
   '<rect x="85" y="104" width="73" height="21" rx="4" fill="#f5f8f9" stroke="#c5d4dc"/>'+
   '<text x="91" y="102" font-size="9" fill="#6b8799" font-family="Arial">C</text>'+
   '<text x="126" y="102" font-size="9" fill="#6b8799" font-family="Arial">T</text>'+
   
   '<circle cx="224" cy="115" r="16" fill="'+(filled?"#ecd3dd":"#f9fdff")+'" stroke="#9aaeba" stroke-width="3"/>'+
   '<circle cx="224" cy="115" r="8" fill="'+(filled?"#b77b91":"#edf4f7")+'" opacity=".9"/>'+
   '<text x="224" y="144" font-family="Arial" font-size="10" fill="#4b7185" font-weight="850" text-anchor="middle">S</text>'+
   '<text x="117" y="146" font-family="Arial" font-size="10" fill="#506d80" font-weight="850" text-anchor="middle">CLINITEST hCG</text>'+
   '<path d="M224 94 L250 34 L304 34" fill="none" stroke="#258b9b" stroke-width="2.3"/>'+
   '<text x="265" y="26" font-size="11" fill="#27687a" font-family="Arial" font-weight="850" text-anchor="middle">SAMPLE WELL</text>'+
   (filled?'<path d="M215 80 Q206 95 214 97 Q223 98 215 80Z" fill="#c46c7d" opacity=".8"/>':'');
  return illustratedSvg(cassette,name+(filled?" with urine applied to its sample well":" unused; sample well empty"));
 }
 const colors=filled?["#cac868","#aa7595","#78a7bf","#d8b678","#a57db1","#b5cd8f","#de9a7a","#a7bcda","#c3a768","#9ab891"]:["#f4df94","#d0c0dc","#e5d5a3","#c9e3a1","#e9d8b3","#cfc4b3","#f0d3ae","#d3d4e9","#cfd8aa","#dfd8b2"];
 const strip='<ellipse cx="153" cy="158" rx="146" ry="9" fill="#e8eff2"/>'+
  '<rect x="16" y="91" width="280" height="35" rx="6" fill="#f5f8fa" stroke="#98b3c1" stroke-width="2.6"/>'+
  '<rect x="17" y="98" width="61" height="21" rx="3" fill="#e8f0f4"/>'+
  '<text x="45" y="111" font-size="11" font-family="Arial" font-weight="800" fill="#4f839b" text-anchor="middle">UA</text>'+
  colors.map((color,i)=>'<rect x="'+(81+i*20)+'" y="97" width="16" height="23" rx="3" fill="'+color+'" stroke="#b8c6cd" stroke-width="1"/>').join('')+
  '<path d="M80 121 L280 121" stroke="#b6c3cc" stroke-width="2"/>'+
  '<path d="M95 90 L95 69 L136 69" stroke="#328ba0" stroke-width="2" fill="none"/>'+
  '<text x="137" y="65" font-family="Arial" font-size="10" fill="#2c7088" font-weight="850">REAGENT PADS</text>'+
  (filled?'<path d="M180 34 Q159 66 180 69 Q201 66 180 34Z" fill="#dfb664" opacity=".65"/>':'');
 return illustratedSvg(strip,name+(filled?" after dipping urine onto reagent pads":" before dipping"));
}
function clinitekVisualGuide(sec){
 const build=(type,label,color,steps,desc,open)=>{
  const cards=steps.map((st,i)=>{
   let visual;
   if(i===0)visual=mediaSvg("urine");
   else if(i===1)visual=clinitekKit(type,false);
   else if(i===steps.length-1)visual=clinitekDeviceSvg("reading");
   else visual=clinitekDeviceSvg(type==="hcg"?"cassette":"strip");
   return '<article class="device-gallery-step"><div class="device-gallery-step-head"><span>'+String(i+1)+'</span><strong>'+visualEsc(st[0])+'</strong></div>'+
   '<div class="device-gallery-image">'+visual+'</div><p>'+visualEsc(st[1])+'</p></article>';
  }).join('');
  return '<details class="clinitek-visual-track" '+(open?'open':'')+'><summary><span class="clinitek-track-icon '+color+'">'+(type==="hcg"?"hCG":"UA")+'</span>'+
   '<span><strong>'+label+'</strong><small>'+desc+'</small></span><span class="clinitek-track-chevron" aria-hidden="true"></span></summary>'+
   '<div class="clinitek-track-content"><div class="device-gallery-grid">'+cards+'</div></div></details>';
 };
 const ua=[
 ["Collect a fresh urine specimen","Use a clean dry container and check patient identification."],
 ["Identify the UA dipstick","Remove a reagent strip from the bottle and recap it immediately. Use the strip test table insert."],
 ["Press START, dip, blot, and position strip","Press START first. Within 8 seconds, wet the reagent pads, blot the edge, and place the pads-up strip in its channel."],
 ["Read the strip on CLINITEK Status+","Let the analyzer pull in the test table automatically, review results, and discard the used strip."]
 ];
 const hcg=[
 ["Collect a fresh urine specimen","Use a clean dry container and verify the requisition and patient."],
 ["Identify the hCG cassette and pipette","Use an unopened CLINITEST hCG cassette and the single-use pipette provided in its pack."],
 ["Place cassette, then press START","Select Cassette Test, position the cassette on the correct test table insert, and select START. Do not prefill."],
 ["Dispense urine into the hCG cassette","Within the 8-second window, use the included pipette to transfer one 200 µL stem of urine to the sample well. Do not dispense the overflow reservoir."],
 ["Read the hCG cassette on CLINITEK Status+","Let the test table pull in, review the interpreted result, then discard the used cassette."]
 ];
 return '<section class="device-gallery clinitek-gallery" aria-label="Separate Clinitek urinalysis and hCG illustrated workflows">'+
 '<div class="device-gallery-heading"><div><span>CHOOSE TEST TYPE</span><h2>Two separate testing workflows</h2><p>Open only the test being performed. The UA strip and hCG cassette are not interchangeable.</p></div></div>'+
 build("ua","Urinalysis dipstick","strip",ua.length?ua:[],"Dipstick with reagent pads · Strip Test",true)+
 build("hcg","hCG pregnancy cassette","cassette",hcg,"White cassette and single-use pipette · Cassette Test",false)+
 '<p class="device-gallery-note">Follow the current Siemens CLINITEK Status+ Operator Guide and your approved site SOP. Follow the displayed instructions and approved workflow.</p></section>';
}
/* PATHFAST reagent cartridge based on the PHC/LSI Medience cartridge reference:
   Long black-foil strip, clear sample trough at the front red tab,
   multiple transparent reagent wells, and a separate black detection well.
   Drawn as an original schematic, not a manufacturer image or fill-scale guide. */
function pathfastCartridgeSvg(filled,showPipette=false,material='blood'){
 const isQC=material==="calqc";
 const red=filled?(isQC?"#a9c5eb":"#bc4654"):"#e8f6fa";
 const liquid=filled?(isQC?"#7196c8":"#a82d45"):"#d9edf4";
 const chambers=Array.from({length:8},(_,i)=>{
  const x=198+i*41,y=177-i*6;
  return '<path d="M'+x+' '+y+' L'+(x+5)+' '+(y+44)+' Q'+(x+10)+' '+(y+52)+' '+(x+22)+' '+(y+44)+' L'+(x+30)+' '+(y-5)+'Z" fill="'+(i%2?'#dceaf0':'#eef7fa')+'" fill-opacity=".85" stroke="#9fbbc8" stroke-width="1.6"/>'+
    '<path d="M'+(x+5)+' '+(y+8)+' L'+(x+8)+' '+(y+37)+'" stroke="#fff" stroke-width="3" opacity=".93"/>'+
    '<path d="M'+(x+7)+' '+(y+37)+' Q'+(x+13)+' '+(y+44)+' '+(x+21)+' '+(y+37)+'" fill="none" stroke="#b6cbd6" stroke-width="1.2"/>';
 }).join("");
 const strips=Array.from({length:20},(_,i)=>{
  const x=468+i*4;
  return '<path d="M'+x+' 122 l0 20" stroke="'+(i%3?"#1c2930":"#f7fcfd")+'" stroke-width="'+(i%4===0?2.6:1.2)+'"/>';
 }).join("");
 const top=
 '<ellipse cx="328" cy="251" rx="258" ry="12" fill="#cfdae1" opacity=".47"/>'+
 chambers+
 /* Clear front sample well protrudes beyond the foil just like the photographed strip. */
 '<path d="M82 162 L153 147 L181 181 L112 202 Z" fill="#f6fbfe" fill-opacity=".9" stroke="#afc5d1" stroke-width="3"/>'+
 '<path d="M103 169 L149 159 L164 184 L112 195 Z" fill="#dceef5" stroke="#a4c2d1" stroke-width="2"/>'+
 '<path d="M106 174 L150 164 L157 184 L114 190 Z" fill="'+liquid+'" fill-opacity="'+(filled?".92":".35")+'"/>'+
 '<path d="M112 181 L155 171" stroke="#8cb4c5" stroke-width="2" stroke-dasharray="5 3"/>'+
 '<path d="M89 163 L106 193 M96 160 L113 193" stroke="#fff" stroke-width="2.4" opacity=".9"/>'+
 /* Black narrow reagent-cover strip: never draw a fat upright gray cassette. */
 '<path d="M155 143 L553 84 L573 111 L180 184 Z" fill="#171d23" stroke="#5b707b" stroke-width="3.4"/>'+
 '<path d="M171 148 L552 91" stroke="#7c939c" stroke-width="1.6"/>'+
 '<path d="M180 176 L566 110" stroke="#627985" stroke-width="1.6"/>'+
 '<path d="M154 144 L188 140 L213 179 L182 184Z" fill="#df4b44"/>'+
 '<path d="M175 148 L198 147" stroke="#fff3ed" stroke-width="2" opacity=".76"/>'+
 /* Circular black instrument-detection area, separate from the sample well. */
 '<ellipse cx="365" cy="131" rx="18" ry="13" transform="rotate(-9 365 131)" fill="#050809" stroke="#798e9b" stroke-width="3"/>'+
 '<ellipse cx="365" cy="131" rx="9" ry="6" fill="#20343e" transform="rotate(-9 365 131)"/>'+
 /* White label and barcode panel near the far end. */
 '<path d="M433 105 L540 90 L548 115 L441 132Z" fill="#e6eef1" stroke="#a3b4bd" stroke-width="1.4"/>'+
 Array.from({length:30},(_,i)=>'<path d="M'+(438+i*3.25)+' '+(106-i*.48)+'l2 18" stroke="'+(i%4===0?'#1a252c':'#53646b')+'" stroke-width="'+(i%5===0?2.2:1)+'"/>').join('')+
 '<path d="M553 84 L574 88 L591 111 L573 111Z" fill="#df4b44" stroke="#9b3734" stroke-width="1.5"/>'+
 '<path d="M196 157 L248 149 M258 148 L311 140" stroke="#728793" stroke-width="1.2" opacity=".8"/>';
 const callouts=
 '<path d="M127 176 L101 101 L51 101" fill="none" stroke="#168c9b" stroke-width="2.8" stroke-linecap="round"/>'+
 '<circle cx="127" cy="176" r="4.5" fill="#128d9b"/>'+
 '<text x="49" y="88" font-family="Arial,sans-serif" fill="#246b7d" font-size="14" font-weight="850">SAMPLE WELL</text>'+
 '<path d="M365 113 L378 62 L455 62" fill="none" stroke="#647f8c" stroke-width="2.5" stroke-linecap="round"/>'+
 '<text x="380" y="50" font-family="Arial,sans-serif" fill="#547080" font-size="12" font-weight="750">DETECTION WELL</text>';
 const detail=
 '<rect x="574" y="62" width="153" height="180" rx="12" fill="#fff" stroke="#c9dfe8" stroke-width="2"/>'+
 '<text x="651" y="85" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="850" fill="#315e76">SAMPLE WELL</text>'+
 '<text x="651" y="99" text-anchor="middle" font-family="Arial,sans-serif" font-size="9.5" fill="#658294">ENLARGED TOP VIEW</text>'+
 '<rect x="605" y="109" width="94" height="98" rx="9" fill="#e9f5f9" fill-opacity=".95" stroke="#8dadbc" stroke-width="3"/>'+
 '<rect x="620" y="119" width="64" height="74" rx="6" fill="#f7fcfd" stroke="#88adbf" stroke-width="2.6"/>'+
 '<rect x="624" y="151" width="56" height="37" rx="3" fill="'+red+'" fill-opacity="'+(filled?".9":".28")+'"/>'+
 '<path d="M622 151 H683" stroke="#6596a7" stroke-width="2.4" stroke-dasharray="5 3"/>'+
 '<text x="651" y="223" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="800" fill="'+(filled?"#9a4051":"#326e82")+'">'+(filled?"SAMPLE LOADED":"WELL EMPTY")+'</text>';
 const transfer=showPipette?
 '<g aria-label="Transfer pipette containing sample, delivering into the clear sample well">'+
 '<path d="M201 1 L164 68 L137 129 L128 150" fill="none" stroke="#8da6b6" stroke-width="26" stroke-linecap="round"/>'+
 '<path d="M201 1 L164 68 L137 129 L128 150" fill="none" stroke="#eaf6fa" stroke-width="21" stroke-linecap="round"/>'+
 '<path d="M171 49 L137 120" fill="none" stroke="'+(isQC?'#7497c5':'#b44953')+'" stroke-width="9" stroke-linecap="round"/>'+
 '<path d="M126 129 L124 146 L132 144 L138 127Z" fill="#d2e9f1" stroke="#7b9fb0" stroke-width="2"/>'+
 '<path d="M128 147 C123 158 123 162 129 164 C135 162 135 156 128 147Z" fill="'+(isQC?'#7599c7':'#b53a4a')+'" stroke="#8b7a8d" stroke-width="1"/>'+
 '<text x="233" y="30" font-family="Arial,sans-serif" font-size="13" font-weight="850" fill="#376c82">TRANSFER PIPETTE</text>'+
 '<path d="M213 37 L182 58" stroke="#328e9b" stroke-width="2.6" fill="none"/>'+
 '</g>':'';
 const info='<text x="311" y="244" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" fill="#698395">Long, flat black-foil cartridge • white barcode at far end • clear wells below</text>';
 return illustratedSvg(top+callouts+detail+info+transfer,
  "PATHFAST reagent cartridge, "+(filled?(isQC?"control material":"whole blood")+" in the clear rectangular sample well":"empty clear rectangular sample well")+" at the red-marked front end; separate black detection well must not receive blood",
  "0 0 740 310");
}


/* Large illustrated equipment used by patient and calibration guides.
   The six aluminum channels and long black-foil cartridges are drawn after
   manufacturer rack photos, not as a dimensionally exact machine diagram. */
function pathfastRackSvg(mode="patient",sampleLoaded=true){
 return pathfastRealRackSvg(mode,sampleLoaded);
}

function pathfastTipRackSvg(mode="patient"){
 const activeCount=mode==="cal"?6:2;
 let h='<rect x="110" y="215" width="750" height="80" rx="19" fill="#d8e6ec" stroke="#96aebb" stroke-width="5"/>'+
 '<rect x="129" y="232" width="712" height="43" rx="12" fill="#f7fbfd" stroke="#b5cdd7" stroke-width="3"/>';
 for(let i=0;i<6;i++){
 const x=195+i*112;
 if(i>=activeCount){h+='<ellipse cx="'+x+'" cy="225" rx="22" ry="10" fill="#8aa6b3" opacity=".65"/><text x="'+x+'" y="182" text-anchor="middle" fill="#9babba" font-size="11" font-weight="800">EMPTY</text>';continue;}
 h+='<g><ellipse cx="'+x+'" cy="225" rx="22" ry="10" fill="#8aa6b3"/>'+
 '<rect x="'+(x-11)+'" y="85" width="23" height="130" rx="8" fill="#f1fafb" stroke="#93b8c8" stroke-width="2.5"/>'+
 '<path d="M'+(x-6)+' 212 L'+x+' 244 L'+(x+7)+' 212Z" fill="#bfd8e3" stroke="#91abb9" stroke-width="2"/>'+
 '<rect x="'+(x-22)+'" y="75" width="44" height="18" rx="6" fill="#deeaf0" stroke="#88a7b8" stroke-width="2"/>'+
 '<text x="'+x+'" y="67" text-anchor="middle" fill="#3e6b80" font-weight="850" font-size="14">'+(i+1)+'</text></g>';
 }
 h+='<text x="490" y="351" text-anchor="middle" font-size="17" font-weight="850" fill="#4d7488">'+(mode==="cal"?"SIX ACTIVE LANES · SIX NEW TIPS":"TWO ACTIVE EXAMPLE LANES · TWO NEW TIPS")+'</text>';
 return illustratedSvg(h,"Six new disposable PATHFAST pipette tips shown in lane-numbered positions, schematic training view","0 0 980 400");
}
function pathfastResultsSvg(mode="patient"){
 const qc=mode==="cal";
 const paperTitle=qc?"CAL / QC REVIEW":"RESULT REVIEW";
 let h='<ellipse cx="489" cy="330" rx="350" ry="14" fill="#cad9e1" opacity=".4"/>'+
 '<rect x="112" y="42" width="338" height="266" rx="13" fill="#fcfefe" stroke="#a7c0ca" stroke-width="4"/>'+
 '<rect x="137" y="66" width="288" height="43" rx="6" fill="#dfecf3"/>'+
 '<text x="282" y="94" text-anchor="middle" fill="#315e79" font-family="Arial,sans-serif" font-size="20" font-weight="850">'+paperTitle+'</text>'+
 '<text x="146" y="139" fill="#567488" font-family="Arial,sans-serif" font-size="14">Assay / specimen ID</text>'+
 '<rect x="307" y="122" width="109" height="23" rx="6" fill="#ecf2f5"/>'+
 '<path d="M147 166 H412 M147 200 H412 M147 236 H412 M147 273 H412" stroke="#dce7ed" stroke-width="3"/>'+
 '<text x="148" y="189" fill="#51758b" font-family="Arial,sans-serif" font-size="14">'+(qc?"CAL 1 / CAL 2":"Reported value")+'</text>'+
 '<text x="147" y="225" fill="#51758b" font-family="Arial,sans-serif" font-size="14">'+(qc?"QC 1 / QC 2":"Instrument flags")+'</text>'+
 '<text x="148" y="259" fill="#51758b" font-family="Arial,sans-serif" font-size="14">Verify status</text>'+
 '<rect x="334" y="174" width="75" height="21" rx="5" fill="#e1f2ed"/>'+
 '<rect x="334" y="210" width="75" height="21" rx="5" fill="#e1f2ed"/>'+
 '<rect x="334" y="244" width="75" height="21" rx="5" fill="#e9f0f4"/>'+
 '<path d="M346 184 l5 5 10 -12 M346 219 l5 5 10 -12" fill="none" stroke="#268373" stroke-width="3" stroke-linecap="round"/>'+
 '<rect x="531" y="78" width="313" height="205" rx="19" fill="#edf4f6" stroke="#a5bbc8" stroke-width="4"/>'+
 '<rect x="557" y="98" width="261" height="36" rx="6" fill="#d9e9f0"/>'+
 '<text x="688" y="121" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="850" fill="#3d6b82">AFTER THE RUN</text>'+
 '<path d="M582 160 H790" stroke="#b2c9d6" stroke-width="4"/>'+
 '<path d="M591 178 l23 24 40-50" fill="none" stroke="#328b75" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'+
 '<text x="685" y="184" font-size="15" font-family="Arial,sans-serif" font-weight="800" fill="#426d81">Verify before</text>'+
 '<text x="685" y="203" font-size="15" font-family="Arial,sans-serif" font-weight="800" fill="#426d81">'+(qc?"patient testing":"reporting")+'</text>'+
 '<path d="M580 236 H796" stroke="#c6d9df" stroke-width="3"/>'+
 '<text x="687" y="265" text-anchor="middle" font-size="14" font-family="Arial,sans-serif" fill="#567b8d">Check run status</text>';
 return illustratedSvg(h,"PATHFAST post-run review showing illustrative result report and verification checklist with no real patient data","0 0 980 370");
}

/* PATHFAST preparation: removable six-slot metal rack rests in a clear
   loading base before patient cartridges are inserted. Original schematic. */
/* Rack and transparent loading base based on the submitted reference photo:
   an acrylic six-channel station with long parallel metal cartridge rails,
   round rear holders, numbered lanes and transparent end wells. */

/* Straight-on rack orientation, replacing the skewed perspective drawing.
   Six genuinely parallel cartridge channels, front sample wells, black foil
   reagent strips, metal outer rack and clear loading base. */
function pathfastRealRackSvg(mode="patient",sampleLoaded=false){
 const isCal=mode==="cal",occupied=mode==="setup"?0:isCal?6:2;
 const labels=isCal?["CAL 1","CAL 1","CAL 2","CAL 2","QC 1","QC 2"]:["1","2","3","4","5","6"];
 const channels=Array.from({length:6},(_,i)=>{
  const y=68+i*49,full=i<occupied;
  const rail='<rect x="110" y="'+(y-3)+'" width="762" height="46" rx="7" fill="#dbe5ea" stroke="#829ca9" stroke-width="2.5"/>'+
   '<rect x="120" y="'+(y+3)+'" width="739" height="34" rx="4" fill="#f8fcfd" stroke="#b3c8d0"/>'+
   '<path d="M118 '+(y+5)+'H861 M118 '+(y+38)+'H861" stroke="#8ea9b7" stroke-width="3"/>';
  const cart=full?
   '<rect x="160" y="'+(y+5)+'" width="671" height="31" rx="3" fill="#151e29" stroke="#586a76" stroke-width="2"/>'+
   '<rect x="181" y="'+(y+8)+'" width="588" height="24" rx="2" fill="#2a3139"/>'+
   '<rect x="193" y="'+(y+11)+'" width="540" height="18" rx="2" fill="#12191f"/>'+
   Array.from({length:13},(_,j)=>'<rect x="'+(346+j*25)+'" y="'+(y+13)+'" width="15" height="14" rx="2" fill="#89939e" opacity="'+(j%3===0?".95":".58")+'"/>').join('')+
   '<rect x="195" y="'+(y+7)+'" width="35" height="27" rx="1" fill="#dc4e48"/>'+
   '<text x="213" y="'+(y+25)+'" font-size="9" font-weight="800" fill="#fff" text-anchor="middle">LOT</text>'+
   '<circle cx="768" cy="'+(y+20)+'" r="10" fill="#0b1219" stroke="#6d8190" stroke-width="2"/>'+
   '<rect x="134" y="'+(y+4)+'" width="36" height="34" rx="5" fill="#effaff" fill-opacity=".86" stroke="#95b5c5" stroke-width="2"/>'+
   '<path d="M139 '+(y+19)+'H166V'+(y+32)+'H139Z" fill="'+(sampleLoaded?(isCal?"#7397b7":"#af3c4c"):"#e4f0f7")+'" opacity="'+(sampleLoaded?".9":".45")+'"/>'+
   '<rect x="138" y="'+(y+8)+'" width="27" height="8" rx="2" fill="#f8ffff" opacity=".65"/>'
  :'';
  return '<g>'+rail+cart+
   '<rect x="80" y="'+(y+7)+'" width="27" height="27" rx="7" fill="'+(full?"#d9ecee":"#edf3f6")+'" stroke="#bdced8"/>'+
   '<text x="94" y="'+(y+25)+'" text-anchor="middle" font-family="Arial" font-size="13" font-weight="900" fill="#4b7184">'+(i+1)+'</text>'+
   (isCal?'<text x="892" y="'+(y+25)+'" text-anchor="middle" font-family="Arial" font-size="12" font-weight="850" fill="#477487">'+labels[i]+'</text>':'')+
   '</g>';
 }).join("");
 const caption=mode==="setup"?"EMPTY METAL RACK · 6 PARALLEL LANES":
   isCal?"SIX ASSIGNED CAL / QC CARTRIDGES":"EXAMPLE · CARTRIDGES IN LANES 1 AND 2";
 const base='<ellipse cx="497" cy="390" rx="425" ry="12" fill="#dbe7ed" opacity=".64"/>'+
 '<rect x="61" y="45" width="845" height="335" rx="18" fill="#e9f9fe" fill-opacity=".40" stroke="#a9c9d7" stroke-width="4"/>'+
 '<rect x="71" y="55" width="825" height="314" rx="10" fill="#e6f5fa" fill-opacity=".16" stroke="#c1d9e1" stroke-width="2"/>'+
 '<path d="M76 57H895 M76 368H895" stroke="#fff" stroke-width="6" opacity=".85"/>'+
 '<rect x="100" y="63" width="12" height="292" rx="4" fill="#b7cbd4" stroke="#9bb1ba"/>'+
 '<rect x="862" y="63" width="13" height="292" rx="4" fill="#b7cbd4" stroke="#9bb1ba"/>';
 return illustratedSvg(base+channels+
 '<rect x="241" y="405" width="507" height="35" rx="9" fill="#eaf4f7" stroke="#cadee8"/>'+
 '<text x="494" y="428" font-family="Arial" text-anchor="middle" font-size="17" font-weight="900" fill="#316f85">'+caption+'</text>',
 "Straight top view of PATHFAST six-parallel-lane metal reagent cartridge rack supported in clear loading base, "+occupied+" cartridges present"+(sampleLoaded?", red specimen visible in front transparent sample wells":", front sample wells empty"),
 "0 0 980 450");
}
function pathfastRackBaseSvg(){
 return pathfastRealRackSvg("setup",false);
}

/* Shared PATHFAST analyzer silhouette from the Overview, with two teaching
   states: hood raised/arrow to close, and safe closed-hood running. */
/* PATHFAST COMPACT analyzer drawing based on the instrument reference:
   a tall white front housing, small touchscreen on the left, an exposed
   six-lane chamber on the right and a ROUNDED blue upper hood that hinges up.
   The open hood is a curved visor, never a rectangular laptop-style flap. */
function pathfastMachineStateSvg(state){
 const open=state==="hood";
 const t=(x,y,value,size=16,fill="#315e76",weight=850)=>
  '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Arial,sans-serif" font-size="'+size+'" fill="'+fill+'" font-weight="'+weight+'">'+value+'</text>';
 const defs='<defs>'+
  '<linearGradient id="pf-front-case" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#ffffff"/><stop offset=".52" stop-color="#eef4f4"/><stop offset="1" stop-color="#d4e0e3"/></linearGradient>'+
  '<linearGradient id="pf-hood-blue" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#c3ecf6" stop-opacity=".95"/><stop offset=".43" stop-color="#4da8c8" stop-opacity=".84"/><stop offset="1" stop-color="#1c789c" stop-opacity=".84"/></linearGradient>'+
  '<linearGradient id="pf-hood-window" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d5f9ff" stop-opacity=".75"/><stop offset=".5" stop-color="#6bbbd2" stop-opacity=".35"/><stop offset="1" stop-color="#3a9cb9" stop-opacity=".68"/></linearGradient>'+
  '<linearGradient id="pf-chamber" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#536c76"/><stop offset=".46" stop-color="#22333e"/><stop offset="1" stop-color="#101b24"/></linearGradient>'+
 '</defs>';
 const whiteBody='<ellipse cx="376" cy="495" rx="244" ry="13" fill="#dae5ea" opacity=".7"/>'+
  '<path d="M211 457Q205 446 205 426L207 260Q205 175 246 133Q274 99 329 100H462Q517 106 536 171L555 446Q555 478 521 484Q414 498 231 484Q214 482 211 457Z" fill="url(#pf-front-case)" stroke="#9fb5bf" stroke-width="4"/>'+
  '<path d="M225 251Q217 178 251 143Q272 120 316 116" fill="none" stroke="#fff" stroke-opacity=".94" stroke-width="11" stroke-linecap="round"/>'+
  '<path d="M211 455Q204 468 220 479L308 479" fill="none" stroke="#bacbd1" stroke-width="3"/>'+
  // Separate left LCD, as in the instrument photo.
  '<rect x="236" y="267" width="102" height="103" rx="7" fill="#d0dfe4" stroke="#7899a8" stroke-width="3"/>'+
  '<rect x="243" y="275" width="88" height="86" rx="2" fill="#c6e3e9" stroke="#8bb4c1" stroke-width="1.5"/>'+
  '<rect x="246" y="279" width="82" height="19" fill="#4e9fba"/>'+
  t(287,292,"ASSAY/HOME",9,"#fff",900)+
  '<path d="M251 309H322M251 317H308M251 325H322" stroke="#82b6c7" stroke-width="3"/>'+
  '<rect x="249" y="336" width="31" height="13" rx="2" fill="#ebf8fa" stroke="#79afbd"/>'+
  '<rect x="286" y="336" width="37" height="13" rx="2" fill="#ebf8fa" stroke="#79afbd"/>'+
  t(287,382,"COMPACT",11,"#53676f",900)+
  '<circle cx="337" cy="380" r="4.6" fill="#2b9b73"/>'+
  '<path d="M220 421L344 421L342 480L221 479Z" fill="#f2f6f5" stroke="#b7c8ce" stroke-width="2.5"/>'+
  '<path d="M223 424L344 423" stroke="#b1c2c7" stroke-width="3"/>';
 const rails=Array.from({length:6},(_,i)=>{
  const x=370+i*24;
  return '<rect x="'+x+'" y="238" width="20" height="161" rx="5" fill="#9eafb5" stroke="#405a64" stroke-width="2"/>'+
   '<rect x="'+(x+3)+'" y="266" width="14" height="66" rx="3" fill="#273944"/>'+
   '<path d="M'+(x+10)+' 266V323" stroke="#dce7e8" stroke-width="2" opacity=".55"/>'+
   '<rect x="'+(x+3)+'" y="367" width="14" height="27" rx="2" fill="#1b2831"/>'+
   '<rect x="'+(x+2)+'" y="364" width="16" height="4" fill="#bf4d55"/>';
 }).join("");
 const chamber='<path d="M344 188Q345 174 361 170H507Q523 178 524 199V430Q524 455 505 461H359Q345 455 345 437Z" fill="#e6eeef" stroke="#a6bdc6" stroke-width="4"/>'+
  '<rect x="356" y="194" width="158" height="251" rx="14" fill="url(#pf-chamber)" stroke="#668c9a" stroke-width="4"/>'+
  '<path d="M368 211H502V226H368Z" fill="#7b919a"/>'+
  Array.from({length:6},(_,i)=>'<circle cx="'+(381+i*22)+'" cy="219" r="5.2" fill="#1c303b" stroke="#a4b6bc" stroke-width="1.2"/>').join("")+
  '<path d="M369 238H502V245H369Z" fill="#c4d1d5"/>'+rails+
  '<rect x="364" y="395" width="140" height="40" rx="5" fill="#cfdddf" stroke="#718e9b" stroke-width="3"/>'+
  '<rect x="371" y="400" width="126" height="23" rx="4" fill="#eff5f4" stroke="#a9c4c9" stroke-width="2"/>'+
  Array.from({length:6},(_,i)=>'<path d="M'+(378+i*20)+' 403v19" stroke="#97b2b8" stroke-width="2"/>').join("")+
  '<path d="M371 442H497" stroke="#8babb5" stroke-width="3"/>';
 // The raised hood follows the curved cylindrical shell in the photo.
 const hoodRaised='<path d="M347 184L347 103Q350 64 381 52Q435 24 491 52Q529 66 531 103L529 173Q525 194 503 197Q418 206 368 195Q353 192 347 184Z" fill="url(#pf-hood-blue)" stroke="#4b9cba" stroke-width="4"/>'+
  '<path d="M358 102Q362 75 389 65Q435 42 483 63Q513 74 519 103" fill="none" stroke="#e3faff" opacity=".84" stroke-width="6"/>'+
  '<path d="M359 112Q428 99 519 113M357 150Q428 129 522 151" fill="none" stroke="#277fa4" stroke-width="3" opacity=".8"/>'+
  '<path d="M354 166Q433 187 523 165" fill="none" stroke="#b8edf7" stroke-width="4" opacity=".9"/>'+
  '<path d="M370 183Q437 190 505 183" fill="none" stroke="#266c8e" stroke-width="4"/>'+
  '<path d="M436 92V181" stroke="#236d91" stroke-width="2.5" opacity=".65"/>'+
  t(438,71,"P A T H F A S T",10,"#f1ffff",850);
 const hoodClosed='<path d="M346 184Q346 154 356 135Q371 112 407 105H475Q513 115 527 145L534 424Q534 456 508 464H359Q343 455 343 436Z" fill="url(#pf-hood-window)" stroke="#4298b4" stroke-width="5"/>'+
  '<path d="M354 180Q352 149 378 132Q433 99 493 133Q515 148 520 176" fill="none" stroke="#dbf6fc" opacity=".8" stroke-width="6"/>'+
  '<path d="M352 203L354 424Q358 447 377 450" stroke="#8fd5e4" stroke-width="4" fill="none" opacity=".8"/>'+
  '<path d="M514 182L519 423" stroke="#6ebacf" stroke-width="5" fill="none" opacity=".8"/>'+
  '<path d="M364 434Q431 451 511 433" stroke="#3c90ae" stroke-width="4" fill="none"/>'+
  t(435,161,"PATHFAST",11,"#eafbfd",900);
 const machine=defs+whiteBody+chamber+(open?hoodRaised:hoodClosed);
 if(open){
  const illustration='<g transform="translate(78 2) scale(1.02)">'+machine+'</g>'+
   // This points from the raised blue dome to the analyzer opening.
   '<path d="M714 150Q754 177 749 244Q744 282 705 305" fill="none" stroke="#168d87" stroke-width="9" stroke-linecap="round"/>'+
   '<path d="M705 275L704 307L734 300" fill="none" stroke="#168d87" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<rect x="646" y="92" width="252" height="55" rx="13" fill="#e0f3ef" stroke="#5eb3a7" stroke-width="2"/>'+
   t(772,126,"CLOSE THE HOOD",21,"#15746b",900)+
   '<rect x="615" y="377" width="290" height="75" rx="13" fill="#f2f8fa" stroke="#c4dde4" stroke-width="2"/>'+
   t(760,402,"Rack, tips and waste box",14,"#335f71")+
   t(760,422,"must be seated before",13,"#5f8092",720)+
   t(760,439,"lowering the hood.",13,"#5f8092",720);
  return illustratedSvg(illustration,"PATHFAST COMPACT analyzer with the curved blue upper hood raised and the vertical six-lane cartridge chamber exposed; arrow shows lowering the hood","0 0 940 535");
 }
 const illustration='<g transform="translate(44 0) scale(1)">'+machine+'</g>'+
  '<circle cx="747" cy="122" r="54" fill="#e4f7ed" stroke="#69bb9c" stroke-width="4"/>'+
  '<path d="M720 120l19 21 39-48" stroke="#15885f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+
  t(750,203,"RUNNING",28,"#177c62",900)+
  '<rect x="630" y="225" width="242" height="75" rx="14" fill="#e9f6f8" stroke="#99c5d2" stroke-width="3"/>'+
  t(750,260,"17 MINUTES",27,"#286c85",900)+
  t(750,283,"Approximate assay time",13,"#5b8393",740)+
  '<rect x="78" y="438" width="806" height="76" rx="14" fill="#fff0ee" stroke="#d84b4b" stroke-width="4"/>'+
  '<path d="M116 452l26 45H90Z" fill="#d64745"/>'+
  '<path d="M116 466v16" stroke="white" stroke-width="6" stroke-linecap="round"/>'+
  '<circle cx="116" cy="490" r="3.5" fill="white"/>'+
  t(506,470,"DO NOT OPEN THE HOOD",26,"#ae292a",900)+
  t(506,498,"WHILE THE ANALYZER IS RUNNING",19,"#b03736",900);
 return illustratedSvg(illustration,"PATHFAST COMPACT analyzer with closed blue hood and green running confirmation; typical run 17 minutes and do not open the hood while running warning","0 0 940 535");
}
function pathfastActionVisual(stage,mode="patient"){
 const qc=mode==="cal";
 const pic=(stage==="hood"||stage==="running")?pathfastMachineStateSvg(stage):
 stage==="base"?pathfastRackBaseSvg():
 stage==="dispense"?pathfastCartridgeSvg(true,true,qc?"calqc":"blood"):
 stage==="rack-empty"?pathfastRackSvg(mode,false):
 stage==="rack"?pathfastRackSvg(mode):
 stage==="tips"?pathfastTipRackSvg(mode):
 stage==="results"?pathfastResultsSvg(mode):
 pathfastCartridgeSvg(false);
 const tag=stage==="hood"?"CLOSE THE ANALYZER HOOD":
 stage==="running"?"ASSAY IN PROGRESS · 17 MINUTES":
 stage==="base"?"EMPTY METAL SAMPLE RACK":
 stage==="dispense"?"PIPETTE INTO THE CLEAR SAMPLE WELL":
 stage==="rack-empty"?"SAMPLE RACK LOADED WITH CARTRIDGES":
 stage==="rack"?"ACTUAL RACK LAYOUT · CARTRIDGES INSERTED":
 stage==="tips"?"SIX LANE TIP POSITIONS":
 stage==="results"?"RESULT AND STATUS VERIFICATION":"CHECK THE UNUSED REAGENT CARTRIDGE";
 const note=stage==="hood"?"After loading the rack, tips and waste-tip box, lower the raised hood fully and confirm it is closed before START.":
 stage==="running"?"Confirm the analyzer accepted START and is running. Typical assay time is approximately 17 minutes. Do not open the hood until the analyzer indicates completion and permits access.":
 stage==="base"?"With the instrument accessible and idle, carefully remove the metal six-slot cartridge rack and seat it in its clear loading base before inserting cartridges.":
 stage==="dispense"?"Schematic pipette and well. Add the assay-specific material only to the clear front sample well, fill to the mark and avoid bubbles.":
 stage==="rack-empty"?"Seat the assay cartridges fully into the metal rack while it rests in the clear base. Leave the clear front sample wells empty until the next step.":
 stage==="rack"?"Six-slot aluminum rack; actual occupied lanes and assay assignments must match the instrument display.":
 stage==="tips"?"Use approved new tips in each active position. Follow the operator manual and the instrument display.":
 stage==="results"?"Review actual instrument output, flags and calibration/QC acceptability. Follow reporting and disposal procedures; this is a schematic reference, not a result.":
 "Confirm the cartridge type and front sample well; inspect packaging, seal, and expiration.";
 return '<figure class="pf-action-figure"><div class="pf-action-heading">'+tag+'</div><div class="pf-action-image">'+pic+'</div><figcaption>'+note+'</figcaption></figure>';
}

/* Three distinct Sysmex EIGHTCHECK 3WP QC vials.
   Low (red cap), Normal (white cap), High (black cap). */
function eightcheckControlSvg(){
 const vials=[
  {x:56,level:"LOW",code:"3WP-L",cap:"#d84646",stripe:"#d84847"},
  {x:161,level:"NORMAL",code:"3WP-N",cap:"#f7f8f9",stripe:"#2d9f90"},
  {x:266,level:"HIGH",code:"3WP-H",cap:"#20242a",stripe:"#b34e42"}
 ];
 const art=vials.map(v=>{
  const x=v.x;
  return '<g><ellipse cx="'+(x+37)+'" cy="187" rx="33" ry="5" fill="#d9e3e8"/>'+
    '<rect x="'+(x+6)+'" y="53" width="63" height="133" rx="15" fill="#6e2630" stroke="#794853" stroke-width="2.5"/>'+
    '<rect x="'+(x+5)+'" y="30" width="65" height="38" rx="10" fill="'+v.cap+'" stroke="#7c8a90" stroke-width="2.5"/>'+
    Array.from({length:8},(_,i)=>'<path d="M'+(x+11+i*7)+' 35v25" stroke="'+(v.level==="HIGH"?"#59606b":v.level==="LOW"?"#bc393c":"#c1ced3")+'" stroke-width="1.5"/>').join("")+
    '<rect x="'+(x+7)+'" y="90" width="61" height="72" rx="4" fill="#f6fafb"/>'+
    '<rect x="'+(x+7)+'" y="91" width="61" height="20" fill="'+v.stripe+'"/>'+
    '<text x="'+(x+37)+'" y="105" text-anchor="middle" font-size="9.3" font-weight="850" fill="#fff">EIGHTCHECK</text>'+
    '<text x="'+(x+37)+'" y="126" text-anchor="middle" font-size="11" font-weight="900" fill="#394c59">'+v.code+'</text>'+
    '<text x="'+(x+37)+'" y="145" text-anchor="middle" font-size="11" fill="#526b76">1.5 mL</text>'+
    '<text x="'+(x+37)+'" y="207" text-anchor="middle" font-size="12" font-weight="900" fill="#286276">'+v.level+'</text>'+
    '</g>';
 }).join("");
 return illustratedSvg(art,'Three distinct Sysmex EIGHTCHECK-3WP blood control vials: low with red cap, normal with white cap, high with black cap','0 0 390 220');
}


/* Reference-matched FebriDx integrated test. Geometric details follow the
   supplied component diagram, not the previous generic cassette. */
function febridxDeviceMarkup(stage="ready"){
 const filled=["transfer","buffer","read"].includes(stage);
 const emphasis={collection:[138,142],transfer:[431,155],buffer:[553,158],read:[670,159]}[stage];
 const paths=[
  '<ellipse cx="457" cy="271" rx="322" ry="10" fill="#d7e4e9" opacity=".62"/>',
  // Protective lancet tab and integrated collection tube on the left.
  '<rect x="15" y="178" width="100" height="23" rx="5" fill="#79b65f" stroke="#658952" stroke-width="2.5"/>',
  '<path d="M108 183L154 179L159 193L108 197Z" fill="#e8f0ed" stroke="#8a9e99" stroke-width="2.5"/>',
  // Main white rounded body with a long flattened result-side profile.
  '<path d="M183 93 Q223 86 286 96 L722 100 Q796 101 818 150 Q846 199 789 242 Q760 260 720 258 L280 250 Q214 252 183 222 Q159 196 161 152 Q163 115 183 93Z" fill="#f2f5f6" stroke="#65747d" stroke-width="3.5"/>',
  '<path d="M191 109 Q248 100 287 111 L721 119 Q780 121 796 156 Q813 196 775 221 Q754 236 714 235 L281 233 Q216 232 201 212Z" fill="#fff" stroke="#c1c8ca" stroke-width="2"/>',
  '<path d="M193 117L264 110 M744 129Q783 148 777 194" stroke="#fff" stroke-width="8" fill="none" opacity=".8"/>',
  // Curved beige left hinged cover around the collection mechanism.
  '<path d="M159 110 Q131 62 102 76 Q72 91 86 144 L94 212 Q110 241 172 259 L255 271 Q289 272 292 250 L210 235 Q147 227 138 190 L123 123 Q133 103 159 110Z" fill="#d6d1af" stroke="#77715c" stroke-width="3"/>',
  '<path d="M154 125 Q159 103 185 107 L267 113 Q285 116 285 134 L283 216 Q278 227 260 232 L173 228 Q151 227 151 201Z" fill="#eaf0f2" stroke="#74828b" stroke-width="3"/>',
  '<rect x="164" y="119" width="113" height="98" rx="16" fill="#fff" stroke="#aab9c0" stroke-width="2"/>',
  // Capillary tube extends horizontally from the collar.
  '<path d="M66 125L149 133" stroke="#7f7761" stroke-width="13" stroke-linecap="round"/>',
  '<path d="M66 125L149 133" stroke="#ebe4be" stroke-width="7" stroke-linecap="round"/>',
  '<path d="M55 120L76 124L75 137L53 132Z" fill="#d9d4ba" stroke="#6d6454" stroke-width="2"/>',
  filled?'<path d="M82 128L145 133" stroke="#bd5663" stroke-width="3.6" stroke-linecap="round"/>':'',
  // Oval blood transfer zone.
  '<ellipse cx="431" cy="158" rx="34" ry="18" fill="#fff" stroke="#74818b" stroke-width="2.7"/>',
  '<ellipse cx="438" cy="158" rx="16" ry="9" fill="'+(filled?'#ddaeb4':'#edf3f5')+'" stroke="#b9ccd4" stroke-width="1.3"/>',
  // Buffer release: elongated raised button and printed activation marking.
  '<rect x="510" y="143" width="91" height="31" rx="15.5" fill="#fff" stroke="#6f7c82" stroke-width="2.6"/>',
  '<rect x="518" y="150" width="75" height="17" rx="8.5" fill="#ecf2f4" stroke="#a8bac4" stroke-width="1.7"/>',
  '<path d="M551 122V111 M546 115A9 9 0 1 0 557 115" fill="none" stroke="#657780" stroke-width="2.3" stroke-linecap="round"/>',
  // Distinct blue result window to the right (no fake test lines).
  '<rect x="636" y="141" width="66" height="35" rx="5" fill="#fdfefe" stroke="#5d7080" stroke-width="2.8"/>',
  '<rect x="640" y="146" width="58" height="26" rx="3" fill="#8db3d5" stroke="#6c92b5" stroke-width="1.2"/>'
 ];
 if(emphasis){
  const [cx,cy]=emphasis;
  paths.push('<circle cx="'+cx+'" cy="'+cy+'" r="'+(stage==="collection"?47:39)+'" fill="none" stroke="#178f88" stroke-width="5" stroke-dasharray="9 7"/>');
 }
 return paths.join("");
}
function febridxDeviceSvg(stage="ready"){
 const labels={
  ready:"FebriDx integrated fingerstick test with left-side blood collection tube and green protective lancet tab, blood transfer zone, buffer release button, and right-side blue result window",
  collection:"FebriDx collection tube and protective lancet tab highlighted on the left",
  transfer:"FebriDx oval blood transfer zone highlighted",
  buffer:"FebriDx buffer release button highlighted",
  read:"FebriDx blue result window highlighted"
 };
 return illustratedSvg(febridxDeviceMarkup(stage),labels[stage]||labels.ready,"0 0 860 310");
}

function febridxDeviceMarkup(stage="ready"){
 const parts=[
 '<rect x="205" y="45" width="13" height="94" rx="3" fill="#11845f"/>',
 '<path d="M146 265V144Q146 90 212 90Q278 90 278 144V265H251V147Q251 119 212 119Q173 119 173 147V265Z" fill="#e5dbc0" stroke="#a9a38e" stroke-width="3"/>',
 '<path d="M154 207Q154 178 181 178H241Q268 178 268 207V699Q268 765 211 782Q154 765 154 699Z" fill="#f8fafb" stroke="#a3b1b9" stroke-width="3"/>',
 '<rect x="172" y="197" width="80" height="154" rx="23" fill="#f5f8f9" stroke="#a6afb4" stroke-width="2"/>',
 '<rect x="198" y="432" width="28" height="48" rx="13" fill="#e3e7ea" stroke="#aab4b8" stroke-width="2"/>',
 '<rect x="198" y="538" width="30" height="84" rx="14" fill="#f9fbfb" stroke="#a5b0b5" stroke-width="2"/>',
 '<path d="M202 557h22" stroke="#aab5b9" stroke-width="7"/><path d="M202 580h22" stroke="#d85d6c" stroke-width="7"/><path d="M202 606h22" stroke="#6fa7c7" stroke-width="7"/>',
 '<text x="237" y="584" font-size="13" fill="#b9c3c9">T</text><text x="237" y="610" font-size="13" fill="#b9c3c9">C</text>',
 '<rect x="197" y="648" width="32" height="65" rx="4" fill="#e4ecef" stroke="#a0b0b6"/><rect x="201" y="653" width="24" height="55" rx="3" fill="#00afd2"/>'
 ];
 const spots={collection:[211,126],transfer:[211,460],buffer:[211,679],read:[211,582]};
 if(spots[stage]){const p=spots[stage];parts.push('<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="43" ry="48" fill="none" stroke="#138a80" stroke-width="4" stroke-dasharray="8 6"/>');}
 return parts.join('');
}
function febridxDeviceSvg(stage="ready"){
 return illustratedSvg(febridxDeviceMarkup(stage),"Upright FebriDx with green stem, arched lid, vertical T C window and blue activation button","0 0 420 810");
}

function kitShape(id,filled,context){
 const sampleColor=context==="qc"?"#6c9bcc":"#b73d4c";
 const specimen=filled?sampleColor:"#e5f1f5";
 const outline="#87a5b7",dark="#385b72";
 let h='';
 if(id==="piccolo"){
  return piccoloDiscSvg(filled);
 }
 if(id==="pathfast")return pathfastCartridgeSvg(filled);
 if(id==="sysmex"){
  if(context==="qc")return eightcheckControlSvg();
  h='<rect x="114" y="38" width="91" height="146" rx="15" fill="#edf7fa" stroke="'+outline+'" stroke-width="3"/>'+
   '<rect x="105" y="26" width="109" height="30" rx="7" fill="#9c69b3" stroke="#7c92a1" stroke-width="3"/>'+
   '<path d="M119 109 H200 V164 Q200 179 185 180 H135 Q119 178 119 162Z" fill="'+sampleColor+'" opacity="'+(filled?'.78':'.46')+'"/>'+
   '<rect x="124" y="104" width="72" height="32" rx="3" fill="#fcfeff"/>'+
   '<text x="160" y="119" font-size="10" fill="#385d75" font-weight="850" text-anchor="middle">EDTA</text>'+
   '<text x="160" y="131" font-size="8.5" fill="#688297" text-anchor="middle">CBC TUBE</text>';
  return illustratedSvg(h,'Sysmex pocH-100i lavender-top blood tube; no reagent cartridge');
 }
 if(id==="triage"){
  h='<rect x="53" y="80" width="214" height="73" rx="12" fill="#f3f6f8" stroke="'+outline+'" stroke-width="3"/>'+
   '<path d="M79 98 H220" stroke="#c7d9e2" stroke-width="4"/>'+
   '<rect x="158" y="107" width="62" height="20" rx="4" fill="#e4edf0" stroke="#b2cbd5" stroke-width="2"/>'+
   '<circle cx="83" cy="117" r="18" fill="'+specimen+'" stroke="#6e9aaa" stroke-width="3"/>'+
   '<rect x="238" y="108" width="16" height="21" rx="4" fill="#386a82"/>';
  return illustratedSvg(h+'<path d="M97 102 L115 50 H189" fill="none" stroke="#2f91a1" stroke-width="3"/><text x="142" y="43" font-size="11" fill="'+dark+'" font-weight="850">SAMPLE PORT</text>',"Triage lateral flow test device "+(filled?"after liquid sample applied":"before sample transfer"));
 }
 if(id==="torch"||id==="spotfire"){
  // Both panel families use the SAME reference-matched black base and
  // clear white-capped injection vials, never the old generic trapezoid.
  const B=window.LAB_BIOFIRE_ART;
  return B?.station?.(filled?"sample":"ready")||"";
 }
 if(id==="clinitek")return clinitekKit(context==="hcg"?"hcg":"ua",filled);
  if(id==="febridx")return febridxDeviceSvg(filled?"transfer":"ready");
 if(id==="drug-screen"){
  h='<rect x="102" y="45" width="119" height="132" rx="14" fill="#f7fafb" stroke="'+outline+'" stroke-width="3"/>'+
   '<rect x="96" y="33" width="131" height="25" rx="7" fill="#e2eaf0" stroke="#abc0c9" stroke-width="2"/>'+
   '<path d="M108 126 H216 V158 Q212 169 198 169 H121 Q108 169 108 158Z" fill="'+(filled?"#e4ba63":"#e8f2f5")+'" opacity=".7"/>'+
   Array.from({length:12},(_,i)=>'<rect x="'+(114+i*8.4)+'" y="72" width="5" height="42" rx="2" fill="#fafdfd" stroke="#a5b8c6"/>'+
     '<path d="M'+(116+i*8.4)+' 91 v4" stroke="'+(filled?"#c25d74":"#cbd9e0")+'" stroke-width="2"/>').join("");
  return illustratedSvg(h,"Multi-panel urine drug screen cup "+(filled?"with urine in container":"empty"));
 }
 if(id==="coagsense"){
  h='<path d="M123 98H245L264 91L277 94L284 145H268L253 137L246 146H121C106 157 78 160 63 149C48 140 45 120 55 108C68 94 97 92 123 98Z" fill="#f4f8fb" stroke="'+outline+'" stroke-width="3"/>'+
   '<circle cx="83" cy="125" r="21" fill="#dce8ed" stroke="#8eacb7" stroke-width="3"/>'+
   '<path d="M106 125H239" stroke="#bbcdd5" stroke-width="7" stroke-linecap="round"/>'+
   '<circle cx="245" cy="125" r="7" fill="'+specimen+'" stroke="#557889" stroke-width="2"/>'+
   '<path d="M245 116L263 60H299" fill="none" stroke="#2d91a0" stroke-width="2.5"/>'+
   '<text x="249" y="51" fill="'+dark+'" font-size="11" font-weight="850">SAMPLE WELL</text>';
  return illustratedSvg(h,"Coag-Sense strip with a round handling end and the small sample well on its narrow end");
 }
 if(id==="hemocue"){
  h='<g transform="translate(52 70) scale(1.5)">'+(window.LAB_HEMOCUE_ART?.microcuvette(filled)||'')+'</g>';
  return illustratedSvg(h,"HemoCue Hb 201 microcuvette "+(filled?"filled with blood":"before filling"));
 }
 if(id==="sofia"||id==="poc"){
  h='<rect x="40" y="76" width="240" height="87" rx="15" fill="#fafcfd" stroke="'+outline+'" stroke-width="3"/>'+
   '<rect x="69" y="94" width="108" height="37" rx="6" fill="#dbe7ed" stroke="#abbfca"/>'+
   '<rect x="190" y="106" width="41" height="18" rx="5" fill="#e0ebee" stroke="#aac4d0"/>'+
   '<circle cx="252" cy="119" r="11" fill="'+(filled?"#e2bdd0":"#fff")+'" stroke="#9eafb8" stroke-width="3"/>'+
   '<path d="M252 107 L270 49 L305 49" stroke="#278e9d" stroke-width="3" fill="none"/>'+
   '<text x="258" y="39" fill="'+dark+'" font-size="11" font-weight="850">SAMPLE WELL</text>';
  return illustratedSvg(h,"Rapid test cassette "+(filled?"after assay-specific extracted sample":"unused"));
 }
 if(id==="idnow"){
  h='<rect x="46" y="89" width="104" height="72" rx="11" fill="#eef3f6" stroke="'+outline+'" stroke-width="3"/>'+
   '<circle cx="98" cy="113" r="18" fill="'+(filled?"#c7dae2":"#f9fdfd")+'" stroke="#a4c0cc" stroke-width="3"/>'+
   '<rect x="173" y="86" width="100" height="78" rx="12" fill="#eaf3f6" stroke="'+outline+'" stroke-width="3"/>'+
   '<circle cx="201" cy="117" r="12" fill="#f7f9f9" stroke="#a4c0ca" stroke-width="2"/>'+
   '<circle cx="245" cy="117" r="12" fill="#e3ebee" stroke="#a4c0ca" stroke-width="2"/>'+
   '<text x="98" y="176" text-anchor="middle" font-size="10" fill="'+dark+'">SAMPLE RECEIVER</text>'+
   '<text x="223" y="176" text-anchor="middle" font-size="10" fill="'+dark+'">TEST BASE</text>';
  return illustratedSvg(h,"Abbott ID NOW sample receiver and test base "+(filled?"after swab elution":"unused"));
 }
 if(id==="visby"){
  h='<rect x="58" y="55" width="218" height="125" rx="21" fill="#f6f9fa" stroke="'+outline+'" stroke-width="3"/>'+
   '<rect x="83" y="75" width="163" height="29" rx="8" fill="#d9e7ed"/>'+
   '<circle cx="170" cy="139" r="26" fill="'+(filled?"#dbe7ed":"#f8fcfd")+'" stroke="#a1bdca" stroke-width="3"/>'+
   '<circle cx="170" cy="139" r="11" fill="#b9cdd7"/>';
  return illustratedSvg(h,"Visby self-contained molecular test device "+(filled?"after sample processing":"unused"));
 }
 return illustratedSvg('<rect x="60" y="65" width="200" height="88" rx="16" fill="#f3f8f9" stroke="#a2c0cb" stroke-width="3"/>',"Assay kit reference");
}
function kitScene(id,stage,context){
 const loaded=stage!=="before",what=stage==="before"?"BEFORE SAMPLE":"AFTER SAMPLE";
 const opaque=["torch","spotfire","idnow","visby"].includes(id);
 const noCartridge=id==="sysmex";
 const qc=context==="qc";
 const title=id==="sysmex"&&qc?"EIGHTCHECK 3WP · 3 CONTROL LEVELS":noCartridge?(loaded?"TUBE AT ANALYZER":"COLLECTION TUBE"):opaque?(loaded?"AFTER TRANSFER":"UNPREPARED KIT"):qc?(loaded?"QC MATERIAL APPLIED":"BEFORE QC"):what;
 const note=id==="sysmex"&&qc?"Use EIGHTCHECK-3WP Low, Normal and High controls. Follow the manufacturer mixing, warm-up and QC procedure.":opaque?"Closed pouches and cartridges conceal the sample after transfer.":"Sample position is schematic; follow the assay IFU for actual fill and handling.";
 return '<div class="dev-kit-view"><div class="dev-kit-state">'+title+'</div><div class="dev-kit-drawing">'+kitShape(id,loaded,context)+'</div><p>'+note+'</p></div>';
}
function workflowVisual(sec,title,groupTitle=""){
 if(!sec||!collection[sec.id]||sec.archived)return "";
 if(sec.id==="clinitek"&&/^(ua-strip|hcg-cassette|ua-qc|hcg-qc)$/.test(groupTitle)){
  const hcg=/hcg/.test(groupTitle),qc=/qc/.test(groupTitle),kind=hcg?"hcg":"ua";
  const t=String(title).toLowerCase();
  const before=hcg?/prepare and place|place cassette|prepare hcg|confirm urine specimen and hcg/i.test(t):/prepare the ua dipstick|prepare urinalysis controls/i.test(t);
  const after=hcg?/dispense urine|dispense qc material/i.test(t):/press start, then dip|run each control using the strip/i.test(t);
  if(!before&&!after)return "";
  return '<div class="dev-workflow-visual clinitek-single-visual"><div class="dev-visual-header"><strong>'+(hcg?'hCG CASSETTE':'URINALYSIS DIPSTICK')+'</strong><span>'+(qc?'Control testing':'Patient testing')+'</span></div>'+
   '<div class="dev-kit-scenes" style="grid-template-columns:minmax(0,440px);justify-content:center">'+
   '<div class="dev-kit-view"><div class="dev-kit-state">'+(before?'UNUSED '+(hcg?'CASSETTE':'STRIP'):(qc?'CONTROL APPLIED':'AFTER URINE'))+'</div>'+
   '<div class="dev-kit-drawing">'+clinitekKit(kind,after)+'</div></div></div></div>';
 }

 const id=sec.id,t=String(title).toLowerCase();
 const qc=/\bqc\b|control|calibration/i.test(title);
 const patient=/running|patient|samples|test|fingerstick|blood|collection/i.test(title);
 if(id==="sysmex"&&qc){
  return '<div class="dev-workflow-visual sysmex-eightcheck-guide" aria-label="Three-level Sysmex EIGHTCHECK-3WP QC controls">'+
   '<div class="dev-visual-header"><strong>QC MATERIALS · EIGHTCHECK-3WP</strong><span>Three separate control vials: Low, Normal, High</span></div>'+
   '<div class="dev-kit-scenes" style="grid-template-columns:minmax(0,600px);justify-content:center">'+kitScene(id,"before","qc")+'</div>'+
   '<p class="dev-visual-footnote">Remove and prepare all three control levels as directed by the approved pocH-100i SOP. These are control vials, not patient EDTA tubes.</p></div>';
 }
 if(id==="febridx"){
  const stage=/buffer|release/.test(t)?"buffer":/transfer|apply|load sample/.test(t)?"transfer":/result|read|interpret/.test(t)?"read":/collect|finger|lancet|blood/.test(t)?"collection":"ready";
  return '<div class="dev-workflow-visual febridx-process-visual" aria-label="Reference-matched FebriDx device">'+
    '<div class="dev-visual-header"><strong>FEBRIDX · DEVICE COMPONENTS</strong><span>Integrated fingerstick test</span></div>'+
    '<div class="dev-kit-scenes" style="grid-template-columns:minmax(0,760px);justify-content:center"><div class="dev-kit-view"><div class="dev-kit-drawing">'+febridxDeviceSvg(stage)+'</div></div></div>'+
    '<p class="dev-visual-footnote">Use the integrated tube, lancet tab, oval transfer zone, buffer button and result window. Open Patient testing for the collection and activation steps and Result interpretation for the valid read window.</p></div>';
 }
 if(id==="torch"||id==="spotfire")return "";
 if(id==="piccolo")return "";
 if(id==="pathfast"&&!/(retrieve cartridges|load cartridges|insert the rack)/i.test(title))return "";
 if(!(qc||patient))return "";
 if(/ordering|order set|available locations|results|review, document|maintenance|cleaning|turnaround/i.test(t))return "";
 let cards=[];
 if(id==="pathfast"){
  const current=/retrieve/.test(t)?"before":/load cartridges/.test(t)?"after":"after";
  cards=[kitScene(id,current,"patient")];
 }else cards=[kitScene(id,"before",qc?"qc":"patient"),kitScene(id,"after",qc?"qc":"patient")];
 const media=collection[id];
 const specimen=qc?"Quality controls: use the controls specified by the current analyzer SOP.":media.map(x=>x[1]).join(" or ");
 return '<div class="dev-workflow-visual" aria-label="Illustrated kit before and after specimen preparation"><div class="dev-visual-header"><strong>DEVICE & SAMPLE VISUAL GUIDE</strong><span>'+visualEsc(specimen)+'</span></div>'+
 '<div class="dev-kit-scenes">'+cards.join('')+'</div>'+
 '<p class="dev-visual-footnote">Schematic shapes, not scale drawings. Verify the correct panel, collection material, port, lot and specimen requirements in the manufacturer IFU.</p></div>';
}
function inlineKitVisual(sec,title,depth,rootTitle){
 if(!sec||!collection[sec.id]||sec.archived||sec.id==="piccolo")return "";
 if(sec.id==="torch"||sec.id==="spotfire")return "";
 if(sec.id==="clinitek")return "";
 if(sec.id==="sysmex"&&/\bqc\b|controls?/i.test(String(rootTitle||"")))return "";

 const t=String(title).toLowerCase(),root=String(rootTitle||"").toLowerCase();
 if(depth>1)return "";
 const relevant=/cartridge|cassette|test kit|pouch|vial|test strip|pipett|microcuvette|disc|reagent|sample port|loading station|sample well|rack|device|insert|dispense|apply sample|transfer pipette|load sample|load the sample|load the rack/i.test(title);
 const action=/\bgrab\b|\bremove\b|\bload\b|\bprepare\b|\binsert\b|\bdispens|\btransfer\b|\bapply\b|\bdip\b|\bhydrat|\bcollect\b|\bfill\b|\bplace\b/i.test(title);
 if(!relevant||!action||/printing|printout|log|reagent-status|data|documentation|report|turnaround|unit|normal|expiry|expiration/i.test(t))return "";
 const before=/grab|remove|prepare|collect|select|new box|new shipment/i.test(title)&&!/load|dispens|transfer|fill/i.test(title);
 const qc=/\bqc\b|control|calibration/i.test(root);
 const stage=before?"before":"after";
 return '<div class="dev-inline-illustration"><span class="dev-inline-kicker">'+(stage==="before"?"CHECK ITEM":"SAMPLE / KIT HANDLING")+'</span>'+
 '<div class="dev-inline-drawing">'+kitShape(sec.id,stage!=="before",qc?"qc":"patient")+'</div>'+
 '<span class="dev-inline-caption">'+(stage==="before"?"Identify the correct unused kit or material.":"Use the correct sample location; verify details in the assay IFU.")+'</span></div>';
}


const visualStepsText={
 sysmex:[["Identify the EDTA tube","Lavender-top EDTA whole blood is the collection specimen for CBC testing."],["Identify the closed tube","This analyzer aspirates from a collection tube; there is no disposable sample cartridge."],["Present the specimen for aspiration","Check the patient identifiers on the labeled tube and gently mix the anticoagulated blood before aspiration. Do not add blood to a reagent cartridge."],["Run the analyzer","Match the tube to the patient ID, then use the actual instrument controls and approved SOP."]],
 piccolo:[["Confirm green-top collection","Use the approved lithium-heparin whole blood or allowed plasma specimen."],["Inspect the reagent disc","Identify the clear single-use chemistry disc and locate its near-center sample port."],["Transfer sample to disc","Use the supplied pipette and a fresh tip. Check the molded sample chamber fill marks."],["Insert the disc","Place the filled disc in the front drawer and complete patient ID and analyzer prompts."]],
 pathfast:[["Confirm green-top collection","Use the approved lithium-heparin specimen and verify mixing/clots."],["Retrieve reagent cartridges","Use the long, narrow black-foil cartridge. Identify the clear sample well at the red-marked end, not the separate round detection well. Match the assay and lane."],["Dispense into sample wells","Pipette the assay-specified sample volume into the clear rectangular well at the red-marked end. Fill to the well line, remove bubbles, and start the run promptly; do not dispense into the black round detection well."],["Load rack and operate","Use the instrument's SAMPLE and SID screens and verify the correct lane before START."]],
 triage:[["Identify specimen for panel","Collect lavender-top EDTA whole blood for the approved cardiac-marker panel (troponin I, BNP or D-dimer)."],["Identify test device","Each assay kit includes its test device and an assay-specific transfer pipette."],["Add sample","Transfer sample to the designated device port using the assay kit instructions."],["Read on MeterPro","Insert the prepared device and follow the meter's patient-test prompts."]],
 clinitek:[["Select the applicable workflow","Urinalysis dipstick and CLINITEST hCG cassette are separate consumables with different sampling methods."],["Use the correct consumable","See the two dedicated workflows below."],["Load only after START","Siemens requires pressing START before sample application for both test types."],["Review analyzer output","Verify the intended test mode and patient before recording results."]],
 torch:[["Collect stool in Cary Blair","GI panel specimens require an approved stool transport medium."],["Prepare pouch and loading station","Identify the pouch, blue hydration port, red sample port and corresponding vials."],["Hydrate and transfer sample","Follow the panel IFU. Fluids enter the sealed pouch and are not directly visible afterward."],["Insert prepared pouch","Load the pouch into the correct TORCH module and run the assigned panel."]],
 spotfire:[["Select correct transport media","Full respiratory: NP swab only. R/ST Mini respiratory: NP or anterior nasal swab in approved 3 mL transport medium. Sore throat menus: throat swab in approved 1 mL medium. Verify pouch IFU."],["Prepare kit and pouch","Identify the blue hydration vial and red sample injection vial."],["Hydrate and transfer sample","Use the pouch loading station and assay-specific transfer steps."],["Run on SPOTFIRE","Insert the prepared pouch and confirm panel selection on the analyzer."]],
 febridx:[["Collect capillary blood","Use the integrated blood collection tube on the FebriDx test device."],["Identify device parts","Locate the lancet tab, blood transfer zone, buffer release button and result window."],["Transfer blood and release buffer","Follow the FebriDx IFU for transfer and buffer activation."],["Read result window","Use the approved development interval and interpretation instructions."]],
 "drug-screen":[["Collect urine","Use the approved urine drug screen collection cup."],["Check the unused screening cup","Confirm the correct panel count, packaging and expiration."],["Fill the cup","Collect and secure the urine specimen using the current kit instructions; do not expose test strips."],["Read and document","Follow the prescribed wait/read window and facility confirmation policy."]],
 coagsense:[["Insert and warm the strip","Hold it by the round end and slide it all the way into the meter."],["Collect capillary blood","Wait for Apply sample, then lance and fill the approved transfer tube."],["Dispense into the sample well","Transfer immediately to the flashing green well and press the plunger fully."],["Read PT and INR","Verify and record both results using the approved site workflow."]],
 poc:[["Check assay specimen","Other POC tests include multiple specimen types, not one universal tube."],["Choose the correct test kit","Confirm the actual product instructions before collecting or handling the specimen."],["Apply the specimen","Use the indicated specimen port and manufacturer-specified extraction/transfer method."],["Read and report","Follow the kit-specific timing, interpretation and documentation requirements."]],
 sofia:[["Collect the appropriate swab","Use the swab/transport method required by the selected Sofia 2 assay."],["Identify test cassette and extraction kit","Assay-specific cassette and processing tube are required."],["Transfer prepared sample","Dispense extracted sample into the designated cassette sample well."],["Load and read","Choose the applicable Walk Away or Read Now mode and insert the cassette."]],
 hemocue:[["Collect whole blood","A fingerstick drop or permitted venous sample is used; the Hb 201+ microcuvette is the test consumable."],["Identify empty microcuvette","Handle the microcuvette by its body; keep optical surfaces clean."],["Fill by capillary action","Fill the microcuvette from the specimen using the approved instructions and check for bubbles."],["Insert into analyzer","Place the correctly filled microcuvette in its holder and follow the reader instructions."]],
 visby:[["Historical specimen reference","Archived device. Confirm the historical assay specimen."],["Identify unused Visby device","Self-contained molecular test device; schematic only."],["Historical sample path","Not an active testing procedure. Follow historical IFU only for record review."],["Archived instrument reference","This platform is inactive. Do not use it for patient testing."]],
 idnow:[["Historical swab reference","Archived platform. Test-specific swab requirements varied."],["Identify receiver and test base","ID NOW used distinct sample receiver, test base and transfer cartridge."],["Historical transfer pathway","Sample was processed through the receiver and base; this is not current site guidance."],["Archived analyzer reference","This platform is inactive. Do not use it for patient testing."]]
};
/* pocH-100i has a tube aspiration workflow, not a disposable reagent cartridge.
   Give each step a different useful visual instead of repeating capped EDTA tubes. */
function sysmexVisualGuide(sec){
 const screen=illustratedSvg(
  '<rect x="156" y="22" width="428" height="264" rx="23" fill="#edf3f6" stroke="#8eabb9" stroke-width="5"/>'+
  '<rect x="175" y="40" width="390" height="224" rx="12" fill="#f9fcfd" stroke="#c5dbe5" stroke-width="2"/>'+
  '<rect x="175" y="40" width="390" height="48" rx="10" fill="#cfdfeb"/>'+
  '<text x="202" y="70" font-family="Arial,sans-serif" font-size="20" font-weight="800" fill="#315d77">MAIN · WB</text>'+
  '<rect x="202" y="111" width="168" height="62" rx="9" fill="#eaf0f9" stroke="#7b9fb6" stroke-width="3"/>'+
  '<text x="286" y="138" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="800" fill="#245779">SAMPLE ID</text>'+
  '<text x="286" y="158" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#5d7b8d">Verify patient</text>'+
  '<rect x="387" y="111" width="151" height="62" rx="9" fill="#e7f5f1" stroke="#53a28e" stroke-width="3"/>'+
  '<text x="462" y="137" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" font-weight="800" fill="#206c66">WB MODE</text>'+
  '<text x="462" y="157" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#4f867c">Whole blood</text>'+
  '<path d="M207 202 H534" stroke="#c7d7e0" stroke-width="3"/>'+
  '<text x="370" y="233" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#526f83">Confirm ID before loading</text>',
  'Schematic pocH-100i touchscreen showing Sample ID and whole blood mode','0 0 740 310');
 const sampleBay=illustratedSvg(
  body(specs.sysmex.shape,specs.sysmex.accent)+
  '<ellipse cx="355" cy="218" rx="38" ry="70" fill="none" stroke="#138c99" stroke-width="4" stroke-dasharray="7 6"/>'+
  '<path d="M382 220 L456 218 L525 198" fill="none" stroke="#168995" stroke-width="4" stroke-linecap="round"/>'+
  '<rect x="525" y="166" width="182" height="39" rx="11" fill="#e8f5f5" stroke="#a4d3d6" stroke-width="2"/>'+
  '<text x="616" y="191" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="800" fill="#236e79">SAMPLE DOOR</text>'+
  '<text x="86" y="143" font-family="Arial,sans-serif" font-size="16" font-weight="800" fill="#3a657b">ADAPTER</text>'+
  '<path d="M125 153 V176 H167" stroke="#168995" stroke-width="3" fill="none"/>'+
  '<rect x="137" y="183" width="56" height="79" rx="10" fill="#f4e9ca" stroke="#ae9970" stroke-width="3"/>'+
  '<rect x="147" y="198" width="36" height="59" rx="7" fill="#edf5f6" stroke="#9ab9c5" stroke-width="2"/>'+
  '<text x="165" y="236" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="800" fill="#576f7c">TUBE</text>'+
  '<path d="M193 220 H312" stroke="#168995" stroke-width="3" stroke-dasharray="7 5" fill="none"/>'+
  '<path d="M308 213 L319 220 L308 227" stroke="#168995" stroke-width="3" fill="none"/>',
  'pocH-100i sample compartment highlighted with schematic sample adapter and tube','0 0 740 310');
 const analyzer=illustratedSvg(body(specs.sysmex.shape,specs.sysmex.accent),
  'Sysmex pocH-100i analyzer with screen and purple sample compartment','0 0 740 310');
 const cards=[
  ['Collect and gently mix EDTA whole blood',
   '<div class="device-gallery-specimens"><div class="device-gallery-media">'+mediaSvg('lavender')+'<small>Lavender-top EDTA whole blood</small></div></div>',
   'Verify the tube and patient identifiers. Gently invert the tube according to the approved collection SOP. Check for clots.'],
  ['Enter the sample ID and confirm WB mode',
   '<div class="device-gallery-image">'+screen+'</div>',
   'On the pocH-100i, select Sample ID and enter or scan the correct ID. Confirm whole-blood (WB) mode. Screen shown is a simplified reference.'],
  ['Open the sample door and insert the tube',
   '<div class="device-gallery-image device-gallery-analyzer">'+sampleBay+'</div>',
   'Open the sample compartment, place the correct adapter, gently re-mix the specimen, and load the tube. Closed-tube mode requires an approved pierceable cap; open-tube mode requires cap removal.'],
  ['Close the door, run, and verify results',
   '<div class="device-gallery-image device-gallery-analyzer">'+analyzer+'</div>',
   'Close the sample compartment, press RUN, and review results and instrument flags. Never open the sample compartment during aspiration.']
 ];
 return '<section class="device-gallery sysmex-gallery" aria-label="Sysmex pocH-100i specimen to analyzer training steps">'+
  '<div class="device-gallery-heading"><div><span>VISUAL TRAINING REFERENCE</span><h2>Sysmex pocH-100i · sample testing</h2><p>EDTA whole blood → Patient ID → Sample compartment → Analysis</p></div><span class="device-gallery-count">4 STEPS</span></div>'+
  '<div class="device-gallery-grid">'+cards.map((step,i)=>'<article class="device-gallery-step"><div class="device-gallery-step-head"><span>'+String(i+1)+'</span><strong>'+visualEsc(step[0])+'</strong></div>'+step[1]+'<p>'+visualEsc(step[2])+'</p></article>').join('')+'</div>'+
  '<p class="device-gallery-note"><strong>Tube cap safety:</strong> Closed-tube aspiration is permitted only with a compatible pierceable rubber cap. Do not use non-pierceable caps with the piercer. For open-tube mode, remove the cap before loading. Diagrams are schematic, not exact instrument screen or adapter replicas. Check the tube and adapter compatibility before loading; stop if the installed adapter does not match the illustrated configuration.</p>'+
  '</section>';
}

/* FebriDx four-stage training illustrations reuse the same reference-based device. */
function febridxVisualGuide(sec){
 const steps=[
  ["Collect fingerstick capillary blood","collection","Identify the green collection stem above the arched protective cover. Follow the current FebriDx IFU for filling."],
  ["Identify all device components","ready","Locate the upper collection stem, central oval transfer zone, blue activation button and vertical T/C result window."],
  ["Transfer sample and release buffer","transfer","Use the central transfer area and lower blue activation button in the manufacturer-approved sequence."],
  ["Develop and read result","read","Read the vertical result window at the IFU-specified time. The illustrated colored bands are not a result interpretation."]
 ];
 const cards=steps.map(([title,stage,note],i)=>{
  const images='<div class="device-gallery-image febridx-step-picture">'+febridxDeviceSvg(stage)+'</div>'+
   (stage==="transfer"?'<div class="device-gallery-image febridx-step-picture">'+febridxDeviceSvg("buffer")+'</div>':'');
  return '<article class="device-gallery-step febridx-device-step"><div class="device-gallery-step-head"><span>'+String(i+1)+'</span><strong>'+visualEsc(title)+'</strong></div>'+images+'<p>'+visualEsc(note)+'</p></article>';
 }).join("");
 return '<section class="device-gallery febridx-visual-gallery" aria-label="FebriDx step-by-step device reference">'+
  '<div class="device-gallery-heading"><div><span>VISUAL TRAINING REFERENCE</span><h2>FebriDx · sample testing</h2><p>Collection stem → Transfer area → Blue activation → Vertical result window</p></div><span class="device-gallery-count">4 STEPS</span></div>'+
  '<div class="device-gallery-grid">'+cards+'</div>'+
  '<p class="device-gallery-note">Device illustration follows the supplied component reference. Open FebriDx Patient testing for collection, activation and read timing; open Result interpretation to check the C, MxA and CRP lines.</p></section>';
}

function visualGuide(sec){
 if(!sec||!specs[sec.id]||!visualStepsText[sec.id])return "";
 if(sec.id==="clinitek")return clinitekVisualGuide(sec);
 if(sec.id==="febridx")return febridxVisualGuide(sec);
 if(sec.id==="sysmex")return sysmexVisualGuide(sec);
 const id=sec.id,arr=visualStepsText[id],med=collection[id]||[],archive=!!sec.archived;
 const title=archive?"Historical consumable reference":"Specimen to instrument · visual steps";
 let steps=arr.map((step,i)=>{
   let visual='';
   if(i===0){
     visual='<div class="device-gallery-specimens">'+med.map(x=>'<div class="device-gallery-media">'+mediaSvg(x[0])+'<small>'+visualEsc(x[1])+'</small></div>').join('')+'</div>';
   }else if(i===1) visual='<div class="device-gallery-image">'+(id==="torch"||id==="spotfire"?(window.LAB_BIOFIRE_ART?.kit?.()||""):kitShape(id,false,"patient"))+'</div>';
   else if(i===2)visual='<div class="device-gallery-image">'+(id==="torch"||id==="spotfire"?(window.LAB_BIOFIRE_ART?.station?.("ready")||""):kitShape(id,true,"patient"))+'</div>';
   else visual='<div class="device-gallery-image device-gallery-analyzer">'+
     ((id==="torch"||id==="spotfire")?window.LAB_BIOFIRE_ART?.analyzer?.(id):illustratedSvg(body(specs[id].shape,specs[id].accent),id+" device representation",id==="pathfast"?"0 0 740 350":"0 0 740 310"))+'</div>';
   return '<article class="device-gallery-step"><div class="device-gallery-step-head"><span>'+String(i+1)+'</span><strong>'+visualEsc(step[0])+'</strong></div>'+
   visual+'<p>'+visualEsc(step[1])+'</p></article>';
 }).join('');
 return '<section class="device-gallery" aria-label="Step-by-step illustrated '+visualEsc(sec.title)+' reference">'+
 '<div class="device-gallery-heading"><div><span>VISUAL TRAINING REFERENCE</span><h2>'+title+'</h2><p>'+visualEsc(sec.title)+' · '+(archive?'Archived reference only':'Select the exact assay before testing')+'</p></div><span class="device-gallery-count">4 STEPS</span></div>'+
 (archive?'<p class="device-gallery-archive">Archived device: informational reference only. Do not use for current patient testing.</p>':'')+
 '<div class="device-gallery-grid">'+steps+'</div>'+
 '<p class="device-gallery-note">Verify the correct panel, collection materials, sample ports, lot and assay requirements in the approved IFU.</p></section>';
}

window.LAB_EQUIPMENT_ART={coagSenseDeviceSvg:coagSenseDeviceSvg,coagSenseDeviceMarkup:coagSenseDeviceMarkup,clinitekDeviceMarkup:clinitekDeviceMarkup,clinitekDeviceSvg:clinitekDeviceSvg,sysmexDeviceSvg:sysmexDeviceSvg,sysmexDeviceMarkup:sysmexDeviceMarkup,piccoloDeviceSvg:piccoloDeviceSvg,pathfastActionVisual:pathfastActionVisual,pathfastMachineStateSvg:pathfastMachineStateSvg,pathfastRackSvg:pathfastRackSvg,render:render,ids:Object.keys(specs),piccoloVisual:piccoloVisual,piccoloDiscSvg:piccoloDiscSvg,piccoloPipetteSvg:piccoloPipetteSvg,specimenGuide:specimenGuide,mediaSvg:mediaSvg,sofiaSwabMarkup:sofiaSwabMarkup,kitShape:kitShape,kitScene:kitScene,workflowVisual:workflowVisual,inlineKitVisual:inlineKitVisual,clinitekKit:clinitekKit,visualGuide:visualGuide,febridxDeviceSvg:febridxDeviceSvg};
})();