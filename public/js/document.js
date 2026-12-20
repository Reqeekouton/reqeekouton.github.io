(function () {
  function detectLevel(p) {
    var text = (p.textContent || '').trim();
    if (!text) return '';

    // 标题行末不带标点；普通正文列举（如“因为：（一）……”）不换标题字体
    if (/[。！？；：，、,.!?;:]$/.test(text)) return '';

    if (/^一、|^[1-9][0-9]*、/.test(text)) return 'hei';
    if (/^（[一二三四五六七八九十]+）|^\([一二三四五六七八九十]+\)/.test(text)) return 'kai';
    if (/^[1-9][0-9]*[.．、]/.test(text)) return 'fang';
    if (/^（[1-9][0-9]*）|^\([1-9][0-9]*\)/.test(text)) return 'fang';
    return '';
  }

  function setup() {
    document.querySelectorAll('.document-content p').forEach(function (p) {
      p.style.textAlign = 'justify';
      var level = detectLevel(p);
      if (level) p.classList.add('doc-heading', 'doc-' + level);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
