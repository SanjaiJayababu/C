/* ============================================================
   runner.js — Execute C code via the Piston API
   ============================================================ */

const PISTON_API = 'https://emkc.org/api/v2/piston/execute';

let isRunning = false;

/**
 * Compile & run the code currently in the editor.
 * Uses the free Piston execution API (no API key required).
 */
async function runCode() {
  if (isRunning) return;

  const code = document.getElementById('code-editor').value.trim();
  if (!code) return;

  isRunning = true;
  const runBtn   = document.getElementById('run-btn');
  const statusEl = document.getElementById('output-status');
  const outputBody = document.getElementById('output-body');

  // Update UI to "running" state
  runBtn.disabled = true;
  runBtn.innerHTML = '<span class="spinner"></span> RUNNING';
  outputBody.innerHTML = '<span class="output-info">⚙ Compiling and running…</span>';
  statusEl.className   = 'output-status status-running';
  statusEl.textContent = 'RUNNING';
  statusEl.style.display = 'inline';

  try {
    const response = await fetch(PISTON_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: 'c',
        version:  '*',
        files: [{ name: 'main.c', content: code }],
        stdin: ''
      })
    });

    if (!response.ok) throw new Error(`API Error: ${response.status}`);

    const data    = await response.json();
    const run     = data.run;
    const compile = data.compile;

    outputBody.innerHTML = '';

    // ── Compile error ──
    if (compile && compile.stderr) {
      statusEl.className   = 'output-status status-error';
      statusEl.textContent = 'COMPILE ERROR';

      compile.stderr.trim().split('\n').forEach(line => {
        appendOutputLine(outputBody, line, 'output-stderr');
      });

      // Automatically ask AI to explain the error
      setTimeout(() => sendErrorToAI(compile.stderr.trim(), code), 400);

    } else if (run) {
      // ── Successful run ──
      if (run.stdout) {
        statusEl.className   = 'output-status status-success';
        statusEl.textContent = 'SUCCESS';

        run.stdout.trim().split('\n').forEach(line => {
          appendOutputLine(outputBody, line, 'output-stdout');
        });

        // Mark lesson complete on successful run
        if (window.currentLesson) {
          completedLessons.add(window.currentLesson.id);
          renderNav();
        }
      }

      // ── Runtime error ──
      if (run.stderr) {
        statusEl.className   = 'output-status status-error';
        statusEl.textContent = 'RUNTIME ERROR';

        run.stderr.trim().split('\n').forEach(line => {
          appendOutputLine(outputBody, line, 'output-stderr');
        });

        setTimeout(() => sendErrorToAI(run.stderr.trim(), code), 400);
      }

      // ── No output ──
      if (!run.stdout && !run.stderr) {
        statusEl.className   = 'output-status status-success';
        statusEl.textContent = 'SUCCESS';
        appendOutputLine(outputBody, '(Program exited with no output)', 'output-info');
      }
    }

  } catch (err) {
    statusEl.className   = 'output-status status-error';
    statusEl.textContent = 'NETWORK ERROR';
    outputBody.innerHTML =
      `<span class="output-stderr">Failed to reach the compiler.<br>Check your internet connection.<br>${err.message}</span>`;
  }

  isRunning = false;
  runBtn.disabled = false;
  runBtn.innerHTML = '▶ RUN';
}

/**
 * Append one line of text to the output panel.
 * @param {HTMLElement} container
 * @param {string}      text
 * @param {string}      cssClass
 */
function appendOutputLine(container, text, cssClass) {
  const span = document.createElement('span');
  span.className = `output-line ${cssClass}`;
  span.textContent = text;
  container.appendChild(span);
  container.appendChild(document.createElement('br'));
}

/**
 * Clear the output panel.
 */
function clearOutput() {
  const outputBody = document.getElementById('output-body');
  const statusEl   = document.getElementById('output-status');
  outputBody.innerHTML = '<span class="output-info">// Click RUN or press Ctrl+Enter to execute</span>';
  statusEl.style.display = 'none';
}
