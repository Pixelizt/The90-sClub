import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["app", "components", "lib"];
const extraFiles = ["public/llms.txt", "public/site.webmanifest"];
const banned = [
  ["48811 (contact-person number, not the customer line)", /48811/],
  ["microbrewery", /microbrewery/],
  ["multi-cuisine", /multi-cuisine/],
  ["multicuisine", /multicuisine/],
  ["nightclub", /nightclub/],
  ["night club", /night club/],
  ["swiggy", /swiggy/],
  ["zomato", /zomato/],
  ["46 ounces", /46 ounces/],
  ["fire station", /fire station/],
  ["best bar", /best bar/],
  ["best pub", /best pub/],
  ["#1 ranking", /#1(?![0-9a-f])/],
  ["alcohol license", /alcohol licen[cs]e/],
  ["brewery", /brewery/],
  ["fourth floor", /fourth floor/],
  ["terrace", /\bterrace\b/],
  ["open-air claim", /open-air|open air|rooftop tables|under the sky/],
  ["outdoor claim", /\boutdoor|alfresco|under the stars|skyline|sky bar/],
  ["hold keyword: karaoke", /karaoke/],
  ["hold keyword: live music", /live music/],
  ["hold keyword: dj night", /dj night/],
  ["hold keyword: bachelor", /bachelor/],
];

/** The final copy says "not open-air" on purpose. Only the negated form is allowed. */
const allowed = [/not (an )?open-air/g];
const clean = (text) => allowed.reduce((t, pattern) => t.replace(pattern, ""), text);

function files(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) out.push(...files(path));
    else if (/\.(tsx|ts|jsx|js|mjs|css|svg|txt|webmanifest|json)$/.test(entry)) out.push(path);
  }
  return out;
}

const hits = [];
for (const root of roots) {
  for (const path of files(root)) {
    const text = clean(readFileSync(path, "utf8").toLowerCase());
    for (const [label, pattern] of banned) {
      if (pattern.test(text)) hits.push(`${path}: ${label}`);
    }
  }
}

for (const path of extraFiles) {
  const text = clean(readFileSync(path, "utf8").toLowerCase());
  for (const [label, pattern] of banned) {
    if (pattern.test(text)) hits.push(`${path}: ${label}`);
  }
}

const seoSource = readFileSync("lib/seo.ts", "utf8");
const entries = [...seoSource.matchAll(/(\w+):\s*\{\s*title:\s*"([^"]+)",\s*description:\s*"([^"]+)"/g)].map((m) => ({
  key: m[1],
  title: m[2],
  description: m[3],
}));
for (const { key, title, description } of entries) {
  if ([...title].length > 60) hits.push(`lib/seo.ts: ${key} title is ${[...title].length} characters (max 60)`);
  if ([...description].length > 155) hits.push(`lib/seo.ts: ${key} description is ${[...description].length} characters (max 155)`);
}
const homeTitle = entries.find((e) => e.key === "home")?.title ?? "";
const visitTitle = entries.find((e) => e.key === "visit")?.title ?? "";
if (!/\bpub\b/.test(homeTitle.toLowerCase()) || !/electronic city/.test(homeTitle.toLowerCase())) {
  hits.push("lib/seo.ts: home title must include pub and Electronic City");
}

if (hits.length) {
  console.error("Never-say hits:\n" + hits.join("\n"));
  process.exit(1);
}

console.log("Never-say check passed.");
console.log(`Home title (${homeTitle.length}): ${homeTitle}`);
console.log(`Visit title (${visitTitle.length}): ${visitTitle}`);
