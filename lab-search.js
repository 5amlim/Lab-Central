/* Lab Central unified search. Uses active page metadata and published resource links.
   Never parse patient data, query external services, or infer clinical instructions. */
(function(){
'use strict';
const CATEGORIES=['Documents','Tools','In-house testing','Sendout testing','Workflows','Quality & compliance'];
const E=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','"':'&#39;'}[c]));
function norm(s){
 return String(s||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
 .replace(/\b(?:zero\s*[/\-]\s*)?one[\s-]*hour\b/g,'1h')
 .replace(/\b(?:zero\s*[/\-]\s*)?two[\s-]*hour\b/g,'2h')
 .replace(/\b0\s*[/\-]\s*1[\s-]*(?:hours?|hrs?|h)\b/g,'1h')
 .replace(/\b0\s*[/\-]\s*2[\s-]*(?:hours?|hrs?|h)\b/g,'2h')
 .replace(/\b1[\s-]*(?:hours?|hrs?|h)\b/g,'1h')
 .replace(/\b2[\s-]*(?:hours?|hrs?|h)\b/g,'2h')
 .replace(/\b60\s*(?:minutes?|mins?)\b/g,'1h')
 .replace(/\b120\s*(?:minutes?|mins?)\b/g,'2h')
 .replace(/\bhs[\s-]*tni\b/g,'hstni')
 .replace(/\bnt[\s-]*pro[\s-]*bnp\b/g,'ntprobnp')
 .replace(/[^a-z0-9]+/g,' ').trim();
}
const items=[
 // Workflow destinations which do not appear as individual instrument guides.
 ['Tools','eGFR calculator','2021 CKD-EPI creatinine-based estimated GFR, race-free; G1 through G5','egfr gfr renal kidney function ckd epi creatinine estimate glomerular filtration calculator','\x23piccolo/egfr-calculator'],
 ['Tools','Troponin pathway (0/1h and 0/2h)','PATHFAST high-sensitivity troponin I: routine 1-hour and provider-authorized 2-hour fallback chest pain pathways','troponin trop hstni hs tni hs ctni chest pain acs heart score 0/1h 0/2h 1h 2h 1 hour 2 hour one hour two hour 60 minute 120 minute serial testing delta pathway repeat','\x23pathfast/chest-pain'],
 ['Tools','Lab calculators and collection guides','Quest, Labcorp, Cedars and specialty molecular sendout references','calculator tube volume order of draw specimen collection sendout search test code','\x23calculators'],
 ['Tools','Quest specimen calculator','Quest test codes, tube volumes and specimen processing','quest calculator tubes lab calculator quest diagnostics','https://5amlim.github.io/Lab-Calculator/'],
 ['Tools','Labcorp specimen calculator','Labcorp test codes, tube volumes and specimen processing','labcorp calculator specimen tubes','https://5amlim.github.io/Lab-Calculator/labcorp.html'],
 ['Tools','Cedars specimen calculator','Southern California Cedars collection and sendout requirements','cedars cedars sinai calculator container tubes testing','https://5amlim.github.io/Lab-Calculator/cedars.html','socal'],
 ['Tools','Lab container gallery','Collection tube, swab and kit visual reference','tube types order of draw tube gallery transport containers specimen collection','\x23lab-container-gallery'],
 ['Tools','Athena in-house order directory','Search available in-house point-of-care test names and order sets','athena order sets internal analyzer point of care','\x23order-sets/in-house'],
 ['Tools','Athena sendout order directory','Sendout test ordering directory and requisition guidance','athena orders quest labcorp cedars external requisition','\x23order-sets/sendout'],
 ['Workflows','Athena ordering workflows','How to place and route in-house and sendout laboratory orders','order workflow requisition provider rn lab personnel central account','\x23orders'],
 ['Workflows','Athena specimen label printing','Print patient specimen labels from Quickview Registration Single Label','athena print patient labels tube sticker specimen container single label registration quickview dymo printer software','\x23athena-ehr/labels'],
 ['Workflows','Athena upload lab requisition','Upload and classify a lab requisition as Clinical Document LAB REQUISITION','athena add document import fax requisition classification lab req internal note 1 of 1','\x23athena-ehr/documents'],
 ['Workflows','Athena upload Lab Calculator PDF','Classify the laboratory collection calculator as Clinical Document LAB FLOWSHEET','athena lab calculator flowsheet classification document upload pdf quest labcorp cedars','\x23athena-ehr/documents'],
 ['Workflows','Lab sendout and courier tracking','Receiving labs, lockboxes (if applicable), pickup schedules and specimens','courier pathmd ups quest labcorp cedars pickup shipping track bag log transportation','\x23sendout'],
 ['Workflows','Quest Diagnostics laboratory reference','Collection resources, take-home kit preparation and pickup','quest sendout patient home collection instructions','#sendout/labs/quest'],
 ['Workflows','Labcorp laboratory reference','Collection resources, take-home kit preparation and pickup','labcorp sendout patient home collection instructions','#sendout/labs/labcorp'],
 ['Workflows','Cedars-Sinai laboratory reference','Collection resources and stool and urine patient handouts','cedars sendout take home specimen collection instructions','#sendout/labs/cedars','socal'],
 ['Workflows','PathMD laboratory reference','Molecular guide and stool and urine patient handouts','pathmd sendout take home specimen collection instructions','#sendout/labs/pathmd',['socal','norcal','fl']],
 ['Workflows','CPMC laboratory reference','Local specimen drop-off and take-home collection resources','cpmc sutter sendout take home collection instructions','#sendout/labs/cpmc','norcal'],
 ['Workflows','Stanford Clinical Laboratories','Palo Alto hospital laboratory reference, MedLink, STAT and specimen submission','stanford palo alto hillview medlink stat routine sendout courier test directory','#sendout/labs/stanford','norcal'],
 ['Workflows','Sendout log submission','Submit a regional specimen sendout tracking log','forms sendout bag confirmation tracking number photo manifest courier','\x23sendout-log'],
 ['Workflows','Daily lab checklist','Daily laboratory checks, QC, maintenance and printable records','daily daily tasks checklist printouts binder logs','\x23socal-daily'],
 ['Workflows','Monthly lab checklist','Monthly QC, instrument maintenance and printable records','monthly tasks checklist qc logs compliance','\x23lab-monthly-checklist'],
 ['Workflows','Envi supply ordering','Facility/location selection, inventory SKU and purchase order submission','envi purchase order po vendor sku supplies ordering','\x23envi-ordering'],
 ['Workflows','Specimen drop-off','Walk-in specimen collection and handoff workflow','urine stool dropoff scheduled walkin home collection','\x23specimen-dropoff'],
 ['Workflows','Home specimen collection','Take-home urine and stool kit instructions','home urine stool take home collection kits patient guidance','\x23outside'],
 ['Workflows','Home stool collection steps','BioFire GI, PathMD and Cedars collection','stool at home stool instructions collection hat specimen transport media','\x23outside/stool'],
 ['Workflows','Home urine collection steps','PathMD and Cedars urine collection','urine at home clean catch collection patient sample swab','\x23outside/urine'],
 ['Documents','Patient printout · BioFire GI stool','Illustrated orange-lid Cary-Blair collection and drop-off','biofire gi stool parapak para pak orange lid cary blair print instructions','collection-handouts.html?guide=biofire-stool'],
 ['Documents','Patient printout · PathMD stool','Illustrated white-top thick-swab stool collection and return','pathmd white top stool swab kit printable instructions','collection-handouts.html?guide=pathmd-stool',['socal','fl']],
 ['Documents','Patient printout · Cedars stool','Illustrated three-vial Para-Pak collection and return','cedars stool vials sample home printed handout three vial 3 container para pak formalin clean c s yellow pink white','collection-handouts.html?guide=cedars-stool',['socal']],
 ['Documents','Patient printout · PathMD urine','Illustrated 10-stir swab urine collection and return','pathmd uti urine swab white top home print instructions','collection-handouts.html?guide=pathmd-urine',['socal','fl']],
 ['Documents','Patient printout · Cedars urine','Choose gray-top urine culture or red/yellow swirl-top UA printout','cedars urine culture ua choose tube specimen sample collect print guide','collection-handouts.html?guide=cedars-urine&v=20261113-urine-kit',['socal']],
 ['Documents','Patient printout · Cedars urine culture','Gray-top C&S culture tube, protected transfer and return','cedars urine culture gray top grey cap c and s 364951 urine transport handout print','collection-handouts.html?guide=cedars-urine-culture&v=20261113-urine-kit',['socal']],
 ['Documents','Patient printout · Cedars urinalysis (UA)','Red/yellow swirl-top UA tube and 8–10 inversions','cedars ua urinalysis red yellow swirl top preservative 364992 urine handout print','collection-handouts.html?guide=cedars-urine-ua&v=20261113-urine-kit',['socal']],
 ['Documents','Patient printout · Cedars UA with urine culture','Combined handout for urinalysis and urine culture from one collection','cedars ua urinalysis with culture both urine tests gray red yellow combined tubes','collection-handouts.html?guide=cedars-urine-ua-culture',['socal']],
 ['Documents','Patient printout · Specimen drop-off','Illustrated labeling, biohazard bagging and clinic handoff','specimen dropoff drop off clinic collection return patient print','collection-handouts.html?guide=dropoff'],
 ['Workflows','Quest lockbox','Lockbox storage, collection and handoff instructions (if applicable)','quest lockbox evening pickup sendout courier','\x23sendout/lockbox'],
 ['Workflows','Market-specific sendout requirements','Receiving labs and market-specific pickup instructions','socal norcal new york florida laboratory courier logistics','\x23sendout/clinics'],
 ['Quality & compliance','Training and competency','Initial, six-month, annual and ongoing staff competency records','competency 6 month annual training evaluation staff checklist','\x23training-competency'],
 ['Quality & compliance','Proficiency testing (API)','American Proficiency Institute proficiency testing and submission','pt testing api proficiency quality control event vial attestation','\x23api'],
 ['Quality & compliance','Calibration verification','Calibration verification and linearity workflow guidance','calver linearity six month six-month 6 month validation','\x23calver'],
 ['Quality & compliance','PATHFAST six-month linearity','PATHFAST calibration verification and linearity checks','pathfast six month 6 month six-month linearity report','\x23pathfast/six-month-linearity'],
 ['Documents','Lab template library','Printable lab QC, maintenance, cleaning, temperature and inspection logs','template pdf forms printable log printout document records','lab-templates.html'],
 ['Documents','Lab Central reference home','Browse published clinical and operational reference pages','home overview guide reference landing','\x23home']
];
/* Directly searchable destinations for controls that are not data-driven guide tabs.
   Keep each hash aligned with an actual router tab, so typeahead can open it. */
const quickGuideRoutes=[
 ['In-house testing','QuickVue Influenza A+B','Kit procedure, QC, Athena orders and Relaymed manual results','quickvue influenza flu a b rapid swab package insert','#poc/flu'],
 ['In-house testing','QuickVue RSV','Kit procedure, QC, Athena orders and Relaymed manual results','quickvue rsv rapid respiratory syncytial virus np swab package insert','#poc/rsv'],
 ['In-house testing','QuickVue Dipstick Strep A','Kit procedure, QC, Athena orders and Relaymed manual results','quickvue strep throat group a rapid dipstick package insert','#poc/strep'],
 ['In-house testing','QuickVue SARS Antigen','Kit procedure, QC, Athena orders and Relaymed manual results','quickvue covid 19 sars cov 2 antigen swab package insert','#poc/sars'],
 ['In-house testing','QuickVue Adenoviral Conjunctivitis','Kit procedure, QC, Athena and Relaymed reference','quickvue conjunctivitis adenovirus pink eye tear fluid package insert','#poc/adeno'],
 ['Workflows','Relaymed Manual Entry','Enter point-of-care results manually and verify they post in Athena','relaymed manual tests patient id enter results iqc lateral flow','#relaymed'],
 ['Sendout testing','Galleri','FDA approval, clinical indications, Galleri Facts PDF, collection and FedEx pickup instructions','galleri grail multi cancer early detection mced blood specimen streck kit collection packing fedex courier shipping schedule pickup screening sensitivity specificity cancer signal origin facts pdf fda approval approved p260005 pma ldt laboratory developed test self pay price','#sendout/galleri'],
 ['Sendout testing','Wyndly Allergy','Kit registration, fingerstick collection, drying, packaging and USPS pickup','wyndly allergy environmental allergens fingerstick collection card kit blood spot usps mail shipping schedule pickup registration register dry packaging','#sendout/wyndly'],
 ['Tools','Athena EHR guides','Print DYMO specimen labels and file lab documents','athena ehr guide quickview printer classify upload chart','#athena-ehr'],
 ['Workflows','Athena DYMO specimen label workflow','Quickview > Registration > Single Label > Label > Print','dymo patient labels specimen print hamburger menu single label print printer helpdesk software','#athena-ehr/labels'],
 ['Workflows','Athena document classification','Upload or reclassify lab requisitions and Lab Calculator PDFs','athena clinical document add document reclassify document upload fax pdf','#athena-ehr/documents'],
 ['Workflows','Athena lab requisition classification','Clinical Document > LAB REQUISITION; number multiple requisitions','lab req requisition fax internal note 1 of 1 classify athena','#athena-ehr/documents'],
 ['Workflows','Athena Lab Calculator flowsheet','Clinical Document > LAB FLOWSHEET','lab calculator flowsheet upload pdf classify athena quest labcorp cedars','#athena-ehr/documents'],
 ['Workflows','Athena fax requisition handling','Reclassify an existing fax, avoid duplicate upload','athena fax received reclassify lab req accession','#athena-ehr/documents'],
 ['Tools','Athena Order Sets','Browse in-house and sendout Athena orders','athena test order sets order name provider patient','#order-sets'],
 ['Workflows','PATHFAST RN collection and timing','Lithium heparin tube, sample mixing, timed troponin collections','pathfast rn collection green top invert 10 0/1h serial','#pathfast/rn-collection'],
 ['Workflows','PATHFAST 28-day calibration and QC','Cal1 Cal2, Bio-Rad cardiac controls, D-dimer and log','pathfast cal qc calibrator controls biorad 1b linearity','#pathfast/cal-qc'],
 ['Workflows','PATHFAST maintenance','Weekly and monthly analyzer maintenance','pathfast monthly maintenance cleaning logs','#pathfast/weekly-monthly-maint'],
 ['Workflows','PATHFAST printer paper','Illustrated paper roll replacement','pathfast printer paper thermal roll replace load out empty paper jam','#pathfast/printer-paper'],
 ['Workflows','Piccolo Xpress printer paper','Illustrated paper roll replacement','piccolo abaxis printer paper thermal roll replace load out empty paper jam','#piccolo/printer-paper'],
 ['Workflows','Sysmex pocH-100i printer paper','Illustrated paper roll replacement','sysmex pochi poch printer paper thermal roll replace load out empty paper jam','#sysmex/printer-paper'],
 ['Workflows','CLINITEK Status+ printer paper','Illustrated paper roll replacement','clinitek siemens printer paper thermal roll replace load out empty paper jam','#clinitek/printer-paper'],
 ['Workflows','Triage MeterPro printer paper','Illustrated paper roll replacement','quidel triage printer paper thermal roll replace load out empty paper jam','#triage/printer-paper'],
 ['Workflows','Sofia 2 printer paper','External printer information','sofia quidel printer paper thermal roll replace load out empty paper jam','#sofia/printer-paper'],
 ['Workflows','BioFire TORCH printer paper','External printer information','biofire torch filmarray printer paper thermal roll replace load out empty paper jam','#torch/printer-paper'],
 ['Workflows','BioFire SPOTFIRE printer paper','External printer information','biofire spotfire printer paper thermal roll replace load out empty paper jam','#spotfire/printer-paper'],
 ['Workflows','Coag-Sense PT2 printer paper','External printer information','coagsense coag sense pt2 printer paper thermal roll replace load out empty paper jam','#coagsense/printer-paper'],
 ['Workflows','HemoCue Hb 201+ printer paper','External printer information','hemocue hb 201 printer paper thermal roll replace load out empty paper jam','#hemocue/printer-paper'],
 ['Tools','PATHFAST result interpretation','Cardiac marker reference and diagnostic considerations','pathfast troponin bnp d dimer interpretation ng l','#pathfast/result-interpretation'],
 ['Workflows','PATHFAST training videos','Patient testing and combined calibration QC videos','pathfast training video cal qc relias','#pathfast/videos'],
 ['Tools','Piccolo result interpretation','Chemistry disc values, flags and report interpretation','piccolo abaxis chemistry interpretation results','#piccolo/result-interpretation'],
 ['Tools','Sysmex result interpretation','CBC and differential result reporting','sysmex pochi cbc wbc rbc platelet reference','#sysmex/result-interpretation'],
 ['Workflows','CLINITEK combined UA and hCG QC','Monthly controls for urinalysis and pregnancy testing','clinitek status ua hcg control urine qc monthly','#clinitek/combined-qc'],
 ['Tools','CLINITEK result interpretation','Urinalysis and hCG reference guidance','clinitek ua hcg interpretation pregnancy','#clinitek/result-interpretation'],
 ['Tools','FebriDx result interpretation','MxA and CRP line interpretation','febridx mxa crp test result','#febridx/result-interpretation'],
 ['Tools','Drug screen result interpretation','McKesson 14-panel positive, negative and invalid lines','drug screen urine tox rapid interpreting','#drug-screen/interpretation'],
 ['Tools','Abbott HIV result interpretation','HIV p24 antigen and antibody control lines','hiv determine p24 antibody positive negative invalid','#hiv/result-interpretation'],
 ['Workflows','McKesson mononucleosis patient testing','Heterophile antibody mono cassette, 8-minute read','mckesson consult monospot mono test 5012','#mono/patient-testing'],
 ['Workflows','McKesson mononucleosis external QC','Positive and negative controls for mono cassette','mckesson 5012 mono qc controls','#mono/external-qc'],
 ['Tools','McKesson mononucleosis result interpretation','C/T lines, positive, negative and invalid results','mono monospot heterophile result interpretation','#mono/result-interpretation'],
 ['Workflows','Sendout lab market and courier guide','Choose receiving labs and find local shipping instructions','sendout quest labcorp cedars courier pickup packaging','#sendout/clinics'],
 ['Workflows','Sendout specimen collection and packaging','Sendout tubes, requisitions, specimen conditions','sendout collection specimen packaging pathmd quest','#sendout/collection'],
 ['Tools','PathMD molecular test menu','PathMD PCR panels, collection and ordering','pathmd molecular pcr test menu swab white top','#calculators/pathmd'],
];
const templates=[
 ['temperature','Daily Temperature & Humidity Log','fridge freezer ambient temperature humidity daily'],
 ['cleaning','Daily Cleaning and Disinfection Log','cleaning disinfection daily sanitation'],
 ['sysmex-control','Pochi Daily Blank Check and Control Log','sysmex pochi blank qc three levels daily control'],
 ['sysmex-maint','pocH-100i Maintenance Log','sysmex pochi maintenance daily cleaning'],
 ['triage-daily','Triage MeterPro Daily QC Log','triage electronic device controls daily'],
 ['clinitek-combined','CLINITEK UA + hCG Control Log','siemens clinitek urine pregnancy hcg ua qc quality control'],
 ['clinitek-maint','Siemens Urinalysis Maintenance Log','clinitek urine maintenance'],
 ['eyewash','Eyewash Station Maintenance Log','eyewash flush bump test'],
 ['waived-qc','Waived Test Quality Control Log','rapid waived qc lot shipment'],
 ['febridx-qc','FebriDx Quality Control Log','febridx crp mxa controls'],
 ['remedial','Comprehensive Remedial Action Log','corrective action tnp qc failure nonconformance'],
 ['pathfast-qc','PATHFAST CAL + QC Log','pathfast calibration combined printout controls low level 1 1b d dimer biorad'],
 ['pathfast-maint','PATHFAST Operational and Maintenance Schedule (Attachment K)','pathfast operational maintenance'],
 ['piccolo-qc','Piccolo Monthly QC Log','piccolo abaxis chemistry disc control'],
 ['triage-liquid','Triage MeterPro Monthly QC Log','triage liquid qc external controls monthly'],
 ['sofia-cal','Sofia 2 Calibration Check Log','sofia calibration'],
 ['sofia-qc','Sofia 2 QC Log','sofia covid influenza rsv strep controls'],
 ['fire-extinguisher','Fire Extinguisher Monthly Inspection Log','fire extinguisher monthly visual inspection']
];
const checklists=[
 ['Abbott_HIV_Combo_Training.pdf','Abbott HIV Combo Training Checklist','hiv ag ab p24 competency'],
 ['BioFire_SPOTFIRE_RST_Training.pdf','BioFire SPOTFIRE R/ST Training Checklist','spotfire respiratory sore throat competency'],
 ['BioFire_TORCH_Training.pdf','BioFire TORCH Training Checklist','torch gi gastrointestinal competency'],
 ['Clinitek_Status_UA_Training.pdf','CLINITEK Status UA Training Checklist','urinalysis competency'],
 ['Clinitek_Status_Urine_hCG_Training.pdf','CLINITEK Urine hCG Training Checklist','pregnancy competency'],
 ['Coag_Sense_Training.pdf','Coag-Sense Training Checklist','inr coagulation competency'],
 ['McKesson_Consult_Mononucleosis_Training.pdf','Mononucleosis Training Checklist','mckesson mono competency'],
 ['McKesson_Drugs_of_Abuse_Test_Cup_Training.pdf','Drug Screen Training Checklist','urine tox drugs abuse competency'],
 ['PATHFAST_Post_Training_Review.pdf','PATHFAST Post-Training Review','pathfast training review competency checklist'],
 ['Sofia 2 Training Checklist.docx','Sofia 2 Training Checklist','sofia flu covid strep rsv competency'],
 ['Piccolo_Training.pdf','Piccolo Training Checklist','abaxis chemistry competency'],
 ['Quidel_QuickVue_Influenza_AB_Training.pdf','QuickVue Influenza Training Checklist','flu archived competency'],
 ['Quidel_QuickVue_RSV_Training.pdf','QuickVue RSV Training Checklist','archived competency'],
 ['Quidel_QuickVue_SARS_Antigen_Training.pdf','QuickVue SARS Antigen Training Checklist','covid archived competency'],
 ['Quidel_QuickVue_Strep_A_Training.pdf','QuickVue Strep A Training Checklist','archived competency'],
 ['Sollis_Health_Procedure_Package.pdf','Sollis Health Procedure Package','procedures training manual sop packet'],
 ['Sysmex_pocH_100i_Training.pdf','Sysmex pocH-100i Training Checklist','pochi cbc competency']
];
const referenceDocs=[
 ['galleri-facts.pdf','Galleri Facts PDF (pre-approval reference)','galleri grail multi cancer early detection mced screening sensitivity specificity cancer signal origin'],
 ['pathmd-cash-pay-cap-reference.pdf','PathMD Cash-Pay Reference','pathmd price cost 125 dollar cap'],
 ['pathmd-order-shipping-reference.pdf','PathMD Ordering and Shipping Reference','pathmd courier pickup instructions specimen'],
 ['pathmd-test-menu-index.pdf','PathMD Sollis Health Menu','pathmd pathogens limited respiratory molecular tests']
];
let cached=null, cachedRestricted={};
 const allowsHiv=market=>!['ny','fl'].includes(market);
 const isHivReference=item=>/^#(?:relaymed\/)?hiv(?:\/|$)/i.test(item.href||'')||/Abbott_HIV_Combo_Training\.pdf$/i.test(item.href||'');
 const isNyUnavailableReference=item=>/^#(?:relaymed\/)?(?:hemocue|drug-screen|adeno)(?:\/|$)/i.test(item.href||'')||/^#poc\/adeno(?:\/|$)/i.test(item.href||'')||/McKesson_Drugs_of_Abuse_Test_Cup_Training\.pdf$/i.test(item.href||'');
 const allowsSection=(id,market)=>(window.LAB_MARKET?.allowsSection?.(id,market)??((id!=='hiv'||allowsHiv(market))&&!(market==='ny'&&['hemocue','drug-screen','adeno'].includes(id))));
 const allowsReference=(item,market)=>(allowsHiv(market)||!isHivReference(item))&&!(market==='ny'&&isNyUnavailableReference(item));
let externalCatalog=null, pendingCatalog=null, catalogFailed=false;
// Public, generated data only. A configurable base permits independent hosting
// or an organization-owned mirror without embedding either calculator.
const CATALOG_INDEX_BASE=String(window.LAB_CATALOG_INDEX_BASE||
 'https://raw.githubusercontent.com/5amlim/Lab-Calculator/main/assets/search/').replace(/\/?$/,'/');
const LIVE_CATALOGS=[
 {lab:'quest',url:CATALOG_INDEX_BASE+'quest-tests.json'},
 {lab:'labcorp',url:CATALOG_INDEX_BASE+'labcorp-tests.json'}
];
async function loadLiveCatalog(source){
 const response=await fetch(source.url,{cache:'no-cache',credentials:'omit'});
 if(!response.ok)throw Error(source.lab+' catalog unavailable');
 const data=await response.json();
 if(!data||data.schema!==1||data.lab!==source.lab||
    !Array.isArray(data.tests)||!data.tests.length)
   throw Error(source.lab+' catalog schema mismatch');
 return data.tests;
}
function ensureExternalCatalog(query){
 if(externalCatalog||catalogFailed||norm(query).length<2||typeof fetch!=='function')return;
 if(pendingCatalog)return pendingCatalog;
 pendingCatalog=Promise.allSettled(LIVE_CATALOGS.map(loadLiveCatalog)).then(results=>{
  const rows=new Map();
  results.forEach((result,i)=>{
   if(result.status!=='fulfilled')return;
   const lab=LIVE_CATALOGS[i].lab;
   for(const entry of result.value){
    if(!Array.isArray(entry))continue;
    const [code,name,specimen,aliases]=entry;
    if(!/^\d{2,8}$/.test(String(code||''))||!String(name||'').trim())continue;
    const key=lab+':'+code;
    if(!rows.has(key))rows.set(key,{lab,code:String(code),name:String(name),specimen:String(specimen||''),aliases:Array.isArray(aliases)?aliases.filter(x=>typeof x==='string'):[]});
   }
  });
  externalCatalog=[...rows.values()];
  catalogFailed=results.some(result=>result.status!=='fulfilled');
  cached=null;cachedRestricted={};
  window.dispatchEvent(new Event('labcentral:searchindexready'));
 }).catch(()=>{
  catalogFailed=true;
  window.dispatchEvent(new Event('labcentral:searchindexready'));
 });
 return pendingCatalog;
}

function categoryFor(sec){
 if(sec.category==='Analyzers'||sec.category==='Point of care'||sec.category==='Archived')return 'In-house testing';
 if(sec.category==='Send-outs')return 'Sendout testing';
 if(sec.category==='Quality & compliance')return 'Quality & compliance';
 return 'Workflows';
}
function add(list,entry){
 if(!entry.title||!entry.href)return;
 entry._search={title:norm(entry.title),description:norm(entry.description),keywords:norm(entry.keywords),category:norm(entry.category)};
 entry._search.words=new Set(Object.values(entry._search).filter(x=>typeof x==='string').join(' ').split(' '));
 const smart=window.LAB_SMART_SEARCH;
 if(smart){
  const aliases=entry.kind==='sendout-test'&&/comprehensive/i.test(entry.testName||'')&&/metabolic panel/i.test(entry.testName||'')?' cmp ':
   entry.kind==='sendout-test'&&/basic/i.test(entry.testName||'')&&/metabolic panel/i.test(entry.testName||'')?' bmp ':'';
  entry._smart=smart.create([entry.title,entry.description,entry.keywords,entry.category,aliases].join(' '));
  entry._smart.wordList=Array.from(entry._smart.words);
  entry._smartTitle=smart.create(entry.title+' '+aliases);
 }
 list.push(entry);
}
function baseIndex(ctx){
 if(cached)return cached;
 const out=[];
 items.concat(quickGuideRoutes).forEach(x=>add(out,{category:x[0],title:x[1],description:x[2],keywords:x[3],href:x[4],markets:x[5]||null,requireMarket:Boolean(x[6]),deviceId:/^#([^/]+)\/printer-paper$/.exec(x[4])?.[1]}));
 Object.entries(window.LAB_POC_KITS?.relaymedTests||{}).forEach(([id,test])=>add(out,{
  category:'Workflows',title:test.name+' · Relaymed Manual Entry',
  description:'Enter and verify the result in Athena',
  keywords:'relaymed manual entry manual tests '+test.entry+
   ({flu:' influenza flu',sars:' sars cov 2 covid',adeno:' adenovirus pink eye',
    'drug-screen':' mckesson urine tox drug screen',mono:' monospot mononucleosis',hemocue:' hgb hb hemoglobin'}[id]||''),
  href:'#relaymed/'+id
 }));
 templates.forEach(x=>add(out,{category:'Documents',title:x[1],description:'Printable laboratory template · QC, maintenance or tracking record',keywords:'pdf document form template log '+x[2],href:'lab-templates.html?template='+encodeURIComponent(x[0])}));
 checklists.forEach(x=>add(out,{category:'Documents',title:x[1],description:'Training and competency record',keywords:'pdf training competency document template form checklist '+x[2],href:'assets/training-checklists/'+x[0]}));
 referenceDocs.forEach(x=>add(out,{category:'Documents',title:x[1],description:'Reference PDF',keywords:'pdf document reference '+x[2],href:'assets/reference-pdfs/'+x[0],markets:/^pathmd/.test(x[0])?['socal','norcal','fl']:null}));
 (window.CEDARS_TESTS||[]).filter(t=>t&&t.id&&!t.hold).forEach(t=>add(out,{
  category:'Sendout testing',title:'Cedars · '+t.name,
  description:'Cedars test reference'+(t.code?' · '+t.code:'')+(t.specimen?' · '+t.specimen:''),
  keywords:[t.name,t.code,t.category,t.aliases,t.specimen,t.collect,t.submit,t.containerType,t.notes,t.temp].filter(Boolean).join(' '),
  href:'https://5amlim.github.io/Lab-Calculator/cedars.html?test='+encodeURIComponent(t.id),markets:['socal'],kind:'sendout-test',lab:'cedars',testName:t.name,code:t.code||'',specimen:t.specimen||'',container:t.collect||'',transport:t.temp||''
 }));
 (externalCatalog||[]).forEach(t=>add(out,{
  category:'Sendout testing',title:(t.lab==='quest'?'Quest':'Labcorp')+' · '+t.name,
  description:(t.code?'Test code '+t.code:'')+(t.specimen?' · '+t.specimen:''),
  keywords:[t.name,t.code,t.specimen,...(t.aliases||[])].join(' '),kind:'sendout-test',lab:t.lab,
  testName:t.name,code:t.code,specimen:t.specimen,
  href:t.lab==='quest'?'https://5amlim.github.io/Lab-Calculator/':'https://5amlim.github.io/Lab-Calculator/labcorp.html'
 }));
 // Clinic addresses are separate searchable pickup references, scoped by market.
 for(const r of window.LAB_SENDOUT_MARKETS?.clinicAddressRecords?.()||[]){
  add(out,{category:'Workflows',title:r.name+' · Clinic pickup address',
   description:r.address,keywords:[r.name,r.address,r.id,r.id==='fifth'?'Fifth Avenue 5th Avenue':r.id==='annex'?'LC BH annex Beverly Hills center':r.id==='sf'?'SF flagship':r.id==='ues'?'UES flagship':'','clinic location address courier pickup shipping'].join(' '),
   href:'#sendout/clinics',markets:[r.market],kind:'clinic-address',clinicMarket:r.market});
 }
 // Index dedicated content from its owning module, rather than copying storage limits.
 for(const r of window.LAB_REAGENT_STABILITY?.searchRecords?.()||[]){
  add(out,{category:'Quality & compliance',title:r.name+' · Reagent storage & stability',
   description:[r.material,r.storage,r.limit,r.sub].filter(Boolean).join(' · '),
   keywords:[r.name,r.material,r.storage,r.limit,r.sub,r.handling,'reagent cartridge pouch disc stability storage room temperature excursion expiration'].join(' '),
   href:'#reagent-stability/'+r.id,deviceId:r.id});
 }
 // The exact Athena display names and codes are searchable even when their wording
 // is different from the assay menu. Do not infer test equivalence or expose NY-only orders.
 for(const [device,orders] of Object.entries(window.LAB_ORDER_SETS||{})){
  for(const order of orders||[]){
   if(!order.name)continue;
   const nyOnly=/\b(?:NY ONLY|New York only)\b/i.test(order.name+' '+(order.note||''));
   add(out,{category:'Tools',title:order.name+' · Athena order',
    description:[order.code?'Code '+order.code:'',order.kind==='set'?'Athena order set':'Athena POC test'].filter(Boolean).join(' · '),
    keywords:[order.name,order.code,device,order.kit,'athena order orders order set',order.note].join(' '),
    href:'#order-sets/in-house/'+device,deviceId:order.kit||device,markets:nyOnly?['ny']:null,kind:'athena-order',code:order.code});
  }
 }
 (ctx.sections||[]).concat(ctx.extras||[]).forEach(sec=>{
  const category=categoryFor(sec);
  const archived=Boolean(sec.archived||sec.category==='Archived');
  add(out,{category,title:sec.title,description:(sec.subtitle||'Open reference guide')+(archived?' · Archived reference':''),keywords:[sec.category,sec.sourceTitle,sec.sample,sec.qc,sec.title,sec.subtitle,...(EQUIPMENT_ALIASES[sec.id]||[]),(sec.blocks||[]).map(b=>b.text||'').join(' '),archived?'historical archive':''].filter(Boolean).join(' '),href:'#'+sec.id,archived});
  if(!(ctx.sections||[]).includes(sec))return;
  let groups=[];
  try{groups=ctx.groupsFor(sec)||[]}catch(_){}
  groups.forEach(g=>{
   if(!g.id||g.id==='overview'||sec.id==='sendout')return; // Sendouts use market-specific tabs indexed separately.
   const text=(g.blocks||[]).map(b=>b.text||'').join(' ').slice(0,10000);
   const isHtrx=/(?:htrx|healthtrackrx)/i.test(g.id+' '+g.title);
   if(isHtrx)return;
   const markets=null;
   const originalTitle=g.title||g.id;
   const displayTitle=sec.id==='triage'&&/^Running Patient Samples/i.test(originalTitle)?'Patient samples':originalTitle;
   add(out,{category,title:sec.title+' · '+displayTitle,description:'Open '+displayTitle+' section',keywords:sec.title+' '+sec.subtitle+' '+g.id+' '+originalTitle+' '+text,href:'#'+sec.id+'/'+g.id,archived,markets});
  });
  if(category==='In-house testing'&&!archived){
   if(window.LAB_TROUBLESHOOTING?.ids?.includes(sec.id))
    add(out,{category:'Workflows',title:sec.title+' · Troubleshooting',description:'Instrument errors, fault messages, technical support and corrective actions',keywords:sec.title+' troubleshoot troubleshooting common issues errors fault support manufacturer technical service help',href:'#'+sec.id+'/troubleshooting'});
   if(window.LAB_PT_TESTING?.supports?.(sec))add(out,{category,title:sec.title+' · Proficiency testing',description:'American Proficiency Institute (API) sample procedures',keywords:sec.title+' pt api proficiency test quality',href:'#'+sec.id+'/pt-testing'});
   add(out,{category,title:sec.title+' · Athena orders',description:'In-house test names and order sets',keywords:sec.title+' athena orders laboratory test code',href:'#'+sec.id+'/order-sets'});
  }
 });
 cached=out;
 return out;
}
function relevance(item,q,terms,smartQuery,allowFuzzy=false){
 const smart=window.LAB_SMART_SEARCH;
 if(smart&&item._smart){
  const match=smart.score(item._smart,smartQuery,{fuzzy:allowFuzzy});
  if(match<0)return -1;
  const titleScore=smart.score(item._smartTitle,smartQuery,{fuzzy:false});
  const exactCode=['sendout-test','athena-order'].includes(item.kind)&&item.code&&smartQuery.length===1&&smartQuery[0]===String(item.code);
  return match+(exactCode?500:0)+(titleScore>=0?80+titleScore:0)+
   (item._smartTitle.value===smart.norm(q)?170:0)-(item.archived?25:0);
 }
 const title=item._search.title,keys=item._search.keywords,fullWords=item._search.words;
 const titleWords=new Set(title.split(' ')),keyWords=new Set(keys.split(' '));
 for(const t of terms){
  const wordMatch=Array.from(fullWords).some(w=>t.length<=2?w===t:w===t||w.startsWith(t));
  if(!wordMatch)return -1;
 }
 let score=0;
 if(title===q)score+=150;
 if(title.startsWith(q))score+=55;
 if(title.includes(q))score+=35;
 if(keys.includes(q))score+=18;
 for(const t of terms){
  if(titleWords.has(t))score+=14;
  else if(titleWords.size&&Array.from(titleWords).some(w=>w.startsWith(t)))score+=9;
  if(keyWords.has(t))score+=5;
 }
 if(item.archived)score-=22;
 return score;
}
function restrictedIndex(ctx,market){
 const all=baseIndex(ctx);
 if(cachedRestricted[market])return cachedRestricted[market];
 const vendor=market==='ny'?/path[\s-]?md|health[\s-]?track[\s-]?rx|\bhtrx\b/i:/health[\s-]?track[\s-]?rx|\bhtrx\b/i;
 const out=[];
 all.forEach(item=>{
  if(vendor.test(item.title)||vendor.test(item.href)||vendor.test(item.lab||''))return;
  const copy={...item};
  if(market==='ny'&&copy.href==='#outside/stool')copy.description='BioFire GI and approved receiving-laboratory collection';
  if(market==='ny'&&copy.href==='#outside/urine')copy.description='Order-specific urine collection';
  if(copy.href==='#sendout'||copy.href==='#supplies'||copy.href.startsWith('#supplies/')){
   copy.keywords=[copy.title,copy.description,copy.category].join(' ');
  }
  copy.description=String(copy.description||'').replace(new RegExp(vendor.source,'ig'),'');
  copy.keywords=String(copy.keywords||'').replace(new RegExp(vendor.source,'ig'),'');
  add(out,copy);
 });
 cachedRestricted[market]=out;
 return out;
}
function sharedEntry(item){
 const title=item.title||'',href=item.href||'';
 if(/healthtrackrx|health.track.rx|\bhtrx\b/i.test(title+' '+href))return null;
 let ids=Array.isArray(item.markets)?item.markets:typeof item.markets==='string'?[item.markets]:null;
 const vendor=/pathmd/i.test(title+' '+href)?'pathmd':/cedars/i.test(title+' '+href)?'cedars':isHivReference(item)?'hiv':/hemocue/i.test(title+' '+href)?'hemocue':/^#(?:relaymed|poc)\/adeno(?:\/|$)/i.test(href)?'adeno':isNyUnavailableReference(item)?'drug-screen':null;
 if(vendor)ids=window.LAB_MARKET?.availability?.[vendor]||ids;
 if(item.kind==='sendout-test'&&item.lab==='cedars')return null;
 if(title==='Cedars specimen calculator'){return {...item,href:'#calculators/cedars',marketLabel:window.LAB_MARKET?.marketTag?.('cedars')||'SoCal',description:'Cedars collection reference; select SoCal for local details.'};}
 if(ids&&ids.length<4&&(!href.startsWith('#')||/available.locations/i.test(href))) {
  // Regional PDFs and external destinations are reachable only from a selected market.
  if(vendor==='pathmd'||vendor==='cedars')return null;
  if(isHivReference(item))return null;
  return null;
 }
 if(/available.locations|available-locations/i.test(href))return null;
 const copy={...item,markets:ids};
 if(ids&&ids.length<4)copy.marketLabel=window.LAB_MARKET?.availabilityLabel?.(ids)||ids.map(x=>({socal:'SoCal',norcal:'NorCal',ny:'New York',fl:'Florida'})[x]||x).join(' · ');
 if(vendor==='pathmd'&&href.startsWith('#calculators'))copy.description='Molecular testing reference; select an available market.';
 if(/market-specific|regional/i.test(copy.description||'')&&href.startsWith('#'))copy.description='Shared reference; select a market for local details.';
 return copy;
}
function find(q,ctx){
 const term=norm(q);
 const localOnly=!ctx.market&&/\b(?:beverly hills|santa monica|manhattan beach|la cienega|palo alto|san francisco|upper east side|tribeca|hamptons|gramercy|hudson yards|boca raton|palm beach|coral gables)\b/.test(term);
 const words=term.split(' ').filter(x=>x&&!['and','or','the','for','of','to','with','in','at','a','an'].includes(x));
 if(!words.length)return [];
 const smart=window.LAB_SMART_SEARCH,smartQuery=smart?smart.queryWords(q):words;
 if(!smartQuery.length)return [];
 const market=ctx.market||null;
 const source=['ny','fl'].includes(market)?restrictedIndex(ctx,market):baseIndex(ctx);
 const scoped=(market?source:source.map(sharedEntry).filter(Boolean)).filter(x=>(!localOnly||x.kind==='clinic-address')&&allowsReference(x,market)&&(!x.requireMarket||Boolean(market))&&(!x.markets||!market||x.markets.includes(market))&&
  !(x.kind==='sendout-test'&&term===x.lab)&&
  (!x.deviceId||allowsSection(x.deviceId,market))&&
  (x.kind!=='athena-order'||/\b(?:athena|order|orders|ordering)\b/.test(term)||
   (x.code&&term===String(x.code))||term===norm(x.title.replace(/ · Athena order$/,''))))
  .map(x=>market&&x.href.startsWith('collection-handouts.html?')?{...x,href:x.href+'&market='+encodeURIComponent(market)}:market==='ny'&&(/^#coagsense(?:\/|$)/i.test(x.href)||/Coag_Sense_Training\.pdf$/i.test(x.href))?{...x,marketLabel:'NY · Flagship only'}:x);
 const exact=scoped.map((item,i)=>({item,score:relevance(item,term,words,smartQuery,false),i}))
  .filter(x=>x.score>=0)
  .sort((a,b)=>b.score-a.score||a.i-b.i);
 // Fuzzy fallback only when exact/prefix results are scarce. Never approximate
 // codes, 1-4-letter analyte acronyms or numeric-containing clinical tokens.
 if(!smart||exact.length||!smartQuery.some(t=>t.length>=5&&!/\d/.test(t)))return exact.map(x=>x.item);
 const already=new Set(exact.map(x=>x.item));
 const near=scoped.map((item,i)=>({item,score:relevance(item,term,words,smartQuery,true),i}))
  .filter(x=>x.score>=0&&!already.has(x.item))
  .sort((a,b)=>b.score-a.score||a.i-b.i).slice(0,25);
 return exact.map(x=>x.item).concat(near.map(x=>({...x.item,approximate:true})));
}
// Prioritize an unambiguous named destination without overriding assay/pathogen searches.
const DIRECT_DESTINATIONS=[
 {href:'#sendout/galleri',aliases:['galleri','galleri test','galleri kit','grail','galleri fedex']},
 {href:'#sendout/wyndly',aliases:['wyndly','wyndly allergy','wyndly allergy test','wyndly kit','wyndly usps']},
 {href:'https://5amlim.github.io/Lab-Calculator/',aliases:['quest','quest diagnostics','quest lab','quest labs','quest calculator','quest lab calculator','quest specimen calculator']},
 {href:'https://5amlim.github.io/Lab-Calculator/labcorp.html',aliases:['labcorp','lab corp','labcorp lab','labcorp calculator','labcorp lab calculator','labcorp specimen calculator']},
 {href:'https://5amlim.github.io/Lab-Calculator/cedars.html',aliases:['cedars','cedars sinai','cedars lab','cedars calculator','cedars lab calculator','cedars specimen calculator']},
 {href:'#api',aliases:['api','api proficiency testing','proficiency testing','proficiency testing api','american proficiency institute']},
 {href:'#envi-ordering',aliases:['envi','envi ordering']},
 {href:'#athena-ehr',aliases:['athena ehr','athena guides','athena ehr guides']},
 {href:'#athena-ehr/labels',aliases:['dymo','dymo label','patient dymo label','print specimen labels','specimen labels','athena labels']},
 {href:'#athena-ehr/documents',aliases:['lab flowsheet','lab requisition','upload document','upload lab req','classify documents']},
 {href:'#pathfast/cal-qc',aliases:['pathfast cal qc','pathfast calibration qc']},
 {href:'#piccolo/egfr-calculator',aliases:['egfr','egfr calculator']},
 {href:'#calculators/pathmd',aliases:['pathmd','pathmd lab','pathmd molecular']},
 {href:'#calculators',aliases:['lab calculators','lab calculator','lab calculators and collection guides']}
];
const EQUIPMENT_ALIASES={
 pathfast:['pathfast'],piccolo:['piccolo','piccolo xpress'],
 sysmex:['sysmex','pochi','poc h 100i','sysmex pochi'],
 triage:['triage','triage meterpro','quidel triage'],
 clinitek:['clinitek','clinitek status','clinitek status plus'],
 spotfire:['spotfire','biofire spotfire'],torch:['torch','biofire torch'],
 sofia:['sofia','sofia 2'],febridx:['febridx'],
 mono:['mono','mononucleosis','monospot','mckesson mono','mckesson consult mono','rapid mono'],
 hemocue:['hemocue'],coagsense:['coag sense','coagsense']
};
function directDestination(q,records,ctx){
 const query=norm(q);
 if(!query)return null;
 const shortcut=DIRECT_DESTINATIONS.find(rule=>rule.aliases.some(alias=>norm(alias)===query));
 if(shortcut){
  const hit=records.find(item=>item.href===shortcut.href&&!item.approximate);
  if(hit)return hit;
 }
 const sections=(ctx.sections||[]).concat(ctx.extras||[]);
 for(const sec of sections){
  if(!allowsSection(sec.id,ctx.market)||categoryFor(sec)!=='In-house testing'||sec.archived||sec.category==='Archived')continue;
  const aliases=[sec.id,sec.title,...(EQUIPMENT_ALIASES[sec.id]||[])];
  const named=aliases.some(alias=>{
   const name=norm(alias);
   return name&&(query===name||
    // Support near-complete equipment names such as "pathfas" or "piccol".
    // Never turn a multi-word assay or task search into a generic guide match.
    (query.length>=5&&!query.includes(' ')&&name.startsWith(query)&&name.length-query.length<=3)||
    ['analyzer','instrument','equipment','machine','device'].some(type=>query===name+' '+type));
  });
  if(!named)continue;
  const hit=records.find(item=>item.href==='#'+sec.id&&!item.approximate)||
   (ctx.market?baseIndex(ctx):baseIndex(ctx).map(sharedEntry).filter(Boolean)).find(item=>item.href==='#'+sec.id&&!item.archived);
  if(hit)return hit;
 }
 // Exact full titles of indexed resources deserve the same direct navigation treatment.
 return records.find(item=>item.kind!=='sendout-test'&&!item.approximate&&norm(item.title)===query)||null;
}
function itemCard(x,artFor){
 const route=x.href.charAt(0)==='#';
 const art=typeof artFor==='function'?artFor(x):'';
 const label=(art||'')+'<span class="gs-result-copy"><span class="gs-result-type">'+E(x.category)+(x.archived?' · Archived':'')+'</span><strong>'+E(x.title)+'</strong>'+(x.marketLabel?'<span class="lc-market-tag">'+E(x.marketLabel)+'</span>':'')+(x.approximate?'<span class="gs-approx-match">Possible spelling match</span>':'')+'<small>'+E(x.description||'Open reference')+'</small><span class="gs-result-open">'+(route?'Open section':'Open document')+' <span aria-hidden="true">→</span></span></span>';
 if(route){
  const bits=x.href.slice(1).split('/');
  return '<button type="button" class="gs-result'+(art?' has-result-art':'')+'" data-go="'+E(bits[0])+'"'+(bits.length>1?' data-target-tab="'+E(bits.slice(1).join('/'))+'"':'')+(x.clinicMarket?' data-clinic-market="'+E(x.clinicMarket)+'"':'')+'>'+label+'</button>';
 }
 return '<a class="gs-result'+(art?' has-result-art':'')+'" href="'+E(x.href)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
}
// A single orderable sendout test uses the same panel card structure as
// in-house assay/pathogen results. The source heading lives above the cards.
function sendoutTestCard(x){
 const lab=x.lab==='quest'?'Quest':x.lab==='labcorp'?'Labcorp':'Cedars-Sinai';
 const name=x.testName||x.title.replace(/^[^·]+·\s*/,'');
 const code=x.code||'';
 const specimen=x.specimen||'';
 const isCedars=x.lab==='cedars';
 const linkLabel=isCedars?'Open Cedars test':'Open '+lab+' calculator';
 const note=isCedars
  ?'Verify the current collection and shipping instructions before sending.'
  :'Find code '+code+' in the calculator to confirm specimen requirements.';
 return '<article class="lab-panel-search-result lab-panel-sendout-result gs-orderable-test">'+
  '<div class="lab-panel-search-top"><div class="gs-test-title">'+
   '<h3>'+E(name)+'</h3>'+(x.approximate?'<span class="gs-approx-match">Possible spelling match · check name and code</span>':'')+
   (code?'<div class="gs-test-code"><span>Test code</span><strong>'+E(code)+'</strong></div>':'')+
   '</div><a class="lab-panel-open" href="'+E(x.href)+'" target="_blank" rel="noopener noreferrer"'+
    (code?' title="Look up test code '+E(code)+' in '+E(lab)+'"':'')+'>'+E(linkLabel)+' <span aria-hidden="true">→</span></a></div>'+
  (specimen||x.container||x.transport?
   '<div class="lab-panel-target-hits gs-test-specimens"><strong>Specimen / collection</strong>'+
    (specimen?'<span class="lab-panel-target-match">'+E(specimen)+'</span>':'')+
    (x.container?'<span class="lab-panel-target-match">'+E(x.container)+'</span>':'')+
    (x.transport?'<span class="lab-panel-target-match">'+E(x.transport)+'</span>':'')+
   '</div>':'')+
  '<p class="gs-test-verification">'+E(note)+'</p></article>';
}
const SENDOUT_SOURCES=[
 {id:'quest',name:'Quest',description:'Quest Diagnostics · Test codes and specimen references'},
 {id:'labcorp',name:'Labcorp',description:'Labcorp · Test codes and specimen references'},
 {id:'cedars',name:'Cedars-Sinai',description:'Cedars · Curated local sendout test menu'},
 {id:'pathmd',name:'PathMD',description:'Molecular sendout panels and organism / resistance targets'}
];
function renderSendoutSources(tests,sendouts,q,arg){
 const out=[];
 for(const source of SENDOUT_SOURCES){
  const labTests=tests.filter(test=>test.lab===source.id);
  const molecular=sendouts.filter(panel=>panel.lab===source.id);
  if(!labTests.length&&!molecular.length)continue;
  const cards=[];
  // Keep the matched molecular panels and their original interactive
  // order information, then append the source's individual orderable tests.
  if(molecular.length)cards.push(...molecular.map(panel=>arg.searchSendoutPanelCard(panel,q)));
  const shownLimit=Math.max(6,Number(arg.visibleByLab?.[source.id])||6);
  const shown=labTests.slice(0,shownLimit);
  cards.push(...shown.map(sendoutTestCard));
  if(labTests.length>shown.length){
   const remaining=labTests.length-shown.length;
   cards.push('<button type="button" class="gs-show-more" data-search-more="'+E(source.id)+'">'+
    'Show more '+E(source.name)+' tests <span>'+Math.min(6,remaining)+' more of '+remaining+'</span></button>');
  }
  out.push(arg.labSearchResultGroup(
   source.id,source.name,source.description,cards.join(''),labTests.length+molecular.length
  ));
 }
 return out.join('');
}
// Canonical kit destinations: one assay card per method, with its actual procedure link.
const POC_ASSAY_ROUTES={
 'Rapid influenza test':'flu',
 'Rapid SARS-CoV-2 test':'sars',
 'Rapid respiratory syncytial virus test':'rsv',
 'Rapid group A Streptococcus test':'strep',
 'Conjunctivitis rapid test':'adeno'
};
function panelHref(match){
 const id=match.section?.id,title=match.panel?.title;
 if(id==='poc'&&POC_ASSAY_ROUTES[title])return '#poc/'+POC_ASSAY_ROUTES[title];
 if(id==='clinitek')return '#clinitek/'+(/pregnancy|chorionic|hcg/i.test(title)?'hcg-cassette':'ua-strip');
 return '#'+id;
}
function uniquePanels(rows,market){
 const seen=new Set();
 return (rows||[]).filter(match=>{
  if(!allowsSection(match.section?.id,market))return false;
  if(!match.section||!match.panel)return true;
  const key=match.section.id+'|'+norm(match.panel.title);
  if(seen.has(key))return false;
  seen.add(key);return true;
 });
}
function assaySearchRecords(records,panels,query,ctx){
 // Keep explicit procedure, QC, order, and named instrument searches navigable.
 if(!panels.some(x=>x.section&&x.panel)||
  /\b(?:template|templates|log|logs|form|forms|document|documents|pdf|checklist|checklists|training|competency|calibration|maintenance|qc|quality|workflow|workflows|calculator|pathway|order|orders|ordering|shipping|courier|procedure|procedures|instructions|guide|guides|troubleshooting|support|package insert)\b/.test(norm(query)))return records;
 const featured=directDestination(query,records,ctx);
 const matched=panels.filter(x=>x.section&&x.panel);
 const routes=new Set(matched.map(panelHref));
 const devices=new Set(matched.map(x=>x.section.id));
 return records.filter(item=>{
  if(item===featured||item.category!=='In-house testing')return true;
  if(routes.has(item.href)||devices.has(item.href?.slice(1)))return false;
  // A section subtitle or a passing mention in a guide is not another test.
  return suggestionNameScore(query,[item.title])>0;
 });
}
function render(arg){
 const q=arg.query||'',filter=CATEGORIES.includes(arg.filter)?arg.filter:'All';
 ensureExternalCatalog(q);
 const panels=uniquePanels(arg.panelResults,arg.market);
 const records=assaySearchRecords(find(q,arg),panels,q,arg);
 const sendouts=(arg.sendoutResults||[]).filter(x=>(arg.market||x.lab!=='pathmd')&&x.lab!=='htrx'&&(arg.market!=='ny'||x.lab!=='pathmd'));
 const directSendoutTests=records.filter(x=>x.kind==='sendout-test');
 const groups=CATEGORIES.map(category=>{
  const rows=records.filter(x=>x.category===category);
  const extraCount=category==='In-house testing'?panels.length:category==='Sendout testing'?sendouts.length:0;
  return {category,rows,count:rows.length+extraCount};
 });
 const total=groups.reduce((n,x)=>n+x.count,0);
 // Prioritize real testing options when a clinical assay or pathogen matches.
 // Searches specifically about documents, workflows or tools keep those resources first.
 const resourceIntent=/\b(?:template|templates|log|logs|form|forms|document|documents|pdf|checklist|checklists|training|competency|calibration|maintenance|qc|quality|workflow|workflows|calculator|pathway|order|orders|ordering|shipping|courier)\b/.test(norm(q));
 const testingFirst=Boolean((panels.length||sendouts.length||directSendoutTests.length)&&!resourceIntent);
 let html='<div class="eyebrow">LAB CENTRAL / UNIVERSAL SEARCH</div><h1 class="page-h1">Search Lab Central</h1>'+
 '<p class="lede">Results for “'+E(q)+'” across documents, tools, workflows, in-house testing and sendout references.</p>'+
 '<div class="gs-search-summary"><strong>'+total+' '+(total===1?'result':'results')+'</strong><span>Search by test name, code, category, shorthand or keyword. Word order and small spelling mistakes are supported.</span></div>'+
 ([].concat(records,panels,sendouts).some(x=>x.approximate)?'<p class="gs-index-status">Some results are approximate spelling matches. Confirm the exact test name and code before using a collection guide.</p>':'')+
 (pendingCatalog&&!externalCatalog?'<p class="gs-index-status" role="status">Loading Quest and Labcorp test indexes…</p>':'')+
 (catalogFailed?'<p class="gs-index-status">Some external test indexes could not be loaded. Open the calculators for full searches.</p>':'')+
 '<div class="gs-filters" role="group" aria-label="Filter search results by category">'+
 '<button type="button" data-filter="All" class="gs-filter'+(filter==='All'?' is-selected':'')+'" aria-pressed="'+(filter==='All')+'">All <span>'+total+'</span></button>'+
 groups.map(x=>'<button type="button" data-filter="'+E(x.category)+'" class="gs-filter'+(filter===x.category?' is-selected':'')+'" aria-pressed="'+(filter===x.category)+'">'+E(x.category)+' <span>'+x.count+'</span></button>').join('')+'</div>';
 const visible=groups.filter(x=>x.count&&(filter==='All'||filter===x.category));
 const featured=directDestination(q,records,arg);
 const showFeatured=featured&&(filter==='All'||filter===featured.category);
 if(showFeatured){
  html+='<section class="gs-group gs-top-result" aria-label="Top search result"><div class="gs-group-heading"><h2>Top match</h2></div>'+
   '<div class="gs-results">'+itemCard(featured,arg.resultArt)+'</div></section>';
 }
 // Show the direct result once, without changing aggregate category counts.
 let display=visible.map(group=>{
  const rows=showFeatured?group.rows.filter(item=>item!==featured):group.rows;
  return {...group,rows,count:group.count-(group.rows.length-rows.length)};
 }).filter(group=>group.count);
 if(testingFirst){
  // Display real testing options across both sources before any guides or resources.
  // A related in-house guide must not precede a sendout test card.
  const primary=[];
  for(const category of ['In-house testing','Sendout testing']){
   const group=display.find(x=>x.category===category);
   if(!group)continue;
   if(category==='In-house testing'&&panels.length)
    primary.push({category,rows:[],count:panels.length,primaryOnly:true});
   if(category==='Sendout testing'){
    const tests=group.rows.filter(x=>x.kind==='sendout-test');
    if(tests.length||sendouts.length)
     primary.push({category,rows:tests,count:tests.length+sendouts.length,primaryOnly:true});
   }
  }
  const related=display.map(group=>{
   const rows=group.rows.filter(x=>x.kind!=='sendout-test');
   return {...group,rows,count:rows.length,relatedOnly:true};
  }).filter(group=>group.count);
  display=primary.concat(related);
 }
 display.forEach(group=>{
  const heading=group.relatedOnly&&group.category==='In-house testing'?'Related in-house guides':
   group.relatedOnly&&group.category==='Sendout testing'?'Related sendout guides':group.category;
  html+='<section class="gs-group" aria-label="'+E(heading)+' search results"><div class="gs-group-heading"><h2>'+E(heading)+'</h2><span>'+group.count+' '+(group.count===1?'result':'results')+'</span></div>';
  if(group.category==='In-house testing'&&panels.length&&!group.relatedOnly){
   html+='<div class="gs-assay-results gs-assay-first"><p class="gs-assay-caption">Matching in-house testing options</p><div class="lab-search-sources">'+arg.labSearchResultGroup('inhouse','In-house panels','Available in-house testing options',panels.map(arg.searchPanelCard).join(''),panels.length)+'</div></div>';
  }
  const tests=group.category==='Sendout testing'&&!group.relatedOnly?group.rows.filter(x=>x.kind==='sendout-test'):[];
  const molecular=group.relatedOnly?[]:sendouts;
  if(group.category==='Sendout testing'&&(tests.length||molecular.length)){
   html+='<div class="gs-assay-results gs-assay-first"><p class="gs-assay-caption">Matching sendout testing options</p><div class="lab-search-sources gs-sendout-sources">'+renderSendoutSources(tests,molecular,q,arg)+'</div></div>';
  }
  const related=group.primaryOnly?[]:group.rows.filter(x=>x.kind!=='sendout-test');
  if(related.length){
   if(!group.relatedOnly&&((group.category==='In-house testing'&&panels.length)||(group.category==='Sendout testing'&&(sendouts.length||tests.length))))
    html+='<p class="gs-assay-caption">Related guides and references</p>';
   html+='<div class="gs-results">'+related.map(item=>itemCard(item,arg.resultArt)).join('')+'</div>';
  }
  html+='</section>';
 });
 if(!visible.length)html+='<div class="empty-state gs-empty">No matches in '+E(filter==='All'?'Lab Central':filter)+'. Try a broader term such as “QC”, “troponin”, “eGFR”, “sendout”, or “template”.</div>';
 return html;
}
// Lightweight typeahead entries reuse the same ranked index and direct shortcuts.
// Every suggestion opens its own guide, form, calculator or test-menu destination.
// Rank heterogeneous suggestions on the same scale before applying the popup limit.
// An exact code or named destination must not be displaced by a vendor with many broad hits.
function suggestionNameScore(query,labels){
 const q=norm(query),smart=window.LAB_SMART_SEARCH;
 const words=smart?.queryWords(query)||q.split(' ').filter(Boolean);
 return Math.max(0,...labels.filter(Boolean).map(label=>{
  const name=norm(label);
  if(name===q)return 900;
  if(smart){
   const canonical=smart.queryWords(label);
   if(canonical.length===words.length&&words.every(t=>canonical.includes(t)))return 870;
   if(smart.score(smart.create(label),words,{fuzzy:false})>=0){
    if((' '+name+' ').includes(' '+q+' '))return 710;
    return 550;
   }
  }
  if(name.startsWith(q))return 650;
  if((' '+name+' ').includes(' '+q+' '))return 710;
  return 0;
 }));
}
function suggestionGroup(entry){
 const href=entry.href||'',kind=entry.suggestionKind;
 if(entry.action==='lab-group'||entry.action==='sendout-panel'||['sendout','inhouse','kit'].includes(kind)||entry.category==='Sendout testing'||/^(?:#order-sets|#poc(?:\/|$))/.test(href)||/Athena (?:in-house|sendout) order directory| · Athena orders$/i.test(entry.title))return 'tests';
 if(/^lab-templates\.html|^collection-handouts\.html|^assets\/training-checklists\//.test(href))return 'templates';
 if(kind==='equipment')return href.includes('/')?'workflows':'equipment';
 if(entry.category==='Documents')return 'documents';
 if(entry.category==='Tools')return 'tools';
 if(entry.category==='Quality & compliance'||entry.category==='Workflows')return 'workflows';
 if(entry.category==='In-house testing')return 'tests';
 return 'other';
}
function suggestions(query,ctx){
 const SUGGESTION_LIMIT=6;
 const q=norm(query);
 if(!q)return [];
 ensureExternalCatalog(query);
 const panels=uniquePanels(ctx.panelResults,ctx.market);
 const records=assaySearchRecords(find(query,ctx),panels,query,ctx);
 const featured=directDestination(query,records,ctx);
 const sendouts=(ctx.sendoutResults||[]).filter(x=>(ctx.market||x.lab!=='pathmd')&&x.lab!=='htrx'&&(ctx.market!=='ny'||x.lab!=='pathmd'));
 const resourceIntent=/\b(?:template|templates|log|logs|form|forms|document|documents|pdf|checklist|checklists|training|competency|calibration|maintenance|qc|quality|workflow|workflows|calculator|pathway|order|orders|ordering|shipping|courier)\b/.test(q);
 const results=[],seen=new Set();
 const grouped=new Map(['quest','labcorp'].map(lab=>[lab,[]]));
 for(const item of records){
  if(item.kind==='sendout-test'&&grouped.has(item.lab))grouped.get(item.lab).push(item);
 }
 const isGrouped= item=>item?.kind==='sendout-test'&&grouped.has(item.lab);
 const add=(item,priority=0)=>{
  if(!item||!item.title)return;
  const key=[item.action||'open',item.href||item.query||'',item.lab||'',item.panelId||'',item.code||'',item.title].join('|');
  if(seen.has(key))return;
  seen.add(key);results.push({...item,priority});
 };
 const recordPriority=(item,index)=>{
  if(item===featured&&!item.archived)return 1400;
  const code=String(item.code||'');
  const exactCode=item.kind==='sendout-test'&&code&&q.split(' ').includes(code);
  const nameScore=suggestionNameScore(query,[item.testName,item.title]);
  const base=exactCode?1600:nameScore||Math.max(15,180-index);
  const documentIntent=/\b(?:template|templates|log|logs|form|forms|document|documents|pdf|checklist|checklists)\b/.test(q);
  const intentBonus=resourceIntent?(item.kind==='sendout-test'?-180:documentIntent&&item.category==='Documents'?450:100):(item.kind==='sendout-test'?65:0);
  return base+intentBonus-(item.archived?850:0)-(item.approximate?1200:0);
 };
 const resource=(item)=>({
  title:item.title,category:item.category,
  detail:item.kind==='sendout-test'?((item.lab||'Lab').toUpperCase()+(item.code?' · '+item.code:'')+(item.specimen?' · '+item.specimen:'')):
   item.description||'Open reference',
  suggestionKind:item.kind==='sendout-test'?'sendout':
   /^#sendout\/(?:galleri|wyndly)$/.test(item.href)?'kit':
   /^#poc\/(?:flu|rsv|strep|sars|adeno)$/.test(item.href)?'inhouse':
   item.category==='In-house testing'?'equipment':undefined,
  action:'open',
  href:item.href,lab:item.lab,code:item.code,testName:item.testName,specimen:item.specimen,marketLabel:item.marketLabel,clinicMarket:item.clinicMarket,approximate:Boolean(item.approximate)
 });
 if(featured&&!isGrouped(featured))add(resource(featured),recordPriority(featured,0));
 // A bare receiving-lab name means navigation, not a flood of test names.
 // Preserve the direct destination, then offer only concise related workflows.
 const labAlias={quest:'quest', 'quest diagnostics':'quest',labcorp:'labcorp','lab corp':'labcorp',
   cedars:'cedars','cedars sinai':'cedars',pathmd:'pathmd'};
 const bareLab=labAlias[q];
 if(bareLab){
   const priorityTitles={
     quest:['Quest specimen calculator','Quest lockbox','Lab sendout and courier tracking','Athena sendout order directory'],
     labcorp:['Labcorp specimen calculator','Lab sendout and courier tracking','Athena sendout order directory'],
     cedars:['Cedars specimen calculator','Market-specific sendout requirements','Athena sendout order directory'],
     pathmd:['PathMD molecular test menu','Sendout specimen collection and packaging','Market-specific sendout requirements']
   };
   for(const title of priorityTitles[bareLab]){
     const match=records.find(item=>item.title===title&&!item.approximate);
     if(match)add(resource(match));
   }
   for(const item of records){
     if(item.kind==='sendout-test'||item.approximate)continue;
     if(['Tools','Workflows','Documents','Quality & compliance'].includes(item.category))add(resource(item));
   }
   return (ctx.groupedSuggestions?results:results.slice(0,SUGGESTION_LIMIT)).map(({priority,...item})=>({...item,group:suggestionGroup(item)}));
 }
 {
  for(const match of panels){
   if(!match?.section||!match?.panel)continue;
   const href=panelHref(match);
   const nameScore=suggestionNameScore(query,[match.panel.title,match.panel.short]);
   const targetScore=Math.max(0,...(match.hits||[]).map(hit=>suggestionNameScore(query,[hit.name])));
   const namedEquipment=featured?.href==='#'+match.section.id||[match.section.id,match.section.title,...(EQUIPMENT_ALIASES[match.section.id]||[])].some(label=>norm(label)===q);
   const priority=Math.max(namedEquipment?1000:0,nameScore,targetScore?targetScore-95:0,Math.min(300,Math.max(0,match.score||0)))+
    (resourceIntent?-250:105)-(match.approximate?1200:0)-(match.section.archived?850:0);
   add({title:match.panel.title,category:'In-house testing',instrument:match.section.title,assayDevice:match.section.id,assayTitle:match.panel.title,coverage:match.panel.groups,detail:match.section.title+' · Test panel',
    action:'open',href,approximate:Boolean(match.approximate)},priority);
  }
  for(const match of sendouts){
   if(!match?.name)continue;
   add({title:match.name,category:'Sendout testing',detail:(match.labName||'Sendout')+' · Molecular panel',
    action:'sendout-panel',lab:match.lab,panelId:match.id||'',query:match.name,coverage:match.groups,
    approximate:Boolean(match.approximate)},(suggestionNameScore(query,[match.name])||210)+(resourceIntent?-250:75)-(match.approximate?1200:0));
  }
 }
 records.forEach((item,index)=>{
  if(item===featured||isGrouped(item))return;
  add(resource(item),recordPriority(item,index));
 });
 for(const [lab,items] of grouped){
  if(!items.length)continue;
  const ordered=items.map((item,index)=>({item,priority:recordPriority(item,index)})).sort((a,b)=>b.priority-a.priority);
  const best=ordered[0];
  const vendorBonus=q.split(' ').includes(lab)?100:0;
  add({action:'lab-group',lab,title:lab==='quest'?'Quest':'LabCorp',category:'Sendout testing',
   detail:items.length+' matching '+(items.length===1?'test':'tests'),
   children:items.map(resource)},best.priority+vendorBonus);
 }
 // Keep every matching external catalog accessible in the compact popup.
 const groups=results.filter(item=>item.action==='lab-group');
 const top=results.filter(item=>item.action!=='lab-group').sort((a,b)=>b.priority-a.priority).slice(0,SUGGESTION_LIMIT-groups.length);
 return (ctx.groupedSuggestions?results:top.concat(groups)).sort((a,b)=>b.priority-a.priority).map(({priority,...item})=>({...item,group:suggestionGroup(item)}));
}
window.LAB_SITE_SEARCH={render,find,suggestions,panelHref,categories:CATEGORIES,resourceCount:templates.length+checklists.length+referenceDocs.length,ensureExternalCatalog};
})();
