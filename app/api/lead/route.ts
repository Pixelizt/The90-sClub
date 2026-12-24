/* POST /api/lead: sends an enquiry from the team lunch and dinner landing page (/team-lunch-dinner) to GoHighLevel through an Inbound Webhook.
   A GoHighLevel workflow ("Inbound Webhook" trigger) creates or updates the contact, adds the tags and the note, and creates the opportunity.
   Needs one Vercel environment variable: GHL_WEBHOOK_URL (the workflow's inbound webhook link). The link is a secret: never put it in the code or in a page.
   The page only shows "thank you" when GoHighLevel accepts the enquiry. Names and numbers are never logged. */
const PAGE = {
  title: "Team lunch and dinner enquiry (website)",
  source: "Team lunch and dinner page",
  when: "When",
  occasions: ["Team lunch", "Team dinner", "Farewell or welcome", "Something else"],
  times: ["12:30 PM", "1:00 PM", "1:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "Not sure yet"],
  min: 8,
  max: 80,
};
const AD = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const text = (v: unknown, max: number) =>
  String(v == null ? "" : v)
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

/* Indian mobiles by default, other countries when typed with + */
function phoneE164(raw: unknown) {
  const s = String(raw || "").trim();
  const d = s.replace(/\D/g, "");
  if (s.startsWith("+") && !d.startsWith("91")) return d.length >= 8 && d.length <= 15 ? "+" + d : null;
  const m = d.match(/^(?:0|91|0091)?([6-9]\d{9})$/);
  return m ? "+91" + m[1] : null;
}

/* "2026-12-28" becomes "Mon, 28 Dec 2026". Worked out in UTC so the server's own time zone never changes the day. */
function dateText(raw: unknown) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(raw == null ? "" : raw));
  if (!m) return "Not given";
  const y = +m[1], mo = +m[2], d = +m[3], t = new Date(Date.UTC(y, mo - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) return "Not given";
  return DAYS[t.getUTCDay()] + ", " + d + " " + MONTHS[mo - 1] + " " + y;
}

function peopleText(raw: unknown) {
  const n = Math.round(Number(raw));
  if (raw == null || raw === "" || !Number.isFinite(n)) return "Not given";
  return String(Math.min(PAGE.max, Math.max(PAGE.min, n)));
}

async function send(url: string, body: Record<string, string>, tries: number) {
  let last = new Error("GHL webhook error");
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(6000),
      });
      if (r.ok) return;
      last = new Error("GHL webhook " + r.status);
      if (r.status !== 429 && r.status < 500) break;
    } catch (e) {
      last = new Error("GHL webhook " + (e instanceof Error ? e.name : "error"));
    }
  }
  throw last;
}

const reply = (status: number, body: { ok: boolean; error?: string }) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const done = () => reply(200, { ok: true });
  const fail = (code: number, error: string) => reply(code, { ok: false, error });

  let b: Record<string, unknown> = {};
  try {
    const parsed: unknown = await request.json();
    if (parsed && typeof parsed === "object") b = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "body");
  }

  const origin = request.headers.get("origin");
  if (origin) {
    let host = "";
    try {
      host = new URL(origin).host;
    } catch {
      /* bad origin */
    }
    if (host !== request.headers.get("host")) return fail(403, "origin");
  }
  if (text(b.website, 50)) return done(); /* hidden field: only bots fill it */

  const name = text(b.name, 80);
  const phone = phoneE164(b.phone);
  if (name.length < 2) return fail(400, "name");
  if (!phone) return fail(400, "phone");

  const webhook = process.env.GHL_WEBHOOK_URL;
  if (!webhook) {
    console.error("lead: GoHighLevel webhook is not set");
    return fail(503, "not-connected");
  }

  const people = peopleText(b.people);
  const occasion = PAGE.occasions.includes(String(b.occasion)) ? String(b.occasion) : "Something else";
  const time = PAGE.times.includes(String(b.time)) ? String(b.time) : "Not sure yet";
  const date = dateText(b.date);
  const ad = AD.map((k) => [k, text(b[k], 200)]).filter((x) => x[1]);

  const note = [PAGE.title, "People: " + people, "What for: " + occasion, PAGE.when + ": " + date + ", " + time]
    .concat(ad.map((x) => x[0] + ": " + x[1]))
    .join("\n");
  const lead: Record<string, string> = {
    name,
    first_name: name.split(" ")[0],
    last_name: name.split(" ").slice(1).join(" "),
    phone,
    country: "IN",
    source: PAGE.source,
    people,
    occasion,
    event_date: date,
    event_time: time,
    occasion_tag: "occasion: " + occasion.toLowerCase(),
    note,
  };
  ad.forEach((x) => {
    lead[x[0]] = x[1];
  });

  try {
    await send(webhook, lead, 2);
  } catch (e) {
    console.error("lead: webhook failed,", e instanceof Error ? e.message : "error");
    return fail(502, "crm");
  }
  return done();
}
