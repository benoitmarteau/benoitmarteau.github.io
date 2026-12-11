---
layout: default
title: "Benoit L. Marteau"
description: "Ph.D. Candidate in Electrical and Computer Engineering at Georgia Tech researching trustworthy clinical data and model evaluation, generative medical imaging, video world models, and 3D/XR digital twins."
---

<section id="about" class="bio-section">
  <div class="container">
    <div class="bio-header">
      <div class="bio-text">
        <h1 class="bio-name">Benoit L. Marteau</h1>
        <p class="bio-affil">Ph.D. Candidate, ECE &middot; Georgia Tech (Expected 2027)</p>
        <p>
          I study what it takes for AI systems to hold up in real clinical settings, from multi-hospital data harmonization and evidence-grounded evaluation to generative medical imaging and interactive 3D digital twins. I am a Ph.D. candidate at Georgia Tech advised by <a href="https://miblab.bme.gatech.edu/" target="_blank" rel="noopener noreferrer">May D. Wang</a>.
        </p>
        <p>
          Currently, I am developing causal and autoregressive video world models (extending V-JEPA) for video understanding and embodied agents. Previously, I earned dual engineering degrees from Georgia Tech and Arts et M&eacute;tiers ParisTech, and worked on industrial IoT anomaly detection at Cisco Systems in France.
        </p>
        <div class="bio-links">
          <a href="mailto:bmarteau3@gatech.edu">Email</a>
          <a href="https://scholar.google.com/citations?user=zZOwNpAAAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer">Google Scholar</a>
          <a href="https://github.com/benoitmarteau" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/benoit-marteau/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="{{ '/assets/Benoit_Marteau_Resume.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">Resume</a>
          <a href="{{ '/assets/Benoit_Marteau_CV.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">CV</a>
        </div>
      </div>

      <div class="bio-photo">
        <picture>
          <source srcset="{{ '/assets/img/profile.webp' | relative_url }}" type="image/webp">
          <img src="{{ '/assets/img/profile.jpg' | relative_url }}" alt="Benoit L. Marteau" width="184" height="184" fetchpriority="high">
        </picture>
      </div>
    </div>
  </div>
</section>

<section id="selected-publications" class="section">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">Selected Work</h2>
      <span class="section-hint">Click any figure to enlarge</span>
    </div>

    <h3 class="sub-section-title">Clinical Data Quality &amp; Evaluation</h3>
    <div class="selected-pub-list">

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/bhi2026_agents.webp' | relative_url }}" data-zoom-cap="Cross-Standard Clinical Agentic AI Benchmark (IEEE BHI 2026) over 10,000 MIMIC-IV patients and five healthcare data standards." aria-label="Enlarge figure: Cross-Standard Clinical Agentic AI Benchmark">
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
          </div>
          <p class="pub-row-takeaway">
            Benchmarks clinical agentic retrieval across 10,000 MIMIC-IV patients and five data standards, showing that data representation shifts F1 by 0.44 to 0.60 whereas agent scaffolding adds at most 0.24.
          </p>
          <div class="pub-row-links">
            <a href="https://openreview.net/forum?id=VCtNPy6mYz" target="_blank" rel="noopener noreferrer">Paper</a>
            <a href="https://github.com/benoitmarteau/cross-standard-agentic-benchmark" target="_blank" rel="noopener noreferrer">Code</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/bhi2025_shriners.webp' | relative_url }}" data-zoom-cap="Multi-hospital OMOP CDM v5.4 data quality implementation across 22 Shriners Children's hospitals on Microsoft Fabric (IEEE BHI 2025)." aria-label="Enlarge figure: Shriners 22-Hospital Data Quality Framework">
            <img src="{{ '/assets/img/papers/thumb_bhi2025_shriners.webp' | relative_url }}" alt="Multi-site OMOP data completeness profile across 22 Shriners Children's hospitals (Fig. 3, IEEE BHI 2025)" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/BHI67747.2025.11269482" target="_blank" rel="noopener noreferrer">An AI Implementation Science Study to Improve Trustworthy Data in a Large Healthcare System</a>
          </div>
          <div class="pub-row-authors"><strong>Marteau BL</strong>, Hornback A, Tan SQY, Lowson C, Woloff J, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE EMBS Int. Conf. on Biomedical and Health Informatics (BHI), 2025</span>
          </div>
          <p class="pub-row-takeaway">
            Ports 1,798 OHDSI Data Quality Dashboard checks to Python on Microsoft Fabric across 22 Shriners hospitals, lifting OMOP CDM v5.4 pass rates from 84.78% to 88.88%.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/BHI67747.2025.11269482" target="_blank" rel="noopener noreferrer">IEEE BHI 2025</a>
            <a href="https://doi.org/10.1109/BHI62660.2024.10913573" target="_blank" rel="noopener noreferrer">IEEE BHI 2024</a>
            <a href="https://doi.org/10.1109/EMBC48229.2022.9871865" target="_blank" rel="noopener noreferrer">IEEE EMBC 2022</a>
          </div>
        </div>
      </article>

    </div>

    <h3 class="sub-section-title">Generative Biomedical Imaging</h3>
    <div class="selected-pub-list">

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/bcb2023_cartography.webp' | relative_url }}" data-zoom-cap="Choice Over Effort (ACM BCB 2023): dataset cartography comparing diffusion versus GAN whole-slide pathology synthesis." aria-label="Enlarge figure: Choice Over Effort">
            <img src="{{ '/assets/img/papers/bcb2023_cartography.webp' | relative_url }}" alt="Dataset cartography and diffusion versus GAN pathology figure from ACM BCB 2023" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1145/3584371.3612980" target="_blank" rel="noopener noreferrer">Choice Over Effort: Mapping and Diagnosing Augmented Whole Slide Image Datasets with Training Dynamics</a>
          </div>
          <div class="pub-row-authors">Shi W*, <strong>Marteau BL*</strong>, Giuste FO, Wang MD</div>
          <div class="pub-row-venue">
            <span>ACM Int. Conf. on Bioinformatics, Computational Biology and Health Informatics (BCB), 2023</span>
          </div>
          <p class="pub-row-takeaway">
            Diagnoses augmented whole-slide pathology datasets using training-dynamics cartography, demonstrating that diffusion synthesis improves sFID 3.5x over GANs (337.7 to 97.6) while isolating informative synthetic samples.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1145/3584371.3612980" target="_blank" rel="noopener noreferrer">ACM BCB 2023</a>
            <a href="https://openreview.net/forum?id=q53lpM5KEg" target="_blank" rel="noopener noreferrer">NeurIPS 2023 Workshop</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/isbi2025_virtualhe.webp' | relative_url }}" data-zoom-cap="Virtual H&amp;E staining generated from 58-marker multiplexed immunofluorescence imaging using a U-Net (IEEE ISBI 2025)." aria-label="Enlarge figure: Virtual H&amp;E Staining">
            <img src="{{ '/assets/img/papers/thumb_isbi2025_virtualhe.webp' | relative_url }}" alt="Reconstruction pipeline translating 58-marker multiplexed immunofluorescence into virtual H&amp;E pathology stains (Fig. 1b, IEEE ISBI 2025)" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/ISBI60581.2025.10981135" target="_blank" rel="noopener noreferrer">Synthetic H&amp;E Generation from Highly Multiplexed Immunofluorescence Imaging using Deep-Learning</a>
          </div>
          <div class="pub-row-authors">Patil OR*, <strong>Marteau BL*</strong>, Giuste FO, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE Int. Symp. on Biomedical Imaging (ISBI), 2025</span>
          </div>
          <p class="pub-row-takeaway">
            Translates 58-marker multiplexed immunofluorescence tissue images into virtual H&amp;E pathology stains with a U-Net, cutting training time by 44% compared with a GAN baseline.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ISBI60581.2025.10981135" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

    </div>

    <h3 class="sub-section-title">Interactive 3D &amp; Clinical Digital Twins</h3>
    <div class="selected-pub-list">

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/icir2025_exr.webp' | relative_url }}" data-zoom-cap="EXR (IEEE ICIR 2025): Meta Quest 3 immersive clinical EHR visualization integrating FHIR records with a 3D spine CT segmentation workflow." aria-label="Enlarge figure: EXR Extended Reality">
            <img src="{{ '/assets/img/papers/icir2025_exr.webp' | relative_url }}" alt="Meta Quest 3 clinical EHR and 3D spine visualization figure from EXR" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/ICIR68135.2025.11361561" target="_blank" rel="noopener noreferrer">EXR: An Interactive Immersive EHR Visualization in Extended Reality</a>
          </div>
          <div class="pub-row-authors"><strong>Marteau BL*</strong>, Tan SQY*, Li J, Hornback A, Zhong Y, Wang S, Lowson C, Woloff J, Pahys JM, Hwang SW, Hilton C, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE Int. Conf. on Intelligent Reality (ICIR), 2025</span>
          </div>
          <p class="pub-row-takeaway">
            Connects structured FHIR patient records with 3D spine CT segmentation on Meta Quest 3, extended with an open-source 2D-to-3D extraction pipeline for surgical planning.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR68135.2025.11361561" target="_blank" rel="noopener noreferrer">IEEE ICIR 2025</a>
            <a href="https://doi.org/10.1109/MPULS.2026.3716805" target="_blank" rel="noopener noreferrer">IEEE Pulse 2026</a>
            <a href="https://github.com/benoitmarteau/sam3-sam3d-pipeline" target="_blank" rel="noopener noreferrer">2D-to-3D Code</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/icir2025_speech2mesh.webp' | relative_url }}" data-zoom-cap="Generative Speech-to-Mesh AI Pipeline (IEEE ICIR 2025): voice-driven 3D object synthesis for personalized Meta Quest 3 VR rehabilitation." aria-label="Enlarge figure: Generative Speech-to-Mesh">
            <img src="{{ '/assets/img/papers/icir2025_speech2mesh.webp' | relative_url }}" alt="Generative speech-to-mesh pipeline figure from IEEE ICIR 2025" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/ICIR68135.2025.11361600" target="_blank" rel="noopener noreferrer">Generative Speech-to-Mesh AI Pipeline for Personalized VR Experience</a>
          </div>
          <div class="pub-row-authors">Tan SQY*, <strong>Marteau BL*</strong>, Chouhan NS, Yuan Y, Hornback A, Zhong Y, Donahue S, Chafetz R, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE Int. Conf. on Intelligent Reality (ICIR), 2025</span>
          </div>
          <p class="pub-row-takeaway">
            Generates personalized 3D objects from spoken prompts by chaining speech recognition, image synthesis, and image-to-3D reconstruction inside a Meta Quest 3 rehabilitation environment.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR68135.2025.11361600" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/icir2024_braindt.webp' | relative_url }}" data-zoom-cap="Brain Digital Twin (IEEE ICIR 2024): cloud-to-XR architecture combining MRI reconstruction and eLORETA EEG source localization." aria-label="Enlarge figure: Brain Digital Twin">
            <img src="{{ '/assets/img/papers/icir2024_braindt.webp' | relative_url }}" alt="System architecture figure for Brain Digital Twin in Extended Reality from IEEE ICIR 2024" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/ICIR64558.2024.10976965" target="_blank" rel="noopener noreferrer">Brain Digital Twin Combining Artificial Intelligence and Extended Reality</a>
          </div>
          <div class="pub-row-authors"><strong>Marteau BL*</strong>, Vashista S*, Chen M, Geng W, Hornback A, Nnamdi MC, Tan SQY, Zhong Y, Okada N, Acerbo E, Dickey AS, Drane DL, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE Int. Conf. on Intelligent Reality (ICIR), 2024</span>
          </div>
          <p class="pub-row-takeaway">
            Integrates MRI reconstruction and eLORETA EEG source localization into an interactive 3D neurology digital twin built in extended reality with Emory clinicians.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR64558.2024.10976965" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/icir2022_idtvr.webp' | relative_url }}" data-zoom-cap="IDTVR (IEEE ICIR 2022 Best Paper Award): cloud-IoT interactive digital twin linking ESP32 telemetry over Azure IoT Hub with Unity VR." aria-label="Enlarge figure: IDTVR Cloud Interactive Digital Twin">
            <img src="{{ '/assets/img/papers/thumb_icir2022_idtvr.webp' | relative_url }}" alt="Cloud-to-VR architecture linking Azure IoT telemetry with Unity digital twins (Fig. 1, IDTVR, IEEE ICIR 2022)" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/ICIR55739.2022.00020" target="_blank" rel="noopener noreferrer">IDTVR: A Novel Cloud Framework for an Interactive Digital Twin in Virtual Reality</a>
          </div>
          <div class="pub-row-authors">Zhong Y*, <strong>Marteau BL*</strong>, Hornback A, Zhu Y, Shi W, Giuste FO, Krzak JJ, Graf A, Chafetz R, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE Int. Conf. on Intelligent Reality (ICIR), 2022</span>
            <span class="award-sep" aria-hidden="true">&middot;</span>
            <span class="award-text">Best Paper Award</span>
          </div>
          <p class="pub-row-takeaway">
            Streams ESP32 sensor telemetry through Azure IoT Hub to cloud ML inference and 1:1 photogrammetry models inside Unity VR for real-time physical-digital synchronization.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR55739.2022.00020" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

    </div>

    <h3 class="sub-section-title">Selected Co-Authored Work</h3>
    <div class="selected-pub-list">

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/neurips2026_mendr.webp' | relative_url }}" data-zoom-cap="MENDR (NeurIPS 2026): manifold-embedded neural representations for channel-agnostic EEG foundation modeling." aria-label="Enlarge figure: MENDR EEG Foundation Modeling">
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
          </div>
          <p class="pub-row-takeaway">
            Embeds heterogeneous clinical EEG montages onto a shared manifold, enabling channel-agnostic foundation modeling that generalizes reliably across hospitals with different electrode layouts.
          </p>
          <div class="pub-row-links">
            <a href="https://openreview.net/forum?id=pf1CbF5JeQ" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/icir2026_bridge.webp' | relative_url }}" data-zoom-cap="BRIDGE (IEEE ICIR 2026 Best Paper Award): bidirectional XR-to-FHIR gateway closing the clinical workflow loop." aria-label="Enlarge figure: BRIDGE Bidirectional XR-FHIR Gateway">
            <img src="{{ '/assets/img/papers/icir2026_bridge.webp' | relative_url }}" alt="Bidirectional XR-FHIR gateway architecture figure from BRIDGE" loading="lazy">
          </button>
        </div>
        <div class="pub-body">
          <div class="pub-row-title">
            <a href="https://doi.org/10.1109/ICIR70631.2026.11628125" target="_blank" rel="noopener noreferrer">BRIDGE: A Bidirectional Reality and Informatics Data GatEway for Closing the Clinical Workflow Loop in XR</a>
          </div>
          <div class="pub-row-authors">Liang Y, Tan SQY, <strong>Marteau B</strong>, Hornback A, Sathu H, Pahys JM, Hwang SW, Brenn B, Hilton C, Wang MD</div>
          <div class="pub-row-venue">
            <span>IEEE Int. Conf. on Intelligent Reality (ICIR), 2026</span>
            <span class="award-sep" aria-hidden="true">&middot;</span>
            <span class="award-text">Best Paper Award</span>
          </div>
          <p class="pub-row-takeaway">
            Extends the EXR platform with a bidirectional XR-to-FHIR gateway so measurements and annotations captured inside the headset synchronize back to live clinical EHR records.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.1109/ICIR70631.2026.11628125" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

      <article class="selected-pub-row">
        <div class="pub-thumb">
          <button type="button" class="fig-zoom-trigger" data-zoom-src="{{ '/assets/img/papers/acl2026_toe.webp' | relative_url }}" data-zoom-cap="Tree-of-Evidence (ACL 2026 Findings): sparse evidence search for faithful multimodal clinical grounding." aria-label="Enlarge figure: Tree-of-Evidence">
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
          </div>
          <p class="pub-row-takeaway">
            Performs sparse evidence search for faithful multimodal clinical grounding, retaining over 98% AUROC from five evidence units and allowing a 109M model to outperform 70B zero-shot LLMs.
          </p>
          <div class="pub-row-links">
            <a href="https://doi.org/10.18653/v1/2026.findings-acl.1460" target="_blank" rel="noopener noreferrer">Paper</a>
          </div>
        </div>
      </article>

    </div>
  </div>
</section>

<section id="publications" class="section">
  <div class="container">
    <h2 class="section-title">Publications</h2>
    <p class="section-lead">
      Chronological list (<span class="footnote-star">*</span> denotes equal contribution). Full citation metrics are available on <a href="https://scholar.google.com/citations?user=zZOwNpAAAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer">Google Scholar</a>.
    </p>

    <div class="pub-controls-inline" aria-label="Filter publications">
      <div class="pub-filter-tabs" id="pub-role-filters" role="group" aria-label="Publication categories">
        <button type="button" class="filter-tab is-active" data-pub-filter="all">All (50)</button>
        <button type="button" class="filter-tab" data-pub-filter="lead">First &amp; Co-First (11)</button>
        <button type="button" class="filter-tab" data-pub-filter="award">Awards (2)</button>
        <button type="button" class="filter-tab" data-pub-filter="journal">Journals (8)</button>
      </div>
      <div class="pub-search-wrap">
        <span id="pub-count" class="pub-count" aria-live="polite" hidden></span>
        <input type="search" id="pub-search" class="pub-search-input" placeholder="Filter..." aria-label="Filter publications">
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
              <span class="award-sep" aria-hidden="true">&middot;</span>
              <span class="award-text">{{ pub.award }}</span>
            {% endif %}
          </div>
          <div class="pub-meta-line">
            {{ pub.authors }}. <em>{{ pub.venue }}</em>
            <span class="pub-inline-actions">{% if pub.link and pub.link != "" %}<a href="{{ pub.link }}" target="_blank" rel="noopener noreferrer">Paper</a><span class="pub-sep" aria-hidden="true">&middot;</span>{% endif %}{% if pub.pmid and pub.pmid != "" %}<a href="https://pubmed.ncbi.nlm.nih.gov/{{ pub.pmid }}/" target="_blank" rel="noopener noreferrer">PMID: {{ pub.pmid }}</a><span class="pub-sep" aria-hidden="true">&middot;</span>{% endif %}{% if pub.pmcid and pub.pmcid != "" %}<a href="https://pmc.ncbi.nlm.nih.gov/articles/{{ pub.pmcid }}/" target="_blank" rel="noopener noreferrer">{{ pub.pmcid }}</a><span class="pub-sep" aria-hidden="true">&middot;</span>{% endif %}<button type="button" class="bib-btn" data-copy-bib="{{ pub.id }}">BibTeX</button></span>
          </div>
        </li>
      {% endfor %}
          </ul>
        </div>
    </div>

    <div id="pub-empty" class="pub-empty" hidden>
      No publications match the current filter. <button type="button" id="pub-reset-btn" class="pub-reset-btn">Reset</button>
    </div>
  </div>
</section>

<section id="background" class="section">
  <div class="container">
    <h2 class="section-title">Background</h2>

    <div class="bg-two-col">
      <div class="bg-col">
        <h3>Education &amp; Experience</h3>
        <ul class="cv-list">
          <li class="cv-item">
            <div class="cv-head">
              <strong>Ph.D. Candidate, ECE</strong>
              <span class="cv-date">2022 to Expected 2027</span>
            </div>
            <div class="cv-org">Georgia Institute of Technology &middot; Bio-MIBLab (May D. Wang)</div>
            <p class="cv-desc">Graduate Research Assistant and Lab Manager (volunteer from Fall 2021). Manage the NVIDIA H200/H100 SLURM cluster, container workflows, and Azure cloud for a 50-person lab, and mentor 20+ students.</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Research Volunteer, Coskun Lab</strong>
              <span class="cv-date">2020 to 2021</span>
            </div>
            <div class="cv-org">Georgia Institute of Technology</div>
            <p class="cv-desc">Single-cell spatial analysis of 10 organelle proteins in stem cells (<em>Scientific Reports</em>, 2023).</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Software Engineer Intern, Cisco Systems</strong>
              <span class="cv-date">2020</span>
            </div>
            <div class="cv-org">Cyber Vision (Industrial IoT Security) &middot; Villeurbanne, France</div>
            <p class="cv-desc">Evaluated RNN models for time-series anomaly detection across industrial machine clusters and applied SHAP explanations to isolate impacted features and machines.</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>M.S. in ECE &amp; Dipl&ocirc;me d'Ing&eacute;nieur</strong>
              <span class="cv-date">2016 to 2020</span>
            </div>
            <div class="cv-org">Georgia Tech (2019) &amp; Arts et M&eacute;tiers ParisTech (2016 to 2020)</div>
            <p class="cv-desc">Dassault UAV Challenge Team Lead (2017): 3rd place, first team to deploy onboard deep learning for autonomous navigation.</p>
          </li>
        </ul>
      </div>

      <div class="bg-col">
        <h3>Honors &amp; Service</h3>
        <ul class="cv-list">
          <li class="cv-item">
            <div class="cv-head">
              <strong>IEEE ICIR Best Paper Awards (2x)</strong>
              <span class="cv-date">2022, 2026</span>
            </div>
            <p class="cv-desc"><em>IDTVR</em> (2022, co-first author) and <em>BRIDGE</em> (2026, 3rd author).</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Shriners Children's Multi-Hospital Grant</strong>
              <span class="cv-date">$500K+</span>
            </div>
            <p class="cv-desc">Co-wrote a funded three-year research proposal supporting multi-hospital clinical data harmonization and AI.</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Fellowships &amp; Recognition</strong>
              <span class="cv-date">2019 to 2025</span>
            </div>
            <p class="cv-desc">NSF-EMBS-Google NextGen Scholar Recognition (IEEE BHI 2025); NSF Travel Award (2024); ECE-Coulter Fellowship (Georgia Tech, 2019).</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>STAR-AI &amp; IEEE BHI Organizing</strong>
              <span class="cv-date">2024 to 2026</span>
            </div>
            <p class="cv-desc">Co-founded STAR-AI (2024 symposium, IEEE BHI 2025 workshop, 2026 hackathon co-chair); Young Professionals Co-Chair, IEEE BHI 2025.</p>
          </li>
          <li class="cv-item">
            <div class="cv-head">
              <strong>Teaching Assistant</strong>
              <span class="cv-date">2022 to 2026</span>
            </div>
            <p class="cv-desc">12 course offerings across 9 semesters in Biomedical &amp; Health Informatics, Medical Image Processing (ECE/BMED 6780), and Bioengineering Statistics (BMED 2400).</p>
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>
