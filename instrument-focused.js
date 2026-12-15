/* Action-specific visual map for Sofia 2, Coag-Sense and HemoCue.
   Do not infer specimens from generic wording or mix patient and QC materials.
   Instrument menus are schematic, not replacements for device instructions. */
(function(){
"use strict";
const A=window.LAB_EQUIPMENT_ART;
if(!A)return;
const E=s=>String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const figure=(heading,art,note)=>'<figure class="lc-focus-figure"><header>'+E(heading)+'</header><div class="lc-focus-art">'+art+'</div><figcaption>'+E(note)+'</figcaption></figure>';
const svg=(body,alt)=>'<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+E(alt)+'">'+body+'</svg>';
const label=(x,y,t,size=17,color="#345f76")=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="800" fill="'+color+'">'+E(t)+'</text>';
const device=(id)=>{if(id==="coagsense"&&A.coagSenseDeviceSvg)return A.coagSenseDeviceSvg("home");const s=A.render({id,title:id==="sofia"?"Sofia 2":id==="coagsense"?"Coag-Sense":"HemoCue",category:"Point of care"});return (s.match(/<svg[\s\S]*?<\/svg>/)||[])[0]||"";};
const material=(id,filled=false,qc=false)=>A.kitShape?.(id,filled,qc?"qc":"patient")||"";
function menu(title,choices,active){
 const card='<rect x="76" y="17" width="448" height="266" rx="17" fill="#e5eef3" stroke="#a1b8c4" stroke-width="4"/>'+
 '<rect x="99" y="42" width="403" height="211" rx="10" fill="#f5fbfc" stroke="#b0c8d1" stroke-width="3"/>'+
 '<rect x="99" y="42" width="403" height="36" rx="6" fill="#28536b"/>'+label(300,67,title,16,"#fff")+
 choices.map((v,i)=>'<rect x="135" y="'+(94+i*48)+'" width="330" height="38" rx="8" fill="'+(v===active?"#d7f0e8":"#fff")+'" stroke="'+(v===active?"#199282":"#c0d3dc")+'" stroke-width="'+(v===active?3:1.2)+'"/>'+
 label(300,119+i*48,v,14,v===active?"#157b70":"#577a8b")).join('');
 return svg(card,title+" schematic menu with "+active+" highlighted");
}
// Figure crops and patient workflow: Coag-Sense PT2 Professional User Manual,
// PN 200220 Rev AF, printed pages 41–46.
const coagPhoto = (name, alt) => '<img src="assets/coagsense/'+name+'.webp" alt="'+E(alt)+'" width="295" height="230">';
const coagPhotoTile = (name, alt, caption) =>
 '<div class="coag-photo-tile">'+coagPhoto(name,alt)+'<span>'+E(caption)+'</span></div>';
const coagPhotos = (...tiles) => '<div class="coag-step-photos">'+tiles.join('')+'</div>';
const coagImage = (name, alt) => coagPhotos(coagPhotoTile(name,alt,''));
function coagFillDiagram(){
 return svg(`
  <path d="M14 188C87 185 117 168 160 153C180 147 204 149 207 166C211 185 186 194 160 202C110 216 57 239 14 240Z" fill="#dbab8d" stroke="#9d705b" stroke-width="3"/>
  <path d="M177 153Q192 147 201 154L203 166Q190 174 174 170Z" fill="#f1c5ab" stroke="#b7826c" stroke-width="2"/>
  <path d="M206 161Q218 152 229 161Q236 168 226 173Q214 178 207 170Z" fill="#ab3048"/>
  <path d="M227 161H480V171H227Z" fill="#fff" stroke="#6c8892" stroke-width="2"/>
  <path d="M230 166H381" stroke="#ab3048" stroke-width="5"/>
  <path d="M381 159V173" stroke="#218052" stroke-width="8"/>
  <path d="M480 166H547M547 156V176" stroke="#657785" stroke-width="4" stroke-linecap="round"/>
  <path d="M382 154L397 110H457M228 174L247 216H305" fill="none" stroke="#357489" stroke-width="2.5"/>
 `+label(440,92,'Fill stop',25)+label(357,224,'Tip touches drop',22),
 'The sample transfer tube is level, with its tip touching the blood drop and the blood column filled to the marked stop');
}
const coagSteps = [
 {
  title:'Confirm the order and select Test',
  notes:[
   'Verify the Athena PT/INR order, two patient identifiers and required QC. Set the meter on a stable, level surface and put on gloves.',
   'Hold the power button on the right. Sign in if prompted, then select Test.'
  ],
  art:()=>A.coagSenseDeviceSvg("test"),
  caption:'Select the blue Test tile on the PT2 home screen.'
 },
 {
  title:'Verify the strip lot and patient ID',
  notes:[
   'Check the pouch expiry and match its lot to the screen. If it differs, select Change and scan the kit NFC tag or enter the lot and barcode from the box.',
   'Continue and enter or scan the correct patient ID if the meter prompts for it.'
  ],
  art:()=>coagImage('strip-lot','PT2 Patient Strip Lot Confirmation screen with Change and Continue'),
  caption:'The lot number shown is an example. Match the lot printed on the pouch.'
 },
 {
  title:'Insert the strip and let it warm',
  notes:[
   'Open the pouch at the notch. Hold the strip by the round end and slide it fully into the meter until it is seated.',
   'The meter warms the strip for about 25 seconds. Prepare the finger while it warms.'
  ],
  art:()=>coagPhotos(
   coagPhotoTile('insert-strip','PT2 prompt showing the strip inserting narrow end first','Insert the strip'),
   coagPhotoTile('warm-up','Meter screen showing the strip warm-up countdown','Wait through warm-up')
  ),
  caption:'The round end stays toward you.'
 },
 {
  title:'Warm, clean and dry the finger',
  notes:[
   'Use a warm middle or index finger. Pick a fleshy spot slightly off center at the fingertip and avoid calluses and scars.',
   'Wash with warm water and soap, then dry completely. If using an alcohol wipe, wipe the site dry with sterile gauze.'
  ],
  art:()=>coagImage('dry-finger','Gloved operator preparing a patient’s fingertip with gauze'),
  caption:'The finger must be completely dry before lancing.'
 },
 {
  title:'Lance when Apply sample appears',
  notes:[
   'Wait for Apply sample on the display. Use an approved single-use, auto-disabling 21G lancet and press firmly against the chosen site.',
   'Let a drop form. Lowering the hand can help. Use gentle side pressure only if needed and avoid milking the finger. Discard the lancet in sharps.'
  ],
  art:()=>coagPhotos(
   coagPhotoTile('apply-sample','Coag-Sense PT2 Apply sample screen','Wait for this prompt'),
   coagPhotoTile('lance-finger','Gloved hands hold the lancet firmly just off center on the fleshy fingertip','Lance just off center')
  ),
  caption:'Once prompted, the meter allows up to 2½ minutes to lance and apply the sample. Transfer the blood immediately once collected.'
 },
 {
  title:'Fill the transfer tube horizontally',
  notes:[
   'Touch the tip of the horizontal Coag-Sense transfer tube to the blood drop. Let it fill by capillary action to the tube’s fill stop (green band on the tube shown in the professional guide).',
   'If you see a bubble or air gap, restart with a new strip, a fresh transfer tube and a fresh stick on a different finger.'
  ],
  art:()=>coagPhotos(
   '<div class="coag-photo-tile">'+coagFillDiagram()+'<span>Keep the tube level</span></div>',
   coagPhotoTile('fill-transfer-tube','A gloved operator holds the Coag-Sense sample transfer tube against a blood drop on the fingertip','Touch the tip to the drop')
  ),
  caption:'Let the sample fill the tube on its own. The plunger is used at the strip.'
 },
 {
  title:'Dispense into the illuminated well',
  notes:[
   'Immediately touch the transfer tip to the sample well in front of the strip wheel, where the green light flashes. Hold the tip at about 45°.',
   'Press the plunger all the way down to dispense the sample. Discard the transfer tube in biohazard waste.'
  ],
  art:()=>coagImage('dispense-sample','The operator holds the transfer tube at about 45 degrees, with the tip in the illuminated sample well in front of the wheel'),
  caption:'Aim for the flashing green light at the sample well.'
 },
 {
  title:'Confirm testing and review the result',
  notes:[
   'Look for Testing Please Wait. Keep the meter still. If it does not detect the sample, remove the strip and repeat with a new strip and fresh fingerstick.',
   'Review the displayed INR and PT in seconds. Follow site procedure for error messages or unexpected results. Discard the used strip in biohazard waste.'
  ],
  art:()=>coagPhotos(
   coagPhotoTile('testing','PT2 screen displays Testing Please Wait','Sample detected'),
   coagPhotoTile('result','Example PT2 screen showing separate INR and PT seconds results','Read INR and PT seconds')
  ),
  caption:'The values shown are examples. Use the results on your meter.'
 },
 {
  title:'Document the result in Relaymed',
  notes:[
   'Match the result to the correct patient and Athena order. Document the verified PT and INR in Relaymed according to the site workflow and confirm that the results posted in Athena.',
   'Follow the clinic’s policy for notification of critical or unexpected results.'
  ],
  art:()=>menu("PT / INR",["Verify patient and order","Verify PT and INR","Confirm posting in Athena"],"Verify PT and INR"),
  caption:'Check that each value is in the correct field.'
 }
];
const coagSection=window.LAB_GUIDE_DATA?.sections?.find(section=>section.id==="coagsense");
if(coagSection){
 const first=coagSection.blocks.findIndex(block=>block.level===0&&block.text==="Running Samples (Fingerstick)");
 const next=coagSection.blocks.findIndex((block,index)=>index>first&&block.level===0);
 if(first!==-1&&next!==-1){
  coagSection.blocks.splice(first+1,next-first-1,...coagSteps.flatMap(step=>[
   {type:"list",level:1,text:step.title},
   ...step.notes.map(text=>({type:"list",level:2,text}))
  ]));
 }
}
function coagsense(title,group){
 const patientStep=coagSteps.find(step=>step.title===title);
 if(patientStep)return figure(patientStep.title,patientStep.art(),patientStep.caption);
 if(!String(group).includes("qc"))return "";
 if(/perform the qc/i.test(title))return figure("Coag-Sense controls",A.coagSenseDeviceSvg("home"),"Select Control and use the control strips and activation solution specified by the manufacturer.");
 if(/record the qc/i.test(title))return figure("Document QC",menu("COAG-SENSE QC",["High and low control results","Verify acceptance","Record in QC binder"],"Record in QC binder"),"Record the control results in the clinic’s QC binder.");
 if(/on the box/i.test(title))return figure("Label the reagent box",menu("QC RECORD",["Received date","QC date","QC completed"],"QC date"),"Record the required dates and completion on the box.");
 return "";
}
function sofia(title,group){
 const t=title.toLowerCase(),g=String(group).toLowerCase(),id="sofia";
 if(/ordering-tests/.test(g))return figure("Order the correct Sofia assay",menu("ORDER THE ASSAY",["SARS antigen","Flu A/B","RSV / Strep per order"],"SARS antigen"),"Order the actual assay required, then verify analyzer and kit availability.");
 if(/running-tests/.test(g)){
  if(/enter/.test(t))return figure("Confirm patient MRN",menu("SOFIA 2 · PATIENT",["Patient ID / MRN","Test cassette lot","Confirm"],"Patient ID / MRN"),"Enter or scan the patient MRN in the authorized patient-test workflow.");
  if(/choose/.test(t))return figure("Choose the correct run mode",menu("SOFIA 2 · READ MODE",["WALK-AWAY","READ-NOW"],"WALK-AWAY"),"Walk-Away includes incubation; Read-Now is for an already incubated cassette. Follow the assay IFU.");
  if(/results/.test(t))return figure("Review and document results",menu("SOFIA 2 · RESULT",["Result ready","Check controls","Document result"],"Document result"),"Check internal controls and patient identifiers before Relaymed entry.");
 }
 if(/qc-test/.test(g)){
  if(/run the controls/.test(t))return figure("Sofia 2 positive and negative QC",material(id,false,true),"Use the assay's specified QC swabs and test mode. Record each level.");
  if(/log/.test(t))return figure("QC record",menu("SOFIA 2 · QC",["Positive QC","Negative QC","Document"],"Document"),"Record accepted QC in the designated log.");
  if(/on the box/.test(t))return figure("Lot and QC dates",menu("REAGENT BOX",["Receive date","QC date","Operator"],"QC date"),"Write required information on the box.");
 }
 if(/calibration/.test(g)){
  if(/barcode/.test(t))return figure("Scan analyzer calibration barcode",menu("CALIBRATION",["Scan calibration barcode","Confirm result"],"Scan calibration barcode"),"Use the current calibration code/barcode and verify acceptable status.");
  return figure("Scheduled calibration",device(id),"Confirm the approved calibration interval and current instrument status.");
 }
 return "";
}
function hemocue(title,group){
 const t=title.toLowerCase(),g=String(group).toLowerCase(),id="hemocue";
 if(/turn on/.test(t))return figure("Power on HemoCue",device(id),"Confirm analyzer readiness before collecting a fingerstick specimen.");
 if(/quick tip|running-samples/.test(g))return figure("Fingerstick and microcuvette",A.mediaSvg?.("finger")||material(id,false),"Fill the disposable microcuvette in one continuous action. Inspect the filled cuvette for air bubbles before loading; see the HemoCue patient-testing steps.");
 if(/microcuvette/.test(t))return figure("Single-use microcuvette",material(id,false),"Use one correct, in-date HemoCue microcuvette.");
 if(/lancet/.test(t))return figure("Fingerstick lancet",A.mediaSvg?.("finger")||device(id),"Use a single-use capillary lancet and approved fingerstick procedure.");
 if(/results|relaymed/.test(g)||/enter the results/.test(t))return figure("Report HemoCue result",menu("HEMOCUE",["Result displayed","Verify patient ID","Enter in Relaymed"],"Enter in Relaymed"),"Document using the correct patient record.");
 // Turnaround, order-set and location sections are informational, not steps requiring device art.
 if(/turnaround|available-locations|order-set/.test(g))return "";
 return "";
}
function render(sec,title,group){
 if(!sec||!title||sec.archived)return "";
 if(sec.id==="sofia")return sofia(title,group);
 if(sec.id==="coagsense")return coagsense(title,group);
 if(sec.id==="hemocue")return hemocue(title,group);
 return "";
}
window.LAB_INSTRUMENT_FOCUS={render};
})();