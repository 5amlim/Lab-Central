/* Searchable Southern California Cedars reference inside Lab Central.
 * Entries mirror the existing Cedars Lab Guide; do not use as standalone clinical instructions.
 */
(function(){
"use strict";
const all=(window.CEDARS_TESTS||[]).filter(t=>t&&t.id);
const active=all.filter(t=>!t.hold);
const unavailable=all.length-active.length;
const categories=["All","Blood","Swab","Urine","Stool","Other"];
let query="",category="All";
const E=value=>String(value==null?"":value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=value=>String(value||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
function matches(test,needle){
 if(!needle)return true;
 const source=[test.name,test.code,test.category,test.specimen,test.collect,test.submit,test.aliases,test.notes,test.containerType].join(" ");
 return norm(source).includes(needle);
}
function sorted(){
 const needle=norm(query);
 return active.filter(t=>(category==="All"||t.category===category)&&matches(t,needle))
  .sort((a,b)=>categories.indexOf(a.category)-categories.indexOf(b.category)||a.name.localeCompare(b.name));
}
function menuChips(){
 return categories.map(cat=>{
  const n=cat==="All"?active.length:active.filter(t=>t.category===cat).length;
  if(!n)return "";
  return '<button type="button" class="cedars-menu-chip'+(cat===category?' is-selected':'')+'" data-cedars-category="'+E(cat)+'" aria-pressed="'+String(cat===category)+'">'+E(cat)+' <span>'+n+'</span></button>';
 }).join("");
}
function field(title,value){
 if(!value)return "";
 return '<div class="cedars-test-field"><dt>'+E(title)+'</dt><dd>'+E(value)+'</dd></div>';
}
// Use the same representative photo as the container gallery; keep the row drawing.
const galleryContainerIds={
 fungal:'cedars-fungal',peds:'cedars-peds',adult:'cedars-adult',
 parapak:'cedars-three',ua:'ua-yellow',urine:'urine-gray',
 cobasUrine:'cobas-urine',cobasSwab:'cobas-swab',affirm:'cedars-affirm',
 utm:'cedars-utm',eswab:'cedars-eswab',goldSst:'gold-sst',
 lavenderEdta:'lavender-edta',greenHeparin:'green-lithium',sterile:'sterile-cup'
};
function galleryContainerId(t){
 if(t.containerType==='Microtainer')return 'microtainer-sst';
 return galleryContainerIds[window.CEDARS_CONTAINER_KIND?.(t.collect||t.submit)]||'';
}
function containerVisual(t){
 const micro=t.containerType==='Microtainer';
 const item=micro?window.LAB_CONTAINER_REFERENCE?.items?.find(x=>x.id==='microtainer-sst'):null;
 const art=item?window.LAB_CONTAINER_REFERENCE.draw(item):micro?'':window.CEDARS_CONTAINER_ART?.(t.collect||t.submit,'small');
 const alternative=t.id==='bone-marrow-culture';
 return '<span class="cedars-row-art" tabindex="0" data-cedars-art-preview="'+E(t.collect||t.submit||'Verify collection container')+'" data-cedars-gallery-id="'+E(galleryContainerId(t))+'"'+(alternative?' data-cedars-art-note="Myco/F Lytic shown; verify whether SPS is required"':'')+' aria-label="'+E('Container illustration: '+(t.collect||t.submit||'Verify kit'))+'">'+ (art||'<span class="cedars-art-fallback">Verify kit</span>')+'</span>';
}
function testRow(t){
 const badge=t.statLocalWorkflow?'<span class="cedars-test-tag stat">Local STAT workflow</span>':
  t.sourceNote&&/local/i.test(t.sourceNote)?'<span class="cedars-test-tag local">Local reference</span>':"";
 const code=t.code?'<span class="cedars-test-code">'+E(t.code)+'</span>':"";
 const qty=t.qty?String(t.qty)+' '+(Number(t.qty)===1?'container':'containers'):"";
 const details=field("Specimen",t.specimen)+field("Collection container",t.collect)+
  field("Submission container",t.submit)+field("Transport",t.temp)+
  field("Quantity",qty);
 const stat=(t.statPickup||t.statTat||t.orderInstructions)?
  '<div class="cedars-test-stat">'+
  (t.statPickup?'<p><strong>STAT pickup:</strong> '+E(t.statPickup)+'</p>':"")+
  (t.statTat?'<p><strong>Turnaround:</strong> '+E(t.statTat)+'</p>':"")+
  (t.orderInstructions?'<p><strong>Requisition:</strong> '+E(t.orderInstructions)+'</p>':"")+'</div>':"";
 const source=t.sourceNote?'<p class="cedars-test-source">'+E(t.sourceNote)+'</p>':"";
 return '<details class="cedars-test-row"><summary>'+
  '<span class="cedars-test-row-main"><strong>'+E(t.name)+'</strong><small>'+E(t.specimen||"Confirm specimen source")+'</small><small class="cedars-row-container">'+E(t.containerType==='Microtainer'?'Amber SST microtainer':t.containerType||t.collect||'Verify collection container')+(t.id==='bone-marrow-culture'?' / SPS (verify)':'')+'</small></span>'+
  '<span class="cedars-test-row-meta">'+code+badge+'</span>'+containerVisual(t)+'<span class="cedars-test-chevron" aria-hidden="true"></span>'+
  '</summary><div class="cedars-test-detail"><dl class="cedars-test-fields">'+details+'</dl>'+
  (t.notes?'<p class="cedars-test-notes">'+E(t.notes)+'</p>':"")+stat+source+
  '<a class="cedars-test-source-link" href="https://5amlim.github.io/Lab-Calculator/cedars.html?test='+encodeURIComponent(t.id)+'" target="_blank" rel="noopener noreferrer">View in full Cedars lab guide <span aria-hidden="true">↗</span></a>'+
  '</div></details>';
}
function results(){
 const filtered=sorted();
 const rows=categories.filter(c=>c!=='All').map(cat=>{
  const tests=filtered.filter(t=>t.category===cat);
  return tests.length?'<section class="cedars-test-group"><header class="cedars-test-group-heading"><span>'+E(cat)+'</span><small>'+tests.length+' '+(tests.length===1?'test':'tests')+'</small></header><div class="cedars-test-grid">'+tests.map(testRow).join('')+'</div></section>':'';
 }).join('');
 return '<div class="cedars-test-results-heading"><strong>'+filtered.length+' matching test'+(filtered.length===1?'':'s')+'</strong><span>Expand a test for full collection details</span></div>'+
  (rows||'<div class="cedars-test-empty">No Cedars tests matched. Try a test name, code, specimen or collection tube.</div>');
}
function render(){
 if(!active.length)return "";
 return '<section class="cedars-menu" id="calc2-cedars-menu" aria-label="Search Cedars-Sinai tests">'+
  '<div class="cedars-menu-head"><div><h4>Test directory</h4><p>Search by test, code, specimen or container. Expand a test to review collection requirements.</p></div><span class="cedars-menu-count">'+active.length+' tests</span></div>'+
  '<div class="cedars-menu-search"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></svg><input aria-label="Search Cedars tests" id="cedars-test-search" type="search" autocomplete="off" data-cedars-search placeholder="Search troponin, bilirubin, culture, PCR..." value="'+E(query)+'"></div>'+
  '<div class="cedars-menu-chips" id="cedars-menu-chips" role="group" aria-label="Filter Cedars tests by specimen type">'+menuChips()+'</div>'+
  '<div class="cedars-test-results" id="cedars-test-results" aria-live="polite">'+results()+'</div>'+
  '<p class="cedars-test-disclaimer">This is a curated local reference, not the complete Cedars test catalog. '+(unavailable?unavailable+' tests marked unavailable in the source guide are excluded. ':'')+'Confirm test availability, specimen requirements, transport, and STAT handling against current Cedars instructions before collection.</p>'+
 '</section>';
}
function refresh(){
 hideContainerPreview();
 const chips=document.getElementById("cedars-menu-chips");
 const target=document.getElementById("cedars-test-results");
 if(chips)chips.innerHTML=menuChips();
 if(target)target.innerHTML=results();
}
document.addEventListener("input",event=>{
 if(!event.target?.matches?.("[data-cedars-search]"))return;
 query=event.target.value;refresh();
});
document.addEventListener("click",event=>{
 const chip=event.target.closest("[data-cedars-category]");
 if(chip){category=chip.dataset.cedarsCategory;refresh();document.querySelector('[data-cedars-category="'+category+'"]')?.focus({preventScroll:true});}

});
// A viewport-positioned preview avoids clipping inside the test and category cards.
let previewAnchor=null,preview=null;
function hideContainerPreview(){
 if(preview)preview.hidden=true;
 previewAnchor=null;
}
function showContainerPreview(anchor){
 if(!anchor)return;
 if(!preview){
  preview=document.createElement('div');preview.className='cedars-container-preview';
  preview.setAttribute('aria-hidden','true');preview.hidden=true;document.body.append(preview);
 }
 previewAnchor=anchor;
 const gallery=window.LAB_CONTAINER_REFERENCE,id=anchor.dataset.cedarsGalleryId;
 const picture=gallery?.photoForId?.(id);
 const drawing=anchor.cloneNode(true);
 for(const attr of ['tabindex','aria-label','data-cedars-art-preview','data-cedars-gallery-id','data-cedars-art-note'])drawing.removeAttribute(attr);
 const media=document.createElement('div');media.className='cedars-preview-media';
 const caption=document.createElement('span');caption.className='cedars-preview-kind';
 const label=document.createElement('strong');label.textContent=anchor.dataset.cedarsArtPreview;
 const note=document.createElement('small');
 const caution=anchor.dataset.cedarsArtNote||(id==='green-lithium'?'Verify the exact heparin additive and required tube.':'Verify the exact collection kit.');
 const fallback=()=>{
  media.replaceChildren(drawing);
  caption.textContent='Illustration';
  note.textContent='Reference photo unavailable. '+caution;
 };
 if(picture){
  const photo=document.createElement('img');
  const item=gallery.items?.find(x=>x.id===id);
  photo.alt='Representative reference photo of '+(item?.name||label.textContent);
  photo.addEventListener('error',fallback,{once:true});
  media.append(photo);
  caption.textContent='Reference photo';
  note.textContent=caution;
  photo.src=picture;
 }else fallback();
 preview.replaceChildren(caption,media,label,note);
 preview.hidden=false;
 const r=anchor.getBoundingClientRect(),w=preview.offsetWidth,h=preview.offsetHeight;
 let left=r.right+10;if(left+w>window.innerWidth-10)left=r.left-w-10;
 preview.style.left=Math.max(10,Math.min(left,window.innerWidth-w-10))+'px';
 preview.style.top=Math.max(10,Math.min(r.top+(r.height-h)/2,window.innerHeight-h-10))+'px';
}
document.addEventListener('pointerover',event=>{
 const anchor=event.target.closest?.('[data-cedars-art-preview]');
 if(anchor&&event.pointerType!=='touch'&&!anchor.contains(event.relatedTarget))showContainerPreview(anchor);
});
document.addEventListener('pointerout',event=>{
 if(previewAnchor&&previewAnchor.contains(event.target)&&!previewAnchor.contains(event.relatedTarget)&&document.activeElement!==previewAnchor)hideContainerPreview();
});
document.addEventListener('focusin',event=>{const anchor=event.target.closest?.('[data-cedars-art-preview]');if(anchor)showContainerPreview(anchor);});
document.addEventListener('focusout',event=>{if(previewAnchor===event.target)hideContainerPreview();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&previewAnchor)hideContainerPreview();});
document.addEventListener('scroll',hideContainerPreview,true);
window.addEventListener('resize',hideContainerPreview);
document.addEventListener('labcentral:navigation-rendered',hideContainerPreview);
function open(){
 const section=document.getElementById("calc2-cedars-menu");
 section?.scrollIntoView({behavior:"smooth",block:"start"});
 section?.querySelector("input")?.focus({preventScroll:true});
}
window.LAB_CEDARS_DIRECTORY={render,open,count:active.length};
})();