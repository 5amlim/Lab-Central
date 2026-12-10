/* Preserve portal destinations through authentication redirects, which cannot
   receive URL fragments. The hash remains the internal navigation contract. */
(function(){
 'use strict';
 const routeKey='route';
 const routeFromHash=hash=>{
  try{return decodeURIComponent(hash.replace(/^#/,''));}catch(_){return '';}
 };
 const validRoute=route=>typeof route==='string'&&/^[a-z0-9-]+(?:\/[a-z0-9_. -]+)*$/i.test(route);
 function hashFor(route){
  const [id,...tab]=route.split('/');
  return '#'+id+(tab.length?'/'+encodeURIComponent(tab.join('/')):'');
 }
 function update(hash,method='replaceState'){
  const url=new URL(window.location.href);
  const route=routeFromHash(hash);
  if(!validRoute(route))return false;
  url.hash=hash;
  if(!['sendout/pathmd','calculators/pathmd'].includes(route))url.searchParams.delete('pathmdTab');
  if(route==='home')url.searchParams.delete(routeKey);
  else url.searchParams.set(routeKey,route);
  if(url.href!==window.location.href)window.history[method](window.history.state,'',url.pathname+url.search+url.hash);
  return true;
 }
 function initialize(){
  const url=new URL(window.location.href);
  const hashRoute=routeFromHash(url.hash);
  const queryRoute=url.searchParams.get(routeKey);
  // Existing bookmarks with an explicit hash retain precedence. A query-only
  // URL is the fallback when a login redirect has stripped the fragment.
  const hash=validRoute(hashRoute)?url.hash:hashFor(validRoute(queryRoute)?queryRoute:'home');
  update(hash);
 }
 window.LAB_PORTAL_ROUTE={update};
 initialize();
 // Registered before the main router, so every hash navigation (including
 // native anchor clicks and Back/Forward) synchronizes the shareable URL.
 window.addEventListener('hashchange',()=>update(window.location.hash));
})();
