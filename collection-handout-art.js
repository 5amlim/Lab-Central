/* Product photos identify exact models. Drawings show handling and variable kit supplies.
   Para-Pak C&S: McKesson item 678514. BD C&S 364951: Essential Medical Supplies.
   BD UA 364992: close-up of the existing Lab Central container reference. */
(function(){
'use strict';

const colors={
 plastic:['#b7cad0','#faffff','#e5eff1','#98b1bb'],
 glass:['#9cb5c4','#fcffff','#e8f1f3','#91aab7'],
 white:['#aabfc5','#fbffff','#e4ecee','#96aeb8'],
 blue:['#1b5b7c','#58a7cb','#377fa6','#1d5a7b'],
 gray:['#7a888f','#d5dbde','#aab4ba','#667780'],
 yellow:['#a58c2a','#f5dc70','#dbc34d','#9b8124'],
 pink:['#8c546b','#e3a8c2','#ca88a6','#8a516b'],
 stool:['#654735','#ad8564','#916849','#674630'],
 orange:['#a83b0e','#ff9a4d','#e56c27','#ab410f'],
 straw:['#dba736','#f9e4a6','#edc160','#ce9d33'],
 red:['#a5293e','#d87989','#c04c62','#9e3149']
};
const defs=Object.entries(colors).map(([id,values])=>
 '<linearGradient id="art-'+id+'">'+values.map((color,i)=>'<stop offset="'+[0,.23,.65,1][i]+'" stop-color="'+color+'"/>').join('')+'</linearGradient>'
).join('');
let artId=0;
const shadow=(x=74,y=123,width=47)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+width+'" ry="4" fill="#345469" opacity=".14"/>';
const text=(x,y,content,size=8,color='#345365')=>
 '<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" text-anchor="middle" font-size="'+size+'" font-weight="750" fill="'+color+'">'+content+'</text>';
const photo=(file)=>'<img class="handout-container-photo" src="assets/containers/'+file+'.webp" alt="">';
const grayPhoto=()=>photo('bd-urine-culture-364951');
const uaPhoto=()=>photo('bd-ua-preservative-364992-closeup');
const check='<path d="m107 32 7 7 13-16" fill="none" stroke="#188071" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
const arrow='<path d="M111 47Q137 65 115 90m-1-9 1 9 9-2" fill="none" stroke="#187b73" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';

function lid(x,y,w,color){
 const ribs=Array.from({length:Math.floor(w/4)-2},(_,i)=>
  '<path d="M'+(x+6+i*4)+' '+(y+5)+'v10" stroke="#163444" stroke-opacity=".18" stroke-width="1.4"/>'
 ).join('');
 return '<path d="M'+x+' '+y+'h'+w+'v13q'+(-w/2)+' 12 '+(-w)+' 0z" fill="url(#art-'+color+')" stroke="#557480" stroke-width=".9"/>'+
  ribs+'<ellipse cx="'+(x+w/2)+'" cy="'+y+'" rx="'+(w/2)+'" ry="6.8" fill="url(#art-'+color+')" stroke="#557480" stroke-width=".85"/>';
}

function cup({closed=false,transfer=false,filled=true,label=false}={}){
 return `<path d="M22 53L30 113Q73 129 116 113L124 53Z" fill="url(#art-plastic)" stroke="#76939e" stroke-width="1.5"/>
  ${filled?'<path d="M27 78L32 112Q73 125 114 112L119 78Z" fill="url(#art-straw)" opacity=".82"/><ellipse cx="73" cy="78" rx="46" ry="10" fill="#edc66d" stroke="#c69d4c" stroke-width="1.2"/>':''}
  <path d="M29 57L36 109M114 59L109 111" stroke="#fff" stroke-width="3" stroke-opacity=".72"/>
  <path d="M100 71h12m-13 8h8m-9 8h12m-13 8h8m-9 8h12" fill="none" stroke="#667e89" stroke-opacity=".55" stroke-width="1"/>
  ${closed?lid(18,49,110,transfer?'blue':'white'):
   '<ellipse cx="73" cy="53" rx="51" ry="13" fill="#f8fdfe" fill-opacity=".65" stroke="#78939e" stroke-width="1.6"/><ellipse cx="73" cy="54" rx="45" ry="9" fill="none" stroke="#a6bdc7" stroke-width="1.3"/>'}
  ${transfer?'<path d="M63 49v-8h20v8" fill="#2e779d" stroke="#285d7c"/><ellipse cx="73" cy="41" rx="10" ry="4" fill="#183c54" stroke="#72b4d3" stroke-width="2"/>':''}
  ${label?'<path d="M42 72q31 7 55 0l-1 30q-26 7-52 0z" fill="#fff" stroke="#8198a4"/><path d="M49 83l39 1m-39 6 35 1m-35 6h29" stroke="#6a8491" stroke-width="1.5"/>':''}`;
}

function drawTube(type,{capped=true,filled=false,label=true}={}){
 const long=type==='ua'||type==='pathmd';
 const top=long?19:34;
 const bottom=type==='ua'?'L94 103Q90 119 76 125H72Q57 117 53 103':'V111Q94 126 74 126Q54 126 54 111';
 const body='M54 '+top+'H94'+bottom+'Z';
 const fluid=type==='orange'?'red':['yellow','pink','clean'].includes(type)?'stool':'straw';
 const name={gray:'C&amp;S',ua:'UA',pathmd:'TRANSPORT',orange:'CARY-BLAIR',yellow:'C&amp;S',pink:'FORMALIN',clean:'CLEAN',plain:'LABEL'}[type];
 const cap=type==='ua'?'red':type==='gray'?'gray':['orange','yellow','pink'].includes(type)?type:'white';
 return '<path d="'+body+'" fill="url(#art-glass)" stroke="#7b98a8" stroke-width="1.6"/>'+
  (filled?'<path d="M57 79Q74 85 91 79V108Q85 120 74 123Q59 120 57 108Z" fill="url(#art-'+fluid+')" opacity=".79"/>':'')+
  '<path d="M59 '+(top+6)+'v69" stroke="#fff" stroke-opacity=".8" stroke-width="2.5"/>'+
  (capped?lid(50,top-8,48,cap):
   '<ellipse cx="74" cy="'+top+'" rx="20" ry="5.5" fill="#fff" stroke="#819ba9" stroke-width="1.2"/>')+
  (type==='ua'&&capped?'<path d="M61 5q9 6 1 12l7 2 7-11q-9 0-15-3m23 6-7 10 8 1 6-10z" fill="#f4ce5d"/>':'')+
  (label?'<path d="M57 57q20 5 34 0v35q-17 5-34 0z" fill="#fff8e6" stroke="#c5c9b7"/>'+
    text(74,68,name,type==='pathmd'?6:8)+'<path d="M62 76h24m-24 6h18" stroke="#708997" stroke-width="1.1"/>':'');
}

function paraPakOpen(){
 return `<g transform="translate(-60 -3) scale(1.43 1.02)">${drawTube('orange',{capped:false,filled:true,label:false})}</g>
  <path d="M16 65q31 7 59 0v34q-30 9-59 0z" fill="#fff2e5" stroke="#ddac89"/>
  ${text(46,76,'PARA-PAK C&amp;S',7,'#743513')}
  <path d="M22 86Q46 91 70 86" stroke="#ac2639" stroke-width="2.2"/>
  <path d="M70 87l17 10h37" fill="none" stroke="#ac2639" stroke-width="1.2"/>
  ${text(106,110,'Fill line',9,'#9e2638')}
  <g transform="rotate(24 104 27)">
   ${lid(85,21,38,'orange')}
   <path d="M104 38v26" stroke="#b7bfc1" stroke-width="3"/>
   <ellipse cx="104" cy="67" rx="4.5" ry="8" fill="#d0dbda" stroke="#80979c" stroke-width=".9"/>
  </g>`;
}

function hat(){
 return shadow(72,115,55)+`
  <path d="M19 53Q23 100 45 111Q72 119 105 108Q124 87 128 53" fill="url(#art-plastic)" stroke="#859da9" stroke-width="1.6"/>
  <path d="M5 51Q15 33 45 30Q73 20 100 30Q129 35 140 50L127 67Q75 81 19 65Z" fill="#fafefe" stroke="#8da5af" stroke-width="1.7"/>
  <path d="M22 52Q26 36 73 34Q118 35 124 52Q110 69 75 72Q41 70 22 52Z" fill="#dce9eb" stroke="#9badb3" stroke-width="1.4"/>
  <path d="M31 55Q42 46 72 43Q104 43 116 55Q108 68 75 69Q46 68 31 55Z" fill="#e9f1f2"/>
  <path d="M107 78h10m-12 7h8m-11 7h7" stroke="#91a8b4" stroke-width="1.1" opacity=".7"/>
  <path d="M36 76q4 17 14 25" stroke="#fff" stroke-width="3" stroke-opacity=".85" fill="none"/>`;
}

function swab(x,y,angle,color='#f7f5ec'){
 return '<g transform="translate('+x+' '+y+') rotate('+angle+')"><path d="M0-83V-5" stroke="#8198a0" stroke-width="2.5" stroke-linecap="round"/>'+
  '<path d="M-5-3Q-5-7 0-7Q5-7 5-3V5Q4 10 0 10Q-4 10-5 5Z" fill="'+color+'" stroke="#a29d8e" stroke-width="1"/></g>';
}

function transfer(type){
 return shadow(73,122,54)+
  '<g transform="translate(9 17) scale(.86)">'+cup({closed:true,transfer:true})+'</g>'+
  '<g transform="translate(39 59) scale(.46 -.46)">'+drawTube(type,{label:true})+'</g>';
}
function stoolKit(filled){
 return shadow(74,122,58)+['yellow','pink','clean'].map((type,i)=>
  '<g transform="translate('+(-22+i*42)+' 25) scale(.74)">'+drawTube(type,{filled})+'</g>'
 ).join('');
}
function guideTube(guide){
 if(guide.startsWith('pathmd-'))return 'pathmd';
 if(guide==='biofire-stool')return 'orange';
 if(guide==='cedars-urine-culture')return 'gray';
 if(guide==='cedars-urine-ua')return 'ua';
 return 'plain';
}
function bag(guide,handoff){
 return shadow(74,125,53)+
  '<path d="M22 25l103 2-5 92-93 2Z" fill="#e3f0ed" fill-opacity=".66" stroke="#8eadae" stroke-width="1.8"/>'+
  '<path d="M24 38l100 2m-98 4 96 2" stroke="#18847a" stroke-width="2"/>'+
  '<path d="M29 53l4 54m79-56-2 59" stroke="#fff" stroke-width="3" opacity=".72"/>'+
  (guide==='cedars-urine-ua-culture'?'<g transform="translate(19 47) scale(.52)">'+drawTube('gray',{filled:true})+'</g><g transform="translate(56 47) scale(.52)">'+drawTube('ua',{filled:true})+'</g>':'<g transform="translate(35 42) scale(.6)">'+drawTube(guideTube(guide),{filled:true})+'</g>')+
  (handoff?'<path d="M4 101l24-11 23 4q7 2 4 9l-23 7-25 3m132-13-25-13-20 5q-8 2-7 9l19 7 27 2" fill="#e6c2a9" stroke="#ab846e" stroke-width="1.3"/>':'');
}

function picture(kind,guide=''){
 if(kind==='orange-seal')return photo('para-pak-cs');
 if(kind==='cedars-gray')return grayPhoto();
 if(kind==='cedars-ua')return uaPhoto();
 if(kind==='cedars-pair')return '<div class="cedars-tube-pair">'+grayPhoto()+uaPhoto()+'</div>';
 const art={
  hat,
  orange:paraPakOpen,
  'stool-swab':()=>'<g transform="translate(4 24) scale(.93)">'+hat()+'</g>'+
    '<path d="M48 81q9-8 23-1l10 3q4 8-7 10H47q-11-4 1-12z" fill="#916a4b"/>'+swab(76,82,33,'#ac896b'),
  'white-tube':()=>shadow(80)+
    '<g transform="translate(30 16) scale(.87)">'+drawTube('pathmd',{capped:false})+'</g>'+
    swab(94,62,-15)+'<g transform="translate(9 65) scale(.56)">'+lid(12,22,46,'white')+'</g>',
  vials:()=>stoolKit(false),
  'vials-fill':()=>stoolKit(true),
  urine:()=>shadow()+cup(),
  mix:()=>shadow()+cup()+'<g class="lc-handout-mix">'+swab(74,88,-25)+'</g>'+arrow+text(122,39,'×10',13,'#176d62'),
  'cedars-transfer-gray':()=>transfer('gray'),
  'cedars-transfer-ua':()=>transfer('ua'),
  'cedars-mix-gray':()=>drawTube('gray',{filled:true})+arrow,
  'cedars-invert-ua':()=>'<g class="lc-handout-invert">'+drawTube('ua',{filled:true})+'</g>'+arrow+text(121,39,'8–10×',10,'#176d62'),
  label:()=>guide==='dropoff'?shadow()+cup({closed:true,label:true}):shadow()+drawTube(guideTube(guide),{filled:true})+
    '<path d="M78 78q24-3 47-13v25q-18 9-47 14z" fill="#fff" stroke="#8ea5ac"/><path d="M92 82l27-8m-27 14 26-8" stroke="#768f9e" stroke-width="1.2"/>'+check,
  bag:()=>bag(guide,false),
  handoff:()=>bag(guide,true),
  wipe:()=>'<path d="M28 36l85-3 3 62-85 4z" fill="url(#art-white)" stroke="#879faa" stroke-width="2"/><path d="M39 44h66m-65 43h66" stroke="#a6babf"/>'+text(72,70,'CLEANSING WIPE',9),
  call:()=>'<rect x="46" y="16" width="54" height="103" rx="10" fill="url(#art-gray)" stroke="#49616e" stroke-width="2"/><rect x="51" y="22" width="44" height="83" rx="5" fill="#f3faf9"/><path d="M60 52q3 20 21 23l4-7-9-5-4 4-7-8 4-4-6-8z" fill="#218577"/>',
  clinic:()=>'<path d="M18 60 72 23l53 37v56H18z" fill="url(#art-white)" stroke="#7b9bad" stroke-width="2"/><rect x="60" y="76" width="24" height="40" fill="#69a3b0"/><path d="M72 38v23m-11-11h22" stroke="#28877e" stroke-width="5"/>'
 }[kind]?.()||'';
 const prefix='handout-'+(++artId)+'-';
 return '<svg viewBox="0 0 145 135" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>'+
  defs.replaceAll('art-',prefix)+'</defs>'+art.replaceAll('art-',prefix)+'</svg>';
}
window.LAB_COLLECTION_HANDOUT_ART={picture};
})();
