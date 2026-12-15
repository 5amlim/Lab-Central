/* PATHFAST CAL/QC: 28-day reference, reagent material guide, and six-lane rack.
   Drawings are simplified and intentionally not to scale. */
(function(){
"use strict";
const lanes=[
 {name:"CAL 1",tone:"#e2f1fb",ink:"#226c97",well:"#a9d8fa"},
 {name:"CAL 1",tone:"#e2f1fb",ink:"#226c97",well:"#a9d8fa"},
 {name:"CAL 2",tone:"#eee9fa",ink:"#76569e",well:"#d1c3f3"},
 {name:"CAL 2",tone:"#eee9fa",ink:"#76569e",well:"#d1c3f3"},
 {name:"QC 1",tone:"#fff0d6",ink:"#a67324",well:"#f4d082"},
 {name:"QC 2",tone:"#e3f5ec",ink:"#19755e",well:"#a8e1c5"}
];
const groups=[
{id:"troponin",label:"hs-Troponin I",analytes:["hs-Troponin I"],qc:"Bio-Rad Liquichek Cardiac Markers Plus",catalog:"PF1261-KUS",vials:[["QC1 · LANE 5","CONTROL LEVEL 1","146","LEVEL 1"],["QC2 · LANE 6","CONTROL LEVEL 3","148","LEVEL 3"]]},
{id:"ntprobnp",label:"NT-proBNP",analytes:["NT-proBNP"],qc:"Bio-Rad Liquichek Cardiac Markers Plus",catalog:"PF1061-KUS",vials:[["QC1 · LANE 5","CONTROL LEVEL 1","146","LEVEL 1"],["QC2 · LANE 6","CONTROL LEVEL 3","148","LEVEL 3"]]},
{id:"ddimer",label:"D-dimer",analytes:["D-dimer"],qc:"Bio-Rad Liquichek D-dimer",catalog:"PF1051-KUS",vials:[["QC1 · LANE 5","LEVEL LOW","27100","LOW"],["QC2 · LANE 6","LEVEL 1","27101","LEVEL 1"]]}
];
function esc(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function defs(){return '<defs>'+
 '<linearGradient id="pfxmetal" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#f6fafc"/><stop offset=".5" stop-color="#bfcdd6"/><stop offset="1" stop-color="#eaf1f6"/></linearGradient>'+
 '<linearGradient id="pfxglass" x1="0" x2=".8" y1="0" y2="1"><stop stop-color="#e9f2f7" stop-opacity=".65"/><stop offset=".55" stop-color="#b9d1db" stop-opacity=".23"/><stop offset="1" stop-color="#a9c8d9" stop-opacity=".6"/></linearGradient>'+
 '<linearGradient id="pfxamber" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#d8a16c"/><stop offset=".5" stop-color="#81502c"/><stop offset="1" stop-color="#b97e49"/></linearGradient>'+
 '</defs>';}
function laneSvg(item,i,filled=false){
 const x=31+i*145, cx=x+62;
 let codes='';
 for(let j=0;j<9;j++)codes+='<rect x="'+(x+36+j*5)+'" y="171" width="'+(j%3===0?3:1.5)+'" height="'+(j%2?19:24)+'" fill="#d0dbe2"/>';
 const sample=filled?
  '<rect x="'+(x+24)+'" y="352" width="76" height="45" rx="7" fill="'+item.well+'" stroke="'+item.ink+'" stroke-width="2.4"/>'+
  '<rect x="'+(x+30)+'" y="357" width="64" height="32" rx="5" fill="'+item.tone+'" opacity=".94"/>'+
  '<text x="'+cx+'" y="378" text-anchor="middle" font-weight="900" font-size="14" fill="'+item.ink+'">'+item.name+'</text>':
  '<rect x="'+(x+24)+'" y="352" width="76" height="45" rx="7" fill="#f6fbfe" stroke="#9ab6c6" stroke-width="2.4"/>'+
  '<rect x="'+(x+30)+'" y="357" width="64" height="32" rx="5" fill="#e8f2f6" stroke="#c8dce5" stroke-width="1"/>'+
  '<path d="M'+(x+34)+' 361 L'+(x+43)+' 361" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>'+
  '<text x="'+cx+'" y="378" text-anchor="middle" font-weight="800" font-size="11" fill="#7190a2">EMPTY</text>';
 return '<g role="group" aria-label="Lane '+(i+1)+' '+item.name+', '+(filled?'matching calibrator or QC added':'sample well empty')+'">'+
 '<rect x="'+x+'" y="8" width="123" height="59" rx="10" fill="'+item.tone+'" stroke="'+item.ink+'" stroke-opacity=".35"/>'+
 '<text x="'+cx+'" y="31" text-anchor="middle" font-size="12" font-weight="850" fill="'+item.ink+'">LANE '+(i+1)+'</text>'+
 '<text x="'+cx+'" y="54" text-anchor="middle" font-size="18" font-weight="900" fill="'+item.ink+'">'+item.name+'</text>'+
 '<rect x="'+(x-2)+'" y="90" width="127" height="315" rx="10" fill="#c8d5dc" stroke="#9db2bf" stroke-width="2"/>'+
 '<rect x="'+(x+7)+'" y="100" width="110" height="296" rx="6" fill="url(#pfxmetal)" stroke="#fff"/>'+
 '<rect x="'+(x+21)+'" y="110" width="82" height="237" rx="6" fill="#1e2b36" stroke="#13212d"/>'+
 '<rect x="'+(x+21)+'" y="111" width="82" height="15" rx="3" fill="#d34b4a"/>'+
 '<rect x="'+(x+27)+'" y="132" width="70" height="25" rx="3" fill="#394853"/>'+
 '<text x="'+cx+'" y="149" text-anchor="middle" font-size="9.8" fill="#e5ebed" font-weight="800">PATHFAST</text>'+
 codes+
 '<circle cx="'+cx+'" cy="303" r="17" fill="#141e26" stroke="#899faa" stroke-width="3"/>'+
 '<circle cx="'+cx+'" cy="303" r="7" fill="#455765"/>'+
 sample+
 '</g>';
}
/* Small source-vial illustrations directly beneath their own sample wells.
   Two CAL 2 lane illustrations represent repeat transfers from ONE mixed vial. */
function laneSourceVial(item,i,group){
 const x=31+i*145,cx=x+62;
 const isCal1=i<2,isCal2=i>=2&&i<4;
 const dimer=group?.id==='ddimer',trop=group?.id==='troponin';
 const qcLevel=i===4?(dimer?'Low':trop?'Level 1B':'Level 1'):(dimer?'Level 1':'Level 3');
 const qcFile=i===4?(dimer?'d-dimer-low.webp':trop?'cardiac-level-1b.webp':'cardiac-level-1.webp'):(dimer?'d-dimer-level-1.webp':'cardiac-level-3.webp');
 const lower=isCal1?'LIQUID':isCal2?'MIXED':'QC'+(i-3)+' · '+qcLevel;
 const vial=(isCal1||isCal2)?'<svg x="'+(cx-43)+'" y="402" width="86" height="112" viewBox="0 0 100 146" aria-hidden="true">'+calBottleArt(isCal1?'cal1':'mixed',group)+'</svg>':
 '<image class="pf-rack-qc-photo" href="assets/pathfast-qc/'+qcFile+'" x="'+(cx-52)+'" y="405" width="104" height="109" preserveAspectRatio="xMidYMid meet" aria-hidden="true"/>';

 return '<g transform="translate(0 76)" role="group" aria-label="Lane '+(i+1)+' source: '+(isCal1?'CAL 1 liquid':isCal2?'Same single reconstituted CAL 2 vial as the other CAL 2 lane':('Bio-Rad QC'+(i-3)+' '+esc(qcLevel)))+'">'+
  '<path d="M'+cx+' 400 V348" stroke="'+item.ink+'" stroke-width="2.4" stroke-dasharray="5 5" fill="none" opacity=".78"/>'+
  '<path d="M'+(cx-7)+' 357 L'+cx+' 348 L'+(cx+7)+' 357" stroke="'+item.ink+'" stroke-width="2.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<path d="M'+cx+' 367 C'+(cx-8)+' 377 '+(cx-9)+' 382 '+(cx-8)+' 387 Q'+cx+' 402 '+(cx+8)+' 387 C'+(cx+10)+' 381 '+(cx+6)+' 373 '+cx+' 367Z" fill="'+item.well+'" stroke="'+item.ink+'" stroke-width="2"/>'+
  '<path d="M'+(cx-3)+' 377q-4 6-1 11" stroke="#fff" stroke-width="2" opacity=".85" fill="none"/>'+
  vial+
  '<text x="'+cx+'" y="528" text-anchor="middle" fill="#42687e" font-weight="800" font-size="11">'+lower+'</text>'+
 '</g>';
}
function rack(filled=false,group=null,showVials=false){
 const vials=showVials?lanes.map((item,i)=>laneSourceVial(item,i,group)).join(''):'';
 const height=showVials?610:441;
 const label=filled?'FRONT · MATERIALS ADDED TO SAMPLE WELLS':'FRONT · SAMPLE WELLS EMPTY BEFORE DISPENSING';
 return '<div class="pf-rack-scroll" role="region" tabindex="0" aria-label="Six cartridge loading positions, horizontally scrollable">'+
 '<svg class="pf-rack-svg'+(showVials?' pf-rack-with-vials':'')+'" viewBox="0 0 940 '+height+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(filled?'PATHFAST six-lane rack after adding matching calibrators and QC materials':'PATHFAST six-lane rack with all six transparent sample wells empty')+(showVials?'; a matching source vial and upward droplet under each lane':'')+'">'+
 defs()+
 '<rect x="17" y="83" width="892" height="331" rx="17" fill="#dbe7ec" stroke="#9cabb6" stroke-width="4"/>'+
 '<rect x="25" y="92" width="876" height="311" rx="13" fill="#cfdae2" stroke="#f9fcfd" stroke-width="2"/>'+
 lanes.map((item,i)=>laneSvg(item,i,filled)).join('')+
 vials+
 (showVials?'':'<text x="469" y="434" text-anchor="middle" fill="#698091" font-size="11" letter-spacing="1.5" font-weight="850">'+label+'</text>')+'</svg></div>'+
 (showVials?'<p class="pf-rack-transfer-note"><strong>CAL 2 lanes 3 and 4:</strong> Both transfers use the <strong>same single reconstituted vial</strong>, not two separately mixed vials. The two vial icons represent the shared source for each cartridge well.</p>':'');
}
// Bottle artwork based on the user's physical PATHFAST D-Dimer kit photograph.
// Other assays use the same visual template; verify their actual packaging and labels.
function calBottleArt(kind,group){
 const one=kind==='cal1',mixed=kind==='mixed',dimer=group?.id==='ddimer';
 const title=dimer?'D-Dimer':group?.id==='troponin'?'hs-cTnI':group?.id==='ntprobnp'?'NT-proBNP':'Calibrator';
 const ref=dimer?(one?'PF1051-2US':'PF1051-3US'):'';
 const top=one?4:18, capBottom=one?67:71, shoulder=capBottom+4;
 const body=one?'#98542b':'#d6e1e3',edge=one?'#73431f':'#99adb0';
 const cap=one?'#eeece0':'#e74418',rib=one?'#c9c7ba':'#ad2d13',shine=one?'#fffdf2':'#ff7842';
 return '<g data-cal-bottle="'+kind+'" transform="translate(3 0) scale(.94 1)">'+
 '<ellipse cx="50" cy="139" rx="29" ry="4" fill="#81949b" opacity=".19"/>'+
 '<path d="M25 '+(shoulder-3)+' Q19 '+shoulder+' 19 '+(shoulder+10)+' L19 126 Q20 136 29 138 H71 Q81 135 81 126 V'+(shoulder+10)+' Q81 '+shoulder+' 75 '+(shoulder-3)+'Z" fill="'+body+'" stroke="'+edge+'" stroke-width="1.3"/>'+
 (one?'<path d="M23 86V126Q24 132 31 133H69Q76 132 77 126V86Z" fill="#a45b30"/><path d="M24 82V122" stroke="#d5a179" stroke-width="3" opacity=".65"/>':
 '<path d="M23 80V126Q24 133 31 134H69Q76 132 77 126V80" fill="#f4f9f9" opacity=".76"/>'+
 (mixed?'<path d="M23 109Q50 107 77 109V126Q76 133 69 134H31Q24 133 23 126Z" fill="#46a9b9" stroke="#238a9e" stroke-width=".6"/><path d="M25 121V126Q26 130 32 131" fill="none" stroke="#b8e9ed" stroke-width="2" opacity=".85"/>':'<path d="M25 127Q37 123 49 127T75 127V131Q50 136 25 131Z" fill="#e7e2d8" stroke="#c9c4b9" stroke-width=".6"/>')+
 '<path d="M23 80V122" stroke="#fff" stroke-width="3" opacity=".8"/>')+
 '<g transform="translate(0 -8)"><path d="M20 86Q50 91 80 86V124Q50 130 20 124Z" fill="#faf8f0" stroke="#d6d2c8" stroke-width=".7"/>'+
 '<text x="24" y="96" font-family="Arial,sans-serif" font-size="6.8" font-weight="800" fill="#282b29">PATHFAST '+esc(title)+'</text>'+
 (ref?'<text x="24" y="103" font-family="Arial,sans-serif" font-size="5.6" fill="#42443f">'+ref+'</text>':'')+
 '<g stroke="#333" stroke-width=".85" fill="none"><rect x="24" y="106" width="32" height="10"/><path d="M44 106v10"/></g>'+
 '<text x="34" y="113.2" font-family="Arial,sans-serif" font-size="6.5" text-anchor="middle" fill="#292c28">CAL</text>'+
 '<text x="50" y="113.2" font-family="Arial,sans-serif" font-size="7.2" font-weight="800" text-anchor="middle" fill="#292c28">'+(one?'1':'2')+'</text>'+
 (dimer?'<text x="59" y="113" font-size="5.7" fill="#444">'+(one?'2 mL':'For 1 mL')+'</text>':'')+
 '<text x="24" y="122" font-family="Arial,sans-serif" font-size="6.3" font-weight="750" fill="#333">PHC Corporation</text></g>'+
 '<rect x="18" y="'+(top+4)+'" width="64" height="'+(capBottom-top-4)+'" rx="7" fill="'+cap+'" stroke="'+rib+'" stroke-width="1.2"/>'+
 Array.from({length:19},(_,i)=>'<path d="M'+(21+i*3.2)+' '+(top+10)+'v'+(capBottom-top-17)+'" stroke="'+rib+'" stroke-width="1" opacity="'+(i%2?.65:.9)+'"/>').join('')+
 '<path d="M20 '+(capBottom-7)+'Q50 '+(capBottom-1)+' 80 '+(capBottom-7)+'" stroke="'+shine+'" stroke-width="2.1" fill="none" opacity=".8"/>'+
 '<ellipse cx="50" cy="'+(top+5)+'" rx="31.5" ry="'+(one?5.5:7.5)+'" fill="'+shine+'" stroke="'+rib+'" stroke-width=".7"/>'+
 (!one?'<ellipse cx="50" cy="'+(top+5)+'" rx="21" ry="4.5" fill="#eb501f" opacity=".85"/>':'')+
 '</g>';
}
function calBottleSvg(kind,group,count=1){
 const description=kind==='cal1'?'Amber CAL 1 bottle with tall white ribbed cap':kind==='mixed'?'Reconstituted CAL 2 clear bottle with orange ribbed cap and blue-green liquid':'CAL 2 powder bottle with orange ribbed cap';
 return '<svg class="pf-material-svg" viewBox="0 0 210 146" role="img" aria-label="'+description+'" xmlns="http://www.w3.org/2000/svg">'+Array.from({length:count},(_,i)=>'<g transform="translate('+(count===1?55:5+i*100)+' 0)">'+calBottleArt(kind,group)+'</g>').join('')+'</svg>';
}
function svgCal1(group){return calBottleSvg('cal1',group);}
function svgCal2(count=2,group){return calBottleSvg('powder',group,count);}
function svgReconstitutedCal2(group){return calBottleSvg('mixed',group);}
function svgDiluent(count=2){
 let out='<svg class="pf-material-svg" viewBox="0 0 210 146" role="img" aria-label="'+(count===1?'One blue liquid buffer diluent vial for CAL 2 reconstitution':'Two blue liquid buffer diluent vials for CAL 2 reconstitution')+'" xmlns="http://www.w3.org/2000/svg">'+defs();
 for(let i=0;i<count;i++){const x=(count===1?82:40+i*90);out+='<ellipse cx="'+(x+28)+'" cy="134" rx="27" ry="6" fill="#dce5eb"/>'+
 '<rect x="'+(x+6)+'" y="18" width="44" height="26" rx="5" fill="#438cc8" stroke="#286fa7" stroke-width="2"/>'+
 '<rect x="'+(x+10)+'" y="44" width="36" height="82" rx="7" fill="url(#pfxglass)" stroke="#90b3c8" stroke-width="2"/>'+
 '<rect x="'+(x+12)+'" y="76" width="32" height="45" rx="4" fill="#86c7ef" opacity=".78"/>'+
 '<rect x="'+(x+12)+'" y="55" width="32" height="28" rx="3" fill="#ecf8fc" stroke="#b5d8e9"/>'+
 '<text x="'+(x+28)+'" y="73" text-anchor="middle" font-size="8" font-weight="900" fill="#2877a9">DILUENT</text>';}
 return out+'</svg>';
}

function cal2MixIllustration(group){
 function bottle(x,kind){
  if(kind!=='diluent')return '<svg x="'+(x-4)+'" y="35" width="88" height="112" viewBox="0 0 100 146">'+calBottleArt(kind,group)+'</svg>';
  const powder=kind==="powder",diluent=kind==="diluent";
  const label=powder?"CAL 2":diluent?"BLUE":"MIXED";
  return '<g transform="translate('+x+',35)">'+
    '<rect x="18" y="0" width="43" height="23" rx="5" fill="'+(diluent?"#3b98ca":"#dce3e9")+'" stroke="#94aab6" stroke-width="2"/>'+
    '<rect x="21" y="23" width="37" height="81" rx="7" fill="#e7eef3" stroke="#93afbc" stroke-width="2"/>'+
    (powder?'<path d="M26 94h27v7H26z" fill="#e5e1d9"/>':
    '<rect x="26" y="'+(diluent?61:53)+'" width="27" height="'+(diluent?40:48)+'" rx="3" fill="'+(diluent?"#70c4e9":"#59bee9")+'"/>')+
    '<rect x="24" y="45" width="31" height="24" rx="2" fill="#fff" opacity=".95"/>'+
    '<text x="40" y="60" font-size="9" font-weight="900" text-anchor="middle" fill="#536b95">'+label+'</text></g>';
 }
 const pair=["ONE VIAL"].map((key,i)=>'<g transform="translate('+(i*445)+',0)">'+
  '<rect x="4" y="3" width="430" height="177" rx="12" fill="#f8fafc" stroke="#d0dfe8" stroke-width="2"/>'+
  '<rect x="4" y="3" width="430" height="30" rx="12" fill="#edf3fa"/>'+
  '<text x="18" y="23" font-size="14" font-weight="900" fill="#375774">CAL 2</text>'+
  '<text x="414" y="23" font-size="14" font-weight="900" text-anchor="end" fill="#765aa0">1 VIAL</text>'+
  bottle(25,"powder")+bottle(156,"diluent")+bottle(328,"mixed")+
  '<text x="137" y="101" font-size="29" text-anchor="middle" fill="#4b94b4" font-weight="800">+</text>'+
  '<text x="287" y="101" font-size="30" text-anchor="middle" fill="#4b94b4" font-weight="850">→</text>'+
  '<text x="65" y="164" font-size="11" font-weight="800" text-anchor="middle" fill="#6c6692">Powder</text>'+
  '<text x="195" y="164" font-size="11" font-weight="800" text-anchor="middle" fill="#267da6">Blue diluent</text>'+
  '<text x="368" y="157" font-size="11" font-weight="850" text-anchor="middle" fill="#546d98">Reconstituted</text>'+
  '<rect x="320" y="165" width="96" height="18" rx="8" fill="#ede7f9" stroke="#c5b3e1" stroke-width="1.3"/>'+
  '<text x="368" y="178" text-anchor="middle" font-size="10.8" font-weight="900" fill="#76519c">LANES 3 + 4</text></g>').join('');
 return '<figure class="pf-cal2-mix-diagram"><header><strong>CAL 2 reconstitution</strong><span class="pf-cal-one-vial">1 vial only · reserve the unopened second vial</span></header>'+
  '<svg role="img" aria-label="Reconstitute a single CAL 2 powder vial with one matching blue diluent for both duplicate CAL 2 calibration cartridges." xmlns="http://www.w3.org/2000/svg" viewBox="0 0 445 190">'+pair+'</svg>'+
  '<figcaption><strong>One prepared vial supplies BOTH CAL 2 cartridges (lanes 3 and 4).</strong> Reconstitute only one CAL 2 powder vial with one matching diluent. After use, cap, label and promptly freeze remaining prepared material when allowed by the selected assay IFU. Keep the second powder and diluent unopened.</figcaption></figure>';
}
/* Foil-pouch packaging shown in the user reference photograph.
   Each single-use assay cartridge is individually protected in its own sealed pouch. */
/* One kit box contains six matching assay cartridges. Schematic packaging
   rather than six individually packaged pouches; the box opens to show contents. */
function cartridgePack(group){
 const label=esc(group.label);
 const printed=group.id==='troponin'?'hs-cTnI':group.id==='ntprobnp'?'NTproBNP':'D-dimer';
 const folds=Array.from({length:23},(_,i)=>{
   const x=256+i*13;
   return '<path d="M'+x+' 318l2 19" stroke="'+(i%3===0?'#b3bbc0':'#e4e8eb')+'" stroke-width="'+(i%3===0?2:1)+'" opacity=".72"/>';
 }).join('');
 const cartridgeWells=Array.from({length:7},(_,i)=>{
   const x=295+i*29;
   return '<rect x="'+x+'" y="112" width="18" height="39" rx="5" fill="'+(i%2?'#6b777c':'#818d91')+'" stroke="#a7b3ba" stroke-width="1.7" opacity=".74"/>';
 }).join('');
 const crimp=Array.from({length:26},(_,i)=>'<path d="M'+(260+i*10.4)+' 33v13" stroke="'+(i%3===0?'#777e83':'#505a60')+'" stroke-width="1.3"/>').join('');
 return '<figure class="pf-cartridge-pack pf-cartridge-pouch"><header><strong>PATHFAST reagent cartridge packaging</strong>'+
  '<span>1 WHOLE SMALL BOX · 6 CARTRIDGES · '+label+'</span></header>'+
  '<svg role="img" aria-label="Silver and black PATHFAST '+label+' foil pouch reference shown alongside a note: six cartridges, one whole small box." xmlns="http://www.w3.org/2000/svg" viewBox="0 0 790 360">'+
  '<defs>'+
   '<linearGradient id="pf-pouch-foil" x1="0" y1="0" x2=".9" y2=".14"><stop stop-color="#fdfefe"/><stop offset=".14" stop-color="#b3c0c8"/><stop offset=".34" stop-color="#f9fbfc"/><stop offset=".64" stop-color="#d1dbe1"/><stop offset=".82" stop-color="#f5f7f8"/><stop offset="1" stop-color="#adbcc5"/></linearGradient>'+
   '<linearGradient id="pf-pouch-dark" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0b0f12"/><stop offset=".4" stop-color="#252c30"/><stop offset=".72" stop-color="#0a0c0e"/><stop offset="1" stop-color="#42494e"/></linearGradient>'+
   '<linearGradient id="pf-pouch-window" x1="0" y1="0" x2="1" y2=".7"><stop stop-color="#151e21"/><stop offset=".5" stop-color="#4d565a" stop-opacity=".9"/><stop offset="1" stop-color="#20272a"/></linearGradient>'+
  '</defs>'+
  '<ellipse cx="406" cy="347" rx="186" ry="11" fill="#c5d5df" opacity=".5"/>'+
  /* Pouch outer sealed silver body and uneven crimping. */
  '<path d="M257 19Q251 20 250 31L239 300Q235 329 252 337L551 339Q567 333 563 313L554 38Q551 19 540 17Z" fill="url(#pf-pouch-foil)" stroke="#83949e" stroke-width="2.7"/>'+
  '<path d="M251 25L547 23L551 53L247 54Z" fill="url(#pf-pouch-dark)" stroke="#3d484e" stroke-width="3"/>'+crimp+
  '<path d="M256 326L552 327" fill="none" stroke="#f9fcfe" stroke-width="3"/>'+folds+
  /* Actual black hinged top and long cassette visible behind translucent upper pouch. */
  '<path d="M267 42L543 40L537 154L265 157Z" fill="url(#pf-pouch-window)" stroke="#48565d" stroke-width="3"/>'+
  cartridgeWells+
  '<path d="M272 46H536V99Q532 109 525 113L289 113Q275 105 272 92Z" fill="url(#pf-pouch-dark)" stroke="#4e575b" stroke-width="2.6"/>'+
  '<path d="M290 57Q337 51 385 56H526" fill="none" stroke="#879198" stroke-opacity=".52" stroke-width="2"/>'+
  '<path d="M281 116L524 115" fill="none" stroke="#0b1317" stroke-width="9" opacity=".5"/>'+
  '<path d="M274 150L538 151L545 320L251 317Z" fill="#e7eef2" opacity=".87"/>'+
  '<path d="M270 153L280 306" stroke="#fff" stroke-width="9" opacity=".5"/>'+
  '<path d="M529 156L541 309" stroke="#b0bbc2" stroke-width="8" opacity=".45"/>'+
  /* The assay name is on a long dark label, like the supplied NTproBNP pouch. */
  '<rect x="289" y="181" width="236" height="36" rx="5" fill="#2e3438"/>'+
  '<text x="306" y="203" font-family="Arial,sans-serif" font-size="16" font-weight="900" letter-spacing="2.2" fill="#fff">PATHFAST</text>'+
  '<text x="507" y="203" text-anchor="end" font-family="Arial,sans-serif" font-size="15" font-weight="850" fill="#f3f6f8">'+esc(printed)+'</text>'+
  '<text x="406" y="245" text-anchor="middle" fill="#4e5963" font-size="12" font-weight="700">Keep this side up</text>'+
  '<rect x="287" y="257" width="239" height="46" rx="3" fill="#e7ebee" stroke="#6e808b" stroke-width="1.6"/>'+
  '<text x="300" y="275" font-size="12" font-weight="750" fill="#41515b">CARTRIDGE</text>'+
  '<path d="M289 282H521" stroke="#a1adb6" stroke-width="1"/>'+
  '<text x="300" y="296" font-size="11" fill="#5a6b76">VERIFY ASSAY / LOT / EXPIRATION</text>'+
  '<path d="M250 303L282 331" stroke="#fff" opacity=".53" stroke-width="5"/>'+
  /* Simple note next to the original illustration; one box, not six pouches. */
  '<rect x="584" y="106" width="177" height="157" rx="14" fill="#eff8fa" stroke="#bedbe5" stroke-width="2"/>'+
  '<text x="672" y="137" font-size="11" text-anchor="middle" letter-spacing="1.2" font-weight="900" fill="#42768b">KIT QUANTITY</text>'+
  '<text x="672" y="174" font-size="24" text-anchor="middle" font-weight="900" fill="#1d647d">SIX</text>'+
  '<text x="672" y="194" font-size="15" text-anchor="middle" font-weight="850" fill="#2d667f">CARTRIDGES</text>'+
  '<path d="M612 207H733" stroke="#bedbe5" stroke-width="2"/>'+
  '<text x="672" y="228" font-size="13" text-anchor="middle" font-weight="900" fill="#2d7382">ONE WHOLE</text>'+
  '<text x="672" y="247" font-size="13" text-anchor="middle" font-weight="900" fill="#2d7382">SMALL BOX</text>'+
  '<text x="408" y="354" text-anchor="middle" fill="#688497" font-size="10.5" font-weight="800">ILLUSTRATION OF ONE SEALED FOIL POUCH</text>'+
  '</svg>'+
  '<figcaption><strong>One small box = six cartridges.</strong> Check the assay, LOT, expiration and sealed packaging before use.</figcaption></figure>';
}
function svgQC(kind){
 const tint=kind==="cardiac"?"#ae3d49":"#855a9b",label=kind==="cardiac"?"CARDIAC":"D-DIMER";
 let out='<svg class="pf-material-svg" viewBox="0 0 210 146" role="img" aria-label="Two Bio-Rad '+label+' control vials, quality control materials with assay-specific level choices" xmlns="http://www.w3.org/2000/svg">'+defs();
 for(let i=0;i<2;i++){let x=36+i*91;out+='<ellipse cx="'+(x+30)+'" cy="134" rx="28" ry="5" fill="#d6dfe7"/>'+
 '<rect x="'+(x+7)+'" y="11" width="46" height="31" rx="7" fill="'+(i?"#eef1f4":"#dce4e8")+'" stroke="#8d9fa9" stroke-width="2"/>'+
 '<rect x="'+(x+10)+'" y="41" width="40" height="85" rx="7" fill="url(#pfxamber)" stroke="#805d45" stroke-width="2"/>'+
 '<rect x="'+(x+13)+'" y="67" width="34" height="41" rx="3" fill="#f9f6f3"/>'+
 '<rect x="'+(x+13)+'" y="67" width="34" height="9" rx="2" fill="'+tint+'"/>'+
 '<text x="'+(x+30)+'" y="85" font-size="7" font-weight="900" text-anchor="middle" fill="#83565c">Bio-Rad</text>'+
 '<text x="'+(x+30)+'" y="95" font-size="8.5" font-weight="900" text-anchor="middle" fill="#594f58">QC '+(i+1)+'</text>';}
 return out+'</svg>';
}
function material(label,tag,description,svg,color,laneTag=''){
 return '<article class="pf-material-card '+(color||"")+'">'+
 (laneTag?'<span class="pf-material-lane-tag">'+esc(laneTag)+'</span>':'')+
 '<div class="pf-material-figure">'+svg+'</div>'+
 '<div class="pf-material-detail"><span class="pf-material-tag">'+esc(tag)+'</span><h4>'+esc(label)+'</h4><p>'+esc(description)+'</p></div></article>';
}
function status(group){
 return '<div class="pf-subtitle">Verify analyzer calibration and QC status</div>'+
  '<div class="pf-analyte-states">'+group.analytes.map(function(a){
    return '<div class="pf-analyte-row"><strong>'+esc(a)+'</strong><div class="pf-state-box">'+
    '<span class="pf-state-pill ready">'+esc(a)+'</span><div><b>Check the instrument</b>'+
    '<small>Confirm the analyzer status and acceptable QC results before patient testing.</small></div></div></div>';
  }).join('')+'</div>';
}
function qcVialArt(group,v,index){
 const d=group.id==="ddimer", low=d&&index===0, level1b=!d&&String(v[3]||"").toUpperCase()==="LEVEL 1B";
 const cap=level1b?"#ffd629":low?"#0ab4b4":index===1&&!d?"#26262b":"#f7f8f9";
 const edge=level1b?"#d7a914":low?"#06918f":index===1&&!d?"#202127":"#d4d8dc";
 const stripe=d?"#5da8d1":level1b?"#a875ac":index===1?"#b877ab":"#d65a5f";
 const number=level1b?"1B":low?"L":index===0?"1":d?"1":"3";
 const family=d?"D-dimer Control":"Cardiac Markers Plus";
 return '<svg class="pf-qc-bottle-art" viewBox="0 0 180 188" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(group.qc)+' '+esc(v[1])+' vial, '+(level1b?"yellow":low?"teal":index===1&&!d?"black":"white")+' cap">'+
 '<ellipse cx="90" cy="176" rx="49" ry="7" fill="#cad7de" opacity=".7"/>'+
 '<rect x="54" y="22" width="72" height="45" rx="19" fill="'+cap+'" stroke="'+edge+'" stroke-width="2"/>'+
 Array.from({length:15},(_,n)=>'<path d="M'+(57+n*4.6)+' 34v25" stroke="'+(level1b?"#eac554":low?"#50cccc":index===1&&!d?"#56565b":"#dadfe3")+'" stroke-width=".8" opacity=".8"/>').join('')+
 '<ellipse cx="90" cy="26" rx="24" ry="8.5" fill="#a1a8b7" stroke="#858d99" stroke-width="1.2"/>'+
 '<path d="M61 64C61 72 52 80 52 90V151Q52 168 67 168H113Q128 168 128 151V90C128 80 119 72 119 64Z" fill="#79492e" stroke="#64432f" stroke-width="2"/>'+
 '<path d="M59 83C57 116 57 144 60 156" stroke="#e9c096" stroke-width="6" opacity=".45" stroke-linecap="round"/>'+
 '<path d="M119 86v67" stroke="#322d2b" stroke-width="6" opacity=".22"/>'+
 '<rect x="54" y="98" width="72" height="53" rx="4" fill="#fcfcfc" stroke="#e8e9eb"/>'+
 '<rect x="54" y="98" width="72" height="10" fill="'+stripe+'"/>'+
 '<text x="90" y="106" font-size="6.6" font-weight="900" text-anchor="middle" fill="#fff">Liquichek™</text>'+
 '<rect x="57" y="111" width="17" height="8" rx="2" fill="#5c997d"/><text x="65.5" y="116.7" font-size="5" font-weight="800" text-anchor="middle" fill="#fff">BIO-RAD</text>'+
 '<text x="63" y="144" font-size="'+(level1b?25:29)+'" font-weight="900" fill="'+(d?"#267eb7":"#a14a79")+'">'+number+'</text>'+
 '<text x="96" y="126" font-size="7" font-weight="800" text-anchor="middle" fill="#37617a">'+(d?"D-DIMER":"CARDIAC")+'</text>'+
 '<text x="96" y="137" font-size="6.6" font-weight="750" text-anchor="middle" fill="#37617a">'+(d?"CONTROL":"MARKERS")+'</text>'+
 '<text x="96" y="146" font-size="6.8" font-weight="850" text-anchor="middle" fill="#37617a">'+(level1b?'LEVEL 1B':'#'+esc(v[2]))+'</text></svg>';
}
function cardiacQcCapArt(second=false,groupId='cardiac'){
 const id='pf-cap-'+groupId+(second?'-marked':'-clean');
 const marks=second?'<path d="M46 43L74 71M74 43L46 71" stroke="#192127" stroke-width="5" stroke-linecap="round" fill="none"/>':'';
 return '<figure class="pf-qc-cap-example"><svg viewBox="0 0 120 120" role="img" aria-label="'+(second?'Top view of a yellow cardiac Level 1B cap with one large X mark':'Top view of an unmarked yellow cardiac Level 1B cap')+'" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><radialGradient id="'+id+'-gold" cx=".37" cy=".25" r=".78"><stop stop-color="#fff196"/><stop offset=".47" stop-color="#f8d339"/><stop offset=".84" stop-color="#e4b41c"/><stop offset="1" stop-color="#b98d12"/></radialGradient><radialGradient id="'+id+'-center" cx=".32" cy=".23" r=".9"><stop stop-color="#e3e7e9"/><stop offset=".52" stop-color="#bbc2c8"/><stop offset="1" stop-color="#8f99a0"/></radialGradient></defs>'+
 '<ellipse cx="60" cy="64" rx="53" ry="53" fill="#253743" opacity=".10"/><circle cx="60" cy="60" r="53" fill="#b8911b" stroke="#a17e12" stroke-width="1"/><circle cx="60" cy="58" r="51" fill="url(#'+id+'-gold)" stroke="#d9ac23" stroke-width="1"/><circle cx="60" cy="58" r="46" fill="none" stroke="#ffed87" stroke-width="1.2" opacity=".8"/><circle cx="60" cy="58" r="29" fill="#d4aa25" stroke="#b78e1e" stroke-width="1"/><circle cx="60" cy="57" r="25.5" fill="url(#'+id+'-center)" stroke="#929da6" stroke-width="1.2"/><path d="M40 48Q56 35 73 44" stroke="#f5f7f8" stroke-width="1.7" stroke-linecap="round" fill="none" opacity=".8"/><path d="M18 42A46 46 0 0 1 40 17" fill="none" stroke="#fff3a4" stroke-width="2.5" stroke-linecap="round" opacity=".65"/>'+marks+'</svg><figcaption>'+(second?'X on cap':'No X on cap')+'</figcaption></figure>';
}
function qcPhotoButton(src,title,caption){
 return '<div class="pf-qc-image-control">'+
  '<button type="button" class="pf-qc-photo-trigger" aria-label="View actual vial photo: '+esc(title)+'">⌕ View vial photo</button>'+
  '<div class="pf-qc-photo-popover" role="tooltip"><img src="'+esc(src)+'" alt="'+esc(title)+'" loading="lazy" width="210" height="210"/><span>'+esc(caption)+'</span></div>'+
  '</div>';
}
function qcGallery(group,gatherOnly=false){
 const isDimer=group.id==="ddimer", isTroponin=group.id==="troponin";
 const photos=isDimer?["d-dimer-low.webp","d-dimer-level-1.webp"]:["cardiac-level-1.webp","cardiac-level-3.webp"];
 function regularVial(v,i){
  const title=group.label+" "+v[1]+" #"+v[2];
  return '<article class="pf-qc-vial '+(isDimer?"pf-qc-dimer":"pf-qc-cardiac")+'">'+
    '<span class="pf-qc-slot">'+esc(v[0])+'</span>'+
    '<div class="pf-qc-bottle-wrap">'+qcVialArt(group,v,i)+'</div>'+
    '<strong class="pf-qc-level">'+esc(v[3])+'</strong>'+
    '<small>'+esc(group.qc)+' · Catalog #'+esc(v[2])+'</small>'+
    qcPhotoButton("assets/pathfast-qc/"+photos[i],"Actual Bio-Rad "+title+" control vial photo",v[1]+" · #"+v[2])+
   '</article>';
 }
 const level1b=["QC1 · LANE 5","CONTROL LEVEL 1B","","LEVEL 1B"];
 const troponinQC1='<article class="pf-qc-vial pf-qc-cardiac pf-qc-choice-card">'+
  '<span class="pf-qc-slot">QC1 · LANE 5</span>'+
  '<div class="pf-qc-choice-caption">Level 1B is the default for Troponin QC1 <small>Level 1 is also acceptable</small></div>'+
  '<div class="pf-qc-choice-options">'+
   '<div class="pf-qc-choice-option">'+
    '<div class="pf-qc-bottle-wrap">'+qcVialArt(group,group.vials[0],0)+'</div>'+
    '<strong class="pf-qc-level">LEVEL 1</strong>'+
    '<small>Bio-Rad Cardiac Markers Plus · #146</small>'+
    qcPhotoButton("assets/pathfast-qc/cardiac-level-1.webp","Actual Bio-Rad Cardiac Level 1 vial photo","CARDIAC LEVEL 1 · #146")+
   '</div>'+
   '<div class="pf-qc-choice-or" aria-label="or">OR</div>'+
   '<div class="pf-qc-choice-option pf-qc-choice-option--default">'+
    '<div class="pf-qc-bottle-wrap">'+qcVialArt(group,level1b,0)+'</div>'+
    '<strong class="pf-qc-level">LEVEL 1B</strong>'+
    '<small>Bio-Rad Cardiac Markers Plus · yellow cap</small>'+
    qcPhotoButton("assets/pathfast-qc/cardiac-level-1b.webp","Actual Bio-Rad Cardiac Level 1B vial photo","CARDIAC LEVEL 1B · yellow cap")+
    '<span class="pf-qc-default-tag">DEFAULT QC1 CONTROL</span>'+
   '</div>'+
  '</div></article>';
 const cards=isTroponin?troponinQC1+regularVial(group.vials[1],1):group.vials.map(regularVial).join("");
 const handling=isDimer
  ?'<div class="pf-qc-policy pf-qc-policy--single" role="note"><span class="pf-qc-policy-kicker">D-DIMER CONTROL HANDLING</span><strong>One use per bottle, then discard</strong><p>Each D-dimer QC bottle, Low (QC1) and Level 1 (QC2), is <b>single-use only</b>. <b>Discard after use.</b> Never refreeze a used D-dimer control bottle.</p></div>'
  :'<section class="pf-qc-policy pf-qc-policy--reuse" aria-label="Cardiac QC vial handling"><span class="pf-qc-policy-kicker">IMPORTANT · CARDIAC QC VIAL TRACKING</span><strong>Check the cap before use.</strong><p>Applies to <b>Cardiac Levels 1, 1B and 3</b> for Troponin and NT-proBNP controls. Yellow Level 1B cap shown.</p><div class="pf-qc-policy-actions"><div><span class="pf-qc-policy-count">01</span><div><b>FIRST USE</b><span><b>No X on cap?</b> Use the vial. Recap and mark a big <b>X on the cap</b> before returning it to the freezer.</span></div>'+cardiacQcCapArt(false,group.id)+'</div><div><span class="pf-qc-policy-count">02</span><div><b>SECOND USE</b><span><b>X already on cap?</b> Use the vial, then <b>discard it</b>. Do not return it to the freezer.</span></div>'+cardiacQcCapArt(true,group.id)+'</div></div></section>';
 if(gatherOnly)return '<div class="pf-qc-vials">'+cards+'</div>';
 return '<div class="pf-freezer"><span>❄</span><span>Bio-Rad QC controls are kept frozen before use. Thaw and gently mix according to the product-specific preparation instructions.</span></div>'+
  '<div class="pf-qc-vials">'+cards+'</div>'+
  '<div class="pf-qc-note pf-qc-lane-note"><strong>QC lane positions</strong><p>Lane 5 = QC1'+(isTroponin?' (<b>Cardiac Level 1B</b> by default; Level 1 also acceptable)':' ('+esc(group.vials[0][3])+')')+'. Lane 6 = QC2 ('+esc(group.vials[1][3])+'). Check the current control lot-specific QC ranges before running.</p></div>'+
  handling;
}
// Temporary preparation checklist, scoped to the selected assay and page session.
const gatherChecks=new Map();
function gatherChecklist(group,qc1,qc2){
 const items=[
  ['cartridges',6,'Cartridges','Refrigerator'],
  ['cal1',1,'CAL 1 bottle','New: fridge · opened: freezer bag'],
  ['cal2',1,'CAL 2 vial','New: fridge + diluent · prepared: freezer'],
  ['controls',2,'Bio-Rad controls','Freezer · '+qc1+' + '+qc2]
 ];
 const checked=gatherChecks.get(group.id)||new Set(),count=checked.size;
 return '<section class="pf-gather-checklist" data-pf-gather-assay="'+esc(group.id)+'" aria-label="Materials to gather"><header class="pf-gather-check-head"><div><h3>Gather your materials</h3><p>Check off each item as you collect it.</p></div><span class="pf-gather-check-count" aria-live="polite">'+count+' of 4</span></header><div class="pf-gather-check-progress" aria-hidden="true"><i style="width:'+count*25+'%"></i></div><div class="pf-gather-check-items">'+items.map(([id,qty,label,storage])=>'<label class="pf-gather-check-row"><input type="checkbox" data-pf-gather-item="'+id+'" '+(checked.has(id)?'checked':'')+'><span class="pf-gather-check-box" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m4 10 4 4 8-8"/></svg></span><span class="pf-gather-check-copy"><strong>'+esc(label)+'</strong><small>'+esc(storage)+'</small></span><b class="pf-gather-check-qty" aria-label="Quantity '+qty+'">'+qty+'<small>QTY</small></b></label>').join('')+'</div><footer class="pf-gather-check-footer"><span data-pf-gather-status>'+ (count===4?'All materials gathered':'Preparation checklist only')+'</span><button type="button" data-pf-gather-reset '+(!count?'disabled':'')+'>Reset</button></footer></section>';
}
function refreshGatherChecklist(list){
 const checked=new Set([...list.querySelectorAll('[data-pf-gather-item]:checked')].map(input=>input.dataset.pfGatherItem));
 gatherChecks.set(list.dataset.pfGatherAssay,checked);
 const count=checked.size;
 list.querySelector('.pf-gather-check-count').textContent=count+' of 4';
 list.querySelector('.pf-gather-check-progress i').style.width=count*25+'%';
 list.querySelector('[data-pf-gather-status]').textContent=count===4?'All materials gathered':'Preparation checklist only';
 list.querySelector('[data-pf-gather-reset]').disabled=count===0;
 list.classList.toggle('is-complete',count===4);
}
function panelContent(group){
 const section=(letter,title,sub,body)=>'<section class="pf-gather-section"><div class="pf-gather-heading"><span class="pf-gather-letter">'+letter+'</span><div><h3>'+title+'</h3><small>'+sub+'</small></div></div>'+body+'</section>';
 const qc1=group.id==='troponin'?'Level 1B (Level 1 if approved)':group.id==='ddimer'?'Low':'Level 1';
 const qc2=group.id==='ddimer'?'Level 1':'Level 3';
 const summary=gatherChecklist(group,qc1,qc2);
 const kit=cartridgePack(group).replace('viewBox="0 0 790 360"','viewBox="224 0 550 360"');
 const gatherItem=(label,art)=>'<div class="pf-cal-source-item">'+art+'<strong>'+esc(label)+'</strong></div>';
 const calibrators='<div class="pf-cal-source-stack">'+
 '<section class="pf-cal-source"><div class="pf-cal-source-heading"><strong>New reagent kit</strong><small>Refrigerator · 2–8°C</small><p>Get one CAL 1, one CAL 2 powder vial and its matching blue diluent.</p></div><div class="pf-cal-source-items three">'+
 gatherItem('CAL 1',svgCal1(group))+gatherItem('CAL 2 powder',svgCal2(1,group))+gatherItem('Blue diluent',svgDiluent(1))+'</div></section>'+
 '<div class="pf-cal-source-or"><span>OR</span></div>'+
 '<section class="pf-cal-source frozen"><div class="pf-cal-source-heading"><strong>Previously used calibrators</strong><small>Freezer · labeled assay bag</small><p>Get CAL 1 and mixed CAL 2. Confirm the reagent lot and that both are still within approved stability limits.</p></div><div class="pf-cal-source-items two">'+
 gatherItem('CAL 1',svgCal1(group))+gatherItem('Mixed CAL 2',svgReconstitutedCal2(group))+'</div></section></div>';

 return '<div class="pf-assay-content pf-panel-content pf-gather-materials" aria-label="'+esc(group.label)+' calibration and QC materials">'+summary+
 section('A','Reagent cartridges','Refrigerator · 2–8°C',kit)+
 section('B','Calibrators','Choose the matching new kit or stored calibrators',calibrators+'<p class="pf-workflow-note">Bottle illustrations use the D-Dimer kit as a visual reference. Confirm the actual assay and label before use.</p>')+
 section('C','Bio-Rad controls','Freezer · match QC1 and QC2 to '+esc(group.label),qcGallery(group,true))+'</div>';
}
const workflow=[
 ['Check the analyte status','Verify assay readiness on the actual analyzer and do not test patients if calibration or QC is due or rejected.'],
 ['Confirm reagent lot and enter CAL/QC','If new lot, scan the kit MC ENTRY card as instructed. For existing lot, confirm reagent lot and select CAL/QC for the applicable assay.'],
 ['Prepare calibrators and controls','Use CAL 1 from the reagent box, reconstitute only one CAL 2 powder vial with one matching blue diluent for both CAL 2 duplicate cartridges, and select the correct Bio-Rad cardiac or D-dimer QC materials.'],
 ['Load the six-lane rack','CAL 1, CAL 1, CAL 2, CAL 2, QC 1, QC 2. Use sample preparation and volumes from the approved assay insert.'],
 ['Run the six cartridges','Slide cartridges into the rack until they click, insert rack and tips, close the cover and follow the analyzer START prompts.'],
 ['Review results and ready state','Accept calibration and both control levels using the current lot-specific criteria. Verify actual analyzer readiness before patient testing.']
];

function storageSymbol(type){
 const freezer=type==="qc"||type==="cal2";
 const color=freezer?"#785e9d":"#258c8c";
 return '<svg class="pf-storage-svg" viewBox="0 0 220 170" role="img" aria-label="'+(type==='cal2'?'Freezer holding the reconstituted CAL 2 vial':type==='qc'?'Freezer holding Bio-Rad quality control vials':'Refrigerator holding unopened PATHFAST materials')+'">'+
 '<rect x="30" y="13" width="158" height="145" rx="16" fill="#e7f2f6" stroke="#91b1bf" stroke-width="4"/>'+
 '<path d="M176 19L198 35V148L176 157Z" fill="#bfd6df" stroke="#91b1bf" stroke-width="3"/>'+
 '<rect x="42" y="25" width="124" height="119" rx="8" fill="#f9fdff" stroke="#bfd5df" stroke-width="2"/>'+
 '<path d="M49 75H159M49 120H159" stroke="#a1c0ce" stroke-width="4"/>'+
 [0,1,2].map(function(i){const x=55+i*35;return '<rect x="'+x+'" y="88" width="25" height="30" rx="5" fill="#eef8fa" stroke="#7fa4b4" stroke-width="2"/>'+
 '<rect x="'+(x+2)+'" y="83" width="21" height="9" rx="3" fill="'+color+'"/>'+
 '<rect x="'+(x+4)+'" y="101" width="17" height="11" rx="2" fill="#fff"/>';}).join('')+
 '<rect x="181" y="70" width="5" height="40" rx="3" fill="#6c96a9"/>'+
 '</svg>';
}
function returnMaterials(group){
 const dimer=group.id==='ddimer',trop=group.id==='troponin';
 const qcPic=(file,label)=>'<div class="pf-storage-item"><img src="assets/pathfast-qc/'+file+'" alt="'+esc(label)+'" loading="lazy"><b>'+label+'</b></div>';
 const calPic=(art,label)=>'<div class="pf-storage-item">'+art+'<b>'+label+'</b></div>';
 const controls=qcPic(dimer?'d-dimer-low.webp':trop?'cardiac-level-1b.webp':'cardiac-level-1.webp',dimer?'QC1 · Low':trop?'QC1 · Level 1B':'QC1 · Level 1')+qcPic(dimer?'d-dimer-level-1.webp':'cardiac-level-3.webp',dimer?'QC2 · Level 1':'QC2 · Level 3');
 const bag='<div class="pf-freezer-bag"><div class="pf-bag-zip" aria-hidden="true"></div><div class="pf-bag-label">'+esc(group.label)+' · reagent LOT / date</div><div class="pf-bag-contents">'+calPic(svgCal1(group),'CAL 1')+calPic(svgReconstitutedCal2(group),'CAL 2 · mixed')+(dimer?'':controls)+'</div></div>';
 return '<section class="pf-return-storage pf-storage-routes" aria-label="Return calibration and QC materials to storage">'+
 '<div class="pf-storage-intro"><strong>Return materials to storage</strong><p>Recap and label each eligible vial. Keep materials organized by assay and reagent lot.</p></div>'+
 '<article class="pf-storage-route"><div class="pf-storage-route-head"><b>Refrigerator · 2–8°C</b><span>Unopened kit and backup materials</span></div><div class="pf-storage-route-visual">'+calPic(svgCal2(1,group),'Unopened CAL 2')+calPic(svgDiluent(1),'Unopened diluent')+'<span class="pf-storage-arrow" aria-hidden="true">→</span>'+storageSymbol('cal')+'</div><p>Return the unopened reagent kit and unused CAL 2 powder and diluent to the refrigerator.</p></article>'+
 '<article class="pf-storage-route"><div class="pf-storage-route-head"><b>Freezer</b><span>Only materials approved for freezing and reuse</span></div><div class="pf-storage-route-visual">'+bag+'<span class="pf-storage-arrow" aria-hidden="true">→</span>'+storageSymbol('cal2')+'</div><p>Return the capped CAL 1 and mixed CAL 2 to the labeled freezer bag. Follow the approved assay-specific storage, stability and freeze/thaw limits. Record preparation date and expiration.</p>'+
 (dimer?'':'<p>Cardiac QC: mark an X on the cap before returning a first-use vial to the bag, if reuse is permitted. Discard after second use. Do not return expired or ineligible controls. '+(trop?'Use the actual approved QC1 level (1B or 1).':'')+'</p>')+'</article>'+
 (dimer?'<article class="pf-storage-route pf-storage-discard"><div class="pf-storage-route-head"><b>Discard after use</b><span>D-dimer QC1 and QC2</span></div><div class="pf-bag-contents">'+controls+'</div><p>Both D-dimer controls are single-use. Do not return either used vial to the freezer.</p></article>':'')+
 '<p class="pf-workflow-note">Follow the current assay IFU, control insert and approved SOP for storage and stability. Never store used single-use controls for reuse. <a href="https://www.phchd.com/eu/ivd/pathfast/ifu/english" target="_blank" rel="noopener noreferrer">Manufacturer IFUs ↗</a></p></section>';
}

let selectedPanel=null;
let panelDropdownOpen=false;
let currentStep=1;
let showAllSteps=true;
let stepMenuOpen=false;
function selectedGroup(){return groups.find(g=>g.id===selectedPanel)||null;}
function panelPicker(){
 const group=selectedGroup();
 return '<div class="pf-panel-control" id="pfPanelControl">'+
 '<div class="pf-panel-prompt"><span class="pf-panel-question">01</span><div><strong>Which panel are you running calibration and QC on?</strong><p>Select the assay panel to see its calibrators, QC materials and six-lane setup.</p></div></div>'+
 '<div class="pf-panel-picker">'+
 '<button type="button" class="pf-panel-trigger'+(group?' has-selection':'')+'" data-pf-panel-trigger aria-haspopup="true" aria-expanded="'+panelDropdownOpen+'" aria-controls="pfPanelOptions">'+
 '<span class="pf-panel-trigger-main"><span class="pf-panel-trigger-kicker">'+(group?'SELECTED PANEL':'SELECT PANEL')+'</span><span class="pf-panel-trigger-value">'+(group?esc(group.label):'Choose an assay panel')+'</span></span>'+
 '<span class="pf-panel-chevron'+(panelDropdownOpen?' open':'')+'" aria-hidden="true"></span></button>'+
 (panelDropdownOpen?'<div class="pf-panel-options" id="pfPanelOptions" role="group" aria-label="Assay panel options">'+
 groups.map(g=>'<button type="button" class="pf-panel-option'+(selectedPanel===g.id?' selected':'')+'" data-pf-panel-option="'+g.id+'" aria-pressed="'+(selectedPanel===g.id)+'">'+
 '<span class="pf-panel-option-mark '+g.id+'" aria-hidden="true">'+(g.id==='ddimer'?'◆':'♥')+'</span><span class="pf-panel-option-text"><strong>'+esc(g.label)+'</strong><small>Calibration + '+esc(g.qc)+'</small></span>'+
 '<span class="pf-panel-option-check" aria-hidden="true">'+(selectedPanel===g.id?'✓':'›')+'</span></button>').join('')+'</div>':'')+
 '</div></div>';
}
function repaintPanel(keepNavigation=false){
 const old=document.querySelector('.pf-calibration-guide');
 // Previous/Next must not destroy the focused button or the section above it.
 // Only update the current step content and progress; keep the live navigation DOM.
 if(keepNavigation&&old&&!showAllSteps){
  const liveStep=old.querySelector('.pf-workflow-step.pf-workflow-static');
  const liveNav=liveStep?.querySelector('.pfux-cal-header-nav');
  if(liveStep&&liveNav){
   const holder=document.createElement('div');
   holder.innerHTML=render();
   const fresh=holder.querySelector('.pf-calibration-guide');
   const freshStep=fresh?.querySelector('.pf-workflow-step.pf-workflow-static');
   if(freshStep){
    const liveNo=liveStep.querySelector('.pf-workflow-no');
    const freshNo=freshStep.querySelector('.pf-workflow-no');
    const liveLabel=liveStep.querySelector('.pf-workflow-label');
    const freshLabel=freshStep.querySelector('.pf-workflow-label');
    const liveDetail=liveStep.querySelector('.pf-workflow-detail');
    const freshDetail=freshStep.querySelector('.pf-workflow-detail');
    if(liveNo&&freshNo)liveNo.textContent=freshNo.textContent;
    if(liveLabel&&freshLabel)liveLabel.innerHTML=freshLabel.innerHTML;
    if(liveDetail&&freshDetail)liveDetail.innerHTML=freshDetail.innerHTML;
    const counter=liveNav.querySelector('.pfux-cal-progress');
    if(counter)counter.textContent=currentStep+' / 14';
    const prev=liveNav.querySelector('[data-pf-prev]');
    if(prev)prev.disabled=currentStep===1;
    const next=liveNav.querySelector('[data-pf-next], [data-pf-toggle-all]');
    if(next){
     next.textContent=currentStep===14?'View all steps ↗':'Next step →';
     next.removeAttribute('data-pf-next');
     next.removeAttribute('data-pf-toggle-all');
     next.setAttribute(currentStep===14?'data-pf-toggle-all':'data-pf-next','');
    }
    const toolbarCount=old.querySelector('.pfux-cal-toolbar strong');
    if(toolbarCount)toolbarCount.textContent='Step '+currentStep+' of 14';
    const rail=old.querySelector('.pfux-cal-stage-nav .pfux-stage-track');
    if(rail){
     rail.querySelectorAll('[data-pf-jump]').forEach(function(button){
      const n=Number(button.getAttribute('data-pf-jump'));
      button.classList.toggle('is-current',n===currentStep);
      button.classList.toggle('is-previous',n<currentStep);
      if(n===currentStep)button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
     });
     const active=rail.querySelector('.pfux-stage-button.is-current');
     if(active)rail.scrollLeft=Math.max(0,active.offsetLeft-rail.offsetLeft-24);
    }
    const meter=old.querySelector('.pfux-cal-meter');
    if(meter){
     meter.setAttribute('aria-valuenow',String(currentStep));
     const fill=meter.querySelector('span');
     if(fill)fill.style.width=(currentStep/14*100)+'%';
    }
    return;
   }
  }
 }
 if(old)old.outerHTML=render();
 const rail=document.querySelector('.pfux-cal-stage-nav .pfux-stage-track');
 const active=rail?.querySelector('.pfux-stage-button.is-current');
 if(rail&&active)rail.scrollLeft=Math.max(0,active.offsetLeft-rail.offsetLeft-24);
}
function calQcTemplateFooter(){return '<div class="pfm-quicklink qc-step-template-footer"><div><strong>PATHFAST CAL + QC Log</strong><span>Complete the 28-day calibration and QC record and attach the required analyzer printouts.</span></div><a class="pfm-log-button" href="assets/lab-templates/PATHFAST%20CAL%20%2B%20QC%20Log.pdf?v=20261202-natural-fonts" target="_blank" rel="noopener noreferrer">Open CAL + QC log (PDF) ↗</a></div>';}
function lotSetupReference(mode="qc"){
 const reagent=mode==="reagent";
 const manual='https://www.phchd.com/eu/-/media/biomedical/europe/Marketing_materials/Product_flyers/Pathfast/ivdr_and_doc/english/EnglishPATHFAST_Instruction-for-use_4%2C-d-%2C60EN.pdf?rev=949b82829612441f8be34bfc6d7fdcfc';
 const link=(url,label)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
 const note=t=>'<p class="pf-workflow-note">'+t+'</p>';
 const row=(label,value,focus=false)=>'<div class="pflot-screen-row'+(focus?' pflot-focus':'')+'"><span>'+label+'</span><b>'+value+'</b></div>';
 const menuIcons={
 'SAMPLE':'<rect x="10" y="2" width="10" height="25" rx="4" fill="#d9ecf5" stroke="#8da9b9"/><path d="M12 18h6v5a3 3 0 0 1-6 0z" fill="#b5484a"/><path d="M9 3h12" stroke="#9fb8c7" stroke-width="2"/>',
 'QC':'<rect x="8" y="8" width="15" height="19" rx="3" fill="#7bc32b" stroke="#529624"/><rect x="10" y="3" width="11" height="6" rx="1" fill="#c1d6a6" stroke="#799d60"/><rect x="9" y="13" width="13" height="8" fill="#fff"/><text x="15.5" y="19.5" text-anchor="middle" font-size="7" font-weight="bold" fill="#419d18">QC</text>',
 'CAL/QC':'<rect x="2" y="2" width="26" height="26" rx="4" fill="#2aa9d6"/><path d="M5 9h20M5 15h20M5 21h20M9 5v20M15 5v20M21 5v20" stroke="#b5e4ed" stroke-width=".7"/><path d="M5 24L25 6" stroke="white" stroke-width="2"/><circle cx="5" cy="24" r="2" fill="white"/><circle cx="25" cy="6" r="2" fill="white"/>',
 'MC ENTRY':'<path d="M4 5Q2 4 3 10l12 4 3 5-3 5 4 4 5-9-4-9 3-4Q23 2 17 3z" fill="#a4a9aa" stroke="#72797d"/><path d="M4 6l12 1 1 4L5 10z" fill="#4a4d4d"/><path d="M6 8l8 1" stroke="#cf303a" stroke-width="1.5"/>',
 'USER REGISTRATION':'<circle cx="11" cy="8" r="6" fill="#28be44"/><ellipse cx="11" cy="20" rx="9" ry="8" fill="#27a942"/><circle cx="22" cy="21" r="6" fill="#e2ce7b" stroke="#a08a43"/><path d="M22 14v-8h4v3h-2" fill="none" stroke="#b8a05b" stroke-width="2"/>',
 'INSTRUMENT SETTINGS':'<rect x="12" y="3" width="15" height="19" rx="3" fill="#c4d4e8" stroke="#7896b8"/><rect x="15" y="5" width="8" height="8" fill="#288ade"/><path d="M8 13l2 3 4-1 1 3-3 2 1 4-3 1-2-3-4 1-1-3 3-2-1-4z" fill="#d2c78c" stroke="#a49a61"/><circle cx="8" cy="19" r="3" fill="#f3f1d9"/>',
 'ASSAY SETTINGS':'<rect x="9" y="2" width="19" height="21" rx="3" fill="#28a0d4"/><path d="M11 8h14M11 13h14M11 18h14M15 5v16M20 5v16" stroke="#b7e7f0" stroke-width=".7"/><path d="M7 13l2 3 4-1 1 3-3 2 1 4-3 1-2-3-4 1-1-3 3-2-1-4z" fill="#d5c98b" stroke="#a49a61"/><circle cx="7" cy="19" r="3" fill="#fff5d1"/>',
 'QC LOCKOUT':'<rect x="2" y="4" width="23" height="19" rx="3" fill="#f1b6d0"/><rect x="3" y="7" width="21" height="10" fill="#46b955"/><path d="M4 14l4-3 4 4 4-6 4 4" stroke="#fff" fill="none"/><path d="M18 19v-4a4 4 0 0 1 8 0v4" stroke="#978745" stroke-width="2" fill="none"/><rect x="16" y="18" width="12" height="10" rx="2" fill="#c3ae70" stroke="#968049"/><path d="M22 21v4" stroke="#655b36" stroke-width="2"/>',
 'LIS SETTINGS':'<rect x="3" y="2" width="7" height="19" rx="2" fill="#b4d2c7"/><path d="M6 7v17h13" stroke="#35a991" stroke-width="2" fill="none"/><rect x="16" y="12" width="12" height="15" rx="3" fill="#c9d9ea" stroke="#829db6"/><rect x="18" y="15" width="8" height="6" fill="#438dde"/>'
 };
 const menu=(labels,selected)=>labels.map(x=>'<div class="pflot-menu-row'+(x===selected?' pflot-focus':'')+'"><span class="pflot-menu-icon" aria-hidden="true"><svg viewBox="0 0 30 30" width="25" height="25">'+(window.LAB_PATHFAST_SCREEN?.menuIcon?.(x)||menuIcons[x]||'')+'</svg></span>'+x+'</div>').join('');
 const tabs=(selected,target='')=>'<div class="pflot-tabs">'+['ASSAY','CHECK','SETUP','ADMIN'].map(x=>'<span'+(x===selected||x===target?' class="'+[x===selected?'pflot-tab-active':'',x===target?'pflot-focus':''].filter(Boolean).join(' ')+'"':'')+'>'+x+'</span>').join('')+'</div>';
 const screen=(title,body,caption,action=null)=>'<figure class="pflot-figure">'+(action?'<div class="pflot-action-heading"><span class="pflot-action-number">'+esc(action[0])+'</span><div><strong>'+esc(action[1])+'</strong><small>'+esc(action[2])+'</small></div></div>':'')+'<div class="pflot-device"><div class="pflot-screen"><div class="pflot-screen-title">'+(title==='MC ENTRY'?'ASSAY':title==='QC LOCKOUT'?'SETUP':title.startsWith('QC LOCKOUT · ')?'QC LOCKOUT':title)+'</div><div class="pflot-screen-status">'+(caption.includes('Scan-ready')?'<span>HANDHELD BARCODE READER NOW OPERATABLE</span>':'')+'<small>DATE / TIME</small></div>'+((['MC ENTRY','QC LOCKOUT'].includes(title)||title.startsWith('QC LOCKOUT · '))?'<div class="pflot-screen-sub">'+(title.startsWith('QC LOCKOUT · ')?title.split(' · ')[1]:title)+'</div>':'')+'<div class="pflot-screen-body">'+body+'</div></div></div>'+(action&&caption==='Confirm the selected assay and active QC slots'?'':'<figcaption>'+caption+'</figcaption>')+'</figure>';
 const art=(body,caption)=>'<figure class="pflot-figure pflot-art">'+body+'<figcaption>'+caption+'</figcaption></figure>';
 const pair=(a,b)=>'<div class="pflot-pair">'+a+b+'</div>';
 const card=(title,body)=>'<div class="pflot-paper"><strong>'+title+'</strong>'+body+'</div>';
 const barcode='<div class="pflot-barcode" aria-label="Illustrative barcode"></div>';
 const limitTable=(focus)=>'<div class="pflot-limit-grid"><b>QC LEVEL</b><b>UPPER</b><b>LOWER</b><span class="pflot-selected">QC1</span><span'+(focus?' class="pflot-focus"':'')+'>[max 1]</span><span'+(focus?' class="pflot-focus"':'')+'>[min 1]</span><span class="pflot-selected">QC2</span><span'+(focus?' class="pflot-focus"':'')+'>[max 2]</span><span'+(focus?' class="pflot-focus"':'')+'>[min 2]</span><span>QC3</span><span>—</span><span>—</span></div>';
 const footer=(type)=>'<div class="pflot-lcd-footer">'+(type==='menu'?'<b class="pflot-dark-key">HOME</b>':type==='scan'?'<b class="pflot-dark-key">BACK</b><b class="pflot-print-key">PRINT</b>':'<b class="pflot-green-key'+(['highlight-save','okonly'].includes(type)?' pflot-save-focus':'')+'">O K</b>'+(type==='okonly'?'':'<b class="pflot-orange-key">CANCEL</b>'))+'</div>';
 const lockout=(focus,assay='[select assay]',save=false,action=null)=>screen('QC LOCKOUT','<div class="pflot-lcd-lockout"><div class="pflot-lock-row"><b>LOCKOUT</b><span class="pflot-selected'+(!focus&&!save?' pflot-focus':'')+'">ON</span><span>OFF</span></div><div class="pflot-lock-row pflot-item-row"><b>ITEM</b><span'+(!focus&&!save?' class="pflot-focus"':'')+'>'+esc(assay)+'</span></div><div class="pflot-lock-period"><span class="pflot-selected'+(!focus&&!save?' pflot-focus':'')+'">[days]</span><b>DAY(S)</b><span>&nbsp;</span><b>HR(S)</b></div>'+limitTable(focus)+'</div>'+footer(save?'highlight-save':'save'),save?'Review all four limits before saving.':'Confirm the selected assay and active QC slots',action);

 // Training examples intentionally use invented identifiers and no actionable ranges.
 const vial=(kind='cardiac',level='1B',lot='DEMO-01B',slot='',extra='')=>{
  const file=kind==='ddimer'?(level==='Low'?'d-dimer-low.webp':'d-dimer-level-1.webp'):(level==='1B'?'cardiac-level-1b.webp':level==='3'?'cardiac-level-3.webp':'cardiac-level-1.webp');
  const product=kind==='ddimer'?'Liquichek D-dimer Control':'Liquichek Cardiac Markers Plus Control LT';
  return '<div class="pflot-vial-photo">'+(slot?'<span class="pflot-slot-tag '+slot.toLowerCase()+'">'+slot+'</span>':'')+'<img src="assets/pathfast-qc/'+file+'" alt="Bio-Rad '+product+', Level '+level+'" width="125" height="125" loading="lazy"><strong>'+(slot?(level==='Low'?'Low':'Level '+level):product)+'</strong>'+(extra?'<small class="pflot-vial-extra">'+extra+'</small>':'')+'<div class="pflot-vial-label"><small>Example label</small><div><span>LEVEL</span><b>'+level+'</b></div><div><span>LOT / Batch Code</span><b>'+lot+'</b></div></div></div>';
 };
 const sheet=(missing=false)=>'<div class="pflot-data-paper" role="img" aria-label="Training reconstruction of a PATHFAST control data sheet with reagent lot, control batch codes, mean, range and units"><div class="pflot-doc-top"><span>REF [reagent catalog]</span><b>PATHFAST <i>hs-cTnI</i></b><span class="pflot-doc-match">LOT REAG-DEMO</span></div><h4>CONTROL DATA SHEET</h4><p><b>Liquichek™ Cardiac Markers Plus Control LT</b><br>TROPONIN I</p><table class="pflot-doc-table"><thead><tr><th>Level</th><th>Batch Code</th><th>Mean</th><th>Range</th><th>Units</th></tr></thead><tbody>'+[['1B',missing?'OTHER-01B':'DEMO-01B','x.x','x.x – x.x'],['3',missing?'OTHER-003':'DEMO-003','xxx','xxx – xxx'],['1B','OTHER-02B','x.x','x.x – x.x'],['3','OTHER-013','xxx','xxx – xxx']].map((v,i)=>'<tr'+(!missing&&i===0?' class="pflot-doc-match"':'')+'>'+v.concat('ng/L').map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table><p class="pflot-doc-fine">Example only. Use the actual approved sheet.</p><div class="pflot-doc-footer"><span>Illustrative example</span><span>1 / 1</span></div></div>';
 const route=(title,body,kind)=>'<div class="pflot-route-box '+kind+'"><strong>'+title+'</strong><p>'+body+'</p></div>';
 const qcReferenceRoot='assets/pathfast-qc/reference/';
 const qcReferenceFigure=(n,file,title,desc,alt)=>'<figure class="pflot-ref-figure"><figcaption><span class="pflot-ref-number">'+n+'</span><div><strong>'+title+'</strong><small>'+desc+'</small></div></figcaption><a href="'+qcReferenceRoot+file+'.jpg" data-image-zoom aria-label="Zoom screenshot: '+title+'"><img src="'+qcReferenceRoot+file+'.jpg" alt="'+alt+'" loading="lazy"><span class="pflot-ref-zoom">Zoom image ⊕</span></a></figure>';
 const lookup=()=>'<div class="pflot-ref-workspace">'+
 '<div class="pflot-ref-header"><div><strong>Find lot-specific ranges</strong><small>Bio-Rad My eInserts · actual screenshots</small></div><a class="pflot-action primary" href="https://myeinserts-app.qcnet.com/home" target="_blank" rel="noopener noreferrer">Open My eInserts ↗</a></div>'+
 '<div class="pflot-ref-levels"><div><strong>Cardiac controls</strong><small>Liquichek Cardiac Markers Plus Control LT</small><span>Levels 1 · 1B · 3</span></div><div><strong>D-dimer controls</strong><small>Liquichek D-dimer Control</small><span>Levels Low (L) · 1</span></div></div>'+
 '<div class="pflot-ref-series"><strong>Match the vial LOT to the insert series</strong><div class="pflot-ref-lot-map"><div><small>Level Low · vial LOT</small><b>74464</b></div><div aria-hidden="true">→</div><div><small>Insert series LOT</small><b>74460</b></div></div><p>Example: the 74460 series insert lists Low 74464 and Level 1 74461. Confirm the actual level-specific lot on the insert. The REF/catalog number is different from the LOT.</p></div>'+
 '<div class="pflot-ref-grid">'+
 qcReferenceFigure(1,'product-search','Select the control product','Search by product name, catalog number or lot number.','Bio-Rad My eInserts product dropdown with Liquichek D-dimer Control highlighted')+
 qcReferenceFigure(2,'lot-selection','Select the matching insert lot','Choose the series that includes your full vial LOT.','Bio-Rad My eInserts lot dropdown with 74460 selected')+
 qcReferenceFigure(3,'insert-header','Download and verify the insert','Check product, series, level-specific LOT and expiration.','Bio-Rad D-dimer insert header listing the 74460 series, Low 74464 and Level 1 74461')+
 qcReferenceFigure(4,'pathfast-ranges','Find the PATHFAST method row','Under the correct control level, identify the low and high range values and units.','Bio-Rad example range tables with PHC PATHFAST rows and level-specific ranges highlighted')+
 '</div><p class="pflot-ref-caution"><b>Training example only:</b> screenshot values apply to the pictured lots, not every QC lot. Confirm assay, units and approved limits before entering anything on the analyzer.</p>'+
 '<div class="pflot-ref-checklist" role="group" aria-label="QC insert verification checklist"><div class="pflot-ref-checkhead"><strong>Verify the insert</strong><output aria-live="polite">0 of 5 checked</output></div><progress value="0" max="5" aria-label="Insert verification progress"></progress>'+['Correct control product and level','Matching full vial LOT and insert series','Correct PATHFAST method and assay','Units and decimal places verified','Lower and upper limits approved'].map(x=>'<label><input type="checkbox" data-pflot-ref-check> <span>'+x+'</span></label>').join('')+'<small>On-screen aid only. Record verification in the required QC documentation.</small></div>'+
 '<div class="pflot-ref-download"><a class="pflot-action secondary" href="'+qcReferenceRoot+'qc-reference-guide.pdf" download>Download source guide (PDF) ↓</a><small>Original reference guide: its “product number” examples are insert lot numbers, and PATHFAST is a method row, not a column.</small></div></div>';


 const slotPhoto=(slot,level,file,extra='')=>'<div class="pflot-assay-vial"><span class="pflot-slot-tag '+slot.toLowerCase()+'">'+slot+'</span><img src="assets/pathfast-qc/'+file+'" alt="Bio-Rad '+level+' control vial" width="82" height="82" loading="lazy"><strong>'+level+'</strong>'+(extra?'<small>'+extra+'</small>':'')+'</div>';
 const keypad=(kind,caption,action=null)=>screen('QC LOCKOUT · '+kind,'<div class="pflot-keypad-entry"><span class="pflot-focus">&nbsp;</span><b>CLR</b></div><div class="pflot-keypad">'+['7','8','9','4','5','6','1','2','3','0','.','BS','+','−','±'].map(x=>'<span>'+x+'</span>').join('')+'</div>'+footer('highlight-save'),caption,action);
 const assayLimits=()=>'<div class="pflot-assay-limits">'+[
 ['hs-Troponin I','hs-cTnI','Level 1B','cardiac-level-1b.webp','Level 3','cardiac-level-3.webp','Level 1 if approved'],
 ['NT-proBNP','NTproBNP','Level 1','cardiac-level-1.webp','Level 3','cardiac-level-3.webp',''],
 ['D-dimer','D-dimer','Low','d-dimer-low.webp','Level 1','d-dimer-level-1.webp','']
 ].map(([name,item,l1,f1,l2,f2,extra])=>'<section class="pflot-assay-example" aria-label="'+esc(name)+' QC limit example"><h4>'+name+'</h4>'+lockout(true,item)+'<div class="pflot-assay-vials" aria-label="Control levels for QC1 and QC2">'+slotPhoto('QC1',l1,f1,extra)+slotPhoto('QC2',l2,f2)+'</div></section>').join('')+'</div><p class="pflot-assay-hint">Match control levels to the approved SOP. Enter only verified lot-specific limits.</p>';

 const verifyList=(items)=>'<div class="pflot-verify"><ul class="pflot-verify-items">'+items.map(x=>'<li class="pflot-check"><span class="pflot-check-icon" aria-hidden="true"><svg viewBox="0 0 20 20" width="13" height="13" fill="none"><path d="m4.5 10 3.5 3.5 7.5-7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>'+x+'</span></li>').join('')+'</ul><p class="pflot-verify-note">Record verification in the required log.</p></div>';
 const finishActions=(reagent)=>'<div class="pflot-finish-actions">'+(reagent?'<button type="button" class="pflot-action secondary" data-gotab="lot-qc-setup">New QC Lot <span aria-hidden="true">›</span></button>':'')+'<button type="button" class="pflot-action secondary" data-gotab="cal-qc"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14"/></svg>CAL + QC guide <span aria-hidden="true">›</span></button><a class="pflot-action primary" href="assets/lab-templates/PATHFAST%20CAL%20%2B%20QC%20Log.pdf?v=20261202-natural-fonts" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10zM13 3v7h7M8 14h8M8 17h6"/></svg>CAL + QC log (PDF) <span aria-hidden="true">↗</span></a></div>';

 // Recreated from PATHFAST operator manual 4.70EN, section 4.5, pp. 4-12–4-13.
 // Sample identifiers and deliberately non-scannable barcode artwork.
 const kitArt=()=>`<svg class="pflot-kit-art" viewBox="0 0 340 250" role="img" aria-label="Illustrated PATHFAST hs-cTnI reagent box with assay, matching example lot and expiration on the top label"><defs><linearGradient id="pflot-box-top" x2="0" y2="1"><stop stop-color="#fcfaf5"/><stop offset="1" stop-color="#e5e0d6"/></linearGradient><linearGradient id="pflot-box-front" x2="0" y2="1"><stop stop-color="#e7e3db"/><stop offset="1" stop-color="#c8c4bd"/></linearGradient></defs><ellipse cx="176" cy="222" rx="148" ry="13" fill="#263f52" opacity=".09"/><path d="M22 64L265 24L318 120L76 162Z" fill="url(#pflot-box-top)" stroke="#b7b5ae" stroke-width="1.1"/><path d="M76 162L318 120L318 181L76 226Z" fill="url(#pflot-box-front)" stroke="#aaa9a3"/><path d="M22 64L76 162V226L22 127Z" fill="#d4d0c7" stroke="#aaa9a3"/><path d="M76 177L318 134" stroke="#a9aaa4"/><g transform="matrix(1,-.165,.48,.86,67,68)"><rect width="190" height="91" rx="2" fill="#fff" stroke="#b7bfc3"/><rect x="5" y="5" width="180" height="15" rx="1" fill="#10609b"/><text x="95" y="16" text-anchor="middle" fill="white" font-size="10" font-weight="700">PATHFAST hs-cTnI</text><text x="7" y="31" font-size="8" fill="#222">Reagent kit</text><rect x="5" y="36" width="130" height="17" rx="2" fill="#fff1b9" stroke="#ba8b33"/><rect x="8" y="40" width="23" height="9" fill="none" stroke="#444"/><text x="19.5" y="47" font-size="7" text-anchor="middle">LOT</text><text x="37" y="48" font-size="9" font-weight="700">REAG-DEMO</text><text x="8" y="63" font-size="8">EXP</text><text x="37" y="63" font-size="9" font-weight="700">YYYY-MM</text><text x="8" y="78" font-size="7">IVD</text><text x="35" y="78" font-size="7">PHC Corporation</text><path d="M145 29h31v12h-31zM152 34h17" fill="none" stroke="#56646e"/></g><g transform="matrix(1,-.18,0,1,94,192)"><text font-size="15" font-weight="800" letter-spacing="2.1" fill="#154d85">PATHFAST</text><text x="0" y="13" font-size="7" fill="#4c626c">COMPACT IMMUNO-ANALYZER</text></g><text x="170" y="244" font-size="10" text-anchor="middle" fill="#607987">Illustrative reagent kit</text></svg>`;
 const mcCardArt=()=>`<svg class="pflot-kit-art" viewBox="0 0 340 250" role="img" aria-label="Recreated black and white MC ENTRY CARD for hs-cTnI, with example lot and expiration matching the reagent kit"><rect x="13" y="18" width="314" height="207" rx="2" fill="#dce4e8" opacity=".5"/><rect x="9" y="14" width="314" height="207" fill="#fff" stroke="#a3a9ad"/><rect x="34" y="30" width="100" height="16" fill="none" stroke="#333"/><text x="84" y="41.5" font-size="10" font-weight="700" text-anchor="middle">MC ENTRY CARD</text><rect x="62" y="58" width="208" height="28" rx="4" fill="#111"/><text x="166" y="77" font-size="14" fill="#fff" text-anchor="middle"><tspan font-weight="800" letter-spacing="2">PATHFAST</tspan><tspan dx="8">hs-cTnI</tspan></text><rect x="73" y="97" width="165" height="21" rx="2" fill="#fff1b9" stroke="#ba8b33"/><rect x="78" y="102" width="26" height="11" fill="none" stroke="#444"/><text x="91" y="111" font-size="8" text-anchor="middle">LOT</text><text x="113" y="112" font-size="12" font-weight="700">REAG-DEMO</text><path d="M84 124h12v3l-5 5 5 5v3H84v-3l5-5-5-5z" fill="none" stroke="#222" stroke-width="1.2"/><text x="113" y="136" font-size="12" font-weight="700">YYYY-MM</text><rect x="69" y="147" width="195" height="43" rx="4" fill="#fff" stroke="#6c7376"/>${Array.from({length:57},(_,i)=>'<rect x="'+(81+i*2.95)+'" y="154" width="'+(i%4===0?1.9:1)+'" height="23" fill="#141414"/>').join('')}<rect x="78" y="163" width="177" height="7" fill="white"/><text x="166" y="185" font-size="7" text-anchor="middle" fill="#333">EXAMPLE BARCODE</text><text x="305" y="209" font-size="12" text-anchor="end" font-weight="700">PHC Corporation</text><text x="170" y="244" font-size="10" text-anchor="middle" fill="#607987">Illustrative card · not scannable</text></svg>`;
 const allSteps=[
 ['Find the MC ENTRY CARD','',[
 "Find the card inside the reagent kit.",
 "Match <b>assay, LOT and expiration</b>."
 ],art(pair('<div class="pflot-kit-panel"><strong>PATHFAST reagent kit</strong>'+kitArt()+'</div>','<div class="pflot-kit-panel"><strong>MC ENTRY CARD</strong>'+mcCardArt()+'</div>'),'Match the assay, LOT and expiration before scanning.'),note('Missing or incorrect card? Stop and contact the supervisor or Polymedco.')],
 ['Open MC ENTRY','Access Level 3 or 4',[
 "Sign in (Access Level 3 or 4).",
 "Tap <b>ASSAY → MC ENTRY</b>. ITEM shows registered lots."
 ],pair(screen('ASSAY',tabs('ASSAY','ASSAY')+menu(['SAMPLE','QC','CAL/QC','MC ENTRY'],'MC ENTRY')+footer('menu'),'Select MC ENTRY',['1','Open MC ENTRY','Tap ASSAY, then MC ENTRY.']),screen('MC ENTRY','<div class="pflot-mc-body"><p>CAPTURE BARCODE DATA IN &quot;MC ENTRY CARD&quot; WITH HANDHELD BARCODE READER.</p><div class="pflot-mc-item"><b>ITEM</b><span>hs-cTnI</span></div><div class="pflot-mc-lot"><b>LOT</b><span>REAG-DEMO</span></div></div>'+footer('scan'),'Scan-ready screen',['2','Scan the card','Use the handheld barcode reader.'])),note(link(manual+'#page=100','Operator manual §8.8 · MC ENTRY'))],
 ['Scan the reagent card','',[
 "Expose the card barcode on MC ENTRY.",
 "Scan from <b>10–15 cm (4–6 in)</b>. Do not scan the vial."
 ],art('<svg viewBox="0 0 420 260" role="img" aria-label="White wired handheld reader angled downward toward the MC ENTRY card, ten to fifteen centimeters away" style="width:100%;height:auto;max-width:540px;display:block;margin:auto"><defs><linearGradient id="pflot-scan-bg" x2="0" y2="1"><stop stop-color="#d8e5ee"/><stop offset=".5" stop-color="#8eb1d1"/><stop offset="1" stop-color="#5b8abd"/></linearGradient><linearGradient id="pflot-scan-case" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".65" stop-color="#e5e6e9"/><stop offset="1" stop-color="#aeb8c4"/></linearGradient></defs><rect x="2" y="2" width="416" height="256" rx="10" fill="url(#pflot-scan-bg)"/><path d="M2 22H418V67L2 50Z" fill="#9ba9b8" stroke="#677a8b"/><rect x="167" y="29" width="44" height="12" rx="3" fill="#435365"/><ellipse cx="150" cy="210" rx="100" ry="10" fill="#446d99" opacity=".4"/><g transform="translate(70 143) skewX(-10)"><rect width="153" height="78" rx="3" fill="#f7f7f4" stroke="#a9b1b8" stroke-width="1.5"/><text x="10" y="15" font-size="10" font-weight="700" fill="#273b4b">MC ENTRY CARD</text><rect x="10" y="22" width="133" height="14" fill="#23313e"/><text x="76" y="32" font-size="10" text-anchor="middle" fill="#fff">PATHFAST · reagent lot</text>'+Array.from({length:27},(_,i)=>'<rect x="'+(15+i*4.6)+'" y="43" width="'+(i%3===0?2.5:1.2)+'" height="24" fill="#263b4b"/>').join('')+'</g><path d="M296 24Q353 14 380 45L408 72V123Q377 122 350 92L311 78Z" fill="#9c8bc4" stroke="#7866a2" stroke-width="2"/><g transform="translate(202 113) rotate(-37)"><path d="M0 0Q-9 -3 -9 -15V-30Q-9 -42 4 -44H24Q41 -45 59 -38L150 -26Q162 -24 162 -15V0Q162 10 149 12L67 9Q46 11 31 15H8Q0 15 0 0Z" fill="url(#pflot-scan-case)" stroke="#8090a0" stroke-width="2"/><path d="M-9 -28L-1 -28V-5L-9 -6Z" fill="#535966"/><path d="M15 -31L65 -28L125 -21" stroke="#afb6bd" stroke-width="2" fill="none"/><path d="M162 -7Q185 -10 198 8" stroke="#697584" stroke-width="4" fill="none"/></g><g class="lc-scanner-beam"><path d="M193 96L100 188L190 188Z" fill="#ef5555" opacity=".11"/><path d="M193 96L145 190" stroke="#d14e4e" stroke-width="1.5" stroke-dasharray="4 4"/></g><path d="M221 108L187 163M221 108l-12 5m12 -5l1 13m-35 42l12 -5m-12 5l-1 -13" stroke="#fff" stroke-width="2" fill="none"/><rect x="231" y="130" width="106" height="28" rx="5" fill="#fff" stroke="#7d9ab2"/><text x="284" y="149" text-anchor="middle" font-size="14" font-weight="700" fill="#274c6b">10–15 cm</text></svg>','Aim at the card barcode, not the reagent or control vial. Diagram is not to scale.'),note(link(manual+'#page=102','Operator manual · scanner demonstration'))],
 ['Confirm registration','',[
 "After scanning, check the message shown below. Verify the assay, LOT and expiration.",
 "Tap <b>OK</b> and check CAL/QC STATUS."
 ],pair(screen('MC ENTRY','<div class="pflot-mc-message"><strong>CAPTURED</strong>'+row('ITEM','hs-cTnI')+row('LOT','REAG-DEMO')+row('EXP','[expiration]')+'</div>'+footer('okonly'),'CAPTURED: The reagent lot was successfully registered.',['A','New lot registered','Verify the details, then tap OK.']),screen('MC ENTRY','<div class="pflot-mc-message"><strong>MC DATA ALREADY EXIST</strong>'+row('ITEM','[assay]')+row('LOT','[reagent lot]')+row('EXP','[expiration]')+'</div>'+footer('okonly'),'MC DATA ALREADY EXIST: This reagent lot is already registered. No need to scan again.',['B','Lot already registered','Verify the details, then tap OK.'])),note('Failed registration? Stop. Never substitute a card or bypass lockout.')],
 ['Find the control data sheet','',[],
 '<div class="pflot-sheet-location"><div class="pflot-sheet-location-icon" aria-hidden="true"><svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 11l13-6 13 6-13 6zM3 11v13l13 6 13-6V11M16 17v13M10 8l13 6"/><path d="M10 4h12v5" stroke-linecap="round"/></svg></div><div><strong>Where to find it</strong><p>Open the <b>PATHFAST reagent kit box</b> for the test and look through the enclosed paperwork for <b>CONTROL DATA SHEET</b>. Check retained kit paperwork for the same reagent LOT if the box has already been opened.</p><small>Start with the reagent box containing the cartridges, not the Bio-Rad control box.</small></div></div>'+
 '<div class="pflot-sheet-path"><div class="pflot-sheet-path-head"><span class="pflot-path-letter">A</span><div><strong>If your control lot is on the printed sheet</strong><small>Use the row that matches your control LOT and level. Confirm the assay and reagent LOT.</small></div></div>'+
 art(pair(vial('cardiac','1B','DEMO-01B'),sheet(false)),'Match the vial LOT to the Batch Code on the sheet.')+
 '<div class="pflot-sheet-next">Check the units and approved QC range, then continue to Step 2.</div></div>'+
 '<details class="pflot-optional"><summary>B · If your control lot is not on the printed sheet (or the sheet is missing)</summary><div class="pflot-optional-body">'+
 lookup()+
 note('If you find a matching range, confirm the PATHFAST method, reagent lot, control lot, level and units. Use only lab-approved ranges; obtain the kit-specific sheet if required. Then continue to Step 2.')+'</div></details>'+
 '<details class="pflot-optional pflot-optional-stop"><summary>C · If you cannot find the correct QC range online</summary><div class="pflot-optional-body"><p><b>Missing insert, unmatched lot or no PATHFAST method?</b> Contact Bio-Rad Technical Support at <a href="tel:+18004246273">1-800-424-6273</a>. Do not substitute another method or lot.</p><p>For the kit-specific control data sheet or approval of limits, contact your lab supervisor or <b>Polymedco Technical Support</b> (<a href="mailto:Ts@polymedco.com">Ts@polymedco.com</a>).</p><p><b>Provide:</b> Assay, reagent LOT, full control LOT and level.</p></div></details>'+
 note('<b>No approved range? Do not use the new lot.</b> Use an existing lot only if it has valid calibration, passing QC and remaining shelf life. Otherwise hold the affected assay and contact the Lab Supervisor to arrange alternate testing. Never borrow ranges or disable lockout.')],
 ['Match the control LOT and level','',[
 "Match full <b>LOT / batch and level</b>. REF is not the lot.",
 "Check assay version, applicable reagent lot and units. Use hs-cTnI; check FEU/DDU for D-dimer."
 ],'<div class="pflot-control-examples">'+[
 ['hs-Troponin I','Cardiac Markers Plus Control LT','cardiac','1B','DEMO-01B','3','DEMO-003','Level 1 if approved'],
 ['NT-proBNP','Cardiac Markers Plus Control LT','cardiac','1','DEMO-001','3','DEMO-003',''],
 ['D-dimer','Liquichek D-dimer Control','ddimer','Low','DEMO-DL','1','DEMO-D1','']
 ].map(([name,product,kind,l1,lot1,l2,lot2,extra])=>'<section class="pflot-control-group" aria-label="'+esc(name)+' control levels"><strong>'+name+'</strong><small class="pflot-control-product">'+product+'</small><div class="pflot-vial-grid">'+vial(kind,l1,lot1,'QC1',extra)+vial(kind,l2,lot2,'QC2')+'</div></section>').join('')+'<div class="pflot-control-caption">Match each vial LOT and level to the applicable sheet. Example label details.</div></div>',note('Missing or conflicting ranges? Return to Step 1.')],
 ['Open QC LOCKOUT','Access Level 4',[
 "Sign in (Level 4). Tap <b>SETUP → QC LOCKOUT</b>.",
 "Keep LOCKOUT ON. Select ITEM; check MC ENTRY if missing.",
 "Confirm interval (routine: 28 days), days OR hours, and required QC slots."
 ],pair(screen('SETUP',tabs('SETUP','SETUP')+menu(['USER REGISTRATION','INSTRUMENT SETTINGS','ASSAY SETTINGS','QC LOCKOUT','LIS SETTINGS'],'QC LOCKOUT')+footer('menu'),'SETUP → QC LOCKOUT',['1','Open QC LOCKOUT','Tap SETUP, then QC LOCKOUT.']),lockout(false,'[select assay]',false,['2','Select the assay','Keep lockout ON and confirm the interval.'])),note(link(manual+'#page=135','Operator manual §10.5 · QC lockout screens'))],
 ['Enter and save QC limits','',[
 "Select the test under <b>ITEM</b> and match QC1/QC2 to the control levels shown.",
 "Enter approved <b>LOWER (minimum)</b> and <b>UPPER (maximum)</b> limits in analyzer units, not the mean or patient reference range. Tap keypad OK after each.",
 "Repeat for both QC slots. Verify upper ≥ lower, then tap OK on the main QC LOCKOUT screen to save."
 ],assayLimits()+'<div class="pflot-save-flow"><h4>Enter both limits, then save the settings</h4><p>Complete A and B for QC1, then repeat for QC2. Continue to C to save all four limits.</p>'+pair(keypad('UPPER','Use the approved maximum.',['A','Enter UPPER limit','Tap OK on the keypad.']),keypad('LOWER','Use the approved minimum.',['B','Enter LOWER limit','Tap OK on the keypad.']))+pair(lockout(false,'hs-cTnI',true,['C','Review QC1 and QC2','Tap OK on the main screen to save.']),screen('SETUP',tabs('SETUP')+menu(['USER REGISTRATION','INSTRUMENT SETTINGS','ASSAY SETTINGS','QC LOCKOUT','LIS SETTINGS'],'QC LOCKOUT')+footer('menu'),'Check the saved settings.',['D','Reopen QC LOCKOUT','Tap QC LOCKOUT again to verify.']))+'<p class="pflot-save-next">Repeat for each applicable assay. Have the saved limits independently checked before running required CAL/QC.</p></div>',note('Never widen limits or disable lockout for failed QC. '+link(manual+'#page=136','Manual'))],
 ['Verify, run CAL/QC and document','Before patient testing',[],
 verifyList(['Correct assay, reagent lot and control levels','Set QC1/QC2, QC frequency and upper/lower limits for each test. Have the saved settings independently checked.','Make sure all required calibration, QC and new-lot checks pass','Inserts retained and change documented; concurrent lots coordinated with supervisor'])+finishActions(false),note('Release results only after acceptance. Follow additional QC requirements in the SOP, IQCP and IFU.')]
 ];
 const reagentFinal=['Verify, calibrate and run QC','Before patient testing',[],
 verifyList(['Correct reagent lot confirmed in CAL/QC STATUS','Approved QC ranges confirmed; update via New QC Lot if needed','Make sure all required calibration, QC and reagent lot checks pass','Lot verification and results documented'])+finishActions(true),note('Release patient results only after the required calibration and QC are accepted.')];
 const steps=reagent?[...allSteps.slice(0,4),reagentFinal]:allSteps.slice(4);
 const intro=reagent?'Register new reagent lots before CAL/QC. Already registered? No rescan.':'New control lot or level: verify approved ranges. No MC ENTRY needed.';
 const styles='<style>.pflot-guide .pflot-pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:12px;align-items:start}.pflot-guide .pflot-figure{margin:12px 0;padding:12px;background:#f4f8fb;border:1px solid #d8e5ed;border-radius:12px;min-width:0}.pflot-guide .pflot-figure figcaption{font-size:12px;line-height:1.45;color:#526d7d;margin-top:10px;text-align:center}.pflot-guide .pflot-screen{max-width:360px;margin:auto;border:2px solid #5b7b94;border-radius:8px;overflow:hidden;background:white;color:#304a5c}.pflot-guide .pflot-screen-title{padding:8px;text-align:center;background:linear-gradient(110deg,#0d378e,#08a9d6);color:white;font-weight:750;font-size:15px}.pflot-guide .pflot-screen-body{padding:10px;display:grid;gap:7px;font-size:12px}.pflot-guide .pflot-tabs,.pflot-guide .pflot-keypad{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px}.pflot-guide .pflot-keypad{grid-template-columns:repeat(3,minmax(0,1fr))}.pflot-guide .pflot-tabs span,.pflot-guide .pflot-keypad span,.pflot-guide .pflot-menu-row,.pflot-guide .pflot-screen-row,.pflot-guide .pflot-limit-grid span{padding:7px 6px;border:1px solid #cbd9e2;border-radius:5px;background:#fff;overflow-wrap:anywhere}.pflot-guide .pflot-tabs span,.pflot-guide .pflot-keypad span{text-align:center;font-size:11px;font-weight:650}.pflot-guide .pflot-menu-row{font-weight:650}.pflot-guide .pflot-screen-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:6px;align-items:center}.pflot-guide .pflot-focus{border:2px solid #1676a8!important;background:#e2f3ff!important;color:#175e87!important;box-shadow:0 0 0 2px #dceef8}.pflot-guide .pflot-selected{background:#d9edf9!important;color:#175e87;font-weight:700}.pflot-guide .pflot-paper{display:grid;gap:7px;padding:12px;background:#fff;border:1px solid #cbdde8;border-radius:9px;color:#29485d;font-size:13px}.pflot-guide .pflot-limit-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;font-size:12px;align-items:stretch;text-align:center}.pflot-guide .pflot-limit-grid b{padding:4px 0;font-size:11px}.pflot-guide .pflot-barcode{height:32px;margin:5px 12px;background:repeating-linear-gradient(90deg,#213b4b 0 2px,white 2px 4px,#213b4b 4px 5px,white 5px 8px)}.pflot-guide .pflot-instructions{padding-left:22px;line-height:1.6;margin:4px 0 10px}.pflot-guide .pflot-instructions li{padding:4px 0}.pflot-guide .pf-workflow-step{scroll-margin-top:100px}.pflot-guide .pf-workflow-head{align-items:center}.pflot-guide .pflot-intro{margin-bottom:14px}.pflot-guide .pfux-stage-button{cursor:pointer}.pflot-guide .pfux-stage-track{display:flex;overflow:auto;gap:8px}.pflot-guide .pfux-stage-button{flex:0 0 auto}.pflot-guide .instrument-step-layout.is-narrow .instrument-step-rail{position:sticky;top:70px;z-index:3;max-height:min(30dvh,190px)}@media(max-height:460px){.pflot-guide .instrument-step-layout.is-narrow .instrument-step-rail{position:relative;top:auto;max-height:180px}}@media print{.pflot-guide .pf-workflow-step{break-inside:avoid}.pflot-guide .pfux-stage-nav{display:none}}.pflot-guide .pflot-layout{display:grid;grid-template-columns:minmax(185px,23%) minmax(0,1fr);gap:16px;align-items:start}.pflot-guide .pflot-desktop-nav{position:sticky;top:var(--pflot-top,84px);align-self:start;background:#fff;border:1px solid #dae4eb;border-radius:13px;padding:10px;max-height:calc(100dvh - var(--pflot-top,84px) - 20px);overflow:auto;overscroll-behavior:auto}.pflot-guide .pflot-nav-heading{padding:6px 7px 9px;display:flex;justify-content:space-between;font-size:13px;color:#29485d}.pflot-guide .pflot-nav-heading small{color:#657d8b}.pflot-guide .pflot-nav-item{display:flex;gap:8px;align-items:center;text-align:left;width:100%;padding:7px 6px;border:1px solid transparent;background:transparent;border-radius:7px;color:#304b5c;font:inherit;font-size:12px;line-height:1.3;cursor:pointer}.pflot-guide .pflot-nav-item span:first-child{display:grid;place-items:center;flex:0 0 23px;height:23px;border-radius:50%;background:#e6f0f9;color:#2f729a;font-weight:700}.pflot-guide .pflot-nav-item[aria-current=step]{background:#e6f0f9;border-color:#d2e3f0;font-weight:700;color:#235675}.pflot-guide .pflot-nav-item[aria-current=step] span:first-child{background:#2f729a;color:#fff}.pflot-guide .pflot-content{min-width:0;display:grid;gap:13px}.pflot-guide .pflot-mobile-nav{display:none}.pflot-guide .pf-workflow-step{scroll-margin-top:calc(var(--pflot-top,84px) + 12px)}.pflot-guide .pflot-layout.is-compact{grid-template-columns:minmax(0,1fr);gap:10px}.pflot-guide .pflot-layout.is-compact .pflot-desktop-nav{display:none}.pflot-guide .pflot-layout.is-compact .pflot-mobile-nav{display:flex;gap:8px;align-items:center;position:sticky;top:var(--pflot-top,76px);z-index:4;align-self:start;background:#fff;padding:8px;border:1px solid #dce5ea;border-radius:10px;box-shadow:0 2px 7px #233f5310}.pflot-guide .pflot-mobile-nav select{min-width:0;flex:1;width:100%;font:inherit;font-size:13px;font-weight:650;border:1px solid #bed2e0;border-radius:6px;background:#fff;color:#23495f;padding:8px 6px;min-height:38px}.pflot-guide .pflot-mobile-nav button{flex:0 0 36px;height:38px;border:1px solid #c7d9e4;border-radius:7px;background:#fff;color:#2f729a;font-size:19px;cursor:pointer}.pflot-guide .pflot-mobile-nav button:disabled{opacity:.35;cursor:default}.pflot-guide .pflot-layout.is-compact .pf-workflow-step{scroll-margin-top:calc(var(--pflot-top,76px) + 72px)}body:has(.pflot-guide) .lc-page-scroll-cue{display:none!important}.pflot-guide .pflot-device{max-width:290px;margin:auto;background:linear-gradient(135deg,#e5e8ea,#9ba3ad);padding:8px;border-radius:12px;box-shadow:0 2px 4px #22334440,inset 0 0 0 1px #828d98}.pflot-guide .pflot-screen{max-width:none;aspect-ratio:3/4;border:1px solid #314b9a;border-radius:1px;display:flex;flex-direction:column;background:#fff;color:#555;font-family:Arial,sans-serif;overflow:hidden}.pflot-guide .pflot-screen-title{padding:3px 0;background:linear-gradient(115deg,#07104d,#1747c5 60%,#00bdf3);font-size:clamp(12px,2vw,16px);line-height:1.1;flex:none}.pflot-guide .pflot-screen-status{height:15%;background:#dcdadc;position:relative;padding:6px;flex:none;font-size:8px;line-height:1.2}.pflot-guide .pflot-screen-status small{position:absolute;right:4px;bottom:2px;color:#008aff;font-weight:700;font-size:9px}.pflot-guide .pflot-screen-sub{background:linear-gradient(#0062d9,#00cbef);color:#fff;text-align:center;font-weight:700;font-size:13px;padding:4px;flex:none}.pflot-guide .pflot-screen-body{padding:0;gap:0;display:flex;flex-direction:column;flex:1;min-height:0;font-size:11px}.pflot-guide .pflot-screen .pflot-tabs{background:linear-gradient(#0062d9,#00cbef);gap:2px;padding:2px 2px 0}.pflot-guide .pflot-screen .pflot-tabs span{padding:4px 0;border:1px solid #8fdcff;border-radius:6px 6px 0 0;background:linear-gradient(#0077da,#00bdf3);color:#fff;font-size:10px}.pflot-guide .pflot-screen .pflot-tabs .pflot-tab-active{background:#fff;color:#007bff}.pflot-guide .pflot-screen .pflot-menu-row{display:flex;align-items:center;gap:8px;min-height:0;flex:0 1 auto;padding:5px 8px;border:0;border-bottom:1px solid #bbb;border-radius:0;background:#fff;color:#505653;font-size:12px}.pflot-guide .pflot-menu-icon{display:grid;place-items:center;width:24px;height:24px;flex:none;background:linear-gradient(#c3eaf2,#007fba);color:#fff;border-radius:4px;font-size:11px;font-weight:700}.pflot-guide .pflot-screen .pflot-focus{outline:2px solid #d17a20!important;outline-offset:-2px;border-color:#999!important;box-shadow:none!important;background:inherit!important;color:inherit!important}.pflot-guide .pflot-lcd-footer{margin-top:auto;padding:4px 5px;display:flex;gap:8px;justify-content:flex-end;align-items:center;min-height:26px;background:linear-gradient(#fafafa,#bcbcbc,#eee);border-top:1px solid #aaa}.pflot-guide .pflot-lcd-footer b{width:30%;text-align:center;padding:4px 2px;border:1px solid #fff;border-radius:5px;font-size:11px;line-height:1;color:#fff}.pflot-guide .pflot-dark-key{margin-right:auto;background:linear-gradient(#676767,#383838)}.pflot-guide .pflot-print-key{color:#20c719!important;background:#fff;border-color:#20c719!important}.pflot-guide .pflot-green-key{background:linear-gradient(#67db51,#27c716)}.pflot-guide .pflot-orange-key{background:linear-gradient(#ff973d,#ff642f)}.pflot-guide .pflot-mc-body{padding:7px 5px;flex:1;display:flex;flex-direction:column;gap:7px}.pflot-guide .pflot-mc-body p{font-size:11px;line-height:1.2;margin:0 0 7px}.pflot-guide .pflot-mc-item,.pflot-guide .pflot-mc-lot{display:grid;grid-template-columns:30% 1fr;gap:4px;align-items:start;font-size:11px}.pflot-guide .pflot-mc-item span,.pflot-guide .pflot-mc-lot span,.pflot-guide .pflot-lock-row span,.pflot-guide .pflot-lock-period span,.pflot-guide .pflot-screen .pflot-limit-grid span,.pflot-guide .pflot-keypad-entry span,.pflot-guide .pflot-keypad-entry b,.pflot-guide .pflot-screen .pflot-keypad span{border:1px solid #999;border-radius:5px;background:linear-gradient(#d9d9d9,#fff);box-shadow:inset 0 1px 2px #9995;padding:3px 4px;color:#555;text-align:center;font-size:11px}.pflot-guide .pflot-mc-lot{flex:1}.pflot-guide .pflot-mc-lot span{height:100%;text-align:left;color:#008aff;background:#fafafa}.pflot-guide .pflot-mc-message{padding:8px;display:grid;gap:6px}.pflot-guide .pflot-mc-message strong{text-align:center;color:#555;font-size:13px;padding:8px 0}.pflot-guide .pflot-lcd-lockout{padding:6px 4px;display:grid;gap:5px}.pflot-guide .pflot-lock-row{display:grid;grid-template-columns:35% 1fr 1fr;gap:4px;align-items:center}.pflot-guide .pflot-lock-row b,.pflot-guide .pflot-lock-period b{font-size:10px;font-weight:400}.pflot-guide .pflot-item-row{grid-template-columns:35% 1fr}.pflot-guide .pflot-lock-period{display:grid;grid-template-columns:23% 27% 23% 1fr;align-items:center;gap:3px}.pflot-guide .pflot-screen .pflot-selected{background:linear-gradient(#00b6ed,#0071d9,#00c9ee)!important;color:#fff!important;border-color:#4ca2c7!important}.pflot-guide .pflot-lcd-lockout .pflot-limit-grid{grid-template-columns:23% 1fr 1fr;gap:3px}.pflot-guide .pflot-lcd-lockout .pflot-limit-grid b{padding:1px 0;font-size:10px;font-weight:400}.pflot-guide .pflot-keypad-entry{display:grid;grid-template-columns:1fr 25px;gap:6px;padding:9px 12px 6px}.pflot-guide .pflot-screen .pflot-keypad{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:0 12px 8px}.pflot-guide .pflot-screen .pflot-keypad span{font-size:15px;line-height:1.05;font-weight:700;padding:3px}.pflot-guide .pflot-screen .pflot-screen-row{border:0;padding:4px 0}.pflot-guide .pflot-screen .pflot-screen-row b{font-weight:500}@media(max-width:600px){.pflot-guide .pflot-figure{padding:9px}.pflot-guide .pflot-layout{grid-template-columns:minmax(0,1fr)}.pflot-guide .pflot-desktop-nav{display:none}.pflot-guide .pflot-mobile-nav{display:flex}}@media print{.pflot-guide .pflot-layout{display:block}.pflot-guide .pflot-desktop-nav,.pflot-guide .pflot-mobile-nav{display:none!important}.pflot-guide .pflot-content{display:block}}.pflot-guide .pflot-data-paper{background:#fff;color:#171717;border:1px solid #c8ced3;box-shadow:0 3px 9px #23384915;padding:clamp(8px,2vw,18px);font-family:Arial,sans-serif;font-size:clamp(10px,1.3vw,13px);max-width:520px;margin:auto;min-width:0}.pflot-guide .pflot-sheet-stamp{font-size:9px;text-align:center;letter-spacing:.04em;color:#9b493d;border:1px solid #d8a59c;padding:4px;margin-bottom:13px;font-weight:700}.pflot-guide .pflot-doc-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:5px;font-size:10px;border-bottom:1px solid #555;padding-bottom:6px}.pflot-guide .pflot-doc-top b{font-size:12px;letter-spacing:.04em}.pflot-guide .pflot-data-paper h4{text-align:center;font-size:15px;margin:14px 0 12px;color:#171717}.pflot-guide .pflot-data-paper p{font-size:inherit;line-height:1.5;margin:8px 0}.pflot-guide .pflot-doc-table{border-collapse:collapse;width:100%;table-layout:fixed;margin:8px 0;font-size:inherit;color:#171717}.pflot-guide .pflot-doc-table :is(th,td){border:1px solid #777;text-align:center;padding:5px 2px;white-space:normal;overflow-wrap:anywhere;background:transparent;font-size:inherit}.pflot-guide .pflot-doc-table th{background:#f2f2f2;font-weight:700}.pflot-guide .pflot-doc-table th:nth-child(2){width:26%}.pflot-guide .pflot-doc-table th:nth-child(4){width:25%}.pflot-guide .pflot-doc-match{background:#fff1b9!important;color:#171717;border-bottom:1px solid #b58a2c}.pflot-guide .pflot-doc-fine{font-size:9px!important;color:#555}.pflot-guide .pflot-doc-footer{border-top:1px solid #aaa;padding-top:6px;display:flex;justify-content:space-between;font-size:9px;margin-top:24px}.pflot-guide .pflot-vial-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-width:390px;margin:auto}.pflot-guide .pflot-route-box{padding:12px 14px;margin:12px 0;border:1px solid #d3e0e8;border-left:4px solid #477d9c;border-radius:9px;background:#f5f9fc}.pflot-guide .pflot-route-box.found{border-left-color:#39806b;background:#f1f8f5}.pflot-guide .pflot-route-box.stop{border-left-color:#b06c43;background:#fff7f0}.pflot-guide .pflot-route-box p{margin:5px 0 0;line-height:1.5}.pflot-guide .pflot-request{border:1px solid #d5e0e7;border-radius:9px;padding:12px;margin:10px 0}.pflot-guide .pflot-request ul{padding-left:19px}.pflot-guide .pflot-lookup{border:1px solid #bccdd8;border-radius:10px;overflow:hidden;background:#fff;max-width:470px;margin:auto;color:#253c48}.pflot-guide .pflot-browser-top{display:flex;align-items:center;gap:10px;background:#e8eef1;padding:8px;font-size:11px;overflow-wrap:anywhere}.pflot-guide .pflot-lookup-body{padding:16px}.pflot-guide .pflot-lookup-body>b{color:#285b42;font-size:18px}.pflot-guide .pflot-lookup-field{border:1px solid #98aab5;border-radius:5px;padding:8px;display:flex;justify-content:space-between;gap:6px;background:#fff}.pflot-guide .pflot-lookup-field span{color:#fff;background:#356a50;border-radius:4px;padding:3px 6px}.pflot-guide .pflot-lookup-result{border:1px solid #d5e1db;border-radius:5px;padding:10px;margin:10px 0;display:grid;gap:6px;font-size:12px}.pflot-guide .pflot-lookup-result span{color:#286746;font-weight:700}.pflot-guide .pflot-lookup-body small{font-size:10px;color:#64737b}.pflot-guide .pflot-device{width:min(100%,270px);padding:6px;border-radius:7px;background:#d7dce0;box-shadow:inset 0 0 0 1px #a5aeb4}.pflot-guide .pflot-screen-title{height:6.25%;box-sizing:border-box;display:grid;place-items:center;padding:0;font-size:13px}.pflot-guide .pflot-screen-status{height:15.6%;box-sizing:border-box}.pflot-guide .pflot-screen-sub{height:8%;box-sizing:border-box;display:grid;place-items:center;padding:0;font-size:13px}.pflot-guide .pflot-screen .pflot-menu-row{flex:0 0 13%;padding:0 6px;font-size:12px}.pflot-guide .pflot-screen .pflot-menu-icon{width:25px;height:25px}.pflot-guide .pflot-lcd-footer{min-height:0;height:10%;box-sizing:border-box;flex:none;gap:10px;padding:3px 5px}.pflot-guide .pflot-lcd-footer b{box-sizing:border-box;height:100%;display:grid;place-items:center;padding:0}.pflot-guide .pflot-mc-body{gap:6px;min-height:0}.pflot-guide .pflot-mc-body p{text-transform:uppercase;font-weight:400;line-height:1.2;font-size:11px;margin-bottom:10px}.pflot-guide .pflot-mc-item,.pflot-guide .pflot-mc-lot{grid-template-columns:30% 1fr}.pflot-guide .pflot-mc-item b,.pflot-guide .pflot-mc-lot b{font-weight:400}.pflot-guide .pflot-mc-item span{text-align:left}.pflot-guide .pflot-lcd-lockout{flex:1;min-height:0;grid-template-rows:repeat(3,minmax(0,1fr)) 2.4fr;gap:3px;padding:5px 3px}.pflot-guide .pflot-lcd-lockout .pflot-limit-grid{min-height:0;grid-template-rows:repeat(4,minmax(0,1fr));gap:2px}.pflot-guide .pflot-lcd-lockout .pflot-limit-grid span{display:grid;place-items:center;padding:0;font-size:10px}.pflot-guide .pflot-keypad-entry{padding:8px 12px 5px;grid-template-columns:1fr 24px}.pflot-guide .pflot-screen .pflot-keypad{flex:1;min-height:0;grid-template-rows:repeat(5,minmax(0,1fr));gap:4px;padding:0 12px 5px}.pflot-guide .pflot-screen .pflot-keypad span{display:grid;place-items:center;padding:0;font-size:16px;box-shadow:0 1px 2px #5557,inset 0 1px 2px #8884}.pflot-guide .pflot-screen .pflot-keypad span:nth-child(n+13){background:linear-gradient(#fff,#f0f0f0)}@media(max-width:480px){.pflot-guide .pflot-data-paper{font-size:10px}.pflot-guide .pflot-doc-top{font-size:9px}.pflot-guide .pflot-doc-table :is(th,td){padding:4px 1px}}.pflot-guide .pflot-screen .pflot-menu-icon{background:transparent;border-radius:0}.pflot-guide .pflot-screen .pflot-menu-row{font-weight:700;text-align:left}.pflot-guide .pflot-paper>.pflot-figure{background:transparent;border:0;padding:8px 0 0;margin:0}.pflot-guide .pflot-paper>.pflot-figure figcaption{margin-top:10px}.pflot-guide .pflot-vial-photo{min-width:0;display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center;padding:10px 6px}.pflot-guide .pflot-vial-photo img{width:125px;height:125px;object-fit:contain;background:white;border-radius:8px}.pflot-guide .pflot-vial-photo>strong{font-size:12px;line-height:1.35;max-width:210px}.pflot-guide .pflot-vial-label{width:100%;max-width:190px;background:#fff;border:1px solid #c8d5d9;border-radius:5px;padding:7px;box-sizing:border-box;text-align:left}.pflot-guide .pflot-vial-label>small{font-size:10px;color:#596b75}.pflot-guide .pflot-vial-label>div{background:#fff1b9;display:flex;justify-content:space-between;gap:5px;flex-wrap:wrap;margin-top:4px;padding:4px;font-size:11px;color:#252525}.pflot-guide .pflot-vial-label b{font-weight:700}.pflot-guide .pflot-instructions li{margin:0 0 6px;line-height:1.5}.pflot-guide .pflot-route-box{margin:8px 0}.pflot-guide .pflot-request{font-size:13px}.pflot-guide .pflot-doc-fine{line-height:1.35}.pflot-guide .pflot-vial-grid{margin-bottom:10px}.pflot-guide .pflot-intro{display:flex;align-items:center;justify-content:space-between;gap:12px 20px;flex-wrap:wrap;margin:16px 0 20px;padding:12px 14px;background:#f3f8f9;border:1px solid #d7e6e9;border-radius:12px;box-sizing:border-box}.pflot-guide .pflot-intro>.pf-workflow-note{flex:1;min-width:min(100%,260px);margin:0;padding:0;border:0;background:transparent;box-shadow:none;line-height:1.5}.pflot-guide .pflot-switch{flex:none}.pflot-guide .pflot-switch-button{white-space:nowrap}.pflot-guide .pflot-switch-button span{font-size:18px;line-height:1;margin-left:3px}@media(max-width:600px){.pflot-guide .pflot-intro{align-items:stretch;margin:12px 0 16px;padding:12px}.pflot-guide .pflot-switch{flex:1 1 100%}.pflot-guide .pflot-switch-button{width:100%}}@media print{.pflot-guide .pflot-switch{display:none}}.pflot-guide .pflot-optional{margin:8px 0;border:1px solid #d3e0e8;border-radius:9px;background:#f5f9fc;overflow:hidden}.pflot-guide .pflot-optional summary{cursor:pointer;padding:12px 14px;font-weight:750;color:#28556c}.pflot-guide .pflot-optional-stop{background:#fff7f0;border-color:#e4cdb8}.pflot-guide .pflot-optional-stop summary{color:#80532d}.pflot-guide .pflot-optional-body{padding:0 12px 12px}.pflot-guide .pflot-optional-body>p{margin:0 0 8px}.pflot-guide .pflot-optional summary:focus-visible{outline:2px solid #277e9c;outline-offset:-2px}.pflot-guide .pflot-slot-card,.pflot-guide .pflot-range-card{border:1px solid #cddfe3;border-radius:12px;background:#fff;overflow:hidden;margin:12px 0}.pflot-guide .pflot-card-heading{display:flex;justify-content:space-between;align-items:center;gap:6px 12px;flex-wrap:wrap;padding:13px 15px;border-bottom:1px solid #e1ebee;color:#24465a;background:#f6fafb}.pflot-guide .pflot-card-heading strong{font-size:14px}.pflot-guide .pflot-card-heading small{font-size:11px;color:#607987}.pflot-guide .pflot-slot-table{width:100%;border-collapse:collapse;table-layout:fixed;margin:0;font-size:13px;color:#24465a}.pflot-guide .pflot-slot-table :is(th,td){border:0;border-bottom:1px solid #e4edf0;padding:12px 10px;vertical-align:middle;text-align:center;white-space:normal;overflow-wrap:normal;background:transparent}.pflot-guide .pflot-slot-table th:first-child{text-align:left;width:38%;padding-left:15px}.pflot-guide .pflot-slot-table thead th{font-size:12px;font-weight:700;background:#fbfdfe}.pflot-guide .pflot-slot-table tbody tr:last-child>*{border-bottom:0}.pflot-guide .pflot-slot-table tbody th{font-weight:750}.pflot-guide .pflot-slot-table td strong{display:block;font-weight:750}.pflot-guide .pflot-slot-table td small{display:block;font-size:10px;line-height:1.3;color:#607987;margin-top:3px}.pflot-guide .pflot-slot-tag{display:inline-block;min-width:47px;padding:5px 9px;border-radius:6px;font-weight:800}.pflot-guide .pflot-slot-tag.qc1{background:#e4f3f2;color:#216e68}.pflot-guide .pflot-slot-tag.qc2{background:#e6eff9;color:#2b5f8c}.pflot-guide .pflot-range-axis{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) minmax(0,1fr);align-items:center;gap:8px;padding:16px 14px}.pflot-guide .pflot-range-end{padding:10px 5px;text-align:center;border-radius:8px;background:#edf7f6;border:1px solid #b7dcd7;color:#206c65}.pflot-guide .pflot-range-end.upper{background:#edf4fb;border-color:#c5d9ed;color:#2a5d89}.pflot-guide .pflot-range-end span{display:block;font-size:10px;letter-spacing:.06em;font-weight:800}.pflot-guide .pflot-range-end b{display:block;font-size:14px;margin-top:4px}.pflot-guide .pflot-range-track{text-align:center;color:#49697a;min-width:0}.pflot-guide .pflot-range-track span,.pflot-guide .pflot-range-track small{display:block;font-size:10px;font-weight:650}.pflot-guide .pflot-range-line{height:5px;border-radius:4px;background:linear-gradient(90deg,#3a9187,#4281b4);margin:9px 5px;display:flex;align-items:center;justify-content:space-between}.pflot-guide .pflot-range-line i{width:9px;height:9px;border-radius:50%;background:#3a9187;border:1px solid white;flex:none}.pflot-guide .pflot-range-line i:last-child{background:#4281b4}.pflot-guide .pflot-range-foot{padding:0 14px 13px;color:#526e7c;font-size:12px;text-align:center}.pflot-guide .pflot-verify{border:1px solid #d3e2e5;border-radius:11px;padding:12px 14px;margin:6px 0 14px;min-width:0;background:#fff}.pflot-guide .pflot-verify-items{display:grid;gap:0;list-style:none;margin:0;padding:0}.pflot-guide .pflot-check{display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid #e7eef0;color:#29485d;font-size:13px;line-height:1.5}.pflot-guide .pflot-check:last-child{border-bottom:0}.pflot-guide .pflot-verify-note{font-size:11px;color:#607987;margin:8px 0 0}.pflot-guide .pflot-finish-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 14px}.pflot-guide .pflot-finish-actions>*{margin:0}.pflot-guide .pflot-finish-actions .pfm-log-button{text-decoration:none}@media(max-width:480px){.pflot-guide .pflot-slot-table{font-size:11px}.pflot-guide .pflot-slot-table :is(th,td){padding:9px 5px}.pflot-guide .pflot-slot-table th:first-child{padding-left:8px}.pflot-guide .pflot-range-axis{gap:4px;padding:12px 7px}.pflot-guide .pflot-range-end b{font-size:11px}.pflot-guide .pflot-range-track span,.pflot-guide .pflot-range-track small{font-size:9px}.pflot-guide .pflot-finish-actions>*{flex:1 1 100%;text-align:center}}.pflot-guide .pflot-check-icon{display:grid;place-items:center;flex:none;width:20px;height:20px;border-radius:50%;background:#e8f4f1;color:#28766d;margin-top:1px}.pflot-guide .pflot-action{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:10px 14px;box-sizing:border-box;border:1px solid #b6d4d7;border-radius:9px;background:#f4faf9;color:#216c72;font:inherit;font-size:13px;font-weight:750;line-height:1.3;text-decoration:none;cursor:pointer;transition:background .15s,border-color .15s}.pflot-guide .pflot-action svg{flex:none}.pflot-guide .pflot-action.primary{background:#237d7c;border-color:#237d7c;color:#fff}.pflot-guide .pflot-action.secondary:hover{background:#e4f2f1;border-color:#76b0b0}.pflot-guide .pflot-action.primary:hover{background:#1a6565;border-color:#1a6565}.pflot-guide .pflot-action:focus-visible{outline:2px solid #277e9c;outline-offset:3px}@media(max-width:480px){.pflot-guide .pflot-action{width:100%}}.pflot-guide .pflot-content{gap:15px}.pflot-guide .pflot-content>.pf-workflow-step{margin:0;box-shadow:none;border:1px solid #d9e5e8;border-radius:12px;overflow:hidden}.pflot-guide .pf-workflow-head{padding:14px 17px;gap:10px;background:#eef7f7;border-bottom:1px solid #dfeaec}.pflot-guide .pf-workflow-label{gap:3px}.pflot-guide .pf-workflow-label strong{line-height:1.35}.pflot-guide .pf-workflow-label small{margin:0;font-size:12px}.pflot-guide .pf-workflow-detail{padding:15px 17px}.pflot-guide .pflot-instructions{margin:0 0 12px;padding-left:19px}.pflot-guide .pflot-instructions li{padding:1px 0;margin:0 0 5px}.pflot-guide .pflot-instructions li:last-child{margin-bottom:0}.pflot-guide .pflot-single-action{margin:0 0 12px;line-height:1.55}.pflot-guide .pflot-figure{margin:8px 0;padding:10px;background:#f7fafb;border-color:#e1eaed}.pflot-guide .pflot-pair{gap:10px}.pflot-guide .pflot-pair>.pflot-figure{margin:0}.pflot-guide .pflot-figure figcaption{margin-top:8px;font-size:11.5px;line-height:1.4}.pflot-guide .pflot-range-workspace{border:1px solid #d5e3e7;border-radius:11px;overflow:hidden;margin:10px 0 0;background:#fff}.pflot-guide .pflot-range-workspace .pflot-slot-card,.pflot-guide .pflot-range-workspace .pflot-range-card{border:0;border-radius:0;margin:0}.pflot-guide .pflot-range-workspace .pflot-range-card{border-top:1px solid #dce8ec;background:#f8fbfc}.pflot-guide .pflot-range-title{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 14px 0;color:#24465a;font-size:13px}.pflot-guide .pflot-range-title small{font-size:11px;color:#607987}.pflot-guide .pflot-range-axis{padding:12px 14px 14px;grid-template-columns:minmax(0,1fr) minmax(0,.65fr) minmax(0,1fr)}.pflot-guide .pflot-range-end{padding:8px 4px}.pflot-guide .pflot-slot-table :is(th,td){padding-top:10px;padding-bottom:10px}.pflot-guide .pflot-control-examples{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;width:100%;max-width:1100px;margin:10px auto;box-sizing:border-box;align-items:stretch}.pflot-guide .pflot-control-examples .pflot-control-group{flex:1 1 250px;max-width:350px;box-sizing:border-box}@media(max-width:600px){.pflot-guide .pflot-control-examples .pflot-control-group{flex-basis:100%;max-width:370px}}.pflot-guide .pflot-control-group{min-width:0;border:1px solid #dce6e9;border-radius:10px;padding:10px;background:#f8fbfc}.pflot-guide .pflot-control-group>strong{display:block;text-align:center;font-size:13px;color:#29485d}.pflot-guide .pflot-control-group .pflot-vial-grid{width:100%;max-width:340px;margin:0 auto;justify-content:center}.pflot-guide .pflot-control-group .pflot-vial-photo>strong{min-height:1.35em;display:flex;align-items:center;justify-content:center}.pflot-guide .pflot-control-product{display:block;text-align:center;color:#526d7d;font-size:11px;line-height:1.4;min-height:2.8em;margin:4px 0 2px}.pflot-guide .pflot-control-group .pflot-vial-photo img{width:min(100%,100px);height:auto;aspect-ratio:1}.pflot-guide .pflot-vial-extra{font-size:10px;color:#526d7d;text-align:center}.pflot-guide .pflot-control-group .pflot-vial-label{margin-top:auto}.pflot-guide .pflot-control-caption{flex:0 0 100%;color:#526d7d;font-size:12px;text-align:center}.pflot-guide .pf-workflow-detail>.pf-workflow-note{margin-top:12px}.pflot-guide .pflot-nav-item{padding:8px 6px}@media(max-width:600px){.pflot-guide .pf-workflow-head{padding:12px}.pflot-guide .pf-workflow-detail{padding:12px}.pflot-guide .pflot-content{gap:12px}.pflot-guide .pflot-range-axis{padding:10px 8px}.pflot-guide .pflot-range-title{padding:10px 8px 0}}.pflot-guide .pflot-kit-panel{min-width:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:9px 6px}.pflot-guide .pflot-kit-panel>strong{font-size:14px;color:#29485d}.pflot-guide .pflot-kit-art{display:block;width:100%;max-width:400px;height:auto;font-family:Arial,sans-serif}.pflot-guide .pflot-kit-panel+.pflot-kit-panel{border-left:1px solid #dce6e9}@media(max-width:520px){.pflot-guide .pflot-kit-panel+.pflot-kit-panel{border-left:0;border-top:1px solid #dce6e9}}.pflot-guide .pflot-sheet-location{display:flex;align-items:flex-start;gap:12px;background:#f3f8fa;border:1px solid #d6e4ea;border-radius:10px;padding:12px 14px;margin:0 0 12px;color:#29485d}.pflot-guide .pflot-sheet-location-icon{display:grid;place-items:center;flex:0 0 44px;height:44px;background:#e3eef3;color:#39718a;border-radius:9px}.pflot-guide .pflot-sheet-location strong,.pflot-guide .pflot-sheet-path-head strong{font-size:14px;font-weight:750}.pflot-guide .pflot-sheet-location p{margin:4px 0;line-height:1.5;font-size:13px}.pflot-guide .pflot-sheet-location small,.pflot-guide .pflot-sheet-path-head small{display:block;color:#526e7c;font-size:12px;line-height:1.45;margin-top:4px}.pflot-guide .pflot-sheet-path{border:1px solid #cfe1dc;border-radius:10px;background:#fff;overflow:hidden;margin:0 0 10px}.pflot-guide .pflot-sheet-path-head{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#eef7f4;color:#285a51}.pflot-guide .pflot-path-letter{display:grid;place-items:center;width:26px;height:26px;flex:none;border-radius:50%;background:#d6ebe5;color:#28685b;font-size:13px;font-weight:800}.pflot-guide .pflot-sheet-path>.pflot-figure{border:0;border-radius:0;margin:0;background:#fff;padding:12px}.pflot-guide .pflot-sheet-next{background:#f3f8f6;border-top:1px solid #deebe6;padding:10px 14px;font-size:12px;font-weight:700;color:#285a51;display:flex;align-items:center;flex-wrap:wrap;gap:6px}.pflot-guide .pflot-sheet-path .pflot-pair{align-items:center}@media(max-width:600px){.pflot-guide .pflot-sheet-location{padding:10px;gap:8px}.pflot-guide .pflot-sheet-location-icon{flex-basis:34px;height:34px}.pflot-guide .pflot-sheet-location-icon svg{width:23px;height:23px}}.pflot-guide .pflot-assay-limits{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:14px 0 8px}.pflot-guide .pflot-assay-example{flex:1 1 250px;max-width:330px;min-width:0;border:1px solid #d6e4e9;border-radius:11px;overflow:hidden;background:#fff;padding:10px;box-sizing:border-box}.pflot-guide .pflot-assay-example h4{margin:0 0 10px;text-align:center;color:#29485d;font-size:15px;line-height:1.4}.pflot-guide .pflot-assay-example .pflot-figure{padding:0;margin:0;background:transparent;border:0}.pflot-guide .pflot-assay-example .pflot-figure figcaption{display:none}.pflot-guide .pflot-assay-vials{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;border-top:1px solid #e1eaed;margin-top:12px;padding-top:10px}.pflot-guide .pflot-assay-vial{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:0;text-align:center;color:#29485d;font-size:12px}.pflot-guide .pflot-assay-vial img{width:82px;height:82px;max-width:100%;object-fit:contain;background:#fff}.pflot-guide .pflot-assay-vial small{font-size:10px;color:#607987}.pflot-guide .pflot-assay-hint{font-size:12px;color:#526e7c;text-align:center;margin:8px 0 14px}.pflot-guide .pflot-keypad-example{max-width:340px;margin:12px auto 0}.pflot-guide .pflot-assay-example .pflot-screen .pflot-limit-grid span{white-space:nowrap}.pflot-guide .pflot-assay-example .pflot-screen .pflot-limit-grid span.pflot-focus{background:#fff2cf!important;outline-color:#d17a20!important}@media(max-width:600px){.pflot-guide .pflot-assay-example{flex-basis:100%}}.pflot-guide .pflot-save-flow{margin:18px 0 4px;border-top:1px solid #dbe7ec;padding-top:14px}.pflot-guide .pflot-save-flow>h4{margin:0 0 6px;color:#29485d;font-size:15px}.pflot-guide .pflot-save-flow>p{font-size:13px;color:#526e7c;line-height:1.5;margin:0 0 12px}.pflot-guide .pflot-save-flow .pflot-pair{max-width:740px;margin:0 auto 12px}.pflot-guide .pflot-save-flow .pflot-figure{height:100%;box-sizing:border-box}.pflot-guide .pflot-save-focus{outline:2px solid #d17a20!important;outline-offset:2px}.pflot-guide .pflot-save-flow .pflot-save-next{margin:10px 0 0;padding:10px 12px;background:#eef7f4;border-radius:8px;color:#285a51}.pflot-guide .pflot-action-heading{display:flex;align-items:center;gap:9px;margin:0 0 12px;text-align:left}.pflot-guide .pflot-action-number{display:grid;place-items:center;flex:0 0 26px;height:26px;border-radius:50%;background:#2f729a;color:#fff;font-size:13px;font-weight:750}.pflot-guide .pflot-action-heading strong{display:block;font-size:14px;line-height:1.3;color:#29485d}.pflot-guide .pflot-action-heading small{display:block;margin-top:3px;font-size:11px;line-height:1.4;color:#526e7c}.pflot-guide .pflot-save-flow .pflot-action-heading{min-height:42px}</style>';
 const nav='<nav class="pflot-desktop-nav" aria-label="Lot setup steps"><div class="pflot-nav-heading"><strong>Steps</strong><small data-pflot-count>1 of '+steps.length+'</small></div>'+steps.map((x,i)=>'<button type="button" class="pflot-nav-item" data-pflot-jump="'+i+'" '+(i===0?'aria-current="step"':'')+'><span>'+(i+1)+'</span><span>'+x[0]+'</span></button>').join('')+'</nav>';
 const mobile='<div class="pflot-mobile-nav" role="group" aria-label="Lot setup step navigation"><button type="button" data-pflot-prev aria-label="Previous step" disabled>‹</button><select data-pflot-select aria-label="Jump to step">'+steps.map((x,i)=>'<option value="'+i+'">'+(i+1)+' / '+steps.length+' · '+x[0]+'</option>').join('')+'</select><button type="button" data-pflot-next aria-label="Next step">›</button></div>';
 return styles+'<section class="pflot-guide" aria-label="'+(reagent?'Reagent lot':'QC lot')+' setup procedure"><div class="pflot-intro">'+note(intro)+'<div class="pflot-switch"><button type="button" class="pflot-action secondary pflot-switch-button" data-gotab="'+(reagent?'lot-qc-setup':'lot-reagent-setup')+'">'+(reagent?'New QC Lot':'New Reagent Lot')+' <span aria-hidden="true">›</span></button></div></div><div class="pflot-layout">'+nav+mobile+'<div class="pflot-content">'+steps.map((x,i)=>'<article class="pf-workflow-step pf-workflow-static" id="pflot-step-'+(i+1)+'"><header class="pf-workflow-head"><span class="pf-workflow-no">'+(i+1)+'</span><span class="pf-workflow-label"><strong>'+x[0]+'</strong>'+(x[1]?'<small>'+x[1]+'</small>':'')+'</span></header><div class="pf-workflow-detail">'+(x[2].length===1?'<p class="pflot-single-action">'+x[2][0]+'</p>':x[2].length?'<ul class="pflot-instructions">'+x[2].map(t=>'<li>'+t+'</li>').join('')+'</ul>':'')+x[3]+(x[4]||'')+'</div></article>') .join('')+'</div></div></section>';
}
 // New-lot navigation is isolated from the shared guided-step rail: no scroll
 // position writes during active-step updates and no nested mobile scroll box.
 if(typeof document!=='undefined' && typeof window!=='undefined'){
  let lotFrame=0,lotLast=null,lotObserver=null,lotTarget=-1,lotTimeout=0;
  const lotRoot=()=>document.querySelector('.pflot-guide');
  function lotCards(guide){return [...guide.querySelectorAll('.pflot-content > .pf-workflow-step')];}
  function lotActive(guide,index){
   guide.querySelectorAll('[data-pflot-jump]').forEach((button,i)=>{
    if(i===index){if(button.getAttribute('aria-current')!=='step')button.setAttribute('aria-current','step');}
    else if(button.hasAttribute('aria-current'))button.removeAttribute('aria-current');
   });
   const select=guide.querySelector('[data-pflot-select]'),count=guide.querySelector('[data-pflot-count]'),prev=guide.querySelector('[data-pflot-prev]'),next=guide.querySelector('[data-pflot-next]'),total=lotCards(guide).length;
   if(select&&select.value!==String(index))select.value=String(index);
   if(count&&count.textContent!==(index+1)+' of '+total)count.textContent=(index+1)+' of '+total;
   if(prev)prev.disabled=index===0;if(next)next.disabled=index===total-1;
   window.LAB_STEP_FLOAT?.sync(guide.querySelector(".pflot-mobile-nav"));
  }
  function lotRefresh(){
   lotFrame=0;const guide=lotRoot();if(!guide)return;
   const layout=guide.querySelector('.pflot-layout');if(!layout)return;
   if(guide!==lotLast){
    if(lotObserver)lotObserver.disconnect();lotLast=guide;lotTarget=-1;
    if(typeof ResizeObserver!=='undefined'){lotObserver=new ResizeObserver(lotSchedule);lotObserver.observe(layout);}
   }
   const header=document.querySelector('.topbar'),top=Math.max(0,header?header.getBoundingClientRect().bottom:69)+8;
   const topValue=Math.round(top)+'px';if(guide.style.getPropertyValue('--pflot-top')!==topValue)guide.style.setProperty('--pflot-top',topValue);
   const compact=layout.clientWidth<720||window.matchMedia("(pointer: coarse) and (max-width: 1000px) and (max-height: 520px)").matches;layout.classList.toggle('is-compact',compact);
   if(lotTarget>=0){lotActive(guide,lotTarget);return;}
   const cards=lotCards(guide);if(!cards.length)return;
   const marker=top+(compact?82:35);let index=0;
   cards.forEach((card,i)=>{if(card.getBoundingClientRect().top<=marker)index=i;});
   const page=document.scrollingElement;if(page&&page.scrollHeight-page.scrollTop-page.clientHeight<4)index=cards.length-1;
   lotActive(guide,index);
  }
  function lotSchedule(){if(!lotFrame)lotFrame=requestAnimationFrame(lotRefresh);}
  function lotRelease(){lotTarget=-1;clearTimeout(lotTimeout);lotSchedule();}
  function lotJump(guide,index){const cards=lotCards(guide);if(!cards.length)return;index=Math.max(0,Math.min(cards.length-1,index));lotTarget=index;lotActive(guide,index);clearTimeout(lotTimeout);(cards[index].previousElementSibling?.matches(".lc-phase-divider")?cards[index].previousElementSibling:cards[index]).scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});lotTimeout=setTimeout(lotRelease,1100);}
  document.addEventListener('click',e=>{const b=e.target.closest('[data-pflot-jump],[data-pflot-prev],[data-pflot-next]');const guide=b?.closest('.pflot-guide');if(!guide||b.disabled)return;const index=Number(guide.querySelector('[data-pflot-select]').value);lotJump(guide,b.hasAttribute('data-pflot-jump')?Number(b.dataset.pflotJump):index+(b.hasAttribute('data-pflot-prev')?-1:1));});
  document.addEventListener('change',e=>{
   if(!e.target.matches('[data-pflot-ref-check]'))return;
   const list=e.target.closest('.pflot-ref-checklist');
   if(!list)return;
   const checks=[...list.querySelectorAll('[data-pflot-ref-check]')];
   const count=checks.filter(x=>x.checked).length;
   list.querySelector('output').textContent=count+' of '+checks.length+' checked';
   list.querySelector('progress').value=count;
  });
  document.addEventListener('change',e=>{const select=e.target.closest('[data-pflot-select]');const guide=select?.closest('.pflot-guide');if(guide)lotJump(guide,Number(select.value));});
  window.addEventListener('scroll',lotSchedule,{passive:true});window.addEventListener('resize',lotSchedule,{passive:true});
  for(const event of ['wheel','touchstart'])window.addEventListener(event,()=>{if(lotTarget>=0)lotRelease();},{passive:true});
  const root=document.getElementById('mainContent');if(root&&typeof MutationObserver!=='undefined')new MutationObserver(lotSchedule).observe(root,{childList:true,subtree:true});
  lotSchedule();
 }

// Report layout follows PATHFAST Operator's Manual 4.70EN, sections 7.6.2 and 8.7.2.
function calQcPrintout(group){
 const manual='https://www.phchd.com/eu/-/media/biomedical/europe/Marketing_materials/Product_flyers/Pathfast/ivdr_and_doc/english/EnglishPATHFAST_Instruction-for-use_4%2C-d-%2C60EN.pdf?rev=949b82829612441f8be34bfc6d7fdcfc';
 const assay=group.id==='troponin'?'hs-cTnI':group.id==='ntprobnp'?'NTproBNP':'D-dimer';
 const meta='INSTRUMENT SERIAL: [serial]<br>PROGRAM VERSION: [version]<br>OPERATOR ID: [operator]';
 const line='<div class="pf-receipt-rule" aria-hidden="true"></div>';
 const lot='REAGENT LOT: [lot]';
 const receipt=(title,body,check)=>'<section class="pf-receipt-item"><h4>'+title+'</h4><div class="pf-receipt-paper">'+line+body+'</div><p>'+check+'</p></section>';
 const cal=receipt('Calibration report','DATE: [date / time]<br>'+meta+'<div class="pf-receipt-gap"></div>'+assay+'<div class="pf-receipt-gap"></div>'+lot+'<div class="pf-receipt-gap"></div><strong class="pf-receipt-highlight">CALIBRATION PASSED</strong><div class="pf-receipt-gap"></div>CAL F: a( — ) b( — )<br>ERROR CODE:<br>TYPE: &nbsp; COUNT :REMARK<br>CAL1: &nbsp; [count]:<br>CAL1: &nbsp; [count]:<br>CAL2: &nbsp; [count]:<br>CAL2: &nbsp; [count]:','Look for CALIBRATION PASSED and review any error codes.');
 const qc=(n)=>receipt('QC'+n+' report','DATE: [date / time]<br>SAMPLE ID:<br>LANE: '+(n+4)+'<div class="pf-receipt-gap"></div><strong class="pf-receipt-assay">'+assay+'</strong><strong class="pf-receipt-value">[result] [unit]</strong><div class="pf-receipt-gap"></div>REMARK:<br><strong>SAMPLE: QC'+n+'</strong><div class="pf-receipt-gap"></div>'+meta+'<br>'+lot+'<br>CALIBRATED ON: [date]','Confirm QC'+n+' is within its approved range and review any remarks.');
 return '<figure class="pf-cal-printout"><header><strong>What the printed results look like</strong><small>Built-in PATHFAST printer</small></header><div class="pf-receipt-grid">'+cal+qc(1)+qc(2)+'</div><figcaption>Example layout based on the manufacturer’s manual; bracketed fields are placeholders. The actual printout may vary by assay and software version. Check both QC results against the approved lot-specific ranges; a passed calibration alone is not enough. <a href="'+manual+'#page=98" target="_blank" rel="noopener noreferrer">Manufacturer calibration printout ↗</a> · <a href="'+manual+'#page=86" target="_blank" rel="noopener noreferrer">Manufacturer QC printout ↗</a></figcaption></figure>';
}
function render(){
 const group=selectedGroup();
 const x=group?esc(group.label):"";
 function calHeaderNavigation(){
  return '<div class="pfux-cal-navigation pfux-cal-header-nav" role="group" aria-label="Calibration step navigation">'+
   '<button type="button" data-pf-prev '+(currentStep===1?'disabled':'')+'>← Previous</button>'+
   '<span class="pfux-cal-progress">'+currentStep+' / 14</span>'+
   '<button type="button" class="primary" '+(currentStep===14?'data-pf-toggle-all':'data-pf-next')+'>'+
     (currentStep===14?'View all steps ↗':'Next step →')+'</button></div>';
 }
 const phaseFor=n=>n<=2?'Gather and prepare':n<=6?'Load the analyzer':n<=12?'Run CAL + QC':'Review and document';
 const action=(text)=>window.LAB_PROCEDURE_ACTIONS?.render(text,"pf-cal-action")||'<p class="pf-cal-action">'+text+'</p>';
 const warning=(text)=>'<p class="pf-cal-warning"><b>Important:</b> '+text+'</p>';
 function step(n,title,desc,inner){
  if(!showAllSteps&&n!==currentStep)return '';
  const guided=!showAllSteps&&n===currentStep;
  // Main step cards are static. Only explicit step navigation buttons change stages.
  return '<article data-cal-step="'+n+'" class="pf-workflow-step pf-workflow-static'+(guided?' pf-workflow-has-nav':'')+'">'+
    '<header class="pf-workflow-head"><span class="pf-workflow-no">'+String(n)+'</span>'+
    '<span class="pf-workflow-label"><span class="pf-cal-phase-label">'+phaseFor(n)+'</span><strong>'+title+'</strong>'+(desc?'<small>'+desc+'</small>':'')+'</span>'+
    (guided?calHeaderNavigation():'')+'</header>'+
    '<div class="pf-workflow-detail">'+(inner||"")+(guided?'<div class="pf-cal-bottom-nav">'+calHeaderNavigation()+'</div>':'')+'</div></article>';
 }
 let h='<section class="pf-calibration-guide pf-cal-flow" aria-label="PATHFAST 28-day calibration and QC guide">'+
 '<header class="pf-calibration-heading"><div><span class="pf-eyebrow">PATHFAST · CALIBRATION AND QC</span>'+
 '<h2>28-day calibration + QC</h2><p>Select an assay, gather materials, run calibration and QC, then document the results.</p></div>'+
 '<span class="pf-interval">↻ 28 DAYS</span></header>'+
 '<div class="pf-calibration-body">'+
 (window.LAB_PATHFAST_TRAINING_VIDEO?.('cal-qc')||'')+
 panelPicker();
 if(!group){
  h+='<div class="pf-panel-empty" aria-live="polite"><span class="pf-panel-empty-icon">▤</span><strong>Select the assay to start</strong><p>Choose the test you are calibrating to view its materials and instructions.</p></div>';
 }else{
  const total=14;
  const qc1=group.id==='troponin'?'Level 1B':group.id==='ddimer'?'Low':'Level 1';
  const qc2=group.id==='ddimer'?'Level 1':'Level 3';
  const laneGroups=[
   ['1–2','CAL 1','Use the same liquid calibrator bottle.','cal1',''],
   ['3–4','CAL 2','Use the same reconstituted vial.','cal2',''],
   ['5','QC1',qc1,'qc1',group.id==='troponin'?'Level 1 (#146) also acceptable if approved.':''],
   ['6','QC2',qc2,'qc2','']
  ];
  const laneList='<div class="pf-cal-lane-summary" role="list" aria-label="Materials by lane">'+laneGroups.map(([range,name,description,tone,extra])=>
   '<div role="listitem" class="pf-cal-lane-card '+tone+'"><span class="pf-cal-lane-range">'+(range.includes('–')?'LANES ':'LANE ')+range+'</span><strong>'+esc(name)+'</strong><span class="pf-cal-lane-count">'+(range.includes('–')?'2 cartridges':'1 cartridge')+'</span><span>'+esc(description)+'</span>'+(extra?'<small>'+esc(extra)+'</small>':'')+'</div>'
  ).join('')+'</div>';
  const laneMap=(filled=false,withVials=false)=>'<div class="pf-rack-header"><div><h3>'+(withVials?'Transfer the matching material into each sample well':filled?'Compare the prepared rack':'Six seated cartridges · empty sample wells')+'</h3></div></div>'+
   '<div class="pf-qc-vertical-layout"><div class="pf-rack-box">'+rack(filled,group,withVials)+'</div>'+(withVials?laneList:'')+'</div>'+
   '<p class="pf-workflow-note">Example lane layout. Confirm actual analyzer assignments; replicate and lockout settings may change the order.</p>';

  h+='<div class="pf-selected-panel"><span class="pf-selected-dot"></span><strong>'+x+'</strong><span>CAL + QC</span></div>'+
   '<div class="pfux-cal-toolbar"><div><strong>'+(showAllSteps?'All 14 steps':'Step '+currentStep+' of '+total)+'</strong><span>Use the sidebar to jump to any step.</span></div><div class="pfux-cal-toolbar-actions"><div class="pfux-cal-mode-switch" role="group" aria-label="Calibration procedure display mode"><button type="button" data-pf-view="guided" aria-pressed="'+(!showAllSteps)+'">Step by step</button><button type="button" data-pf-view="all" aria-pressed="'+showAllSteps+'">All steps</button></div></div></div>'+
   '<nav class="pfux-stage-nav pfux-cal-stage-nav" aria-label="PATHFAST calibration and quality control steps"><div class="pfux-stage-track" role="group" aria-label="Select a calibration step">'+[
    'Gather kits and QC','Prepare CAL and QC','Load six cartridges','Dispense CAL and QC','Load rack and tips',
    'Close analyzer hood','Check assay status','Return to ASSAY menu','Select CAL/QC and assay','Verify six lanes',
    'Start CAL and QC','Monitor run','Review CAL and QC','File and store materials'
   ].map((label,i)=>([0,2,6,12].includes(i)?'<span class="pf-cal-rail-phase">'+phaseFor(i+1)+'</span>':'')+'<button type="button" data-pf-jump="'+(i+1)+'" class="pfux-stage-button'+(currentStep===i+1?' is-current':i+1<currentStep?' is-previous':'')+'" aria-label="Step '+(i+1)+' of '+total+': '+esc(label)+'" '+(currentStep===i+1?'aria-current="step"':'')+'><span class="pfux-stage-number">'+String(i+1)+'</span><span class="pfux-stage-name">'+esc(label)+'</span></button>').join('')+'</div></nav>'+
   '<p class="pfux-cal-scroll-hint">Scroll horizontally to view all 14 steps →</p>'+
   '<div class="pfux-cal-meter" role="progressbar" aria-label="Calibration procedure progress" aria-valuemin="1" aria-valuemax="'+total+'" aria-valuenow="'+currentStep+'"><span style="width:'+(currentStep/total*100)+'%"></span></div>';
  h+=step(1,'Gather cartridges, calibrators and controls','Before logging in · '+x,
      panelContent(group));
  h+=step(2,'Prepare calibrators and controls','',
      '<div class="pf-cal-prep-flow"><h3 class="pf-cal-subheading">A · CAL 1</h3><div class="pf-cal-one-material">'+
      material('CAL 1 · ready-to-use','LIQUID CALIBRATOR','If frozen, check the CAL 1 lot insert for thawing temperature, time and stability before preparing it. Use CAL 1 as supplied for lanes 1 and 2.',svgCal1(group),'cal1','LANES 1 + 2')+
      '</div><h3 class="pf-cal-subheading">B · CAL 2: choose one option</h3><div class="pf-cal-option"><h4>Previously prepared CAL 2</h4>'+action('If the frozen vial is valid for the matching reagent lot, thaw and prepare it according to the assay IFU. Skip the new-vial instructions.')+'</div><div class="pf-cal-option"><h4>New CAL 2</h4><div class="pf-cal-prep-row pf-cal-prep-pair">'+
      material('CAL 2 powder','1 VIAL','Use one of the two vials.',svgCal2(1,group),'cal2')+
      material('Blue diluent','1 VIAL','Use one matching diluent. Keep the backup set unopened.',svgDiluent(1),'diluent')+
      '</div>'+cal2MixIllustration(group)+'</div><h3 class="pf-cal-subheading">C · Bio-Rad controls</h3>'+action('Thaw and gently mix QC1 and QC2 as directed by the current lot-specific insert. Check for unsuitable material and keep all four prepared materials separately identified. For BNP/NT-proBNP, check the latest revised insert.')+qcGallery(group)+'</div>');
  h+=step(3,'Load six cartridges into the rack','',
      action('Place the metal rack in the clear loading base. Insert six matching cartridges until fully seated. Leave the front sample wells empty.')+laneMap(false,false));
  h+=step(4,'Dispense CAL 1, CAL 2 and QC','',
      action('Gently mix as directed by the insert. Use a fresh tip for each transfer. Fill each clear front sample well to its assay-specific mark without bubbles or cross-contamination.')+warning('Do not dispense into the round detection wells. Use the same prepared CAL 2 vial for both CAL 2 cartridges.')+laneMap(true,true));
  h+=step(5,'Load the rack and tips','',
      action('Seat the rack, install one new tip per active lane and check that the center waste-tip box is seated and not full.')+
      (window.LAB_EQUIPMENT_ART?.pathfastActionVisual?window.LAB_EQUIPMENT_ART.pathfastActionVisual('assembled','cal'):'')+
      '');
  h+=step(6,'Close the analyzer hood','',
      action('Confirm the rack, all six tips and waste-tip box are in place. Close the hood fully.')+
      (window.LAB_EQUIPMENT_ART?.pathfastActionVisual?window.LAB_EQUIPMENT_ART.pathfastActionVisual('hood','cal').replace('<figcaption>After loading the rack, tips and waste-tip box, lower the raised hood fully and confirm it is closed before START.</figcaption>',''):'')+
      warning('Do not start with the hood open.'));
  h+=step(7,'Log in and check assay status','',
      action('Sign in with your operator credentials and check the status of the selected assay.')+
      window.LAB_PATHFAST_SCREEN.login()+
      window.LAB_PATHFAST_SCREEN.home(group.label,"cal")+
      window.LAB_PATHFAST_SCREEN.status(group.label)+
      warning('Do not test patients on a locked or unavailable assay until required calibration and QC are accepted.'));
  h+=step(8,'Return to the ASSAY menu','',
      action('Tap <b>BACK</b> to return to the assay operation choices.')+
      window.LAB_PATHFAST_SCREEN.home(group.label,"cal","back")+
      '');
  h+=step(9,'Select CAL/QC and '+x,'',
      action('With QC Lockout ON, tap <b>CAL/QC</b>, select the assay and verify the reagent LOT.')+
      window.LAB_PATHFAST_SCREEN.menu("cal")+
      window.LAB_PATHFAST_SCREEN.item(group.label)+
      '<div class="pf-cal-lot-links"><strong>New lot or missing QC limits?</strong><p>Complete the applicable setup before proceeding. Do not bypass lot checks.</p><div><button type="button" class="pf-cal-secondary" data-gotab="lot-reagent-setup">New Reagent Lot ↗</button><button type="button" class="pf-cal-secondary" data-gotab="lot-qc-setup">New QC Lot ↗</button></div></div>'+ '<p class="pf-workflow-note">If your approved configuration uses QC Lockout OFF, the menu reads CAL/QC/SAMPLE. Do not change lockout to bypass QC.</p>');
  h+=step(10,'Verify all six lanes','',
      action('Compare the analyzer screen with the six prepared cartridges before starting.')+
      window.LAB_PATHFAST_SCREEN.lanes("cal",group.label)+laneMap(true,false)+
      warning('If the analyzer assignments differ from this example, stop and confirm the correct procedure before starting.'));
  h+=step(11,'Press START','',
      action('Confirm the assay, all six lanes and closed hood. Tap <b>START</b>.')+
      window.LAB_PATHFAST_SCREEN.start("cal",group.label)+
      '');
  h+=step(12,'Monitor the run','Approximately 17 minutes',
      warning('Keep the hood closed. Do not interrupt the run.')+
      window.LAB_PATHFAST_SCREEN.running('cal',group.label)+(window.LAB_EQUIPMENT_ART?.pathfastActionVisual?window.LAB_EQUIPMENT_ART.pathfastActionVisual('running','cal'):'')+
      '');
  h+=step(13,'Review CAL + QC results','',
      action('Check CAL 1, CAL 2, QC1 and QC2 against the applicable acceptance criteria.')+
      window.LAB_PATHFAST_SCREEN.results('cal',group.label)+calQcPrintout(group)+
      status(group)+
      warning('Do not test patients until calibration and both controls are acceptable. Resolve failed QC first.'));
  h+=step(14,'Document results and store materials','',
      action('Print and file accepted results. Record the assay, reagent lot, control lots, levels, date and operator in the QC log.')+
      (window.LAB_QC_GUIDE?.printStep?window.LAB_QC_GUIDE.printStep('pathfast'):'<p class="pf-workflow-note">Print and retain the accepted calibration and QC results in the approved binder.</p>')+
      calQcTemplateFooter()+returnMaterials(group));

  h+='<div class="pf-tip"><span class="pf-tip-icon">!</span><div>Current manufacturer IFU and SOP govern dilution volumes, incubation, stability, QC ranges and any additional QC required outside the 28-day calibration cycle.</div></div>'+
      '<div class="pf-bottom-actions"><button type="button" class="pf-video-button" data-pf-play-video aria-haspopup="dialog">▶ Play combined CAL + QC training video</button>'+
      '<button type="button" class="pf-procedure-button" data-gotab="notes">Handling notes ↗</button></div>';
 }
 return h+'</div></section>';
}
if(typeof document!=='undefined' && typeof document.addEventListener==='function'){
 document.addEventListener('change',function(e){
  const input=e.target.closest('[data-pf-gather-item]');if(input)refreshGatherChecklist(input.closest('.pf-gather-checklist'));
 });
 document.addEventListener('click',function(e){
  const reset=e.target.closest('[data-pf-gather-reset]');
  if(reset){const list=reset.closest('.pf-gather-checklist');list.querySelectorAll('[data-pf-gather-item]').forEach(input=>input.checked=false);refreshGatherChecklist(list);return;}
  const next=e.target.closest('[data-pf-next]');
  const prev=e.target.closest('[data-pf-prev]');
  const jump=e.target.closest('[data-pf-jump]');
  const browse=e.target.closest('[data-pf-browse]');
  const toggleAll=e.target.closest('[data-pf-toggle-all]');
  const view=e.target.closest('[data-pf-view]');
  if(view&&showAllSteps===(view.dataset.pfView==='all'))return;
  if(next||prev||jump||browse||toggleAll||view){
   if(next)currentStep=Math.min(14,currentStep+1);
   if(prev)currentStep=Math.max(1,currentStep-1);
   if(jump){const n=Number(jump.getAttribute('data-pf-jump'));if(n>=1&&n<=14)currentStep=n;showAllSteps=false;stepMenuOpen=false;}
   if(browse)stepMenuOpen=!stepMenuOpen;
   if(toggleAll||view){showAllSteps=view?view.dataset.pfView==='all':!showAllSteps;stepMenuOpen=false;}
   repaintPanel(!!(next||prev));
   // Step rail jumps may navigate to the toolbar. Previous/Next never do.
   if(jump&&!e.target.closest('.instrument-step-rail')){const head=document.querySelector('.pfux-cal-toolbar');if(head&&head.scrollIntoView)head.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
   return;
  }
  const trigger=e.target.closest('[data-pf-panel-trigger]');
  if(trigger){panelDropdownOpen=!panelDropdownOpen;repaintPanel();const newTrigger=document.querySelector('[data-pf-panel-trigger]');if(newTrigger)newTrigger.focus();return;}
  const option=e.target.closest('[data-pf-panel-option]');
  if(option){
   const id=option.getAttribute('data-pf-panel-option');
   if(groups.some(g=>g.id===id)){
    selectedPanel=id;panelDropdownOpen=false;currentStep=1;stepMenuOpen=false;repaintPanel();
    const newTrigger=document.querySelector('[data-pf-panel-trigger]');if(newTrigger)newTrigger.focus();
   }
   return;
  }
  if(panelDropdownOpen&&!e.target.closest('.pf-panel-control')){panelDropdownOpen=false;repaintPanel();}
 });
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&panelDropdownOpen){
   panelDropdownOpen=false;repaintPanel();
   const trigger=document.querySelector('[data-pf-panel-trigger]');if(trigger)trigger.focus();
  }
 });
}
function renderAllForPrint(){
 const oldAll=showAllSteps,oldStep=currentStep;
 try{showAllSteps=true;return render();}
 finally{showAllSteps=oldAll;currentStep=oldStep;}
}
window.LAB_PATHFAST_UI={selectPanel:function(id){if(!groups.some(g=>g.id===id))return false;selectedPanel=id;panelDropdownOpen=false;currentStep=1;stepMenuOpen=false;return true;},render:render,renderLotSetup:function(mode='qc'){const reagent=mode==='reagent',title=reagent?'New Reagent Lot':'New QC Lot';return '<section class="pf-calibration-guide" aria-label="'+title+'"><header class="pf-calibration-heading"><div><span class="pf-eyebrow">PATHFAST · '+(reagent?'REAGENT REGISTRATION':'CONTROL SETUP')+'</span><h2>'+title+'</h2><p>'+(reagent?'Register a new reagent lot and complete required CAL/QC.':'Find approved control ranges, enter QC limits and verify before testing.')+'</p></div></header><div class="pf-calibration-body">'+lotSetupReference(mode)+'</div></section>';},renderAllForPrint:renderAllForPrint,hasSelectedPanel:function(){return !!selectedGroup();},selectedPanelLabel:function(){return selectedGroup()?.label||'';},lanes:lanes,assays:groups.map(x=>x.id)};
})();