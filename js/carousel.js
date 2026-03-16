(function () {
  'use strict';

  const tabs = document.querySelectorAll('.usecase-tab');
  const panels = document.querySelectorAll('.usecase-panel');

  if (!tabs.length || !panels.length) return;

  let current = 0;
  let autoTimer = null;
  let userInteracted = false;

  function showTab(index) {
    tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', String(i === index));
    });
    panels.forEach((p, i) => {
      p.classList.toggle('active', i === index);
    });
    current = index;
  }

  function advance() {
    showTab((current + 1) % tabs.length);
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(advance, 5000);
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      showTab(i);
      userInteracted = true;
      stopAuto();
      // Restart auto after 12s of inactivity
      setTimeout(() => {
        userInteracted = false;
        startAuto();
      }, 12000);
    });
  });

  showTab(0);
  startAuto();
})();
