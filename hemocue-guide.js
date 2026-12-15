/* HemoCue Hb 201+ step-by-step workflow.
   Manufacturer: HemoCue Hb 201 Microcuvettes US insert (151712 200824)
   and HemoCue Hb 201+ operating manual. Verify stocked model and site SOP. */
(function () {
  'use strict';
  const section = window.LAB_GUIDE_DATA?.sections?.find(s => s.id === 'hemocue');
  if (!section) return;
  const h = text => ({type:'list',level:0,text});
  const p = (title, ...notes) => [
    {type:'list',level:1,text:title},
    ...notes.map(text => ({type:'list',level:2,text}))
  ];
  section.subtitle = 'Hemoglobin · Hb 201+';
  section.qc = 'Startup self-test · external QC per site SOP';
  section.blocks = [
    h('Patient testing'),
    ...p('Confirm the order and analyzer',
      'Verify the Athena hemoglobin order and two patient identifiers.',
      'Match the Hb 201+ analyzer with Hb 201 microcuvettes. Wear gloves and follow bloodborne-pathogen precautions.'),
    ...p('Power on and check readiness',
      'Pull the holder out to the loading position. Hold the left ON/OFF button until the display turns on.',
      'Wait for three flashing dashes. If the self-test fails or required site QC is unacceptable, stop and follow the site SOP.'),
    ...p('Gather supplies and clean the finger',
      'Gather an in-date Hb 201 microcuvette, single-use lancet, alcohol wipe, lint-free gauze and disposal supplies. Opened vials are good for up to 3 months or the printed expiry, whichever comes first.',
      'With the hand warm and relaxed, clean the side of a middle or ring fingertip. Let it air-dry completely.'),
    ...p('Puncture and wipe away the first drops',
      'Apply light pressure toward the fingertip, then puncture its side with a single-use lancet. Discard the lancet in sharps.',
      'Wipe away the first 2–3 drops with clean gauze. Use light pressure to form a fresh hanging drop. Avoid squeezing hard.'),
    ...p('Fill one microcuvette',
      'Remove one cuvette, close the vial promptly and fill within 3 minutes of removing the cuvette from its package.',
      'Touch the tip to the hanging drop and let the cavity fill in one motion (about 10 µL). Replace a partial fill with a fresh cuvette.'),
    ...p('Wipe and inspect the microcuvette',
      'Wipe blood off the outside with a lint-free wipe. Keep the wipe clear of the filling opening.',
      'Check that the optical eye is fully filled. Replace the cuvette if there is an air bubble in the eye. Small bubbles at the edge may be acceptable per the IFU.'),
    ...p('Load the microcuvette and measure',
      'With the dashes flashing, seat the filled cuvette flat in the open holder, then gently push the holder all the way in.',
      'Start as soon as possible and within 10 minutes of filling. Keep the holder closed while the dashes are steady.'),
    ...p('Read the hemoglobin result',
      'The Hb 201+ usually displays a result in 15–60 seconds. Check the value and units before opening the holder.',
      'For HHH, an error or an unexpected result, pause reporting and follow the analyzer IFU and site escalation procedure.'),
    ...p('Record the result and discard the cuvette',
      'Document the verified value before opening the holder. Use the Relaymed Manual Entry tab to send the result to Athena.',
      'Pull out the holder, discard the cuvette in biohazard waste and clean the work area.'),
    h('External QC (when required)'),
    ...p('Check QC requirements and prepare approved controls',
      'The analyzer runs an internal electronic self-test at startup and periodically while powered on. Liquid external QC is performed when required by the site SOP, regulation, a troubleshooting event, or manufacturer guidance; do not assume it is universally daily.',
      'Use only HemoCue-recommended controls compatible with the Hb 201+ system. Check control lot, expiry, storage, preparation and manufacturer assigned ranges.'),
    ...p('Prepare a liquid control aliquot',
      'Bring control material to the temperature specified by its insert and mix as directed.',
      'Place a drop of control on a clean hydrophobic surface. Do not directly touch the control vial with the microcuvette.'),
    ...p('Fill, inspect and load a fresh microcuvette',
      'Fill a new Hb 201 microcuvette completely from the control drop in one motion, without refilling. Wipe the exterior and reject any cuvette with bubbles in the optical eye.',
      'With the analyzer ready, insert the filled cuvette and push the holder in to measure within 10 minutes after filling.'),
    ...p('Review QC against the correct range',
      'Compare the result with the assigned acceptable range for the exact control lot and level. Run every level required by the clinic SOP.',
      'If any required level is outside range, do not release patient results or continue testing until the QC failure has been resolved under the approved SOP.'),
    ...p('Record QC and restore the analyzer to service',
      'Document date, operator, analyzer, QC level, control and microcuvette lot, measured value, acceptable range and pass/fail in the required clinic QC record or binder.',
      'Return to patient testing only after QC is acceptable. No separate user calibration is performed because Hb 201+ is factory-calibrated.'),
    h('Daily care'),
    ...p('Clean the microcuvette holder after use',
      'Turn the analyzer off and confirm the display is blank. Remove the cuvette holder as directed by the Hb 201+ operating manual; do not force the retaining catch.',
      'Clean the holder with 20–70% alcohol or mild detergent and a lint-free wipe. Allow it to dry fully before reinstalling.'),
    ...p('Check the optical path and store supplies',
      'If directed by an instrument error or cleaning procedure, clean the optical unit only with the approved HemoCue Cleaner and follow its drying instructions.',
      'Keep the microcuvette vial tightly closed and stored dry at 15–30°C. Record the maintenance date, instrument ID, action performed and operator in the maintenance log.'),
    h('Turnaround Time'),
    {type:'list',level:1,text:'Hb 201+: approximately 15–60 seconds per measurement after the holder is closed.'},
    h('Available Locations'),
    {type:'list',level:1,text:'Santa Monica'},
    {type:'list',level:1,text:'Manhattan Beach'}
  ];

  // Reuse the existing guided-step layout, with one distinct educational
  // illustration per HemoCue action. Do not change other instrument guides.
  const oldFocus = window.LAB_INSTRUMENT_FOCUS;
  const esc = s => String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  function svg(inner, label) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 285" role="img" aria-label="' + esc(label) + '">' + inner + '</svg>';
  }
  function text(x,y,t,size=16,color='#345f76') {
    return '<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="750" fill="'+color+'">'+esc(t)+'</text>';
  }
  function card(inner, caption) {
    return '<figure class="lc-focus-figure hemocue-step-figure"><div class="lc-focus-art">'+inner+'</div><figcaption>'+esc(caption)+'</figcaption></figure>';
  }
  // Shapes are based on the Hb 201+ product photo and the manufacturer's quick guide.
  const labelColor = '#23566a';
  const blood = '#a7283e';

  function leader(path) {
    return '<path d="'+path+'" fill="none" stroke="#37778b" stroke-width="2.5" stroke-linecap="round"/>';
  }

  function microcuvette({filled = true, bubble = false} = {}) {
    return `<path d="M0 3H83V11H111L143 27L111 43H83V51H0Z" fill="#f5b869" stroke="#945522" stroke-width="2"/>
      <path d="M8 9H76V45H8Z" fill="#ffd9a5" opacity=".58"/>
      <path d="M87 13H110L139 27L110 41H87Z" fill="#ffe3ba" stroke="#bc8048" stroke-width="1.5"/>
      <path d="M119 27H140" stroke="${filled ? blood : '#b47747'}" stroke-width="3"/>
      <circle cx="110" cy="27" r="10" fill="${filled ? blood : '#fff4df'}" stroke="#864b2e" stroke-width="1.5"/>
      ${bubble ? '<circle cx="112" cy="25" r="4.5" fill="#fff8eb"/>' : ''}`;
  }

  function holderMarkup() {
    return `<path d="M8 0Q54 -12 104 0L100 45Q97 59 81 61H31Q14 60 12 49Z" fill="#373747" stroke="#201f2a" stroke-width="3"/>
      <path d="M24 5Q54 -3 88 5L84 40Q56 50 28 40Z" fill="#535465" stroke="#76788a" stroke-width="1.6"/>
      <path d="M45 8H69V38H45Z" fill="#242530" stroke="#858697" stroke-width="1.5"/>
      <circle cx="57" cy="13" r="4" fill="#0f131c"/>
      <path d="M42 53H71" stroke="#828391" stroke-width="2.3" stroke-linecap="round"/>`;
  }

  function analyzerMarkup(state = 'off') {
    const extended = state === 'ready' || state === 'load';
    const screen = state === 'ready' || state === 'load' ? '– – –' : state === 'result' ? '12.4' : '';
    return `<path d="M39 211Q100 196 161 211L156 233Q100 254 44 233Z" fill="#831126" stroke="#6f0e21" stroke-width="2.6"/>
      <g transform="translate(44 ${extended ? 218 : 180})">${holderMarkup()}
      ${state === 'load' ? '<g transform="translate(51 41) rotate(-90) scale(.23)">'+microcuvette()+'</g>' : ''}</g>
      <path d="M31 18Q31 8 45 6Q100 0 155 6Q169 8 169 18L177 209Q176 218 163 219Q117 218 89 237Q82 242 68 242L40 239Q26 237 25 223Z" fill="#bf1031" stroke="#8e0e27" stroke-width="3"/>
      <path d="M34 21Q93 12 164 19M34 137L32 215Q32 230 47 231" fill="none" stroke="#e3425a" stroke-width="2.5"/>
      <path d="M39 30Q101 25 161 30L165 107Q149 108 124 118Q103 126 76 118Q58 111 36 113Z" fill="#0b4697" stroke="#0a3873" stroke-width="2"/>
      ${text(48,46,'HemoCue',11,'#e4f3ff')}
      <rect x="49" y="50" width="104" height="31" rx="3" fill="#252639"/>
      <rect x="52" y="53" width="98" height="25" rx="2" fill="#b9c7bb"/>
      ${screen ? text(59,72,screen,19,'#202e29') : ''}
      ${state === 'result' ? text(112,72,'g/dL',10,'#202e29') : ''}
      ${text(48,94,'Hb 201+',10,'#e4f3ff')}
      <path d="M53 99Q64 96 84 97Q90 98 86 104L79 113Q76 117 71 114L56 108Q49 104 53 99ZM116 97Q136 95 147 97Q151 100 146 105L132 113Q128 115 124 111L116 103Q112 99 116 97Z" fill="#11417e" stroke="#9bc4e8" stroke-width="1.2"/>
      <circle cx="72" cy="105" r="4.7" fill="none" stroke="#c8e2fa"/>
      <circle cx="72" cy="105" r="1.5" fill="#c8e2fa"/>`;
  }

  function analyzer(state) {
    const details = {
      off: leader('M334 96H391')+text(400,102,'Hb 201+',20,labelColor),
      ready: leader('M276 79L215 47H196')+text(38,51,'Flashing dashes',19,labelColor)
        +leader('M253 112L199 141H119')+text(40,146,'ON/OFF',19,labelColor)
        +leader('M291 251L370 217H389')+text(398,210,'Holder out',20,labelColor)+text(398,232,'Loading position',16,labelColor),
      result: leader('M328 77L382 69H397')+text(406,72,'Example result',20,labelColor)
        +leader('M320 215H397')+text(406,220,'Holder closed',20,labelColor)
    };
    return svg('<g transform="translate(183 13) scale(.99)">'+analyzerMarkup(state)+'</g>'+details[state],
      {off:'HemoCue Hb 201+ with red case, blue panel and two front buttons',
       ready:'Left power button, three flashing dashes and the extended cuvette holder',
       result:'Hb 201+ with holder closed and an example result of 12.4 grams per deciliter'}[state]);
  }

  function loadCuvette() {
    return svg(`
      <g transform="translate(87 21) scale(.77)">${analyzerMarkup('load')}</g>
      <g transform="translate(416 30)">
        ${holderMarkup()}
        <path d="M-11 -6Q58 -18 118 -6V30Q73 26 47 49Q37 54 -11 45Z" fill="#bf1031" stroke="#8e0e27" stroke-width="3"/>
      </g>
      ${leader('M161 216L204 226H281')}
      ${text(291,232,'Cuvette seated in holder',19,labelColor)}
      ${leader('M477 142V102M467 115L477 102L487 115')}
      ${text(401,168,'Push holder in',19,labelColor)}
    `,
      'Hb 201 microcuvette sitting flat in the open holder, then the holder pushed in to measure');
  }

  function inspectCuvette() {
    return svg(`
      <g transform="translate(64 83) scale(1.26)">${microcuvette()}</g>
      <g transform="translate(359 83) scale(1.26)">${microcuvette({bubble:true})}</g>
      ${leader('M202 113L181 66H147')}
      ${text(64,55,'Optical eye',20,labelColor)}
      ${text(64,191,'Accept',23,'#226754')}
      ${text(64,219,'Eye completely filled',18,labelColor)}
      ${text(359,191,'Replace',23,'#a22640')}
      ${text(359,219,'Air bubble in the eye',18,labelColor)}
    `, 'Two Hb 201 microcuvettes: a fully filled optical eye and an optical eye with a central air bubble');
  }

  function finger(action) {
    const attachments = {
      prep: `<path d="M279 96L350 57L381 111L316 150Z" fill="#f8fdff" stroke="#88adb8" stroke-width="3"/>
        <path d="M297 99L347 72L365 102" fill="none" stroke="#c6dde4" stroke-width="2"/>`,
      lance: `<g transform="translate(313 129) rotate(-29)">
        <path d="M0 -10H16V10H0Z" fill="#eceff2" stroke="#8a9da6" stroke-width="2"/>
        <rect x="12" y="-17" width="113" height="34" rx="13" fill="#e9f4fa" stroke="#668b9c" stroke-width="3"/>
        <path d="M100 -16V16" stroke="#668b9c" stroke-width="3"/></g>`,
      fill: `<path d="M308 126Q304 130 308 135Q319 147 329 142Q338 137 331 131Q320 126 308 126Z" fill="${blood}"/>
        <g transform="translate(481 161) rotate(180) scale(1.06)">${microcuvette({filled:false})}</g>`
    };
    const callouts = {
      prep: leader('M306 111L258 71H123')+text(56,68,'Wipe the side',20,labelColor)+text(56,95,'Let it air-dry',17,labelColor),
      lance: leader('M308 131L240 90H145')+text(54,87,'Puncture here',20,labelColor),
      fill: leader('M329 137L368 76H427')+text(371,61,'Tip touches drop',20,labelColor)
    };
    return svg(`
      <path d="M49 177C125 176 180 152 253 128C276 120 303 116 309 133C320 162 282 177 263 186C212 212 182 244 65 248Z" fill="#dcaa89" stroke="#9d705e" stroke-width="3"/>
      <path d="M257 130Q277 123 294 127L296 145Q279 159 260 156Z" fill="#ecc2aa" stroke="#ad7967" stroke-width="2"/>
      <path d="M192 158Q207 172 208 185M182 162Q194 175 198 191" fill="none" stroke="#bd8c74" stroke-width="3"/>
      ${attachments[action]}${callouts[action]}
    `, {prep:'Clean the side of the fingertip with an alcohol wipe',lance:'Place the safety lancet against the side of the fingertip',fill:'Touch the microcuvette tip directly to the hanging blood drop'}[action]);
  }

  function control() {
    return svg(
      '<ellipse cx="290" cy="259" rx="180" ry="13" fill="#dfeaf0"/>'+
      '<rect x="125" y="82" width="106" height="160" rx="17" fill="#f6fafb" stroke="#91aeba" stroke-width="4"/>'+
      '<rect x="119" y="64" width="117" height="34" rx="9" fill="#477f9c"/>'+
      '<rect x="136" y="126" width="84" height="72" rx="6" fill="#fff" stroke="#d6e3e8"/>'+
      text(155,150,'Hb QC',16)+text(153,176,'LOT / LVL',12)+
      '<path d="M263 202H424" stroke="#8eb4be" stroke-width="4"/>'+
      '<path d="M310 202Q300 183 310 179Q324 184 310 202Z" fill="#b64757"/>'+
      '<rect x="297" y="213" width="145" height="15" rx="7" fill="#f4f7f8" stroke="#a5c0ca" stroke-width="2"/>'+
      text(299,77,'CONTROL ALIQUOT',16)+text(284,247,'Clean hydrophobic surface',14),
      'Approved liquid HemoCue Hb 201 QC vial and a separate control drop'
    );
  }
  function record(qc) {
    return svg(
      '<rect x="138" y="29" width="327" height="224" rx="17" fill="#f6fafb" stroke="#9bb9c8" stroke-width="4"/>'+
      '<rect x="163" y="53" width="275" height="43" rx="8" fill="#d9e9ee"/>'+
      text(181,81,qc?'QC RECORD':'RELAYMED ENTRY',19)+
      text(181,129,qc?'Control lot and level':'Patient and Athena order',17)+
      '<path d="M181 141H417" stroke="#bdd0d8" stroke-width="2"/>'+
      text(181,178,qc?'Result, range and pass/fail':'Hemoglobin value and units',17)+
      '<path d="M181 190H417" stroke="#bdd0d8" stroke-width="2"/>'+
      '<path d="M367 222L378 233L400 208" stroke="#319a8d" stroke-width="7" fill="none" stroke-linecap="round"/>',
      qc ? 'QC record fields for control lot, level, result, range and pass or fail' : 'Relaymed entry fields for patient, Athena order, hemoglobin value and units'
    );
  }
  function cleaning(optical) {
    if (optical) return svg(`
      <g transform="translate(86 20) scale(.93)">${analyzerMarkup()}</g>
      <path d="M300 181H467V211H300L268 201V190Z" fill="#b91433" stroke="#8e0e27" stroke-width="3"/>
      <path d="M268 190L246 193V200L268 201Z" fill="#fff2e8" stroke="#a37168" stroke-width="2"/>
      ${text(295,161,'HemoCue Cleaner',20,labelColor)}
    `, 'Hb 201+ analyzer and the dedicated HemoCue Cleaner for its optical unit');
    return svg(`
      <g transform="translate(95 65) scale(2.2)">${holderMarkup()}</g>
      <path d="M307 105L391 76L452 158L355 190Z" fill="#fdfefe" stroke="#91b6c5" stroke-width="3"/>
      <path d="M332 109L380 91L424 151" fill="none" stroke="#cddfe5" stroke-width="2"/>
      ${text(110,237,'Removable holder',20,labelColor)}
      ${text(342,237,'Lint-free wipe',20,labelColor)}
    `, 'Removed Hb 201+ cuvette holder beside a lint-free cleaning wipe');
  }

  function renderHemo(title, group) {
    if (/^(turnaround-time|available-locations|order-set)$/.test(group)) return '';
    const t = String(title || '').toLowerCase();
    if (group === 'daily-care') {
      return t.includes('optical')
        ? card(cleaning(true), 'Use the dedicated HemoCue Cleaner for the optical unit.')
        : card(cleaning(false), 'Allow the holder to dry fully before reinstalling it.');
    }
    if (group.startsWith('external-qc')) {
      if (/approved controls|control aliquot/.test(t)) return card(control(), 'Use a separate drop on a clean hydrophobic surface.');
      if (t.includes('fresh microcuvette')) return card(inspectCuvette(), 'Check the control-filled cuvette before loading.');
      return card(record(true), 'Use the assigned range for the matching control lot and level.');
    }
    if (t.startsWith('confirm the order')) return card(analyzer('off'), 'Check the Hb 201+ model label below the screen.');
    if (t.startsWith('power on')) return card(analyzer('ready'), 'The three dashes flash when the analyzer is ready.');
    if (t.startsWith('gather')) return card(finger('prep'), 'Clean the side of a middle or ring fingertip.');
    if (t.startsWith('puncture')) return card(finger('lance'), 'Wipe away the first 2–3 drops before filling.');
    if (t.startsWith('fill')) return card(finger('fill'), 'Let the microcuvette fill from the hanging drop in one motion.');
    if (t.startsWith('wipe')) return card(inspectCuvette(), 'Check the optical eye after wiping the outside.');
    if (t.startsWith('load')) return card(loadCuvette(), 'Seat the cuvette in its recess. Push the holder fully in within 10 minutes of filling.');
    if (t.startsWith('read')) return card(analyzer('result'), 'Example display. Verify the actual value and units before recording.');
    if (t.startsWith('record')) return card(record(false), 'Match the patient and Athena order in Relaymed.');
    return '';
  }

  window.LAB_HEMOCUE_ART = {
    analyzer: () => analyzerMarkup(),
    microcuvette: filled => microcuvette({filled})
  };
  window.LAB_INSTRUMENT_FOCUS = {
    render(sec,title,group) {
      if (sec?.id === 'hemocue') return renderHemo(title,group);
      return oldFocus?.render ? oldFocus.render(sec,title,group) : '';
    }
  };
})();