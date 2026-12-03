// 「船の上で」「衛星が見た」「次の釣行の作戦」の演出：見えたら、順に点ける。
// 最後まで行って全部が点いた状態で約 2.5 秒止めたら、最初から始め直す（ずっと繰り返す）。
// 画面から外れたら止めて最初の状態に戻し、また入ったら最初から始める。
// JS が動かないときと「動きを減らす」の設定のときは、はじめから全部が点いた状態で見せる（動かさない）。
(function () {
  var HOLD = 2500;      // 全部が点いた状態で止めておく時間（ミリ秒）
  var FALLBACK = 8000;  // 動きの長さが取れないときの目安
  var els = document.querySelectorAll('.js-focus-demo');
  if (!els.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // いま付いている動きの、いちばん遅い終わり（ミリ秒）
  function runLength(el) {
    if (!el.getAnimations) return FALLBACK;
    var end = 0;
    el.getAnimations({ subtree: true }).forEach(function (a) {
      var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming().endTime : 0;
      if (typeof t === 'number' && isFinite(t) && t > end) end = t;
    });
    return end || FALLBACK;
  }

  function stop(el) {
    clearTimeout(el._demoTimer);
    el._demoTimer = null;
    el.classList.remove('is-run');
  }

  function start(el) {
    stop(el);
    void el.offsetWidth; // 動きを最初からやり直すため、いったん描き直させる
    el.classList.add('is-run');
    requestAnimationFrame(function () {
      if (!el.classList.contains('is-run')) return;
      el._demoTimer = setTimeout(function () {
        if (el._inView) start(el);
      }, runLength(el) + HOLD);
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var el = e.target;
      if (e.isIntersecting && e.intersectionRatio >= 0.45) {
        if (!el._inView) { el._inView = true; start(el); }
      } else if (el._inView && (!e.isIntersecting || e.intersectionRatio < 0.2)) {
        el._inView = false;
        stop(el);
      }
    });
  }, { threshold: [0, 0.2, 0.45] });

  els.forEach(function (el) { el.classList.add('is-ready'); io.observe(el); });
})();
