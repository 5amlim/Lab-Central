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
 if(layout.classList.contains("instrument-static-layout"))return true;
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
 const rail=layout.querySelector(".instrument-step-rail"),item=rows[index];
 if(rail&&item&&!layout.classList.contains("is-collapsed")){
  const box=rail.getBoundingClientRect(),r=item.getBoundingClientRect();
  if(r.bottom>box.bottom)rail.scrollTop+=r.bottom-box.bottom+8;
  else if(r.top<box.top)rail.scrollTop-=box.top-r.top+8;
 }
}
function updateActive(layout){
 if(allMode(layout)){
  const list=cards(layout);if(!list.length)return;
  const header=document.querySelector(".topbar")?.getBoundingClientRect().bottom||69;
  const marker=header+110,viewport=window.innerHeight;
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
   const count=layout.querySelector(".instrument-step-count");
   if(count&&count.textContent!==(index+1)+" of "+rows.length)count.textContent=(index+1)+" of "+rows.length;
   const rail=layout.querySelector(".instrument-step-rail"),item=rows[index];
   if(rail&&item&&!layout.classList.contains("is-collapsed")){
    const b=rail.getBoundingClientRect(),r=item.getBoundingClientRect();
    if(r.bottom>b.bottom)rail.scrollTop+=r.bottom-b.bottom+8;
    else if(r.top<b.top)rail.scrollTop-=b.top-r.top+8;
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
 function resize(){layout.classList.toggle("is-narrow",layout.clientWidth<720);}
 resize();if(typeof ResizeObserver!=="undefined"){const ro=new ResizeObserver(()=>{if(!layout.isConnected){ro.disconnect();return;}resize();});ro.observe(layout);}
 requestAnimationFrame(()=>updateActive(layout));
}
/* Dedicated complete reference workflows share the same rail without
   rewriting clinical instructions or moving individual steps out of context. */
const staticGuides=[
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
 const key=routeKey(guide)+"|"+(config.key||"static");setCollapsed(layout,collapseState.get(key)===true);
 toggle.addEventListener("click",()=>{const next=!layout.classList.contains("is-collapsed");collapseState.set(key,next);setCollapsed(layout,next);if(!next)requestAnimationFrame(()=>updateActive(layout));});
 function resize(){layout.classList.toggle("is-narrow",layout.clientWidth<720);}
 resize();if(typeof ResizeObserver!=="undefined"){const observer=new ResizeObserver(()=>{if(!layout.isConnected){observer.disconnect();return;}resize();});observer.observe(layout);}
 requestAnimationFrame(()=>updateActive(layout));
}
function scan(){
 queued=false;root.querySelectorAll(selectors).forEach(enhance);
 staticGuides.forEach(config=>root.querySelectorAll(config.root).forEach(guide=>enhanceStatic(guide,config)));
 root.querySelectorAll(layoutSelector).forEach(updateActive);
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(scan);}}
/* In complete procedure mode, the rail jumps to the corresponding rendered card
   rather than resetting the guide back to focused mode. */
document.addEventListener("click",event=>{
 const button=event.target.closest?.(".instrument-step-rail .guide-step-pill,.instrument-step-rail .pfux-stage-button,.instrument-step-rail .ptg-step-tab");
 const layout=button?.closest(layoutSelector);if(!layout||!allMode(layout))return;
 const index=buttons(layout).indexOf(button),card=cards(layout)[index];if(!card)return;
 event.preventDefault();event.stopPropagation();manualSteps.set(layout,index);setActive(layout,index);
 card.scrollIntoView({behavior:reduce()?"instant":"smooth",block:"start"});
},true);
document.addEventListener("click",event=>{
 const button=event.target.closest?.(".instrument-step-rail .guide-step-pill,.instrument-step-rail .pfux-stage-button,.instrument-step-rail .ptg-step-tab,.instrument-step-content [data-guide-step],.instrument-step-content [data-pcr-rn-step],.instrument-step-content [data-pf-next],.instrument-step-content [data-pf-prev],.instrument-step-content [data-ptg-step]");
 const layout=button?.closest(layoutSelector);if(!layout||button.disabled||allMode(layout))return;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const current=root.querySelector(layoutSelector);if(!current)return;
  const card=cards(current)[0];const header=document.querySelector(".topbar")?.getBoundingClientRect().bottom||69;
  if(card&&Math.abs(card.getBoundingClientRect().top-(header+19))>12)card.scrollIntoView({behavior:reduce()?"instant":"smooth",block:"start"});
  updateActive(current);
 }));
});
window.addEventListener("scroll",()=>{if(scrollQueued)return;scrollQueued=true;requestAnimationFrame(()=>{scrollQueued=false;root.querySelectorAll(layoutSelector).forEach(l=>{if(allMode(l)&&l.getClientRects().length)updateActive(l);});});},{passive:true});
if(typeof MutationObserver!=="undefined")new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
scan();
})();
