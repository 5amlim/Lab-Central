/* Portal-level market context. The selected market travels with the portal URL,
   rather than being saved as a browser preference. */
(function(){
 'use strict';
 const markets=[
  {id:'socal',name:'Southern CA',short:'SoCal'},
  {id:'norcal',name:'Northern CA',short:'NorCal'},
  {id:'ny',name:'New York',short:'New York'},
  {id:'fl',name:'Florida',short:'Florida'}
 ];
 const valid=id=>id===null||markets.some(m=>m.id===id);
 let initial=null;
 try {initial=new URLSearchParams(window.location.search).get('market')} catch(_){}
 let selected=markets.some(m=>m.id===initial)?initial:null;
 const get=()=>selected;
 const current=()=>markets.find(m=>m.id===selected)||null;
 const label=()=>current()?.name||'All markets';
 const dom=(id)=>document.getElementById(id);
 function sync(){
  const labelNode=dom('labCentralMarketLabel');
  if(labelNode)labelNode.textContent=label();
  dom('labCentralMarket')?.classList.toggle('is-market-unset',selected===null);
  const list=dom('labCentralMarketOptions');
  if(list)list.querySelectorAll('[data-lc-market-option]').forEach(option=>{
   const chosen=(option.dataset.lcMarketOption==='all'?null:option.dataset.lcMarketOption)===selected;
   option.setAttribute('aria-selected',String(chosen));
   option.classList.toggle('is-selected',chosen);
  });
 }
 function expand(show,restoreFocus=false){
  const button=dom('labCentralMarket');
  const list=dom('labCentralMarketOptions');
  if(!button||!list)return;
  list.hidden=!show;
  button.setAttribute('aria-expanded',String(show));
  button.closest('.lc-global-market')?.classList.toggle('is-open',show);
  if(show)list.querySelector('[aria-selected="true"]')?.focus({preventScroll:true});
  else if(restoreFocus)button.focus({preventScroll:true});
 }
 function set(id){
  if(!valid(id))return false;
  const changed=id!==selected;
  selected=id;
  try {
   const url=new URL(window.location.href);
   if(id)url.searchParams.set('market',id);
   else url.searchParams.delete('market');
   window.history.replaceState(window.history.state,'',url.pathname+url.search+url.hash);
  }catch(_){}
  sync();
  expand(false);
  if(changed)document.dispatchEvent(new CustomEvent('labcentral:marketchange',{detail:{market:id}}));
  return changed;
 }
 // Indirect navigation must disclose portal-wide market changes before applying them.
 // Explicit market selectors continue to call set() directly.
 let pendingMarketChange=null;
 function requestChange(id,afterChange,source){
  if(!valid(id))return false;
  if(id===selected){if(typeof afterChange==='function')afterChange();return true;}
  const dialog=dom('lcMarketConfirm');
  if(!dialog||typeof dialog.showModal!=='function')return false;
  if(dialog.open)return false;
  pendingMarketChange={id,afterChange,source:source||document.activeElement};
  dom('lcMarketConfirmFrom').textContent=label();
  dom('lcMarketConfirmTo').textContent=markets.find(m=>m.id===id)?.name||'All markets';
  dialog.returnValue='cancel';
  dialog.showModal();
  dom('lcMarketConfirmCancel').focus({preventScroll:true});
  return true;
 }
 function mountConfirmation(){
  const dialog=dom('lcMarketConfirm');if(!dialog)return;
  dialog.addEventListener('close',()=>{
   const pending=pendingMarketChange;pendingMarketChange=null;
   if(!pending)return;
   if(dialog.returnValue==='confirm'){
    set(pending.id);
    if(typeof pending.afterChange==='function')pending.afterChange();
   }else if(pending.source?.isConnected)pending.source.focus({preventScroll:true});
  });
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close('cancel');}});
 }
 function mount(){
  mountConfirmation();
  const trigger=dom('labCentralMarket');
  const list=dom('labCentralMarketOptions');
  if(!trigger||!list)return;
  sync();
  trigger.addEventListener('click',()=>expand(trigger.getAttribute('aria-expanded')!=='true'));
  list.addEventListener('click',event=>{
   const item=event.target.closest('[data-lc-market-option]');
   if(item){
    set(item.dataset.lcMarketOption==='all'?null:item.dataset.lcMarketOption);
    trigger.focus({preventScroll:true});
   }
  });
  list.addEventListener('focusout',event=>{
   if(event.relatedTarget&&!trigger.closest('.lc-global-market')?.contains(event.relatedTarget))expand(false);
  });
  document.addEventListener('click',event=>{
   if(!event.target.closest('.lc-global-market'))expand(false);
  });
  document.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&!list.hidden){event.preventDefault();expand(false,true);return;}
   const options=[...list.querySelectorAll('[data-lc-market-option]')];
   const i=options.indexOf(document.activeElement);
   if(i>=0&&['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
    event.preventDefault();
    const j=event.key==='Home'?0:event.key==='End'?options.length-1:(i+(event.key==='ArrowDown'?1:-1)+options.length)%options.length;
    options[j].focus({preventScroll:true});
   }
   if(trigger===document.activeElement&&['ArrowDown','ArrowUp'].includes(event.key)){
    event.preventDefault();expand(true);
   }
  });
 }
 const availability={
  quest:['socal','norcal','fl','ny'],labcorp:['socal','norcal','fl','ny'],
  cedars:['socal'],pathmd:['socal','norcal','fl'],cpmc:['norcal'],stanford:['norcal'],
  torch:markets.map(m=>m.id),galleri:['socal','norcal','fl','ny'],wyndly:['socal','norcal','fl','ny'],
  hiv:['socal','norcal'],hemocue:['socal'],adeno:['socal','norcal','fl'],'drug-screen':['socal','norcal','fl'],mckesson:['socal','norcal','fl','ny']
 };
 const availabilityLabel=ids=>Array.isArray(ids)&&ids.length?ids.length===markets.length?'All markets':ids.map(id=>markets.find(m=>m.id===id)?.short||id).join(' · '):'';
 const marketTag=id=>id==='coagsense'&&get()==='ny'?'NY · Flagship only':availabilityLabel(availability[id]);
 const allowsHiv=(market=get())=>!['ny','fl'].includes(market);
 const allowsSection=(id,market=get())=> (id!=='hiv'||allowsHiv(market)) && !(market==='ny'&&['hemocue','drug-screen','adeno'].includes(id));
 window.LAB_MARKET={get,set,requestChange,label,markets,allowsHiv,allowsSection,availability,availabilityLabel,marketTag};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
 else mount();
})();
