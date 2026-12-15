(() => {
  const root = document.querySelector('[data-hero-messages]');
  if (!root) return;
  const messages = Array.from(root.querySelectorAll('[data-message]'));
  const buttons = Array.from(root.querySelectorAll('[data-step]'));
  const controls = root.querySelector('[data-message-controls]');
  const pause = root.querySelector('[data-message-pause]');
  const status = root.querySelector('[data-message-status]');
  if (messages.length < 2 || buttons.length !== messages.length || !controls || !pause || !status) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, timer = null;
  let automatic = !motion.matches;
  let hovered = false, focused = false;
  function show(target, announce = false) {
    index = (target + messages.length) % messages.length;
    for (let i = 0; i < messages.length; i++) {
      messages[i].classList.toggle('is-active', i === index);
      if (i === index) messages[i].removeAttribute('aria-hidden');
      else messages[i].setAttribute('aria-hidden', 'true');
      buttons[i].setAttribute('aria-pressed', String(i === index));
    }
    if (announce) status.textContent = buttons[index].getAttribute('aria-label');
  }
  function restart() {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    pause.textContent = automatic ? '일시정지' : '자동 재생';
    if (automatic && !hovered && !focused && !document.hidden)
      timer = window.setInterval(() => show(index + 1), 6000);
  }
  function pauseAndShow(target) {
    automatic = false;
    show(target, true);
    restart();
  }
  for (const [i, button] of buttons.entries()) {
    button.addEventListener('click', () => pauseAndShow(i));
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (i + 1) % buttons.length;
      else if (event.key === 'ArrowLeft') next = (i + buttons.length - 1) % buttons.length;
      else return;
      event.preventDefault();
      buttons[next].focus();
      pauseAndShow(next);
    });
  }
  pause.addEventListener('click', () => {
    automatic = !automatic;
    if (automatic) { hovered = false; focused = false; }
    restart();
  });
  root.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { hovered = true; restart(); } });
  root.addEventListener('pointerleave', () => { hovered = false; restart(); });
  root.addEventListener('focusin', () => { focused = true; restart(); });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) { focused = false; restart(); } });
  document.addEventListener('visibilitychange', restart);
  motion.addEventListener('change', e => { if (e.matches) automatic = false; restart(); });
  controls.hidden = false;
  restart();
})();
