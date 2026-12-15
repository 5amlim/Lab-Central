import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const cases=[
 ['index.html','Use the appropriate cold or frozen sleeve as needed','Use a refrigerated sleeve for specimens marked refrigerated'],
 ['index.html','Troubleshoot and repeat or escalate according to SOP','If QC still fails, stop patient testing and contact the Lab Supervisor.'],
 ['sendout-market-guide.js','Notify FDC if needed','Notify FDC if pickup is not yet confirmed'],
 ['pathfast-interactive.js','Follow the approved policy to determine if the tube can be processed','does not list the validated centrifugal force'],
 ['pathfast-linearity.js','Follow the SOP for specimen handling, replicates and labeling','obtain the assay-specific replicate count, reportable range and acceptance limits'],
 ['pathfast-calibration.js','Use a valid existing lot per SOP','valid calibration, passing QC and remaining shelf life'],
 ['piccolo-results.js','Follow the approved procedure for out-of-range results','Do not enter the displayed limit as an exact concentration.'],
 ['sop-print.js','For special courier pickups and shipped kits, follow the site-specific approved handoff procedure.','open the receiving lab’s Pickup info or Shipping section']
];
for(const [file,old,updated] of cases){
 const s=read(file);
 assert.ok(!s.includes(old),file+' restored vague instruction: '+old);
 assert.ok(s.includes(updated),file+' missing explicit action: '+updated);
}
console.log('Verified concrete QC, specimen, courier and escalation instructions.');
