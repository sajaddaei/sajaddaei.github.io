// Shared citation controls for publications, selected papers and contribution references.
(() => {
  "use strict";
  if (typeof HTMLDialogElement === "undefined" || !HTMLDialogElement.prototype.showModal || document.getElementById("sd-citation")) return;
  const style = document.createElement("style");
  style.textContent = `
  .links .sd-cite, .sc-work .sd-cite {
    display:inline-flex; align-items:center; justify-content:center; vertical-align:middle; gap:.3rem;
    color:var(--global-theme-color); background:transparent; border:1px solid currentColor; border-radius:.35rem;
    padding:.29rem .68rem; min-height:1.75rem; font-family:inherit;
    font-weight:600; font-size:.8rem; line-height:1.2; cursor:pointer; box-shadow:none; white-space:nowrap;
  }
  .links .sd-cite {margin:0 .25rem .2rem 0}
  .sd-cite svg {width:13px; height:13px; flex:none; fill:currentColor}
  .links .sd-cite:hover, .sc-work .sd-cite:hover, #sd-citation .sd-primary {
    color:var(--global-bg-color,#fff); background:var(--global-theme-color); border-color:var(--global-theme-color);
  }
  .sc-work .sd-cite {padding:.25rem .53rem; font-size:.77rem; margin:0}
  .sc-work .sd-ref-meta {display:flex; align-items:center; gap:.75rem; flex-shrink:0; flex-wrap:wrap}
  .sc-pair .sd-ref-meta {margin-top:.32rem}
  @media(max-width:700px){.sc-work .sd-ref-meta {margin-top:.4rem}}
  #sd-citation, #sd-citation * {box-sizing:border-box}
  #sd-citation {
    --edge:var(--global-divider-color,#d6d9df); --accent:var(--global-theme-color,#8e247c);
    --ink:var(--global-text-color,#20232a); --paper:var(--global-bg-color,#fff);
    position:fixed; inset:0; margin:auto; padding:0; width:min(37rem,calc(100vw - 2rem));
    max-width:none; max-height:88vh; max-height:88dvh; overflow:auto; overscroll-behavior:contain;
    background:var(--paper); color:var(--ink); border:1px solid var(--edge); border-radius:1rem;
    font-family:inherit; font-size:1rem; text-align:left; box-shadow:0 20px 70px #0003;
  }
  #sd-citation:not([open]) {display:none}
  #sd-citation::backdrop {background:rgba(13,17,29,.46); backdrop-filter:blur(2px)}
  html:has(#sd-citation[open]) {overflow:hidden}
  #sd-citation .sd-inner {padding:clamp(1rem,4vw,1.55rem)}
  #sd-citation .sd-head, #sd-citation .sd-actions, #sd-citation .sd-switch {display:flex; align-items:center; gap:.55rem; flex-wrap:wrap}
  #sd-citation .sd-head {justify-content:space-between; margin-bottom:.8rem}
  #sd-citation h2 {margin:0; padding:0; color:inherit; font-size:1.42rem; line-height:1.25; letter-spacing:-.02em; font-weight:600; border:0; text-transform:none}
  #sd-citation button, #sd-citation a {
    padding:.54rem .9rem; margin:0; font:inherit; line-height:1.35; font-size:.91rem; font-weight:500; text-align:center;
    text-decoration:none; border:1px solid var(--edge); border-radius:.5rem; color:inherit; cursor:pointer; background:none;
  }
  #sd-citation button:hover, #sd-citation a:hover {border-color:var(--accent); color:var(--accent)}
  #sd-citation .sd-primary {background:var(--accent); color:var(--paper); border:1px solid var(--accent)}
  #sd-citation .sd-primary:hover {filter:brightness(.91); color:var(--paper)}
  #sd-citation .sd-x {font-size:1.65rem; line-height:1; padding:.2rem .48rem; background:none; border:0}
  #sd-citation .sd-switch {border-bottom:1px solid var(--edge); gap:.95rem; margin:0}
  #sd-citation .sd-switch button {font-size:.94rem; padding:.4rem .1rem .61rem; border:0; border-radius:0; border-bottom:2px solid transparent}
  #sd-citation [aria-pressed=true] {color:var(--accent); border-bottom-color:currentColor}
  #sd-citation .sd-switch [aria-pressed=true] {border-bottom-color:var(--accent); color:var(--accent); font-weight:600}
  #sd-citation .sd-output {margin:1rem 0; line-height:1.6; overflow-wrap:anywhere; white-space:pre-wrap; max-height:40vh; overflow:auto; user-select:text; padding:.1rem; font-size:1rem}
  #sd-citation .sd-code {font-family:ui-monospace,Menlo,Consolas,monospace; font-size:.86rem; background:rgba(127,127,127,.09); border-radius:.55rem; padding:.88rem; line-height:1.55}
  #sd-citation .sd-actions {justify-content:flex-end; padding-top:.88rem; border-top:1px solid var(--edge)}
  #sd-citation a[hidden], #sd-citation [hidden] {display:none}
  #sd-citation .sd-feedback:not(:empty) {font-size:.88rem; margin-top:.8rem; text-align:right; color:var(--ink)}
  .sd-cite:focus-visible, #sd-citation :focus-visible {outline:2px solid var(--global-theme-color);outline-offset:3px}
  @media (max-width:440px){
    #sd-citation .sd-actions > * {flex:1 1 auto; padding:.65rem .55rem}
    #sd-citation .sd-output {font-size:.95rem}
    #sd-citation .sd-code {font-size:.81rem}
    .links .sd-cite, .sc-work .sd-cite {min-height:2.1rem}
  }
`;
  document.head.append(style);
  const dialog = document.createElement("dialog");
  dialog.id = "sd-citation";
  dialog.setAttribute("aria-labelledby", "sd-citation-label");
  dialog.innerHTML = `<div class="sd-inner">
  <div class="sd-head">
    <h2 id="sd-citation-label">Cite this work</h2>
    <button class="sd-x" type="button" aria-label="Close citation">×</button>
  </div>
  <div class="sd-switch" role="group" aria-label="Citation format">
    <button type="button" aria-pressed="true" autofocus>IEEE</button>
    <button type="button" aria-pressed="false">BibTeX</button>
  </div>
  <div class="sd-output" tabindex="0" aria-live="polite"></div>
  <div class="sd-actions">
    <a class="sd-download">Download .bib</a>
    <button type="button" class="sd-primary">Copy citation</button>
  </div>
  <div class="sd-feedback" role="status"></div>
</div>`;
  document.body.append(dialog);

  // Match the fields emitted by the site's BibTeX renderer. Keep the original entry for export.
  function plain(text) {
    const marks = { "'": "\u0301", '"': "\u0308", "\x60": "\u0300", "^": "\u0302", "~": "\u0303" };
    return text.replace(/\\(['"^~\x60])\{?([a-zA-Z])\}?/g, (_, mark, ch) => ch + marks[mark])
      .replace(/\\([&%_#$])/g, "$1").replace(/[{}]/g, "").replace(/\s+/g, " ").trim().normalize("NFC");
  }

  function formatAuthors(text) {
    const names = text.split(/\s+and\s+/i).map((name) => {
      const [family, given] = name.split(/,\s*/);
      if (!given) return name;
      const initials = given.split(/\s+/).map(part => part.split("-").map(s => s[0].toUpperCase() + ".").join("-")).join(" ");
      return initials + " " + family;
    });
    if (names.length > 6) return names[0] + " et al.";
    return names.length < 3 ? names.join(" and ") : names.slice(0, -1).join(", ") + ", and " + names.at(-1);
  }

  function reference(bib, title) {
    const fields = Object.create(null);
    for (const line of bib.split("\n")) {
      const m = line.match(/^\s*([a-zA-Z]+)\s*=\s*(.*?)\s*,?\s*$/);
      if (m) fields[m[1].toLowerCase()] = plain(m[2]);
    }
    const f = fields;
    const months = { jan: "Jan.", feb: "Feb.", mar: "Mar.", apr: "Apr.", may: "May", jun: "Jun.", jul: "Jul.", aug: "Aug.", sep: "Sep.", oct: "Oct.", nov: "Nov.", dec: "Dec." };
    const parts = [];
    if (f.journal) parts.push(f.journal);
    if (f.booktitle) parts.push("in Proc. " + f.booktitle);
    if (f.howpublished) parts.push(f.howpublished);
    if (f.note) parts.push(f.note);
    if (f.volume) parts.push("vol. " + f.volume);
    if (f.number) parts.push("no. " + f.number);
    if (f.pages) {
      const range = f.pages.replace(/-+/g, "–");
      parts.push((range.includes("–") ? "pp. " : "Art. no. ") + range);
    }
    if (f.year) parts.push([months[(f.month || "").toLowerCase()] || f.month, f.year].filter(Boolean).join(" "));
    if (f.doi) parts.push("doi: " + f.doi.replace(/^https?:\/\/doi\.org\//i, ""));
    const heading = title.replace(/[.,]+$/, "");
    const lead = f.author ? formatAuthors(f.author) + ", " : "";
    const text = lead + "“" + heading + (/[?!]$/.test(heading) ? "” " : ",” ") + parts.join(", ") + ".";
    return f.url && !f.doi ? text + " [Online]. Available: " + f.url : text;
  }

  function paper(row) {
    const bib = row.querySelector(".bibtex pre code")?.textContent.trim();
    const title = row.querySelector(".title")?.textContent.trim().replace(/\s+/g, " ");
    const key = bib?.match(/^@\w+\s*\{\s*([^,\s]+),/)?.[1];
    return key && title ? { key, title, bib } : null;
  }

  // On Contributions, read the same bibliography only on the first citation request.
  let catalog;
  function records() {
    if (!catalog) {
      catalog = fetch("/publications/").then(async response => {
        if (!response.ok) throw new Error("Unavailable bibliography");
        const doc = new DOMParser().parseFromString(await response.text(), "text/html");
        const all = new Map();
        for (const row of doc.querySelectorAll("#publication-list ol.bibliography > li")) {
          const item = paper(row);
          if (item) all.set(item.key, item);
        }
        if (!all.size) throw new Error("Empty bibliography");
        return all;
      }).catch(error => { catalog = null; throw error; });
    }
    return catalog;
  }

  const output = dialog.querySelector(".sd-output");
  const feedback = dialog.querySelector(".sd-feedback");
  const formats = dialog.querySelector(".sd-switch");
  const [ieee, bibtex] = formats.querySelectorAll("button");
  const download = dialog.querySelector(".sd-download");
  const copy = dialog.querySelector(".sd-primary");
  let active, objectURL, token = 0;

  function selectFormat(useBib) {
    ieee.setAttribute("aria-pressed", String(!useBib));
    bibtex.setAttribute("aria-pressed", String(useBib));
    output.classList.toggle("sd-code", useBib);
    output.textContent = useBib ? active.bib : reference(active.bib, active.title);
    output.scrollTop = 0;
    copy.textContent = useBib ? "Copy BibTeX" : "Copy citation";
    feedback.textContent = "";
  }

  function releaseFile() {
    if (objectURL) URL.revokeObjectURL(objectURL);
    objectURL = null;
    download.removeAttribute("download");
    download.removeAttribute("href");
  }

  function show(item) {
    active = item;
    releaseFile();
    objectURL = URL.createObjectURL(new Blob([item.bib + "\n"], { type: "application/x-bibtex;charset=utf-8" }));
    download.href = objectURL;
    download.download = item.key.replace(/[^\w.-]/g, "_") + ".bib";
    download.textContent = "Download .bib";
    formats.hidden = copy.hidden = download.hidden = false;
    selectFormat(false);
    if (!dialog.open) dialog.showModal();
  }

  async function showLinked(link) {
    const request = ++token;
    formats.hidden = copy.hidden = download.hidden = true;
    output.classList.remove("sd-code");
    output.textContent = "Loading citation…";
    feedback.textContent = "";
    dialog.showModal();
    try {
      const entries = await records();
      if (!dialog.open || request !== token) return;
      const entry = entries.get(decodeURIComponent(link.hash.slice(1)));
      if (!entry) throw new Error("Missing record");
      show(entry);
      ieee.focus();
    } catch {
      if (!dialog.open || request !== token) return;
      output.textContent = "The citation could not load here. Open the publication record to cite this work.";
      releaseFile();
      download.href = link.href;
      download.textContent = "Open publication";
      download.hidden = false;
    }
  }

  ieee.addEventListener("click", () => selectFormat(false));
  bibtex.addEventListener("click", () => selectFormat(true));
  dialog.querySelector(".sd-x").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    ++token;
    releaseFile();
    active = null;
    feedback.textContent = "";
  });
  copy.addEventListener("click", async () => {
    const text = output.textContent;
    try {
      await navigator.clipboard.writeText(text);
      if (dialog.open && text === output.textContent) feedback.textContent = "Copied to clipboard";
    } catch {
      if (!dialog.open || text !== output.textContent) return;
      output.focus();
      const range = document.createRange();
      range.selectNodeContents(output);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = "Citation selected. Use your device’s Copy command.";
    }
  });

  function citeButton(title, action) {
    const button = document.createElement("button");
    button.className = "sd-cite";
    button.type = "button";
    button.setAttribute("aria-label", "Cite " + title);
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", dialog.id);
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 5h9v8c0 4.2-2.7 6.9-7.5 7.5v-3.1c2.4-.5 3.6-1.6 3.8-3.4H2zm12 0h9v8c0 4.2-2.7 6.9-7.5 7.5v-3.1c2.4-.5 3.6-1.6 3.8-3.4H14z"/></svg>Cite';
    button.addEventListener("click", action);
    return button;
  }

  for (const row of document.querySelectorAll("ol.bibliography > li")) {
    const item = paper(row);
    const links = row.querySelector(".links");
    if (!item || !links || links.querySelector(".sd-cite")) continue;
    const button = citeButton(item.title, () => show(item));
    // Replace the theme's Bib trigger. Its full original BibTeX is available inside Cite.
    links.querySelector("a.bibtex")?.remove();
    links.prepend(button);
  }
  for (const row of document.querySelectorAll(".sc-work")) {
    const link = row.querySelector('a[href*="/publications/#"]');
    if (!link || row.querySelector(".sd-cite")) continue;
    const meta = document.createElement("div");
    meta.className = "sd-ref-meta";
    const venue = row.querySelector("small");
    if (venue) meta.append(venue);
    meta.append(citeButton(link.textContent.trim(), () => showLinked(link)));
    row.append(meta);
  }
})();
