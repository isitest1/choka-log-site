/* 3.1：船団マップの 2 枚（[data-zoom]）を押すと、画面いっぱいに拡大する。
 * 押したところか Esc で閉じる。JS が動かないときは、リンクのとおり画像を開く。 */
(function () {
  'use strict';
  var links = document.querySelectorAll('a[data-zoom]');
  if (!links.length || typeof HTMLDialogElement === 'undefined') return;
  var dlg = document.createElement('dialog');
  dlg.className = 'zoom-dialog';
  var img = document.createElement('img');
  img.alt = '';
  dlg.appendChild(img);
  document.body.appendChild(dlg);
  dlg.addEventListener('click', function () { dlg.close(); });
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
      e.preventDefault();
      var src = this.querySelector('img');
      img.src = this.getAttribute('href');
      img.alt = src ? src.alt : '';
      dlg.showModal();
    });
  }
})();
