(() => {
  const demo = document.getElementById('shorts-distribution-preview');
  const dialog = document.getElementById('short-spread-dialog');
  if (!demo || !dialog || typeof dialog.showModal !== 'function') return;
  const name = dialog.querySelector('#short-spread-dialog-channel');
  const caption = dialog.querySelector('#short-spread-dialog-caption');
  const video = dialog.querySelector('video');
  const close = dialog.querySelector('[data-short-close]');
  let opener;
  demo.querySelectorAll('[data-short-channel]').forEach(link => {
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      opener = link;
      name.textContent = link.querySelector('.short-channel-name').textContent.trim() + ' 배포 예시';
      caption.textContent = link.querySelector('.short-channel-caption').textContent.trim();
      dialog.showModal();
      video.play().catch(() => {});
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    video.pause();
    if (video.readyState) video.currentTime = 0;
    if (opener) opener.focus({preventScroll:true});
  });
})();
