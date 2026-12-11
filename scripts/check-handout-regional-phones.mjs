import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../collection-handouts.html',import.meta.url),'utf8');
const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const contacts={socal:'310-870-0400',norcal:'415-233-9901',ny:'646-687-7600',fl:'561-560-7600'};
const guides=['biofire-stool','pathmd-stool','cedars-stool','pathmd-urine','cedars-urine','cedars-urine-culture','cedars-urine-ua','cedars-urine-ua-culture','dropoff'];
const availability={pathmd:['socal','norcal','fl'],cedars:['socal']};
function render(market,guide,embed){
 const elements=new Map();
 const element=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',classList:{add(){}},addEventListener(){},querySelector(s){return element(id+s)}});return elements.get(id)};
 const location=new URL('https://example.com/collection-handouts.html?guide='+guide+(market?'&market='+market:'')+(embed?'&embed=1':''));
 const document={getElementById:element,addEventListener(){},body:element('body'),documentElement:element('html'),querySelector(){return null}};
 const window={LAB_MARKET:{get:()=>market,label:()=>market||'All markets',availability},LAB_COLLECTION_HANDOUT_ART:{picture:()=>'<svg></svg>'}};
 vm.runInNewContext(script,{window,document,location,URLSearchParams,URL,history:{},console});
 return element('content').innerHTML;
}
let checked=0;
for(const market of [...Object.keys(contacts),null]){
 for(const guide of guides){
  const vendor=guide.startsWith('pathmd-')?'pathmd':guide.startsWith('cedars-')?'cedars':null;
  if(market&&vendor&&!availability[vendor].includes(market))continue;
  for(const embed of [false,true]){
   const markup=render(market,guide,embed);
   assert.match(markup,/class="footer"/);
   for(const [region,phone] of Object.entries(contacts)){
    assert.equal(markup.includes(phone),!market||market===region,market+' '+guide+' '+phone);
    assert.equal(markup.includes('tel:+1'+phone.replace(/-/g,'')),!market||market===region);
   }
   checked++;
  }
 }
}
console.log('Verified '+checked+' regional handout renderings including standalone print content, embedded previews, Cedars chooser and all-markets fallback.');
