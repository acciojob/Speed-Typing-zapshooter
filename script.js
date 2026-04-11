* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background: #f4f4f4;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  padding: 2rem 1rem;
}

#app {
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
  padding: 2rem;
  width: 100%;
  max-width: 680px;
}

h2 {
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1.5rem;
}

.quote-display {
  background: #f8f8f8;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  font-size: 18px;
  line-height: 1.8;
  letter-spacing: 0.01em;
  min-height: 80px;
  margin-bottom: 0.5rem;
  color: #888;
  word-break: break-word;
}

.quote-display span.correct {
  color: #3B6D11;
}

.quote-display span.incorrect {
  color: #A32D2D;
  background: #FCEBEB;
  border-radius: 2px;
}

.quote-display span.pending {
  color: #888;
}

.cursor-char {
  border-left: 2px solid #333;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% { border-color: transparent; }
  50%       { border-color: #333; }
}

.author-tag {
  font-size: 13px;
  color: #aaa;
  font-style: italic;
  margin-bottom: 1.25rem;
}

#quoteInput {
  width: 100%;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  font-size: 16px;
  font-family: inherit;
  background: #fff;
  color: #1a1a1a;
  outline: none;
  resize: none;
  height: 80px;
  transition: border-color 0.15s, box-shadow 0.15s;
  margin-bottom: 1rem;
}

#quoteInput:focus {
  border-color: #7F77DD;
  box-shadow: 0 0 0 3px rgba(127, 119, 221, 0.12);
}

#quoteInput:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.stats-group {
  display: flex;
  gap: 8px;
  align-items: center;
}

.stat-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #f4f4f4;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 6px 14px;
  font-size: 13px;
  color: #666;
}

.stat-pill span {
  font-weight: 600;
  font-size: 15px;
  color: #1a1a1a;
}

.timer {
  font-weight: 600;
  font-size: 15px;
  color: #1a1a1a;
}

.right-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

#status-msg {
  font-size: 13px;
  color: #888;
  min-height: 20px;
}

#status-msg.success-msg {
  color: #3B6D11;
  font-weight: 600;
}

#new-quote-btn {
  font-size: 13px;
  padding: 6px 14px;
  border-radius: 8px;
  border: 1px solid #ddd;
  background: #fff;
  color: #333;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}

#new-quote-btn:hover {
  background: #f0f0f0;
  border-color: #bbb;
}