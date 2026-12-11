---
layout: default
title: "Benoit L. Marteau"
---

<a id="top"></a>

<section class="hero">
  <div class="container">
    <div class="availability-pill">
      <span class="status-dot" aria-hidden="true"></span>
      Seeking Summer 2027 Internships &amp; Full-Time Roles &middot; Applied Scientist, Research Scientist, ML Engineer &middot; U.S. Citizen
    </div>

    <div class="hero-content">
      <div class="hero-text">
        <h1 class="hero-name">Benoit L. Marteau</h1>
        <p class="hero-subtitle">
          Ph.D. Candidate in Electrical &amp; Computer Engineering at <strong>Georgia Tech</strong> (GPA 4.0, expected Summer 2027), advised by Dr. May D. Wang.
        </p>
        <p class="hero-summary">
          I build and evaluate reliable AI systems from messy real-world data to deployment: multi-hospital EHR data harmonization and validation (OMOP, FHIR), LLM agent evaluation and uncertainty calibration, video world models (extending V-JEPA), and 3D/XR clinical digital twins.
        </p>

        <div class="hero-cta-row">
          <a href="{{ '/assets/Benoit_Marteau_Resume.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
            <span>Resume (1-Page PDF)</span>
          </a>
          <a href="{{ '/assets/Benoit_Marteau_CV.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            <span>Academic CV (PDF)</span>
          </a>
        </div>

        <ul class="hero-social-links">
          {% for item in site.data.social %}
            <li class="social-link-item">
              <a href="{{ item.url }}" {% unless item.key == "email" %}target="_blank" rel="noopener noreferrer"{% endunless %}>
                {% if item.key == "scholar" %}
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                {% elsif item.key == "github" %}
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                {% elsif item.key == "linkedin" %}
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                {% else %}
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                {% endif %}
                <span>{{ item.name }}</span>
              </a>
            </li>
          {% endfor %}
        </ul>
      </div>

      <div class="hero-image">
        <picture>
          <source srcset="{{ '/assets/img/profile.webp' | relative_url }}" type="image/webp">
          <img src="{{ '/assets/img/profile.jpg' | relative_url }}" alt="Portrait of Benoit L. Marteau" width="210" height="210" fetchpriority="high">
        </picture>
      </div>
    </div>

    <div class="metrics-strip" aria-label="Research metrics summary">
      <div class="metric-card">
        <div class="metric-value">11</div>
        <div class="metric-label">First &amp; Co-First Papers</div>
        <div class="metric-sub">50 verified works total</div>
      </div>
      <div class="metric-card metric-card-gold">
        <div class="metric-value">2x</div>
        <div class="metric-label">IEEE Best Paper Awards</div>
        <div class="metric-sub">IEEE ICIR 2022 &amp; 2026</div>
      </div>
      <div class="metric-card">
        <div class="metric-value">NeurIPS &middot; ACL</div>
        <div class="metric-label">Top ML &amp; NLP Venues</div>
        <div class="metric-sub">+ EMNLP, AACL, CVPRW, ICLR-W</div>
      </div>
      <div class="metric-card">
        <div class="metric-value">235+</div>
        <div class="metric-label">Citations (h-index 9)</div>
        <div class="metric-sub">Google Scholar, Dec 2026</div>
      </div>
      <div class="metric-card">
        <div class="metric-value">$500K+</div>
        <div class="metric-label">Funded Clinical AI Grant</div>
        <div class="metric-sub">22-hospital data validation</div>
      </div>
    </div>
  </div>
</section>

<section id="research" class="section section-alt">
  <div class="container">
    <div class="section-head">
      <h2>Research Focus</h2>
      <p class="section-intro">
        Four connected research themes covering data readiness, model evaluation and calibration, physical video world models, and clinician-facing 3D interfaces.
      </p>
    </div>

    <div class="pillar-grid">
      <article class="pillar-card">
        <div class="pillar-tag">Data Foundations</div>
        <h3>Trustworthy Clinical Data at Scale</h3>
        <p>
          Adapted OHDSI's Data Quality Dashboard to automate validation for the 22-hospital Shriners Children's research data warehouse (testing up to <strong>750M data points</strong> across <strong>1,798 checks</strong>) and ported its SQL generation from R and Java to Python on Microsoft Fabric, tracking pass-rate gains from <strong>84.78% to 88.88%</strong> after upgrading to OMOP CDM v5.4. Co-wrote a funded three-year <strong>$500K+</strong> grant proposal.
        </p>
        <div class="pillar-venues">
          <span>IEEE BHI 2024, 2025 (1st)</span>
          <span>IEEE EMBC 2022 (1st)</span>
          <span>IEEE RBME 2026 (2nd)</span>
          <span>IEEE ISBI 2025 (Co-1st)</span>
        </div>
      </article>

      <article class="pillar-card">
        <div class="pillar-tag">Evaluation &amp; Calibration</div>
        <h3>Reliable AI on Imperfect Data</h3>
        <p>
          Built a cross-standard clinical LLM agent benchmark (<strong>857 questions</strong>, <strong>10,000 MIMIC-IV patients</strong>) showing data representation shifts retrieval F1 by <strong>0.44 to 0.60</strong>, more than any tested agentic technique. Developed <strong>QAC</strong> data quality-aware uncertainty calibration (lowest Brier score on 3 of 5 main datasets, up to 4.6% below 9 calibrators). Ran experiments for <strong>Tree-of-Evidence</strong> (&gt;98% full-model AUROC from 5 multimodal evidence units).
        </p>
        <div class="pillar-venues">
          <span>IEEE BHI 2026 (1st)</span>
          <span>QAC (1st, Under Review)</span>
          <span>ACL 2026 Findings (2nd)</span>
          <span>EMNLP &amp; AACL 2026</span>
        </div>
      </article>

      <article class="pillar-card">
        <div class="pillar-tag">World Models</div>
        <h3>Video World Models &amp; Shortcut Learning</h3>
        <p>
          Assembled <strong>24,769 videos across 85 generators</strong> to test whether frozen <strong>V-JEPA 2.1</strong> captures physical dynamics rather than generator pixel traces: under matched pixel traces, pixel detectors fall from 0.86 to 0.61 AUROC and naive probes from 0.81 to 0.56, whereas matched-trace V-JEPA holds <strong>0.67 to 0.69</strong> and a physics head reaches <strong>0.64</strong> on unseen generators. Developing causal and autoregressive video world models (extending V-JEPA) for video understanding and embodied agents (ongoing).
        </p>
        <div class="pillar-venues">
          <span>CVPR 2027 (1st, Under Review)</span>
          <span>Multi-GPU ViT-G Fine-Tuning</span>
          <span>Causal V-JEPA (Ongoing)</span>
        </div>
      </article>

      <article class="pillar-card">
        <div class="pillar-tag">Spatial AI &amp; XR</div>
        <h3>Clinical XR &amp; 3D Digital Twins</h3>
        <p>
          Designed clinician-facing 3D systems in Unity and Meta Quest 3 that pair live medical informatics with AI models: <strong>IDTVR</strong> cloud-IoT digital twin (ICIR 2022 <strong>Best Paper</strong>), <strong>Brain Digital Twin</strong> mapping 32-channel scalp EEG onto 3D cortical anatomy (ICIR 2024), <strong>EXR</strong> linking FHIR with 3D spine CT segmentation and <strong>Generative Speech-to-Mesh</strong> (ICIR 2025), and design contributions to <strong>BRIDGE</strong> (ICIR 2026 <strong>Best Paper</strong>).
        </p>
        <div class="pillar-venues">
          <span>IEEE Pulse 2026 (1st)</span>
          <span>IEEE ICIR 2022 &amp; 2026 Best Paper</span>
          <span>ICIR 2024, 2x ICIR 2025 (Co-1st)</span>
        </div>
      </article>
    </div>
  </div>
</section>

<section id="demos" class="section">
  <div class="container">
    <div class="section-head">
      <h2>Interactive Research Explainers</h2>
      <p class="section-intro">
        Client-side interactive views built directly from published benchmark metrics, public V-JEPA 2.1 probing behavior, and 100% synthetic clinical records. Zero server latency and zero patient PHI.
      </p>
    </div>

    <!-- DEMO 1: Clinical Data Readiness & Agentic AI Suite (3 Tabs) -->
    <div class="demo-shell" id="clinical-demo">
      <div class="demo-header">
        <div>
          <div class="demo-kicker">Interactive Suite 1 &middot; Multi-Hospital Data Quality, Concordance &amp; LLM Agent Standards</div>
          <h3 class="demo-title">Clinical Data Readiness &amp; Agentic AI Explorer</h3>
        </div>
        <div class="demo-safety-badge">
          100% Synthetic Data (Synthea OMOP CDM v5.4) + Published Aggregate Metrics &middot; Zero PHI
        </div>
      </div>

      <div class="demo-tabs" role="tablist" aria-label="Clinical Data Readiness Dashboard Tabs">
        <button type="button" class="demo-tab is-active" role="tab" aria-selected="true" data-demo-group="clinical" data-tab="dqd">
          1. OMOP Data Quality &amp; METRIC (BHI 24/25)
        </button>
        <button type="button" class="demo-tab" role="tab" aria-selected="false" data-demo-group="clinical" data-tab="concordance">
          2. Notes-vs-OMOP Concordance &amp; Cohort Fit
        </button>
        <button type="button" class="demo-tab" role="tab" aria-selected="false" data-demo-group="clinical" data-tab="standards">
          3. FHIR vs. OMOP Impact on LLM Agents (BHI 26)
        </button>
      </div>

      <!-- TAB 1: OMOP DQD + METRIC -->
      <div class="demo-panel is-active" data-demo-panel="clinical:dqd">
        <div class="demo-toolbar">
          <div class="segmented-control" role="group" aria-label="OMOP Schema Version">
            <button type="button" class="seg-btn" data-dqd-ver="v52">Legacy OMOP v5.2 (84.78% Pass)</button>
            <button type="button" class="seg-btn is-active" data-dqd-ver="v54">Upgraded OMOP v5.4 (88.88% Pass)</button>
          </div>
          <div class="demo-toolbar-note">
            1,798 Python-generated SQL checks (ported from R/Java OHDSI DQD) + METRIC Trustworthy AI extensions
          </div>
        </div>

        <div class="dqd-kpi-row" id="dqd-kpis"></div>

        <div class="demo-two-col">
          <div class="demo-subcard">
            <h4>Pass Rate by Quality Dimension</h4>
            <div id="dqd-bars" class="bar-stack"></div>
          </div>
          <div class="demo-subcard">
            <h4>Synthetic Check Inspector (Click a Check)</h4>
            <div id="dqd-check-list" class="check-pill-list"></div>
            <div id="dqd-check-detail" class="check-detail-box"></div>
          </div>
        </div>
      </div>

      <!-- TAB 2: Notes-vs-OMOP Concordance & Cohort Fit -->
      <div class="demo-panel" data-demo-panel="clinical:concordance">
        <div class="demo-toolbar">
          <div class="case-selector" id="concordance-cases" role="group" aria-label="Synthetic Pediatric Cases"></div>
          <div class="cohort-verdict-banner" id="concordance-verdict"></div>
        </div>

        <div class="demo-two-col">
          <div class="demo-subcard">
            <div class="subcard-head">
              <h4>Unstructured Clinical Note (Synthetic Synthea Record)</h4>
              <span class="mini-tag">Axis A: Athena Relation Tier</span>
            </div>
            <div id="concordance-note" class="clinical-note-box"></div>
            <div class="legend-row" id="concordance-legend">
              <span class="span-chip tier-consistent">Consistent (Tier 0-2)</span>
              <span class="span-chip tier-missing">Missing in OMOP</span>
              <span class="span-chip tier-value">Value / Temporal Mismatch</span>
              <span class="span-chip tier-negated">Negated / Family History</span>
            </div>
          </div>

          <div class="demo-subcard">
            <div class="subcard-head">
              <h4>Structured OMOP CDM v5.4 Rows &amp; Cohort Impact</h4>
              <span class="mini-tag">Axis B: Cohort Inclusion / Exclusion</span>
            </div>
            <div id="concordance-omop" class="omop-rows-box"></div>
            <div id="concordance-rationale" class="rationale-box"></div>
          </div>
        </div>
      </div>

      <!-- TAB 3: FHIR vs OMOP vs SQL-on-FHIR Impact on LLM Agents (BHI 2026) -->
      <div class="demo-panel" data-demo-panel="clinical:standards">
        <div class="demo-toolbar">
          <div class="segmented-control" role="group" aria-label="Benchmark View">
            <button type="button" class="seg-btn is-active" data-std-view="overview">Standard vs. Assistance F1</button>
            <button type="button" class="seg-btn" data-std-view="heatmap">10 Agentic Techniques Heatmap</button>
            <button type="button" class="seg-btn" data-std-view="failures">Complexity &amp; Failure Modes</button>
          </div>
          <a href="https://github.com/benoitmarteau/cross-standard-agentic-benchmark" target="_blank" rel="noopener noreferrer" class="demo-link">
            Benchmark Code &rarr;
          </a>
        </div>

        <div id="standards-stage"></div>
        <p class="demo-footnote">
          Source: <em>Benchmarking Clinical Agentic AI Retrieval Across Healthcare Data Standards</em> (Marteau et al., IEEE BHI 2026, first author). Primary model: Gemma 4 (31B) over 647 set-answer questions (454 code-set questions for Codes Provided), replicated on gpt-oss 120B and Gemma 4 26B-A4B.
        </p>
      </div>
    </div>

    <!-- DEMO 2: WM-Explainer (V-JEPA 2.1 Dynamics & Shortcut Explorer) -->
    <div class="demo-shell" id="wm-demo">
      <div class="demo-header">
        <div>
          <div class="demo-kicker">Interactive Suite 2 &middot; Video World Model Probing &amp; Shortcut Diagnostics</div>
          <h3 class="demo-title">WM-Explainer: Public V-JEPA 2.1 Dynamics &amp; Pixels-vs-Physics Test</h3>
        </div>
        <div class="demo-safety-badge">
          Public V-JEPA 2.1 ViT-L Probing + 24,769-Video Benchmark Diagnostics
        </div>
      </div>

      <div class="demo-tabs" role="tablist" aria-label="WM-Explainer Tabs">
        <button type="button" class="demo-tab is-active" role="tab" aria-selected="true" data-demo-group="wm" data-tab="layers">
          1. 24-Layer Spatial vs. Velocity Probing &amp; Temporal Attention
        </button>
        <button type="button" class="demo-tab" role="tab" aria-selected="false" data-demo-group="wm" data-tab="shortcut">
          2. Pixels vs. Physics Shortcut Test (24,769 Videos, 85 Generators)
        </button>
      </div>

      <div class="demo-panel is-active" data-demo-panel="wm:layers">
        <div class="demo-toolbar">
          <label class="slider-control" for="wm-layer-slider">
            <span>V-JEPA 2.1 ViT-L Layer: <strong id="wm-layer-readout">Layer 12 / 24</strong></span>
            <input type="range" id="wm-layer-slider" min="1" max="24" value="12">
          </label>
          <div class="segmented-control" role="group" aria-label="Motion Scenario">
            <button type="button" class="seg-btn is-active" data-wm-scene="fall">Free-Fall Acceleration</button>
            <button type="button" class="seg-btn" data-wm-scene="collision">Elastic Collision</button>
            <button type="button" class="seg-btn" data-wm-scene="occlusion">Object Occlusion</button>
          </div>
        </div>

        <div class="demo-two-col">
          <div class="demo-subcard">
            <h4>Linear-Probe Decodability Across Depth (V-JEPA 2.1 vs. DINOv3)</h4>
            <div id="wm-probe-chart" class="svg-chart-wrap"></div>
            <div id="wm-layer-stats" class="mini-stats-row"></div>
          </div>
          <div class="demo-subcard">
            <h4>8x8 Frame-to-Frame Temporal Tubelet Attention (t0 to t7)</h4>
            <div id="wm-attn-grid" class="attn-grid-wrap"></div>
            <p id="wm-scene-note" class="demo-caption"></p>
          </div>
        </div>
      </div>

      <div class="demo-panel" data-demo-panel="wm:shortcut">
        <div class="demo-toolbar">
          <div class="segmented-control" role="group" aria-label="Evaluation Split">
            <button type="button" class="seg-btn is-active" data-wm-split="unmatched">Standard Unmatched Split</button>
            <button type="button" class="seg-btn" data-wm-split="matched">Matched Pixel-Trace (Same-Autoencoder)</button>
            <button type="button" class="seg-btn" data-wm-split="physics">Unseen-Generator Physics Ranking</button>
          </div>
        </div>
        <div id="wm-shortcut-stage"></div>
        <p class="demo-footnote">
          Source: <em>Realistic Is Not Real: From Pixels to Physics in Generated-Video Detection with a World Model</em> (Marteau et al., CVPR 2027, under review, first author). Full multi-GPU ViT-G fine-tuning reached AUROC 0.777 (below frozen matched-trace features), highlighting representation overfitting to generator traces.
        </p>
      </div>
    </div>
  </div>
</section>

<section id="systems" class="section section-alt">
  <div class="container">
    <div class="section-head">
      <h2>Selected Systems &amp; Open-Source Engineering</h2>
      <p class="section-intro">
        End-to-end engineering artifacts spanning reproducible clinical benchmarks, 3D vision pipelines, hospital data validation, and multi-GPU HPC infrastructure.
      </p>
    </div>

    <div class="systems-grid">
      <article class="system-card">
        <div class="system-head">
          <h3>Cross-Standard Clinical Agentic Benchmark</h3>
          <span class="sys-badge">IEEE BHI 2026</span>
        </div>
        <p>
          Reproducible SLURM evaluation harness spinning up ephemeral PostgreSQL (Raw EHR + OMOP CDM) and live HAPI FHIR R4 + SQL-on-FHIR servers per job to evaluate open-weight LLM agents across 857 questions and 10,000 patients.
        </p>
        <div class="system-foot">
          <span class="sys-stack">Python &middot; PostgreSQL &middot; HAPI FHIR &middot; vLLM</span>
          <a href="https://github.com/benoitmarteau/cross-standard-agentic-benchmark" target="_blank" rel="noopener noreferrer">GitHub &rarr;</a>
        </div>
      </article>

      <article class="system-card">
        <div class="system-head">
          <h3>SAM3 &rarr; SAM3D Pipeline &amp; Video OCR Tooling</h3>
          <span class="sys-badge">Open Source</span>
        </div>
        <p>
          Public text-prompted 2D segmentation to 3D mesh (<code>.glb</code>) pipeline combining Meta SAM3 and SAM3D with a web UI and Apptainer/SLURM cluster execution, plus a 5-engine video OCR extractor with Levenshtein deduplication.
        </p>
        <div class="system-foot">
          <span class="sys-stack">PyTorch &middot; SAM3/3D &middot; Apptainer &middot; SLURM</span>
          <a href="https://github.com/benoitmarteau/sam3-sam3d-pipeline" target="_blank" rel="noopener noreferrer">GitHub &rarr;</a>
        </div>
      </article>

      <article class="system-card">
        <div class="system-head">
          <h3>Python OHDSI DQD &amp; METRIC Validation</h3>
          <span class="sys-badge">22 Hospitals</span>
        </div>
        <p>
          Ported OHDSI Data Quality Dashboard SQL generation from R and rJava into Python for Microsoft Fabric lakehouses, enabling automated validation of 1,798 checks across up to 750M clinical data points and OMOP v5.4 migration auditing.
        </p>
        <div class="system-foot">
          <span class="sys-stack">Python &middot; SQL &middot; Spark &middot; MS Fabric &middot; OMOP v5.4</span>
          <a href="https://doi.org/10.1109/BHI67747.2025.11269482" target="_blank" rel="noopener noreferrer">Paper &rarr;</a>
        </div>
      </article>

      <article class="system-card">
        <div class="system-head">
          <h3>Multi-GPU World Model &amp; 8x H200 MoE Stack</h3>
          <span class="sys-badge">HPC Systems</span>
        </div>
        <p>
          Designed and operated 100+ parallel SLURM multi-GPU training and evaluation pipelines on Georgia Tech PACE-ICE (full ViT-G fine-tuning), plus local 8x H200 FP8 vLLM serving with FastMCP tool calling and workspace-scoped safety guards.
        </p>
        <div class="system-foot">
          <span class="sys-stack">PyTorch &middot; vLLM &middot; FastMCP &middot; Docker &middot; SLURM</span>
          <a href="https://github.com/benoitmarteau" target="_blank" rel="noopener noreferrer">Profile &rarr;</a>
        </div>
      </article>
    </div>
  </div>
</section>

<section id="publications" class="section">
  <div class="container">
    <div class="section-head">
      <h2>Publications</h2>
      <p class="section-intro">
        <strong>50 verified works</strong> (<strong>11 first or co-first author</strong>, <strong>2x IEEE Best Paper Awards</strong>, <strong>236 citations</strong>, h-index 9 as of December 2026) verified directly against official publisher portals and PubMed. Citations follow NLM / PubMed format; <code>*</code> marks verified equal contribution.
      </p>
    </div>

    <!-- Selected First-Author Under Review Callout -->
    <div class="under-review-box">
      <div class="ur-title">Selected First-Author Manuscripts Under Review (2)</div>
      <ol class="ur-list">
        <li>
          <strong>Marteau BL</strong>, et al. <em>Realistic Is Not Real: From Pixels to Physics in Generated-Video Detection with a World Model.</em> <span class="ur-venue">CVPR 2027, under review (first author).</span>
        </li>
        <li>
          <strong>Marteau BL</strong>, et al. <em>QAC: Data Quality-Aware Uncertainty Calibration for Trustworthy AI.</em> <span class="ur-venue">Under review (first author).</span>
        </li>
      </ol>
    </div>

    <!-- Filter & Search Controls -->
    <div class="pub-controls" aria-label="Filter publications">
      <div class="pub-filter-row" id="pub-role-filters">
        <button type="button" class="filter-pill is-active" data-pub-filter="all">All (50)</button>
        <button type="button" class="filter-pill" data-pub-filter="lead">First &amp; Co-First Author (11)</button>
        <button type="button" class="filter-pill" data-pub-filter="coauthor">Collaborative Work (39)</button>
        <button type="button" class="filter-pill filter-pill-gold" data-pub-filter="award">Best Paper Awards (2)</button>
        <button type="button" class="filter-pill" data-pub-filter="journal">Journals (8)</button>
        <button type="button" class="filter-pill" data-pub-filter="conf">Conferences &amp; Workshops (40)</button>
      </div>

      <div class="pub-search-row">
        <div class="pub-topic-row" id="pub-topic-filters">
          <button type="button" class="topic-pill is-active" data-topic="all">All Topics</button>
          <button type="button" class="topic-pill" data-topic="data">Data &amp; Standards</button>
          <button type="button" class="topic-pill" data-topic="llm">LLMs &amp; Agents</button>
          <button type="button" class="topic-pill" data-topic="xr">XR &amp; Digital Twins</button>
          <button type="button" class="topic-pill" data-topic="vision">Imaging &amp; Vision</button>
          <button type="button" class="topic-pill" data-topic="biosignals">Biosignals &amp; Omics</button>
        </div>
        <div class="pub-search-wrap">
          <input type="search" id="pub-search" class="pub-search-input" placeholder="Search title, co-author, venue (e.g. NeurIPS, ACL, FHIR)..." aria-label="Search publications">
          <span id="pub-count" class="pub-count">Showing 50 of 50</span>
        </div>
      </div>
    </div>

    <!-- Publication List (Rendered from _data/publications.yml) -->
    <div id="pub-list-container">
      {% assign current_year = "" %}
      {% for pub in site.data.publications %}
        {% assign pub_year = pub.year | append: "" %}
        {% if pub_year != current_year %}
          {% if current_year != "" %}
            </ul>
          </div>
          {% endif %}
          <div class="pub-year-group" data-year="{{ pub_year }}">
            <h3 class="publication-year-header">{{ pub_year }}</h3>
            <ul class="publication-list">
          {% assign current_year = pub_year %}
        {% endif %}

        <li class="publication-item{% if pub.award != '' %} is-award{% endif %}{% if pub.role == 'first' or pub.role == 'cofirst' %} is-lead{% endif %}"
            data-id="{{ pub.id }}"
            data-role="{{ pub.role }}"
            data-kind="{{ pub.kind }}"
            data-award="{% if pub.award != '' %}yes{% else %}no{% endif %}"
            data-tags="{{ pub.tags }}"
            data-title="{{ pub.title | escape }}"
            data-authors-plain="{{ pub.authors | strip_html | escape }}"
            data-venue="{{ pub.venue | escape }}"
            data-year="{{ pub.year }}"
            data-doi="{{ pub.doi }}"
            data-link="{{ pub.link }}">
          <div class="pub-badges">
            {% if pub.award != "" %}
              <span class="badge badge-award">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"></path></svg>
                {{ pub.award }}
              </span>
            {% endif %}
            {% if pub.role == "first" %}
              <span class="badge badge-lead">1st Author</span>
            {% elsif pub.role == "cofirst" %}
              <span class="badge badge-lead">Co-1st Author</span>
            {% endif %}
            {% if pub.kind == "journal" %}
              <span class="badge badge-kind">Journal</span>
            {% elsif pub.kind == "workshop" %}
              <span class="badge badge-kind">Workshop</span>
            {% elsif pub.kind == "preprint" %}
              <span class="badge badge-muted">Preprint</span>
            {% elsif pub.kind == "abstract" %}
              <span class="badge badge-muted">Abstract</span>
            {% endif %}
          </div>

          <div class="publication-title">
            {% if pub.link and pub.link != "" %}
              <a href="{{ pub.link }}" target="_blank" rel="noopener noreferrer">{{ pub.title }}</a>
            {% else %}
              <span>{{ pub.title }}</span>
            {% endif %}
          </div>

          <div class="publication-citation">
            <span class="pub-authors">{{ pub.authors }}.</span>
            <span class="pub-venue">{{ pub.venue }}</span>
            {% if pub.doi and pub.doi != "" %}
              <span class="pub-doi">doi: <a href="https://doi.org/{{ pub.doi }}" target="_blank" rel="noopener noreferrer">{{ pub.doi }}</a>.</span>
            {% endif %}
          </div>

          <div class="pub-action-links">
            {% if pub.link and pub.link != "" %}
              <a class="action-chip" href="{{ pub.link }}" target="_blank" rel="noopener noreferrer">Paper</a>
            {% endif %}
            {% if pub.pmid and pub.pmid != "" %}
              <a class="action-chip action-chip-pubmed" href="https://pubmed.ncbi.nlm.nih.gov/{{ pub.pmid }}/" target="_blank" rel="noopener noreferrer">PMID: {{ pub.pmid }}</a>
            {% endif %}
            {% if pub.pmcid and pub.pmcid != "" %}
              <a class="action-chip action-chip-pubmed" href="https://pmc.ncbi.nlm.nih.gov/articles/{{ pub.pmcid }}/" target="_blank" rel="noopener noreferrer">{{ pub.pmcid }}</a>
            {% endif %}
            <button type="button" class="action-chip action-chip-bib" data-copy-bib="{{ pub.id }}">Copy BibTeX</button>
          </div>
        </li>
      {% endfor %}
          </ul>
        </div>
    </div>

    <div id="pub-empty" class="pub-empty" hidden>
      No publications match the active filters. <button type="button" id="pub-reset-btn" class="link-btn">Reset filters</button>
    </div>
  </div>
</section>

<section id="awards" class="section section-alt">
  <div class="container">
    <div class="section-head">
      <h2>Honors, Grants &amp; Leadership</h2>
    </div>

    <div class="two-col-grid">
      <div>
        <h3 class="sub-heading">Honors, Awards &amp; Grants</h3>
        <ul class="awards-list">
          <li class="award-highlight">
            <strong>Best Paper Award, IEEE ICIR 2026</strong>: <em>BRIDGE: A Bidirectional Reality and Informatics Data GatEway for Closing the Clinical Workflow Loop in XR</em>
          </li>
          <li class="award-highlight">
            <strong>Best Paper Award, IEEE ICIR 2022</strong>: <em>IDTVR: A Novel Cloud Framework for an Interactive Digital Twin in Virtual Reality</em> (co-first author)
          </li>
          <li>
            <strong>NSF-EMBS-Google Young Professional NextGen Scholar Recognition</strong> (IEEE BHI 2025)
          </li>
          <li>
            <strong>Co-Wrote Funded 3-Year, $500K+ Research Grant Proposal</strong> (Georgia Tech &amp; Shriners Children's Phase II multi-hospital data harmonization &amp; AI)
          </li>
          <li>
            <strong>NSF Student Travel Award</strong> (IEEE BHI 2024)
          </li>
          <li>
            <strong>ECE-Coulter Shenzhen M.S. Fellowship</strong> (Georgia Tech, 2019)
          </li>
          <li>
            <strong>3rd Place, Dassault UAV Challenge (2017)</strong>: Team lead, Arts et M&eacute;tiers ParisTech (first team in the competition to use deep learning)
          </li>
        </ul>
      </div>

      <div>
        <h3 class="sub-heading">Leadership, Service &amp; Teaching</h3>
        <ul class="awards-list">
          <li>
            <strong>Co-Founder &amp; Co-Organizer, STAR-AI</strong> (Safe, Trustworthy, Actionable, Responsible AI at Georgia Tech): inaugural symposium (2024), IEEE BHI workshop (2025), and hackathon co-chair (2026)
          </li>
          <li>
            <strong>Lab Manager, Bio-MIBLab (Georgia Tech, 2022 to Present)</strong>: Manage SLURM GPU cluster and cloud infrastructure for a 50-person lab; mentor 20+ graduate and undergraduate researchers
          </li>
          <li>
            <strong>Young Professionals Co-Chair</strong>, IEEE International Conference on Biomedical and Health Informatics (BHI 2025)
          </li>
          <li>
            <strong>Teaching Assistant (12 Course Offerings Across 9 Semesters, 2022 to 2026)</strong>: Biomedical &amp; Health Informatics, Medical Image Processing (ECE/BMED 6780), and Bioengineering Statistics (BMED 2400)
          </li>
          <li>
            <strong>TI:GER Technology Entrepreneurship Program</strong> (Georgia Tech): three-semester commercialization program translating research to deployment
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section id="about" class="section">
  <div class="container">
    <div class="section-head">
      <h2>Background &amp; Technical Stack</h2>
    </div>

    <div class="two-col-grid">
      <div>
        <h3 class="sub-heading">Experience &amp; Education</h3>
        <ul class="timeline-list">
          <li>
            <div class="tl-head"><strong>Ph.D. Candidate, Electrical &amp; Computer Engineering</strong><span>2022 to Summer 2027 (expected)</span></div>
            <div class="tl-org">Georgia Institute of Technology (GPA 4.0/4.0) &middot; Bio-MIBLab (Dr. May D. Wang)</div>
            <p>Graduate Research Assistant and Lab Manager (volunteer researcher from Fall 2021).</p>
          </li>
          <li>
            <div class="tl-head"><strong>Research Volunteer, Coskun Lab</strong><span>Fall 2020 to Fall 2021</span></div>
            <div class="tl-org">Georgia Institute of Technology</div>
            <p>Single-cell spatial analysis of multiplexed immunofluorescence organelle imaging (3rd author, <em>Scientific Reports</em>, 2023).</p>
          </li>
          <li>
            <div class="tl-head"><strong>Software Engineer Intern, Cisco Systems</strong><span>Mar to Jul 2020</span></div>
            <div class="tl-org">Cyber Vision (Industrial IoT Security) &middot; Villeurbanne, France</div>
            <p>Trained an RNN for fleet-level time-series anomaly detection and investigated explainability signals triggering each alert.</p>
          </li>
          <li>
            <div class="tl-head"><strong>M.S. in ECE &amp; Dipl&ocirc;me d'Ing&eacute;nieur (Double Diploma)</strong><span>2016 to 2020</span></div>
            <div class="tl-org">Georgia Tech (M.S. 2019) &amp; Arts et M&eacute;tiers ParisTech (2016 to 2020)</div>
            <p>Fluent in English and French (native). Outside research: aerospace, robotics, drones, model trains, and piano.</p>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="sub-heading">Technical Stack</h3>
        <div class="skills-stack">
          <div class="skill-group">
            <h4>Programming</h4>
            <div class="chips">
              <span class="chip">Python</span>
              <span class="chip">SQL</span>
              <span class="chip">C#</span>
              <span class="chip">R</span>
              <span class="chip">Java</span>
              <span class="chip">JavaScript</span>
            </div>
          </div>

          <div class="skill-group">
            <h4>Machine Learning &amp; World Models</h4>
            <div class="chips">
              <span class="chip">PyTorch</span>
              <span class="chip">Hugging Face</span>
              <span class="chip">vLLM</span>
              <span class="chip">TensorFlow</span>
              <span class="chip">scikit-learn</span>
              <span class="chip">Video World Models (V-JEPA)</span>
              <span class="chip">Self-Supervised Learning</span>
              <span class="chip">Multimodal &amp; Diffusion Models</span>
              <span class="chip">Multi-GPU Fine-Tuning</span>
            </div>
          </div>

          <div class="skill-group">
            <h4>LLMs &amp; Evaluation</h4>
            <div class="chips">
              <span class="chip">LLM Agents</span>
              <span class="chip">Agent Evaluation &amp; Benchmarks</span>
              <span class="chip">Uncertainty Calibration</span>
              <span class="chip">Faithful Interpretability</span>
              <span class="chip">AI-Generated Video Detection</span>
              <span class="chip">Time-Series Anomaly Detection</span>
            </div>
          </div>

          <div class="skill-group">
            <h4>Data, Cloud &amp; Spatial Systems</h4>
            <div class="chips">
              <span class="chip">OMOP CDM v5.4</span>
              <span class="chip">FHIR / SQL-on-FHIR</span>
              <span class="chip">MIMIC-IV &amp; eICU</span>
              <span class="chip">Spark</span>
              <span class="chip">Microsoft Fabric</span>
              <span class="chip">Azure (IoT Hub, ML)</span>
              <span class="chip">Docker</span>
              <span class="chip">SLURM GPU Cluster</span>
              <span class="chip">Unity &amp; Meta Quest SDK</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
