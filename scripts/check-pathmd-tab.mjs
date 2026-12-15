import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const script=readFileSync(new URL('../pathmd-reference.js',import.meta.url),'utf8');
function load(href){
 let location=new URL(href),handlers={},windowHandlers={};
 const window={get location(){return location},history:{state:null,replaceState(_,__,url){location=new URL(url,location)}},addEventListener(name,fn){windowHandlers[name]=fn}};
 const document={addEventListener(name,fn){handlers[name]=fn},getElementById(){return null},querySelector(){return null}};
 vm.runInNewContext(script,{window,document,URL});
 const api=window.LAB_PATHMD_REFERENCE;
 return {api,get url(){return location},click(id){handlers.click({target:{closest(s){return s.includes('[data-pmd-tab]')?{dataset:{pmdTab:id}}:null}}})},key(id,key){handlers.keydown({key,preventDefault(){},target:{closest(s){return s.includes('.pmd-tab')?{dataset:{pmdTab:id}}:null}}})}};
}
const selected=(api,id)=>assert.match(api.render(),new RegExp('id="pmd-tab-'+id+'"[^>]*aria-selected="true"'));
for(const route of ['sendout/pathmd','calculators/pathmd']){
 const base='https://example.com/?market=norcal&route='+encodeURIComponent(route)+'#'+route;
 for(const id of ['compare','ordering','shipping','results','rates']){
  const page=load(base);selected(page.api,'menu');page.click(id);selected(page.api,id);
  assert.equal(page.url.searchParams.get('pathmdTab'),id);
  assert.equal(page.url.searchParams.get('market'),'norcal');
  selected(load(page.url.href).api,id);
  page.api.openMenu();selected(page.api,'menu');assert.equal(page.url.searchParams.has('pathmdTab'),false);
 }
 const page=load(base);page.key('menu','ArrowRight');selected(page.api,'compare');
 assert.equal(page.url.searchParams.get('pathmdTab'),'compare');
 page.api.searchForPathogen('Cyclospora');selected(page.api,'menu');
 assert.equal(page.url.searchParams.has('pathmdTab'),false);
 selected(load(base.replace('#','&pathmdTab=invalid#')).api,'menu');
}
console.log('Verified PathMD tab persistence on reload, keyboard navigation, menu reset, and both entry points.');

const index=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const pathmdGuide=index.slice(index.indexOf('function renderPathmdGuide('),index.indexOf('function sectionRender('));
assert.ok(pathmdGuide.includes("calculatorPageHeading('pathmd')"));
assert.ok(!pathmdGuide.includes('pmd-guide-hero'),'Duplicate PathMD hero must not return');
assert.ok(!pathmdGuide.includes('pmd-guide-facts'),'Duplicate PathMD panel count and market must not return');
assert.ok(index.includes("pathmd:'PathMD',quest:'Quest Diagnostics'"));
