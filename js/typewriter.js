(function () {
  'use strict';

  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    '整理桌面文件夹...',
    '处理 Excel 数据...',
    '搜索附近钢琴琴行...',
    '监控网页价格变化...',
    '总结 30 页 PDF...',
    '帮我选购麦克风...',
  ];

  if (window.matchMedia('(max-width: 768px)').matches) {
    el.textContent = '整理文件、处理表格、搜索信息...';
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let paused = false;

  el.textContent = '';

  function tick() {
    const current = phrases[phraseIndex];

    if (deleting) {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, 55);
    } else {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        paused = true;
        setTimeout(() => {
          paused = false;
          deleting = true;
          tick();
        }, 2000);
        return;
      }
      setTimeout(tick, 95);
    }
  }

  // Start after a short delay
  setTimeout(tick, 800);
})();
