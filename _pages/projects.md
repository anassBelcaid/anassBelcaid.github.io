---
layout: page
title: projects
permalink: /projects/
description: Selected collaborations in industrial AI, robotics and language technologies.
nav: true
nav_order: 3
groups:
  - title: Industrial systems and robotics
    category: industry
    illustration: industry
  - title: Language and public services
    category: language
    illustration: language
  - title: Computing infrastructure
    category: infrastructure
  - title: University applications
    category: university
---

<section class="doctoral-work" aria-labelledby="doctoral-research">
  <h2 id="doctoral-research">Industrial doctoral research</h2>
  <p>I co-supervise two CIFRE doctoral projects in the automotive industry.</p>
  <div class="research-grid">
    <article>
      <small>Oumaima El Bakkali · 2025 · Valeo</small>
      <h3>Digital twins for quality engineering</h3>
      <p>How can engineers simulate a change to a project development process and assess the risk of quality problems before adopting it?</p>
    </article>
    <article>
      <small>Oumeima Reklaoui · 2026</small>
      <h3>Automotive reliability</h3>
      <p>What can customer accounts of a fault tell us when we combine them with physical analyses of the affected components?</p>
    </article>
  </div>
  <p class="mt-3">Related publication · <a href="{{ '/publications/#elbakkali2026warranty' | relative_url }}">Predicting time to repair from automotive warranty records</a></p>
</section>

{% for group in page.groups %}
{% assign entries = site.projects | where: "category", group.category | sort: "importance" %}
<section class="project-group" aria-labelledby="{{ group.category }}">
  <h2 id="{{ group.category }}">{{ group.title }}</h2>
  <div class="project-list">
    {% if group.illustration %}
      <img loading="lazy" src="{{ '/assets/img/research/' | append: group.illustration | append: '.webp' | relative_url }}" alt="">
    {% endif %}
    <ul>
      {% for project in entries %}
        <li>
          <a href="{{ project.url | relative_url }}">{{ project.title }}</a>
          <time>{{ project.year }}</time>
          <p>{{ project.description }}</p>
        </li>
      {% endfor %}
    </ul>
  </div>
</section>
{% endfor %}
