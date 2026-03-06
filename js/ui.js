/* ============================================================
   ui.js — DOM rendering: navigation, lesson panel, AI toggle
   ============================================================ */

// Badge accent colours (mirrors CSS)
const BADGE_COLOR = {
  'badge-beginner':     '#00ff88',
  'badge-intermediate': '#ff6b35',
  'badge-advanced':     '#a78bfa'
};

// ── Navigation ──────────────────────────────────────────────

/**
 * Re-render the sidebar nav and update the progress bar.
 */
function renderNav() {
  const menu = document.getElementById('nav-menu');
  menu.innerHTML = '';

  CURRICULUM.forEach(section => {
    const secDiv = document.createElement('div');
    secDiv.className = 'nav-section';

    const label = document.createElement('div');
    label.className   = 'nav-section-label';
    label.textContent = section.section;
    secDiv.appendChild(label);

    section.items.forEach(lesson => {
      const isActive    = window.currentLesson?.id === lesson.id;
      const isCompleted = completedLessons.has(lesson.id);

      const item = document.createElement('div');
      item.className =
        `nav-item${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}`;
      item.onclick = () => loadLesson(lesson.id);

      item.innerHTML = `
        <span class="nav-icon">📄</span>
        <span>${lesson.title}</span>
        <span class="nav-badge ${lesson.badge}">${lesson.tag}</span>
      `;
      secDiv.appendChild(item);
    });

    menu.appendChild(secDiv);
  });

  // Progress bar
  const pct = Math.round((completedLessons.size / ALL_LESSONS.length) * 100);
  document.getElementById('progress-pct').textContent = pct + '%';
  document.getElementById('progress-fill').style.width  = pct + '%';
}

// ── Lesson panel ────────────────────────────────────────────

/**
 * Render the lesson description / concepts / challenge panel.
 * @param {object} lesson
 */
function renderLessonPanel(lesson) {
  const panel = document.getElementById('lesson-panel');
  const col   = BADGE_COLOR[lesson.badge] ?? '#888';

  const conceptsHTML = lesson.concepts.map(c => `
    <div class="concept-block">
      <div class="concept-title">${c.title}</div>
      <div class="concept-text">${c.text}</div>
    </div>
  `).join('');

  const prevBtn = lesson.id > 0
    ? `<button class="btn btn-ghost" onclick="loadLesson(${lesson.id - 1})">← Previous</button>`
    : '';

  const nextBtn = lesson.id < ALL_LESSONS.length - 1
    ? `<button class="btn btn-run" onclick="markDoneAndNext()">Complete &amp; Next →</button>`
    : `<button class="btn btn-run" onclick="markDone()">🏆 Complete Course!</button>`;

  panel.innerHTML = `
    <div class="lesson-header">
      <div class="lesson-tag"
           style="background:${col}22; color:${col}; border:1px solid ${col}44">
        ${lesson.tag}
      </div>
      <div class="lesson-title">${lesson.title}</div>
      <div class="lesson-desc">${lesson.desc}</div>
    </div>
    <div class="lesson-body">
      ${conceptsHTML}

      <div class="hint-box">
        <span class="hint-icon">💡</span>
        <div><strong>Pro Tip:</strong> ${lesson.hint}</div>
      </div>

      <div class="challenge-box">
        <div class="challenge-title">🎯 Your Challenge</div>
        <div class="challenge-text">${lesson.challenge}</div>
      </div>

      <div style="margin-top:24px; display:flex; gap:10px; flex-wrap:wrap;">
        ${prevBtn}
        ${nextBtn}
      </div>
    </div>
  `;
}

// ── AI panel toggle ─────────────────────────────────────────

let aiVisible = false;

/**
 * Show or hide the AI tutor panel.
 */
function toggleAI() {
  const panel = document.getElementById('ai-panel');
  if (aiVisible) {
    panel.style.display = 'none';
    aiVisible = false;
  } else {
    panel.style.display = 'flex';
    aiVisible = true;
  }
}
