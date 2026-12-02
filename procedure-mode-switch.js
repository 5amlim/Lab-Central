/* Enhance procedure display controls without changing their clinical workflow. */
(()=>{
 const root=document.getElementById('mainContent');if(!root)return;
 const selector='.guide-mode-switch,.pfux-view-toggle,.ptg-controls,.pfux-cal-mode-switch';
 const selected=b=>b?.matches('[aria-pressed="true"],.active,.is-active');
 const original=g=>Array.from(g.children).filter(b=>b.matches('button:not(.lc-mode-toggle)'));
 function enhance(){
  for(const group of root.querySelectorAll(selector)){
   const pair=original(group);if(pair.length!==2)continue;
   let toggle=group.querySelector('.lc-mode-toggle');
   if(!toggle){
    toggle=document.createElement('button');toggle.type='button';toggle.className='lc-mode-toggle';toggle.setAttribute('role','switch');toggle.setAttribute('aria-label','Show all procedure steps');
    toggle.innerHTML='<span class="lc-mode-caption lc-mode-guided">Step by step</span><span class="lc-mode-track" aria-hidden="true"><span class="lc-mode-knob"></span></span><span class="lc-mode-caption lc-mode-all">All steps</span>';
    group.append(toggle);group.classList.add('lc-mode-switch-ready');
   }
   const state=String(!!selected(pair[1]));if(toggle.getAttribute('aria-checked')!==state)toggle.setAttribute('aria-checked',state);
  }
 }
 let frame=0;
 const schedule=()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;enhance()})};
 new MutationObserver(schedule).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','class']});
 root.addEventListener('click',event=>{
  const button=event.target.closest('.lc-mode-toggle');if(!button)return;
  event.preventDefault();event.stopPropagation();
  const group=button.closest(selector),pair=original(group),all=button.getAttribute('aria-checked')==='true';if(pair.length!==2)return;
  const type=selector.split(',').find(s=>group.matches(s)),index=Array.from(root.querySelectorAll(type)).indexOf(group),keyboard=document.activeElement===button;
  pair[all?0:1].click();enhance();
  const nextGroup=group.isConnected?group:root.querySelectorAll(type)[index],next=nextGroup?.querySelector('.lc-mode-toggle');
  if(!next)return;
  if(keyboard)next.focus({preventScroll:true});
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   const knob=next.querySelector('.lc-mode-knob');knob?.animate([{transform:'translateX('+(all?22:0)+'px)'},{transform:'translateX('+(all?0:22)+'px)'}],{duration:220,easing:'cubic-bezier(.2,.75,.3,1)'});
  }
 });
 enhance();
})();
