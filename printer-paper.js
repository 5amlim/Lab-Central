/* Model-specific printer maintenance. Visuals are cropped manufacturer figures.
   See assets/printer-paper/SOURCE.md for exact documents and figure locations. */
(function(){
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photo=(name,caption)=>({name,caption});
const docs={
 pathfast:{
  title:'PATHFAST',feed:'Over the top',source:'PATHFAST Operator’s Manual, v4.70EN, §13.2.1 (pp. 13-3–13-4)',url:'https://www.phchd.com/eu/-/media/biomedical/europe/Marketing_materials/Product_flyers/Pathfast/ivdr_and_doc/english/EnglishPATHFAST_Instruction-for-use_4%2C-d-%2C60EN.pdf?rev=949b82829612441f8be34bfc6d7fdcfc#page=173',
  note:'Paper is checked during startup. If the printer is empty, replace the roll before continuing. The cutter has sharp teeth.',
  steps:[
   ['Open the printer door','At the lower-left front of the analyzer, press the upper-right area of the small printer cover to release it.',[photo('pathfast-cover-closed','Press the cover'),photo('pathfast-cover-open','Swing the cover open')]],
   ['Release the paper holder','Pull the center knob toward you to lower the internal holder plate.',[photo('pathfast-holder-closed','Center release knob'),photo('pathfast-holder-open','Holder plate lowered')]],
   ['Load the new roll','Remove the old roll. Insert the replacement so the free end comes off the top of the roll. Push the holder plate back into position.',[photo('pathfast-insert','Place the roll in the holder'),photo('pathfast-holder-seated','Paper exits over the top')]],
   ['Close and check','Use the cutter to remove excess paper. Shut the outer printer cover. If an empty-paper prompt is displayed, select Retry.']
  ]
 },
 piccolo:{
  title:'Piccolo Xpress',feed:'From underneath toward the front',source:'Piccolo Xpress Quick Reference Guide, English, p. 6',url:'https://piccolo-xpress.sirv.com/resources/brochures/piccolo-xpress-quick-reference-guide.pdf#page=6',
  steps:[
   ['Open the top printer cover','Lift the cover on top of the analyzer; remove the empty roll.',[photo('piccolo-location','Printer at the top of the analyzer')]],
   ['Position the replacement','Remove the wrapping and unwind a short length. Set the roll in the compartment so paper comes from beneath the roll toward the front of the analyzer. Leave several centimeters protruding through the slot.',[photo('piccolo-insert','Correct roll position and paper exit')]],
   ['Latch the cover','Press down until the cover locks. Pull the exposed paper lightly to remove slack.']
  ]
 },
 sysmex:{
  title:'Sysmex pocH-100i',feed:'From underneath, aligned straight',source:'Sysmex pocH-100i Instructions for Use, §4.1.12 (p. 4-11); NSHA DT-POC-020, Appendix B',url:'https://s-a-le.nl/wp-content/uploads/2020/01/pocH-100i_IFU_1504_en.pdf#page=68',additional:{label:'NSHA paper-feed direction reference',url:'https://policy.nshealth.ca/Site_Published/NSHA/document_render.aspx?documentRender.GenericField=&documentRender.Id=89112&documentRender.IdType=6#page=10'},
  note:'Do not touch the print head. It may be hot, and static discharge can damage it. Use paper recommended by Sysmex.',
  steps:[
   ['Release the paper holder','Press its release knob on top of the analyzer and raise the lid. Remove the empty roll.',[photo('sysmex-open','Push the knob to open the lid')]],
   ['Unwrap and insert the roll','Peel off the securing tape. Set the roll in the holder with the free edge feeding from underneath. Keep it square to the printer.',[photo('sysmex-unwrap','Remove the tape'),photo('sysmex-insert','Seat the roll straight')]],
   ['Close the lid','Leave paper extending through the opening, press down until you hear a click, then tear off the excess.',[photo('sysmex-close','Close the lid over the paper')]],
   ['Check the alignment','If the paper is crooked or jams, reopen the lid and reseat the roll. A cover that is not latched may generate an error.',[photo('sysmex-alignment','Left: straight feed. Right: skewed feed.')]]
  ]
 },
 clinitek:{
  title:'CLINITEK Status+',feed:'From underneath, up the compartment wall',source:'Siemens CLINITEK Status+ Operator’s Guide, Loading the Printer Paper, Fig. 1-4',url:'https://content.doclib.siemens-healthineers.com/rest/v1/view?document-id=778963#page=15',
  note:'Use the supplied thermal paper or compatible label stock. The printer has a separate paper holding arm.',
  steps:[
   ['Open both covers','Face the rear of the analyzer. Lift the outer printer cover using its tab. Press the tab on the inner roll compartment cover and pull it outward.',[photo('clinitek-location','Printer at rear of analyzer')]],
   ['Lift the holding arm','Raise the paper holding arm to the upright position. Remove the old roll.',[photo('clinitek-compartment','1 = holding arm; 2 = paper')]],
   ['Load and feed paper','Place the roll so the paper unwinds from underneath toward the compartment wall. Guide it upward along the wall through the printer, leaving about 10 cm (4 in) protruding.'],
   ['Secure the paper','Thread the free end through the outer printer cover, lower the holding arm, and snap the roll compartment cover and outer printer cover shut.']
  ]
 },
 triage:{
  title:'Quidel Triage MeterPro',feed:'From underneath, with a straight leading edge',source:'Quidel Triage MeterPro User Manual, ART-26611en Rev D, p. 81',url:'https://www.quidelortho.com/content/dam/quidelortho/global/docs/ART-26611en_revD.pdf#page=81',
  note:'The paper sensor needs an even leading edge. If Paper Feed does not respond, check that the paper is fully seated under the roller. If the receipt is blank, check the thermal roll orientation.',
  steps:[
   ['Remove the cover','Between functions, tear off any protruding paper. Lift the compartment cover by the arrow on its rear edge and remove the old spindle.',[photo('triage-open','Lift the printer cover upward')]],
   ['Prepare and insert paper','Cut or tear the new paper across in a straight line. Put the roll in so the leading edge unwinds from underneath. Slide the edge beneath the platen until it is seated.',[photo('triage-edge','Only the straight-cut edge at right is correct')]],
   ['Feed and close','Press the Paper Feed key (printer icon). Once the paper advances, refit the cover.']
  ]
 }
};
const external={
 sofia:{title:'Sofia 2',note:'Sofia 2 does not have an integrated paper printer. Printing uses an optional external USB printer, such as the DYMO label printer identified in the user manual.',source:'Quidel Sofia 2 User Manual, Installation and Setup, p. 13',url:'https://connectme.quidel.com/files/EF1317804EN00_%2801_19%29_Sofia2_User_Manual.pdf#page=14'},
 torch:{title:'BIOFIRE FILMARRAY TORCH',note:'The TORCH uses a printer configured to its System Base. There is no paper roll inside the instrument modules or base.',source:'BIOFIRE FILMARRAY TORCH Operator’s Manual, Chapter 6, Print Options',url:'https://www.biomerieux.com/content/dam/biomerieux-com/service-support/support-documents/instructions-for-use-and-manuals/HTFA-PRT-0001-FilmArray-Torch-Operators-Manual-IVD-EN.pdf#page=55'},
 spotfire:{title:'BIOFIRE SPOTFIRE',note:'The SPOTFIRE reports are sent to a configured external printer. There is no paper roll inside the Control Station or testing modules.',source:'BIOFIRE SPOTFIRE System Operator’s Manual, Chapter 5, Print Options',url:'https://www.biomerieux.com/content/dam/biomerieux-com/service-support/support-documents/instructions-for-use-and-manuals/BFR0001-1641-BIOFIRE-SPOTFIRE-System-Operator-Manual-IVD-EN.pdf#page=52'},
 coagsense:{title:'Coag-Sense PT2',note:'The meter does not contain a printer roll. It can print through a compatible external printer qualified by CoaguSense, connected by USB, network or Bluetooth.',source:'Coag-Sense PT2 Professional User Manual, Printing, p. 49',url:'https://stat-technologies.com/wp-content/uploads/2019/03/PT2-Pro-User-Manual.pdf#page=53'},
 hemocue:{title:'HemoCue Hb 201+',note:'The analyzer displays hemoglobin results on its screen. A printer, if used, is a separate accessory. There is no paper roll inside the Hb 201+ analyzer.',source:'HemoCue Hb 201+ System, specifications and interface',url:'https://hemocue.com/en/products/hematology/hemocue-hb-201plus-system/'}
};
const ids=Object.keys({...docs,...external});
const has=sec=>ids.includes(typeof sec==='string'?sec:sec.id);
const figure=p=>{
 const path='assets/printer-paper/'+p.name+'.webp';
 return '<figure class="pp-figure"><a href="'+path+'" aria-label="Enlarge: '+esc(p.caption)+'"><img src="'+path+'" alt="'+esc(p.caption)+'" loading="lazy"><span class="pp-zoom" aria-hidden="true">↗</span></a><figcaption>'+esc(p.caption)+'</figcaption></figure>';
};
const link=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
function feedDiagram(top){
 // Cross-section of the roll only: not an invented representation of the printer compartment.
 const y=top?28:108;
 return '<svg class="pp-roll" viewBox="0 0 182 136" role="img" aria-label="Paper unwinds '+(top?'over the top':'from underneath')+' of the roll"><circle cx="57" cy="68" r="40" fill="#fff" stroke="#78929f" stroke-width="2.5"/><circle cx="57" cy="68" r="30" fill="none" stroke="#c6d6dc"/><circle cx="57" cy="68" r="12" fill="#dce7ea" stroke="#78929f" stroke-width="2"/><path d="M57 '+y+'H158" stroke="#21796e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M149 '+(y-8)+'L160 '+y+' 149 '+(y+8)+'" fill="none" stroke="#21796e" stroke-width="3" stroke-linejoin="round"/></svg>';
}
function render(id){
 const d=docs[id]||external[id]; if(!d)return '';
 const built=Boolean(d.steps);
 let h='<section class="pp-guide" aria-label="'+esc(d.title)+' printer paper"><header class="pp-head"><h2>'+(built?'Replacing printer paper':'Printer and paper')+'</h2><p>'+esc(d.title)+'</p></header>';
 if(built){
  h+='<div class="pp-feed"><div><span>Paper feed direction</span><strong>'+esc(d.feed)+'</strong><p>Use the replacement roll specified for this analyzer.</p></div>'+feedDiagram(id==='pathfast')+'</div>';
  if(d.note)h+='<aside class="pp-note">'+esc(d.note)+'</aside>';
  h+='<ol class="pp-steps">'+d.steps.map(([title,body,pics],i)=>'<li><div class="pp-step-copy"><span class="pp-number">'+(i+1)+'</span><div><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p></div></div>'+(pics?'<div class="pp-figures">'+pics.map(figure).join('')+'</div>':'')+'</li>').join('')+'</ol>';
  h+='<p class="pp-check"><strong>Before the next patient run:</strong> Confirm the cover is latched, there is no printer error, and any required printout is legible.</p>';
 }else {
  h+='<div class="pp-external"><h3>No built-in paper roll</h3><p>'+esc(d.note)+'</p><p>If a connected printer is out of paper, identify its model on the printer label and replace the roll, label stock or tray paper on that printer. Do not open the analyzer to look for paper. If the model or stock is unknown, contact the Lab Supervisor before loading it.</p></div>';
 }
 h+='<footer class="pp-source">'+link(d.url,d.source)+(d.additional?' · '+link(d.additional.url,d.additional.label):'')+(built?'<span>Instrument figures from the manufacturer manuals. Tap an image to enlarge.</span>':'')+'</footer></section>';
 return h;
}
window.LAB_PRINTER_PAPER={ids,has,render};
})();
