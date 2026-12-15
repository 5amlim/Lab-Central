/* Shared responsive sticky steps for instrument procedures. Existing guide controls stay authoritative. */
(function(){
"use strict";
const root=document.getElementById("mainContent");
if(!root)return;
const selectors=".instrument-sticky-guide,.pcr-rn-guide,.pf-calibration-guide,.ptg-workflow";
const collapseState=new Map();
 const manualSteps=new WeakMap();
 function clearManualSteps(){root.querySelectorAll(layoutSelector).forEach(layout=>manualSteps.delete(layout));}
 for(const type of ['wheel','touchstart','pointerdown'])window.addEventListener(type,clearManualSteps,{passive:true,capture:true});
 window.addEventListener('keydown',event=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(event.key))clearManualSteps();});
const layoutSelector=".instrument-step-layout";
let queued=false,scrollQueued=false;
const routeKey=(guide)=>location.hash+"|"+(guide.matches(".pcr-rn-guide")?"rn":guide.matches(".pf-calibration-guide")?"cal":guide.matches(".ptg-workflow")?"pt":"procedure");
const reduce=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function el(tag,cls){const node=document.createElement(tag);if(cls)node.className=cls;return node;}
function makeToggle(){
 const b=el("button","instrument-step-toggle");b.type="button";
 b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 9l-3 3 3 3"/></svg><span>Show steps</span>';
 return b;
}
/* Contiguous phases reviewed against the rendered step sequence. End indices are
   inclusive and must match the number of steps; never reorder the procedure. */
const phasePlans={
 "pathfast/patient":[[1,"Specimen verification"],[4,"Bench preparation"],[6,"Load the analyzer"],[12,"On the analyzer · setup"],[14,"Run and monitor"],[15,"Review results"]],
 "pathfast/cal-qc":[[2,"Gather and prepare"],[6,"Load the analyzer"],[12,"Run CAL + QC"],[14,"Review and document"]],
 "pathfast/rn-collection":[[1,"Confirm pathway"],[2,"Collect specimen"],[4,"Handoff and follow-up"]],
 "pathfast/lot-qc-setup":[[2,"Verify control data"],[4,"On the analyzer"],[5,"Verify and document"]],
 "pathfast/lot-reagent-setup":[[1,"Prepare reagent card"],[4,"On the analyzer"],[5,"Verify and run QC"]],
 "pathfast/weekly-monthly-maint":[[3,"Weekly maintenance"],[6,"Monthly maintenance"],[8,"Additional tasks and documentation"]],
 "pathfast/six-month-linearity":[[3,"Run verification"],[7,"Set up AUDITOR QC"],[10,"Enter results and save report"]],
 "sysmex/running-samples-edta-purple-top":[[2,"Specimen preparation"],[5,"On the analyzer"],[6,"Confirm analysis"]],
 "sysmex/daily-qc":[[1,"Prepare controls"],[4,"Analyzer readiness"],[5,"Run QC"],[7,"QC upkeep and documentation"]],
 "sysmex/enter-qc-analytes-in-sysmex-insight":[[2,"Open and match QC records"],[4,"Enter and submit QC data"],[5,"Resolve discrepancies"]],
 "sysmex/register-a-new-qc-lot-and-complete-the-requir":[[1,"Verify materials"],[5,"On the analyzer · QC setup"],[6,"Compare QC lots"]],
 "sysmex/cleaning-maintenance":[[3,"Analyzer cleaning"],[5,"Waste and reagents"]],
 "piccolo/running-samples-lithium-heparin-green-top":[[3,"Specimen and disc preparation"],[6,"On the analyzer"]],
 "piccolo/monthly-qc":[[3,"Prepare QC and disc"],[4,"Run QC"],[5,"Document QC"]],
 "triage/running-patient-samples-edta-lavender-top-car":[[4,"Specimen and kit preparation"],[8,"On the meter · setup"],[16,"Prepare cartridge and transfer sample"],[19,"Run the test"],[21,"Review and finish"]],
 "triage/daily-qc":[[2,"Get meter and QC device ready"],[5,"On the meter · setup"],[8,"Inspect and run device"],[10,"Verify and store"]],
 "triage/liquid-qc-every-30-days":[[5,"Prepare QC materials"],[7,"On the meter · setup"],[14,"Level 1 QC"],[19,"Level 2 QC"],[21,"Verify and store"]],
 "triage/new-box-qc":[[4,"Register reagent lot"],[6,"Prepare controls"],[8,"On the meter · QC setup"],[13,"Level 1 QC"],[17,"Level 2 QC"],[20,"Verify, document and store"]],
 "clinitek/ua-strip":[[1,"Verify specimen and strip"],[5,"Set up and load strip"],[8,"On the analyzer"],[9,"Review results"]],
 "clinitek/hcg-cassette":[[1,"Verify specimen and kit"],[6,"Set up and run cassette"],[7,"Review results"]],
 "clinitek/combined-qc":[[1,"Prepare controls"],[3,"Run QC"],[5,"Verify and document"]],
 "clinitek/hcg-qc":[[1,"Prepare controls"],[4,"Set up cassette and analyzer"],[5,"Apply QC material"],[7,"Review and document"]],
 "torch/patient-testing":[[7,"Bench preparation · pouch"],[13,"On the analyzer · setup"],[14,"Monitor run"],[17,"Review and retrieve report"]],
 "torch/qc-new-shipment-lot":[[6,"Prepare QC pouch"],[7,"On the analyzer"],[8,"Document QC"]],
 "spotfire/patient-testing":[[7,"Bench preparation · pouch"],[12,"On the analyzer · setup"],[13,"Monitor run"],[16,"Review and retrieve report"]],
 "spotfire/qc-new-shipment-lot":[[6,"Prepare QC pouch"],[9,"On the analyzer"],[12,"Review and document QC"]],
 "febridx/patient-testing":[[4,"Verify and collect specimen"],[6,"Run the test"],[9,"Read, record and dispose"]],
 "drug-screen/patient-testing":[[1,"Verify order and specimen"],[2,"Collect and test"],[4,"Interpret and document"]],
 "coagsense/running-samples-fingerstick":[[3,"On the meter · setup"],[6,"Collect specimen"],[7,"Apply specimen"],[9,"Review and document"]],
 "coagsense/qc-new-shipment":[[1,"Run QC"],[3,"Label and document"]],
 "hiv/patient-testing":[[3,"Prepare kit and collect specimen"],[5,"Run the test"],[7,"Read and document"]],
 "hiv/external-qc":[[2,"Prepare controls"],[4,"Run and read QC"],[6,"Resolve and document"]],
 "mono/patient-testing":[[3,"Specimen and cassette preparation"],[5,"Run the test"],[6,"Read results"]],
 "mono/external-qc":[[2,"Verify controls"],[3,"Run QC"],[5,"Resolve and document"]],
 "mono/result-interpretation":[[3,"Result patterns"],[4,"Reading window"]],
 "sofia/running-tests-ma-rn":[[2,"Verify and collect specimen"],[5,"On the analyzer · setup"],[7,"Prepare specimen"],[8,"Load cassette"],[10,"Review and document"]],
 "sofia/qc-test-new-shipment-lot-ma":[[2,"Prepare and register QC"],[5,"Run both controls"],[8,"Review and document"]],
 "sofia/calibration-scan-ma":[[1,"Verify calibration due"],[3,"Run calibration"],[4,"Verify and document"]],
 "hemocue/patient-testing":[[3,"Verify and prepare"],[6,"Collect and prepare specimen"],[7,"Measure specimen"],[9,"Read and document"]],
 "hemocue/external-qc-when-required":[[2,"Prepare controls"],[3,"Measure QC"],[6,"Review and document"]],
 "hemocue/daily-care":[[2,"Routine care"]],
 "visby/running-samples":[[2,"Test-specific procedures"]],
 "visby/qc-new-shipment":[[1,"Run QC"],[3,"Document and label"]],
 "idnow/running-samples":[[2,"Specimen timing and conditions"],[8,"Test procedure"]],
 "idnow/qc":[[1,"QC requirements"],[5,"On the analyzer"]],
 "poc/*":[[3,"Specimen preparation and testing"],[4,"Read results"],[7,"Quality control"],[8,"Order reference"]],
 "*/pt-testing":[[1,"Verify PT event"],[3,"Prepare, test and review"],[5,"Document and submit"]],
 "hiv/pt-testing":[[1,"Verify PT event"],[3,"Prepare and test"],[4,"Read and capture result"],[6,"Document and submit"]],
 "relaymed/*":[[2,"Verify and open entry"],[3,"Enter results"],[4,"Send and verify"]],
 "athena-ehr/overview":[[3,"Open label workflow"],[5,"Select and print label"]],
 "athena-ehr/labels":[[3,"Open label workflow"],[5,"Select and print label"]],
 "api/submit-results":[[2,"Verify API event"],[5,"Enter and review results"],[8,"Verify and submit"],[9,"Confirm and archive"]],
 "calculators/*":[[4,"Build test list"],[7,"Review collection and routing"],[9,"Resolve and finalize"]],
 "envi-ordering/overview":[[9,"Create order entry"],[20,"Add inventory items"],[24,"Review and correct order"],[28,"Submit purchase order"],[31,"Document and notify"]],
 "supplies/envi":[[9,"Create order entry"],[20,"Add inventory items"],[24,"Review and correct order"],[28,"Submit purchase order"],[31,"Document and notify"]],
 "supplies/mckesson":[[2,"Sign in and confirm location"],[4,"Find and add items"],[6,"Review and place order"]]
};
function phasesFor(total,layout){
 if(layout?.closest(".specialty-method-content"))return [];
 if(layout?.closest(".pmd-shipping-guide")){
  let start=0;
  const phases=[...layout.querySelectorAll(".pmd-shipping-phase")].map((section,i)=>{
   const end=start+section.querySelectorAll("[data-instrument-static-step]").length;
   const phase={start,end,label:section.dataset.pmdPhase,number:i+1};start=end;return phase;
  });
  return start===total?phases:[];
 }
 let [device,tab="overview"]=decodeURIComponent(location.hash.slice(1)).split("/");
 if(device==="clinitek"&&["combined-qc","monthly-qc","ua-qc","hcg-qc"].includes(tab))tab=total===7?"hcg-qc":"combined-qc";
 const plan=phasePlans[device+"/"+tab]||phasePlans[device+"/*"]||phasePlans["*/"+tab];
 if(!plan||plan.at(-1)[0]!==total)return [];
 let start=0;
 return plan.map(([end,label],i)=>{const phase={start,end,label,number:i+1};start=end;return phase;});
}
function workflowPhases(nav,total){
 const sections=[...nav.closest(".workflow-step-rail").querySelectorAll(".workflow-rail-phase")];
 let start=0;
 const phases=sections.map((section,i)=>{const end=start+section.querySelectorAll("[data-scheduled-jump]").length;
  const phase={start,end,label:section.querySelector("h3")?.textContent.trim()||"Workflow",number:i+1};start=end;return phase;});
 return start===total?phases:[];
}
function phaseAt(phases,index){return phases.find(p=>index>=p.start&&index<p.end);}
function groupOptions(select,phases){
 if(!phases.length||select.dataset.lcPhasePlan===phases.map(p=>p.end+":"+p.label).join("|"))return;
 const options=[...select.options],selected=select.value;
 const groups=phases.map(p=>{const group=el("optgroup");group.label=p.label;group.append(...options.slice(p.start,p.end));return group;});
 select.replaceChildren(...groups);select.value=selected;
 select.dataset.lcPhasePlan=phases.map(p=>p.end+":"+p.label).join("|");
}
function phaseHeading(p,rail=false){
 const node=el("div",rail?"lc-phase-rail-heading":"lc-phase-divider");
 node.dataset.lcPhaseStart=String(p.start);
 if(rail){node.textContent=p.label;return node;}
 const label=el("span","lc-phase-kicker"),name=el("strong"),range=el("small");
 label.textContent="PHASE "+String(p.number).padStart(2,"0");name.textContent=p.label;
 range.textContent=p.end-p.start===1?"Step "+p.end:"Steps "+(p.start+1)+"–"+p.end;
 node.append(label,name,range);return node;
}
function decorateRail(rows,phases){
 if(!phases.length||!rows.length)return;
 for(const p of phases){
  const row=rows[p.start];if(!row||row.previousElementSibling?.matches(".lc-phase-rail-heading,.pf-cal-rail-phase"))continue;
  row.before(phaseHeading(p,true));
 }
}
function decorateCards(list,phases,all,index,staticLayout=false){
 if(!phases.length)return;
 list.forEach((card,i)=>{
  const n=all?i:index,p=phaseAt(phases,n);if(!p)return;
  card.dataset.lcStepPhase=p.label;
  if(staticLayout){
   // Nested maintenance/kit list steps already have their own section structure.
   // Do not insert siblings that would alter existing list or grid selectors.
   const heading=card.querySelector("h2,h3,h4,h5");
   if(heading&&p.start===n&&!heading.querySelector(".lc-static-phase-label")){
    const tag=el("span","lc-static-phase-label");tag.textContent=p.label;heading.prepend(tag);
   }
   return;
  }
  const existing=card.previousElementSibling?.matches(".lc-phase-divider")?card.previousElementSibling:null;
  if((all&&p.start!==n)||card.hidden){existing?.remove();return;}
  if(existing?.dataset.lcPhaseStart===String(p.start)&&existing.querySelector("strong")?.textContent===p.label)return;
  existing?.remove();
  card.before(phaseHeading(p));
 });
}

/* One visual shell for instrument, lot setup and sendout step pickers.
   The native select stays in place for touch, keyboard and assistive technology. */
const floatingNavSelector=".instrument-mobile-nav,.pflot-mobile-nav";
// This is navigation position, not evidence that clinical steps were completed.
function syncRailProgress(nav,index,total,phases){
 const rail=nav.closest(".instrument-step-rail,.workflow-step-rail")||nav.closest(".pflot-layout")?.querySelector(".pflot-desktop-nav");
 const header=rail?.querySelector(".instrument-step-rail-head,.workflow-rail-heading,.pflot-nav-heading");
 if(!header||!total)return;
 let meter=header.querySelector(".lc-rail-progress");
 if(!meter){
  meter=el("div","lc-rail-progress");
  meter.setAttribute("role","progressbar");
  meter.setAttribute("aria-label","Current procedure position");
  meter.setAttribute("aria-valuemin","0");
  meter.innerHTML='<div class="lc-rail-progress-caption"><span>Step position</span><b></b></div><div class="lc-rail-progress-track"></div>';
  header.append(meter);
  header.classList.add("lc-rail-progress-head");
 }
 const current=Math.max(0,index+1);
 const phase=phaseAt(phases,index);
 const label=phase?.label||"Step position";
 const phaseCaption=meter.querySelector(".lc-rail-progress-caption span");
 if(phaseCaption.textContent!==label)phaseCaption.textContent=label;
 if(phaseCaption.title!==label)phaseCaption.title=label;
 const valueText="Step "+current+" of "+total+(phase?" · "+phase.label:"");
 if(meter.getAttribute("aria-valuemax")!==String(total))meter.setAttribute("aria-valuemax",String(total));
 if(meter.getAttribute("aria-valuenow")!==String(current))meter.setAttribute("aria-valuenow",String(current));
 if(meter.getAttribute("aria-valuetext")!==valueText)meter.setAttribute("aria-valuetext",valueText);
 const caption=meter.querySelector("b"),track=meter.querySelector(".lc-rail-progress-track");
 const percent=Math.round(current/total*100)+"%";
 if(caption.textContent!==percent)caption.textContent=percent;
 const groups=phases.length?phases:[{start:0,end:total}];
 const key=groups.map(p=>p.start+":"+p.end).join("|");
 if(track.dataset.segments!==key){
  track.replaceChildren(...groups.map(p=>{
   const segment=el("span","lc-rail-progress-segment");
   segment.style.flex=String(p.end-p.start)+" 1 0";
   segment.append(el("i"));
   return segment;
  }));
  track.dataset.segments=key;
 }
 groups.forEach((p,i)=>{
  const fill=100*Math.max(0,Math.min(p.end-p.start,current-p.start))/(p.end-p.start)+"%";
  const bar=track.children[i].firstElementChild;
  if(bar.style.width!==fill)bar.style.width=fill;
 });
}
function polishFloatingNav(nav){
 if(!nav)return;
 const select=nav.querySelector("select");if(!select)return;
 if(!nav.classList.contains("lc-float-polished")){
  const picker=el("div","lc-float-picker");
  const face=el("div","lc-float-face");face.setAttribute("aria-hidden","true");
  face.innerHTML='<span class="lc-float-meta"><span class="lc-float-count"></span><span class="lc-float-phase"></span><span class="lc-float-progress"><i></i></span></span><span class="lc-float-title"></span><svg class="lc-float-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m7 10 5 5 5-5"/></svg>';
  select.before(picker);picker.append(face,select);
  const arrows=nav.querySelectorAll("button");
  arrows.forEach((button,i)=>{button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(i===0?'m14.5 6-6 6 6 6':'m9.5 6 6 6-6 6')+'"/></svg>';});
  nav.classList.add("lc-float-polished");
  select.addEventListener("change",()=>polishFloatingNav(nav));
 }
 const index=select.selectedIndex,total=select.options.length;
 const phases=nav.matches(".workflow-mobile-nav")?workflowPhases(nav,total):phasesFor(total,nav.closest(layoutSelector));
 groupOptions(select,phases);
 const phase=phaseAt(phases,index),phaseText=nav.querySelector(".lc-float-phase");
 if(phaseText.textContent!==(phase?.label||""))phaseText.textContent=phase?.label||"";
 nav.classList.toggle("has-step-phase",!!phase);
 if(nav.matches(".pflot-mobile-nav")&&phases.length){
  const guide=nav.closest(".pflot-guide");
  decorateRail([...guide.querySelectorAll("[data-pflot-jump]")],phases);
  decorateCards([...guide.querySelectorAll(".pflot-content > .pf-workflow-step")],phases,true,index);
 }
 const label=select.selectedOptions[0]?.textContent.trim().replace(/^\d+\s*\/\s*\d+\s*·\s*/,"")||"Choose a step";
 const count=nav.querySelector(".lc-float-count"),title=nav.querySelector(".lc-float-title"),progress=nav.querySelector(".lc-float-progress i");
 const countText=index<0?"STEPS":"STEP "+(index+1)+" OF "+total;
 if(count.textContent!==countText)count.textContent=countText;
 if(title.textContent!==label)title.textContent=label;
 const width=(total&&index>=0?100*(index+1)/total:0)+"%";
 if(progress.style.width!==width)progress.style.width=width;
 syncRailProgress(nav,index,total,phases);
}
window.LAB_STEP_FLOAT={sync:polishFloatingNav};
/* Compact controls mirror the authoritative desktop step buttons. */
function mobileControls(layout,rail){
 const nav=el("div","instrument-mobile-nav");nav.setAttribute("role","group");nav.setAttribute("aria-label","Procedure step navigation");
 const prev=el("button"),next=el("button"),select=el("select");
 prev.type=next.type="button";prev.textContent="‹";next.textContent="›";
 prev.setAttribute("aria-label","Previous step");next.setAttribute("aria-label","Next step");select.setAttribute("aria-label","Jump to step");
 nav.append(prev,select,next);rail.append(nav);
 const jump=index=>{const row=buttons(layout)[index];if(row&&!row.disabled)row.click();};
 prev.addEventListener("click",()=>jump(Number(select.value)-1));
 next.addEventListener("click",()=>jump(Number(select.value)+1));
 select.addEventListener("change",()=>jump(Number(select.value)));
 syncMobile(layout,Math.max(0,buttons(layout).findIndex(b=>b.getAttribute("aria-current")==="step")));
}
function syncMobile(layout,index){
 const nav=layout.querySelector(".instrument-mobile-nav");if(!nav)return;
 const rows=buttons(layout),select=nav.querySelector("select"),[prev,next]=nav.querySelectorAll("button");
 const labels=rows.map((row,i)=>{
  const label=row.querySelector(".guide-pill-label,.pfux-stage-name,.ptg-step-name")?.textContent.trim()||row.getAttribute("aria-label")||row.textContent.trim();
  return (i+1)+" / "+rows.length+" · "+label;
 });
 if(select.options.length!==rows.length||labels.some((label,i)=>select.options[i]?.text!==label)){
  delete select.dataset.lcPhasePlan;
  select.replaceChildren(...labels.map((label,i)=>{const option=el("option");option.value=String(i);option.textContent=label;return option;}));
 }
 if(select.value!==String(index))select.value=String(index);
 prev.disabled=index<=0;next.disabled=index>=rows.length-1;
 polishFloatingNav(nav);
 const phases=phasesFor(rows.length,layout);
 if(!allMode(layout))layout.querySelectorAll(".lc-phase-divider").forEach(node=>{if(node.nextElementSibling?.hidden)node.remove();});
 decorateRail(rows,phases);
 decorateCards(cards(layout),phases,allMode(layout)||layout.classList.contains("instrument-static-layout"),index,layout.classList.contains("instrument-static-layout"));
}
function resizeLayout(layout){
 if(!layout.getClientRects().length)return;
 const narrow=layout.clientWidth<720||window.matchMedia("(pointer: coarse) and (max-width: 1000px) and (max-height: 520px)").matches;
 layout.classList.toggle("is-narrow",narrow);
 const header=document.querySelector(".topbar")?.getBoundingClientRect().bottom||69;
 layout.style.setProperty("--instrument-mobile-top",Math.max(0,Math.round(header))+8+"px");
}
function scrollMarker(layout){
 const header=document.querySelector(".topbar")?.getBoundingClientRect().bottom||69;
 return header+(layout.classList.contains("is-narrow")?100:110);
}
function setCollapsed(layout,value){
 layout.classList.toggle("is-collapsed",value);
 const track=layout.querySelector(".instrument-step-rail-body");
 const button=layout.querySelector(".instrument-step-toggle");
 if(!track||!button)return;
 track.hidden=value;button.setAttribute("aria-expanded",String(!value));
 const label=value?"Expand steps":"Minimize steps";
 button.setAttribute("aria-label",label);button.title=label;
}
function buttons(layout){
 return [...layout.querySelectorAll(".instrument-step-rail .guide-step-pill,.instrument-step-rail .pfux-stage-button,.instrument-step-rail .ptg-step-tab")].filter(node=>node.closest(layoutSelector)===layout);
}
function cards(layout){
 if(layout.classList.contains("instrument-static-layout"))return [...layout.querySelectorAll("[data-instrument-static-step]")].filter(node=>node.closest(layoutSelector)===layout);
 return [...layout.querySelectorAll(".instrument-step-content .guide-stage > .guide-card,.instrument-step-content .pcr-rn-step,.instrument-step-content .pf-workflow-step.pf-workflow-static,.instrument-step-content .ptg-focused-stage .ptg-stage")].filter(x=>!x.hidden);
}
function allMode(layout){
 if(layout.classList.contains("instrument-static-layout"))return layout.dataset.staticMode!=="guided";
 if(layout.querySelector(".guide-view-all,.ptg-all-steps"))return true;
 if(layout.closest(".pcr-rn-guide"))return layout.closest(".pcr-rn-guide").querySelector('[data-pcr-rn-mode="all"][aria-pressed="true"]')!==null;
 return layout.closest(".pf-calibration-guide")!==null&&cards(layout).length>1;
}
function setActive(layout,index){
 const rows=buttons(layout);
 rows.forEach((b,i)=>{
  if(i===index)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current");
  if(b.classList.contains("ptg-step-tab"))b.classList.toggle("is-active",i===index);
  if(b.classList.contains("pfux-stage-button")){b.classList.toggle("is-current",i===index);b.classList.toggle("is-previous",i<index);}
 });
 const count=layout.querySelector(".instrument-step-count");
 if(count&&count.textContent!==(index+1)+" of "+rows.length)count.textContent=(index+1)+" of "+rows.length;
 syncMobile(layout,index);
 const rail=layout.querySelector(".instrument-step-rail"),item=rows[index];
 if(rail&&item&&!layout.classList.contains("is-collapsed")&&!layout.classList.contains("is-narrow")){
  const box=rail.getBoundingClientRect(),r=item.getBoundingClientRect();
  if(r.bottom>box.bottom)rail.scrollTop+=r.bottom-box.bottom+8;
  else {const top=Math.max(box.top,rail.querySelector(".lc-rail-progress-head")?.getBoundingClientRect().bottom||0);if(r.top<top)rail.scrollTop-=top-r.top+8;}
 }
}
function updateActive(layout){
 if(!layout.getClientRects().length)return;
 if(allMode(layout)){
  const list=cards(layout);if(!list.length)return;
  const header=document.querySelector(".topbar")?.getBoundingClientRect().bottom||69;
  const marker=scrollMarker(layout),viewport=window.innerHeight;
  const manual=manualSteps.get(layout);
  if(Number.isInteger(manual)&&manual>=0&&manual<list.length){setActive(layout,manual);return;}
  let index=0;list.forEach((card,i)=>{if(card.getBoundingClientRect().top<=marker)index=i;});
  const first=list[0].getBoundingClientRect(),last=list[list.length-1].getBoundingClientRect();
  const doc=document.scrollingElement;
  const pageEnd=doc&&doc.scrollHeight>doc.clientHeight+2&&doc.scrollHeight-doc.scrollTop-doc.clientHeight<=3;
  if(last.bottom<=viewport+3&&last.bottom>header&&(pageEnd||(first.top<header&&layout.getBoundingClientRect().bottom<=viewport+3)))index=list.length-1;
  setActive(layout,index);
 }else{
  const rows=buttons(layout),index=rows.findIndex(b=>b.getAttribute("aria-current")==="step");
  if(index>=0){
   syncMobile(layout,index);
   const count=layout.querySelector(".instrument-step-count");
   if(count&&count.textContent!==(index+1)+" of "+rows.length)count.textContent=(index+1)+" of "+rows.length;
   const rail=layout.querySelector(".instrument-step-rail"),item=rows[index];
   if(rail&&item&&!layout.classList.contains("is-collapsed")&&!layout.classList.contains("is-narrow")){
    const b=rail.getBoundingClientRect(),r=item.getBoundingClientRect();
    if(r.bottom>b.bottom)rail.scrollTop+=r.bottom-b.bottom+8;
    else {const top=Math.max(b.top,rail.querySelector(".lc-rail-progress-head")?.getBoundingClientRect().bottom||0);if(r.top<top)rail.scrollTop-=top-r.top+8;}
   }
  }
 }
}
function enhance(guide){
 if(guide.querySelector(layoutSelector))return;
 const track=guide.querySelector(".pfux-stage-track,.guide-stepper,.ptg-step-strip");
 if(!track)return;
 const rows=[...track.querySelectorAll(".guide-step-pill,.pfux-stage-button,.ptg-step-tab")];if(rows.length<2)return;
 const oldFrame=track.closest(".lc-scroll-cue-frame");
 const source=track.closest(".pfux-stage-nav")||oldFrame||track;
 const parent=source.parentElement;if(!parent)return;
 const layout=el("div","instrument-step-layout");
 layout.dataset.stepTone=guide.matches(".pcr-rn-guide")?"rn":guide.matches(".pf-calibration-guide,.ptg-workflow")?"qc":/QUALITY CONTROL|\bQC\b|CALIBRATION/i.test(guide.querySelector(".pcr-eyebrow")?.textContent||"")?"qc":/MAINTENANCE/i.test(guide.querySelector(".pcr-eyebrow")?.textContent||"")?"maintenance":"lab";
 const rail=el("nav","instrument-step-rail");rail.setAttribute("aria-label","Procedure steps");
 const header=el("div","instrument-step-rail-head");const copy=el("div","instrument-step-rail-title");
 const title=el("strong");title.textContent="Steps";const count=el("small","instrument-step-count");count.textContent=rows.length+" steps";copy.append(title,count);
 const toggle=makeToggle(),body=el("div","instrument-step-rail-body");body.id="instrument-step-rail-body-"+Math.random().toString(36).slice(2,10);toggle.setAttribute("aria-controls",body.id);header.append(copy,toggle);
 const details=el("div","instrument-step-content");
 parent.insertBefore(layout,source);
 const following=[];for(let n=source.nextElementSibling;n;n=n.nextElementSibling)following.push(n);
 body.append(source);rail.append(header,body);layout.append(rail,details);
 for(const node of following){if(node.matches(".pfux-cal-scroll-hint")){node.hidden=true;}details.append(node);}
 const key=routeKey(guide);setCollapsed(layout,collapseState.get(key)===true);
 toggle.addEventListener("click",()=>{
  const next=!layout.classList.contains("is-collapsed");collapseState.set(key,next);setCollapsed(layout,next);if(!next)requestAnimationFrame(()=>updateActive(layout));
 });
 mobileControls(layout,rail);
 function resize(){resizeLayout(layout);}
 resize();if(typeof ResizeObserver!=="undefined"){const ro=new ResizeObserver(()=>{if(!layout.isConnected){ro.disconnect();return;}resize();});ro.observe(layout);}
 requestAnimationFrame(()=>updateActive(layout));
}
/* Dedicated complete reference workflows share the same rail without
   rewriting clinical instructions or moving individual steps out of context. */
const staticGuides=[
 {root:".specialty-method-content",anchor:".nc-pickup-steps",targets:".nc-pickup-steps > li",tone:"qc",key:"specialty-pickup"},
 {root:".pmd-shipping-guide",anchor:".pmd-shipping-phases",targets:".pmd-shipping-grid > .pmd-shipping-step",tone:"lab",key:"pathmd-shipping",guided:true},
 {root:".poc-relay-body",anchor:".poc-relay-steps",targets:".poc-relay-steps > .poc-relay-step",tone:"lab",key:"relaymed"},
 {root:".calc-fn-guide",anchor:".calc-fn-topic-list",targets:".calc-fn-topic-list > .calc-fn-topic",tone:"lab",key:"calculator-topics",label:"Topics"},
 {root:".ae-guide",anchor:".ae-step-grid",targets:".ae-step-grid > .ae-step",tone:"lab"},
 {root:".sx-insight-reference",anchor:".sx-insight-items",targets:".sx-insight-items > .sx-insight-item",tone:"qc"},
 {root:".ao-guide",anchor:".ao-guide-grid",targets:".ao-guide-grid > .ao-guide-card",tone:"lab",keep:".ao-print-sheet"},
 {root:".api2-submission",anchor:".api2-phase-list",targets:".api2-step-grid > .api2-step",tone:"qc"},
 {root:".envi-guide",anchor:".ev-step-viewport",targets:".ev-step-viewport > .ev-step",tone:"lab"},
 {root:".poc-kit-detail",anchor:".poc-kit-columns",targets:".poc-kit-columns .poc-guide-card:first-child .poc-guide-steps > li,.poc-kit-columns .poc-guide-card:nth-child(2),.poc-kit-columns .poc-guide-card:nth-child(3) .poc-guide-steps > li,.poc-kit-columns .poc-guide-card:nth-child(4)",tone:"lab"},
 {root:".pfm-page",anchor:".pfm-grid",targets:".pfm-card .pfm-list > li,.pfm-misc,.pfm-document",tone:"maintenance"},
 {root:".pfl-page",anchor:".pfl-section:has(.pfl-steps)",targets:".pfl-steps > li,.pfl-audit-tour > li",tone:"qc"}
];
function staticLabel(target){
 if(target.dataset.pickupStepLabel)return target.dataset.pickupStepLabel;
 const heading=target.querySelector("h2,h3,h4,h5")||target.querySelector("strong");
 if(heading)return heading.textContent.trim().replace(/^Step\s*\d+\s*[:.\-–]\s*/i,"");
 if(target.matches(".pfm-list > li")){
  const frequency=target.closest(".pfm-card")?.querySelector(".pfm-frequency")?.textContent.trim();
  return [frequency,target.lastElementChild?.textContent.trim()].filter(Boolean).join(": ");
 }
 return target.textContent.trim().slice(0,90);
}
function enhanceStatic(guide,config){
 if(guide.querySelector(":scope > "+layoutSelector))return;
 const anchor=guide.querySelector(config.anchor);
 const targets=[...guide.querySelectorAll(config.targets)];
 if(!anchor||anchor.parentElement!==guide||targets.length<2)return;
 const layout=el("div","instrument-step-layout instrument-static-layout");layout.dataset.stepTone=config.tone;
 const rail=el("nav","instrument-step-rail");rail.setAttribute("aria-label","Procedure steps");
 const head=el("div","instrument-step-rail-head"),copy=el("div","instrument-step-rail-title");
 const title=el("strong");title.textContent=config.label||"Steps";
 const count=el("small","instrument-step-count");count.textContent=targets.length+" "+(config.label||"steps").toLowerCase();copy.append(title,count);
 const toggle=makeToggle(),body=el("div","instrument-step-rail-body"),track=el("div","guide-stepper");
 body.id="instrument-static-steps-"+Math.random().toString(36).slice(2,10);toggle.setAttribute("aria-controls",body.id);
 head.append(copy,toggle);body.append(track);rail.append(head,body);
 const content=el("div","instrument-step-content");
 targets.forEach((target,index)=>{
  target.setAttribute("data-instrument-static-step",String(index));
  const label=staticLabel(target),button=el("button","guide-step-pill");
  button.type="button";button.setAttribute("aria-label","Step "+(index+1)+": "+label);
  const number=el("span","guide-pill-number"),text=el("span","guide-pill-label");
  number.textContent=String(index+1);text.textContent=label;
  button.append(number,text);track.append(button);
 });
 const nodes=[];for(let node=anchor;node;node=node.nextElementSibling){if(!config.keep||!node.matches(config.keep))nodes.push(node);}
 guide.insertBefore(layout,anchor);layout.append(rail,content);nodes.forEach(node=>content.append(node));
 if(config.key==="specialty-pickup"){const carrier=guide.querySelector(":scope > .specialty-carrier-bar");if(carrier)content.prepend(carrier);}
 if(config.guided){
  const toolbar=el("div","instrument-static-toolbar"),caption=el("strong"),mode=el("div","guide-mode-switch");
  mode.setAttribute("role","group");mode.setAttribute("aria-label","Procedure display mode");
  const guided=el("button"),all=el("button");guided.type=all.type="button";guided.textContent="Step by step";all.textContent="All steps";mode.append(guided,all);toolbar.append(caption,mode);
  const transport=el("div","instrument-static-transport"),prev=el("button","guide-button"),next=el("button","guide-button primary");
  prev.type=next.type="button";prev.textContent="← Previous";transport.append(prev,next);
  content.prepend(toolbar);content.append(transport);
  let active=0;
  const change=(focused,index)=>{
   active=Math.max(0,Math.min(targets.length-1,index));layout.dataset.staticMode=focused?"guided":"all";
   guided.setAttribute("aria-pressed",String(focused));all.setAttribute("aria-pressed",String(!focused));
   targets.forEach((target,i)=>{target.hidden=focused&&i!==active;});
   content.querySelectorAll(".pmd-shipping-phase").forEach(phase=>{phase.hidden=focused&&!phase.contains(targets[active]);});
   caption.textContent=focused?"Step "+(active+1)+" of "+targets.length:targets.length+" steps · Complete procedure";
   transport.hidden=!focused;prev.disabled=active===0;next.textContent=active===targets.length-1?"View all steps":"Next step →";
   manualSteps.set(layout,active);setActive(layout,active);
  };
  guided.addEventListener("click",()=>change(true,Math.max(0,buttons(layout).findIndex(b=>b.getAttribute("aria-current")==="step"))));
  all.addEventListener("click",()=>change(false,active));
  prev.addEventListener("click",()=>change(true,active-1));
  next.addEventListener("click",()=>active===targets.length-1?change(false,active):change(true,active+1));
  buttons(layout).forEach((button,i)=>button.addEventListener("click",event=>{if(layout.dataset.staticMode!=="guided")return;event.stopPropagation();change(true,i);}));
  layout.dataset.staticMode="all";guided.setAttribute("aria-pressed","false");all.setAttribute("aria-pressed","true");caption.textContent=targets.length+" steps · Complete procedure";transport.hidden=true;
 }
 const key=routeKey(guide)+"|"+(config.key||"static");setCollapsed(layout,collapseState.get(key)===true);
 toggle.addEventListener("click",()=>{const next=!layout.classList.contains("is-collapsed");collapseState.set(key,next);setCollapsed(layout,next);if(!next)requestAnimationFrame(()=>updateActive(layout));});
 mobileControls(layout,rail);
 function resize(){resizeLayout(layout);}
 resize();if(typeof ResizeObserver!=="undefined"){const observer=new ResizeObserver(()=>{if(!layout.isConnected){observer.disconnect();return;}resize();});observer.observe(layout);}
 requestAnimationFrame(()=>updateActive(layout));
}
function scan(){
 queued=false;root.querySelectorAll(selectors).forEach(enhance);
 staticGuides.forEach(config=>root.querySelectorAll(config.root).forEach(guide=>enhanceStatic(guide,config)));
 root.querySelectorAll(layoutSelector).forEach(updateActive);
 root.querySelectorAll(floatingNavSelector).forEach(polishFloatingNav);
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(scan);}}
/* In complete procedure mode, the rail jumps to the corresponding rendered card
   rather than resetting the guide back to focused mode. */
document.addEventListener("click",event=>{
 const button=event.target.closest?.(".instrument-step-rail .guide-step-pill,.instrument-step-rail .pfux-stage-button,.instrument-step-rail .ptg-step-tab");
 const layout=button?.closest(layoutSelector);if(!layout||!allMode(layout))return;
 const index=buttons(layout).indexOf(button),card=cards(layout)[index];if(!card)return;
 event.preventDefault();event.stopPropagation();manualSteps.set(layout,index);setActive(layout,index);
 (card.previousElementSibling?.matches(".lc-phase-divider")?card.previousElementSibling:card).scrollIntoView({behavior:reduce()?"instant":"smooth",block:"start"});
},true);
document.addEventListener("click",event=>{
 const button=event.target.closest?.(".instrument-step-rail .guide-step-pill,.instrument-step-rail .pfux-stage-button,.instrument-step-rail .ptg-step-tab,.instrument-step-content [data-guide-step],.instrument-step-content [data-pcr-rn-step],.instrument-step-content [data-pf-next],.instrument-step-content [data-pf-prev],.instrument-step-content [data-ptg-step]");
 const layout=button?.closest(layoutSelector);if(!layout||button.disabled||allMode(layout))return;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const current=root.querySelector(layoutSelector);if(!current)return;
  const card=cards(current)[0];const header=scrollMarker(current);
  if(card&&Math.abs(card.getBoundingClientRect().top-header)>12)(card.previousElementSibling?.matches(".lc-phase-divider")?card.previousElementSibling:card).scrollIntoView({behavior:reduce()?"instant":"smooth",block:"start"});
  updateActive(current);
 }));
});
window.addEventListener("resize",()=>root.querySelectorAll(layoutSelector).forEach(resizeLayout),{passive:true});
window.addEventListener("scroll",()=>{if(scrollQueued)return;scrollQueued=true;requestAnimationFrame(()=>{scrollQueued=false;root.querySelectorAll(layoutSelector).forEach(l=>{if(allMode(l)&&l.getClientRects().length)updateActive(l);});});},{passive:true});
if(typeof MutationObserver!=="undefined")new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
scan();
})();
