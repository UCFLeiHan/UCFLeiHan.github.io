---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

<style>
.cv-pdf-button {
  position: absolute;
  right: 0em;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  gap: 0.25em;
  padding: 0.25em 0.5em;
  background-color: var(--global-link-color);
  color: white;
  text-decoration: none;
  border-radius: 3px;
  font-weight: 500;
  font-size: 0.75em;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(25, 118, 210, 0.2);
  z-index: 10;
  height: fit-content;
  line-height: 1.2;
  flex-shrink: 0;
}

.cv-pdf-button:hover {
  background-color: #1565c0;
  box-shadow: 0 4px 8px rgba(25, 118, 210, 0.3);
  transform: translateY(-50%);
  color: white;
  text-decoration: none;
}

.archive .page__title {
  position: relative;
  padding-right: 100px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 1.2em;
  gap: 1em;
}

/* Add right margin limit for CV page only */
@media (min-width: 925px) {
  .archive {
    max-width: calc(83.333% - 16.666%);
    margin-right: 16.666%;
  }
}

.cv-card-container {
  display: flex;
  flex-direction: column;
  gap: 0.8em;
  margin-top: 1em;
}

.cv-card {
  background-color: var(--global-bg-color);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 1em 1.2em;
  transition: box-shadow 0.3s ease;
  border: 1px solid var(--global-border-color);
}

.cv-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

html[data-theme="dark"] .cv-card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

html[data-theme="dark"] .cv-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.cv-card-title {
  font-size: 1.2em;
  font-weight: 600;
  margin-bottom: 1em;
  color: var(--global-text-color);
  border-bottom: 2px solid var(--global-link-color);
  padding-bottom: 0.5em;
}

/* Collapsible details styling */
.cv-card details {
  width: 100%;
}

.cv-card summary {
  font-size: 1.2em;
  font-weight: 600;
  margin-bottom: 0;
  color: var(--global-text-color);
  border-bottom: 2px solid var(--global-link-color);
  padding-bottom: 0.3em;
  cursor: pointer;
  list-style: none;
  position: relative;
  padding-right: 2em;
  user-select: none;
}

.cv-card summary::-webkit-details-marker {
  display: none;
}

.cv-card summary::before {
  content: '▶';
  position: absolute;
  right: 0;
  color: var(--global-link-color);
  font-size: 0.8em;
  transition: transform 0.3s ease;
  top: 50%;
  transform: translateY(-50%);
}

.cv-card details[open] summary::before {
  transform: translateY(-50%) rotate(90deg);
}

.cv-card details[open] summary {
  margin-bottom: 0.8em;
}

.cv-card-content {
  color: var(--global-text-color);
  line-height: 1.6;
}

.cv-card-content p {
  color: var(--global-text-color);
}

.cv-card-content span {
  color: var(--global-text-color);
}

.cv-card-content p {
  margin-bottom: 0.8em;
}

.cv-card-content p:last-of-type {
  margin-bottom: 0.3em;
}

.cv-card-content ul {
  margin: 0;
  padding-left: 1.5em;
}

.cv-card-content li {
  margin-bottom: 0em;
}

.cv-education-item {
  margin-bottom: 1.5em;
  display: flex;
  gap: 1.5em;
  align-items: flex-start;
}

.cv-education-logo {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  border-radius: 4px;
  object-fit: contain;
  display: block;
  transition: opacity 0.3s ease;
  background-color: var(--global-bg-color);
  padding: 4px;
  border: 1px solid var(--global-border-color);
}

/* Hide logo on mobile devices */
@media (max-width: 768px) {
  .cv-education-logo {
    display: none;
  }
  
  .cv-education-item a {
    display: none;
  }
  
  .cv-education-item {
    gap: 0;
  }
  
  .cv-education-content {
    padding-left: 0;
    border-left: none;
  }
}

.cv-education-item a {
  display: block;
  text-decoration: none;
}

.cv-education-item a:hover .cv-education-logo {
  opacity: 0.8;
}

.cv-education-content {
  flex: 1;
  padding-left: 1em;
  border-left: 3px solid var(--global-link-color);
}

.cv-education-item:last-child {
  margin-bottom: 0;
}

.cv-education-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.3em;
}

.cv-education-left {
  flex: 1;
}

.cv-education-degree {
  font-weight: 600;
  color: var(--global-link-color);
  margin-bottom: 0.2em;
}

.cv-education-university {
  font-weight: 600;
  color: var(--global-text-color);
  font-size: 0.95em;
}

.cv-education-meta {
  text-align: right;
  color: var(--global-text-color);
  font-size: 0.9em;
  white-space: nowrap;
  margin-left: 1em;
}

.cv-education-details {
  color: var(--global-text-color);
  font-size: 0.95em;
}

.cv-project-item {
  margin-bottom: 1.5em;
  padding-left: 1em;
  border-left: 3px solid var(--global-link-color);
}

.cv-project-item:last-child {
  margin-bottom: 0;
}

.cv-project-title {
  font-weight: 600;
  color: var(--global-link-color);
  margin-bottom: 0.3em;
}

.cv-project-title a {
  color: var(--global-link-color);
  text-decoration: none;
  transition: color 0.3s ease;
}

.cv-project-title a:hover {
  color: var(--global-link-color-hover);
  text-decoration: underline;
}

.cv-project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.3em;
}

.cv-project-sponsor {
  font-weight: 600;
  color: var(--global-text-color);
  font-size: 0.95em;
  flex: 1;
}

.cv-project-meta {
  text-align: right;
  color: var(--global-text-color);
  font-size: 0.9em;
  white-space: nowrap;
  margin-left: 1em;
}

.cv-project-description {
  color: var(--global-text-color);
  font-size: 0.95em;
  margin-top: 0.5em;
}

.cv-project-description ul {
  margin: 0.5em 0;
  padding-left: 1.5em;
}

.cv-project-description li {
  margin-bottom: 0.3em;
}

.cv-project-section-title {
  font-size: 1em;
  font-weight: 600;
  color: var(--global-text-color);
  margin-top: 1.5em;
  margin-bottom: 1em;
}

.cv-project-section-title:first-child {
  margin-top: 0;
}

.cv-publication-year {
  font-size: 1em;
  font-weight: 600;
  color: var(--global-text-color);
  margin-top: 0.5em;
  margin-bottom: 0.3em;
}

.cv-publication-year:first-of-type {
  margin-top: 0;
}

.cv-service-section {
  margin-bottom: 1.5em;
}

.cv-service-section:last-child {
  margin-bottom: 0;
}

.cv-service-section-title {
  font-size: 1em;
  font-weight: 600;
  color: var(--global-text-color);
  margin-top: 0;
  margin-bottom: 0.8em;
  padding-bottom: 0.3em;
  border-bottom: 1px solid var(--global-border-color);
}

.cv-service-list {
  list-style: none;
  padding-left: 0;
  margin: 0;
}

.cv-service-list li {
  margin-bottom: 0.5em;
  padding-left: 1.2em;
  position: relative;
  color: var(--global-text-color);
}

.cv-service-list li:before {
  content: "•";
  position: absolute;
  left: 0;
  color: var(--global-link-color);
  font-weight: bold;
  font-size: 1.2em;
}

.cv-service-list li:last-child {
  margin-bottom: 0;
}

.cv-service-list li a {
  color: var(--global-link-color);
  text-decoration: none;
  transition: color 0.3s ease;
}

.cv-service-list li a:hover {
  color: var(--global-link-color-hover);
  text-decoration: underline;
}

.cv-reference-item {
  display: flex;
  gap: 1.5em;
  margin-bottom: 2em;
  align-items: flex-start;
}

.cv-reference-item:last-child {
  margin-bottom: 0;
}

.cv-reference-photo {
  flex-shrink: 0;
  width: 120px;
  height: 160px;
  border-radius: 4px;
  object-fit: cover;
  border: 2px solid var(--global-border-color);
  transition: opacity 0.3s ease, transform 0.3s ease;
  cursor: pointer;
}

.cv-reference-item a {
  display: block;
  text-decoration: none;
}

.cv-reference-item a:hover .cv-reference-photo {
  opacity: 0.8;
  transform: scale(1.02);
}

.cv-reference-content {
  flex: 1;
  min-width: 0;
}

.cv-reference-name {
  font-weight: 600;
  color: var(--global-link-color);
  font-size: 1.05em;
  margin-bottom: 0.3em;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1em;
}

.cv-reference-relationship {
  color: var(--global-text-color-light);
  font-size: 0.85em;
  font-style: italic;
  font-weight: normal;
  white-space: nowrap;
}

.cv-reference-email {
  color: var(--global-text-color);
  font-size: 0.9em;
  margin-bottom: 0.5em;
}

.cv-reference-details {
  color: var(--global-text-color);
  font-size: 0.95em;
  line-height: 1.6;
  margin-bottom: 0.3em;
}


@media (max-width: 768px) {
  .cv-reference-item {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  
  .cv-reference-photo {
    width: 100px;
    height: 130px;
  }
}

.cv-award-item {
  margin-bottom: 0.6em;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding-left: 1.2em;
  position: relative;
}

.cv-award-item:before {
  content: "•";
  position: absolute;
  left: 0;
  color: var(--global-link-color);
  font-weight: bold;
  font-size: 1.2em;
}

.cv-award-item:last-child {
  margin-bottom: 0;
}

.cv-award-name {
  font-weight: 400;
  color: var(--global-text-color);
  flex: 1;
  padding-right: 1em;
}

.cv-award-name strong {
  font-weight: 600;
  color: var(--global-link-color);
}

.cv-award-name strong a {
  color: var(--global-link-color);
  text-decoration: none;
  transition: color 0.3s ease;
}

.cv-award-name strong a:hover {
  color: var(--global-link-color-hover);
  text-decoration: underline;
}

.cv-award-name em {
  font-weight: 400;
  font-style: italic;
  color: var(--global-text-color);
}

.cv-award-date {
  color: var(--global-text-color);
  font-size: 0.9em;
  white-space: nowrap;
  text-align: right;
}

@media (max-width: 768px) {
  .cv-pdf-button {
    position: static;
    margin-top: 1em;
    display: inline-flex;
  }
  
  .archive .page__title {
    padding-right: 0;
  }
  
  .cv-card {
    padding: 0.8em 1em;
  }
}
</style>

<div class="cv-card-container">
  
  <!-- Education Card -->
  <div class="cv-card">
    <details>
      <summary>Education</summary>
      <div class="cv-card-content">
      <div class="cv-education-item">
        <a href="https://www.ucf.edu/" target="_blank" rel="noopener noreferrer">
          <img src="/images/ucf-logo.png" alt="UCF Logo" class="cv-education-logo">
        </a>
        <div class="cv-education-content">
          <div class="cv-education-header">
            <div class="cv-education-left">
              <div class="cv-education-degree">Ph.D. in Civil Engineering</div>
              <div class="cv-education-university">University of Central Florida (UCF)</div>
            </div>
            <div class="cv-education-meta">
              August 2023 - May 2026<br>
              Orlando, USA
            </div>
          </div>
          <div class="cv-education-details">
            Advised by Dr. Mohamed Abdel-Aty<br>
            GPA: 4.00/4.00 (Top 5%)<br>
            <em>Dissertation: Connected Vehicle Data-based Traffic Safety and Mobility Analysis</em>
          </div>
        </div>
      </div>
      <div class="cv-education-item">
        <a href="https://en.tongji.edu.cn/p/#/" target="_blank" rel="noopener noreferrer">
          <img src="/images/tongji-logo.png" alt="Tongji University Logo" class="cv-education-logo">
        </a>
        <div class="cv-education-content">
          <div class="cv-education-header">
            <div class="cv-education-left">
              <div class="cv-education-degree">M.S. in Transportation Engineering</div>
              <div class="cv-education-university">Tongji University</div>
            </div>
            <div class="cv-education-meta">
              September 2020 - May 2023<br>
              Shanghai, China
            </div>
          </div>
          <div class="cv-education-details">
            Advised by Dr. Rongjie Yu<br>
            Grade: 4.71/5.00 (Top 5%)<br>
            <em>Thesis: Expressway Crash Risk Evaluation Modeling and Robustness Analysis</em>
          </div>
        </div>
      </div>
      <div class="cv-education-item">
        <a href="https://en.tongji.edu.cn/p/#/" target="_blank" rel="noopener noreferrer">
          <img src="/images/tongji-logo.png" alt="Tongji University Logo" class="cv-education-logo">
        </a>
        <div class="cv-education-content">
          <div class="cv-education-header">
            <div class="cv-education-left">
              <div class="cv-education-degree">B.S. in Transportation Engineering</div>
              <div class="cv-education-university">Tongji University</div>
            </div>
            <div class="cv-education-meta">
              September 2016 - May 2020<br>
              Shanghai, China
            </div>
          </div>
          <div class="cv-education-details">
            GPA: 4.43/5.00
          </div>
        </div>
      </div>
      </div>
    </details>
  </div>

  <!-- Research Interests Card -->
  <div class="cv-card">
    <details>
      <summary>Research Interests</summary>
      <div class="cv-card-content">
      <p><strong>Transportation research</strong><br>
      Traffic safety modeling; Traffic operation and prediction; CV data applications.</p>
      
      <p><strong>Methodology</strong><br>
      Econometric statistical models; Spatiotemporal ML & DL; Generative AI.</p>
      
      <p><strong>Working topics</strong></p>
      <ul>
        <li>Multi-scale traffic safety modeling with CV data-based driving behaviors</li>
        <li>Network mobility analysis with multi-source traffic data (e.g., CV & ATSPM data)</li>
        <li>Applying generative AI for traffic safety and mobility prediction</li>
      </ul>
      </div>
    </details>
  </div>

  <!-- Projects Card -->
  <div class="cv-card">
    <details>
      <summary>Projects</summary>
      <div class="cv-card-content">
      <div class="cv-project-section-title">Postdoctoral Research Projects</div>

      <div class="cv-project-item">
        <div class="cv-project-title">Planning Florida’s Transportation Infrastructure for the Future</div>
        <div class="cv-project-header">
          <div class="cv-project-sponsor">Florida Department of Transportation Project, D7-26-01 ($250,000)</div>
          <div class="cv-project-meta">October 2026 – Present</div>
        </div>
        <div class="cv-project-description">
          <ul>
            <li>Assessing digital twins, connected and automated vehicles, and AI for statewide transportation planning and operations.</li>
            <li>Evaluating these applications for safety, mobility, cost-effectiveness, scalability, and interoperability.</li>
            <li>Contributing to a technology integration roadmap and toolkit for FDOT.</li>
          </ul>
        </div>
      </div>

      <div class="cv-project-item">
        <div class="cv-project-title"><a href="https://planhillsborough.org/ss4a-arterial-signal-timing/" target="_blank" rel="noopener noreferrer">Hillsborough County Arterial Signal Timing and Speed Management</a></div>
        <div class="cv-project-header">
          <div class="cv-project-sponsor">USDOT/FHWA Safe Streets and Roads for All Grant No. 693JJ32640485 ($2,508,498)</div>
          <div class="cv-project-meta">June 2026 – June 2030</div>
        </div>
        <div class="cv-project-description">
          <ul>
            <li>Analyzing severe crashes, speeding-related crashes, and crashes involving vulnerable road users along the Hillsborough High Injury Network.</li>
            <li>Combining crash, connected vehicle, and signal data to identify high-risk locations and targeted countermeasures.</li>
            <li>Supporting supplemental safety planning for low-cost signal timing and speed management measures.</li>
          </ul>
        </div>
      </div>

      <div class="cv-project-section-title">Ph.D. Research Projects</div>
      
      <div class="cv-project-item">
        <div class="cv-project-title"><a href="https://rip.trb.org/View/2529964" target="_blank" rel="noopener noreferrer">Network Level Proactive Traffic Operations Indicator Using AI and CV Data</a></div>
        <div class="cv-project-header">
          <div class="cv-project-sponsor">Florida DOT Project, No. BED28 977-18. ($247,950)</div>
          <div class="cv-project-meta">
            May 2025 - February 2027
          </div>
        </div>
        <div class="cv-project-description">
          <ul>
            <li>Developing CV-data-driven traffic safety and mobility indicators for urban roadway networks.</li>
            <li>Implementing spatiotemporal DL models (e.g., GCN, Transformer) for real-time traffic prediction.</li>
            <li>Designing a dashboard for monitoring and forecasting network-level traffic indicators.</li>
          </ul>
        </div>
      </div>
      
      <div class="cv-project-item">
        <div class="cv-project-title"><a href="https://expertnet.org/index.cfm?fuseaction=projects.details&id=279555" target="_blank" rel="noopener noreferrer">Advanced Transportation Technologies and Innovation (ATTAIN) Phase IV</a></div>
        <div class="cv-project-header">
          <div class="cv-project-sponsor">Florida DOT Project ($500,000)</div>
          <div class="cv-project-meta">
            July 2022 - February 2025
          </div>
        </div>
        <div class="cv-project-description">
          <ul>
            <li>Developing an ensemble ML framework for secondary crash prediction using Microwave-detector data.</li>
            <li>Integrating the prediction module into the ATTAIN system and validating on central Florida freeways.</li>
          </ul>
        </div>
      </div>
      
      <div class="cv-project-section-title">M.S. Research Projects</div>
      
      <div class="cv-project-item">
        <div class="cv-project-title">Smart Freeway Active Safety Traffic Operation Management</div>
        <div class="cv-project-header">
          <div class="cv-project-sponsor">Science and Technology Project of Zhejiang Province </div>
          <div class="cv-project-meta">
            July 2021 - January 2023
          </div>
        </div>
        <div class="cv-project-description">
          <ul>
            <li>Identifying risky driving behaviors (e.g., hard braking and hard acceleration) from smartphone-based trajectory and motion data.</li>
            <li>Developing a real-time crash prediction model integrating behavior features with traffic flow states.</li>
          </ul>
        </div>
      </div>
      </div>
    </details>
  </div>

  <!-- Honors and Awards Card -->
  <div class="cv-card">
    <details>
      <summary>Honors and Awards</summary>
      <div class="cv-card-content">
      <div class="cv-award-item">
        <span class="cv-award-name"><strong><a href="https://www.icftte.org/fstar" target="_blank" rel="noopener noreferrer">FTTE Future Stars Award</a></strong>, 4th International Conference on Frontiers of Traffic and Transportation Engineering (FTTE 2025)</span>
        <span class="cv-award-date">November 2025</span>
      </div>
      <div class="cv-award-item">
        <span class="cv-award-name"><strong>Department Fellowship</strong>, Department of Civil, Environmental and Construction Engineering, UCF</span>
        <span class="cv-award-date">2023-2024</span>
      </div>
      <div class="cv-award-item">
        <span class="cv-award-name"><strong><a href="https://tjjt.tongji.edu.cn/info/1596/7481.htm" target="_blank" rel="noopener noreferrer">China National Scholarship</a></strong> <em>(1 of 9 winners out of 326 students)</em></span>
        <span class="cv-award-date">November 2021</span>
      </div>
      <div class="cv-award-item">
        <span class="cv-award-name"><strong>Second Prize: 18th China Postgraduate Mathematical Contest in Modeling (CPMCM)</strong></span>
        <span class="cv-award-date">November 2020</span>
      </div>
      <div class="cv-award-item">
        <span class="cv-award-name"><strong>China National Encouragement Scholarship</strong> <em>(1 of 10 winners out of 420 students)</em></span>
        <span class="cv-award-date">November 2019</span>
      </div>
      <div class="cv-award-item">
        <span class="cv-award-name"><strong><a href="https://news.tongji.edu.cn/info/1003/69937.htm" target="_blank" rel="noopener noreferrer">First Prize: 14th National Competition of Transport Science and Technology for Students</a></strong> <em>(1 of 2 winners out of 20 teams)</em></span>
        <span class="cv-award-date">November 2019</span>
      </div>
      <div class="cv-award-item">
        <span class="cv-award-name"><strong>Tongji University 2nd-Class Outstanding Student Scholarship</strong></span>
        <span class="cv-award-date">November 2019</span>
      </div>
      </div>
    </details>
  </div>

  <!-- Publications Card -->
  <div class="cv-card">
    <details>
      <summary>Publications</summary>
      <div class="cv-card-content">
      {% assign sorted_publications = site.publications | sort: 'year' | reverse %}
      {% assign current_year = '' %}
      {% for post in sorted_publications %}
        {% assign post_year = post.year %}
        {% unless post_year %}
          {% assign post_year = post.date | date: '%Y' %}
        {% endunless %}
        {% if post_year != current_year %}
          {% if current_year != '' %}
            </ul>
          {% endif %}
          <h3 class="cv-publication-year">{{ post_year }}</h3>
          <ul>
          {% assign current_year = post_year %}
        {% endif %}
    {% include archive-single-cv.html %}
      {% endfor %}
      </ul>
      </div>
    </details>
  </div>

  <!-- Academic Services Card -->
  <div class="cv-card">
    <details>
      <summary>Academic Services</summary>
      <div class="cv-card-content">
      <div class="cv-service-section">
        <h3 class="cv-service-section-title">Editorial Service</h3>
        <ul class="cv-service-list">
          <li>Early Career Editorial Board Member, <em>Future Transportation</em> (2026–Present)</li>
          <li>Guest Editor, <em>Future Transportation</em>, <a href="https://www.mdpi.com/journal/futuretransp/special_issues/53WAS1L113" target="_blank" rel="noopener noreferrer">Data-Driven Approaches for Traffic Safety and Road Risk Management</a> (August 2026 – August 2027)</li>
          <li>Guest Editor, <em>Journal of Advanced Transportation</em>, <a href="https://onlinelibrary.wiley.com/doi/toc/10.1155/1409.SI-2026-001325" target="_blank" rel="noopener noreferrer">Large Language Models in Transportation: Methods, Applications, and Responsible Deployment</a> (September 2026 – March 2027)</li>
        </ul>
      </div>

      <div class="cv-service-section">
        <h3 class="cv-service-section-title">Journal Reviewer</h3>
        <ul class="cv-service-list">
          <li><a href="https://www.journals.elsevier.com/accident-analysis-and-prevention" target="_blank" rel="noopener noreferrer">Accident Analysis & Prevention</a> (JCR Q1, reviewed 35 papers by 2026)</li>
          <li><a href="https://www.journals.elsevier.com/transportation-research-part-a-policy-and-practice" target="_blank" rel="noopener noreferrer">Transportation Research Part A: Policy and Practice</a> (JCR Q1)</li>
          <li><a href="https://www.journals.elsevier.com/transportation-research-part-c-emerging-technologies" target="_blank" rel="noopener noreferrer">Transportation Research Part C: Emerging Technologies</a> (JCR Q1)</li>
          <li><a href="https://www.journals.elsevier.com/transportation-research-part-e-logistics-and-transportation-review" target="_blank" rel="noopener noreferrer">Transportation Research Part E: Logistics and Transportation Review</a> (JCR Q1)</li>
          <li><a href="https://www.journals.elsevier.com/expert-systems-with-applications" target="_blank" rel="noopener noreferrer">Expert Systems with Applications</a> (JCR Q1)</li>
          <li><a href="https://www.keaipublishing.com/en/journals/journal-of-traffic-and-transportation-engineering-english-edition/" target="_blank" rel="noopener noreferrer">Journal of Traffic and Transportation Engineering (English Edition)</a> (JCR Q1)</li>
          <li><a href="https://www.journals.elsevier.com/journal-of-transport-geography" target="_blank" rel="noopener noreferrer">Journal of Transport Geography</a> (JCR Q1)</li>
          <li><a href="https://www.journals.elsevier.com/transport-policy" target="_blank" rel="noopener noreferrer">Transport Policy</a> (JCR Q1)</li>
          <li><a href="https://www.journals.elsevier.com/safety-science" target="_blank" rel="noopener noreferrer">Safety Science</a> (JCR Q1)</li>
          <li><a href="https://ascelibrary.org/journal/jtepbs" target="_blank" rel="noopener noreferrer">Journal of Transportation Engineering Part A: Systems</a> (JCR Q2)</li>
          <li><a href="https://www.tandfonline.com/journals/gcpi20" target="_blank" rel="noopener noreferrer">Traffic Injury Prevention</a> (JCR Q2)</li>
        </ul>
      </div>
      
      <div class="cv-service-section">
        <h3 class="cv-service-section-title">Conference Reviewer</h3>
        <ul class="cv-service-list">
          <li><a href="https://www.trb.org/AnnualMeeting/AnnualMeeting.aspx" target="_blank" rel="noopener noreferrer">Transportation Research Board Annual Meeting</a> (2024–2027)</li>
          <li><a href="https://en.wtc-conference.com/" target="_blank" rel="noopener noreferrer">World Transport Convention</a> (2023-2024)</li>
        </ul>
      </div>
      </div>
    </details>
  </div>

  <!-- Skills Card -->
  <div class="cv-card">
    <details>
      <summary>Skills</summary>
      <div class="cv-card-content">
      <ul>
        <li><strong>Programming:</strong> Python, R, BUGS (for Bayesian inference modeling), LaTeX</li>
        <li><strong>Software & Tools:</strong> VS Code, Cursor, RStudio, WinBUGS, ArcGIS Pro, Zotero, Overleaf, Microsoft Office</li>
        <li><strong>Languages:</strong> Chinese (Native), English (Fluent)</li>
      </ul>
      </div>
    </details>
  </div>

  <!-- References Card -->
  <div class="cv-card">
    <details>
      <summary>References</summary>
      <div class="cv-card-content">
      <div class="cv-reference-item">
        <a href="https://scholar.google.com/citations?user=Cp4F4JkAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">
          <img src="/images/references/abdel-aty.jpg" alt="Dr. Mohamed Abdel-Aty" class="cv-reference-photo" onerror="this.style.display='none'">
        </a>
        <div class="cv-reference-content">
          <div class="cv-reference-name">
            <span>1. Dr. Mohamed Abdel-Aty</span>
            <span class="cv-reference-relationship">Ph.D. Advisor</span>
          </div>
          <div class="cv-reference-email">M.Aty@ucf.edu</div>
          <div class="cv-reference-details">
            Pegasus Professor, Trustee Endowed Chair & former Chair of CECE Department, UCF<br>
            Director of Smart & Safe Transportation Lab (SST Lab)<br>
            Editor Emeritus of Accident Analysis & Prevention
          </div>
        </div>
      </div>
      
      <div class="cv-reference-item">
        <a href="https://scholar.google.com/citations?user=30nwNRsAAAAJ" target="_blank" rel="noopener noreferrer">
          <img src="/images/references/rongjie-yu.jpg" alt="Dr. Rongjie Yu" class="cv-reference-photo" onerror="this.style.display='none'">
        </a>
        <div class="cv-reference-content">
          <div class="cv-reference-name">
            <span>2. Dr. Rongjie Yu</span>
            <span class="cv-reference-relationship">M.S. Advisor</span>
          </div>
          <div class="cv-reference-email">yurongjie@tongji.edu.cn</div>
          <div class="cv-reference-details">
            Professor at the College of Transportation, Tongji University<br>
            National Young Scholar (Ministry of Education of China)<br>
            World's Top 2% Scientists (Stanford-Elsevier)
          </div>
        </div>
      </div>
      </div>
    </details>
  </div>

</div>

