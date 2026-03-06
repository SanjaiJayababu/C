/* ============================================================
   main.js — App bootstrap, state, and lesson loading
   ============================================================ */

// ── App state ────────────────────────────────────────────────
window.currentLesson = null;
const completedLessons = new Set();

// ── Lesson loading ───────────────────────────────────────────

/**
 * Load a lesson by its flat index id.
 * Shows the editor, populates the lesson panel and code editor.
 * @param {number} id
 */
function loadLesson(id) {
  const lesson = ALL_LESSONS.find(l => l.id === id);
  if (!lesson) return;

  window.currentLesson = lesson;

  // Show editor layout, hide welcome screen
  document.getElementById('welcome-screen').style.display  = 'none';
  document.getElementById('lesson-panel').style.display    = 'flex';
  document.getElementById('editor-panel').style.display    = 'flex';
  document.getElementById('run-btn').style.display         = 'flex';
  document.getElementById('reset-btn').style.display       = 'inline-flex';
  document.getElementById('hint-btn').style.display        = 'inline-flex';

  // Show AI panel on first lesson load
  if (!aiVisible) {
    document.getElementById('ai-panel').style.display = 'flex';
    aiVisible = true;
  }

  // Update top bar title
  document.getElementById('topbar-title').innerHTML =
    `Lesson ${id + 1} / ${ALL_LESSONS.length} &nbsp;›&nbsp; <span>${lesson.title}</span>`;

  // Render lesson description panel
  renderLessonPanel(lesson);

  // Populate editor with default code
  const editor = document.getElementById('code-editor');
  editor.value = lesson.defaultCode;
  updateLineNumbers();
  clearOutput();

  // Refresh nav to highlight active item
  renderNav();

  // Greet with context-aware AI message
  addAIMessage(
    `Ready for **"${lesson.title}"**! The starter code is loaded in the editor. ` +
    `Run it, experiment with it, and ask me anything. 🎓`,
    'assistant'
  );
}

// ── Navigation helpers ────────────────────────────────────────

/**
 * Mark current lesson complete and advance to the next.
 */
function markDoneAndNext() {
  if (!window.currentLesson) return;
  completedLessons.add(window.currentLesson.id);
  renderNav();
  loadLesson(window.currentLesson.id + 1);
}

/**
 * Mark the final lesson complete.
 */
function markDone() {
  if (!window.currentLesson) return;
  completedLessons.add(window.currentLesson.id);
  renderNav();
  addAIMessage(
    '🎉 **Congratulations!** You\'ve completed all lessons! You\'re now a C programmer.\n\n' +
    'Next steps:\n- Build real projects (shell, linked-list library, mini-game)\n' +
    '- Study OS internals, networking sockets, and embedded systems\n' +
    '- Explore tools like GDB, Valgrind, and AddressSanitizer\n\nKeep forging! ⚙️',
    'assistant'
  );
}

// ── Initialise ───────────────────────────────────────────────
renderNav();
