/* =====================================================================
   intro-loader.js : 첫 화면 로딩 연출 순서 제어 (참고: https://sula.ink/ko)
   1) 흰 배경에 심볼이 위에서 아래로 채워지듯 나타남
   2) 멈춘 심볼 안에서 그라데이션이 흐름
   3) 심볼이 그대로 커지며 투명해지고, 흰 배경도 사라지며 메인 등장
   4) 로딩 화면 정리 → 메인 문구 애니메이션 시작
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- 조절 포인트 (단위: ms) ---------- */
  var START_DELAY = 200;   // 페이지가 열리고 시작할 때까지
  var IN_TIME = 1400;      // 1) 위에서 아래로 채워지며 나타나는 시간
  var FLOW_TIME = 2000;    // 2) 심볼 안 그라데이션이 흐르는 시간
  var ZOOM_TIME = 1400;    // 3) 심볼이 커지며 사라지고, 메인이 드러나는 시간
  var OUT_TIME = 200;      // 4) 로딩 화면 정리

  var html = document.documentElement;
  var loader = document.querySelector('.introLoader');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function finish() {
    if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
    html.classList.remove('is-loading');   // 메인 문구 애니메이션 시작
  }

  if (!loader || reduceMotion) { finish(); return; }

  // css 시간 값도 위 숫자와 맞춤
  var root = html.style;
  root.setProperty('--t-in', IN_TIME / 1000 + 's');
  root.setProperty('--t-flow', FLOW_TIME / 1000 + 's');
  root.setProperty('--t-zoom', ZOOM_TIME / 1000 + 's');
  root.setProperty('--t-out', OUT_TIME / 1000 + 's');

  // 장면을 순서대로 실행
  var steps = [
    [START_DELAY, function () { loader.classList.add('is-in'); }],
    [IN_TIME,     function () { loader.classList.remove('is-in'); loader.classList.add('is-flow'); }],
    [FLOW_TIME,   function () { loader.classList.add('is-zoom'); }],
    [ZOOM_TIME,   function () { loader.classList.add('is-out'); html.classList.remove('is-loading'); }],
    [OUT_TIME,    finish]
  ];
  var wait = 0;
  steps.forEach(function (step) {
    wait += step[0];
    setTimeout(step[1], wait);
  });
})();
