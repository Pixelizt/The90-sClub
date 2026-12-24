(function (w, d) {
  var GTM_ID = "";
  w.dataLayer = w.dataLayer || [];
  if (GTM_ID) {
    w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var s = d.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    d.head.appendChild(s);
  }
  w.lpTrack = function (event, data) {
    var o = { event: event };
    for (var k in data || {}) o[k] = data[k];
    w.dataLayer.push(o);
  };
})(window, document);
