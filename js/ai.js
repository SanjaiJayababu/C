/* ============================================================
   ai.js — AI Tutor powered by Anthropic Claude API
   ============================================================ */

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

// ── Helpers ────────────────────────────────────────────────

/**
 * Render a new message bubble in the AI chat.
 * @param {string} content  — message text (supports basic markdown)
 * @param {'assistant'|'user'} role
 */
function addAIMessage(content, role) {
  const container = document.getElementById('ai-messages');

  // Remove any pending typing indicator
  const typing = container.querySelector('.typing-indicator');
  if (typing) typing.remove();

  const msg = document.createElement('div');
  msg.className = `ai-message ${role}`;

  const label = document.createElement('div');
  label.className  = 'ai-message-label';
  label.textContent = role === 'assistant' ? 'AI Tutor' : 'You';

  const body = document.createElement('div');
  body.innerHTML = formatAIMessage(content);

  msg.appendChild(label);
  msg.appendChild(body);
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}

/**
 * Show animated "typing…" indicator.
 */
function showTypingIndicator() {
  const container = document.getElementById('ai-messages');
  const div = document.createElement('div');
  div.className = 'ai-message assistant typing-indicator';
  div.innerHTML = `
    <div class="ai-message-label">AI Tutor</div>
    <div class="typing-dots">
      <span></span><span></span><span></span>
    </div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

/**
 * Minimal markdown → HTML converter for AI responses.
 * Handles: fenced code blocks, inline code, bold, newlines.
 */
function formatAIMessage(text) {
  return text
    .replace(/```c\n?([\s\S]*?)```/g,  '<pre>$1</pre>')
    .replace(/```([\s\S]*?)```/g,      '<pre>$1</pre>')
    .replace(/`([^`]+)`/g,             '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g,       '<strong>$1</strong>')
    .replace(/\n/g,                    '<br>');
}

// ── API call ────────────────────────────────────────────────

/**
 * Send a message to Claude and return the reply text.
 * @param {string} userMessage
 * @returns {Promise<string>}
 */
async function callAI(userMessage) {
  const code        = document.getElementById('code-editor')?.value || '';
  const lesson      = window.currentLesson;
  const lessonCtx   = lesson
    ? `Current lesson: "${lesson.title}". Description: ${lesson.desc}.`
    : '';

  const systemPrompt = `You are an expert C programming tutor inside an interactive learning platform.
${lessonCtx}
The user's current code:
\`\`\`c
${code}
\`\`\`
Rules:
- Be concise, friendly, and educational.
- Explain compiler/runtime errors clearly, showing exactly what went wrong and how to fix it.
- Use \`\`\`c code blocks\`\`\` for code snippets.
- Guide the user toward the answer rather than just giving it — ask leading questions when appropriate.
- Keep responses under 250 words unless a detailed breakdown is truly necessary.`;

  try {
    const response = await fetch(ANTHROPIC_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model:      'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system:     systemPrompt,
        messages:   [{ role: 'user', content: userMessage }]
      })
    });

    if (!response.ok) throw new Error(`API ${response.status}`);
    const data = await response.json();
    return data.content[0].text;

  } catch (err) {
    return `⚠️ Couldn't connect to the AI tutor right now.\n\nError: ${err.message}`;
  }
}

// ── User interactions ───────────────────────────────────────

/**
 * Send a typed message from the input box.
 */
async function sendAIMessage() {
  const input = document.getElementById('ai-input');
  const msg   = input.value.trim();
  if (!msg) return;

  input.value = '';
  addAIMessage(msg, 'user');
  showTypingIndicator();
  document.getElementById('ai-send-btn').disabled = true;

  const reply = await callAI(msg);
  addAIMessage(reply, 'assistant');
  document.getElementById('ai-send-btn').disabled = false;
}

/**
 * Auto-ask AI to explain a compiler/runtime error.
 * @param {string} errorText
 * @param {string} code
 */
async function sendErrorToAI(errorText, code) {
  const prompt =
    `My C code produced this error:\n\`\`\`\n${errorText}\n\`\`\`\n` +
    `Please:\n1. Explain what this error means\n2. Why it happened\n3. Show the fix`;

  addAIMessage('🔴 I got an error — can you help me fix it?', 'user');
  showTypingIndicator();
  const reply = await callAI(prompt);
  addAIMessage(reply, 'assistant');
}

/**
 * One-click quick-action prompts.
 * @param {'explain'|'fix'|'hint'|'next'|'optimize'} type
 */
async function quickAction(type) {
  const lesson = window.currentLesson;

  const prompts = {
    explain:  'Please explain what my current code does, step by step.',
    fix:      'Review my code and identify any bugs, potential issues, or common C pitfalls.',
    hint:     `Give me a helpful hint for the challenge: "${lesson?.challenge || 'the current exercise'}" — without giving away the full solution.`,
    next:     'What C concept should I study after mastering this lesson? Give a brief roadmap.',
    optimize: 'How can I make my current code more efficient or idiomatic in C?'
  };

  addAIMessage(prompts[type], 'user');
  showTypingIndicator();
  const reply = await callAI(prompts[type]);
  addAIMessage(reply, 'assistant');
}

/**
 * Request a hint for the current lesson's challenge.
 */
async function requestHint() {
  if (!window.currentLesson) return;
  const msg = `Give me a hint for: "${window.currentLesson.challenge}" — don't spoil it, just nudge me in the right direction.`;
  addAIMessage('💡 Can I get a hint?', 'user');
  showTypingIndicator();
  const reply = await callAI(msg);
  addAIMessage(reply, 'assistant');
}

/**
 * Handle Enter (send) and Shift+Enter (newline) in the AI input.
 */
function handleAIKeyDown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendAIMessage();
  }
}
