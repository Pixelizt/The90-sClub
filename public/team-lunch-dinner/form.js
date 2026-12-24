(() => {
  const C = Object.assign({ key: "lp", client: "", wa: "", locale: "en-IN", minPhone: 10, leadDays: 1, min: 10, max: 60, step: 1, start: 20, plus: true, unit: "people", next: "Next", send: "Get my plan", sending: "Opening your plan…", thanks: "thank-you.html", api: "/api/lead", title: "Team plan", ask: "Please send the menu and price.", labels: {}, errors: {} }, window.LP || {});
  const L = Object.assign({ people: "People", occasion: "What for", when: "When", name: "Name", company: "Team", phone: "Phone" }, C.labels);
  const E = Object.assign({ occasion: "Pick one so we know what to plan.", date: "Pick a day so we can check it is free.", time: "Pick a time, or choose Not sure yet.", name: "Add your name so we know who to reply to.", phone: "Add a phone number we can WhatsApp.", send: "Sorry, that didn’t go through. Please try again, or", sendWa: "send it to us on WhatsApp" }, C.errors);
  const f = document.getElementById("lp-form");
  if (!f) return;
  const $ = (s, r = f) => r.querySelector(s), $$ = (s, r = f) => [...r.querySelectorAll(s)];
  const steps = $$(".lp-q"), next = $("#lp-next"), back = $("#lp-back"), err = $("#lp-err"), bar = $("#lp-bar"), count = $("#lp-count"), range = $("#lp-people"), num = $("#lp-n"), cal = $("#lp-cal");
  const store = C.key + "-lead", track = (e, d) => window.lpTrack && window.lpTrack(e, d);
  const val = (n) => { const e = f.elements[n]; return e && e.value ? String(e.value).trim() : ""; };
  const two = (x) => String(x).padStart(2, "0"), iso = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  const nice = (s) => (s ? new Date(s + "T12:00:00").toLocaleDateString(C.locale, { weekday: "short", day: "numeric", month: "short" }) : "");
  let at = 0, started = false, busy = false;

  const people = () => +range.value, peopleText = () => (C.plus && people() >= C.max ? C.max + "+" : String(people()));
  const state = () => ({ step: at, steps: steps.length, people: people(), peopleText: peopleText(), occasion: val("occasion"), date: val("date"), dateText: nice(val("date")), time: val("time"), name: val("name"), company: val("company") });
  const tell = (type) => document.dispatchEvent(new CustomEvent(type, { detail: state() }));

  const setPeople = (n) => {
    range.value = Math.max(C.min, Math.min(C.max, n));
    num.textContent = peopleText();
    range.setAttribute("aria-valuetext", peopleText() + " " + C.unit);
    $("#lp-less").disabled = people() <= C.min;
    $("#lp-more").disabled = people() >= C.max;
    range.style.setProperty("--p", ((people() - C.min) / (C.max - C.min)) * 100 + "%");
    tell("lp:change");
  };
  range.min = C.min; range.max = C.max; range.step = C.step;
  range.addEventListener("input", () => setPeople(+range.value));
  $("#lp-less").addEventListener("click", () => setPeople(people() - C.step));
  $("#lp-more").addEventListener("click", () => setPeople(people() + C.step));

  const clean = () => { err.textContent = ""; $$("[aria-invalid]").forEach((e) => e.removeAttribute("aria-invalid")); $$(".lp-bad").forEach((e) => e.classList.remove("lp-bad")); };
  const fail = (text, box, focus) => {
    err.textContent = text;
    if (box) box.classList.add("lp-bad");
    if (focus) { if (focus.matches("input:not([type=radio])")) focus.setAttribute("aria-invalid", "true"); focus.focus({ preventScroll: true }); }
    err.scrollIntoView({ block: "nearest" });
    return false;
  };
  const valid = () => {
    clean();
    const q = steps[at];
    if (q.contains($("input[name=occasion]")) && !val("occasion")) return fail(E.occasion, q, $("input[name=occasion]"));
    if (q.contains(cal)) {
      if (!val("date")) return fail(E.date, cal, $('.d[tabindex="0"]'));
      if (!val("time")) return fail(E.time, $("#lp-times"), $("input[name=time]"));
    }
    if (q.contains(f.elements.phone)) {
      if (!val("name")) return fail(E.name, null, f.elements.name);
      if (val("phone").replace(/\D/g, "").length < C.minPhone) return fail(E.phone, null, f.elements.phone);
    }
    return true;
  };
  const show = (i, focus = true) => {
    at = i;
    steps.forEach((q, k) => q.classList.toggle("on", k === i));
    back.hidden = i === 0;
    next.textContent = i === steps.length - 1 ? C.send : C.next;
    if (bar) bar.style.transform = `scaleX(${(i + 1) / steps.length})`;
    if (count) count.textContent = `${i + 1} of ${steps.length}`;
    clean();
    if (focus) {
      $("legend", steps[i]).focus({ preventScroll: true });
      const y = f.getBoundingClientRect().top;
      if (y < 70 || y > innerHeight * 0.6) scrollBy({ top: y - 90, behavior: "instant" });
    }
    tell("lp:step");
  };

  const now = new Date(), first = new Date(now.getFullYear(), now.getMonth(), now.getDate() + C.leadDays), last = new Date(first.getFullYear(), first.getMonth() + 12, 0);
  let cur = first, month = new Date(first.getFullYear(), first.getMonth(), 1);
  const mk = (tag, cls, text, label) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = text; if (tag === "button") e.type = "button"; if (label) e.setAttribute("aria-label", label); return e; };
  const focusDay = () => { const b = $('.d[tabindex="0"]', cal); if (b) b.focus({ preventScroll: true }); };
  const picked = () => { const p = $("#lp-picked"); if (p) p.textContent = val("date") ? nice(val("date")) + (val("time") ? ", " + val("time").replace(/^Not/, "not") : "") : ""; };
  const draw = () => {
    const head = mk("div", "hd", ""), grid = mk("div", "gr", ""), p = mk("button", "nv", "‹", "Previous month"), n = mk("button", "nv", "›", "Next month"), t = mk("b", "", month.toLocaleDateString(C.locale, { month: "long", year: "numeric" }));
    t.setAttribute("aria-live", "polite");
    p.disabled = month <= first;
    n.disabled = new Date(month.getFullYear(), month.getMonth() + 1, 1) > last;
    const go = (k, i) => { month = new Date(month.getFullYear(), month.getMonth() + k, 1); cur = month < first ? first : month; draw(); const b = $$(".nv", cal); (b[i].disabled ? b[1 - i] : b[i]).focus({ preventScroll: true }); };
    p.onclick = () => go(-1, 0); n.onclick = () => go(1, 1);
    head.append(p, t, n);
    ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].forEach((x) => { const i = mk("i", "", x); i.setAttribute("aria-hidden", "true"); grid.append(i); });
    const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    for (let k = 1; k <= days; k++) {
      const d = new Date(month.getFullYear(), month.getMonth(), k), on = iso(d) === val("date");
      const b = mk("button", "d" + (d.getDay() % 6 ? "" : " we"), k, d.toLocaleDateString(C.locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
      if (k === 1) b.style.gridColumnStart = ((d.getDay() + 6) % 7) + 1;
      b.disabled = d < first;
      b.tabIndex = iso(d) === iso(cur) ? 0 : -1;
      b.setAttribute("aria-pressed", String(on));
      b.onclick = () => { cur = d; f.elements.date.value = iso(d); clean(); draw(); picked(); focusDay(); tell("lp:change"); };
      grid.append(b);
    }
    cal.replaceChildren(head, grid);
  };
  cal.addEventListener("keydown", (e) => {
    const s = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!s || !e.target.classList.contains("d")) return;
    e.preventDefault();
    const d = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + s);
    if (d < first || d > last) return;
    cur = d; month = new Date(d.getFullYear(), d.getMonth(), 1); draw(); focusDay();
  });

  const lead = () => {
    const rows = [[L.people, peopleText() + " " + C.unit], [L.occasion, val("occasion")], [L.when, nice(val("date")) + ", " + val("time").replace(/^Not/, "not")], [L.name, val("name")], [L.company, val("company")], [L.phone, val("phone")]].filter((r) => r[1]);
    const text = [`${C.title} (${C.client})`, ...rows.map(([k, v]) => `${k}: ${v}`), "", C.ask].join("\n");
    return { state: state(), rows, text, wa: `https://wa.me/${C.wa}?text=${encodeURIComponent(text)}`, fields: { people: range.value, occasion: val("occasion"), date: val("date"), time: val("time"), name: val("name"), company: val("company"), phone: val("phone") } };
  };
  // The enquiry goes to our own /api/lead, which passes it to the CRM. The thank-you page opens only when that worked.
  const hold = (on) => { busy = on; next.disabled = back.disabled = on; next.textContent = on ? C.sending : at === steps.length - 1 ? C.send : C.next; };
  const send = (l) => {
    const q = new URLSearchParams(location.search), o = l.fields, body = { name: o.name, phone: o.phone, people: o.people, occasion: o.occasion, date: o.date, time: o.time, website: val("website") };
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"].forEach((k) => { if (q.get(k)) body[k] = q.get(k); });
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
    return fetch(C.api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: stop.signal })
      .then((r) => r.json().then((j) => ({ ok: r.ok && j.ok === true, error: j.error }), () => ({ ok: false })), () => ({ ok: false }))
      .then((r) => { clearTimeout(timer); return r; });
  };
  const unsent = (l) => {
    const a = mk("a", "", E.sendWa);
    a.href = l.wa; a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("click", () => track("whatsapp_click"));
    err.replaceChildren(E.send + " ", a, ".");
    err.scrollIntoView({ block: "nearest" });
    track("lead_error");
  };
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (busy || !valid()) return;
    if (at < steps.length - 1) { track("form_step", { step: at + 1 }); return show(at + 1); }
    const l = lead();
    hold(true);
    send(l).then((r) => {
      if (!r.ok) {
        hold(false);
        if (r.error === "name") return fail(E.name, null, f.elements.name);
        if (r.error === "phone") return fail(E.phone, null, f.elements.phone);
        return unsent(l);
      }
      let kept = true;
      try { sessionStorage.setItem(store, JSON.stringify(Object.assign(l, { sent: true }))); } catch { kept = false; }
      track("generate_lead", { people: l.state.peopleText, occasion: l.state.occasion });
      location.href = C.thanks + (kept ? "" : "#sent");
    });
  });
  back.addEventListener("click", () => show(Math.max(0, at - 1)));
  f.addEventListener("input", () => { if (!started) { started = true; track("form_start"); } if (err.textContent) clean(); });
  f.addEventListener("change", () => { picked(); tell("lp:change"); });

  const choose = (name) => { const r = $$("input[name=occasion]").find((x) => x.value.toLowerCase() === String(name).toLowerCase() || x.dataset.key === name); if (r) { r.checked = true; tell("lp:change"); } };
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-occasion]"); if (b) choose(b.dataset.occasion); });
  const q = new URLSearchParams(location.search).get("for");
  setPeople(C.start);
  if (q) choose(q);
  try {
    const o = (JSON.parse(sessionStorage.getItem(store) || "null") || {}).fields;
    if (o) {
      setPeople(+o.people);
      if (o.occasion) choose(o.occasion);
      if (o.date && o.date >= iso(first)) { f.elements.date.value = o.date; cur = new Date(o.date + "T00:00"); month = new Date(cur.getFullYear(), cur.getMonth(), 1); }
      if (o.time) $$("input[name=time]").forEach((r) => (r.checked = r.value === o.time));
      ["name", "company", "phone"].forEach((k) => { if (o[k] && f.elements[k]) f.elements[k].value = o[k]; });
    }
  } catch {}
  draw(); picked(); show(0, false);
  addEventListener("pageshow", (e) => { if (e.persisted) { hold(false); show(at, false); } });
  window.LPForm = { state, choose, setPeople, show };
})();
