// Header, footer and everything read from GitHub, shared by all pages.
const REPO = "dltrwrd/Yomikai"; // the one place to change if the public repository is renamed
const releasesUrl = `https://github.com/${REPO}/releases`;
// GitHub allows 60 calls an hour per visitor, so answers are kept for 10 minutes and reused if it refuses.
const api = async (path) => {
  const key = `gh:${path}`;
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch {} // storage is blocked or the entry is unreadable
  if (saved && Date.now() - saved.at < 600000) return saved.data;
  const response = await fetch(`https://api.github.com/repos/${REPO}${path}`).catch(() => null);
  if (!response?.ok) {
    if (saved) return saved.data;
    throw response?.status;
  }
  const data = await response.json();
  try {
    localStorage.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch {}
  return data;
};
const set = (selector, run) => document.querySelectorAll(selector).forEach(run);
const newestFirst = (all) => [...all].sort((a, b) => b.published_at.localeCompare(a.published_at));
const versionOf = (release) => release.tag_name.replace(/^(android-|ios-)?v/, "");

document.querySelector("header").innerHTML = `<a class="brand" href="./"><img src="assets/wordmark.png" alt="Yomikai" width="473" height="143"></a>
<nav aria-label="Main">
  <a href="docs.html">Docs</a>
  <a href="releases.html">Releases</a>
  <a class="btn" data-repo href="#">★ <span data-stars>Star</span></a>
  <div class="dropdown">
    <button class="btn btn-red" type="button" aria-expanded="false" aria-controls="downloads">Download <span aria-hidden="true">▾</span></button>
    <div class="menu" id="downloads">
  <a data-download data-asset="Setup\.exe$" href="#"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.6 10.4 4.6v6.9H3zM11.4 4.4 21 3v8.5h-9.6zM3 12.5h7.4v6.9L3 18.4zM11.4 12.5H21V21l-9.6-1.4z"/></svg><span><b>Windows</b><small><span data-download-label>Installer for 10 and 11</span></small></span></a>
  <a data-asset="\.dmg$" href="https://yomikai.xyz"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6-.1 0-2.500-1-2.500-3.800zM14.100 5.800c.6-.8 1.1-1.800 1-2.800-.9 0-2.100.6-2.700 1.400-.6.700-1.100 1.700-1 2.700 1 .1 2-.5 2.700-1.300z"/></svg><span><b>macOS</b><small>Not yet. Use the web app</small></span></a>
  <a data-asset="\.AppImage$" href="https://yomikai.xyz"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2c-2.600 0-4 2-4 4.700 0 1.800.1 2.600-.9 4.100-1.400 2-2.600 3.900-2.600 5.700 0 .5.1.9.3 1.200l-1.600 1.700c-.4.6 0 1.200.7 1.300l3.100.8c.9.2 1.600-.1 2-.7.9.2 2 .3 3 .3s2.1-.1 3-.3c.4.6 1.100.9 2 .7l3.100-.8c.7-.1 1.100-.7.7-1.300l-1.600-1.700c.2-.3.3-.7.3-1.200 0-1.800-1.200-3.700-2.600-5.700-1-1.500-.9-2.300-.9-4.100C16 4 14.600 2 12 2zm-1.500 4a.9 1.100 0 1 1 0 2.200.9 1.100 0 0 1 0-2.200zm3 0a.9 1.100 0 1 1 0 2.200.9 1.100 0 0 1 0-2.200zM12 9c1 0 2.300.8 2.300 1.300S13 11.800 12 11.800s-2.300-1-2.300-1.500S11 9 12 9zm0 4.500c2 0 3.200 2 3.200 4 0 1.500-1.400 2.200-3.200 2.200s-3.200-.7-3.200-2.200c0-2 1.200-4 3.200-4z"/></svg><span><b>Linux</b><small>Not yet. Use the web app</small></span></a>
  <a data-asset="\.apk$" href="https://yomikai.xyz"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M7.300 3.200a.6.6 0 0 1 1 0L9.600 5.400a7 7 0 0 1 4.800 0l1.300-2.200a.6.6 0 1 1 1 .6L15.500 6c2 1.300 3.400 3.500 3.500 6H5c.1-2.500 1.500-4.700 3.500-6L7.300 3.800a.6.6 0 0 1 0-.6zM9 8.300a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM5 13.200h14V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/></svg><span><b>Android</b><small>Open, then “Install app”</small></span></a>
  <a data-asset="\.ipa$" href="https://yomikai.xyz"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 3v13h8V5zm2.500 14.500a.6.6 0 0 0 0 1.2h3a.6.6 0 0 0 0-1.2z"/></svg><span><b>iPhone and iPad</b><small>Open, then “Add to Home Screen”</small></span></a>
</div>
  </div>
</nav>`;
document.querySelector("footer").innerHTML = `<p class="links"><a href="./#faq">FAQ</a><a href="docs.html">Docs</a><a href="releases.html">Releases</a><a href="https://discord.gg/CtyrFzNvph" rel="noopener">Discord</a><a href="https://yomikai.xyz">Web app</a><a href="https://yomikai.xyz/privacy">Privacy</a><a href="https://yomikai.xyz/terms">Terms</a><a href="https://yomikai.xyz/dmca">DMCA</a></p>
<p>© ${new Date().getFullYear()} Yomikai. Anime and manga titles and artwork belong to their owners.</p>`;

const DOCS = [
  ["Getting started", [["docs.html", "Introduction"], ["docs-install.html", "Install and update"], ["docs-account.html", "Account and library"]]],
  ["Using Yomikai", [["docs-watching.html", "Watching anime"], ["docs-reading.html", "Reading manga"], ["docs-together.html", "Hangouts, chat and Discord"], ["docs-shortcuts.html", "Keyboard shortcuts"]]],
  ["Help", [["docs-help.html", "Troubleshooting"]]],
];
// Hosts may serve pages with or without ".html".
const pageName = location.pathname.split("/").pop().replace(/\.html$/, "");
const docs = document.querySelector("main.docs");
if (docs) {
  const flat = DOCS.flatMap(([, links]) => links);
  const at = Math.max(0, flat.findIndex(([file]) => file.replace(/\.html$/, "") === pageName));
  const link = ([file, name], current) => `<a href="${file}"${current ? ' aria-current="page"' : ""}>${name}</a>`;
  const article = docs.querySelector("article");
  const side = document.createElement("nav");
  side.className = "side";
  side.setAttribute("aria-label", "Documentation");
  side.innerHTML = `<details><summary>${flat[at][1]}</summary><div>${DOCS.map(([group, links]) => `<p>${group}</p>${links.map((l) => link(l, l === flat[at])).join("")}`).join("")}</div></details>`;
  // Open beside the article on wide screens, folded into a menu on narrow ones.
  const wide = matchMedia("(min-width: 861px)");
  const fold = () => (side.firstChild.open = wide.matches);
  wide.addEventListener("change", fold);
  fold();
  const toc = document.createElement("aside");
  toc.className = "onpage";
  const headings = [...article.querySelectorAll("h2[id]")];
  toc.innerHTML = `<p>On this page</p>${headings.map((h) => `<a href="#${h.id}">${h.textContent}</a>`).join("")}`;
  docs.prepend(side);
  docs.append(toc);
  article.insertAdjacentHTML("beforeend", `<div class="pager">${[at - 1, at + 1].map((i, n) => flat[i] ? `<a href="${flat[i][0]}"><small>${n ? "Next" : "Previous"}</small>${flat[i][1]}</a>` : "<span></span>").join("")}</div>`);
  // The content arrived after the browser looked for the #section.
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries.filter((e) => e.isIntersecting)) {
      toc.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.hash === `#${entry.target.id}`));
    }
  }, { rootMargin: "0px 0px -70% 0px" });
  headings.forEach((h) => spy.observe(h));
}
document.querySelectorAll("header nav > a").forEach((a) => {
  const name = a.getAttribute("href").replace(/\.html$/, "");
  if (name === pageName || (docs && name === "docs")) a.setAttribute("aria-current", "page");
});

// The hero menu is a copy of the header one.
const hero = document.querySelector("main .dropdown");
if (hero) {
  const menu = document.querySelector("header .menu").cloneNode(true);
  menu.removeAttribute("id");
  hero.append(menu);
}

set(".dropdown", (dropdown) => {
  const toggle = dropdown.querySelector("button");
  const open = (value) => {
    dropdown.classList.toggle("open", value);
    toggle.setAttribute("aria-expanded", value);
  };
  toggle.addEventListener("click", () => open(!dropdown.classList.contains("open")));
  document.addEventListener("click", (event) => dropdown.contains(event.target) || open(false));
  dropdown.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    open(false);
    toggle.focus();
  });
});

set("[data-download]", (a) => (a.href = `${releasesUrl}/latest/download/Yomikai-Setup.exe`));

// The main button follows the visitor's device; the arrow still lists every platform.
const ua = navigator.userAgent;
const device = /Android/i.test(ua) ? "android"
  : /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "ios" // iPads say Macintosh
  : /Macintosh/.test(ua) ? "mac"
  : /Linux|CrOS/.test(ua) ? "linux"
  : "windows";
const DEVICES = {
  android: ["Open the web app", "Free for Android"],
  ios: ["Open the web app", "On iPhone and iPad, choose Share, then Add to Home Screen"],
  mac: ["Open the web app", "Free. Yomikai also works in your browser"],
  linux: ["Open the web app", "Free. Yomikai also works in your browser"],
};
const ICONS = { android: '[data-asset*="apk"] svg', ios: '[data-asset*="ipa"] svg', mac: '[data-asset*="dmg"] svg', linux: '[data-asset*="AppImage"] svg' };
// An IPA needs sideloading, so iPhone visitors keep the web app as the main button.
const MAIN = { android: ["\\.apk$", "Download for Android"], mac: ["\\.dmg$", "Download for Mac (beta)"], linux: ["\\.AppImage$", "Download for Linux (beta)"] };
function mainButton(label, href) {
  set("main [data-download]", (a) => {
    a.href = href;
    a.querySelector("[data-download-label]").textContent = label;
    a.querySelector("svg")?.replaceWith(document.querySelector(`header ${ICONS[device]}`).cloneNode(true));
  });
}
if (device !== "windows") {
  mainButton(DEVICES[device][0], "https://yomikai.xyz");
  set("[data-version]", (el) => (el.textContent = DEVICES[device][1]));
  set('.actions > a[href="https://yomikai.xyz"]', (a) => (a.hidden = true)); // the main button already opens it
}

set("[data-repo]", (a) => (a.href = `https://github.com/${REPO}`));

api("").then((repo) => repo.stargazers_count && set("[data-stars]", (el) => (el.textContent = repo.stargazers_count))).catch(() => {});

api("/releases/latest")
  .then((release) => {
    if (device === "windows") set("[data-version]", (el) => (el.textContent = `Version ${versionOf(release)}, free for Windows 10 and 11`));
  })
  .catch((status) => {
    if (status !== 404 || device !== "windows") return; // The download link still works without the version text.
    set("[data-version]", (el) => (el.textContent = "The Windows app is coming soon. Yomikai already works in your browser."));
    set("[data-download]", (a) => (a.href = releasesUrl));
    set("[data-download-label]", (el) => (el.textContent = el.closest(".menu") ? "Coming soon" : "Windows app coming soon"));
  });

// Release text comes from GitHub, so it only ever goes in as text.
const textElement = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
function showNews(releases) {
  const section = document.querySelector("#new");
  if (!section) return;
  const lines = new Map();
  for (const release of releases) {
    for (const [, line] of (release.body || "").matchAll(/^- (.+?)\r?$/gm)) {
      if (!/^small fixes and improvements/i.test(line) && !lines.has(line)) lines.set(line, release);
    }
  }
  for (const [line, release] of [...lines].slice(0, 3)) {
    const platform = release.tag_name.startsWith("android-") ? "Android" : release.tag_name.startsWith("ios-") ? "iPhone and iPad" : "Desktop";
    const item = textElement("li", line);
    item.append(textElement("small", `${platform} ${versionOf(release)}`));
    section.querySelector(".news").append(item);
  }
  section.hidden = !lines.size;
}
function showSums(found) {
  const box = document.querySelector(".sums");
  const signed = found.filter(({ file }) => file.digest?.startsWith("sha256:"));
  if (!box || !signed.length) return;
  for (const { file } of signed) box.querySelector("dl").append(textElement("dt", file.name), textElement("dd", file.digest.slice(7)));
  box.hidden = false;
}

// Phone releases are never marked latest and Mac is not in every release, so each file is found in the list.
api("/releases?per_page=50")
  .then((all) => {
    const releases = newestFirst(all).filter((r) => !r.draft && !r.prerelease);
    const find = (pattern) => {
      for (const release of releases) {
        const file = release.assets.find((asset) => new RegExp(pattern).test(asset.name));
        if (file) return { release, file };
      }
    };
    const apk = find("\\.apk$");
    if (apk) set("[data-apk]", (a) => (a.href = apk.file.browser_download_url));
    showNews(releases);
    showSums(["Setup\\.exe$", "\\.apk$", "\\.dmg$", "\\.AppImage$", "\\.ipa$"].map(find).filter(Boolean));
    set(".menu [data-asset]", (a) => {
      const found = find(a.dataset.asset);
      if (!found) return;
      const beta = /dmg|AppImage|ipa/.test(a.dataset.asset) ? "beta " : "";
      a.href = found.file.browser_download_url;
      a.querySelector("small").textContent = `Download ${beta}${versionOf(found.release)}`;
    });
    const wanted = MAIN[device];
    const found = wanted && find(wanted[0]);
    if (found) mainButton(wanted[1], found.file.browser_download_url);
  })
  .catch(() => {}); // The menu keeps its "use the web app" hints.

// Links that leave the site open in a new tab; downloads stay here. Checked on click, so added links count too.
document.addEventListener("click", (event) => {
  const a = event.target.closest("a[href]");
  if (!a || a.host === location.host || /\/releases\/.*download\//.test(a.href)) return;
  a.target = "_blank";
  a.rel = "noopener";
});
