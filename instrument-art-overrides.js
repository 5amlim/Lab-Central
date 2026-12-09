/* Actual Lab Central art adjustments: upright PATHFAST rack, correct-looking
   Triage electronic QC vs single-use patient cassette. */
(function(){
"use strict";
const art=window.LAB_EQUIPMENT_ART;if(!art)return;
const E=s=>String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,'&quot;');
const svg=(drawing,view,desc)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" role="img" aria-label="'+E(desc)+'">'+drawing+'</svg>';
function uprightRack(mode,filled){
 const cal=mode==="cal",names=cal?["CAL 1","CAL 1","CAL 2","CAL 2","QC 1","QC 2"]:["1","2","3","4","5","6"];
 const colors=["#a9d8fa","#a9d8fa","#d1c3f3","#d1c3f3","#f4d082","#a8e1c5"]; // Reuse CAL/QC lane palette
 let h='<rect x="40" y="30" width="900" height="450" rx="23" fill="#e8f8fb" fill-opacity=".56" stroke="#a4c7d6" stroke-width="5"/>'+
 '<rect x="61" y="47" width="858" height="414" rx="13" fill="#f7fcfd" stroke="#c3dce6" stroke-width="3"/>';
 const active=mode==="setup"?0:cal?6:2;
 for(let i=0;i<6;i++){
   const x=87+i*138,has=i<active,c=colors[i];
   h+='<rect x="'+x+'" y="66" width="117" height="377" rx="11" fill="#d5e3ea" stroke="#8da9b8" stroke-width="3"/>'+
   '<rect x="'+(x+9)+'" y="75" width="99" height="359" rx="7" fill="#fff" stroke="#b0c8d2" stroke-width="2"/>'+
   '<rect x="'+(x+32)+'" y="48" width="55" height="26" rx="8" fill="'+(has?c:"#dceaf0")+'" stroke="#a6c2d1" stroke-width="2"/>'+
   '<text x="'+(x+59)+'" y="66" text-anchor="middle" font-size="15" font-weight="900" font-family="Arial,sans-serif" fill="#315c74">'+(i+1)+'</text>';
   if(has){
     h+='<rect x="'+(x+19)+'" y="86" width="79" height="332" rx="6" fill="#182530" stroke="#708491" stroke-width="2"/>'+
     '<rect x="'+(x+21)+'" y="89" width="75" height="19" rx="3" fill="#db5755"/>'+
     '<text x="'+(x+58)+'" y="102" text-anchor="middle" font-size="11" fill="#fff" font-weight="850" font-family="Arial,sans-serif">PATHFAST</text>'+
     '<rect x="'+(x+27)+'" y="119" width="63" height="165" rx="3" fill="#202c37" stroke="#556873"/>'+
     Array.from({length:12},(_,j)=>'<path d="M'+(x+31+j*4.5)+' 123v157" stroke="#77838a" stroke-width="'+(j%3===0?2.3:1.1)+'" opacity=".8"/>').join('')+
     '<circle cx="'+(x+59)+'" cy="307" r="17" fill="#12212c" stroke="#748f9f" stroke-width="3"/>'+
     '<circle cx="'+(x+59)+'" cy="307" r="8" fill="#203849"/>'+
     '<rect x="'+(x+30)+'" y="341" width="59" height="66" rx="8" fill="#dceff6" stroke="#87acbd" stroke-width="3"/>'+
     '<path d="M'+(x+36)+' 374H'+(x+83)+'V392Q'+(x+59)+' 415 '+(x+36)+' 392Z" fill="'+(filled?cal?c:"#b94857":"#edf7fb")+'" stroke="'+(filled?c:"#bad1dd")+'" stroke-width="2"/>'+
     '<path d="M'+(x+38)+' 375H'+(x+81)+'" stroke="#79adb9" stroke-width="2" stroke-dasharray="4 3"/>';
   }
   h+='<text x="'+(x+58)+'" y="457" text-anchor="middle" font-size="'+(cal?14:12)+'" font-weight="850" fill="#3e7185" font-family="Arial,sans-serif">'+E(names[i])+'</text>';
 }
 return svg(h,'0 0 980 500',cal?
 'Upright six-lane PATHFAST metal rack with clear base: lanes one and two CAL 1, lanes three and four CAL 2, lane five QC 1 and lane six QC 2. Verify analyzer lane assignments':
 'Straight vertical six-channel PATHFAST rack, with two black cartridges in lanes one and two, clear sample wells at lower ends');
}
// Front-facing interior arrangement, based on PATHFAST Operator's Manual 4.70EN,
 // figures on printed pages 4-7 and 8-7. Schematic, not a scale drawing.
function combinedRack(mode){
 const cal=mode==="cal",active=cal?6:2;
 const names=cal?['CAL 1','CAL 1','CAL 2','CAL 2','QC1','QC2']:['1','2','3','4','5','6'];
 let h='<defs><linearGradient id="pfsetup-metal" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#8b9da7"/><stop offset=".3" stop-color="#e1e7eb"/><stop offset=".6" stop-color="#b0bec6"/><stop offset="1" stop-color="#778b96"/></linearGradient><linearGradient id="pfsetup-foil" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#15222b"/><stop offset=".5" stop-color="#34434b"/><stop offset="1" stop-color="#17242d"/></linearGradient><linearGradient id="pfsetup-tip" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#c7dfe9" stop-opacity=".8"/><stop offset=".45" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#b1cbd7" stop-opacity=".8"/></linearGradient></defs>'+
 '<rect x="13" y="12" width="954" height="565" rx="18" fill="#f6fafc" stroke="#d8e5eb"/>'+
 '<text x="42" y="43" font-family="Arial" font-size="13" font-weight="700" fill="#607b89" letter-spacing="1.3">VIEW FROM THE FRONT · COVER OPEN</text>'+
 '<rect x="211" y="57" width="558" height="93" rx="9" fill="#52646e" stroke="#879ca7" stroke-width="2"/>'+
 '<rect x="228" y="67" width="524" height="72" rx="5" fill="url(#pfsetup-metal)"/>'+
 Array.from({length:6},(_,i)=>'<rect x="'+(247+i*84)+'" y="75" width="58" height="55" rx="4" fill="#b2bec4" stroke="#85949e"/><rect x="'+(267+i*84)+'" y="95" width="13" height="32" rx="6" fill="#52636b"/>').join('')+
 '<path d="M212 143H768L853 494Q857 515 833 525H147Q123 515 127 494Z" fill="#dbe3e8" stroke="#8298a4" stroke-width="3"/>'+
 '<path d="M212 143H768L808 364H172Z" fill="#34444f" stroke="#768894" stroke-width="2"/>'+
 '<path d="M218 151H762L800 351H180Z" fill="url(#pfsetup-metal)" stroke="#6c8491"/>';
 for(let i=0;i<6;i++){
  const bx=239+i*82,fx=192+i*102,has=i<active;
  // Perspective: cartridges run back to front, with barcode at rear,
  // detection well behind the sealed reagent area and sample well nearest operator.
  h+='<path d="M'+bx+' 155h65L'+(fx+82)+' 350H'+fx+'Z" fill="#b7c5ce" stroke="#6f8590" stroke-width="1.4"/>';
  if(has){
   h+='<path d="M'+(bx+8)+' 159h48L'+(fx+70)+' 320H'+(fx+11)+'Z" fill="url(#pfsetup-foil)" stroke="#15242e"/>'+
   '<path d="M'+(bx+13)+' 166h36l3 39h-39Z" fill="#edf0ef" stroke="#aab6bc"/>'+
   Array.from({length:12},(_,j)=>'<path d="M'+(bx+15)+' '+(169+j*2.9)+'h'+(32+j*.17)+'" stroke="#343f46" stroke-width="'+(j%3===0?1.9:.8)+'"/>').join('')+
   '<ellipse cx="'+(bx+31+(fx+41-bx-31)*.33)+'" cy="222" rx="18" ry="10" fill="#101c25" stroke="#71848d" stroke-width="2"/>'+
   '<ellipse cx="'+(bx+31+(fx+41-bx-31)*.33)+'" cy="222" rx="9" ry="5" fill="#263741"/>'+
   '<path d="M'+(fx+16)+' 251l48 0M'+(fx+14)+' 263h51M'+(fx+13)+' 275h53M'+(fx+12)+' 287h56" stroke="#536570" stroke-width="1" opacity=".6"/>'+
   '<path d="M'+(fx+12)+' 309h57l3 15h-61Z" fill="#cc4b49" stroke="#a73f40"/>'+
   '<path d="M'+(fx+9)+' 326h64l2 22h-68Z" fill="#d9edf2" fill-opacity=".85" stroke="#819eaa"/>'+
   '<path d="M'+(fx+17)+' 336h48v7h-48Z" fill="#a9c9d5" opacity=".8"/>';
  }
  h+='<text x="'+(fx+41)+'" y="370" text-anchor="middle" font-family="Arial" font-size="11" font-weight="750" fill="#405a69">'+E(names[i])+'</text>';
 }
 // Single removable white waste-tip trough spanning the six lanes.
 h+='<rect x="173" y="380" width="634" height="62" rx="16" fill="#d5dde1" stroke="#8b9fa9" stroke-width="2"/>'+
 '<rect x="178" y="375" width="624" height="49" rx="15" fill="#fcfdfd" stroke="#a3b4bd" stroke-width="2"/>'+
 '<rect x="194" y="383" width="592" height="24" rx="10" fill="#b9c9d1" stroke="#c8d6dd"/>'+
 '<path d="M203 388H777" stroke="#8499a5" stroke-width="2"/>'+
 '<path d="M188 420H792" stroke="#fff" stroke-width="3"/>'+
 // Front numbered tip holder; tips sit vertically in the holder holes.
 '<rect x="153" y="455" width="674" height="42" rx="12" fill="#ecebdb" stroke="#aab0a5" stroke-width="2"/>'+
 '<rect x="160" y="450" width="660" height="32" rx="10" fill="#faf9ef" stroke="#c7c8b9"/>';
 for(let i=0;i<6;i++){
  const x=233+i*102,has=i<active;
  h+='<ellipse cx="'+x+'" cy="465" rx="19" ry="8" fill="#9daeb5" stroke="#788e99"/>'+
  (has?'<path d="M'+(x-12)+' 437h24l-3 20-9 12-9-12Z" fill="url(#pfsetup-tip)" stroke="#92afbc"/><rect x="'+(x-10)+'" y="440" width="20" height="9" rx="2" fill="#f7f8f4"/><ellipse cx="'+x+'" cy="437" rx="12" ry="5" fill="#f4fafb" stroke="#91aeba"/><ellipse cx="'+x+'" cy="437" rx="7" ry="2.8" fill="#c6d9e1"/>':'')+
  '<text x="'+x+'" y="514" text-anchor="middle" font-family="Arial" font-size="15" font-weight="750" fill="#425b68">'+(i+1)+'</text>';
 }
 const callout=(x,y,w,label,path)=>'<path d="'+path+'" stroke="#39758a" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="31" rx="6" fill="#fff" stroke="#c9dce5"/><text x="'+(x+w/2)+'" y="'+(y+20)+'" text-anchor="middle" font-family="Arial" font-size="13" font-weight="750" fill="#315c70">'+label+'</text>';
 h+=callout(25,176,154,cal?'6 seated cartridges':'Cartridge rack','M179 191H196L245 245')+
 callout(790,390,155,'Waste-tip box','M790 406H763')+
 callout(25,447,123,cal?'6 new tips':'New tips','M148 462H170L221 440')+
 '<text x="490" y="554" text-anchor="middle" font-family="Arial" font-size="13" font-weight="750" fill="#526f7e">FRONT · NUMBERED TIP POSITIONS 1–6</text>';
 return svg(h,'0 0 980 588','PATHFAST interior schematic viewed from the front: cartridge rack at rear, long white waste-tip box across the middle, numbered tip holder nearest operator with '+active+' new tips in active lanes.');
}

const base=art.pathfastActionVisual;
art.pathfastActionVisual=function(stage,mode){
 if(['base','rack-empty','rack','assembled'].includes(stage)){
  let label=stage==="base"?"EMPTY UPRIGHT METAL RACK · SIX LANES":stage==="assembled"?"COMPLETE SETUP · RACK / WASTE BOX / TIPS":stage==="rack-empty"?"CARTRIDGES SEATED · EMPTY SAMPLE WELLS":"CARTRIDGES VERTICAL · MATERIALS SEATED";
  let visual=stage==="assembled"?combinedRack(mode):uprightRack(stage==="base"?"setup":mode,stage==="rack");
  return '<figure class="pf-action-figure pf-upright-rack"><div class="pf-action-heading">'+label+'</div><div class="pf-action-image">'+visual+'</div><figcaption>'+(
    stage==="assembled"?"Check the seated rack at the rear, the empty waste-tip box across the middle and one new tip in each occupied lane at the front. Illustrated from the PATHFAST operator manual; confirm on the actual analyzer.":
    stage==="base"?"The metal six-lane rack is seated in its clear loading base. Keep channels straight; match the numbered positions.":
    stage==="rack-empty"?"Seat the cartridges securely. Do not add material until the correct front wells and lane assignments are confirmed.":
    "Illustrated assay placement, not a substitute for the actual CAL/QC lane assignment screen.")+'</figcaption></figure>';
 }
 return base(stage,mode);
};
function triageQC(){
 let h='<ellipse cx="307" cy="459" rx="165" ry="11" fill="#dfebf0"/>'+
 '<rect x="180" y="35" width="170" height="390" rx="45" fill="#fbfcfd" stroke="#a2b0b9" stroke-width="5"/>'+
 '<rect x="195" y="62" width="140" height="334" rx="28" fill="#f8fafa" stroke="#e3e8ec" stroke-width="2"/>'+
 '<rect x="228" y="80" width="20" height="221" rx="8" fill="#e4eaed" stroke="#bfc9ce" stroke-width="2"/>'+
 '<path d="M238 98V285" stroke="#9ea7ad" stroke-width="4"/>'+
 '<rect x="264" y="116" width="44" height="171" rx="12" fill="#b42b67"/>'+
 '<text x="295" y="245" transform="rotate(-90 295 245)" font-size="21" font-family="Arial" font-weight="850" fill="#fff">TRIAGE QC DEVICE</text>'+
 '<text x="264" y="334" text-anchor="middle" font-size="19" font-family="Arial" font-weight="900" fill="#292b30">DO NOT</text>'+
 '<text x="264" y="355" text-anchor="middle" font-size="19" font-family="Arial" font-weight="900" fill="#292b30">DISCARD</text>'+
 '<rect x="397" y="228" width="80" height="113" rx="7" fill="#27373d" stroke="#6d8692" stroke-width="3"/>'+
 '<rect x="402" y="265" width="69" height="66" rx="3" fill="#42a67e"/>'+
 Array.from({length:6},(_,i)=>'<path d="M'+(409+i*10)+' 291v30" stroke="#dfc968" stroke-width="5"/>').join('')+
 '<text x="435" y="365" text-anchor="middle" font-family="Arial" font-size="15" fill="#386e82" font-weight="850">QC CODE CHIP</text>'+
 '<text x="260" y="453" text-anchor="middle" font-family="Arial" font-size="18" fill="#8e3a64" font-weight="850">REUSABLE · NO SAMPLE PORT</text>';
 return svg(h,'0 0 650 495','White reusable Quidel Triage electronic QC Device with central translucent stripe, magenta QC DEVICE marking, do not discard label and separate green/gold CODE CHIP. No sample port.');
}
function triagePatient(loaded){
 let h='<ellipse cx="310" cy="463" rx="153" ry="11" fill="#dce6ed"/>'+
 '<rect x="184" y="25" width="243" height="422" rx="58" fill="#fbfcfd" stroke="#b2bcc1" stroke-width="5"/>'+
 '<rect x="201" y="52" width="210" height="364" rx="40" fill="#fff"/>'+
 '<path d="M249 151L304 67L358 151H326V310H281V151Z" fill="#a20b5c"/>'+
 '<rect x="297" y="88" width="26" height="220" rx="10" fill="#e0e7eb" stroke="#afbfc6" stroke-width="2"/>'+
 '<text x="259" y="300" transform="rotate(-90 259 300)" fill="#fff" font-family="Arial" font-size="24" font-weight="850">BNP</text>'+
 '<text x="305" y="336" font-family="Arial" text-anchor="middle" font-size="19" font-weight="850" fill="#a81864">TRIAGE</text>'+
 '<path d="M211 349H398" stroke="#2e8c7b" stroke-width="5"/>'+
 '<path d="M256 393Q304 368 350 393Q334 432 303 428Q274 427 256 393Z" fill="'+(loaded?"#bb5466":"#e4ecef")+'" stroke="#b0236c" stroke-width="7"/>'+
 '<path d="M268 395Q303 383 336 395" stroke="#fff" stroke-opacity=".65" stroke-width="4" fill="none"/>'+
 '<path d="M352 404L471 392H531" stroke="#168996" stroke-width="3" fill="none"/>'+
 '<text x="531" y="384" text-anchor="end" fill="#237788" font-family="Arial" font-size="16" font-weight="850">SAMPLE PORT</text>'+
 (loaded?'<path d="M473 342Q457 366 472 375Q486 366 473 342Z" fill="#b34155"/>':'');
 return svg(h,'0 0 650 500',loaded?"Triage BNP patient test device with sample applied into oval lower sample port":"Triage BNP single-use assay device with prominent vertical magenta BNP arrow and oval sample well at the lower end");
}
const orig=art.workflowVisual;
art.workflowVisual=function(sec,title,group){
 if(sec&&sec.id==='triage'){
  const t=String(title||'').toLowerCase(),g=String(group||'').toLowerCase();
  const daily=/daily.?qc/.test(g);
  if((daily||/qc device/.test(t))&&/qc device|insert|cassette|device/.test(t)){
   return '<figure class="lab-step-scene lab-triage-new"><div class="lab-step-scene-media">'+triageQC()+
    '</div><figcaption><strong>Daily electronic QC Device</strong><span>Reusable, stored with its CODE CHIP. There is NO sample port. Never add liquid to this electronic device.</span></figcaption></figure>';
  }
  if(/grab|test kit|sample cassette|load sample|dispense|pipett|apply/.test(t)){
   return '<figure class="lab-step-scene lab-triage-new"><div class="lab-step-scene-media">'+triagePatient(/pipett|apply|dispens/.test(t))+
    '</div><figcaption><strong>Single-use assay device</strong><span>The patient test cassette has an oval sample well near its lower end. Use only the approved assay-specific pipette and sample volume.</span></figcaption></figure>';
  }
 }
 return orig(sec,title,group);
};
art.triageReference=function(daily,loaded){return daily?triageQC():triagePatient(!!loaded);};
})();
