(() => {
  const get = name => document.getElementById('tutor-' + name);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const question = get('student').textContent;
  const dialogue = [
    [question, get('answer').textContent, 'Find passages', 'student', 'moodle'],
    [question, 'The two closest passages explain which vertex to choose and how to update the costs of reaching its neighbors.', 'Show answer', 'model', 'course'],
    [question, 'Choose the unsettled vertex with the smallest tentative distance. Settle it, then check whether it offers a shorter path to each neighbor.', 'Ask for help', 'course', 'student'],
    ['What does “tentative distance” mean?', 'It’s the cheapest route we’ve found so far. We may still find a cheaper one. Let’s compare two routes.', 'Try a problem', 'model', 'student'],
    ['Let me try.', 'From A to C, is it cheaper to go directly or through B? Add up the edge costs before revealing the answer.', 'Reveal answer', 'model', 'student'],
    ['Through B. The total cost is 5.', 'Exactly. Going through B costs 2 + 3 = 5, which improves the tentative distance to C from 6 to 5.', 'Next challenge', 'student', 'model'],
    ['Can I try a harder one?', 'A → B costs 2 and B → D costs 4. A → C costs 1 and C → D costs 7. Which route to D is cheaper? Why might the cheapest first step mislead you?', 'Check solution', 'model', 'student'],
    ['A → B → D costs 6. A → C → D costs 8.', 'Right. Dijkstra compares total distances from the start. Visiting C first still leaves the possibility of improving the route to D via B.', 'Start again', 'student', 'model']
  ];

  // The defense example uses two-dimensional stand-ins for passage embeddings.
  const vectors = [[.12,.18],[.27,.76],[.43,.33],[.82,.19],[.18,.52],[.48,.88],
    [.70,.60],[.89,.84],[.52,.57],[.86,.49],[.34,.12],[.08,.91]];
  const distances = vectors.map(([x,y], i) => ({i, d: Math.hypot(x-.68, y-.62)}));
  const nearest = distances.sort((a,b) => a.d-b.d).slice(0,2).map(hit => hit.i);
  const chunks = vectors.map((_, i) => {
    const tile = document.createElement('span');
    tile.textContent = 'C' + String(i+1).padStart(2,'0');
    get('chunks').append(tile);
    return tile;
  });
  const passages = nearest.map(i => chunks[i].textContent);
  const nodes = [...get('demo').querySelectorAll('[data-node]')];
  let step = 0;
  function show(index) {
    step = index;
    const [student, answer, next, from, to] = dialogue[step];
    get('student').textContent = student;
    get('answer').textContent = answer;
    get('next').textContent = next;
    get('position').textContent = (step+1) + ' / ' + dialogue.length;
    get('back').disabled = step === 0;
    const a = nodes.findIndex(node => node.dataset.node === from);
    const b = nodes.findIndex(node => node.dataset.node === to);
    nodes.forEach((node, i) => {
      node.classList.toggle('lit', i >= Math.min(a,b) && i <= Math.max(a,b));
      const link = node.nextElementSibling;
      if (link) {
        link.classList.toggle('lit', i >= Math.min(a,b) && i < Math.max(a,b));
        link.classList.toggle('reverse', b < a);
      }
    });
    get('chunks').hidden = step >= 4;
    get('graph').style.display = step === 4 || step === 5 ? 'block' : 'none';
    get('graph').classList.toggle('solved', step === 5);
    chunks.forEach((tile, i) => {
      tile.classList.toggle('match', step > 0 && nearest.includes(i));
      if (step === 1 && !reduced.matches) {
        tile.animate([{background:'#c1dae3'}, {background:'#c1dae3'}], {duration:135, delay:i*110});
        if (nearest.includes(i)) tile.animate([{background:'#fff', color:'#486776'},{}], {duration:150, delay:i*110, fill:'backwards'});
      }
    });
    get('source').textContent = step < 4 ? 'Algorithms · 12 passages' : step < 6 ? 'Route comparison' : 'Challenge · four vertices';
    get('caption').textContent = [
      'Each passage is a short section of the instructor’s notes.',
      passages.join(' and ') + ' are nearest to the question in this example.',
      passages[0] + ' · Pick the nearest unsettled vertex. ' + passages[1] + ' · Update path costs.',
      'The tutor rephrases the same rule using the course passages.',
      'Compare the direct edge with the two edges through B.',
      'The shorter route costs one unit less.',
      'Route 1 · A → B → D, costs 2 + 4. Route 2 · A → C → D, costs 1 + 7.',
      'The smaller first edge leads to the more expensive route.'
    ][step];
  }
  get('back').onclick = () => show(Math.max(0,step-1));
  get('next').onclick = () => show((step+1) % dialogue.length);
  get('nav').hidden = false;
  show(0);

  const example = [0,1,0,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1];
  const percent = p => p >= .9995 ? '>99.9%' : (100*p).toFixed(1) + '%';
  const graph = get('trace');
  const history = [{p:.35}];
  let timer = null;
  let scripted = false;
  function record(correct) {
    const prior = history[history.length-1].p;
    const mastered = prior * (correct ? .9 : .1);
    const unmastered = (1-prior) * (correct ? .2 : .8);
    const posterior = mastered / (mastered + unmastered);
    history.push({correct, posterior, p: posterior + (1-posterior)*.15});
    render();
  }

  function render() {
    const last = history[history.length-1];
    const count = history.length-1;
    get('probability').textContent = percent(last.p);
    get('fill').style.width = (100*last.p) + '%';
    get('guidance').textContent = last.p < .4 ? 'Review the rule for choosing the next vertex.'
      : last.p < .8 ? 'Offer a worked example and ask the student to complete one step.'
      : 'Ask the student to compare two routes and justify the choice.';
    get('count').textContent = count ? 'Response ' + count + (last.correct ? ' · Correct' : ' · Incorrect') : 'Starting estimate';
    get('update').textContent = count ? 'After observing the answer: ' + percent(last.posterior) + '. After allowing for learning: ' + percent(last.p) + '.'
      : 'The starting estimate is a model assumption. It is not a test score.';
    graph.setAttribute('aria-label', get('count').textContent + ', estimated mastery ' + percent(last.p));
    const marks = graph.querySelector('g');
    marks.replaceChildren();
    const points = history.slice(-19).map((item,i) => {
      const x = 41 + i*16;
      const y = 110 - item.p*96;
      const dot = document.createElementNS(graph.namespaceURI,'circle');
      dot.setAttribute('cx',x);
      dot.setAttribute('cy',y);
      dot.setAttribute('r',3);
      marks.append(dot);
      if (item.correct !== undefined) {
        const label = document.createElementNS(graph.namespaceURI,'text');
        label.setAttribute('x',x);
        label.setAttribute('y',130);
        label.setAttribute('text-anchor','middle');
        label.textContent = item.correct ? '✓' : '×';
        marks.append(label);
      }
      return x + ',' + y;
    });
    graph.querySelector('polyline').setAttribute('points', points.join(' '));
  }

  function pause() {
    clearInterval(timer);
    timer = null;
    get('play').textContent = scripted && history.length <= example.length ? 'Resume' : 'Play example';
  }
  function reset() {
    scripted = false;
    pause();
    history.length = 1;
    render();
  }
  get('reset').onclick = reset;
  for (const id of ['yes','no']) {
    get(id).onclick = () => {
      scripted = false;
      pause();
      record(id === 'yes');
    };
  }
  get('play').onclick = () => {
    if (timer) return pause();
    if (!scripted || history.length > example.length) reset();
    scripted = true;
    const tick = () => {
      record(Boolean(example[history.length-1]));
      if (history.length > example.length) pause();
    };
    get('play').textContent = 'Pause';
    timer = setInterval(tick,1200);
    tick();
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  get('practice').hidden = false;
  render();
})();
