---
layout: default
title: "Benoit L. Marteau"
description: "Ph.D. Candidate in Electrical and Computer Engineering at Georgia Tech researching self-supervised video world models, confound-controlled LLM and agent evaluation, uncertainty calibration, and clinical 3D/XR systems."
---

<section class="bio-section">
  <div class="container">
    <div class="bio-header">
      <div class="bio-text">
        <h1 class="bio-name">Benoit L. Marteau</h1>
        <p class="bio-affil">Ph.D. Candidate in Electrical &amp; Computer Engineering &middot; Georgia Institute of Technology</p>
        <p>
          Final-year ECE Ph.D. candidate at <strong>Georgia Tech</strong> (GPA 4.0/4.0, expected 2027), advised by Dr. May D. Wang and Lab Manager of the 50-person Bio-MIBLab. Dual M.S. in ECE from Georgia Tech and <em>Dipl&ocirc;me d'Ing&eacute;nieur</em> from <strong>Arts et M&eacute;tiers ParisTech</strong>; former Software Engineer Intern in industrial IoT ML security at <strong>Cisco Systems</strong>. <strong>Research thesis:</strong> building and evaluating AI systems that rely on real physical, clinical, and evidentiary structure rather than spurious shortcuts, spanning <strong>self-supervised video world models</strong>, <strong>confound-controlled LLM and agent evaluation</strong>, <strong>data-quality-aware uncertainty calibration</strong>, and <strong>multi-hospital data and 3D/XR systems</strong>.
        </p>
        <p>
          <strong>11 first or co-first peer-reviewed papers</strong> (50 verified works total, <strong>235+ citations</strong>, <strong>two IEEE ICIR Best Paper Awards</strong>); co-author at <strong>NeurIPS 2026</strong>, <strong>ACL 2026 Findings</strong>, <strong>EMNLP 2026</strong>, and <strong>IJCNLP-AACL 2026</strong>; two first-author manuscripts under review (including <strong>CVPR 2027</strong>). <em>Open to 2027 Research Scientist, Applied Scientist, and ML Engineer roles (Ph.D. internships and full-time; U.S. Citizen).</em>
        </p>
        <div class="bio-links">
          <a href="mailto:bmarteau3@gatech.edu">Email</a>
          <span class="bio-sep" aria-hidden="true">/</span>
          <a href="{{ '/assets/Benoit_Marteau_Resume.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">Resume (1-Page PDF)</a>
          <span class="bio-sep" aria-hidden="true">/</span>
          <a href="{{ '/assets/Benoit_Marteau_CV.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">Academic CV (PDF)</a>
          {% for item in site.data.social %}
            {% unless item.key == "email" %}
              <span class="bio-sep" aria-hidden="true">/</span>
              <a href="{{ item.url }}" target="_blank" rel="noopener noreferrer">{{ item.name }}</a>
            {% endunless %}
          {% endfor %}
        </div>
      </div>

      <div class="bio-photo">
        <picture>
          <source srcset="{{ '/assets/img/profile.webp' | relative_url }}" type="image/webp">
          <img src="{{ '/assets/img/profile.jpg' | relative_url }}" alt="Portrait of Benoit L. Marteau" width="184" height="184" fetchpriority="high">
        </picture>
      </div>
    </div>
  </div>
</section>

<section id="research" class="section">
  <div class="container">
    <h2 class="section-title">Research Direction</h2>
    <p class="section-lead">
      High benchmark accuracy often masks shortcut learning, whether video detectors exploiting autoencoder pixel traces, LLM agents failing silently across database interfaces, or noisy subsets inflating review scores. My work connects three stages into one research program:
    </p>

    <div class="research-diagram-wrap">
      <svg viewBox="0 0 840 162" role="img" aria-label="Three-stage research program: Signal and Data Fidelity, Dynamics Evaluation and Calibration, and Actionable 3D/XR and Clinical Tools">
        <defs>
          <marker id="stage-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#334155"></path>
          </marker>
        </defs>

        <!-- Stage 1 -->
        <rect x="4" y="8" width="258" height="146" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.2"></rect>
        <text x="18" y="34" font-size="12.5" font-weight="700" fill="#0f172a">1. Signal &amp; Data Fidelity</text>
        <line x1="18" y1="45" x2="248" y2="45" stroke="#99f6e4" stroke-width="1"></line>
        <text x="18" y="68" font-size="10.6" fill="#0f172a">24,769 pixel-matched videos (85 gen.)</text>
        <text x="18" y="96" font-size="10.6" fill="#0f172a">22-hospital Python DQD (750M pts, 1,798 tests)</text>
        <text x="18" y="124" font-size="10.6" fill="#0f172a">MENDR EEG (NeurIPS 26) &amp; sFID 3.5x (BCB 23)</text>

        <!-- Arrow 1 -> 2 -->
        <line x1="266" y1="81" x2="286" y2="81" stroke="#334155" stroke-width="1.6" marker-end="url(#stage-arrow)"></line>

        <!-- Stage 2 -->
        <rect x="291" y="8" width="258" height="146" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.2"></rect>
        <text x="305" y="34" font-size="12.5" font-weight="700" fill="#0f172a">2. Dynamics, Eval &amp; Calibration</text>
        <line x1="305" y1="45" x2="535" y2="45" stroke="#bfdbfe" stroke-width="1"></line>
        <text x="305" y="68" font-size="10.6" fill="#0f172a">V-JEPA 2.1 physics vs. pixels (CVPR 27*)</text>
        <text x="305" y="96" font-size="10.6" fill="#0f172a">600K+ LLM agent traces (BHI 26) &amp; 27.6K audit</text>
        <text x="305" y="124" font-size="10.6" fill="#0f172a">QAC calibration* &amp; Tree-of-Evidence (ACL 26)</text>

        <!-- Arrow 2 -> 3 -->
        <line x1="553" y1="81" x2="573" y2="81" stroke="#334155" stroke-width="1.6" marker-end="url(#stage-arrow)"></line>

        <!-- Stage 3 -->
        <rect x="578" y="8" width="258" height="146" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="1.2"></rect>
        <text x="592" y="34" font-size="12.5" font-weight="700" fill="#0f172a">3. Actionable 3D/XR &amp; Clinical Tools</text>
        <line x1="592" y1="45" x2="822" y2="45" stroke="#fde68a" stroke-width="1"></line>
        <text x="592" y="68" font-size="10.6" fill="#0f172a">aim2_compare notes-vs-EHR cohort audit</text>
        <text x="592" y="96" font-size="10.6" fill="#0f172a">Quest 3 XR &amp; digital twins (2x ICIR Best Paper)</text>
        <text x="592" y="124" font-size="10.6" fill="#0f172a">Open-source SAM3 -&gt; SAM3D (.glb)</text>
      </svg>
    </div>

    <div class="direction-list">
      <div class="direction-item">
        <p><strong>Video World Models &amp; Physical Dynamics.</strong> Built a 24,769-video, 85-generator benchmark testing whether frozen self-supervised V-JEPA 2.1 representations separate physical dynamics from generator pixel traces (CVPR 2027, under review, first author). Under same-autoencoder controls, a pixel detector drops from 0.86 to 0.61 AUROC and naive probes drop from 0.81 to 0.56, while matched-trace V-JEPA retains 0.67 to 0.69 AUROC (vs. 0.50 chance) and a physics probe flags unseen-generator violations (0.64 AUROC). Full multi-GPU H200 ViT-G fine-tuning (0.777) underperforms frozen features by overfitting to low-level traces.</p>
      </div>
      <div class="direction-item">
        <p><strong>Confound-Controlled LLM Evaluation &amp; Uncertainty Calibration.</strong> Built an 857-question clinical agentic AI benchmark (600K+ vLLM traces across 10 open-weight LLMs on multi-H200 over 10,000 MIMIC-IV patients; IEEE BHI 2026, first author) showing that healthcare data standards shift retrieval F1 by 0.44 to 0.60 versus at most 0.24 from agentic techniques. Created QAC data-quality-aware post-hoc calibration (lowest Brier score on 3 of 5 datasets across 9 calibrators; first author, under review), ran matched-sparsity multimodal evaluation for <em>Tree-of-Evidence</em> (ACL 2026 Findings, 2nd author), and audited sampling confounds across 27,638 OpenReview papers (AUC 0.74 to 0.50).</p>
      </div>
      <div class="direction-item">
        <p><strong>Multi-Hospital Data Foundations &amp; 3D/XR Clinical Interfaces.</strong> Ported 1,798 OHDSI Data Quality Dashboard SQL checks from R and Java to Python on Microsoft Fabric across the 22-hospital Shriners Children's warehouse (up to 750M data points; IEEE BHI 2024 &amp; 2025, first author), tracking OMOP CDM v5.4 pass-rate gains from 84.78% to 88.88% (conformance 80.73% to 88.09%) and co-writing a funded 3-year $500K+ grant. Extended this foundation to clinician notes-vs-EHR cohort concordance (<code>aim2_compare</code>), multi-site EEG harmonization (<em>MENDR</em>, NeurIPS 2026), pathology diffusion synthesis (3.5x sFID cut, ACM BCB 2023), and Meta Quest 3 clinical XR and cloud-IoT digital twins (IEEE Pulse 2026; 2x IEEE ICIR Best Paper Awards).</p>
      </div>
    </div>

    <p class="ongoing-note">
      <strong>Ongoing 2026-2027 trajectory:</strong> developing causal and autoregressive video world models (extending V-JEPA), with applications to video understanding and embodied agents across 100+ NVIDIA H200/H100 SLURM jobs; mechanistic block-level inspection (<code>WM-Explainer</code> PyTorch forward hooks on H200, <code>cos = 1.0000</code>); and full-corpus evaluation and data-quality-aware uncertainty calibration.
    </p>
  </div>
</section>

<section id="demos" class="section">
  <div class="container">
    <h2 class="section-title">Interactive Research Demos &amp; Open-Source Code</h2>
    <div class="demo-list">
      <div class="demo-entry">
        <div class="demo-entry-title">Shriners Multi-Hospital Data Quality &amp; Notes-vs-EHR Concordance Studio</div>
        <p class="demo-entry-desc">
          Interactive audit of 21 OHDSI Data Quality Dashboard check types versus the European EHDEN network alongside the OMOP CDM v5.4 upgrade across 22 Shriners Children's hospitals on Microsoft Fabric (1,798 Python-generated SQL checks, up to 750M rows). Includes an interactive port of <code>aim2_compare</code> demonstrating 7-tier Athena vocabulary matching and 15-category clinician notes-vs-EHR cohort concordance on 100% synthetic <code>Synthea</code> records (zero PHI).
        </p>
        <div class="demo-entry-links">
          <a class="inline-link-pill" href="{{ '/demos/shriners-data-quality/' | relative_url }}">Launch Interactive Demo &rarr;</a>
          <a href="https://doi.org/10.1109/BHI67747.2025.11269482" target="_blank" rel="noopener noreferrer">IEEE BHI 2025</a>
          <a href="https://doi.org/10.1109/BHI62660.2024.10913573" target="_blank" rel="noopener noreferrer">IEEE BHI 2024</a>
        </div>
      </div>

      <div class="demo-entry">
        <div class="demo-entry-title">Cross-Standard Clinical Agentic AI Benchmark Explorer</div>
        <p class="demo-entry-desc">
          Interactive explorer for our IEEE BHI 2026 benchmark spanning 857 clinical questions, 10,000 MIMIC-IV patients, and 600K+ vLLM traces across 10 LLMs comparing Raw EHR SQL, OMOP Source, OMOP Concept, SQL-on-FHIR, and FHIR REST. Inspect 10 agentic techniques, controlled interface and vocabulary ablations, clinical failure modes, and side-by-side query translations.
        </p>
        <div class="demo-entry-links">
          <a class="inline-link-pill" href="{{ '/demos/clinical-agent-benchmark/' | relative_url }}">Launch Interactive Benchmark &rarr;</a>
          <a href="https://github.com/benoitmarteau/cross-standard-agentic-benchmark" target="_blank" rel="noopener noreferrer">GitHub Code</a>
          <a href="https://openreview.net/forum?id=VCtNPy6mYz" target="_blank" rel="noopener noreferrer">OpenReview</a>
        </div>
      </div>

      <div class="demo-entry">
        <div class="demo-entry-title">Open-Source SAM3 to SAM3D Pipeline &amp; Multimodal Grounding</div>
        <p class="demo-entry-desc">
          Text-prompted 2D segmentation to 3D mesh (<code>.glb</code>) extraction pipeline combining Meta SAM3 and SAM3D with a lightweight browser viewer and Apptainer/SLURM support. Paired with merged CXR/ECG engineering PRs in <em>Tree-of-Evidence</em> (ACL 2026 Findings) and containerized reproducible releases for two IJCNLP-AACL 2026 papers.
        </p>
        <div class="demo-entry-links">
          <a class="inline-link-pill" href="https://github.com/benoitmarteau/sam3-sam3d-pipeline" target="_blank" rel="noopener noreferrer">SAM3-SAM3D GitHub &rarr;</a>
          <a href="https://doi.org/10.18653/v1/2026.findings-acl.1460" target="_blank" rel="noopener noreferrer">Tree-of-Evidence (ACL 2026 Findings)</a>
          <a href="https://doi.org/10.18653/2026.aacl-long.224" target="_blank" rel="noopener noreferrer">IJCNLP-AACL 2026</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="selected-publications" class="section">
  <div class="container">
    <h2 class="section-title">Selected Publications</h2>
    <div class="selected-pub-list">

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <img src="{{ '/assets/img/papers/cvpr2027_worldmodel.webp' | relative_url }}" alt="Overview figure for Realistic Is Not Real generated-video world model benchmark" loading="lazy">
        </div>
        <div class="pub-body">
          <div class="pub-row-title">Realistic Is Not Real: From Pixels to Physics in Generated-Video Detection with a World Model</div>
          <div class="pub-row-authors"><strong>Marteau BL</strong>, et al.</div>
          <div class="pub-row-venue">
            <span>CVPR 2027 (under review)</span>
            <span class="tag tag-lead">1st Author</span>
          </div>
          <p class="pub-row-takeaway">
            Across 24,769 videos and 85 generators, same-autoencoder controls collapse pixel detectors (0.86 to 0.61 AUROC) and naive probes (0.81 to 0.56), while matched-trace V-JEPA 2.1 holds 0.67 to 0.69 AUROC and flags unseen-generator physics violations (0.64 AUROC).
          </p>
          <div class="pub-row-links">
            <span class="tag tag-muted">Under review</span>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <img src="{{ '/assets/img/papers/qac_calibration.webp' | relative_url }}" alt="Framework figure for QAC data quality-aware uncertainty calibration" loading="lazy">
        </div>
        <div class="pub-body">
          <div class="pub-row-title">QAC: Data Quality-Aware Uncertainty Calibration for Trustworthy AI</div>
          <div class="pub-row-authors"><strong>Marteau BL</strong>, et al.</div>
          <div class="pub-row-venue">
            <span>Under review (first author)</span>
            <span class="tag tag-lead">1st Author</span>
          </div>
          <p class="pub-row-takeaway">
            Post-hoc uncertainty calibration conditioned on sample-level data quality signals, achieving the lowest Brier score on 3 of 5 datasets across 9 calibrators without retraining the underlying predictor.
          </p>
          <div class="pub-row-links">
            <span class="tag tag-muted">Under review</span>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <img src="{{ '/assets/img/papers/bhi2026_agents.webp' | relative_url }}" alt="Benchmark architecture figure for IEEE BHI 2026 clinical agentic AI study" loading="lazy">
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://openreview.net/forum?id=VCtNPy6mYz" target="_blank" rel="noopener noreferrer">Benchmarking Clinical Agentic AI Retrieval Across Healthcare Data Standards</a>
          </div>
          <div class="pub-row-authors"><strong>Marteau BL</strong>, Li C, Liang Y, Tan SQY, Nnamdi MC, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE EMBS Int. Conf. on Biomedical and Health Informatics (BHI), 2026</span>
            <span class="tag tag-lead">1st Author</span>
          </div>
          <p class="pub-row-takeaway">
            600K+ multi-H200 vLLM traces across 10 LLMs, 857 questions, and 10,000 MIMIC-IV patients show healthcare data standards shift retrieval F1 by 0.44 to 0.60, outweighing any tested agentic technique (+0.24 max).
          </p>
          <div class="pub-row-links">
            <a href="https://openreview.net/forum?id=VCtNPy6mYz" target="_blank" rel="noopener noreferrer">Paper</a>
            <a href="{{ '/demos/clinical-agent-benchmark/' | relative_url }}">Interactive Benchmark</a>
            <a href="https://github.com/benoitmarteau/cross-standard-agentic-benchmark" target="_blank" rel="noopener noreferrer">GitHub Code</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <img src="{{ '/assets/img/papers/acl2026_toe.webp' | relative_url }}" alt="Overview figure for Tree-of-Evidence multimodal grounding" loading="lazy">
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.18653/v1/2026.findings-acl.1460" target="_blank" rel="noopener noreferrer">Tree-of-Evidence: Efficient "System 2" Search for Faithful Multimodal Grounding</a>
          </div>
          <div class="pub-row-authors">Nnamdi MC, <strong>Marteau BL</strong>, Zhong Y, Tamo JB, Wang MD</div>
          <div class="pub-row-venue">
            <span>Findings of the Association for Computational Linguistics (ACL), 2026</span>
            <span class="tag tag-muted">2nd Author</span>
          </div>
          <p class="pub-row-takeaway">
            Sparse evidence search for multimodal clinical grounding; matched-sparsity evaluation across 8 LLMs (1B to 70B) retains 98%+ AUROC from 5 evidence units and shows a 109M model beating zero-shot 70B LLMs.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.18653/v1/2026.findings-acl.1460" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <img src="{{ '/assets/img/papers/neurips2026_mendr.webp' | relative_url }}" alt="Architecture figure for MENDR channel-agnostic EEG foundation model" loading="lazy">
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://openreview.net/forum?id=pf1CbF5JeQ" target="_blank" rel="noopener noreferrer">MENDR: Manifold-Embedded Neural Data Representations for Channel-Agnostic EEG Foundation Modeling</a>
          </div>
          <div class="pub-row-authors">Chen M*, Nnamdi MC*, <strong>Marteau BL</strong>, Tan SQY, Tamo JB, Wang MD</div>
          <div class="pub-row-venue">
            <span>Advances in Neural Information Processing Systems (NeurIPS), 2026</span>
            <span class="tag tag-muted">3rd Author</span>
          </div>
          <p class="pub-row-takeaway">
            Manifold-embedded EEG representations harmonizing variable clinical electrode montages across hospital cohorts into a shared channel-agnostic foundation space.
          </p>
          <div class="pub-row-links">
            <a href="https://openreview.net/forum?id=pf1CbF5JeQ" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <img src="{{ '/assets/img/papers/bhi2025_shriners.webp' | relative_url }}" alt="Architecture figure for Shriners multi-hospital OMOP data quality implementation study" loading="lazy">
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/BHI67747.2025.11269482" target="_blank" rel="noopener noreferrer">An AI Implementation Science Study to Improve Trustworthy Data in a Large Healthcare System</a>
          </div>
          <div class="pub-row-authors"><strong>Marteau BL</strong>, Hornback A, Tan SQY, Lowson C, Woloff J, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE EMBS Int. Conf. on Biomedical and Health Informatics (BHI), 2025</span>
            <span class="tag tag-lead">1st Author</span>
          </div>
          <p class="pub-row-takeaway">
            Ported 1,798 OHDSI DQD SQL checks from R/Java to Python on Microsoft Fabric across 22 Shriners Children's hospitals (up to 750M data points), raising OMOP CDM v5.4 pass rates from 84.78% to 88.88% (conformance 80.73% to 88.09%).
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/BHI67747.2025.11269482" target="_blank" rel="noopener noreferrer">Paper</a>
            <a href="{{ '/demos/shriners-data-quality/' | relative_url }}">Interactive Demo</a>
            <a href="https://doi.org/10.1109/BHI62660.2024.10913573" target="_blank" rel="noopener noreferrer">BHI 2024 Predecessor</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <img src="{{ '/assets/img/papers/icir2025_exr.webp' | relative_url }}" alt="Meta Quest 3 clinical EHR and 3D spine visualization figure from EXR" loading="lazy">
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/ICIR68135.2025.11361561" target="_blank" rel="noopener noreferrer">EXR: An Interactive Immersive EHR Visualization in Extended Reality</a>
          </div>
          <div class="pub-row-authors"><strong>Marteau BL*</strong>, Tan SQY*, Li J, Hornback A, Zhong Y, Wang S, Lowson C, Woloff J, Pahys JM, Hwang SW, Hilton C, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE 4th Int. Conf. on Intelligent Reality (ICIR), 2025</span>
            <span class="tag tag-lead">Co-1st Author</span>
          </div>
          <p class="pub-row-takeaway">
            Immersive clinical system on Meta Quest 3 linking structured FHIR patient records with an existing 3D spine CT segmentation workflow for interactive surgical review.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR68135.2025.11361561" target="_blank" rel="noopener noreferrer">Paper</a>
            <a href="https://doi.org/10.1109/MPULS.2026.3716805" target="_blank" rel="noopener noreferrer">IEEE Pulse 2026 Spine Metaverse (1st Author)</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <img src="{{ '/assets/img/papers/icir2026_bridge.webp' | relative_url }}" alt="Bidirectional XR-FHIR gateway architecture figure from BRIDGE" loading="lazy">
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/ICIR70631.2026.11628125" target="_blank" rel="noopener noreferrer">BRIDGE: A Bidirectional Reality and Informatics Data GatEway for Closing the Clinical Workflow Loop in XR</a>
          </div>
          <div class="pub-row-authors">Liang Y, Tan SQY, <strong>Marteau B</strong>, Hornback A, Sathu H, Pahys JM, Hwang SW, Brenn B, Hilton C, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE 5th Int. Conf. on Intelligent Reality (ICIR), 2026</span>
            <span class="tag tag-award">Best Paper Award</span>
            <span class="tag tag-muted">3rd Author</span>
          </div>
          <p class="pub-row-takeaway">
            Bidirectional XR-to-FHIR clinical gateway building on our EXR architecture so in-headset clinical measurements and annotations synchronize back to live EHR workflows.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR70631.2026.11628125" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <img src="{{ '/assets/img/papers/bcb2023_cartography.webp' | relative_url }}" alt="Dataset cartography and diffusion versus GAN pathology figure from ACM BCB 2023" loading="lazy">
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1145/3584371.3612980" target="_blank" rel="noopener noreferrer">Choice Over Effort: Mapping and Diagnosing Augmented Whole Slide Image Datasets with Training Dynamics</a>
          </div>
          <div class="pub-row-authors">Shi W*, <strong>Marteau BL*</strong>, Giuste FO, Wang MD</div>
          <div class="pub-row-venue">
            <span>14th ACM Int. Conf. on Bioinformatics, Computational Biology and Health Informatics (BCB), 2023</span>
            <span class="tag tag-lead">Co-1st Author</span>
          </div>
          <p class="pub-row-takeaway">
            Training-dynamics dataset cartography for augmented whole-slide pathology classification showing diffusion synthesis reduces sFID 3.5x compared to GANs (97.6 vs. 337.7).
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1145/3584371.3612980" target="_blank" rel="noopener noreferrer">Paper</a>
            <a href="https://doi.org/10.1109/ISBI60581.2025.10981135" target="_blank" rel="noopener noreferrer">IEEE ISBI 2025 Virtual H&amp;E (Co-1st Author)</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <img src="{{ '/assets/img/papers/icir2022_idtvr.webp' | relative_url }}" alt="Cloud-IoT interactive digital twin framework figure from IDTVR" loading="lazy">
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/ICIR55739.2022.00020" target="_blank" rel="noopener noreferrer">IDTVR: A Novel Cloud Framework for an Interactive Digital Twin in Virtual Reality</a>
          </div>
          <div class="pub-row-authors">Zhong Y*, <strong>Marteau BL*</strong>, Hornback A, Zhu Y, Shi W, Giuste FO, Krzak JJ, Graf A, Chafetz R, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE 2nd Int. Conf. on Intelligent Reality (ICIR), 2022</span>
            <span class="tag tag-award">Best Paper Award</span>
            <span class="tag tag-lead">Co-1st Author</span>
          </div>
          <p class="pub-row-takeaway">
            Cloud-IoT interactive digital twin architecture combining ESP32 sensor telemetry over Azure IoT Hub with 1:1 photogrammetry models in Unity VR.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR55739.2022.00020" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

    </div>
  </div>
</section>

<section id="publications" class="section">
  <div class="container">
    <h2 class="section-title">Full Publication List (50 Verified Works)</h2>
    <p class="section-lead">
      Verified against official publisher portals and PubMed in NLM format (<strong>11 first or co-first</strong>, <strong>2 Best Paper Awards</strong>, <strong>8 journals</strong>, <strong>235+ citations</strong>). <code>*</code> marks verified equal contribution; two first-author manuscripts under review appear in Selected Publications above.
    </p>

    <div class="pub-controls-inline" aria-label="Filter publications">
      <div class="pub-filter-tabs" id="pub-role-filters" role="group" aria-label="Publication categories">
        <button type="button" class="filter-tab is-active" data-pub-filter="all">All (50)</button>
        <button type="button" class="filter-tab" data-pub-filter="lead">First &amp; Co-First (11)</button>
        <button type="button" class="filter-tab" data-pub-filter="award">Best Paper Awards (2)</button>
        <button type="button" class="filter-tab" data-pub-filter="journal">Journals (8)</button>
      </div>
      <div class="pub-search-wrap">
        <input type="search" id="pub-search" class="pub-search-input" placeholder="Search title, author, venue..." aria-label="Search publications">
        <span id="pub-count" class="pub-count">Showing 50 of 50</span>
      </div>
    </div>

    <div id="pub-list-container">
      {% assign current_year = "" %}
      {% for pub in site.data.publications %}
        {% assign pub_year = pub.year | append: "" %}
        {% if pub_year != current_year %}
          {% if current_year != "" %}
            </ul>
          </div>
          {% endif %}
          <div class="publication-year-group" data-year="{{ pub_year }}">
            <h3 class="publication-year-header">{{ pub_year }}</h3>
            <ul class="publication-list">
          {% assign current_year = pub_year %}
        {% endif %}

        <li class="publication-item"
            data-id="{{ pub.id }}"
            data-role="{{ pub.role }}"
            data-kind="{{ pub.kind }}"
            data-award="{% if pub.award != '' %}yes{% else %}no{% endif %}"
            data-title="{{ pub.title | escape }}"
            data-authors-plain="{{ pub.authors | strip_html | escape }}"
            data-venue="{{ pub.venue | escape }}"
            data-year="{{ pub.year }}"
            data-doi="{{ pub.doi }}"
            data-link="{{ pub.link }}">
          <div class="pub-title-line">
            {% if pub.link and pub.link != "" %}
              <a href="{{ pub.link }}" target="_blank" rel="noopener noreferrer">{{ pub.title }}</a>
            {% else %}
              <span>{{ pub.title }}</span>
            {% endif %}
            {% if pub.award != "" %}
              <span class="tag tag-award">{{ pub.award }}</span>
            {% endif %}
            {% if pub.role == "first" %}
              <span class="tag tag-lead">1st Author</span>
            {% elsif pub.role == "cofirst" %}
              <span class="tag tag-lead">Co-1st Author</span>
            {% endif %}
            {% if pub.kind == "journal" %}
              <span class="tag tag-muted">Journal</span>
            {% endif %}
          </div>
          <div class="pub-meta-line">
            {{ pub.authors }}. <em>{{ pub.venue }}</em>{% if pub.doi and pub.doi != "" %} doi: <a href="https://doi.org/{{ pub.doi }}" target="_blank" rel="noopener noreferrer">{{ pub.doi }}</a>.{% endif %}
          </div>
          <div class="pub-links-inline">
            {% if pub.link and pub.link != "" %}
              <a href="{{ pub.link }}" target="_blank" rel="noopener noreferrer">Paper</a>
            {% endif %}
            {% if pub.pmid and pub.pmid != "" %}
              <a href="https://pubmed.ncbi.nlm.nih.gov/{{ pub.pmid }}/" target="_blank" rel="noopener noreferrer">PMID: {{ pub.pmid }}</a>
            {% endif %}
            {% if pub.pmcid and pub.pmcid != "" %}
              <a href="https://pmc.ncbi.nlm.nih.gov/articles/{{ pub.pmcid }}/" target="_blank" rel="noopener noreferrer">{{ pub.pmcid }}</a>
            {% endif %}
            <button type="button" class="bib-btn" data-copy-bib="{{ pub.id }}">BibTeX</button>
          </div>
        </li>
      {% endfor %}
          </ul>
        </div>
    </div>

    <div id="pub-empty" class="pub-empty" hidden>
      No publications match the active filters. <button type="button" id="pub-reset-btn" class="pub-reset-btn">Reset filters</button>
    </div>
  </div>
</section>

<section id="background" class="section">
  <div class="container">
    <h2 class="section-title">Experience, Honors &amp; Technical Stack</h2>

    <div class="bg-two-col">
      <div class="bg-col">
        <h3>Education &amp; Experience</h3>
        <ul class="cv-list">
          <li class="cv-item">
            <div class="cv-head">
              <strong>Ph.D. Candidate, Electrical &amp; Computer Engineering</strong>
              <span class="cv-date">2022 to Expected 2027</span>
            </div>
            <div class="cv-org">Georgia Institute of Technology (GPA 4.0/4.0) &middot; Bio-MIBLab (Dr. May D. Wang)</div>
            <p class="cv-desc">Graduate Research Assistant and Lab Manager (volunteer researcher from Fall 2021). Manage NVIDIA H200/H100 SLURM GPU cluster, Apptainer/Docker workflows, and Azure cloud infrastructure for a 50-person lab; mentor 20+ graduate and undergraduate researchers.</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Research Volunteer, Coskun Lab</strong>
              <span class="cv-date">Fall 2020 to Fall 2021</span>
            </div>
            <div class="cv-org">Georgia Institute of Technology</div>
            <p class="cv-desc">Single-cell spatial analysis of 10 organelle proteins in stem cells (3rd author, <em>Scientific Reports</em>, 2023).</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Software Engineer Intern, Cisco Systems</strong>
              <span class="cv-date">Mar to Jul 2020</span>
            </div>
            <div class="cv-org">Cyber Vision (Industrial IoT Security) &middot; Villeurbanne, France</div>
            <p class="cv-desc">Evaluated RNN models for automated time-series anomaly detection across industrial machine clusters, and applied interpretable AI (SHAP values) to pinpoint both the features and specific machines impacted.</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>M.S. in ECE &amp; Dipl&ocirc;me d'Ing&eacute;nieur (Double Diploma)</strong>
              <span class="cv-date">2016 to 2020</span>
            </div>
            <div class="cv-org">Georgia Tech (M.S. 2019) &amp; Arts et M&eacute;tiers ParisTech (2016 to 2020)</div>
            <p class="cv-desc">TI:GER Technology Entrepreneurship Program at Georgia Tech. Native French and fluent English.</p>
          </li>
        </ul>
      </div>

      <div class="bg-col">
        <h3>Honors, Grants &amp; Academic Service</h3>
        <ul class="cv-list">
          <li class="cv-item">
            <div class="cv-head">
              <strong>2x IEEE ICIR Best Paper Awards</strong>
              <span class="cv-date">2022, 2026</span>
            </div>
            <p class="cv-desc"><em>IDTVR</em> (2022, co-first author) and <em>BRIDGE</em> (2026, 3rd author).</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Funded 3-Year, $500K+ Shriners Grant</strong>
              <span class="cv-date">Phase II</span>
            </div>
            <p class="cv-desc">Co-wrote proposal for Georgia Tech and Shriners Children's multi-hospital data harmonization and AI.</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Awards &amp; Fellowships</strong>
              <span class="cv-date">2017 to 2025</span>
            </div>
            <p class="cv-desc">NSF-EMBS-Google Young Professional NextGen Scholar (IEEE BHI 2025); NSF Student Travel Award (IEEE BHI 2024); ECE-Coulter Shenzhen M.S. Fellowship (Georgia Tech, 2019); 3rd Place, Dassault UAV Challenge (2017, team lead, Arts et M&eacute;tiers ParisTech).</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>STAR-AI Co-Founder &amp; IEEE BHI 2025 YP Co-Chair</strong>
              <span class="cv-date">2024 to 2026</span>
            </div>
            <p class="cv-desc">Co-founder and co-organizer of STAR-AI at Georgia Tech (2024 symposium, 2025 IEEE BHI workshop, 2026 hackathon co-chair); Young Professionals Co-Chair, IEEE BHI 2025.</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Teaching Assistant (12 Course Offerings, 9 Semesters)</strong>
              <span class="cv-date">2022 to 2026</span>
            </div>
            <p class="cv-desc">Biomedical &amp; Health Informatics, Medical Image Processing (ECE/BMED 6780), and Bioengineering Statistics (BMED 2400).</p>
          </li>
        </ul>
      </div>
    </div>

    <div class="tech-stack-wrap">
      <h3>Technical Stack</h3>
      <dl class="tech-stack-dl">
        <dt>ML &amp; Evaluation</dt>
        <dd>PyTorch, Hugging Face, vLLM, V-JEPA video world models, self-supervised learning, multi-GPU fine-tuning, diffusion models &amp; GANs, LLM agent evaluation, post-hoc uncertainty calibration, dataset cartography, SHAP.</dd>

        <dt>Data, HPC &amp; Cloud</dt>
        <dd>Python, SQL, R, Java, JavaScript, SLURM (NVIDIA H200/H100), Apptainer, Docker, DuckDB, Streamlit, Microsoft Fabric, Azure (Container Apps, IoT Hub), PostgreSQL, OMOP CDM v5.4, FHIR &amp; SQL-on-FHIR.</dd>

        <dt>3D &amp; XR</dt>
        <dd>Unity, C#, Meta Quest SDK (Quest 3), SAM3 / SAM3D (.glb), photogrammetry, ESP32 sensor streaming.</dd>
      </dl>
    </div>
  </div>
</section>
