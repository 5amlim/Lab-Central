/* PathMD reference, sourced from the uploaded November 2026 vendor documents.
 * Test menu: Sollis Health Menu (2 pages), December 9, 2026; Athena order sets supplied separately.
 * Operations: PathMD Portal, Paper Requisition, Shipping & Results Quick Guide.
 * Rates: 2026 Patient Cash Pay Fee Schedule. Site validation is still required.
 */
(function(){
"use strict";
const e=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const items=s=>s.split("|").map(x=>x.trim()).filter(Boolean);
const respCore=items("Adenovirus|Coronavirus 229E|Coronavirus HKU1|Coronavirus NL63|Coronavirus OC43|Enterovirus|Human metapneumovirus A|Human metapneumovirus B|Influenza A|Influenza B|Parainfluenza 1|Parainfluenza 2|Parainfluenza 3|Parainfluenza 4|Rhinovirus|RSV|SARS-CoV-2 (COVID-19)");
const respExtended=items("Adenovirus|Bocavirus|Coronavirus 229E|Coronavirus HKU1|Coronavirus NL63|Coronavirus OC43|Epstein-Barr virus (EBV, mononucleosis)|Enterovirus|Human metapneumovirus A|Human metapneumovirus B|Influenza A|Influenza B|Parainfluenza 1|Parainfluenza 2|Parainfluenza 3|Parainfluenza 4|Rhinovirus|RSV|SARS-CoV-2 (COVID-19)");
const giBacteria=items("Clostridioides difficile tcdA|Clostridioides difficile tcdB|Campylobacter spp.|Escherichia coli EIEC|Escherichia coli ETEC|Escherichia coli STEC|Salmonella spp.|Vibrio spp.|Yersinia enterocolitica");
const giViruses=items("Adenovirus F40/F41|Astrovirus|Norovirus GI/GII|Rotavirus A");
const abxBacteria=items("Acinetobacter baumannii|Chlamydia trachomatis|Citrobacter freundii|Enterobacter cloacae|Enterococcus faecium/faecalis|Escherichia coli|Klebsiella aerogenes|Klebsiella oxytoca|Klebsiella pneumoniae|Morganella morganii|Mycoplasma genitalium|Neisseria gonorrhoeae|Proteus mirabilis|Proteus vulgaris|Pseudomonas aeruginosa|Serratia marcescens|Staphylococcus aureus|Staphylococcus saprophyticus|Streptococcus agalactiae");
const abxFungi=items("Candida albicans|Candida dubliniensis/lusitaniae/tropicalis (group)|Candida glabrata|Candida krusei|Candida parapsilosis");
const abxMarkers=items("Beta lactamase ampC|Beta lactamase CTX-M group 1|Beta lactamase CTX-M group 2|Beta lactamase SHV|Beta lactamase TEM|Carbapenem OXA-48|Carbapenem blaNDM/blaKPC|Fluoroquinolone gyrA|Fluoroquinolone parC|Fluoroquinolone qnrA|Fluoroquinolone qnrB|Fosfomycin fosA|Methicillin mecA|Sulfonamide sul|Tetracycline tetM/tetB/tetO|Trimethoprim dfrA|Vancomycin vanA|Vancomycin vanB");
// Temporarily hide GI-16 from all active menus and searches; retain the vendor record.
const inactivePanelIds=new Set(["gi"]);
const panels=[
 {id:"resp-plus",icd10:["R05.1","J06.9"],order:"PCR PathMD - Respiratory Plus Panel",category:"Respiratory",name:"Respiratory Plus Panel",page:1,terms:"upper respiratory comprehensive respiratory plus",groups:{
  bacterial:items("Acinetobacter baumannii|Bordetella pertussis|Chlamydophila pneumoniae|Enterobacter cloacae|Haemophilus influenzae|Klebsiella aerogenes|Klebsiella pneumoniae|Legionella pneumophila|Moraxella catarrhalis|Mycoplasma pneumoniae|Proteus mirabilis|Pseudomonas aeruginosa|Staphylococcus aureus|Staphylococcus epidermidis|Streptococcus pneumoniae|Streptococcus pyogenes (Group A)"),
  viral:respExtended,resistance:items("Methicillin/Oxacillin mecA")}},


 {id:"strep-a",icd10:["J02.9","J02.8"],order:"PCR PathMD - Strep A Panel",category:"Respiratory",name:"Group A Strep (Streptococcus pyogenes) Panel",page:1,terms:"strep a group a GAS sore throat",groups:{
  bacterial:items("Streptococcus pyogenes (Group A)")}},
 {id:"peds-resp",icd10:["R05.1","J06.9"],order:"PCR PathMD - Pediatrics Respiratory Panel",category:"Respiratory",name:"Pediatrics Respiratory Panel",page:1,terms:"pediatric children paediatric",groups:{
  bacterial:items("Bordetella pertussis|Chlamydophila pneumoniae|Legionella pneumophila|Mycoplasma pneumoniae"),
  viral:items("Adenovirus|Coronavirus 229E|Coronavirus HKU1|Coronavirus NL63|Coronavirus OC43|Epstein-Barr virus (EBV, mononucleosis)|Enterovirus|Human metapneumovirus A|Human metapneumovirus B|Influenza A|Influenza B|Parainfluenza 1|Parainfluenza 2|Parainfluenza 3|Parainfluenza 4|Rhinovirus|RSV|SARS-CoV-2 (COVID-19)")}},
 {id:"resp-limited",icd10:["R05.1","J06.9"],order:"PCR PathMD - Limited Respiratory Panel",category:"Respiratory",name:"Limited Respiratory Panel",page:1,terms:"limited respiratory pharyngitis sore throat tonsillar tonsil swab oropharyngeal throat",groups:{
  bacterial:items("Bordetella pertussis|Chlamydophila pneumoniae|Mycoplasma pneumoniae|Streptococcus pneumoniae|Streptococcus pyogenes (Group A)"),viral:respCore}},
 {id:"gi",icd10:["R19.7","R10.84"],order:"PCR PathMD - Gastrointestinal Pathogen Panel (16)",category:"Gastrointestinal",name:"Gastrointestinal Pathogen Panel",page:1,terms:"GI stool diarrhea gastro stool test",groups:{
  bacterial:giBacteria,viral:giViruses,parasitic:items("Cryptosporidium spp.|Entamoeba histolytica|Giardia lamblia")}},
 {id:"gi-plus",icd10:["R19.7","R10.84"],order:"PCR PathMD - Gastrointestinal Plus Pathogen Panel (17 - with cyclospora)",category:"Gastrointestinal",name:"Gastrointestinal Plus Pathogen Panel",page:1,terms:"GI plus stool rectal swab cyclospora diarrhea",groups:{
  bacterial:giBacteria,viral:giViruses,parasitic:items("Cryptosporidium spp.|Cyclospora|Entamoeba histolytica|Giardia lamblia")}},
 {id:"wound",icd10:["L08.9","L08.89"],order:"PCR PathMD - Comprehensive Wound Panel",category:"Wound",name:"Comprehensive Wound Panel",page:2,terms:"wound wound panel resistance W63",groups:{
  bacterial:items("Acinetobacter baumannii|Citrobacter freundii / Citrobacter braakii|Coagulase-negative Staphylococcus species (CoNS)|Enterobacter cloacae|Enterococcus faecium / Enterococcus faecalis|Escherichia coli|Klebsiella aerogenes|Klebsiella oxytoca / Klebsiella michiganensis|Klebsiella pneumoniae|Morganella morganii|Proteus mirabilis|Proteus vulgaris|Providencia rettgeri / Providencia stuartii|Pseudomonas aeruginosa|Serratia marcescens|Staphylococcus aureus|Staphylococcus saprophyticus|Streptococcus agalactiae|Streptococcus pyogenes"),
  fungal:abxFungi,viral:items("Varicella Zoster Virus (VZV)"),
  resistance:items("Beta-Lactamase ampC|Beta-Lactamase CTX-M|Beta-Lactamase IMP|Beta-Lactamase KPC|Beta-Lactamase NDM|Beta-Lactamase OXA|Beta-Lactamase SHV|Beta-Lactamase TEM|Beta-Lactamase VIM|Fluoroquinolones qnrABS|Fosfomycin fosA|Macrolides ermABC|Macrolides mefA|Methicillin/Oxacillin mecA|Sulfonamides sul|Tetracycline tetA/B/M/S|Trimethoprim dfrA1/11/5/17|Vancomycin vanA|Vancomycin vanB")}},
 {id:"uti-standard",icd10:["N39.0","R30.0","R82.9"],order:"PCR PathMD - UTI Standard",category:"Urinary",name:"UTI Standard",page:2,terms:"SUTI standard urine urinary panel",groups:{
  bacterial:abxBacteria.filter(x=>!["Chlamydia trachomatis","Mycoplasma genitalium","Neisseria gonorrhoeae"].includes(x)),fungal:abxFungi,resistance:abxMarkers}},
 {id:"uti",icd10:["N39.0","R30.0","R82.9"],order:"PCR PathMD - Urinary Tract Pathogen Detection (UTI + STI)",category:"Urinary",name:"Urinary Tract Pathogen Detection (UTI + STI)",page:2,terms:"UTI urine urinary panel bladder",groups:{
  bacterial:abxBacteria,fungal:abxFungi,parasitic:items("Trichomonas vaginalis"),resistance:abxMarkers}},
 {id:"sti",icd10:["Z20.2","A64","Z11.3"],order:"PCR PathMD - STI Pathogen Detection Test",category:"Sexual health",name:"STI Pathogen Detection Test",page:2,terms:"sexually transmitted infection STD urine",groups:{
  bacterial:items("Chlamydia trachomatis|Haemophilus ducreyi|Mycoplasma genitalium|Mycoplasma hominis|Neisseria gonorrhoeae|Treponema pallidum|Ureaplasma urealyticum"),
  viral:items("Herpes simplex virus 1 (HSV-1)|Herpes simplex virus 2 (HSV-2)"),
  parasitic:items("Trichomonas vaginalis")}},
 {id:"sti-vaginitis",icd10:["N89.8","N76.0"],order:"PCR PathMD - STI with Vaginitis Pathogen Detection",category:"Sexual health",name:"STI with Vaginitis Pathogen Detection",page:2,terms:"STI vaginitis BV candida STD urine",groups:{
  bacterial:items("Atopobium vaginae|Bacteroides fragilis|BVAB-2|Chlamydia trachomatis|Escherichia coli|Enterococcus spp.|Gardnerella vaginalis|Haemophilus ducreyi|Lactobacillus crispatus|Lactobacillus gasseri|Lactobacillus iners|Lactobacillus jensenii|Megasphaera type 1|Megasphaera type 2|Mobiluncus curtisii|Mobiluncus mulieris|Mycoplasma genitalium|Mycoplasma hominis|Neisseria gonorrhoeae|Prevotella bivia|Staphylococcus aureus|Streptococcus agalactiae (Group B)|Treponema pallidum|Ureaplasma urealyticum"),
  viral:items("Herpes simplex virus 1 (HSV-1)|Herpes simplex virus 2 (HSV-2)"),
  fungal:items("Candida albicans|Candida dubliniensis|Candida glabrata|Candida krusei|Candida lusitaniae|Candida parapsilosis|Candida tropicalis"),
  parasitic:items("Trichomonas vaginalis")}},
 {id:"fungal",icd10:["B49","L08.9"],order:"PCR PathMD - Fungal Panel",category:"Fungal",name:"Fungal Panel, RT-PCR",page:2,terms:"fungus yeast mold fungal skin nail clipping sterile cup",groups:{
  fungal:items("Alternaria spp.|Aspergillus spp.|Candida albicans|Candida glabrata|Candida krusei|Candida parapsilosis|Candida tropicalis|Cryptococcus spp.|Curvularia spp.|Epidermophyton floccosum|Fusarium spp.|Malassezia spp.|Meyerozyma guilliermondii|Microsporum canis|Sarocladium strictum|Scytalidium dimidiatum|Trichophyton anthropophilic spp.|Trichophyton zoophilic spp.|Trichosporon spp."),
  bacterial:items("Pseudomonas aeruginosa"),resistance:items("mecA (oxacillin resistance)")}},


].filter(p=>!inactivePanelIds.has(p.id));
const rates=[
 ["Strep A","$35"],["5 Plex (COVID, RSV, Flu A/B)","$137"],["COVID Plus","$195"],
 ["Stool Test","$225"],["Stool Test with Cyclospora","$265"],["Respiratory Panel","$225"],
 ["Fungal Panel","$350"],["UTI Panel","$450"],["Vaginitis / STI Panel","$450"],
 ["Pre-procedure Panel","$450"],["Wound Panel","$450"],["Prostatitis Panel","$450"],
 ["Urinalysis","$10"]
];
const categoryOptions=["All","Respiratory","Gastrointestinal","Urinary","Sexual health","Wound","Fungal"];
const tabOptions=[["menu","Test menu"],["compare","Compare panels"],["ordering","Ordering"],["shipping","Collection & shipping"],["results","Results"],["rates","Cash-pay rates"]];
const groupNames={bacterial:"Bacterial",viral:"Viral",fungal:"Fungal / yeast",parasitic:"Parasite / protozoal",resistance:"Resistance markers"};
const validTab=id=>tabOptions.some(([key])=>key===id);
const tabParam="pathmdTab";
function pathmdURL(){
 try{
  const url=new URL(window.location.href);
  const route=decodeURIComponent(url.hash.slice(1));
  return ["sendout/pathmd","calculators/pathmd"].includes(route)?url:null;
 }catch(_){return null;}
}
function readTab(){
 const id=pathmdURL()?.searchParams.get(tabParam);
 return validTab(id)?id:"menu";
}
let tab=readTab(),category="All",query="",selectedPanelId="";
function setTab(id){
 if(!validTab(id))return false;
 tab=id;
 const url=pathmdURL();
 if(url){
  if(id==="menu")url.searchParams.delete(tabParam);
  else url.searchParams.set(tabParam,id);
  if(url.href!==window.location.href)window.history.replaceState(window.history.state,"",url.pathname+url.search+url.hash);
 }
 return true;
}
let compareIds=["resp-plus","resp-limited"],compareDifferencesOnly=false;
let selectedMarket="socal",selectedClinic=null;
function setLocation(market,clinic){selectedMarket=market;selectedClinic=clinic;}

function safeSearch(s){return String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/\be\.?\s*coli\b/g,"escherichia coli").replace(/\bstrep a\b/g,"streptococcus pyogenes");}
function searchText(p){
 return safeSearch([p.name,p.order,p.category,p.terms,pmdSpecimenSource(p).label,...Object.values(p.groups).flat()].join(" "));
}
function filtered(){
 const needle=safeSearch(query.trim());
 return panels.filter(p=>(category==="All"||p.category===category)&&(!needle||searchText(p).includes(needle)));
}
function highlighted(text){
 const value=String(text),needle=query.trim();
 if(!needle)return e(value);
 const index=value.toLowerCase().indexOf(needle.toLowerCase());
 if(index<0)return e(value);
 return e(value.slice(0,index))+'<mark class="pmd-match">'+e(value.slice(index,index+needle.length))+'</mark>'+e(value.slice(index+needle.length));
}
function groupHtml(groups){
 return Object.entries(groups).map(([kind,values])=>
  '<section class="pmd-analyte-group pmd-analyte-'+e(kind)+'"><h5>'+e(groupNames[kind])+' <small>'+values.length+'</small></h5><ul class="pmd-targets'+(values.length>=12?' pmd-targets-long':values.length>=6?' pmd-targets-medium':'')+'">'+
   values.map(value=>'<li class="pmd-target">'+highlighted(value)+'</li>').join("")+'</ul></section>').join('');
}

/* Visual collection instructions reused on every PathMD panel. */
function pmdPicture(kind){
 const bg='<svg viewBox="0 0 190 118" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect width="190" height="118" rx="12" fill="#f4f8fc"/><ellipse cx="95" cy="103" rx="63" ry="5" fill="#dce7ee" opacity=".7"/>';
 const cup='<path d="M52 37h86l-9 56a7 7 0 0 1-7 6H68a7 7 0 0 1-7-6z" fill="#fff" stroke="#9eb5c4" stroke-width="2"/><rect x="47" y="31" width="96" height="8" rx="4" fill="#fff" stroke="#9eb5c4" stroke-width="2"/>';
 const urine=cup+'<path d="M62 70h66l-4 23H67z" fill="#f5d775" opacity=".75"/><path d="M63 71q16-5 32 0t32 0" stroke="#e4b64b" stroke-width="2" fill="none"/>';
 const stool=cup+'<path d="M64 82q14-11 23-4 12-13 25-1 14-3 15 14H66z" fill="#a57a5d"/><path d="M76 87q10-6 20-4m3 5q10-6 19-3" stroke="#805d48" stroke-width="2" fill="none"/>';
 const tube='<rect x="76" y="31" width="38" height="65" rx="8" fill="#fff" stroke="#93abba" stroke-width="2"/><path d="M81 71h28v18a5 5 0 0 1-5 5H86a5 5 0 0 1-5-5z" fill="#d9f3ee"/><rect x="71" y="22" width="48" height="18" rx="5" fill="#fff" stroke="#839dab" stroke-width="2"/><path d="M79 26v10m8-10v10m8-10v10m8-10v10m8-10v10" stroke="#d9e2e8" stroke-width="1.5"/>';
 const swab='<path d="M43 22L101 74" stroke="#b8a38a" stroke-width="5" stroke-linecap="round"/><ellipse cx="105" cy="78" rx="7" ry="10" transform="rotate(-41 105 78)" fill="#fff" stroke="#9cafbf" stroke-width="2"/>';
 let art='';
 if(kind==="supply-tubes-swabs")art='<g transform="translate(-54 -4)">'+tube+'</g><g transform="translate(7 10) scale(.85)">'+tube+'</g><g transform="translate(115 15) rotate(12 7 44)"><path d="M7 0v61" stroke="#b8a38a" stroke-width="3" stroke-linecap="round"/><ellipse cx="7" cy="72" rx="7" ry="12" fill="#fff" stroke="#9cafbf" stroke-width="1.7"/></g><g transform="translate(145 15) rotate(-10 4 44)"><path d="M4 0v65" stroke="#b8a38a" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="4" cy="73" rx="3.5" ry="8" fill="#fff" stroke="#9cafbf" stroke-width="1.5"/></g>';
 else if(kind==="urine-cup")art=urine+'<path d="M87 16v13" stroke="#c6a64b" stroke-width="3" stroke-linecap="round"/><path d="M82 23l5 6 5-6" fill="none" stroke="#c6a64b" stroke-width="2"/>';
 else if(kind==="urine-mix")art=urine+'<g class="lc-demo-mix"><path d="M83 22l17 63" stroke="#b8a38a" stroke-width="5" stroke-linecap="round"/><ellipse cx="101" cy="87" rx="6" ry="8" fill="#fff" stroke="#abc0c9" stroke-width="1.5"/></g><path d="M110 52q19 11 2 27" stroke="#739fa8" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M117 78l-6 2 1-7" fill="#739fa8"/><rect x="124" y="11" width="52" height="25" rx="12" fill="#e6f3f1" stroke="#b6dcd4"/><text x="150" y="28" text-anchor="middle" fill="#24776b" font-family="Arial,sans-serif" font-size="13" font-weight="bold">× 10</text>';
 else if(kind==="nail-cup")art=cup+'<path d="M72 83q8 5 15-2l3 4q-8 9-18 3zM100 85q8 5 17-3l2 4q-10 9-19 3zM86 73q7 4 14-2l2 4q-7 8-16 3z" fill="#e9d7bb" stroke="#a5937b" stroke-width="1.3"/><rect x="47" y="25" width="96" height="13" rx="4" fill="#eaf0f4" stroke="#9eb5c4" stroke-width="2"/><path d="M55 29v5m10-5v5m10-5v5m10-5v5m10-5v5m10-5v5m10-5v5m10-5v5m10-5v5" stroke="#b0c0cc"/>';
 else if(kind==="stool-cup")art=stool+'<path d="M85 16v12" stroke="#9c7b5d" stroke-width="2.5" stroke-linecap="round"/><path d="M80 23l5 6 5-6" fill="none" stroke="#9c7b5d" stroke-width="2"/>';
 else if(kind==="stool-swab")art=stool+'<path d="M55 17l55 63" stroke="#b8a38a" stroke-width="5" stroke-linecap="round"/><ellipse cx="111" cy="82" rx="8" ry="11" transform="rotate(-40 111 82)" fill="#987359" stroke="#785741" stroke-width="1.6"/><circle cx="119" cy="78" r="3" fill="#b18b6d"/>';
 else if(kind==="collect-swab")art=swab+'<path d="M123 39c10 5 16 14 18 23m-13-30c14 7 23 20 25 33" stroke="#8cb6af" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="154" cy="26" r="7" fill="#e1f2ee"/><path d="M154 22v8m-4-4h8" stroke="#538e82" stroke-width="2"/>';
 else if(kind==="swab-tube")art=tube+'<path d="M95 2v54" stroke="#ae9b82" stroke-width="4" stroke-linecap="round"/><ellipse cx="95" cy="58" rx="6" ry="9" fill="#fff" stroke="#9db5c3" stroke-width="1.5"/><path d="M130 58h28m-8-6 8 6-8 6" fill="none" stroke="#789eaa" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
 else if(kind==="stool-tube")art=tube+'<path d="M95 2v54" stroke="#ae9b82" stroke-width="4" stroke-linecap="round"/><ellipse cx="95" cy="58" rx="7" ry="10" fill="#9d7559" stroke="#775844" stroke-width="1.5"/><circle cx="91" cy="55" r="2" fill="#c39b79"/><circle cx="99" cy="61" r="2" fill="#c39b79"/>';
 else if(kind==="label")art=tube+'<rect x="76" y="42" width="38" height="34" rx="3" fill="#f7f3fe" stroke="#a79ac3"/><path d="M81 48h28m-28 6h22m-22 6h28m-28 6h20m-20 5h25" stroke="#9181b4" stroke-width="2" stroke-linecap="round"/><rect x="121" y="28" width="57" height="53" rx="7" fill="#fff" stroke="#d9cfe8"/><path d="M129 41h40m-40 9h34m-34 9h40m-40 9h30" stroke="#bcafd4" stroke-width="2" stroke-linecap="round"/>';
 else if(kind==="seal")art=tube+'<circle cx="146" cy="64" r="20" fill="#e3f5ec" stroke="#b8dcca"/><path d="m136 64 7 7 13-16" fill="none" stroke="#3d9470" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
 return bg+art+'</svg>';
}
function pmdSourceLabelArt(label,container="tube"){
 const cup=container==="cup";
 if(!cup)return '<svg viewBox="0 0 240 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Example specimen label: '+e(label)+'"><rect width="240" height="100" rx="10" fill="#f4f7fa"/><ellipse cx="120" cy="79" rx="92" ry="5" fill="#dce7ee"/><path d="M36 29H204V71H36a19 19 0 0 1-19-19v-4a19 19 0 0 1 19-19Z" fill="#fff" stroke="#8ba0b1" stroke-width="1.7"/><path d="M26 60h169v9H36a16 16 0 0 1-10-4Z" fill="#d9f3ee"/><rect x="196" y="26" width="29" height="48" rx="5" fill="#fff" stroke="#8ba0b1" stroke-width="1.7"/><path d="M202 31v38m6-38v38m6-38v38m6-38v38" stroke="#d5dfe6" stroke-width="1.4"/><rect x="40" y="32" width="148" height="35" rx="3" fill="#fff" stroke="#9bafc1"/><text x="114" y="43" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" fill="#52687c">PATIENT / DOB</text><path d="M50 47h128" stroke="#dce5ed"/><text x="114" y="60" text-anchor="middle" font-family="Arial,sans-serif" font-size="'+(label.length>13?9:10)+'" font-weight="800" fill="#243f58">SOURCE: '+e(label.toUpperCase())+'</text></svg>';
 return '<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Example specimen label: '+e(label)+'"><rect width="180" height="105" rx="10" fill="#f4f7fa"/><rect x="'+(cup?18:40)+'" y="15" width="'+(cup?144:100)+'" height="78" rx="9" fill="#fff" stroke="#8ba0b1" stroke-width="1.6"/><rect x="'+(cup?14:36)+'" y="9" width="'+(cup?152:108)+'" height="17" rx="5" fill="#fff" stroke="#8ba0b1" stroke-width="1.6"/><path d="M46 13v9m12-9v9m12-9v9m12-9v9m12-9v9m12-9v9m12-9v9m12-9v9" stroke="#d5dfe6"/><rect x="'+(cup?23:44)+'" y="35" width="'+(cup?134:92)+'" height="47" rx="3" fill="#fff" stroke="#9bafc1"/><text x="90" y="46" text-anchor="middle" font-size="7" fill="#52687c">PATIENT / DOB</text><path d="M56 51h68" stroke="#dce5ed"/><text x="90" y="61" text-anchor="middle" font-size="8" font-weight="800" fill="#314e68">SOURCE:</text><text x="90" y="73" text-anchor="middle" font-size="'+(label.length>13?7:9)+'" font-weight="800" fill="#243f58">'+e(label.toUpperCase())+'</text></svg>';
}
function pmdLabelExamples(p){
 const sources=p.category==='Respiratory'?(p.id==='strep-a'?[['Throat']]:[['NP swab'],['Throat']]):({sti:[['Urine'],['Genital swab']], 'sti-vaginitis':[['Urine'],['Vaginal swab']],fungal:[['Wound swab'],['Nail clipping','cup']],wound:[['Wound swab']],uti:[['Urine']], 'uti-standard':[['Urine']],gi:[['Stool']], 'gi-plus':[['Stool'],['Rectal swab']]}[p.id]||[['Actual site']]);
 return sources.map(([name,container])=>pmdSourceLabelArt(name,container)).join('');
}
const pmdLabels='<strong>Label the tube itself:</strong> Apply the patient’s Dymo label with first and last name and DOB. Record collection <strong>date and time</strong>, the <strong>actual specimen source</strong> and <strong>collector initials</strong>.';
// Respiratory specimen sources reflect the Sollis update of December 11, 2026. Verify other anatomical sites not specified by the supplied menu.
const respiratorySourceLabel="Nasopharyngeal (NP) or throat swab";
const strepSourceLabel="Throat swab only";
const respiratorySourceRule="PathMD respiratory panels accept either a nasopharyngeal (NP) swab or a throat swab. The standalone Strep A panel accepts a throat swab only.";
function pmdSpecimenSource(p){
 if(p.category==="Respiratory")return {label:p.id==="strep-a"?strepSourceLabel:respiratorySourceLabel,verify:false};
 const sources={
  'gi':{label:'Stool',verify:false},
  'gi-plus':{label:'Stool or rectal swab',verify:false},
  'uti-standard':{label:'Urine',verify:false},
  'uti':{label:'Urine',verify:false},
  'sti':{label:'Urine or genital swab',verify:true},
  'sti-vaginitis':{label:'Urine or vaginal swab',verify:true},
  'wound':{label:'Wound swab',verify:true,siteNote:true},
  'fungal':{label:'Wound swab / nail clipping',verify:true,siteNote:true,variableTube:true}
 };
 return sources[p.id]||{label:'Check ordered specimen source',verify:true};
}
// Compact specimen pictograms, based on the existing approved source labels.
function pmdSpecimenIcon(kind){
 const art={
  swab:'<path d="m5 19 12-12" stroke="#9ca8b2" stroke-width="1.8"/><rect x="14" y="2" width="5.5" height="8.5" rx="2.75" transform="rotate(45 16.75 6.25)" fill="#fff" stroke="#7289a2" stroke-width="1.3"/><path d="m4 20 3-3" stroke="#7289a2" stroke-width="2"/>',
  urine:'<rect x="4" y="5" width="16" height="4" rx="1.5" fill="#fff" stroke="#8296aa" stroke-width="1.3"/><path d="M5.5 9h13l-1.4 11H6.9Z" fill="#fff" stroke="#8296aa" stroke-width="1.3"/><path d="M7 14h10l-.7 5H7.7Z" fill="#e9c65d"/><path d="M8 12h3" stroke="#a9b6c1" stroke-width="1"/>',
  stool:'<rect x="4" y="5" width="16" height="4" rx="1.5" fill="#fff" stroke="#8296aa" stroke-width="1.3"/><path d="M5.5 9h13l-1.4 11H6.9Z" fill="#fff" stroke="#8296aa" stroke-width="1.3"/><path d="M8 18c-1-2 1-3 2-3-1-2 2-4 4-2 2 0 4 3 2 5Z" fill="#a17a5c" stroke="#886548" stroke-width=".7"/>',
  nail:'<path d="M7 19c-1-4-2-7-1-11a6 6 0 0 1 12 1c0 4-1 7-3 10Z" fill="#e4c7ae" stroke="#9d8c82" stroke-width="1.2"/><path d="M8 8a4 4 0 0 1 8 0v4H8Z" fill="#fff7ef" stroke="#bba89b" stroke-width="1"/>',
  cup:'<rect x="4" y="5" width="16" height="4" rx="1.5" fill="#edf2f6" stroke="#8296aa" stroke-width="1.3"/><path d="M5.5 9h13l-1.4 11H6.9Z" fill="#fff" stroke="#8296aa" stroke-width="1.3"/><path d="M8 17q2 2 4-1m1 2q2 1 3-2" stroke="#b5a084" stroke-width="1.4"/>',
  tube:'<rect x="8" y="6" width="8" height="15" rx="3.5" fill="#fff" stroke="#8296aa" stroke-width="1.3"/><path d="M9.3 14h5.4v3.7a2.7 2.7 0 0 1-5.4 0Z" fill="#b8d9d3"/><rect x="7" y="3" width="10" height="5" rx="1.4" fill="#fff" stroke="#8296aa" stroke-width="1.3"/><path d="M10 4.5v2m4-2v2" stroke="#c4ced7" stroke-width="1"/>'
 };
 return '<svg class="pmd-specimen-mini-icon" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+art[kind]+'</svg>';
}
function pmdSpecimenSummary(p,source){
 const kind=p.id==='gi'||p.id==='gi-plus'?'stool':p.id==='uti'||p.id==='uti-standard'?'urine':'swab';
 const icons=(p.id==='sti'||p.id==='sti-vaginitis')?['urine','swab']:p.id==='fungal'?['swab','nail']:p.id==='gi-plus'?['stool','swab']:[kind];
 const part=(label,art)=>'<span class="pmd-specimen-mini-part">'+art.map(pmdSpecimenIcon).join('')+'<span>'+e(label)+'</span></span>';
 return '<span class="pmd-specimen-mini-row">'+part(source.label,icons)+(source.verify?'<span class="pmd-specimen-mini-note">Confirm site</span>':'')+(source.variableTube?part('Swab: white-top tube',['tube'])+part('Nail clipping: sterile cup',['cup']):part('White-top tube',['tube']))+'</span>';
}
function pmdCollectionMode(p){
 if(p.id==="gi-plus")return "stool-or-rectal";
 if(p.id==="gi")return "stool";
 if(p.id==="wound")return "wound";
 if(p.id==="uti"||p.id==="uti-standard")return "urine";
 if(p.id==="sti"||p.id==="sti-vaginitis")return "urine-or-swab";
 return "swab";
}
function pmdCollectionSteps(mode){
 if(mode==="np"||mode==="throat")return [
  mode==="np"?["Collect nasopharyngeal swab","Follow the approved NP collection procedure; swab follows the nasal floor, parallel to the palate.","np-site"]:["Collect throat swab","Swab the tonsillar pillars and posterior pharynx, avoiding the tongue, teeth and cheeks.","throat-site"],
  ["Place swab into white-top tube","Place the collected swab into the PathMD white-top tube.","swab-tube"]
 ];
 if(mode==="urine")return [
  ["Collect urine","Collect the urine specimen in a sterile cup.","urine-cup"],
  ["Mix with the thick swab","Place the thick swab into the urine in the sterile cup and mix 10 times.","urine-mix"],
  ["Place swab into white-top tube","Place the urine-exposed thick swab into the PathMD white-top tube. No transfer pipette is needed.","swab-tube"]
 ];
 if(mode==="nail")return [
  ["Place nail clippings directly into a sterile cup","Close the cup securely. Do not place nail clippings in the white-top swab tube. Confirm specimen-specific transport conditions with PathMD.","nail-cup"]
 ];
 if(mode==="wound")return [
  ["Collect wound swab","Use the approved swab and collection procedure for the anatomical source ordered on the panel.","collect-swab"],
  ["Place swab into white-top tube","Place the collected swab into the PathMD white-top tube.","swab-tube"]
 ];
 if(mode==="genital")return [
  ["Collect genital swab","Collect the genital swab from the approved anatomical source for the ordered STI panel, using the clinic-approved collection procedure.","collect-swab"],
  ["Place swab into white-top tube","Place the collected genital swab into the PathMD white-top tube.","swab-tube"]
 ];
 if(mode==="rectal")return [
  ["Collect rectal swab","Collect a rectal swab using the clinic-approved collection procedure.","collect-swab"],
  ["Place swab into white-top tube","Place the collected rectal swab into the PathMD white-top tube.","swab-tube"]
 ];
 if(mode==="stool")return [
  ["Collect stool","Collect the stool specimen in a sterile cup.","stool-cup"],
  ["Load the thick swab","Pick up a good amount of stool with the thick swab, leaving a visible stool specimen on the tip.","stool-swab"],
  ["Place swab into white-top tube","Insert the thick swab WITH the collected stool on it into the PathMD white-top tube.","stool-tube"]
 ];
 return [
  ["Collect the ordered swab specimen","Use the approved swab and collection procedure for the anatomical source ordered on the panel.","collect-swab"],
  ["Place swab into white-top tube","Place the collected swab into the PathMD white-top tube.","swab-tube"]
 ];
}
function pmdStepCards(mode,processing=false){
 return '<div class="pmd-collection-steps">'+pmdCollectionSteps(mode).map(([title,description,picture],index)=>
  '<div class="pmd-collection-step"><div class="pmd-step-picture">'+(picture==='np-site'||picture==='throat-site'?respiratorySiteArt(picture==='np-site'?'np':'throat'):pmdPicture(picture))+(picture==='urine-mix'?'<button type="button" class="lc-demo-replay" data-lc-demo aria-label="Replay illustrative swab mixing demonstration"><span aria-hidden="true">↻</span> Replay mixing</button>':'')+'</div><div class="pmd-collection-step-copy"><span class="pmd-collection-step-no">'+(processing?"PREP ":"STEP ")+String(index+1).padStart(2,"0")+'</span><strong>'+e(title)+'</strong><p>'+e(description)+'</p></div></div>').join('')+'</div>';
}
// Simplified anatomical site diagrams; not to scale or a replacement for collection training.
function respiratorySiteArt(kind){
 const np='<path d="M172 17C151 6 123 6 104 14C86 21 77 33 78 46C78 52 81 56 78 60C74 65 69 69 62 73L54 79Q50 83 56 85L67 86Q71 86 72 90L72 94Q64 97 70 100L75 101Q69 104 73 107L75 112Q75 120 86 124Q96 128 108 125L116 150H176L172 121C186 104 194 84 193 63C192 41 184 26 172 17Z" fill="#f5e4d8" stroke="#879ea7" stroke-width="1.7" stroke-linejoin="round"/><path d="M66 84Q84 53 118 54C135 54 146 62 149 72L149 97H139L135 84H72Z" fill="#eac0b6" stroke="#bc948e" stroke-width="1.4" stroke-linejoin="round"/><path d="M78 87L128 87Q136 89 140 98L143 116H133L127 101Q106 99 79 98Z" fill="#fff8ef" stroke="#c6a79b" stroke-width="1.3"/><path d="M81 101Q101 95 124 103L131 114Q104 117 86 109Z" fill="#d99b99"/><path d="M151 73Q156 92 151 118" fill="none" stroke="#b58f88" stroke-width="3" stroke-linecap="round"/><path d="M82 54Q88 50 94 54M83 57Q88 60 92 56" fill="none" stroke="#8c7f7b" stroke-width="1.4" stroke-linecap="round"/><path d="M63 84Q67 81 72 83M72 101L80 101" fill="none" stroke="#a1837d" stroke-width="1.3" stroke-linecap="round"/><path d="M12 81H137" stroke="#638e9e" stroke-width="2.4" stroke-linecap="round"/><rect x="132" y="78" width="13" height="6" rx="3" fill="#fff" stroke="#537b90" stroke-width="1.3"/><circle cx="145" cy="81" r="9" fill="none" stroke="#268676" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M145 70L164 37H218" fill="none" stroke="#268676" stroke-width="1.2"/><text x="218" y="30" text-anchor="end" fill="#256c63" font-size="10" font-weight="700">Nasopharynx</text>';
 const throat='<path d="M56 69Q60 25 119 25Q178 25 184 69Q177 128 120 135Q63 128 56 69Z" fill="#c7827e" stroke="#ac7773" stroke-width="1.6"/><path d="M67 65Q78 38 120 40Q162 38 173 65L164 108Q120 128 76 108Z" fill="#8f5358"/><path d="M73 57Q95 43 120 51Q145 43 167 57L158 69Q145 61 130 68L126 82Q120 90 114 82L110 68Q95 61 82 69Z" fill="#e8b1a6"/><path d="M81 111Q120 87 159 111Q139 128 120 128Q101 128 81 111Z" fill="#db9693"/><path d="M78 68Q92 78 90 103M162 68Q148 78 150 103" fill="none" stroke="#e8b1a6" stroke-width="7" stroke-linecap="round"/><ellipse cx="94" cy="84" rx="8" ry="13" fill="#d99189"/><ellipse cx="146" cy="84" rx="8" ry="13" fill="#d99189"/><path d="M208 125L151 88" stroke="#638e9e" stroke-width="3" stroke-linecap="round"/><ellipse cx="145" cy="84" rx="8" ry="4" transform="rotate(32 145 84)" fill="#fff" stroke="#537b90" stroke-width="1.4"/><path d="M94 69Q120 61 146 69" stroke="#9ed7c9" stroke-width="2" fill="none" stroke-dasharray="3 3"/><circle cx="94" cy="84" r="15" fill="none" stroke="#9ed7c9" stroke-width="1.5" stroke-dasharray="3 2"/><circle cx="146" cy="84" r="15" fill="none" stroke="#9ed7c9" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M145 65L175 24H221" fill="none" stroke="#268676" stroke-width="1.2"/><text x="221" y="17" text-anchor="end" fill="#256c63" font-size="10" font-weight="700">Tonsillar areas</text>';
 return '<svg viewBox="0 0 240 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(kind==='np'?'Schematic of the nasopharyngeal collection site, with the swab parallel to the palate':'Schematic of the throat and tonsillar collection sites')+'" font-family="Arial,sans-serif"><rect width="240" height="155" rx="10" fill="#f4f8fc"/>'+(kind==='np'?np:throat)+'</svg>';
}
function respiratorySiteCards(throatOnly=false){
 return '<section class="pmd-respiratory-sites" aria-label="Respiratory specimen collection sites">'+(throatOnly?'':shippingSpecimenProcessing("np",true))+shippingSpecimenProcessing("throat",true)+respiratorySiteNote()+'</section>';
}
function respiratorySiteNote(){
 return '<small class="pmd-site-source">Site illustrations are schematic. For trained personnel; follow the approved collection procedure. <a href="https://www.cdc.gov/covid/hcp/clinical-care/clinical-specimen-guidelines.html" target="_blank" rel="noopener noreferrer">Collection technique reference (CDC)</a>.</small>';
}
function pmdCollection(p){
 const mode=pmdCollectionMode(p);
 const source=pmdSpecimenSource(p);
 const note=mode==="urine"?"URINE · THICK SWAB × 10":mode==="stool"?"STOOL · THICK SWAB":mode==="urine-or-swab"?"URINE OR SITE SWAB":source.label.toUpperCase();
 const pharyngitisNote=p.category==="Respiratory"?
  '<aside class="pmd-pharyngitis-note" aria-label="Pharyngitis and tonsillar swab collection">'+
  '<strong>PHARYNGITIS / TONSILLAR SWAB</strong>'+
  '<p>For throat collection, swab the tonsillar pillars and posterior pharynx, avoiding contact with the tongue, teeth and cheeks. Place the collected swab in the PathMD white-top tube.</p></aside>':'';
 const collectionPath=(kind,label,extra="",stepMode=kind)=>'<div class="pmd-collection-path pmd-processing-'+kind+'"><h5 class="pmd-specimen-badge">'+e(label)+'</h5>'+extra+pmdStepCards(stepMode)+'</div>';
 const paths=source.variableTube?collectionPath("nail","Nail clipping · Sterile specimen cup")+collectionPath("wound","Wound swab · White-top tube"):mode==="urine-or-swab"?
  collectionPath("urine","Urine specimen",'<p>Urine is accepted for this panel.</p>')+
  collectionPath("genital",p.id==="sti-vaginitis"?"Vaginal swab":"Genital swab",'<p>When a site-specific swab is the approved specimen source:</p>',"swab"):
  mode==="stool-or-rectal"?collectionPath("stool","Stool specimen")+collectionPath("rectal","Rectal swab"):
  collectionPath(mode,source.label);
 return '<section class="pmd-collection" aria-label="Specimen collection instructions for '+e(p.name)+'">'+
  '<div class="pmd-collection-heading"><div><span class="pmd-mini-label">SPECIMEN COLLECTION</span><h4>How to collect</h4></div>'+
  '<div class="pmd-collection-tags"><span>'+(source.variableTube?'STERILE CUP / WHITE-TOP TUBE':'1 WHITE-TOP TUBE')+'</span><span>'+e(note)+'</span></div></div>'+
  '<p class="pmd-collection-intro">'+(source.variableTube?'Use a sterile cup for nail clippings or the white-top tube for wound swabs.':'Use one PathMD white-top transport tube for the approved swab or specimen.')+' <strong>Source: '+e(source.label)+'.</strong> '+(p.id==='strep-a'?'Do not use a nasopharyngeal swab for the standalone Strep A panel.':p.category==='Respiratory'?'Use the ordered collection site and label the actual specimen source.':source.verify?'Confirm the exact approved collection site in the Athena order or with PathMD before collecting.':'Confirm the ordered specimen source is approved before collection.')+(source.siteNote?' Enter the collection site in Note to Lab.':'')+'</p>'+
  pharyngitisNote+
  (p.category==="Respiratory"?respiratorySiteCards(p.id==="strep-a"):"")+
  (p.category==="Respiratory"?"":paths)+
  '<div class="pmd-label-instruction"><div class="pmd-label-art">'+pmdLabelExamples(p)+'</div><div><span class="pmd-collection-step-no">'+(source.variableTube?'REQUIRED ON EVERY CONTAINER':'REQUIRED ON EVERY TUBE')+'</span><strong class="pmd-label-title">Label the specimen container</strong><p class="pmd-label-source"><strong>Source:</strong> Record the actual source collected.</p><p>'+(source.variableTube?pmdLabels.replace('Label the tube itself:','Label the specimen container itself:'):pmdLabels)+'</p></div></div>'+
  '<div class="pmd-collection-foot">Close the '+(source.variableTube?'container':'tube')+' securely. Match the specimen to the Athena order and include any required requisition and transport paperwork. Follow the clinic-approved pickup procedure.</div>'+
  '</section>';
}

function pmdTargetSection(p){
 return '<section class="pmd-panel-target-section" aria-label="Pathogens and markers in '+e(p.name)+'">'+
  '<div class="pmd-panel-target-list">'+groupHtml(p.groups)+'</div></section>';
}
// Small category-specific line icons distinguish panels without implying a specimen type.
function panelTitleIcon(p){
 const paths={
  'Respiratory':'<path d="M12 3v9m0-5L9 10m3-3 3 3M9 6C6 6 3 11 3 15c0 3 2 5 5 5 2 0 3-1 3-3v-5M15 6c3 0 6 5 6 9 0 3-2 5-5 5-2 0-3-1-3-3v-5"/>',
  'Gastrointestinal':'<path d="M10 3v5c0 2 2 3 4 2 2-2 6-1 6 3 0 5-4 8-8 8-3 0-5-2-5-5 0-2-1-3-3-3m9-10v4"/>',
  'Urinary':'<path d="M8 3C5 3 3 6 3 10s2 6 5 5c2-1 2-3 1-5-1-2 0-4 1-5M16 3c3 0 5 3 5 7s-2 6-5 5c-2-1-2-3-1-5 1-2 0-4-1-5M9 13c2 1 2 3 2 5m4-5c-2 1-2 3-2 5M10 18h4v2a2 2 0 0 1-4 0z"/>',
  'Sexual health':'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11Z"/><path d="M9 13h6m-3-3v6"/>',
  'Wound':'<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="m9 9 6 6m-8-2 6-6m0 10 6-6"/>',
  'Fungal':'<path d="M3 12a9 9 0 0 1 18 0H3Zm6 0v6a3 3 0 0 0 6 0v-6M7 8h.01M12 6h.01M17 8h.01"/>'
 };
 const specific={
  'strep-a':'<circle cx="12" cy="12" r="7"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2M9 10h.01m6 4h.01m-3-2h.01"/>',
  'peds-resp':'<circle cx="12" cy="12" r="8"/><path d="M12 4c-2 2-2 4 0 5m-3 3h.01m6 0h.01m-6 3c2 2 4 2 6 0"/>'
 };
 return '<span class="pmd-title-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(specific[p.id]||paths[p.category]||'<path d="M8 3h8m-7 0v15a3 3 0 0 0 6 0V3M9 12h6"/>')+'</svg></span>';
}
function pmdTargetPreview(p){
 const targets=Object.values(p.groups).flat();
 const preferred=p.category==='Respiratory'?['Adenovirus','Influenza A','Influenza B','RSV','SARS-CoV-2 (COVID-19)']:p.category==='Gastrointestinal'?['Campylobacter spp.','Salmonella spp.','Norovirus GI/GII','Giardia lamblia']:p.category==='Urinary'?['Escherichia coli','Klebsiella pneumoniae','Enterococcus faecium/faecalis','Proteus mirabilis']:p.category==='Sexual health'?['Chlamydia trachomatis','Neisseria gonorrhoeae','Trichomonas vaginalis','Herpes simplex virus 1 (HSV-1)']:[];
 const hits=query.trim()?targets.filter(t=>safeSearch(t).includes(safeSearch(query.trim()))):[];
 const ordered=[...new Set([...hits,...preferred.filter(t=>targets.includes(t)),...targets])];
 const shown=ordered.slice(0,4),remaining=targets.length-shown.length;
 return '<span class="pmd-target-preview" aria-label="Selected targets; open View for full list">'+shown.map(t=>'<span class="pmd-preview-chip">'+highlighted(t)+'</span>').join('')+(remaining>0?'<span class="pmd-preview-more">+'+remaining+' more</span>':'')+'</span>';
}
function menuCards(){
 const arr=filtered();
 const card=p=>{
  const count=Object.values(p.groups).reduce((sum,items)=>sum+items.length,0);
  const source=pmdSpecimenSource(p);
  const expanded=selectedPanelId===p.id||query.trim().length>1;
  const coverageIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5M8 11h6m-3-3v6"/></svg>';
  const collectionIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8m-7 0v13a3 3 0 0 0 6 0V3M9 11h6m-6 3h3"/></svg>';
  const groupCounts=Object.entries(p.groups).map(([kind,values])=>'<span class="pmd-count-'+e(kind)+'">'+e(groupNames[kind])+' '+values.length+'</span>').join('');
  return '<article class="pmd-menu-card'+(selectedPanelId===p.id?' is-targeted':'')+'" data-pmd-panel-id="'+e(p.id)+'">'+
   '<header class="pmd-panel-card-head"><div class="pmd-panel-identity">'+panelTitleIcon(p)+'<div class="pmd-panel-heading"><h5>'+highlighted(p.name)+'</h5><small>'+count+' listed '+(count===1?'target':'targets')+'</small></div></div>'+orderLine(p)+'</header>'+
   '<div class="pmd-panel-actions pmd-fixed-actions">'+
   '<button type="button" class="pmd-detail-toggle pmd-coverage-toggle" data-pmd-detail="coverage" aria-expanded="'+expanded+'" aria-controls="pmd-coverage-'+e(p.id)+'"><span class="pmd-action-icon">'+coverageIcon+'</span><span class="pmd-specimen-summary-text"><strong>Pathogens &amp; resistance markers</strong><span class="pmd-coverage-counts">'+groupCounts+'</span>'+pmdTargetPreview(p)+'</span><span class="pmd-action-cta"><span class="pmd-action-view">View</span><span class="pmd-action-hide">Hide</span><span class="pmd-expand-arrow" aria-hidden="true"></span></span></button>'+
   '<button type="button" class="pmd-detail-toggle pmd-specimen-toggle" data-pmd-detail="specimen" aria-expanded="false" aria-controls="pmd-specimen-'+e(p.id)+'"><span class="pmd-action-icon">'+collectionIcon+'</span><span class="pmd-specimen-summary-text"><strong>Specimen &amp; collection</strong>'+pmdSpecimenSummary(p,source)+'</span><span class="pmd-action-cta"><span class="pmd-action-view">View</span><span class="pmd-action-hide">Hide</span><span class="pmd-expand-arrow" aria-hidden="true"></span></span></button></div>'+
   '<div class="pmd-full-detail pmd-coverage-details" id="pmd-coverage-'+e(p.id)+'"'+(expanded?'':' hidden')+'>'+pmdTargetSection(p)+'</div>'+
   '<div class="pmd-full-detail pmd-specimen-details" id="pmd-specimen-'+e(p.id)+'" hidden><div class="pmd-specimen-content">'+pmdCollection(p)+'</div></div></article>';
 };
 return '<div class="pmd-results-count" id="pmd-result-count"><strong>'+arr.length+'</strong> of '+panels.length+' panels'+(query?' matching “'+e(query)+'”':'')+'</div>'+
 (arr.length?'<div class="pmd-menu-categories">'+categoryOptions.filter(c=>c!=='All').map(c=>{
  const group=arr.filter(p=>p.category===c);
  return group.length?'<section class="pmd-menu-category" data-pmd-group="'+e(c)+'"><header class="pmd-category-heading"><h4>'+e(c)+'</h4><span>'+group.length+' '+(group.length===1?'panel':'panels')+'</span></header><div class="pmd-menu-grid">'+group.map(card).join('')+'</div></section>':'';
 }).join('')+'</div>':'<div class="pmd-no-results"><strong>No matching test menus</strong><p>Try a pathogen name, panel name or category, or clear the search.</p><button type="button" data-pmd-clear>Clear search &amp; filters</button></div>');
}
function suggestedCodes(p){
 return '<span class="pmd-suggested-icd"><span>Suggested ICD-10:</span> '+e(p.icd10.join(", "))+'</span>';
}
function orderLine(p){
 return '<div class="pmd-athena-line"><div><span class="pmd-mini-label"><span class="pmd-athena-word">ATHENA</span> ORDER SET</span><strong>'+highlighted(p.order)+'</strong>'+suggestedCodes(p)+'</div><button type="button" class="pmd-copy" data-pmd-copy="'+e(p.id)+'" aria-label="Copy '+e(p.order)+'">Copy order</button></div>';
}
function compare(){
 const chosen=compareIds.map(id=>panels.find(p=>p.id===id)).filter(Boolean);
 const groups=Object.keys(groupNames).map(k=>({kind:k,rows:[...new Set(chosen.flatMap(p=>p.groups[k]||[]))].sort((a,b)=>a.localeCompare(b)).map(name=>({name,values:chosen.map(p=>(p.groups[k]||[]).includes(name))}))}));
 const all=groups.flatMap(g=>g.rows),shared=all.filter(r=>r.values.every(Boolean)).length,diff=all.length-shared;
 const row=r=>'<tr'+(r.values.every(Boolean)?'':' class="pmd-compare-difference"')+'><th scope="row">'+e(r.name)+'</th>'+r.values.map(v=>'<td>'+(v?'<span class="pmd-covered" aria-label="Listed">✓</span>':'<span class="pmd-not-listed" aria-label="Not listed">–</span>')+'</td>').join('')+'</tr>';
 const matrix=groups.map(g=>{
  const rows=compareDifferencesOnly?g.rows.filter(r=>!r.values.every(Boolean)):g.rows;
  return rows.length?'<tr class="pmd-compare-group pmd-compare-group-'+e(g.kind)+'"><th colspan="'+(chosen.length+1)+'"><span>'+e(groupNames[g.kind])+'</span><small>'+rows.length+' '+(rows.length===1?'target':'targets')+'</small></th></tr>'+rows.map(row).join(''):'';
 }).join('');
 const presets=[['resp-plus,resp-limited','Respiratory'],['uti-standard,uti','UTI'],['sti,sti-vaginitis','STI']];
 return '<div class="pmd-compare-intro"><div><h4>Compare panel coverage</h4><p>Compare listed targets across two panels. Grouped targets are compared exactly as listed.</p></div></div>'+
 '<div class="pmd-compare-setup"><div class="pmd-compare-presets"><span class="pmd-compare-field-label">Quick comparisons</span>'+presets.map(([ids,label])=>'<button type="button" data-pmd-preset="'+ids+'" aria-pressed="'+(compareIds.join(',')===ids)+'">'+label+'</button>').join('')+'</div>'+
 '<div class="pmd-compare-selects">'+[0,1].map(i=>'<div class="pmd-compare-picker"><span class="pmd-compare-select-label" id="pmd-picker-label-'+i+'">Panel '+(i+1)+'</span><button type="button" class="lc-orders-market-trigger pmd-compare-trigger" data-pmd-compare="'+i+'" aria-labelledby="pmd-picker-label-'+i+' pmd-picker-value-'+i+'" aria-haspopup="listbox" aria-expanded="false"><span id="pmd-picker-value-'+i+'">'+e(chosen[i].name)+'</span><span class="lc-orders-market-chevron" aria-hidden="true"></span></button></div>').join('')+'</div></div>'+
 '<div class="pmd-compare-stats"><div><small>Shared targets</small><strong>'+shared+'</strong></div><div class="pmd-compare-stat-diff"><small>Different targets</small><strong>'+diff+'</strong></div><div><small>Total distinct targets</small><strong>'+all.length+'</strong></div></div>'+
 '<div class="pmd-compare-toolbar"><div class="pmd-compare-view" role="group" aria-label="Coverage view"><button type="button" data-pmd-compare-view="all" aria-pressed="'+!compareDifferencesOnly+'">All targets <span>'+all.length+'</span></button><button type="button" data-pmd-compare-view="differences" aria-pressed="'+compareDifferencesOnly+'">Differences only <span>'+diff+'</span></button></div><div class="pmd-compare-legend"><span><b class="pmd-covered">✓</b> Listed</span><span><b class="pmd-not-listed">–</b> Not listed</span></div></div>'+
 '<div class="pmd-compare-scroll" tabindex="0" aria-label="Panel coverage comparison"><table class="pmd-compare-table"><thead><tr><th scope="col"><span class="pmd-compare-field-label">TARGET COVERAGE</span><strong>Listed target</strong></th>'+chosen.map((p,i)=>'<th scope="col"><div class="pmd-compare-panel-head"><span class="pmd-compare-col-index">'+(i+1)+'</span><strong>'+e(p.name)+'</strong><span class="pmd-compare-panel-count">'+Object.values(p.groups).flat().length+' listed targets</span>'+(p.category==='Respiratory'?'<small>'+e(pmdSpecimenSource(p).label)+'</small>':'')+'<span class="pmd-compare-order"><span class="pmd-compare-field-label"><span class="pmd-athena-word">ATHENA</span> ORDER SET</span><small>'+e(p.order)+'</small>'+suggestedCodes(p)+'</span><button type="button" class="pmd-copy" data-pmd-copy="'+e(p.id)+'">Copy order set</button></div></th>').join('')+'</tr></thead><tbody>'+(matrix||'<tr><td colspan="'+(chosen.length+1)+'" class="pmd-compare-empty">No differences in listed targets for these panels.</td></tr>')+'</tbody></table></div><p class="pmd-compare-disclaimer">This compares the supplied menu, not clinical equivalence or specimen suitability. Resistance markers are included in target counts. Suggested ICD-10 codes require supporting clinical documentation and do not guarantee coverage.</p>';
}
function menu(){
 return '<div class="pmd-searchbar"><label for="pmd-test-search">Find a panel or pathogen</label>'+
  '<div class="pmd-search-wrap"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></svg><input id="pmd-test-search" type="search" autocomplete="off" placeholder="Search by panel, pathogen or Athena order set…" value="'+e(query)+'"><span class="pmd-search-key">'+panels.length+' panels</span></div></div>'+
  '<div class="pmd-filter-list" aria-label="Filter PathMD test panels">'+categoryOptions.map(c=>
    '<button type="button" data-pmd-category="'+e(c)+'" aria-pressed="'+(category===c)+'" class="pmd-filter'+(category===c?' is-selected':'')+'">'+e(c)+' <span class="pmd-filter-count">'+(c==='All'?panels.length:panels.filter(p=>p.category===c).length)+'</span></button>').join("")+'</div>'+
  '<p class="pmd-coding-note"><strong>Respiratory specimens:</strong> '+e(respiratorySourceRule)+'</p>'+
  '<p class="pmd-coding-note">Suggested ICD-10 codes are reference only. Use only codes supported by the member’s documented condition or reason for testing. Coverage is not guaranteed.</p>'+
  '<div id="pmd-menu-results">'+menuCards()+'</div>'+
  '<p class="pmd-reference-warning"><strong>Collection reference:</strong> Use the approved specimen container and technique shown in each panel. Confirm the container separately for fungal specimens. Confirm approved sources, collection details and handling with the current PathMD SOP. Resistance genes are not the same as phenotypic susceptibility results.</p>';
}
const sequence=(arr)=>'<ol class="pmd-steps">'+arr.map(([heading,body,detail],i)=>
 '<li><span class="pmd-step-number">'+String(i+1).padStart(2,"0")+'</span><div><strong>'+e(heading)+'</strong><p>'+e(body)+'</p>'+(detail||'')+'</div></li>').join('')+'</ol>';
function ordering(){
 const provider=selectedMarket==='socal'?'Dr. B by default':'Use the approved ordering provider for your market';
 const checklist=[['Full member name &amp; DOB','Apply the Dymo label'],['Provider name &amp; signature',provider],['Order / panel name','Select one panel per requisition'],['ICD-10 diagnosis code(s)','Use the ordering provider’s diagnosis'],['Collection date &amp; specimen source','Match the collected specimen']];
 const icon=(path)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
 return '<div class="pmd-section-lead pmd-ordering-lead"><h4>Order a PathMD test</h4><p>Use the corresponding PCR PathMD order set in Athena as the default ordering method.</p></div>'+
 '<div class="pmd-order-choice-banner"><span class="pmd-order-choice-icon">'+icon('<path d="M5 12l4 4L19 6"/>')+'</span><div><strong>Order in Athena</strong><p>Results will go to the member’s chart but will not automatically match to the Athena order.</p></div></div>'+
 '<div class="pmd-order-alternatives">'+
 '<section class="pmd-ordering-card pmd-route-athena"><header class="pmd-route-head"><span class="pmd-route-symbol">'+icon('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4m-3-13h6m-3-3v6"/>')+'</span><div><span class="pmd-mini-label"><span class="pmd-athena-word">ATHENA</span> · DEFAULT</span><h5>Electronic order sets</h5></div></header>'+
 '<ol class="pmd-route-steps"><li><strong>Select the correct PathMD order set</strong><small>Use the exact Athena order set name listed in the test menu.</small></li><li><strong>Complete the order</strong><small>Verify member identifiers, requested panel, specimen source and documented diagnosis. Use suggested ICD-10 codes only when clinically supported.</small></li><li><strong>Follow up on results</strong><small>Review the report in the member’s chart; it will not automatically match to the original order.</small></li></ol>'+
 '<div class="pmd-order-example"><span><span class="pmd-athena-word">ATHENA</span> ORDER SET EXAMPLE</span><strong>'+e(panels.find(p=>p.id==='gi-plus').order)+'</strong></div></section>'+
 '<section class="pmd-ordering-card pmd-route-paper"><header class="pmd-route-head"><span class="pmd-route-symbol">'+icon('<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>')+'</span><div><span class="pmd-mini-label">PATHMD · BACKUP</span><h5>Paper requisition</h5></div></header>'+
 '<p class="pmd-route-description">Use the paper requisition if electronic ordering is unavailable or when required by the approved local workflow.</p>'+
 '<ul class="pmd-order-checklist">'+checklist.map(([name,hint])=>'<li><strong>'+name+'</strong><small>'+hint+'</small></li>').join('')+'</ul>'+
 '<div class="pmd-route-paper-note"><strong>Aftercare follow-up</strong><span>Ensure the requested panel is documented and followed up in Athena.</span></div></section></div>'+
 '<div class="pmd-order-next"><span class="pmd-order-next-icon">'+icon('<path d="M5 12h14m-5-5 5 5-5 5"/>')+'</span><div><strong>After placing the order</strong><p>Verify identifiers, label and package the specimen, and include any required requisition and transport paperwork. Follow the approved clinic courier workflow.</p></div><button type="button" class="pmd-route-link" data-pmd-tab="shipping">Collection &amp; shipping <span aria-hidden="true">→</span></button></div>';
}
// Lightweight schematic artwork for the shipping workflow; not product photos.
function shippingArt(kind){
 if(kind==='collect')return pmdPicture('swab-tube');
 if(kind==='label')return pmdSourceLabelArt('Urine');
 const tube='<rect x="0" y="0" width="16" height="55" rx="5" fill="#fff" stroke="#829ba9" stroke-width="1.6"/><rect x="-2" y="-5" width="20" height="12" rx="3" fill="#fff" stroke="#829ba9" stroke-width="1.6"/><rect x="2" y="20" width="12" height="16" rx="2" fill="#edf1f6"/><path d="M5 24h6m-6 4h6m-6 4h6" stroke="#8da2b2"/>';
 const slip='<rect width="46" height="60" rx="3" fill="#fff" stroke="#9cabb9" stroke-width="1.5"/><path d="M8 12h30M8 23h30M8 29h21M8 39h30M8 45h23" stroke="#a0b0bf" stroke-width="2" stroke-linecap="round"/>';
 const bag='<rect width="58" height="78" rx="5" fill="#e9f5f8" fill-opacity=".72" stroke="#86a9b8" stroke-width="1.6"/><path d="M3 9h52M3 13h52" stroke="#79a8b5" stroke-width="2"/>';
 const cold='<rect width="37" height="52" rx="7" fill="#b9ddea" stroke="#6398b2" stroke-width="1.6"/><path d="M18.5 12v28M6 19l25 14M6 33l25-14" stroke="#f8fdff" stroke-width="2.5" stroke-linecap="round"/>';
 const check='<circle r="12" fill="#e0f2e9" stroke="#95c6ae"/><path d="m-5 0 4 4 7-9" fill="none" stroke="#328166" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
 let art='';
 if(kind==='supply-bags-labels')art='<path d="M22 22h98l-3 72q0 7-7 7H32q-7 0-7-7z" fill="#dbe2eb" stroke="#92a6b8" stroke-width="2"/><rect x="28" y="29" width="86" height="64" rx="4" fill="#eef2f6" stroke="#bccbd5" stroke-dasharray="4 3"/><path d="M23 22h96m-91 13h86" stroke="#94a7b6" stroke-width="2.4"/><g transform="translate(103 31)"><rect width="65" height="67" rx="4" fill="#fff" stroke="#a0afbd" stroke-width="1.7"/><text x="8" y="17" fill="#523883" font-size="12" font-family="Arial,sans-serif" font-weight="700">Fed<tspan fill="#ca672b">Ex</tspan></text><path d="M8 23h48M8 29h40M8 36h48" stroke="#a4b3c1" stroke-width="1.7"/><path d="M9 45v13m4-13v13m3-13v13m6-13v13m4-13v13m5-13v13m3-13v13m6-13v13m5-13v13m6-13v13" stroke="#506474" stroke-width="2"/></g>';
 else if(kind==='supply-cold-packs')art='<g transform="translate(43 25) rotate(-9 18.5 26) scale(1.35)">'+cold+'</g><g transform="translate(99 22) rotate(10 18.5 26) scale(1.35)">'+cold+'</g>';
 else if(kind==='cold')art='<rect x="20" y="14" width="150" height="91" rx="9" fill="#e5eaf0" stroke="#93a7b4" stroke-width="2"/><rect x="26" y="21" width="138" height="77" rx="5" fill="#f9fcfd" stroke="#b7c5cf" stroke-dasharray="4 3"/><g transform="translate(37 24) scale(.85)">'+bag+'<g transform="translate(21 19) scale(.9)">'+tube+'</g></g><g transform="translate(105 34)">'+cold+'</g><path d="M89 55h12" stroke="#879cab" stroke-width="1.5" stroke-dasharray="3 2"/>';
 else if(kind==='dry')art='<rect x="10" y="15" width="170" height="87" rx="8" fill="#fdfefe" stroke="#a1b3c2" stroke-width="1.6"/><path d="M15 24h160" stroke="#a1b3c2" stroke-width="2"/><rect x="19" y="32" width="73" height="61" rx="6" fill="#e3e8ee" stroke="#95a9b7" stroke-width="1.6"/><g transform="translate(36 37) scale(.9)">'+cold+'</g><g transform="translate(109 29) scale(.8)">'+bag+'<g transform="translate(7 14) scale(.9)">'+slip+'</g></g><g transform="translate(157 92)">'+check+'</g>';
 else if(kind==='bag')art='<g transform="translate(45 17)">'+bag+'<g transform="translate(21 17)">'+tube+'</g></g><g transform="translate(112 31)">'+slip+'</g><g transform="translate(156 88)">'+check+'</g>';
 else if(kind==='conditions')art='<rect x="29" y="24" width="90" height="74" rx="9" fill="#e5edf3" stroke="#9badbb" stroke-width="1.6"/><path d="M29 43h90" stroke="#a6b8c5" stroke-width="2"/><path d="M54 20v-7h40v7" fill="none" stroke="#819aa9" stroke-width="2"/><rect x="136" y="24" width="9" height="46" rx="4.5" fill="#fff" stroke="#829ba9" stroke-width="2"/><circle cx="140.5" cy="78" r="10" fill="#e6f0f5" stroke="#829ba9" stroke-width="2"/><path d="M140.5 42v34" stroke="#6398b2" stroke-width="4" stroke-linecap="round"/><g transform="translate(103 87)">'+check+'</g>';
 else if(kind==='activation')art='<rect x="34" y="20" width="122" height="78" rx="8" fill="#fff" stroke="#95adbd" stroke-width="1.8"/><path d="M34 37h122" stroke="#b5c5d0" stroke-width="1.8"/><rect x="46" y="48" width="37" height="35" rx="5" fill="#e8f1f5"/><path d="M64.5 55v21m-10-10h20" stroke="#729caf" stroke-width="3"/><path d="M96 51h43m-43 12h32m-32 12h43" stroke="#9caebc" stroke-width="3" stroke-linecap="round"/><g transform="translate(148 88)">'+check+'</g>';
 else if(kind==='parcel')art='<rect x="24" y="19" width="142" height="82" rx="8" fill="#fff" stroke="#9eacc0" stroke-width="2"/><path d="M29 29h132" stroke="#a0afc1" stroke-width="2"/><rect x="37" y="40" width="67" height="47" rx="5" fill="#e1e8ef" stroke="#9cadb9" stroke-width="1.5"/><g transform="translate(113 42) scale(.7)">'+slip+'</g><text x="70.5" y="63.5" text-anchor="middle" dominant-baseline="central" fill="#523883" font-size="12" font-family="Arial,sans-serif" font-weight="700">Fed<tspan fill="#ca672b">Ex</tspan></text><g transform="translate(155 88)">'+check+'</g>';
 else if(kind==='courier'||kind==='transport')art='<rect x="25" y="39" width="91" height="49" rx="6" fill="#dce8ee" stroke="#829ba9" stroke-width="2"/><path d="M116 51h23l22 22v15h-45z" fill="#f8fbfd" stroke="#829ba9" stroke-width="2"/><path d="M128 55h9l14 16h-23z" fill="#b7d8e7"/><circle cx="53" cy="90" r="10" fill="#71899a"/><circle cx="140" cy="90" r="10" fill="#71899a"/><rect x="50" y="48" width="39" height="28" rx="3" fill="#f9fcfd" stroke="#9caebc"/><path d="M69 48v28M50 57h39" stroke="#a6b7c3"/><g transform="translate(158 33)">'+check+'</g>';
 else art='<rect x="57" y="21" width="77" height="81" rx="7" fill="#fff" stroke="#8da4b4" stroke-width="1.8"/><rect x="79" y="15" width="34" height="13" rx="4" fill="#dfe8ee" stroke="#8da4b4"/><path d="m67 45 3 3 6-7m-9 21 3 3 6-7m-9 21 3 3 6-7" fill="none" stroke="#4e947e" stroke-width="2.4" stroke-linecap="round"/><path d="M84 45h38m-38 17h38m-38 17h27" stroke="#a7b8c4" stroke-width="2.5" stroke-linecap="round"/><g transform="translate(139 93)">'+check+'</g>';
 return '<svg viewBox="0 0 190 118" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect width="190" height="118" rx="12" fill="#f2f7fa"/>'+art+'</svg>';
}
function shippingSpecimenProcessing(mode,expanded=false){
 const [label,panels,container,...tags]={
  np:["Nasopharyngeal (NP)","Respiratory panels","White-top tube","Not for standalone Strep A"],
  throat:["Throat (oropharyngeal)","Respiratory panels","White-top tube","Required for standalone Strep A"],
  urine:["Urine","UTI and STI panels","White-top tube","Sterile cup for collection","Thick swab · mix 10 times"],
  genital:["Genital swab","STI panels","White-top tube","Vaginal swab for STI with Vaginitis"],
  stool:["Stool","GI-17 panel","White-top tube","Sterile cup for collection","Thick swab · visible stool on tip"],
  rectal:["Rectal swab","GI-17 panel","White-top tube"],
  wound:["Wound swab","Wound and fungal panels","White-top tube"],
  nail:["Nail clipping","Fungal panel","Sterile specimen cup"]
 }[mode];
 const heading='<span class="pmd-processing-main"><strong class="pmd-specimen-badge">'+e(label)+'</strong><span class="pmd-processing-tags"><span class="pmd-processing-panel">'+e(panels)+'</span></span></span>'+(tags.length?'<span class="pmd-processing-tags pmd-processing-notes">'+tags.map(tag=>'<span>'+e(tag)+'</span>').join('')+'</span>':'');
 return '<details class="pmd-shipping-processing pmd-processing-'+mode+'" aria-label="'+e(label)+' preparation"'+(expanded?' open':'')+'><summary class="pmd-processing-heading"><span class="pmd-processing-summary-copy">'+heading+'</span><span class="pmd-processing-tags pmd-processing-container-group"><span class="pmd-processing-container">'+pmdSpecimenIcon(mode==='nail'?'cup':'tube')+e(container)+'</span></span><span class="pmd-processing-toggle" aria-hidden="true"><svg viewBox="0 0 20 20" width="20" height="20" fill="none"><path d="m5 8 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span></summary><div class="pmd-processing-body">'+pmdStepCards(mode,true)+'</div></details>';
}
function shippingStepBody(kind,body){
 if(typeof body==="string")return '<p>'+(kind==='label'?e(body).replace('actual specimen source','<strong>actual specimen source</strong>')+'<span class="pmd-label-source"><strong>Source:</strong> Write the actual source on the label (e.g., urine, throat, NP swab, rectal swab).</span>':e(body))+'</p>';
 if(body.clinics){
  const addressFor=c=>{const address=window.LAB_SENDOUT_MARKETS?.clinicAddress?.(c.id);return address?'<div class="pmd-clinic-address"><span>'+e(address)+'</span>'+(body.copyAddress?'<button type="button" data-nc-pickup-copy="'+e(address)+'" aria-label="Copy address for '+e(c.name)+'">Copy address</button><span class="nc-pickup-status" role="status"></span>':'')+'</div>':'';};
  const contacts=rows=>'<div class="pmd-handoff-contact-grid">'+rows.map(([name,phone])=>'<div class="pmd-handoff-contact"><span>'+e(name)+'</span><b>'+e(phone)+'</b></div>').join('')+'</div>';
  return '<div class="pmd-handoff-content"><div class="pmd-clinic-pickup-routes" aria-label="Pickup by clinic"><strong class="pmd-clinic-pickup-list-title">Pickup by clinic</strong>'+body.clinics.map(c=>'<section class="pmd-clinic-pickup-route pmd-clinic-pickup-route--'+e(c.id)+'"><div class="pmd-clinic-pickup-heading"><span class="pmd-clinic-pickup-site"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>'+e(c.name)+'</span><strong>'+e(c.method)+'</strong></div>'+addressFor(c)+'<p class="pmd-clinic-pickup-instruction'+(c.id==='pa'?' pmd-clinic-pickup-instruction--action':'')+'">'+(c.id==='pa'?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>':'')+(c.time?'<strong class="pmd-clinic-pickup-time">'+e(c.time)+'</strong> ':'')+e(c.instruction)+'</p>'+(c.contacts?contacts(c.contacts)+'<p class="pmd-pickup-text-only"><strong>Text the pickup location only.</strong></p>'+(c.decisions?'<ul class="pmd-pickup-decisions">'+c.decisions.map(([condition,action])=>'<li><strong>'+e(condition)+'</strong> '+e(action)+'</li>').join('')+'</ul>':'')+(c.scheduledMessage?'<div class="pmd-pickup-chat-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5H4l2.2-4.6A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9 11h7m-7 4h4"/></svg><div><span>Once scheduled, post in the <strong>NorCal Sendout Log group:</strong></span><span class="pmd-pickup-chat-message">“'+e(c.scheduledMessage)+'”</span></div></div>':''):'')+'</section>').join('')+'</div></div>';
 }
 const actionList=items=>'<ul class="pmd-handoff-actions">'+items.map(([label,detail])=>'<li><strong>'+e(label)+'</strong>'+(detail?' <span>'+e(detail)+'</span>':'')+'</li>').join('')+'</ul>';
 return '<div class="pmd-handoff-content">'+(body.before?.length?actionList(body.before):'')+
 (body.contacts?'<div class="pmd-handoff-contacts"><strong>'+e(body.contactLabel||'Group text both contacts')+'</strong><div class="pmd-handoff-contact-grid">'+body.contacts.map(([name,phone])=>'<div class="pmd-handoff-contact"><span>'+e(name)+'</span><b>'+e(phone)+'</b></div>').join('')+'</div></div>':'')+
 (body.actions?.length?actionList(body.actions):'')+
 (body.note?'<div class="pmd-handoff-note'+(body.confirmed?' pmd-handoff-note--confirmed':'')+'"><strong>'+e(body.note[0])+'</strong> '+e(body.note[1])+'</div>':'')+'</div>';
}
function illustratedShipping(steps,local,coldPacking,norcal=false){
 const packingEnd=coldPacking?5:4;
 const phases=[['Collection',steps.slice(0,3),['collect','specimen-processing','label']],['Packing',steps.slice(3,packingEnd),coldPacking?['cold','dry']:['bag']],['Transport & handoff',steps.slice(packingEnd),local?['log','courier']:norcal?['log','parcel','transport','log']:coldPacking?['parcel','transport','log']:['activation','transport','log']]];
 let number=0;
 return '<div class="pmd-shipping-guide"><div class="pmd-shipping-phases">'+phases.map(([phase,rows,kinds],phaseIndex)=>'<section class="pmd-shipping-phase" data-pmd-phase="'+e(phase)+'"><h5><span>0'+(phaseIndex+1)+'</span>'+e(phase)+'</h5><ol class="pmd-shipping-grid" start="'+(number+1)+'">'+rows.map(([title,body,detail],i)=>{
  const n=++number,kind=kinds[i],specimen=kind==='specimen-processing';
  return '<li class="pmd-shipping-step'+(detail&&kind!=='transport'?' has-detail':'')+(kind==='cold'||kind==='dry'?' is-packing':'')+'" data-pmd-shipping-art="'+kind+'"><div class="pmd-shipping-step-main">'+(specimen?'':'<div class="pmd-shipping-art">'+shippingArt(kind)+'</div>')+'<div class="pmd-shipping-copy"><span class="pmd-shipping-number">STEP '+String(n).padStart(2,'0')+'</span><strong>'+e(title)+'</strong>'+shippingStepBody(kind,body)+(kind==='transport'?(detail||''):'')+'</div></div>'+(kind==='transport'?'':(detail||''))+'</li>';
 }).join('')+'</ol></section>').join('')+'</div></div>';
}
function regionalPacking(market){
 if(!["norcal","fl"].includes(market))return [];
 return [
  ["Pack the specimen with a cold pack","Place the securely closed, labeled PathMD swab tube in a sealed specimen bag. Put the bag inside the insulated PathMD transport bag with a cold pack. For nail clippings in a sterile cup, confirm specimen-specific transport conditions with PathMD."],
  ["Keep the printed lab slip dry","Place the printed Athena lab slip in a separate sealed plastic bag or in the outer FedEx bag, outside the insulated bag. Keep paperwork away from the cold pack and condensation."]
 ];
}
function pickupClosedNotice(text){
 const days=text.replace(/^No pickup\s*/i,'').replace(/\s*\(clinic closed\)\.?$/i,'').replace(/\.$/,'');
 return '<span class="pmd-pickup-closed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-12 4 6 4m0-4-6 4"/></svg><span><strong>No pickup: '+e(days)+'</strong><small>Clinic closed</small></span></span>';
}
function pmdSupplyArt(kind){
 return '<span class="pmd-supply-art" aria-hidden="true">'+(kind===0?pmdPicture('supply-tubes-swabs'):shippingArt(kind===1?'supply-bags-labels':'supply-cold-packs'))+'</span>';
}
function norcalSupplyLocations(market,clinic){
 if(market!=="norcal")return "";
 const locations=[
  ["sf","San Francisco",[
   ["Tubes and swabs (thick and thin)","Three blue bins on the wall, where the HTRX swabs used to be."],
   ["Insulated bags and FedEx labels","Black cabinet under the centrifuge."],
   ["Cold packs","Bin at the bottom of the freezer."]]],
  ["pa","Palo Alto",[
   ["Tubes and swabs (thick and thin)","Above the sink, where the HTRX swabs used to be."],
   ["Insulated bags and FedEx labels","Bottom drawer next to the sink."],
   ["Cold packs","Middle shelf of the freezer."]]]
 ];
 const selected=locations.filter(row=>row[0]===clinic);
 const visible=selected.length?selected:locations;
 return '<details class="pmd-supply-disclosure"><summary><span class="pmd-supply-disclosure-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg><strong>Where to find PathMD supplies</strong></span><span class="pmd-supply-disclosure-site">'+e(visible.length===1?visible[0][1]:'SF & PA')+'</span><span class="pmd-supply-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></summary><section class="pmd-pickup-directory pmd-supply-directory" aria-label="PathMD supply locations"><div class="pmd-pickup-grid'+(visible.length===1?' pmd-supply-single':'')+'">'+visible.map(([id,name,supplies])=>'<article class="pmd-pickup-location" data-pmd-supply-clinic="'+e(id)+'"><div class="pmd-pickup-clinic"><strong>'+e(name)+'</strong></div><dl class="pmd-supply-list">'+supplies.map(([label,location],i)=>'<div><dt>'+pmdSupplyArt(i)+e(label)+'</dt><dd>'+e(location)+'</dd></div>').join('')+'</dl></article>').join('')+'</div></section></details>';
}
function norcalPickupStep(clinic){
 const routes=[
  {id:"sf",name:"San Francisco",method:"Automatic pickup",time:"Every day, 4:00–6:30 PM",instruction:"No routine pickup request needed."},
  {id:"pa",name:"Palo Alto",method:"Group text required",instruction:"After the first specimen of the day, group text both contacts from the Sollis cell phone.",decisions:[["Pickup pending:","No additional text needed."],["Already picked up for the day:","Text for next-day pickup."]],scheduledMessage:"scheduled PathMD pickup",contacts:[["Alexa Antone","(510) 703-7045"],["Turquoise Glenn","(469) 722-1906"]]}
 ];
 const selected=routes.filter(r=>r.id===clinic);
 return ["FDC: Arrange pickup",{clinics:selected.length?selected:routes}];
}
function shipping(market=selectedMarket,clinic=selectedClinic,includeSchedules=true){
 const local=market==="socal";
 const packing=regionalPacking(market);
 const schedules=window.LAB_SENDOUT_MARKETS?.socalPickupSchedule("pathmd")||[];
 const selectedSchedules=clinic?schedules.filter(row=>row[0]===clinic):schedules;
 const pickupDirectory=selectedSchedules.length?'<section class="pmd-pickup-directory" aria-label="Clinic pickup schedules"><div class="pmd-pickup-dir-head"><strong>Pickup by clinic</strong><small>Automatic pickup · No request needed</small></div><div class="pmd-pickup-grid">'+selectedSchedules.map(([id,name,detail])=>{
  const match=detail.match(/^(Daily|Mon–Sat|Mon–Fri)(?: at |, | )?(.*?)(?:, |\. |\.$|$)(.*)$/i);
  const days=match?match[1]:'See schedule';
  const time=match?match[2]:detail;
  const location=match?match[3].replace(/^./,c=>c.toUpperCase()).replace(/\.$/,''):'';
  const [handoff,...exceptions]=location.split(/\. (?=No pickup)/i);
  const closed=handoff.startsWith('No pickup')?handoff:exceptions.join('. ');
  const note=handoff.startsWith('No pickup')?'':handoff;
  return '<article class="pmd-pickup-location" data-pmd-pickup-clinic="'+e(id)+'"><div class="pmd-pickup-clinic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><strong>'+e(name)+'</strong></div><div class="pmd-pickup-time"><small>'+e(days)+'</small><b>'+e(time)+'</b></div>'+(note?(/lockbox/i.test(note)?'<div class="pmd-lockbox-callout"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg><span><strong>LOCKBOX</strong><span>'+e(/after 6 PM/i.test(note)?'Use the designated lockbox after 6 PM (clinic closing).':/after closing/i.test(note)?'Use the designated lockbox after closing.':'Place specimens in the designated lockbox.')+'</span></span></div>':/^inside the lab$/i.test(note)?'<div class="pmd-lockbox-callout pmd-lab-handoff-callout"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M9 3h6M10 3v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8" stroke-linecap="round" stroke-linejoin="round"/></svg><span><strong>INSIDE THE LAB</strong><span>Place specimens inside the lab.</span></span></div>':'<p class="pmd-pickup-handoff">'+e(note)+'</p>'):'')+(closed?pickupClosedNotice(closed):'')+'</article>';
 }).join('')+'</div></section>':'<p>Confirm your clinic’s approved pickup schedule.</p>';
 const base=[
  ["Collect into the correct specimen container","Use one PathMD white-top tube per swab-based panel. Place nail clippings directly into a sterile cup. See Step 02 for specimen-specific preparation.",norcalSupplyLocations(market,clinic)],
  ["Prepare the specimen","Choose the preparation for the ordered specimen source. If sending multiple specimens, prepare each separately.",["np","throat","urine","genital","stool","rectal","wound","nail"].map(mode=>shippingSpecimenProcessing(mode)).join("")+respiratorySiteNote()],
  ["Label the specimen container","Apply the patient’s Dymo label with first and last name and DOB to the tube or sterile cup. Record collection date and time, the actual specimen source, and collector initials."],
  ...(packing.length?packing:[
   ["Prepare specimen bag","Secure the specimen container and include any required requisition and demographic documentation. Maintain the required specimen temperature until pickup."]
  ])
 ];
 const steps=local?base.concat([
  ["Complete the Lab Sendout Log","Document the receiving lab and packed specimen bag in the Lab Sendout Log before placing specimens for pickup."],
  ["Automatic local courier pickup","No pickup request is needed. Place specimens in the designated pickup area on your clinic’s scheduled operating days. La Cienega has no weekend pickup; Manhattan Beach has no Sunday pickup.",includeSchedules?pickupDirectory:""]
 ]):packing.length?base.concat([
  ...(market==="norcal"?[["Lab Personnel / RN: Complete the Sendout Log","Complete the NorCal Sendout Log after specimens are packed and before sealing the outer FedEx bag.",'<button type="button" class="pmd-route-link pmd-sendout-log-link" data-go="sendout-log">Open Sendout Log <span aria-hidden="true">→</span></button>']]:[]),
  market==="norcal"?["FDC: Prepare the FedEx package",{actions:[
   ["Place inside the outer FedEx bag:","Insulated PathMD bag and protected printed lab slip."],
   ["Seal the outer bag."],
   ["Attach the correct PathMD FedEx shipping label."]
  ]}]:["Prepare the FedEx package","Place the insulated PathMD bag and protected printed lab slip inside the outer FedEx shipping bag. Seal the outer bag and attach the correct PathMD FedEx shipping label."],
  market==="norcal"?norcalPickupStep(clinic):["Schedule FedEx pickup","Call FedEx and say ‘Schedule a pickup.’ Have the shipping label or tracking number, clinic address, package count, ready time and closing time available. Confirm the pickup window and keep the specimen at the required temperature until handoff.",'<div class="pmd-fedex-phone"><span class="pickup-fedex-wordmark" aria-hidden="true"><span>Fed</span><span>Ex</span></span><span>Call for pickup required</span><a href="tel:+18004633339">800-463-3339</a></div>'],
  market==="norcal"?["FDC: Verify actual pickup",{
   actions:[
    ["Record the pickup confirmation","in the Sendout Log."],
    ["Check that the courier collected the specimens","before clinic closing."],
    ["If pickup has not occurred,",clinic==="sf"?"group text Alexa Antone (510) 703-7045 and Turquoise Glenn (469) 722-1906 to follow up.":"follow up in the group text."]
   ],
   note:["✅ Only after confirming actual pickup:","React to the corresponding entry in the NorCal Sendout Log group chat."],
   confirmed:true
  }]:["Document FedEx handoff","Record the FedEx tracking number and pickup confirmation in the Sendout Log."]
 ]):base.concat([
  ["Verify service activation","Confirm whether PathMD and the courier service are activated at this clinic."],
  ["Confirm transport procedure","Follow the local authorized shipping or pickup procedure; no pickup window is configured here."],
  ["Document handoff","Record the confirmed carrier, tracking or pickup confirmation in the Sendout Log."]
 ]);
 const optional=packing.length?'<details class="pmd-vendor-rates pmd-fedex-reference"><summary><span><strong>FedEx packaging reference</strong><small>PathMD vendor quick-guide details</small></span><span class="pmd-vendor-chevron" aria-hidden="true"></span></summary>'+
  '<div class="pmd-vendor-price-note">The supplied PathMD Quick Guide describes a silver temperature-control bag with two frozen ice packs, placed inside a labeled FedEx bag. Keep the printed lab slip outside the insulated bag and dry.</div></details>':'';
 return '<div class="pmd-critical"><strong>Critical specimen labeling</strong><p>The vendor quick guide states that specimens missing the patient first and last name or date of birth directly on the tube are automatically rejected. Label sterile cups directly as well.</p></div>'+
 '<div class="pmd-section-lead"><h4>'+(local?"Collection & local courier":packing.length?"Collection & FedEx shipping":"Collection & transport")+'</h4><p>'+(packing.length?'Pack the specimen for FedEx shipping and protect the printed lab slip from moisture.':local?'Follow your clinic’s automatic pickup schedule. No scheduling is required.':'Verify collection requirements and use the approved route for your clinic.')+'</p></div>'+
 '<div class="pmd-shipping-route"><span>'+e(local?'SoCal':market==='norcal'?'NorCal':market==='fl'?'Florida':'Select market')+'</span><strong>'+e(local?'Automatic local courier pickup':market==='norcal'?(clinic==='sf'?'Daily pickup · 4:00–6:30 PM':clinic==='pa'?'Group text · Pickup request required':'SF: Daily pickup · PA: Group text'):packing.length?'FedEx shipping · Call for pickup required':'Clinic-approved transport')+'</strong></div>'+illustratedShipping(steps,local,packing.length>0,market==="norcal")+
 '<div class="pmd-inline-note pmd-shipping-final"><strong>Before sending:</strong> '+(packing.length?'Check the cold pack, dry paperwork, sealed FedEx bag and shipping label. Record the tracking number and pickup confirmation.':local?'Complete the Lab Sendout Log before staging specimens for automatic pickup.':'Confirm the current PathMD kit, specimen handling and clinic-specific transport procedure. Record the handoff.')+'</div>'+
 optional;
}
// Reuse the same shipping renderer and panel metadata in the workflow details.
function workflowReference(market){
 if(!["socal","norcal","fl"].includes(market))return "";
 return '<div class="pmd-workflow-reference"><div class="pmd-workflow-overview"><div><span class="pmd-mini-label">ORDERING · DEFAULT</span><strong>Order in Athena</strong><p>Select the corresponding PCR PathMD order set. Use paper requisitions as backup or when required.</p></div><div><span class="pmd-mini-label">RESULTS · AFTERCARE</span><strong>Results go to the member’s chart</strong><p>Results will not automatically match to the Athena order. Review and reconcile the unmatched order during aftercare.</p></div></div>'+
 '<details class="pmd-workflow-orders"><summary>All '+panels.length+' Athena order sets &amp; suggested ICD-10 codes</summary><p class="pmd-coding-note">Use only codes supported by the member’s documented condition or reason for testing. Coverage is not guaranteed.</p><div class="pmd-workflow-order-list">'+panels.map(p=>'<div><strong>'+e(p.order)+'</strong>'+suggestedCodes(p)+(p.category==='Respiratory'?'<small>'+e(pmdSpecimenSource(p).label)+'</small>':'')+'</div>').join('')+'</div></details>'+
 shipping(market,null,false)+
 '<section class="pmd-workflow-results"><h4>Aftercare &amp; results</h4>'+resultSteps()+'</section>'+
 '<button type="button" class="pmd-route-link pmd-workflow-full-link" data-go="sendout" data-target-tab="pathmd">Open full PathMD test menu &amp; guide <span aria-hidden="true">→</span></button></div>';
}
// Schematic result flow, not a depiction of the actual Athena interface.
function resultArt(kind){
 const text=(x,y,label,color='#385b71',size=10)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="700" fill="'+color+'">'+label+'</text>';
 const paper='<rect x="0" y="0" width="56" height="72" rx="6" fill="#fff" stroke="#7897ae" stroke-width="1.6"/><path d="M40 0v15h16" fill="#e5edf4" stroke="#7897ae" stroke-width="1.4"/><rect x="9" y="13" width="23" height="5" rx="2" fill="#7499b4"/><path d="M10 29h35M10 37h28M10 45h35M10 53h22" stroke="#acbfcd" stroke-width="2" stroke-linecap="round"/>';
 const check='<circle r="10" fill="#dff2e8" stroke="#7eb89d" stroke-width="1.5"/><path d="m-4 0 3 3 6-7" fill="none" stroke="#27805d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
 const panel='<rect width="86" height="76" rx="7" fill="#fff" stroke="#91a8bb" stroke-width="1.6"/><path d="M0 17h86" stroke="#c4d3df"/><circle cx="9" cy="9" r="2" fill="#88a8bb"/><circle cx="16" cy="9" r="2" fill="#b4c7d4"/><circle cx="23" cy="9" r="2" fill="#b4c7d4"/>';
 let art='';
 if(kind==='delivery')art='<g transform="translate(25 18)">'+paper+'</g>'+text(53,104,'PathMD report')+
  '<path d="M90 52h48m-8-7 8 7-8 7" fill="none" stroke="#648fac" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'+text(113,40,'FAX','#557c99',9)+
  '<g transform="translate(151 17)">'+panel+'<rect x="12" y="29" width="62" height="34" rx="4" fill="#e9f2f8" stroke="#c0d5e3"/><path d="M21 39h41M21 46h30M21 53h36" stroke="#86a9be" stroke-width="2" stroke-linecap="round"/><g transform="translate(75 64)">'+check+'</g></g>'+text(194,107,'Athena');
 else if(kind==='matching')art='<g transform="translate(14 15)">'+panel+'<circle cx="18" cy="34" r="7" fill="#a9bfd5"/><path d="M8 50q10-14 20 0" fill="#a9bfd5"/><path d="M36 33h38M36 42h30M12 60h62" stroke="#a0b2c6" stroke-width="2" stroke-linecap="round"/><g transform="translate(74 65)">'+check+'</g></g>'+text(57,106,'Member chart')+
  '<path d="M102 45h30" stroke="#78a995" stroke-width="2.2" stroke-linecap="round"/><path d="m108 40-6 5 6 5" fill="none" stroke="#78a995" stroke-width="2"/>'+
  '<g transform="translate(136 18) scale(.72)">'+paper+'</g>'+text(156,106,'Result')+
  '<path d="M179 45h20" stroke="#b99a72" stroke-width="2" stroke-dasharray="4 4"/><rect x="202" y="25" width="62" height="60" rx="6" fill="#fffaf3" stroke="#d2b08a" stroke-width="1.5"/><path d="M212 39h40M212 47h31M212 55h36" stroke="#c4ac92" stroke-width="2" stroke-linecap="round"/><circle cx="233" cy="72" r="9" fill="#faead6" stroke="#d7b183"/><path d="m229 68 8 8m0-8-8 8" stroke="#a87542" stroke-width="2" stroke-linecap="round"/>'+text(233,101,'Not matched','#956b3e',9)+text(233,112,'with order','#956b3e',9);
 else if(kind==='review')art='<g transform="translate(30 18)">'+paper+'</g>'+text(58,106,'Result')+
  '<g transform="translate(194 18)">'+paper+'</g>'+text(222,106,'Original order')+
  '<path d="M94 54h92" stroke="#9fbdaf" stroke-width="2" stroke-dasharray="5 5"/><circle cx="140" cy="50" r="27" fill="#f9fdfa" stroke="#82a995" stroke-width="2.5"/><path d="m159 70 18 18" stroke="#68967f" stroke-width="7" stroke-linecap="round"/><path d="m129 50 8 8 15-17" fill="none" stroke="#3f8c68" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+text(140,106,'Review &amp; reconcile','#417960',9);
 return '<svg viewBox="0 0 280 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect x="1" y="1" width="278" height="120" rx="10" fill="'+(kind==='matching'?'#f0edf7':kind==='review'?'#eaf4ee':'#eaf2f8')+'"/>'+art+'</svg>';
}
function resultSteps(){
 return '<div class="pmd-result-layout"><div class="pmd-aftercare-flow">'+[
  ['delivery','RESULT DELIVERY','Automatically faxed via Athena','Final PathMD results are automatically received by fax through Athena.'],
  ['matching','CHART MATCHING','Matched to the member’s chart, not the order','Athena matches the faxed result to the correct member chart using the member’s <strong>full name and date of birth</strong>. Ensure these identifiers are correct on the order and accompanying paperwork. The result will not automatically match to the original Athena order.'],
  ['review','AFTERCARE FOLLOW-UP','Review and reconcile the result','Confirm the result is in the correct member’s chart and corresponds to the requested panel. Review and reconcile the unmatched order according to the clinic’s aftercare workflow.']
 ].map(([kind,label,title,body],i)=>'<section class="pmd-aftercare-card pmd-result-'+kind+'" data-pmd-result-art="'+kind+'"><span class="pmd-result-stage"><b>0'+(i+1)+'</b>'+label+'</span><div class="pmd-result-art">'+resultArt(kind)+'</div><div class="pmd-result-copy"><h5>'+e(title)+'</h5><p>'+body+'</p></div></section>') .join('')+'</div></div>';
}
function interpretationReference(){
 return '<details class="pmd-aftercare-reference pmd-interpretation" open><summary><strong>Vendor report interpretation reference</strong><span class="pmd-interpretation-chevron" aria-hidden="true">⌄</span></summary>'+
 '<div class="pmd-interpretation-body"><h5>Antibiotic recommendations</h5><p>The vendor guide organizes antibiotic options into <strong>first-line, second-line and third-line (when applicable)</strong> recommendations.</p>'+
 '<p class="pmd-pathogen-review"><strong>Multiple detected pathogens:</strong> Review each pathogen individually.</p>'+
 '<div class="pmd-interpretation-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01" stroke-linecap="round"/></svg><div><strong>Decision support only, not automatic treatment orders</strong><p>Clinical decisions depend on the provider’s assessment, specimen source, allergies and any relevant susceptibility testing.</p></div></div></div></details>';
}
function results(){
 return '<div class="pmd-section-lead"><h4>Aftercare &amp; results</h4><p>PathMD results go to the member’s chart but will not automatically match to the Athena order.</p></div>'+
 resultSteps()+
 interpretationReference();
}
function pricing(){
 return '<div class="pmd-cap-policy"><div><span>CLINIC CASH-PAY CAP</span><strong>$125 <small>/ test maximum</small></strong></div><p>This is the Sollis cash-pay maximum per PathMD test, not the price of every assay. Confirm the current cap, member eligibility and actual charge with the billing owner before quoting.</p></div>'+
 '<details class="pmd-vendor-rates" open><summary><span><strong>Vendor list prices (reference only)</strong><small>2026 rate sheet · Not the clinic cash-pay rate</small></span><span class="pmd-vendor-chevron" aria-hidden="true"></span></summary>'+
 '<div class="pmd-vendor-price-note">These are vendor list prices from the uploaded schedule. Amounts over $125 are NOT the clinic rate and do not override the per-test cap.</div>'+
 '<div class="pmd-rate-list">'+rates.map(([name,price])=>'<div class="pmd-rate-row"><span>'+e(name)+'</span><strong>'+e(price)+'</strong></div>').join("")+'</div></details>'+
 '<div class="pmd-inline-note"><strong>Eligibility:</strong> The vendor schedule describes uninsured/self-pay eligibility and states payment is due at service. Confirm clinic-approved payment instructions and applicable billing terms. Do not store payment card details here.</div>';
}
function renderContent(){return tab==="menu"?menu():tab==="compare"?compare():tab==="ordering"?ordering():tab==="shipping"?shipping():tab==="results"?results():pricing();}
function referenceDocumentIcon(kind){
 const art=kind==='guide'?'<path d="M10 12h13M10 17h13M10 22h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="24" cy="26" r="6" fill="#fff" stroke="currentColor" stroke-width="1.4"/><path d="m21.5 26 1.7 1.7 3.4-3.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>':kind==='menu'?'<path d="M15 12h9M15 17h9M15 22h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="9" y="10.5" width="3" height="3" rx=".6" fill="currentColor"/><rect x="9" y="15.5" width="3" height="3" rx=".6" fill="currentColor"/><rect x="9" y="20.5" width="3" height="3" rx=".6" fill="currentColor"/>':'<circle cx="17" cy="19" r="7" fill="#fff" stroke="currentColor" stroke-width="1.4"/><path d="M19.5 16.5h-4a1.5 1.5 0 0 0 0 3h3a1.5 1.5 0 0 1 0 3h-4M17 14.5v10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
 return '<span class="pmd-download-icon pmd-doc-'+kind+'" aria-hidden="true"><svg viewBox="0 0 36 36" fill="none"><path d="M9 4h13l6 6v19a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z" fill="#fff" stroke="currentColor" stroke-width="1.5"/><path d="M22 4v6h6" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'+art+'</svg><small>PDF</small></span>';
}
function render(){
 return '<section class="pmd-reference" id="pathmd-reference" aria-label="PathMD searchable laboratory reference">'+
 '<div class="pmd-reference-head"><div><h3>Test menus &amp; workflows</h3></div><span class="pmd-source-chip">'+panels.length+' panels</span></div>'+
 '<div class="pmd-tabs" role="tablist" aria-label="PathMD reference sections">'+tabOptions.map(([id,label])=>
  '<button type="button" role="tab" id="pmd-tab-'+id+'" data-pmd-tab="'+id+'" aria-selected="'+(id===tab)+'" aria-controls="pmd-tab-panel" tabindex="'+(tab===id?'0':'-1')+'" class="pmd-tab'+(tab===id?' is-active':'')+'">'+e(label)+'</button>').join("")+'</div>'+
 '<div id="pmd-tab-panel" role="tabpanel" aria-labelledby="pmd-tab-'+tab+'" tabindex="0" class="pmd-tab-panel">'+renderContent()+'</div>'+
 '<details class="pmd-downloads" open><summary class="pmd-downloads-summary"><strong>Reference documents</strong><span>3 PDFs</span><span class="pmd-expand-arrow" aria-hidden="true"></span></summary><p class="pmd-downloads-caption">View the current test menu, vendor guidance and Sollis cash-pay reference.</p>'+
 '<div class="pmd-download-grid">'+
 '<a target="_blank" rel="noopener noreferrer" href="assets/reference-pdfs/pathmd-order-shipping-reference.pdf">'+referenceDocumentIcon('guide')+'<span><strong>Vendor quick-guide summary</strong><small>Legacy portal &amp; FedEx reference, not the current Sollis ordering workflow</small></span><span aria-hidden="true">↗</span></a>'+
 '<a target="_blank" rel="noopener noreferrer" href="assets/reference-pdfs/pathmd-test-menu-index.pdf">'+referenceDocumentIcon('menu')+'<span><strong>Sollis Health Menu</strong><small>12 current panels · original vendor PDF</small></span><span aria-hidden="true">↗</span></a>'+
 '<a target="_blank" rel="noopener noreferrer" href="assets/reference-pdfs/pathmd-cash-pay-cap-reference.pdf">'+referenceDocumentIcon('billing')+'<span><strong>Cash-pay cap</strong><small>$125 maximum per test</small></span><span aria-hidden="true">↗</span></a>'+
 '</div></details>'+
 '<div class="pmd-source-foot"><strong>Source references</strong><span>PathMD Sollis Health Menu, pages 1–2 (December 2026) · Athena order set screenshot · PathMD / Sollis Health EMR Ordering Reference (suggested ICD-10) · PathMD Portal, Paper Requisition, Shipping &amp; Results Quick Guide · 2026 Patient Cash Pay Fee Schedule</span></div>'+
 '</section>';
}
function refresh(focusTab=false){
 closeComparePicker();
 const old=document.getElementById("pathmd-reference");
 if(!old)return;
 old.outerHTML=render();
 if(focusTab)document.querySelector(".pmd-tab.is-active")?.focus({preventScroll:true});
}
let comparePicker=null;
function closeComparePicker(restore=false){
 if(!comparePicker)return;
 const {trigger,popup}=comparePicker;comparePicker=null;
 trigger.setAttribute("aria-expanded","false");trigger.removeAttribute("aria-controls");
 if(typeof popup.hidePopover==="function"&&popup.matches(":popover-open"))popup.hidePopover();
 popup.remove();
 if(restore&&trigger.isConnected)trigger.focus({preventScroll:true});
}
function placeComparePicker(){
 if(!comparePicker)return;
 const {trigger,popup}=comparePicker;
 if(!trigger.isConnected){closeComparePicker();return;}
 const r=trigger.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=window.innerHeight;
 if(r.bottom<0||r.top>vh){closeComparePicker();return;}
 const width=Math.min(Math.max(r.width,265),vw-24),down=vh-r.bottom-18,up=r.top-18,above=down<180&&up>down;
 const height=Math.max(80,Math.min(360,above?up:down));
 Object.assign(popup.style,{width:width+"px",left:Math.max(12,Math.min(r.left,vw-width-12))+"px",maxHeight:height+"px",top:above?"auto":(r.bottom+6)+"px",bottom:above?(vh-r.top+6)+"px":"auto"});
}
function openComparePicker(trigger){
 if(comparePicker?.trigger===trigger){closeComparePicker(true);return;}
 closeComparePicker();
 const index=Number(trigger.dataset.pmdCompare);
 const popup=document.createElement("div");
 popup.id="pmd-compare-portal";popup.className="pmd-compare-portal";popup.setAttribute("role","listbox");popup.setAttribute("aria-label","Choose panel "+(index+1));
 if(typeof popup.showPopover==="function")popup.setAttribute("popover","manual");
 popup.innerHTML=categoryOptions.filter(c=>c!=="All").map(c=>'<div role="group" aria-label="'+e(c)+'"><div class="pmd-portal-group">'+e(c)+'</div>'+panels.filter(p=>p.category===c).map(p=>'<button type="button" role="option" class="lc-orders-market-option pmd-portal-option" data-pmd-compare-choice="'+e(p.id)+'" aria-selected="'+(p.id===compareIds[index])+'"'+(p.id===compareIds[1-index]?' disabled aria-disabled="true"':'')+'><span>'+e(p.name)+'</span>'+(p.id===compareIds[index]?'<span class="pmd-portal-check" aria-hidden="true">✓</span>':p.id===compareIds[1-index]?'<small>Other panel</small>':'')+'</button>').join('')+'</div>').join('');
 document.body.append(popup);comparePicker={trigger,popup,index};trigger.setAttribute("aria-expanded","true");trigger.setAttribute("aria-controls",popup.id);
 if(typeof popup.showPopover==="function")popup.showPopover();
 placeComparePicker();popup.querySelector('[aria-selected="true"]')?.focus({preventScroll:true});
}
document.addEventListener("click",event=>{
 const choice=event.target.closest("[data-pmd-compare-choice]");
 if(choice&&comparePicker){
  if(choice.disabled)return;
  const {index}=comparePicker;compareIds[index]=choice.dataset.pmdCompareChoice;closeComparePicker();refresh();document.querySelector('[data-pmd-compare="'+index+'"]')?.focus({preventScroll:true});return;
 }
 const trigger=event.target.closest("#pathmd-reference [data-pmd-compare]");
 if(trigger){openComparePicker(trigger);return;}
 if(comparePicker&&!comparePicker.popup.contains(event.target))closeComparePicker();
 const detail=event.target.closest("#pathmd-reference [data-pmd-detail]");
 if(detail){
  const target=document.getElementById(detail.getAttribute("aria-controls"));
  if(target){const open=detail.getAttribute("aria-expanded")!=="true";detail.setAttribute("aria-expanded",String(open));target.hidden=!open;}
  return;
 }
 const copy=event.target.closest("#pathmd-reference [data-pmd-copy]");
 if(copy){
  const p=panels.find(p=>p.id===copy.dataset.pmdCopy);
  if(p){
   const original=copy.dataset.originalLabel||(copy.dataset.originalLabel=copy.textContent);
   const fallback=()=>{const t=document.createElement("textarea");t.value=p.order;t.style.position="fixed";t.style.opacity="0";document.body.append(t);t.select();let ok=false;try{ok=document.execCommand("copy");}catch(_){}t.remove();return ok;};
   const done=ok=>{
    if(!copy.isConnected)return;
    clearTimeout(copy._copyReset);
    copy.textContent=ok?"✓ Copied":"Select text to copy";
    copy.classList.toggle("lc-copy-confirmed",ok);
    if(ok)copy.dispatchEvent(new CustomEvent("labcentral:copy-confirmed",{bubbles:true}));
    copy._copyReset=setTimeout(()=>{if(copy.isConnected){copy.textContent=original;copy.classList.remove("lc-copy-confirmed");}},1800);
   };
   if(navigator.clipboard?.writeText)navigator.clipboard.writeText(p.order).then(()=>done(true),()=>done(fallback()));else done(fallback());
  }return;
 }
 const preset=event.target.closest("#pathmd-reference [data-pmd-preset]");
 if(preset){compareIds=preset.dataset.pmdPreset.split(",").slice(0,2);refresh();document.querySelector('[data-pmd-preset="'+preset.dataset.pmdPreset+'"]')?.focus({preventScroll:true});return;}
 const compareView=event.target.closest("#pathmd-reference [data-pmd-compare-view]");
 if(compareView){compareDifferencesOnly=compareView.dataset.pmdCompareView==="differences";refresh();document.querySelector('[data-pmd-compare-view="'+compareView.dataset.pmdCompareView+'"]')?.focus({preventScroll:true});return;}
 const tabBtn=event.target.closest("#pathmd-reference [data-pmd-tab]");
 if(tabBtn){
  if(setTab(tabBtn.dataset.pmdTab))refresh(true);
  return;
 }
 const filter=event.target.closest("#pathmd-reference [data-pmd-category]");
 if(filter){selectedPanelId="";category=filter.dataset.pmdCategory;refresh();document.querySelector('[data-pmd-category="'+CSS.escape(category)+'"]')?.focus({preventScroll:true});return;}
 if(event.target.closest("#pathmd-reference [data-pmd-clear]")){selectedPanelId="";query="";category="All";refresh();document.querySelector("#pmd-test-search")?.focus({preventScroll:true});}
});
window.addEventListener?.("resize",placeComparePicker);
window.addEventListener?.("scroll",event=>{if(comparePicker&&!comparePicker.popup.contains(event.target))placeComparePicker();},true);
window.addEventListener?.("hashchange",()=>{closeComparePicker();if(pathmdURL())tab=readTab();});
document.addEventListener("input",event=>{
 if(event.target?.id!=="pmd-test-search")return;
 query=event.target.value;
 selectedPanelId="";
 const results=document.getElementById("pmd-menu-results");
 if(results)results.innerHTML=menuCards();
});
document.addEventListener("keydown",event=>{
 if(comparePicker){
  if(event.key==="Escape"){event.preventDefault();closeComparePicker(true);return;}
  if(event.key==="Tab"){closeComparePicker(true);return;}
  if(["ArrowDown","ArrowUp","Home","End"].includes(event.key)){
   event.preventDefault();const opts=[...comparePicker.popup.querySelectorAll("button:not(:disabled)")],i=opts.indexOf(document.activeElement);
   opts[event.key==="Home"?0:event.key==="End"?opts.length-1:event.key==="ArrowDown"?(i+1)%opts.length:(i-1+opts.length)%opts.length]?.focus();return;
  }
 }
 const tabBtn=event.target.closest("#pathmd-reference .pmd-tab");
 if(!tabBtn||!["ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;
 event.preventDefault();
 const ids=tabOptions.map(x=>x[0]),i=ids.indexOf(tabBtn.dataset.pmdTab);
 setTab(event.key==="ArrowRight"?ids[(i+1)%ids.length]:event.key==="ArrowLeft"?ids[(i-1+ids.length)%ids.length]:event.key==="Home"?ids[0]:ids[ids.length-1]);
 refresh(true);
});
function searchForPathogen(term){
 selectedPanelId="";
 query=String(term||"");
 category="All";
 setTab("menu");
}
function openMenu(){
 selectedPanelId="";
 setTab("menu");
 const root=document.getElementById("pathmd-reference");
 if(root)refresh(false);
 const target=document.getElementById("pmd-test-search")||document.getElementById("pathmd-reference");
 target?.scrollIntoView?.({behavior:"smooth",block:"start"});
}
function selectPanel(id,term){
 const chosen=panels.find(p=>p.id===String(id||""));
 if(!chosen)return false;
 selectedPanelId=chosen.id;
 category="All";
 query=String(term||"");
 // Preserve the originating search when it matches the PathMD menu's own index.
 // Otherwise show all menus so the selected card remains visible.
 if(query&&!searchText(chosen).includes(safeSearch(query.trim())))query="";
 setTab("menu");
 return true;
}
window.LAB_PATHMD_REFERENCE={pickupClosedNotice,workflowReference,regionalPacking,norcalPickupCards:()=>shippingStepBody('transport',{...norcalPickupStep(null)[1],copyAddress:true}),procedureForPrint:()=>ordering()+shipping()+results(),specimenIcon:pmdSpecimenIcon,panelIcon:id=>{const panel=panels.find(p=>p.id===id);return panel?panelTitleIcon(panel):"";},render,openMenu,setLocation,searchForPathogen,selectPanel,panels,prices:rates};
})();