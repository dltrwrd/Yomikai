// node .github/check.mjs — broken local links, bad structured data and sitemap entries fail the run.
import { existsSync, readFileSync, readdirSync } from "node:fs";

const problems = [];
const exists = (path) => existsSync(path.replace(/^\.?\/?/, "") || "index.html");

for (const page of readdirSync(".").filter((name) => name.endsWith(".html"))) {
  const html = readFileSync(page, "utf8").replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, "");
  for (const [, ref] of html.matchAll(/(?:href|src|srcset|poster)="([^"#]+)/g)) {
    if (!/^(https?:|mailto:|data:|\/$)/.test(ref) && !exists(ref)) problems.push(`${page}: missing ${ref}`);
  }
  for (const [, json] of html.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json);
    } catch (error) {
      problems.push(`${page}: bad structured data, ${error.message}`);
    }
  }
}
for (const [, path] of readFileSync("sitemap.xml", "utf8").matchAll(/<loc>https:\/\/yomikai\.cloud\/([^<]*)<\/loc>/g)) {
  if (!exists(path)) problems.push(`sitemap.xml: missing ${path}`);
}

console.log(problems.join("\n") || "All links, structured data and sitemap entries are fine.");
process.exit(problems.length ? 1 : 0);
