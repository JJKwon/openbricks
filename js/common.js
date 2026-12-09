/* =====================================================================
   common.js : 헤더 GNB 동작, 퀵 버튼, 링크 이동 막기
   현재 openbricks.kr 의 common.bundle.js 동작을 읽기 쉽게 다시 작성
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- 조절 포인트 ---------- */
  var MENU_CLOSE_DELAY = 200;   // 헤더에서 마우스가 나간 뒤 메뉴판이 닫히기까지 시간 (ms)
  var MOBILE_BREAKPOINT = '(max-width: 1280px)';  // 이 너비 이하에서는 모바일 메뉴 사용
  var TOP_BUTTON_SHOW = 300;    // 이만큼(px) 스크롤하면 맨 위로 버튼이 나타남

  var gnb = document.querySelector('.cptGnb');
  if (!gnb) return;

  var quickArea = gnb.querySelector('.quickArea');
  var menuBtn = gnb.querySelector('.menuBtn');
  var depth1Items = gnb.querySelectorAll('.gnbBox .depth1Group .depth1List');      // 1단 메뉴 5개
  var menuColumns = gnb.querySelectorAll('.allMenuBox.pc .inner > ul > li');       // 하위 메뉴판 5칸
  var isMobile = window.matchMedia(MOBILE_BREAKPOINT);
  var closeTimer;

  /* ---------- 프로토타입: 모든 링크 이동 막기 ----------
     실제 사이트 주소(href)는 그대로 남겨둬서 퍼블리셔가 참고할 수 있게 함
     본문 바로가기, 맨 위로 버튼처럼 페이지 안에서 움직이는 링크(#)는 제외 */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a');
    if (!link) return;
    var href = link.getAttribute('href') || '';
    if (href.charAt(0) !== '#') e.preventDefault();
  });

  /* 메뉴판에서 n번째 칸을 강조 (n = -1 이면 모두 해제) */
  function highlight(index) {
    depth1Items.forEach(function (item, i) { item.classList.toggle('on', i === index); });
    menuColumns.forEach(function (col, i) { col.classList.toggle('on', i === index); });
  }

  /* 메뉴판 열기 / 닫기 */
  function setMenu(open) {
    clearTimeout(closeTimer);
    var target = gnb.querySelector(isMobile.matches ? '.allMenuBox.mo' : '.allMenuBox.pc');
    quickArea.classList.toggle('active', open);
    gnb.classList.toggle('active', open);   // 헤더 흰색으로
    gnb.querySelectorAll('.allMenuBox').forEach(function (box) { box.classList.remove('active'); });
    if (target) target.classList.toggle('active', open);
    document.body.classList.toggle('noScrl', open && isMobile.matches);  // 모바일 메뉴 열리면 뒤 스크롤 막기
    if (!open) highlight(-1);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? '전체 메뉴 닫기' : '전체 메뉴 열기');
  }

  /* 메뉴 버튼 클릭 */
  menuBtn.addEventListener('click', function () {
    setMenu(!quickArea.classList.contains('active'));
  });

  /* 1단 메뉴에 마우스를 올리면 메뉴판이 열리고 해당 칸이 강조됨 (PC) */
  depth1Items.forEach(function (item, i) {
    function openAt() { if (!isMobile.matches) { setMenu(true); highlight(i); } }
    item.addEventListener('mouseenter', openAt);
    item.addEventListener('focusin', openAt);   // 키보드 Tab 으로 들어와도 열림
  });

  /* 메뉴판 칸에 마우스를 올리면 그 칸과 위쪽 1단 메뉴가 같이 강조됨 */
  menuColumns.forEach(function (col, i) {
    col.addEventListener('mouseenter', function () { if (gnb.classList.contains('active')) highlight(i); });
    col.addEventListener('focusin', function () { highlight(i); });
  });

  /* 헤더 영역에서 마우스가 나가면 잠시 뒤 닫힘, 다시 들어오면 닫기 취소 */
  gnb.addEventListener('mouseleave', function () {
    if (!isMobile.matches && gnb.classList.contains('active')) {
      closeTimer = setTimeout(function () { setMenu(false); }, MENU_CLOSE_DELAY);
    }
  });
  gnb.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });

  /* 키보드 포커스가 헤더 밖으로 나가면 닫힘 */
  gnb.addEventListener('focusout', function (e) {
    if (!isMobile.matches && gnb.classList.contains('active') && !gnb.contains(e.relatedTarget)) setMenu(false);
  });

  /* Esc 키로 닫기 */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && gnb.classList.contains('active')) { setMenu(false); menuBtn.focus(); }
  });

  /* 화면 크기가 PC / 모바일 경계를 넘으면 메뉴 닫기 */
  isMobile.addEventListener('change', function () { setMenu(false); });

  /* ---------- 모바일 메뉴: 1단 메뉴를 누르면 하위 메뉴가 아코디언처럼 펼쳐짐 ---------- */
  var moItems = gnb.querySelectorAll('.allMenuBox.mo .depth1List');
  moItems.forEach(function (item) {
    var trigger = item.querySelector('.depth1Name');
    var sub = item.querySelector('.depth2Cov');
    if (!trigger || !sub) return;
    trigger.addEventListener('click', function () {
      var wasOpen = item.classList.contains('active');
      moItems.forEach(function (other) {
        other.classList.remove('active');
        var otherSub = other.querySelector('.depth2Cov');
        if (otherSub) {
          otherSub.style.removeProperty('max-height');
          other.querySelector('.depth1Name').setAttribute('aria-expanded', 'false');
        }
      });
      if (!wasOpen) {
        item.classList.add('active');
        sub.style.maxHeight = sub.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- 맨 위로 버튼 ---------- */
  var topBtn = document.getElementById('quickTop');
  if (topBtn) {
    var toggleTop = function () { topBtn.classList.toggle('show', window.scrollY > TOP_BUTTON_SHOW); };
    window.addEventListener('scroll', toggleTop, { passive: true });
    toggleTop();
    topBtn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
