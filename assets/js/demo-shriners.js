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
     TOP-LEVEL 2-TAB SWITCHER (dqd | concordance)
     ===================================================================== */
  function activateShrinersTab(tabKey) {
    $$('[data-shriners-tab]').forEach(function (btn) {
      var active = btn.getAttribute('data-shriners-tab') === tabKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    var dqdPanel = $('#panel-dqd');
    var concPanel = $('#panel-concordance');
    if (dqdPanel) dqdPanel.classList.toggle('is-active', tabKey === 'dqd');
    if (concPanel) concPanel.classList.toggle('is-active', tabKey === 'concordance');
  }

  $$('[data-shriners-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateShrinersTab(btn.getAttribute('data-shriners-tab') || 'dqd');
    });
  });

  /* =====================================================================
     TAB 1: IEEE BHI 2024 TABLE II, TABLE III, FIG. 4 & BHI 2025 TABLE I
     All numbers strictly verified from published IEEE BHI 2024 & 2025 tables.
     ===================================================================== */
  var DQD_TABLE3 = [
    { name: 'cdmDatatype', cat: 'Conformance', oursTests: 129, oursPct: 80.6, ehdenTotal: 1147, ehdenMean: 76, ehdenPct: 99.7 },
    { name: 'cdmField', cat: 'Conformance', oursTests: 270, oursPct: 70.4, ehdenTotal: 4341, ehdenMean: 289, ehdenPct: 97.1 },
    { name: 'cdmTable', cat: 'Conformance', oursTests: 22, oursPct: 86.4, ehdenTotal: null, ehdenMean: null, ehdenPct: null },
    { name: 'fkClass', cat: 'Conformance', oursTests: 2, oursPct: 100.0, ehdenTotal: 12, ehdenMean: 0, ehdenPct: 66.7 },
    { name: 'fkDomain', cat: 'Conformance', oursTests: 27, oursPct: 48.1, ehdenTotal: 332, ehdenMean: 22, ehdenPct: 70.8 },
    { name: 'isForeignKey', cat: 'Conformance', oursTests: 88, oursPct: 73.9, ehdenTotal: 1116, ehdenMean: 74, ehdenPct: 77.2 },
    { name: 'isPrimaryKey', cat: 'Conformance', oursTests: 16, oursPct: 93.8, ehdenTotal: 162, ehdenMean: 10, ehdenPct: 98.1 },
    { name: 'isRequired', cat: 'Conformance', oursTests: 82, oursPct: 75.6, ehdenTotal: 768, ehdenMean: 51, ehdenPct: 96.4 },
    { name: 'isStandardValidConcept', cat: 'Conformance', oursTests: 35, oursPct: 71.4, ehdenTotal: 407, ehdenMean: 27, ehdenPct: 84.5 },
    { name: 'measureConditionEraCompleteness', cat: 'Completeness', oursTests: 1, oursPct: 0.0, ehdenTotal: null, ehdenMean: null, ehdenPct: null },
    { name: 'measurePersonCompleteness', cat: 'Completeness', oursTests: 14, oursPct: 71.4, ehdenTotal: 216, ehdenMean: 14, ehdenPct: 81.5 },
    { name: 'measureValueCompleteness', cat: 'Completeness', oursTests: 200, oursPct: 90.0, ehdenTotal: 2313, ehdenMean: 154, ehdenPct: 97.0 },
    { name: 'plausibleDuringLife', cat: 'Plausibility', oursTests: 14, oursPct: 85.7, ehdenTotal: 207, ehdenMean: 13, ehdenPct: 70.5 },
    { name: 'plausibleGender', cat: 'Plausibility', oursTests: 287, oursPct: 95.8, ehdenTotal: 1228, ehdenMean: 81, ehdenPct: 82.8 },
    { name: 'plausibleTemporalAfter', cat: 'Plausibility', oursTests: 7, oursPct: 100.0, ehdenTotal: 334, ehdenMean: 22, ehdenPct: 79.3 },
    { name: 'plausibleValueHigh', cat: 'Plausibility', oursTests: 27, oursPct: 100.0, ehdenTotal: 406, ehdenMean: 27, ehdenPct: 91.6 },
    { name: 'plausibleValueLow', cat: 'Plausibility', oursTests: 33, oursPct: 97.0, ehdenTotal: 435, ehdenMean: 29, ehdenPct: 88.0 },
    { name: 'sourceConceptRecordCompleteness', cat: 'Completeness', oursTests: 12, oursPct: 91.7, ehdenTotal: 141, ehdenMean: 9, ehdenPct: 90.8 },
    { name: 'sourceValueCompleteness', cat: 'Completeness', oursTests: 18, oursPct: 100.0, ehdenTotal: 254, ehdenMean: 16, ehdenPct: 93.3 },
    { name: 'standardConceptRecordCompleteness', cat: 'Completeness', oursTests: 34, oursPct: 94.1, ehdenTotal: 381, ehdenMean: 25, ehdenPct: 85.8 },
    { name: 'withinVisitDates', cat: 'Conformance', oursTests: 7, oursPct: 57.1, ehdenTotal: null, ehdenMean: null, ehdenPct: null }
  ];

  var DQD_TABLE2 = [
    { cat: 'Plausibility', verPass: 78, verFail: 3, verPct: 96.3, valPass: 275, valFail: 12, valPct: 95.8, totPass: 353, totFail: 15, removed: 256, total: 624, totPct: 95.9 },
    { cat: 'Completeness', verPass: 241, verFail: 23, verPct: 91.3, valPass: 10, valFail: 5, valPct: 66.7, totPass: 251, totFail: 28, removed: 85, total: 364, totPct: 90.0 },
    { cat: 'Conformance', verPass: 437, verFail: 159, verPct: 73.3, valPass: 62, valFail: 20, valPct: 75.6, totPass: 499, totFail: 179, removed: 60, total: 738, totPct: 73.6 },
    { cat: 'Total (Active: 1,325)', verPass: 756, verFail: 185, verPct: 80.3, valPass: 347, valFail: 37, valPct: 90.4, totPass: 1103, totFail: 222, removed: 401, total: 1726, totPct: 83.2 }
  ];

  var AUDITED_TABLES = [
    { table: 'OBSERVATION', rowsM: 754.5, label: '754.5M rows', detail: '754,545,174 rows checked (isForeignKey, isRequired, measureValueCompleteness)' },
    { table: 'MEASUREMENT', rowsM: 82.7, label: '82.7M rows', detail: '82,657,807 rows checked (cdmDatatype, fkDomain on MEASUREMENT_CONCEPT_ID)' },
    { table: 'PROCEDURE_OCCURRENCE', rowsM: 18.0, label: '18.0M rows', detail: 'Quantity plausibility and standard procedure mapping checks' },
    { table: 'DRUG_EXPOSURE', rowsM: 13.8, label: '13.8M rows', detail: 'Drug Type Concept ID and Route Concept ID conformance checks' },
    { table: 'VISIT_OCCURRENCE', rowsM: 9.4, label: '9.4M rows', detail: 'Visit Concept ID null checks and visit temporal window validation' },
    { table: 'PERSON', rowsM: 4.1, label: '4.1M rows', detail: 'Race/ethnicity concept IDs and cross-table person completeness' },
    { table: 'DEVICE_EXPOSURE', rowsM: 3.9, label: '3.9M rows', detail: 'Device Type Concept ID and device start-date completeness checks' }
  ];

  var activeDqdCat = 'all';
  var activeDqdSort = 'gap';

  function formatPct(v) {
    if (v === null || v === undefined) return 'N/A';
    return v % 1 === 0 ? v.toFixed(0) + '%' : v.toFixed(1) + '%';
  }

  function renderDqdTable() {
    var tbody = $('#dqd-table-body');
    var tfoot = $('#dqd-table-foot');
    var summary = $('#dqd-table-summary');
    if (!tbody) return;

    var rows = DQD_TABLE3.filter(function (r) {
      return activeDqdCat === 'all' || r.cat === activeDqdCat;
    }).map(function (r) {
      var delta = r.ehdenPct === null ? null : (r.oursPct - r.ehdenPct);
      return {
        name: r.name,
        cat: r.cat,
        oursTests: r.oursTests,
        oursPct: r.oursPct,
        ehdenTotal: r.ehdenTotal,
        ehdenMean: r.ehdenMean,
        ehdenPct: r.ehdenPct,
        delta: delta
      };
    });

    rows.sort(function (a, b) {
      if (activeDqdSort === 'gap') {
        var ad = a.delta === null ? -999 : Math.abs(a.delta);
        var bd = b.delta === null ? -999 : Math.abs(b.delta);
        if (bd !== ad) return bd - ad;
        return a.oursPct - b.oursPct;
      }
      if (activeDqdSort === 'lowest') {
        if (a.oursPct !== b.oursPct) return a.oursPct - b.oursPct;
        return b.oursTests - a.oursTests;
      }
      if (activeDqdSort === 'checks') {
        if (b.oursTests !== a.oursTests) return b.oursTests - a.oursTests;
        return a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });

    var aboveCount = 0;
    var belowCount = 0;
    var sumTests = 0;
    rows.forEach(function (r) {
      sumTests += r.oursTests;
      if (r.delta !== null) {
        if (r.delta >= 10) aboveCount += 1;
        if (r.delta <= -10) belowCount += 1;
      }
    });

    if (summary) {
      summary.innerHTML =
        '<p class="demo-caption" style="margin-bottom:0.65rem;">Showing <strong>' + rows.length + '</strong> check types (' + sumTests.toLocaleString() + ' Shriners checks) &middot; ' +
        '<span class="delta-pos">&ge; +10% vs. EHDEN: ' + aboveCount + '</span> ' +
        '<span class="delta-neg">&le; -10% vs. EHDEN: ' + belowCount + '</span></p>';
    }

    tbody.innerHTML = rows.map(function (r) {
      var deltaHtml = '<span class="delta-neu">N/A</span>';
      if (r.delta !== null) {
        var cls = r.delta >= 10 ? 'delta-pos' : (r.delta <= -10 ? 'delta-neg' : 'delta-neu');
        var sign = r.delta > 0 ? '+' : '';
        deltaHtml = '<span class="' + cls + '">' + sign + r.delta.toFixed(1) + '%</span>';
      }
      var ehdenCountStr = r.ehdenTotal === null ? 'N/A' : (r.ehdenTotal.toLocaleString() + ' (' + r.ehdenMean + ')');
      return (
        '<tr>' +
          '<td><code>' + esc(r.name) + '</code></td>' +
          '<td>' + esc(r.cat) + '</td>' +
          '<td class="num">' + r.oursTests.toLocaleString() + '</td>' +
          '<td class="num"><strong>' + formatPct(r.oursPct) + '</strong></td>' +
          '<td class="num">' + ehdenCountStr + '</td>' +
          '<td class="num">' + formatPct(r.ehdenPct) + '</td>' +
          '<td class="num">' + deltaHtml + '</td>' +
        '</tr>'
      );
    }).join('');

    if (tfoot) {
      var footStyle = 'background:#f8fafc;border-top:1px solid #cbd5e1;padding:0.58rem 0.75rem;';
      if (activeDqdCat === 'all') {
        tfoot.innerHTML =
          '<tr>' +
            '<td style="' + footStyle + '"><strong>Total (IEEE BHI 2024 Table III)</strong></td>' +
            '<td style="' + footStyle + '">All 3</td>' +
            '<td class="num" style="' + footStyle + '"><strong>1,325</strong></td>' +
            '<td class="num" style="' + footStyle + '"><strong>83.2%</strong></td>' +
            '<td class="num" style="' + footStyle + '"><strong>14,200 (939)</strong></td>' +
            '<td class="num" style="' + footStyle + '"><strong>92.8% &plusmn; 6.3%</strong></td>' +
            '<td class="num" style="' + footStyle + '"><span class="delta-neu">-9.6%</span></td>' +
          '</tr>';
      } else {
        var tab2Match = DQD_TABLE2.filter(function (x) { return x.cat === activeDqdCat; })[0];
        var passStr = tab2Match ? tab2Match.totPct.toFixed(1) + '%' : '';
        tfoot.innerHTML =
          '<tr>' +
            '<td style="' + footStyle + '"><strong>' + esc(activeDqdCat) + ' Subtotal (Table II)</strong></td>' +
            '<td style="' + footStyle + '">' + esc(activeDqdCat) + '</td>' +
            '<td class="num" style="' + footStyle + '"><strong>' + sumTests.toLocaleString() + '</strong></td>' +
            '<td class="num" style="' + footStyle + '"><strong>' + passStr + '</strong></td>' +
            '<td colspan="3" style="' + footStyle + '">Active checks only (removed checks excluded per Table II)</td>' +
          '</tr>';
      }
    }
  }

  function renderDqdSummaryCards() {
    var t2Host = $('#dqd-table2-host');
    if (t2Host) {
      t2Host.innerHTML =
        '<div class="bar-list">' +
        DQD_TABLE2.map(function (r) {
          var isTotal = r.cat.indexOf('Total') === 0;
          var fillCls = r.totPct >= 90 ? 'bar-fill-green' : (r.totPct < 80 ? 'bar-fill-amber' : '');
          return (
            '<div class="bar-row">' +
              '<div class="bar-row-head">' +
                '<span class="bar-label">' + (isTotal ? '<strong>' + esc(r.cat) + '</strong>' : esc(r.cat)) + '</span>' +
                '<span class="bar-value">' + r.totPct.toFixed(1) + '%</span>' +
              '</div>' +
              '<div class="bar-track"><div class="bar-fill ' + fillCls + '" style="width:' + r.totPct + '%"></div></div>' +
              '<div class="demo-caption" style="margin:0;">Verification: ' + r.verPct.toFixed(1) + '% (' + r.verPass + '/' + (r.verPass + r.verFail) + ') &middot; ' +
                'Validation: ' + r.valPct.toFixed(1) + '% (' + r.valPass + '/' + (r.valPass + r.valFail) + ') &middot; ' +
                'Removed: ' + r.removed + ' of ' + r.total + '</div>' +
            '</div>'
          );
        }).join('') +
        '</div>';
    }

    var deltaHost = $('#dqd-v54-delta-host');
    if (deltaHost) {
      deltaHost.innerHTML =
        '<div class="provenance-note" style="margin-top:1rem;">' +
          '<strong>IEEE BHI 2025 OMOP v5.4 Modernization (Microsoft Fabric, 1,798 Python-Ported Checks):</strong>' +
          '<div class="bar-list" style="margin-top:0.55rem;">' +
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">Overall Pass Rate (Legacy &rarr; OMOP v5.4)</span><span class="bar-value">84.78% &rarr; 88.88% (+4.10 pts)</span></div>' +
              '<div class="bar-track"><div class="bar-fill bar-fill-green" style="width:88.88%"></div></div>' +
            '</div>' +
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label">Conformance Pass Rate (Legacy &rarr; OMOP v5.4)</span><span class="bar-value">80.73% &rarr; 88.09% (+7.36 pts)</span></div>' +
              '<div class="bar-track"><div class="bar-fill bar-fill-teal" style="width:88.09%"></div></div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    var scaleHost = $('#dqd-scale-host');
    if (scaleHost) {
      var maxLog = Math.log10(754.5 + 1);
      scaleHost.innerHTML =
        '<div class="bar-list">' +
        AUDITED_TABLES.map(function (t) {
          var w = Math.max(12, Math.round((Math.log10(t.rowsM + 1) / maxLog) * 100));
          return (
            '<div class="bar-row">' +
              '<div class="bar-row-head"><span class="bar-label"><code>' + esc(t.table) + '</code></span><span class="bar-value">' + esc(t.label) + '</span></div>' +
              '<div class="bar-track"><div class="bar-fill" style="width:' + w + '%"></div></div>' +
              '<div class="demo-caption" style="margin:0;">' + esc(t.detail) + '</div>' +
            '</div>'
          );
        }).join('') +
        '</div>';
    }

    var metricHost = $('#dqd-metric-overlap-host');
    if (metricHost) {
      metricHost.innerHTML =
        '<div class="provenance-note" style="margin-top:1rem;">' +
          '<strong>METRIC Timeliness Audit: ICD-9 vs. ICD-10 OMOP Concept Overlap (BHI 2025 Table I)</strong>' +
          '<p class="demo-caption" style="margin:0.3rem 0 0.55rem;">' +
            'Across 220,208 unique mapped concepts, only half of ICD-9 concepts share a mapping with ICD-10 (7,125 shared vs. 7,754 ICD-9 only), ' +
            'creating vocabulary drift risk across the 2015 coding transition.' +
          '</p>' +
          '<div class="stacked-bar" role="img" aria-label="ICD-9 and ICD-10 OMOP concept overlap: 7,125 both, 7,754 ICD-9 only, 205,329 ICD-10 only">' +
            '<div class="stacked-seg stacked-seg-ok" style="width:12%" title="Both ICD-9 and ICD-10: 7,125 (3.2%)">7,125</div>' +
            '<div class="stacked-seg stacked-seg-incomplete" style="width:13%" title="ICD-9 Only: 7,754 (3.5%)">7,754</div>' +
            '<div class="stacked-seg stacked-seg-safe" style="width:75%" title="ICD-10 Only: 205,329 (93.2%)">205,329 ICD-10 Only</div>' +
          '</div>' +
          '<div class="tier-legend" style="margin:0.45rem 0 0;">' +
            '<span class="delta-pos">Both ICD-9 &amp; ICD-10: 7,125 (3.2%)</span>' +
            '<span class="delta-neg">ICD-9 Only: 7,754 (3.5%)</span>' +
            '<span class="delta-neu">ICD-10 Only: 205,329 (93.2%)</span>' +
          '</div>' +
        '</div>';
    }
  }

  $$('[data-dqd-cat]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeDqdCat = btn.getAttribute('data-dqd-cat') || 'all';
      $$('[data-dqd-cat]').forEach(function (x) {
        x.classList.toggle('is-active', x === btn);
      });
      renderDqdTable();
    });
  });

  $$('[data-dqd-sort]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeDqdSort = btn.getAttribute('data-dqd-sort') || 'gap';
      $$('[data-dqd-sort]').forEach(function (x) {
        x.classList.toggle('is-active', x === btn);
      });
      renderDqdTable();
    });
  });

  /* =====================================================================
     TAB 2: aim2_compare CLIENT-SIDE PORT (EXACT schemas.py ENUMS)
     100% Synthetic Synthea pediatric spine & CFM cases. Zero patient PHI.
     ===================================================================== */
  var RELATION_TIERS = [
    { id: 0, code: 'EXACT', label: '0: exact match' },
    { id: 1, code: 'SAME_STANDARD', label: '1: maps to same standard' },
    { id: 2, code: 'HIERARCHY_NEAR', label: '2: near parent/child' },
    { id: 3, code: 'HIERARCHY_FAR', label: '3: far ancestor/descendant' },
    { id: 4, code: 'DIRECTLY_RELATED', label: '4: directly related' },
    { id: 5, code: 'TWO_HOP_NEIGHBOR', label: '5: shared neighbor' },
    { id: 6, code: 'UNRELATED', label: '6: unrelated' }
  ];

  var ANNOTATION_CATEGORIES = [
    'CONSISTENT',
    'MISSING_IN_EHR',
    'MISSING_IN_NOTE',
    'VALUE_MISMATCH',
    'TEMPORAL_MISMATCH',
    'GRANULARITY_DIFFERENCE',
    'NEGATED_IN_NOTE',
    'HISTORICAL_VS_ACTIVE',
    'HYPOTHETICAL_OR_FAMILY',
    'NLP_FALSE_POSITIVE',
    'COHORT_INCL_CONFIRMED',
    'COHORT_INCL_FALSE_POSITIVE',
    'COHORT_EXCL_VIOLATION_CONFIRMED',
    'COHORT_EXCL_FALSE_POSITIVE',
    'OTHER'
  ];

  var SYNTH_CASES = [
    {
      id: 'SYN-AIS-101',
      label: 'Synthea AIS-101 (Missing Measurement)',
      cohortName: 'Adolescent Idiopathic Scoliosis (AIS) Surgical Candidate Cohort',
      cohortDesc: 'Inclusion: AIS diagnosis + Thoracic Cobb angle >= 45 deg. Exclusion: Prior posterior spinal instrumentation.',
      verdict: 'VIOLATION',
      verdictDetail: 'Structured-only cohort query misses the patient because Cobb angle 48 deg is only in the note.',
      inclusions: [
        { name: 'Adolescent idiopathic scoliosis (SNOMED 298382003 + descendants)', status: 'MET', structuredHits: 1, noteHits: 1 },
        { name: 'Thoracic Cobb angle >= 45 degrees', status: 'NOT_MET', structuredHits: 0, noteHits: 1 }
      ],
      exclusions: [
        { name: 'Prior posterior spinal instrumentation', status: 'NOT_MET', structuredHits: 0, noteHits: 0 }
      ],
      noteMeta: 'Synthetic Pediatric Orthopedics Progress Note (Synthea Patient SYN-AIS-101, Age 14) · note_id=SYN_N_101',
      noteText:
        'Pediatric Spine Clinic Follow-Up (100% Synthetic Synthea Record SYN-AIS-101, Age 14):\n' +
        'Patient presents for 6-month evaluation of adolescent idiopathic scoliosis. Standing PA spine radiograph today shows ' +
        'a right thoracic curve with Cobb angle 48 degrees (T5-T12), progressed from 39 degrees one year ago. ' +
        'Patient continues TLSO brace therapy 16 hrs/day and takes ibuprofen 400 mg PRN for mild paraspinal soreness. ' +
        'No prior spinal instrumentation. Discussed surgical fusion planning with family.',
      spans: [
        { idx: 0, text: 'adolescent idiopathic scoliosis', concept_id: 4100857, concept_name: 'Adolescent idiopathic scoliosis', domain_id: 'Condition', cohortBadge: 'INCL' },
        { idx: 1, text: 'Cobb angle 48 degrees (T5-T12)', concept_id: 40481919, concept_name: 'Cobb angle measurement', domain_id: 'Measurement', cohortBadge: 'INCL' },
        { idx: 2, text: 'TLSO brace therapy', concept_id: 4168452, concept_name: 'Thoracolumbosacral orthosis', domain_id: 'Device', cohortBadge: null },
        { idx: 3, text: 'ibuprofen 400 mg PRN', concept_id: 1177480, concept_name: 'Ibuprofen', domain_id: 'Drug', cohortBadge: null }
      ],
      structured: [
        { idx: 0, table: 'CONDITION_OCCURRENCE', row_id: 'C-101-1', concept_id: 4100857, concept_name: 'Adolescent idiopathic scoliosis', domain_id: 'Condition', source_value: 'ICD10CM:M41.124', start_date: '2026-02-10', cohortBadge: 'INCL' },
        { idx: 1, table: 'DEVICE_EXPOSURE', row_id: 'D-101-1', concept_id: 4168452, concept_name: 'Thoracolumbosacral orthosis (TLSO)', domain_id: 'Device', source_value: 'HCPCS:L1200', start_date: '2025-08-14', cohortBadge: null },
        { idx: 2, table: 'DRUG_EXPOSURE', row_id: 'R-101-1', concept_id: 19019073, concept_name: 'Ibuprofen 400 MG Oral Tablet', domain_id: 'Drug', source_value: 'RxNorm:197806', start_date: '2026-02-10', cohortBadge: null },
        { idx: 3, table: 'MEASUREMENT', row_id: 'M-101-1', concept_id: 3036277, concept_name: 'Body height (161.2 cm)', domain_id: 'Measurement', source_value: 'LOINC:8302-2', start_date: '2026-02-10', cohortBadge: null }
      ],
      edges: [
        {
          note_idx: 0, structured_idx: 0, tier: 0,
          detail: 'Exact OMOP standard concept_id=4100857 match (ICD10CM:M41.124 -> SNOMED 298382003).',
          ai: {
            consistent: true,
            category: 'COHORT_INCL_CONFIRMED',
            confidence: 0.98,
            explanation: 'Note span and CONDITION_OCCURRENCE share identical standard concept_id 4100857, confirming the AIS inclusion criterion.'
          }
        },
        {
          note_idx: 2, structured_idx: 1, tier: 1,
          detail: 'HCPCS L1200 maps via OHDSI Maps to relationship to standard concept_id=4168452.',
          ai: {
            consistent: true,
            category: 'CONSISTENT',
            confidence: 0.94,
            explanation: 'TLSO brace wear documented in the clinic note maps to the active DEVICE_EXPOSURE record.'
          }
        },
        {
          note_idx: 3, structured_idx: 2, tier: 2,
          detail: 'concept_ancestor min_levels_of_separation=1 (Ingredient Ibuprofen -> Clinical Drug 400 MG Oral Tablet).',
          ai: {
            consistent: true,
            category: 'GRANULARITY_DIFFERENCE',
            confidence: 0.91,
            explanation: 'Structured DRUG_EXPOSURE stores the specific 400 MG oral tablet formulation while the NLP span linked to the parent ingredient concept.'
          }
        }
      ]
    },
    {
      id: 'SYN-SPINE-102',
      label: 'Synthea SPINE-102 (Negated Exclusion)',
      cohortName: 'Uncomplicated Pediatric Posterior Spinal Fusion Outcomes Cohort',
      cohortDesc: 'Inclusion: Posterior spinal fusion procedure. Exclusion: Active post-operative surgical-site infection.',
      verdict: 'VIOLATION',
      verdictDetail: 'Structured billing rule-out code T81.4 triggers an exclusion violation, but the note explicitly negates infection.',
      inclusions: [
        { name: 'Posterior spinal fusion procedure (SNOMED + CPT hierarchy)', status: 'MET', structuredHits: 1, noteHits: 1 }
      ],
      exclusions: [
        { name: 'Post-operative surgical-site infection (ICD-10 T81.4 / SNOMED)', status: 'MET', structuredHits: 1, noteHits: 1 }
      ],
      noteMeta: 'Synthetic 30-Day Post-Op Spine Note (Synthea Patient SYN-SPINE-102, Age 12) · note_id=SYN_N_102',
      noteText:
        '30-Day Post-Operative Check (100% Synthetic Synthea Record SYN-SPINE-102, Age 12):\n' +
        'Status post posterior spinal fusion T4-L1 for idiopathic scoliosis. Midline thoracic incision is clean, dry, and intact. ' +
        'Patient and family deny fever, drainage, erythema, or surgical-site infection. ' +
        'Post-op lab panel shows WBC 6.8 K/uL within normal limits. Cleared for light walking.',
      spans: [
        { idx: 0, text: 'posterior spinal fusion T4-L1', concept_id: 4069362, concept_name: 'Posterior spinal fusion', domain_id: 'Procedure', cohortBadge: 'INCL' },
        { idx: 1, text: 'deny fever, drainage, erythema, or surgical-site infection', concept_id: 437474, concept_name: 'Postoperative wound infection', domain_id: 'Condition', cohortBadge: 'EXCL', negated: true },
        { idx: 2, text: 'WBC 6.8 K/uL', concept_id: 3000905, concept_name: 'Leukocytes [#/volume] in Blood', domain_id: 'Measurement', cohortBadge: null }
      ],
      structured: [
        { idx: 0, table: 'PROCEDURE_OCCURRENCE', row_id: 'P-102-1', concept_id: 4069362, concept_name: 'Posterior spinal fusion', domain_id: 'Procedure', source_value: 'CPT4:22802', start_date: '2026-01-12', cohortBadge: 'INCL' },
        { idx: 1, table: 'CONDITION_OCCURRENCE', row_id: 'C-102-1', concept_id: 437474, concept_name: 'Postoperative wound infection', domain_id: 'Condition', source_value: 'ICD10CM:T81.4 (rule-out)', start_date: '2026-02-11', cohortBadge: 'EXCL' },
        { idx: 2, table: 'MEASUREMENT', row_id: 'M-102-1', concept_id: 3000905, concept_name: 'Leukocytes [#/volume] in Blood (6.8 K/uL)', domain_id: 'Measurement', source_value: 'LOINC:6690-2', start_date: '2026-02-11', cohortBadge: null }
      ],
      edges: [
        {
          note_idx: 1, structured_idx: 1, tier: 0,
          detail: 'Exact concept_id=437474 match, but NoteSpan.negated=True ("deny ... surgical-site infection").',
          ai: {
            consistent: false,
            category: 'COHORT_EXCL_FALSE_POSITIVE',
            confidence: 0.96,
            explanation: 'Structured CONDITION_OCCURRENCE carries a rule-out billing code (T81.4), while the clinical note explicitly negates infection (also classifiable as NEGATED_IN_NOTE) and normal WBC 6.8 K/uL corroborates no active infection.'
          }
        },
        {
          note_idx: 0, structured_idx: 0, tier: 0,
          detail: 'Exact standard concept_id=4069362 match between post-op note and CPT4:22802 procedure row.',
          ai: {
            consistent: true,
            category: 'COHORT_INCL_CONFIRMED',
            confidence: 0.99,
            explanation: 'Posterior spinal fusion T4-L1 in the note matches PROCEDURE_OCCURRENCE cleanly.'
          }
        },
        {
          note_idx: 2, structured_idx: 2, tier: 0,
          detail: 'Exact LOINC:6690-2 standard concept_id=3000905 with matching numeric value 6.8 K/uL.',
          ai: {
            consistent: true,
            category: 'CONSISTENT',
            confidence: 0.99,
            explanation: 'Documented WBC 6.8 K/uL matches the structured MEASUREMENT value and unit.'
          }
        }
      ]
    },
    {
      id: 'SYN-CFM-103',
      label: 'Synthea CFM-103 (Temporal Offset)',
      cohortName: 'Craniofacial Microsomia (CFM) Active 90-Day Mandibular Distraction Cohort',
      cohortDesc: 'Inclusion: Craniofacial / hemifacial microsomia + Mandibular distraction within 90 days. Exclusion: Historical (>1 yr) prior distraction stamped as new.',
      verdict: 'VIOLATION',
      verdictDetail: 'Imported historical procedure received a recent encounter date (14 days ago), whereas the note states it finished 18 months ago.',
      inclusions: [
        { name: 'Hemifacial / craniofacial microsomia (SNOMED 78544004)', status: 'MET', structuredHits: 1, noteHits: 1 },
        { name: 'Mandibular distraction osteogenesis (within 90 days)', status: 'MET', structuredHits: 1, noteHits: 1 }
      ],
      exclusions: [
        { name: 'Historical procedure misdated into 90-day window', status: 'MET', structuredHits: 1, noteHits: 1 }
      ],
      noteMeta: 'Synthetic Craniofacial Clinic Note (Synthea Patient SYN-CFM-103, Age 9) · note_id=SYN_N_103',
      noteText:
        'Craniofacial Multidisciplinary Clinic (100% Synthetic Synthea Record SYN-CFM-103, Age 9):\n' +
        'Longitudinal follow-up for hemifacial microsomia (OMENS M2a) with mild unilateral mandibular hypoplasia. ' +
        'History of mandibular distraction osteogenesis completed 18 months ago at outside hospital; hardware already removed. ' +
        'Today visit is routine orthodontic retainer check only. Audiology screening normal bilaterally.',
      spans: [
        { idx: 0, text: 'hemifacial microsomia (OMENS M2a)', concept_id: 4236264, concept_name: 'Hemifacial microsomia', domain_id: 'Condition', cohortBadge: 'INCL' },
        { idx: 1, text: 'mandibular hypoplasia', concept_id: 4046664, concept_name: 'Hypoplasia of mandible', domain_id: 'Condition', cohortBadge: null },
        { idx: 2, text: 'mandibular distraction osteogenesis completed 18 months ago', concept_id: 4148304, concept_name: 'Distraction osteogenesis of mandible', domain_id: 'Procedure', cohortBadge: 'EXCL', historical: true },
        { idx: 3, text: 'Audiology screening normal', concept_id: 4059532, concept_name: 'Hearing screening normal', domain_id: 'Observation', cohortBadge: null }
      ],
      structured: [
        { idx: 0, table: 'CONDITION_OCCURRENCE', row_id: 'C-103-1', concept_id: 4236264, concept_name: 'Hemifacial microsomia', domain_id: 'Condition', source_value: 'ICD10CM:Q67.4', start_date: '2024-05-03', cohortBadge: 'INCL' },
        { idx: 1, table: 'PROCEDURE_OCCURRENCE', row_id: 'P-103-1', concept_id: 4148304, concept_name: 'Distraction osteogenesis of mandible', domain_id: 'Procedure', source_value: 'CPT4:21199 (imported)', start_date: '2026-02-01', cohortBadge: 'EXCL' },
        { idx: 2, table: 'CONDITION_OCCURRENCE', row_id: 'C-103-2', concept_id: 4181487, concept_name: 'Congenital anomaly of face', domain_id: 'Condition', source_value: 'ICD10CM:Q18.9', start_date: '2024-05-03', cohortBadge: null }
      ],
      edges: [
        {
          note_idx: 2, structured_idx: 1, tier: 0,
          detail: 'Exact procedure concept_id=4148304, but start_date=2026-02-01 conflicts with note "completed 18 months ago".',
          ai: {
            consistent: false,
            category: 'TEMPORAL_MISMATCH',
            confidence: 0.95,
            explanation: 'Structured PROCEDURE_OCCURRENCE records an import timestamp 14 days ago, whereas the note documents the distraction completed 18 months earlier (HISTORICAL_VS_ACTIVE / TEMPORAL_MISMATCH).'
          }
        },
        {
          note_idx: 0, structured_idx: 0, tier: 0,
          detail: 'Exact standard concept_id=4236264 match (ICD10CM:Q67.4 -> SNOMED 78544004).',
          ai: {
            consistent: true,
            category: 'COHORT_INCL_CONFIRMED',
            confidence: 0.98,
            explanation: 'Primary CFM / hemifacial microsomia diagnosis is fully concordant across note and OMOP CONDITION_OCCURRENCE.'
          }
        },
        {
          note_idx: 1, structured_idx: 2, tier: 3,
          detail: 'concept_ancestor min_levels_of_separation=3 (Hypoplasia of mandible -> Congenital anomaly of face).',
          ai: {
            consistent: true,
            category: 'GRANULARITY_DIFFERENCE',
            confidence: 0.87,
            explanation: 'Structured table captures a broad parent craniofacial anomaly code while the clinician note specifies OMENS mandibular hypoplasia.'
          }
        }
      ]
    },
    {
      id: 'SYN-EOS-104',
      label: 'Synthea EOS-104 (Verified Concordant)',
      cohortName: 'Early-Onset Scoliosis (EOS) Serial Mehta Casting Cohort',
      cohortDesc: 'Inclusion: Early-onset idiopathic scoliosis (age < 10) + Body cast application. Exclusion: Neuromuscular etiology.',
      verdict: 'CORRECT',
      verdictDetail: 'All inclusion criteria verified across Tiers 0 to 2 with zero exclusion violations.',
      inclusions: [
        { name: 'Early-onset / infantile idiopathic scoliosis', status: 'MET', structuredHits: 1, noteHits: 1 },
        { name: 'Application of body cast (Mehta serial casting)', status: 'MET', structuredHits: 1, noteHits: 1 }
      ],
      exclusions: [
        { name: 'Neuromuscular scoliosis etiology', status: 'NOT_MET', structuredHits: 0, noteHits: 0 }
      ],
      noteMeta: 'Synthetic Pediatric Spine Clinic Note (Synthea Patient SYN-EOS-104, Age 5) · note_id=SYN_N_104',
      noteText:
        'Pediatric Spine Serial Casting Clinic (100% Synthetic Synthea Record SYN-EOS-104, Age 5):\n' +
        'Follow-up for early-onset idiopathic scoliosis. Out-of-cast radiograph shows thoracic curve improved from 34 degrees ' +
        'to Cobb angle 26 degrees following Mehta serial body cast placement. No neuromuscular signs on exam. ' +
        'Scheduled for next cast exchange in 10 weeks.',
      spans: [
        { idx: 0, text: 'early-onset idiopathic scoliosis', concept_id: 4096444, concept_name: 'Early onset idiopathic scoliosis', domain_id: 'Condition', cohortBadge: 'INCL' },
        { idx: 1, text: 'Cobb angle 26 degrees', concept_id: 40481919, concept_name: 'Cobb angle measurement', domain_id: 'Measurement', cohortBadge: null },
        { idx: 2, text: 'Mehta serial body cast placement', concept_id: 4039812, concept_name: 'Application of body cast', domain_id: 'Procedure', cohortBadge: 'INCL' }
      ],
      structured: [
        { idx: 0, table: 'CONDITION_OCCURRENCE', row_id: 'C-104-1', concept_id: 4096443, concept_name: 'Infantile/juvenile idiopathic scoliosis', domain_id: 'Condition', source_value: 'ICD10CM:M41.114', start_date: '2025-11-18', cohortBadge: 'INCL' },
        { idx: 1, table: 'MEASUREMENT', row_id: 'M-104-1', concept_id: 40481919, concept_name: 'Cobb angle measurement (26 deg)', domain_id: 'Measurement', source_value: 'SNOMED:40481919', start_date: '2026-02-14', cohortBadge: null },
        { idx: 2, table: 'PROCEDURE_OCCURRENCE', row_id: 'P-104-1', concept_id: 4039812, concept_name: 'Application of body cast', domain_id: 'Procedure', source_value: 'CPT4:29710', start_date: '2026-02-14', cohortBadge: 'INCL' },
        { idx: 3, table: 'MEASUREMENT', row_id: 'M-104-2', concept_id: 3025315, concept_name: 'Body weight (18.4 kg)', domain_id: 'Measurement', source_value: 'LOINC:29463-7', start_date: '2026-02-14', cohortBadge: null }
      ],
      edges: [
        {
          note_idx: 0, structured_idx: 0, tier: 2,
          detail: 'concept_ancestor min_levels_of_separation=1 (Early onset idiopathic scoliosis <-> Infantile/juvenile idiopathic scoliosis).',
          ai: {
            consistent: true,
            category: 'COHORT_INCL_CONFIRMED',
            confidence: 0.97,
            explanation: 'Note diagnosis and OMOP CONDITION_OCCURRENCE align within one SNOMED hierarchy hop, confirming EOS inclusion.'
          }
        },
        {
          note_idx: 1, structured_idx: 1, tier: 0,
          detail: 'Exact concept_id=40481919 and matching measurement value (26 degrees).',
          ai: {
            consistent: true,
            category: 'CONSISTENT',
            confidence: 0.99,
            explanation: 'Dictated 26-degree Cobb angle agrees exactly with the structured OMOP MEASUREMENT record.'
          }
        },
        {
          note_idx: 2, structured_idx: 2, tier: 1,
          detail: 'CPT4:29710 maps via OHDSI Maps to relationship to standard concept_id=4039812.',
          ai: {
            consistent: true,
            category: 'COHORT_INCL_CONFIRMED',
            confidence: 0.96,
            explanation: 'Mehta serial body cast placement is concordant with CPT4:29710 in PROCEDURE_OCCURRENCE.'
          }
        }
      ]
    }
  ];

  var activeCaseId = SYNTH_CASES[0].id;
  var activeEdgeIdx = 0;
  var userOverrides = {};

  function getCase() {
    for (var i = 0; i < SYNTH_CASES.length; i += 1) {
      if (SYNTH_CASES[i].id === activeCaseId) return SYNTH_CASES[i];
    }
    return SYNTH_CASES[0];
  }

  function bestTierMaps(c) {
    var spanTier = {};
    var structTier = {};
    var spanEdge = {};
    var structEdge = {};
    c.edges.forEach(function (e, idx) {
      if (spanTier[e.note_idx] === undefined || e.tier < spanTier[e.note_idx]) {
        spanTier[e.note_idx] = e.tier;
        spanEdge[e.note_idx] = idx;
      }
      if (structTier[e.structured_idx] === undefined || e.tier < structTier[e.structured_idx]) {
        structTier[e.structured_idx] = e.tier;
        structEdge[e.structured_idx] = idx;
      }
    });
    return { spanTier: spanTier, structTier: structTier, spanEdge: spanEdge, structEdge: structEdge };
  }

  function renderLegend() {
    var host = $('#concordance-legend');
    if (!host) return;
    var pills = RELATION_TIERS.map(function (t) {
      return '<span class="tier-pill tier-' + t.id + '">' + esc(t.label) + '</span>';
    });
    pills.push('<span class="delta-pos">INCL: cohort inclusion match</span>');
    pills.push('<span class="delta-neg">EXCL: cohort exclusion violation</span>');
    host.innerHTML = pills.join('');
  }

  function renderConcordance() {
    var casesHost = $('#concordance-cases');
    var verdictHost = $('#concordance-verdict');
    var noteHost = $('#concordance-note');
    var noteMetaHost = $('#concordance-note-meta');
    var omopHost = $('#concordance-omop');
    var omopMetaHost = $('#concordance-omop-meta');
    var edgeSel = $('#concordance-edge-select');
    var edgeDet = $('#concordance-edge-detail');
    var annotBar = $('#concordance-annotator-bar');
    if (!casesHost || !noteHost || !omopHost) return;

    casesHost.innerHTML = SYNTH_CASES.map(function (sc) {
      var cls = 'demo-seg-btn' + (sc.id === activeCaseId ? ' is-active' : '');
      return '<button type="button" class="' + cls + '" data-synth-case="' + esc(sc.id) + '">' + esc(sc.label) + '</button>';
    }).join('');

    $$('[data-synth-case]', casesHost).forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCaseId = btn.getAttribute('data-synth-case');
        activeEdgeIdx = 0;
        renderConcordance();
      });
    });

    var c = getCase();
    if (activeEdgeIdx >= c.edges.length) activeEdgeIdx = 0;
    var maps = bestTierMaps(c);
    var curEdge = c.edges[activeEdgeIdx] || null;
    var selSpanIdx = curEdge ? curEdge.note_idx : -1;
    var selStructIdx = curEdge ? curEdge.structured_idx : -1;

    // 1. Verdict banner (mirrors _patient_banner in streamlit_app.py using light pastel house style)
    if (verdictHost) {
      var nInclMet = c.inclusions.filter(function (x) { return x.status === 'MET'; }).length;
      var nExclViol = c.exclusions.filter(function (x) { return x.status === 'MET'; }).length;
      var bannerCls = c.verdict === 'CORRECT' ? 'verdict-banner verdict-correct' : 'verdict-banner verdict-violation';
      var critItems = [];
      c.inclusions.forEach(function (inc) {
        var tag = inc.status === 'MET' ? '[MET]' : '[NOT MET]';
        critItems.push(
          '<li><strong>' + tag + ' INCL:</strong> ' + esc(inc.name) +
          ' <span class="demo-inline-meta">(structured hits: ' + inc.structuredHits + ', note hits: ' + inc.noteHits + ')</span></li>'
        );
      });
      c.exclusions.forEach(function (exc) {
        var tag = exc.status === 'MET' ? '[VIOLATED]' : '[CLEAR]';
        critItems.push(
          '<li><strong>' + tag + ' EXCL:</strong> ' + esc(exc.name) +
          ' <span class="demo-inline-meta">(structured hits: ' + exc.structuredHits + ', note hits: ' + exc.noteHits + ')</span></li>'
        );
      });
      verdictHost.innerHTML =
        '<div class="' + bannerCls + '">' +
          '<div><strong>Cohort verdict: ' + esc(c.verdict) + '</strong> &middot; ' + esc(c.cohortName) + '</div>' +
          '<div>Inclusion ' + nInclMet + '/' + c.inclusions.length + ' met &middot; Exclusion violations: ' + nExclViol + '</div>' +
          '<div style="flex-basis:100%;font-size:0.83rem;">' + esc(c.verdictDetail) + '</div>' +
          '<ul style="flex-basis:100%;margin:0.2rem 0 0 1.15rem;padding:0;font-size:0.82rem;line-height:1.55;">' + critItems.join('') + '</ul>' +
        '</div>';
    }

    // 2. Clinical Note Canvas with clickable spans
    if (noteMetaHost) noteMetaHost.textContent = c.noteMeta;
    var renderedNote = esc(c.noteText);
    c.spans.forEach(function (sp) {
      var tier = maps.spanTier[sp.idx] !== undefined ? maps.spanTier[sp.idx] : 6;
      var isSel = sp.idx === selSpanIdx;
      var badge = sp.cohortBadge
        ? ' <span class="' + (sp.cohortBadge === 'INCL' ? 'delta-pos' : 'delta-neg') + '" style="font-size:0.68rem;padding:0 0.3rem;vertical-align:middle;">' + esc(sp.cohortBadge) + '</span>'
        : '';
      var hasEdge = maps.spanEdge[sp.idx] !== undefined;
      var spanMarkup =
        '<span role="button" tabindex="0" class="note-span tier-' + tier + (isSel ? ' is-selected' : '') + '" ' +
        'data-span-idx="' + sp.idx + '" ' +
        'title="' + esc(sp.concept_name + ' | tier=' + RELATION_TIERS[tier].label + ' | cid=' + sp.concept_id + (hasEdge ? ' (click to inspect edge)' : ' (unmatched in EHR)')) + '">' +
        esc(sp.text) + '</span>' + badge;
      renderedNote = renderedNote.replace(esc(sp.text), spanMarkup);
    });
    noteHost.innerHTML = renderedNote;

    $$('[data-span-idx]', noteHost).forEach(function (el) {
      function activateSpan() {
        var sIdx = parseInt(el.getAttribute('data-span-idx'), 10);
        if (maps.spanEdge[sIdx] !== undefined) {
          activeEdgeIdx = maps.spanEdge[sIdx];
          renderConcordance();
        } else {
          var drawer = $('#drawer-unmatched-spans');
          if (drawer) drawer.open = true;
        }
      }
      el.addEventListener('click', activateSpan);
      el.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          activateSpan();
        }
      });
    });

    // 3. OMOP Structured Rows
    if (omopMetaHost) omopMetaHost.textContent = c.structured.length + ' structured OMOP CDM v5.4 rows for ' + c.id;
    omopHost.innerHTML = c.structured.map(function (row) {
      var tier = maps.structTier[row.idx] !== undefined ? maps.structTier[row.idx] : 6;
      var isSel = row.idx === selStructIdx;
      var badgeHtml = row.cohortBadge
        ? '<span class="' + (row.cohortBadge === 'INCL' ? 'delta-pos' : 'delta-neg') + '">' + esc(row.cohortBadge) + '</span>'
        : '';
      return (
        '<div role="button" tabindex="0" class="omop-row' + (isSel ? ' is-selected' : '') + '" data-struct-idx="' + row.idx + '">' +
          '<div class="omop-row-head">' +
            '<code>' + esc(row.table) + '</code>' +
            '<span class="tier-pill tier-' + tier + '">' + esc(RELATION_TIERS[tier].label) + '</span>' +
          '</div>' +
          '<div class="omop-row-title">' + esc(row.concept_name) + '</div>' +
          '<div class="omop-row-head" style="margin:0.25rem 0 0;">' +
            '<span class="omop-row-meta">cid=' + row.concept_id + ' &middot; ' + esc(row.domain_id) + ' &middot; ' + esc(row.source_value) + ' &middot; ' + esc(row.start_date) + '</span>' +
            badgeHtml +
          '</div>' +
        '</div>'
      );
    }).join('');

    $$('[data-struct-idx]', omopHost).forEach(function (el) {
      function activateRow() {
        var rIdx = parseInt(el.getAttribute('data-struct-idx'), 10);
        if (maps.structEdge[rIdx] !== undefined) {
          activeEdgeIdx = maps.structEdge[rIdx];
          renderConcordance();
        } else {
          var drawer = $('#drawer-unmatched-rows');
          if (drawer) drawer.open = true;
        }
      }
      el.addEventListener('click', activateRow);
      el.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          activateRow();
        }
      });
    });

    // 4. Match Edge Inspector
    if (edgeSel) {
      edgeSel.innerHTML = c.edges.map(function (e, idx) {
        var sp = c.spans[e.note_idx];
        var st = c.structured[e.structured_idx];
        return '<option value="' + idx + '"' + (idx === activeEdgeIdx ? ' selected' : '') + '>#' + idx + ' · ' +
          RELATION_TIERS[e.tier].label + ' · note="' + sp.text.slice(0, 32) + '" <-> ehr="' + st.concept_name.slice(0, 32) + '"</option>';
      }).join('');
    }

    if (edgeDet && curEdge) {
      var spanObj = c.spans[curEdge.note_idx];
      var rowObj = c.structured[curEdge.structured_idx];
      var tierInfo = RELATION_TIERS[curEdge.tier];
      var overrideKey = c.id + ':' + activeEdgeIdx;
      var chosenCat = userOverrides[overrideKey] || curEdge.ai.category;

      edgeDet.innerHTML =
        '<div class="edge-cell">' +
          '<span class="edge-cell-label">Note Span</span>' +
          '<div><code>' + esc(spanObj.text) + '</code></div>' +
          '<div class="demo-caption" style="margin:0.35rem 0 0;">cid=' + spanObj.concept_id + ' &middot; ' + esc(spanObj.concept_name) + '</div>' +
        '</div>' +
        '<div class="edge-cell">' +
          '<span class="edge-cell-label">OMOP Structured Row</span>' +
          '<div><strong>' + esc(rowObj.concept_name) + '</strong></div>' +
          '<div class="demo-caption" style="margin:0.35rem 0 0;"><code>' + esc(rowObj.table) + '</code> &middot; cid=' + rowObj.concept_id + ' &middot; ' + esc(rowObj.start_date) + '</div>' +
        '</div>' +
        '<div class="edge-cell">' +
          '<span class="edge-cell-label">Athena RelationTier</span>' +
          '<div><span class="tier-pill tier-' + curEdge.tier + '">' + esc(tierInfo.label) + '</span></div>' +
          '<div class="demo-caption" style="margin:0.35rem 0 0;">' + esc(curEdge.detail) + '</div>' +
        '</div>' +
        '<div class="edge-cell">' +
          '<span class="edge-cell-label">LLM Consistency Call</span>' +
          '<div><span class="' + (curEdge.ai.consistent ? 'delta-pos' : 'delta-neg') + '">' + esc(chosenCat) + '</span> ' +
            '<span class="demo-caption" style="margin:0;">conf=' + curEdge.ai.confidence.toFixed(2) + '</span></div>' +
          '<div class="demo-caption" style="margin:0.35rem 0 0;">' + esc(curEdge.ai.explanation) + '</div>' +
        '</div>';

      if (annotBar) {
        var opts = ANNOTATION_CATEGORIES.map(function (cat) {
          return '<option value="' + cat + '"' + (cat === chosenCat ? ' selected' : '') + '>' + cat + '</option>';
        }).join('');
        annotBar.innerHTML =
          '<label for="concordance-cat-override" class="demo-toolbar-label">Clinician AnnotationCategory (15 schema enums):</label>' +
          '<select id="concordance-cat-override" class="demo-select">' + opts + '</select>' +
          '<span class="demo-caption" style="margin:0;">' + (userOverrides[overrideKey] ? 'Clinician override active (local preview only).' : 'Defaulting to LLM suggestion.') + '</span>';

        var catSelect = $('#concordance-cat-override', annotBar);
        if (catSelect) {
          catSelect.addEventListener('change', function () {
            userOverrides[overrideKey] = catSelect.value;
            renderConcordance();
          });
        }
      }
    }

    // 5. Unmatched Spans (MISSING_IN_EHR) & Unmatched Structured Rows (MISSING_IN_NOTE) Drawers
    var unmatchedSpans = c.spans.filter(function (sp) { return maps.spanTier[sp.idx] === undefined; });
    var unmatchedRows = c.structured.filter(function (rw) { return maps.structTier[rw.idx] === undefined; });

    var spanSum = $('#summary-unmatched-spans');
    var spanList = $('#list-unmatched-spans');
    if (spanSum) {
      spanSum.textContent = 'Unmatched Note Spans (' + unmatchedSpans.length + ' found · MISSING_IN_EHR)';
    }
    if (spanList) {
      spanList.innerHTML = unmatchedSpans.length
        ? unmatchedSpans.map(function (sp) {
            return (
              '<div class="omop-row-head" style="padding:0.45rem 0;border-bottom:1px solid #e2e8f0;">' +
                '<div><strong>' + esc(sp.text) + '</strong> (' + esc(sp.concept_name) + ') ' +
                '<span class="omop-row-meta">cid=' + sp.concept_id + ' &middot; ' + esc(sp.domain_id) + '</span></div>' +
                '<span class="tier-pill tier-6">MISSING_IN_EHR</span>' +
              '</div>'
            );
          }).join('')
        : '<p class="demo-caption" style="margin:0;">All extracted note spans matched at least one structured OMOP row for this synthetic patient.</p>';
    }

    var rowSum = $('#summary-unmatched-rows');
    var rowList = $('#list-unmatched-rows');
    if (rowSum) {
      rowSum.textContent = 'Unmatched Structured Rows (' + unmatchedRows.length + ' found · MISSING_IN_NOTE)';
    }
    if (rowList) {
      rowList.innerHTML = unmatchedRows.length
        ? unmatchedRows.map(function (rw) {
            return (
              '<div class="omop-row-head" style="padding:0.45rem 0;border-bottom:1px solid #e2e8f0;">' +
                '<div><strong>' + esc(rw.concept_name) + '</strong> (<code>' + esc(rw.table) + '</code>) ' +
                '<span class="omop-row-meta">cid=' + rw.concept_id + ' &middot; ' + esc(rw.start_date) + '</span></div>' +
                '<span class="tier-pill tier-5">MISSING_IN_NOTE</span>' +
              '</div>'
            );
          }).join('')
        : '<p class="demo-caption" style="margin:0;">Every structured OMOP row was mentioned in the clinical note for this synthetic patient.</p>';
    }
  }

  var edgeSelectEl = $('#concordance-edge-select');
  if (edgeSelectEl) {
    edgeSelectEl.addEventListener('change', function () {
      activeEdgeIdx = parseInt(edgeSelectEl.value, 10) || 0;
      renderConcordance();
    });
  }

  /* Initial render */
  renderDqdTable();
  renderDqdSummaryCards();
  renderLegend();
  renderConcordance();
})();
