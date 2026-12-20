---
layout: page
permalink: /teaching/
title: teaching
description: Current and past courses, with links to lectures, notes and projects.
nav: true
nav_order: 6
horizontal: false
display_categories: [2025, 2024, 2023, 2022, 2021, 2020, 2018]
academic_year: 2026–2027
courses:
  - title: Deep Learning
    description: From building neural networks from scratch to training generative models.
    image: deep-learning.webp
    background: white
    url: https://anassbelcaid.github.io/deeplearning-course/
  - title: Introduction to Natural Language Processing
    description: CS 351 · From linguistic foundations to modern language models.
    image: nlp.webp
    url: https://anassbelcaid.github.io/nlp-course-2026/
  - title: Machine Learning
    description: Upcoming
    image: machine-learning.svg
---

<div class="projects">
  <h2 class="category" id="2026">{{ page.academic_year }}</h2>
  <div class="row row-cols-1 row-cols-md-3">
    {% for course in page.courses %}
      <div class="col">
        <div class="card h-100{% if course.url %} hoverable{% endif %}">
          <img class="card-img-top" src="{{ '/assets/img/teaching/' | append: course.image | relative_url }}" alt="" style="aspect-ratio: 8/5; object-fit: contain; background: {{ course.background | default: '#10253b' }};">
          <div class="card-body">
            <h3 class="card-title h4">
              {% if course.url %}
                <a class="stretched-link" href="{{ course.url }}">{{ course.title }}</a>
              {% else %}
                {{ course.title }}
              {% endif %}
            </h3>
            <p class="card-text">{{ course.description }}</p>
          </div>
        </div>
      </div>
    {% endfor %}
  </div>
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.teaching | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>
