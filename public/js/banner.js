(function () {
  function setupBanner(track) {
    var content = track.querySelector('.scroll-banner-content');
    if (!content) return;

    // 一份内容宽度，加上组与组之间的间距，得到一组单元宽
    var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    var unitWidth = content.getBoundingClientRect().width + gap;
    var viewport = track.parentElement ? track.parentElement.getBoundingClientRect().width : 0;

    // 至少复制到能覆盖视口，并保证 final track >= 2 倍单元，这样 translateX(-50%) 能无缝循环
    var copies = Math.max(4, Math.ceil(viewport / unitWidth) + 2);
    if (copies % 2) copies += 1; // 保持偶数个组，-50% 正好是半程

    for (var i = 1; i < copies; i++) {
      track.appendChild(content.cloneNode(true));
    }

    // 速度按文案长度调整：文字越长滚动越慢，越短越快
    var textLength = content.textContent.trim().length;
    var duration = Math.max(6, Math.min(45, textLength * 0.35));
    track.style.setProperty('--banner-loop-distance', (-copies / 2 * unitWidth) + 'px');
    track.style.animationDuration = duration.toFixed(1) + 's';
  }

  function init() {
    document.querySelectorAll('[data-scroll-banner]').forEach(setupBanner);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
