(function () {
  function detectLevel(text) {
    text = (text || '').trim();
    if (!text) return '';
    // 标题行末不带标点；普通正文列举（如“因为：（一）……”）不换标题字体
    if (/[。！？；：，、,.!?;:]$/.test(text)) return '';
    if (/^[一二三四五六七八九十]+、|^[1-9][0-9]*、/.test(text)) return 'hei';
    if (/^（[一二三四五六七八九十]+）|^\([一二三四五六七八九十]+\)/.test(text)) return 'kai';
    if (/^[1-9][0-9]*[.．、]/.test(text)) return 'fang';
    if (/^（[1-9][0-9]*）|^\([1-9][0-9]*\)/.test(text)) return 'fang';
    return '';
  }

  // 将段落按 <br> 或 Kramdown 合并保留的换行符拆成 .doc-line 视觉行
  function splitLines(p) {
    var lines = [];
    if (p.querySelector('br')) {
      var current = document.createElement('span');
      current.className = 'doc-line';
      p.childNodes.forEach(function (node) {
        if (node.nodeType === 1 && node.tagName === 'BR') {
          lines.push(current);
          current = document.createElement('span');
          current.className = 'doc-line';
        } else {
          current.appendChild(node.cloneNode(true));
        }
      });
      lines.push(current);
    } else if (/\n/.test(p.textContent)) {
      p.textContent.split(/\r?\n/).forEach(function (text) {
        var line = document.createElement('span');
        line.className = 'doc-line';
        line.textContent = text.trim();
        lines.push(line);
      });
    } else {
      lines.push(p);
    }

    if (lines.length > 1) {
      while (p.firstChild) p.removeChild(p.firstChild);
      lines.forEach(function (line, index) {
        if (index > 0) p.appendChild(document.createElement('br'));
        p.appendChild(line);
      });
    }

    p.querySelectorAll('.doc-line').forEach(function (line) {
      var level = detectLevel(line.textContent);
      if (level) line.classList.add('doc-heading', 'doc-' + level);
    });

    if (lines.length === 1 && lines[0] === p) {
      var plainLevel = detectLevel(p.textContent);
      if (plainLevel) p.classList.add('doc-heading', 'doc-' + plainLevel);
    }
  }

  function setup() {
    document.querySelectorAll('.document-content p').forEach(function (p) {
      splitLines(p);
      p.style.textAlign = 'justify';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
