import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const root=new URL('../',import.meta.url);
const read=f=>readFileSync(new URL(f,root),'utf8');
const window={};
runInNewContext(read('printer-paper.js'),{window});
const api=window.LAB_PRINTER_PAPER;
const built=['pathfast','piccolo','sysmex','clinitek','triage'];
const external=['torch','spotfire','sofia','hemocue','coagsense'];
assert.equal(api.ids.length,10);
assert.match(api.render('pathfast'),/Over the top/);
for(const id of built){
 const page=api.render(id);
 assert.ok(api.has(id));
 assert.match(page,/Replacing printer paper/);
 assert.match(page,/Paper feed direction/);
 if(id!=='pathfast')assert.match(page,/From underneath/);
 const refs=[...page.matchAll(/<img src="([^"]+)" alt="([^"]+)"/g)];
 assert.ok(refs.length>=2,id+' needs model-specific figures');
 for(const [,file,alt] of refs){
  assert.ok(alt);assert.ok(existsSync(new URL(file,root)),id+' missing '+file);
  assert.ok(page.includes('href="'+file+'"'),id+' image must be zoomable');
 }
 assert.match(page,/https:\/\//);
}
for(const id of external){
 const page=api.render(id);
 assert.match(page,/No built-in paper roll/);
 assert.ok(!page.includes('pp-steps'),id+' must not display an internal printer procedure');
}
for(const id of ['febridx','drug-screen','poc','visby','idnow'])assert.ok(!api.has(id));
const index=read('index.html');
assert.match(index,/src="printer-paper\.js/);
assert.match(index,/href="printer-paper\.css/);
assert.match(index,/id:'printer-paper',title:'Printer paper'/);
assert.match(index,/tab==='printer-paper'&&window\.LAB_PRINTER_PAPER\?\.has\(sec\)/);
assert.match(read('pathfast-maintenance.js'),/data-gotab="printer-paper"/);
runInNewContext(read('lab-search.js'),{window});
for(const id of [...built,...external]){
 const route='#'+id+'/printer-paper';
 assert.ok(read('lab-search.js').includes(route),id+' absent from search');
}
for(const [q,id] of [['pathfast printer paper','pathfast'],['piccolo printer paper','piccolo'],['pochi printer paper','sysmex'],['clinitek printer paper','clinitek'],['triage printer paper','triage']]){
 const results=window.LAB_SITE_SEARCH.find(q,{market:'socal',sections:[],extras:[],groupsFor:()=>[]});
 assert.ok(results.some(r=>r.href==='#'+id+'/printer-paper'),q+' failed to find guide');
}
assert.ok(!window.LAB_SITE_SEARCH.find('hemocue printer paper',{market:'ny',sections:[],extras:[],groupsFor:()=>[]}).some(r=>r.href==='#hemocue/printer-paper'));
console.log('Verified 10 instrument guides, model-specific figure paths and zoom links, external printer distinctions, navigation and search.');
