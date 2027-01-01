---
layout: page
permalink: /publications/
title: Publications
description: Journal articles, conference papers, and preprints in mathematical signal processing, inverse problems, optimization, and wireless systems.
nav: true
nav_order: 3.25
---

<!-- Add papers to _bibliography/papers.bib. The BibTeX type determines the section. -->

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  "@id": "https://sajaddaei.github.io/publications/#daei2026great",
  "name": "GREAT: Geometry-Guided Reuse for Efficient Asynchronous Transmission",
  "headline": "GREAT: Geometry-Guided Reuse for Efficient Asynchronous Transmission",
  "author": {
    "@type": "Person",
    "name": "Sajad Daei",
    "url": "https://sajaddaei.github.io/",
    "affiliation": [
      {
        "@type": "Organization",
        "name": "KTH Royal Institute of Technology"
      },
      {
        "@type": "Organization",
        "name": "Digital Futures"
      }
    ]
  },
  "datePublished": "2026-12-29",
  "version": "1",
  "creativeWorkStatus": "Preprint (not peer reviewed)",
  "inLanguage": "en",
  "abstract": "Massive wireless connectivity hinges on the ability to recover both information and its origin from short, overlapping transmissions with unknown arrival times. Limited waveform resources and finite spatial resolution can make sender-message associations fundamentally ambiguous, even without noise. We introduce Geometry-Guided Reuse for Efficient Asynchronous Transmission (GREAT), a grant-free framework that jointly exploits waveform and spatial distinguishability, reserving orthogonal resources for devices the array may confuse and reusing them across well-separated directions. We characterize the minimum packet resources required to separate angularly conflicting devices without repetitions and construct orthogonal waveform subspaces invariant under fractional delays within a guarded single-path receive window. This structure enables blind spatial recovery before timing acquisition through an exact decomposition of the atomic-norm estimation problem. For any finite unit-energy codebook sharing a nonzero reference, we prove that almost every phase rotation of that reference ensures message identifiability under unknown nonzero gains and continuous delays. We establish a positive separation margin against message exchanges across classes, even at coincident directions, and show that unequal arrival times can restore angular identifiability for identical messages. Under synchronized single-path conditions, GREAT achieves near-complete packet delivery at high access loads where conventional pilot-based receivers recover only a small fraction of the transmitted packets. For identical reports, delay diversity can markedly improve complete frame recovery, revealing a dual role of asynchrony in massive connectivity: a source of timing uncertainty, but also an exploitable source of diversity that enhances device separability and packet delivery per frame despite its associated airtime costs.",
  "keywords": "asynchronous random access, atomic norm, massive connectivity, packet decoding, spatial reuse, waveform design",
  "url": "https://sajaddaei.github.io/publications/#daei2026great",
  "encoding": {
    "@type": "MediaObject",
    "contentUrl": "https://sajaddaei.github.io/assets/pdf/GREAT_Daei_v1.pdf",
    "encodingFormat": "application/pdf"
  },
  "isAccessibleForFree": true,
  "copyrightYear": 2026,
  "copyrightHolder": {
    "@type": "Person",
    "name": "Sajad Daei"
  }
}
</script>
<nav id="publication-index" aria-label="Publication categories">
  <a href="#preprints">Preprints <span>{% bibliography_count --query @unpublished %}</span></a>
  <a href="#journal-articles">Journal Articles <span>{% bibliography_count --query @article %}</span></a>
  <a href="#conference-papers">Conference Papers <span>{% bibliography_count --query @inproceedings %}</span></a>
  <a href="#posters">Posters <span>{% bibliography_count --query @misc %}</span></a>
</nav>

<div class="publication-controls">
  <div class="publication-field"><label for="bibsearch">Search publications</label><input type="search" id="bibsearch" spellcheck="false" autocomplete="off" class="search bibsearch-form-input" placeholder="Title, author or year" aria-label="Search publications by title, author or year"></div>
  <div class="publication-field publication-type"><label for="publication-type">Publication type</label><select id="publication-type"><option value="">All types</option><option value="journal-articles">Journal articles</option><option value="conference-papers">Conference papers</option><option value="preprints">Preprints</option><option value="posters">Posters</option></select></div>
</div>
<p id="publication-results" role="status" aria-live="polite" hidden></p>

<div class="publications" id="publication-list">
  <section class="publication-group" id="preprints" aria-labelledby="preprints-title">
    <h2 class="category-heading" id="preprints-title">Preprints</h2>

    {% bibliography --query @unpublished %}

  </section>

  <section class="publication-group" id="journal-articles" aria-labelledby="journal-articles-title">
    <h2 class="category-heading" id="journal-articles-title">Journal Articles</h2>

    {% bibliography --query @article %}

  </section>

  <section class="publication-group" id="conference-papers" aria-labelledby="conference-papers-title">
    <h2 class="category-heading" id="conference-papers-title">Conference Papers</h2>

    {% bibliography --query @inproceedings %}

  </section>

  <section class="publication-group" id="posters" aria-labelledby="posters-title">
    <h2 class="category-heading" id="posters-title">Posters</h2>

    {% bibliography --query @misc %}

  </section>
</div>

<script>
  /* The theme's default search treats every fragment as a query, including section links. */
  (() => {
    const field = document.getElementById("bibsearch");
    const results = document.getElementById("publication-results");
    const kind = document.getElementById("publication-type");
    const normalize = (s) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const sections = Array.from(document.querySelectorAll("#publication-list section"), (section) => ({
      section,
      lists: Array.from(section.querySelectorAll("ol.bibliography"), (list) => ({
        list,
        year: list.previousElementSibling,
        rows: Array.from(list.children, (row) => ({ row, text: normalize(row.textContent) })),
      })),
    }));
    function filterPapers() {
      const query = normalize(field.value.trim());
      const words = query.split(/\s+/);
      let total = 0;
      for (const { section, lists } of sections) {
        let count = 0;
        for (const { list, year, rows } of lists) {
          let matches = 0;
          for (const { row, text } of rows) {
            row.hidden = (!!kind.value && section.id !== kind.value) || !words.every((word) => text.includes(word));
            if (!row.hidden) matches++;
          }
          list.hidden = matches === 0;
          if (year && year.matches("h2.bibliography")) year.hidden = list.hidden;
          count += matches;
        }
        section.hidden = count === 0;
        total += count;
      }
      results.hidden = !query && !kind.value;
      results.textContent = total ? total + (total === 1 ? " result" : " results") : "No matching publications. Try a different title, author, year or publication type.";
    }
    function clearFilter() {
      field.value = "";
      kind.value = "";
      filterPapers();
    }
    function followFragment() {
      let key = location.hash.slice(1);
      try { key = decodeURIComponent(key); } catch { return; }
      const target = document.getElementById(key);
      if (target || !key) {
        clearFilter();
        if (target) target.scrollIntoView();
      } else {
        field.value = key;
        filterPapers();
      }
    }
    field.addEventListener("input", filterPapers);
    kind.addEventListener("change", filterPapers);
    document.getElementById("publication-index").addEventListener("click", (event) => {
      if (event.target.closest("a")) clearFilter();
    });
    window.addEventListener("hashchange", followFragment);
    if (location.hash) followFragment();
    else filterPapers();
  })();
</script>

<style>
  .publication-controls{display:flex;flex-wrap:wrap;align-items:flex-end;gap:.8rem 1rem;margin:0 0 .75rem;max-width:100%}
  .publication-field{display:flex;flex-direction:column;gap:.3rem;flex:1 1 270px;max-width:440px}
  .publication-type{flex:0 1 220px;max-width:100%}
  .publication-field label{font-size:.86rem;font-weight:600;margin:0;color:var(--global-text-color)}
  .publication-field input,.publication-field select{box-sizing:border-box;width:100%;min-height:42px;border:1px solid var(--global-divider-color,#bbb);border-radius:6px;padding:.55rem .65rem;background:var(--global-bg-color);color:var(--global-text-color);font-size:1rem}
  .publication-field :is(input,select):focus-visible{outline:2px solid var(--global-theme-color);outline-offset:2px}
  @media(max-width:590px){.publication-field{max-width:100%;flex:1 1 100%}}
  #publication-list [id] {
    scroll-margin-top: 6rem;
  }
  #publication-list [id]:target > .title {
    color: var(--global-theme-color);
  }
  #publication-index {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem 1.6rem;
    margin: 0 0 1.4rem;
  }
  #publication-index a {
    font-weight: 500;
    white-space: nowrap;
  }
  #publication-index span {
    margin-left: 0.2rem;
    color: var(--global-text-color);
    font-size: 0.87em;
    font-variant-numeric: tabular-nums;
  }
  #publication-list {
    margin-top: 1.6rem;
  }
  #publication-list .publication-group {
    scroll-margin-top: 5rem;
    margin-bottom: 3rem;
  }
  #publication-list .category-heading {
    margin: 0;
    padding: 0;
    border: 0;
    text-align: left;
    color: var(--global-text-color);
    font-size: 1.6rem;
    font-weight: 500;
    text-transform: none;
  }
  #publication-list h2.bibliography {
    margin: 0.5rem 0 1rem;
    padding-top: 0.4rem;
    color: var(--global-text-color);
    font-size: 1.1rem;
    font-weight: 500;
    opacity: 0.78;
  }
  #publication-list .publication-group:target .category-heading {
    color: var(--global-theme-color);
  }
  #daei2026living > .title::before {
    content: "🏆 IEEE SPAWC 2026 Best Paper Award";
    display: block;
    width: fit-content;
    color: #926200;
    background: #fff3cd;
    border: 1px solid #e9c46a;
    border-radius: 6px;
    padding: 3px 10px;
    margin-bottom: 6px;
    font-size: 0.8rem;
    font-weight: 700;
  }
</style>

<script defer src="/assets/paper-citations.js"></script>
