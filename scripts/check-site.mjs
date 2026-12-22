import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { generated, pages, photos, site } from "../src/content.mjs";

const routes = Object.values(pages).map((p) => `${p.path.slice(1)}index.html`);
const failures = [];
for (const route of routes) {
  const path = join("dist", route);
  try { await access(path); } catch { failures.push(`${route}: missing`); continue; }
  const html = await readFile(path, "utf8");
  for (const [label, pattern] of [
    ["title", /<title>[^<]+<\/title>/], ["description", /<meta name="description"/], ["canonical", /<link rel="canonical"/],
    ["skip link", /class="skip-link"/], ["main", /<main id="main" tabindex="-1">/], ["h1", /<h1>.+<\/h1>/],
    ["footer", /<footer>/], ["Guesty fallback", /jtaylormade\.guestybookings\.com\/en/],
  ]) if (!pattern.test(html)) failures.push(`${route}: missing ${label}`);
  for (const img of html.matchAll(/<img\s+([^>]+)>/g)) {
    if (!/alt="[^"]*"/.test(img[1])) failures.push(`${route}: image missing alt`);
    if (!/width="\d+"/.test(img[1]) || !/height="\d+"/.test(img[1])) failures.push(`${route}: image missing dimensions`);
  }
}
const contactHtml = await readFile(join("dist", "contact", "index.html"), "utf8").catch(() => "");
const contactMain = contactHtml.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
if (!contactMain.includes(`href="mailto:${site.email}`)) failures.push("contact/index.html: missing email link");
if (/<form/.test(contactMain)) failures.push("contact/index.html: has a form, but the site has no backend to receive it");
for (const required of ["assets/styles.css", "assets/main.js", "assets/ocean.js", "robots.txt", "sitemap.xml", "assets/fonts/fraunces.woff2", "assets/fonts/fraunces-italic.woff2", "assets/fonts/manrope.woff2"]) {
  try { await access(join("dist", required)); } catch { failures.push(`${required}: missing`); }
}
const expected = (photos.length + generated.length) * 9;
const imageFiles = await readdir(join("dist", "assets", "images"));
if (imageFiles.length !== expected) failures.push(`expected ${expected} responsive images, found ${imageFiles.length}`);
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log(`Validated ${routes.length} routes and ${imageFiles.length} responsive images.`);
