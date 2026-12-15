/* Menu-local overflow cues, horizontal navigation and scroll-position preservation. */
(function(){
"use strict";
const targets=".pf-rack-scroll, .guide-stepper, .ptg-step-strip, .pf-qc-lane-list, .pfux-stage-track, .pfux-jump-options, .qc-screen-gallery--scroll, .tab-strip.instrument-matched-tabs, .pfux-primary-nav, .tab-strip.order-workflow-tabs, .api-guide-tabs, .tc-portal .tc-view-switch, .sendout-reference-layout .sendout-reference-tabs";
/* Preserve scroll positions of interactive lists across guide rerenders.
   Keys are scoped to the active guide; instrument tabs share their position
   across tabs for the same analyzer. Nothing is stored across browser sessions. */
const scrollSelectors=[
 ".pfux-stage-track",".guide-stepper",".ptg-step-strip",".pf-rack-scroll",".pf-qc-lane-list",
 ".pfux-jump-options",".qc-screen-gallery--scroll",
 ".tab-strip.instrument-matched-tabs",".pfux-primary-nav",".tab-strip.order-workflow-tabs",
 ".api-guide-tabs",".tc-portal .tc-view-switch",".sendout-reference-layout .sendout-reference-tabs"
];
const remembered=new Map();
const selectorFor=node=>scrollSelectors.find(selector=>node.matches(selector));
function scrollKey(node){
 const selector=selectorFor(node);
 if(!selector)return "";
 const route=decodeURIComponent(location.hash||"#home").replace(/^#/,"");
 const page=route.split("/")[0];
 const scope=(selector.includes("tab-strip")||selector===".pfux-primary-nav")?page:route;
 const index=Array.from(document.querySelectorAll(selector)).indexOf(node);
 return scope+"::"+selector+"::"+Math.max(0,index);
}
function remember(node){
 const key=scrollKey(node);
 if(key)remembered.set(key,{left:node.scrollLeft,top:node.scrollTop});
}
function ensureCurrentVisible(node){
 const current=node.querySelector('[aria-current="step"],[aria-current="page"],[aria-selected="true"]');
 if(!current||node.scrollWidth<=node.clientWidth+2)return;
 const track=node.getBoundingClientRect(),item=current.getBoundingClientRect();
 const left=item.left-track.left,right=item.right-track.right;
 if(left<9)node.scrollLeft+=left-12;
 else if(right>-9)node.scrollLeft+=right+12;
}
function restore(node){
 const key=scrollKey(node),saved=remembered.get(key);
 if(saved){
  node.scrollLeft=Math.min(saved.left,Math.max(0,node.scrollWidth-node.clientWidth));
  node.scrollTop=Math.min(saved.top,Math.max(0,node.scrollHeight-node.clientHeight));
 }
 ensureCurrentVisible(node);
 remember(node);
}
document.addEventListener("click",function(e){
 const clicked=e.target.closest(targets);
 if(clicked)remember(clicked);
},true);
document.addEventListener("keydown",function(e){
 if(e.key==="Enter"||e.key===" ") {
  const clicked=e.target.closest(targets);
  if(clicked)remember(clicked);
 }
},true);
const initialized=new WeakSet();
function setup(node){
 if(!node||initialized.has(node)||!node.parentNode||node.closest(".instrument-step-rail")||(node.matches(".guide-stepper,.pfux-stage-track,.ptg-step-strip")&&node.closest(".instrument-sticky-guide,.pcr-rn-guide,.pf-calibration-guide,.ptg-workflow")))return;
 initialized.add(node);
 const compliance=node.matches(".api-guide-tabs, .tc-portal .tc-view-switch, .sendout-reference-layout .sendout-reference-tabs");
 const pathfastNavigation=node.matches(".pfux-primary-nav");
 const frame=document.createElement("div");frame.className="lc-scroll-cue-frame"+(compliance?" lc-compliance-scroll-frame":"")+(pathfastNavigation?" lc-pathfast-howto-frame":"");
 node.parentNode.insertBefore(frame,node);frame.appendChild(node);
 const right=document.createElement("button");right.className="lc-scroll-cue-right";
 right.type="button";right.hidden=true;
 const steps=node.matches(".pfux-stage-track, .guide-stepper, .ptg-step-strip");
 const tabs=node.matches(".tab-strip.instrument-matched-tabs, .pfux-primary-nav, .tab-strip.order-workflow-tabs, .api-guide-tabs, .tc-portal .tc-view-switch, .sendout-reference-layout .sendout-reference-tabs");
 right.setAttribute("aria-label",steps?"Show more procedure steps to the right":tabs?"Show more instrument sections to the right":"Show more items to the right");
 right.innerHTML="<span>"+(steps?"More steps":tabs?"More sections":"More")+" <span aria-hidden=\"true\">→</span></span>";
 right.addEventListener("click",function(){
  const distance=Math.max(240,Math.round(node.clientWidth*.72));
  node.scrollBy({left:distance,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 });
 const left=document.createElement("button");left.className="lc-scroll-cue-left";
 left.type="button";left.hidden=true;
 left.setAttribute("aria-label",steps?"Show earlier procedure steps":tabs?"Show earlier sections":"Show earlier items");
 left.innerHTML="<span><span aria-hidden=\"true\">←</span> "+(steps?"Earlier steps":tabs?"Earlier sections":"Earlier")+"</span>";
 left.addEventListener("click",function(){
  const distance=Math.max(240,Math.round(node.clientWidth*.72));
  node.scrollBy({left:-distance,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 });
 frame.append(left,right);
 let pathfastNavFooter=null;
 if(pathfastNavigation){
  const heading=document.createElement("div");
  heading.className="lc-pathfast-howto-heading";
  heading.innerHTML='<div class="lc-howto-intro"><span class="lc-howto-kicker">PATHFAST GUIDE</span><p>Choose a workflow below. Scroll sideways or use the arrows to see every section.</p></div><span class="lc-howto-guide-tag" aria-hidden="true">Guide navigation</span>';
  frame.insertBefore(heading,node);
  pathfastNavFooter=document.createElement("div");
  pathfastNavFooter.className="lc-pathfast-howto-footer";
  pathfastNavFooter.hidden=true;
  const tip=document.createElement("span");
  tip.className="lc-pathfast-howto-hint";
  tip.textContent="Browse all PATHFAST sections";
  pathfastNavFooter.append(tip,left,right);
  frame.appendChild(pathfastNavFooter);
 }
 let queued=false;
 function update(){
  queued=false;if(!node.isConnected)return;
  const style=window.getComputedStyle(node);
  const vertical=/(auto|scroll)/.test(style.overflowY)&&node.scrollHeight>node.clientHeight+2;
  const moreRight=/(auto|scroll)/.test(style.overflowX)&&node.clientWidth>100&&
    node.scrollWidth>node.clientWidth+12&&node.scrollLeft+node.clientWidth<node.scrollWidth-8;
  const horizontal=/(auto|scroll)/.test(style.overflowX)&&node.scrollWidth>node.clientWidth+12;
  const moreLeft=horizontal&&node.scrollLeft>8;
  const onCardControls=node.matches(".qc-screen-gallery--scroll");
  frame.classList.toggle("lc-has-horizontal-overflow",horizontal);
  frame.classList.toggle("lc-has-more-right",moreRight&&!onCardControls);
  frame.classList.toggle("lc-has-more-left",moreLeft&&!onCardControls);
  right.hidden=!moreRight||onCardControls;
  left.hidden=!moreLeft||onCardControls;
  if(pathfastNavFooter)pathfastNavFooter.hidden=!horizontal;
  if(node.matches(navigationMenus))updateNavigationMenu(node);
  if((vertical||horizontal)&&!node.hasAttribute("tabindex"))node.tabIndex=0;
 }
 function schedule(){
  if(queued)return;queued=true;requestAnimationFrame(update);
 }
 node.addEventListener("scroll",function(){remember(node);schedule();},{passive:true});
 window.addEventListener("resize",schedule,{passive:true});
 requestAnimationFrame(function(){if(node.isConnected){restore(node);schedule();}});
 if(typeof ResizeObserver!=="undefined"){
  const observer=new ResizeObserver(schedule);
  observer.observe(node);
  if(node.firstElementChild)observer.observe(node.firstElementChild);
 }
 schedule();
}
/* Cover both explicit legacy navigation components and semantic navigation
   elements. Never decorate the document or general content scrollers. */
const navigationMenus=[
 "nav","[role=tablist]","[role=menu]","[role=listbox]","[role=navigation]",
 ".sidebar-nav","#ao-catalog-results",".rm-test-sidebar nav",".workflow-rail-phases",
 ".instrument-step-layout:not(.is-narrow) .instrument-step-rail",".pflot-desktop-nav",
 ".dqc-reference-layout > .dqc-view-switch",".qv-test-layout .poc-selector-section",
 ".ops-handout-nav",".nc-pickup-labs",".tab-strip",".calc2-tabs",".pmd-tabs",
 ".pmd-filter-list",".calver-reference-tabs",".socal-scheduled-nav ol",
 ".ptg-method-steps",".ptg-picker-portal",".egfr-picker-list",
 ".search-suggestions",".search-lab-submenu",".pfux-jump-options",
 ".guide-stepper",".pfux-stage-track",".ptg-step-strip",".pf-qc-lane-list",
 ".api-guide-tabs",".tc-view-switch",".sendout-reference-tabs"
].join(",");
/* Measure the outer rail, not its inner scrolling list. Read all geometry
   first, then update CSS variables together to avoid layout thrashing. */
const viewportRails=[
 ".ao-workspace-rail",".rm-test-sidebar",
 ".instrument-step-layout:not(.is-narrow) .instrument-step-rail",
 ".pflot-desktop-nav",".dqc-reference-layout > .dqc-view-switch",
 ".qv-test-layout .poc-selector-section",".ops-handout-nav",
 ".nc-pickup-labs",".workflow-step-rail"
].join(",");
function fitNavigationRails(){
 const viewport=window.innerHeight||document.documentElement.clientHeight;
 const topbar=document.querySelector(".topbar")?.getBoundingClientRect().bottom||0;
 const measures=[];
 for(const rail of document.querySelectorAll("#mainContent :is("+viewportRails+")")){
  if(!rail.getClientRects().length)continue;
  const style=getComputedStyle(rail);
  if(style.visibility==="hidden")continue;
  const rect=rail.getBoundingClientRect();
  const top=Math.max(topbar,rect.top);
  // A menu below the fold should still be usable when brought into view.
  const available=Math.max(170,Math.floor(viewport-top-18));
  measures.push([rail,available+"px"]);
 }
 for(const [rail,value] of measures){
  if(rail.style.getPropertyValue("--lc-rail-available")!==value)
   rail.style.setProperty("--lc-rail-available",value);
 }
}
let railFitQueued=false;
function scheduleRailFit(){
 if(railFitQueued)return;
 railFitQueued=true;
 requestAnimationFrame(()=>{railFitQueued=false;fitNavigationRails();});
}
window.addEventListener("scroll",scheduleRailFit,{passive:true});
const menuObserved=new Set();
function hasLocalArrow(node,direction){
 const frame=node.parentElement;
 if(!frame?.classList.contains("lc-scroll-cue-frame"))return false;
 const arrow=frame.querySelector(".lc-scroll-cue-"+direction);
 return !!arrow&&!arrow.hidden&&arrow.getClientRects().length>0&&getComputedStyle(arrow).visibility==="visible";
}
function updateNavigationMenu(node){
 const style=getComputedStyle(node);
 const visible=node.getClientRects().length>0&&style.visibility!=="hidden";
 const y=visible&&/^(auto|scroll)$/.test(style.overflowY)&&node.clientHeight>45&&node.scrollHeight>node.clientHeight+8;
 const x=visible&&/^(auto|scroll)$/.test(style.overflowX)&&node.clientWidth>60&&node.scrollWidth>node.clientWidth+8;
 const remaining=node.scrollHeight-node.clientHeight-node.scrollTop;
 // Sticky positioning ends at the content edge, so include the menu padding.
 // Hide just before the sticky footer reaches its natural end position.
 const paddingBottom=parseFloat(style.paddingBottom)||0;
 const paddingLeft=parseFloat(style.paddingLeft)||0;
 const paddingRight=parseFloat(style.paddingRight)||0;
 const gap=(style.display.includes("flex")||style.display.includes("grid"))?(parseFloat(style.rowGap)||0):0;
 const clearance=node.scrollHeight-node.clientHeight>paddingBottom+gap+12?paddingBottom+gap:0;
 const below=y&&remaining>clearance+(node.hasAttribute("data-lc-more-below")?4:12);
 if(y){
  for(const [name,value] of [["--lc-menu-pad-bottom",paddingBottom],["--lc-menu-pad-left",paddingLeft],["--lc-menu-pad-right",paddingRight]]){
   const px=value+"px";
   if(node.style.getPropertyValue(name)!==px)node.style.setProperty(name,px);
  }
 }
 const right=x&&node.scrollWidth-node.clientWidth-node.scrollLeft>8&&!hasLocalArrow(node,"right");
 const left=x&&node.scrollLeft>8&&!hasLocalArrow(node,"left");
 const horizontal=right?"right":left?"left":"";
 if(x&&style.position==="static")node.setAttribute("data-lc-menu-relative","");
 if(!x)node.removeAttribute("data-lc-menu-relative");
 node.toggleAttribute("data-lc-vertical-cue",y);
 node.toggleAttribute("data-lc-more-below",below);
 if(horizontal){
  node.setAttribute("data-lc-more-side",horizontal);
  node.style.setProperty("--lc-menu-side-x",Math.max(0,node.scrollLeft+(right?node.clientWidth-68:0))+"px");
  node.style.setProperty("--lc-menu-side-y",Math.max(0,node.scrollTop)+"px");
 }else{
  node.removeAttribute("data-lc-more-side");
  node.style.removeProperty("--lc-menu-side-x");
  node.style.removeProperty("--lc-menu-side-y");
 }
 if((x||y)&&!node.hasAttribute("tabindex"))node.tabIndex=0;
}
const menuResize=typeof ResizeObserver!=="undefined"?new ResizeObserver(entries=>{
 for(const {target} of entries)if(target.isConnected)updateNavigationMenu(target);
 scheduleRailFit();
}):null;
function scanNavigationMenus(){
 fitNavigationRails();
 const current=new Set(document.querySelectorAll(navigationMenus));
 for(const node of menuObserved){
  if(!current.has(node)){menuResize?.unobserve(node);menuObserved.delete(node);}
 }
 for(const node of current){
  if(!menuObserved.has(node)){menuObserved.add(node);menuResize?.observe(node);}
  updateNavigationMenu(node);
 }
}
document.addEventListener("scroll",function(e){
 const node=e.target;
 if(node instanceof Element&&node.matches(navigationMenus))updateNavigationMenu(node);
},true);
let scheduled=false;
function scan(){
 if(scheduled)return;scheduled=true;
 requestAnimationFrame(()=>{
  scheduled=false;
  document.querySelectorAll(targets).forEach(setup);
  scanNavigationMenus();
 });
}
window.addEventListener("resize",scan,{passive:true});
window.addEventListener("hashchange",scan);
const root=document.getElementById("mainContent");

/* Keep clicked controls stationary when an in-place view redraws.
   Deliberate route changes, step navigation and scroll-to links stay untouched. */
if(root&&typeof MutationObserver!=="undefined"){
 const controls="button,[role='button'],[role='tab'],summary";
 const intentional="a[href],[data-go],[data-gotab],[data-goorderset],[data-workflowtab],"+
  "[data-guide-step],[data-guide-mode],[data-pcr-rn-step],[data-pcr-rn-mode],[data-pf-jump],[data-pf-next],[data-pf-prev],[data-pf-toggle-all],[data-ptg-step],[data-ptg-mode],.instrument-step-toggle,[data-scheduled-jump],[data-workflow-rail-toggle],[data-ev-step],[data-calc2-search-lab],"+
  "[data-calc2-open-menu],[data-pf-panel-trigger],"+
  ".lc-scroll-cue-left,.lc-scroll-cue-right,.lc-page-scroll-cue";
 const label=node=>String(node.getAttribute("aria-label")||node.textContent||"")
  .replace(/\s+/g," ").trim().slice(0,160);
 document.addEventListener("click",function(event){
  const control=event.target.closest(controls);
  if(!control||!root.contains(control)||control.closest(intentional))return;
  const originalRoute=location.pathname+location.search+location.hash;
  const originalTop=control.getBoundingClientRect().top;
  const tag=control.tagName;
  const id=control.id;
  const key=Array.from(control.attributes).find(a=>a.name.startsWith("data-")&&a.value);
  const text=label(control);
  if(!id&&!key&&!text)return;
  const matches=()=>Array.from(root.querySelectorAll(controls)).filter(node=>
   node.tagName===tag&&(id?node.id===id:key?node.getAttribute(key.name)===key.value:label(node)===text));
  const position=Math.max(0,matches().indexOf(control));
  let closed=false,queued=false;
  const observer=new MutationObserver(schedule);
  function close(){if(closed)return;closed=true;observer.disconnect();}
  function schedule(){
   if(closed||queued)return;
   queued=true;
   requestAnimationFrame(function(){
    queued=false;
    if(closed)return;
    if(location.pathname+location.search+location.hash!==originalRoute){close();return;}
    const candidates=matches();
    const labeled=candidates.filter(node=>label(node)===text);
    const replacement=control.isConnected?control:
     (labeled.length===1?labeled[0]:(candidates[position]||(candidates.length===1?candidates[0]:null)));
    if(!replacement||!replacement.isConnected)return;
    const displacement=replacement.getBoundingClientRect().top-originalTop;
    if(control.isConnected&&Math.abs(displacement)<=2)return;
    if(Number.isFinite(displacement)&&Math.abs(displacement)>2)
     window.scrollBy({top:displacement,behavior:"instant"});
    if(event.detail===0&&!control.isConnected)
     replacement.focus?.({preventScroll:true});
    close();
   });
  }
  observer.observe(root,{childList:true,subtree:true});
  setTimeout(close,350);
 },true);
}

if(typeof MutationObserver!=="undefined"){
 const observer=new MutationObserver(()=>{fitNavigationRails();scan();});
 observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["hidden","aria-expanded","open","aria-hidden"]});
}
window.addEventListener("load",()=>{scanNavigationMenus();scan();},{once:true});
scanNavigationMenus();
scan();
})();