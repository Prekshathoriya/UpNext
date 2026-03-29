"use strict";

/* ── 1. GSAP PLUGIN REGISTRATION ────────────────────────── */
gsap.registerPlugin(ScrollTrigger, TextPlugin);

/* ── 2. CUSTOM CURSOR ─────────────────────────────────────── */
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  document.addEventListener('mousemove', e => {
    dot.style.left = e.clientX + 'px';
    dot.style.top  = e.clientY + 'px';
    gsap.to(ring, { left: e.clientX, top: e.clientY, duration: 0.1, ease: 'power2.out' });
  });
})();

/* ── 3. NAVBAR SCROLL EFFECT ──────────────────────────────── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar')?.classList.toggle('scrolled', scrollY > 60);
}, { passive: true });

/* ── 4. PARTICLES.JS ──────────────────────────────────────── */
if (typeof particlesJS !== 'undefined') {
  particlesJS('particles-js', {
    particles: {
      number: { value: 55, density: { enable: true, value_area: 900 } },
      color:  { value: ['#D84040', '#8E1616', '#EEEEEE'] },
      shape:  { type: 'circle' },
      opacity: { value: 0.18, random: true },
      size:    { value: 2.5, random: true },
      line_linked: { enable: true, distance: 130, color: '#8E1616', opacity: 0.08, width: 1 },
      move: { enable: true, speed: 0.7, direction: 'none', random: true, out_mode: 'out' }
    },
    interactivity: {
      detect_on: 'canvas',
      events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' } },
      modes:  { repulse: { distance: 80 }, push: { particles_nb: 3 } }
    },
    retina_detect: true
  });
}

/* ── 5. HERO ENTRANCE ─────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {

  function typeTitle(text) {
    const el = document.getElementById('typed-title');
    if (!el) return;
    el.textContent = '';
    let i = 0;
    const iv = setInterval(() => {
      el.textContent += text[i++];
      if (i >= text.length) clearInterval(iv);
    }, 55);
  }

  const heroTL = gsap.timeline({ delay: 0.15 });

  heroTL
    .fromTo('#hero-eyebrow',
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
    .call(() => typeTitle('BUILD YOUR NEXT PROJECT'))
    .fromTo('#hero-sub',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
      '+=0.2'
    )
    .fromTo('#hero-cta',
      { opacity: 0, y: 16, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.4)' },
      '-=0.2'
    )
    .fromTo('#hero-stats',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      '-=0.1'
    )
    .fromTo('#scroll-cue',
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      '-=0.1'
    );

  /* ── 6. SCROLLREVEAL REMOVED — was hiding elements permanently ──
     Replaced with GSAP ScrollTrigger animations below instead.   */

  /* ── 7. VANILLA TILT ────────────────────────────────────── */
  initTilt();

  /* ── 8. MAGNETIC HOVER on hero CTA ──────────────────────── */
  document.querySelectorAll('.btn-cta').forEach(btn => {
    btn.addEventListener('mousemove', function(e) {
      const r  = this.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top  + r.height / 2);
      gsap.to(this, { x: dx * 0.18, y: dy * 0.18, duration: 0.35, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', function() {
      gsap.to(this, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' });
    });
  });

  /* ── 9. GSAP scroll animations for input section ────────── */
  gsap.fromTo('.section-header',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
      scrollTrigger: { trigger: '.section-header', start: 'top 95%', once: true } }
  );

  document.querySelectorAll('.input-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: i * 0.08,
        scrollTrigger: { trigger: card, start: 'top 95%', once: true } }
    );
  });

  gsap.fromTo('.text-center.mt-5',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
      scrollTrigger: { trigger: '.text-center.mt-5', start: 'top 95%', once: true } }
  );

});

/* ── 9. VANILLA TILT INIT ─────────────────────────────────── */
function initTilt() {
  if (typeof VanillaTilt === 'undefined') return;
  VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
    max: 10, speed: 400, glare: true, 'max-glare': 0.12, scale: 1.02
  });
}

/* ── 10. EXPERIENCE LEVEL CHIPS ───────────────────────────── */
document.querySelectorAll('.level-chip').forEach(chip => {
  chip.addEventListener('click', function() {
    document.querySelectorAll('.level-chip').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
    document.getElementById('experience_level').value = this.dataset.val;
    gsap.fromTo(this, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
  });
});

/* ── 11. TECH STACK TOGGLE ────────────────────────────────── */
document.querySelectorAll('.stack-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.stack-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    document.getElementById('tech_stack_pref').value = this.dataset.val;
    gsap.fromTo(this, { scale: 0.92 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
  });
});

/* ── 12. FILE DROP ZONE ───────────────────────────────────── */
const dropZone    = document.getElementById('drop-zone');
const fileInput   = document.getElementById('resume_pdf');
const dropFilename= document.getElementById('drop-filename');

fileInput?.addEventListener('change', () => handleFileSelect(fileInput.files[0]));
dropZone?.addEventListener('dragover',  e => { e.preventDefault(); dropZone.classList.add('drag-over'); });
dropZone?.addEventListener('dragleave', ()  => dropZone.classList.remove('drag-over'));
dropZone?.addEventListener('drop', e => {
  e.preventDefault();
  dropZone.classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file?.type === 'application/pdf') handleFileSelect(file);
  else showToast('Please upload a PDF file', 'error');
});

function handleFileSelect(file) {
  if (!file) return;
  if (file.size > 1_048_576) { showToast('File exceeds 1MB limit', 'error'); return; }
  dropFilename.textContent = '\u2713 ' + file.name;
  const dt = new DataTransfer();
  dt.items.add(file);
  fileInput.files = dt.files;
  gsap.fromTo(dropFilename, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4 });
}

/* ── 13. INPUT FOCUS MICRO-INTERACTION ────────────────────── */
document.querySelectorAll('.upnext-input').forEach(el => {
  el.addEventListener('focus', () => {
    const card = el.closest('.input-card');
    if (card) gsap.to(card, { boxShadow: '0 0 24px rgba(216,64,64,0.1)', duration: 0.3 });
  });
  el.addEventListener('blur', () => {
    const card = el.closest('.input-card');
    if (card) gsap.to(card, { boxShadow: 'none', duration: 0.3 });
  });
});

/* ── 14. OUTPUT TAB CLICKS ────────────────────────────────── */
document.addEventListener('click', e => {
  if (e.target.classList.contains('tech-tab')) {
    document.querySelectorAll('.tech-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    const tab = e.target.dataset.tab;
    document.querySelectorAll('.tech-panel').forEach(p => p.style.display = 'none');
    const panel = document.getElementById('tech-' + tab);
    if (panel) {
      panel.style.display = 'grid';
      gsap.fromTo(panel, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 });
    }
  }

  if (e.target.classList.contains('prompt-tab')) {
    document.querySelectorAll('.prompt-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    if (window._blueprintData) updatePromptDisplay(window._blueprintData.ai_prompt, e.target.dataset.lvl);
  }
});

/* ── 15. COPY BUTTON ──────────────────────────────────────── */
document.getElementById('copy-btn')?.addEventListener('click', () => {
  const text = document.getElementById('prompt-text')?.textContent;
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => {
    showToast('Prompt copied!');
    gsap.fromTo('#copy-btn', { scale: 0.9 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
  });
});

/* ── 16. DOWNLOAD JSON ────────────────────────────────────── */
document.getElementById('download-btn')?.addEventListener('click', () => {
  if (!window._blueprintData) return;
  const blob = new Blob([JSON.stringify(window._blueprintData, null, 2)], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = Object.assign(document.createElement('a'), { href: url, download: 'upnext-blueprint.json' });
  a.click();
  URL.revokeObjectURL(url);
  showToast('Blueprint downloaded!');
});

/* ── 17. RESTART BUTTON ───────────────────────────────────── */
document.getElementById('restart-btn')?.addEventListener('click', () => {
  const out = document.getElementById('output-section');
  gsap.to(out, { opacity: 0, y: -20, duration: 0.4, onComplete: () => {
    out.style.display = 'none';
    gsap.set(out, { opacity: 1, y: 0 });
    document.getElementById('upnext-form')?.reset();
    if (dropFilename) dropFilename.textContent = '';
    document.querySelectorAll('.level-chip').forEach(c => c.classList.remove('active'));
    document.querySelector('.level-chip[data-val="Advanced"]')?.classList.add('active');
    document.getElementById('experience_level').value = 'Advanced';
    document.querySelectorAll('.stack-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.stack-btn[data-val="free"]')?.classList.add('active');
    document.getElementById('tech_stack_pref').value = 'free';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }});
});

/* ── 18. FORM SUBMIT ──────────────────────────────────────── */
document.getElementById('upnext-form')?.addEventListener('submit', async function(e) {
  e.preventDefault();

  const requiredIds = ['user_name', 'target_job', 'project_description', 'domain'];
  for (const id of requiredIds) {
    if (!document.getElementById(id)?.value.trim()) {
      showToast('Please fill in: ' + id.replace(/_/g,' '), 'error');
      return;
    }
  }
  if (!fileInput?.files[0]) {
    showToast('Please upload your resume PDF', 'error');
    return;
  }

  const btn       = document.getElementById('submit-btn');
  const btnText   = document.getElementById('btn-text');
  const btnLoader = document.getElementById('btn-loader');
  const btnIcon   = document.getElementById('btn-icon');
  if (btn) btn.disabled = true;
  if (btnText)   btnText.style.display   = 'none';
  if (btnLoader) btnLoader.style.display = 'inline-flex';
  if (btnIcon)   btnIcon.style.display   = 'none';

  try {
    const res = await fetch('http://localhost:5000/api/generate', {
      method: 'POST', body: new FormData(this)
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Server error' }));
      throw new Error(err.error || 'Unknown server error');
    }

    const data = await res.json();
    window._blueprintData = data;
    renderOutput(data);

  } catch (err) {
    console.error(err);
    showToast('Error: ' + err.message, 'error');
  } finally {
    if (btn)       btn.disabled          = false;
    if (btnText)   btnText.style.display   = 'inline';
    if (btnLoader) btnLoader.style.display = 'none';
    if (btnIcon)   btnIcon.style.display   = 'inline';
  }
});

/* ── 19. RENDER OUTPUT ────────────────────────────────────── */
function renderOutput(d) {
  const section = document.getElementById('output-section');
  section.style.display = 'block';
  gsap.fromTo(section, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' });
  setTimeout(() => section.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);

  document.getElementById('user-name-out').textContent = d.user_name;
  gsap.fromTo('#greeting-banner', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.2 });

  document.getElementById('ov-title').textContent      = d.project_title;
  document.getElementById('ov-desc').textContent       = d.project_description;
  document.getElementById('ov-domain').textContent     = d.domain;
  document.getElementById('ov-time').textContent       = d.estimated_time;
  document.getElementById('ov-difficulty').textContent = d.difficulty;

  renderImpactScore(d.impact_score);

  const gl = document.getElementById('goals-list');
  gl.innerHTML = '';
  d.goals.forEach(g => { const li = document.createElement('li'); li.textContent = g; gl.appendChild(li); });

  const fg = document.getElementById('features-grid');
  fg.innerHTML = '';
  d.features.forEach(f => {
    fg.innerHTML += '<div class="feature-card"><div class="feature-icon">' + f.icon + '</div><div class="feature-name">' + f.name + '</div><div class="feature-desc">' + f.description + '</div></div>';
  });

  const eg = document.getElementById('enhancements-grid');
  eg.innerHTML = '';
  d.enhancements.forEach(en => {
    eg.innerHTML += '<div class="enhance-card" data-tilt data-tilt-max="6" data-tilt-speed="300"><div class="enhance-tag">' + en.category + '</div><div class="enhance-title">' + en.title + '</div><div class="enhance-desc">' + en.description + '</div></div>';
  });

  renderTechStack(d.tech_stack);

  const tl = document.getElementById('impl-timeline');
  tl.innerHTML = '';
  d.implementation_plan.forEach((step, i) => {
    const div = document.createElement('div');
    div.className = 'impl-step';
    div.innerHTML = '<div class="step-phase">Phase ' + (i+1) + '</div><div class="step-title">' + step.title + '</div><div class="step-desc">' + step.description + '</div><ul class="step-tasks">' + step.tasks.map(t => '<li>' + t + '</li>').join('') + '</ul>';
    tl.appendChild(div);
  });

  const rl = document.getElementById('resources-list');
  rl.innerHTML = '';
  d.resources.forEach(r => {
    rl.innerHTML += '<div class="resource-item"><div class="res-icon">' + r.icon + '</div><div><div class="res-name">' + r.name + '</div><div class="res-type">' + r.type + '</div></div></div>';
  });

  const ag = document.getElementById('adv-grid');
  ag.innerHTML = '';
  d.advanced_ideas.forEach(a => {
    ag.innerHTML += '<div class="adv-card"><div class="adv-label">EXTENSION</div><div class="adv-title">' + a.title + '</div><div class="adv-desc">' + a.description + '</div></div>';
  });

  updatePromptDisplay(d.ai_prompt, 'basic');

  setTimeout(() => {
    initTilt();
    animateTimeline();
    ScrollTrigger.refresh();
  }, 300);
}

/* ── 20. RENDER TECH STACK ────────────────────────────────── */
function renderTechStack(stack) {
  const freeP = document.getElementById('tech-free');
  const paidP = document.getElementById('tech-paid');
  freeP.innerHTML = '';
  paidP.innerHTML = '';

  const item = (tech, tier) =>
    '<div class="tech-item" data-tilt data-tilt-max="8" data-tilt-speed="200"><span class="tech-emoji">' + tech.emoji + '</span><div><div class="tech-name">' + tech.name + '</div><div class="tech-role">' + tech.role + '</div><div class="tech-badge">' + tier.toUpperCase() + '</div></div></div>';

  (stack.free || []).forEach(t => freeP.innerHTML += item(t, 'free'));
  (stack.paid || []).forEach(t => paidP.innerHTML += item(t, 'paid'));
}

/* ── 21. IMPACT SCORE RING ────────────────────────────────── */
function renderImpactScore(scoreData) {
  const circ   = 326.7;
  const offset = circ - (scoreData.total / 50) * circ;
  const ring   = document.getElementById('ring-fill');
  const numEl  = document.getElementById('impact-num');

  const bd = document.getElementById('impact-breakdown');
  bd.innerHTML = '';
  scoreData.breakdown.forEach(item => {
    const pct = Math.round((item.score / item.max) * 100);
    const row = document.createElement('div');
    row.className = 'impact-row';
    row.innerHTML = '<span class="impact-row-label">' + item.label + '</span><div class="impact-bar-wrap"><div class="impact-bar" data-w="' + pct + '"></div></div><span class="impact-row-val">' + item.score + '</span>';
    bd.appendChild(row);
  });

  ScrollTrigger.create({
    trigger: '#out-impact', start: 'top 82%', once: true,
    onEnter: () => {
      gsap.to(ring, { strokeDashoffset: offset, duration: 1.6, ease: 'power2.out' });
      const counter = { val: 0 };
      gsap.to(counter, {
        val: scoreData.total, duration: 1.5, ease: 'power2.out',
        onUpdate: () => { numEl.textContent = Math.round(counter.val); }
      });
      document.querySelectorAll('.impact-bar').forEach(bar => {
        gsap.to(bar, { width: bar.dataset.w + '%', duration: 1.4, ease: 'power2.out', delay: 0.2 });
      });
    }
  });
}

/* ── 22. TIMELINE SCROLL ANIMATION ───────────────────────── */
function animateTimeline() {
  document.querySelectorAll('.impl-step').forEach((step, i) => {
    gsap.fromTo(step,
      { opacity: 0, x: -24 },
      { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out', delay: i * 0.1,
        scrollTrigger: { trigger: step, start: 'top 90%', once: true } }
    );
  });
}

/* ── 23. AI PROMPT DISPLAY ────────────────────────────────── */
function updatePromptDisplay(prompts, lvl) {
  const el = document.getElementById('prompt-text');
  if (!el) return;
  el.textContent = prompts[lvl] || '';
  gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.4 });
}

/* ── 24. TOAST ────────────────────────────────────────────── */
function showToast(msg, type) {
  type = type || 'success';
  let toast = document.querySelector('.upnext-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'upnext-toast';
    document.body.appendChild(toast);
  }
  toast.className = 'upnext-toast' + (type === 'error' ? ' error' : '');
  toast.textContent = msg;
  requestAnimationFrame(() => {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
  });
}