(function () {
  function setup() {
    document.querySelectorAll('.document-content p').forEach(function (p) {
      p.style.textAlign = 'justify';
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
