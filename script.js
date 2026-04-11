//your JS code here. If required.
const display = document.getElementById('quoteDisplay');
const input = document.getElementById('quoteInput');
const timerEl = document.getElementById('timerVal');
const accuracyEl = document.getElementById('accuracyVal');
const wpmEl = document.getElementById('wpmVal');
const statusEl = document.getElementById('status-msg');
const authorEl = document.getElementById('quoteAuthor');
const newBtn = document.getElementById('new-quote-btn');

let quote = '';
let startTime = null;
let timerInterval = null;
let elapsed = 0;
let done = false;

async function fetchQuote() {
  display.textContent = 'Loading…';
  authorEl.textContent = '';
  input.value = '';
  input.disabled = false;
  input.focus();
  statusEl.textContent = '';
  statusEl.className = '';
  accuracyEl.textContent = '—';
  wpmEl.textContent = '—';
  clearInterval(timerInterval);
  elapsed = 0;
  timerEl.textContent = '0.0';
  startTime = null;
  done = false;

  try {
    const res = await fetch('https://api.quotable.io/random');
    const data = await res.json();
    quote = data.content;
    authorEl.textContent = '— ' + data.author;
    renderQuote('');
  } catch (e) {
    quote = 'The only way to do great work is to love what you do.';
    authorEl.textContent = '— Steve Jobs';
    renderQuote('');
  }
}

function renderQuote(typed) {
  const chars = quote.split('');
  let html = '';
  let cursorPlaced = false;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i] === ' ' ? '\u00a0' : chars[i];

    if (i < typed.length) {
      const cls = typed[i] === quote[i] ? 'correct' : 'incorrect';
      html += `<span class="${cls}">${ch}</span>`;
    } else if (i === typed.length && !cursorPlaced) {
      html += `<span class="pending cursor-char">${ch}</span>`;
      cursorPlaced = true;
    } else {
      html += `<span class="pending">${ch}</span>`;
    }
  }

  display.innerHTML = html;
}

function updateStats(typed) {
  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === quote[i]) correct++;
  }

  const acc = typed.length > 0 ? Math.round((correct / typed.length) * 100) : null;
  accuracyEl.textContent = acc !== null ? acc + '%' : '—';

  if (elapsed > 0) {
    const minutes = elapsed / 60;
    const words = typed.trim().split(/\s+/).filter(Boolean).length;
    wpmEl.textContent = Math.round(words / minutes) || '—';
  }
}

input.addEventListener('input', () => {
  if (done || !quote) return;
  const typed = input.value;

  if (!startTime && typed.length > 0) {
    startTime = Date.now();
    timerInterval = setInterval(() => {
      elapsed = (Date.now() - startTime) / 1000;
      timerEl.textContent = elapsed.toFixed(1);
    }, 100);
  }

  renderQuote(typed);
  updateStats(typed);

  if (typed === quote) {
    done = true;
    clearInterval(timerInterval);
    input.disabled = true;
    statusEl.textContent = '✓ Perfect! New quote in 3s…';
    statusEl.className = 'success-msg';

    setTimeout(() => {
      timerEl.textContent = '0.0';
      fetchQuote();
    }, 3000);
  }
});

newBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  fetchQuote();
});

fetchQuote();