import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const js = fs.readFileSync(path.join(root, "app.js"), "utf8");
const errors = [];

const check = (condition, message) => {
  if (!condition) errors.push(message);
};

check(/<html\s+lang="ru"/i.test(html), "index.html must declare lang=ru");
check(/<meta\s+name="viewport"/i.test(html), "viewport meta tag is missing");
check(/<title>[^<]+<\/title>/i.test(html), "page title is missing");
check(/<main\b/i.test(html), "semantic main element is missing");
check(css.includes("color-scheme: light"), "light color scheme is missing");
check(css.includes("prefers-reduced-motion"), "reduced-motion styles are missing");
check(/role="tablist"/i.test(html), "accessible tab list is missing");
check(/role="tabpanel"/i.test(html), "tab panels are missing");
check((html.match(/role="tabpanel"/g) || []).length === 6, "all six tab panels must exist");
check((html.match(/role="tab"/g) || []).length === 6, "every panel must have a matching tab");
check(js.includes("ArrowRight") && js.includes("ArrowLeft"), "keyboard tab navigation is missing");
check(js.includes("/releases/latest"), "latest GitHub release lookup is missing");
check(js.includes('asset.name.toLowerCase() === "anireil.apk"'), "download must require the exact Anireil.apk asset");
check(!/downloadButton\.setAttribute\(["']target["'],\s*["_']_blank["_']\)/.test(js), "APK download must stay in the current tab");
check(!/id="download-button"[^>]*target="_blank"/i.test(html), "APK download link must not open a new tab");
check(!/rostik|ростик/i.test(html + css + js), "legacy mascot markup or behavior remains");

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
duplicates.forEach((id) => errors.push("duplicate id: " + id));

const idSet = new Set(ids);
const tabTargets = [...html.matchAll(/aria-controls="([^"]+)"/g)].map((match) => match[1]);
tabTargets.forEach((id) => check(idSet.has(id), "tab panel not found: #" + id));
const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
anchors.forEach((id) => check(idSet.has(id), "anchor target not found: #" + id));

const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
imageTags.forEach((tag, index) => {
  check(/\balt=/.test(tag), "img element " + (index + 1) + " is missing alt text");
});

const localReferences = [];
for (const match of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
  const value = match[1];
  if (
    value.startsWith("#") ||
    value.startsWith("https://") ||
    value.startsWith("http://") ||
    value.startsWith("mailto:") ||
    value.startsWith("tel:") ||
    value.startsWith("data:") ||
    value.startsWith("//")
  ) continue;

  const cleanPath = value.split(/[?#]/, 1)[0];
  if (cleanPath && !cleanPath.endsWith("/")) localReferences.push(cleanPath);
}

for (const reference of localReferences) {
  const resolved = path.resolve(root, reference);
  check(resolved.startsWith(root + path.sep), "local reference escapes repository: " + reference);
  check(fs.existsSync(resolved), "local file not found: " + reference);
}

check((css.match(/{/g) || []).length === (css.match(/}/g) || []).length, "CSS braces are unbalanced");
check(js.includes("tabNavigation") || js.includes("tabButtons"), "tab navigation interaction is missing");

if (errors.length) {
  console.error("Website checks failed:");
  errors.forEach((error) => console.error("- " + error));
  process.exit(1);
}

console.log("Website checks passed: " + ids.length + " IDs, " + anchors.length + " anchors, " + localReferences.length + " local references, " + imageTags.length + " images.");
