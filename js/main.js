// Шапка становится плотной при прокрутке, на телефоне появляется кнопка звонка
(function () {
  var top = document.querySelector('.top');
  var bar = document.querySelector('.callbar');
  function onScroll() {
    var y = window.scrollY;
    top.classList.toggle('is-solid', y > 40);
    if (bar) bar.classList.toggle('is-on', y > window.innerHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Выбор праздника меняет фото рядом со списком
(function () {
  var img = document.getElementById('povodImg');
  var buttons = document.querySelectorAll('.povody__list button');
  if (!img || !buttons.length) return;
  buttons.forEach(function (btn) {
    var pre = new Image();
    pre.src = 'images/' + btn.dataset.img + '-1600.webp';
    function show() {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      var src = 'images/' + btn.dataset.img + '-1600.webp';
      if (img.getAttribute('src') === src) return;
      img.classList.add('is-out');
      setTimeout(function () {
        img.src = src;
        img.alt = 'Зал «Виража»: ' + btn.querySelector('span').textContent.toLowerCase();
        img.classList.remove('is-out');
      }, 200);
    }
    btn.addEventListener('click', show);
    btn.addEventListener('mouseenter', show);
  });
})();
