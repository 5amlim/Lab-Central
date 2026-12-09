/* PATHFAST nursing specimen collection and provider pathway references */
(function(){
"use strict";
function tube(){
return '<svg class="pcr-tube-svg" viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Green-top lithium-heparin collection tube and immediate gentle inversion">'+
'<defs><linearGradient id="pcrglass" x1="0" x2="1"><stop stop-color="#c3e0e6"/><stop offset=".5" stop-color="#faffff"/><stop offset="1" stop-color="#b7d7df"/></linearGradient></defs>'+
'<g transform="translate(80,10) translate(80,0) scale(.73,1) translate(-80,0)"><rect x="44" y="2" width="72" height="35" rx="10" fill="#16885b" stroke="#0c6a4a" stroke-width="3"/>'+
'<path d="M48 35 H112 L108 195 Q82 225 53 195Z" fill="url(#pcrglass)" stroke="#8badba" stroke-width="3"/>'+
'<path d="M56 116 H105 L103 193 Q82 210 58 193Z" fill="#b74b5a" opacity=".84"/>'+
'<rect x="56" y="69" width="48" height="52" rx="4" fill="#fff" stroke="#a4bfcb"/>'+
'<text x="80" y="87" font-size="11" text-anchor="middle" fill="#237558" font-weight="900">LITHIUM</text>'+
'<text x="80" y="102" font-size="11" text-anchor="middle" fill="#237558" font-weight="900">HEPARIN</text>'+
'<text x="80" y="114" font-size="8" text-anchor="middle" fill="#537c76">GREEN TOP</text></g>'+
'<path d="M283 61 Q339 22 366 84" fill="none" stroke="#259b80" stroke-width="7" stroke-linecap="round"/>'+
'<path d="M345 75 L368 95 L380 69" fill="none" stroke="#259b80" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'+
'<g transform="translate(298,120) rotate(150,26,48) scale(.75,1)"><rect x="0" y="0" width="55" height="27" rx="8" fill="#168b5f"/>'+
'<path d="M5 27 H50 L47 103 Q28 117 8 103Z" fill="url(#pcrglass)" stroke="#8ab6c2" stroke-width="2"/>'+
'<path d="M6 31 H49 L47 59 H8Z" fill="#cc6670" opacity=".91"/></g>'+
'<text x="329" y="241" font-size="11" font-weight="850" text-anchor="middle" fill="#237f6c">Gently invert 8–10×</text>'+
'</svg>';
}
/* Nurse collection uses the same numbered, previous/next guided control as instrument procedures.
   Group related actions instead of stacking six independent cards. */
let rnStep=0,rnAllSteps=true;
const rnSteps=[
 {name:"Confirm the 0/1-hour pathway",text:"Use the 0/1-hour PATHFAST hs-Troponin I pathway as the standard collection workflow. The 0/2-hour pathway is a fallback only if the approved 1-hour collection window is missed and the provider authorizes the switch."},
 {name:"Collect, label and gently invert",text:"Collect lithium-heparin whole blood, document the exact baseline collection date and time, and gently invert 8–10 times immediately. Do not shake or leave the tube unmixed. Keep serial sample types consistent."},
 {name:"Handoff and start the timer",text:"Give the properly labeled tube to lab personnel promptly. Start the 60-minute timer from the FIRST DRAW, not from the result time. Collect the 1-hour repeat within 50–75 minutes of the first draw (10 minutes early to 15 minutes late), as permitted by the approved local protocol. The 60-minute target remains preferred. Do not collect before 50 minutes."},
 {name:"Repeat and document",text:"At the approved 1-hour repeat time, use the same specimen type, gently invert, and document the actual draw time. If the 50–75-minute collection window is missed, notify the provider and use the 2-hour pathway only when authorized. Do not treat a late 1-hour sample as an in-window 1-hour delta."}
];
function rnGuide(){
 const count=rnSteps.length,number=rnStep+1;
 const buttons=rnSteps.map((step,i)=>'<button type="button" class="guide-step-pill" data-pcr-rn-step="'+i+'" aria-label="Go to RN collection step '+(i+1)+': '+step.name+'" '+(!rnAllSteps&&i===rnStep?'aria-current="step"':'')+'><span class="guide-pill-number">'+String(i+1)+'</span><span class="guide-pill-label">'+step.name+'</span></button>').join('');
 const articles=rnSteps.map((step,i)=>'<article class="pcr-step pcr-rn-step" '+(!rnAllSteps&&i!==rnStep?'hidden ':'')+'aria-label="RN collection step '+(i+1)+' of '+count+'"><span class="pcr-step-index">'+String(i+1)+'</span><div><h3>'+step.name+'</h3>'+(window.LAB_PROCEDURE_ACTIONS?.render(step.text,'pcr-rn-actions')||'<p>'+step.text+'</p>')+'</div></article>').join('');
 let h='<section class="pcr-rn-guide procedure-flow" aria-label="RN collection step-by-step procedure">'+
 '<div class="guide-toolbar"><div class="guide-toolbar-info"><span class="guide-toolbar-dot" aria-hidden="true"></span><span>'+count+' steps · '+(rnAllSteps?'Complete procedure':'Focused step view')+'</span></div>'+
 '<div class="guide-mode-switch" role="group" aria-label="RN workflow display mode"><button type="button" data-pcr-rn-mode="guided" aria-pressed="'+(!rnAllSteps)+'">Step by step</button><button type="button" data-pcr-rn-mode="all" aria-pressed="'+rnAllSteps+'">All steps</button></div></div>'+
 '<div class="guide-stepper" role="group" aria-label="Go directly to an RN collection step">'+buttons+'</div>';
 if(!rnAllSteps)h+='<div class="guide-progress" role="progressbar" aria-label="RN steps viewed" aria-valuemin="0" aria-valuemax="'+count+'" aria-valuenow="'+number+'"><span style="width:'+(number/count*100)+'%"></span></div>';
 if(!rnAllSteps){
  h+='<div class="guide-bottom pcr-rn-guided-nav"><span class="guide-step-count">'+number+' / '+count+' main steps</span><div class="guide-transport">'+
  '<button type="button" class="guide-button" data-pcr-rn-step="'+(rnStep-1)+'" '+(rnStep===0?'disabled ':'')+'aria-label="Previous RN collection step">← Previous</button>'+
  (rnStep<count-1?'<button type="button" class="guide-button primary" data-pcr-rn-step="'+(rnStep+1)+'" aria-label="Next RN collection step">Next step →</button>':
  '<button type="button" class="guide-button primary" data-pcr-rn-mode="all">View all steps ↗</button>')+
  '</div></div>';
 }
 h+='<div class="pcr-rn-step-content">'+articles+'</div>';
 return h+'</section>';
}
if(typeof document!=="undefined"&&typeof document.addEventListener==="function"){
 document.addEventListener("click",function(ev){
  const button=ev.target.closest("[data-pcr-rn-step],[data-pcr-rn-mode]");
  if(!button||!button.closest(".pcr-rn-guide"))return;
  if(button.disabled)return;
  if(button.hasAttribute("data-pcr-rn-step")){
   const next=Number(button.getAttribute("data-pcr-rn-step"));
   if(!Number.isInteger(next)||next<0||next>=rnSteps.length)return;
   rnStep=next;rnAllSteps=false;
  }else{
   const mode=button.getAttribute("data-pcr-rn-mode");
   if(mode!=="all"&&mode!=="guided")return;
   rnAllSteps=mode==="all";
  }
  const old=document.querySelector(".pcr-rn-guide");
  if(!old)return;
  if(button.hasAttribute("data-pcr-rn-step")&&!rnAllSteps){
   old.querySelectorAll(".pcr-rn-step").forEach((step,i)=>{step.hidden=i!==rnStep;});
   old.querySelectorAll(".guide-step-pill[data-pcr-rn-step]").forEach(pill=>{
    if(Number(pill.getAttribute("data-pcr-rn-step"))===rnStep)pill.setAttribute("aria-current","step");
    else pill.removeAttribute("aria-current");
   });
   const meter=old.querySelector(".guide-progress");
   if(meter){
    meter.setAttribute("aria-valuenow",String(rnStep+1));
    const fill=meter.querySelector("span");
    if(fill)fill.style.width=((rnStep+1)/rnSteps.length*100)+"%";
   }
   const count=old.querySelector(".pcr-rn-guided-nav .guide-step-count");
   if(count)count.textContent=(rnStep+1)+" / "+rnSteps.length+" main steps";
   const transport=old.querySelector(".pcr-rn-guided-nav .guide-transport");
   const prev=transport?.querySelector(".guide-button:not(.primary)");
   const next=transport?.querySelector(".guide-button.primary");
   if(prev){prev.disabled=rnStep===0;prev.setAttribute("data-pcr-rn-step",String(rnStep-1));}
   if(next){
    const last=rnStep===rnSteps.length-1;
    next.textContent=last?"View all steps ↗":"Next step →";
    next.removeAttribute("data-pcr-rn-step");
    next.removeAttribute("data-pcr-rn-mode");
    next.setAttribute(last?"data-pcr-rn-mode":"data-pcr-rn-step",last?"all":String(rnStep+1));
    next.setAttribute("aria-label",last?"View all RN collection steps":"Next RN collection step");
   }
   return;
  }
  old.outerHTML=rnGuide();
 });
}
function collection(){
return '<section class="pcr-guide"><div class="pcr-heading"><div><span class="pcr-eyebrow">PATHFAST / NURSING COLLECTION</span>'+
'<h2>Collection and serial troponin timing</h2><p>Specimen mixing and the actual collection time determine whether a serial troponin delta is interpretable.</p></div><span class="pcr-role-label">RN</span></div>'+
'<div class="pcr-specimen"><div class="pcr-specimen-picture">'+tube()+'</div><div class="pcr-specimen-checklist">'+
'<div><span>01</span><strong>Use lithium-heparin green top</strong><p>Whole blood. Keep specimen type consistent between serial tests.</p></div>'+
'<div><span>02</span><strong>Immediately invert gently 8–10 times</strong><p>Do not shake or delay mixing. Improper mixing can form microclots and fibrin.</p></div>'+
'<div><span>03</span><strong>Label the actual collection time</strong><p>Document identifiers, date and draw time. The clock starts at the first draw, not when the test starts or finishes.</p></div>'+
'</div></div>'+
'<div class="pcr-warning"><strong>Microclots can cause inaccurate results</strong><p>Send promptly, avoid heat, and gently remix before testing. Unexpected elevations possibly affected by microclots or fibrin must be reviewed with the provider. Use the same-tube plasma interference check below before assuming the result is false. The PATHFAST Quick Guide specifies testing within 4 hours of collection.</p></div>'+
'<h3 class="pcr-section-title">RN collection workflow</h3>'+rnGuide()+
'<h3 class="pcr-section-title">Serial collection clock</h3><div class="pcr-timing-panel">'+
window.LAB_PATHFAST_EXTRAS.baselinePicker()+
window.LAB_PATHFAST_EXTRAS.timing()+'</div>'+

'<details class="pcr-accordion" open><summary>Collection from existing IV lines and other precautions <span class="pcr-summary-actions"><span class="pcr-waste-summary-badge">1 TUBE WASTE</span><span class="lab-shared-chevron" aria-hidden="true"></span></span></summary><div>'+

'<div class="pcr-line-waste-alert" role="note">'+
'<svg class="pcr-line-waste-icon" viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One sample tube marked for discard">'+
'<rect x="25" y="6" width="48" height="20" rx="6" fill="#b0c4cb" stroke="#728d99" stroke-width="2"/>'+
'<path d="M29 24h40l-4 62q-16 18-32 0z" fill="#f2fafb" stroke="#9aafb9" stroke-width="3"/>'+
'<path d="M35 58h28l-2 27q-12 12-24 0z" fill="#c76d7b" opacity=".76"/>'+
'<path d="M22 39l52 52m0-52L22 91" stroke="#ba4b43" stroke-width="6" stroke-linecap="round"/>'+
'<text x="49" y="108" fill="#7b4b41" font-size="12" font-family="Arial" font-weight="800" text-anchor="middle">DISCARD</text></svg>'+
'<div class="pcr-line-waste-body"><div class="pcr-line-waste-head"><span>EXISTING IV LINE ONLY</span><span class="pcr-line-waste-container-badge">SUGGESTED WASTE: RED TOP · SST</span></div><strong>WASTE 1 FULL TUBE (5 mL)</strong>'+
'<p>Before collecting the troponin specimen through an existing IV line, discard one full tube per the local line-draw SOP. Confirm this requirement for the specific access device and current policy. Fresh venipuncture is preferred when feasible.</p></div></div>'+
'<p>Hemolysis may be tolerated by PATHFAST, but visible or suspected microclots can compromise results. Use the original suspect lithium-heparin tube for the analytical plasma retest below. A fresh draw may be needed separately for clinical reasons.</p></div></details>'+
'<div class="pcr-tech-note"><strong>Lab personnel processing</strong><p>Gently remix before cartridge loading. Inspect the sample appearance for visible clots or fibrin and follow the specimen-acceptability SOP. Verify patient ID, lane, QC/calibration status and specimen integrity. The one-page guide lists 100 µL per cartridge and approximately 17 minutes per run. Follow the assay IFU.</p></div>'+
window.LAB_PATHFAST_EXTRAS.interference()+
'<p class="pcr-foot">References: PATHFAST Clinic One-Page Guide; Quick Guide; Competency Quiz, PATHFAST assay IFU and cardiac troponin interference literature. The routine collection pathway is 0/1 hour; the provider must authorize any switch after a missed collection window.</p></section>';
}
function pathway(){
 return "<style>\n.pcr-static-pathways{display:grid;gap:22px}\n.pcr-static-intro{margin:0 0 3px;color:#617389;font-size:13px;line-height:1.7}\n.pcr-static-panel{border:1px solid #e3e9ef;border-radius:17px;background:#fff;overflow:hidden}\n.pcr-static-panel-head{padding:17px 20px;border-bottom:1px solid #edf1f5;display:flex;align-items:center;justify-content:space-between;gap:13px;flex-wrap:wrap}\n.pcr-static-panel-head h3{margin:0;color:#253e59;font-size:18px;letter-spacing:-.015em}\n.pcr-static-panel-head p{margin:5px 0 0;color:#6a7f90;font-size:12px;line-height:1.5}\n.pcr-static-pill{display:inline-flex;align-items:center;justify-content:center;border-radius:24px;padding:6px 10px;background:#e9f5f1;color:#317c61;border:1px solid #cce8dd;font-size:10px;font-weight:850;letter-spacing:.08em;white-space:nowrap}\n.pcr-static-pill.fallback{background:#fff5e2;color:#9d6a18;border-color:#f0dfb9}\n.pcr-static-chart-wrap{overflow-x:auto;background:#f5f7fa;padding:15px;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}\n.pcr-static-chart-wrap img{display:block;width:100%;min-width:760px;height:auto;margin:auto;border:1px solid #e5e9ed;border-radius:8px;background:#fff;box-shadow:0 2px 9px rgba(30,60,90,.05)}\n.pcr-static-open{display:inline-flex;align-items:center;gap:7px;margin-left:auto;color:#28649a;font-size:12px;font-weight:750;text-decoration:none;border-bottom:1px solid #b9d4e7;padding:4px 0}.pcr-static-open:hover{color:#174f80;border-color:#174f80}\n.pcr-static-chart-tip{color:#75879a;margin:9px 2px 0;font-size:11px}\n.pcr-static-notes{padding:18px 20px 19px}\n.pcr-static-notes strong{display:block;color:#324a61;font-size:12px;margin:0 0 8px}\n.pcr-static-notes ul{margin:0;padding-left:20px;color:#596e82;font-size:12px;line-height:1.8}\n.pcr-static-notes li+li{margin-top:4px}\n.pcr-static-notes b{color:#2e516c}\n.pcr-static-review{padding:15px 18px;background:#fff9eb;border:1px solid #f0dfb9;border-radius:13px;color:#786038;font-size:12px;line-height:1.65}\n.pcr-static-review strong{color:#735122}\n.pcr-static-source{font-size:11px;line-height:1.6;color:#778697}\n@media(max-width:760px){.pcr-static-panel-head{padding:15px}.pcr-static-notes{padding:16px}.pcr-static-chart-wrap{padding:10px}.pcr-static-chart-wrap img{min-width:900px}.pcr-static-panel-head h3{font-size:16px}}\n@media print{.pcr-static-chart-wrap{overflow:visible;padding:0}.pcr-static-chart-wrap img{min-width:0;box-shadow:none}.pcr-static-chart-tip{display:none}.pcr-static-panel{break-inside:avoid}}.pcr-static-panel{--path-accent:#477eaf;--path-tint:#f3f8fc;--path-line:#cbddec;--path-ink:#2b618c;border-color:#dfe7ee;border-top:3px solid var(--path-accent);box-shadow:0 3px 13px rgba(36,66,96,.045)}\n.pcr-static-panel.pcr-pathway-fallback{--path-accent:#b78b53;--path-tint:#fdf9f2;--path-line:#ecdcc5;--path-ink:#88602b}\n.pcr-static-panel-head{padding:20px;background:linear-gradient(110deg,var(--path-tint) 0%,#fff 82%);border-bottom-color:#e6edf3}\n.pcr-pathway-identity{display:flex;align-items:center;gap:16px;flex:1 1 390px;min-width:0}\n.pcr-pathway-number{display:flex;flex:none;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:84px;height:78px;border:1px solid var(--path-line);border-radius:12px;background:#fff;color:var(--path-ink);box-shadow:0 2px 8px rgba(39,68,98,.025);font-variant-numeric:tabular-nums}\n.pcr-pathway-number b{font-size:30px;font-weight:800;line-height:1;letter-spacing:-.06em}\n.pcr-pathway-number small{font-size:10px;font-weight:800;letter-spacing:.13em}\n.pcr-static-panel-head h3{font-size:19px;font-weight:780;line-height:1.3}\n.pcr-static-pill{background:var(--path-tint);color:var(--path-ink);border:1px solid var(--path-line);border-radius:7px;font-size:10px;font-weight:800}\n.pcr-static-notes{border-top:1px solid #e5ebf1;padding:19px 21px 21px;background:#fff}\n.pcr-static-notes-label{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px}\n.pcr-static-notes-label strong{display:block;color:#304b62;font-size:14px;font-weight:800;margin:0}\n.pcr-static-notes-label span{color:var(--path-ink);font-size:10px;font-weight:800;letter-spacing:.08em}\n.pcr-static-notes ul{list-style:none;padding:0;display:grid;gap:8px;line-height:1.7}\n.pcr-static-notes li{position:relative;padding:11px 13px 11px 25px;border-radius:9px;background:var(--path-tint);color:#51687b;font-size:12px}\n.pcr-static-notes li+li{margin-top:0}\n.pcr-static-notes li::before{content:'';position:absolute;left:12px;top:18px;width:5px;height:5px;border-radius:50%;background:var(--path-accent)}\n.pcr-static-notes b{color:#2a4d66}\n.pcr-static-review{background:#f7f9fc;border-color:#e3eaf1;border-left:3px solid #96aec4;color:#52687b}\n.pcr-static-review strong{color:#33536c}\n@media(max-width:760px){.pcr-static-panel-head{padding:16px}.pcr-pathway-identity{gap:12px;flex-basis:100%}.pcr-pathway-number{width:74px;height:68px}.pcr-pathway-number b{font-size:26px}.pcr-static-panel-head h3{font-size:16px}.pcr-static-notes{padding:16px}}\n</style>"+
 '<section class="pcr-guide pcr-static-pathways" aria-label="Static PATHFAST chest pain pathway references">'+
 '<div class="pcr-heading"><div><span class="pcr-eyebrow">PATHFAST / PROVIDER REFERENCE</span><h2>Chest pain pathways · hs-Troponin I</h2>'+
 '<p class="pcr-static-intro">Static visual references for the 0/1-hour standard pathway and provider-authorized 0/2-hour fallback. These images are not an interactive decision tool.</p></div><span class="pcr-role-label provider">Provider</span></div>'+
 '<div class="pcr-static-review" role="note"><strong>Clinical protocol check</strong> Confirm current PATHFAST assay-specific criteria with medical leadership before applying thresholds. Review ECG, symptoms, HEART score, symptom onset, serial values and actual draw times together. Troponin elevation alone does not diagnose myocardial infarction.</div>'+
 '<article class="pcr-static-panel pcr-pathway-standard"><div class="pcr-static-panel-head"><div class="pcr-pathway-identity"><span class="pcr-pathway-number" aria-label="0/1 hour"><b>0/1</b><small>HOUR</small></span><div><h3>0/1-hour chest pain pathway</h3><p>Routine first choice · baseline and 1-hour repeat</p></div></div><span class="pcr-static-pill">STANDARD PATHWAY</span><a class="pcr-static-open" data-pathway-zoom href="assets/pathfast-pathways/hs-tni-01-sollis-20261204.jpg" target="_blank" rel="noopener noreferrer" aria-label="Zoom 0/1-hour pathway">Zoom chart ↗</a></div>'+
 '<div class="pcr-static-chart-wrap"><a class="pcr-chart-zoom-link" data-pathway-zoom href="assets/pathfast-pathways/hs-tni-01-sollis-20261204.jpg" target="_blank" rel="noopener noreferrer" aria-label="Enlarge Sollis 0/1-hour hs-Troponin I chest pain flowchart showing rule-out, repeat testing, observation and transfer"><img src="assets/pathfast-pathways/hs-tni-01-sollis-20261204.jpg" alt="Sollis 0/1-hour hs-Troponin I chest pain flowchart showing rule-out, repeat testing, observation and transfer" loading="lazy"></a><p class="pcr-static-chart-tip">Click or tap the chart to zoom. On smaller screens, swipe horizontally to view the image.</p></div>'+
 '<div class="pcr-static-notes"><div class="pcr-static-notes-label"><strong>Key notes</strong><span>0/1-HOUR COLLECTION</span></div><ul>'+
 '<li>Use the <b>0/1-hour pathway by default</b>. Start the clock at the actual baseline collection time, not the analyzer result time.</li>'+
 '<li>Target the repeat draw at <b>60 minutes from baseline (±10 minutes)</b>. If more than <b>75 minutes</b> have elapsed, use the provider-authorized 0/2-hour fallback.</li>'+
 '<li>Interpret the <b>1-hour delta</b> and both troponin concentrations together with symptoms, ECG and clinical risk.</li>'+
 '</ul></div></article>'+
 '<article class="pcr-static-panel pcr-pathway-fallback"><div class="pcr-static-panel-head"><div class="pcr-pathway-identity"><span class="pcr-pathway-number" aria-label="0/2 hour"><b>0/2</b><small>HOUR</small></span><div><h3>0/2-hour chest pain pathway</h3><p>Fallback only when the approved 1-hour window is missed</p></div></div><span class="pcr-static-pill fallback">PROVIDER AUTHORIZATION</span><a class="pcr-static-open" data-pathway-zoom href="assets/pathfast-pathways/hs-tni-02-cutoff-4-1.svg?v=20261204-total-criteria" target="_blank" rel="noopener noreferrer" aria-label="Zoom 0/2-hour pathway">Zoom chart ↗</a></div>'+
 '<div class="pcr-static-chart-wrap"><a class="pcr-chart-zoom-link" data-pathway-zoom href="assets/pathfast-pathways/hs-tni-02-cutoff-4-1.svg?v=20261204-total-criteria" target="_blank" rel="noopener noreferrer" aria-label="Enlarge Sollis 0/2-hour hs-Troponin I chest pain flowchart showing 2-hour repeat, rule-out, observation and transfer"><img src="assets/pathfast-pathways/hs-tni-02-cutoff-4-1.svg?v=20261204-total-criteria" alt="Sollis 0/2-hour hs-Troponin I chest pain flowchart showing 2-hour repeat, rule-out, observation and transfer" loading="lazy"></a><p class="pcr-static-chart-tip">Click or tap the chart to zoom. On smaller screens, swipe horizontally to view the image.</p></div>'+
 '<div class="pcr-static-notes"><div class="pcr-static-notes-label"><strong>Key notes</strong><span>0/2-HOUR COLLECTION</span></div><ul>'+
 '<li>Use only after the <b>1-hour collection window is missed</b> and the treating provider authorizes the 0/2-hour fallback.</li>'+
 '<li>Target <b>120 minutes from baseline</b>, with a <b>110–135-minute</b> collection window where approved. Do not restart timing from the missed 1-hour draw.</li>'+
 '<li>Apply <b>2-hour-specific delta thresholds</b>, not 1-hour thresholds. The source image footer has been corrected from “1 h” to “2 h” for the two-hour delta. The clinical pathway and thresholds otherwise remain as supplied.</li>'+
 '</ul></div></article>'+
 '<p class="pcr-static-source">Source: Sollis PATHFAST Analyzer Guide for the 0/1-hour chart and the original Sollis 0/2-hour fallback chart. Confirm current medical-director-approved criteria.</p>'+
 '</section>';
}
if(typeof window!=='undefined'&&typeof window.addEventListener==='function'&&typeof document!=='undefined'){
 document.addEventListener('click',event=>{
  const link=event.target.closest?.('[data-pathway-zoom]');if(!link||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  if(typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function')return;
  event.preventDefault();
  const panel=link.closest('.pcr-static-panel'),source=panel?.querySelector('.pcr-static-chart-wrap img');if(!source)return;
  let dialog=document.getElementById('pcrPathwayZoom');
  if(!dialog){
   dialog=document.createElement('dialog');dialog.id='pcrPathwayZoom';dialog.className='pcr-pathway-zoom';dialog.setAttribute('aria-labelledby','pcrPathwayZoomTitle');
   dialog.innerHTML='<header><h2 id="pcrPathwayZoomTitle">Chest pain pathway</h2><div class="pcr-zoom-controls"><button type="button" data-pcr-zoom="out" aria-label="Zoom out">−</button><button type="button" data-pcr-zoom="fit">Fit</button><button type="button" data-pcr-zoom="in" aria-label="Zoom in">+</button><a target="_blank" rel="noopener noreferrer">Open original ↗</a><button type="button" data-pcr-zoom="close" aria-label="Close chart">×</button></div></header><div class="pcr-zoom-scroll" tabindex="0" aria-label="Scrollable enlarged pathway"><img alt=""></div>';
   document.body.append(dialog);
   dialog.addEventListener('click',e=>{
    if(e.target===dialog){dialog.close();return;}
    const action=e.target.closest('[data-pcr-zoom]')?.dataset.pcrZoom;if(!action)return;
    if(action==='close'){dialog.close();return;}
    const image=dialog.querySelector('img'),old=Number(image.dataset.zoom||100);
    const next=action==='fit'?100:Math.max(100,Math.min(400,old+(action==='in'?50:-50)));
    image.dataset.zoom=String(next);image.style.width=next+'%';
   });
   dialog.addEventListener('close',()=>{dialog._returnFocus?.focus({preventScroll:true});});
  }
  dialog._returnFocus=link;
  dialog.querySelector('h2').textContent=panel.querySelector('h3').textContent;
  const image=dialog.querySelector('img');image.src=source.src;image.alt=source.alt;image.dataset.zoom='100';image.style.width='100%';
  dialog.querySelector('header a').href=source.src;dialog.showModal();
  const scroll=dialog.querySelector('.pcr-zoom-scroll');scroll.scrollTop=0;scroll.scrollLeft=0;
 });
 let printState=[];
 window.addEventListener('beforeprint',function(){printState=Array.from(document.querySelectorAll('.pcr-reference-accordion, .pcr-review-detail')).map(function(node){return {node:node,open:node.open};});printState.forEach(function(item){item.node.open=true;});});
 window.addEventListener('afterprint',function(){printState.forEach(function(item){item.node.open=item.open;});printState=[];});
}
function collectionAllForPrint(){
 const previous=rnAllSteps;
 try{rnAllSteps=true;return collection();}
 finally{rnAllSteps=previous;}
}
window.LAB_PATHFAST_CLINICAL={collection:collection,collectionAllForPrint:collectionAllForPrint,pathway:pathway};
})();