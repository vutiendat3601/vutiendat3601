(function () {
  var copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var email = 'vutien.dat.3601@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(function () {});
      }
      copyBtn.classList.add('copied');
      copyBtn.setAttribute('aria-label', 'Email copied');
      copyBtn.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
      setTimeout(function () {
        copyBtn.classList.remove('copied');
        copyBtn.setAttribute('aria-label', 'Copy email address');
        copyBtn.innerHTML =
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
      }, 1800);
    });
  }

  var qrOpen = document.getElementById('qr-open-btn');
  var qrClose = document.getElementById('qr-close-btn');
  var qrModal = document.getElementById('qr-modal');

  if (qrOpen && qrModal && qrClose) {
    qrOpen.addEventListener('click', function () {
      qrModal.classList.add('open');
    });
    qrClose.addEventListener('click', function () {
      qrModal.classList.remove('open');
    });
    qrModal.addEventListener('click', function (e) {
      if (e.target === qrModal) {
        qrModal.classList.remove('open');
      }
    });
  }
})();
