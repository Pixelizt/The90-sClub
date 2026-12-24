/* The button that stays in reach, and the three "what's it for" cards. */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var hero = $('.hero'), plan = $('#plan'), top = $('.top'), dock = $('.dock'), tick = false;
  var paint = function () {
    tick = false;
    var on = hero.getBoundingClientRect().bottom < innerHeight * 0.45 && plan.getBoundingClientRect().top > innerHeight * 0.75;
    top.classList.toggle('show', on); dock.classList.toggle('show', on);
  };
  var ask = function () { if (!tick) { tick = true; requestAnimationFrame(paint); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); paint();

  var cards = [].slice.call(document.querySelectorAll('.card'));
  document.addEventListener('lp:change', function (e) {
    cards.forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.value === e.detail.occasion); });
  });
})();
