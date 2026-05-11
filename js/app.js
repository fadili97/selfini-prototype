// Selfini prototype — minimal interactivity

// OTP auto-advance
document.addEventListener('input', e => {
  if (e.target.matches('.otp-row input')) {
    if (e.target.value.length === 1) {
      const n = e.target.nextElementSibling;
      if (n) n.focus();
    }
  }
});
document.addEventListener('keydown', e => {
  if (e.target.matches('.otp-row input') && e.key === 'Backspace' && !e.target.value) {
    const p = e.target.previousElementSibling;
    if (p) p.focus();
  }
});

// Chips: toggle active
document.addEventListener('click', e => {
  const chip = e.target.closest('.chip-row .chip');
  if (chip) {
    chip.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  }
  const mode = e.target.closest('.mode-card');
  if (mode) {
    mode.parentElement.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active'));
    mode.classList.add('active');
  }
  const tab = e.target.closest('.tabs .tab');
  if (tab) {
    tab.parentElement.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  }
  const langBtn = e.target.closest('.lang-toggle button');
  if (langBtn) {
    langBtn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    langBtn.classList.add('active');
  }
});

// Fake chat send
document.addEventListener('submit', e => {
  if (e.target.matches('#chat-form')) {
    e.preventDefault();
    const input = e.target.querySelector('input');
    const txt = input.value.trim();
    if (!txt) return;
    const bubbles = document.querySelector('.bubbles');
    const b = document.createElement('div');
    b.className = 'bubble me';
    b.textContent = txt;
    bubbles.appendChild(b);
    bubbles.scrollTop = bubbles.scrollHeight;
    input.value = '';
  }
});
