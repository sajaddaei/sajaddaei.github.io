---
layout: about
title: about
permalink: /
subtitle: Permanent Researcher at KTH Royal Institute of Technology | Senior Member, IEEE
profile:
  align: right
  image: sajaddaei_image.jpeg
  image_circular: false
social: true
selected_papers: true
announcements:
  enabled: false

latest_posts:
  enabled: false
---

I am a permanent researcher at KTH Royal Institute of Technology in Stockholm, a faculty member of [Digital Futures](https://www.digitalfutures.kth.se/) and a Senior Member of IEEE.

I study the mathematical limits of signal recovery. How close can two sources be before an array can no longer resolve them? Can a receiver find one active device among a billion without searching the entire network?

I use [wavefront curvature](/contributions/#near-field) to distinguish sources that are nearly aligned and [arrival directions](/contributions/#bgod) to detect transmissions without adding a variable for every silent device. In massive MIMO, I derived a [second-order deterministic equivalent for an ergodic capacity bound](/contributions/#spectral-efficiency) using both the mean and variance of SINR.

I serve as KTH Co-Principal Investigator and
institutional coordinator of two Horizon Europe projects,
[MULTIPLY-6G](https://multiply-6g.eu/) and
[QUEST-6G](https://quest6g.eu/), and lead Work Package 4
of QUEST-6G.

Before joining KTH in 2022, I was a postdoctoral researcher at EURECOM, France. I received my Ph.D. in Telecommunications Engineering from Iran University of Science and Technology in 2020.

<style>
  .sd-featured {clear: both; margin: 2rem 0 2.2rem; color: var(--global-text-color)}
  .sd-featured .sd-line {display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .45rem .8rem; margin-bottom: .95rem}
  .sd-featured .sd-line h2 {margin: 0; padding: 0}
  .sd-featured .sd-more {font-size: .96rem; font-weight: 500}
  .sd-featured .sd-four {display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 1.15rem}
  .sd-featured .sd-four a {display: block; color: inherit; line-height: 1.32; text-decoration: none; font-size: 1.01rem; font-weight: 500}
  .sd-featured .sd-four a:hover, .sd-featured .sd-four a:focus-visible {color: var(--global-theme-color); text-decoration: underline; text-underline-offset: .2em}
  .sd-featured .sd-four svg {border-radius: 10px; background: #eff5f8; padding: .3rem; box-sizing: border-box; margin-bottom: .75rem}
  .sd-featured .sd-four span {display: block; color: var(--global-theme-color); font-weight: 600; margin-bottom: .34rem; font-size: .74rem; letter-spacing: .07em; text-transform: uppercase}
  @media(max-width: 880px) {.sd-featured .sd-four {grid-template-columns: repeat(2,minmax(0,1fr))}}
  @media(max-width: 590px) {
    .sd-featured .sd-four {grid-template-columns: 1fr; gap: 1rem}
    .sd-featured .sd-four a {display: grid; grid-template-columns: 29% 1fr; gap: .12rem .95rem; align-items: center}
    .sd-featured .sd-four svg {grid-row: 1 / 3; margin: 0; padding: .2rem}
    .sd-featured .sd-four span {align-self: end; margin: 0}
    .sd-featured .sd-four b {align-self: start}
  }
  .sd-featured .sd-four b {font-weight: 500}
</style>
<section class="sd-featured" aria-labelledby="selected-contributions">
  <div class="sd-line">
    <h2 id="selected-contributions">Selected contributions</h2>
    <a class="sd-more" href="/contributions/">Explore all 23 contributions →</a>
  </div>
  <div class="sd-four">
    <a href="/contributions/#spectral-efficiency"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 12 320 156" aria-hidden="true" width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M26 122L292 122" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/><path d="M26 82L292 82" stroke="#007971" stroke-width="2" opacity="1" fill="none" stroke-dasharray="5 4"/><path d="M26 112H59V52H92V112H125V52H158V112H191V52H224V112H257V52H290" stroke="#7242ab" stroke-width="2.5" opacity="1" fill="none"/><path d="M38 150L60 150" stroke="#007971" stroke-width="2" opacity="1" fill="none" stroke-dasharray="5 4"/><path d="M162 150L184 150" stroke="#7242ab" stroke-width="2.5" opacity="1" fill="none"/></svg><span>Massive MIMO</span><b>How SINR fluctuations reduce the achievable rate</b></a>
    <a href="/contributions/#near-field"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 12 320 156" aria-hidden="true" width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M28 36L28 144" stroke="#173551" stroke-width="2" opacity="1" fill="none"/><rect x="24.5" y="32.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="44.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="56.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="68.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="80.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="92.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="104.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="116.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="128.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="140.6" width="7" height="6.8" rx="1.5" fill="#173551"/><path d="M32 90L298 90" stroke="#a8bdcc" stroke-width="1.25" opacity="1" fill="none" stroke-dasharray="4 5"/><path d="M56.8 37A116 116 0 0 0 56.8 143" stroke="#007971" stroke-width="2" opacity="0.85" fill="none"/><path d="M82.4 37A94 94 0 0 0 82.4 143" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M111.3 37A72 72 0 0 0 111.3 143" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M127.5 52A50 50 0 0 0 127.5 128" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M141.5 69A28 28 0 0 0 141.5 111" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M50.0 37A238 238 0 0 0 50.0 143" stroke="#7242ab" stroke-width="2" opacity="0.85" fill="none"/><path d="M72.6 37A216 216 0 0 0 72.6 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M95.4 37A194 194 0 0 0 95.4 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M118.4 37A172 172 0 0 0 118.4 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M141.7 37A150 150 0 0 0 141.7 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M165.5 37A128 128 0 0 0 165.5 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M190.2 37A106 106 0 0 0 190.2 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M216.8 37A84 84 0 0 0 216.8 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M241.6 43A62 62 0 0 0 241.6 137" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M255.5 60A40 40 0 0 0 255.5 120" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><circle cx="160" cy="90" r="11" fill="#007971" opacity=".13"/><circle cx="160" cy="90" r="7" fill="#ffffff"/><circle cx="160" cy="90" r="5" fill="#007971"/><circle cx="282" cy="90" r="11" fill="#7242ab" opacity=".13"/><circle cx="282" cy="90" r="7" fill="#ffffff"/><circle cx="282" cy="90" r="5" fill="#7242ab"/></svg><span>Super-resolution</span><b>Resolving sources in nearly the same direction</b></a>
    <a href="/contributions/#bgod"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 12 320 156" aria-hidden="true" width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><circle cx="83" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="89" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="83" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="89" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="83" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="89" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="83" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="108" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="108" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="108" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="127" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="127" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="127" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="146" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="146" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="146" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="165" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="165" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="165" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="184" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="184" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="184" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="203" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="203" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="203" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="222" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="222" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="222" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="241" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="241" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="241" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="260" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="260" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="260" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="279" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="279" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="279" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="298" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="298" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="298" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="135" r="2.4" fill="#a8bdcc"/><path d="M29 84 L178 27 L29 96 Z" stroke="#007971" stroke-width="1" opacity="0.25" fill="none"/><path d="M29 90L178 27" stroke="#007971" stroke-width="1.75" opacity="1" fill="none"/><circle cx="178" cy="27" r="11" fill="#007971" opacity=".13"/><circle cx="178" cy="27" r="7" fill="#ffffff"/><circle cx="178" cy="27" r="5" fill="#007971"/><path d="M29 84 L260 117 L29 96 Z" stroke="#7242ab" stroke-width="1" opacity="0.25" fill="none"/><path d="M29 90L260 117" stroke="#7242ab" stroke-width="1.75" opacity="1" fill="none"/><circle cx="260" cy="117" r="11" fill="#7242ab" opacity=".13"/><circle cx="260" cy="117" r="7" fill="#ffffff"/><circle cx="260" cy="117" r="5" fill="#7242ab"/><path d="M28 36L28 144" stroke="#173551" stroke-width="2" opacity="1" fill="none"/><rect x="24.5" y="32.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="44.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="56.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="68.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="80.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="92.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="104.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="116.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="128.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="140.6" width="7" height="6.8" rx="1.5" fill="#173551"/><circle cx="100" cy="161" r="3" fill="#a8bdcc"/><circle cx="195" cy="161" r="4" fill="#007971"/><circle cx="205" cy="161" r="4" fill="#7242ab"/></svg><span>Massive access</span><b>Why silent devices add no detection variables</b></a>
    <a href="/contributions/#tv"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 12 320 156" aria-hidden="true" width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M20 74h42v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15H300" stroke="#007971" stroke-width="2.4" opacity="1" fill="none"/><path d="M20 157h42v-27h15v27h15v-27h15v27h15v-27h15v27h15v-27h15v27h15v-27h15v27h15H300" stroke="#7242ab" stroke-width="2.4" opacity="1" fill="none"/></svg><span>Compressed sensing</span><b>How changing the signs of ten jumps triples a lower bound</b></a>
  </div>
</section>

## Research Interests

- [Massive MIMO, channel dynamics and wireless capacity](/contributions/#rates)
- [Super-resolution, continuous-domain estimation and near-field sensing](/contributions/#resolution)
- [Massive random access and blind inference](/contributions/#access)
- [Mathematical signal processing, compressed sensing and inverse problems](/contributions/#recovery)
- [Information theory](/contributions/#information)
- [Privacy](/contributions/#privacy)
- [Quantum signal processing](/contributions/#quantum)
- Optimization and mathematical foundations of artificial intelligence

## Research Projects

- [MULTIPLY-6G](https://multiply-6g.eu/) — KTH Co-Principal Investigator and institutional coordinator.
- [QUEST-6G](https://quest6g.eu/) — KTH Co-Principal Investigator, institutional coordinator, and Work Package 4 Leader.

## Selected Honours and Distinctions

- IEEE Senior Member, 2026
- **IEEE SPAWC 2026 Best Paper Award** for [Living Off the Grid: Continuous Range-Angle Super-Resolution for Near-Field XL-MIMO](https://arxiv.org/abs/2604.10234).
- IEEE GLOBECOM 2025 Best Proposal for Industry Research Collaboration
- IEEE Iran Section Outstanding Ph.D. Thesis Award, 2020
- Third Place, First Round of the Iranian National Student Scientific Olympiad in Electrical Engineering, 2011
- First Rank among 68 Electrical Engineering students, University of Guilan, 2011

## Academic Service and Leadership

- TPC Track Chair, Signal Processing for Wireless Communications, [IEEE VTC2027-Fall](https://events.vtsociety.org/vtc2027-fall/), Osaka, Japan.
- Work Package 4 Leader, [QUEST-6G](https://quest6g.eu/).
- KTH Co-Principal Investigator and institutional coordinator of [QUEST-6G](https://quest6g.eu/) and [MULTIPLY-6G](https://multiply-6g.eu/).

<style>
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

## Talks and Presentations

Selected conference presentations, workshop talks
and research seminars, including the award-winning
GOOD SENSE proposal at IEEE GLOBECOM 2025.

[Explore talks and presentation slides](/talks/)

<script defer src="/assets/paper-citations.js"></script>
