---
layout: page
permalink: /publications/
title: Publications
description: Journal articles, conference papers, and preprints in mathematical signal processing, inverse problems, optimization, and wireless systems.
nav: true
nav_order: 3.25
---

<!-- Add papers to _bibliography/papers.bib. The BibTeX type determines the section. -->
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
