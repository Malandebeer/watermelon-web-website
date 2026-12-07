/*
 * Builds the Gmail signature.
 *
 *   node email-signature/build.mjs
 *
 * Writes the images to public/email/signature/ (served from
 * https://www.watermelon-web.com/email/signature/ once deployed, because Gmail
 * signatures can only point at hosted images) and the signature markup to
 * email-signature/. Needs Playwright (Chromium) and ImageMagick's `convert`.
 *
 * Design rules: DESIGN.md / BRAND.md. Email clients cannot load web fonts, so
 * the only place Geist Serif Triangle appears is baked into the banner image;
 * live text falls back to Georgia and Arial.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const pub = join(root, "public");
const out = join(pub, "email", "signature");
mkdirSync(out, { recursive: true });

const SITE = "https://www.watermelon-web.com";
const IMG = `${SITE}/email/signature`;

/* ------------------------------------------------------------------ */
/* Brand values (brand/tokens.json)                                     */
/* ------------------------------------------------------------------ */
const C = {
  forest: "#183c31",
  ink: "#202b25",
  muted: "#606860",
  line: "#d6dbd2",
  canvas: "#f7f7f2",
  sage: "#bed9bd",
};
const SERIF = "Georgia,'Times New Roman',serif";
const SANS = "Arial,Helvetica,sans-serif";

/* ------------------------------------------------------------------ */
/* 1. Images                                                            */
/* ------------------------------------------------------------------ */
const fileUrl = (...p) => pathToFileURL(join(pub, ...p)).href;

const bannerHtml = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:"Geist Serif Triangle";src:url("${fileUrl("fonts", "GeistSerif-Triangle.woff2")}") format("woff2");font-weight:400}
*{margin:0;box-sizing:border-box}
body{width:540px;height:176px;background:${C.forest};position:relative;overflow:hidden;font-family:"Geist Serif Triangle",Georgia,serif;color:${C.canvas}}
.art{position:absolute;right:0;top:0;width:340px;height:176px;background:url("${fileUrl("art", "fresh-perspective.webp")}") 50% 46%/ 400px auto no-repeat}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,${C.forest} 0%,${C.forest} 34%,rgba(24,60,49,.82) 46%,rgba(24,60,49,0) 72%)}
.copy{position:absolute;left:26px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:16px}
.brand{display:flex;align-items:center;gap:10px;margin-left:-5px}
.brand img{width:50px;height:auto;display:block}
.brand span{font-size:19px;letter-spacing:-.01em;line-height:1}
h1{font-weight:400;font-size:33px;line-height:1.04;letter-spacing:-.025em}
</style>
<div class="art"></div><div class="fade"></div>
<div class="copy">
  <div class="brand"><img src="${fileUrl("watermelon-logo-light.png")}" alt=""><span>watermelon web</span></div>
  <h1>Fresh thinking.<br>Better websites.</h1>
</div>`;

const tileHtml = `<!doctype html><meta charset="utf-8"><style>
*{margin:0}body{width:56px;height:56px;background:${C.forest};display:flex;align-items:center;justify-content:center}
img{width:40px;height:auto;display:block}</style>
<img src="${fileUrl("watermelon-logo-light.png")}" alt="">`;

const browser = await chromium.launch();
async function shoot(html, width, height, file, type) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  const tmp = join(out, `.tmp-${file}.html`);
  writeFileSync(tmp, html);
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle");
  await page.screenshot({
    path: join(out, file),
    type,
    ...(type === "jpeg" ? { quality: 90 } : {}),
  });
  await page.close();
  execFileSync("rm", [tmp]);
}
await shoot(bannerHtml, 540, 176, "banner.jpg", "jpeg");
await shoot(tileHtml, 56, 56, "mark.png", "png");
await browser.close();

// Real work, flat screenshots with the same crop, as DESIGN.md asks.
const work = [
  { file: "nieu-script", src: "nieu-script-2026-11-29.webp", name: "Nieu-Script", kind: "Retail website", href: `${SITE}/work/nieu-script` },
  { file: "eloff", src: "eloff-2026-11.webp", name: "Eloff Prokureurs", kind: "Law firm website", href: `${SITE}/work/eloff-prokureurs` },
  { file: "guestlink", src: "guestlink-2026-11-29.webp", name: "GuestLink Connect", kind: "Website and web app", href: `${SITE}/work` },
];
for (const w of work) {
  execFileSync("convert", [
    join(pub, "work", w.src),
    "-filter", "Lanczos", "-resize", "336x",
    "-gravity", "north", "-extent", "336x230",
    "-sampling-factor", "4:4:4", "-quality", "88", "-strip",
    join(out, `${w.file}.jpg`),
  ]);
}

/* ------------------------------------------------------------------ */
/* 2. Markup                                                            */
/* ------------------------------------------------------------------ */
const me = {
  name: "Malan de Beer",
  role: "Web design &amp; development",
  email: "malan@watermelon-web.com",
  whatsapp: "082 749 0685",
  whatsappHref: "https://wa.me/27827490685",
  site: "www.watermelon-web.com",
  instagram: "@malan_debeer",
  instagramHref: "https://www.instagram.com/malan_debeer",
  base: "Independent web design and development, based in Riversdale, South Africa.",
};

const link = (href, text, extra = "") =>
  `<a href="${href}" style="color:${C.forest};text-decoration:underline;${extra}">${text}</a>`;
const table = (inner, extra = "") =>
  `<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;${extra}">${inner}</table>`;
const label = (t) =>
  `<span style="color:${C.muted};font-size:12px;">${t}</span>`;

/* Full: banner, name and action, contact, selected work. */
function full() {
  const contact = (a, b) =>
    `<td valign="top" style="padding:0 20px 0 0;font:14px/1.7 ${SANS};color:${C.ink};">${a}<br>${b}</td>`;

  const thumbs = work
    .map(
      (w, i) =>
        `<td valign="top" width="168" style="width:168px;${i < 2 ? "padding-right:18px;" : ""}">` +
        `<a href="${w.href}" style="text-decoration:none;color:${C.ink};">` +
        `<img src="${IMG}/${w.file}.jpg" width="168" height="115" alt="${w.name}" style="display:block;width:168px;height:115px;border:0;border-radius:4px;">` +
        `<span style="display:block;padding-top:8px;font:14px/1.3 ${SANS};color:${C.ink};">${w.name}</span>` +
        `<span style="display:block;font:13px/1.4 ${SANS};color:${C.muted};">${w.kind}</span>` +
        `</a></td>`,
    )
    .join("");

  return table(
    // banner
    `<tr><td colspan="2" style="padding:0;"><a href="${SITE}" style="text-decoration:none;"><img src="${IMG}/banner.jpg" width="540" height="176" alt="Watermelon Web. Fresh thinking. Better websites." style="display:block;width:540px;max-width:100%;height:auto;border:0;border-radius:4px;"></a></td></tr>` +
      // name + action
      `<tr><td valign="middle" style="padding:20px 12px 0 0;">` +
      `<div style="font:22px/1.2 ${SERIF};color:${C.forest};">${me.name}</div>` +
      `<div style="font:14px/1.5 ${SANS};color:${C.muted};padding-top:2px;">${me.role}</div></td>` +
      `<td valign="middle" align="right" style="padding:20px 0 0 0;white-space:nowrap;">` +
      table(
        `<tr><td bgcolor="${C.forest}" style="background-color:${C.forest};border-radius:4px;"><a href="${SITE}/start-project" style="display:block;padding:11px 18px;font:500 14px/1 ${SANS};color:#ffffff;text-decoration:none;">Start a project &rarr;</a></td></tr>`,
      ) +
      `</td></tr>` +
      // contact
      `<tr><td colspan="2" style="padding:16px 0 0;"><div style="border-top:1px solid ${C.line};height:1px;line-height:1px;font-size:1px;">&nbsp;</div></td></tr>` +
      `<tr><td colspan="2" style="padding:12px 0 0;">${table(
        `<tr>` +
          contact(
            `${label("Email")}&nbsp; ${link(`mailto:${me.email}`, me.email)}`,
            `${label("WhatsApp")}&nbsp; ${link(me.whatsappHref, me.whatsapp)}`,
          ) +
          contact(
            `${label("Web")}&nbsp; ${link(SITE, me.site)}`,
            `${label("Instagram")}&nbsp; ${link(me.instagramHref, me.instagram)}`,
          ) +
          `</tr>`,
      )}</td></tr>` +
      // selected work
      `<tr><td colspan="2" style="padding:20px 0 10px;font:19px/1.2 ${SERIF};color:${C.forest};">Selected work</td></tr>` +
      `<tr><td colspan="2">${table(`<tr>${thumbs}</tr>`)}</td></tr>` +
      // base
      `<tr><td colspan="2" style="padding:18px 0 0;font:13px/1.5 ${SANS};color:${C.muted};">${me.base} ${link("https://pay.yoco.com/watermelon-web", "Pay an invoice", "color:" + C.muted + ";")}</td></tr>`,
    `width:540px;max-width:100%;font-family:${SANS};`,
  );
}

/* Compact: for replies. */
function compact() {
  return table(
    `<tr><td valign="top" style="padding:0 14px 0 0;"><a href="${SITE}" style="text-decoration:none;"><img src="${IMG}/mark.png" width="56" height="56" alt="Watermelon Web" style="display:block;width:56px;height:56px;border:0;border-radius:4px;"></a></td>` +
      `<td valign="middle" style="font:13px/1.6 ${SANS};color:${C.muted};">` +
      `<div style="font:19px/1.2 ${SERIF};color:${C.forest};">${me.name}</div>` +
      `<div>${me.role} &middot; ${link(SITE, "Watermelon Web")}</div>` +
      `<div>${link(`mailto:${me.email}`, me.email)} &middot; ${link(me.whatsappHref, me.whatsapp)}</div>` +
      `</td></tr>`,
    `font-family:${SANS};`,
  );
}

const fullHtml = full();
const compactHtml = compact();
writeFileSync(join(here, "signature-full.html"), fullHtml + "\n");
writeFileSync(join(here, "signature-compact.html"), compactHtml + "\n");

// Gmail rejects signatures over 10,000 characters.
for (const [name, html] of [["full", fullHtml], ["compact", compactHtml]]) {
  console.log(`${name}: ${html.length} characters (Gmail limit 10,000)`);
  if (html.length > 10000) throw new Error(`${name} signature is over Gmail's 10,000 character limit`);
}

/* ------------------------------------------------------------------ */
/* 3. Install page                                                      */
/* ------------------------------------------------------------------ */
const template = readFileSync(join(here, "install.template.html"), "utf8");
writeFileSync(
  join(here, "index.html"),
  template
    .replace("{{FULL}}", fullHtml)
    .replace("{{COMPACT}}", compactHtml)
    .replace("{{FULL_LENGTH}}", String(fullHtml.length))
    .replace("{{COMPACT_LENGTH}}", String(compactHtml.length))
    .replaceAll("{{IMG}}", IMG),
);
console.log("Built email-signature/index.html and public/email/signature/*");
