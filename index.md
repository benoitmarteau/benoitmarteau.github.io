---
layout: default
title: "Benoit L. Marteau"
description: "Ph.D. Candidate in Electrical and Computer Engineering at Georgia Tech researching self-supervised video and 3D world models, generative medical imaging, data-aware calibration, and 3D/XR digital twins."
---

<section class="bio-section">
  <div class="container">
    <div class="bio-header">
      <div class="bio-text">
        <h1 class="bio-name">Benoit L. Marteau</h1>
        <p class="bio-affil">Ph.D. Candidate in Electrical &amp; Computer Engineering &middot; Georgia Institute of Technology</p>
        <p>
          Ph.D. Candidate in Electrical and Computer Engineering at <strong>Georgia Institute of Technology</strong> (Bio-MIBLab, advised by Dr. May D. Wang; GPA 4.0/4.0, expected 2027), with a dual M.S. in ECE from Georgia Tech and <em>Dipl&ocirc;me d'Ing&eacute;nieur</em> from <strong>Arts et M&eacute;tiers ParisTech</strong>, and prior industry experience as a Software Engineer Intern in industrial IoT ML security at <strong>Cisco Systems</strong>. My first-author research spans <strong>self-supervised video and 3D world models</strong>, <strong>generative medical imaging and dataset cartography</strong>, <strong>data-aware uncertainty calibration and multi-hospital data infrastructure</strong>, and <strong>3D/XR digital twins</strong>. Currently, I am developing causal and autoregressive video world models (extending V-JEPA), with applications to video understanding and embodied agents.
        </p>
        <p>
          <strong>11 peer-reviewed first or co-first publications</strong> plus <strong>2 first-author manuscripts under review</strong>, within <strong>50 total publications and preprints</strong> (<strong>235+ citations</strong>, including <strong>2 IEEE ICIR Best Paper Awards</strong>: 1 co-first and 1 third author), alongside co-authored papers at <strong>NeurIPS 2026</strong>, <strong>EMNLP 2026</strong>, <strong>ACL 2026 Findings</strong>, and <strong>IJCNLP-AACL 2026</strong>. <em>Open to 2027 Research Scientist, Applied Scientist, and ML Engineer roles (Ph.D. internships and full-time; U.S. Citizen).</em>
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
      Modern AI models often achieve strong aggregate scores by exploiting shortcuts: video detectors latch onto autoencoder pixel traces, generative pipelines inherit noisy training slices, and clinical agents break silently across hospital data schemas. My first-author research connects representation fidelity, data-aware reliability, and interactive 3D deployment into one coherent program:
    </p>

    <div class="research-diagram-wrap">
      <svg viewBox="0 0 840 162" role="img" aria-label="Three-stage research program: World Models and Imaging Fidelity, Calibration and Multi-Hospital Infrastructure, and 3D/XR Biomedical Digital Twins">
        <defs>
          <marker id="stage-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#334155"></path>
          </marker>
        </defs>

        <!-- Stage 1 -->
        <rect x="4" y="8" width="258" height="146" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.2"></rect>
        <text x="18" y="34" font-size="12.5" font-weight="700" fill="#0f172a">1. World Models &amp; Imaging</text>
        <line x1="18" y1="45" x2="248" y2="45" stroke="#99f6e4" stroke-width="1"></line>
        <text x="18" y="68" font-size="10.6" fill="#0f172a">V-JEPA 2.1 physics (24,769 videos, 85 gen.)</text>
        <text x="18" y="96" font-size="10.6" fill="#0f172a">187M 3D Temporal Vol-JEPA (4x H200)</text>
        <text x="18" y="124" font-size="10.6" fill="#0f172a">sFID 3.5x (BCB 23) &amp; Virtual H&amp;E (ISBI 25)</text>

        <!-- Arrow 1 -> 2 -->
        <line x1="266" y1="81" x2="286" y2="81" stroke="#334155" stroke-width="1.6" marker-end="url(#stage-arrow)"></line>

        <!-- Stage 2 -->
        <rect x="291" y="8" width="258" height="146" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.2"></rect>
        <text x="305" y="34" font-size="12.5" font-weight="700" fill="#0f172a">2. Calibration &amp; Clinical Data</text>
        <line x1="305" y1="45" x2="535" y2="45" stroke="#bfdbfe" stroke-width="1"></line>
        <text x="305" y="68" font-size="10.6" fill="#0f172a">QAC data-quality-aware calibration</text>
        <text x="305" y="96" font-size="10.6" fill="#0f172a">22-hospital DQD (750M pts, 1,798 checks)</text>
        <text x="305" y="124" font-size="10.6" fill="#0f172a">600K+ agent traces across 5 EHR standards</text>

        <!-- Arrow 2 -> 3 -->
        <line x1="553" y1="81" x2="573" y2="81" stroke="#334155" stroke-width="1.6" marker-end="url(#stage-arrow)"></line>

        <!-- Stage 3 -->
        <rect x="578" y="8" width="258" height="146" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="1.2"></rect>
        <text x="592" y="34" font-size="12.5" font-weight="700" fill="#0f172a">3. 3D/XR Digital Twins</text>
        <line x1="592" y1="45" x2="822" y2="45" stroke="#fde68a" stroke-width="1"></line>
        <text x="592" y="68" font-size="10.6" fill="#0f172a">Spine Metaverse (Pulse 26) &amp; EXR (ICIR 25)</text>
        <text x="592" y="96" font-size="10.6" fill="#0f172a">Speech-to-Mesh &amp; Brain DT (ICIR 24-25)</text>
        <text x="592" y="124" font-size="10.6" fill="#0f172a">IDTVR &amp; BRIDGE (2x ICIR Best Paper)</text>
      </svg>
    </div>

    <div class="direction-list">
      <div class="direction-item">
        <p><strong>Self-Supervised Video &amp; 3D World Models.</strong> In <em>Realistic Is Not Real</em> (1st author, under review), I benchmarked frozen V-JEPA 2.1 across 24,769 videos and 85 generators under same-autoencoder controls: a pixel detector falls from 0.86 to 0.61 AUROC and standard V-JEPA probes fall from 0.81 to 0.56, whereas pixel-matched V-JEPA 2.1 holds 0.67 to 0.69 AUROC (vs. 0.50 chance) and a physics probe flags unseen-generator violations at 0.64 AUROC (while full multi-GPU H200 ViT-G fine-tuning at 0.777 underperforms frozen features). Alongside 100+ H200/H100 SLURM runs on causal V-JEPA, I pretrained a 187M-parameter 3D Temporal Vol-JEPA on longitudinal brain MRI across 4x H200 GPUs with a 2,828-line MRI preprocessing and QC package verified by 97 unit tests.</p>
      </div>
      <div class="direction-item">
        <p><strong>Generative Medical Imaging &amp; Dataset Cartography.</strong> In <em>Choice Over Effort</em> (ACM BCB 2023, co-first author), we applied training-dynamics dataset cartography to whole-slide pathology augmentation and showed diffusion synthesis improves sFID by 3.5x over GANs (337.7 to 97.6). In <em>Virtual H&amp;E</em> (IEEE ISBI 2025, co-first author), we built a 58-marker multiplexed immunofluorescence (mIF) to virtual H&amp;E U-Net that cuts training time by 44% relative to a GAN.</p>
      </div>
      <div class="direction-item">
        <p><strong>Data-Aware Calibration &amp; Multi-Hospital Clinical AI Infrastructure.</strong> Across the 22-hospital Shriners Children's research data warehouse (IEEE BHI 2025, BHI 2024, and EMBC 2022; all 1st author), I ported 1,798 OHDSI Data Quality Dashboard SQL checks from R and Java to Python on Microsoft Fabric across up to 750M patient records (raising OMOP CDM v5.4 pass rates from 84.78% to 88.88% and conformance from 80.73% to 88.09%) and co-wrote a funded 3-year $500K+ grant. Building on that data foundation, I developed <em>QAC</em> (1st author, under review) for sample-level data-quality-aware post-hoc calibration (lowest Brier score on 3 of 5 datasets across 9 calibrators) and led the IEEE BHI 2026 Cross-Standard Clinical Agentic AI Benchmark spanning 600K+ agent traces across 5 clinical data standards over 10,000 MIMIC-IV patients.</p>
      </div>
      <div class="direction-item">
        <p><strong>3D/XR Biomedical Digital Twins.</strong> Led the Spine Metaverse feature article (IEEE Pulse 2026, 1st author) and co-first authored four IEEE ICIR systems: <em>EXR</em> (IEEE ICIR 2025), a Meta Quest 3 system paper integrating structured FHIR patient records with an existing 3D spine CT segmentation workflow; <em>Generative Speech-to-Mesh</em> (IEEE ICIR 2025); <em>Brain Digital Twin</em> (IEEE ICIR 2024, eLORETA in XR); and <em>IDTVR</em> (IEEE ICIR 2022 Best Paper Award, ESP32 sensor telemetry over Azure IoT Hub with cloud ML and 1:1 photogrammetry in Unity VR).</p>
      </div>
    </div>

    <p class="ongoing-note">
      <strong>Ongoing 2026-2027 trajectory:</strong> developing causal and autoregressive video world models (extending V-JEPA), with applications to video understanding and embodied agents across 100+ NVIDIA H200/H100 SLURM jobs, alongside 3D longitudinal MRI world modeling and data-quality-aware uncertainty calibration.
    </p>
  </div>
</section>

<section id="selected-publications" class="section">
  <div class="container">
    <h2 class="section-title">Selected Publications</h2>
    <p class="section-lead">
      Click any figure to inspect it at full resolution. First and co-first author works appear first, followed by selected co-authored highlights.
    </p>

    <h3 class="sub-section-title">First &amp; Co-First Author Highlights</h3>
    <div class="selected-pub-list">

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/cvpr2027_worldmodel.webp' | relative_url }}" data-zoom-cap="Realistic Is Not Real: benchmarking frozen V-JEPA 2.1 physical dynamics versus autoencoder pixel traces across 24,769 videos and 85 generators." aria-label="Zoom figure: Realistic Is Not Real">
            <img src="{{ '/assets/img/papers/cvpr2027_worldmodel.webp' | relative_url }}" alt="Overview figure for Realistic Is Not Real generated-video world model benchmark" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">Realistic Is Not Real: From Pixels to Physics in Generated-Video Detection with a World Model</div>
          <div class="pub-row-authors"><strong>Marteau BL</strong>, et al.</div>
          <div class="pub-row-venue">
            <span>Under review</span>
            <span class="tag tag-lead">1st Author</span>
          </div>
          <p class="pub-row-takeaway">
            Across 24,769 videos and 85 generators, same-autoencoder controls drop a pixel detector from 0.86 to 0.61 AUROC and standard V-JEPA probes from 0.81 to 0.56, while pixel-matched V-JEPA 2.1 holds 0.67 to 0.69 AUROC (vs. 0.50 chance) and a physics probe flags unseen-generator violations at 0.64 AUROC.
          </p>
          <div class="pub-row-links">
            <span class="tag tag-muted">Under review</span>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/qac_calibration.webp' | relative_url }}" data-zoom-cap="QAC: post-hoc uncertainty calibration conditioned on sample-level data quality signals across 5 datasets and 9 calibrators." aria-label="Zoom figure: QAC Data Quality-Aware Calibration">
            <img src="{{ '/assets/img/papers/qac_calibration.webp' | relative_url }}" alt="Framework figure for QAC data quality-aware uncertainty calibration" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">QAC: Data Quality-Aware Uncertainty Calibration for Trustworthy AI</div>
          <div class="pub-row-authors"><strong>Marteau BL</strong>, et al.</div>
          <div class="pub-row-venue">
            <span>Under review</span>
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
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/bhi2026_agents.webp' | relative_url }}" data-zoom-cap="IEEE BHI 2026 Cross-Standard Clinical Agentic AI Benchmark across 10,000 MIMIC-IV patients, 5 clinical data standards, and 600K+ agent traces." aria-label="Zoom figure: Cross-Standard Clinical Agentic AI Benchmark">
            <img src="{{ '/assets/img/papers/bhi2026_agents.webp' | relative_url }}" alt="Benchmark overview figure for IEEE BHI 2026 clinical agentic AI study" loading="lazy">
          </button>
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
            600K+ agent traces over 857 questions and 10,000 MIMIC-IV patients across 5 clinical data standards (Raw EHR MIMIC-IV SQL, OMOP by Source SQL, OMOP by Standard Concept SQL, SQL-on-FHIR, and FHIR R4 REST) show data standards shift F1 by 0.44 to 0.60, far exceeding agentic scaffolding (+0.24 max).
          </p>
          <div class="pub-row-links">
            <a class="inline-link-pill" href="{{ '/demos/clinical-agent-benchmark/' | relative_url }}">Interactive Benchmark &rarr;</a>
            <a href="https://github.com/benoitmarteau/cross-standard-agentic-benchmark" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://openreview.net/forum?id=VCtNPy6mYz" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/bhi2025_shriners.webp' | relative_url }}" data-zoom-cap="Shriners Children's 22-hospital OMOP CDM v5.4 data quality implementation study (1,798 Python-generated SQL checks on Microsoft Fabric across up to 750M records)." aria-label="Zoom figure: Shriners 22-Hospital Data Quality Framework">
            <img src="{{ '/assets/img/papers/bhi2025_shriners.webp' | relative_url }}" alt="Architecture figure for Shriners multi-hospital OMOP data quality implementation study" loading="lazy">
          </button>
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
            Adapted OHDSI DQD across 22 Shriners Children's hospitals (up to 750M patient records, 1,798 checks), porting SQL generation from R and Java to Python on Microsoft Fabric and tracking OMOP CDM v5.4 pass-rate improvements from 84.78% to 88.88% (conformance 80.73% to 88.09%).
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/BHI67747.2025.11269482" target="_blank" rel="noopener noreferrer">IEEE BHI 2025</a>
            <a href="https://doi.org/10.1109/BHI62660.2024.10913573" target="_blank" rel="noopener noreferrer">IEEE BHI 2024 (1st)</a>
            <a href="https://doi.org/10.1109/EMBC48229.2022.9871865" target="_blank" rel="noopener noreferrer">IEEE EMBC 2022 (1st)</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/isbi2025_virtualhe.webp' | relative_url }}" data-zoom-cap="Virtual H&amp;E staining generated from 58-marker multiplexed immunofluorescence imaging using a deep U-Net (IEEE ISBI 2025)." aria-label="Zoom figure: Virtual H&amp;E Staining from Multiplexed Immunofluorescence">
            <img src="{{ '/assets/img/papers/isbi2025_virtualhe.webp' | relative_url }}" alt="Virtual H&amp;E generation from multiplexed immunofluorescence imaging figure from IEEE ISBI 2025" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/ISBI60581.2025.10981135" target="_blank" rel="noopener noreferrer">Synthetic H&amp;E Generation from Highly Multiplexed Immunofluorescence Imaging using Deep-Learning</a>
          </div>
          <div class="pub-row-authors">Patil OR*, <strong>Marteau BL*</strong>, Giuste FO, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE 22nd Int. Symp. on Biomedical Imaging (ISBI), 2025</span>
            <span class="tag tag-lead">Co-1st Author</span>
          </div>
          <p class="pub-row-takeaway">
            Translates 58-marker multiplexed immunofluorescence (mIF) tissue images into virtual H&amp;E pathology stains via a U-Net architecture, reducing training time by 44% compared to a GAN baseline.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ISBI60581.2025.10981135" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/bcb2023_cartography.webp' | relative_url }}" data-zoom-cap="Choice Over Effort: training-dynamics dataset cartography comparing diffusion versus GAN whole-slide pathology synthesis (sFID improved 3.5x)." aria-label="Zoom figure: Choice Over Effort">
            <img src="{{ '/assets/img/papers/bcb2023_cartography.webp' | relative_url }}" alt="Dataset cartography and diffusion versus GAN pathology figure from ACM BCB 2023" loading="lazy">
          </button>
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
            Training-dynamics dataset cartography for augmented whole-slide pathology classification showing diffusion synthesis improves sFID by 3.5x compared to GANs (337.7 to 97.6).
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1145/3584371.3612980" target="_blank" rel="noopener noreferrer">Paper</a>
            <a href="https://openreview.net/forum?id=q53lpM5KEg" target="_blank" rel="noopener noreferrer">NeurIPS 2023 DGM4H Workshop</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/icir2025_exr.webp' | relative_url }}" data-zoom-cap="EXR: Meta Quest 3 immersive clinical EHR visualization integrating FHIR records with an existing 3D spine CT segmentation workflow." aria-label="Zoom figure: EXR Extended Reality for Spine Surgery">
            <img src="{{ '/assets/img/papers/icir2025_exr.webp' | relative_url }}" alt="Meta Quest 3 clinical EHR and 3D spine visualization figure from EXR" loading="lazy">
          </button>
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
            Immersive clinical system paper on Meta Quest 3 integrating structured FHIR patient records with an existing 3D spine CT segmentation workflow for interactive surgical visualization.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR68135.2025.11361561" target="_blank" rel="noopener noreferrer">EXR (ICIR 2025)</a>
            <a href="https://doi.org/10.1109/MPULS.2026.3716805" target="_blank" rel="noopener noreferrer">IEEE Pulse 2026 Spine Metaverse (1st)</a>
            <a href="https://doi.org/10.1109/ICIR68135.2025.11361600" target="_blank" rel="noopener noreferrer">Speech-to-Mesh (Co-1st)</a>
            <a href="https://doi.org/10.1109/ICIR64558.2024.10976965" target="_blank" rel="noopener noreferrer">Brain Digital Twin (Co-1st)</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/icir2022_idtvr.webp' | relative_url }}" data-zoom-cap="IDTVR (IEEE ICIR 2022 Best Paper Award): cloud-IoT interactive digital twin linking ESP32 telemetry over Azure IoT Hub with Unity VR." aria-label="Zoom figure: IDTVR Cloud Interactive Digital Twin">
            <img src="{{ '/assets/img/papers/icir2022_idtvr.webp' | relative_url }}" alt="Cloud-IoT interactive digital twin framework figure from IDTVR" loading="lazy">
          </button>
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
            Cloud-IoT interactive digital twin framework streaming ESP32 sensor telemetry over Azure IoT Hub to cloud ML and 1:1 photogrammetry models in Unity VR.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR55739.2022.00020" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

    </div>

    <h3 class="sub-section-title">Selected Co-Authored Highlights</h3>
    <div class="selected-pub-list">

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/neurips2026_mendr.webp' | relative_url }}" data-zoom-cap="MENDR (NeurIPS 2026): manifold-embedded neural representations for channel-agnostic EEG foundation modeling." aria-label="Zoom figure: MENDR EEG Foundation Modeling">
            <img src="{{ '/assets/img/papers/neurips2026_mendr.webp' | relative_url }}" alt="Architecture figure for MENDR channel-agnostic EEG foundation model" loading="lazy">
          </button>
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
            Manifold-embedded EEG representations harmonizing heterogeneous clinical electrode montages across hospital cohorts into a shared channel-agnostic foundation space.
          </p>
          <div class="pub-row-links">
            <a href="https://openreview.net/forum?id=pf1CbF5JeQ" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/icir2026_bridge.webp' | relative_url }}" data-zoom-cap="BRIDGE (IEEE ICIR 2026 Best Paper Award): bidirectional XR-to-FHIR gateway closing the clinical workflow loop." aria-label="Zoom figure: BRIDGE Bidirectional XR-FHIR Gateway">
            <img src="{{ '/assets/img/papers/icir2026_bridge.webp' | relative_url }}" alt="Bidirectional XR-FHIR gateway architecture figure from BRIDGE" loading="lazy">
          </button>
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
            Bidirectional XR-to-FHIR clinical gateway extending our EXR architecture so in-headset clinical measurements and annotations synchronize back to live EHR workflows.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR70631.2026.11628125" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/acl2026_toe.webp' | relative_url }}" data-zoom-cap="Tree-of-Evidence (ACL 2026 Findings): sparse evidence search for faithful multimodal clinical grounding." aria-label="Zoom figure: Tree-of-Evidence">
            <img src="{{ '/assets/img/papers/acl2026_toe.webp' | relative_url }}" alt="Overview figure for Tree-of-Evidence multimodal grounding" loading="lazy">
          </button>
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
            Sparse evidence search for faithful multimodal clinical grounding; matched-sparsity experiments retain 98%+ AUROC from 5 evidence units and show a 109M model outperforming zero-shot LLMs up to 70B.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.18653/v1/2026.findings-acl.1460" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

    </div>

    <p class="coauthor-more-note">
      Additional 2026 co-authored papers include <a href="https://doi.org/10.18653/2026.emnlp-main.2393" target="_blank" rel="noopener noreferrer">PROVENA-MED</a> (EMNLP 2026, 3rd author), <a href="https://doi.org/10.18653/2026.aacl-long.224" target="_blank" rel="noopener noreferrer">The Bias Is in the Generator</a> (IJCNLP-AACL 2026, 2nd author), and <a href="https://doi.org/10.18653/2026.aacl-long.43" target="_blank" rel="noopener noreferrer">EvidenceRL</a> (IJCNLP-AACL 2026, 3rd author).
    </p>
  </div>
</section>

<section id="benchmark" class="section">
  <div class="container">
    <h2 class="section-title">Interactive Benchmark &amp; Open Source</h2>
    <div class="benchmark-feature">
      <div class="benchmark-feature-head">
        <h3 class="benchmark-feature-title">Cross-Standard Clinical Agentic AI Benchmark (IEEE BHI 2026)</h3>
        <span class="tag tag-lead">1st Author &middot; Open Source</span>
      </div>
      <p class="benchmark-feature-desc">
        Interactive explorer for our 10,000-patient MIMIC-IV benchmark evaluating clinical agentic retrieval across 5 healthcare data standards (<strong>Raw EHR MIMIC-IV SQL</strong>, <strong>OMOP by Source SQL</strong>, <strong>OMOP by Standard Concept SQL</strong>, <strong>SQL-on-FHIR</strong>, and <strong>FHIR R4 REST</strong>), 3 open-weights LLMs, and 12 uniform prompt and retrieval configurations spanning 600K+ agent traces. Inspect patient-clustered 95% confidence intervals, the full 12-row configuration matrix, failure anatomy across difficulty levels and clinical domains, and side-by-side query translations.
      </p>
      <div class="benchmark-feature-stats">
        <span class="tag tag-muted">10,000 MIMIC-IV Patients</span>
        <span class="tag tag-muted">5 Clinical Data Standards</span>
        <span class="tag tag-muted">3 Open-Weights LLMs</span>
        <span class="tag tag-muted">12 Uniform Configs</span>
        <span class="tag tag-muted">600K+ Agent Traces</span>
      </div>
      <div class="benchmark-feature-links">
        <a class="inline-link-pill" href="{{ '/demos/clinical-agent-benchmark/' | relative_url }}">Launch Interactive Benchmark &rarr;</a>
        <a href="https://github.com/benoitmarteau/cross-standard-agentic-benchmark" target="_blank" rel="noopener noreferrer">GitHub Repository</a>
        <a href="https://openreview.net/forum?id=VCtNPy6mYz" target="_blank" rel="noopener noreferrer">Paper (OpenReview)</a>
      </div>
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
            <p class="cv-desc">Graduate Research Assistant and Lab Manager (volunteer from Fall 2021). Manage the NVIDIA H200/H100 SLURM cluster, Apptainer/Docker workflows, and Azure cloud for a 50-person lab; mentor 20+ researchers.</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Research Volunteer, Coskun Lab</strong>
              <span class="cv-date">Fall 2020 to Fall 2021</span>
            </div>
            <div class="cv-org">Georgia Institute of Technology</div>
            <p class="cv-desc">Single-cell spatial analysis of 10 organelle proteins in stem cells; analysis, figures, and writing (3rd author, <em>Scientific Reports</em>, 2023).</p>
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
            <p class="cv-desc">Dassault UAV Challenge Team Lead (2017): 3rd place, first team to deploy onboard deep learning for autonomous navigation. Native French and fluent English.</p>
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
              <span class="cv-date">Multi-Hospital</span>
            </div>
            <p class="cv-desc">Co-wrote funded proposal for Georgia Tech and Shriners Children's multi-hospital data harmonization and clinical AI.</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Awards &amp; Fellowships</strong>
              <span class="cv-date">2017 to 2025</span>
            </div>
            <p class="cv-desc">NSF-EMBS-Google NextGen Scholar Recognition (IEEE BHI 2025); NSF Travel Award (2024); ECE-Coulter Fellowship (Georgia Tech, 2019); 3rd Place, Dassault UAV Challenge (2017, team lead, Arts et M&eacute;tiers ParisTech).</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>STAR-AI Co-Founder &amp; IEEE BHI 2025 YP Co-Chair</strong>
              <span class="cv-date">2024 to 2026</span>
            </div>
            <p class="cv-desc">Co-founded STAR-AI (2024 symposium, IEEE BHI 2025 workshop, 2026 hackathon co-chair); Young Professionals Co-Chair, IEEE BHI 2025.</p>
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
        <dt>ML &amp; Vision</dt>
        <dd>PyTorch, self-supervised learning, V-JEPA world models, ViT, diffusion models, GANs, U-Net, RNNs, multi-GPU fine-tuning, uncertainty calibration, dataset cartography, SHAP, Hugging Face, vLLM, multimodal models.</dd>

        <dt>Data, Systems &amp; HPC</dt>
        <dd>Python, SQL, SLURM (NVIDIA H200/H100), Apptainer, Docker, Microsoft Fabric, Azure (IoT Hub), OMOP CDM v5.4, FHIR &amp; SQL-on-FHIR, data validation.</dd>

        <dt>3D &amp; XR</dt>
        <dd>Unity, C#, Meta Quest SDK (Quest 3), photogrammetry, ESP32 sensor streaming.</dd>
      </dl>
    </div>
  </div>
</section>
