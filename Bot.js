      // ─── ARIA Decision Tree Chatbot Engine ───────────────────────────────────────
// Pure vanilla JS. No API. No frameworks. Just JSON + logic.
// ─────────────────────────────────────────────────────────────────────────────

const chatWindow  = document.getElementById('chatWindow');
const optionsArea = document.getElementById('optionsArea');
const restartBtn  = document.getElementById('restartBtn');
const clockEl     = document.getElementById('clock');

let tree = {};          // Will hold parsed tree.json
let history = [];       // Conversation history for display

// ─── Clock ───────────────────────────────────────────────────────────────────
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();

// ─── Load tree.json ──────────────────────────────────────────────────────────
async function loadTree() {
  try {
    const res = await fetch('tree.json');
    tree = await res.json();
    startChat();
  } catch (e) {
    // Fallback: show error in chat
    showError();
  }
}

function showError() {
  appendBotMessage("⚠ Could not load tree.json. Make sure you're running this from a local server (e.g. VS Code Live Server or python -m http.server). GitHub Pages will work fine.", []);
}

// ─── Render helpers ──────────────────────────────────────────────────────────

function createAvatar(type) {
  const el = document.createElement('div');
  el.className = 'avatar';
  el.textContent = type === 'bot' ? 'AI' : 'YOU';
  return el;
}

// Show typing indicator, return the element so we can remove it later
function showTyping() {
  const wrap = document.createElement('div');
  wrap.className = 'msg bot';
  wrap.id = 'typing-indicator';
  wrap.appendChild(createAvatar('bot'));

  const dots = document.createElement('div');
  dots.className = 'typing-dots';
  dots.innerHTML = '<span></span><span></span><span></span>';
  wrap.appendChild(dots);

  chatWindow.appendChild(wrap);
  scrollBottom();
  return wrap;
}

function removeTyping() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

// Append a user bubble instantly
function appendUserMessage(label) {
  const wrap = document.createElement('div');
  wrap.className = 'msg user';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = label;

  wrap.appendChild(createAvatar('user'));
  wrap.appendChild(bubble);
  chatWindow.appendChild(wrap);
  scrollBottom();
}

// Append a bot bubble with typewriter effect
function appendBotMessage(node, options) {
  return new Promise(resolve => {
    const wrap = document.createElement('div');
    wrap.className = 'msg bot';
    wrap.appendChild(createAvatar('bot'));

    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    wrap.appendChild(bubble);
    chatWindow.appendChild(wrap);

    // Typewriter for main message
    typeWrite(bubble, node.message || node, 22, () => {

      // If there are step items, append them
      if (node.steps && node.steps.length) {
        const list = document.createElement('div');
        list.className = 'steps-list';
        node.steps.forEach((step, i) => {
          setTimeout(() => {
            const item = document.createElement('div');
            item.className = 'step-item';
            item.textContent = step;
            list.appendChild(item);
            scrollBottom();
            if (i === node.steps.length - 1 && node.followup) {
              const fu = document.createElement('div');
              fu.className = 'followup';
              fu.textContent = node.followup;
              bubble.appendChild(fu);
              scrollBottom();
              setTimeout(resolve, 200);
            } else if (i === node.steps.length - 1) {
              setTimeout(resolve, 200);
            }
          }, i * 180);
        });
        bubble.appendChild(list);
      } else {
        setTimeout(resolve, 150);
      }
    });
  });
}

// Typewriter character-by-character
function typeWrite(el, text, speed, onDone) {
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  el.appendChild(cursor);

  const interval = setInterval(() => {
    if (i < text.length) {
      cursor.insertAdjacentText('beforebegin', text[i]);
      i++;
      scrollBottom();
    } else {
      clearInterval(interval);
      cursor.remove();
      if (onDone) onDone();
    }
  }, speed);
}

// Render option buttons
function renderOptions(options) {
  optionsArea.innerHTML = '';
  if (!options || options.length === 0) {
    const lbl = document.createElement('div');
    lbl.className = 'waiting-label';
    lbl.textContent = '— end of conversation —';
    optionsArea.appendChild(lbl);
    return;
  }

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.textContent = opt.label;
    btn.addEventListener('click', () => handleChoice(opt));
    optionsArea.appendChild(btn);
  });
}

function clearOptions() {
  optionsArea.innerHTML = '';
  const lbl = document.createElement('div');
  lbl.className = 'waiting-label';
  lbl.textContent = 'ARIA is thinking...';
  optionsArea.appendChild(lbl);
}

function scrollBottom() {
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// ─── Core Logic ──────────────────────────────────────────────────────────────

async function handleChoice(opt) {
  // Disable all buttons immediately
  clearOptions();

  // Show user's choice
  appendUserMessage(opt.label);

  // Show typing
  const typingEl = showTyping();
  await delay(900 + Math.random() * 400);
  removeTyping();

  // Navigate to next node
  const nextNode = tree[opt.next];
  if (!nextNode) {
    await appendBotMessage({ message: "Hmm, I don't have a response for that path yet. Let's start over!" }, []);
    renderOptions([{ label: '🏠 Main Menu', next: 'start' }]);
    return;
  }

  await appendBotMessage(nextNode, nextNode.options);
  renderOptions(nextNode.options);
}

function startChat() {
  chatWindow.innerHTML = '';
  optionsArea.innerHTML = '';
  history = [];

  // Brief boot sequence
  bootSequence().then(() => {
    const startNode = tree['start'];
    appendBotMessage(startNode, startNode.options).then(() => {
      renderOptions(startNode.options);
    });
  });
}

async function bootSequence() {
  const lines = [
    '> Initializing ARIA v1.0...',
    '> Loading decision matrix...',
    '> All systems nominal. Ready.'
  ];

  for (const line of lines) {
    const wrap = document.createElement('div');
    wrap.className = 'msg bot';
    wrap.appendChild(createAvatar('bot'));
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.style.fontFamily = 'var(--mono)';
    bubble.style.fontSize = '12px';
    bubble.style.color = 'var(--text-dim)';
    bubble.textContent = line;
    wrap.appendChild(bubble);
    chatWindow.appendChild(wrap);
    scrollBottom();
    await delay(350);
  }

  await delay(300);
}

// ─── Utilities ───────────────────────────────────────────────────────────────

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// ─── Event Listeners ─────────────────────────────────────────────────────────

restartBtn.addEventListener('click', () => {
  startChat();
});

// ─── Boot ────────────────────────────────────────────────────────────────────
loadTree();
