/* Shared viewer for local image references. Documents and external links are untouched. */
(function(){
 'use strict';
 const imagePath=/\.(?:png|jpe?g|webp|gif|svg|avif|bmp)$/i;
 let dialog,stage,img,title,status,trigger,scale=1,fit=1,drag=null,loaded=false;
 function size(reset=false){
  if(!loaded||!dialog.open)return;
  const w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h)return;
  const oldWidth=img.offsetWidth||1,oldHeight=img.offsetHeight||1;
  const cx=(stage.scrollLeft+stage.clientWidth/2)/oldWidth,cy=(stage.scrollTop+stage.clientHeight/2)/oldHeight;
  fit=Math.min(1,Math.max(1,stage.clientWidth-24)/w,Math.max(1,stage.clientHeight-24)/h);
  if(reset)scale=1;
  img.style.width=Math.round(w*fit*scale)+'px';
  img.style.height='auto';
  status.textContent=Math.round(scale*100)+'% of fit';
  dialog.querySelector('[data-iz="fit"]').disabled=false;
  dialog.querySelector('[data-iz="out"]').disabled=scale<=1;
  dialog.querySelector('[data-iz="in"]').disabled=scale>=8;
  stage.classList.toggle('is-zoomed',scale>1);
  if(reset){stage.scrollTop=0;stage.scrollLeft=0;}
  else{stage.scrollLeft=cx*img.offsetWidth-stage.clientWidth/2;stage.scrollTop=cy*img.offsetHeight-stage.clientHeight/2;}
 }
 function ensure(){
  if(dialog)return;
  dialog=document.createElement('dialog');dialog.id='lcImageZoom';dialog.className='lc-image-zoom';dialog.setAttribute('aria-labelledby','lcImageZoomTitle');
  dialog.innerHTML='<header class="lc-image-zoom-head"><div class="lc-image-zoom-heading"><h2 id="lcImageZoomTitle">Image reference</h2><span class="lc-image-zoom-status" aria-live="polite">Loading image…</span></div><div class="lc-image-zoom-controls"><button type="button" data-iz="out" aria-label="Zoom out">−</button><button type="button" data-iz="fit" aria-label="Fit image to screen">Fit</button><button type="button" data-iz="in" aria-label="Zoom in">+</button><button type="button" class="lc-image-zoom-close" data-iz="close" aria-label="Close image viewer">×</button></div></header><div class="lc-image-zoom-stage" tabindex="0" aria-label="Image; scroll to pan when zoomed"><div class="lc-image-zoom-canvas"><img alt="" draggable="false"><p class="lc-image-zoom-error" hidden>Image unavailable. Close the viewer and try again.</p></div></div><footer>Use + and − to zoom. Drag or scroll to pan.</footer>';
  document.body.append(dialog);stage=dialog.querySelector('.lc-image-zoom-stage');img=dialog.querySelector('img');title=dialog.querySelector('h2');status=dialog.querySelector('.lc-image-zoom-status');
  img.addEventListener('load',()=>{loaded=true;img.hidden=false;dialog.querySelector('.lc-image-zoom-error').hidden=true;size(true)});
  img.addEventListener('error',()=>{loaded=false;img.hidden=true;status.textContent='Image unavailable';dialog.querySelector('.lc-image-zoom-error').hidden=false;});
  const action=key=>{
   if(key==='close'){dialog.close();return;}
   if(!loaded)return;
   scale=key==='fit'?1:Math.max(1,Math.min(8,scale*(key==='in'?1.5:1/1.5)));
   if(key==='fit')size(true);else size();
  };
  dialog.addEventListener('click',e=>{
   if(e.target===dialog){dialog.close();return;}
   const key=e.target.closest('[data-iz]')?.dataset.iz;if(key)action(key);
  });
  dialog.addEventListener('keydown',e=>{
   if(['+','=','-','0'].includes(e.key)){e.preventDefault();action(e.key==='0'?'fit':e.key==='-'?'out':'in');}
  });
  stage.addEventListener('pointerdown',e=>{
   if(e.pointerType!=='mouse'||e.button!==0||scale<=1)return;
   drag={x:e.clientX,y:e.clientY,left:stage.scrollLeft,top:stage.scrollTop};stage.setPointerCapture(e.pointerId);stage.classList.add('is-dragging');e.preventDefault();
  });
  stage.addEventListener('pointermove',e=>{if(drag){stage.scrollLeft=drag.left+drag.x-e.clientX;stage.scrollTop=drag.top+drag.y-e.clientY;}});
  ['pointerup','pointercancel','lostpointercapture'].forEach(event=>stage.addEventListener(event,()=>{drag=null;stage.classList.remove('is-dragging');}));
  dialog.addEventListener('close',()=>{if(dialog.open)return;loaded=false;drag=null;trigger?.focus({preventScroll:true});trigger=null;});
  window.addEventListener('resize',()=>{if(dialog.open)size();},{passive:true});
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href]');
  if(!a||a.hasAttribute('download')||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  let url;try{url=new URL(a.href,document.baseURI);}catch{return;}
  if(url.origin!==location.origin||!imagePath.test(url.pathname))return;
  if(typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function')return;
  e.preventDefault();e.stopPropagation();ensure();
  const source=a.querySelector('img')||a.closest('figure,.pcr-static-panel')?.querySelector('img');
  const label=a.closest('.pcr-static-panel')?.querySelector('h3')?.textContent||a.closest('figure')?.querySelector('figcaption strong')?.textContent||source?.alt||a.getAttribute('aria-label')||'Image reference';
  trigger=a;title.textContent=label;img.alt=source?.alt||label;scale=1;loaded=false;img.hidden=true;status.textContent='Loading image…';dialog.querySelector('.lc-image-zoom-error').hidden=true;
  dialog.querySelectorAll('[data-iz]:not([data-iz="close"])').forEach(b=>b.disabled=true);
  if(!dialog.open)dialog.showModal();
  img.src=url.href;
  if(img.complete&&img.naturalWidth){loaded=true;img.hidden=false;size(true);}
  dialog.querySelector('[data-iz="close"]').focus({preventScroll:true});
 },true);
 window.addEventListener('beforeprint',()=>{if(dialog?.open)dialog.close();});
})();
