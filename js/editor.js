/* ============================================================
   editor.js — Code editor interactions
   ============================================================ */

/**
 * Rebuild the line-number gutter to match the current content.
 */
function updateLineNumbers() {
  const editor = document.getElementById('code-editor');
  const lineCount = editor.value.split('\n').length;
  const container = document.getElementById('line-numbers');

  let html = '';
  for (let i = 1; i <= lineCount; i++) {
    html += `<span>${i}</span>`;
  }
  container.innerHTML = html;
}

/**
 * Keep line-number gutter scroll in sync with editor scroll.
 */
function syncScroll() {
  const editor  = document.getElementById('code-editor');
  const lineNums = document.getElementById('line-numbers');
  lineNums.scrollTop = editor.scrollTop;
}

/**
 * Handle special keypresses inside the editor:
 *   Tab        → insert 4 spaces
 *   Enter      → update line numbers
 *   Ctrl/Cmd+Enter → run code
 */
function handleEditorKeyDown(e) {
  if (e.key === 'Tab') {
    e.preventDefault();
    const start = e.target.selectionStart;
    const end   = e.target.selectionEnd;
    e.target.value =
      e.target.value.substring(0, start) + '    ' + e.target.value.substring(end);
    e.target.selectionStart = e.target.selectionEnd = start + 4;
    updateLineNumbers();
  }

  if (e.key === 'Enter') {
    setTimeout(updateLineNumbers, 0);
  }

  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    runCode();
  }
}

/**
 * Restore editor to the current lesson's default code.
 */
function resetCode() {
  if (!window.currentLesson) return;
  document.getElementById('code-editor').value = window.currentLesson.defaultCode;
  updateLineNumbers();
  clearOutput();
}
