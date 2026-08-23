/* Лайтбокс + аккуратная заглушка вместо битой картинки. */
(function () {
  var lb = document.getElementById('lb'),
      lbImg = document.getElementById('lbImg'),
      lbCap = document.getElementById('lbCap'),
      lbClose = document.getElementById('lbClose'),
      last = null;

  function open(src, cap) {
    lbImg.src = src; lbImg.alt = cap || ''; lbCap.textContent = cap || '';
    lb.classList.add('on'); lbClose.focus();
  }
  function close() {
    lb.classList.remove('on'); lbImg.src = '';
    if (last) { last.focus(); last = null; }
  }

  document.addEventListener('click', function (e) {
    var img = e.target.closest('.gal img[data-full]');
    if (img) { last = img; open(img.dataset.full, img.dataset.cap); return; }
    if (e.target === lb || e.target === lbClose) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb.classList.contains('on')) close();
  });

  // Если снимок не загрузился — показываем подпись, а не сломанную иконку.
  document.addEventListener('error', function (e) {
    var el = e.target;
    if (el.tagName !== 'IMG' || el.dataset.failed || el.dataset.hero) return;
    el.dataset.failed = '1';
    var box = document.createElement('div');
    box.className = 'broken';
    box.style.aspectRatio = getComputedStyle(el).aspectRatio || '4 / 3';
    box.style.borderRadius = getComputedStyle(el).borderRadius;
    box.textContent = el.alt || 'фото';
    el.replaceWith(box);
  }, true);
})();
