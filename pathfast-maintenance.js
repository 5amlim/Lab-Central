/* PATHFAST weekly and monthly maintenance reference. Uses the original controlled Attachment K. */
(function(){
'use strict';
const log='assets/lab-templates/PATHFAST-Operational-and-Maintenance-Schedule.pdf?v=20261202-wordmark';
function logButton(label){
 return '<a class="pfm-log-button" href="'+log+'" target="_blank" rel="noopener noreferrer"><span class="pfm-log-icon" aria-hidden="true">&#128196;</span><span>'+label+'</span><span aria-hidden="true">&#8599;</span></a>';
}
function list(items,start=1){
 return '<ol class="pfm-list">'+items.map(function(label,i){
  return '<li><span class="pfm-count">'+String(i+start)+'</span><span>'+label+'</span></li>';
 }).join('')+'</ol>';
}
function render(){
 return '<section class="pfm-page" aria-label="PATHFAST weekly and monthly maintenance">'+
  '<header class="pfm-header"><div><span class="pfm-overline">PATHFAST / ROUTINE MAINTENANCE</span><h2>Weekly &amp; monthly maintenance</h2><p>Complete the scheduled checks and record them on the original maintenance log.</p></div><span class="pfm-role">Lab personnel</span></header>'+
  '<div class="pfm-grid">'+
   '<section class="pfm-supplies" aria-label="Cleaning supplies"><div class="pfm-supplies-title"><h3>Before you start</h3><span>Gather cleaning supplies</span></div><div class="pfm-supply-items">'+
   '<div class="pfm-supply"><svg aria-hidden="true" viewBox="0 0 64 56" fill="none"><path d="M7 22l36-8 14 12-36 9z" fill="#d8e8e7" stroke="#719c9e" stroke-width="1.5"/><path d="M7 22v22l14 8V35z" fill="#a4cdca" stroke="#719c9e" stroke-width="1.5"/><path d="M21 35l36-9v18l-36 8z" fill="#f2faf9" stroke="#719c9e" stroke-width="1.5"/><path d="M18 22l7-5-3-10 16 5 5 8-12 4z" fill="#fff" stroke="#a4c5c6" stroke-linejoin="round"/><path d="M28 38l22-5v9l-22 5z" fill="#388782"/><path d="M30 41l17-4" stroke="#fff" stroke-width="2"/></svg><div><strong>Kimwipes</strong><small>Low-lint wipes</small></div></div>'+
   '<div class="pfm-supply"><svg aria-hidden="true" viewBox="0 0 64 56" fill="none"><rect x="23" y="4" width="18" height="9" rx="2" fill="#6299ad" stroke="#527e90"/><path d="M24 13v5l-8 7v23q0 4 5 4h22q5 0 5-4V25l-8-7v-5" fill="#e4f1f7" stroke="#719eaf" stroke-width="1.5"/><path d="M18 35h28v12q0 3-4 3H22q-4 0-4-3z" fill="#9ed1e3"/><rect x="20" y="27" width="24" height="14" rx="2" fill="#fff" stroke="#b5d5e0"/><text x="32" y="37" font-family="Arial,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#36748e">DI</text></svg><div><strong>Deionized water</strong><small>Lightly moisten wipes</small></div></div></div>'+
   '<p class="pfm-supply-note">Use DI water where approved. Follow the component-specific cleaning and disinfection procedure. Never soak or spray the instrument.</p></section>'+
   '<section class="pfm-card"><div class="pfm-card-top"><div class="pfm-period"><span class="pfm-frequency">Every week</span><span class="pfm-task-total">3 tasks</span></div><h3>Weekly maintenance</h3></div>'+list(['Replace the tip waste box','Clean the reagent cartridge rack','Clean the stage surface'])+'</section>'+
   '<section class="pfm-card pfm-monthly"><div class="pfm-card-top"><div class="pfm-period"><span class="pfm-frequency">Every month</span><span class="pfm-task-total">3 tasks</span></div><h3>Monthly maintenance</h3></div>'+list(['Clean the outside of the instrument','Clean the piercing nozzle edges','Clean the tip holder'],4)+'</section>'+
  '</div>'+
  '<section class="pfm-misc"><div><span class="pfm-misc-label">MISCELLANEOUS / WHEN APPLICABLE</span><h3>Additional items recorded on the same log</h3></div><ul><li><button class="pp-maint-link" type="button" data-gotab="printer-paper">Replacing printer paper <span aria-hidden="true">↗</span></button></li><li>Self-check</li></ul></section>'+
  '<section class="pfm-document"><div><span class="pfm-document-label">DOCUMENTATION</span><h3>Document completion in this log</h3><p>Use the original <strong>PATHFAST Operational &amp; Maintenance Schedule</strong> (SOP-0523 Rev 02, Attachment K). Enter the instrument serial number, month/year, and date/initials, then record each completed task in its corresponding column.</p><p class="pfm-document-note">Follow the approved PATHFAST SOP and manufacturer instructions for cleaning technique and safety precautions. This page is a reference, not a substitute for the signed log.</p></div>'+logButton('Open original maintenance log (PDF)')+'</section>'+
 '</section>';
}
function logLink(){
 return '<div class="pfm-quicklink"><div><strong>Weekly / monthly maintenance log</strong><span>Document routine PATHFAST cleaning and maintenance on the original Attachment K.</span></div>'+logButton('Open maintenance log (PDF)')+'</div>';
}
window.LAB_PATHFAST_MAINT={render:render,logLink:logLink};
})();