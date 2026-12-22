(function () {
  "use strict";
  var fromTikTok = /tiktok|musical_ly/i.test(document.referrer) ||
    /(?:\?|&)utm_source=tiktok(?:&|$)/i.test(window.location.search);
  if (!fromTikTok) return;
  var bar = document.getElementById("tiktokBar");
  if (!bar) return;
  bar.hidden = false;
  document.body.classList.add("has-tiktok-bar");
})();
