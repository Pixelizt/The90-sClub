(() => {
  // The page says "thank you" only when the form's enquiry was accepted (the form stores the lead with sent: true, or adds #sent when the browser has no storage).
  const C = window.LP || {}, $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  let l = null;
  try { l = JSON.parse(sessionStorage.getItem((C.key || "lp") + "-lead") || "null"); } catch {}
  if (!l || l.sent !== true) l = null;
  const sent = !!l || location.hash === "#sent", done = $("#lp-done"), wait = $("#lp-wait");
  document.documentElement.classList.add(sent ? "sent" : "not-sent");
  if (!sent || !done) { document.title = document.title.replace(/^[^|]*/, "One step left "); return; }
  const s = Object.assign({}, l && l.state, { first: ((l && l.state.name) || "").split(/\s+/)[0] });
  $$("[data-lp]").forEach((e) => { const v = s[e.dataset.lp]; if (v) e.textContent = v; });
  $$(".who").forEach((e) => (e.hidden = !s.first));
  const list = $("#lp-plan");
  if (list) {
    list.hidden = !l;
    if (l) l.rows.forEach(([k, v]) => { const r = document.createElement("div"), a = document.createElement("dt"), b = document.createElement("dd"); a.textContent = k; b.textContent = v; r.append(a, b); list.append(r); });
  }
  done.hidden = false;
  if (wait) wait.hidden = true;
  if (l) document.dispatchEvent(new CustomEvent("lp:lead", { detail: s }));
})();
