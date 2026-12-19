(function () {
  'use strict';
  var bar = document.getElementById("read-bar");
  var main = document.querySelector(".article");
  if (!bar || !main) return;

  function update() {
    var total = document.documentElement.scrollHeight - window.innerHeight;
    var pct = total > 0 ? (window.pageYOffset / total) * 100 : 0;
    bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
