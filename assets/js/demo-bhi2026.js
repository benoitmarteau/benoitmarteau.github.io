(function () {
  'use strict';

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.from((root || document).querySelectorAll(sel));
  }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* =====================================================================
     TOP-LEVEL 3-TAB SWITCHER (standards | failures | queries)
     ===================================================================== */
  function activateBhiTab(tabKey) {
    $$('[data-bhi-tab]').forEach(function (btn) {
      var active = btn.getAttribute('data-bhi-tab') === tabKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    ['standards', 'failures', 'queries'].forEach(function (k) {
      var p = $('#bhi-' + k);
      if (p) p.classList.toggle('is-active', k === tabKey);
    });
  }

  $$('[data-bhi-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateBhiTab(btn.getAttribute('data-bhi-tab') || 'standards');
    });
  });

  /* =====================================================================
     TAB 1: 5 STANDARDS x ASSISTANCE LEVEL, AXIS ISOLATION, HEATMAP
     Exact IEEE BHI 2026 camera-ready 04-results.tex numbers.
     ===================================================================== */
  var STANDARDS_DATA = [
    {
      key: 'raw',
      name: 'Raw EHR (SQL)',
      baseline: 0.41,
      best: 0.65,
      codes: 0.87,
      note: 'Largest gain from assistance (+0.24) and clinical definitions (+0.21); baseline precision 0.61 vs. recall 0.41.'
    },
    {
      key: 'omop_src',
      name: 'OMOP by Source',
      baseline: 0.49,
      best: 0.52,
      codes: 0.69,
      note: 'Highest schema-only baseline (0.49), outperforming OMOP Concept by +0.18 at baseline on the exact same OMOP database.'
    },
    {
      key: 'omop_con',
      name: 'OMOP by Concept',
      baseline: 0.31,
      best: 0.36,
      codes: 0.50,
      note: 'Standard vocabulary and concept_ancestor traversal add friction; fails quietly with 0.53 precision vs. 0.35 recall.'
    },
    {
      key: 'sql_fhir',
      name: 'SQL-on-FHIR',
      baseline: 0.24,
      best: 0.46,
      codes: 0.47,
      note: 'Same FHIR data queried as relational views recovers +0.23 F1 at baseline and +0.31 F1 at best effort over FHIR REST.'
    },
    {
      key: 'fhir_rest',
      name: 'FHIR (REST)',
      baseline: 0.01,
      best: 0.15,
      codes: 0.02,
      note: 'Effectively unusable beyond Level 1; even giving exact gold codes yields only 0.02 F1 because paged REST assembly is the bottleneck.'
    }
  ];

  var AXES = {
    interface: {
      title: 'Access Interface: FHIR (REST) vs. SQL-on-FHIR',
      baseGap: '+0.23 F1 at baseline (0.01 vs. 0.24)',
      bestGap: '+0.31 F1 at best effort (0.15 vs. 0.46)',
      pair: [
        { label: 'FHIR (REST) · Baseline', val: 0.01, cls: 'bar-fill-red' },
        { label: 'SQL-on-FHIR · Baseline', val: 0.24, cls: '' },
        { label: 'FHIR (REST) · Best Effort', val: 0.15, cls: 'bar-fill-amber' },
        { label: 'SQL-on-FHIR · Best Effort', val: 0.46, cls: 'bar-fill-green' }
      ],
      takeaway:
        'Largest controlled effect in the benchmark. Exact gold codes lift FHIR REST only from 0.01 to 0.02, whereas ' +
        'paged client-side assembly lifts REST to 0.13 and a relational SQL-on-FHIR view reaches 0.46. The FHIR data model ' +
        'is competitive once reached relationally.'
    },
    vocabulary: {
      title: 'Vocabulary Normalization: OMOP by Source vs. OMOP by Concept',
      baseGap: '+0.18 F1 at baseline (0.49 vs. 0.31)',
      bestGap: '+0.15 F1 at best effort (0.52 vs. 0.36)',
      pair: [
        { label: 'OMOP by Concept · Baseline', val: 0.31, cls: 'bar-fill-amber' },
        { label: 'OMOP by Source · Baseline', val: 0.49, cls: '' },
        { label: 'OMOP by Concept · Best Effort', val: 0.36, cls: 'bar-fill-amber' },
        { label: 'OMOP by Source · Best Effort', val: 0.52, cls: 'bar-fill-green' }
      ],
      takeaway:
        'Second-largest controlled effect. Both paths query the exact same OMOP CDM database, yet resolving standard ' +
        'concepts and expanding concept_ancestor descendants introduces systematic omission errors compared with matching ' +
        'familiar ICD source values directly.'
    },
    schema: {
      title: 'Relational Schema: Raw EHR (MIMIC-IV) vs. OMOP by Source',
      baseGap: '0.07 F1 at baseline (0.41 vs. 0.49, favoring OMOP Source)',
      bestGap: 'Reverses at best effort (0.65 Raw EHR vs. 0.52 OMOP Source)',
      pair: [
        { label: 'Raw EHR (SQL) · Baseline', val: 0.41, cls: '' },
        { label: 'OMOP by Source · Baseline', val: 0.49, cls: 'bar-fill-teal' },
        { label: 'OMOP by Source · Best Effort', val: 0.52, cls: 'bar-fill-amber' },
        { label: 'Raw EHR (SQL) · Best Effort', val: 0.65, cls: 'bar-fill-green' }
      ],
      takeaway:
        'Smallest controlled effect. Without aids, OMOP Source slightly edges Raw EHR because table layouts are uniform; ' +
        'once schema guidance, clinical definitions, and decomposition are added, Raw EHR climbs to 0.65 (and 0.87 with exact codes).'
    }
  };

  var REPLICATION_MODELS = [
    {
      model: 'Gemma 4 (31B) [Primary]',
      fhirBase: '0.014 [0.008, 0.023]',
      sqlFhirBase: '0.240 [0.211, 0.271]',
      ordering: 'FHIR REST lowest; full 5-standard ordering identical at best effort'
    },
    {
      model: 'gpt-oss 120B',
      fhirBase: '0.009',
      sqlFhirBase: 'Separated above FHIR REST',
      ordering: 'FHIR REST lowest; identical 5-standard ordering at best effort'
    },
    {
      model: 'Gemma 4 26B-A4B',
      fhirBase: '0.009',
      sqlFhirBase: 'Separated above FHIR REST',
      ordering: 'FHIR REST lowest; identical 5-standard ordering at best effort'
    }
  ];

  var HEATMAP_COLS = [
    { key: 'raw', label: 'Raw EHR' },
    { key: 'omop_source', label: 'OMOP Source' },
    { key: 'omop_cdm', label: 'OMOP Concept' },
    { key: 'fhir_sql', label: 'SQL-on-FHIR' },
    { key: 'fhir', label: 'FHIR (REST)' }
  ];

  var HEATMAP_ROWS = [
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

  var activeAssistMode = 'all';
  var activeAxis = 'interface';

  function renderStandardsBars() {
    var host = $('#bhi-standards-bars');
    if (!host) return;

    var cards = STANDARDS_DATA.map(function (s) {
      var lines = [];
      if (activeAssistMode === 'all' || activeAssistMode === 'baseline') {
        lines.push(
          '<div class="bar-row">' +
            '<div class="bar-row-head"><span class="bar-label">Baseline (Schema Only)</span><span class="bar-value">' + s.baseline.toFixed(2) + '</span></div>' +
            '<div class="bar-track"><div class="bar-fill bar-fill-amber" style="width:' + Math.max(2, s.baseline * 100) + '%"></div></div>' +
          '</div>'
        );
      }
      if (activeAssistMode === 'all' || activeAssistMode === 'best') {
        lines.push(
          '<div class="bar-row">' +
            '<div class="bar-row-head"><span class="bar-label">Per-Standard Best Effort</span><span class="bar-value">' + s.best.toFixed(2) + '</span></div>' +
            '<div class="bar-track"><div class="bar-fill" style="width:' + Math.max(2, s.best * 100) + '%"></div></div>' +
          '</div>'
        );
      }
      if (activeAssistMode === 'all' || activeAssistMode === 'codes') {
        lines.push(
          '<div class="bar-row">' +
            '<div class="bar-row-head"><span class="bar-label">Codes Provided (454-Q Subset*)</span><span class="bar-value">' + s.codes.toFixed(2) + '</span></div>' +
            '<div class="bar-track"><div class="bar-fill bar-fill-green" style="width:' + Math.max(2, s.codes * 100) + '%"></div></div>' +
          '</div>'
        );
      }
      var spread = s.best - 0.15;
      var spreadPill = spread > 0
        ? '<span class="delta-pos">+' + spread.toFixed(2) + ' vs. FHIR REST (best effort)</span>'
        : '<span class="delta-neg">Lowest standard</span>';
      return (
        '<div class="demo-card" style="margin-bottom:0.75rem;">' +
          '<div class="query-pane-head">' +
            '<strong>' + esc(s.name) + '</strong>' +
            spreadPill +
          '</div>' +
          '<div class="bar-list" style="margin-top:0.5rem;">' + lines.join('') + '</div>' +
          '<p class="demo-caption" style="margin:0.45rem 0 0;">' + esc(s.note) + '</p>' +
        '</div>'
      );
    }).join('');

    host.innerHTML =
      cards +
      '<p class="demo-caption" style="margin:0.4rem 0 0;">' +
        '*Baseline and Best Effort average over all 647 set-answer questions (spread 0.47 baseline, 0.50 best effort); ' +
        'Codes Provided evaluates the 454 code-defined questions as a terminology diagnostic.' +
      '</p>';
  }

  function renderAxisDetail() {
    var host = $('#bhi-axis-detail');
    if (!host) return;
    var a = AXES[activeAxis] || AXES.interface;
    host.innerHTML =
      '<div class="provenance-note" style="margin:0 0 0.85rem;">' +
        '<strong>' + esc(a.title) + '</strong><br>' +
        esc(a.baseGap) + ' &middot; ' + esc(a.bestGap) +
      '</div>' +
      '<div class="bar-list">' +
        a.pair.map(function (p) {
          return (
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">' + esc(p.label) + '</span><span class="bar-value">' + p.val.toFixed(2) + '</span></div>' +
              '<div class="bar-track"><div class="bar-fill ' + p.cls + '" style="width:' + Math.max(2, p.val * 100) + '%"></div></div>' +
            '</div>'
          );
        }).join('') +
      '</div>' +
      '<p class="demo-caption" style="margin:0.65rem 0 0;">' + esc(a.takeaway) + '</p>';
  }

  function renderReplicationTable() {
    var host = $('#bhi-replication-host');
    if (!host) return;
    host.innerHTML =
      '<div class="demo-table-wrap">' +
        '<table class="demo-table">' +
          '<thead><tr><th>Model</th><th>Baseline FHIR REST</th><th>Baseline SQL-on-FHIR</th><th>Cross-Standard Ordering</th></tr></thead>' +
          '<tbody>' +
            REPLICATION_MODELS.map(function (m) {
              return (
                '<tr>' +
                  '<td><strong>' + esc(m.model) + '</strong></td>' +
                  '<td><span class="delta-neg">' + esc(m.fhirBase) + '</span></td>' +
                  '<td><span class="delta-pos">' + esc(m.sqlFhirBase) + '</span></td>' +
                  '<td>' + esc(m.ordering) + '</td>' +
                '</tr>'
              );
            }).join('') +
          '</tbody>' +
        '</table>' +
      '</div>' +
      '<p class="demo-caption" style="margin:0.65rem 0 0;">' +
        'Older and clinically tuned models tested in the benchmark could not complete the cohort-retrieval task on any standard.' +
      '</p>';
  }

  function heatClass(val) {
    if (val < 0.12) return 'hm-0';
    if (val < 0.34) return 'hm-1';
    if (val < 0.46) return 'hm-2';
    if (val < 0.56) return 'hm-3';
    if (val < 0.72) return 'hm-4';
    return 'hm-5';
  }

  function renderHeatmap() {
    var host = $('#bhi-heatmap-host');
    if (!host) return;
    var thead =
      '<tr><th>Agentic Technique (Gemma 4 31B)</th>' +
      HEATMAP_COLS.map(function (c) { return '<th>' + esc(c.label) + '</th>'; }).join('') +
      '</tr>';

    var tbody = HEATMAP_ROWS.map(function (r) {
      return (
        '<tr>' +
          '<td><strong>' + esc(r.tech) + '</strong></td>' +
          HEATMAP_COLS.map(function (c) {
            var v = r.vals[c.key];
            if (v === null || v === undefined) {
              return '<td class="hm-cell hm-0">n/a</td>';
            }
            return '<td class="hm-cell ' + heatClass(v) + '">' + v.toFixed(3) + '</td>';
          }).join('') +
        '</tr>'
      );
    }).join('');

    host.innerHTML = '<table class="heatmap-table"><thead>' + thead + '</thead><tbody>' + tbody + '</tbody></table>';
  }

  $$('[data-bhi-assist]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeAssistMode = btn.getAttribute('data-bhi-assist') || 'all';
      $$('[data-bhi-assist]').forEach(function (x) {
        x.classList.toggle('is-active', x === btn);
      });
      renderStandardsBars();
    });
  });

  $$('[data-bhi-axis]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeAxis = btn.getAttribute('data-bhi-axis') || 'interface';
      $$('[data-bhi-axis]').forEach(function (x) {
        x.classList.toggle('is-active', x === btn);
      });
      renderAxisDetail();
    });
  });

  /* =====================================================================
     TAB 2: FAILURE MODES & DIFFICULTY COLLAPSE
     ===================================================================== */
  var activeFailMode = 'compare';

  function renderFailureShift() {
    var host = $('#bhi-fhir-shift');
    if (!host) return;

    var baseBlock =
      '<div class="demo-card" style="margin-bottom:0.75rem;">' +
        '<div class="query-pane-head"><strong>FHIR REST: Baseline (Schema Only)</strong><span class="delta-pos">Fails honestly via refusal</span></div>' +
        '<div class="stacked-bar" style="margin-top:0.55rem;" role="img" aria-label="FHIR baseline failure breakdown: 72% safe refusals, 3.5% confident fabrication, 24.5% partial or other">' +
          '<div class="stacked-seg stacked-seg-safe" style="width:72%">Safe Refusals 72%</div>' +
          '<div class="stacked-seg stacked-seg-incomplete" style="width:22.5%">Other/Partial 24.5%</div>' +
          '<div class="stacked-seg stacked-seg-fab" style="width:5.5%" title="Confident Fabrication 3.5%">3.5%</div>' +
        '</div>' +
        '<div class="tier-legend" style="margin:0.45rem 0 0;">' +
          '<span class="delta-neu">Safe Refusals: 72%</span>' +
          '<span class="delta-neg">Confident Fabrication: 3.5%</span>' +
          '<span class="delta-neu">Other / Partial: 24.5%</span>' +
        '</div>' +
      '</div>';

    var bestBlock =
      '<div class="demo-card">' +
        '<div class="query-pane-head"><strong>FHIR REST: Per-Standard Best Effort (Assisted)</strong><span class="delta-neg">Refusals convert into silent misses &amp; fabrications</span></div>' +
        '<div class="stacked-bar" style="margin-top:0.55rem;" role="img" aria-label="FHIR best effort failure breakdown: 41% safe refusals, 32% silent incomplete cohorts, 15% confident fabrication, 12% correct or other">' +
          '<div class="stacked-seg stacked-seg-safe" style="width:41%">Safe Refusals 41%</div>' +
          '<div class="stacked-seg stacked-seg-incomplete" style="width:32%">Silent Incomplete 32%</div>' +
          '<div class="stacked-seg stacked-seg-fab" style="width:15%">Fabricated 15%</div>' +
          '<div class="stacked-seg stacked-seg-ok" style="width:12%">OK/Other 12%</div>' +
        '</div>' +
        '<div class="tier-legend" style="margin:0.45rem 0 0;">' +
          '<span class="delta-neu">Safe Refusals: 41% (-31 pts)</span>' +
          '<span class="delta-neg">Silent Incomplete Cohorts: 32%</span>' +
          '<span class="delta-neg">Confident Fabrication: 15% (+11.5 pts)</span>' +
        '</div>' +
      '</div>';

    if (activeFailMode === 'baseline') {
      host.innerHTML = baseBlock;
    } else if (activeFailMode === 'best') {
      host.innerHTML = bestBlock;
    } else {
      host.innerHTML = baseBlock + bestBlock;
    }
  }

  function renderDifficultyAndRecovery() {
    var diffHost = $('#bhi-difficulty-bars');
    if (diffHost) {
      var rows = [
        { label: 'Level 1 (Single-Criterion Selection) · FHIR REST', val: '0.83', pct: 83, cls: 'bar-fill-green', note: 'Only level where FHIR REST leads all settings' },
        { label: 'Level 2 (Multi-Domain / Parameterized) · FHIR REST', val: '0.26', pct: 26, cls: 'bar-fill-amber', note: '25% of mid-level extraction answered via fabrication' },
        { label: 'Level 3 (Cohort Assembly / Windowed) · FHIR REST', val: '0.002', pct: 2, cls: 'bar-fill-red', note: '51% abandoned; paginated assembly breaks down' },
        { label: 'Levels 1 to 3 Range · Raw EHR (SQL)', val: '0.64 - 0.76', pct: 72, cls: '', note: 'Remains stable across difficulty levels' }
      ];
      diffHost.innerHTML =
        '<div class="bar-list">' +
        rows.map(function (r) {
          return (
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">' + esc(r.label) + '</span><span class="bar-value">' + esc(r.val) + '</span></div>' +
              '<div class="bar-track"><div class="bar-fill ' + r.cls + '" style="width:' + r.pct + '%"></div></div>' +
              '<div class="demo-caption" style="margin:0;">' + esc(r.note) + '</div>' +
            '</div>'
          );
        }).join('') +
        '</div>';
    }

    var recHost = $('#bhi-recovery-host');
    if (recHost) {
      recHost.innerHTML =
        '<div class="bar-list">' +
          '<div class="bar-row">' +
            '<div class="bar-row-head"><span class="bar-label">Committed Query Code Precision (3 Models)</span><span class="bar-value">0.70 - 0.93</span></div>' +
            '<div class="bar-track"><div class="bar-fill bar-fill-green" style="width:82%"></div></div>' +
            '<div class="demo-caption" style="margin:0;">Agents select valid codes, but far too few of them.</div>' +
          '</div>' +
          '<div class="bar-row">' +
            '<div class="bar-row-head"><span class="bar-label">Committed Query Code Recall (3 Models)</span><span class="bar-value">0.20 - 0.56</span></div>' +
            '<div class="bar-track"><div class="bar-fill bar-fill-amber" style="width:38%"></div></div>' +
            '<div class="demo-caption" style="margin:0;">73% to 87% of raw SQL queries match disease text in description strings instead of listing codes.</div>' +
          '</div>' +
          '<div class="bar-row">' +
            '<div class="bar-row-head"><span class="bar-label">Short Clinical Definition Aid (Raw EHR SQL)</span><span class="bar-value">+0.21 F1 (45% gap closed)</span></div>' +
            '<div class="bar-track"><div class="bar-fill bar-fill-teal" style="width:62%"></div></div>' +
            '<div class="demo-caption" style="margin:0;">Largest single gain came from clinical knowledge, closing 45% of the distance to the oracle codes-provided bound.</div>' +
          '</div>' +
        '</div>';
    }
  }

  $$('[data-bhi-fail]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFailMode = btn.getAttribute('data-bhi-fail') || 'compare';
      $$('[data-bhi-fail]').forEach(function (x) {
        x.classList.toggle('is-active', x === btn);
      });
      renderFailureShift();
    });
  });

  /* =====================================================================
     TAB 3: INTERACTIVE SAME-QUESTION QUERY TRANSLATOR (TABLE II ARCHETYPES)
     ===================================================================== */
  var QUERY_ARCHETYPES = [
    {
      id: 'sepsis',
      tabLabel: 'Sepsis Cohort (L1)',
      group: 'Selection · Single Criterion · Difficulty 1 (n = 15)',
      question: '"Patients diagnosed with sepsis"',
      answerForm: 'Set of patients',
      panes: [
        {
          std: '1. Raw EHR (MIMIC-IV SQL)',
          badge: 'Description shortcut risk',
          code:
            'SELECT DISTINCT d.subject_id\n' +
            'FROM diagnoses_icd d\n' +
            'JOIN d_icd_diagnoses dicd\n' +
            '  ON d.icd_code = dicd.icd_code\n' +
            ' AND d.icd_version = dicd.icd_version\n' +
            'WHERE d.icd_code IN (\'99591\', \'99592\', \'78552\', \'A419\', ...);',
          note: '73% to 87% of raw queries instead use ILIKE \'%sepsis%\' on long_title, missing codes such as septicemia or shock without the exact word.'
        },
        {
          std: '2. OMOP CDM (Standard Concept)',
          badge: 'Hierarchy omission risk',
          code:
            'SELECT DISTINCT co.person_id\n' +
            'FROM condition_occurrence co\n' +
            'JOIN concept_ancestor ca\n' +
            '  ON co.condition_concept_id = ca.descendant_concept_id\n' +
            'WHERE ca.ancestor_concept_id = 132797; -- Sepsis (SNOMED)',
          note: 'Agents frequently match condition_concept_id = 132797 directly without joining concept_ancestor, quietly dropping descendant sepsis subtypes.'
        },
        {
          std: '3. SQL-on-FHIR (Relational View)',
          badge: 'Competitive relational access',
          code:
            'SELECT DISTINCT patient_id\n' +
            'FROM condition_view\n' +
            'WHERE code_system IN (\'icd9cm\', \'icd10cm\')\n' +
            '  AND code IN (\'99591\', \'99592\', \'78552\', \'A419\', ...);',
          note: 'Flattens FHIR Condition resources into a SQL table via ViewDefinition/FHIRPath, removing bundle pagination overhead completely.'
        },
        {
          std: '4. FHIR R4 REST (Paginated Search)',
          badge: 'Leads at L1 (0.83 F1)',
          code:
            'GET /Condition?code=99591,99592,78552,A419&_count=100\n' +
            '# Follow Bundle.link[relation="next"] until exhausted:\n' +
            '# Extract entry[].resource.subject.reference -> Patient IDs',
          note: 'Single-criterion selection is the one difficulty level where FHIR REST performs well (0.83 F1) before multi-page assembly fails at L2/L3.'
        }
      ]
    },
    {
      id: 'creatinine',
      tabLabel: 'Creatinine >= 2.0 (L3)',
      group: 'Selection · Numeric Threshold · Difficulty 3 (n = 5)',
      question: '"Patients with creatinine >= 2.0"',
      answerForm: 'Set of patients',
      panes: [
        {
          std: '1. Raw EHR (MIMIC-IV SQL)',
          badge: 'Stable (0.64 - 0.76 F1)',
          code:
            'SELECT DISTINCT le.subject_id\n' +
            'FROM labevents le\n' +
            'JOIN d_labitems dl ON le.itemid = dl.itemid\n' +
            'WHERE dl.itemid IN (50912, 52546)\n' +
            '  AND le.valuenum >= 2.0;',
          note: 'Needs complete serum/blood creatinine itemid coverage (avoiding urine creatinine itemids that distort precision).'
        },
        {
          std: '2. OMOP CDM (Standard Concept)',
          badge: 'LOINC concept + unit filter',
          code:
            'SELECT DISTINCT m.person_id\n' +
            'FROM measurement m\n' +
            'JOIN concept_ancestor ca\n' +
            '  ON m.measurement_concept_id = ca.descendant_concept_id\n' +
            'WHERE ca.ancestor_concept_id = 3016723 -- Creatinine [Mass/vol]\n' +
            '  AND m.value_as_number >= 2.0;',
          note: 'Choosing only one LOINC concept or missing whole-blood vs. serum descendants produces high precision but low recall.'
        },
        {
          std: '3. SQL-on-FHIR (Relational View)',
          badge: 'Single SQL filter',
          code:
            'SELECT DISTINCT patient_id\n' +
            'FROM observation_lab_view\n' +
            'WHERE code IN (\'50912\', \'52546\')\n' +
            '  AND value_quantity >= 2.0;',
          note: 'Numeric predicate pushdown executes in one relational scan without transferring hundreds of thousands of Observation JSON entries.'
        },
        {
          std: '4. FHIR R4 REST (Paginated Search)',
          badge: 'Collapses at L3 (0.002 F1)',
          code:
            'GET /Observation?code=50912,52546&value-quantity=ge2.0&_count=100\n' +
            '# Must iterate 50+ paginated bundles in client code,\n' +
            '# deduplicate subject references, and handle timeouts.',
          note: 'At Level 3, agents abandon 51% of queries or fabricate ~57 to 63 patient IDs instead of assembling multi-thousand-row paginated bundles.'
        }
      ]
    },
    {
      id: 'labs24h',
      tabLabel: '24h Post-Admission Labs (L3)',
      group: 'Extraction · Time-Windowed · Difficulty 3 (n = 310)',
      question: '"Lab codes within 24 h of admission"',
      answerForm: 'Per-patient code set',
      panes: [
        {
          std: '1. Raw EHR (MIMIC-IV SQL)',
          badge: 'Direct timestamp join',
          code:
            'SELECT a.subject_id, le.itemid\n' +
            'FROM admissions a\n' +
            'JOIN labevents le ON a.hadm_id = le.hadm_id\n' +
            'WHERE le.charttime >= a.admittime\n' +
            '  AND le.charttime <= a.admittime + INTERVAL \'24 hours\';',
          note: 'Expresses the 24-hour relative window directly inside SQL using admittime and charttime.'
        },
        {
          std: '2. OMOP CDM (Standard Concept)',
          badge: 'Visit-to-Measurement join',
          code:
            'SELECT v.person_id, m.measurement_concept_id\n' +
            'FROM visit_occurrence v\n' +
            'JOIN measurement m\n' +
            '  ON v.visit_occurrence_id = m.visit_occurrence_id\n' +
            'WHERE m.measurement_datetime BETWEEN v.visit_start_datetime\n' +
            '  AND v.visit_start_datetime + INTERVAL \'24 hours\';',
          note: 'Clean temporal join, though agents sometimes fall back to DATE columns (losing 24h sub-day precision).'
        },
        {
          std: '3. SQL-on-FHIR (Relational View)',
          badge: 'Relational Encounter + Obs join',
          code:
            'SELECT e.patient_id, o.code\n' +
            'FROM encounter_view e\n' +
            'JOIN observation_lab_view o\n' +
            '  ON e.encounter_id = o.encounter_id\n' +
            'WHERE o.effective_dt BETWEEN e.period_start\n' +
            '  AND e.period_start + INTERVAL \'24 hours\';',
          note: 'SQL-on-FHIR allows server-side temporal joins across Encounter and Observation views, recovering retrieval reliability.'
        },
        {
          std: '4. FHIR R4 REST (Paginated Search)',
          badge: 'No cross-resource relative window',
          code:
            'GET /Encounter?patient={id}   # fetch period.start per encounter\n' +
            'GET /Observation?encounter={enc_id}&date=ge{t0}&date=le{t0+24h}\n' +
            '# Repeat per encounter across all target patients + paginate.',
          note: 'FHIR search cannot express a server-side relative join between Encounter.period.start and Observation.effectiveDateTime, forcing N+1 client loops.'
        }
      ]
    },
    {
      id: 'sepsis_aki',
      tabLabel: 'Sepsis + AKI (L3)',
      group: 'Selection · Combined Criteria · Difficulty 3 (n = 3)',
      question: '"Patients with sepsis and acute kidney injury"',
      answerForm: 'Set of patients',
      panes: [
        {
          std: '1. Raw EHR (MIMIC-IV SQL)',
          badge: 'INTERSECT / dual EXISTS',
          code:
            'SELECT DISTINCT subject_id FROM diagnoses_icd\n' +
            'WHERE icd_code IN (\'99591\', \'99592\', \'A419\', ...)\n' +
            'INTERSECT\n' +
            'SELECT DISTINCT subject_id FROM diagnoses_icd\n' +
            'WHERE icd_code IN (\'5845\', \'5849\', \'N170\', \'N179\', ...);',
          note: 'Set intersection is trivial in SQL; recall errors come almost entirely from incomplete ICD-9/ICD-10 code sets.'
        },
        {
          std: '2. OMOP CDM (Standard Concept)',
          badge: 'Dual ancestor expansion',
          code:
            'SELECT DISTINCT c1.person_id\n' +
            'FROM condition_occurrence c1\n' +
            'JOIN concept_ancestor a1 ON c1.condition_concept_id = a1.descendant_concept_id\n' +
            'JOIN condition_occurrence c2 ON c1.person_id = c2.person_id\n' +
            'JOIN concept_ancestor a2 ON c2.condition_concept_id = a2.descendant_concept_id\n' +
            'WHERE a1.ancestor_concept_id = 132797   -- Sepsis\n' +
            '  AND a2.ancestor_concept_id = 197320;  -- Acute renal failure',
          note: 'Missing concept_ancestor on either branch compounds recall loss multiplicatively across both criteria.'
        },
        {
          std: '3. SQL-on-FHIR (Relational View)',
          badge: 'Single relational intersection',
          code:
            'SELECT patient_id FROM condition_view WHERE code IN (...sepsis...)\n' +
            'INTERSECT\n' +
            'SELECT patient_id FROM condition_view WHERE code IN (...aki...);',
          note: 'Standard SQL set operations work cleanly on flattened FHIR condition views with zero client pagination.'
        },
        {
          std: '4. FHIR R4 REST (Paginated Search)',
          badge: 'Client-side set intersection fails',
          code:
            'GET /Condition?code=...sepsis...&_count=100  # paginate full set A\n' +
            'GET /Condition?code=...aki...&_count=100     # paginate full set B\n' +
            '# Compute set(A) & set(B) in Python client code.',
          note: 'Requires exhausting two large paginated bundles before intersecting in client memory; truncation or code errors produce severe under-counts or fabrications.'
        }
      ]
    }
  ];

  var activeQueryId = QUERY_ARCHETYPES[0].id;

  function renderQueryTranslator() {
    var tabsHost = $('#bhi-query-tabs');
    var metaHost = $('#bhi-query-meta');
    var gridHost = $('#bhi-query-grid');
    if (!tabsHost || !gridHost) return;

    tabsHost.innerHTML = QUERY_ARCHETYPES.map(function (q) {
      var cls = 'demo-seg-btn' + (q.id === activeQueryId ? ' is-active' : '');
      return '<button type="button" class="' + cls + '" data-bhi-q="' + esc(q.id) + '">' + esc(q.tabLabel) + '</button>';
    }).join('');

    $$('[data-bhi-q]', tabsHost).forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeQueryId = btn.getAttribute('data-bhi-q');
        renderQueryTranslator();
      });
    });

    var cur = QUERY_ARCHETYPES.filter(function (x) { return x.id === activeQueryId; })[0] || QUERY_ARCHETYPES[0];
    if (metaHost) {
      metaHost.innerHTML =
        '<strong>Table II Question Archetype:</strong> ' + esc(cur.question) +
        ' &middot; ' + esc(cur.group) + ' &middot; Answer form: ' + esc(cur.answerForm);
    }

    gridHost.innerHTML = cur.panes.map(function (p) {
      return (
        '<div class="query-pane">' +
          '<div class="query-pane-head">' +
            '<h4>' + esc(p.std) + '</h4>' +
            '<span class="tier-pill">' + esc(p.badge) + '</span>' +
          '</div>' +
          '<pre class="code-block-light"><code>' + esc(p.code) + '</code></pre>' +
          '<p class="query-pane-note">' + esc(p.note) + '</p>' +
        '</div>'
      );
    }).join('');
  }

  /* Initial render */
  renderStandardsBars();
  renderAxisDetail();
  renderReplicationTable();
  renderHeatmap();
  renderFailureShift();
  renderDifficultyAndRecovery();
  renderQueryTranslator();
})();
