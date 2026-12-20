---
layout: research-project
title: A local AI tutor for Moodle
description: How course retrieval and a model of student progress shape the next explanation.
importance: 2
category: university
year: 2025
institution: ENSA Tétouan
---

<div class="tutor">
  <p>A student asks how Dijkstra’s algorithm chooses the next vertex. The tutor gives the textbook rule. The student replies, “What does <em>tentative</em> mean?”</p>
  <p>Our Moodle plugin addresses two different questions. Which part of the instructor’s course should the tutor use? And how much help does this student need? We use retrieval-augmented generation (RAG) for the first and Bayesian knowledge tracing (BKT) for the second. The large language model (LLM) runs on an institutional server.</p>

  <section aria-labelledby="tutor-walk">
    <div class="tutor-kicker">01 / Course retrieval <span>Algorithms · Moodle</span></div>
    <h2 id="tutor-walk">From a question to <em>a worked example</em></h2>
    <p>Follow one conversation. The dialogue is scripted and the search uses illustrative data. This page makes no live model calls.</p>
    <div class="tutor-frame" id="tutor-demo">
      <div class="tutor-route" aria-label="The student asks through Moodle. The local tutor retrieves passages from the algorithms course.">
        <div data-node="student">Student</div><i></i>
        <div data-node="moodle">Moodle</div><i></i>
        <div data-node="model">Local LLM</div><i></i>
        <div data-node="course">Course notes</div>
      </div>
      <div class="tutor-pair">
        <div class="tutor-dialogue" aria-live="polite">
          <small>Student</small>
          <p id="tutor-student">How does Dijkstra choose the next vertex?</p>
          <small>Local tutor</small>
          <p id="tutor-answer">The tutor looks for the rule in the algorithms course before answering.</p>
        </div>
        <div class="tutor-evidence">
          <small id="tutor-source">Algorithms · 12 passages</small>
          <div id="tutor-chunks" aria-hidden="true"></div>
          <svg id="tutor-graph" viewBox="0 0 300 114" role="img" aria-label="From A to C, the direct edge costs 6. Going via B costs 2 plus 3.">
            <path d="M32 84 L150 22 L268 84" class="via"/>
            <path d="M32 84 H268" class="direct"/>
            <text x="78" y="44">2</text><text x="222" y="44">3</text><text x="150" y="105">6</text>
            <circle cx="32" cy="84" r="17"/><circle cx="150" cy="22" r="17"/><circle cx="268" cy="84" r="17"/>
            <text x="32" y="90">A</text><text x="150" y="28">B</text><text x="268" y="90">C</text>
          </svg>
          <p id="tutor-caption">Each passage is a short section of the instructor’s notes.</p>
        </div>
      </div>
      <div class="tutor-actions" id="tutor-nav" hidden>
        <button type="button" id="tutor-back">Back</button>
        <span id="tutor-position"></span>
        <button type="button" class="tutor-primary" id="tutor-next">Find passages</button>
      </div>
    </div>
    <p class="tutor-note">LangChain coordinates retrieval. FAISS finds passages with vectors close to the question’s vector. The tutor includes those passages in the prompt to DeepSeek-V3, served locally with llama.cpp. The model’s weights stay fixed.</p>
  </section>

  <section aria-labelledby="tutor-learning">
    <div class="tutor-kicker">02 / Learner model <span>Bayesian knowledge tracing</span></div>
    <h2 id="tutor-learning">What changes after <em>each answer?</em></h2>
    <p>A student can guess correctly or make a slip. BKT uses each response to update the probability that the student has mastered one skill. Try a few answers yourself, or play the 18 responses from the presentation.</p>
    <div class="tutor-frame">
      <div class="tutor-pair">
        <div>
          <small>Estimated mastery · shortest paths</small>
          <div class="tutor-probability" id="tutor-probability">35.0%</div>
          <div class="tutor-bar" aria-hidden="true"><div id="tutor-fill"></div></div>
          <p id="tutor-guidance" aria-live="polite">Review the rule for choosing the next vertex.</p>
        </div>
        <div class="tutor-evidence">
          <small id="tutor-count">Starting estimate</small>
          <svg id="tutor-trace" viewBox="0 0 340 135" role="img" aria-label="Mastery estimate starts at 35 percent">
            <path d="M41 14H329 M41 62H329 M41 110H329"/>
            <text x="1" y="18">100%</text><text x="9" y="66">50%</text><text x="18" y="114">0%</text>
            <polyline points="41,76.4" />
            <g></g>
          </svg>
          <p id="tutor-update">The starting estimate is a model assumption. It is not a test score.</p>
        </div>
      </div>
      <div class="tutor-actions" id="tutor-practice" hidden>
        <button type="button" id="tutor-yes">Correct ✓</button>
        <button type="button" id="tutor-no">Incorrect ×</button>
        <button type="button" class="tutor-primary" id="tutor-play">Play example</button>
        <button type="button" id="tutor-reset">Reset</button>
      </div>
    </div>
    <details>
      <summary>How the estimate is calculated</summary>
      <p>Start with a 35% chance of mastery. A student who has mastered the skill has a 10% chance of making a slip. A student who has yet to master it has a 20% chance of guessing correctly. Bayes’ rule combines these likelihoods with the previous estimate.</p>
      <p>For example, a correct first response raises the estimate to 70.8%. The model then allows a 15% chance of learning during the attempt, bringing the estimate to 75.2% for the next question. The suggested exercises use illustrative thresholds of 40% and 80%.</p>
    </details>
  </section>

  <section aria-labelledby="tutor-pilot">
    <div class="tutor-kicker">03 / Pilot study <span>Industrial maintenance</span></div>
    <h2 id="tutor-pilot">What we observed in <em>the pilot</em></h2>
    <p>We tested the plugin with supply chain management students in an Industrial Maintenance and Operational Safety course. The study compared the following measures with their baseline values.</p>
    <table>
      <thead><tr><th scope="col">Measure</th><th scope="col">Baseline</th><th scope="col">With tutor</th></tr></thead>
      <tbody>
        <tr><th scope="row">Success rate</th><td>65%</td><td>80%</td></tr>
        <tr><th scope="row">Average response time</th><td>45 s</td><td>36 s</td></tr>
        <tr><th scope="row">Daily interactions per student</th><td>5</td><td>8</td></tr>
      </tbody>
    </table>
    <p>Success rose by 15 percentage points. The pilot evaluated the combined system in one course, so these figures cannot isolate the contribution of retrieval or adaptation.</p>
    <p class="tutor-paper"><a href="https://doi.org/10.3844/jcssp.2026.1145.1157">Integration of Local Large Language Models, Retrieval-Augmented Generation, and Adaptive Learning ↗</a><br>Anass Belcaid and Kamal Reklaoui · <em>Journal of Computer Science</em>, 22(4), 1145–1157 (2026)</p>
  </section>
</div>
<script defer src="{{ '/assets/js/tutor.js' | relative_url }}"></script>
