#!/usr/bin/env node
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const source=readFileSync(resolve(root,'lab-search.js'),'utf8');
const index=readFileSync(resolve(root,'index.html'),'utf8');
const templatePage=readFileSync(resolve(root,'lab-templates.html'),'utf8');
const browser={
 CEDARS_TESTS:[{id:'procalcitonin',name:'Procalcitonin, serum or plasma (PCT)',aliases:'PCT sepsis',code:'PCT',specimen:'Serum',hold:false}],
 LAB_PT_TESTING:{supports:()=>true}
};
runInNewContext(source,{window:browser});
const search=browser.LAB_SITE_SEARCH;
assert.ok(search,'Global search module did not initialize');
assert.deepEqual(Array.from(search.categories),['Documents','Tools','In-house testing','Sendout testing','Workflows','Quality & compliance']);
const ctx={
 market:'socal',
 sections:[
  {id:'pathfast',title:'PATHFAST',category:'Analyzers',subtitle:'Cardiac marker analyzer',blocks:[{type:'list',level:0,text:'Daily QC'},{type:'list',level:1,text:'Check controls before testing'}]},
  {id:'piccolo',title:'Piccolo Xpress',category:'Analyzers',subtitle:'Chemistry analyzer',blocks:[]},
  {id:'sysmex',title:'Sysmex pocH-100i',category:'Analyzers',subtitle:'CBC analyzer',blocks:[]}
 ],
 extras:[],
 groupsFor:s=>s.id==='pathfast'?[{id:'daily-qc',title:'Daily QC',blocks:s.blocks}]:[]
};
function expectResult(q,fragment,market='socal'){
 const results=search.find(q,{...ctx,market});
 assert.ok(results.some(x=>x.href.includes(fragment)),q+' did not locate '+fragment);
}
for(const q of ['troponin pathway','1h','0/1h','0/1-hour','1-hour','one-hour','60 minute','2h','0/2h','0/2-hour','2-hour troponin','two hour','120 minute','1h and 2h pathway'])
 expectResult(q,'#pathfast/chest-pain');
for(const q of ['eGFR','estimated gfr','CKD-EPI'])expectResult(q,'#piccolo/egfr-calculator');
expectResult('procalcitonin','cedars.html?test=procalcitonin');
expectResult('PCT','cedars.html?test=procalcitonin');
expectResult('blank check log','template=sysmex-control');
expectResult('fire extinguisher inspection','template=fire-extinguisher');
expectResult('training checklist','assets/training-checklists/');
expectResult('Quest lockbox','#sendout/lockbox');
assert.ok(!search.find('procalcitonin',{...ctx,market:'ny'}).some(x=>x.title.startsWith('Cedars')),'Cedars test leaked into NY market results');

// Test-name searches should lead with actual assays rather than generic guides.
const samplePanels=[{id:'flu-test'}];
const renderArgs={
 ...ctx,query:'flu',filter:'All',
 sections:[...ctx.sections,{id:'sofia',title:'Sofia 2',subtitle:'Flu and COVID testing',category:'Point of care',blocks:[]}],
 panelResults:samplePanels,sendoutResults:[],
 labSearchResultGroup:(kind,title,description,cards,count)=>'<section class="lab-search-source lab-search-source-'+kind+'" aria-label="'+title+' matches"><header>'+title+' · '+count+'</header><div class="mock-panel-group">'+cards+'</div></section>',
 searchPanelCard:()=>'<div class="mock-flu-panel">Flu testing option</div>',
 searchSendoutPanelCard:()=>''
};
const fluHtml=search.render(renderArgs);
assert.ok(fluHtml.indexOf('aria-label="In-house testing search results"')>=0,'Missing in-house testing group');
assert.ok(fluHtml.indexOf('mock-flu-panel')<fluHtml.indexOf('class="gs-results"'),'Testing panels must precede related instrument guides');
assert.ok(fluHtml.indexOf('gs-group-heading')<fluHtml.indexOf('mock-flu-panel'),'Testing group heading missing');
// Named destinations lead directly to their equipment, lab calculator or quality card.
// Avoid duplicate cards while retaining the normal category and test-name searches.
for(const [term,title,link] of [
 ['piccolo','Piccolo Xpress','data-go="piccolo"'],
 ['pathfast','PATHFAST','data-go="pathfast"'],
 ['quest','Quest specimen calculator','https://5amlim.github.io/Lab-Calculator/'],
 ['labcorp','Labcorp specimen calculator','labcorp.html'],
 ['cedars','Cedars specimen calculator','cedars.html'],
 ['api','Proficiency testing (API)','data-go="api"'],
 ['envi','Envi supply ordering','data-go="envi-ordering"'],
 ['eGFR','eGFR calculator','data-target-tab="egfr-calculator"']
]){
 const markup=search.render({...renderArgs,query:term,panelResults:[],sendoutResults:[]});
 const start=markup.indexOf('aria-label="Top search result"');
 assert.ok(start>=0,term+' should have a top destination card');
 const top=markup.slice(start,markup.indexOf('</section>',start));
 assert.ok(top.includes(title)&&top.includes(link),term+' top destination was incorrect');
 assert.equal(markup.split('>'+title+'</strong>').length,2,term+' repeated its featured card');
}
const pochiMarkup=search.render({...renderArgs,query:'pochi',panelResults:[],sendoutResults:[]});
assert.ok(pochiMarkup.includes('aria-label="Top search result"')&&
 pochiMarkup.includes('data-go="sysmex"'),'Pochi nickname must open the Sysmex instrument');
const piccoloWithPanels=search.render({...renderArgs,query:'piccolo'});
assert.ok(piccoloWithPanels.indexOf('aria-label="Top search result"')<
 piccoloWithPanels.indexOf('mock-flu-panel'),'Named analyzer guide must lead before related assays');
for(const term of ['piccolo qc log','quest troponin','troponin','flu']){
 const markup=search.render({...renderArgs,query:term});
 assert.ok(!markup.includes('aria-label="Top search result"'),
  term+' should keep its task or assay results rather than a generic direct shortcut');
}
const apiFiltered=search.render({...renderArgs,query:'api',filter:'Tools',panelResults:[],sendoutResults:[]});
assert.ok(!apiFiltered.includes('aria-label="Top search result"'),
 'Direct destination card must respect category filtering');
// Sidebar typeahead must respect named destinations, testing intent and search scope.
const quickSuggest=(term,overrides={})=>search.suggestions(term,{...renderArgs,...overrides});
for(const [term,title] of [
 ['piccolo','Piccolo Xpress'],
 ['quest','Quest specimen calculator'],
 ['labcorp','Labcorp specimen calculator'],
 ['api','Proficiency testing (API)'],
 ['pathfast','PATHFAST']
]){
 const suggestions=quickSuggest(term,{panelResults:[],sendoutResults:[]});
 assert.equal(suggestions[0]?.title,title,term+' quick suggestion must lead with its direct destination');
 assert.ok(suggestions.length<=6,term+' suggestion panel exceeded its compact limit');
}
const analyteSuggestions=quickSuggest('troponin',{
 panelResults:[{section:ctx.sections[0],panel:{title:'High-sensitivity cardiac troponin I'}}],
 sendoutResults:[]
});
assert.equal(analyteSuggestions[0]?.title,'High-sensitivity cardiac troponin I',
 'Analyte typeahead should put in-house test panels ahead of guides');
assert.equal(analyteSuggestions[0]?.action,'open','Clicking a panel suggestion must open its guide');
assert.equal(analyteSuggestions[0]?.href,'#pathfast','PATHFAST assay should open its equipment guide');
const clinitekSection={id:'clinitek',title:'Siemens Clinitek',category:'Analyzers',blocks:[]};
for(const [title,route] of [
 ['Urine pregnancy (human chorionic gonadotropin)','#clinitek/hcg-cassette'],
 ['Urinalysis reagent strip','#clinitek/ua-strip']
]){
 const matches=quickSuggest('clinitek',{
  sections:[...ctx.sections,clinitekSection],
  panelResults:[{section:clinitekSection,panel:{title}}],
  sendoutResults:[]
 });
 assert.ok(matches.some(x=>x.title===title&&x.action==='open'&&x.href===route),
  title+' should open its exact Clinitek testing procedure');
}
const molecularSuggestions=quickSuggest('molecular panel',{
 panelResults:[],
 sendoutResults:[{name:'Molecular respiratory panel',lab:'pathmd',id:'resp',labName:'PathMD'}]
});
assert.ok(molecularSuggestions.some(x=>x.action==='sendout-panel'&&x.lab==='pathmd'&&x.query==='Molecular respiratory panel'),
 'Molecular typeahead must open the sendout panel menu');

 // PathMD replaces the retired HTRX workflow. Exercise mixed stale/current
 // results in every market, including NY where neither vendor is offered.
for(const market of ['socal','norcal','fl','ny']){
 const vendorResults=[
  {name:'Molecular respiratory panel',lab:'pathmd',id:'resp',labName:'PathMD'},
  {name:'Retired molecular respiratory panel',lab:'htrx',id:'old',labName:'HealthTrackRx'}
 ];
 const options=quickSuggest('molecular respiratory panel',{market,panelResults:[],sendoutResults:vendorResults});
 assert.ok(!options.some(x=>x.lab==='htrx'||/HealthTrackRx|HTRX/i.test(x.title||'')),market+' exposed retired HTRX suggestions');
 assert.equal(options.some(x=>x.action==='sendout-panel'&&x.lab==='pathmd'&&x.query==='Molecular respiratory panel'),['socal','norcal','fl'].includes(market),market+' PathMD typeahead routing is incorrect');
 const markup=search.render({...renderArgs,market,query:'molecular respiratory panel',panelResults:[],sendoutResults:vendorResults,searchSendoutPanelCard:x=>'<article>'+x.name+'</article>'});
 assert.ok(!markup.includes('lab-search-source-htrx')&&!markup.includes('Retired molecular respiratory panel'),market+' exposed retired HTRX search results');
 assert.equal(markup.includes('lab-search-source-pathmd'),['socal','norcal','fl'].includes(market),market+' PathMD search visibility is incorrect');
}

const documentLink=quickSuggest('clinitek control log',{
 panelResults:[],sendoutResults:[]
}).find(x=>x.title==='CLINITEK UA + hCG Control Log');
assert.ok(documentLink?.action==='open'&&documentLink?.href.includes('template=clinitek-combined'),
 'Document suggestion must link directly to its approved form');
const inputHandler=index.slice(index.indexOf("el('search').addEventListener('keydown'"),index.indexOf("el('searchSuggestionOptions').addEventListener('click'"));
assert.ok(inputHandler.includes("if(e.key==='Enter')")&&
 inputHandler.includes('scrollIntoView')&&!inputHandler.includes('selected.click()'),
 'Enter must display complete search results, even when a suggestion is highlighted');
assert.ok(index.includes('const tag=linked?')&&index.includes("!entry.href.startsWith('#')"),
 'Direct document links must render as clickable anchors instead of inert buttons');
const nearEquipmentSuggestions=quickSuggest('pathfas',{panelResults:[]});
assert.equal(nearEquipmentSuggestions[0]?.title,'PATHFAST',
 'Near-complete analyzer names should rank the equipment guide first');
const nearPiccoloSuggestions=quickSuggest('piccol',{panelResults:[]});
assert.equal(nearPiccoloSuggestions[0]?.title,'Piccolo Xpress',
 'Nearly complete Piccolo searches should prioritize the analyzer');
assert.notEqual(quickSuggest('pathfas troponin',{panelResults:[]})[0]?.title,'PATHFAST',
 'Specific multiword assay searches should not be replaced by a generic analyzer guide');
const labelMarkup=index.slice(index.indexOf('function renderSearchSuggestion('),index.indexOf('function refreshSearchSuggestions('));
assert.ok(labelMarkup.includes("data-kind=")&&!labelMarkup.includes("search-suggestion-kind")&&
 index.includes("search-test-type")&&index.includes("In-house testing")&&index.includes("Sendout testing"),
 'Search dropdown must retain type styling and section headings without redundant per-result tags');
const categorizedCss=readFileSync(resolve(root,'lab-search.css'),'utf8');
for(const kind of ['equipment','inhouse','sendout','tool','document','quality','workflow'])
 assert.ok(categorizedCss.includes('[data-kind="'+kind+'"]'),'Missing search category styling: '+kind);
const documentSuggestions=quickSuggest('qc log',{panelResults:[],sendoutResults:[]});
assert.equal(documentSuggestions[0]?.category,'Documents',
 'Explicit QC log autocomplete must prioritize documents');
assert.ok(index.includes('id="searchSuggestions"')&&index.includes('id="clearSearch"')&&
 index.includes('role="combobox"')&&index.includes('aria-controls="searchSuggestionOptions"'),
 'Accessible search autocomplete or custom clear button is missing');
assert.ok(index.includes("highlightSearchSuggestion(")&&index.includes("refreshSearchSuggestions()"),
 'Search keyboard navigation and live suggestions must be wired');
const searchCss=readFileSync(resolve(root,'lab-search.css'),'utf8');
assert.ok(searchCss.includes('.sidebar .sidebar-search input::-webkit-search-cancel-button')&&
 searchCss.includes('.sidebar .sidebar-search .sidebar-search-clear')&&
 searchCss.includes('.sidebar .sidebar-search .search-suggestions'),
 'Sidebar search input sizing, custom clear icon, or dropdown styles are missing');
const resourceHtml=search.render({...renderArgs,query:'qc log'});
assert.ok(resourceHtml.indexOf('aria-label="Documents search results"')<resourceHtml.indexOf('aria-label="In-house testing search results"'),'Document-focused searches must keep documents first');
// Direct test-name and analyte hits are primary results even when no in-house
// or molecular panel matches. Cedars has its own verified local test index.
for(const term of ['procalcitonin','PCT']){
 const testHtml=search.render({...renderArgs,query:term,panelResults:[],sendoutResults:[]});
 assert.ok(testHtml.indexOf('aria-label="Sendout testing search results"')>=0,term+' sendout test is missing');
 assert.ok(testHtml.indexOf('Matching sendout testing options')>=0,term+' is not presented as a test option');
 assert.ok(testHtml.indexOf('Matching sendout testing options')<testHtml.indexOf('<h3>Procalcitonin, serum or plasma (PCT)</h3>'),term+' testing option was not prioritized');
 assert.ok(testHtml.indexOf('aria-label="Sendout testing search results"')<testHtml.indexOf('aria-label="Documents search results"')||!testHtml.includes('aria-label="Documents search results"'),term+' did not put testing first');
}
assert.ok(index.includes('strict.sort((a,b)=>b.score-a.score)')&&index.includes('near.sort((a,b)=>b.score-a.score)'), 'In-house exact and approximate panels are not ranked by specificity');

const formsPart=templatePage.split('const forms=[')[1]?.split('\n];')[0]||'';
const formIds=Array.from(formsPart.matchAll(/\{id:'([^']+)'/g),x=>x[1]);
assert.ok(formIds.length>=18,'Unable to audit template list');
for(const id of formIds){
 assert.ok(source.includes("['"+id+"'"),'Template is missing from global search: '+id);
}
for(const href of search.find('training checklist',ctx).map(x=>x.href).filter(x=>x.startsWith('assets/'))){
 assert.ok(existsSync(resolve(root,href)), 'Broken global search PDF link: '+href);
}
assert.ok(index.includes('lab-search.js?v='),'Main page does not load global search');
assert.ok(index.includes('lab-search.css?v='),'Main page does not load search styles');
assert.ok(index.includes('LAB_SITE_SEARCH.render'),'Main search is not connected');
assert.ok(index.includes("sec.id==='pathfast'&&tab==='chest-pain'"),'Troponin deep link route missing');
assert.ok(index.includes("sec.id==='piccolo'&&tab==='egfr-calculator'"),'eGFR deep link route missing');
// Generated Quest/Labcorp catalogs load only on demand. Historical local JSON files are offline fixtures.
const questIndex=JSON.parse(readFileSync(resolve(root,'assets/search/quest-tests.json'),'utf8'));
const labcorpIndex=JSON.parse(readFileSync(resolve(root,'assets/search/labcorp-tests.json'),'utf8'));
assert.ok(questIndex.tests.length>=2600,'Quest test code search coverage unexpectedly reduced');
assert.ok(labcorpIndex.tests.length>=1300,'Labcorp test code search coverage unexpectedly reduced');
assert.ok(readFileSync(resolve(root,'assets/search/quest-tests.json')).length<200000,'Quest index is too large');
assert.ok(readFileSync(resolve(root,'assets/search/labcorp-tests.json')).length<120000,'Labcorp index is too large');
const catalogWindow={
 CEDARS_TESTS:browser.CEDARS_TESTS,
 LAB_PT_TESTING:{supports:()=>true},
 LAB_TROUBLESHOOTING:{ids:['pathfast','piccolo']},
 dispatchEvent:()=>{}
};
const smartSource=readFileSync(resolve(root,'lab-smart-search.js'),'utf8');
runInNewContext(smartSource,{window:catalogWindow});
const loadedPaths=[];
runInNewContext(source,{
 window:catalogWindow,
 Event:class Event{constructor(type){this.type=type}},
 fetch:async path=>{
  loadedPaths.push(path);
  const match=path.match(/\/assets\/search\/(quest|labcorp)-tests\.json$/);
  assert.ok(match,'Search must request the generated catalog JSON, not a calculator page: '+path);
  const lab=match[1];
  const data=lab==='quest'?questIndex:labcorpIndex;
  // Historical local indexes are offline test fixtures only, never production fallbacks.
  const tests=data.tests.map(row=>row.slice());
  if(lab==='quest')tests.push(['99999999','Synthetic catalog alias probe','Serum',['testprobealias','syntheticclinicalgroup']]);
  return {ok:true,json:async()=>({schema:1,lab,tests})};
 }
});
const smart=catalogWindow.LAB_SMART_SEARCH;
assert.ok(smart,'Shared smart search was not initialized');
for(const [field,query] of [
 ['Comprehensive Metabolic Panel','cmp'],
 ['Comprehensive Metabolic Panel','metabolic panel comprehensive'],
 ['Complete Blood Count with Differential','cbc'],
 ['Influenza A virus','flu'],
 ['Urinalysis reagent strip','urine analysis'],
 ['Proficiency testing guide','proficiency testing'],
 ['Daily Quality Control Log','qc log'],
 ['Pathfast technical support and troubleshooting','troubleshoot support'],
 ['Daily QC log','q c']
])assert.ok(smart.matches(field,query),'Shorthand or word-order search failed: '+query);
for(const [field,query] of [
 ['Procalcitonin serum','procalcitonn'],
 ['Chemistry analyzer','chemstry'],
 ['Training template checklist','traning templtes'],
 ['Cardiac troponin pathway','tropnin pathway']
])assert.ok(smart.matches(field,query,{fuzzy:true}),'Typo-tolerant search failed: '+query);
assert.ok(!smart.matches('Quest 593 Lactate Dehydrogenase','594',{fuzzy:true}),'Test codes must remain exact');
assert.ok(!smart.matches('Labcorp 001453 Hemoglobin A1c','001454',{fuzzy:true}),'Leading-zero codes must remain exact');
assert.ok(!smart.matches('Red Blood Cell Count','cbc'),'CBC must not be equivalent to an individual RBC count');
// Exercise the exact matcher used by the sidebar's coverage preview.
const previewContext={window:catalogWindow};
runInNewContext([
 index.slice(index.indexOf('const normalizeGuideSearch='),index.indexOf('const guideSearchIndex=')),
 index.slice(index.indexOf('const labTargetAliases='),index.indexOf('function searchPanelMatches(')),
 index.slice(index.indexOf('function searchCoverageMatches('),index.indexOf('function showSearchCoverage(')),
 'window.previewMatches=searchCoverageMatches;'
].join('\n'),previewContext);
const previewTargets=[['Viral targets',['Influenza A virus','Influenza B virus','Respiratory syncytial virus','Human metapneumovirus','Adenovirus']]];
const chemistryTargets=[['Measured analytes',['Sodium','Potassium','Creatinine','C-reactive protein']]];
const preview=(groups,query,entry={assayDevice:'spotfire'})=>Array.from(catalogWindow.previewMatches(groups,query,entry));
assert.deepEqual(preview(previewTargets,'RSV'),['Respiratory syncytial virus']);
assert.deepEqual(preview(previewTargets,'respiratory syncytial virus'),['Respiratory syncytial virus']);
assert.deepEqual(preview(previewTargets,'flu A'),['Influenza A virus']);
assert.deepEqual(preview(previewTargets,'flu B'),['Influenza B virus']);
assert.deepEqual(preview(previewTargets,'flu'),['Influenza A virus','Influenza B virus']);
assert.deepEqual(preview(previewTargets,'RSV and flu B'),['Respiratory syncytial virus','Influenza B virus']);
assert.deepEqual(preview(previewTargets,'respiratory panel'),[]);
assert.deepEqual(preview(chemistryTargets,'CRP',{assayDevice:'piccolo'}),['C-reactive protein']);
assert.deepEqual(preview(chemistryTargets,'sodium potassium',{assayDevice:'piccolo'}),['Sodium','Potassium']);
assert.deepEqual(preview(chemistryTargets,'comprehensive metabolic panel',{assayDevice:'piccolo'}),[]);
assert.deepEqual(preview([['viral',['RSV A','RSV B','Influenza A','Influenza B']]],'respiratory syncytial virus',{lab:'pathmd'}),['RSV A','RSV B']);
assert.deepEqual(preview([['viral',['RSV A','RSV B','Influenza A','Influenza B']]],'RSV A',{lab:'pathmd'}),['RSV A']);
assert.deepEqual(preview([['viral',['RSV A','RSV B','Influenza A','Influenza B']]],'flu A',{lab:'pathmd'}),['Influenza A']);
// Test the production assay matcher against the actual assay catalog.
const assayWindow={LAB_SMART_SEARCH:smart,LAB_MARKET:{get:()=> 'socal',allowsSection:()=>true}};
runInNewContext(readFileSync(resolve(root,'assay-catalog.js'),'utf8'),{window:assayWindow});
runInNewContext(source,{window:assayWindow});
runInNewContext([
 index.slice(index.indexOf('const normalizeGuideSearch='),index.indexOf('const guideSearchIndex=')),
 index.slice(index.indexOf('const labTargetAliases='),index.indexOf('/* Match panel-level')),
 'window.panelMatches=searchPanelMatches;'
].join('\n'),{window:assayWindow});
const assaySections=[
 {id:'sofia',title:'Sofia 2',subtitle:'Flu + COVID · Strep A · RSV',category:'Analyzers',blocks:[]},
 {id:'poc',title:'Other POC tests',subtitle:'Rapid test reference',category:'Point of care',blocks:[]},
 {id:'spotfire',title:'BioFire SPOTFIRE',subtitle:'Respiratory & sore throat · PCR',category:'Analyzers',blocks:[]},
 {id:'clinitek',title:'Siemens Clinitek',subtitle:'Urinalysis & pregnancy',category:'Analyzers',blocks:[]},
 {id:'pathfast',title:'PATHFAST',subtitle:'Troponin · NT-proBNP · D-dimer',category:'Analyzers',blocks:[]}
];
const panelMatches=q=>Array.from(assayWindow.panelMatches(q,assaySections));
const strepPanels=panelMatches('strep');
assert.deepEqual(strepPanels.map(x=>x.panel.title).sort(),[
 'Group A Streptococcus','Mini sore throat panel','Rapid group A Streptococcus test'
].sort(),'Strep must find only panels with an actual Strep target');
for(const [query,device,titles] of [
 ['flu','sofia',['Influenza A and B / SARS-CoV-2']],
 ['rsv','sofia',['Respiratory syncytial virus']],
 ['troponin','pathfast',['High-sensitivity cardiac troponin I']],
 ['sofia','sofia',['Influenza A and B / SARS-CoV-2','Respiratory syncytial virus','Group A Streptococcus']]
])assert.deepEqual(panelMatches(query).filter(x=>x.section.id===device).map(x=>x.panel.title).sort(),titles.sort(),query+' returned sibling assays or lost valid results');
assert.equal(panelMatches('strepp').some(x=>x.panel.title==='Group A Streptococcus'),true,'Misspelled Strep must still find the correct assay');
const assaySearch=assayWindow.LAB_SITE_SEARCH;
const assayArgs={...renderArgs,sections:assaySections,query:'strep',panelResults:[...strepPanels,strepPanels[0]],groupedSuggestions:true};
const strepSuggestions=assaySearch.suggestions('strep',assayArgs);
assert.equal(strepSuggestions.filter(x=>x.assayTitle).length,3,'Duplicate assay cards in autocomplete');
assert.equal(strepSuggestions.filter(x=>x.href==='#poc/strep').length,1,'QuickVue kit guide duplicated the assay card');
assert.ok(strepSuggestions.some(x=>x.href==='#poc/strep'&&x.assayTitle==='Rapid group A Streptococcus test'),'QuickVue assay must link to its own kit procedure');
assert.ok(!strepSuggestions.some(x=>x.assayTitle&&/Influenza|syncytial/.test(x.assayTitle)),'Unrelated assays in Strep autocomplete');
const strepHtml=assaySearch.render({...assayArgs,searchPanelCard:x=>'<article class="strep-panel-probe">'+x.panel.title+'</article>'});
assert.equal(strepHtml.split('class="strep-panel-probe"').length-1,3,'Duplicate assay cards in full search');
assert.ok(!strepHtml.includes('QuickVue Dipstick Strep A</strong>'),'QuickVue procedure duplicated in full results');
assert.ok(assaySearch.suggestions('strep qc',{...assayArgs,panelResults:panelMatches('strep qc')}).some(x=>x.href==='#poc/strep'),'Explicit Strep QC search lost the kit procedure');

// Exhaustive name/target coverage across all catalog devices and selected markets.
let auditMarket='socal';
const catalogSections=Object.keys(assayWindow.LAB_ASSAY_CATALOG.tests).map(id=>
 assaySections.find(x=>x.id===id)||{id,title:id,category:'Analyzers',blocks:[]});
assayWindow.LAB_MARKET.get=()=>auditMarket;
assayWindow.LAB_MARKET.allowsSection=(id,market=auditMarket)=>
 !(id==='hiv'&&['ny','fl'].includes(market))&&!(market==='ny'&&['hemocue','drug-screen','adeno'].includes(id));
let coverageChecks=0;
for(const market of ['socal','norcal','fl','ny']){
 auditMarket=market;
 for(const section of catalogSections){
  const menu=assayWindow.LAB_ASSAY_CATALOG.availableTests(section.id);
  for(const panel of menu){
   for(const query of [panel.title,panel.short,...Object.values(panel.groups||{}).flat()].filter(Boolean)){
    const results=assayWindow.panelMatches(query,catalogSections);
    assert.ok(results.some(x=>x.section.id===section.id&&x.panel.title===panel.title),
     market+' missing '+section.id+' / '+panel.title+' for '+query);
    coverageChecks++;
   }
  }
 }
}
auditMarket='socal';
// Index the real stability records and Athena order catalog.
const resourceWindow={LAB_SMART_SEARCH:smart,LAB_MARKET:assayWindow.LAB_MARKET};
runInNewContext(readFileSync(resolve(root,'reagent-stability.js'),'utf8'),{window:resourceWindow});
const ordersStart=index.indexOf('window.LAB_ORDER_SETS = {');
const ordersEnd=index.indexOf('</script>',ordersStart);
runInNewContext(index.slice(ordersStart,ordersEnd),{window:resourceWindow});
runInNewContext(source,{window:resourceWindow});
const resourceSearch=resourceWindow.LAB_SITE_SEARCH;
const resourceCtx={...ctx,sections:catalogSections,panelResults:[],sendoutResults:[]};
for(const r of resourceWindow.LAB_REAGENT_STABILITY.searchRecords()){
 assert.ok(resourceSearch.find(r.name+' stability',resourceCtx).some(x=>x.href==='#reagent-stability/'+r.id),'Missing reagent storage link for '+r.id);
}
for(const [device,orders] of Object.entries(resourceWindow.LAB_ORDER_SETS)){
 for(const order of orders){
  const market=/\b(?:NY ONLY|New York only)\b/i.test(order.name+' '+(order.note||''))?'ny':'socal';
  const target='#order-sets/in-house/'+device;
  for(const query of [order.name,order.code].filter(Boolean))
   assert.ok(resourceSearch.find(query,{...resourceCtx,market}).some(x=>x.kind==='athena-order'&&x.href===target),'Missing Athena order: '+query);
  if(market==='ny')assert.ok(!resourceSearch.find(order.name,resourceCtx).some(x=>x.kind==='athena-order'&&x.href===target),'NY-only order leaked into SoCal');
 }
}
for(const [q,href] of [['galleri facts','assets/reference-pdfs/galleri-facts.pdf'],['pathfast post training','assets/training-checklists/PATHFAST_Post_Training_Review.pdf'],['sofia training','assets/training-checklists/Sofia 2 Training Checklist.docx']]){
 assert.ok(resourceSearch.find(q,resourceCtx).some(x=>x.href===href),'Missing resource '+q);
 assert.ok(existsSync(resolve(root,href)),'Missing linked asset '+href);
}
console.log('Verified '+coverageChecks+' assay name/target searches across four markets, reagent records, Athena orders and new documents.');
// All public clinic addresses are searchable and market-scoped.
const clinicWindow={LAB_SMART_SEARCH:smart,LAB_MARKET:{get:()=> 'socal'}};
runInNewContext(readFileSync(resolve(root,'sendout-market-guide.js'),'utf8'),{window:clinicWindow,document:{addEventListener:()=>{}}});
runInNewContext(source,{window:clinicWindow});
const clinicModule=clinicWindow.LAB_SENDOUT_MARKETS,clinicSearch=clinicWindow.LAB_SITE_SEARCH;
const clinics=clinicModule.clinicAddressRecords();
assert.equal(clinics.length,15,'Public clinic directory must contain all 15 centers');
assert.equal(new Set(clinics.map(x=>x.id)).size,15);
for(const r of clinics){
 for(const query of [r.name,r.address]){
  for(const market of [r.market,null]){
   const scope={...ctx,market};
   const results=clinicSearch.find(query,scope);
   assert.ok(results.some(x=>x.kind==='clinic-address'&&x.description===r.address&&x.clinicMarket===r.market),'Missing clinic address for '+query+' / '+market);
   assert.ok(clinicSearch.suggestions(query,{...scope,groupedSuggestions:true}).some(x=>x.detail===r.address&&x.clinicMarket===r.market),'Missing address autocomplete for '+query);
  }
 }
 const other=r.market==='socal'?'ny':'socal';
 assert.ok(!clinicSearch.find(r.name,{...ctx,market:other}).some(x=>x.kind==='clinic-address'&&x.description===r.address),'Clinic address leaked into another market');
 assert.ok(clinicModule.clinicAddressDirectory(r.market).includes(r.address),'Address missing from pickup directory');
 assert.ok(!clinicModule.clinicAddressDirectory(r.market,[r.id]).includes(r.address),'Already displayed address was duplicated');
}
assert.equal(clinicModule.clinicAddress('hq'),'','Unverified HQ address must not be invented');
assert.ok(clinicSearch.find('Fifth Avenue',{...ctx,market:'ny'}).some(x=>x.kind==='clinic-address'&&x.description.includes('945 Fifth Avenue')));
assert.ok(clinicSearch.render({...renderArgs,market:null,query:'Palo Alto',panelResults:[],sendoutResults:[]}).includes('data-clinic-market="norcal"'),'Cross-market search needs a disclosed market change');
console.log('Verified 15 clinic addresses, full-address search, autocomplete, market restrictions and pickup directory deduplication.');
const externalSearch=catalogWindow.LAB_SITE_SEARCH;
assert.equal(loadedPaths.length,0,'External indexes must not load before the user searches');
await externalSearch.ensureExternalCatalog('procalcitonin');
assert.equal(loadedPaths.length,2,'External catalogs should require only two lazy requests');
assert.ok(loadedPaths.every(path=>path.startsWith('https://raw.githubusercontent.com/5amlim/Lab-Calculator/main/assets/search/')),'Indexes must use portable static endpoints');
for(const q of ['99999999','testprobealias','syntheticclinicalgroup']){
 assert.ok(externalSearch.find(q,ctx).some(x=>x.lab==='quest'&&x.code==='99999999'),'Generated index record not searchable by '+q);
}

const troponinOptions=externalSearch.render({...renderArgs,query:'troponin',panelResults:samplePanels});
const inHouseOptionAt=troponinOptions.indexOf('mock-flu-panel');
const sendoutOptionAt=troponinOptions.indexOf('Matching sendout testing options');
const toolResultAt=troponinOptions.indexOf('aria-label="Tools search results"');
assert.ok(inHouseOptionAt>=0&&sendoutOptionAt>inHouseOptionAt&&toolResultAt>sendoutOptionAt,
 'Troponin search should show both testing options before the troponin pathway tool');
const fluOptions=externalSearch.render({...renderArgs,query:'flu',panelResults:samplePanels,
 sendoutResults:[{lab:'pathmd',name:'Flu molecular panel',labName:'PathMD',hits:[],targets:[],groups:{}}],
 searchSendoutPanelCard:()=>'<article class="mock-molecular">Flu molecular option</article>'});
const fluInHouseAt=fluOptions.indexOf('mock-flu-panel');
const fluSendoutAt=fluOptions.indexOf('mock-molecular');
const fluDocumentAt=fluOptions.indexOf('aria-label="Documents search results"');
assert.ok(fluInHouseAt>=0&&fluSendoutAt>fluInHouseAt&&fluDocumentAt>fluSendoutAt,
 'Pathogen search should show in-house and sendout tests before reference documents');
const explicitPathway=externalSearch.render({...renderArgs,query:'troponin pathway',panelResults:samplePanels});
assert.ok(explicitPathway.indexOf('aria-label="Tools search results"')<
 explicitPathway.indexOf('aria-label="In-house testing search results"'),
 'Explicit pathway searches should continue prioritizing the requested tool');
const sendoutFilter=externalSearch.render({...renderArgs,query:'troponin',filter:'Sendout testing',panelResults:samplePanels});
assert.ok(sendoutFilter.includes('aria-label="Sendout testing search results"')&&
 !sendoutFilter.includes('aria-label="In-house testing search results"'),
 'Category filter must continue showing only requested test sources');

for(const [needle,lab,code] of [
 ['322000','labcorp','322000'],
 ['001453','labcorp','001453'],
 ['005009','labcorp','005009'],
 ['acetaminophen','quest','201'],
 ['procalcitonin','cedars','PCT']
]){
 const options=externalSearch.find(needle,ctx);
 assert.ok(options.some(x=>x.kind==='sendout-test'&&x.lab===lab&&x.code===code),
  needle+' did not find expected '+lab+' code '+code);
}
const syntheticCtx={...ctx,sections:[...ctx.sections,{id:'piccolo',title:'Piccolo Xpress',subtitle:'Chemistry analyzer',category:'Analyzers',blocks:[]}]};
for(const [query,category,fragment] of [
 ['procalcitonn','Sendout testing','Procalcitonin'],
 ['pottassium','Sendout testing','Potassium'],
 ['metabolic panel comprehensive','Sendout testing','Metabolic Panel'],
 ['labcorp cmp','Sendout testing','Metabolic Panel'],
 ['training templates','Documents','Training Checklist'],
 ['templates training','Documents','Training Checklist'],
 ['traning templtes','Documents','Training Checklist'],
 ['tropnin pathway','Tools','Troponin pathway'],
 ['quality control log','Documents','QC Log'],
 ['piccolo chemstry','In-house testing','Piccolo']
]){
 const hits=externalSearch.find(query,syntheticCtx);
 assert.ok(hits.some(x=>x.category===category&&x.title.toLowerCase().includes(fragment.toLowerCase())),
  query+' did not find '+category+' / '+fragment);
}
// Vendor test suggestions occupy one expandable row per lab, with every
// matched active test reachable inside the appropriate submenu.
for(const query of ['serum','201','001453','99999999']){
 const found=externalSearch.find(query,ctx);
 const quick=externalSearch.suggestions(query,{...ctx,panelResults:[],sendoutResults:[]});
 assert.ok(quick.length<=6,'Grouped suggestions must stay compact');
 assert.ok(!quick.some(x=>x.action==='open'&&['quest','labcorp'].includes(x.lab)&&x.code),'Vendor test escaped its group');
 for(const lab of ['quest','labcorp']){
  const expected=found.filter(x=>x.kind==='sendout-test'&&x.lab===lab);
  const groups=quick.filter(x=>x.action==='lab-group'&&x.lab===lab);
  assert.equal(groups.length,expected.length?1:0,query+' '+lab+' group presence');
  if(expected.length){
   assert.deepEqual(Array.from(groups[0].children,x=>x.code),Array.from(expected,x=>x.code),query+' '+lab+' missing or reordered tests');
   assert.ok(groups[0].children.every(x=>x.action==='open'&&x.href),'Submenu items must remain clickable');
  }
 }
}
assert.ok(index.includes('function openSearchLabMenu(')&&index.includes("addEventListener('pointerover'")&&
 index.includes('matchMedia')&&index.includes('data-search-child')&&index.includes('aria-expanded'),
 'Grouped suggestion hover, tap and keyboard UI must remain wired');
assert.ok(searchCss.includes('.search-lab-submenu.is-inline')&&searchCss.includes('overflow-y:auto'),
 'Lab submenus must scroll and fit touch displays');
assert.ok(!externalSearch.find('quest 594',ctx).some(x=>x.code==='593'),'Wrong Quest numeric code matched');
assert.ok(!externalSearch.find('labcorp 001454',ctx).some(x=>x.code==='001453'),'Wrong Labcorp numeric code matched');
const labcorpResult=externalSearch.render({...renderArgs,query:'322000',panelResults:[],sendoutResults:[]});
assert.ok(labcorpResult.includes('class="lab-panel-search-result lab-panel-sendout-result gs-orderable-test"'),'External test is not using detailed in-house-style card');
assert.ok(labcorpResult.includes('Open Labcorp calculator'),'Missing Labcorp calculator link');
const questResult=externalSearch.render({...renderArgs,query:'201',panelResults:[],sendoutResults:[]});
assert.ok(questResult.includes('Open Quest calculator'),'Missing Quest calculator link');
const broadResult=externalSearch.render({...renderArgs,query:'serum',panelResults:[],sendoutResults:[],visibleByLab:{}});
assert.ok(broadResult.includes('data-search-more="quest"'),'Broad Quest test search must offer vendor-specific show-more results');
assert.ok(broadResult.includes('data-search-more="labcorp"'),'Broad Labcorp test search must offer vendor-specific show-more results');
assert.ok(broadResult.includes('lab-search-source-quest'),'Quest results need their own header');
assert.ok(broadResult.includes('lab-search-source-labcorp'),'Labcorp results need their own header');
assert.ok(broadResult.indexOf('lab-search-source-quest')<broadResult.indexOf('lab-search-source-labcorp'),'Keep sendout sources in a stable readable order');
const firstPageCards=(broadResult.match(/class="lab-panel-search-result lab-panel-sendout-result gs-orderable-test"/g)||[]).length;
assert.ok(firstPageCards>=12,'Show six test cards per matching external catalog plus eligible Cedars matches');
const expanded=externalSearch.render({...renderArgs,query:'serum',panelResults:[],sendoutResults:[],visibleByLab:{quest:12}});
assert.equal((expanded.match(/class="lab-panel-search-result lab-panel-sendout-result gs-orderable-test"/g)||[]).length,firstPageCards+6,'Show more must expand only the requested receiving lab');
const cedarsResult=externalSearch.render({...renderArgs,query:'procalcitonin',panelResults:[],sendoutResults:[]});
assert.ok(cedarsResult.includes('lab-search-source-cedars'),'Cedars must have a source header');
assert.ok(cedarsResult.includes('Open Cedars test'),'Cedars result must retain its direct test reference');
const molecularGroup=externalSearch.render({...renderArgs,query:'flu',panelResults:[],sendoutResults:[
 {lab:'htrx',name:'Flu COVID RSV',labName:'HealthTrackRx',hits:[],targets:[],groups:{}},
 {lab:'pathmd',name:'Flu panel',labName:'PathMD',hits:[],targets:[],groups:{}}
 ],searchSendoutPanelCard:x=>'<article class="mock-molecular">'+x.name+'</article>'});
assert.ok(!molecularGroup.includes('lab-search-source-htrx')&&!molecularGroup.includes('Flu COVID RSV'),'Retired HealthTrackRx results must not be shown');
assert.ok(molecularGroup.includes('lab-search-source-pathmd'),'PathMD must have its own header');
for(const market of ['ny'])for(const term of ['PathMD','HealthTrackRx','HTRX','home stool','home urine','sendout','supply']){
 const nyCtx={...ctx,market};
 const rows=externalSearch.find(term,nyCtx);
 assert.ok(rows.every(x=>!/(?:path[ -]?md|health[ -]?track[ -]?rx|\bhtrx\b)/i.test([x.title,x.description,x.href].join(' '))),term+' leaked NY vendor references');
 const suggestions=externalSearch.suggestions(term,nyCtx);
 assert.ok(suggestions.every(x=>!/(?:path[ -]?md|health[ -]?track[ -]?rx|\bhtrx\b)/i.test([x.title,x.detail,x.href].join(' '))),term+' leaked NY suggestions');
}
for(const term of ['PathMD','HealthTrackRx','HTRX','home stool','home urine','sendout','supply']){
 const flCtx={...ctx,market:'fl'};
 assert.ok(externalSearch.find(term,flCtx).every(x=>!/(?:health[ -]?track[ -]?rx|\bhtrx\b)/i.test([x.title,x.description,x.href].join(' '))),term+' leaked retired vendor references in Florida');
}
assert.ok(externalSearch.find('PathMD',{...ctx,market:'fl'}).some(x=>/PathMD/i.test(x.title)),'Florida must expose PathMD references');
const nyMolecular=externalSearch.render({...renderArgs,market:'ny',query:'flu',panelResults:[],sendoutResults:[{lab:'htrx',name:'Flu HTRX'},{lab:'pathmd',name:'Flu PathMD'}]});
assert.ok(!/lab-search-source-(?:htrx|pathmd)/.test(nyMolecular),'NY molecular results must be excluded');
// Abbott rapid HIV availability is independent of send-out HIV tests.
const hivBrowser={};
runInNewContext(source,{window:hivBrowser});
const hivSearch=hivBrowser.LAB_SITE_SEARCH;
const hivSection={id:'hiv',title:'Abbott Determine HIV-1/2 Ag/Ab Combo',category:'Point of care',subtitle:'HIV p24 antigen',blocks:[]};
const hivCtx={...ctx,sections:[...ctx.sections,hivSection]};
for(const market of ['ny','fl']){
 const scope={...hivCtx,market};
 for(const term of ['HIV','Abbott Determine','HIV training','p24']){
  assert.ok(!hivSearch.find(term,scope).some(x=>/^#hiv(?:\/|$)/.test(x.href)||/Abbott_HIV_Combo_Training/.test(x.href)),market+' exposed Abbott HIV reference');
  assert.ok(!hivSearch.suggestions(term,scope).some(x=>/^#hiv(?:\/|$)/.test(x.href||'')||/Abbott_HIV_Combo_Training/.test(x.href||'')),market+' exposed Abbott HIV suggestion');
 }
}
for(const market of ['socal','norcal']){
 assert.ok(hivSearch.find('HIV',{...hivCtx,market}).some(x=>x.href==='#hiv'),market+' lost Abbott HIV guide');
 assert.ok(hivSearch.find('HIV training',{...hivCtx,market}).some(x=>/Abbott_HIV_Combo_Training/.test(x.href)),market+' lost Abbott HIV training checklist');
}
assert.ok(index.includes('visibleByLab:state.searchVisibleByLab'),'Search must pass independent per-lab pagination state');
assert.ok(index.includes('data-search-more'),'Show-more clicks must be handled by Lab Central');
assert.ok(index.includes('labcentral:searchindexready'),'External index loading should refresh open search results');
console.log('Verified '+questIndex.tests.length+' Quest and '+labcorpIndex.tests.length+' Labcorp indexed names/codes, lazy loading and assay-style results.');
console.log('Unified search keywords, templates, categories, destinations and market scoping verified.');
