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
     CANONICAL 5 CLINICAL DATA STANDARDS (rebuttal/final/v5/evidence)
     ===================================================================== */
  var STANDARDS_META = [
    {
      key: 'raw',
      name: 'Raw EHR (SQL)',
      shortName: 'Raw EHR',
      note: 'Original MIMIC-IV relational tables in PostgreSQL. Largest gain from clinical definitions (+0.208) and per-standard assistance (+0.236 on Gemma 4 31B).'
    },
    {
      key: 'omop_source',
      name: 'OMOP by Source (SQL)',
      shortName: 'OMOP Source',
      note: 'OMOP CDM tables queried through preserved ICD source values. Highest schema-only baseline on Gemma 4 (31B) and gpt-oss 120B, outperforming OMOP Concept on the same database.'
    },
    {
      key: 'omop_cdm',
      name: 'OMOP by Concept (SQL)',
      shortName: 'OMOP Concept',
      note: 'Same OMOP CDM database queried via standard concepts and concept_ancestor expansion. Queries run cleanly but fail quietly via omission (0.53 precision vs. 0.35 recall on Gemma 4 31B).'
    },
    {
      key: 'fhir_sql',
      name: 'SQL-on-FHIR',
      shortName: 'SQL-on-FHIR',
      note: 'DuckDB relational view of the exact same MIMIC-IV FHIR R4 data. Recovers +0.175 to +0.226 F1 at baseline and +0.310 to +0.388 F1 at best effort over FHIR REST across all three models.'
    },
    {
      key: 'fhir',
      name: 'FHIR (REST)',
      shortName: 'FHIR REST',
      note: 'Live FHIR R4 REST server with paginated bundles and client-side assembly. Ranks lowest in every model; even supplying exact gold codes yields only 0.020 to 0.027 F1.'
    }
  ];

  /* =====================================================================
     EXACT cluster_intervals.csv & paired_interface_gaps.csv (10,000 pts)
     20,000 bootstrap resamples over 58 cohort-definition clusters (seed 0)
     ===================================================================== */
  var MODEL_RESULTS = {
    'gemma4-31b': {
      id: 'gemma4-31b',
      label: 'Gemma 4 (31B)',
      tag: 'Primary',
      baseline: {
        raw:         { f1: 0.4142917, lo: 0.3345173, hi: 0.4975249 },
        omop_source: { f1: 0.4874357, lo: 0.4470975, hi: 0.5277546 },
        omop_cdm:    { f1: 0.3123284, lo: 0.2508288, hi: 0.3760374 },
        fhir_sql:    { f1: 0.2401128, lo: 0.2111547, hi: 0.2713530 },
        fhir:        { f1: 0.0143987, lo: 0.0078044, hi: 0.0232973 }
      },
      be: {
        raw:         { f1: 0.6507652, lo: 0.5991201, hi: 0.7028057 },
        omop_source: { f1: 0.5178805, lo: 0.4783135, hi: 0.5584846 },
        omop_cdm:    { f1: 0.3647197, lo: 0.3011995, hi: 0.4282251 },
        fhir_sql:    { f1: 0.4576599, lo: 0.4129371, hi: 0.5026589 },
        fhir:        { f1: 0.1475385, lo: 0.1288330, hi: 0.1692417 }
      },
      oracle: {
        raw: 0.87,
        omop_source: 0.69,
        omop_cdm: 0.50,
        fhir_sql: 0.47,
        fhir: 0.02
      },
      interfaceGap: {
        baseline: { gap: 0.2257141, lo: 0.1979140, hi: 0.2545300 },
        be:       { gap: 0.3101214, lo: 0.2722908, hi: 0.3471493 }
      }
    },
    'gpt-oss-120b': {
      id: 'gpt-oss-120b',
      label: 'gpt-oss 120B',
      tag: 'Replication',
      baseline: {
        raw:         { f1: 0.3630527, lo: 0.3061159, hi: 0.4248185 },
        omop_source: { f1: 0.3833770, lo: 0.3400822, hi: 0.4263550 },
        omop_cdm:    { f1: 0.1827723, lo: 0.1385079, hi: 0.2308986 },
        fhir_sql:    { f1: 0.1839674, lo: 0.1500434, hi: 0.2203768 },
        fhir:        { f1: 0.0090375, lo: 0.0040879, hi: 0.0156626 }
      },
      be: {
        raw:         { f1: 0.5421154, lo: 0.4862524, hi: 0.5975500 },
        omop_source: { f1: 0.5252621, lo: 0.4748393, hi: 0.5723050 },
        omop_cdm:    { f1: 0.2653387, lo: 0.2220249, hi: 0.3120306 },
        fhir_sql:    { f1: 0.4245736, lo: 0.3691616, hi: 0.4787759 },
        fhir:        { f1: 0.0400134, lo: 0.0281027, hi: 0.0554618 }
      },
      oracle: null,
      interfaceGap: {
        baseline: { gap: 0.1749299, lo: 0.1414994, hi: 0.2103936 },
        be:       { gap: 0.3845601, lo: 0.3305933, hi: 0.4360351 }
      }
    },
    'gemma4-26b-a4b': {
      id: 'gemma4-26b-a4b',
      label: 'Gemma 4 26B-A4B',
      tag: 'Replication',
      baseline: {
        raw:         { f1: 0.3550330, lo: 0.2848094, hi: 0.4262412 },
        omop_source: { f1: 0.3404189, lo: 0.3019152, hi: 0.3784259 },
        omop_cdm:    { f1: 0.2286414, lo: 0.1672762, hi: 0.2953672 },
        fhir_sql:    { f1: 0.2090882, lo: 0.1795333, hi: 0.2414305 },
        fhir:        { f1: 0.0086178, lo: 0.0042173, hi: 0.0148173 }
      },
      be: {
        raw:         { f1: 0.5517217, lo: 0.4830931, hi: 0.6211608 },
        omop_source: { f1: 0.4503942, lo: 0.4104638, hi: 0.4905124 },
        omop_cdm:    { f1: 0.3515973, lo: 0.2956348, hi: 0.4098300 },
        fhir_sql:    { f1: 0.4329485, lo: 0.3897003, hi: 0.4784853 },
        fhir:        { f1: 0.0450906, lo: 0.0336816, hi: 0.0595006 }
      },
      oracle: {
        raw: 0.7416781,
        omop_source: 0.4630271,
        omop_cdm: 0.5204998,
        fhir_sql: 0.4222534,
        fhir: 0.0267187
      },
      interfaceGap: {
        baseline: { gap: 0.2004704, lo: 0.1720617, hi: 0.2310636 },
        be:       { gap: 0.3878579, lo: 0.3412686, hi: 0.4344582 }
      }
    }
  };

  var MODEL_ORDER = ['gemma4-31b', 'gpt-oss-120b', 'gemma4-26b-a4b'];

  /* =====================================================================
     EXACT 12-ROW uniform_configurations.csv (Gemma 4 31B, 10,000 patients)
     Zero missing cells; spread = max(5 standards) - min(5 standards).
     ===================================================================== */
  var HEATMAP_COLS = [
    { key: 'raw',         label: 'Raw EHR (SQL)' },
    { key: 'omop_source', label: 'OMOP Source' },
    { key: 'omop_cdm',    label: 'OMOP Concept' },
    { key: 'fhir_sql',    label: 'SQL-on-FHIR' },
    { key: 'fhir',        label: 'FHIR (REST)' }
  ];

  var UNIFORM_CONFIG_ROWS = [
    {
      config: 'baseline',
      label: 'Baseline (Schema Only)',
      vals: { raw: 0.4142917, omop_source: 0.4874357, omop_cdm: 0.3123284, fhir_sql: 0.2401128, fhir: 0.0143987 },
      spread: 0.4730370
    },
    {
      config: 'baseline_nocot',
      label: 'Baseline (No Reasoning Control)',
      vals: { raw: 0.2678504, omop_source: 0.3768591, omop_cdm: 0.1560317, fhir_sql: 0.0808003, fhir: 0.0049011 },
      spread: 0.3719580
    },
    {
      config: 'reflexion',
      label: 'Self-Correction (Reflexion)',
      vals: { raw: 0.4728273, omop_source: 0.4887380, omop_cdm: 0.3576196, fhir_sql: 0.2659591, fhir: 0.0233507 },
      spread: 0.4653873
    },
    {
      config: 'clinical_docs',
      label: 'Clinical Definitions',
      vals: { raw: 0.6224070, omop_source: 0.5032818, omop_cdm: 0.4205248, fhir_sql: 0.2759178, fhir: 0.0185970 },
      spread: 0.6038100
    },
    {
      config: 't3_vocab',
      label: 'Vocabulary Lookup Tool',
      vals: { raw: 0.4910893, omop_source: 0.4399819, omop_cdm: 0.2757431, fhir_sql: 0.2252744, fhir: 0.0248684 },
      spread: 0.4662210
    },
    {
      config: 't2_docs',
      label: 'Retrieved Usage Notes',
      vals: { raw: 0.3937495, omop_source: 0.4759891, omop_cdm: 0.3189972, fhir_sql: 0.2507367, fhir: 0.0342762 },
      spread: 0.4417129
    },
    {
      config: 't4_code',
      label: 'Code Execution Tool',
      vals: { raw: 0.4891613, omop_source: 0.4727656, omop_cdm: 0.3225757, fhir_sql: 0.2448640, fhir: 0.0115887 },
      spread: 0.4775726
    },
    {
      config: 'decompose',
      label: 'Query Decomposition',
      vals: { raw: 0.5442418, omop_source: 0.4793399, omop_cdm: 0.3134266, fhir_sql: 0.3101178, fhir: 0.0093597 },
      spread: 0.5348821
    },
    {
      config: 'fewshot',
      label: 'Worked Examples (Few-Shot)',
      vals: { raw: 0.5105500, omop_source: 0.4772572, omop_cdm: 0.3269096, fhir_sql: 0.3325040, fhir: 0.0119504 },
      spread: 0.4985996
    },
    {
      config: 'fewshot_rag',
      label: 'Retrieved Examples (Few-Shot + RAG)',
      vals: { raw: 0.5527062, omop_source: 0.4570454, omop_cdm: 0.3324676, fhir_sql: 0.3065858, fhir: 0.0130841 },
      spread: 0.5396220
    },
    {
      config: 'mcs',
      label: 'Prompt Voting (Multi-Candidate)',
      vals: { raw: 0.5199853, omop_source: 0.4967087, omop_cdm: 0.3277242, fhir_sql: 0.3295235, fhir: 0.0412470 },
      spread: 0.4787382
    },
    {
      config: 'multi_agent',
      label: 'Planner-Generator Pipeline',
      vals: { raw: 0.5376021, omop_source: 0.4715318, omop_cdm: 0.3100270, fhir_sql: 0.2726226, fhir: 0.0383585 },
      spread: 0.4992436
    }
  ];

  /* Exact largest_uniform_gains.csv (max uniform aid gain over baseline per standard) */
  var LARGEST_UNIFORM_GAINS = {
    raw: 0.2081153,
    omop_source: 0.0158461,
    omop_cdm: 0.1081964,
    fhir_sql: 0.0923912,
    fhir: 0.0268483
  };

  /* =====================================================================
     EXACT difficulty_primary.csv & domains_pooled.csv (Tab 2 Explorer)
     ===================================================================== */
  var DIFFICULTY_ROWS = [
    {
      label: 'Level 1: Single-Criterion Selection',
      count: 15,
      note: 'Only level where FHIR REST leads all five settings (0.830 F1).',
      vals: { raw: 0.7643320, omop_source: 0.7972764, omop_cdm: 0.6598296, fhir_sql: 0.7441023, fhir: 0.8297445 }
    },
    {
      label: 'Level 2: Multi-Domain & Parameterized',
      count: 310,
      note: 'FHIR REST drops to 0.263 F1 (25% answered by fabrication).',
      vals: { raw: 0.6493012, omop_source: 0.5599329, omop_cdm: 0.4238813, fhir_sql: 0.5426277, fhir: 0.2628299 }
    },
    {
      label: 'Level 3: Time-Windowed & Multi-Criteria',
      count: 318,
      note: 'FHIR REST collapses to 0.002 F1 (51% abandoned); Raw EHR stays at 0.642.',
      vals: { raw: 0.6424474, omop_source: 0.4602776, omop_cdm: 0.2909007, fhir_sql: 0.3576426, fhir: 0.0016792 }
    },
    {
      label: 'Level 4: Sequence & Aggregate Count',
      count: 4,
      note: 'Small diagnostic slice (n = 4 set-answer questions); Raw EHR reaches 1.000.',
      vals: { raw: 0.9996028, omop_source: 0.7905209, omop_cdm: 0.5416571, fhir_sql: 0.7498800, fhir: 0.2500000 }
    }
  ];

  var DOMAIN_ROWS = [
    {
      label: 'Lab',
      count: 858,
      note: 'Largest domain (286 Qs x 3 models); FHIR REST collapses to 0.010 vs. SQL-on-FHIR 0.389.',
      vals: { raw: 0.5090705, omop_source: 0.5549496, omop_cdm: 0.2695531, fhir_sql: 0.3886766, fhir: 0.0095619 }
    },
    {
      label: 'Condition',
      count: 597,
      note: '199 Qs x 3 models; Raw EHR leads (0.647), followed by OMOP Source (0.581) and SQL-on-FHIR (0.534).',
      vals: { raw: 0.6473686, omop_source: 0.5814110, omop_cdm: 0.4029137, fhir_sql: 0.5344703, fhir: 0.1467035 }
    },
    {
      label: 'Procedure',
      count: 387,
      note: '129 Qs x 3 models; Raw EHR leads (0.620), while OMOP Concept (0.305) edges OMOP Source (0.198).',
      vals: { raw: 0.6203505, omop_source: 0.1984106, omop_cdm: 0.3045084, fhir_sql: 0.4598123, fhir: 0.1388468 }
    },
    {
      label: 'Demographic',
      count: 93,
      note: '31 Qs x 3 models; OMOP Source (0.671) and Raw EHR (0.639) lead; FHIR REST scores 0.000.',
      vals: { raw: 0.6389432, omop_source: 0.6712747, omop_cdm: 0.4433900, fhir_sql: 0.1550072, fhir: 0.0000000 }
    },
    {
      label: 'Admission',
      count: 6,
      note: '2 Qs x 3 models; Raw EHR (1.000) and SQL-on-FHIR (0.999) solve nearly perfectly.',
      vals: { raw: 0.9997893, omop_source: 0.6426215, omop_cdm: 0.7058671, fhir_sql: 0.9993997, fhir: 0.1666667 }
    }
  ];

  var activeModelId = 'gemma4-31b';
  var activeAssistMode = 'all';
  var activeAxis = 'interface';
  var activeFailMode = 'compare';
  var activeBreakdown = 'difficulty';

  function fmt3(v) {
    return Number(v).toFixed(3);
  }
  function fmtSigned3(v) {
    return (v >= 0 ? '+' : '') + Number(v).toFixed(3);
  }
  function fmtCI(obj) {
    return fmt3(obj.f1) + ' [' + fmt3(obj.lo) + ', ' + fmt3(obj.hi) + ']';
  }
  function spreadOf(objMap) {
    var vals = HEATMAP_COLS.map(function (c) { return objMap[c.key].f1; });
    return Math.max.apply(null, vals) - Math.min.apply(null, vals);
  }
  function bestStandardName(valsMap) {
    var bestKey = HEATMAP_COLS[0].key;
    var bestVal = -1;
    HEATMAP_COLS.forEach(function (c) {
      if (valsMap[c.key] > bestVal) {
        bestVal = valsMap[c.key];
        bestKey = c.key;
      }
    });
    var found = HEATMAP_COLS.filter(function (c) { return c.key === bestKey; })[0];
    return found ? found.label : bestKey;
  }

  function heatClass(val) {
    if (val < 0.12) return 'hm-0';
    if (val < 0.34) return 'hm-1';
    if (val < 0.46) return 'hm-2';
    if (val < 0.56) return 'hm-3';
    if (val < 0.72) return 'hm-4';
    return 'hm-5';
  }

  /* =====================================================================
     TAB 1 RENDERERS
     ===================================================================== */
  function renderStandardsBars() {
    var host = $('#bhi-standards-bars');
    var banner = $('#bhi-model-gap-banner');
    if (!host) return;

    var m = MODEL_RESULTS[activeModelId] || MODEL_RESULTS['gemma4-31b'];
    var baseSpread = spreadOf(m.baseline);
    var bestSpread = spreadOf(m.be);

    if (banner) {
      banner.innerHTML =
        '<strong>' + esc(m.label) + ' (' + esc(m.tag) + ') Paired Interface Gap (SQL-on-FHIR minus FHIR REST, 58 cohort clusters):</strong> ' +
        'Baseline <strong>' + fmtSigned3(m.interfaceGap.baseline.gap) + '</strong> [' + fmt3(m.interfaceGap.baseline.lo) + ', ' + fmt3(m.interfaceGap.baseline.hi) + '] &middot; ' +
        'Best Effort <strong>' + fmtSigned3(m.interfaceGap.be.gap) + '</strong> [' + fmt3(m.interfaceGap.be.lo) + ', ' + fmt3(m.interfaceGap.be.hi) + '] &middot; ' +
        '5-Standard Spread: ' + fmt3(baseSpread) + ' (baseline) &rarr; ' + fmt3(bestSpread) + ' (best effort).';
    }

    var fhirBest = m.be.fhir.f1;

    var cards = STANDARDS_META.map(function (s) {
      var b = m.baseline[s.key];
      var e = m.be[s.key];
      var o = m.oracle ? m.oracle[s.key] : null;
      var lines = [];

      if (activeAssistMode === 'all' || activeAssistMode === 'baseline') {
        lines.push(
          '<div class="bar-row">' +
            '<div class="bar-row-head">' +
              '<span class="bar-label">Baseline (Schema Only)</span>' +
              '<span class="bar-value">' + fmtCI(b) + '</span>' +
            '</div>' +
            '<div class="bar-track"><div class="bar-fill bar-fill-amber" style="width:' + Math.max(2, b.f1 * 100) + '%"></div></div>' +
          '</div>'
        );
      }
      if (activeAssistMode === 'all' || activeAssistMode === 'best') {
        lines.push(
          '<div class="bar-row">' +
            '<div class="bar-row-head">' +
              '<span class="bar-label">Per-Standard Best Effort</span>' +
              '<span class="bar-value">' + fmtCI(e) + '</span>' +
            '</div>' +
            '<div class="bar-track"><div class="bar-fill" style="width:' + Math.max(2, e.f1 * 100) + '%"></div></div>' +
          '</div>'
        );
      }
      if (activeAssistMode === 'all' || activeAssistMode === 'codes') {
        if (o !== null && o !== undefined) {
          var oLabel = activeModelId === 'gemma4-31b' ? o.toFixed(2) : fmt3(o);
          lines.push(
            '<div class="bar-row">' +
              '<div class="bar-row-head">' +
                '<span class="bar-label">Codes Provided (454-Q Diagnostic*)</span>' +
                '<span class="bar-value">' + oLabel + '</span>' +
              '</div>' +
              '<div class="bar-track"><div class="bar-fill bar-fill-green" style="width:' + Math.max(2, o * 100) + '%"></div></div>' +
            '</div>'
          );
        } else if (activeAssistMode === 'codes') {
          lines.push(
            '<div class="bar-row">' +
              '<div class="bar-row-head">' +
                '<span class="bar-label">Codes Provided (454-Q Diagnostic*)</span>' +
                '<span class="bar-value">Select Gemma 4 (31B) or 26B-A4B</span>' +
              '</div>' +
              '<div class="bar-track"><div class="bar-fill bar-fill-muted" style="width:2%"></div></div>' +
            '</div>'
          );
        }
      }

      var vsFhir = e.f1 - fhirBest;
      var badge = s.key === 'fhir'
        ? '<span class="delta-neg">Lowest standard (' + fmt3(b.f1) + ' base)</span>'
        : '<span class="delta-pos">' + fmtSigned3(vsFhir) + ' vs. FHIR REST (best effort)</span>';

      return (
        '<div class="demo-card" style="margin-bottom:0.75rem;">' +
          '<div class="query-pane-head">' +
            '<strong>' + esc(s.name) + '</strong>' +
            badge +
          '</div>' +
          '<div class="bar-list" style="margin-top:0.5rem;">' + lines.join('') + '</div>' +
          '<p class="demo-caption" style="margin:0.45rem 0 0;">' + esc(s.note) + '</p>' +
        '</div>'
      );
    }).join('');

    var oracleNote = m.oracle
      ? 'Codes Provided evaluates the separate 454-question code-defined subset as a terminology diagnostic.'
      : 'Codes Provided diagnostic values are reported for Gemma 4 (31B) (Table III) and Gemma 4 26B-A4B (retrieval_means.csv); gpt-oss 120B evaluates Baseline and Best Effort across all 647 set-answer questions.';

    host.innerHTML =
      cards +
      '<p class="demo-caption" style="margin:0.4rem 0 0;">' +
        '*Baseline and Best Effort report exact <code>cluster_intervals.csv</code> macro F1 and 95% CIs [lo, hi] over 647 set-answer questions ' +
        '(20,000 bootstrap resamples over 58 cohort definitions). ' + esc(oracleNote) +
      '</p>';
  }

  function renderAxisDetail() {
    var host = $('#bhi-axis-detail');
    if (!host) return;
    var m = MODEL_RESULTS[activeModelId] || MODEL_RESULTS['gemma4-31b'];
    var b = m.baseline;
    var e = m.be;

    var cfg;
    if (activeAxis === 'vocabulary') {
      var vBase = b.omop_source.f1 - b.omop_cdm.f1;
      var vBest = e.omop_source.f1 - e.omop_cdm.f1;
      cfg = {
        title: 'Vocabulary Normalization: OMOP by Source vs. OMOP by Concept (' + m.label + ')',
        summary:
          'Baseline gap ' + fmtSigned3(vBase) + ' (' + fmt3(b.omop_source.f1) + ' vs. ' + fmt3(b.omop_cdm.f1) + ') &middot; ' +
          'Best-effort gap ' + fmtSigned3(vBest) + ' (' + fmt3(e.omop_source.f1) + ' vs. ' + fmt3(e.omop_cdm.f1) + ')',
        pair: [
          { label: 'OMOP by Concept · Baseline', val: b.omop_cdm.f1, ci: fmtCI(b.omop_cdm), cls: 'bar-fill-amber' },
          { label: 'OMOP by Source · Baseline', val: b.omop_source.f1, ci: fmtCI(b.omop_source), cls: '' },
          { label: 'OMOP by Concept · Best Effort', val: e.omop_cdm.f1, ci: fmtCI(e.omop_cdm), cls: 'bar-fill-amber' },
          { label: 'OMOP by Source · Best Effort', val: e.omop_source.f1, ci: fmtCI(e.omop_source), cls: 'bar-fill-green' }
        ],
        takeaway:
          'Second-largest controlled effect. Both paths query the exact same OMOP CDM PostgreSQL database, yet resolving ' +
          'standard concepts and expanding concept_ancestor descendants introduces systematic omission errors compared with ' +
          'matching preserved ICD source values directly.'
      };
    } else if (activeAxis === 'schema') {
      var sBase = b.raw.f1 - b.omop_source.f1;
      var sBest = e.raw.f1 - e.omop_source.f1;
      cfg = {
        title: 'Relational Schema: Raw EHR (SQL) vs. OMOP by Source (' + m.label + ')',
        summary:
          'Baseline delta (Raw - OMOP Src) ' + fmtSigned3(sBase) + ' (' + fmt3(b.raw.f1) + ' vs. ' + fmt3(b.omop_source.f1) + ') &middot; ' +
          'Best-effort delta ' + fmtSigned3(sBest) + ' (' + fmt3(e.raw.f1) + ' vs. ' + fmt3(e.omop_source.f1) + ')',
        pair: [
          { label: 'Raw EHR (SQL) · Baseline', val: b.raw.f1, ci: fmtCI(b.raw), cls: '' },
          { label: 'OMOP by Source · Baseline', val: b.omop_source.f1, ci: fmtCI(b.omop_source), cls: 'bar-fill-teal' },
          { label: 'OMOP by Source · Best Effort', val: e.omop_source.f1, ci: fmtCI(e.omop_source), cls: 'bar-fill-amber' },
          { label: 'Raw EHR (SQL) · Best Effort', val: e.raw.f1, ci: fmtCI(e.raw), cls: 'bar-fill-green' }
        ],
        takeaway:
          'Smallest controlled effect. Without aids, OMOP Source edges Raw EHR on Gemma 4 (31B) and gpt-oss 120B due to ' +
          'uniform table layouts; once clinical definitions and query aids are added, Raw EHR climbs ahead across all three models.'
      };
    } else {
      var igBase = m.interfaceGap.baseline;
      var igBest = m.interfaceGap.be;
      cfg = {
        title: 'Access Interface: SQL-on-FHIR vs. FHIR (REST) (' + m.label + ')',
        summary:
          'Baseline paired gap ' + fmtSigned3(igBase.gap) + ' [' + fmt3(igBase.lo) + ', ' + fmt3(igBase.hi) + '] &middot; ' +
          'Best-effort paired gap ' + fmtSigned3(igBest.gap) + ' [' + fmt3(igBest.lo) + ', ' + fmt3(igBest.hi) + ']',
        pair: [
          { label: 'FHIR (REST) · Baseline', val: b.fhir.f1, ci: fmtCI(b.fhir), cls: 'bar-fill-red' },
          { label: 'SQL-on-FHIR · Baseline', val: b.fhir_sql.f1, ci: fmtCI(b.fhir_sql), cls: '' },
          { label: 'FHIR (REST) · Best Effort', val: e.fhir.f1, ci: fmtCI(e.fhir), cls: 'bar-fill-amber' },
          { label: 'SQL-on-FHIR · Best Effort', val: e.fhir_sql.f1, ci: fmtCI(e.fhir_sql), cls: 'bar-fill-green' }
        ],
        takeaway:
          'Largest controlled effect in every replicated model. Exposing the exact same FHIR R4 resource data through a ' +
          'DuckDB SQL-on-FHIR relational view recovers +0.175 to +0.226 F1 at baseline and +0.310 to +0.388 F1 at best effort.'
      };
    }

    host.innerHTML =
      '<div class="provenance-note" style="margin:0 0 0.85rem;">' +
        '<strong>' + esc(cfg.title) + '</strong><br>' +
        cfg.summary +
      '</div>' +
      '<div class="bar-list">' +
        cfg.pair.map(function (p) {
          return (
            '<div class="bar-row">' +
              '<div class="bar-row-head">' +
                '<span class="bar-label">' + esc(p.label) + '</span>' +
                '<span class="bar-value">' + esc(p.ci) + '</span>' +
              '</div>' +
              '<div class="bar-track"><div class="bar-fill ' + p.cls + '" style="width:' + Math.max(2, p.val * 100) + '%"></div></div>' +
            '</div>'
          );
        }).join('') +
      '</div>' +
      '<p class="demo-caption" style="margin:0.65rem 0 0;">' + esc(cfg.takeaway) + '</p>';
  }

  function renderReplicationTable() {
    var host = $('#bhi-replication-host');
    if (!host) return;
    host.innerHTML =
      '<div class="demo-table-wrap">' +
        '<table class="demo-table">' +
          '<thead>' +
            '<tr>' +
              '<th>Model</th>' +
              '<th>Baseline FHIR REST (95% CI)</th>' +
              '<th>Baseline SQL-on-FHIR (95% CI)</th>' +
              '<th>Paired Gap: Base / Best Effort</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody>' +
            MODEL_ORDER.map(function (id) {
              var m = MODEL_RESULTS[id];
              var isSel = id === activeModelId;
              var rowStyle = isSel ? ' style="background:#f8fafc;"' : '';
              var igB = m.interfaceGap.baseline;
              var igE = m.interfaceGap.be;
              return (
                '<tr' + rowStyle + '>' +
                  '<td><strong>' + esc(m.label) + '</strong>' + (isSel ? ' <span class="demo-chip-soft">Active</span>' : '') + '</td>' +
                  '<td><span class="delta-neg">' + esc(fmtCI(m.baseline.fhir)) + '</span></td>' +
                  '<td><span class="delta-pos">' + esc(fmtCI(m.baseline.fhir_sql)) + '</span></td>' +
                  '<td>' +
                    'Base <strong>' + fmtSigned3(igB.gap) + '</strong> [' + fmt3(igB.lo) + ', ' + fmt3(igB.hi) + ']<br>' +
                    'Best <strong>' + fmtSigned3(igE.gap) + '</strong> [' + fmt3(igE.lo) + ', ' + fmt3(igE.hi) + ']' +
                  '</td>' +
                '</tr>'
              );
            }).join('') +
          '</tbody>' +
        '</table>' +
      '</div>' +
      '<p class="demo-caption" style="margin:0.65rem 0 0;">' +
        'At best effort, all three models share the exact same 5-standard ranking: Raw EHR &gt; OMOP Source &gt; SQL-on-FHIR &gt; OMOP Concept &gt; FHIR REST. ' +
        'Older and clinically fine-tuned models tested could not complete the cohort-retrieval task on any standard.' +
      '</p>';
  }

  function renderHeatmap() {
    var host = $('#bhi-heatmap-host');
    if (!host) return;
    var thead =
      '<tr>' +
        '<th>Uniform Configuration (Gemma 4 31B)</th>' +
        HEATMAP_COLS.map(function (c) { return '<th>' + esc(c.label) + '</th>'; }).join('') +
        '<th class="spread-col">Spread</th>' +
      '</tr>';

    var tbody = UNIFORM_CONFIG_ROWS.map(function (r) {
      return (
        '<tr>' +
          '<td><strong>' + esc(r.label) + '</strong></td>' +
          HEATMAP_COLS.map(function (c) {
            var v = r.vals[c.key];
            return '<td class="hm-cell ' + heatClass(v) + '">' + fmt3(v) + '</td>';
          }).join('') +
          '<td class="hm-cell spread-col">' + fmt3(r.spread) + '</td>' +
        '</tr>'
      );
    }).join('');

    var tfoot =
      '<tfoot>' +
        '<tr>' +
          '<td><strong>Max Uniform Gain vs. Baseline</strong></td>' +
          HEATMAP_COLS.map(function (c) {
            return '<td class="hm-cell"><span class="delta-pos">' + fmtSigned3(LARGEST_UNIFORM_GAINS[c.key]) + '</span></td>';
          }).join('') +
          '<td class="hm-cell spread-col">0.372 - 0.604</td>' +
        '</tr>' +
      '</tfoot>';

    host.innerHTML =
      '<table class="heatmap-table"><thead>' + thead + '</thead><tbody>' + tbody + '</tbody>' + tfoot + '</table>';
  }

  $$('[data-bhi-model]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeModelId = btn.getAttribute('data-bhi-model') || 'gemma4-31b';
      $$('[data-bhi-model]').forEach(function (x) {
        x.classList.toggle('is-active', x === btn);
      });
      renderStandardsBars();
      renderAxisDetail();
      renderReplicationTable();
    });
  });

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
     TAB 2: FAILURE ANATOMY, DIFFICULTY LEVELS (L1-L4) & CLINICAL DOMAINS
     ===================================================================== */
  function renderFailureShift() {
    var host = $('#bhi-fhir-shift');
    if (!host) return;

    var baseBlock =
      '<div class="demo-card" style="margin-bottom:0.75rem;">' +
        '<div class="query-pane-head"><strong>FHIR REST: Baseline (Schema Only, Gemma 4 31B, n = 771)</strong><span class="delta-pos">Fails honestly via refusal</span></div>' +
        '<div class="stacked-bar" style="margin-top:0.55rem;" role="img" aria-label="FHIR baseline failure breakdown: 72% safe refusals, 13% silent misses, 3.5% confident fabrication, 11.5% partial or exact">' +
          '<div class="stacked-seg stacked-seg-safe" style="width:72%">Safe Refusals 72%</div>' +
          '<div class="stacked-seg stacked-seg-incomplete" style="width:13%">Silent 13%</div>' +
          '<div class="stacked-seg stacked-seg-ok" style="width:11.5%">Partial 11.5%</div>' +
          '<div class="stacked-seg stacked-seg-fab" style="width:3.5%" title="Confident Fabrication 3.5%">3.5%</div>' +
        '</div>' +
        '<div class="tier-legend" style="margin:0.45rem 0 0;">' +
          '<span class="delta-neu">Safe Refusals: 72%</span>' +
          '<span class="delta-neu">Silent Misses: 13%</span>' +
          '<span class="delta-neg">Confident Fabrication: 3.5%</span>' +
          '<span class="delta-pos">Partial / Exact: 11.5%</span>' +
        '</div>' +
      '</div>';

    var bestBlock =
      '<div class="demo-card">' +
        '<div class="query-pane-head"><strong>FHIR REST: Per-Standard Best Effort (Assisted, Gemma 4 31B, n = 771)</strong><span class="delta-neg">Refusals convert into silent misses &amp; fabrications</span></div>' +
        '<div class="stacked-bar" style="margin-top:0.55rem;" role="img" aria-label="FHIR best effort failure breakdown: 41% safe refusals, 32% silent misses, 15% confident fabrication, 12% partial or exact">' +
          '<div class="stacked-seg stacked-seg-safe" style="width:41%">Safe Refusals 41%</div>' +
          '<div class="stacked-seg stacked-seg-incomplete" style="width:32%">Silent Miss 32%</div>' +
          '<div class="stacked-seg stacked-seg-fab" style="width:15%">Fabricated 15%</div>' +
          '<div class="stacked-seg stacked-seg-ok" style="width:12%">Partial/Exact 12%</div>' +
        '</div>' +
        '<div class="tier-legend" style="margin:0.45rem 0 0;">' +
          '<span class="delta-neu">Safe Refusals: 41% (-31 pts)</span>' +
          '<span class="delta-neg">Silent Misses: 32% (+19 pts)</span>' +
          '<span class="delta-neg">Confident Fabrication: 15% (+11.5 pts)</span>' +
          '<span class="delta-neg">Committed &amp; Wrong: 47%</span>' +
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

  function renderBreakdownExplorer() {
    var host = $('#bhi-breakdown-host');
    if (!host) return;

    var isDiff = activeBreakdown === 'difficulty';
    var rows = isDiff ? DIFFICULTY_ROWS : DOMAIN_ROWS;
    var firstColTitle = isDiff ? 'Difficulty Level (Gemma 4 31B Best Effort)' : 'Clinical Domain (3 Models Pooled Best Effort)';
    var countColTitle = isDiff ? 'n (Qs)' : 'n (Obs.)';

    var thead =
      '<tr>' +
        '<th>' + esc(firstColTitle) + '</th>' +
        '<th>' + esc(countColTitle) + '</th>' +
        HEATMAP_COLS.map(function (c) { return '<th>' + esc(c.label) + '</th>'; }).join('') +
        '<th class="spread-col">Spread</th>' +
        '<th>Leader</th>' +
      '</tr>';

    var tbody = rows.map(function (r) {
      var allVals = HEATMAP_COLS.map(function (c) { return r.vals[c.key]; });
      var sp = Math.max.apply(null, allVals) - Math.min.apply(null, allVals);
      var leader = bestStandardName(r.vals);
      return (
        '<tr>' +
          '<td><strong>' + esc(r.label) + '</strong><div class="demo-caption" style="margin:0.15rem 0 0;">' + esc(r.note) + '</div></td>' +
          '<td class="hm-cell">' + r.count + '</td>' +
          HEATMAP_COLS.map(function (c) {
            var v = r.vals[c.key];
            return '<td class="hm-cell ' + heatClass(v) + '">' + fmt3(v) + '</td>';
          }).join('') +
          '<td class="hm-cell spread-col">' + fmt3(sp) + '</td>' +
          '<td class="hm-cell"><span class="tier-pill">' + esc(leader) + '</span></td>' +
        '</tr>'
      );
    }).join('');

    var highlightBars;
    if (isDiff) {
      highlightBars =
        '<div class="demo-card" style="margin-top:1rem;">' +
          '<h3>FHIR REST Collapse vs. Raw EHR Stability (Levels 1 to 3)</h3>' +
          '<div class="bar-list">' +
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">Level 1 (Single-Criterion Selection, n = 15) · FHIR REST</span><span class="bar-value">0.830</span></div>' +
              '<div class="bar-track"><div class="bar-fill bar-fill-green" style="width:83%"></div></div>' +
            '</div>' +
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">Level 2 (Multi-Domain / Parameterized, n = 310) · FHIR REST</span><span class="bar-value">0.263</span></div>' +
              '<div class="bar-track"><div class="bar-fill bar-fill-amber" style="width:26.3%"></div></div>' +
            '</div>' +
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">Level 3 (Time-Windowed / Multi-Criteria, n = 318) · FHIR REST</span><span class="bar-value">0.002</span></div>' +
              '<div class="bar-track"><div class="bar-fill bar-fill-red" style="width:2%"></div></div>' +
            '</div>' +
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">Levels 1 to 3 Range · Raw EHR (SQL)</span><span class="bar-value">0.642 - 0.764</span></div>' +
              '<div class="bar-track"><div class="bar-fill" style="width:70%"></div></div>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else {
      highlightBars =
        '<div class="demo-card" style="margin-top:1rem;">' +
          '<h3>Domain-Level Interface Gap (SQL-on-FHIR vs. FHIR REST, 3 Models Pooled)</h3>' +
          '<div class="bar-list">' +
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">Admission (n = 6): SQL-on-FHIR 0.999 vs. FHIR REST 0.167</span><span class="bar-value">+0.833</span></div>' +
              '<div class="bar-track"><div class="bar-fill bar-fill-green" style="width:83.3%"></div></div>' +
            '</div>' +
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">Condition (n = 597): SQL-on-FHIR 0.534 vs. FHIR REST 0.147</span><span class="bar-value">+0.388</span></div>' +
              '<div class="bar-track"><div class="bar-fill" style="width:53.4%"></div></div>' +
            '</div>' +
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">Lab (n = 858): SQL-on-FHIR 0.389 vs. FHIR REST 0.010</span><span class="bar-value">+0.379</span></div>' +
              '<div class="bar-track"><div class="bar-fill bar-fill-teal" style="width:38.9%"></div></div>' +
            '</div>' +
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">Procedure (n = 387): SQL-on-FHIR 0.460 vs. FHIR REST 0.139</span><span class="bar-value">+0.321</span></div>' +
              '<div class="bar-track"><div class="bar-fill bar-fill-amber" style="width:46%"></div></div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    host.innerHTML =
      '<div class="demo-table-wrap">' +
        '<table class="heatmap-table"><thead>' + thead + '</thead><tbody>' + tbody + '</tbody></table>' +
      '</div>' +
      highlightBars;
  }

  function renderRecoveryCard() {
    var recHost = $('#bhi-recovery-host');
    if (!recHost) return;
    recHost.innerHTML =
      '<div class="bar-list">' +
        '<div class="bar-row">' +
          '<div class="bar-row-head"><span class="bar-label">Committed Query Code Precision (3 Models)</span><span class="bar-value">0.70 - 0.93</span></div>' +
          '<div class="bar-track"><div class="bar-fill bar-fill-green" style="width:82%"></div></div>' +
          '<div class="demo-caption" style="margin:0;">Agents select valid clinical codes, but far too few of them.</div>' +
        '</div>' +
        '<div class="bar-row">' +
          '<div class="bar-row-head"><span class="bar-label">Committed Query Code Recall (3 Models)</span><span class="bar-value">0.20 - 0.56</span></div>' +
          '<div class="bar-track"><div class="bar-fill bar-fill-amber" style="width:38%"></div></div>' +
          '<div class="demo-caption" style="margin:0;">73% to 87% of raw SQL queries match disease text in description strings instead of listing codes.</div>' +
        '</div>' +
        '<div class="bar-row">' +
          '<div class="bar-row-head"><span class="bar-label">Short Clinical Definition Aid (Raw EHR SQL)</span><span class="bar-value">+0.208 F1 (45% gap closed)</span></div>' +
          '<div class="bar-track"><div class="bar-fill bar-fill-teal" style="width:62%"></div></div>' +
          '<div class="demo-caption" style="margin:0;">Largest single uniform gain came from clinical knowledge, closing 45% of the distance to the oracle codes-provided bound.</div>' +
        '</div>' +
      '</div>';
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

  $$('[data-bhi-breakdown]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeBreakdown = btn.getAttribute('data-bhi-breakdown') || 'difficulty';
      $$('[data-bhi-breakdown]').forEach(function (x) {
        x.classList.toggle('is-active', x === btn);
      });
      renderBreakdownExplorer();
    });
  });

  /* =====================================================================
     TAB 3: TABLE II CROSS-STANDARD QUERY INSPECTOR (4 ARCHETYPES x 5 STDS)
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
          std: '2. OMOP by Source (SQL)',
          badge: 'Highest baseline (0.487 F1)',
          code:
            'SELECT DISTINCT co.person_id\n' +
            'FROM condition_occurrence co\n' +
            'WHERE co.condition_source_value IN (\'99591\', \'99592\', \'78552\', \'A419\', ...);',
          note: 'Queries the uniform OMOP condition_occurrence table directly on preserved ICD source codes, avoiding concept_ancestor omission.'
        },
        {
          std: '3. OMOP by Concept (SQL)',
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
          std: '4. SQL-on-FHIR (Relational View)',
          badge: 'Competitive relational access',
          code:
            'SELECT DISTINCT patient_id\n' +
            'FROM condition_view\n' +
            'WHERE code_system IN (\'icd9cm\', \'icd10cm\')\n' +
            '  AND code IN (\'99591\', \'99592\', \'78552\', \'A419\', ...);',
          note: 'Flattens FHIR Condition resources into a DuckDB SQL view via ViewDefinition/FHIRPath, removing bundle pagination overhead completely.'
        },
        {
          std: '5. FHIR R4 REST (Paginated Search)',
          badge: 'Leads at L1 (0.830 F1)',
          code:
            'GET /Condition?code=99591,99592,78552,A419&_count=100\n' +
            '# Follow Bundle.link[relation="next"] until exhausted:\n' +
            '# Extract entry[].resource.subject.reference -> Patient IDs',
          note: 'Single-criterion selection is the one difficulty level where FHIR REST leads all settings (0.830 F1) before multi-page assembly fails at L2/L3.'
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
          badge: 'Stable (0.642 - 0.764 F1)',
          code:
            'SELECT DISTINCT le.subject_id\n' +
            'FROM labevents le\n' +
            'JOIN d_labitems dl ON le.itemid = dl.itemid\n' +
            'WHERE dl.itemid IN (50912, 52546)\n' +
            '  AND le.valuenum >= 2.0;',
          note: 'Needs complete serum/blood creatinine itemid coverage (avoiding urine creatinine itemids that distort precision).'
        },
        {
          std: '2. OMOP by Source (SQL)',
          badge: 'Direct lab source code',
          code:
            'SELECT DISTINCT m.person_id\n' +
            'FROM measurement m\n' +
            'WHERE m.measurement_source_value IN (\'50912\', \'52546\')\n' +
            '  AND m.value_as_number >= 2.0;',
          note: 'Filters OMOP measurement rows on preserved MIMIC itemid source values without requiring LOINC hierarchy traversal.'
        },
        {
          std: '3. OMOP by Concept (SQL)',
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
          std: '4. SQL-on-FHIR (Relational View)',
          badge: 'Single SQL filter',
          code:
            'SELECT DISTINCT patient_id\n' +
            'FROM observation_lab_view\n' +
            'WHERE code IN (\'50912\', \'52546\')\n' +
            '  AND value_quantity >= 2.0;',
          note: 'Numeric predicate pushdown executes in one relational scan without transferring hundreds of thousands of Observation JSON entries.'
        },
        {
          std: '5. FHIR R4 REST (Paginated Search)',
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
          std: '2. OMOP by Source (SQL)',
          badge: 'Visit + source code join',
          code:
            'SELECT v.person_id, m.measurement_source_value\n' +
            'FROM visit_occurrence v\n' +
            'JOIN measurement m\n' +
            '  ON v.visit_occurrence_id = m.visit_occurrence_id\n' +
            'WHERE m.measurement_datetime BETWEEN v.visit_start_datetime\n' +
            '  AND v.visit_start_datetime + INTERVAL \'24 hours\';',
          note: 'Returns preserved source lab codes within the exact 24-hour visit window without standard-concept remapping ambiguity.'
        },
        {
          std: '3. OMOP by Concept (SQL)',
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
          std: '4. SQL-on-FHIR (Relational View)',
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
          std: '5. FHIR R4 REST (Paginated Search)',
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
          std: '2. OMOP by Source (SQL)',
          badge: 'Direct ICD INTERSECT',
          code:
            'SELECT DISTINCT person_id FROM condition_occurrence\n' +
            'WHERE condition_source_value IN (\'99591\', \'99592\', \'A419\', ...)\n' +
            'INTERSECT\n' +
            'SELECT DISTINCT person_id FROM condition_occurrence\n' +
            'WHERE condition_source_value IN (\'5845\', \'5849\', \'N170\', \'N179\', ...);',
          note: 'Clean two-branch INTERSECT over condition_source_value avoids compounding vocabulary-hierarchy misses across criteria.'
        },
        {
          std: '3. OMOP by Concept (SQL)',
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
          std: '4. SQL-on-FHIR (Relational View)',
          badge: 'Single relational intersection',
          code:
            'SELECT patient_id FROM condition_view WHERE code IN (...sepsis...)\n' +
            'INTERSECT\n' +
            'SELECT patient_id FROM condition_view WHERE code IN (...aki...);',
          note: 'Standard SQL set operations work cleanly on flattened FHIR condition views with zero client pagination.'
        },
        {
          std: '5. FHIR R4 REST (Paginated Search)',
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

  function copyTextToClipboard(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        onDone(true);
      }, function () {
        fallbackCopy(text, onDone);
      });
      return;
    }
    fallbackCopy(text, onDone);
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    onDone(ok);
  }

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

    gridHost.innerHTML = cur.panes.map(function (p, idx) {
      return (
        '<div class="query-pane">' +
          '<div class="query-pane-head">' +
            '<h4>' + esc(p.std) + '</h4>' +
            '<div class="query-pane-actions">' +
              '<span class="tier-pill">' + esc(p.badge) + '</span>' +
              '<button type="button" class="copy-query-btn" data-copy-pane="' + idx + '" aria-label="Copy query for ' + esc(p.std) + '">Copy Query</button>' +
            '</div>' +
          '</div>' +
          '<pre class="code-block-light"><code>' + esc(p.code) + '</code></pre>' +
          '<p class="query-pane-note">' + esc(p.note) + '</p>' +
        '</div>'
      );
    }).join('');

    $$('[data-copy-pane]', gridHost).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-copy-pane'), 10);
        var pane = cur.panes[idx];
        if (!pane) return;
        copyTextToClipboard(pane.code, function (ok) {
          btn.classList.add('is-copied');
          btn.textContent = ok ? 'Copied' : 'Ready';
          showToast(ok ? ('Copied query: ' + pane.std) : 'Query ready to copy');
          setTimeout(function () {
            btn.classList.remove('is-copied');
            btn.textContent = 'Copy Query';
          }, 1800);
        });
      });
    });
  }

  /* Initial render */
  renderStandardsBars();
  renderAxisDetail();
  renderReplicationTable();
  renderHeatmap();
  renderFailureShift();
  renderBreakdownExplorer();
  renderRecoveryCard();
  renderQueryTranslator();
})();
