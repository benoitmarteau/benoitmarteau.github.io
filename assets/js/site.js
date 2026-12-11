(function () {
  'use strict';

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.from((root || document).querySelectorAll(sel));
  }

  /* ------------------------------------------------------------- Toast */
  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2200);
  }

  /* ------------------------------------------------------------- Theme toggle */
  var themeBtn = $('#theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'light';
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------- Generic demo tab switching */
  $$('.demo-tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.getAttribute('data-demo-group');
      var tab = btn.getAttribute('data-tab');
      $$('.demo-tab[data-demo-group="' + group + '"]').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      $$('.demo-panel[data-demo-panel^="' + group + ':"]').forEach(function (p) {
        p.classList.toggle('is-active', p.getAttribute('data-demo-panel') === group + ':' + tab);
      });
    });
  });

  /* =============================================================
     DEMO 1 / TAB 1: OMOP Data Quality & METRIC Explorer (BHI 2024/2025)
     ============================================================= */
  var DQD_DATA = {
    v52: {
      label: 'Legacy OMOP v5.2',
      passRate: '84.78%',
      delta: 'Baseline pre-upgrade',
      passed: 1524,
      failed: 274,
      total: 1798,
      dims: [
        { name: 'Conformance (Schema & Vocabulary)', pct: 86.2, note: 'Legacy unmapped local codes across source tables' },
        { name: 'Completeness (Required & Informative Missingness)', pct: 81.4, note: 'Missing visit_detail & measurement unit fields' },
        { name: 'Plausibility (Temporal & Clinical Bounds)', pct: 87.9, note: 'Out-of-range pediatric timestamps & units' },
        { name: 'METRIC Trustworthy AI Extensions', pct: 82.6, note: 'Distribution shift, Benford & multi-site consistency' }
      ]
    },
    v54: {
      label: 'Upgraded OMOP v5.4',
      passRate: '88.88%',
      delta: '+4.10 pts after OMOP v5.4 upgrade',
      passed: 1598,
      failed: 200,
      total: 1798,
      dims: [
        { name: 'Conformance (Schema & Vocabulary)', pct: 91.5, note: 'Standardized SNOMED/LOINC mappings in v5.4' },
        { name: 'Completeness (Required & Informative Missingness)', pct: 85.8, note: 'Recovered unit and episode linkages' },
        { name: 'Plausibility (Temporal & Clinical Bounds)', pct: 90.4, note: 'Resolved temporal ordering anomalies' },
        { name: 'METRIC Trustworthy AI Extensions', pct: 87.2, note: 'Automated Python SQL checks on Microsoft Fabric' }
      ]
    }
  };

  var DQD_CHECKS = [
    {
      id: 'cobb_unit',
      name: 'Cobb Angle Unit Conformance',
      cat: 'Conformance',
      v52: 'FAIL (14.2% unmapped unit_concept_id)',
      v54: 'PASS (0.4% unmapped)',
      sql: 'SELECT COUNT(*) AS violated_rows\nFROM omop_v54.measurement\nWHERE measurement_concept_id = 40481919 -- Cobb angle\n  AND (unit_concept_id = 0 OR unit_concept_id IS NULL);',
      impact: 'Without standard degree units, downstream scoliosis progression models mix radians, text strings, and null entries across hospital sites.'
    },
    {
      id: 'temporal_birth',
      name: 'Condition Start After Birth Date',
      cat: 'Plausibility',
      v52: 'FAIL (0.8% pre-birth timestamps)',
      v54: 'PASS (0.0% violated)',
      sql: 'SELECT COUNT(*) AS violated_rows\nFROM omop_v54.condition_occurrence c\nJOIN omop_v54.person p ON c.person_id = p.person_id\nWHERE c.condition_start_date < MAKE_DATE(p.year_of_birth, p.month_of_birth, p.day_of_birth);',
      impact: 'Default 1900-01-01 ETL fallback dates silently corrupt pediatric age-at-onset features and longitudinal survival curves.'
    },
    {
      id: 'info_missing',
      name: 'Informative Missingness Across Sites (METRIC)',
      cat: 'METRIC',
      v52: 'WARN (High inter-site variance)',
      v54: 'IMPROVED (Flagged & stratified)',
      sql: 'SELECT care_site_id,\n       ROUND(100.0 * AVG(CASE WHEN value_as_number IS NULL THEN 1 ELSE 0 END), 2) AS miss_pct\nFROM omop_v54.measurement\nGROUP BY care_site_id\nHAVING AVG(CASE WHEN value_as_number IS NULL THEN 1 ELSE 0 END) > 0.25;',
      impact: 'Standard DQD flags null rates globally, but METRIC checks reveal site-specific documentation gaps that act as hospital shortcuts for ML models.'
    },
    {
      id: 'standard_vocab',
      name: 'Standard Concept Mapping (ICD to SNOMED)',
      cat: 'Conformance',
      v52: 'FAIL (11.6% concept_id = 0)',
      v54: 'PASS (2.1% concept_id = 0)',
      sql: 'SELECT COUNT(*) AS unmapped_conditions\nFROM omop_v54.condition_occurrence\nWHERE condition_concept_id = 0\n  AND condition_source_value IS NOT NULL;',
      impact: 'Unmapped source codes make patients invisible to OHDSI Atlas and standard OMOP concept queries, causing silent cohort under-counting.'
    }
  ];

  var activeDqdVer = 'v54';
  var activeDqdCheck = DQD_CHECKS[0].id;

  function renderDqd() {
    var kpiHost = $('#dqd-kpis');
    var barHost = $('#dqd-bars');
    var listHost = $('#dqd-check-list');
    var detHost = $('#dqd-check-detail');
    if (!kpiHost || !barHost || !listHost || !detHost) return;

    var cur = DQD_DATA[activeDqdVer];
    kpiHost.innerHTML =
      '<div class="kpi-tile"><div class="kpi-val">' + cur.passRate + '</div><div class="kpi-lbl">Overall Pass Rate</div><div class="kpi-sub">' + cur.delta + '</div></div>' +
      '<div class="kpi-tile"><div class="kpi-val">' + cur.passed.toLocaleString() + ' / ' + cur.total.toLocaleString() + '</div><div class="kpi-lbl">Checks Passed</div><div class="kpi-sub">' + cur.failed + ' flagged for review</div></div>' +
      '<div class="kpi-tile"><div class="kpi-val">22 Sites</div><div class="kpi-lbl">Multi-Hospital RDW Scale</div><div class="kpi-sub">Up to 750M data points tested</div></div>';

    barHost.innerHTML = cur.dims.map(function (d) {
      return (
        '<div class="bar-row">' +
          '<div class="bar-meta"><span>' + d.name + '</span><strong>' + d.pct.toFixed(1) + '%</strong></div>' +
          '<div class="bar-track"><div class="bar-fill" style="width:' + d.pct + '%"></div></div>' +
          '<div class="bar-note">' + d.note + '</div>' +
        '</div>'
      );
    }).join('');

    listHost.innerHTML = DQD_CHECKS.map(function (c) {
      var cls = 'check-pill' + (c.id === activeDqdCheck ? ' is-active' : '');
      return '<button type="button" class="' + cls + '" data-check-id="' + c.id + '">' + c.name + '</button>';
    }).join('');

    $$('.check-pill', listHost).forEach(function (b) {
      b.addEventListener('click', function () {
        activeDqdCheck = b.getAttribute('data-check-id');
        renderDqd();
      });
    });

    var sel = DQD_CHECKS.filter(function (c) { return c.id === activeDqdCheck; })[0] || DQD_CHECKS[0];
    var statusText = activeDqdVer === 'v54' ? sel.v54 : sel.v52;
    var isPass = statusText.indexOf('PASS') === 0 || statusText.indexOf('IMPROVED') === 0;
    detHost.innerHTML =
      '<div class="check-det-head"><strong>' + sel.name + '</strong><span class="status-pill ' + (isPass ? 'is-ok' : 'is-warn') + '">' + statusText + '</span></div>' +
      '<pre class="code-snippet"><code>' + sel.sql + '</code></pre>' +
      '<p class="check-impact"><strong>Why it matters for AI:</strong> ' + sel.impact + '</p>';
  }

  $$('[data-dqd-ver]').forEach(function (b) {
    b.addEventListener('click', function () {
      activeDqdVer = b.getAttribute('data-dqd-ver');
      $$('[data-dqd-ver]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      renderDqd();
    });
  });

  /* =============================================================
     DEMO 1 / TAB 2: Notes-vs-OMOP Concordance & Cohort Fit (Synthea)
     ============================================================= */
  var CONCORDANCE_CASES = [
    {
      id: 'S-101',
      label: 'Case S-101: AIS Surgical Cohort',
      cohortQuery: 'Query: Adolescent Idiopathic Scoliosis (AIS) with thoracic Cobb angle >= 45 deg, no prior fusion',
      naiveVerdict: 'EXCLUDED by OMOP-only query (Cobb angle missing in MEASUREMENT)',
      verifiedVerdict: 'COHORT FLIP: ELIGIBLE (Note documents 48 deg thoracic curve)',
      flipped: true,
      noteHtml:
        'Synthetic Pediatric Ortho Note (Synthea Patient S-101, Age 14): Patient presents for 6-month follow-up of ' +
        '<mark class="hl tier-consistent" data-span="0">adolescent idiopathic scoliosis</mark>. Standing PA radiograph today demonstrates a right thoracic curve measuring ' +
        '<mark class="hl tier-missing" data-span="1">Cobb angle 48 degrees (T5-T12)</mark>, progressed from 39 deg last year. Patient reports ' +
        '<mark class="hl tier-consistent" data-span="2">TLSO brace wear 16 hrs/day</mark>. No prior spinal instrumentation.',
      rows: [
        { table: 'CONDITION_OCCURRENCE', concept: 'SNOMED 298382003 (Adolescent idiopathic scoliosis)', tier: 'Tier 0: EXACT', tierCls: 'tier-consistent', badge: 'INCL: AIS diagnosis met', badgeCls: 'badge-incl' },
        { table: 'MEASUREMENT', concept: 'LOINC / Cobb angle value: [NO ROW RECORDED]', tier: 'MISSING_IN_EHR', tierCls: 'tier-missing', badge: 'INCL MISSED IN CODE-ONLY', badgeCls: 'badge-flip' },
        { table: 'DEVICE_EXPOSURE', concept: 'Thoracolumbosacral orthosis (TLSO brace)', tier: 'Tier 1: MAPS_TO', tierCls: 'tier-consistent', badge: 'Consistent context', badgeCls: 'badge-neutral' }
      ],
      rationale: 'Concordance inspection reveals the 48 deg Cobb angle was dictated in the radiology/clinic note but never extracted into OMOP MEASUREMENT. A structured-only cohort query silently omits this surgical candidate.'
    },
    {
      id: 'S-102',
      label: 'Case S-102: Negated Exclusion Criterion',
      cohortQuery: 'Query: Pediatric Spine Cohort, EXCLUDE active post-operative surgical-site infection',
      naiveVerdict: 'EXCLUDED by naive NLP / unverified code flag',
      verifiedVerdict: 'COHORT FLIP: ELIGIBLE (Infection explicitly negated in note)',
      flipped: true,
      noteHtml:
        'Synthetic Post-Op Follow-Up Note (Synthea Patient S-102, Age 12): 30-day check after ' +
        '<mark class="hl tier-consistent" data-span="0">posterior spinal fusion T4-L1</mark>. Incision is clean, dry, and intact. Patient and family ' +
        '<mark class="hl tier-negated" data-span="1">deny fever, drainage, or surgical-site infection</mark>. ' +
        '<mark class="hl tier-consistent" data-span="2">WBC 6.8 K/uL</mark> within normal limits.',
      rows: [
        { table: 'PROCEDURE_OCCURRENCE', concept: 'Posterior spinal fusion T4-L1', tier: 'Tier 0: EXACT', tierCls: 'tier-consistent', badge: 'INCL: Fusion procedure met', badgeCls: 'badge-incl' },
        { table: 'CONDITION_OCCURRENCE', concept: 'ICD-10 T81.4 (Rule-out wound infection carried from billing)', tier: 'NEGATED_IN_NOTE', tierCls: 'tier-negated', badge: 'FALSE EXCL VIOLATION', badgeCls: 'badge-excl' },
        { table: 'MEASUREMENT', concept: 'WBC 6.8 K/uL (Normal)', tier: 'Tier 0: EXACT', tierCls: 'tier-consistent', badge: 'Supports no infection', badgeCls: 'badge-neutral' }
      ],
      rationale: 'A billing rule-out code in CONDITION_OCCURRENCE triggered an exclusion rule, while the clinician note explicitly negates infection and normal WBC confirms it. Overlaying negation-aware concordance prevents false cohort exclusion.'
    },
    {
      id: 'S-103',
      label: 'Case S-103: Temporal Mismatch (CFM)',
      cohortQuery: 'Query: Craniofacial Microsomia (CFM) patients with active mandibular distraction within 90 days',
      naiveVerdict: 'INCLUDED by structured query (date stamped on billing import)',
      verifiedVerdict: 'COHORT FLIP: INELIGIBLE (Procedure occurred 18 months prior)',
      flipped: true,
      noteHtml:
        'Synthetic Craniofacial Clinic Note (Synthea Patient S-103, Age 9): History of ' +
        '<mark class="hl tier-consistent" data-span="0">hemifacial microsomia (OMENS M2a)</mark>. Note: ' +
        '<mark class="hl tier-value" data-span="1">mandibular distraction osteogenesis completed 18 months ago</mark> at outside facility; today visit is routine orthodontic retainer check only.',
      rows: [
        { table: 'CONDITION_OCCURRENCE', concept: 'SNOMED 78544004 (Hemifacial microsomia)', tier: 'Tier 0: EXACT', tierCls: 'tier-consistent', badge: 'INCL: CFM diagnosis met', badgeCls: 'badge-incl' },
        { table: 'PROCEDURE_OCCURRENCE', concept: 'Mandibular distraction (procedure_date = 14 days ago)', tier: 'TEMPORAL_MISMATCH', tierCls: 'tier-value', badge: 'EXCL: Historical procedure', badgeCls: 'badge-excl' }
      ],
      rationale: 'Migrated historical procedures often receive the import or encounter date in structured tables. Cross-checking note temporal expressions flags the 18-month offset before contaminating a 90-day post-op outcome cohort.'
    },
    {
      id: 'S-104',
      label: 'Case S-104: Fully Concordant Match',
      cohortQuery: 'Query: Early-Onset Scoliosis (EOS) managed with serial casting, age < 10',
      naiveVerdict: 'INCLUDED by OMOP query',
      verifiedVerdict: 'VERIFIED CONSISTENT (100% Note-EHR Agreement)',
      flipped: false,
      noteHtml:
        'Synthetic Pediatric Spine Note (Synthea Patient S-104, Age 5): Follow-up for ' +
        '<mark class="hl tier-consistent" data-span="0">early-onset idiopathic scoliosis</mark>. Curve improved from 34 deg to ' +
        '<mark class="hl tier-consistent" data-span="1">26 degrees in Mehta cast</mark>. Scheduled for next cast exchange in 10 weeks.',
      rows: [
        { table: 'CONDITION_OCCURRENCE', concept: 'SNOMED 203639008 (Infantile/juvenile idiopathic scoliosis)', tier: 'Tier 2: ANCESTOR', tierCls: 'tier-consistent', badge: 'INCL: EOS confirmed', badgeCls: 'badge-incl' },
        { table: 'MEASUREMENT', concept: 'Cobb angle: 26 deg', tier: 'Tier 0: EXACT', tierCls: 'tier-consistent', badge: 'Value concordant', badgeCls: 'badge-incl' },
        { table: 'PROCEDURE_OCCURRENCE', concept: 'Application of body cast (Mehta)', tier: 'Tier 1: MAPS_TO', tierCls: 'tier-consistent', badge: 'INCL: Casting confirmed', badgeCls: 'badge-incl' }
      ],
      rationale: 'All extracted note spans align cleanly within OHDSI Athena Tiers 0 to 2 (exact, maps-to, hierarchy ancestor), confirming high confidence without manual chart re-abstraction.'
    }
  ];

  var activeCaseId = CONCORDANCE_CASES[0].id;

  function renderConcordance() {
    var selHost = $('#concordance-cases');
    var verdHost = $('#concordance-verdict');
    var noteHost = $('#concordance-note');
    var omopHost = $('#concordance-omop');
    var ratHost = $('#concordance-rationale');
    if (!selHost || !noteHost || !omopHost) return;

    selHost.innerHTML = CONCORDANCE_CASES.map(function (c) {
      return '<button type="button" class="seg-btn' + (c.id === activeCaseId ? ' is-active' : '') + '" data-case-id="' + c.id + '">' + c.label + '</button>';
    }).join('');

    $$('[data-case-id]', selHost).forEach(function (b) {
      b.addEventListener('click', function () {
        activeCaseId = b.getAttribute('data-case-id');
        renderConcordance();
      });
    });

    var c = CONCORDANCE_CASES.filter(function (x) { return x.id === activeCaseId; })[0];
    verdHost.innerHTML =
      '<div class="verdict-pill ' + (c.flipped ? 'is-flip' : 'is-ok') + '">' + c.verifiedVerdict + '</div>' +
      '<div class="verdict-sub"><strong>' + c.cohortQuery + '</strong> &middot; Code-only: ' + c.naiveVerdict + '</div>';

    noteHost.innerHTML = '<p>' + c.noteHtml + '</p>';
    omopHost.innerHTML = c.rows.map(function (r) {
      return (
        '<div class="omop-row">' +
          '<div class="omop-row-top"><code>' + r.table + '</code><span class="span-chip ' + r.tierCls + '">' + r.tier + '</span></div>' +
          '<div class="omop-row-val">' + r.concept + '</div>' +
          '<div class="omop-row-badge"><span class="cohort-badge ' + r.badgeCls + '">' + r.badge + '</span></div>' +
        '</div>'
      );
    }).join('');
    ratHost.innerHTML = '<strong>Concordance Audit Summary:</strong> ' + c.rationale;
  }

  /* =============================================================
     DEMO 1 / TAB 3: FHIR vs OMOP vs SQL-on-FHIR LLM Benchmark (BHI 2026)
     Exact camera-ready numbers from paper/04-results.tex & gemma_technique_by_standard.csv
     ============================================================= */
  var STD_OVERVIEW = [
    { name: 'Raw EHR (SQL)', baseline: 0.41, best: 0.65, oracle: 0.87, note: 'Largest gains from schema + decomposition; description-text shortcuts still miss codes.' },
    { name: 'OMOP by Source', baseline: 0.49, best: 0.52, oracle: 0.69, note: 'Highest zero-aid baseline (0.49), outperforming standard OMOP concept traversal.' },
    { name: 'OMOP by Concept', baseline: 0.31, best: 0.36, oracle: 0.50, note: 'Vocabulary hierarchy adds friction; fails quietly via incomplete cohorts (recall 0.35).' },
    { name: 'SQL-on-FHIR', baseline: 0.24, best: 0.46, oracle: 0.47, note: 'Same FHIR data via SQL recovers most of the gap, proving the REST interface is the bottleneck.' },
    { name: 'FHIR (REST API)', baseline: 0.01, best: 0.15, oracle: 0.02, note: 'Unusable beyond single-patient lookup; paged REST assembly causes 83% action failure.' }
  ];

  var STD_HEATMAP_COLS = [
    { key: 'raw', label: 'Raw EHR' },
    { key: 'omop_source', label: 'OMOP Source' },
    { key: 'omop_cdm', label: 'OMOP Concept' },
    { key: 'fhir_sql', label: 'SQL-on-FHIR' },
    { key: 'fhir', label: 'FHIR (REST)' }
  ];

  var STD_HEATMAP_ROWS = [
    { tech: 'Baseline (Schema Only)', vals: { raw: 0.404, omop_source: 0.513, omop_cdm: 0.313, fhir_sql: 0.286, fhir: 0.048 } },
    { tech: 'Reflexion', vals: { raw: 0.463, omop_source: 0.509, omop_cdm: 0.315, fhir_sql: 0.306, fhir: 0.044 } },
    { tech: 'Few-Shot Examples', vals: { raw: 0.502, omop_source: 0.510, omop_cdm: 0.335, fhir_sql: 0.414, fhir: 0.049 } },
    { tech: 'Few-Shot + RAG', vals: { raw: 0.582, omop_source: 0.478, omop_cdm: 0.304, fhir_sql: 0.355, fhir: 0.047 } },
    { tech: 'Query Decomposition', vals: { raw: 0.596, omop_source: 0.506, omop_cdm: 0.359, fhir_sql: 0.367, fhir: 0.046 } },
    { tech: 'Multi-Candidate Select', vals: { raw: null, omop_source: 0.518, omop_cdm: 0.361, fhir_sql: null, fhir: 0.051 } },
    { tech: 'Standard Usage Skill', vals: { raw: 0.453, omop_source: 0.505, omop_cdm: 0.319, fhir_sql: 0.389, fhir: null } },
    { tech: 'Vocabulary Skill', vals: { raw: 0.550, omop_source: 0.486, omop_cdm: 0.382, fhir_sql: 0.309, fhir: null } },
    { tech: 'Codes Provided (Oracle)', vals: { raw: 0.882, omop_source: 0.695, omop_cdm: 0.494, fhir_sql: 0.475, fhir: null } },
    { tech: 'Codes + Usage Skill', vals: { raw: 0.875, omop_source: 0.700, omop_cdm: 0.518, fhir_sql: 0.478, fhir: null } }
  ];

  var activeStdView = 'overview';

  function heatColor(v) {
    if (v === null || v === undefined) return 'transparent';
    // Map 0.00..0.90 into clean blue-teal intensity
    var alpha = Math.max(0.08, Math.min(0.88, v));
    return 'rgba(37, 99, 235, ' + alpha.toFixed(2) + ')';
  }

  function renderStandards() {
    var host = $('#standards-stage');
    if (!host) return;

    if (activeStdView === 'overview') {
      var rows = STD_OVERVIEW.map(function (s) {
        return (
          '<div class="std-group-row">' +
            '<div class="std-label"><strong>' + s.name + '</strong><span class="std-note">' + s.note + '</span></div>' +
            '<div class="std-bars">' +
              '<div class="std-bar-line"><span class="b-tag">Baseline</span><div class="bar-track"><div class="bar-fill fill-base" style="width:' + Math.max(2, s.baseline * 100) + '%"></div></div><strong>' + s.baseline.toFixed(2) + '</strong></div>' +
              '<div class="std-bar-line"><span class="b-tag">Best Effort</span><div class="bar-track"><div class="bar-fill fill-best" style="width:' + Math.max(2, s.best * 100) + '%"></div></div><strong>' + s.best.toFixed(2) + '</strong></div>' +
              '<div class="std-bar-line"><span class="b-tag">Codes Given*</span><div class="bar-track"><div class="bar-fill fill-oracle" style="width:' + Math.max(2, s.oracle * 100) + '%"></div></div><strong>' + s.oracle.toFixed(2) + '</strong></div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
      host.innerHTML =
        '<div class="std-callout"><strong>Core Finding:</strong> The query standard shifts retrieval F1 by <strong>0.44 to 0.60</strong>, more than any tested agentic technique (+0.24 max). Same 10,000 MIMIC-IV patients, same questions.</div>' +
        '<div class="std-overview-list">' + rows + '</div>' +
        '<div class="std-subnote">*Codes Given is scored on the 454 code-set questions; Baseline and Best Effort average across all 647 set-answer questions.</div>';
    } else if (activeStdView === 'heatmap') {
      var thead = '<tr><th>Agentic Technique (Gemma 4 31B)</th>' + STD_HEATMAP_COLS.map(function (c) { return '<th>' + c.label + '</th>'; }).join('') + '</tr>';
      var tbody = STD_HEATMAP_ROWS.map(function (r) {
        return '<tr><td><strong>' + r.tech + '</strong></td>' + STD_HEATMAP_COLS.map(function (c) {
          var v = r.vals[c.key];
          if (v === null || v === undefined) return '<td class="hm-na">n/a</td>';
          var lightTxt = v >= 0.48 ? ' hm-dark' : '';
          return '<td class="hm-cell' + lightTxt + '" style="background:' + heatColor(v) + '">' + v.toFixed(3) + '</td>';
        }).join('') + '</tr>';
      }).join('');
      host.innerHTML =
        '<div class="table-scroll"><table class="heatmap-table"><thead>' + thead + '</thead><tbody>' + tbody + '</tbody></table></div>';
    } else {
      host.innerHTML =
        '<div class="demo-two-col">' +
          '<div class="demo-subcard">' +
            '<h4>Difficulty Collapse (Levels 1 to 3)</h4>' +
            '<div class="bar-stack">' +
              '<div class="bar-row"><div class="bar-meta"><span>Level 1 (Single-Criterion) &middot; FHIR REST</span><strong>0.83</strong></div><div class="bar-track"><div class="bar-fill fill-best" style="width:83%"></div></div></div>' +
              '<div class="bar-row"><div class="bar-meta"><span>Level 2 (Multi-Criteria) &middot; FHIR REST</span><strong>0.26</strong></div><div class="bar-track"><div class="bar-fill fill-warn" style="width:26%"></div></div></div>' +
              '<div class="bar-row"><div class="bar-meta"><span>Level 3 (Cohort Assembly) &middot; FHIR REST</span><strong>0.002</strong></div><div class="bar-track"><div class="bar-fill fill-danger" style="width:2%"></div></div></div>' +
              '<div class="bar-row"><div class="bar-meta"><span>Levels 1 to 3 Range &middot; Raw EHR (SQL)</span><strong>0.64 - 0.76</strong></div><div class="bar-track"><div class="bar-fill fill-oracle" style="width:72%"></div></div></div>' +
            '</div>' +
            '<p class="check-impact"><strong>Clinical Knowledge Beats Tooling:</strong> Adding a short disease definition raises raw SQL F1 by <strong>+0.21</strong>, closing 45% of the gap to oracle codes.</p>' +
          '</div>' +
          '<div class="demo-subcard">' +
            '<h4>Clinically Opposite Failure Modes</h4>' +
            '<div class="failure-card fail-fhir">' +
              '<div class="fail-head"><strong>FHIR over REST: Loud Breakdown &amp; Fabrication</strong><span>83% action failure</span></div>' +
              '<p>Overwhelmed by paged REST searches in client code. Answers 25% of mid-level queries via fabrication (14 of 15 fabricated large cohorts returned 57 to 63 rows when gold exceeded 500 to 69,053 rows) and abandons 51% of level-3 cohorts.</p>' +
            '</div>' +
            '<div class="failure-card fail-omop">' +
              '<div class="fail-head"><strong>OMOP Concept: Silent Cohort Omission</strong><span>0.53 Prec / 0.35 Rec</span></div>' +
              '<p>SQL executes cleanly with zero errors, but picks a single general concept without expanding vocabulary descendants. Two in three eligible patients are silently missed with no signal anything went wrong.</p>' +
            '</div>' +
          '</div>' +
        '</div>';
    }
  }

  $$('[data-std-view]').forEach(function (b) {
    b.addEventListener('click', function () {
      activeStdView = b.getAttribute('data-std-view');
      $$('[data-std-view]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      renderStandards();
    });
  });

  /* =============================================================
     DEMO 2: WM-Explainer (V-JEPA 2.1 Layer Probing + Shortcut Test)
     ============================================================= */
  var WM_LAYERS = [];
  for (var l = 1; l <= 24; l++) {
    // Grounded synthetic kinematic linear-probe progression:
    // V-JEPA ViT-L reaches position R2 ~0.99 and velocity R2 ~0.95-0.97 by layer 6-8;
    // static frame encoder DINOv3 encodes position ~0.97 but fails velocity (~-0.09).
    var t = (l - 1) / 23;
    var vjPos = Math.min(0.99, 0.72 + 0.27 * (1 - Math.exp(-l / 2.2)));
    var vjVel = Math.min(0.97, 0.28 + 0.69 * (1 - Math.exp(-l / 2.8)));
    var dinoPos = Math.min(0.97, 0.68 + 0.29 * (1 - Math.exp(-l / 2.6)));
    var dinoVel = -0.09 + 0.03 * Math.sin(t * 4);
    WM_LAYERS.push({ layer: l, vjPos: vjPos, vjVel: vjVel, dinoPos: dinoPos, dinoVel: dinoVel });
  }

  var WM_SCENES = {
    fall: {
      note: 'Free-Fall Acceleration: Mid-to-deep V-JEPA 2.1 layers couple consecutive frames along the downward trajectory diagonal (t to t+1, t+2) to predict quadratic velocity increase.',
      weight: function (r, c, layer) {
        var d = Math.abs(r - c);
        var depthFactor = Math.min(1, layer / 10);
        if (d === 0) return 0.55 - 0.15 * depthFactor;
        if (d === 1) return 0.22 + 0.45 * depthFactor;
        if (d === 2) return 0.08 + 0.28 * depthFactor;
        return Math.max(0.03, 0.14 * Math.exp(-d / 2.5));
      }
    },
    collision: {
      note: 'Elastic Collision (Impact at t3 -> t4): Attention concentrates around the contact transition (frames t3 and t4), linking pre-impact momentum to post-impact rebound vectors.',
      weight: function (r, c, layer) {
        var depthFactor = Math.min(1, layer / 10);
        var impactBoost = (r >= 2 && r <= 5 && c >= 2 && c <= 5) ? (0.35 + 0.48 * depthFactor) : 0;
        var diag = Math.exp(-Math.abs(r - c) / 1.4) * 0.42;
        return Math.min(0.96, diag + impactBoost * 0.55);
      }
    },
    occlusion: {
      note: 'Object Occlusion (Occluded at t3-t4, Re-emerges at t5): Deep layers bridge pre-occlusion frames (t1-t2) directly to re-emergence frames (t5-t6), preserving object permanence across hidden steps.',
      weight: function (r, c, layer) {
        var depthFactor = Math.min(1, layer / 12);
        var bridge = ((r <= 2 && c >= 5) || (r >= 5 && c <= 2)) ? (0.12 + 0.62 * depthFactor) : 0;
        var diag = Math.abs(r - c) <= 1 ? 0.38 : 0.06;
        return Math.min(0.95, diag + bridge);
      }
    }
  };

  var activeWmLayer = 12;
  var activeWmScene = 'fall';
  var activeWmSplit = 'unmatched';

  function renderWmLayers() {
    var chartHost = $('#wm-probe-chart');
    var statsHost = $('#wm-layer-stats');
    var gridHost = $('#wm-attn-grid');
    var noteHost = $('#wm-scene-note');
    var readout = $('#wm-layer-readout');
    if (!chartHost || !gridHost) return;

    if (readout) readout.textContent = 'Layer ' + activeWmLayer + ' / 24';

    // Build crisp SVG line chart
    var W = 440, H = 200, padL = 38, padR = 14, padT = 16, padB = 26;
    function sx(layer) { return padL + ((layer - 1) / 23) * (W - padL - padR); }
    function sy(r2) { return padT + ((1.05 - r2) / 1.25) * (H - padT - padB); }
    function pathFor(key) {
      return WM_LAYERS.map(function (pt, idx) {
        return (idx === 0 ? 'M' : 'L') + sx(pt.layer).toFixed(1) + ',' + sy(pt[key]).toFixed(1);
      }).join(' ');
    }

    var cur = WM_LAYERS[activeWmLayer - 1];
    var cx = sx(activeWmLayer).toFixed(1);

    var yTicks = [1.0, 0.5, 0.0];
    var gridLines = yTicks.map(function (v) {
      var y = sy(v).toFixed(1);
      return '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" class="svg-grid"/>' +
             '<text x="' + (padL - 6) + '" y="' + (parseFloat(y) + 4) + '" text-anchor="end" class="svg-axis">' + v.toFixed(1) + '</text>';
    }).join('');

    chartHost.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" class="probe-svg" role="img" aria-label="Layerwise linear probe R-squared curves">' +
        gridLines +
        '<line x1="' + cx + '" y1="' + padT + '" x2="' + cx + '" y2="' + (H - padB) + '" class="svg-cursor"/>' +
        '<path d="' + pathFor('vjPos') + '" class="svg-line line-vj-pos"/>' +
        '<path d="' + pathFor('vjVel') + '" class="svg-line line-vj-vel"/>' +
        '<path d="' + pathFor('dinoVel') + '" class="svg-line line-dino-vel"/>' +
        '<circle cx="' + cx + '" cy="' + sy(cur.vjPos).toFixed(1) + '" r="4.5" class="dot-vj-pos"/>' +
        '<circle cx="' + cx + '" cy="' + sy(cur.vjVel).toFixed(1) + '" r="4.5" class="dot-vj-vel"/>' +
        '<circle cx="' + cx + '" cy="' + sy(cur.dinoVel).toFixed(1) + '" r="4.5" class="dot-dino-vel"/>' +
        '<text x="' + padL + '" y="' + (H - 6) + '" class="svg-axis">Layer 1</text>' +
        '<text x="' + sx(12).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" class="svg-axis">Layer 12</text>' +
        '<text x="' + (W - padR) + '" y="' + (H - 6) + '" text-anchor="end" class="svg-axis">Layer 24</text>' +
      '</svg>' +
      '<div class="svg-legend">' +
        '<span><i class="lg-dot dot-vj-pos"></i>V-JEPA 2.1 Position R&sup2;</span>' +
        '<span><i class="lg-dot dot-vj-vel"></i>V-JEPA 2.1 Velocity R&sup2;</span>' +
        '<span><i class="lg-dot dot-dino-vel"></i>DINOv3 Velocity R&sup2;</span>' +
      '</div>';

    statsHost.innerHTML =
      '<div class="mini-stat"><span>V-JEPA Position R&sup2;</span><strong>' + cur.vjPos.toFixed(2) + '</strong></div>' +
      '<div class="mini-stat"><span>V-JEPA Velocity R&sup2;</span><strong>' + cur.vjVel.toFixed(2) + '</strong></div>' +
      '<div class="mini-stat"><span>DINOv3 Velocity R&sup2;</span><strong>' + cur.dinoVel.toFixed(2) + '</strong></div>';

    var scene = WM_SCENES[activeWmScene];
    var cells = ['<div class="attn-hdr"></div>'];
    for (var c = 0; c < 8; c++) cells.push('<div class="attn-hdr">t' + c + '</div>');
    for (var r = 0; r < 8; r++) {
      cells.push('<div class="attn-hdr">t' + r + '</div>');
      for (var c2 = 0; c2 < 8; c2++) {
        var val = scene.weight(r, c2, activeWmLayer);
        var bg = 'rgba(37, 99, 235, ' + Math.max(0.06, Math.min(0.95, val)).toFixed(2) + ')';
        cells.push('<div class="attn-cell" style="background:' + bg + '" title="t' + r + ' -> t' + c2 + ': ' + val.toFixed(2) + '"></div>');
      }
    }
    gridHost.innerHTML = '<div class="attn-matrix">' + cells.join('') + '</div>';
    if (noteHost) noteHost.textContent = scene.note;
  }

  var wmSlider = $('#wm-layer-slider');
  if (wmSlider) {
    wmSlider.addEventListener('input', function () {
      activeWmLayer = parseInt(wmSlider.value, 10) || 12;
      renderWmLayers();
    });
  }
  $$('[data-wm-scene]').forEach(function (b) {
    b.addEventListener('click', function () {
      activeWmScene = b.getAttribute('data-wm-scene');
      $$('[data-wm-scene]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      renderWmLayers();
    });
  });

  var WM_SPLITS = {
    unmatched: {
      headline: 'Standard Unmatched Split: Pixel Shortcuts Inflate Apparent Accuracy',
      desc: 'When real videos and generated videos do not share an autoencoder, both pixel detectors and naive frozen V-JEPA classifiers exploit invisible generator pixel traces.',
      bars: [
        { label: 'Pixel Detector (WaveRep)', val: 0.86, cls: 'fill-warn', note: 'High AUROC driven largely by pixel-level generator traces' },
        { label: 'Naive Frozen V-JEPA 2.1 Probe', val: 0.81, cls: 'fill-base', note: 'Also partly relies on pixel shortcuts when trained unmatched' },
        { label: 'Full Multi-GPU ViT-G Fine-Tuning', val: 0.777, cls: 'fill-best', note: 'End-to-end fine-tuning does not beat frozen V-JEPA features' }
      ]
    },
    matched: {
      headline: 'Matched Pixel-Trace (Same-Autoencoder) Stress Test: Shortcuts Collapse',
      desc: 'When real and generated videos pass through the exact same autoencoder so pixel traces match, detectors relying on visual artifacts drop sharply, while matched-trace V-JEPA retains dynamics signal.',
      bars: [
        { label: 'Pixel Detector (WaveRep)', val: 0.61, cls: 'fill-danger', note: 'Drops 25 points (0.86 -> 0.61) once pixel traces are matched' },
        { label: 'Naive Frozen V-JEPA 2.1 Probe', val: 0.56, cls: 'fill-danger', note: 'Drops 25 points (0.81 -> 0.56) when trained on unmatched videos' },
        { label: 'Matched-Trace V-JEPA 2.1 Classifier', val: 0.68, cls: 'fill-oracle', note: 'Holds 0.67 to 0.69 AUROC with no drop under matched traces' }
      ]
    },
    physics: {
      headline: 'Held-Out Generator Physics Ranking & Temporal Localization',
      desc: 'Trained purely to separate physically plausible from physically broken motion on frozen V-JEPA 2.1 features, the physics classifier generalizes to unseen video generators and peaks at human-marked error timestamps.',
      bars: [
        { label: 'Physics Classifier on Unseen Generators', val: 0.64, cls: 'fill-oracle', note: 'Ranks physically wrong videos above plausible ones on held-out generators' },
        { label: 'Matched-Trace V-JEPA Dynamics Upper Bound', val: 0.69, cls: 'fill-best', note: 'Consistent with dynamics-only separability ceiling' },
        { label: 'Random Chance Baseline', val: 0.50, cls: 'fill-base', note: 'Score rises specifically at human-annotated violation moments' }
      ]
    }
  };

  function renderWmShortcut() {
    var host = $('#wm-shortcut-stage');
    if (!host) return;
    var s = WM_SPLITS[activeWmSplit];
    host.innerHTML =
      '<div class="std-callout"><strong>' + s.headline + '</strong><br>' + s.desc + '</div>' +
      '<div class="bar-stack">' +
      s.bars.map(function (b) {
        return (
          '<div class="bar-row">' +
            '<div class="bar-meta"><span>' + b.label + '</span><strong>AUROC ' + b.val.toFixed(b.val === 0.777 ? 3 : 2) + '</strong></div>' +
            '<div class="bar-track"><div class="bar-fill ' + b.cls + '" style="width:' + (b.val * 100) + '%"></div></div>' +
            '<div class="bar-note">' + b.note + '</div>' +
          '</div>'
        );
      }).join('') +
      '</div>';
  }

  $$('[data-wm-split]').forEach(function (b) {
    b.addEventListener('click', function () {
      activeWmSplit = b.getAttribute('data-wm-split');
      $$('[data-wm-split]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      renderWmShortcut();
    });
  });

  /* =============================================================
     PUBLICATIONS: Live Filter, Topic Chips, Search & 1-Click BibTeX
     ============================================================= */
  var activeRoleFilter = 'all';
  var activeTopic = 'all';
  var searchQuery = '';

  function filterPubs() {
    var items = $$('.publication-item');
    var shown = 0;
    var q = searchQuery.trim().toLowerCase();

    items.forEach(function (li) {
      var role = li.getAttribute('data-role') || '';
      var kind = li.getAttribute('data-kind') || '';
      var award = li.getAttribute('data-award') || 'no';
      var tags = (li.getAttribute('data-tags') || '').split(/\s+/);

      var okRole = true;
      if (activeRoleFilter === 'lead') okRole = (role === 'first' || role === 'cofirst');
      else if (activeRoleFilter === 'coauthor') okRole = (role === 'coauthor');
      else if (activeRoleFilter === 'award') okRole = (award === 'yes');
      else if (activeRoleFilter === 'journal') okRole = (kind === 'journal');
      else if (activeRoleFilter === 'conf') okRole = (kind === 'conference' || kind === 'workshop');

      var okTopic = activeTopic === 'all' || tags.indexOf(activeTopic) !== -1;

      var okSearch = true;
      if (q) {
        var hay = (
          (li.getAttribute('data-title') || '') + ' ' +
          (li.getAttribute('data-authors-plain') || '') + ' ' +
          (li.getAttribute('data-venue') || '') + ' ' +
          (li.getAttribute('data-year') || '') + ' ' +
          (li.getAttribute('data-doi') || '')
        ).toLowerCase();
        okSearch = hay.indexOf(q) !== -1;
      }

      var vis = okRole && okTopic && okSearch;
      li.hidden = !vis;
      if (vis) shown++;
    });

    $$('.pub-year-group').forEach(function (grp) {
      var anyVis = $$('.publication-item', grp).some(function (li) { return !li.hidden; });
      grp.hidden = !anyVis;
    });

    var countEl = $('#pub-count');
    if (countEl) countEl.textContent = 'Showing ' + shown + ' of ' + items.length;
    var emptyEl = $('#pub-empty');
    if (emptyEl) emptyEl.hidden = shown > 0;
  }

  $$('#pub-role-filters .filter-pill').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeRoleFilter = btn.getAttribute('data-pub-filter');
      $$('#pub-role-filters .filter-pill').forEach(function (x) { x.classList.toggle('is-active', x === btn); });
      filterPubs();
    });
  });

  $$('#pub-topic-filters .topic-pill').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeTopic = btn.getAttribute('data-topic');
      $$('#pub-topic-filters .topic-pill').forEach(function (x) { x.classList.toggle('is-active', x === btn); });
      filterPubs();
    });
  });

  var searchInput = $('#pub-search');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      filterPubs();
    });
  }

  var resetBtn = $('#pub-reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      activeRoleFilter = 'all';
      activeTopic = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      $$('#pub-role-filters .filter-pill').forEach(function (x) { x.classList.toggle('is-active', x.getAttribute('data-pub-filter') === 'all'); });
      $$('#pub-topic-filters .topic-pill').forEach(function (x) { x.classList.toggle('is-active', x.getAttribute('data-topic') === 'all'); });
      filterPubs();
    });
  }

  // 1-click BibTeX generation & copy
  function buildBibtex(li) {
    var id = li.getAttribute('data-id') || 'marteau';
    var kind = li.getAttribute('data-kind') || 'inproceedings';
    var entryType = kind === 'journal' ? 'article' : (kind === 'preprint' ? 'misc' : 'inproceedings');
    var title = li.getAttribute('data-title') || '';
    var authors = (li.getAttribute('data-authors-plain') || '').replace(/\*/g, '').split(/,\s*/).join(' and ');
    var venue = (li.getAttribute('data-venue') || '').replace(/^In:\s*/i, '').replace(/\.$/, '');
    var year = li.getAttribute('data-year') || '';
    var doi = li.getAttribute('data-doi') || '';
    var link = li.getAttribute('data-link') || '';

    var venueField = entryType === 'article' ? 'journal' : (entryType === 'misc' ? 'howpublished' : 'booktitle');
    var lines = [
      '@' + entryType + '{' + id + ',',
      '  title     = {' + title + '},',
      '  author    = {' + authors + '},',
      '  ' + venueField + ' = {' + venue + '},',
      '  year      = {' + year + '}' + (doi || link ? ',' : '')
    ];
    if (doi) lines.push('  doi       = {' + doi + '}' + (link ? ',' : ''));
    if (link) lines.push('  url       = {' + link + '}');
    lines.push('}');
    return lines.join('\n');
  }

  $$('[data-copy-bib]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.closest('.publication-item');
      if (!li) return;
      var bib = buildBibtex(li);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(bib).then(function () {
          showToast('Copied BibTeX to clipboard');
        }).catch(function () {
          showToast('BibTeX ready');
        });
      } else {
        var ta = document.createElement('textarea');
        ta.value = bib;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('Copied BibTeX to clipboard'); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });

  /* Initial render */
  renderDqd();
  renderConcordance();
  renderStandards();
  renderWmLayers();
  renderWmShortcut();
  filterPubs();
})();
