---
layout: about
title: about
permalink: /

profile:
  align: right
  image: prof_pic.jpg
  image_circular: true # crops the image to make it circular
  more_info: >
    <p>Associate Professor</p>
    <p>Artificial Intelligence</p>

news: true # includes a list of news items
selected_papers: false # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page
---

I’m an Associate Professor of Artificial Intelligence at the National School of Applied Sciences (ENSA) in Tétouan, part of Abdelmalek Essaâdi University, Morocco. Previously, I was a Full Professor at the School of Artificial Intelligence at Euromed University of Fez.

I develop algorithms to detect change points in noisy signals and study how robots learn sequences of actions. My work combines mathematical modeling, optimization and machine learning. I also co-supervise [industrial doctoral research]({{ '/projects/#doctoral-research' | relative_url }}) on automotive quality and reliability.

## University habilitation

In 2026, I successfully defended *Scalable Algorithms for Sequential Data: Unsupervised Segmentation and Generative Language Applications* for my habilitation in Artificial Intelligence at Abdelmalek Essaâdi University.

{% if jekyll.environment == "development" %}
<p><a href="{{ '/habilitation/' | relative_url }}">View the defense presentation →</a></p>
{% endif %}

<section class="research-focus" aria-labelledby="research">
  <h2 id="research">Research directions</h2>
  <p>My <a href="{{ '/publications/' | relative_url }}">published work</a> on signal reconstruction and machine learning has led me to four questions I’d like to explore next.</p>
  <div class="research-grid">
    <article>
      <img src="{{ '/assets/img/research/diffusion.webp' | relative_url }}" alt="">
      <h3>Time series segmentation</h3>
      <p>Can diffusion models help distinguish a genuine change in a signal from a brief burst of noise?</p>
    </article>
    <article>
      <img src="{{ '/assets/img/research/city.webp' | relative_url }}" alt="">
      <h3>Urban infrastructure</h3>
      <p>Can a graph neural network use connections between pipes to predict how a disruption spreads through a water network?</p>
    </article>
    <article>
      <img src="{{ '/assets/img/research/robotics.webp' | relative_url }}" alt="" loading="lazy">
      <h3>Robotics and reinforcement learning</h3>
      <p>How can a robot combine skills it has already learned, such as grasping and placing, to complete a longer task?</p>
    </article>
    <article>
      <img src="{{ '/assets/img/research/finetuning.webp' | relative_url }}" alt="" loading="lazy">
      <h3>Small language models</h3>
      <p>How much accuracy can a small, locally deployed model retain when we fine-tune it for one specific task?</p>
    </article>
  </div>
  <a href="{{ '/projects/' | relative_url }}">Explore research projects →</a>
</section>

## PhD opportunities

I welcome inquiries from prospective PhD students interested in these questions. [Email me](mailto:{{ site.email }}) with your CV and a short proposal describing the problem you want to tackle and how you would approach it.
