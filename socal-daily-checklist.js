/* Read-only daily laboratory reference by market. Official logs remain the record. */
(function(){
'use strict';
const socalTasks=[
 {id:'bins',group:'Courier readiness',title:'Check receiving-lab sendout bins',desc:'At opening, inspect Quest, Labcorp, Cedars and other designated bins for uncollected specimens or misplaced bags. Check labels and conditions before moving anything.',role:'Lab personnel / RN'},
 {id:'quest-lockbox',group:'Courier readiness',title:'Check the Quest lockbox (if applicable)',desc:'Only at clinics using a Quest lockbox, confirm no prior-day samples or unresolved courier pickup remain. Otherwise check the designated Quest pickup area. Verify correct secure holding and escalate missed collections promptly.',role:'Lab personnel / RN'},
 {id:'pathmd',group:'Courier readiness',title:'Check PathMD specimens and courier readiness (if applicable)',desc:'At clinics with active PathMD service, check the designated specimen staging area and local courier handoff. Flag missed pickups or overnight specimens promptly; verify clinic-specific pickup and temperature requirements.',role:'Lab personnel / RN'},
 {id:'clean',badges:['Log Required'],group:'Environment & logs',title:'Cleaning and disinfection log',desc:'Confirm required bench and station disinfection is documented with the product/contact time and any outstanding cleaning issue addressed.',role:'Lab personnel / RN'},
 {id:'fridge',badges:['Log Required'],group:'Environment & logs',title:'Refrigerator temperature',desc:'Read, record and assess current/min/max where applicable. Escalate excursions, quarantine affected material as directed, and document corrective action.',role:'Lab personnel / RN'},
 {id:'freezer',badges:['Log Required'],group:'Environment & logs',title:'Freezer temperature',desc:'Verify required freezer checks and out-of-range alarms. Do not assume thawed reagents or controls are usable without review.',role:'Lab personnel / RN'},
 {id:'room',badges:['Log Required'],group:'Environment & logs',title:'Room temperature and humidity',desc:'Record the room conditions and compare them with all active instrument/reagent allowable operating ranges. Report excursions.',role:'Lab personnel / RN'},
 {id:'eyewash',badges:['Log Required'],group:'Environment & logs',title:'Eyewash station check',desc:'Complete the daily bump test. Perform the weekly three-minute flush if due, following the approved site procedure. Record completion, initials and any corrective actions in the Eyewash Station Maintenance Log.',role:'Lab personnel / RN',logUrl:'assets/lab-templates/generated/Eyewash-Station-Maintenance-Log.pdf?v=20261202-wordmark',logLabel:'Open Eyewash Station Maintenance Log (PDF)'},
 {id:'clinitek',badges:['Log Required'],group:'Instrument QC & readiness',title:'Siemens Clinitek cleaning and readiness',desc:'Inspect the Clinitek test table and insert for residue. Clean them using the Clinitek maintenance instructions. Check the monthly UA and hCG QC log and run controls if due or triggered by a new lot or shipment.',role:'Trained lab personnel / RN'},
 {id:'sysmex',group:'Instrument QC & readiness',badges:['QC','Printouts Needed','Log Required'],qcGuide:{instrument:'sysmex',tab:'daily-qc'},logUrl:'assets/lab-templates/Pochi_Daily_Blank_Check_and_Control_Log.pdf?v=20261202-natural-fonts',logLabel:'Open Pochi Daily Blank Check and Control Log (PDF)',title:'Sysmex pocH daily QC and blank check',desc:'Run/verify three-level EIGHTCHECK control and approved blank/background check. Confirm acceptable results, complete the combined Pochi Daily Blank Check and Control Log, then file all three QC printouts and the blank-check printout.',role:'Trained lab personnel / RN'},
 {id:'triage',group:'Instrument QC & readiness',badges:['QC','Printouts Needed','Log Required'],qcGuide:{instrument:'triage',tab:'daily-qc'},logUrl:'assets/lab-templates/Triage-MeterPro-Daily-QC-Log.pdf?v=20261202-natural-fonts',logLabel:'Open Triage Daily QC Log (PDF)',title:'Triage electronic QC Device',desc:'Run the reusable electronic QC Device daily when patient testing is performed. Separately review each active assay lot liquid-QC due date and new shipment/lot requirements.',role:'Trained lab personnel / RN'},
 {id:'rapid',badges:['Log as needed'],group:'Instrument QC & readiness',title:'Rapid POC station and test-kit QC',desc:'Check supplies, stock, expiry and required new shipment/lot QC for QuickVue, Sofia, FebriDx and other active POC kits. Document any failed controls or unavailable kits.',role:'Lab personnel / RN'},
 {id:'navigator',group:'Tasks & handoff',title:'Check and resolve Navigator tasks',desc:'Review open specimen follow-ups, rejected tests, provider communications and lab-related Navigator tasks. Close only resolved items and hand off outstanding issues.',role:'Lab personnel / RN'}
];
// New York checklist supplied by the NY lab team. Keep the three source sections
// separate from the generic market checklist and do not infer site equipment.
const nySections=[
 {id:'daily',title:'Daily lab tasks',description:'Opening and daily readiness checks',groups:[
  {title:'Sysmex pocH-100i (CBC)',badges:['Log Required'],items:['Power on and complete startup','Print and review blank check','Run three control levels (Red, White, Black)','Verify QC is within range and documented']},
  {title:'Triage (Troponin I, D-Dimer, BNP)',badges:['Log Required'],items:['Instrument on and operational','QC device: check daily versus monthly requirements','Cassettes stored at appropriate temperature']},
  {title:'Piccolo Xpress',items:['Instrument on with no error messages','Cassettes stored at appropriate temperature','Rotor drawer clean and empty']},
  {title:'Siemens Clinitek (Urinalysis)',badges:['Log Required'],items:['Instrument on','Platform clean','Verify strip and hCG cassette lots and expiration']},
  {title:'BioFire SPOTFIRE',items:['Instrument status normal','Pouches stored correctly','Weekly restart completed if due'],note:'QC on new shipments; no routine monthly QC.'},
  {title:'Eyewash station',badges:['Log Required'],items:['Bump test completed','Weekly three-minute flush if due']},
  {title:'Temperatures',badges:['Log Required'],items:['Lab temperature and humidity recorded','Refrigerator temperature recorded','Freezer temperature recorded']}
 ]},
 {id:'shutdown',title:'End-of-day shutdown',description:'Instrument shutdown and laboratory close',groups:[
  {title:'Sysmex pocH-100i (CBC)',badges:['Log Required'],items:['Instrument shut down per protocol','No samples remaining']},
  {title:'Triage / Quidel',items:['No samples remaining','Instrument powered off']},
  {title:'Piccolo Xpress',items:['No samples remaining','Instrument powered off']},
  {title:'Siemens Clinitek',badges:['Log Required'],items:['Platform cleaned','No samples remaining','Instrument powered off']},
  {title:'BioFire SPOTFIRE',items:['No samples remaining','Restart per protocol (weekly)']},
  {title:'General laboratory close',badges:['Log Required'],items:['Biohazard waste disposed','Surfaces disinfected','Request supplies that are below the listed inventory minimum']}
 ]},
 {id:'inventory',title:'Inventory minimums',description:'Maintain at least one full box of each item',groups:[
  {title:'Minimum stock',items:['CBC reagents','Triage test cassettes','Piccolo cassettes','Urinalysis strips / hCG cassettes','BioFire SPOTFIRE pouches: one full-panel box and one mini-panel box']}
 ]}
];
const nyCount=section=>section.groups.reduce((sum,g)=>sum+g.items.length,0);
const nyTaskRows=nySections.flatMap(section=>section.groups.map((group,i)=>({id:section.id+'-'+i,group:section.title,title:group.title,desc:group.items.join('; '),note:group.note,role:'Lab personnel / RN'})));
// Apply the NY minimum-stock convention to the other markets without
// treating the market reference as a confirmed clinic equipment inventory.
const otherInventory=[
 'CBC reagents (Sysmex)',
 'Triage test cassettes (where still in use)',
 'PATHFAST reagent cartridges for each active assay',
 'Piccolo reagent discs for each active panel',
 'Urinalysis strips / hCG cassettes',
 'BioFire SPOTFIRE pouches: one full-panel box and one mini-panel box (where both are used)',
 'BioFire TORCH pouches for each active panel',
 'Sofia 2 and other rapid-test kits in use'
];
const inventoryDescription='Maintain at least one full box of each applicable item. Only stock assays and supplies used at your clinic.';
function dailyTaskLines(t){
 // Preserve the existing task wording; use sentence boundaries as scan points.
 return t.desc.match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g)?.map(x=>x.trim()).filter(Boolean)||[t.desc];
}
const sharedTasks=[
 {id:'pending',group:'Courier readiness',title:'Review sendout bins and staging areas',desc:'At opening, inspect receiving-lab bins, lockboxes (if applicable) and staging areas for specimens or sealed bags left from the previous shift. Check labeling, storage conditions and missed pickups.',role:'Lab personnel / RN'},
 {id:'couriers',group:'Courier readiness',title:'Confirm courier pickup readiness',desc:'Check assigned receiving-lab pickup points, shipping bags and courier schedules. Escalate missed collections using the market procedure.',role:'Lab personnel / RN'},
 {id:'clean',badges:['Log Required'],group:'Environment & logs',title:'Cleaning and disinfection log',desc:'Verify required bench and station disinfection is documented and address any outstanding cleaning issues.',role:'Lab personnel / RN'},
 {id:'fridge',badges:['Log Required'],group:'Environment & logs',title:'Refrigerator temperature',desc:'Record the current temperature and min/max values if the display provides them. For an out-of-range reading, protect temperature-sensitive stock, notify the Lab Supervisor and record the reading and corrective action.',role:'Lab personnel / RN'},
 {id:'freezer',badges:['Log Required'],group:'Environment & logs',title:'Freezer temperature',desc:'Review freezer readings and alarms. Escalate excursions before using affected reagents or controls.',role:'Lab personnel / RN'},
 {id:'room',badges:['Log Required'],group:'Environment & logs',title:'Room temperature and humidity',desc:'Record ambient conditions and check against the required ranges for active instruments and reagents.',role:'Lab personnel / RN'},
 {id:'eyewash',badges:['Log Required'],group:'Environment & logs',title:'Eyewash station check',desc:'Complete the daily bump test. Perform the weekly three-minute flush if due, following the approved site procedure. Record completion, initials and any corrective actions in the Eyewash Station Maintenance Log.',role:'Lab personnel / RN',logUrl:'assets/lab-templates/generated/Eyewash-Station-Maintenance-Log.pdf?v=20261202-wordmark',logLabel:'Open Eyewash Station Maintenance Log (PDF)'},
 {id:'clinitek',badges:['Log Required'],group:'Instrument QC & readiness',title:'Siemens Clinitek cleaning and readiness',desc:'Inspect the Clinitek test table and insert for residue. Clean them using the Clinitek maintenance instructions. Check the monthly UA and hCG QC log and run controls if due or triggered by a new lot or shipment.',role:'Trained lab personnel / RN'},
 {id:'sysmex',group:'Instrument QC & readiness',title:'Sysmex pocH daily QC and blank check',desc:'If installed, run or verify three EIGHTCHECK QC levels and the blank/background check. Complete the Pochi Daily Blank Check and Control Log, and file all three QC printouts plus the blank-check printout in the daily binder.',role:'Trained lab personnel / RN',badges:['QC','Printouts Needed','Log Required'],qcGuide:{instrument:'sysmex',tab:'daily-qc'},logUrl:'assets/lab-templates/Pochi_Daily_Blank_Check_and_Control_Log.pdf?v=20261202-natural-fonts',logLabel:'Open Pochi Daily Blank Check and Control Log (PDF)'},
 {id:'triage',group:'Instrument QC & readiness',title:'Triage electronic QC Device',desc:'If installed, run the electronic QC Device daily when testing is performed. Check liquid-QC due dates and new-lot or new-shipment requirements. Print/file the daily QC record.',role:'Trained lab personnel / RN',badges:['QC','Printouts Needed','Log Required'],qcGuide:{instrument:'triage',tab:'daily-qc'},logUrl:'assets/lab-templates/Triage-MeterPro-Daily-QC-Log.pdf?v=20261202-natural-fonts',logLabel:'Open Triage Daily QC Log (PDF)'},
 {id:'rapid',badges:['Log as needed'],group:'Instrument QC & readiness',title:'Rapid POC station and test-kit QC',desc:'Check supplies, stock, expiry and new shipment/lot QC requirements for active POC kits. Document failed controls or unavailable kits.',role:'Lab personnel / RN'},
 {id:'handoff',group:'Tasks & handoff',title:'Review outstanding lab follow-ups',desc:'Address specimen issues, rejected tests and open lab-related tasks. Resolve or hand off outstanding items before the end of shift.',role:'Lab personnel / RN'}
];

/* Tasks stay market-scoped; clinic selection provides a dedicated view for each site.
   The equipment/binder inventory must be verified locally before SOP use. */
const socalBinder=[
 {"id":"temperature","title":"Daily Temperature & Humidity Log","desc":"Record and file required room, refrigerator, freezer and humidity readings. Document any excursion and corrective action.","role":"Lab personnel / RN","template":"temperature"},
 {"id":"cleaning","title":"Daily Cleaning and Disinfection Log","desc":"Record required work-surface cleaning, disinfection and operator initials. Note any missed tasks or corrective action.","role":"Lab personnel / RN","template":"cleaning"},
 {"id":"sysmex-control","title":"Pochi Daily Blank Check and Control Log","desc":"If installed, record the daily blank check and EIGHTCHECK Low, Normal and High QC together. Attach the blank-check printout and all three QC printouts.","role":"Trained lab personnel / RN","template":"sysmex-control","badges":["Printouts Needed"]},
 
 {"id":"sysmex-maint","title":"pocH-100i Maintenance Log","desc":"Use the original Sysmex maintenance log for daily status, shutdown and QC; biweekly/150-sample and quarterly/1,500-sample maintenance; reagent replacement, as-needed tasks and supervisor review.","role":"Trained lab personnel / RN","template":"sysmex-maint"},
 {"id":"triage-daily","title":"Triage MeterPro Daily QC Log","desc":"If installed, document the daily electronic QC Device result when required and file its QC printout. Keep liquid QC in the monthly binder.","role":"Trained lab personnel / RN","template":"triage-daily","badges":["Printouts Needed"]},
 {"id":"clinitek-maint","title":"Siemens Urinalysis Maintenance and Cleaning Log","desc":"Record Clinitek test-table/platform cleaning and maintenance according to the site SOP. Keep this separate from the environmental and general cleaning logs.","role":"Trained lab personnel / RN","template":"clinitek-maint"},
 {"id":"eyewash","title":"Eyewash Station Maintenance Log","desc":"Record required eyewash checks and flushing on the approved schedule, with initials and any corrective actions.","role":"Lab personnel / RN","template":"eyewash"}
];
// Reference cadences sourced from the instrument QC overview. Only applicable
// when the instrument is installed and the clinic's approved SOP requires it.
// Recurring 28-day checks are shown separately from calendar-month checks.
const GENERATED_PRINTABLE_PDFS = {
  "temperature": "assets/lab-templates/generated/Daily-Temperature-Log.pdf?v=20261202-wordmark",
  "cleaning": "assets/lab-templates/generated/Daily-Cleaning-and-Disinfection-Log.pdf?v=20261202-surface-cleaning",
  "clinitek-ua": "assets/lab-templates/CLINITEK-UA-hCG-Control-Log.pdf?v=20261202-wordmark",
  "clinitek-hcg": "assets/lab-templates/CLINITEK-UA-hCG-Control-Log.pdf?v=20261202-wordmark",
  "clinitek-maint": "assets/lab-templates/generated/Siemens-Urinalysis-Maintenance-Log.pdf?v=20261202-wordmark",
  "eyewash": "assets/lab-templates/generated/Eyewash-Station-Maintenance-Log.pdf?v=20261202-wordmark",
  "waived-qc": "assets/lab-templates/generated/Waived-Test-Quality-Control-Log.pdf?v=20261202-wordmark",
  "febridx-qc": "assets/lab-templates/generated/FebriDx-Quality-Control-Log.pdf?v=20261202-wordmark",
  "remedial": "assets/lab-templates/generated/Comprehensive-Remedial-Action-Log.pdf?v=20261202-wordmark",
  "sofia-cal": "assets/lab-templates/generated/Sofia-2-Calibration-Check-Log.pdf?v=20261202-wordmark",
  "sofia-qc": "assets/lab-templates/generated/Sofia-2-QC-Log.pdf?v=20261202-wordmark",
  "fire-extinguisher": "assets/lab-templates/generated/Fire-Extinguisher-Monthly-Inspection-Log.pdf?v=20261202-wordmark"
};
const monthlyQcTasks=[
 {id:'pathfast-28d',group:'Recurring QC & calibration',title:'PATHFAST calibration and QC',frequency:'Every 28 days',desc:'Complete calibration and both QC levels for the active PATHFAST assays before the instrument lockout. Verify acceptable results and document any failure or repeat.',role:'Authorized trained personnel',badges:['QC','Printouts Needed','Log Required'],qcGuide:{instrument:'pathfast',tab:'cal-qc'},logUrl:'assets/lab-templates/PATHFAST%20CAL%20%2B%20QC%20Log.pdf?v=20261202-natural-fonts',logLabel:'Open calibration/QC printout log (PDF)'},
 {id:'pathfast-weekly-maint',badges:['Log Required'],group:'Routine instrument maintenance',title:'PATHFAST weekly maintenance',frequency:'Every week',desc:'Replace the tip waste box; clean the reagent cartridge rack; clean the stage surface.',note:'Record completion on the original PATHFAST Operational & Maintenance Schedule (Attachment K).',role:'Authorized trained personnel',logUrl:'assets/lab-templates/PATHFAST-Operational-and-Maintenance-Schedule.pdf?v=20261202-wordmark'},
 {id:'pathfast-monthly-maint',badges:['Log Required'],group:'Routine instrument maintenance',title:'PATHFAST monthly maintenance',frequency:'Every month',desc:'Clean the outside of the instrument; clean the piercing nozzle edges; clean the tip holder.',note:'Record completion on the same original PATHFAST Operational & Maintenance Schedule (Attachment K).',role:'Authorized trained personnel',logUrl:'assets/lab-templates/PATHFAST-Operational-and-Maintenance-Schedule.pdf?v=20261202-wordmark'},
  {id:'piccolo-30d',group:'Recurring QC & calibration',title:'Piccolo Xpress external QC',frequency:'Every month or new lot/shipment',desc:'Run the required control levels for panels in use according to the clinic panel schedule. Complete new-lot or new-shipment checks as specified, and attach both analyzer printouts to the Piccolo Monthly QC Log.',role:'Authorized trained personnel',badges:['QC','Printouts Needed','Log Required'],qcGuide:{instrument:'piccolo',tab:'monthly-qc'},logUrl:'assets/lab-templates/Piccolo_Monthly_QC_Log.pdf?v=20261202-natural-fonts',logLabel:'Open Piccolo Monthly QC Log (PDF)'},
 {id:'triage-30d',group:'Recurring QC & calibration',title:'Quidel Triage liquid QC',frequency:'Every month or new lot/shipment',desc:'Run the required liquid QC for active assay lots monthly and when a new lot or shipment is received. This is separate from the daily electronic QC Device.',role:'Authorized trained personnel',badges:['QC','Printouts Needed','Log Required'],qcGuide:{instrument:'triage',tab:'liquid-qc-every-30-days'},logUrl:'assets/lab-templates/Triage-MeterPro-Control-Log.pdf?v=20261202-natural-fonts',logLabel:'Open Triage Monthly QC Log (PDF)'},
 {id:'clinitek-monthly',group:'Recurring QC & calibration',title:'Siemens Clinitek UA / hCG QC',frequency:'Monthly and as required',desc:'Complete urine dipstick and hCG external QC on the approved market schedule and for applicable new-bottle or new-lot events.',role:'Trained lab personnel / RN',badges:['QC','Printouts Needed','Log Required'],qcGuide:{instrument:'clinitek',tab:'combined-qc'},logUrl:'assets/lab-templates/CLINITEK-UA-hCG-Control-Log.pdf?v=20261202-wordmark',logLabel:'Open UA + hCG QC Log (PDF)'},
 {id:'sofia-cal-30d',group:'Recurring QC & calibration',title:'Sofia 2 optical calibration check',frequency:'Every 30 days',desc:'Run the optical calibration check with the dedicated calibration cassette. Document the calibration result in the approved QC log. Separately perform and document assay external QC for new shipments or lots when required by the IFU.',role:'Trained lab personnel / RN',badges:['QC','Log Required'],qcGuide:{instrument:'sofia',tab:'calibration-scan-ma'},logUrl:GENERATED_PRINTABLE_PDFS['sofia-cal'],logLabel:'Open Sofia 2 Calibration Log (PDF)'},
 {id:'fire-extinguisher',group:'Safety & Facilities',title:'Fire extinguisher monthly inspection',frequency:'Every month',desc:'Verify the monthly visual inspection was completed for each clinic extinguisher. Confirm it is mounted and accessible, pressure gauge is in range when present, pin/seal intact, and no damage, corrosion, leaks or blocked nozzle.',note:'If Facilities already completed the check, verify its dated tag, checklist or electronic record. Otherwise arrange an inspection with Facilities or assigned staff, document date/initials and escalate defects immediately. Annual servicing is separate.',role:'Facilities / designated clinic staff'}
];
const monthlyBinder=[
 {"id":"pathfast-qc","title":"PATHFAST Calibration and QC Printouts (Every 28 Days)","desc":"Use a separate page for each analyte and attach two CAL 1, two CAL 2, QC 1 and QC 2 printouts every 28 days, with identifiers and corrective actions.","role":"Trained lab personnel / RN","template":"pathfast-qc","badges":["Printouts Needed"]},
 {"id":"pathfast-maint","title":"PATHFAST Operational and Maintenance Schedule (Attachment K)","desc":"Use the original SOP-0523 Rev 02, Attachment K for the three weekly and three monthly maintenance checks, plus printer-paper replacement and self-check when applicable. Record date/initials and instrument details on the same log.","role":"Trained lab personnel / RN","template":"pathfast-maint"},
  {"id":"piccolo-qc","title":"Piccolo Monthly QC Log","desc":"Record the disc panel, lot and expiration, QC test date, initials and control lots/expirations. Attach both Level 1 and Level 2 analyzer printouts on this exact PDF.","role":"Trained lab personnel / RN","template":"piccolo-qc","badges":["Printouts Needed"]},
 {"id":"triage-liquid","title":"Triage MeterPro Liquid QC Control Log","desc":"Record scheduled liquid controls for active assay lots and file corresponding QC printouts, separate from daily electronic QC.","role":"Trained lab personnel / RN","template":"triage-liquid","badges":["Printouts Needed"]},
 {"id":"sofia-cal","title":"Sofia 2 Calibration Check Log","desc":"Record the 30-day optical calibration check result, date and operator. Sofia 2 does not require a printout.","role":"Trained lab personnel / RN","template":"sofia-cal"},
 {"id":"sofia-qc","title":"Sofia 2 Quality Control Log","desc":"Document positive and negative external QC for new shipments, new lots or other approved triggers. No printout is required.","role":"Trained lab personnel / RN","template":"sofia-qc"},
 {"id":"clinitek-combined","title":"CLINITEK UA + hCG Control Log","desc":"Document monthly and event-triggered UA low/high controls and hCG negative/positive controls on the same form. Attach the corresponding QC printouts.","role":"Trained lab personnel / RN","template":"clinitek-combined","badges":["Printouts Needed"]},
 {"id":"waived-qc","title":"Waived Test Quality Control Log","desc":"Record rapid-test controls for new shipments, new lots and additional QC events listed in the kit-specific guide.","role":"Trained lab personnel / RN","template":"waived-qc","badges":["As needed"]},
 {"id":"febridx-qc","title":"FebriDx Quality Control Log","desc":"As needed, document external controls for new kit boxes, lots or other required QC events, including failed controls.","role":"Trained lab personnel / RN","template":"febridx-qc","badges":["As needed"]},
 {"id":"remedial","title":"Comprehensive Remedial Action Log","desc":"For each failed QC, specimen or instrument incident, record the problem, corrective actions and resolution. Complete this log when an incident occurs.","role":"Lab personnel / RN","template":"remedial","badges":["As needed"]},
 {"id":"fire-extinguisher","title":"Fire Extinguisher Monthly Inspection Record","desc":"Confirm monthly inspection is documented for each extinguisher on an approved tag, Facilities checklist or electronic log. If a current record exists, do not duplicate it; otherwise coordinate the inspection and record it. Report deficiencies promptly.","role":"Facilities / designated clinic staff","template":"fire-extinguisher"}
];
const sharedBinder=[
 {"id":"temperature","title":"Daily Temperature & Humidity Log","desc":"Record and file required room, refrigerator, freezer and humidity readings. Document any excursion and corrective action.","role":"Lab personnel / RN","template":"temperature"},
 {"id":"cleaning","title":"Daily Cleaning and Disinfection Log","desc":"Record required work-surface cleaning, disinfection and operator initials. Note any missed tasks or corrective action.","role":"Lab personnel / RN","template":"cleaning"},
 {"id":"sysmex-control","title":"Pochi Daily Blank Check and Control Log","desc":"If installed, record the daily blank check and EIGHTCHECK Low, Normal and High QC together. Attach the blank-check printout and all three QC printouts.","role":"Trained lab personnel / RN","template":"sysmex-control","badges":["Printouts Needed"]},
 
 {"id":"sysmex-maint","title":"pocH-100i Maintenance Log","desc":"Use the original Sysmex maintenance log for daily status, shutdown and QC; biweekly/150-sample and quarterly/1,500-sample maintenance; reagent replacement, as-needed tasks and supervisor review.","role":"Trained lab personnel / RN","template":"sysmex-maint"},
 {"id":"triage-daily","title":"Triage MeterPro Daily QC Log","desc":"If installed, document the daily electronic QC Device result when required and file its QC printout. Keep liquid QC in the monthly binder.","role":"Trained lab personnel / RN","template":"triage-daily","badges":["Printouts Needed"]},
 {"id":"clinitek-maint","title":"Siemens Urinalysis Maintenance and Cleaning Log","desc":"Record Clinitek test-table/platform cleaning and maintenance according to the site SOP. Keep this separate from the environmental and general cleaning logs.","role":"Trained lab personnel / RN","template":"clinitek-maint"},
 {"id":"eyewash","title":"Eyewash Station Maintenance Log","desc":"Record required eyewash checks and flushing on the approved schedule, with initials and any corrective actions.","role":"Lab personnel / RN","template":"eyewash"}
];
const markets=[
 {id:'socal',name:'Southern California',short:'SoCal',tasks:socalTasks,monthly:monthlyQcTasks,binder:socalBinder,clinics:[
  {id:'bh',name:'Beverly Hills'},
  {id:'bh-satellite',name:'Beverly Hills La Cienega'},
  {id:'sm',name:'Santa Monica'},
  {id:'mb',name:'Manhattan Beach'}
 ]},
 {id:'norcal',name:'Northern California',short:'NorCal',tasks:sharedTasks,monthly:monthlyQcTasks,monthlyBinder:monthlyBinder,binder:sharedBinder,clinics:[
  {id:'sf',name:'San Francisco'},
  {id:'palo-alto',name:'Palo Alto'}
 ]},
 {id:'ny',name:'New York',short:'New York',tasks:nyTaskRows,monthly:monthlyQcTasks,monthlyBinder:monthlyBinder,binder:sharedBinder,clinics:[
  {id:'ues',name:'Upper East Side'},
  {id:'tribeca',name:'Tribeca'},
  {id:'hamptons',name:'Hamptons'},
  {id:'fifth',name:'5th Avenue'},
  {id:'gramercy',name:'Gramercy'},
  {id:'hudson-yards',name:'Hudson Yards'}
 ]},
 {id:'fl',name:'Florida',short:'Florida',tasks:sharedTasks,monthly:monthlyQcTasks,monthlyBinder:monthlyBinder,binder:sharedBinder,clinics:[
  {id:'boca',name:'Boca Raton'},
  {id:'palm-beach',name:'Palm Beach'},
  {id:'coral-gables',name:'Coral Gables'}
 ]}
];
const groupOrder=['Courier readiness','Environment & logs','Instrument QC & readiness','Tasks & handoff'];
let selectedMarket=window.LAB_MARKET?.get()||'socal';
let selectedView='daily';
let selectedMonthlyView='monthly';
let currentPage='daily';
const siteByMarket=Object.fromEntries(markets.map(m=>[m.id,m.clinics[0].id]));
function safe(x){return String(x??'').replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]})}
/* Shared outlined guide symbols used in the selector tiles and section headers. */
function dqcSectionIcon(kind){
 const shapes={
  binder:'<rect x="4" y="2.7" width="16" height="18.6" rx="2.1"/><path d="M9.3 2.7v18.6M13 7h4M13 11h4M13 15h2.8"/><circle cx="6.7" cy="7" r=".7"/><circle cx="6.7" cy="12" r=".7"/><circle cx="6.7" cy="17" r=".7"/>',
  checklist:'<rect x="4.5" y="4.2" width="15" height="17" rx="2.1"/><path d="M9 2.5h6v3.3H9zM8.1 11l1.6 1.6 2.6-2.7M14.3 11.2h2.1M8.1 16.8l1.6 1.6 2.6-2.7M14.3 17h2.1"/>',
  qc:'<path d="M12 3 3.5 7v5.5c0 4.2 3.1 7.4 8.5 9 5.4-1.6 8.5-4.8 8.5-9V7L12 3Z"/><path d="m8.5 12.1 2.5 2.5 4.8-5.2"/>',
  monthly:'<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 10h17M8 14h2M13 14h3M8 17.4h2M13 17.4h3"/>',
  inventory:'<rect x="3.5" y="7" width="17" height="14" rx="2"/><path d="M3.5 11h17M8 7V3.5h8V7M10 15h4"/>',
  printer:'<path d="M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-4a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v4a2 2 0 0 1-2 2h-2M6 14h12v7H6zM17 11h2"/>',
  templates:'<path d="M5 3.5h10l4 4V21H5zM15 3.5v4h4M8 12h8M8 16h8M8 9h3"/>'
 };
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(shapes[kind]||shapes.checklist)+'</svg>';
}
function taskItem(t){
 const badges=Array.isArray(t.badges)&&t.badges.length
   ?'<div class="dqc-task-badges" aria-label="Task requirements">'+t.badges.map(function(badge){
     return '<span class="dqc-task-badge '+(badge==='QC'?'is-qc':'is-print')+'">'+safe(badge)+'</span>';
    }).join('')+'</div>'
   :'';
 const logLink=t.logUrl?'<a class="dqc-binder-template-link" href="'+safe(t.logUrl)+'" target="_blank" rel="noopener noreferrer">'+safe(t.logLabel||'Open log template (PDF)')+' <span aria-hidden="true">↗</span></a>':'';
  const qcLink=t.qcGuide
   ?'<button type="button" class="dqc-qc-guide-link" data-go="'+safe(t.qcGuide.instrument)+'" data-target-tab="'+safe(t.qcGuide.tab)+'" aria-label="Open '+safe(t.title)+' QC instructions">View QC guide <span aria-hidden="true">↗</span></button>'
   :'';
 const footer=(badges||qcLink||logLink)?'<div class="dqc-task-actions">'+qcLink+logLink+badges+'</div>':'';
 return '<article class="dqc-item'+(footer?' has-task-badges':'')+'"><div class="dqc-item-main"><h4>'+safe(t.title)+'</h4><p>'+safe(t.desc)+'</p>'+(t.note?'<p class="dqc-task-note"><strong>Note:</strong> '+safe(t.note)+'</p>':'')+'</div><span class="dqc-role">'+safe(t.role)+'</span>'+footer+'</article>';
}
function card(group,index,tasks){
 const rows=tasks.filter(t=>t.group===group);
 if(!rows.length)return '';
 return '<section class="dqc-section" aria-labelledby="dqc-group-'+index+'">'+
  '<header class="dqc-section-head"><span class="dqc-section-number">'+String(index+1).padStart(2,'0')+'</span><h3 id="dqc-group-'+index+'">'+safe(group)+'</h3><span class="dqc-section-count">'+rows.length+' checks</span></header>'+
  '<div class="dqc-items">'+rows.map(taskItem).join('')+'</div></section>';
}
function monthlyCard(t){
 // taskItem already renders the QC guide and the log link.
 return '<section class="dqc-monthly-card"><div class="dqc-monthly-frequency">'+safe(t.frequency)+'</div>'+taskItem(t)+'</section>';
}
function previewGroup(title,rows,renderRow){
 if(!rows.length)return '';
 return '<section class="dqc-preview-group"><header class="dqc-preview-group-heading"><h3>'+safe(title)+'</h3><span>'+rows.length+' '+(rows.length===1?'item':'items')+'</span></header><div class="dqc-preview-rows">'+rows.map(renderRow).join('')+'</div></section>';
}
function binderCategory(item,view){
 if(['temperature','cleaning'].includes(item.id))return 'Environment & cleaning';
 if(['eyewash','fire-extinguisher'].includes(item.id))return 'Safety & facilities';
 if(['remedial','waived-qc','febridx-qc','sofia-qc'].includes(item.id))return 'As-needed documentation';
 if(item.id.includes('maint'))return 'Instrument maintenance';
 return view==='monthly'?'QC & calibration records':'Daily instrument QC';
}
function groupedBinder(records,market,view){
 const groups=['Environment & cleaning',view==='monthly'?'QC & calibration records':'Daily instrument QC','Instrument maintenance','Safety & facilities','As-needed documentation'];
 return groups.map(g=>previewGroup(g,records.filter(r=>binderCategory(r,view)===g),r=>binderCard(r,market,view))).join('');
}
function binderCard(item,market,view){
 const badge=Array.isArray(item.badges)&&item.badges.length?'<div class="dqc-binder-task-badges">'+item.badges.map(function(label){return '<span class="dqc-task-badge '+(label==='Printouts Needed'?'is-print':'is-as-needed')+'">'+safe(label)+'</span>';}).join('')+'</div>':'';
 const clinic=market.clinics.find(c=>c.id===siteByMarket[market.id])||market.clinics[0];
 const url=item.template==='sysmex-control'?'assets/lab-templates/Pochi_Daily_Blank_Check_and_Control_Log.pdf?v=20261202-natural-fonts':item.template==='sysmex-maint'?'assets/lab-templates/pocH-100i-Maintenance-Log.pdf?v=20261202-wordmark':item.template==='pathfast-maint'?'assets/lab-templates/PATHFAST-Operational-and-Maintenance-Schedule.pdf?v=20261202-wordmark':item.template==='pathfast-qc'?'assets/lab-templates/PATHFAST%20CAL%20%2B%20QC%20Log.pdf?v=20261202-natural-fonts':item.template==='piccolo-qc'?'assets/lab-templates/Piccolo_Monthly_QC_Log.pdf?v=20261202-natural-fonts':item.template==='triage-daily'?'assets/lab-templates/Triage-MeterPro-Daily-QC-Log.pdf?v=20261202-natural-fonts':item.template==='triage-liquid'?'assets/lab-templates/Triage-MeterPro-Control-Log.pdf?v=20261202-natural-fonts':item.template==='clinitek-combined'?'assets/lab-templates/CLINITEK-UA-hCG-Control-Log.pdf?v=20261202-wordmark':item.template?(GENERATED_PRINTABLE_PDFS[item.template]||('lab-templates.html?view='+encodeURIComponent(view)+'&template='+encodeURIComponent(item.template)+'&market='+encodeURIComponent(market.short)+'&clinic='+encodeURIComponent(clinic.name))):'';
 const link=url?'<a class="dqc-binder-template-link" href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+(item.template==='sysmex-maint'||item.template==='pathfast-maint'?'Open original maintenance log (PDF)':item.template==='pathfast-qc'?'Open printout log (PDF)':item.template==='piccolo-qc'?'Open Piccolo Monthly QC Log (PDF)':item.template==='fire-extinguisher'?'Optional inspection log template':'Open log template')+' <span aria-hidden="true">↗</span></a>':'';
 return '<article class="dqc-binder-item"><div class="dqc-binder-main">'+
  '<div class="dqc-binder-heading"><h3>'+safe(item.title)+'</h3><span class="dqc-role">'+safe(item.role)+'</span></div>'+
  '<div class="dqc-binder-description-row"><p>'+safe(item.desc)+'</p>'+badge+'</div>'+link+
  '</div></article>';
}
/* Blank, print-ready adaptations of the logs supplied for the lab templates library. */
const dailyTemplateCatalog=[
 {id:'temperature',title:'Daily Temperature & Humidity Log',detail:'Room, refrigerator, freezer and humidity readings',group:'Environment'},
 {id:'cleaning',title:'Daily Cleaning and Disinfection Log',detail:'Bench and work-area cleaning documentation',group:'Environment'},
 {id:'sysmex-control',title:'Pochi Daily Blank Check and Control Log',detail:'One PDF for the blank check and three QC levels',group:'Instrument QC'},
  {id:'sysmex-maint',title:'pocH-100i Maintenance Log',detail:'Original Sysmex maintenance form (PDF)',group:'Maintenance'},
 {id:'triage-daily',title:'Triage MeterPro Daily QC Log',detail:'Daily electronic QC device result',group:'Instrument QC'},
 {id:'clinitek-maint',title:'Siemens Urinalysis Maintenance Log',detail:'Platform cleaning and as-needed maintenance',group:'Maintenance'},
 {id:'eyewash',title:'Eyewash Station Maintenance Log',detail:'Daily bump test and weekly flush',group:'Maintenance'}
];
const monthlyTemplateCatalog=[
 {id:'pathfast-qc',title:'PATHFAST Calibration & QC Printout Log (Every 28 Days)',detail:'Combined CAL and QC printout per analyte',group:'Instrument QC'},
 {id:'pathfast-maint',title:'PATHFAST Operational & Maintenance Schedule (Attachment K)',detail:'Original SOP-0523 Rev 02 PDF · weekly and monthly maintenance',group:'Maintenance'},
  {id:'piccolo-qc',title:'Piccolo Monthly QC Log',detail:'Original PDF · monthly or new lot/shipment · two printout areas',group:'Instrument QC'},
 {id:'triage-liquid',title:'Triage MeterPro Monthly QC Log',detail:'Two-page PDF · BNP, D-dimer, Troponin · monthly or new lot/shipment',group:'Instrument QC'},
 {id:'sofia-cal',title:'Sofia 2 Calibration Check Log',detail:'Optical calibration results; no printout required',group:'Instrument QC'},
 {id:'sofia-qc',title:'Sofia 2 QC Log',detail:'New-lot, new-shipment or other event-based controls',group:'As needed'},
 {id:'waived-qc',title:'Waived Test QC Log',detail:'New-lot, new-shipment or other event-triggered controls',group:'As needed'},
 {id:'febridx-qc',title:'FebriDx Quality Control Log',detail:'External controls when required by kit or site SOP',group:'As needed'},
 {id:'remedial',title:'Comprehensive Remedial Action Log',detail:'QC failures, incidents and corrective action documentation',group:'As needed'},
 {id:'fire-extinguisher',title:'Fire Extinguisher Monthly Inspection Log',detail:'Optional log only if Facilities has no approved inspection record',group:'Safety & Facilities'}
];
const clinitekMonthlyTemplateCatalog=[
 {id:'clinitek-combined',title:'CLINITEK UA + hCG Control Log',detail:'UA low/high and hCG negative/positive controls on one PDF',group:'Clinitek'}
];
function templatesForMarket(market,page){
 const base=(page==='monthly'?monthlyTemplateCatalog:dailyTemplateCatalog);
 return page==='monthly'?[...base,...clinitekMonthlyTemplateCatalog]:base;
}
const selectedTemplateByPage={daily:null,monthly:null};
function templateHref(t,market,page){
 const view=page==='monthly'?'monthly':'daily';
 const clinic=market.clinics.find(c=>c.id===siteByMarket[market.id])||market.clinics[0];
 return t.id==='sysmex-control'?'assets/lab-templates/Pochi_Daily_Blank_Check_and_Control_Log.pdf?v=20261202-natural-fonts':t.id==='sysmex-maint'?'assets/lab-templates/pocH-100i-Maintenance-Log.pdf?v=20261202-wordmark':t.id==='pathfast-qc'?'assets/lab-templates/PATHFAST%20CAL%20%2B%20QC%20Log.pdf?v=20261202-natural-fonts':t.id==='pathfast-maint'?'assets/lab-templates/PATHFAST-Operational-and-Maintenance-Schedule.pdf?v=20261202-wordmark':t.id==='piccolo-qc'?'assets/lab-templates/Piccolo_Monthly_QC_Log.pdf?v=20261202-natural-fonts':t.id==='triage-daily'?'assets/lab-templates/Triage-MeterPro-Daily-QC-Log.pdf?v=20261202-natural-fonts':t.id==='triage-liquid'?'assets/lab-templates/Triage-MeterPro-Control-Log.pdf?v=20261202-natural-fonts':t.id==='clinitek-combined'?'assets/lab-templates/CLINITEK-UA-hCG-Control-Log.pdf?v=20261202-wordmark':(GENERATED_PRINTABLE_PDFS[t.id]||('lab-templates.html?view='+encodeURIComponent(view)+'&template='+encodeURIComponent(t.id)+'&market='+encodeURIComponent(market.short)+'&clinic='+encodeURIComponent(clinic.name)));
}
function templateCategory(t){return t.id==='eyewash'?'Safety & Facilities':t.group==='Clinitek'?'Instrument QC':t.group;}
function templatePreview(t,market,page,active){
 const href=templateHref(t,market,page);
 const pdf=/\.pdf(?:\?|$)/i.test(href);
 return '<div class="dqc-template-preview-header"><div class="dqc-template-preview-copy"><span class="dqc-template-preview-kicker">'+safe(templateCategory(t))+' · '+(pdf?'PDF':'Template')+'</span><h3>'+safe(t.title)+'</h3><p>'+safe(t.detail)+'</p></div><a class="dqc-template-open" href="'+safe(href)+'" target="_blank" rel="noopener noreferrer">'+dqcSectionIcon('templates')+'<span>'+(pdf?'Open PDF':'Open template')+'</span><span aria-hidden="true">↗</span></a></div>'+
 '<div class="dqc-template-preview-frame">'+(active?'<iframe title="'+safe(t.title)+' preview" src="'+safe(href+(pdf?'#view=FitH':''))+'" loading="lazy"></iframe>':'')+'</div><p class="dqc-template-preview-help">If the preview does not display, use Open '+(pdf?'PDF':'template')+' to view or print the original file.</p>';
}
function renderTemplatePanel(market,page){
 const records=templatesForMarket(market,page);
 const active=page==='monthly'?selectedMonthlyView==='monthly-templates':selectedView==='templates';
 const panelId=page==='monthly'?'dqc-panel-monthly-templates':'dqc-panel-templates';
 const tabId=page==='monthly'?'dqc-tab-monthly-templates':'dqc-tab-templates';
 const selected=records.find(t=>t.id===selectedTemplateByPage[page])||records[0];
 const categories=['Environment','Instrument QC','Maintenance','Safety & Facilities','As needed'];
 const renderChoice=t=>'<button type="button" class="dqc-template-choice'+(t.id===selected.id?' is-selected':'')+'" data-dqc-template="'+safe(t.id)+'" aria-pressed="'+(t.id===selected.id)+'" aria-controls="'+panelId+'-preview"><span class="dqc-template-choice-icon">'+dqcSectionIcon('templates')+'</span><span>'+safe(t.title)+'</span><span class="dqc-template-choice-arrow" aria-hidden="true">›</span></button>';
 const sidebar=categories.map(g=>{
  const rows=records.filter(t=>templateCategory(t)===g);
  return rows.length?'<details class="dqc-template-nav-group" open><summary><span>'+safe(g)+'</span><small>'+rows.length+'</small>'+categoryChevron()+'</summary><div>'+rows.map(renderChoice).join('')+'</div></details>':'';
 }).join('');
 return '<section id="'+panelId+'" class="dqc-workstream dqc-templates-workstream" data-dqc-template-page="'+page+'" role="tabpanel" aria-labelledby="'+tabId+'"'+(active?'':' hidden')+'><header class="dqc-workstream-header"><div><span class="dqc-workstream-index">'+dqcSectionIcon('templates')+'</span><div><h2>Lab Templates</h2><p>Blank log sheets for '+(page==='monthly'?'recurring QC, maintenance and as-needed documentation':'daily checks, controls and lab documentation')+'</p></div></div><span class="dqc-check-count">'+records.length+' templates</span></header><p class="dqc-template-intro">Select a template to preview. Open the original to print or save it. Verify the current controlled form and site SOP before clinical use.</p><div class="dqc-template-browser"><nav class="dqc-template-sidebar" aria-label="Select lab template">'+sidebar+'</nav><section id="'+panelId+'-preview" class="dqc-template-preview" aria-label="Selected template preview">'+templatePreview(selected,market,page,active)+'</section></div></section>';
}

function inventoryMinimumBanner(isNY=false){
 return '<div class="dqc-stock-rule"><span class="dqc-stock-rule-icon">'+dqcSectionIcon('inventory')+'</span><div><span class="dqc-stock-rule-label">MINIMUM STOCK REQUIREMENT</span><strong>Maintain at least <span>one full box</span> of each '+(isNY?'item':'applicable item')+'.</strong>'+(!isNY?'<small>Only stock assays and supplies used at your clinic.</small>':'')+'</div></div>';
}
function nyDailySections(market){
 const tabs=[...nySections.map(x=>({id:x.id,title:x.title,sub:nyCount(x)+' checks',icon:x.id==='daily'?'checklist':x.id==='shutdown'?'monthly':'qc'})),{id:'binder',title:'Binder Documentation',sub:documentationRecords(market).length+' record groups',icon:'binder'},{id:'templates',title:'Lab Templates',sub:templatesForMarket(market,'daily').length+' templates',icon:'templates'}];
 const tab=t=>'<button type="button" id="dqc-tab-'+t.id+'" class="dqc-view-button'+(selectedView===t.id?' is-selected':'')+'" role="tab" data-dqc-view="'+t.id+'" aria-controls="dqc-panel-'+t.id+'" aria-selected="'+(selectedView===t.id)+'" tabindex="'+(selectedView===t.id?'0':'-1')+'"><span class="dqc-view-icon">'+dqcSectionIcon(t.icon)+'</span><span class="dqc-view-label"><strong>'+safe(t.title)+'</strong><small>'+safe(t.sub)+'</small></span></button>';
 const nav='<nav class="dqc-view-switch" role="tablist" aria-orientation="vertical" aria-label="New York checklist sections">'+tabs.map(tab).join('')+'</nav>';
 const panels=nySections.map((section,i)=>'<section id="dqc-panel-'+section.id+'" role="tabpanel" aria-labelledby="dqc-tab-'+section.id+'" class="dqc-workstream dqc-ny-workstream dqc-ny-'+section.id+'"'+(selectedView===section.id?'':' hidden')+'><header class="dqc-workstream-header"><div><span class="dqc-workstream-index">'+dqcSectionIcon(tabs[i].icon)+'</span><div><h2>'+safe(section.title)+'</h2><p>'+safe(section.id==='inventory'?'Supply readiness':section.description)+'</p></div></div><span class="dqc-check-count">'+nyCount(section)+' checks</span></header>'+
  (section.id==='inventory'?inventoryMinimumBanner(true):'')+
  (section.id==='daily'?'<p class="dqc-ny-scope">Lab Personnel / Nursing · Perform the checks applicable to your clinic’s installed equipment and approved procedures.</p>':'')+
  '<div class="dqc-ny-grid">'+section.groups.map(g=>'<article class="dqc-ny-card"><div class="dqc-ny-card-head"><h3>'+safe(g.title)+'</h3>'+dailyRequirementTags(g.badges)+'</div><ul>'+g.items.map(text=>'<li><span class="dqc-ny-mark" aria-hidden="true"></span><span>'+safe(text)+'</span></li>').join('')+'</ul>'+(g.note?'<p class="dqc-ny-qc-note"><strong>QC:</strong> '+safe(g.note.replace(/^QC /,''))+'</p>':'')+'</article>').join('')+'</div>'+
  (section.id==='shutdown'?'<p class="dqc-ny-scope">Complete shutdown according to the applicable instrument procedure. SPOTFIRE restart is weekly, not a daily power-off instruction.</p>':'')+'</section>').join('');
 const binder='<section id="dqc-panel-binder" role="tabpanel" class="dqc-workstream dqc-binder-workstream" aria-labelledby="dqc-tab-binder"'+(selectedView==='binder'?'':' hidden')+'><header class="dqc-workstream-header"><div><span class="dqc-workstream-index">'+dqcSectionIcon('binder')+'</span><div><h2>Binder Documentation</h2><p>Supplementary Lab Central log references</p></div></div><span class="dqc-check-count">'+documentationRecords(market).length+' record groups</span></header><div class="dqc-binder-grid">'+dailyDocumentationGroups(market)+'</div><p class="dqc-binder-note">Use only the forms and records approved for your New York clinic.</p></section>';
 return nav+panels+binder+renderTemplatePanel(market,'daily');
}
function dailyViews(){
 return selectedMarket==='ny'?['daily','shutdown','inventory','binder','templates']:['daily','daily-qc','inventory','binder','templates'];
}
// Concise at-a-glance checks; full existing instructions remain available.
const scanSummaries={
 eyewash:['Complete the daily bump test.','Perform the weekly three-minute flush if due.','Document completion in the eyewash log.'],
 bins:['Check Quest, Labcorp, Cedars and other sendout bins.','Check labels and specimen conditions before moving.'],
 'quest-lockbox':['Check the lockbox or designated pickup area for leftover specimens.','Verify secure storage; escalate missed pickups.'],
 pathmd:['If active, check PathMD staging and courier handoff.','Flag missed pickups or overnight specimens; verify storage requirements.'],
 pending:['Check sendout bins, applicable lockboxes and staging areas.','Verify labels, storage and missed pickups.'],
 couriers:['Check pickup points, shipping bags and schedules.','Escalate missed pickups per market procedure.'],
 clean:['Verify bench and station disinfection is documented.','Address outstanding cleaning issues.'],
 fridge:['Record and assess current/min/max temperatures, as applicable.','Escalate excursions and document corrective action.'],
 freezer:['Check freezer readings and alarms.','Review affected reagents and controls before use.'],
 room:['Record room temperature and humidity.','Compare with applicable ranges; report excursions.'],
 clinitek:['Inspect and clean the test table and correct insert.','Verify monthly and event-triggered QC is current.'],
 sysmex:['Run or verify all 3 EIGHTCHECK levels and blank check.','Verify acceptance; complete the log and file all 4 printouts.'],
 triage:['Run electronic QC daily when testing is performed.','Check liquid-QC due dates and new-lot/shipment requirements.'],
 rapid:['Check kit supplies, expiration and required new-lot/shipment QC.','Document failed controls or unavailable kits.'],
 navigator:['Review lab Navigator tasks, rejected tests and specimen follow-ups.','Resolve completed items and hand off outstanding issues.'],
 handoff:['Review specimen issues, rejected tests and lab follow-ups.','Resolve or hand off before end of shift.']
};
function scanLines(t){
 const lines=[...(scanSummaries[t.id]||dailyTaskLines(t))];
 if(t.id==='clean'&&t.desc.includes('product/contact time'))lines[0]='Verify bench and station disinfection log, including product/contact time.';
 if(t.id==='fridge'&&t.desc.includes('quarantine'))lines[1]='Escalate excursions, quarantine as directed and document corrective action.';
 if(t.id==='sysmex'&&t.desc.startsWith('If installed'))lines[0]='If installed, run or verify 3 EIGHTCHECK levels and blank check.';
 if(t.id==='triage'&&t.desc.startsWith('If installed')){lines[0]='If installed, run electronic QC daily when testing is performed.';lines.push('Print and file the daily QC record.');}
 if(t.id==='rapid'&&t.desc.includes('QuickVue'))lines[0]='Check QuickVue, Sofia, FebriDx and other active kits: stock, expiry and required lot/shipment QC.';
 if(t.id==='navigator')lines[0]='Review Navigator tasks: specimen follow-ups, rejected tests and provider communications.';
 return lines;
}
function dailyRequirementTags(badges){
 if(!badges?.length)return '';
 return '<div class="dqc-task-badges dqc-scan-top-tags" aria-label="Task requirements">'+badges.map(b=>{
  const qc=b==='QC',print=b==='Printouts Needed',tone=qc?'is-qc':print?'is-print':'is-log';
  return '<span class="dqc-task-badge '+tone+'">'+dqcSectionIcon(qc?'qc':print?'printer':'checklist')+safe(b)+'</span>';
 }).join('')+'</div>';
}
const dailyDocumentationByTask={
 clean:['cleaning'],fridge:['temperature'],freezer:['temperature'],room:['temperature'],
 eyewash:['eyewash'],clinitek:['clinitek-maint'],sysmex:['sysmex-control','sysmex-maint'],
 triage:['triage-daily'],rapid:['waived-qc','sofia-qc','febridx-qc','remedial']
};
const dailyDocumentationLinks={
 ...GENERATED_PRINTABLE_PDFS,
 'sysmex-control':'assets/lab-templates/Pochi_Daily_Blank_Check_and_Control_Log.pdf?v=20261202-natural-fonts',
 'sysmex-maint':'assets/lab-templates/pocH-100i-Maintenance-Log.pdf?v=20261202-wordmark',
 'triage-daily':'assets/lab-templates/Triage-MeterPro-Daily-QC-Log.pdf?v=20261202-natural-fonts'
};
const dailyDocumentationLabels={
 temperature:'Daily Temperature & Humidity Log',cleaning:'Cleaning & Disinfection Log',eyewash:'Eyewash Maintenance Log',
 'clinitek-maint':'Clinitek Maintenance Log','sysmex-control':'Pochi Blank Check & Control Log','sysmex-maint':'pocH-100i Maintenance Log',
 'triage-daily':'Triage Daily QC Log','waived-qc':'Waived Test QC Log','sofia-qc':'Sofia 2 QC Log','febridx-qc':'FebriDx QC Log',remedial:'Remedial Action Log'
};
function dailyTaskResources(t){
 const qc=t.qcGuide?'<button type="button" class="dqc-qc-guide-link" data-go="'+safe(t.qcGuide.instrument)+'" data-target-tab="'+safe(t.qcGuide.tab)+'" aria-label="Open '+safe(t.title)+' QC instructions">View QC guide <span aria-hidden="true">↗</span></button>':'';
 const keys=dailyDocumentationByTask[t.id]||[];
 const links=keys.filter(k=>dailyDocumentationLinks[k]).map(k=>'<a class="dqc-binder-template-link" href="'+safe(dailyDocumentationLinks[k])+'" target="_blank" rel="noopener noreferrer">'+safe(dailyDocumentationLabels[k])+' (PDF) <span aria-hidden="true">↗</span></a>');
 if(t.logUrl&&!keys.some(k=>dailyDocumentationLinks[k]===t.logUrl))links.unshift('<a class="dqc-binder-template-link" href="'+safe(t.logUrl)+'" target="_blank" rel="noopener noreferrer">'+safe(t.logLabel||'Open log template (PDF)')+' <span aria-hidden="true">↗</span></a>');
 if(t.id==='fire-extinguisher')links.push('<a class="dqc-binder-template-link" href="'+safe(GENERATED_PRINTABLE_PDFS['fire-extinguisher'])+'" target="_blank" rel="noopener noreferrer">Optional inspection log (PDF) <span aria-hidden="true">↗</span></a>');
 return qc||links.length?'<div class="dqc-task-actions">'+qc+links.join('')+'</div>':'';
}
function categoryChevron(){return '<svg class="dqc-category-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';}
function documentationRecords(market){
 return [...market.binder,...monthlyBinder.filter(t=>['waived-qc','sofia-qc','febridx-qc','remedial'].includes(t.id))];
}
function dailyDocumentationGroups(market,view='daily'){
 const records=view==='monthly'?(market.monthlyBinder||monthlyBinder):documentationRecords(market);
 const groups=['Environment & cleaning',view==='monthly'?'QC & calibration records':'Daily instrument QC','Instrument maintenance','Safety & facilities','As-needed documentation'];
 return groups.map(g=>{
  const rows=records.filter(r=>binderCategory(r,view)===g);
  if(!rows.length)return '';
  return '<details class="dqc-doc-category dqc-preview-group"><summary class="dqc-preview-group-heading"><h3>'+safe(g)+'</h3><span>'+rows.length+' '+(rows.length===1?'record':'records')+'</span>'+categoryChevron()+'</summary><div class="dqc-preview-rows">'+rows.map(r=>binderCard(r,market,view)).join('')+'</div></details>';
 }).join('');
}
function monthlyNote(text,label,group=false){
 const icon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M10 9v4.5M10 6.5h.01"/></svg>';
 return '<aside class="dqc-monthly-note'+(group?' dqc-monthly-note-group':'')+'">'+icon+'<div><span class="dqc-monthly-note-label">'+safe(label)+'</span><p class="'+(group?'dqc-scan-group-note':'dqc-task-note')+'">'+safe(text)+'</p></div></aside>';
}
function scanTask(t,scope,sharedLog=false){
 const actions=dailyTaskResources(t);
 const tags=dailyRequirementTags(sharedLog?t.badges?.filter(b=>b!=='Log Required'):t.badges);
 const trained=t.role.startsWith('Trained');
 const monthly=scope==='monthly';
 const lines=monthly?dailyTaskLines(t).flatMap(line=>line.split(/;\s*/).map(x=>x.trim()).filter(Boolean)):scanLines(t);
 const panelId='dqc-details-'+scope+'-'+t.id;
 const toggle='<button type="button" class="dqc-scan-detail-toggle" data-dqc-detail-toggle aria-expanded="false" aria-controls="'+safe(panelId)+'" aria-label="Full instructions for '+safe(t.title)+'"><span>Details</span><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 4.5 3 3 3-3"/></svg></button>';
 return '<article class="dqc-scan-task" data-dqc-task="'+safe(t.id)+'"><div class="dqc-scan-task-heading"><h4>'+safe(t.title)+'</h4>'+(monthly?'<span class="dqc-scan-frequency">'+safe(t.frequency)+'</span><span class="dqc-scan-role">'+safe(t.role)+'</span>':trained?'<span class="dqc-scan-role">Trained personnel</span>':'')+toggle+'</div><div class="dqc-scan-task-body"><div class="dqc-scan-top'+(tags?' has-tags':'')+'"><ul>'+lines.map(line=>'<li><span class="dqc-ny-mark" aria-hidden="true"></span><span>'+safe(line)+'</span></li>').join('')+'</ul>'+tags+'</div>'+(t.note?(monthly?monthlyNote(t.note,t.id==='fire-extinguisher'?'Inspection record':'Documentation'):'<p class="dqc-task-note">'+safe(t.note)+'</p>'):'')+'<div id="'+safe(panelId)+'" class="dqc-scan-details" hidden><p>'+safe(t.desc)+'</p><small>'+safe(t.role)+'</small></div>'+actions+'</div></article>';
}
function scanGroup(title,items,options={}){
 if(!items.length)return '';
 const sharedLog=items.every(t=>t.badges?.some(b=>b==='Log Required'||b==='Log as needed'))&&items.some(t=>t.badges?.includes('Log Required'));
 const mixed=sharedLog&&items.some(t=>t.badges?.includes('Log as needed'));
 const binder=sharedLog?'<span class="dqc-binder-group-label">'+dqcSectionIcon('binder')+'<span>'+(mixed?'Complete applicable logs':'Log required')+'</span></span>':options.verify?'<span class="dqc-binder-group-label">'+dqcSectionIcon('binder')+'<span>Verify inspection record</span></span>':'';
 return '<details class="dqc-scan-group'+(sharedLog||options.verify?' dqc-scan-binder-group':'')+'" open><summary><h3>'+safe(title)+'</h3>'+binder+'<span>'+items.length+' '+(items.length===1?'check':'checks')+'</span>'+categoryChevron()+'</summary>'+(options.note?monthlyNote(options.note,options.verify?'Before inspection':'Schedule reminder',true):'')+'<div class="dqc-scan-items">'+items.map(t=>scanTask(t,options.monthly?'monthly':title==='Daily instrument controls'?'qc':'daily',sharedLog)).join('')+'</div></details>';
}
function inventoryPanel(){
 return '<section id="dqc-panel-inventory" role="tabpanel" class="dqc-workstream dqc-ny-workstream dqc-ny-inventory" aria-labelledby="dqc-tab-inventory"'+(selectedView==='inventory'?'':' hidden')+'><header class="dqc-workstream-header"><div><span class="dqc-workstream-index">'+dqcSectionIcon('inventory')+'</span><div><h2>Inventory minimums</h2><p>Supply readiness</p></div></div><span class="dqc-check-count">'+otherInventory.length+' categories</span></header>'+inventoryMinimumBanner()+'<div class="dqc-ny-grid"><article class="dqc-ny-card"><h3>Minimum stock</h3><ul>'+otherInventory.map(x=>'<li><span class="dqc-ny-mark" aria-hidden="true"></span><span>'+safe(x)+'</span></li>').join('')+'</ul></article></div></section>';
}
function renderDailySections(market,dailyQcTasks){
 if(market.id==='ny')return nyDailySections(market);
 return '<nav class="dqc-view-switch" role="tablist" aria-orientation="vertical" aria-label="Lab checklist sections">'+
 '<button type="button" id="dqc-tab-daily" class="dqc-view-button'+(selectedView==='daily'?' is-selected':'')+'" role="tab" data-dqc-view="daily" aria-controls="dqc-panel-daily" aria-selected="'+(selectedView==='daily')+'" tabindex="'+(selectedView==='daily'?'0':'-1')+'"><span class="dqc-view-icon">'+dqcSectionIcon('checklist')+'</span><span class="dqc-view-label"><strong>Daily Task Checklist</strong><small>'+market.tasks.length+' checks</small></span></button>'+
 '<button type="button" id="dqc-tab-daily-qc" class="dqc-view-button'+(selectedView==='daily-qc'?' is-selected':'')+'" role="tab" data-dqc-view="daily-qc" aria-controls="dqc-panel-daily-qc" aria-selected="'+(selectedView==='daily-qc')+'" tabindex="'+(selectedView==='daily-qc'?'0':'-1')+'"><span class="dqc-view-icon">'+dqcSectionIcon('qc')+'</span><span class="dqc-view-label"><strong>Daily QC</strong><small>'+dailyQcTasks.length+' checks</small></span></button>'+
 '<button type="button" id="dqc-tab-inventory" class="dqc-view-button'+(selectedView==='inventory'?' is-selected':'')+'" role="tab" data-dqc-view="inventory" aria-controls="dqc-panel-inventory" aria-selected="'+(selectedView==='inventory')+'" tabindex="'+(selectedView==='inventory'?'0':'-1')+'"><span class="dqc-view-icon">'+dqcSectionIcon('inventory')+'</span><span class="dqc-view-label"><strong>Inventory Minimums</strong><small>'+otherInventory.length+' categories</small></span></button>'+
 '<button type="button" id="dqc-tab-binder" class="dqc-view-button'+(selectedView==='binder'?' is-selected':'')+'" role="tab" data-dqc-view="binder" aria-controls="dqc-panel-binder" aria-selected="'+(selectedView==='binder')+'" tabindex="'+(selectedView==='binder'?'0':'-1')+'"><span class="dqc-view-icon">'+dqcSectionIcon('binder')+'</span><span class="dqc-view-label"><strong>Binder Documentation</strong><small>'+documentationRecords(market).length+' record groups</small></span></button>'+
 '<button type="button" id="dqc-tab-templates" class="dqc-view-button'+(selectedView==='templates'?' is-selected':'')+'" role="tab" data-dqc-view="templates" aria-controls="dqc-panel-templates" aria-selected="'+(selectedView==='templates')+'" tabindex="'+(selectedView==='templates'?'0':'-1')+'"><span class="dqc-view-icon">'+dqcSectionIcon('templates')+'</span><span class="dqc-view-label"><strong>Lab Templates</strong><small>'+templatesForMarket(market,'daily').length+' templates</small></span></button></nav>'+
 '<section id="dqc-panel-daily" role="tabpanel" class="dqc-workstream dqc-scan-workstream" aria-labelledby="dqc-tab-daily"'+(selectedView==='daily'?'':' hidden')+'><header class="dqc-workstream-header"><div><span class="dqc-workstream-index">'+dqcSectionIcon('checklist')+'</span><div><h2 id="dqc-daily-title">Daily Task Checklist</h2><p>Opening checks, QC readiness and unresolved lab handoffs</p></div></div><span class="dqc-check-count">'+market.tasks.length+' checks</span></header>'+
 '<p class="dqc-scan-scope">Lab personnel / RN · Instrument-specific checks require trained personnel. Follow the approved clinic procedure.</p><div class="dqc-scan-grid">'+groupOrder.map(group=>scanGroup(group,market.tasks.filter(t=>t.group===group))).join('')+'</div></section>'+
 '<section id="dqc-panel-daily-qc" role="tabpanel" class="dqc-workstream dqc-daily-qc-workstream dqc-scan-workstream" aria-labelledby="dqc-tab-daily-qc"'+(selectedView==='daily-qc'?'':' hidden')+'><header class="dqc-workstream-header"><div><span class="dqc-workstream-index">'+dqcSectionIcon('qc')+'</span><div><h2>Daily QC</h2><p>Instrument QC and readiness tasks, based on the approved market schedule</p></div></div><span class="dqc-check-count">'+dailyQcTasks.length+' checks</span></header>'+
 '<div class="dqc-cadence-note dqc-checklist-reminder" role="note"><div class="dqc-reminder-title">Before you begin</div>'+
 '<dl><div><dt>Applicability</dt><dd>Only perform checks for instruments and tests available at your clinic.</dd></div>'+
 '<div><dt>QC schedule</dt><dd>Follow the approved daily, new-lot, new-shipment or other QC schedule.</dd></div>'+
 '<div><dt>Readiness</dt><dd>Readiness checks do not replace required external QC.</dd></div>'+
 '<div><dt>Clinitek UA/hCG</dt><dd>External QC is monthly and event-triggered per approved site SOP, not routinely daily.</dd></div></dl></div>'+
 '<div class="dqc-scan-grid">'+scanGroup('Daily instrument controls',dailyQcTasks)+'</div></section>'+inventoryPanel()+
 '<section id="dqc-panel-binder" role="tabpanel" class="dqc-workstream dqc-binder-workstream" aria-labelledby="dqc-tab-binder"'+(selectedView==='binder'?'':' hidden')+'><header class="dqc-workstream-header"><div><span class="dqc-workstream-index">'+dqcSectionIcon('binder')+'</span><div><h2 id="dqc-binder-title">Binder Documentation</h2><p>File or verify completed records in the clinic-approved binder or electronic log</p></div></div><span class="dqc-check-count">'+documentationRecords(market).length+' record groups</span></header>'+
 '<div class="dqc-binder-grid">'+dailyDocumentationGroups(market)+'</div>'+
 '<p class="dqc-binder-note">File daily QC records, cleaning logs and event-based controls required by the clinic SOP. For recurring 28-day or 30-day QC and calibration printouts, use the separate Lab Monthly Checklist binder. Consult the approved site binder index.</p></section>'+renderTemplatePanel(market,'daily');
}
function renderMonthlySections(market,monthlyTasks){
 const v=selectedMonthlyView;
 const monthlyRecords=market.monthlyBinder||monthlyBinder;
 const qcTasks=monthlyTasks.filter(t=>t.group==='Recurring QC & calibration');
 const maintenanceTasks=monthlyTasks.filter(t=>t.group==='Routine instrument maintenance');
 const safetyTasks=monthlyTasks.filter(t=>t.group==='Safety & Facilities');
 return '<nav class="dqc-view-switch" role="tablist" aria-orientation="vertical" aria-label="Monthly checklist sections">'+
 '<button type="button" id="dqc-tab-monthly" class="dqc-view-button'+(v==='monthly'?' is-selected':'')+'" role="tab" data-dqc-view="monthly" aria-controls="dqc-panel-monthly" aria-selected="'+(v==='monthly')+'" tabindex="'+(v==='monthly'?'0':'-1')+'"><span class="dqc-view-icon">'+dqcSectionIcon('monthly')+'</span><span class="dqc-view-label"><strong>Recurring QC & Maintenance</strong><small>'+monthlyTasks.length+' recurring checks</small></span></button>'+
 '<button type="button" id="dqc-tab-monthly-binder" class="dqc-view-button'+(v==='monthly-binder'?' is-selected':'')+'" role="tab" data-dqc-view="monthly-binder" aria-controls="dqc-panel-monthly-binder" aria-selected="'+(v==='monthly-binder')+'" tabindex="'+(v==='monthly-binder'?'0':'-1')+'"><span class="dqc-view-icon">'+dqcSectionIcon('binder')+'</span><span class="dqc-view-label"><strong>Monthly Binder Documentation</strong><small>'+monthlyRecords.length+' record groups</small></span></button>'+
 '<button type="button" id="dqc-tab-monthly-templates" class="dqc-view-button'+(v==='monthly-templates'?' is-selected':'')+'" role="tab" data-dqc-view="monthly-templates" aria-controls="dqc-panel-monthly-templates" aria-selected="'+(v==='monthly-templates')+'" tabindex="'+(v==='monthly-templates'?'0':'-1')+'"><span class="dqc-view-icon">'+dqcSectionIcon('templates')+'</span><span class="dqc-view-label"><strong>Lab Templates</strong><small>'+templatesForMarket(market,'monthly').length+' templates</small></span></button></nav>'+
 '<section id="dqc-panel-monthly" role="tabpanel" class="dqc-workstream dqc-monthly-workstream" aria-labelledby="dqc-tab-monthly"'+(v==='monthly'?'':' hidden')+'><header class="dqc-workstream-header"><div><span class="dqc-workstream-index">'+dqcSectionIcon('monthly')+'</span><div><h2>Recurring QC &amp; Maintenance</h2><p>Quality control, calibration, and scheduled instrument care</p></div></div><span class="dqc-check-count">'+monthlyTasks.length+' recurring checks</span></header>'+
 '<div class="dqc-cadence-note dqc-checklist-reminder" role="note"><div class="dqc-reminder-title">Before you begin</div>'+
 '<dl><div><dt>Documentation</dt><dd>File required printouts in the monthly binder. Use signed QC logs for Sofia 2 and checks without printouts.</dd></div>'+
 '<div><dt>Timing</dt><dd>PATHFAST: every 28 days. Other checks: follow the required interval and actual due date, not the calendar month.</dd></div>'+
 '<div><dt>Applicability</dt><dd>Only perform checks for instruments installed at your clinic.</dd></div>'+
 '</dl></div>'+
 '<div class="dqc-scan-grid">'+scanGroup('Recurring QC & calibration',qcTasks,{monthly:true})+
 scanGroup('Routine instrument maintenance',maintenanceTasks,{monthly:true,note:'PATHFAST maintenance is documented separately from 28-day calibration and QC. Perform each task on its stated weekly or monthly schedule.'})+
 scanGroup('Safety & Facilities',safetyTasks,{monthly:true,verify:true,note:'Verify the existing Facilities record first; an approved current inspection record does not need to be duplicated.'})+'</div></section>'+
 '<section id="dqc-panel-monthly-binder" role="tabpanel" class="dqc-workstream dqc-binder-workstream" aria-labelledby="dqc-tab-monthly-binder"'+(v==='monthly-binder'?'':' hidden')+'><header class="dqc-workstream-header"><div><span class="dqc-workstream-index">'+dqcSectionIcon('binder')+'</span><div><h2>Monthly Binder Documentation</h2><p>Records for recurring QC, calibration and as-needed events</p></div></div><span class="dqc-check-count">'+monthlyRecords.length+' record groups</span></header>'+
 '<p class="dqc-cadence-note"><strong>File required QC/calibration printouts and signed QC records in the monthly binder.</strong> Include the date, instrument, lot, operator and corrective action when required by site SOP. Sofia 2 calibration and QC are documented in the approved log without a printout.</p>'+
 '<div class="dqc-binder-grid">'+dailyDocumentationGroups(market,'monthly')+'</div>'+
 '<p class="dqc-binder-note">Only include installed equipment and checks that were required or due. As-needed logs are completed when an event occurs, not automatically every month. For fire extinguishers, use the existing approved inspection tag, Facilities log or electronic record; the new template is optional. Daily binder items remain on the Lab Daily Checklist page.</p></section>'+renderTemplatePanel(market,'monthly');
}
function render(page='daily'){
 currentPage=page==='monthly'?'monthly':'daily';
 const market=markets.find(m=>m.id===selectedMarket)||markets[0];
 if(currentPage==='daily'&&!dailyViews().includes(selectedView))selectedView='daily';
 const clinic=market.clinics.find(c=>c.id===siteByMarket[market.id])||market.clinics[0];
 const dailyQcTasks=market.tasks.filter(t=>t.group==='Instrument QC & readiness' && t.id!=='rapid' && t.id!=='clinitek');
 const monthlyTasks=market.monthly||[];
 return '<section class="dqc-page" aria-label="'+(currentPage==='monthly'?'Lab Monthly Checklist':'Lab Daily Checklist')+' reference">'+
 '<header class="dqc-hero"><div><span class="dqc-eyebrow">'+(currentPage==='monthly'?'LAB OPERATIONS / RECURRING LAB QC':'LAB OPERATIONS / DAILY LAB TASKS')+'</span><h1>'+(currentPage==='monthly'?'Lab Monthly Checklist':'Lab Daily Checklist')+'</h1><p>'+(currentPage==='monthly'?'Recurring QC/calibration tasks and monthly binder documentation by clinic.':market.id==='ny'?'Daily lab tasks, end-of-day shutdown and inventory minimums.':'Daily readiness tasks, QC, inventory and binder documentation by clinic.')+'</p></div><span class="dqc-readonly">REFERENCE ONLY</span></header>'+
 (!window.LAB_MARKET?.get()?('<nav class="dqc-market-picker" aria-label="Select checklist market"><span class="dqc-picker-label">MARKET</span><div class="dqc-market-buttons">'+markets.map(function(m){
  return '<button type="button" data-dqc-market="'+safe(m.id)+'" class="dqc-market-choice'+(market.id===m.id?' is-selected':'')+'" aria-pressed="'+(market.id===m.id)+'">'+safe(m.short)+'</button>';
 }).join('')+'</div></nav>'):'')+
 '<div class="dqc-location-bar"><span class="dqc-location-label" id="dqc-clinic-label">Clinic location</span>'+
 '<div class="dqc-location-picker"><button type="button" class="dqc-location-trigger" data-dqc-location-toggle aria-haspopup="listbox" aria-expanded="false" aria-controls="dqc-location-options" aria-labelledby="dqc-clinic-label dqc-location-value">'+
 '<span id="dqc-location-value">'+safe(clinic.name)+'</span><span class="dqc-location-chevron" aria-hidden="true"></span></button>'+
 '<div class="dqc-location-options" id="dqc-location-options" role="listbox" aria-labelledby="dqc-clinic-label" hidden>'+
 market.clinics.map(c=>'<button type="button" role="option" data-dqc-clinic-option="'+safe(c.id)+'" class="dqc-location-option'+(c.id===clinic.id?' is-selected':'')+'" aria-selected="'+(c.id===clinic.id)+'" tabindex="-1">'+safe(c.name)+(c.id===clinic.id?'<span class="dqc-location-check" aria-hidden="true">✓</span>':'')+'</button>').join('')+
 '</div></div><span class="dqc-location-hint">Choose a clinic to view its reference</span></div>'+
 '<div class="dqc-market-heading"><div><span class="dqc-market-overline">'+(currentPage==='monthly'?'RECURRING QC':'DAILY LAB TASKS')+' / '+safe(market.short).toUpperCase()+'</span><h2>'+safe(clinic.name)+'</h2><p>'+safe(market.name)+' · Follow site-approved SOPs for installed equipment and required documentation.</p></div></div>'+
 '<div class="dqc-reference-layout'+((currentPage==='monthly'?selectedMonthlyView==='monthly-templates':selectedView==='templates')?' dqc-template-mode':'')+'">'+(currentPage==='monthly'?renderMonthlySections(market,monthlyTasks):renderDailySections(market,dailyQcTasks))+'</div>'+
 '<footer class="dqc-footer"><span class="dqc-footer-icon">'+dqcSectionIcon('checklist')+'</span><div class="dqc-footer-copy"><strong>Official records remain separate.</strong><p>This page is a read-only reference, not a signed checklist or QC log. Record results, exceptions and operator initials in the approved system.</p><span class="dqc-contact-note">Need an item added or updated? <strong>Contact Sam.</strong></span></div></footer>'+
 '</section>';
}
function rerender(){
 const page=document.querySelector('.dqc-page');
 if(!page)return;
 const scrollLeft=page.querySelector('.dqc-view-switch')?.scrollLeft||0;
 page.outerHTML=render(currentPage);
 const strip=document.querySelector('.dqc-page .dqc-view-switch');
 if(strip)strip.scrollLeft=scrollLeft;
}
function setLocationMenu(open,focusSelected=false,returnFocus=false){
 const picker=document.querySelector('.dqc-page .dqc-location-picker');
 if(!picker)return;
 const trigger=picker.querySelector('[data-dqc-location-toggle]');
 const list=picker.querySelector('[role="listbox"]');
 if(!trigger||!list)return;
 list.hidden=!open;
 trigger.setAttribute('aria-expanded',String(open));
 picker.classList.toggle('is-open',open);
 if(open&&focusSelected)(list.querySelector('[aria-selected="true"]')||list.querySelector('[role="option"]'))?.focus();
 if(!open&&returnFocus)trigger.focus();
}
function switchView(next,returnFocus=false){
 const monthly=currentPage==='monthly';
 const valid=monthly?['monthly','monthly-binder','monthly-templates']:dailyViews();
 if(!valid.includes(next)||(monthly?selectedMonthlyView:selectedView)===next)return;
 if(monthly)selectedMonthlyView=next;else selectedView=next;
 rerender();
 if(returnFocus)document.querySelector('.dqc-page [data-dqc-view="'+next+'"]')?.focus();
}
document.addEventListener('click',function(e){
 const templateChoice=e.target.closest('.dqc-page [data-dqc-template]');
 if(templateChoice){
  const panel=templateChoice.closest('[data-dqc-template-page]');
  const page=panel?.dataset.dqcTemplatePage;
  const market=markets.find(m=>m.id===selectedMarket)||markets[0];
  const t=templatesForMarket(market,page).find(x=>x.id===templateChoice.dataset.dqcTemplate);
  if(!t||!panel||panel.hidden)return;
  selectedTemplateByPage[page]=t.id;
  panel.querySelectorAll('[data-dqc-template]').forEach(b=>{
   const selected=b===templateChoice;
   b.classList.toggle('is-selected',selected);
   b.setAttribute('aria-pressed',String(selected));
  });
  panel.querySelector('.dqc-template-preview').innerHTML=templatePreview(t,market,page,true);
  return;
 }
 const detailToggle=e.target.closest('.dqc-page [data-dqc-detail-toggle]');
 if(detailToggle){
  const panel=document.getElementById(detailToggle.getAttribute('aria-controls'));
  if(panel&&detailToggle.closest('.dqc-scan-task')?.contains(panel)){
   const open=detailToggle.getAttribute('aria-expanded')!=='true';
   detailToggle.setAttribute('aria-expanded',String(open));
   panel.hidden=!open;
  }
  return;
 }
 const marketButton=e.target.closest('.dqc-page [data-dqc-market]');
 if(marketButton){
  const next=marketButton.getAttribute('data-dqc-market');
  if(!markets.some(m=>m.id===next)||selectedMarket===next)return;
  selectedMarket=next;
  rerender();
  return;
 }
 const locationToggle=e.target.closest('.dqc-page [data-dqc-location-toggle]');
 if(locationToggle){
  const open=locationToggle.getAttribute('aria-expanded')!=='true';
  setLocationMenu(open,false);
  return;
 }
 const option=e.target.closest('.dqc-page [data-dqc-clinic-option]');
 if(option){
  const market=markets.find(m=>m.id===selectedMarket);
  const next=option.getAttribute('data-dqc-clinic-option');
  if(!market||!market.clinics.some(c=>c.id===next))return;
  siteByMarket[market.id]=next;
  rerender();
  document.querySelector('.dqc-page [data-dqc-location-toggle]')?.focus();
  return;
 }
 const tab=e.target.closest('.dqc-page [data-dqc-view]');
 if(tab){switchView(tab.getAttribute('data-dqc-view'));return;}
 if(!e.target.closest('.dqc-page .dqc-location-picker'))setLocationMenu(false);
});
document.addEventListener('keydown',function(e){
 const trigger=e.target.closest('.dqc-page [data-dqc-location-toggle]');
 if(trigger&&['ArrowDown','ArrowUp','Enter',' '].includes(e.key)){
  e.preventDefault();
  setLocationMenu(true,true);
  if(e.key==='ArrowUp'){
   const options=Array.from(document.querySelectorAll('.dqc-page [data-dqc-clinic-option]'));
   options[options.length-1]?.focus();
  }
  return;
 }
 const option=e.target.closest('.dqc-page [data-dqc-clinic-option]');
 if(option){
  if(e.key==='Escape'){e.preventDefault();setLocationMenu(false,false,true);return;}
  if(e.key==='Tab'){setLocationMenu(false);return;}
  const options=Array.from(document.querySelectorAll('.dqc-page [data-dqc-clinic-option]'));
  const idx=options.indexOf(option);
  let next;
  if(e.key==='ArrowDown')next=options[(idx+1)%options.length];
  else if(e.key==='ArrowUp')next=options[(idx-1+options.length)%options.length];
  else if(e.key==='Home')next=options[0];
  else if(e.key==='End')next=options[options.length-1];
  if(next){e.preventDefault();next.focus();}
  return;
 }
 const tab=e.target.closest('.dqc-page [data-dqc-view]');
 if(tab&&['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(e.key)){
  e.preventDefault();
  const order=currentPage==='monthly'?['monthly','monthly-binder','monthly-templates']:dailyViews();
  const index=order.indexOf(tab.dataset.dqcView);
  const next=e.key==='Home'?order[0]:e.key==='End'?order[order.length-1]:order[(index+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+order.length)%order.length];
  switchView(next,true);
  return;
 }
 if(e.key==='Escape')setLocationMenu(false,false,true);
});
document.addEventListener('labcentral:marketchange',event=>{
 if(markets.some(m=>m.id===event.detail?.market))selectedMarket=event.detail.market;
});
window.LAB_SOCAL_DAILY={render:()=>render('daily'),taskCount:socalTasks.length,tasks:socalTasks};
window.LAB_MONTHLY_CHECKLIST={render:()=>render('monthly'),taskCount:monthlyQcTasks.length,binderCount:monthlyBinder.length};
// Read-only snapshot for compact printing, using exactly the same market and clinic as render().
function compactPrintData(page='daily'){
 const monthly=page==='monthly';
 const market=markets.find(m=>m.id===selectedMarket)||markets[0];
 const clinic=market.clinics.find(c=>c.id===siteByMarket[market.id])||market.clinics[0];
 if(!monthly&&market.id==='ny')return {market:market.name,marketId:market.id,clinic:clinic.name,groups:nySections.map(section=>({title:section.title,description:section.description,items:section.groups.map(g=>({...g,items:[...g.items]}))})),binder:[],templates:[]};
 const tasks=monthly?market.monthly||[]:market.tasks;
 const groups=monthly?['Recurring QC & calibration','Routine instrument maintenance','Safety & Facilities']:groupOrder;
 const records=monthly?market.monthlyBinder||monthlyBinder:documentationRecords(market);
 const copy=t=>({...t,badges:t.badges?[...t.badges]:[],qcGuide:t.qcGuide?{...t.qcGuide}:undefined});
 return {market:market.name,marketId:market.id,clinic:clinic.name,
  groups:groups.map(title=>({title,items:tasks.filter(t=>t.group===title).map(t=>({...copy(t),...(!monthly?{lines:dailyTaskLines(t)}:{})}))})).filter(g=>g.items.length),
  inventory:monthly?undefined:{title:'Inventory minimums',description:inventoryDescription,items:[...otherInventory]},
  binder:records.map(copy),
  templates:templatesForMarket(market,monthly?'monthly':'daily').map(t=>({title:t.title,group:t.group}))};
}
window.LAB_DAILY_CHECKLIST={render,compactPrintData,markets:markets.map(m=>({id:m.id,name:m.name,clinics:m.clinics.map(c=>({...c}))}))};
})();
