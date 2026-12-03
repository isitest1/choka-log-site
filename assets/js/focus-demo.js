// 「船の上で」の演出：見えたら、項目に順に枠を当てる（1 つ約 0.8 秒）。最後は全部が点いた状態で止める。
// JS が動かないときと「動きを減らす」の設定のときは、はじめから全部が点いた状態で見せる。
(function () {
  var els = document.querySelectorAll('.js-focus-demo');
  if (!els.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-run');
      io.unobserve(e.target);
    });
  }, { threshold: 0.45 });
  els.forEach(function (el) { el.classList.add('is-ready'); io.observe(el); });
})();
