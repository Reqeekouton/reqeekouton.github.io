(function () {
  var modal = document.getElementById('game-modal');
  if (!modal) return;
  var titleEl = document.getElementById('game-modal-title');
  var uidEl = document.getElementById('game-modal-uid');
  var descEl = document.getElementById('game-modal-desc');
  var copyBtn = document.getElementById('game-modal-copy');
  var closeBtn = modal.querySelector('.game-modal-close');
  var currentUid = '';

  function openModal(title, uid, desc) {
    currentUid = uid;
    titleEl.textContent = title;
    uidEl.textContent = uid;
    descEl.textContent = (desc || '').replace(/\\n/g, '\n');
    copyBtn.textContent = '复制';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.game-link');
    if (btn) {
      e.preventDefault();
      openModal(btn.getAttribute('data-game'), btn.getAttribute('data-uid'), btn.getAttribute('data-desc'));
      return;
    }
    if (e.target.closest('[data-close]') || e.target.closest('.game-modal-close')) {
      closeModal();
    }
  });

  copyBtn.addEventListener('click', function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentUid).then(function () {
        copyBtn.textContent = '已复制 ✓';
      }, function () {
        fallbackCopy(currentUid);
      });
    } else {
      fallbackCopy(currentUid);
    }
  });
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); copyBtn.textContent = '已复制 ✓'; } catch (e) {}
    document.body.removeChild(ta);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();
