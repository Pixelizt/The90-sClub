(() => {
  const C = window.LP || {}, $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  let l = null;
  try { l = JSON.parse(sessionStorage.getItem((C.key || "lp") + "-lead") || "null"); } catch {}
  const wa = $("#lp-wa"), copy = $("#lp-copy"), said = $("#lp-said"), track = (e, d) => window.lpTrack && window.lpTrack(e, d);
  document.documentElement.classList.add(l ? "has-lead" : "no-lead");
  if (l) {
    wa.href = l.wa;
    const s = Object.assign({}, l.state, { first: (l.state.name || "").split(/\s+/)[0] });
    $$("[data-lp]").forEach((e) => { const v = s[e.dataset.lp]; if (v) e.textContent = v; });
    const list = $("#lp-plan");
    if (list) l.rows.forEach(([k, v]) => { const r = document.createElement("div"), a = document.createElement("dt"), b = document.createElement("dd"); a.textContent = k; b.textContent = v; r.append(a, b); list.append(r); });
    document.dispatchEvent(new CustomEvent("lp:lead", { detail: s }));
  } else {
    wa.href = `https://wa.me/${C.wa}?text=${encodeURIComponent(C.hello || "Hello, I would like to plan a team meal.")}`;
  }
  wa.addEventListener("click", () => { track("whatsapp_click"); if (said && C.sent) said.textContent = C.sent; });
  if (copy) {
    copy.hidden = !l || !navigator.clipboard;
    copy.addEventListener("click", () => navigator.clipboard.writeText(l.text).then(() => { track("copy_plan"); said.textContent = C.copied || "Copied. Paste it anywhere you like."; }, () => { said.textContent = C.copyFail || "Your browser blocked copying. Use the WhatsApp button."; }));
  }
})();
