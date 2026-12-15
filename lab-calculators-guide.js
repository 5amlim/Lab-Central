/* Market-aware calculator and molecular sendout directory. Matches API PT selector controls. */
(function(){
"use strict";
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const markets=[
 {id:"socal",short:"SoCal",name:"Southern California"},
 {id:"norcal",short:"NorCal",name:"Northern California"},
 {id:"ny",short:"New York",name:"New York"},
 {id:"fl",short:"Florida",name:"Florida"}
];
let activeMarket=window.LAB_MARKET?window.LAB_MARKET.get():null;
const explicitlyChosenLabs=new Set();
function current(){
 return {market:markets.find(m=>m.id===activeMarket)||{id:null,short:"All markets",name:"All markets"}};
}
function allows(vendor){return !activeMarket||vendor!=="cedars"||activeMarket==="socal";}
function market(){return activeMarket;}
function count(){return availableLabs().length;}
// The portal market control is the single source of global market selection.
function selector(){return '';}
function moleculeIcon(){
 return '<svg viewBox="0 0 52 52" width="34" height="34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">'+
 '<path d="M13 10l13 8 13-8M13 26l13 8 13-8M13 42l13-8 13 8M13 10v16m26-16v16M13 26v16m26-16v16"/>'+
 '<circle cx="13" cy="10" r="3.5" fill="#fff"/><circle cx="39" cy="10" r="3.5" fill="#fff"/>'+
 '<circle cx="26" cy="18" r="3.5" fill="#fff"/><circle cx="13" cy="26" r="3.5" fill="#fff"/>'+
 '<circle cx="39" cy="26" r="3.5" fill="#fff"/><circle cx="26" cy="34" r="3.5" fill="#fff"/>'+
 '<circle cx="13" cy="42" r="3.5" fill="#fff"/><circle cx="39" cy="42" r="3.5" fill="#fff"/></svg>';
}
function molecular(){
 if(activeMarket==="ny")return '';
 const {market:m}=current();
 const entries=[
  {id:"pathmd",name:"PathMD",tag:"PATHMD",title:"Molecular testing guide",tone:"pathmd",desc:"Specimen-specific containers, illustrated panel instructions and courier routing. Site activation may still be pending.",tips:["Use a PathMD white-top tube for swab-based panels. For fungal nail clippings, use a sterile specimen cup. Confirm the approved specimen source.","Urine is accepted for PathMD UTI and STI panels, including STI with Vaginitis. Mix the thick swab in the urine 10 times, then place it into the white-top tube. No transfer pipette. For GI-17, use stool on the thick swab or a rectal swab in the PathMD white-top tube.","Apply the patient’s Dymo label to the specimen container. Record collection date and time, actual specimen source, and collector initials."]}
 ].filter(v=>availableLabs().includes(v.id));
 return '<section class="calc2-molecular-section" aria-labelledby="calc2-molecular-heading">'+
  '<div class="calc2-section-heading"><div><span class="calc-guide-eyebrow">SPECIALTY SENDOUTS</span><h2 id="calc2-molecular-heading">Molecular testing</h2><p>'+entries.map(v=>E(v.name)).join(" and ")+' references for '+E(m.name)+'. Check clinic-specific activation before use.</p></div><span class="calc2-category-tag">'+entries.length+' guide'+(entries.length===1?"":"s")+'</span></div>'+
  '<div class="calculator-grid calc2-molecular-grid">'+entries.map(v=>'<article class="calculator-card calc2-molecular-card '+v.tone+'">'+
   '<div class="calculator-top"><span class="calculator-tag">'+E(v.tag)+'</span><span class="calc2-type-badge">MOLECULAR</span></div>'+
   '<div class="calculator-brand-title"><span class="calc2-molecule-icon">'+moleculeIcon()+'</span><h2>'+E(v.name)+'</h2></div>'+
   '<p>'+E(v.desc)+'</p>'+
   '<div class="calc2-clinic-note"><strong>'+E(m.name)+'</strong><span>Verify approved panels, specimen media and courier arrangements.</span></div>'+
   '<details class="calc2-guide-details"><summary>Collection &amp; sendout checkpoints <span class="calc2-detail-chevron" aria-hidden="true"></span></summary><ol>'+[...v.tips,...(window.LAB_PATHMD_REFERENCE?.regionalPacking(m.id)||[]).map(([title,body])=>title+': '+body),...(v.id==="pathmd"&&m.id==="norcal"?["Call FedEx at 800-463-3339 to schedule pickup. Confirm the pickup window and record the confirmation."]:[])].map(t=>'<li>'+E(t)+'</li>').join('')+'</ol></details>'+
   '<button type="button" class="calculator-go calc2-molecular-go" data-calc2-sendout="'+E(v.id)+'">Open '+E(v.name)+' sendout guide <span aria-hidden="true">↗</span></button>'+
  '</article>').join('')+'</div>'+
  '<p class="calc2-molecular-warning">Availability is not confirmed by this directory. Never substitute collection kits, specimens or courier instructions between molecular laboratories.</p>'+
 '</section>';
}

/* Focused laboratory tabs. One lab's instructions are visible at a time. */
const labCategories=[
 {id:"reference",label:"Reference laboratories",labs:["quest","labcorp"]},
 {id:"hospital",label:"Hospital laboratories",labs:["cedars","cpmc","stanford"]},
 {id:"molecular",label:"Molecular testing",labs:["pathmd"]},
 {id:"kits",label:"Specialty test kits",labs:["galleri","wyndly"]}
];
const labOrder={
 socal:["quest","labcorp","cedars","pathmd","galleri","wyndly"],
 norcal:["quest","labcorp","cpmc","stanford","pathmd","galleri","wyndly"],
 fl:["quest","labcorp","pathmd","galleri","wyndly"],
 ny:["quest","labcorp","galleri","wyndly"]
};
const rememberedLab={null:"quest",socal:"quest",norcal:"quest",fl:"quest",ny:"quest"};
const names={quest:"Quest",cedars:"Cedars",labcorp:"Labcorp",htrx:"HealthTrackRx",pathmd:"PathMD",cpmc:"CPMC",stanford:"Stanford",galleri:"Galleri",wyndly:"Wyndly"};
const labData={
 stanford:{tag:"STANFORD HEALTH CARE",title:"Stanford lab guide",kind:"Hospital laboratory · Palo Alto",desc:"Routine and STAT testing, specimen collection and courier transport for Palo Alto.",steps:[["Verify the test","Confirm eligibility, urgency and collection requirements."],["Order in MedLink","Place the order in SHC MedLink."],["Confirm transport","Arrange the approved courier and verify the receiving location."]]},
 quest:{tag:"QUEST DIAGNOSTICS",title:"Quest calculator",kind:"Collection calculator",desc:"Test selection, tubes, processing and collection instructions.",steps:[
 ["Find the exact test","Search by code or name and verify the selection."],
 ["Check requirements","Confirm containers, minimum volume, handling and STAT eligibility."],
 ["Prepare the sendout","Review bag separation and save the final LAB FLOWSHEET."]]},
 cedars:{tag:"CEDARS-SINAI",title:"Cedars lab guide",kind:"Test & container reference · SoCal",desc:"Use the Cedars lab guide to look up tests and confirm the appropriate collection containers.",steps:[
 ["Look up the test","Use the Cedars lab guide to confirm the requested test and its ordering details."],
 ["Check the container","Verify the specimen source, approved collection container and special handling."],
 ["Confirm courier","Check the local Cedars or Apollo handoff procedure."]]},
 labcorp:{tag:"LABCORP",title:"Labcorp calculator",kind:"Collection calculator",desc:"Test-code lookup, specimen handling and sendout instructions.",steps:[
 ["Find the code","Select the exact Labcorp test from the directory."],
 ["Review processing","Confirm collection container, volume, centrifugation and temperature."],
 ["Finalize the flowsheet","Verify STAT routing and bag separation before printing."]]},
 htrx:{tag:"HEALTHTRACKRX",title:"HealthTrackRx",kind:"Molecular sendout guide",desc:"Molecular specimen collection, kit selection, manifest and handoff.",steps:[
 ["Choose the approved kit","Confirm panel eligibility and the specimen source."],
 ["Verify identifiers","Check requisition, label and collection date/time."],
 ["Arrange the shipment","Confirm HTRX-specific manifest, shipping label and site courier."]]},
 pathmd:{tag:"PATHMD",title:"PathMD",kind:"Molecular sendout guide · Trial",desc:"Order in Athena by default. Results go to the member’s chart but will not automatically match to the order.",steps:[
 ["Order in Athena","Select the corresponding PCR PathMD order set for the requested panel."],
 ["Verify the order and paperwork","Confirm member name and DOB, ordering provider, panel, ICD-10, collection date and specimen source. Use paper requisition as backup or when required."],
 ["Package and document","Follow the clinic courier procedure. Results fax through Athena to the chart by name and DOB, but do not automatically match to the order."]]}
};
function availableLabs(){
 const availability=window.LAB_MARKET?.availability;
 return availability?labCategories.flatMap(category=>category.labs).filter(id=>activeMarket?availability[id]?.includes(activeMarket):availability[id]?.length):activeMarket?(labOrder[activeMarket]||labOrder.socal):labCategories.flatMap(category=>category.labs);
}
function selectedLab(){
 const options=availableLabs();
 if(!options.includes(rememberedLab[activeMarket]))rememberedLab[activeMarket]=options[0];
 return rememberedLab[activeMarket];
}
// Only accept a deep-linked lab when it is offered in the active market.
function selectLab(id){
 if(!availableLabs().includes(id))return false;
 rememberedLab[activeMarket]=id;
 explicitlyChosenLabs.add(activeMarket);
 return true;
}
function isCalculator(){return ["quest","cedars","labcorp"].includes(selectedLab());}
function tabs(){
 const active=selectedLab(),labs=availableLabs();
 return '<div class="calc2-tab-heading calc2-tab-heading-compact"><h2>Receiving laboratory</h2></div>'+
 '<div class="calc2-tabs'+(!activeMarket?' calc2-tabs-all':'')+'" role="tablist" aria-label="Receiving laboratories"'+(!explicitlyChosenLabs.has(activeMarket)?' data-selection-prompt-group':'')+'>'+
 labCategories.map(category=>({...category,labs:category.labs.filter(id=>labs.includes(id))})).filter(category=>category.labs.length).map(category=>'<div class="calc2-tab-group calc2-tab-group-'+category.id+'" role="group" aria-labelledby="calc2-category-'+category.id+'" data-lab-category="'+category.id+'" data-lab-count="'+category.labs.length+'"><div class="calc2-tab-group-label" id="calc2-category-'+category.id+'">'+E(category.label)+'</div><div class="calc2-tab-group-items">'+category.labs.map(id=>'<button type="button" role="tab" id="calc2-tab-'+id+'" data-calc2-lab="'+id+'" aria-controls="calc2-lab-panel" aria-selected="'+(id===active)+'" tabindex="'+(id===active?'0':'-1')+'" class="calc2-tab calc2-tab-'+id+(id===active?' is-selected':'')+'"><span class="calc2-tab-logo" aria-hidden="true"><img src="assets/lab-logos/'+E(id)+(id==="stanford"?'.svg':'.png')+'" alt="" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="calc2-tab-mark" hidden></span></span>'+'<span class="calc2-tab-copy"><span class="calc2-tab-name">'+E(names[id])+'</span>'+(!activeMarket?'<span class="calc2-tab-market calc2-tab-market-tags">'+((window.LAB_MARKET?.availability?.[id]||[]).length===markets.length?['All markets']:(window.LAB_MARKET?.availability?.[id]||[]).map(region=>markets.find(m=>m.id===region)?.short||region)).map(tag=>'<span class="calc2-market-chip">'+E(tag)+'</span>').join('')+'</span>':window.LAB_MARKET?.marketTag?.(id)?'<span class="calc2-tab-market">'+E(window.LAB_MARKET.marketTag(id))+'</span>':'')+'</span></button>').join('')+'</div></div>').join('')+
 '</div>';
}
/* HTRX is intentionally restricted to the two clinic-approved transport tube types. */
function htrxTubeIllustration(color){
 const cap=color==="green"?"#479c75":"#f2f4f7";
 return '<svg viewBox="0 0 80 135" width="74" height="124" role="img" aria-label="'+(color==="green"?"Green-top molecular transport tube":"White-top molecular transport tube")+' illustration">'+
 '<rect x="22" y="22" width="36" height="98" rx="10" fill="#f7fbfe" stroke="#9cb5c2" stroke-width="2"/>'+
 '<rect x="19" y="11" width="42" height="25" rx="6" fill="'+cap+'" stroke="#93a8b5" stroke-width="2"/>'+
 '<path d="M26 76h28v33c0 9-28 9-28 0z" fill="#deedf4"/>'+
 '<rect x="25" y="49" width="30" height="36" rx="4" fill="white" stroke="#dce5eb"/>'+
 '<path d="M29 59h22M29 65h16M29 71h19" stroke="#a9b9c7" stroke-width="1.5"/>'+
 '</svg>';
}
/* Vendor: HealthTrackRx June 2026 syndromic menu. Limit this clinic view to previously selected panels.
 * Add-on codes include the entire base panel plus listed additional organisms.
 */
const splitTargets=s=>s.split("|").map(x=>x.trim()).filter(Boolean);
const htrxResp={
 bacterial:splitTargets("Bordetella pertussis|Bordetella parapertussis|Bordetella bronchiseptica|Chlamydia pneumoniae|Mycoplasma pneumoniae"),
 viral:splitTargets("Adenovirus|Coronavirus 229E|Coronavirus NL63|Coronavirus HKU1|Coronavirus OC43|SARS-CoV-2 (COVID-19)|Enterovirus D68|Human metapneumovirus|Influenza A|Influenza B|Parainfluenza 1|Parainfluenza 2|Parainfluenza 3|Parainfluenza 4|Respiratory syncytial virus (RSV)|Rhinovirus/Enterovirus")
};
const htrxPhar={
 bacterial:splitTargets("Chlamydia pneumoniae|Mycoplasma pneumoniae|Streptococcus pyogenes (Group A Strep)"),
 viral:htrxResp.viral
};
const htrxPersistent={
 bacterial:splitTargets("Fusobacterium nucleatum|Fusobacterium necrophorum|Streptococcus dysgalactiae (Group C/G Strep)"),
 viral:splitTargets("Epstein-Barr virus (EBV / HHV-4)")
};
const htrxUTI={
 bacterial:splitTargets("Acinetobacter baumannii|Citrobacter freundii|Enterobacter cloacae complex|Klebsiella aerogenes|Enterococcus faecalis|Enterococcus faecium|Escherichia coli|Klebsiella pneumoniae|Klebsiella oxytoca|Morganella morganii|Proteus mirabilis|Proteus vulgaris|Pseudomonas aeruginosa|Serratia marcescens|Staphylococcus aureus|Staphylococcus epidermidis|Staphylococcus haemolyticus|Staphylococcus lugdunensis|Staphylococcus saprophyticus|Streptococcus agalactiae (Group B Strep)"),
 fungal:splitTargets("Candida albicans|Candida parapsilosis|Candida tropicalis|Candida glabrata|Candida krusei"),
 resistance:splitTargets("ACT/MIR/FOX/ACC groups|CTX-M groups|dfrA1/dfrA5|sul1/sul2|ermA/ermB/ermC|mefA|IMP/NDM/VIM groups|mecA|OXA groups|qnrA/qnrB|SHV/KPC groups|tetB/tetM|vanA/vanB")
};
const combineHTRX=(a,b)=>Object.fromEntries([...new Set([...Object.keys(a),...Object.keys(b)])].map(k=>[k,[...new Set([...(a[k]||[]),...(b[k]||[])])]]));
const htrxRecords=[
 {code:"RTI",name:"Respiratory tract infection",tube:"White top",specimen:"Nasopharynx/nares, oropharynx/throat/oral, cough sputum",groups:htrxResp,aliases:"respiratory viral respiratory bacterial cough"},
 {code:"RTIPROAO",name:"RTI - persistent add-on",tube:"White top",specimen:"RTI specimen sources",groups:combineHTRX(htrxResp,{bacterial:splitTargets("Haemophilus influenzae|Moraxella catarrhalis|Streptococcus pneumoniae")}),aliases:"persistent respiratory"},
 {code:"RTITHRAO",name:"RTI - atypical pharyngitis",tube:"White top",specimen:"Oropharynx/throat/oral only",groups:combineHTRX(htrxResp,htrxPersistent),aliases:"atypical throat EBV"},
 {code:"PHAR",name:"Pharyngitis",tube:"White top",specimen:"Oropharynx/throat/oral",groups:htrxPhar,aliases:"sore throat strep A"},
 {code:"PHARRECAO",name:"Pharyngitis - persistent add-on",tube:"White top",specimen:"Oropharynx/throat/oral",groups:combineHTRX(htrxPhar,htrxPersistent),aliases:"persistent strep pharyngitis EBV"},
 {code:"FCRSV",name:"Flu, COVID, RSV",tube:"White top",specimen:"Nasopharynx/nares",groups:{viral:splitTargets("SARS-CoV-2 (COVID-19)|Influenza A|Influenza B|Respiratory syncytial virus (RSV)")},aliases:"flu covid coronavirus RSV"},
 {code:"UTI",name:"Urinary tract infection",tube:"White top",specimen:"Voided or catheter urine",groups:htrxUTI,aliases:"urine urinary infection bladder UTI"},
 {code:"CGGY",name:"Chlamydia / Gonorrhea (throat/oral)",tube:"Green top",specimen:"Oral/throat swab (green collection device)",groups:{bacterial:splitTargets("Chlamydia trachomatis|Neisseria gonorrhoeae")},aliases:"throat GC CT GC gonococcus chlamydia gonorrhea"}
];
let htrxQuery="";
const normHTRX=s=>String(s||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\be\.?\s*coli\b/g,"escherichia coli").replace(/\bstrep a\b/g,"streptococcus pyogenes");
const htrxText=p=>[p.code,p.name,p.tube,p.specimen,p.aliases,...Object.values(p.groups).flat()].join(" ");
function htrxMenu(){
 const needle=normHTRX(htrxQuery.trim());
 const rows=htrxRecords.filter(p=>!needle||normHTRX(htrxText(p)).includes(needle));
 const labels={bacterial:"Bacterial",viral:"Viral",fungal:"Fungal / yeast",resistance:"Resistance markers"};
 return '<section class="calc2-htrx-menu" id="calc2-htrx-menu" aria-label="HealthTrackRx molecular test menu">'+
  '<div class="calc2-vendor-section-heading"><div><span class="calc-guide-eyebrow">HEALTHTRACKRX / MENU</span><h4>Test menu &amp; pathogens</h4><p>Search the organisms included in selected white-top panels and green-top oral/throat CG.</p></div><span class="calc2-htrx-menu-count">'+rows.length+' of '+htrxRecords.length+'</span></div>'+
  '<label class="calc2-htrx-menu-search-label" for="calc2-htrx-search">Search panel, code, pathogen or resistance marker</label>'+
  '<input id="calc2-htrx-search" data-calc2-htrx-search type="search" placeholder="Try RSV, Strep pyogenes, E. coli, Candida, mecA..." autocomplete="off" value="'+E(htrxQuery)+'">'+
  '<div class="calc2-htrx-menu-items">'+(rows.length?rows.map(p=>
   '<details class="calc2-htrx-menu-row" '+(needle?'open':'')+'><summary><span class="calc2-htrx-menu-code">'+E(p.code)+'</span>'+
   '<span class="calc2-htrx-menu-desc"><b>'+E(p.name)+'</b><small>'+E(p.specimen)+'</small></span>'+
   '<span class="calc2-htrx-menu-tube '+(p.tube==="Green top"?"green":"white")+'">'+E(p.tube)+'</span><span class="calc2-htrx-menu-chevron" aria-hidden="true"></span></summary>'+
   '<div class="calc2-htrx-pathogens">'+Object.entries(p.groups).map(([kind,targets])=>
     '<div class="calc2-htrx-pathogen-group"><strong>'+E(labels[kind]||kind)+' <small>'+targets.length+'</small></strong>'+
      '<div>'+targets.map(t=>'<span class="calc2-htrx-pathogen'+(needle&&normHTRX(t).includes(needle)?' is-match':'')+'">'+E(t)+'</span>').join("")+'</div></div>'
   ).join("")+'</div></details>'
  ).join(""):'<div class="calc2-htrx-no-results">No matching panels or pathogens. Try another name or code.</div>')+'</div>'+
  '<p class="calc2-htrx-menu-foot">Panel targets from the June 2026 HealthTrackRx syndromic menu. Add-on panels include base targets. Confirm activated panels, specimen source and current vendor instructions before collection.</p>'+
 '</section>';
}
/* Cross-vendor molecular pathogen search, available regardless of selected lab tab. */
let molecularQuery="";
function molecularMatches(query=molecularQuery){
 const raw=String(query||"").trim(),q=normHTRX(raw);
 if(q.length<2||activeMarket==="ny"||(window.LAB_MARKET?.get()&&!availableLabs().some(id=>id==="htrx"||id==="pathmd")))return [];
 const smart=window.LAB_SMART_SEARCH;
 // Use token-aware matching for molecular targets; a short analyte/code
 // must not match the middle of an unrelated organism or description.
 const matches=(text,fuzzy=false)=>{
  if(smart)return smart.matches(normHTRX(text),q,{fuzzy});
  const words=normHTRX(text).replace(/[^a-z0-9]+/g,' ').split(/\s+/);
  return q.replace(/[^a-z0-9]+/g,' ').split(/\s+/).filter(Boolean).every(t=>words.some(w=>w===t||(t.length>=3&&!/\d/.test(t)&&w.startsWith(t))));
 };
 const htrxTextFor=p=>htrxText(p);
 const pathmdTextFor=p=>[p.name,p.order,p.category,p.terms,...Object.values(p.groups||{}).flat()].join(" ");
 const exactHtrx=availableLabs().includes("htrx")?htrxRecords.filter(p=>matches(htrxTextFor(p))):[];
 const exactPathmd=(window.LAB_PATHMD_REFERENCE?.panels||[]).filter(p=>matches(pathmdTextFor(p)));
 // Consider near spellings only when no panel matches exactly. Do not expand
 // short pathogen abbreviations or laboratory order codes by edit distance.
 const fuzzyEligible=!exactHtrx.length&&!exactPathmd.length&&raw.length>=5;
 const htrx=fuzzyEligible
  ?(availableLabs().includes("htrx")?htrxRecords.filter(p=>matches(htrxTextFor(p),true)):[])
  :exactHtrx;
 const pathmd=fuzzyEligible
  ?(window.LAB_PATHMD_REFERENCE?.panels||[]).filter(p=>matches(pathmdTextFor(p),true))
  :exactPathmd;
 const list=[
  ...htrx.map(p=>({
   lab:"htrx",labName:"HealthTrackRx",name:p.name,code:p.code,
   targets:Object.values(p.groups).flat(),groups:p.groups,specimen:p.specimen,
   text:[p.name,p.code,p.specimen,p.aliases].join(" ")
  })),
  ...pathmd.map(p=>({
   lab:"pathmd",labName:"PathMD",id:p.id,name:p.name,code:p.order||"",
   targets:Object.values(p.groups).flat(),groups:p.groups,
   specimen:p.id==="fungal"?"Nail clipping: sterile cup; wound swab: PathMD white-top tube":"PathMD white-top tube; swab collection depends on specimen source",
   text:[p.name,p.category,p.terms].join(" ")
  }))
 ];
 return list.map(p=>{
  const hits=p.targets.filter(t=>matches(t,fuzzyEligible));
  return {...p,matched:hits[0]||"",hits,approximate:fuzzyEligible};
 });
}

let pendingSendoutSearchScroll=null;
function selectSendoutSearchResult(lab,term,panelId=""){
 if(lab!=="htrx"&&lab!=="pathmd")return false;
 if(!availableLabs().includes(lab))return false;
 rememberedLab[activeMarket]=lab;
 const query=String(term||"");
 let selectedId="";
 if(lab==="htrx")htrxQuery=query;
 else if(panelId&&window.LAB_PATHMD_REFERENCE?.selectPanel?.(panelId,query))selectedId=panelId;
 else window.LAB_PATHMD_REFERENCE?.searchForPathogen?.(query);
 pendingSendoutSearchScroll={lab,panelId:selectedId};
 return true;
}
function scrollToSearchResult(){
 if(!pendingSendoutSearchScroll)return;
 const {lab,panelId}=pendingSendoutSearchScroll;
 pendingSendoutSearchScroll=null;
 requestAnimationFrame(()=>{
  const target=lab==="pathmd"&&panelId
   ?document.querySelector("#pathmd-reference .pmd-menu-card.is-targeted")
   :document.getElementById(lab==="htrx"?"calc2-htrx-menu":"pmd-test-search");
  const destination=target||document.getElementById(lab==="htrx"?"calc2-htrx-menu":"pmd-test-search");
  destination?.scrollIntoView?.({behavior:"smooth",block:"start"});
  if(target&&panelId)target.querySelector("summary")?.focus({preventScroll:true});
 });
}
function finderResults(){
 const q=normHTRX(molecularQuery.trim()),matches=molecularMatches();
 if(q.length<2)return '<span class="calc2-finder-hint">Try an organism such as RSV, Group A Strep, E. coli or Candida.</span>';
 const all=matches.length,shown=matches.slice(0,18);
 if(!all)return '<div class="calc2-finder-empty">No panels found for “'+E(molecularQuery)+'”. Check the spelling or search the full vendor menu.</div>';
 return '<div class="calc2-finder-count">'+all+' matching panel'+(all===1?'':'s')+' across '+availableLabs().filter(x=>x==='htrx'||x==='pathmd').map(x=>E(names[x])).join(' and ')+'</div>'+
  '<div class="calc2-finder-grid">'+shown.map(p=>
   '<button type="button" class="calc2-finder-hit" data-calc2-pick-molecular="'+p.lab+'" data-calc2-pick-target="'+E(molecularQuery)+'">'+
   '<span class="calc2-finder-lab '+p.lab+'">'+E(p.labName)+'</span>'+
   '<span class="calc2-finder-info"><strong>'+E(p.name)+'</strong><small>'+(p.matched?'Contains: '+E(p.matched):'Matching panel or description')+'</small></span>'+
   '<span class="calc2-finder-arrow" aria-hidden="true">↗</span></button>'
  ).join("")+'</div>'+
  (all>shown.length?'<p class="calc2-finder-more">Showing the first '+shown.length+' matching panels. Refine your search to narrow the list.</p>':'');
}
function molecularFinder(){
 if(!availableLabs().includes("htrx")&&!availableLabs().includes("pathmd"))return "";
 return '<section class="calc2-finder" id="calc2-finder" aria-label="Search molecular sendout pathogens">'+
  '<div class="calc2-finder-head"><div><strong>Find a molecular pathogen</strong><span>Search '+availableLabs().filter(x=>x==="htrx"||x==="pathmd").map(x=>E(names[x])).join(" and ")+' panel targets</span></div><span class="calc2-finder-labs">'+availableLabs().filter(x=>x==="htrx"||x==="pathmd").length+' lab'+(availableLabs().filter(x=>x==="htrx"||x==="pathmd").length===1?"":"s")+'</span></div>'+
  '<div class="calc2-finder-input"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></svg>'+
  '<input id="calc2-molecular-search" type="search" data-calc2-molecular-search autocomplete="off" placeholder="Search pathogen, panel or resistance marker..." value="'+E(molecularQuery)+'"></div>'+
  '<div class="calc2-finder-results" id="calc2-finder-results">'+finderResults()+'</div></section>';
}
function htrxReference(){
 return '<section class="calc2-htrx-reference" aria-label="HealthTrackRx approved collection reference">'+
 '<div class="calc2-vendor-section-heading"><div><span class="calc-guide-eyebrow">APPROVED COLLECTION DEVICES</span><h4>Only two tube types</h4><p>Choose by ordered test menu and specimen source. Other vendor tube types are not part of this workflow.</p></div></div>'+
 '<div class="calc2-htrx-tube-grid">'+
 '<article class="calc2-htrx-tube calc2-htrx-white"><div class="calc2-htrx-tube-art">'+htrxTubeIllustration("white")+'</div><div class="calc2-htrx-tube-copy"><span class="calc2-htrx-top-badge">WHITE TOP</span><h5>Molecular PCR menus</h5><p>Use for approved HealthTrackRx respiratory, genitourinary and specialty molecular tests assigned to the white tube.</p><span class="calc2-htrx-tube-note">Verify the requested menu and source before collection.</span></div></article>'+
 '<article class="calc2-htrx-tube calc2-htrx-green"><div class="calc2-htrx-tube-art">'+htrxTubeIllustration("green")+'</div><div class="calc2-htrx-tube-copy"><span class="calc2-htrx-top-badge">GREEN TOP</span><h5>Throat GC / CT-GC</h5><p>For <strong>oral or throat Chlamydia/Gonorrhea (CG)</strong> testing. The vendor lists <strong>CGGY</strong> for vaginal, rectal and oral sources using the green-top tube.</p><span class="calc2-htrx-tube-note">Confirm oral/throat collection site on the order.</span></div></article>'+
 '</div>'+
 htrxMenu()+
 '<div class="calc2-htrx-checklist"><strong>Before pickup</strong><div><span>1. One tube per menu; check source and submit order.</span><span>2. Label name, DOB and collection site; do not obscure the barcode.</span><span>3. Seal the tube and bag; verify manifest and approved clinic courier.</span></div></div>'+
 '<p class="calc2-htrx-restriction">Yellow-top urine CG/CGT and gray-top urine culture collection tubes are intentionally excluded from this clinic reference.</p>'+
 '<div class="calc2-pdf-library"><div class="calc2-pdf-library-heading"><strong>PDF collection references</strong><small>Concise PDFs adapted from the uploaded 2026 HealthTrackRx documents</small></div><div class="calc2-pdf-links">'+
 '<a target="_blank" rel="noopener noreferrer" href="assets/reference-pdfs/healthtrackrx-collection-reference.pdf"><span class="calc2-pdf-icon">PDF</span><span><strong>Collection &amp; tube guide</strong><small>White and green tubes · labeling · transport</small></span><span class="calc2-pdf-arrow">↗</span></a>'+
 '<a target="_blank" rel="noopener noreferrer" href="assets/reference-pdfs/healthtrackrx-menu-reference.pdf"><span class="calc2-pdf-icon">PDF</span><span><strong>Selected menu reference</strong><small>RTI, pharyngitis, FCRSV, CGGY and more</small></span><span class="calc2-pdf-arrow">↗</span></a>'+
 '</div></div>'+
 '</section>';
}
// Open a dedicated, bookmarkable pickup page inside the lab calculator directory.
function pickupAction(id,region){
 if(!['quest','labcorp','cedars'].includes(id)||(id==='cedars'&&region!=='socal'))return '';
 const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h12v12H3zM15 9h4l3 4v4h-7M3 17h1m5 0h7m5 0h1"/><circle cx="6.5" cy="18" r="2"/><circle cx="18.5" cy="18" r="2"/></svg>';
 return '<button type="button" class="calc2-pickup-link" data-go="calculators" data-target-tab="'+E(id)+'/pickup" data-calculator-pickup="'+E(id)+'">'+icon+'<span>Pickup info</span><span class="lab-shared-chevron" aria-hidden="true"></span></button>';
}
// Second-level selector belongs outside the guide card, not in its header.
function viewSelector(id,active='guide'){
 if(!['quest','labcorp','cedars','cpmc','stanford','galleri','wyndly'].includes(id))return '';
 const label=names[id],calc=['quest','labcorp'].includes(id),kit=['galleri','wyndly'].includes(id);
 const guideTitle=calc?'Calculator':kit?'Testing guide':'Lab guide';
 const pickupTitle=id==='cpmc'?'Drop-off info':id==='stanford'?'Courier info':'Pickup info';
 const logo='<span class="calc2-view-logo" aria-hidden="true">'+(calc?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 3h2m4 0h2"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v14h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4zM12 6v14"/></svg>')+'</span>';
 const truck='<span class="calc2-view-logo calc2-view-truck"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h12v12H3zM15 9h4l3 4v4h-7M3 17h1m5 0h7m5 0h1"/><circle cx="6.5" cy="18" r="2"/><circle cx="18.5" cy="18" r="2"/></svg></span>';
 const entry=(view,title,subtitle,art)=>'<button type="button" class="calc2-view-choice'+(view==='pickup'?' is-pickup':'')+(active===view?' is-selected':'')+'" data-go="calculators" data-target-tab="'+E(id+(view==='pickup'?'/pickup':''))+'"'+(active===view?' aria-current="page"':'')+'>'+art+'<span class="calc2-view-copy"><strong>'+E(title)+'</strong><small>'+E(subtitle)+'</small></span>'+(view==='pickup'?'<span class="calc2-view-pickup-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></span>':'')+'</button>';
 return '<nav class="calc2-view-selector" aria-label="'+E(label)+' reference sections">'+entry('guide',guideTitle,calc?'Test lookup & collection':kit?'Collection & testing':'Testing & collection',logo)+entry('pickup',pickupTitle,id==='galleri'?'FedEx scheduling':id==='wyndly'?'USPS scheduling':id==='cpmc'?'Routine & STAT destinations':'Courier & clinic details',truck)+'</nav>';
}
/* Shared panel shell across Quest, Cedars, Labcorp, HealthTrackRx and PathMD. */
function panel(calculators,logo){
 const id=selectedLab(),item=labData[id],{market:m}=current();
 const molecular=id==="htrx"||id==="pathmd";
 const calc=(calculators||[]).find(v=>v.accent===id);
 if(id==="pathmd")window.LAB_PATHMD_REFERENCE?.setLocation?.(m.id,null);
 const pathmdContent=id==="pathmd"?window.LAB_PATHMD_REFERENCE?.render()||"":"";
 const htrxContent=id==="htrx"?htrxReference():"";
 const cedarsContent=id==="cedars"&&(!m.id||m.id==="socal")?window.LAB_CEDARS_DIRECTORY?.render()||"":"";
 const action=molecular?
  '<button type="button" class="calc2-primary-action" data-calc2-open-menu="'+id+'">Open '+E(names[id])+' test menu <span aria-hidden="true">↓</span></button>':
  id==="cedars"?"":
  calc?'<a class="calc2-primary-action" target="_blank" rel="noopener noreferrer" href="'+E(calc.url)+'">Open '+E(item.title)+' <span aria-hidden="true">↗</span></a>':'';
 const extra=id==="cedars"?
  (calc?'<a class="calc2-secondary-action" target="_blank" rel="noopener noreferrer" href="'+E(calc.url)+'">Full Cedars guide <span aria-hidden="true">↗</span></a>':'')+
  '<button type="button" class="calc2-secondary-action" data-go="lab-container-gallery" data-target-tab="cedars-urine">Container gallery <span aria-hidden="true">›</span></button>':
  (calc?.extra?'<a class="calc2-secondary-action" href="'+E(calc.extra)+'" target="_blank" rel="noopener noreferrer">Container guide <span aria-hidden="true">↗</span></a>':'');
 const visual=id==="cedars"?'<span class="calc2-panel-icon cedars-brand-icon"><img src="assets/lab-logos/cedars.png" alt=""></span>':molecular?'<span class="calc2-panel-icon molecular" aria-hidden="true"><svg viewBox="0 0 48 48" width="31" height="31" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 7l24 17-24 17M36 7L12 24l24 17M13 15h22M13 24h22M13 33h22"/><circle cx="12" cy="7" r="3" fill="#fff"/><circle cx="36" cy="7" r="3" fill="#fff"/><circle cx="12" cy="41" r="3" fill="#fff"/><circle cx="36" cy="41" r="3" fill="#fff"/></svg></span>':
  '<span class="calc2-panel-icon calc2-vendor-logo"><img src="assets/lab-logos/'+E(id)+'.png" alt="" onerror="this.hidden=true"></span>';
 const cedarsPayerNote=id==="cedars"?
  '<aside class="calc2-cedars-payer-note" aria-label="Cedars insurance eligibility"><strong>Insurance eligibility</strong><span>Cedars does not accept uninsured patients or patients with HMO insurance.</span></aside>':"";
 const quickSteps='<section class="calc2-panel-steps" aria-label="Quick start for '+E(names[id])+'">'+
  '<div class="calc2-panel-steps-heading"><h4>Before specimen collection</h4><span>3 checkpoints</span></div>'+
  '<div class="calc2-step-grid">'+item.steps.map((step,i)=>
   '<div class="calc2-step"><span class="calc2-step-number">'+String(i+1).padStart(2,"0")+'</span>'+
   '<div><strong>'+E(step[0])+'</strong><p>'+E(step[1])+'</p></div></div>').join("")+
  '</div></section>';
 return '<section id="calc2-lab-panel" role="tabpanel" aria-labelledby="calc2-tab-'+id+'" tabindex="0" class="calc2-panel calc2-panel-'+id+'">'+
  (molecular?'<div class="calc2-panel-top"><span>'+E(item.kind)+'</span><span class="calc2-selected-site">'+E(m.short)+'</span></div><div class="calc2-panel-intro"><div class="calc2-panel-hero">'+visual+'<div><span class="calc2-panel-tag">'+E(item.tag)+'</span><h3>'+E(item.title)+'</h3><p>'+E(item.desc)+'</p></div></div><div class="calc2-panel-actions">'+action+extra+'</div></div>':
  '<div class="calc2-panel-intro calc2-panel-intro-compact"><div><h2>'+ (id==='cedars'?'Test &amp; collection reference':'Collection calculator')+'</h2><p>'+E(item.desc)+'</p></div><div class="calc2-panel-actions calc2-lab-action-pair">'+action+extra+'</div></div>')+
  cedarsPayerNote+(id==='cedars'?'<details class="cedars-checkpoints"><summary><span>Before specimen collection</span><span class="lab-shared-chevron" aria-hidden="true"></span></summary>'+quickSteps+'</details>'+cedarsContent:(pathmdContent||htrxContent||quickSteps))+
  (molecular?'<p class="calc2-panel-footnote">'+(
    'Before collection or dispatch, verify this clinic is activated and confirm approved panels, collection devices and transport arrangements.')+'</p>':'')+
  '</section>';
}
/* Group related sendout and patient resources in one continuation section. */
function nextActions(){
 const id=selectedLab(),molecular=!isCalculator(),cedars=id==='cedars';
 const icon=(type)=>type==='document'?'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 11h6M9 15h6"/></svg>';
 const resource=(title,desc,type,go,tab,primary=false)=>'<button type="button" class="calc2-next-resource'+(primary?' is-primary':'')+'" data-go="'+E(go)+'"'+(tab?' data-target-tab="'+E(tab)+'"':'')+'><span class="calc2-next-resource-icon">'+icon(type)+'</span><span class="calc2-next-resource-copy"><strong>'+E(title)+'</strong><small>'+E(desc)+'</small></span><span class="lab-shared-chevron" aria-hidden="true"></span></button>';
 return '<section class="calc2-next-area calc2-resource-section" aria-label="Sendout resources"><header class="calc2-next-copy"><h3>Sendout resources</h3></header><div class="calc2-next-resource-grid">'+
  resource('Sendout Log','Record specimen handoff and pickup details.','log','sendout-log','',true)+
  (molecular||cedars?'':resource('Order & upload workflow','Athena ordering and document upload.','document','orders','in-house'))+
  (['quest','labcorp','cedars','pathmd'].includes(id)?resource('Take-home specimen collection','Patient handouts and specimen return instructions.','document','sendout','labs/'+id):'')+
 '</div></section>';
}
function updatePage(focus=""){
 document.dispatchEvent(new CustomEvent('lc-calculators-change'));
 const counter=document.getElementById('calc2-nav-count');
 if(counter)counter.textContent=String(count());
 if(focus==="tab")document.querySelector('.calc2-tab.is-selected')?.focus({preventScroll:true});
}
document.addEventListener('click',event=>{
 const btn=event.target.closest('#calc2-site-selector [data-calc2-market]');
 if(btn){
  const next=btn.dataset.calc2Market;
  if(markets.some(m=>m.id===next)&&next!==activeMarket){activeMarket=next;updatePage();}
  return;
 }
 const tab=event.target.closest('[data-calc2-lab]');
 if(tab){
  const id=tab.dataset.calc2Lab;
  if(availableLabs().includes(id)){const changed=id!==selectedLab()||!explicitlyChosenLabs.has(activeMarket)||Boolean(document.querySelector('.calc2-pickup-page'));selectLab(id);if(changed)updatePage("tab");}
  return;
 }
 const menuButton=event.target.closest('[data-calc2-open-menu]');
 if(menuButton){
  if(menuButton.dataset.calc2OpenMenu==="pathmd")window.LAB_PATHMD_REFERENCE?.openMenu?.();
  else if(menuButton.dataset.calc2OpenMenu==="htrx")document.getElementById("calc2-htrx-menu")?.scrollIntoView({behavior:"smooth",block:"start"});
   else if(menuButton.dataset.calc2OpenMenu==="cedars")window.LAB_CEDARS_DIRECTORY?.open?.();
  return;
 }
 const pick=event.target.closest('[data-calc2-pick-molecular]');
 if(pick){
  const lab=pick.dataset.calc2PickMolecular;
  const term=pick.dataset.calc2PickTarget||molecularQuery;
  if(availableLabs().includes(lab)){
   rememberedLab[activeMarket]=lab;
   if(lab==="htrx")htrxQuery=term;
   else window.LAB_PATHMD_REFERENCE?.searchForPathogen?.(term);
   updatePage("tab");
   const target=document.getElementById(lab==="htrx"?"calc2-htrx-menu":"pmd-test-search");
   target?.scrollIntoView?.({behavior:"smooth",block:"center"});
  }
  return;
 }
 const sendout=event.target.closest('[data-calc2-sendout]');
 if(sendout){
  const {market:m}=current();
  const selection=window.LAB_SENDOUT_MARKETS?.getSelection?.();
  window.LAB_SENDOUT_MARKETS?.select?.(m.id,selection?.market===m.id?selection.site:null,sendout.dataset.calc2Sendout);
  location.hash='#sendout';
  return;
 }
});
document.addEventListener("input",event=>{
 if(!event.target?.matches?.("[data-calc2-molecular-search]"))return;
 molecularQuery=event.target.value;
 const results=document.getElementById("calc2-finder-results");
 if(results)results.innerHTML=finderResults();
});
document.addEventListener("input",event=>{
 if(!event.target?.matches?.("[data-calc2-htrx-search]"))return;
 htrxQuery=event.target.value;
 const needle=normHTRX(htrxQuery.trim());
 const root=document.getElementById("calc2-htrx-menu");
 if(!root)return;
 const input=event.target, start=input.selectionStart, end=input.selectionEnd;
 const html=htrxMenu();
 root.outerHTML=html;
 const next=document.getElementById("calc2-htrx-search");
 if(next){
  next.focus({preventScroll:true});
  try{next.setSelectionRange(start,end)}catch(e){}
 }
});
document.addEventListener('keydown',event=>{
 const tab=event.target.closest('.calc2-tab');
 if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
  event.preventDefault();
  const options=availableLabs(),i=options.indexOf(tab.dataset.calc2Lab);
  const id=event.key==='ArrowRight'?options[(i+1)%options.length]:
   event.key==='ArrowLeft'?options[(i-1+options.length)%options.length]:
   event.key==='Home'?options[0]:options[options.length-1];
  rememberedLab[activeMarket]=id;updatePage("tab");
  return;
 }
});
document.addEventListener('labcentral:marketchange',event=>{
 const next=event.detail?.market;if(next===null||markets.some(m=>m.id===next)){const previous=selectedLab();activeMarket=next;if(availableLabs().includes(previous))rememberedLab[activeMarket]=previous;}
});

/* Function-specific instructions for the two collection calculators. */
const functionGuides=[
 {id:"start",tab:"Quick start",title:"Build a collection plan",intro:"Start here for a routine sendout.",steps:[
 ["Choose the receiving lab","Select your receiving laboratory above, then open its calculator. Confirm the lab and exact ordered test codes before starting."],
 ["Find and add tests","Use Find Tests to enter the ordered names or codes. Review the matches and add the correct tests."],
 ["Check the collection plan","Review the cart, tube quantities, collection alerts, processing and transport requirements."],
 ["Finalize the order","Verify STAT routing and regional turnaround time when relevant. Print or save the flowsheet, then follow your clinic’s sendout process."]],tip:"The calculator helps plan collection. It does not place orders in Athena or replace the official lab directory."},
 {id:"find",tab:"Find tests",title:"Search and add ordered tests",intro:"Use Add Tests for a requisition or Browse tests for individual searches.",steps:[
 ["Enter the orders","In Find Tests, type or paste one test code or name per line. Shorthand and common misspellings are supported; select autocomplete suggestions to confirm the intended test."],
 ["Review matches","Select Review matches to preview results without adding them. Verify the exact code, name, panel and specimen. An exact match badge identifies the search match, not clinical appropriateness."],
 ["Add tests","Select Add best matches or add individual results. Resolve ambiguous matches individually; review unmatched or restricted entries. A green cart animation confirms a successful addition."],
 ["Browse and filter","Search by name, code or category. Filter by clinical category, specimen, temperature, transport container, fasting, pediatric tests or centrifugation. Select Clear filters if a filter hides the requested test. Select Show more tests to expand the result list."],
 ["Check the directory","Open the test’s directory link and check specimen type, container, preferred and minimum volume, processing, stability and transport temperature."]],tip:"Red suggestions indicate Do Not Perform entries; they are visible for identification but cannot be added. Search results are not authorization to order a test."},
 {id:"convert",tab:"Convert tests",title:"Compare Quest and LabCorp test codes",intro:"Use Convert Tests when the order comes from the other laboratory.",steps:[
 ["Choose the destination","Open the calculator for the receiving lab and switch from Find Tests to Convert Tests. The input is the other laboratory; output is the current receiving laboratory."],
 ["Enter source tests","Enter codes or names one per line and use autocomplete to resolve exact source entries. Review the suggested destination codes."],
 ["Verify every candidate","Check the official directories for analytes, panel composition, methodology where relevant, specimen and clinical intent. Use Browse matches to compare either direction and filter possible, related or unmatched records."],
 ["Resolve incomplete results","Review alternate candidates where offered. No match means no verified candidate was identified. Manually entered text is not a verified match; confirm independently before using it."],
 ["Copy or add","Copy destination codes when needed, or use the add-to-cart control for eligible destination tests. Return to Find Tests and review the cart."]],tip:"Candidate matches are not verified clinical equivalents. Do not substitute tests without confirming the order and appropriate receiving-lab requirements."},
 {id:"cart",tab:"Cart",title:"Manage selected tests",intro:"The Collection summary is your working cart.",steps:[
 ["Open the cart","Review selected tests and the count. On mobile, use View cart to jump to the summary."],
 ["Review details","Select Show details for individual requirements and directory links. Check for missing tests, duplicates, alerts and STAT markings."],
 ["Change the order","Remove incorrect tests individually. Add a missing test only if it is permitted and verified. Recheck the collection plan after every change."],
 ["Clear the cart","Select Clear all, then confirm. Cancel to keep your selections. The empty cart animates after confirmation; a refresh restores saved selections without replaying the add animation."]],tip:"The cart is saved in the browser. Clear it before starting an unrelated patient’s collection plan; do not enter patient identifiers in the calculator."},
 {id:"collection",tab:"Collect & process",title:"Understand the collection and processing plan",intro:"Use the calculated quantities as a planning aid and verify test-specific requirements.",steps:[
 ["Choose available tubes","Set Gold / SST (5 mL) or Tiger SST (7.5 mL) to match actual stock. For Quest urine culture, choose Gray Top or UriSponge only when the receiving lab permits that device."],
 ["Review what to collect","Check specimen type, original collection container, tube counts, volume and order of draw. Compatible specimens may be pooled by the calculator; dedicated specimens and special requirements must remain separate."],
 ["Check alerts","Read fasting, light protection, trace metal, pediatric, special handling and other collection alerts. Confirm additives, fill requirements and minimum volumes; do not rely on cap color alone."],
 ["Process specimens","Review centrifugation, separation, transfer and temperature instructions. Only separate or transfer when the specific test requires it. Do not centrifuge whole blood merely because it needs transfer."],
 ["Review what to submit","Check the final transport containers, quantities, labeling, stability and any special requirements. Use the container reference to identify unfamiliar tubes or kits."]],tip:"If requirements conflict or a volume is unclear, verify with the receiving lab before collection. Do not override a dedicated tube or special handling instruction just to reduce tube counts."},
 {id:"stat",tab:"STAT",title:"Check STAT availability and routing",intro:"STAT eligibility depends on the exact test and receiving laboratory.",steps:[
 ["Select receiving location","Choose the actual STAT receiving lab in Quest or the receiving area in LabCorp. Unverified locations do not establish STAT eligibility."],
 ["Check available tests","Open Show STAT tests (Quest) or STAT routing info (LabCorp). Search for the exact code and confirm local availability and courier arrangements."],
 ["Set priority","Add eligible tests from the STAT menu or use the STAT control in the cart. Confirm the prompt and review any default STAT markings against the order."],
 ["Separate the shipment","Verify that STAT specimens are separated from routine specimens in the collection and transport plan. Follow the clinic’s urgent handoff and notification process."]],tip:"A STAT marking is not a guarantee of turnaround time or acceptance. Confirm the receiving location can perform the requested test STAT."},
 {id:"tat",tab:"TAT & setup",title:"Check turnaround time and test setup",intro:"Use regional directory estimates to plan follow-up.",steps:[
 ["Open the turnaround section","In the Collection summary, expand View TAT & Test Set Up."],
 ["Choose the region","Select the relevant region or general directory option. Check the estimate and setup schedule for each selected test where available."],
 ["Interpret the estimate","Turnaround is based on the receiving laboratory’s published information, generally from receipt at the laboratory. Transport, weekends, holidays and testing schedules can affect actual result timing."],
 ["Verify missing information","If a test has no estimate or setup schedule, consult the official directory or contact the receiving laboratory."]],tip:"Do not promise a specific result time based solely on the calculator. STAT routing is a separate check."},
 {id:"missing",tab:"Missing / restricted",title:"Handle tests that cannot be found or added",intro:"Do not bypass restrictions by creating a manual record.",steps:[
 ["Check the exact code","Search by test code, full name and alternate spelling. Open Do Not Perform to see restricted tests; red matches may appear in autocomplete."],
 ["Verify the official directory","Confirm whether the test is supported by the clinic and receiving lab. If a test is restricted, blocked or requires review, contact the lab supervisor before proceeding."],
 ["Request a permanent addition","Send the receiving lab, exact test name, code and official directory information to the lab supervisor."],
 ["Add a missing test if authorized","Use Add a missing test for an appropriate verified test. Enter the exact code, name, initials, specimen, draw and submission containers, volumes, quantities, processing, temperature and applicable handling notes. Use additional container requirements for multi-specimen tests when needed."],
 ["Review manual entries","Check the saved entry and cart output. Manual records are browser-local, not a shared catalog update. Clear manual entries removes browser-added records, not packaged tests."]],tip:"A missing or unmatched test is not evidence that it is safe to collect. Never use a manual entry to circumvent a Do Not Perform restriction."},
 {id:"sendout",tab:"Print & send",title:"Finalize the LAB FLOWSHEET",intro:"Review the complete collection and shipping plan before handing off specimens.",steps:[
 ["Check transport bags","Confirm the receiving lab, room-temperature, refrigerated and frozen groups. Separate STAT and routine shipments and check special transport instructions."],
 ["Review the complete printout","Select Print and review test codes and names, collection containers, processing, submission containers, bag totals, alerts and TAT where available. Ensure the printout matches the actual order and specimens."],
 ["Save or print","Use the print dialog to print or Save as PDF. Download spreadsheet is available for a spreadsheet copy of the summary; it does not replace the required flowsheet."],
 ["Upload and hand off","Upload the PDF to Athena as a Clinical Document labeled LAB FLOWSHEET. For color printing from Athena, open View Original Image first. Follow local requisition, labeling, packaging, pickup and Sendout Log instructions."]],tip:"Use the final reviewed flowsheet for collection and handoff. Follow your clinic’s actual ordering and documentation workflow."}
];
// Schematic calculator previews, not screenshots. Each step has a distinct focus.
const functionArtKeys={
 start:["lab","find","plan","finalize"],find:["enter","review","add","filter","directory"],
 convert:["convert","source","verify","unmatched","copy"],cart:["cart","details","change","clear"],
 collection:["stock","draw","alerts","process","submit"],stat:["location","statmenu","priority","separate"],
 tat:["tat","region","estimate","unknown"],missing:["restricted","official","request","manual","saved"],
 sendout:["bags","flowsheet","print","upload"]
};
function functionStepArt(topic,index,lab){
 const key=functionArtKeys[topic]?.[index],blue=lab==="labcorp",accent=blue?"#27658c":"#426c38",soft=blue?"#e3f0f9":"#e7f2e2",ink="#39576a",line="#adc0ca";
 const rect=(x,y,w,h,fill="#fff",stroke=line,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.1"/>';
 const txt=(x,y,t,size=8,color=ink,weight=650,anchor="start")=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'" text-anchor="'+anchor+'" font-family="Arial,sans-serif">'+E(t)+'</text>';
 const path=(d,color=line,w=1.4)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const check=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+soft+'"/>'+path('M'+(x-3)+' '+y+'l2 2 4-5',accent,1.6);
 const cross=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="#f8e9e8"/>'+path('M'+(x-2.5)+' '+(y-2.5)+'l5 5m0-5-5 5','#b45e58',1.6);
 const button=(x,y,w,t,active=true)=>rect(x,y,w,15,active?accent:"#fff",active?accent:line,3)+txt(x+w/2,y+10.4,t,7,active?"#fff":ink,700,"middle");
 const screen=(title,inside)=>rect(9,8,142,84,"#fff",line,6)+rect(9,8,142,17,"#eaf0f4",line,5)+txt(17,19,title,8.4)+inside;
 const row=(y,t,right="",ok=false)=>rect(16,y,128,14,ok?soft:"#f7fafb",ok?"#c4d8c0":"#e1e9ed",3)+txt(21,y+9.8,t,7.5)+ (right?txt(139,y+9.8,right,7,ok?accent:ink,700,"end"):"");
 const field=(x,y,w,t)=>rect(x,y,w,15,"#fff",line,3)+txt(x+5,y+10.3,t,7.5);
 const arrow=(x,y)=>path('M'+x+' '+y+'h18m-5-4 5 4-5 4',accent,1.6);
 const doc=(x,y,w=47,h=65,label="")=>rect(x,y,w,h,"#fff",line,4)+txt(x+w/2,y+11,label,7,ink,700,"middle")+[19,27,35,43,51].filter(n=>n<h-5).map((n,i)=>path('M'+(x+7)+' '+(y+n)+'h'+(w-14-i%2*6),line,1.4)).join("");
 const tube=(x,y,cap)=>rect(x,y+9,13,37,"#fff",line,5)+rect(x-1,y,15,11,cap,cap,3)+rect(x+2,y+25,9,12,"#e6edf1","#d7e2e9",2);
 const bag=(x,y,caption,color)=>rect(x,y,38,51,color,line,5)+path('M'+(x+4)+' '+(y+7)+'h30',line,1.5)+rect(x+14,y+14,10,24,"#fff",line,3)+txt(x+19,y+46,caption,7,ink,700,"middle");
 const lens=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="none" stroke="'+accent+'" stroke-width="2"/>'+path('M'+(x+5)+' '+(y+5)+'l6 6',accent,2);
 const labName=blue?"LabCorp":"Quest",other=blue?"Quest":"LabCorp";
 const statLabel=blue?"STAT routing info":"Show STAT tests";
 let a="";
 switch(key){
 case "lab":a=screen("Receiving laboratory",button(17,31,62,"Quest",!blue)+button(82,31,61,"LabCorp",blue)+rect(17,52,126,30,soft,line)+txt(23,64,labName+" calculator",9,accent)+button(74,66,64,"Open calculator"));break;
 case "find":a=screen("Find Tests",field(17,31,126,"Test name or code")+row(50,"CBC","")+button(57,69,86,"Review matches"));break;
 case "plan":a=screen("Collection summary",tube(23,33,"#cfa84e")+tube(45,33,"#a794c8")+tube(67,33,"#8baf9c")+txt(95,45,"Tubes",8)+txt(95,59,"Alerts",8)+check(135,56)+txt(95,73,"Transport",8));break;
 case "finalize":a=doc(20,17,55,68,"LAB FLOWSHEET")+arrow(80,51)+rect(103,30,40,42,soft,line,6)+txt(123,44,"Print",9,accent,700,"middle")+check(123,57);break;
 case "enter":a=screen("Find Tests",rect(17,31,126,35)+txt(23,42,"CBC",8)+txt(23,53,"CMP",8)+txt(23,63,"TSH",8)+button(57,71,86,"Review matches"));break;
 case "review":a=screen("Review matches",row(31,"CBC","Exact match",true)+row(48,"CMP","Exact match",true)+row(65,"TSH","Review"));break;
 case "add":a=screen("Find Tests",row(31,"CBC","✓",true)+row(48,"CMP","✓",true)+button(17,70,82,"Add best matches")+rect(108,67,35,19,soft,line)+txt(125,79,"Cart +2",7,accent,700,"middle"));break;
 case "filter":a=screen("Browse tests",field(17,31,126,"Search tests")+button(17,51,62,"Specimen",false)+button(82,51,61,"Temperature",false)+button(17,69,62,"Category",false)+button(82,69,61,"Clear filters",false));break;
 case "directory":a=doc(20,15,58,70,labName+" directory")+lens(99,46)+path("M112 69h24m-6-5 6 5-6 5",accent,1.8);break;
 case "convert":a=screen("Convert Tests",rect(17,35,49,30)+txt(41,47,other,8,ink,700,"middle")+txt(41,58,"Source",7,ink,500,"middle")+arrow(70,50)+rect(94,35,49,30,soft,line)+txt(118,47,labName,8,accent,700,"middle")+txt(118,58,"Destination",6.7,ink,500,"middle"));break;
 case "source":a=screen("Convert Tests",field(17,32,126,"Enter source code or name")+row(51,"Source test","Candidate")+button(17,71,126,"Review matches",false));break;
 case "verify":a=doc(16,18,55,65,other)+doc(89,18,55,65,labName)+lens(80,54);break;
 case "unmatched":a=screen("Conversion results",row(31,"Possible match","Review")+row(49,"No match","")+cross(136,56)+txt(19,80,"Verify independently",8,"#a06443"));break;
 case "copy":a=screen("Destination tests",row(31,"Matched code","✓",true)+button(17,52,61,"Copy codes",false)+button(82,52,61,"Add to cart")+txt(17,80,"Find Tests → Cart",8));break;
 case "cart":a=screen("Collection summary",row(31,"Selected tests","3")+row(48,"CBC","")+row(65,"CMP","")+check(137,79));break;
 case "details":a=screen("Collection summary",button(17,30,126,"Show details",false)+row(49,"Specimen","")+row(66,"Container",""));break;
 case "change":a=screen("Collection summary",row(31,"CBC","")+cross(135,38)+row(48,"CMP","")+button(17,69,126,"+ Add a missing test",false));break;
 case "clear":a=screen("Collection summary",rect(24,30,112,52)+txt(80,43,"Clear all?",10,ink,700,"middle")+button(32,58,45,"Cancel",false)+button(81,58,47,"Confirm"));break;
 case "stock":a=tube(28,24,"#d6b350")+tube(95,24,"#d7a94e")+path("M95 26h15m-15 5h15","#b45047",2)+txt(35,83,"Gold 5 mL",8,ink,700,"middle")+txt(102,83,"Tiger 7.5 mL",8,ink,700,"middle");break;
 case "draw":a=tube(21,20,"#d6b350")+tube(46,20,"#99b9a0")+tube(71,20,"#aa94c8")+tube(96,20,"#92b9da")+txt(20,80,"Collection containers",8)+check(135,81);break;
 case "alerts":a=screen("Collection alerts",row(31,"Fasting","")+row(48,"Protect from light","")+row(65,"Special handling","")+txt(139,80,"!",9,"#b07832"));break;
 case "process":a=rect(16,27,57,50,"#e8eff4",line,7)+'<ellipse cx="44.5" cy="39" rx="19" ry="9" fill="#fff" stroke="'+line+'"/>'+path("M34 39h21m-10-5v10",accent)+arrow(79,51)+tube(108,27,"#d6b350")+txt(45,90,"Process",7,ink,700,"middle")+txt(115,90,"Transfer",7,ink,700,"middle");break;
 case "submit":a=bag(17,21,"RT","#f1eee5")+bag(61,21,"COLD","#e4f1fa")+bag(105,21,"FROZEN","#e8e9fa")+txt(80,86,"Final transport containers",8,ink,700,"middle");break;
 case "location":a=screen("STAT receiving location",field(17,32,126,"Choose receiving location")+row(52,"Receiving lab","")+check(135,59)+txt(20,80,"Confirm availability",8));break;
 case "statmenu":a=screen("STAT",button(17,31,126,statLabel,false)+field(17,51,126,"Search exact test code")+row(70,"Test","Verify"));break;
 case "priority":a=screen("Collection summary",row(31,"Selected test","")+rect(94,34,42,9,"#f7e4e1","#dcb8b2",4)+txt(115,40.8,"STAT",6.5,"#a14f47",700,"middle")+txt(22,60,"Confirm priority",8)+button(91,69,52,"Confirm"));break;
 case "separate":a=bag(28,19,"STAT","#f7e7e4")+bag(94,19,"ROUTINE","#e7f1f6")+path("M80 19v55",line,1.4)+txt(80,88,"Separate handoff",8,ink,700,"middle");break;
 case "tat":a=screen("Collection summary",button(17,31,126,"View TAT & Test Set Up",false)+row(51,"Turnaround time","")+row(68,"Test setup",""));break;
 case "region":a=screen("TAT & Test Set Up",field(17,31,126,"Choose region")+row(50,"Estimate","")+row(67,"Setup schedule",""));break;
 case "estimate":a='<circle cx="46" cy="48" r="25" fill="#fff" stroke="'+line+'" stroke-width="2"/>'+path("M46 31v17l11 7",accent,2)+doc(88,18,53,65,"Schedule")+txt(46,86,"Estimate",8,ink,700,"middle");break;
 case "unknown":a=screen("TAT & Test Set Up",row(31,"Selected test","")+row(48,"Estimate","—")+row(65,"Setup","—")+lens(134,80));break;
 case "restricted":a=screen("Do Not Perform",field(17,31,126,"Search exact code")+rect(17,51,126,20,"#f9ebea","#e9c2bf")+txt(24,64,"Restricted test",8,"#a14f47")+cross(135,61));break;
 case "official":a=doc(22,15,59,70,"Official directory")+rect(94,31,48,35,soft,line)+txt(118,44,"Verify",8,accent,700,"middle")+check(118,56);break;
 case "request":a=rect(17,19,126,64,"#fff",line,6)+path("M18 22l62 36 62-36",line,1.5)+doc(51,11,57,50,"Test details")+txt(80,75,"Lab supervisor",8,ink,700,"middle");break;
 case "manual":a=screen("Add a missing test",field(17,30,60,"Code")+field(81,30,62,"Name")+field(17,48,126,"Specimen / containers")+field(17,66,60,"Volume")+button(81,66,62,"Save"));break;
 case "saved":a=screen("Manual entries",row(31,"Saved entry","")+row(48,"Container","")+row(65,"Cart output","")+check(136,72));break;
 case "bags":a=bag(17,20,"RT","#f1eee5")+bag(61,20,"COLD","#e4f1fa")+bag(105,20,"FROZEN","#e8e9fa")+check(137,83);break;
 case "flowsheet":a=doc(39,11,80,78,"LAB FLOWSHEET")+rect(47,56,64,11,soft,"#c8dbca",2)+txt(50,64,"Collection / transport",6.8,accent)+check(129,75);break;
 case "print":a=rect(20,34,60,34,"#e5edf1",line,5)+doc(32,15,36,36,"")+rect(30,56,40,25,"#fff",line,2)+arrow(88,50)+doc(111,25,34,50,"PDF");break;
 case "upload":a=doc(13,22,48,59,"LAB FLOWSHEET")+arrow(66,50)+rect(90,22,60,59,"#fff",line,6)+txt(120,35,"ATHENA",9,ink,700,"middle")+txt(120,49,"Clinical",7,ink,600,"middle")+txt(120,59,"Document",7,ink,600,"middle")+check(120,71);break;
 }
 return '<span class="calc-fn-step-art" data-calc-fn-art="'+E(key)+'" aria-hidden="true"><svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg" focusable="false"><rect width="160" height="100" rx="10" fill="#f2f6f8"/>'+a+'</svg></span>';
}
function functionPanelContent(item,lab){
 return '<div class="calc-fn-intro"><h3>'+E(item.title)+'</h3><p>'+E(item.intro)+'</p></div>'+
 '<ol class="calc-fn-steps">'+item.steps.map((s,i)=>'<li><span class="calc-fn-step-no" aria-hidden="true">'+String(i+1).padStart(2,"0")+'</span>'+functionStepArt(item.id,i,lab)+'<div class="calc-fn-step-copy"><h4>'+E(s[0])+'</h4><p>'+E(s[1])+'</p></div></li>').join("")+'</ol>'+
 '<aside class="calc-fn-tip"><strong>Keep in mind</strong><p>'+E(item.tip)+'</p></aside>';
}
function functionGuide(){
 const lab=selectedLab();if(!["quest","labcorp"].includes(lab))return "";
 return '<section class="calc-fn-guide" aria-labelledby="calculator-usage-heading" data-calc-fn-lab="'+E(lab)+'">'+
 '<header class="calc-fn-heading"><div><span class="calc-guide-eyebrow">LAB CALCULATOR · USER GUIDE</span><h2 id="calculator-usage-heading">How to use the '+E(names[lab])+' calculator</h2><p>Review the complete guide or jump to a topic using the sidebar.</p></div><span class="calc-fn-count">'+functionGuides.length+' topics</span></header>'+
 '<div class="calc-fn-topic-list">'+functionGuides.map(item=>'<section class="calc-fn-topic" data-calc-fn-topic="'+E(item.id)+'" aria-label="'+E(item.tab)+'">'+functionPanelContent(item,lab)+'</section>').join('')+'</div></section>';
}
window.LAB_CALCULATORS_GUIDE={pickupAction,viewSelector,functionTopicsForPrint:()=>["quest","labcorp"].includes(selectedLab())?functionGuides:[],selector,tabs,functionGuide,molecularFinder,searchSendouts:molecularMatches,selectSendoutSearchResult,scrollToSearchResult,panel,nextActions,isCalculator,selectedLab,selectLab,allows,market,count};
})();