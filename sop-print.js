/* Lab Central SOP print generator. Print reference, not a substitute for approved SOP/IFU. */
(function(){
'use strict';
const E=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
function marketName(){return window.LAB_MARKET?.label?.()||'All markets';}
function labList(){const market=window.LAB_MARKET?.get();return market==='ny'?'Quest Diagnostics or LabCorp':market==='socal'?'Quest Diagnostics, Labcorp, Cedars or PathMD':['norcal','fl'].includes(market)?'Quest Diagnostics, Labcorp or PathMD (where active)':'Quest Diagnostics or Labcorp';}
function section(title,subtitle){return '<div class="lc-sop-section"><h2>'+E(title)+'</h2>'+(subtitle?'<p>'+E(subtitle)+'</p>':'')+'</div>';}
// Explicit labels remain readable without color. Unknown roles and phase names stay neutral.
function roleTone(role){
 const t=String(role||'').toLowerCase();
 const front=/front desk|\bfdc\b/.test(t),lab=/lab personnel|lab\/rad|lab tech|\btech\b|laboratory personnel/.test(t),rn=/\brn\b|nurs|collector/.test(t),provider=/provider|physician|\bmd\b/.test(t),triage=/triage/.test(t);
 const count=[front,lab||rn,provider||triage].filter(Boolean).length;
 if(count>1)return 'shared';
 if(triage)return 'triage';
 if(provider)return 'provider';
 if(front)return 'front-desk';
 if(lab)return 'lab';
 if(rn)return 'rn';
 return 'neutral';
}
function ownerBadge(role,prefix=''){
 return '<span class="lc-sop-owner" data-sop-role="'+roleTone(role)+'">'+E(prefix+role)+'</span>';
}
function ownerBadges(role){
 return String(role||'').split(/\s*·\s*/).filter(Boolean).map(r=>ownerBadge(r)).join(' ');
}
function decorateOwners(root){
 if(!root)return;
 root.querySelectorAll('.lc-sop-owner,.workflow-owner-tag,.workflow-role-pill,.collection-handoff-copy > small,.ops-role,.nc-pickup-owner,.pcr-role-label').forEach(el=>{
  if(!el.hasAttribute('data-sop-role'))el.setAttribute('data-sop-role',roleTone(el.textContent));
 });
}
// Keep the workflow uninterrupted. Detailed carrier procedures are a reference
// appendix, not a multi-page interruption between scheduling and staging.
function organizePaper(root){
 const doc=root.querySelector('.lc-sop-document')||root;
 const pickup=Array.from(doc.querySelectorAll('.lc-sop-step-body > .lc-sop-pickup-content'));
 if(pickup.length){
  const appendix=document.createElement('section');appendix.className='lc-sop-appendix';
  const title=document.createElement('h2');title.textContent='Pickup reference';appendix.append(title);
  const intro=document.createElement('p');intro.className='lc-sop-appendix-intro';intro.textContent='Use only the receiving laboratory and pickup method that apply to this specimen.';appendix.append(intro);
  pickup.forEach(content=>{
   const ref=document.createElement('p');
   ref.className='lc-sop-inline-reference';
   ref.textContent='Confirm the standing pickup or schedule the applicable courier after staging specimens. Use the Pickup reference at the end of this SOP for laboratory-specific instructions, contact details and clinic schedules.';
   content.before(ref);
   appendix.append(content);
   content.querySelectorAll('.lc-sop-pickup-lab').forEach(lab=>{
    const modes=Array.from(lab.querySelectorAll('.lc-sop-pickup-mode'));
    if(!modes.length)return;
    const headings=modes.map(m=>m.querySelector('.lc-sop-pickup-head h4'));
    const first=headings[0]?.textContent||'';
    const name=first.split(' · ')[0];
    const owners=modes.map(m=>m.querySelector('.lc-sop-pickup-head .lc-sop-owner'));
    const head=document.createElement('div');head.className='lc-sop-lab-heading';
    const heading=document.createElement('h3');heading.textContent=name;head.append(heading);
    if(owners.every(o=>o&&o.textContent===owners[0].textContent)){head.append(owners[0].cloneNode(true));owners.forEach(o=>o.remove());}
    lab.prepend(head);
    headings.forEach(h=>{if(h)h.textContent=h.textContent.startsWith(name+' · ')?h.textContent.slice(name.length+3):'Pickup instructions';});
    // Identical follow-up and deadline language only needs to appear once.
    const common=Array.from(modes[0].querySelectorAll('.lc-sop-pickup-part')).filter(x=>['After scheduling','Shipping deadline'].includes(x.querySelector('strong')?.textContent));
    common.forEach(part=>{
     const matches=modes.map(m=>Array.from(m.querySelectorAll('.lc-sop-pickup-part')).find(x=>x.textContent===part.textContent));
     if(modes.length>1&&matches.every(Boolean)){
      const copy=part.cloneNode(true);matches.forEach(x=>x.remove());modes[modes.length-1].append(copy);
     }
    });
   });
  });
  const footer=doc.querySelector('.lc-sop-footer,.lc-compact-footer');
  if(footer)footer.before(appendix);else doc.append(appendix);
 }
 // Keep short owner labels as text, and give repeated checklist entries
 // a consistent reading order without extra UI-like styling.
 doc.querySelectorAll('.lc-sop-step-body > p,.lc-sop-note > p').forEach(p=>{
  if(p.querySelector('ul,ol'))return;
  if(p.querySelector('br')){
   const parts=[];let group=document.createElement('p');
   for(const node of Array.from(p.childNodes)){
    if(node.nodeName==='BR'){if(group.textContent.trim())parts.push(group);group=document.createElement('p');}
    else group.append(node);
   }
   if(group.textContent.trim())parts.push(group);
   if(parts.length)p.replaceWith(...parts);
  }
 });
}
// Normalize every compact template into a read-only paper document.
function preparePaper(root){
 if(!root)return;
 decorateOwners(root);
 root.querySelectorAll('details').forEach(d=>{
  const section=document.createElement('section');section.className='lc-sop-static-section';
  for(const child of Array.from(d.childNodes)){
   if(child.nodeName==='SUMMARY'){const title=document.createElement('h4');title.textContent=child.textContent.trim();section.appendChild(title);}
   else section.appendChild(child);
  }
  d.replaceWith(section);
 });
 root.querySelectorAll('button,a,input,select,textarea,[role="button"],[role="tab"],[role="checkbox"],[role="radio"],[contenteditable]').forEach(el=>{
  const span=document.createElement('span');span.className='lc-sop-static-text';
  span.textContent=el.tagName==='SELECT'?el.selectedOptions[0]?.textContent||'':el.tagName==='INPUT'||el.tagName==='TEXTAREA'?el.value||el.getAttribute('aria-label')||'':el.textContent.trim();
  const href=el.getAttribute('href');
  if(href&&/^https?:\/\//i.test(href)&&!span.textContent.includes(href))span.append(' ('+href+')');
  el.replaceWith(span);
 });
 root.querySelectorAll('svg,script,iframe,video,dialog,[role="tablist"],[role="listbox"]').forEach(el=>el.remove());
 root.querySelectorAll('.lc-sop-diamond').forEach(el=>el.remove());
 root.querySelectorAll('.lc-sop-decision-title>span:last-child').forEach(el=>{el.textContent=el.textContent.trim().toLowerCase().replace(/^./,c=>c.toUpperCase());});
 root.querySelectorAll('[tabindex],[onclick],[onchange],[onkeydown]').forEach(el=>{for(const attr of ['tabindex','onclick','onchange','onkeydown'])el.removeAttribute(attr);});
 organizePaper(root);
 const doc=root.querySelector('.lc-sop-document')||root;
 let previousStep=false;
 for(const block of Array.from(doc.children)){
  if(block.matches('.lc-sop-step,.lc-compact-step')){previousStep=true;continue;}
  if(block.matches('.lc-sop-section,.lc-sop-header,.lc-compact-head,.lc-sop-appendix,.lc-sop-footer,.lc-compact-footer')){previousStep=false;continue;}
  if(previousStep&&block.matches('.lc-sop-decision,.lc-sop-volume-routing,.lc-sop-note,.lc-compact-note'))block.classList.add('lc-sop-followup');
 }
 // Nested lists retain their original hierarchy. Only explicit conditional
 // labels are emphasized, so no clinical meaning is inferred from prose.
 doc.querySelectorAll('.lc-sop-bullets li,.lc-compact-step li').forEach(li=>{
  const lead=li.firstElementChild;
  if(lead?.matches('b,strong')&&/^(?:if\b|when\b|unless\b|otherwise\b)/i.test(lead.textContent.trim()))li.classList.add('lc-sop-conditional');
 });
}
function step(title,body,role,num){
 return '<article class="lc-sop-step"><div class="lc-sop-step-top"><span class="lc-sop-index">'+String(num||'').padStart(2,'0')+'</span><h3>'+E(title)+'</h3>'+(role?'<div class="lc-sop-owner-group">'+ownerBadges(role)+'</div>':'')+'</div><div class="lc-sop-step-body">'+body+'</div></article>';
}
function bullet(...items){return '<ul class="lc-sop-bullets">'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';}
function note(title,text,urgent){return '<aside class="lc-sop-note'+(urgent?' lc-sop-urgent':'')+'"><strong>'+E(title)+'</strong><p>'+text+'</p></aside>';}
function fork(question,choices){
 return '<div class="lc-sop-decision"><div class="lc-sop-decision-title"><span class="lc-sop-diamond">◇</span><strong>'+E(question)+'</strong><span>SELECT ONE PATH</span></div><div class="lc-sop-branches">'+choices.map(c=>'<div class="lc-sop-branch"><span class="lc-sop-branch-label">'+E(c[0])+'</span><div>'+c[1]+'</div></div>').join('')+'</div></div>';
}
function header(title,subtitle,scope,owner){
 const market=marketName();const applies=scope.toLowerCase().includes(market.toLowerCase())?scope:market+' · '+scope;
 return '<header class="lc-sop-header"><div class="lc-sop-eyebrow">LAB CENTRAL <span> / </span> LAB OPERATIONS</div><h1>'+E(title)+'</h1><p>'+E(subtitle)+'</p><div class="lc-sop-meta"><span><b>Applies to</b> '+E(applies)+'</span><span><b>Roles</b> '+E(owner)+'</span><span><b>Document</b> Procedure reference</span></div></header>';
}
function finish(extra){
 return (extra||'')+'<footer class="lc-sop-footer">Internal lab operations reference. For a decision step, complete only the branch that matches the order, clinic and specimen.</footer>';
}
function pickupPoints(market){
 return market==='norcal'?window.LAB_NORCAL_PICKUP_POINTS?.()||[]:window.LAB_SENDOUT_MARKETS?.pickupSchedulingPoints(market)||[];
}
function pickupBody(market){
 const points=pickupPoints(market);
 const labs=window.LAB_PICKUP_LABS?.(market)||[];
 if(!points.length)return '<p>Select a market for the approved pickup procedure.</p>';
 if(!labs.length)return '<p>Keep staged specimens at the required temperature until handoff. Follow only the applicable receiving lab and pickup type.</p>'+bullet(...points.map(([label,description])=>'<b>'+E(label)+'</b><br>'+E(description)));
 const modeCard=(lab,m)=>{
  const role=window.LAB_SENDOUT_MARKETS.pickupOwner(market,lab.id);
  return '<div class="lc-sop-pickup-mode"><div class="lc-sop-pickup-head"><h4>'+E(lab.name+(m.label?' · '+m.label:''))+'</h4>'+ownerBadge(role,'Owner: ')+'</div>'+
   (m.phone?'<p class="lc-sop-pickup-contact"><b>Phone:</b> '+E(m.phone)+'</p>':'')+
   (m.address?'<p class="lc-sop-pickup-contact"><b>Go to:</b> '+E(m.address)+'</p>':'')+
   (m.ready?.length?'<div class="lc-sop-pickup-part"><strong>Have ready:</strong>'+bullet(...m.ready.map(E))+'</div>':'')+
   '<ol class="lc-sop-pickup-sequence">'+m.steps.map(t=>'<li>'+E(t)+'</li>').join('')+'</ol>'+
   (m.script?'<div class="lc-sop-pickup-part lc-sop-call-script"><strong>Call script:</strong><p>'+E(m.script)+'</p></div>':'')+
   (m.after?'<div class="lc-sop-pickup-part"><strong>After scheduling</strong><p>'+E(m.after)+'</p></div>':'')+
   (m.timing?'<div class="lc-sop-pickup-part"><strong>Shipping deadline</strong><p>'+E(m.timing)+'</p></div>':'')+
   (m.url?'<p class="lc-sop-pickup-url"><b>Portal:</b> '+E(m.url)+'</p>':'')+'</div>';
 };
 return '<div class="lc-sop-pickup-content"><p class="lc-sop-pickup-lead"><b>'+E(points[0][0])+':</b> '+E(points[0][1])+'</p><p>Keep staged specimens at the required temperature until handoff. Follow only the applicable receiving lab and pickup type.</p>'+
 labs.map(lab=>{
  const rows=market==='socal'?window.LAB_SENDOUT_MARKETS.socalPickupSchedule(lab.id):[];
  return '<section class="lc-sop-pickup-lab">'+Object.values(lab.modes).map(m=>modeCard(lab,m)).join('')+
  (rows.length?'<div class="lc-sop-pickup-schedules"><strong>Pickup by clinic</strong><dl>'+rows.map(r=>'<div><dt>'+E(r[1])+'</dt><dd>'+E(r[2])+'</dd></div>').join('')+'</dl></div>':'')+'</section>';
 }).join('')+'</div>';
}
function pickupRole(market){return market==='norcal'?'FDC':'Lab Personnel / RN · FDC (Galleri / Wyndly)';}
function pickupStepLabel(market){return 'Schedule specimen pickup'+(['socal','ny'].includes(market)?' (if applicable)':'');}
function norcalConfirmation(){
 return bullet('React with a ⏰ to each corresponding entry in the <b>NorCal Sendout Log</b> group chat once pickup is scheduled.','Reply to the bot with the tracking or pickup confirmation number when the carrier provides one.','Check that the specimens were actually picked up before clinic closing; follow up with the pickup contacts if they have not been collected.','React with a ✅ to each corresponding entry only after verifying pickup.');
}
function handoff(start,pickupOnly=false){
 const market=window.LAB_MARKET?.get();
 const steps=[
 ['Collect specimens', 'RN / Collector',bullet('Use the LAB FLOWSHEET for <b>tubes, volumes and order of draw</b>.','Label every tube with patient identifiers, collection <b>date, time and collector initials</b>.','Collect all required specimen types.')],
 ['Document and hand off','RN',bullet('Document in Athena using the approved <b>.rn</b> workflow.','Hand off labeled specimens, requisition and LAB FLOWSHEET to lab personnel.')],
 ['Process specimens','Lab personnel',bullet('Verify all labels against the requisition and chart.','Follow the LAB FLOWSHEET for centrifugation, aliquoting, temperature and special handling; confirm using the current lab directory.')],
 ['Separate transport bags','Lab personnel',bullet('Use <b>separate bags by receiving lab and temperature</b>: room temperature, refrigerated and frozen.','Keep STAT and routine or special-handling requests separated when required; include appropriate paperwork in the bag sleeve.')],
 ['Check billing paperwork','Lab personnel',bullet('Confirm insurance information is included with the requisition.','<b>If insurance information is missing,</b> attach the patient facesheet.')],
 ['Complete the Sendout Log',market==='norcal'?'FDC · Lab personnel / RN':'Lab personnel',bullet('For the Sendout Log, capture the required images of the labeled specimens, requisition and transport bags using the clinic’s internal workflow.','Scan the QR code for the correct regional Microsoft Form and complete the Sendout Log, including pickup confirmation or carrier tracking when applicable.',...(market==='norcal'?['FDC completes the log using the photos and information from lab personnel or RN. Verify the receiving lab and pickup details.']:[]))],
 ['Place bags for pickup','Lab personnel',bullet('Use a refrigerated sleeve for refrigerated specimens and a frozen sleeve for frozen specimens as listed on the collection plan. Keep ambient specimens separate.','Lockbox pickup (if applicable): use the lockbox only when the selected clinic and receiving lab list a confirmed lockbox pickup that maintains the required temperature. Until then, hold bags in the approved pickup area at the required temperature.','For pickup inside the lab, place sealed bags in the correct receiving-lab collection bin. Place refrigerated bags in the refrigerator and frozen bags in the freezer until pickup.','For special courier pickups or shipped kits, open the receiving lab’s Pickup info or Shipping section. Confirm pickup and record tracking or confirmation in the Sendout Log.')]
 ];
 if(pickupPoints(market).length)steps.push([pickupStepLabel(market),pickupRole(market),pickupBody(market)]);
 if(market==='norcal'){
  steps.push(['Confirm specimen pickup','FDC',bullet(
  'Once pickup has been scheduled, react with a ⏰ to each corresponding entry in the <b>NorCal Sendout Log</b> group chat.',
  'Reply to the bot with the tracking or pickup confirmation number when the carrier provides one.',
  'Check that specimens were actually picked up before clinic closing. Follow up with pickup contacts if they have not been collected.','React with a ✅ to each corresponding entry in the <b>NorCal Sendout Log</b> group chat only after verifying pickup.'
 )]);
 }
 if(pickupOnly)steps.splice(0,5);
 return section(pickupOnly?'Specimen pickup and handoff':'Specimen collection, processing and handoff',pickupOnly?'Stage processed specimens at the required temperature, then confirm pickup.':'Required after the order and collection plan are ready.')+steps.map((v,i)=>{const html=step(v[0],v[2],v[1],i+(start||1));return v[0]===pickupStepLabel(market)?html.replace('class="lc-sop-step"','class="lc-sop-step lc-sop-pickup-all"'):html;}).join('');
}
function scheduled(){
 const email=E(window.LAB_ORDER_INTAKE_EMAILS?.[window.LAB_MARKET?.get()]);
 let h=header('External requisition · Scheduled','Compact workflow for outside requisitions, Athena documentation, scheduling, specimen collection and sendout.','Scheduled external laboratory requests','FDC · Lab Personnel / RN · Triage Provider');

 h+=section('Optional · Obtain the requisition','Only when a member calls before their outside requisition arrives.');
 h+=note('Already have the requisition? Skip this intake','When orders arrive directly by email, text or fax, begin at Step 01. FDC phone intake is not required.');
 h+=fork('Does the member already have lab orders?',[
  ['Yes',bullet(
   'Ask the member to email their orders to <b>'+email+'</b> for clinical review.',
   '<b>Do not offer or confirm an appointment time</b> until clinical review is complete.',
   '<b>Suggested wording:</b> “Please email your lab orders to '+email+'. We will contact you after clinical review to discuss scheduling.”')],
  ['No',bullet(
   'A Sollis provider may assess the member and order labs when clinically appropriate.',
   'If Sollis places the orders, use the <b>Ordered at Sollis</b> workflow instead.')]
 ]);

 h+=section('01 · Receive, classify and route the requisition','FDC. Follow only the arrival method that applies.');
 h+=fork('How was the requisition received?',[
  ['Email or text',bullet(
   '<b>i. Upload manually:</b> Open the existing Navigator task and upload the requisition to the correct Athena patient chart. It is not automatically uploaded.',
   '<b>ii. Classify and label:</b> Set <b>Clinical Document</b>, label <b>LAB REQUISITION</b>, then save and verify.')],
  ['Faxed to Sollis',bullet(
   '<b>i. Verify:</b> Locate the automatically uploaded fax in the correct patient chart. Confirm its patient identifiers and current classification.',
   '<b>ii. Reclassify and label:</b> Set <b>Clinical Document</b>, label <b>LAB REQUISITION</b>, then save and verify. Do not upload a duplicate.')]
 ]);
 h+=note('Required for both intake paths',[
  '<b>iii. Internal Note:</b> Open each saved LAB REQUISITION and enter <b>(1 of 1)</b> even when there is only one file. For multiple active requisitions, use <b>(1 of N), (2 of N)</b>, etc., with the same total.',
  '<b>iv. Navigator task:</b> Assign to <b>Lab Personnel / RN</b> for review <b>before scheduling</b>. Use the existing task; for an auto-uploaded fax, create a task only if none exists. Do not create a duplicate.'
 ].join('<br>'),true);

 h+=section('Additional or updated requisitions','Keep the active Athena documents and Internal Notes synchronized.');
 h+=bullet(
  'Count <b>current, unique</b> requisitions. Exclude exact duplicates and versions replaced by corrected orders.',
  'Upload and classify new requisitions as <b>Clinical Document · LAB REQUISITION</b>. Do not duplicate an auto-uploaded fax.',
  '<b>Update every previous Internal Note</b> when the number of active requisitions changes. Example: change (1 of 1) to <b>(1 of 2)</b> and number the new file <b>(2 of 2)</b>.',
  'Handle replaced or duplicate documents under the approved correction and retention process. Verify the final numbered set and notify the lab team.'
 );

 h+=step('Review the requisition',bullet(
  'Confirm patient name and DOB, receiving lab, exact tests and <b>test codes</b>, <b>account number</b>, current requisition version and collection/preparation requirements.',
  'Confirm test availability and any restrictions before proceeding.'
 ),'Lab Personnel / RN',2);
 h+=fork('Are the account number and test codes available?',[
  ['Yes',bullet('Continue to Step 03 and prepare the Lab Calculator.')],
  ['No or incomplete',bullet(
   '<b>Lab Personnel / RN calls the ordering provider’s office</b> for missing information.',
   '<b>If obtained:</b> Upload the corrected requisition as <b>Clinical Document · LAB REQUISITION</b>, reconcile the active file set and Internal Notes, then continue.',
   '<b>If unavailable:</b> Ask the <b>Sollis provider on duty</b> to place the required orders in Athena. Do not collect until orders are in place.')]
 ]);

 h+=section('03–05 · Prepare, hand off and schedule','Complete the required Athena documents before scheduling.');
 h+=step('Prepare and upload the Lab Calculator',bullet(
  '<b>i. Review and save:</b> Confirm the receiving lab, tests, specimen needs and preparation restrictions. Save as a PDF.',
  '<b>ii. Upload:</b> Add the saved PDF to the correct patient chart in Athena.',
  '<b>iii. Classify and label:</b> Classify as <b>Clinical Document</b>, label as <b>LAB FLOWSHEET</b>, then save and verify.',
  '<b>iv. Count tests:</b> Count each ordered test across all current requisitions, <b>not the number of files</b>.'
 ),'Lab Personnel / RN',3);
 h+=note('Preparation handoff · Required for both routes','<b>Lab Personnel / RN informs both FDC and Clinical Triage</b> of all fasting, dietary, timed-draw or other preparation restrictions.');
 h+='<div class="lc-sop-volume-routing"><div class="lc-sop-volume-heading">AFTER UPLOAD · ROUTE BY INDIVIDUAL TEST COUNT</div><div class="lc-sop-volume-grid">'+
  '<div class="lc-sop-volume-card lc-sop-volume-standard"><div class="lc-sop-volume-count">≤ 15 <span>TESTS</span></div><strong>Send to FDC for scheduling</strong></div>'+
  '<div class="lc-sop-volume-card lc-sop-volume-triage"><div class="lc-sop-volume-count">≥ 16 <span>TESTS</span></div><strong>Assign the Navigator task to Clinical Triage</strong></div>'+
  '</div></div>';
 h+=note('Triage Provider · Required for 16 or more tests','Before scheduling, discuss the increased risk of ordering, collection or processing errors with the patient. Return the request and preparation instructions to FDC. <b>Suggested wording:</b> “Your order includes more than 15 lab tests, which increases the chance of an error during ordering, collection, or processing. We would like to review this with you before scheduling.”',true);
 h+=step('Schedule the patient','<p>Once the required handoff is complete, FDC schedules the appointment and communicates any <b>fasting, dietary, timed-draw, or other preparation restrictions</b>.</p><p><b>Scheduling recommendation:</b> Try to schedule large blood draws (10+) Monday to Friday whenever possible.</p>','FDC',4);
 h+=step('On the appointment day, print both documents',bullet(
  'Before collection, print each current <b>LAB REQUISITION</b> and the <b>LAB FLOWSHEET</b> from the chart.',
  'Open the Lab Calculator using <b>View Original Image</b> to preserve color-coded tube and bag instructions.'
 ),'Lab Personnel / RN',5);

 h+=note('Collection gate','Do not collect until the required Athena orders, active requisitions and LAB FLOWSHEET are complete and verified.',true);
 h+=handoff(6);
 return h+finish();
}
function nyScheduled(){
 let h=header('External requisition · Scheduled · New York','NY-only process for outside-physician lab draw requests, from intake and approval through collection and results routing.','New York scheduled non-Sollis provider requests','FDC · NY Lab Personnel · RN · Provider');
 h+=note('Three important New York distinctions','<b>Outside orders are not entered as Athena laboratory orders.</b> An <b>Athena encounter is still required</b>, including for urine or stool drop-offs. <b>Results go directly to the outside ordering provider</b>, not Sollis Aftercare.',true);
 h+=section('FDC · Intake');
 h+=step('Receive the request and outside Rx',bullet(
  'Ask the member to email the outside physician\'s lab prescription to <b>'+E(window.LAB_ORDER_INTAKE_EMAILS?.ny)+'</b> before scheduling.',
  'Use the incoming Navigator task; reassign to <b>NY Lab/Rad Techs</b> for approval.',
  'Upload the Rx in the correct Athena chart under <b>Clinical Documents</b> with the label <b>Outside Lab Rx: [Date]</b>.',
  '<b>Do not schedule</b> until lab review is complete.'
 ),'FDC',1);
 h+=section('NY Lab Personnel · Approval');
 h+=step('Confirm collection eligibility and required information',bullet(
  'Review whether Sollis can collect and handle the ordered tests and verify specimen and transport requirements.',
  'Confirm ordering physician <b>name, address, fax and NPI</b>.',
  'Confirm readable <b>test orders and diagnosis codes</b>.',
  'Confirm <b>insurance card or facesheet</b> and <b>ordering physician lab account number</b>.',
  'Contact the ordering physician\'s office for missing information. For unavailable Quest provider accounts, use the approved <b>NY Sollis Quest fallback account</b> from the internal directory, not an unverified number.',
  '<b>All required information must be obtained before approval.</b>'
 ),'NY Lab Personnel',2);
 h+=fork('Is the lab draw approved?',[
  ['Approved',bullet('Reassign the Navigator task to FDC for scheduling.')],
  ['Not approved',bullet('Reassign the task to the Lab Supervisor with the reason for denial.')]
 ]);
 h+=section('FDC · Schedule');
 h+=step('Schedule and inform the member',bullet(
  'Schedule <b>Monday to Friday, 9:00 AM to 5:00 PM</b>; prefer a non-flagship clinic.',
  'Verify required ordering-physician fax and lab account details before the appointment.',
  'Tell the member that results go <b>directly to the ordering provider</b>; Sollis will not receive, send or interpret them.',
  'Confirm appointment <b>date, time and clinic location</b>.'
 ),'FDC',3);
 h+=section('Appointment · Athena documentation and specimen sendout');
 h+=step('Document the encounter and collect',bullet(
  'Open an Athena encounter for <b>every lab sendout</b>, including samples dropped off without an in-person visit.',
  'The provider or RN adds <b>.outsidelabdraw</b> to the HPI; the in-clinic provider documents and closes the encounter.',
  'Send tests using <b>only the outside ordering physician\'s Rx</b>. Do not create a Sollis laboratory requisition or enter those orders in Athena.',
  'Collect and handle specimens per the current reference-lab requirements and include the insurance card or patient facesheet.'
 ),'RN / Lab personnel · Provider',4);
 h+=step('Verify requisition details before bagging',bullet(
  'Confirm ordering physician name, address, fax, NPI and lab account number.',
  'Confirm tests, diagnosis codes and insurance information are attached.',
  'Prepare specimens for Quest or LabCorp using approved NY site handling and courier procedures. Follow the staging and pickup steps below.'
 ),'Lab personnel / RN',5);
 h+=handoff(6,true);
 h+=note('Results and follow-up','Reconfirm with the member: <b>Sollis will not receive or discuss outside results.</b> The ordering physician receives results and handles questions and follow-up.',true);
 return h+finish();
}
function walkin(){
 let h=header('External requisition · Walk-in','Same-visit procedure for a patient presenting with an outside laboratory requisition.','Walk-in external lab request','RN / Lab personnel · Provider');
 h+=note('Scheduling','Encourage patients to schedule external lab visits in advance. For a patient already in clinic, review and complete the orders and chart documentation before collection.');
 h+=step('Review the outside requisition',bullet(
  'Match patient name and date of birth to the Athena chart; verify exact test codes, receiving lab, account number and preparation requirements.',
  'Review specimen collection, timing, processing and special precautions.'),'RN / Lab personnel',1);
 h+=fork('Are all required test codes, account and ordering details available?',[
  ['Yes',bullet('Continue to prepare the calculator and upload the required chart documents.')],
  ['No or unclear',bullet('Call the ordering provider’s office for missing details.','If unavailable, the <b>Sollis provider on duty places the required orders in Athena</b> before collection. Confirm the intended receiving lab.')]
 ]);
 h+=step('Prepare the Lab Calculator and upload both documents',bullet(
  'Select the correct receiving-lab calculator, review tubes, volumes, processing and transport, and save the finalized printout as a PDF.',
  'Upload the requisition as <b>Clinical Document · LAB REQUISITION</b>.',
  '<b>Required Internal Note:</b> open the saved requisition and enter <b>(1 of 1)</b> even if it is the only file. Number multiple requisitions (1 of N), (2 of N), etc.',
  'Upload the calculator PDF as <b>Clinical Document · LAB FLOWSHEET</b>.',
  'Confirm both documents are saved in the correct chart before collection. Print the current requisition and LAB FLOWSHEET for collection and specimen handoff.'),'RN / Lab personnel',2);
 h+=note('Additional, updated or replacement requisitions','Count current unique requisitions, update the denominator in every existing Internal Note when new ones arrive, and number each additional document separately. Do not increase the count for a replacement. Remove duplicates and superseded copies from the active workflow only through the approved document correction/deletion process. Verify the current set before handoff.',true);
 h+=handoff(3);
 h+=note('Patient already in clinic','After order review and documentation, proceed with collection, processing, packaging, billing paperwork and Sendout Log.');
 return h+finish();
}
function sollis(){
 let h=header('Sendout orders placed by Sollis','Provider order through collection, processing, transport and logging.','Orders entered by the Sollis clinical team','Provider · RN · Lab personnel · FDC');
 h+=step('Provider places the order',bullet('The Sollis provider places the external laboratory order in Athena.','Confirm the receiving laboratory: '+E(labList())+'.','Use exact laboratory test codes where available to avoid incorrect panels or reflex algorithms.'),'Provider',1);
 h+=step('Review the order',bullet('RN or lab personnel verifies ordered tests, specimen requirements and the correct receiving laboratory.'),'RN / Lab personnel',2);
 h+=step('Prepare collection instructions',bullet('Use the appropriate receiving-lab calculator, checking test codes, tube/container, volume, processing, transport temperatures and priority against the current directory.'),'RN / Lab personnel',3);
 h+=step('Upload the finalized Lab Calculator',bullet('Save as a PDF and upload to the patient chart as <b>Clinical Document · LAB FLOWSHEET</b>.','Complete the upload even when the patient is already in clinic and before collection.'),'RN / Lab personnel',4);
 h+=fork('Is the patient already in clinic?',[
 ['Yes',bullet('Proceed to RN collection and lab personnel processing immediately after order review and uploads are complete.')],
 ['No',bullet('Ask FDC to schedule the collection if no appointment is booked.','Share preparation requirements, then complete specimen collection, processing and logging on the appointment day.')]
 ]);
 h+=handoff(5);
 return h+finish();
}
function orders(tab){return tab==='walk-in'?walkin():tab==='in-house'?sollis():(window.LAB_MARKET?.get()==='ny'?nyScheduled():scheduled());}
function nodeText(el){return el?.textContent?.replace(/\s+/g,' ').trim()||'';}
function htmlText(el){
 if(!el)return '';
 const clone=el.cloneNode(true);
 clone.querySelectorAll('button,svg,img,script,style,iframe,video,.ops-actions,.ops-action,.lc-options,.lc-select-box,.ao-guide-sketch').forEach(x=>x.remove());
 return E(nodeText(clone));
}
function makeStepsFromDom(items,mapper,start=1){
 return items.map((node,i)=>{const v=mapper(node);return step(v.title,v.body,v.role,i+start)}).join('');
}
function pathmd(root){
 const api=window.LAB_PATHMD_REFERENCE;
 if(!api?.procedureForPrint)return null;
 const content=document.createElement('div');content.innerHTML=api.procedureForPrint();
 let h=header('PathMD · Ordering, collection and handoff','Use the approved test-specific collection device and courier route.','PathMD · '+nodeText(root.querySelector('.calc2-selected-site')),'Lab personnel / RN · Provider');
 const orders=Array.from(content.querySelectorAll('.pmd-ordering-card'));
 let n=1;
 for(const card of orders){
  const copy=card.cloneNode(true);copy.querySelector('.pmd-order-card-top')?.remove();
  const body=Array.from(copy.children).map(el=>el.matches('ul,ol')?bullet(...Array.from(el.querySelectorAll('li')).map(li=>Array.from(li.childNodes).map(c=>c.nodeType===1?c.outerHTML:E(c.textContent)).join(' '))):'<p>'+htmlText(el)+'</p>').join('');
  h+=step(nodeText(card.querySelector('h5')),body,'Lab personnel / RN',n++);
 }
 for(const card of content.querySelectorAll('.pmd-supply-directory .pmd-pickup-location')){
  h+=section('PathMD supply locations',nodeText(card.querySelector('.pmd-pickup-clinic')))+bullet(...Array.from(card.querySelectorAll('.pmd-supply-list > div')).map(row=>'<b>'+htmlText(row.querySelector('dt'))+':</b> '+htmlText(row.querySelector('dd'))));
 }
 for(const item of content.querySelectorAll('.pmd-steps > li'))h+=step(nodeText(item.querySelector('strong')),'<p>'+htmlText(item.querySelector('p'))+'</p>','Lab personnel / RN',n++);
 for(const item of content.querySelectorAll('.pmd-critical,.pmd-inline-note,.pmd-aftercare-note'))h+=note(nodeText(item.querySelector('strong'))||'Important',htmlText(item),item.classList.contains('pmd-critical'));
 for(const item of content.querySelectorAll('.pmd-aftercare-card'))h+=step(nodeText(item.querySelector('h5')),'<p>'+htmlText(item.querySelector('p'))+'</p>','Lab personnel / RN',n++);
 return orders.length?h+finish():null;
}
function calculators(root){
 if(root.querySelector('.calc2-panel-pathmd'))return pathmd(root);
 const site=nodeText(root.querySelector('.calc2-selected-site')),lab=nodeText(root.querySelector('.calc2-panel-intro h3'));
 const guide=window.LAB_CALCULATORS_GUIDE;
 const selected=guide?.selectedLab?.();
 let h=header((lab||'Lab Calculator')+' · Procedure reference','Prepare the collection and transport plan before draw and sendout.',(lab||'Selected calculator')+(site?' · '+site:''),'RN · Lab personnel');
 const eligibility=root.querySelector('.calc2-cedars-payer-note');if(eligibility)h+=note('Insurance eligibility',htmlText(eligibility),true);
 const checkpoints=Array.from(root.querySelectorAll('.calc2-panel-steps .calc2-step'));
 if(checkpoints.length){h+=section('Before specimen collection');h+=makeStepsFromDom(checkpoints,node=>({title:nodeText(node.querySelector('strong')),body:'<p>'+htmlText(node.querySelector('p'))+'</p>',role:'RN / Lab personnel'}));}
 const topics=guide?.functionTopicsForPrint?.()||[];
 for(const topic of topics){
  h+=section(topic.title,topic.intro);
  h+=topic.steps.map((item,i)=>step(item[0],'<p>'+E(item[1])+'</p>','RN / Lab personnel',i+1)).join('');
  if(topic.tip)h+=note('Keep in mind',E(topic.tip));
 }
 if(selected==='cedars'){
  h+=section('Collection and transport reference');
  h+=bullet('Use the exact test and specimen source in the Cedars directory. Review collection media, processing, and special handling.','Confirm urgent or STAT acceptance with Cedars; do not assume routine tests are available STAT.','Use the current clinic-specific courier instructions.');
  const region=window.LAB_MARKET?.get();
  const rows=window.LAB_SENDOUT_MARKETS?.socalPickupSchedule('cedars')||[];
  if(region==='socal'&&rows.length)h+=section('Clinic pickup schedules')+bullet(...rows.map(row=>'<b>'+E(row[1])+'</b> '+E(row[2])));
 }
 const next=root.querySelector('.calc2-next-copy');if(next)h+=note('Next steps',htmlText(next.querySelector('p')));
 const warning=root.querySelector('.calc2-panel-footnote');if(warning)h+=note('Before collection',htmlText(warning),true);
 return checkpoints.length||topics.length?h+finish():null;
}
function athena(root){
 let h=header('Athena · External laboratory ordering','Reference sequence for selecting the correct receiver and entering the ordered test.','Receiving labs: '+labList(),'Ordering staff · Provider');
 const selected=nodeText(root.querySelector('.ao-guide-selection strong'));
 if(selected)h+=note('Receiving laboratory',E(selected)+(root.querySelector('.ao-guide-selection p')?' · '+htmlText(root.querySelector('.ao-guide-selection p')):''));
 const cards=Array.from(root.querySelectorAll('.ao-guide-card'));if(cards.length!==9)return null;
 h+=section('Order entry','Complete these steps in Athena, not in the guide.');
 h+=makeStepsFromDom(cards,node=>({title:nodeText(node.querySelector('h3')),body:'<p>'+node.querySelector('.ao-guide-detail')?.innerHTML+'</p>',role:null}));
 const tips=Array.from(root.querySelectorAll('.ao-guide-tip'));
 tips.forEach(t=>{h+=note(nodeText(t.querySelector('strong')),htmlText(t.querySelector('p')),t.classList.contains('ao-guide-tip-amber'));});
 return h+finish();
}
function ops(root,route){
 const headline=nodeText(root.querySelector('.ops-header h1,.ops-header h2,.ops-intro h1,.ops-intro h2,.ops-heading h1,h1'))||({
 outside:'Home stool and urine collection', 'specimen-dropoff':'Specimen drop-off','sendout-log':'Lab Sendout Log'}[route.id]||'Lab operations');
 let h=header(headline,'Complete workflow and applicable specimen-specific alternatives.',{
  outside:'Home collection · '+(route.tab||'staff'),'specimen-dropoff':'Returned home-collected samples','sendout-log':'Regional specimen sendouts'
 }[route.id]||route.id,'RN · Lab personnel · FDC · Provider, as applicable');
 const first=root.querySelector('.ops-lead,.ops-header p,.ops-intro p');
 if(first)h+=note('Purpose',htmlText(first));
 const notices=Array.from(root.querySelectorAll('.ops-info,.ops-notice,.ops-alert,.ops-warning'));
 notices.forEach((item,i)=>h+=note(i===0?'Required before proceeding':'Handling and exception note',htmlText(item),true));
 const flow=Array.from(root.querySelectorAll('.ops-flow > .ops-step'));
 if(flow.length){
  h+=section('Procedure','Follow each step in sequence.');
  h+=makeStepsFromDom(flow,node=>{const title=nodeText(node.querySelector('.ops-step-body > strong'));const isPickup=route.id==='sendout-log'&&title==='Schedule specimen pickup';return {title,body:isPickup?pickupBody(window.LAB_MARKET?.get()):'<p>'+htmlText(node.querySelector('.ops-step-body > p'))+'</p>',role:isPickup?pickupRole(window.LAB_MARKET?.get()):nodeText(node.querySelector('.ops-role'))};}).replace(/<article class="lc-sop-step">(?=<div class="lc-sop-step-top"><span class="lc-sop-index">\d+<\/span><h3>Schedule specimen pickup)/g,'<article class="lc-sop-step lc-sop-pickup-all">');
 }
 // Render every accordion, including ones that are closed on the screen.
 const accordions=Array.from(root.querySelectorAll('.ops-accordion,.lc-lab-detail'));
 if(accordions.length){
  const options=accordions.map(el=>{
   const label=nodeText(el.querySelector('summary strong,summary'))||'Specific instruction';
   const detail=el.querySelector('.ops-accordion-content,.lc-lab-content');
   const lines=detail?Array.from(detail.querySelectorAll('li')).map(li=>li.innerHTML):[];
   const info=lines.length?bullet(...lines):'<p>'+htmlText(detail)+'</p>';
   return [label,info];
  });
  if(route.id==='outside'&&['stool','urine'].includes(route.tab)){
   h+=section('Specimen medium and container decision','Follow only the instructions matching the ordered test and supplied kit.');
   h+=fork('Which collection medium or container is issued?',options);
  }else{
   h+=section('Questions, exceptions and special handling','Review these whenever the condition applies.');
   options.forEach(item=>h+=note(item[0],item[1]));
  }
 }
 const additional=Array.from(root.querySelectorAll('.ops-card')).slice(0,20);
 const kitOptions=additional.filter(card=>!/^Include with every kit$/i.test(nodeText(card.querySelector('h3'))));
 const kitSupplies=additional.find(card=>/^Include with every kit$/i.test(nodeText(card.querySelector('h3'))));
 if(kitSupplies){
  const list=Array.from(kitSupplies.querySelectorAll('li')).map(li=>li.innerHTML);
  h+=note('Required kit supplies',list.length?bullet(...list):htmlText(kitSupplies));
 }
 if(kitOptions.length){
  h+=fork('Which collection kit or specimen type is ordered?',kitOptions.map(card=>[
   nodeText(card.querySelector('h3')),
   '<p>'+htmlText(card.querySelector('p'))+'</p>'
  ]));
 }
 const routes=Array.from(root.querySelectorAll('.ops-route'));
 if(routes.length){
  h+=fork('How should the returned specimen be handled?',routes.map(card=>[
   nodeText(card.querySelector('strong')),
   '<p>'+htmlText(card.querySelector('p'))+'</p>'
  ]));
 }
 if(route.id==='sendout-log'){
  const market=root.querySelector('.lc-log-outcome');
  if(market)h+=note('Regional log and pickup confirmation',htmlText(market));
  if(window.LAB_MARKET?.get()==='norcal')h+=section('FDC · Pickup confirmation','NorCal only')+norcalConfirmation();
 }
 const last=root.querySelector('.ops-citation,.lc-guide-warning');
 if(last)h+=note('Reference',htmlText(last),true);
 if(!flow.length&&!accordions.length&&!additional.length&&!routes.length)return null;
 return h+finish();
}
function market(root){
 let h=header('Lab sendouts · Receiving-lab and courier guidance','Market and site-specific specimen routing reference.','Market/site selected on the page','Lab personnel · FDC');
 const market=nodeText(root.querySelector('.lc-guide-intro h2'))||'Selected market';
 h+=note('Selected location',E(market));
 const targets=Array.from(root.querySelectorAll('.lc-lab-detail'));
 if(!targets.length&&!root.querySelector('.logistics-pickup-reference'))return null;
 if(targets.length)h+=fork('Which receiving lab is responsible for the specimen?',targets.map(el=>{
  const name=nodeText(el.querySelector('summary strong'))||nodeText(el.querySelector('summary'));
  const rules=Array.from(el.querySelectorAll('.lc-lab-content li')).map(li=>li.innerHTML);
  const site=el.querySelector('.lc-site-note');
  return [name,bullet(...rules)+(site?note(nodeText(site.querySelector('strong')),htmlText(site.querySelector('p'))):'')];
 }));
 const region=window.LAB_MARKET?.get()||window.LAB_SENDOUT_MARKETS?.getSelection?.().market;
 if(!targets.length){const selection=window.LAB_SENDOUT_MARKETS?.getSelection?.();const references=(window.LAB_PICKUP_LABS?.(region)||[]).map(l=>window.LAB_SENDOUT_MARKETS.receivingLabReference(l.id,region,selection?.site)).filter(Boolean);if(references.length)h+=fork('Collection and packaging by receiving lab',references.map(r=>[r.title,bullet(...r.steps.map(E))+(r.schedule?note('Selected clinic pickup',E(r.schedule)):'')]));}
 h+=step(pickupStepLabel(region),pickupBody(region),pickupRole(region),1).replace('class="lc-sop-step"','class="lc-sop-step lc-sop-pickup-all"');
 if(region==='norcal')h+=section('FDC · Pickup confirmation','NorCal only')+norcalConfirmation();
 return h+finish(note('Site verification required','Receiving laboratory services, courier cutoffs and approved labs can change. Confirm current pickup instructions.',true));
}
function checklist(route){
 const monthly=route.id==='lab-monthly-checklist';
 const data=window.LAB_DAILY_CHECKLIST?.compactPrintData?.(monthly?'monthly':'daily');
 if(!data||!data.groups.length)return null;
 if(!monthly&&data.marketId==='ny'){
  let h=header('New York · Daily Lab Checklist','Daily lab tasks, shutdown and inventory minimums',data.market+' · '+data.clinic,'Lab Personnel / Nursing');
  h+=note('Reference only','Perform applicable checks for installed equipment and document completion in the approved clinic records.');
  const nyPaperSection=g=>'<section class="lc-ny-paper-section">'+section(g.title,g.description)+g.items.map(item=>'<article class="lc-ny-paper-group"><h3>'+E(item.title)+'</h3>'+(item.badges?.length?'<p class="lc-daily-paper-role">'+item.badges.map(E).join(' · ')+'</p>':'')+'<ul>'+item.items.map(text=>'<li><span class="lc-ny-paper-box" aria-hidden="true"></span>'+E(text)+'</li>').join('')+'</ul>'+(item.note?'<p class="lc-ny-paper-note">'+E(item.note)+'</p>':'')+'</article>').join('')+'</section>';
  h+='<div class="lc-ny-paper"><div>'+nyPaperSection(data.groups[0])+'</div><div>'+data.groups.slice(1).map(nyPaperSection).join('')+'</div></div>';
  return h+finish();
 }
 let h=header(monthly?'Lab Monthly Checklist':'Lab Daily Checklist',monthly?'Recurring QC, calibration, maintenance and binder documentation.':'Daily opening, readiness, QC and binder documentation.',data.market+' · '+data.clinic,'Lab personnel / RN · authorized trained personnel');
 h+=note('Reference only','Use the approved site SOP and perform only checks applicable to installed equipment and required or due tasks. Record actual results, exceptions and operator initials in the approved log. This printout is not a signed QC record.');
 const clinitek='UA and hCG external QC is monthly and event-triggered per approved site SOP, not routine daily QC. File QC printouts in the monthly binder.';
 h+=note('QC schedule',E(monthly?'Follow actual due dates and stated frequencies. PATHFAST calibration and QC is every 28 days; weekly and monthly maintenance are separate. '+clinitek:clinitek+' Readiness checks do not replace required external QC.'));
 function row(t){
  const meta=[t.frequency,...(t.badges||[])].filter(Boolean).map(E).join(' · ');
  return '<div class="lc-sop-check-title"><b>'+E(t.title)+'</b></div><div class="lc-sop-check-meta">'+(t.role?ownerBadges(t.role):'')+(meta?' <small>'+meta+'</small>':'')+'</div><div class="lc-sop-check-desc">'+E(t.desc)+(t.note?'<br><b>Note:</b> '+E(t.note):'')+'</div>';
 }
 for(const group of data.groups){
  h+=section(group.title,group.items.length+' checks');
  if(!monthly)h+='<div class="lc-daily-paper-checks">'+group.items.map(t=>'<article class="lc-ny-paper-group"><h3>'+E(t.title)+'</h3><p class="lc-daily-paper-role">'+E(t.role)+(t.badges?.length?' · '+t.badges.map(E).join(' · '):'')+'</p><ul>'+((t.lines||[t.desc]).map(x=>'<li><span class="lc-ny-paper-box" aria-hidden="true"></span><span>'+E(x)+'</span></li>').join(''))+'</ul>'+(t.note?'<p class="lc-ny-paper-note">'+E(t.note)+'</p>':'')+'</article>').join('')+'</div>';
  else h+=bullet(...group.items.map(row));
 }
 if(!monthly&&data.inventory){
  h+=section(data.inventory.title,data.inventory.description);
  h+='<div class="lc-ny-paper-group"><ul>'+data.inventory.items.map(x=>'<li><span class="lc-ny-paper-box" aria-hidden="true"></span><span>'+E(x)+'</span></li>').join('')+'</ul></div>';
 }
 h+=section(monthly?'Monthly Binder Documentation':'Daily Binder Documentation',data.binder.length+' record groups');
 h+=bullet(...data.binder.map(row));
 if(monthly)h+=note('Filing instructions','File required QC/calibration printouts and signed records in the monthly binder. Sofia 2 calibration and QC do not require a printout. As-needed logs are completed only when an event occurs. Verify existing Facilities inspection records before duplicating them.');
 else h+=note('Filing instructions','File daily QC records, cleaning logs and event-based controls required by site SOP. Use the monthly binder for recurring 28-day or 30-day QC and calibration records.');
 if(data.templates.length){
  h+=section('Lab templates','Use the original approved logs in Lab Central; this SOP does not replace them.');
  h+=bullet(...data.templates.map(t=>E(t.title)));
 }
 return h+finish();
}
function supports(route,procedure){
 if(route.id==='supplies'&&route.tab==='envi')return true;
 if(procedure)return true;
 if(['orders','calculators','specimen-dropoff','sendout-log','outside','envi-ordering','socal-daily','lab-monthly-checklist'].includes(route.id))return true;
 if(route.id==='order-sets'&&route.tab==='sendout')return true;
 if(route.id==='sendout'&&['overview','clinics','collection','lockbox'].includes(route.tab))return true;
 return false;
}
function build(route,root){
 if(route.id==='orders')return orders(route.tab);
 if(['socal-daily','lab-monthly-checklist'].includes(route.id))return checklist(route);
 if(!root)return null;
 if(route.id==='calculators')return calculators(root);
  if(route.id==='envi-ordering'||(route.id==='supplies'&&route.tab==='envi'))return window.LAB_ENVI_ORDERING?.compactSop?.()||null;
 if(route.id==='order-sets'&&route.tab==='sendout')return athena(root);
 if(['outside','specimen-dropoff','sendout-log'].includes(route.id))return ops(root,route);
 if(route.id==='sendout'&&['overview','clinics','collection','lockbox'].includes(route.tab))return market(root);
 return null;
}
window.LAB_SOP_PRINT={supports:supports,build:build,pickupBody,decorateOwners,preparePaper};
})();