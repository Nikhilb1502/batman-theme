(() => {
  const stage = document.querySelector('.batcave-visual');
  const emblem = document.querySelector('#batEmblemStage');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!stage || !emblem || reduce.matches || !matchMedia('(pointer:fine)').matches) return;

  stage.addEventListener('pointermove', event => {
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    emblem.style.setProperty('--yaw', `${(x * 11).toFixed(2)}deg`);
    emblem.style.setProperty('--pitch', `${(-y * 7).toFixed(2)}deg`);
  }, { passive: true });

  stage.addEventListener('pointerleave', () => {
    emblem.style.setProperty('--yaw', '0deg');
    emblem.style.setProperty('--pitch', '0deg');
  });
})();
