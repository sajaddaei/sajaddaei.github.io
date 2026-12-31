---
layout: page
title: contributions
permalink: /contributions/
nav: true
nav_order: 1
description: Selected results in signal recovery, sensing and wireless communications.
---

<style>
  .sd-results {scroll-margin-top: 8rem; --sd-rule: var(--global-divider-color,#d7e1e9); --sd-theme: var(--global-theme-color,#952290); color: var(--global-text-color); line-height: 1.59; max-width: 100%}
  .sd-results * {box-sizing: border-box}
  .sd-results .sd-intro {max-width: 70ch; line-height: 1.55; margin: 0 0 1.35rem; font-size: clamp(1.08rem,2.25vw,1.26rem)}
  .sd-results .sd-index {display: flex; flex-wrap: wrap; gap: .45rem 1.35rem; font-size: .93rem; padding: 0 0 1.45rem; margin: 0}
  .sd-results a {color: var(--sd-theme); text-underline-offset: .22em; font-weight: 500}
  .sd-results :is(a,summary):hover {text-decoration: underline}
  .sd-results :is(a,summary):focus-visible {outline: 2px solid currentColor; outline-offset: 4px; border-radius: 1px}
  .sd-results .sd-topic {scroll-margin-top: 6rem; padding: 2.15rem 0; border-top: 1px solid var(--sd-rule)}
  .sd-results .sd-kicker {color: var(--sd-theme); font-size: .785rem; font-weight: 600; letter-spacing: .088em; text-transform: uppercase; margin: 0 0 .45rem; line-height: 1.45}
  .sd-results .sd-topic h2 {font-size: clamp(1.45rem,3.55vw,1.84rem); font-weight: 500; text-transform: none; line-height: 1.25; letter-spacing: -.02em; text-wrap: balance; margin: 0 0 1rem; padding: 0; color: inherit}
  .sd-results .sd-body {display: grid; grid-template-columns: minmax(0,1.53fr) minmax(0,1fr); align-items: start; gap: clamp(1.25rem,3vw,2.45rem)}
  .sd-results .sd-topic p {margin: 0 0 .75rem; font-size: 1.035rem; line-height: 1.58}
  .sd-results .sd-topic p:last-child {margin: 0}
  .sd-results .sd-topic figure {margin: 0; width: 100%; max-width: 390px; justify-self: center}
  .sd-results .sd-topic svg {background: #eff5f8; border-radius: 12px; padding: .25rem; max-width: 100%}
  .sd-results .sd-topic figcaption {color: inherit; opacity: .84; font-size: .875rem; line-height: 1.45; margin: .55rem 0 0; padding: 0; text-align: left}
  .sd-results .sd-topic details {margin: .9rem 0 .8rem; border: 0; padding: 0; background: transparent}
  .sd-results .sd-topic summary {display: list-item; cursor: pointer; font-size: .96rem; font-weight: 500; color: inherit; text-underline-offset: .22em; width: fit-content}
  .sd-results .sd-topic summary::marker {color: var(--sd-theme)}
  .sd-results .sd-topic details p {padding: 0 0 0 1rem; border-left: 2px solid var(--sd-theme); margin: .65rem 0 1.1rem; max-width: 76ch; font-size: .975rem}
  .sd-results .sd-source {font-size: .91rem; line-height: 1.5; display: flex; align-items: baseline; flex-wrap: wrap; gap: .4rem 1.35rem}
  .sd-results .sd-source > span {opacity: .88; font-style: italic}
  .sd-results .sd-links {display: flex; flex-wrap: wrap; gap: .3rem 1rem}
  .sd-results .sd-bottom {display: flex; gap: .6rem 1.4rem; flex-wrap: wrap; padding-top: 1.6rem; border-top: 1px solid var(--sd-rule)}
  .sd-results .sd-bottom a:last-child {margin-left: auto}
  @media (max-width: 680px) {
    .sd-results .sd-body {grid-template-columns: minmax(0,1fr); gap: 1rem}
    .sd-results .sd-topic {padding: 1.7rem 0}
    .sd-results .sd-index {gap: .55rem 1rem}
    .sd-results .sd-topic p {font-size: 1rem}
    .sd-results .sd-topic details {margin-top: 1rem}
    .sd-results .sd-source {display: block}
    .sd-results .sd-links {margin-top: .5rem}
  }
</style>

<div class="sd-results" id="contributions-top">
  <p class="sd-intro">What can we recover from a measurement? In my work, the answer often depends on a detail that is easy to overlook. The curvature of a wave can reveal a hidden transmitter. The order of a few jumps can change how hard it is to reconstruct a signal.</p>
  <nav class="sd-index" aria-label="Jump to a contribution">
    <a href="#near-field">Super-resolution</a>
    <a href="#bgod">BGOD</a>
    <a href="#tv">Total variation</a>
    <a href="#demixing">Blind demixing</a>
    <a href="#great">GREAT</a>
    <a href="#boundary">Far-field boundary</a>
    <a href="#phase-transition">Recovery thresholds</a>
    <a href="#spectral-efficiency">Channel aging</a>
    <a href="#good-sense">GOOD SENSE</a>
  </nav>
  <section class="sd-topic" id="near-field" aria-labelledby="near-field-heading">
    <div class="sd-kicker">Near-field super-resolution</div>
    <h2 id="near-field-heading">How close is too close?</h2>
    <div class="sd-body">
      <div>
        <p>Two transmitters can lie in almost the same direction from an antenna array. If one is closer, its wavefront bends more across the array. Can that curvature reveal a second source?</p>
        <p>With Gábor Fodor and Mikael Skoglund, I derived a condition for exact recovery that accounts for both direction and distance. It explains how curvature can distinguish sources that angular separation alone would struggle to resolve.</p>
      </div>
      <figure>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two sources lie on the same ray from the array. Their wavefronts bend by different amounts." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M28 36L28 144" stroke="#173551" stroke-width="2" opacity="1" fill="none"/><rect x="24.5" y="32.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="44.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="56.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="68.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="80.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="92.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="104.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="116.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="128.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="140.6" width="7" height="6.8" rx="1.5" fill="#173551"/><path d="M32 90L298 90" stroke="#a8bdcc" stroke-width="1.25" opacity="1" fill="none" stroke-dasharray="4 5"/><path d="M56.8 37A116 116 0 0 0 56.8 143" stroke="#007971" stroke-width="2" opacity="0.85" fill="none"/><path d="M82.4 37A94 94 0 0 0 82.4 143" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M111.3 37A72 72 0 0 0 111.3 143" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M127.5 52A50 50 0 0 0 127.5 128" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M141.5 69A28 28 0 0 0 141.5 111" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M50.0 37A238 238 0 0 0 50.0 143" stroke="#7242ab" stroke-width="2" opacity="0.85" fill="none"/><path d="M72.6 37A216 216 0 0 0 72.6 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M95.4 37A194 194 0 0 0 95.4 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M118.4 37A172 172 0 0 0 118.4 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M141.7 37A150 150 0 0 0 141.7 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M165.5 37A128 128 0 0 0 165.5 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M190.2 37A106 106 0 0 0 190.2 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M216.8 37A84 84 0 0 0 216.8 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M241.6 43A62 62 0 0 0 241.6 137" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M255.5 60A40 40 0 0 0 255.5 120" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><circle cx="160" cy="90" r="11" fill="#007971" opacity=".13"/><circle cx="160" cy="90" r="7" fill="#ffffff"/><circle cx="160" cy="90" r="5" fill="#007971"/><circle cx="282" cy="90" r="11" fill="#7242ab" opacity=".13"/><circle cx="282" cy="90" r="7" fill="#ffffff"/><circle cx="282" cy="90" r="5" fill="#7242ab"/><text x="160" y="23" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#007971">Nearer</text><text x="282" y="23" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Farther</text><text x="28" y="166" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Array</text><text x="193" y="166" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Same direction</text></svg>
        <figcaption>The closer source produces a more strongly curved wavefront.</figcaption>
      </figure>
    </div>
    <details>
      <summary>Mathematical result</summary>
      <p>In the Fresnel model, the phase at sensor <i>n</i> contains a linear term and a quadratic term, <i>ω</i>₁<i>n</i> + <i>ω</i>₂<i>n</i>². The second term carries range information. For continuous angles and ranges on a finite grid, our aperture criterion guarantees exact recovery by total variation minimization in the noiseless model for every admissible support and all nonzero complex amplitudes. As curvature vanishes, the criterion reduces to the familiar Fourier setting.</p>
    </details>
    <div class="sd-source">
      <span>Preprint · 2026</span>
      <div class="sd-links"><a href="https://arxiv.org/abs/2609.31299" aria-label="Preprint — Near-field super-resolution">Preprint</a><a href="https://doi.org/10.5281/zenodo.22944092" aria-label="Code — Near-field super-resolution">Code</a><a href="https://arxiv.org/abs/2604.10234" aria-label="Related SPAWC paper — Near-field super-resolution">Related SPAWC paper</a></div>
    </div>
  </section>
  <section class="sd-topic" id="bgod" aria-labelledby="bgod-heading">
    <div class="sd-kicker">Blind goal-oriented detection · BGOD</div>
    <h2 id="bgod-heading">Do silent devices make detection harder?</h2>
    <div class="sd-body">
      <div>
        <p>Imagine that five smart meters transmit. A million more are registered, but all remain silent. Why should the receiver solve a larger problem to find the same five signals?</p>
        <p>Marios Kountouris and I introduced a detector that looks for the directions of incoming signals. The size of its core optimization problem stays fixed as silent devices join the network.</p>
      </div>
      <figure>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Only two devices in a large population send signals to the receiver." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><circle cx="83" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="89" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="83" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="89" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="83" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="89" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="83" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="108" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="108" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="108" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="127" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="127" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="127" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="146" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="146" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="146" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="165" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="165" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="165" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="184" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="184" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="184" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="203" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="203" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="203" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="222" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="222" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="222" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="241" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="241" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="241" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="260" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="260" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="260" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="279" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="279" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="279" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="298" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="298" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="298" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="135" r="2.4" fill="#a8bdcc"/><path d="M29 84 L178 27 L29 96 Z" stroke="#007971" stroke-width="1" opacity="0.25" fill="none"/><path d="M29 90L178 27" stroke="#007971" stroke-width="1.75" opacity="1" fill="none"/><circle cx="178" cy="27" r="11" fill="#007971" opacity=".13"/><circle cx="178" cy="27" r="7" fill="#ffffff"/><circle cx="178" cy="27" r="5" fill="#007971"/><path d="M29 84 L260 117 L29 96 Z" stroke="#7242ab" stroke-width="1" opacity="0.25" fill="none"/><path d="M29 90L260 117" stroke="#7242ab" stroke-width="1.75" opacity="1" fill="none"/><circle cx="260" cy="117" r="11" fill="#7242ab" opacity=".13"/><circle cx="260" cy="117" r="7" fill="#ffffff"/><circle cx="260" cy="117" r="5" fill="#7242ab"/><path d="M28 36L28 144" stroke="#173551" stroke-width="2" opacity="1" fill="none"/><rect x="24.5" y="32.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="44.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="56.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="68.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="80.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="92.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="104.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="116.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="128.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="140.6" width="7" height="6.8" rx="1.5" fill="#173551"/><text x="26" y="166" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Array</text><circle cx="100" cy="161" r="3" fill="#a8bdcc"/><text x="111" y="166" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#49647a">Silent</text><circle cx="195" cy="161" r="4" fill="#007971"/><circle cx="205" cy="161" r="4" fill="#7242ab"/><text x="216" y="166" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#173551">Active</text></svg>
        <figcaption>Adding silent devices leaves the incoming signals unchanged.</figcaption>
      </figure>
    </div>
    <details>
      <summary>Mathematical result</summary>
      <p>For a fixed antenna array and observation window, BGOD estimates a continuous angular function. Peaks indicate directions of arrival. For stationary devices, the receiver can match them to known, distinguishable directions. The active population and angular crowding still affect detection, and identifying mobile users can require decoding their messages.</p>
    </details>
    <div class="sd-source">
      <span>IEEE Transactions on Signal Processing · 2023</span>
      <div class="sd-links"><a href="https://doi.org/10.1109/TSP.2023.3254140" aria-label="Paper — Blind goal-oriented detection · BGOD">Paper</a><a href="https://arxiv.org/abs/2205.07092" aria-label="Open version — Blind goal-oriented detection · BGOD">Open version</a><a href="/talks/#bgod" aria-label="Slides — Blind goal-oriented detection · BGOD">Slides</a></div>
    </div>
  </section>
  <section class="sd-topic" id="tv" aria-labelledby="tv-heading">
    <div class="sd-kicker">Total variation minimization</div>
    <h2 id="tv-heading">Are equally sparse signals equally easy to recover?</h2>
    <div class="sd-body">
      <div>
        <p>One signal has two broad pulses. Another has two narrow spikes. Both rise twice and fall twice. Does this mean that the same number of measurements will suffice?</p>
        <p>With Farzan Haddadi and Arash Amini, I derived a lower bound on the recovery threshold that accounts for where the jumps occur and which way they go. A rise immediately followed by a fall can make recovery harder.</p>
      </div>
      <figure>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="A signal with two broad pulses and a signal with two narrow pulses both have four jumps." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="160" y="26" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#007971">Separated jumps</text><path d="M24 73L296 73" stroke="#a8bdcc" stroke-width="1" opacity="0.64" fill="none"/><path d="M24 64H75V44H124V64H192V44H245V64H296" stroke="#007971" stroke-width="3" opacity="1" fill="none"/><text x="160" y="103" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Adjacent jumps</text><path d="M24 150L296 150" stroke="#a8bdcc" stroke-width="1" opacity="0.64" fill="none"/><path d="M24 141H139V121H150V141H161V121H172V141H296" stroke="#7242ab" stroke-width="3" opacity="1" fill="none"/></svg>
        <figcaption>Both signals have four jumps. In the lower trace, each rise is immediately followed by a fall.</figcaption>
      </figure>
    </div>
    <details>
      <summary>Mathematical result</summary>
      <p>For one-dimensional signals, total variation is the sum of the absolute differences between successive samples. Under random measurements with a uniformly distributed null space, our bound distinguishes adjacent differences of equal and opposite signs, isolated jumps and jumps at the ends. Our numerical comparisons showed a particularly strong effect from adjacent jumps of opposite signs.</p>
    </details>
    <div class="sd-source">
      <span>IEEE Transactions on Information Theory · 2020</span>
      <div class="sd-links"><a href="https://doi.org/10.1109/TIT.2019.2940673" aria-label="Paper — Total variation minimization">Paper</a><a href="https://arxiv.org/abs/1909.03392" aria-label="Open version — Total variation minimization">Open version</a></div>
    </div>
  </section>
  <section class="sd-topic" id="demixing" aria-labelledby="demixing-heading">
    <div class="sd-kicker">Blind message recovery</div>
    <h2 id="demixing-heading">Can one recording reveal several messages and their echoes?</h2>
    <div class="sd-body">
      <div>
        <p>Several devices transmit at once. Each message reaches the receiver along multiple paths, so the recording mixes the original transmissions with delayed copies. Even the delays are unknown.</p>
        <p>My collaborators and I developed a convex method that separates the messages and estimates their path delays jointly. The delays can fall anywhere between samples.</p>
      </div>
      <figure>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two encoded signals overlap in one recording and separate into two distinct messages." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="73" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">One mixture</text><text x="243" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Two messages</text><path d="M14 90L133 90" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/><path d="M15.0 90.0 16.4 89.9 17.9 89.5 19.4 88.9 20.8 88.1 22.2 87.2 23.7 86.4 25.1 85.8 26.6 85.4 28.1 85.4 29.5 85.5 30.9 85.7 32.4 85.7 33.9 85.4 35.3 84.8 36.8 83.7 38.2 82.5 39.6 81.4 41.1 80.8 42.5 81.1 44.0 82.6 45.5 85.5 46.9 89.8 48.4 95.2 49.8 101.1 51.2 106.9 52.7 111.7 54.1 115.0 55.6 116.2 57.0 115.1 58.5 111.9 60.0 107.1 61.4 101.3 62.9 95.5 64.3 90.5 65.8 87.0 67.2 85.5 68.7 85.9 70.1 88.1 71.5 91.2 73.0 94.6 74.5 97.2 75.9 98.4 77.3 97.5 78.8 94.5 80.2 89.6 81.7 83.4 83.2 76.7 84.6 70.4 86.0 65.5 87.5 62.5 89.0 62.0 90.4 63.8 91.8 67.7 93.3 73.0 94.8 79.0 96.2 84.9 97.7 90.0 99.1 93.9 100.5 96.4 102.0 97.4 103.5 97.3 104.9 96.5 106.3 95.3 107.8 94.3 109.2 93.6 110.7 93.5 112.2 93.7 113.6 94.3 115.0 95.0 116.5 95.5 118.0 95.7 119.4 95.4 120.8 94.9 122.3 94.0 123.8 92.9 125.2 91.9 126.7 91.1 128.1 90.5 129.6 90.1 131.0 90.0" stroke="#173551" stroke-width="2.1" opacity="1" fill="none"/><path d="M141 90L177 61" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M175.0 66.5L177 61L171.2 61.8" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M188 61L300 61" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/><path d="M189.0 61.0 190.4 60.9 191.8 60.5 193.1 59.9 194.5 59.2 195.9 58.3 197.2 57.3 198.6 56.2 200.0 55.2 201.4 54.2 202.8 53.4 204.1 52.8 205.5 52.5 206.9 52.4 208.2 52.6 209.6 53.2 211.0 54.2 212.4 55.4 213.8 57.0 215.1 58.9 216.5 61.0 217.9 63.3 219.2 65.7 220.6 68.1 222.0 70.4 223.4 72.6 224.8 74.7 226.1 76.4 227.5 77.8 228.9 78.8 230.2 79.3 231.6 79.3 233.0 78.9 234.4 78.0 235.8 76.6 237.1 74.7 238.5 72.5 239.9 69.9 241.2 67.1 242.6 64.1 244.0 61.0 245.4 57.9 246.8 54.9 248.1 52.1 249.5 49.5 250.9 47.3 252.2 45.4 253.6 44.0 255.0 43.1 256.4 42.7 257.8 42.7 259.1 43.2 260.5 44.2 261.9 45.6 263.2 47.3 264.6 49.4 266.0 51.6 267.4 53.9 268.8 56.3 270.1 58.7 271.5 61.0 272.9 63.1 274.2 65.0 275.6 66.6 277.0 67.8 278.4 68.8 279.8 69.4 281.1 69.6 282.5 69.5 283.9 69.2 285.2 68.6 286.6 67.8 288.0 66.8 289.4 65.8 290.8 64.7 292.1 63.7 293.5 62.8 294.9 62.1 296.2 61.5 297.6 61.1 299.0 61.0" stroke="#007971" stroke-width="2.25" opacity="1" fill="none"/><path d="M141 90L177 119" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><path d="M171.2 118.2L177 119L175.0 113.5" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><path d="M188 119L300 119" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/><path d="M189.0 119.0 190.4 119.0 191.8 118.9 193.1 118.8 194.5 118.6 195.9 118.5 197.2 118.5 198.6 118.9 200.0 119.5 201.4 120.4 202.8 121.3 204.1 122.1 205.5 122.5 206.9 122.3 208.2 121.3 209.6 119.5 211.0 117.2 212.4 114.6 213.8 112.3 215.1 110.7 216.5 110.4 217.9 111.5 219.2 114.1 220.6 118.0 222.0 122.5 223.4 126.9 224.8 130.6 226.1 132.6 227.5 132.7 228.9 130.4 230.2 126.2 231.6 120.5 233.0 114.2 234.4 108.4 235.8 103.9 237.1 101.8 238.5 102.2 239.9 105.3 241.2 110.7 242.6 117.3 244.0 124.3 245.4 130.5 246.8 134.8 248.1 136.7 249.5 135.8 250.9 132.3 252.2 126.9 253.6 120.5 255.0 114.2 256.4 108.9 257.8 105.4 259.1 104.2 260.5 105.3 261.9 108.5 263.2 112.9 264.6 117.8 266.0 122.5 267.4 126.1 268.8 128.2 270.1 128.7 271.5 127.6 272.9 125.4 274.2 122.5 275.6 119.6 277.0 117.2 278.4 115.5 279.8 114.7 281.1 114.7 282.5 115.5 283.9 116.6 285.2 117.8 286.6 118.8 288.0 119.5 289.4 119.8 290.8 119.9 292.1 119.7 293.5 119.4 294.9 119.2 296.2 119.1 297.6 119.0 299.0 119.0" stroke="#7242ab" stroke-width="2.25" opacity="1" fill="none"/><text x="160" y="164" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#49647a">Unknown path delays</text></svg>
        <figcaption>Several delayed copies of each transmission can reach the same receiver.</figcaption>
      </figure>
    </div>
    <details>
      <summary>Mathematical result</summary>
      <p>We model each channel as a sparse collection of delayed impulses and use independent random linear encoders. With sufficient separation between delays within each channel and the other assumptions in our theorem, we give a sufficient sample count for recovery up to the inherent scaling ambiguity. The leading dependence adds each user’s number of paths times their message length, with additional logarithmic factors.</p>
    </details>
    <div class="sd-source">
      <span>IEEE Transactions on Information Theory · 2025</span>
      <div class="sd-links"><a href="https://doi.org/10.1109/TIT.2025.3566885" aria-label="Paper — Blind message recovery">Paper</a><a href="https://arxiv.org/abs/2406.17393" aria-label="Open version — Blind message recovery">Open version</a><a href="/talks/#offgrid-demixing" aria-label="Slides — Blind message recovery">Slides</a></div>
    </div>
  </section>
  <section class="sd-topic" id="great" aria-labelledby="great-heading">
    <div class="sd-kicker">Geometry-guided reuse · GREAT</div>
    <h2 id="great-heading">Which devices can share a waveform?</h2>
    <div class="sd-body">
      <div>
        <p>Two sensors send alarms at the same time. The receiver decodes both messages, but can it tell which sensor sent which alarm?</p>
        <p>I developed GREAT to reserve distinct waveform classes for devices that an array might confuse. Devices in sufficiently different directions can reuse a class, leaving more resources for the messages themselves.</p>
      </div>
      <figure>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="The two devices seen in similar directions use different waveform classes. The third reuses class A." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M28 36L28 144" stroke="#173551" stroke-width="2" opacity="1" fill="none"/><rect x="24.5" y="32.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="44.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="56.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="68.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="80.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="92.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="104.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="116.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="128.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="140.6" width="7" height="6.8" rx="1.5" fill="#173551"/><path d="M28 89L232 42" stroke="#007971" stroke-width="2" opacity="1" fill="none"/><path d="M28 90L237 67" stroke="#7242ab" stroke-width="2" opacity="1" fill="none"/><path d="M28 90L204 139" stroke="#007971" stroke-width="2" opacity="1" fill="none"/><circle cx="232" cy="42" r="11" fill="#007971" opacity=".13"/><circle cx="232" cy="42" r="7" fill="#ffffff"/><circle cx="232" cy="42" r="5" fill="#007971"/><text x="250" y="46" font-family="system-ui,sans-serif" text-anchor="start" font-size="12" font-weight="550" fill="#007971">Class A</text><circle cx="237" cy="67" r="11" fill="#7242ab" opacity=".13"/><circle cx="237" cy="67" r="7" fill="#ffffff"/><circle cx="237" cy="67" r="5" fill="#7242ab"/><text x="255" y="71" font-family="system-ui,sans-serif" text-anchor="start" font-size="12" font-weight="550" fill="#7242ab">Class B</text><circle cx="204" cy="139" r="11" fill="#007971" opacity=".13"/><circle cx="204" cy="139" r="7" fill="#ffffff"/><circle cx="204" cy="139" r="5" fill="#007971"/><text x="222" y="143" font-family="system-ui,sans-serif" text-anchor="start" font-size="12" font-weight="550" fill="#007971">Class A</text><path d="M94.4 74A31 31 0 0 0 94.4 106" stroke="#49647a" stroke-width="1.6" opacity="0" fill="none"/><text x="28" y="165" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Array</text></svg>
        <figcaption>The two green devices can share a waveform class. The close pair receive different classes.</figcaption>
      </figure>
    </div>
    <details>
      <summary>Mathematical result</summary>
      <p>In a guarded single-path model, fractional delays preserve the orthogonal waveform subspaces. This lets the receiver separate classes and estimate directions before it estimates arrival times. I also identify conditions under which different arrival times can restore angular identifiability when devices send identical messages.</p>
    </details>
    <div class="sd-source">
      <span>Single-author preprint · December 2026</span>
      <div class="sd-links"><a href="/assets/pdf/GREAT_Daei_v1.pdf" aria-label="Preprint PDF — Geometry-guided reuse · GREAT">Preprint PDF</a></div>
    </div>
  </section>
  <section class="sd-topic" id="boundary" aria-labelledby="boundary-heading">
    <div class="sd-kicker">Near-field and far-field boundaries</div>
    <h2 id="boundary-heading">Where does the far field begin?</h2>
    <div class="sd-body">
      <div>
        <p>An engineer wants to replace a curved wavefront with a plane wave. How far away must the transmitter be before that simplification is accurate enough?</p>
        <p>With Gábor Fodor and Mikael Skoglund, I derived transition distances for three measures of error. The same array can have different boundaries depending on whether the application needs accurate channel estimates or a particular communication rate.</p>
      </div>
      <figure>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Curved and planar wavefronts illustrate the approximation used in the far field." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="79" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#007971">Curved wave</text><text x="241" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Plane wave</text><path d="M160 30L160 146" stroke="#a8bdcc" stroke-width="1" opacity="0.6" fill="none"/><path d="M116.8 56A44 44 0 0 0 116.8 120" stroke="#007971" stroke-width="1.9" opacity="0.85" fill="none"/><path d="M201 38L201 138" stroke="#7242ab" stroke-width="1.9" opacity="0.85" fill="none"/><path d="M98.3 48A63 63 0 0 0 98.3 128" stroke="#007971" stroke-width="1.9" opacity="0.85" fill="none"/><path d="M221 38L221 138" stroke="#7242ab" stroke-width="1.9" opacity="0.85" fill="none"/><path d="M80.5 40A82 82 0 0 0 80.5 136" stroke="#007971" stroke-width="1.9" opacity="0.85" fill="none"/><path d="M241 38L241 138" stroke="#7242ab" stroke-width="1.9" opacity="0.85" fill="none"/><path d="M59.2 38A101 101 0 0 0 59.2 138" stroke="#007971" stroke-width="1.9" opacity="0.85" fill="none"/><path d="M261 38L261 138" stroke="#7242ab" stroke-width="1.9" opacity="0.85" fill="none"/><path d="M37.9 38A120 120 0 0 0 37.9 138" stroke="#007971" stroke-width="1.9" opacity="0.85" fill="none"/><path d="M281 38L281 138" stroke="#7242ab" stroke-width="1.9" opacity="0.85" fill="none"/><circle cx="142" cy="88" r="11" fill="#007971" opacity=".13"/><circle cx="142" cy="88" r="7" fill="#ffffff"/><circle cx="142" cy="88" r="5" fill="#007971"/><text x="160" y="165" font-family="system-ui,sans-serif" text-anchor="middle" font-size="12" font-weight="550" fill="#173551">How much error is acceptable?</text></svg>
        <figcaption>A plane wave neglects curvature. The tolerable error depends on the task.</figcaption>
      </figure>
    </div>
    <details>
      <summary>Mathematical result</summary>
      <p>For a chosen error measure and tolerance ε, we seek the smallest distance beyond which the error remains below ε at every greater range. We evaluate worst-case element mismatch, normalized mean-square error and spectral efficiency loss. In some numerical examples the resulting distance exceeds ten times the classical Rayleigh distance.</p>
    </details>
    <div class="sd-source">
      <span>IEEE GLOBECOM · 2025</span>
      <div class="sd-links"><a href="https://doi.org/10.1109/GLOBECOM59602.2025.11431789" aria-label="Paper — Near-field and far-field boundaries">Paper</a><a href="https://arxiv.org/abs/2505.07743" aria-label="Open version — Near-field and far-field boundaries">Open version</a><a href="/near-field-animations/" aria-label="Animations — Near-field and far-field boundaries">Animations</a><a href="/talks/#globecom-2025" aria-label="Slides — Near-field and far-field boundaries">Slides</a></div>
    </div>
  </section>
  <section class="sd-topic" id="phase-transition" aria-labelledby="phase-transition-heading">
    <div class="sd-kicker">Compressed sensing</div>
    <h2 id="phase-transition-heading">How accurate is a predicted recovery threshold?</h2>
    <div class="sd-body">
      <div>
        <p>As we add measurements, the probability of reconstructing a signal can rise sharply from near zero to near one. The quantity that predicts this transition is often too difficult to calculate directly.</p>
        <p>With Farzan Haddadi, Arash Amini and Martin Lotz, I bounded the error in a widely used approximation. The bound gives useful information even in cases where a signal has more analysis coefficients than samples.</p>
      </div>
      <figure>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="A schematic recovery probability curve, with the transition and its upper estimate marked on the horizontal axis." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M25 136L300 136" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><path d="M295.0 139.0L300 136L295.0 133.0" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><text x="163" y="165" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#49647a">Number of measurements</text><path d="M28 128C125 128 128 124 146 84S152 38 290 38" stroke="#007971" stroke-width="2.8" opacity="1" fill="none"/><path d="M146 85L146 136" stroke="#007971" stroke-width="1.7" opacity="1" fill="none" stroke-dasharray="3 4"/><path d="M202 40L202 136" stroke="#7242ab" stroke-width="1.7" opacity="1" fill="none" stroke-dasharray="3 4"/><path d="M174 100L148 100" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><path d="M153.0 97.0L148 100L153.0 103.0" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><path d="M174 100L200 100" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><path d="M195.0 103.0L200 100L195.0 97.0" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><text x="174" y="90" font-family="system-ui,sans-serif" text-anchor="middle" font-size="12" font-weight="550" fill="#173551">Gap</text><text x="90" y="60" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#007971">Threshold</text><path d="M124 64L146 85" stroke="#007971" stroke-width="1.3" opacity="1" fill="none"/><circle cx="146" cy="85" r="11" fill="#007971" opacity=".13"/><circle cx="146" cy="85" r="7" fill="#ffffff"/><circle cx="146" cy="85" r="5" fill="#007971"/><text x="239" y="22" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Upper bound</text><circle cx="202" cy="40" r="11" fill="#7242ab" opacity=".13"/><circle cx="202" cy="40" r="7" fill="#ffffff"/><circle cx="202" cy="40" r="5" fill="#7242ab"/></svg>
        <figcaption>The gap measures how far the estimate can lie above the predicted transition. Schematic.</figcaption>
      </figure>
    </div>
    <details>
      <summary>Mathematical result</summary>
      <p>For Gaussian measurements, the statistical dimension δ of the descent cone predicts the location of the transition. A common estimate U replaces the expected minimum over scales by the minimum of an expectation. We bounded the nonnegative gap U − δ and studied when the normalized error decreases for analysis operators with redundant rows.</p>
    </details>
    <div class="sd-source">
      <span>IEEE Transactions on Information Theory · 2019</span>
      <div class="sd-links"><a href="https://doi.org/10.1109/TIT.2019.2920640" aria-label="Paper — Compressed sensing">Paper</a><a href="https://arxiv.org/abs/1806.10583" aria-label="Open version — Compressed sensing">Open version</a></div>
    </div>
  </section>
  <section class="sd-topic" id="spectral-efficiency" aria-labelledby="spectral-efficiency-heading">
    <div class="sd-kicker">Massive MIMO · Channel aging</div>
    <h2 id="spectral-efficiency-heading">Can two links with the same average signal quality deliver different rates?</h2>
    <div class="sd-body">
      <div>
        <p>One wireless link stays steady. Another alternates between excellent and poor reception. Their average signal quality is identical, yet the second link can carry less data.</p>
        <p>With Gábor Fodor and Mikael Skoglund, I derived a way to estimate this loss for time-varying antenna channels. Our analysis accounts for how much signal quality fluctuates as the channel estimate ages.</p>
      </div>
      <figure>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="A steady channel and a fluctuating channel with the same mean signal-to-interference-plus-noise ratio." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="160" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Same average signal quality</text><path d="M26 122L292 122" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/><path d="M26 82L292 82" stroke="#007971" stroke-width="2" opacity="1" fill="none" stroke-dasharray="5 4"/><path d="M26 112H59V52H92V112H125V52H158V112H191V52H224V112H257V52H290" stroke="#7242ab" stroke-width="2.5" opacity="1" fill="none"/><path d="M38 150L60 150" stroke="#007971" stroke-width="2" opacity="1" fill="none" stroke-dasharray="5 4"/><text x="68" y="155" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#007971">Steady</text><path d="M162 150L184 150" stroke="#7242ab" stroke-width="2.5" opacity="1" fill="none"/><text x="192" y="155" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#7242ab">Fluctuating</text></svg>
        <figcaption>Fluctuations can lower the average rate even when the average signal quality stays the same.</figcaption>
      </figure>
    </div>
    <details>
      <summary>Mathematical result</summary>
      <p>Let γ denote the signal-to-interference-plus-noise ratio (SINR). We derived large-system expressions for its typical value μ and variance <i>v</i>. A second-order approximation to the average spectral efficiency is log₂(1 + μ) − <i>v</i> / [2 ln(2)(1 + μ)²] bits/s/Hz. The variance term quantifies the correction to the rate predicted from the mean alone.</p>
    </details>
    <div class="sd-source">
      <span>IEEE Transactions on Wireless Communications · 2026</span>
      <div class="sd-links"><a href="https://doi.org/10.1109/TWC.2025.3637076" aria-label="Paper — Massive MIMO · Channel aging">Paper</a><a href="https://arxiv.org/abs/2405.07882" aria-label="Open version — Massive MIMO · Channel aging">Open version</a></div>
    </div>
  </section>
  <section class="sd-topic" id="good-sense" aria-labelledby="good-sense-heading">
    <div class="sd-kicker">Integrated sensing and communication · GOOD SENSE</div>
    <h2 id="good-sense-heading">Can a receiver read a message and sense the room?</h2>
    <div class="sd-body">
      <div>
        <p>A wireless signal reaches a receiver directly and by reflection. The direct signal carries data. Its echoes can also reveal objects in the room.</p>
        <p>In GOOD SENSE, I proposed using those same observations to detect active devices and sense nearby objects. The design goal is to preserve sensing performance as more devices register but remain silent.</p>
      </div>
      <figure>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="A receiver sees a direct transmission and a reflection from a nearby object." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M28 36L28 144" stroke="#173551" stroke-width="2" opacity="1" fill="none"/><rect x="24.5" y="32.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="44.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="56.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="68.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="80.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="92.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="104.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="116.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="128.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="140.6" width="7" height="6.8" rx="1.5" fill="#173551"/><text x="28" y="165" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Array</text><circle cx="86" cy="40" r="3.8" fill="#a8bdcc"/><circle cx="96" cy="124" r="3.8" fill="#a8bdcc"/><circle cx="165" cy="92" r="3.8" fill="#a8bdcc"/><circle cx="190" cy="150" r="3.8" fill="#a8bdcc"/><circle cx="224" cy="45" r="3.8" fill="#a8bdcc"/><circle cx="272" cy="100" r="3.8" fill="#a8bdcc"/><circle cx="274" cy="26" r="3.8" fill="#a8bdcc"/><circle cx="289" cy="142" r="3.8" fill="#a8bdcc"/><circle cx="142" cy="54" r="3.8" fill="#a8bdcc"/><path d="M242 132L34 91" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M39.5 89.0L34 91L38.3 94.9" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M242 132L179 45" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><path d="M184.4 47.3L179 45L179.5 50.8" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><path d="M179 45L34 86" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><path d="M38.0 81.8L34 86L39.6 87.5" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><circle cx="242" cy="132" r="11" fill="#007971" opacity=".13"/><circle cx="242" cy="132" r="7" fill="#ffffff"/><circle cx="242" cy="132" r="5" fill="#007971"/><path d="M179 35l10 10-10 10-10-10z" fill="#7242ab"/><text x="173" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Object</text><text x="244" y="161" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#007971">Transmitter</text><text x="116" y="136" font-family="system-ui,sans-serif" text-anchor="middle" font-size="12" font-weight="550" fill="#007971">Direct path</text></svg>
        <figcaption>One transmission can yield both a message and information about the surroundings.</figcaption>
      </figure>
    </div>
    <details>
      <summary>How to test the proposal</summary>
      <p>The proposed receiver would extract the spatial information needed for each task. A test of the idea would hold the active devices, objects and observation time fixed, vary the number of silent devices, and measure how reliably the receiver detects both the transmitters and the objects.</p>
    </details>
    <div class="sd-source">
      <span>IEEE GLOBECOM · 2025 · Best Proposal for Industry Research Collaboration</span>
      <div class="sd-links"><a href="/assets/pdf/GOOD_SENSE_GLOBECOM_2025.pdf" aria-label="Proposal slides — Integrated sensing and communication · GOOD SENSE">Proposal slides</a><a href="/talks/#good-sense" aria-label="Award and talk — Integrated sensing and communication · GOOD SENSE">Award and talk</a></div>
    </div>
  </section>
  <div class="sd-bottom">
    <a href="/projects/">Research directions →</a>
    <a href="/publications/">All publications →</a>
    <a href="#contributions-top">Back to top ↑</a>
  </div>
</div>
