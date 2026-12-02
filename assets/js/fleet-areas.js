/* 3.1：船団マップの「対応している海域」の 1 行
 * ページを開いたときに、船団マップの一覧（index.json）から、使える海域（status が ready）を数えて出す。
 * 準備中の海域（status が pending）があるときと、ないときで文を替える。
 * 一覧が取れなかったとき・数が 0 のときは、行を隠したままにする（決まった数は出さない）。 */
(function () {
  'use strict';
  var el = document.getElementById('fleet-areas');
  if (!el || !window.fetch) return;
  var URL_INDEX = 'https://fishing-log-api.kouhei1.workers.dev/v1/spots/index.json';

  fetch(URL_INDEX, { mode: 'cors', credentials: 'omit' })
    .then(function (res) {
      if (!res.ok) throw new Error('status ' + res.status);
      return res.json();
    })
    .then(function (data) {
      var areas = (data && Array.isArray(data.areas)) ? data.areas : [];
      var ready = 0, pending = 0;
      for (var i = 0; i < areas.length; i++) {
        if (!areas[i]) continue;
        if (areas[i].status === 'ready') ready++;
        else if (areas[i].status === 'pending') pending++;
      }
      if (data && Array.isArray(data.pending) && data.pending.length > pending) pending = data.pending.length;
      if (ready < 1) return;
      el.textContent = pending > 0
        ? '対応している海域：' + ready + ' 海域。ほかの海域も、準備が整いしだい順に追加します。'
        : '全国の ' + ready + ' 海域に対応しています。';
      el.hidden = false;
    })
    .catch(function () { /* 取れないときは何も出さない */ });
})();
