---
layout: page
title: Research Contributions
permalink: /contributions/
nav: true
nav_order: 1
description: Selected original results, theoretical guarantees, algorithms and research proposals, with supporting publications.
---

<style>
.sc-portfolio {
  --sc-ink: var(--global-text-color,#202a3b);
  --sc-rule: var(--global-divider-color,#d2dee4);
  --sc-link: var(--global-theme-color,#952290);
  --sc-accent: #006e67;
  --sc-faint: #edf6f6;
  --sc-soft: #f3f5f8;
  --sc-purple: #71409c;
  --sc-muted: #4a5b6d;
  color: var(--sc-ink);
  line-height: 1.57;
  scroll-margin-top: 9rem;
}
html[data-theme="dark"] .sc-portfolio {
  --sc-accent:#7dded1;
  --sc-faint:#142f32;
  --sc-soft:#222c36;
  --sc-muted:#bdcbd5;
  --sc-purple:#c5a6fd;
}
.sc-portfolio * {box-sizing:border-box}
.sc-portfolio a {color:var(--sc-link);font-weight:500;text-underline-offset:.2em}
.sc-portfolio :is(a,summary):hover {text-decoration:underline}
.sc-portfolio :is(a,summary,input):focus-visible {outline:2px solid currentColor;outline-offset:3px}
.sc-portfolio .sc-index {display:flex;flex-wrap:wrap;gap:.45rem 1.25rem;padding:0 0 1.1rem;font-size:.95rem;line-height:1.55}
.sc-portfolio .sc-intro {max-width:70ch;font-size:1.16rem;line-height:1.56;margin:0 0 1.25rem}
.sc-portfolio .sc-group,.sc-portfolio .sd-topic,.sc-portfolio .sc-test {scroll-margin-top:5rem}
.sc-portfolio .sc-group {margin-top:2.4rem}
.sc-portfolio .sc-group:first-of-type {margin-top:.75rem}
.sc-portfolio .sc-group h2 {border:0;border-top:2px solid var(--sc-ink);padding:.9rem 0 0;letter-spacing:-.025em;font-size:clamp(1.65rem,3.8vw,2.1rem);line-height:1.21;font-weight:500;margin:0 0 .45rem;color:inherit;text-wrap:balance}
.sc-portfolio .sc-no {font-size:.92rem;font-weight:500;color:var(--sc-accent);margin-right:.65rem;vertical-align:.28em;font-variant-numeric:tabular-nums}
.sc-portfolio .sd-topic {padding:1.7rem 0 1.55rem;min-width:0;border-top:1px solid var(--sc-rule)}
.sc-portfolio .sc-group > .sd-topic:first-of-type {border-top:0;padding-top:1.15rem}
.sc-portfolio .sc-tag {color:var(--sc-accent);font-size:.77rem;line-height:1.45;font-weight:650;letter-spacing:.075em;text-transform:uppercase;margin-bottom:.5rem}
.sc-portfolio .sd-topic h3 {font-size:clamp(1.35rem,3.35vw,1.66rem);font-weight:500;text-wrap:balance;letter-spacing:-.018em;line-height:1.22;color:inherit;margin:0 0 .83rem;padding:0}
.sc-portfolio .sc-words {font-size:1.045rem;line-height:1.6;margin:0;max-width:81ch}
.sc-portfolio .sc-split {display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);align-items:start;gap:1.7rem}
.sc-portfolio figure {width:100%;margin:0 auto;max-width:370px}
.sc-portfolio figure svg {background:#eff5f8;border-radius:10px;padding:.3rem;max-width:100%}
.sc-portfolio .sd-topic figcaption {color:var(--sc-muted);font-size:.845rem;line-height:1.45;padding:0;text-align:left;margin:.5rem 0 0}
.sc-portfolio .sc-meta {font-size:.895rem;margin-top:.85rem;color:var(--sc-muted);line-height:1.45}
.sc-portfolio .sc-links {display:flex;flex-wrap:wrap;gap:.28rem 1.1rem;font-size:.94rem;margin-top:.33rem}
.sc-portfolio .sc-more {border:0;padding:0;margin:1rem 0 0;background:transparent}
.sc-portfolio .sc-more summary {color:var(--sc-ink);cursor:pointer;font-size:.95rem;font-weight:500;display:list-item;line-height:1.5;width:fit-content;text-underline-offset:.21em}
.sc-portfolio .sc-more summary::marker {color:var(--sc-link)}
.sc-portfolio .sc-more[open] {padding:.95rem 1.1rem;background:var(--sc-soft);border-radius:8px}
.sc-portfolio .sc-more p {font-size:.97rem;margin:.75rem 0 .6rem;line-height:1.57}
.sc-portfolio .sc-work {display:flex;gap:.4rem 1rem;align-items:baseline;justify-content:space-between;font-size:.9rem;line-height:1.45;padding:.5rem 0;border-top:1px solid var(--sc-rule)}
.sc-portfolio .sc-work small {font-size:.83rem;color:var(--sc-muted);flex-shrink:0}
.sc-portfolio .sc-pair {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:0 2rem}
.sc-portfolio .sc-pair h3 {font-size:1.34rem}
.sc-portfolio .sc-pair .sc-words {font-size:1rem}
.sc-portfolio .sc-pair .sc-work {display:block}
.sc-portfolio .sc-pair .sc-work small {display:block}
.sc-portfolio .sc-group-end {text-align:right;font-size:.87rem;margin:.45rem 0 0}
.sc-portfolio .sc-formula {margin:1rem 0 1.1rem;padding:1.2rem 1.45rem;border-left:3px solid var(--sc-accent);background:var(--sc-faint);border-radius:0 10px 10px 0}
.sc-portfolio .sc-eq {display:flex;justify-content:center;align-items:center;gap:.15em .35em;flex-wrap:wrap;font-family:'Cambria Math','STIX Two Math',Georgia,serif;font-size:clamp(1.12rem,2.65vw,1.42rem);line-height:1.45;text-align:center;padding:0 0 .3em}
.sc-portfolio .sc-eq sub,.sc-portfolio .sc-eq sup {font-size:.68em;line-height:0}
.sc-portfolio .sc-eq > span {white-space:nowrap}
.sc-portfolio .sc-correction {display:inline-flex;align-items:center;gap:.3em;color:var(--sc-accent)}
.sc-portfolio .sc-fraction {display:inline-flex;flex-direction:column;align-items:stretch;line-height:1.3}
.sc-portfolio .sc-fraction > span {padding:.08em .25em}
.sc-portfolio .sc-fraction > span:first-child {border-bottom:1.25px solid currentColor}
.sc-portfolio .sc-formula p,.sc-portfolio .sc-impact {margin:.75rem 0 0;line-height:1.55;font-size:1rem}
.sc-portfolio .sc-test {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.04fr);gap:1.9rem;margin:1.3rem 0 1.1rem;padding:1.35rem;background:var(--sc-soft);border-radius:12px}
.sc-portfolio .sc-test h3 {font-size:1.28rem;margin-bottom:.55rem}
.sc-portfolio .sc-test p {font-size:.95rem;margin:0;line-height:1.48}
.sc-portfolio .sc-test label,.sc-portfolio .sc-scale,.sc-portfolio .sc-meters .sc-reading {display:flex;align-items:baseline;justify-content:space-between;gap:.5rem;font-size:.925rem}
.sc-portfolio .sc-test label {margin:.95rem 0 0;font-weight:500}
.sc-portfolio .sc-test input {width:100%;display:block;cursor:pointer;margin:.35rem 0;accent-color:var(--sc-accent);height:1.5rem}
.sc-portfolio .sc-test .sc-scale {font-size:.835rem;color:var(--sc-muted)}
.sc-portfolio .sc-track {border-radius:.5rem;overflow:hidden;height:.55rem;background:var(--sc-rule);margin:.3rem 0 .72rem}
.sc-portfolio .sc-track span {height:100%;background:var(--sc-muted)}
.sc-portfolio #rate-est-bar {background:var(--sc-purple)}
.sc-portfolio #rate-true-bar {background:var(--sc-accent)}
.sc-portfolio .sc-test :is(b,strong) {font-variant-numeric:tabular-nums;font-weight:600}
.sc-portfolio .sc-formula > .sc-tag {text-align:center;letter-spacing:.065em;margin-bottom:.75rem}
.sc-portfolio .sc-main-eq {font-size:clamp(1.05rem,3.8vw,1.65rem);padding:.1rem 0 .45rem}
.sc-portfolio .sc-rate-terms {display:grid;grid-template-columns:1fr 1fr;gap:1.55rem;margin:.75rem 0}
.sc-portfolio .sc-rate-terms p {margin:0;font-size:.965rem;line-height:1.48}
.sc-portfolio .sc-rate-terms b {display:block;font-weight:600;margin-bottom:.15rem}
.sc-portfolio .sc-rate-terms p:last-child b {color:var(--sc-accent)}
.sc-portfolio .sc-formula .sc-rate-target {border-top:1px solid var(--sc-rule);padding-top:.75rem;font-size:.94rem}
.sc-portfolio .sc-rate-target span {white-space:nowrap;font-family:'Cambria Math',Georgia,serif;font-size:1.07em}
.sc-portfolio .sc-states {color:inherit;width:100%;margin:.9rem 0 0;font-size:.9rem;line-height:1.4;border-collapse:collapse;font-variant-numeric:tabular-nums}
.sc-portfolio .sc-states :is(td,th) {text-align:right;padding:.35rem 0;border:0;border-bottom:1px solid var(--sc-rule);font-weight:400;background:transparent}
.sc-portfolio .sc-states th:first-child {text-align:left}
.sc-portfolio .sc-states thead th {font-size:.82rem;color:var(--sc-muted);font-weight:500}
.sc-portfolio .sc-meters .sc-tag {margin-bottom:.75rem}
.sc-portfolio .sc-meters .sc-reading {font-size:.97rem;font-weight:500;line-height:1.3}
.sc-portfolio .sc-meters .sc-reading b {font-size:1.12rem;font-variant-numeric:tabular-nums}
.sc-portfolio .sc-meters .sc-predicted {color:var(--sc-purple);font-weight:600}
.sc-portfolio .sc-meters .sc-calculation {margin:.13rem 0 .33rem;color:var(--sc-muted);font-size:.885rem;font-variant-numeric:tabular-nums}
.sc-portfolio #rate-result {margin-top:1rem;border-left:3px solid var(--sc-purple);padding:.1rem 0 .1rem .75rem;font-size:.95rem;font-weight:500;line-height:1.45}
.sc-portfolio .sc-test label span {font-weight:400;color:var(--sc-muted)}
.sc-portfolio #rate-variance {color:var(--sc-ink);font-variant-numeric:tabular-nums}
@media(max-width:700px) {
  .sc-portfolio .sc-rate-terms {grid-template-columns:minmax(0,1fr);gap:.75rem}
  .sc-portfolio .sc-meters {border-top:1px solid var(--sc-rule);padding-top:1rem}
  .sc-portfolio .sc-main-eq {font-size:clamp(1.03rem,4.55vw,1.45rem)}
}
.sc-portfolio .sc-footer {display:flex;gap:.85rem 1.5rem;flex-wrap:wrap;border-top:1px solid var(--sc-rule);padding-top:1.3rem;margin-top:1.2rem}
@media(max-width:700px) {
  .sc-portfolio .sc-pair,.sc-portfolio .sc-test,.sc-portfolio .sc-split {grid-template-columns:minmax(0,1fr)}
  .sc-portfolio .sc-test,.sc-portfolio .sc-split {gap:1.15rem}
  .sc-portfolio .sc-work,.sc-portfolio .sc-work small {display:block}
  .sc-portfolio .sc-formula,.sc-portfolio .sc-test,.sc-portfolio .sc-more[open] {padding:1rem}
  .sc-portfolio .sc-intro {font-size:1.05rem}
  .sc-portfolio .sc-group h2 {font-size:1.65rem}
  .sc-portfolio .sc-index {gap:.6rem 1rem}
  .sc-portfolio .sc-main-eq {row-gap:.2rem}
}
@media(max-width:365px) {.sc-portfolio .sc-eq {font-size:1rem}}
.sc-portfolio .sc-moments {font-family:'Cambria Math',Georgia,serif;font-size:clamp(1rem,2.4vw,1.22rem);line-height:1.75;text-align:center;padding:.5rem .3rem; background:var(--sc-faint);border-radius:8px}
.sc-portfolio .sc-moments span {display:inline-block}
.sc-portfolio .sc-moments :is(sub,sup) {font-size:.72em}
.sc-portfolio .sc-meters .sc-track {display:block}
.sc-portfolio .sc-track > span {display:block}
.sc-portfolio .sc-group .sc-test h4 {font-size:1.3rem;font-weight:500;line-height:1.26;letter-spacing:-.02em;color:inherit;margin:0 0 .6rem;}
.sc-portfolio .sc-footnote {font-size:.9rem;color:var(--sc-muted)}
@media(prefers-reduced-motion:no-preference) {
 .sc-portfolio .sc-track span {transition:width 80ms ease-out}
}
</style>

<div class="sc-portfolio" id="contributions-top">
<p class="sc-intro">My research studies how signal geometry, statistical structure and available measurements determine what can be recovered, estimated or communicated. The contributions below explain each scientific advance, its significance, and the mathematical or experimental evidence supporting it.</p>
<nav class="sc-index" aria-label="Research topics">
  <a href="#rates">Capacity</a>
  <a href="#resolution">Super-resolution</a>
  <a href="#access">Massive access</a>
  <a href="#recovery">Signal recovery</a>
  <a href="#information">Information theory</a>
  <a href="#privacy-research">Privacy</a>
  <a href="#quantum-research">Quantum signal processing</a>
</nav>
<div class="sc-group" id="rates">
  <h2><span class="sc-no">01</span>Wireless capacity and channel dynamics</h2>
  <section class="sd-topic" id="spectral-efficiency" aria-labelledby="spectral-efficiency-heading">
    <div class="sc-tag">Massive MIMO · Random matrix theory</div>
    <h3 id="spectral-efficiency-heading">A second-order deterministic equivalent for ergodic spectral efficiency</h3>
    <p class="sc-words">How accurately can we predict the achievable communication rate over a randomly changing wireless channel? Conventional mean-based approximations neglect the impact of fluctuations in the signal-to-interference-plus-noise ratio (SINR). For massive MIMO with aging channels, I derived deterministic equivalents for both the mean and variance of the SINR and combined them into a second-order expression for expected achievable spectral efficiency.</p>
    <div class="sc-formula">
      <div class="sc-tag">My proposed rate expression · Theorem 2, Eq. (34)</div>
  <div class="sc-eq sc-main-eq" role="math" aria-label="R is approximately R circle, equal to log base two of one plus mu circle, minus v circle over twice the natural logarithm of two times the square of one plus mu circle.">
    <span><i>R</i> ≈ <i>R</i><sup>∘</sup> = log<sub>2</sub>(1 + <i>μ</i><sup>∘</sup>)</span>
    <span class="sc-correction">− <span class="sc-fraction"><span><i>v</i><sup>∘</sup></span><span>2 ln(2) (1 + <i>μ</i><sup>∘</sup>)<sup>2</sup></span></span></span>
  </div>
      <div class="sc-rate-terms">
        <p><b>Mean-based approximation</b> The first term evaluates the rate function at <i>μ</i><sup>∘</sup>, my deterministic equivalent for the mean SINR.</p>
        <p><b>Second-order correction</b> I subtract a correction based on <i>v</i><sup>∘</sup>, my deterministic equivalent for the SINR variance. It estimates how much the first term overstates the average rate.</p>
      </div>
      <p class="sc-rate-target">I predict the achievable rate <span><i>R</i> = 𝔼[log<sub>2</sub>(1 + γ)]</span> in bits/s/Hz, where γ is the instantaneous SINR. This rate is a lower bound on ergodic capacity <span>(<i>R</i> ≤ <i>C</i><sub>erg</sub>)</span>. My expression <i>R</i><sup>∘</sup> estimates this bound.</p>
    </div>
    <div class="sc-test" id="rate-example">
      <div class="sc-test-intro">
        <div class="sc-tag">Interactive example</div>
        <h4>Comparing the three rate expressions</h4>
        <p id="rate-hint">The link has two equally likely SINR values. Move the slider to change the variance while keeping the mean SINR at 3 (linear scale).</p>
        <label for="sinr-spread">SINR spread <span>Variance <strong id="rate-variance">5.0625</strong></span></label>
        <input type="range" id="sinr-spread" min="0" max="3" step="0.05" value="2.25" aria-describedby="rate-hint" />
        <div class="sc-scale"><span>Steady link</span><span>Largest swings</span></div>
        <table class="sc-states" aria-label="SINR and achievable rate in the two equally likely states">
          <thead><tr><th scope="col">Link state</th><th scope="col">SINR</th><th scope="col">Rate (bits/s/Hz)</th></tr></thead>
          <tbody>
            <tr><th scope="row">Weaker</th><td id="rate-low">0.75</td><td id="rate-low-r">0.807</td></tr>
            <tr><th scope="row">Stronger</th><td id="rate-high">5.25</td><td id="rate-high-r">2.644</td></tr>
          </tbody>
        </table>
      </div>
      <div class="sc-meters" aria-live="polite" aria-atomic="true">
        <div class="sc-tag">Rates in bits/s/Hz</div>
        <div class="sc-reading"><span>Conventional mean-based approximation</span> <b>2.000</b></div>
        <p class="sc-calculation">log<sub>2</sub>(1 + 𝔼[γ]) · Jensen upper bound</p>
        <div class="sc-track" aria-hidden="true"><span style="width:100%"></span></div>
        <div class="sc-reading sc-predicted"><span>My proposed second-order approximation</span> <b id="rate-est">1.772</b></div>
        <p class="sc-calculation">log<sub>2</sub>(1 + μ) − v / [2 ln(2)(1 + μ)<sup>2</sup>]<br />2.000 − <span id="rate-penalty">0.228</span></p>
        <div class="sc-track" aria-hidden="true"><span id="rate-est-bar" style="width:88.59%"></span></div>
        <div class="sc-reading"><span>Exact expected spectral efficiency</span> <b id="rate-true">1.726</b></div>
        <p class="sc-calculation">𝔼[log<sub>2</sub>(1 + γ)]<br /><span id="rate-exact-formula">(0.807 + 2.644) / 2</span></p>
        <div class="sc-track" aria-hidden="true"><span id="rate-true-bar" style="width:86.28%"></span></div>
        <p id="rate-result">Prediction error drops from <b>0.274</b> to <b>0.046</b> bits/s/Hz, a reduction of <b>83.2%</b> in this example.</p>
      </div>
    </div>
    <p class="sc-impact">The example uses the exact moments μ = 𝔼[γ] and v = Var(γ). In the full channel model, I derived deterministic equivalents for both from spatial and temporal channel statistics. I used the resulting rate expression to design beamformers, choose pilot spacing and divide power between pilots and data. <a href="https://arxiv.org/pdf/2405.07882#page=9">Figure 3</a> compares my prediction with averages over 10,000 simulated channel realizations.</p>
    <div class="sc-meta">IEEE Transactions on Wireless Communications · 2026</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/TWC.2025.3637076" aria-label="Journal article — Massive MIMO · Random matrix theory">Journal article</a><a href="https://arxiv.org/pdf/2405.07882#page=7" aria-label="Theorem 2 — Massive MIMO · Random matrix theory">Theorem 2</a><a href="https://arxiv.org/pdf/2405.07882#page=9" aria-label="Figure 3 — Massive MIMO · Random matrix theory">Figure 3</a></div>
    <details class="sc-more">
      <summary>How I derived the variance correction and the two SINR statistics</summary>
      <p><b>Why the correction is negative.</b> The rate function <i>f</i>(γ) = log<sub>2</sub>(1 + γ) is concave. By Jensen’s inequality, evaluating it at the mean SINR overestimates the average rate whenever the SINR fluctuates. Expanding about the mean <i>μ</i> = 𝔼[γ], the linear term averages to zero. The quadratic term gives the leading correction.</p>
      <div class="sc-eq" role="math" aria-label="The expected rate is approximately the rate at the mean plus one half times the second derivative at the mean times the SINR variance.">
        <span>𝔼[<i>f</i>(γ)] ≈ <i>f</i>(<i>μ</i>)</span><span>+ ½ <i>f</i>″(<i>μ</i>) Var(γ)</span>
      </div>
      <p>Because <i>f</i>″(<i>μ</i>) = −1 / [ln(2) (1 + <i>μ</i>)<sup>2</sup>], the correction subtracts a rate penalty. <a href="https://arxiv.org/pdf/2405.07882#page=15">Appendix C, Eqs. (83)–(86)</a> gives the expansion. Higher-order terms can matter when the fluctuations are large.</p>
      <p><b>How I compute the two inputs.</b> For a minimum mean-square error (MMSE) receiver, I used random matrix theory to express both SINR statistics in terms of the channel correlations, transmit beams, interference and noise. This lets me predict the rate without averaging over thousands of channel realizations for each design. The analysis assumes a growing receive array and uniformly bounded spectral norms of the channel-estimate covariance matrices.</p>
<p>In Equation (35), let <b>A</b> be the covariance of the estimated channel of user 1 and let <b>B</b> = <b>w</b>(<i>t</i>)<b>w</b>(<i>t</i>)<sup>H</sup> describe the transmit beam. The two deterministic equivalents are</p>
<div class="sc-moments" role="math" aria-label="Deterministic equivalents of the mean and variance of the SINR from Equation 35">
  <div><span>μ<sup>∘</sup> = <i>P</i><sub>d,1</sub> α₁²</span> <span>⟨<b>A</b>, <b>B</b> ⊗ <b>T</b>(ρ<sub>d</sub>)⟩</span></div>
  <div><span><i>v</i><sup>∘</sup> = 2<i>P</i><sub>d,1</sub> α₁²</span> <span>⟨<b>A</b>, <b>B</b> ⊗ <b>T</b>′(ρ<sub>d</sub>)⟩</span></div>
</div>
<p>Here <i>P</i><sub>d,1</sub> is the data power of user 1, α₁ is its large-scale channel coefficient and ρ<sub>d</sub> is the noise variance. The brackets denote the matrix inner product and ⊗ the Kronecker product. The matrices <b>T</b> and <b>T</b>′ follow from the fixed-point system and linear equations in <a href="https://arxiv.org/pdf/2405.07882#page=7">Theorem 2, Equations (30)–(37)</a>.</p>
      <div class="sc-work"><a href="/publications/#daei2025exploiting">Spatial and temporal correlations in massive MIMO</a><small>IEEE TWC 2026</small></div>
    </details>
  </section>
  <section class="sd-topic" id="pilots" aria-labelledby="pilots-heading">
    <div class="sc-tag">Pilot spacing and beamforming</div>
    <h3 id="pilots-heading">Optimizing training and data transmission when channels age</h3>
    <p class="sc-words">Frequent training improves channel estimates but leaves fewer symbols and less power for data. I derived an average-rate objective for nonstationary Rician channels that captures this trade-off. The objective guides the choice of pilot spacing and the allocation of power between training and data.</p>
    <div class="sc-meta">IEEE Transactions on Communications · 2025</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/TCOMM.2024.3490500" aria-label="Journal article — Pilot spacing and beamforming">Journal article</a><a href="https://arxiv.org/abs/2401.13368" aria-label="Open version — Pilot spacing and beamforming">Open version</a></div>
    <details class="sc-more">
      <summary>Pilot design and related work</summary>
      <p>The design accounts for how far each data symbol lies from the available pilots. My subsequent work incorporates transmit beamforming and spatial correlation into the same resource decision. In a separate downlink study, I used angular structure and channel history to weight recovery and reduce training and feedback overhead.</p>
      <div class="sc-work"><a href="/publications/#daei2025toward">Pilot spacing and power control in Rician channels</a><small>IEEE TCOM 2025</small></div>
      <div class="sc-work"><a href="/publications/#daei2024optimal">Transmitter design and pilot spacing</a><small>EUSIPCO 2024</small></div>
      <div class="sc-work"><a href="/publications/#daei2024improved">Downlink channel estimation in time-varying FDD</a><small>IEEE SPAWC 2024</small></div>
    </details>
  </section>
  <div class="sc-group-end"><a href="#contributions-top">Back to topics ↑</a></div>
</div>
<div class="sc-group" id="resolution">
  <h2><span class="sc-no">02</span>Super-resolution and near-field sensing</h2>
  <section class="sd-topic" id="near-field" aria-labelledby="near-field-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">A mathematical theory of near-field super-resolution</div>
    <h3 id="near-field-heading">Exact recovery of nearly aligned sources using wavefront curvature</h3>
    <p class="sc-words">Near-field sources at different distances can produce distinct wavefront curvatures even when their arrival angles nearly coincide. I derived an aperture condition for exact recovery of admissible sources by convex optimization in a noiseless Fresnel model with continuous angles and a finite range grid. This establishes how range information can help separate sources that are difficult to resolve by angle alone.</p>
    <div class="sc-meta">Preprint · 2026</div>
    <div class="sc-links"><a href="https://arxiv.org/abs/2609.31299" aria-label="Preprint — A mathematical theory of near-field super-resolution">Preprint</a><a href="https://doi.org/10.5281/zenodo.22944092" aria-label="Code — A mathematical theory of near-field super-resolution">Code</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two sources lie on the same ray from the array. Their wavefronts bend by different amounts." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M28 36L28 144" stroke="#173551" stroke-width="2" opacity="1" fill="none"/><rect x="24.5" y="32.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="44.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="56.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="68.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="80.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="92.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="104.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="116.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="128.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="140.6" width="7" height="6.8" rx="1.5" fill="#173551"/><path d="M32 90L298 90" stroke="#a8bdcc" stroke-width="1.25" opacity="1" fill="none" stroke-dasharray="4 5"/><path d="M56.8 37A116 116 0 0 0 56.8 143" stroke="#007971" stroke-width="2" opacity="0.85" fill="none"/><path d="M82.4 37A94 94 0 0 0 82.4 143" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M111.3 37A72 72 0 0 0 111.3 143" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M127.5 52A50 50 0 0 0 127.5 128" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M141.5 69A28 28 0 0 0 141.5 111" stroke="#007971" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M50.0 37A238 238 0 0 0 50.0 143" stroke="#7242ab" stroke-width="2" opacity="0.85" fill="none"/><path d="M72.6 37A216 216 0 0 0 72.6 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M95.4 37A194 194 0 0 0 95.4 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M118.4 37A172 172 0 0 0 118.4 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M141.7 37A150 150 0 0 0 141.7 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M165.5 37A128 128 0 0 0 165.5 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M190.2 37A106 106 0 0 0 190.2 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M216.8 37A84 84 0 0 0 216.8 143" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M241.6 43A62 62 0 0 0 241.6 137" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><path d="M255.5 60A40 40 0 0 0 255.5 120" stroke="#7242ab" stroke-width="1.5" opacity="0.45" fill="none"/><circle cx="160" cy="90" r="11" fill="#007971" opacity=".13"/><circle cx="160" cy="90" r="7" fill="#ffffff"/><circle cx="160" cy="90" r="5" fill="#007971"/><circle cx="282" cy="90" r="11" fill="#7242ab" opacity=".13"/><circle cx="282" cy="90" r="7" fill="#ffffff"/><circle cx="282" cy="90" r="5" fill="#7242ab"/><text x="160" y="23" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#007971">Nearer</text><text x="282" y="23" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Farther</text><text x="28" y="166" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Array</text><text x="193" y="166" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Same direction</text></svg><figcaption>The closer source produces a more strongly curved wavefront.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>The exact recovery guarantee</summary>
      <p>In the Fresnel model the phase at sensor n contains a linear term ω₁n and a quadratic term ω₂n². I used bounds on finite quadratic exponential sums to construct a dual certificate. Under the aperture criterion, total variation minimization recovers every admissible noiseless scene for all nonzero complex amplitudes. As curvature disappears, the model returns to Fourier super-resolution.</p>
      <div class="sc-work"><a href="/publications/#daei2026mathematical">A mathematical theory of near-field super-resolution</a><small>Preprint 2026</small></div>
    </details>
  </section>
  <section class="sd-topic" id="gridless" aria-labelledby="gridless-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">Living Off the Grid · IEEE SPAWC Best Paper</div>
    <h3 id="gridless-heading">Continuous range-angle recovery from compressed measurements</h3>
    <p class="sc-words">Discretizing source ranges can introduce errors when the true locations lie between grid points. I used inverse range to represent each path as a structured rank-one matrix and developed a convex formulation that keeps both range and angle continuous. In a noiseless numerical experiment, 20 compressed measurements of a 64-antenna array localized two separated paths to the resolution of the peak search.</p>
    <div class="sc-meta">IEEE SPAWC · 2026</div>
    <div class="sc-links"><a href="https://arxiv.org/abs/2604.10234" aria-label="Award paper — Living Off the Grid · IEEE SPAWC Best Paper">Award paper</a><a href="https://arxiv.org/pdf/2604.10234#page=4" aria-label="Experiment — Living Off the Grid · IEEE SPAWC Best Paper">Experiment</a><a href="https://arxiv.org/abs/2612.29674" aria-label="Chebyshev preprint — Living Off the Grid · IEEE SPAWC Best Paper">Chebyshev preprint</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="64 antenna signals compressed to 20 observations, resolving two paths." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="56" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Array</text><text x="172" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#007971">Samples</text><text x="271" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Paths</text><circle cx="18.0" cy="49" r="3.55" fill="#173551"/><circle cx="28.8" cy="49" r="3.55" fill="#173551"/><circle cx="39.6" cy="49" r="3.55" fill="#173551"/><circle cx="50.400000000000006" cy="49" r="3.55" fill="#173551"/><circle cx="61.2" cy="49" r="3.55" fill="#173551"/><circle cx="72.0" cy="49" r="3.55" fill="#173551"/><circle cx="82.80000000000001" cy="49" r="3.55" fill="#173551"/><circle cx="93.60000000000001" cy="49" r="3.55" fill="#173551"/><circle cx="18.0" cy="60" r="3.55" fill="#173551"/><circle cx="28.8" cy="60" r="3.55" fill="#173551"/><circle cx="39.6" cy="60" r="3.55" fill="#173551"/><circle cx="50.400000000000006" cy="60" r="3.55" fill="#173551"/><circle cx="61.2" cy="60" r="3.55" fill="#173551"/><circle cx="72.0" cy="60" r="3.55" fill="#173551"/><circle cx="82.80000000000001" cy="60" r="3.55" fill="#173551"/><circle cx="93.60000000000001" cy="60" r="3.55" fill="#173551"/><circle cx="18.0" cy="71" r="3.55" fill="#173551"/><circle cx="28.8" cy="71" r="3.55" fill="#173551"/><circle cx="39.6" cy="71" r="3.55" fill="#173551"/><circle cx="50.400000000000006" cy="71" r="3.55" fill="#173551"/><circle cx="61.2" cy="71" r="3.55" fill="#173551"/><circle cx="72.0" cy="71" r="3.55" fill="#173551"/><circle cx="82.80000000000001" cy="71" r="3.55" fill="#173551"/><circle cx="93.60000000000001" cy="71" r="3.55" fill="#173551"/><circle cx="18.0" cy="82" r="3.55" fill="#173551"/><circle cx="28.8" cy="82" r="3.55" fill="#173551"/><circle cx="39.6" cy="82" r="3.55" fill="#173551"/><circle cx="50.400000000000006" cy="82" r="3.55" fill="#173551"/><circle cx="61.2" cy="82" r="3.55" fill="#173551"/><circle cx="72.0" cy="82" r="3.55" fill="#173551"/><circle cx="82.80000000000001" cy="82" r="3.55" fill="#173551"/><circle cx="93.60000000000001" cy="82" r="3.55" fill="#173551"/><circle cx="18.0" cy="93" r="3.55" fill="#173551"/><circle cx="28.8" cy="93" r="3.55" fill="#173551"/><circle cx="39.6" cy="93" r="3.55" fill="#173551"/><circle cx="50.400000000000006" cy="93" r="3.55" fill="#173551"/><circle cx="61.2" cy="93" r="3.55" fill="#173551"/><circle cx="72.0" cy="93" r="3.55" fill="#173551"/><circle cx="82.80000000000001" cy="93" r="3.55" fill="#173551"/><circle cx="93.60000000000001" cy="93" r="3.55" fill="#173551"/><circle cx="18.0" cy="104" r="3.55" fill="#173551"/><circle cx="28.8" cy="104" r="3.55" fill="#173551"/><circle cx="39.6" cy="104" r="3.55" fill="#173551"/><circle cx="50.400000000000006" cy="104" r="3.55" fill="#173551"/><circle cx="61.2" cy="104" r="3.55" fill="#173551"/><circle cx="72.0" cy="104" r="3.55" fill="#173551"/><circle cx="82.80000000000001" cy="104" r="3.55" fill="#173551"/><circle cx="93.60000000000001" cy="104" r="3.55" fill="#173551"/><circle cx="18.0" cy="115" r="3.55" fill="#173551"/><circle cx="28.8" cy="115" r="3.55" fill="#173551"/><circle cx="39.6" cy="115" r="3.55" fill="#173551"/><circle cx="50.400000000000006" cy="115" r="3.55" fill="#173551"/><circle cx="61.2" cy="115" r="3.55" fill="#173551"/><circle cx="72.0" cy="115" r="3.55" fill="#173551"/><circle cx="82.80000000000001" cy="115" r="3.55" fill="#173551"/><circle cx="93.60000000000001" cy="115" r="3.55" fill="#173551"/><circle cx="18.0" cy="126" r="3.55" fill="#173551"/><circle cx="28.8" cy="126" r="3.55" fill="#173551"/><circle cx="39.6" cy="126" r="3.55" fill="#173551"/><circle cx="50.400000000000006" cy="126" r="3.55" fill="#173551"/><circle cx="61.2" cy="126" r="3.55" fill="#173551"/><circle cx="72.0" cy="126" r="3.55" fill="#173551"/><circle cx="82.80000000000001" cy="126" r="3.55" fill="#173551"/><circle cx="93.60000000000001" cy="126" r="3.55" fill="#173551"/><circle cx="149.0" cy="65" r="4.3" fill="#007971"/><circle cx="160.5" cy="65" r="4.3" fill="#007971"/><circle cx="172.0" cy="65" r="4.3" fill="#007971"/><circle cx="183.5" cy="65" r="4.3" fill="#007971"/><circle cx="195.0" cy="65" r="4.3" fill="#007971"/><circle cx="149.0" cy="80" r="4.3" fill="#007971"/><circle cx="160.5" cy="80" r="4.3" fill="#007971"/><circle cx="172.0" cy="80" r="4.3" fill="#007971"/><circle cx="183.5" cy="80" r="4.3" fill="#007971"/><circle cx="195.0" cy="80" r="4.3" fill="#007971"/><circle cx="149.0" cy="95" r="4.3" fill="#007971"/><circle cx="160.5" cy="95" r="4.3" fill="#007971"/><circle cx="172.0" cy="95" r="4.3" fill="#007971"/><circle cx="183.5" cy="95" r="4.3" fill="#007971"/><circle cx="195.0" cy="95" r="4.3" fill="#007971"/><circle cx="149.0" cy="110" r="4.3" fill="#007971"/><circle cx="160.5" cy="110" r="4.3" fill="#007971"/><circle cx="172.0" cy="110" r="4.3" fill="#007971"/><circle cx="183.5" cy="110" r="4.3" fill="#007971"/><circle cx="195.0" cy="110" r="4.3" fill="#007971"/><path d="M106 87L136 87" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><path d="M131.0 90.0L136 87L131.0 84.0" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><path d="M220 87L246 87" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><path d="M241.0 90.0L246 87L241.0 84.0" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><circle cx="264" cy="63" r="11" fill="#7242ab" opacity=".13"/><circle cx="264" cy="63" r="7" fill="#ffffff"/><circle cx="264" cy="63" r="5" fill="#7242ab"/><circle cx="282" cy="110" r="11" fill="#7242ab" opacity=".13"/><circle cx="282" cy="110" r="7" fill="#ffffff"/><circle cx="282" cy="110" r="5" fill="#7242ab"/><text x="56" y="161" font-family="system-ui,sans-serif" text-anchor="middle" font-size="17" font-weight="550" fill="#173551">64</text><text x="172" y="161" font-family="system-ui,sans-serif" text-anchor="middle" font-size="17" font-weight="550" fill="#007971">20</text><text x="271" y="161" font-family="system-ui,sans-serif" text-anchor="middle" font-size="17" font-weight="550" fill="#7242ab">2</text></svg><figcaption>One noiseless experiment at 100 GHz. The receiver sees only combinations of antenna signals.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>Experiment and follow-up results</summary>
      <p>The result above is a numerical experiment with two separated paths at 100 GHz. Earlier work kept angle continuous and used discrete range bins. The inverse-range approach removes that range grid from the recovery stage. In follow-up preprints I bounded the approximation error of Chebyshev moment lifting, gave a rank condition for exactness of its relaxation, and developed a structured solver for the range-indexed formulation.</p>
      <div class="sc-work"><a href="/publications/#daei2026living">Living Off the Grid · Best Paper Award</a><small>IEEE SPAWC 2026</small></div>
      <div class="sc-work"><a href="/publications/#daei2026convexity">Convexity Meets Curvature</a><small>EUSIPCO 2026</small></div>
      <div class="sc-work"><a href="/publications/#daei2025near">Lifting the near-field phase response</a><small>IEEE ICASSP 2025</small></div>
      <div class="sc-work"><a href="/publications/#daei2026chebyshev">Chebyshev moment lifting for joint range and angle</a><small>Preprint 2026</small></div>
      <div class="sc-work"><a href="/publications/#daei2026primal">Structured primal ADMM for near-field estimation</a><small>Preprint 2026</small></div>
    </details>
  </section>
  <section class="sd-topic" id="boundary" aria-labelledby="boundary-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">When Near Becomes Far</div>
    <h3 id="boundary-heading">An error-controlled mathematical definition of the far-field boundary</h3>
    <p class="sc-words">The distance at which a plane-wave model becomes accurate depends on the tolerated modeling error. I defined the far-field boundary as the shortest distance beyond which the chosen error criterion is satisfied. For one 64-element array at 300 GHz, the worst-element error criterion yielded 56 m, compared with a Rayleigh reference of about 2 m.</p>
    <div class="sc-meta">IEEE GLOBECOM · 2025</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/GLOBECOM59602.2025.11431789" aria-label="Paper — When Near Becomes Far">Paper</a><a href="https://arxiv.org/abs/2505.07743" aria-label="Open version — When Near Becomes Far">Open version</a><a href="/near-field-animations/" aria-label="Animations — When Near Becomes Far">Animations</a><a href="/talks/#globecom-2025" aria-label="Slides — When Near Becomes Far">Slides</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="The error criterion gives a distance roughly 28 times the Rayleigh reference." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="20" y="29" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#49647a">Rayleigh reference</text><text x="300" y="29" font-family="system-ui,sans-serif" text-anchor="end" font-size="14" font-weight="550" fill="#49647a">1.98 m</text><rect x="20" y="43" width="280" height="14" rx="3" fill="#dbe6ee"/><rect x="20" y="43" width="9.9" height="14" rx="3" fill="#49647a"/><text x="20" y="93" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#007971">Error-based boundary</text><text x="300" y="93" font-family="system-ui,sans-serif" text-anchor="end" font-size="14" font-weight="550" fill="#007971">56.00 m</text><rect x="20" y="107" width="280" height="14" rx="3" fill="#007971"/><text x="160" y="155" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">300 GHz   ·   64 elements</text></svg><figcaption>Same array, different criteria. The element error tolerance is 10⁻³ m⁻¹.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>Error tolerance and array geometry</summary>
      <p>The example uses half-wavelength spacing and a worst-case element error tolerance of 10⁻³ m⁻¹. The numerical optimum was 56.0013 m. I derived Fresnel expressions, including the small-phase Fresnel (SPF) radius, and compared them with the numerical optimum. A normalized channel error or spectral efficiency loss budget gives a different boundary.</p>
      <div class="sc-work"><a href="/publications/#daei2025nearfar">When Near Becomes Far</a><small>IEEE GLOBECOM 2025</small></div>
    </details>
  </section>
  <section class="sd-topic" id="fourier" aria-labelledby="fourier-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">Two-dimensional Fourier super-resolution</div>
    <h3 id="fourier-heading">Reduced separation requirements for exact 2D super-resolution</h3>
    <p class="sc-words">Separation conditions provide rigorous exact-recovery guarantees for point sources observed through limited Fourier data. I derived conditions based on a two-dimensional dual certificate that reduced the sufficient separation from 2.38/fc to 1.68/fc at the same frequency cutoff, a 29.4% reduction. The theorem expands the class of noiseless scenes covered by a rigorous recovery guarantee.</p>
    <div class="sc-meta">IEEE Transactions on Signal Processing · 2019</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/TSP.2019.2916744" aria-label="Paper — Two-dimensional Fourier super-resolution">Paper</a><a href="https://arxiv.org/pdf/1711.08239#page=3" aria-label="Theorem 3.1 — Two-dimensional Fourier super-resolution">Theorem 3.1</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of sufficient distances in the two guarantees, drawn to scale." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="17" y="22" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#49647a">Earlier guarantee</text><text x="302" y="22" font-family="system-ui,sans-serif" text-anchor="end" font-size="14" font-weight="550" fill="#49647a">2.38 / f<tspan baseline-shift="sub" font-size="10">c</tspan></text><text x="17" y="115" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#007971">New guarantee</text><text x="302" y="115" font-family="system-ui,sans-serif" text-anchor="end" font-size="14" font-weight="550" fill="#007971">1.68 / f<tspan baseline-shift="sub" font-size="10">c</tspan></text><path d="M22 59L298 59" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/><path d="M41 39L41 70" stroke="#49647a" stroke-width="1" opacity="1" fill="none"/><circle cx="41" cy="59" r="11" fill="#49647a" opacity=".13"/><circle cx="41" cy="59" r="7" fill="#ffffff"/><circle cx="41" cy="59" r="5" fill="#49647a"/><path d="M279 39L279 70" stroke="#49647a" stroke-width="1" opacity="1" fill="none"/><circle cx="279" cy="59" r="11" fill="#49647a" opacity=".13"/><circle cx="279" cy="59" r="7" fill="#ffffff"/><circle cx="279" cy="59" r="5" fill="#49647a"/><path d="M160 59L54 59" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><path d="M59.0 56.0L54 59L59.0 62.0" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><path d="M160 59L266 59" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><path d="M261.0 62.0L266 59L261.0 56.0" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><path d="M22 151L298 151" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/><path d="M76 131L76 162" stroke="#007971" stroke-width="1" opacity="1" fill="none"/><circle cx="76" cy="151" r="11" fill="#007971" opacity=".13"/><circle cx="76" cy="151" r="7" fill="#ffffff"/><circle cx="76" cy="151" r="5" fill="#007971"/><path d="M244 131L244 162" stroke="#007971" stroke-width="1" opacity="1" fill="none"/><circle cx="244" cy="151" r="11" fill="#007971" opacity=".13"/><circle cx="244" cy="151" r="7" fill="#ffffff"/><circle cx="244" cy="151" r="5" fill="#007971"/><path d="M160 151L89 151" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M94.0 148.0L89 151L94.0 154.0" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M160 151L231 151" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M226.0 154.0L231 151L226.0 148.0" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/></svg><figcaption>At a fixed cutoff, the sufficient distance falls by 29.4%.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>Conditions for exact recovery</summary>
      <p>The theorem assumes noiseless Fourier samples on the integer square from −<i>f</i><sub>c</sub> to <i>f</i><sub>c</sub> in both coordinates, <i>f</i><sub>c</sub> ≥ 2,000, and wraparound maximum-coordinate distance on the unit square. Total variation minimization then uniquely recovers the complex measure. Closer sources may still be recoverable.</p>
      <div class="sc-work"><a href="/publications/#valiulahi2019two">Two-dimensional super-resolution via convex relaxation</a><small>IEEE TSP 2019</small></div>
      <div class="sc-work"><a href="/publications/#valiulahi2017off">Two-dimensional line spectra with prior information</a><small>Preprint 2017</small></div>
    </details>
  </section>
  <div class="sc-pair">
  <section class="sd-topic" id="calibration" aria-labelledby="calibration-heading">
    <div class="sc-tag">Positioning-oriented calibration</div>
    <h3 id="calibration-heading">Identifying the calibration measurements needed for accurate positioning</h3>
    <p class="sc-words">Unknown hardware phase and delay errors can obscure the geometric information needed to locate a source. I separated the positioning information carried by amplitude from that carried by calibrated phase and derived a condition for nonsingular local position information. This makes it possible to design calibration and sensing measurements jointly under a fixed signal budget.</p>
    <div class="sc-meta">Research Square preprint · 2026</div>
    <div class="sc-links"><a href="https://doi.org/10.21203/rs.3.rs-11526566/v1" aria-label="Preprint — Positioning-oriented calibration">Preprint</a></div>
    <details class="sc-more">
      <summary>Local identifiability</summary>
      <p>In the spherical-wave model, receiver phase and delay errors can obscure geometric phase. With known relative gains and reference-path responses, the analysis gives a condition for nonsingular local position information. A convex design allocates resources between the sensing measurements and the calibration pairs to improve positioning accuracy.</p>
      <div class="sc-work"><a href="/publications/#daei2026calibration">Positioning-oriented calibration</a><small>Preprint 2026</small></div>
    </details>
  </section>
  <section class="sd-topic" id="fusion" aria-labelledby="fusion-heading">
    <div class="sc-tag">One Target, Many Views · Collaborative ISAC</div>
    <h3 id="fusion-heading">Turning communication users into a distributed sensing network without dedicated pilots</h3>
    <p class="sc-words">Adding users to a conventional uplink can increase interference. I proposed a different use of multi-user diversity: each data-bearing transmission illuminates the same moving target from a different position and with a different velocity. The base station jointly decodes the unknown messages and extracts continuous delay, Doppler shift and angle-of-arrival from their echoes, using three-dimensional atomic-norm super-resolution and known user codebooks.</p>
    <p class="sc-impact"><strong>What is new:</strong> Rather than estimating the target independently from each user and combining the final estimates, I developed collaborative fusion techniques that combine the users’ dual-polynomial evidence before extracting common target parameters. For example, when user locations are known, the different reflected path lengths provide complementary geometric constraints that can resolve ambiguities in a single view.</p>
    <p class="sc-impact"><strong>Why it matters:</strong> The same transmissions that carry information can also improve environmental sensing. This makes multi-user diversity a potential source of both localization accuracy and communication reliability without allocating dedicated pilot signals for this task. In the paper’s simplified delay-only simulation at 5 dB, increasing from one to five users reduced the target-to-base-station distance mean absolute error from approximately 35 m to 1–2 m (<a href="https://arxiv.org/pdf/2505.01223#page=6">Fig. 3(b)</a>).</p>
    <div class="sc-meta">WiOpt · 2025</div>
    <div class="sc-links"><a href="https://doi.org/10.23919/WiOpt66569.2025.11123413" aria-label="Paper — One Target, Many Views">Paper</a><a href="https://arxiv.org/abs/2505.01223" aria-label="Open version — One Target, Many Views">Open version</a><a href="/talks/#collaborative-isac" aria-label="Slides — One Target, Many Views">Slides</a></div>
    <details class="sc-more">
      <summary>Mathematical approach and numerical evidence</summary>
      <p>The framework models the pilot-free OFDM uplink as a blind three-dimensional super-resolution problem in a sparse millimeter-wave multipath channel. Atomic-norm minimization and semidefinite programming provide an estimation framework for the continuous parameters and unknown transmitted data. The fusion step processes the users’ dual polynomials jointly through weighted or pointwise combination and codebook alignment. See <a href="https://arxiv.org/html/2505.01223v1#S4">Section IV</a>.</p>
      <p>Separate numerical experiments at 0 dB compare collaborative and non-collaborative angle-of-arrival and message estimation. The collaborative methods reduce angle estimation and symbol errors in the illustrated settings (<a href="https://arxiv.org/pdf/2505.01223#page=7">Fig. 4</a>). These figures demonstrate the benefits in the tested scenarios; they are not universal performance guarantees. Pilot-free here means that the users do not transmit dedicated pilots; the receiver exploits known codebooks and channel structure.</p>
      <div class="sc-work"><a href="/publications/#daei2025one">One Target, Many Views</a><small>WiOpt 2025</small></div>
    </details>
  </section>
  </div>
  <div class="sc-group-end"><a href="#contributions-top">Back to topics ↑</a></div>
</div>
<div class="sc-group" id="access">
  <h2><span class="sc-no">03</span>Massive access and blind inference</h2>
  <section class="sd-topic" id="bgod" aria-labelledby="bgod-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">Blind goal-oriented detection · BGOOD</div>
    <h3 id="bgod-heading">BGOOD — Detection optimization independent of the silent population</h3>
    <p class="sc-words">Conventional device detection can introduce a variable for every registered device, although most devices may be silent. I developed a blind goal-oriented detector that estimates arrival directions directly. For a fixed array and observation window, adding silent devices introduces no new optimization variables. Angular separation and the number of active devices still matter.</p>
    <div class="sc-meta">IEEE Transactions on Signal Processing · 2023</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/TSP.2023.3254140" aria-label="Paper — Blind goal-oriented detection · BGOOD">Paper</a><a href="https://arxiv.org/abs/2205.07092" aria-label="Open version — Blind goal-oriented detection · BGOOD">Open version</a><a href="/talks/#bgod" aria-label="Slides — Blind goal-oriented detection · BGOOD">Slides</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Only two devices in a large population send signals to the receiver." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><circle cx="83" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="89" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="83" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="89" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="83" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="89" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="83" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="108" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="108" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="108" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="102" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="127" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="127" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="127" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="121" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="146" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="146" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="146" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="140" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="165" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="165" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="165" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="159" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="184" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="184" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="184" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="178" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="203" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="203" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="203" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="197" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="222" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="222" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="222" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="216" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="241" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="241" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="241" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="235" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="260" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="260" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="260" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="254" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="279" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="279" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="279" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="273" cy="135" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="27" r="2.4" fill="#a8bdcc"/><circle cx="298" cy="45" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="63" r="2.4" fill="#a8bdcc"/><circle cx="298" cy="81" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="99" r="2.4" fill="#a8bdcc"/><circle cx="298" cy="117" r="2.4" fill="#a8bdcc"/><circle cx="292" cy="135" r="2.4" fill="#a8bdcc"/><path d="M29 84 L178 27 L29 96 Z" stroke="#007971" stroke-width="1" opacity="0.25" fill="none"/><path d="M29 90L178 27" stroke="#007971" stroke-width="1.75" opacity="1" fill="none"/><circle cx="178" cy="27" r="11" fill="#007971" opacity=".13"/><circle cx="178" cy="27" r="7" fill="#ffffff"/><circle cx="178" cy="27" r="5" fill="#007971"/><path d="M29 84 L260 117 L29 96 Z" stroke="#7242ab" stroke-width="1" opacity="0.25" fill="none"/><path d="M29 90L260 117" stroke="#7242ab" stroke-width="1.75" opacity="1" fill="none"/><circle cx="260" cy="117" r="11" fill="#7242ab" opacity=".13"/><circle cx="260" cy="117" r="7" fill="#ffffff"/><circle cx="260" cy="117" r="5" fill="#7242ab"/><path d="M28 36L28 144" stroke="#173551" stroke-width="2" opacity="1" fill="none"/><rect x="24.5" y="32.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="44.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="56.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="68.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="80.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="92.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="104.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="116.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="128.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="140.6" width="7" height="6.8" rx="1.5" fill="#173551"/><text x="26" y="166" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Array</text><circle cx="100" cy="161" r="3" fill="#a8bdcc"/><text x="111" y="166" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#49647a">Silent</text><circle cx="195" cy="161" r="4" fill="#007971"/><circle cx="205" cy="161" r="4" fill="#7242ab"/><text x="216" y="166" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#173551">Active</text></svg><figcaption>Adding silent devices leaves the incoming signals unchanged.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>What scales with the number of users?</summary>
      <p>This thought experiment concerns the detection optimization. The number of active transmitters and their angular separation still matter. The receiver can match distinguishable angles to known stationary devices. Mobile devices may require decoding. Later work extended the approach to asynchronous access, preamble errors and two-dimensional direction finding.</p>
      <div class="sc-work"><a href="/publications/#daei2023blind">Blind goal-oriented massive access</a><small>IEEE TSP 2023</small></div>
      <div class="sc-work"><a href="/publications/#daei2023blindasync">Blind asynchronous goal-oriented detection</a><small>WiOpt 2023</small></div>
      <div class="sc-work"><a href="/publications/#yang2025enabling">Two-dimensional BGOOD for stationary devices</a><small>IEEE GLOBECOM 2025</small></div>
      <div class="sc-work"><a href="/publications/#daei2022blind">Blind goal-oriented detection</a><small>Poster 2022</small></div>
      <div class="sc-work"><a href="/publications/#afshar2022active">Joint activity detection and channel estimation</a><small>IEEE SPL 2022</small></div>
      <div class="sc-work"><a href="/publications/#afshar2023novel">Blind spatial access to pilots in overloaded arrays</a><small>Physical Communication 2023</small></div>
    </details>
  </section>
  <section class="sd-topic" id="demixing" aria-labelledby="demixing-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">Timely and Painless Breakups</div>
    <h3 id="demixing-heading">Joint recovery of multiple messages and unknown propagation channels</h3>
    <p class="sc-words">Multiple users can transmit simultaneously through channels with unknown path delays. I derived a convex method that recovers their messages and continuous path delays from a single mixture, up to scaling ambiguities. The sufficient separation condition applies within each user's channel, allowing paths from different users to coincide.</p>
    <div class="sc-meta">IEEE Transactions on Information Theory · 2025</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/TIT.2025.3566885" aria-label="Paper — Timely and Painless Breakups">Paper</a><a href="https://arxiv.org/abs/2406.17393" aria-label="Open version — Timely and Painless Breakups">Open version</a><a href="/talks/#offgrid-demixing" aria-label="Slides — Timely and Painless Breakups">Slides</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two encoded signals overlap in one recording and separate into two distinct messages." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="73" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">One mixture</text><text x="243" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Two messages</text><path d="M14 90L133 90" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/><path d="M15.0 90.0 16.4 89.9 17.9 89.5 19.4 88.9 20.8 88.1 22.2 87.2 23.7 86.4 25.1 85.8 26.6 85.4 28.1 85.4 29.5 85.5 30.9 85.7 32.4 85.7 33.9 85.4 35.3 84.8 36.8 83.7 38.2 82.5 39.6 81.4 41.1 80.8 42.5 81.1 44.0 82.6 45.5 85.5 46.9 89.8 48.4 95.2 49.8 101.1 51.2 106.9 52.7 111.7 54.1 115.0 55.6 116.2 57.0 115.1 58.5 111.9 60.0 107.1 61.4 101.3 62.9 95.5 64.3 90.5 65.8 87.0 67.2 85.5 68.7 85.9 70.1 88.1 71.5 91.2 73.0 94.6 74.5 97.2 75.9 98.4 77.3 97.5 78.8 94.5 80.2 89.6 81.7 83.4 83.2 76.7 84.6 70.4 86.0 65.5 87.5 62.5 89.0 62.0 90.4 63.8 91.8 67.7 93.3 73.0 94.8 79.0 96.2 84.9 97.7 90.0 99.1 93.9 100.5 96.4 102.0 97.4 103.5 97.3 104.9 96.5 106.3 95.3 107.8 94.3 109.2 93.6 110.7 93.5 112.2 93.7 113.6 94.3 115.0 95.0 116.5 95.5 118.0 95.7 119.4 95.4 120.8 94.9 122.3 94.0 123.8 92.9 125.2 91.9 126.7 91.1 128.1 90.5 129.6 90.1 131.0 90.0" stroke="#173551" stroke-width="2.1" opacity="1" fill="none"/><path d="M141 90L177 61" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M175.0 66.5L177 61L171.2 61.8" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M188 61L300 61" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/><path d="M189.0 61.0 190.4 60.9 191.8 60.5 193.1 59.9 194.5 59.2 195.9 58.3 197.2 57.3 198.6 56.2 200.0 55.2 201.4 54.2 202.8 53.4 204.1 52.8 205.5 52.5 206.9 52.4 208.2 52.6 209.6 53.2 211.0 54.2 212.4 55.4 213.8 57.0 215.1 58.9 216.5 61.0 217.9 63.3 219.2 65.7 220.6 68.1 222.0 70.4 223.4 72.6 224.8 74.7 226.1 76.4 227.5 77.8 228.9 78.8 230.2 79.3 231.6 79.3 233.0 78.9 234.4 78.0 235.8 76.6 237.1 74.7 238.5 72.5 239.9 69.9 241.2 67.1 242.6 64.1 244.0 61.0 245.4 57.9 246.8 54.9 248.1 52.1 249.5 49.5 250.9 47.3 252.2 45.4 253.6 44.0 255.0 43.1 256.4 42.7 257.8 42.7 259.1 43.2 260.5 44.2 261.9 45.6 263.2 47.3 264.6 49.4 266.0 51.6 267.4 53.9 268.8 56.3 270.1 58.7 271.5 61.0 272.9 63.1 274.2 65.0 275.6 66.6 277.0 67.8 278.4 68.8 279.8 69.4 281.1 69.6 282.5 69.5 283.9 69.2 285.2 68.6 286.6 67.8 288.0 66.8 289.4 65.8 290.8 64.7 292.1 63.7 293.5 62.8 294.9 62.1 296.2 61.5 297.6 61.1 299.0 61.0" stroke="#007971" stroke-width="2.25" opacity="1" fill="none"/><path d="M141 90L177 119" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><path d="M171.2 118.2L177 119L175.0 113.5" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><path d="M188 119L300 119" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/><path d="M189.0 119.0 190.4 119.0 191.8 118.9 193.1 118.8 194.5 118.6 195.9 118.5 197.2 118.5 198.6 118.9 200.0 119.5 201.4 120.4 202.8 121.3 204.1 122.1 205.5 122.5 206.9 122.3 208.2 121.3 209.6 119.5 211.0 117.2 212.4 114.6 213.8 112.3 215.1 110.7 216.5 110.4 217.9 111.5 219.2 114.1 220.6 118.0 222.0 122.5 223.4 126.9 224.8 130.6 226.1 132.6 227.5 132.7 228.9 130.4 230.2 126.2 231.6 120.5 233.0 114.2 234.4 108.4 235.8 103.9 237.1 101.8 238.5 102.2 239.9 105.3 241.2 110.7 242.6 117.3 244.0 124.3 245.4 130.5 246.8 134.8 248.1 136.7 249.5 135.8 250.9 132.3 252.2 126.9 253.6 120.5 255.0 114.2 256.4 108.9 257.8 105.4 259.1 104.2 260.5 105.3 261.9 108.5 263.2 112.9 264.6 117.8 266.0 122.5 267.4 126.1 268.8 128.2 270.1 128.7 271.5 127.6 272.9 125.4 274.2 122.5 275.6 119.6 277.0 117.2 278.4 115.5 279.8 114.7 281.1 114.7 282.5 115.5 283.9 116.6 285.2 117.8 286.6 118.8 288.0 119.5 289.4 119.8 290.8 119.9 292.1 119.7 293.5 119.4 294.9 119.2 296.2 119.1 297.6 119.0 299.0 119.0" stroke="#7242ab" stroke-width="2.25" opacity="1" fill="none"/><text x="160" y="164" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#49647a">Unknown path delays</text></svg><figcaption>Several delayed copies of each transmission can reach the same receiver.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>Separation and sample requirements</summary>
      <p>With independent isotropic, incoherent random codebooks and random message directions, my theorem gives high-probability recovery of the lifted matrices. For N = 4M + 1 and M &gt; 71, the within-user wraparound delay separation must be at least 1/M. The sufficient sample bound scales with the sum of each user’s path count times message length, with additional coherence, length-ratio and logarithmic factors. Separating the factors leaves a scaling ambiguity.</p>
      <div class="sc-work"><a href="/publications/#daei2025timely">Timely and Painless Breakups</a><small>IEEE TIT 2025</small></div>
      <div class="sc-work"><a href="/publications/#razavikia2023off">Off-grid blind deconvolution and demixing</a><small>IEEE GLOBECOM 2023</small></div>
    </details>
  </section>
  <section class="sd-topic" id="great" aria-labelledby="great-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">Geometry-Guided Reuse for Efficient Asynchronous Transmission</div>
    <h3 id="great-heading">GREAT — Geometry-guided waveform reuse for massive asynchronous connectivity</h3>
    <p class="sc-words">When users transmit simultaneously, the receiver must associate each message with its originating device. I developed GREAT to let angularly well-separated devices reuse waveform classes while protecting devices the array may confuse. In the guarded angular-interval model without repetitions, the minimum number of protected slot–class pairs equals the maximum number of overlapping intervals.</p>
    <div class="sc-meta">Single-author preprint · December 2026</div>
    <div class="sc-links"><a href="/assets/pdf/GREAT_Daei_v1.pdf" aria-label="Preprint PDF — Geometry-Guided Reuse for Efficient Asynchronous Transmission">Preprint PDF</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="The two devices seen in similar directions use different waveform classes. The third reuses class A." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M28 36L28 144" stroke="#173551" stroke-width="2" opacity="1" fill="none"/><rect x="24.5" y="32.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="44.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="56.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="68.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="80.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="92.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="104.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="116.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="128.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="140.6" width="7" height="6.8" rx="1.5" fill="#173551"/><path d="M28 89L232 42" stroke="#007971" stroke-width="2" opacity="1" fill="none"/><path d="M28 90L237 67" stroke="#7242ab" stroke-width="2" opacity="1" fill="none"/><path d="M28 90L204 139" stroke="#007971" stroke-width="2" opacity="1" fill="none"/><circle cx="232" cy="42" r="11" fill="#007971" opacity=".13"/><circle cx="232" cy="42" r="7" fill="#ffffff"/><circle cx="232" cy="42" r="5" fill="#007971"/><text x="250" y="46" font-family="system-ui,sans-serif" text-anchor="start" font-size="12" font-weight="550" fill="#007971">Class A</text><circle cx="237" cy="67" r="11" fill="#7242ab" opacity=".13"/><circle cx="237" cy="67" r="7" fill="#ffffff"/><circle cx="237" cy="67" r="5" fill="#7242ab"/><text x="255" y="71" font-family="system-ui,sans-serif" text-anchor="start" font-size="12" font-weight="550" fill="#7242ab">Class B</text><circle cx="204" cy="139" r="11" fill="#007971" opacity=".13"/><circle cx="204" cy="139" r="7" fill="#ffffff"/><circle cx="204" cy="139" r="5" fill="#007971"/><text x="222" y="143" font-family="system-ui,sans-serif" text-anchor="start" font-size="12" font-weight="550" fill="#007971">Class A</text><path d="M94.4 74A31 31 0 0 0 94.4 106" stroke="#49647a" stroke-width="1.6" opacity="0" fill="none"/><text x="28" y="165" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Array</text></svg><figcaption>The two green devices can share a waveform class. The close pair receive different classes.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>Why the overlap bound is tight</summary>
      <p>At an angle covered by several intervals, every overlapping device needs its own resource. Assigning intervals in order of their left endpoints attains that lower bound. In the guarded single-path model, fractional delays preserve waveform classes. Unequal arrival times can even restore angular identifiability for identical messages.</p>
      <div class="sc-work"><a href="/publications/#daei2026great">GREAT and asynchronous waveform reuse</a><small>Preprint 2026</small></div>
    </details>
  </section>
  <section class="sd-topic" id="good-sense" aria-labelledby="good-sense-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">GOOD SENSE · Award-winning research proposal</div>
    <h3 id="good-sense-heading">A proposal for scalable joint device detection and environmental sensing</h3>
    <p class="sc-words">Wireless transmissions can convey user messages and reveal objects through reflections. I proposed a receiver architecture that uses the same transmissions to identify active devices and sense the surroundings. Its design objective is to maintain reliable sensing as the number of registered but silent devices grows.</p>
    <div class="sc-meta">IEEE GLOBECOM · 2025 · Best Proposal for Industry Research Collaboration</div>
    <div class="sc-links"><a href="/assets/pdf/GOOD_SENSE_GLOBECOM_2025.pdf" aria-label="Proposal slides — GOOD SENSE · Award-winning research proposal">Proposal slides</a><a href="/talks/#good-sense" aria-label="Award and talk — GOOD SENSE · Award-winning research proposal">Award and talk</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="A receiver sees a direct transmission and a reflection from a nearby object." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M28 36L28 144" stroke="#173551" stroke-width="2" opacity="1" fill="none"/><rect x="24.5" y="32.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="44.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="56.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="68.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="80.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="92.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="104.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="116.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="128.6" width="7" height="6.8" rx="1.5" fill="#173551"/><rect x="24.5" y="140.6" width="7" height="6.8" rx="1.5" fill="#173551"/><text x="28" y="165" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Array</text><circle cx="86" cy="40" r="3.8" fill="#a8bdcc"/><circle cx="96" cy="124" r="3.8" fill="#a8bdcc"/><circle cx="165" cy="92" r="3.8" fill="#a8bdcc"/><circle cx="190" cy="150" r="3.8" fill="#a8bdcc"/><circle cx="224" cy="45" r="3.8" fill="#a8bdcc"/><circle cx="272" cy="100" r="3.8" fill="#a8bdcc"/><circle cx="274" cy="26" r="3.8" fill="#a8bdcc"/><circle cx="289" cy="142" r="3.8" fill="#a8bdcc"/><circle cx="142" cy="54" r="3.8" fill="#a8bdcc"/><path d="M242 132L34 91" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M39.5 89.0L34 91L38.3 94.9" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M242 132L179 45" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><path d="M184.4 47.3L179 45L179.5 50.8" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><path d="M179 45L34 86" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><path d="M38.0 81.8L34 86L39.6 87.5" stroke="#7242ab" stroke-width="1.65" opacity="1" fill="none"/><circle cx="242" cy="132" r="11" fill="#007971" opacity=".13"/><circle cx="242" cy="132" r="7" fill="#ffffff"/><circle cx="242" cy="132" r="5" fill="#007971"/><path d="M179 35l10 10-10 10-10-10z" fill="#7242ab"/><text x="173" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Object</text><text x="244" y="161" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#007971">Transmitter</text><text x="116" y="136" font-family="system-ui,sans-serif" text-anchor="middle" font-size="12" font-weight="550" fill="#007971">Direct path</text></svg><figcaption>One transmission can yield both a message and information about the surroundings.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>How to test this objective</summary>
      <p>The proposed test fixes the active transmitters, sensing scene, observation window and error targets, then varies the silent population. It asks whether the number of objects the receiver can reliably detect remains stable. This is a design objective of the proposal.</p>
    </details>
  </section>
  <section class="sd-topic" id="outliers" aria-labelledby="outliers-heading">
    <div class="sc-tag">Radar and spectral estimation</div>
    <h3 id="outliers-heading">Separating physical echoes from impulsive interference</h3>
    <p class="sc-words">Impulsive corruption can produce isolated samples that resemble target echoes. I worked on convex methods that model coherent spectral lines across recordings and sparse outliers separately. The resulting formulation estimates both from the same measurements, with guarantees depending on the signal, corruption and separation assumptions.</p>
    <div class="sc-meta">Signal Processing · 2023</div>
    <div class="sc-links"><a href="https://doi.org/10.1016/j.sigpro.2022.108786" aria-label="Demixing paper — Radar and spectral estimation">Demixing paper</a><a href="https://arxiv.org/abs/2004.00259" aria-label="Open version — Radar and spectral estimation">Open version</a></div>
    <details class="sc-more">
      <summary>Models and assumptions</summary>
      <p>The multiple-measurement formulation combines continuous spectral sparsity with a block-sparse corruption model. Related work recovers continuous time and frequency shifts and studies blind recovery when the transmitted waveform itself is unknown. The guarantees depend on separation and on the signal and corruption models.</p>
      <div class="sc-work"><a href="/publications/#maskan2023demixing">Demixing sines and spikes across multiple recordings</a><small>Signal Processing 2023</small></div>
      <div class="sc-work"><a href="/publications/#seidi2022novel">Target detection and impulsive noise suppression</a><small>IEEE CL 2022</small></div>
      <div class="sc-work"><a href="/publications/#safari2021off">Off-grid time and frequency shifts</a><small>Signal Processing 2021</small></div>
      <div class="sc-work"><a href="/publications/#bayat2020separating">Separating radar signals from impulsive noise</a><small>IEEE TCAS II 2021</small></div>
      <div class="sc-work"><a href="/publications/#sayyari2020blind">Blind two-dimensional super-resolution</a><small>IEEE SPL 2021</small></div>
    </details>
  </section>
  <div class="sc-group-end"><a href="#contributions-top">Back to topics ↑</a></div>
</div>
<div class="sc-group" id="recovery">
  <h2><span class="sc-no">04</span>Compressed sensing and inverse problems</h2>
  <section class="sd-topic" id="tv" aria-labelledby="tv-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">Living Near the Edge · Total variation</div>
    <h3 id="tv-heading">The geometry of jumps determines sample complexity</h3>
    <p class="sc-words">How many random linear measurements are needed to recover a piecewise-constant signal? I derived a formula that predicts the recovery threshold from the locations and directions of its jumps, in addition to their number. The numerical results show that the average prediction closely tracks the phase transition from failure to exact recovery.</p>
    <div class="sc-meta">IEEE Transactions on Information Theory · 2020</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/TIT.2019.2940673" aria-label="Paper — Living Near the Edge · Total variation">Paper</a><a href="https://arxiv.org/pdf/1909.03392#page=4" aria-label="Theorem 1 and Table I — Living Near the Edge · Total variation">Theorem 1 and Table I</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Predicted sample complexity for ten consecutive jumps at fixed locations. The estimate is 10 for ten rises and 32.04 for alternating rises and falls." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="19" y="26" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#007971">Ten consecutive rises</text><text x="300" y="26" font-family="system-ui,sans-serif" text-anchor="end" font-size="15" font-weight="550" fill="#007971">10</text><path d="M20 74h42v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15v-3.6h15H300" stroke="#007971" stroke-width="2.4" opacity="1" fill="none"/><text x="19" y="110" font-family="system-ui,sans-serif" text-anchor="start" font-size="13" font-weight="550" fill="#7242ab">Ten alternating jumps</text><text x="300" y="110" font-family="system-ui,sans-serif" text-anchor="end" font-size="15" font-weight="550" fill="#7242ab">32.04</text><path d="M20 157h42v-27h15v27h15v-27h15v27h15v-27h15v27h15v-27h15v27h15v-27h15v27h15H300" stroke="#7242ab" stroke-width="2.4" opacity="1" fill="none"/></svg><figcaption>Both signals have length 100 and jump at the same ten positions. Switching from a rising staircase to a zigzag more than triples the predicted sample complexity, from 10 to 32.04.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>Why a staircase and a zigzag differ</summary>
      <p>Total variation adds up the absolute differences between neighboring samples. The staircase <b>(0, 1, 2)</b> and the peak <b>(0, 1, 0)</b> both have total variation 2. Lower the middle value to 0.5. The staircase still has total variation 2, while the peak now has total variation 1. Flattening a peak can therefore offset an increase in variation elsewhere. For unique recovery, the measurements must distinguish the original signal from every alternative with equal or smaller total variation.</p>
      <p>My formula counts how often adjacent jumps continue in the same direction or reverse it. It also accounts for isolated jumps and jumps at the ends of the signal. These patterns let me estimate the statistical dimension of the descent cone from below. This dimension governs the recovery threshold when the measurement matrix has a uniformly random null space.</p>
      <p>Table I gives the two theoretical predictions shown here. Figures 2 and 3 compare the average prediction with the observed recovery threshold for signals of length 200 and 400 under Gaussian measurements.</p>
      <div class="sc-work"><a href="/publications/#daei2019living">Living Near the Edge</a><small>IEEE TIT 2020</small></div>
      <div class="sc-work"><a href="/publications/#daei2018sample">Sample complexity of total variation minimization</a><small>IEEE SPL 2018</small></div>
    </details>
  </section>
  <section class="sd-topic" id="phase-transition" aria-labelledby="phase-transition-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">Analysis sparsity · Conic geometry</div>
    <h3 id="phase-transition-heading">Quantifying the accuracy of compressed sensing phase-transition predictions</h3>
    <p class="sc-words">The statistical dimension of a descent cone predicts the recovery threshold for Gaussian measurements, but its commonly used upper estimate is often much easier to compute. I derived a bound on the gap between this estimate and the true statistical dimension under weak decomposability. The result gives conditions under which the normalized gap vanishes, including examples with redundant analysis operators where an earlier error bound is too loose.</p>
    <div class="sc-meta">IEEE Transactions on Information Theory · 2019</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/TIT.2019.2920640" aria-label="Paper — Analysis sparsity · Conic geometry">Paper</a><a href="https://arxiv.org/abs/1806.10583" aria-label="Open version — Analysis sparsity · Conic geometry">Open version</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="A schematic recovery probability curve, with the transition and its upper estimate marked on the horizontal axis." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><path d="M25 136L300 136" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><path d="M295.0 139.0L300 136L295.0 133.0" stroke="#49647a" stroke-width="1.65" opacity="1" fill="none"/><text x="163" y="165" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#49647a">Number of measurements</text><path d="M28 128C125 128 128 124 146 84S152 38 290 38" stroke="#007971" stroke-width="2.8" opacity="1" fill="none"/><path d="M146 85L146 136" stroke="#007971" stroke-width="1.7" opacity="1" fill="none" stroke-dasharray="3 4"/><path d="M202 40L202 136" stroke="#7242ab" stroke-width="1.7" opacity="1" fill="none" stroke-dasharray="3 4"/><path d="M174 100L148 100" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><path d="M153.0 97.0L148 100L153.0 103.0" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><path d="M174 100L200 100" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><path d="M195.0 103.0L200 100L195.0 97.0" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><text x="174" y="90" font-family="system-ui,sans-serif" text-anchor="middle" font-size="12" font-weight="550" fill="#173551">Gap</text><text x="90" y="60" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#007971">Threshold</text><path d="M124 64L146 85" stroke="#007971" stroke-width="1.3" opacity="1" fill="none"/><circle cx="146" cy="85" r="11" fill="#007971" opacity=".13"/><circle cx="146" cy="85" r="7" fill="#ffffff"/><circle cx="146" cy="85" r="5" fill="#007971"/><text x="239" y="22" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Upper bound</text><circle cx="202" cy="40" r="11" fill="#7242ab" opacity=".13"/><circle cx="202" cy="40" r="7" fill="#ffffff"/><circle cx="202" cy="40" r="5" fill="#7242ab"/></svg><figcaption>The gap measures how far the estimate can lie above the predicted transition. Schematic.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>When the normalized error vanishes</summary>
      <p>For Gaussian measurements, the statistical dimension δ of the descent cone predicts the phase transition. The estimate U exchanges the order of minimization and expectation. My bound controls U − δ under a weak decomposability condition and identifies regimes in which the error per dimension vanishes.</p>
      <div class="sc-work"><a href="/publications/#daei2019error">Error in phase transition computations</a><small>IEEE TIT 2019</small></div>
    </details>
  </section>
  <section class="sd-topic" id="priors" aria-labelledby="priors-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">Optimal weighting with prior information</div>
    <h3 id="priors-heading">Optimal recovery weights informed by prior knowledge</h3>
    <p class="sc-words">Different signal blocks can have different probabilities of being active. I derived optimal weights that convert these probabilities into recovery penalties, so more likely blocks are penalized less. Under the asymptotic Gaussian sensing assumptions, the optimally weighted joint recovery threshold matches the sum of the thresholds for recovering the groups separately.</p>
    <div class="sc-meta">IEEE Transactions on Signal Processing · 2019 and Signal Processing · 2026</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/TSP.2019.2931209" aria-label="Block sparsity — Optimal weighting with prior information">Block sparsity</a><a href="https://doi.org/10.1016/j.sigpro.2026.110673" aria-label="Weighted analysis — Optimal weighting with prior information">Weighted analysis</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="A block with higher prior activity typically receives a smaller penalty." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="160" y="24" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#49647a">Prior probabilities</text><text x="160" y="162" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#49647a">Recovery penalties</text><rect x="33" y="73.18" width="30" height="8.82" rx="3" fill="#007971"/><rect x="33" y="94" width="30" height="40.18" rx="3" fill="#7242ab"/><rect x="77" y="43.78" width="30" height="38.22" rx="3" fill="#007971"/><rect x="77" y="94" width="30" height="10.78" rx="3" fill="#7242ab"/><rect x="121" y="65.34" width="30" height="16.66" rx="3" fill="#007971"/><rect x="121" y="94" width="30" height="32.339999999999996" rx="3" fill="#7242ab"/><rect x="165" y="74.65" width="30" height="7.35" rx="3" fill="#007971"/><rect x="165" y="94" width="30" height="41.65" rx="3" fill="#7242ab"/><rect x="209" y="39.86" width="30" height="42.14" rx="3" fill="#007971"/><rect x="209" y="94" width="30" height="6.86" rx="3" fill="#7242ab"/><rect x="253" y="55.54" width="30" height="26.46" rx="3" fill="#007971"/><rect x="253" y="94" width="30" height="22.54" rx="3" fill="#7242ab"/><path d="M21 88L299 88" stroke="#a8bdcc" stroke-width="1" opacity="1" fill="none"/></svg><figcaption>Illustration of the weighting principle. More likely blocks receive less penalty.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>Assumptions and extensions</summary>
      <p>This comparison uses a fixed number of groups and a vanishing normalized error. The analysis also quantifies sensitivity to errors in the prior probabilities. In subsequent joint work on weighted ℓ₁ analysis, a computable bound on the expected measurement count requires just two summaries of the coefficient distribution, the probability of being nonzero and the expected sign.</p>
      <div class="sc-work"><a href="/publications/#daei2019exploiting">Exploiting prior information in block sparse signals</a><small>IEEE TSP 2019</small></div>
      <div class="sc-work"><a href="/publications/#daei2019distribution">Distribution-aware block-sparse recovery</a><small>IEEE SPL 2019</small></div>
      <div class="sc-work"><a href="/publications/#daei2018improved">Prior information for analysis-sparse vectors</a><small>IEEE SPL 2019</small></div>
      <div class="sc-work"><a href="/publications/#daei2017exploit">Prior information in low-complexity models</a><small>Preprint 2017</small></div>
      <div class="sc-work"><a href="/publications/#takbiri2026measuring">Distribution-aware weighted ℓ₁ analysis</a><small>Signal Processing 2026</small></div>
      <div class="sc-work"><a href="/publications/#takbiri2022distribution">Distribution-aware ℓ₁ analysis</a><small>Preprint 2022</small></div>
    </details>
  </section>
  <section class="sd-topic" id="one-bit" aria-labelledby="one-bit-heading">
    <div class="sc-tag">Adaptive one-bit sensing</div>
    <h3 id="one-bit-heading">Adaptive one-bit sensing with geometrically decreasing error bounds</h3>
    <p class="sc-words">A binary measurement reveals only whether a signal exceeds a chosen threshold. I contributed to an adaptive recovery method that updates these thresholds after each round. With enough Gaussian measurements per round, the high-probability reconstruction error bound for bounded dictionary-sparse signals decreases by a factor of two per round.</p>
    <div class="sc-meta">EURASIP Journal on Advances in Signal Processing · 2022</div>
    <div class="sc-links"><a href="https://doi.org/10.1186/s13634-022-00878-z" aria-label="Paper — Adaptive one-bit sensing">Paper</a><a href="https://arxiv.org/pdf/1805.07784" aria-label="Theorem 1 — Adaptive one-bit sensing">Theorem 1</a></div>
    <details class="sc-more">
      <summary>The error bound after T rounds</summary>
      <p>For bounded dictionary-sparse signals, the theorem gives a high-probability error bound proportional to 2<sup>−<i>T</i></sup> after T adaptive rounds. Each round requires a sufficient batch of Gaussian measurements.</p>
      <div class="sc-work"><a href="/publications/#beheshti2022adaptive">Adaptive recovery from binary measurements</a><small>EURASIP JASP 2022</small></div>
    </details>
  </section>
  <section class="sd-topic" id="matrix" aria-labelledby="matrix-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">Low-rank matrix recovery and completion</div>
    <h3 id="matrix-heading">Exploiting the geometry of prior subspaces in low-rank matrix recovery</h3>
    <p class="sc-words">Prior knowledge about a matrix can be accurate in some subspace directions and inaccurate in others. I contributed to a weighted nuclear norm that assigns different penalties to principal directions according to their alignment with the true subspaces. The resulting recovery guarantee quantifies the role of these angles, measurement noise and approximate low rank.</p>
    <div class="sc-meta">IEEE Transactions on Signal Processing · 2022</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/TSP.2022.3169896" aria-label="Paper — Low-rank matrix recovery and completion">Paper</a><a href="https://arxiv.org/abs/2005.10878" aria-label="Open version — Low-rank matrix recovery and completion">Open version</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two pairs of principal vectors have different angles." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="160" y="23" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Prior and true directions</text><path d="M31 123L139 123" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><path d="M134.0 126.0L139 123L134.0 120.0" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><path d="M31 123L116.53393400965861 98.40434727779387" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M112.6 102.7L116.53393400965861 98.40434727779387L110.9 96.9" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M67 123 A36 36 0 0 0 65.59799577918776 113.05119665169191" stroke="#7242ab" stroke-width="2.25" opacity="1" fill="none"/><circle cx="31" cy="123" r="3.4" fill="#173551"/><text x="76" y="155" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Close</text><path d="M185 123L293 123" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><path d="M288.0 126.0L293 123L288.0 120.0" stroke="#173551" stroke-width="1.65" opacity="1" fill="none"/><path d="M185 123L233.8333975917613 48.593687904553676" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M233.6 54.4L233.8333975917613 48.593687904553676L228.6 51.1" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M221 123 A36 36 0 0 0 204.75283498093717 92.90306477038126" stroke="#7242ab" stroke-width="2.25" opacity="1" fill="none"/><circle cx="185" cy="123" r="3.4" fill="#173551"/><text x="230" y="155" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#7242ab">Uncertain</text></svg><figcaption>Two principal angles can express very different levels of confidence in the same prior subspace.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>How principal angles enter recovery</summary>
      <p>The principal angles between the prior and the true row and column spaces quantify alignment. The resulting restricted-isometry condition accounts for noise and for a matrix that is only approximately low rank. The associated research spans matrix sensing, greedy recovery and completion from missing entries.</p>
      <div class="sc-work"><a href="/publications/#ardakani2022multi">Multi-weight nuclear norm minimization</a><small>IEEE TSP 2022</small></div>
      <div class="sc-work"><a href="/publications/#bayat2020optimal">Hybrid nuclear norm regularization</a><small>IEEE Access 2020</small></div>
      <div class="sc-work"><a href="/publications/#sadat2024subspace">Subspace-informed matrix completion</a><small>Preprint 2024</small></div>
      <div class="sc-work"><a href="/publications/#sadat2021multi">Matrix completion with multiple subspace weights</a><small>Preprint 2021</small></div>
      <div class="sc-work"><a href="/publications/#fazael2019greedy">Greedy matrix recovery with prior subspaces</a><small>Preprint 2019</small></div>
      <div class="sc-work"><a href="/publications/#daei2018optimal">Optimal weighting for low-rank recovery</a><small>Preprint 2018</small></div>
    </details>
  </section>
  <div class="sc-pair">
  <section class="sd-topic" id="imaging" aria-labelledby="imaging-heading">
    <div class="sc-tag">Computational imaging</div>
    <h3 id="imaging-heading">Reconstructing sharp binary shapes from blurred samples</h3>
    <p class="sc-words">Blur and coarse sampling obscure the boundaries of binary shapes. I contributed to a reconstruction approach that arranges unknown finer-grid pixels in a structured low-rank Hankel matrix. The formulation exploits this structure while fitting the available measurements in noiseless and noisy settings.</p>
    <div class="sc-meta">IEEE Transactions on Image Processing · 2020</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/TIP.2019.2950512" aria-label="Paper — Computational imaging">Paper</a></div>
    <details class="sc-more">
      <summary>Hankel structure</summary>
      <p>Overlapping blocks of pixels occupy repeated positions in the matrix. Algorithms based on alternating direction methods enforce the Hankel and low-rank structure while fitting the measurements in both noiseless and noisy settings.</p>
      <div class="sc-work"><a href="/publications/#razavikia2019reconstruction">Binary shapes from blurred images</a><small>IEEE TIP 2020</small></div>
    </details>
  </section>
  <section class="sd-topic" id="structure" aria-labelledby="structure-heading">
    <div class="sc-tag">Statistical signal processing</div>
    <h3 id="structure-heading">Identifying informative variables in sparse estimation</h3>
    <p class="sc-words">In sparse channel estimation, identifying which channel taps are active can simplify estimation of their amplitudes. I used noise statistics to guide that selection before fitting the amplitudes. Related work extends sparse variable selection to finding correlations between high-dimensional datasets through a small subset of variables.</p>
    <div class="sc-meta">LVA/ICA · 2015 and OpenReview preprint · 2025</div>
    <div class="sc-links"><a href="https://doi.org/10.1007/978-3-319-22482-4_40" aria-label="Channel estimation — Statistical signal processing">Channel estimation</a><a href="https://openreview.net/forum?id=3Zkyc6x6Uk" aria-label="Sparse CCA preprint — Statistical signal processing">Sparse CCA preprint</a></div>
    <details class="sc-more">
      <summary>Estimation methods</summary>
      <p>The channel estimator uses an approximate maximum a posteriori criterion followed by least squares. In later joint work on sparse canonical correlation, smooth approximations to the number of selected variables lead to an iterative minorization–maximization method.</p>
      <div class="sc-work"><a href="/publications/#daei2015map">Bayesian estimation of sparse channel order</a><small>LVA/ICA 2015</small></div>
      <div class="sc-work"><a href="/publications/#omati2025sparse">Sparse canonical correlation via smooth surrogates</a><small>Preprint 2025</small></div>
    </details>
  </section>
  </div>
  <div class="sc-group-end"><a href="#contributions-top">Back to topics ↑</a></div>
</div>
<div class="sc-group" id="information">
  <h2><span class="sc-no">05</span>Information theory and distributed computation</h2>
  <section class="sd-topic" id="computing" aria-labelledby="computing-heading">
    <div class="sc-tag">Distributed computing</div>
    <h3 id="computing-heading">Reducing distributed computation through sparse matrix factorization</h3>
    <p class="sc-words">Many requested functions can share the same intermediate calculations. I contributed to a formulation that maps the allocation of computations to servers into a sparse matrix factorization problem for linearly separable requests. This links each zero in the assignment to a potential reduction in computational workload.</p>
    <div class="sc-meta">IEEE Information Theory Workshop · 2023</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/ITW55543.2023.10160241" aria-label="Paper — Distributed computing">Paper</a><a href="https://arxiv.org/abs/2301.03448" aria-label="Open version — Distributed computing">Open version</a></div>
    <details class="sc-more">
      <summary>The factorization</summary>
      <p>For linearly separable requests, the two factors describe the operations performed at the servers and the combinations available to the users. Under sufficient sparsity, basis pursuit can recover a low-workload assignment. The companion study examines the communication cost.</p>
      <div class="sc-work"><a href="/publications/#khalesi2023multi">Distributed computing via compressed sensing</a><small>IEEE ITW 2023</small></div>
      <div class="sc-work"><a href="/publications/#hussein2024communication">Communication-efficient computing via matrix factorization</a><small>IEEE CL 2024</small></div>
    </details>
  </section>
  <div class="sc-group-end"><a href="#contributions-top">Back to topics ↑</a></div>
</div>
<div class="sc-group" id="privacy-research">
  <h2><span class="sc-no">06</span>Privacy</h2>
  <section class="sd-topic" id="privacy" aria-labelledby="privacy-heading">
    <div class="sc-split"><div>
    <div class="sc-tag">Sparse point-wise privacy leakage</div>
    <h3 id="privacy-heading">Fundamental utility limits under sparse privacy leakage</h3>
    <p class="sc-words">A privacy mechanism may need to limit both the number of sensitive outcomes affected by a disclosure and the information revealed about them. I contributed to a sparse point-wise privacy criterion that captures these two restrictions. In the high-privacy quadratic model with an invertible leakage matrix, two equally likely output symbols suffice to attain optimal utility.</p>
    <div class="sc-meta">IEEE International Symposium on Information Theory · 2026</div>
    <div class="sc-links"><a href="https://doi.org/10.1109/ISIT62367.2026.11653658" aria-label="ISIT paper — Sparse point-wise privacy leakage">ISIT paper</a><a href="https://arxiv.org/abs/2601.07523" aria-label="Open version — Sparse point-wise privacy leakage">Open version</a></div>
    </div>
    <figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Only two posterior probabilities change in this schematic example. Two outputs occur with equal probability." width="100%" style="display:block;height:auto" stroke-linecap="round" stroke-linejoin="round"><text x="90" y="22" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Sensitive outcomes</text><text x="254" y="22" font-family="system-ui,sans-serif" text-anchor="middle" font-size="13" font-weight="550" fill="#173551">Release</text><path d="M20 41L121 41" stroke="#a8bdcc" stroke-width="1" opacity="0.6" fill="none"/><circle cx="68" cy="41" r="3" fill="#49647a"/><circle cx="68" cy="41" r="3.6" fill="#007971"/><path d="M20 59L121 59" stroke="#a8bdcc" stroke-width="1" opacity="0.6" fill="none"/><circle cx="68" cy="59" r="3" fill="#49647a"/><path d="M68 59L92 59" stroke="#7242ab" stroke-width="3" opacity="1" fill="none"/><circle cx="92" cy="59" r="4" fill="#7242ab"/><path d="M101 59L192 95" stroke="#7242ab" stroke-width="1.3" opacity="0.75" fill="none"/><path d="M20 77L121 77" stroke="#a8bdcc" stroke-width="1" opacity="0.6" fill="none"/><circle cx="68" cy="77" r="3" fill="#49647a"/><circle cx="68" cy="77" r="3.6" fill="#007971"/><path d="M20 95L121 95" stroke="#a8bdcc" stroke-width="1" opacity="0.6" fill="none"/><circle cx="68" cy="95" r="3" fill="#49647a"/><circle cx="68" cy="95" r="3.6" fill="#007971"/><path d="M20 113L121 113" stroke="#a8bdcc" stroke-width="1" opacity="0.6" fill="none"/><circle cx="68" cy="113" r="3" fill="#49647a"/><circle cx="68" cy="113" r="3.6" fill="#007971"/><path d="M20 131L121 131" stroke="#a8bdcc" stroke-width="1" opacity="0.6" fill="none"/><circle cx="68" cy="131" r="3" fill="#49647a"/><path d="M68 131L44 131" stroke="#7242ab" stroke-width="3" opacity="1" fill="none"/><circle cx="44" cy="131" r="4" fill="#7242ab"/><path d="M53 131L192 95" stroke="#7242ab" stroke-width="1.3" opacity="0.75" fill="none"/><path d="M20 149L121 149" stroke="#a8bdcc" stroke-width="1" opacity="0.6" fill="none"/><circle cx="68" cy="149" r="3" fill="#49647a"/><circle cx="68" cy="149" r="3.6" fill="#007971"/><circle cx="192" cy="95" r="4" fill="#7242ab"/><path d="M192 95L241 61" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M238.6 66.3L241 61L235.2 61.4" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M192 95L241 129" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><path d="M235.2 128.6L241 129L238.6 123.7" stroke="#007971" stroke-width="1.65" opacity="1" fill="none"/><circle cx="257" cy="61" r="11" fill="#007971" opacity=".13"/><circle cx="257" cy="61" r="7" fill="#ffffff"/><circle cx="257" cy="61" r="5" fill="#007971"/><circle cx="257" cy="129" r="11" fill="#007971" opacity=".13"/><circle cx="257" cy="129" r="7" fill="#ffffff"/><circle cx="257" cy="129" r="5" fill="#007971"/><text x="282" y="65" font-family="system-ui,sans-serif" text-anchor="middle" font-size="16" font-weight="550" fill="#007971">½</text><text x="282" y="134" font-family="system-ui,sans-serif" text-anchor="middle" font-size="16" font-weight="550" fill="#007971">½</text></svg><figcaption>A disclosure can change a few probabilities while leaving the others intact. Illustrative example.</figcaption></figure>
    </div>
    <details class="sc-more">
      <summary>Conditions for optimality</summary>
      <p>The local approximation turns the design into a sparse Rayleigh-quotient problem. Once the sparsity budget covers a dominant feasible spectral direction, the unrestricted optimum is attainable. Related work studies the support size needed for discrete privacy mechanisms and how to divide a privacy budget across several tasks.</p>
      <div class="sc-work"><a href="/publications/#zamani2026sparse">Sparse point-wise privacy leakage</a><small>IEEE ISIT 2026</small></div>
      <div class="sc-work"><a href="/publications/#zamani2026sparselaplace">Sparse discrete Laplace and Gaussian mechanisms</a><small>IEEE ITW 2026</small></div>
      <div class="sc-work"><a href="/publications/#zamani2026realizable">Realizable additive design for private semantic communication</a><small>IEEE SPAWC 2026</small></div>
      <div class="sc-work"><a href="/publications/#zamani2025unified">Joint semantic and privacy design</a><small>IEEE SPAWC 2025</small></div>
      <div class="sc-work"><a href="/publications/#zamani2024multi">Multi-task private semantic communication</a><small>IEEE ISIT 2024</small></div>
      <div class="sc-work"><a href="/publications/#zamani2024semantic">Semantic communications with privacy constraints</a><small>IZS 2024</small></div>
    </details>
  </section>
  <div class="sc-group-end"><a href="#contributions-top">Back to topics ↑</a></div>
</div>
<div class="sc-group" id="quantum-research">
  <h2><span class="sc-no">07</span>Quantum signal processing</h2>
  <section class="sd-topic" id="quantum" aria-labelledby="quantum-heading">
    <div class="sc-tag">Quantum signal processing · Q-SPARSE</div>
    <h3 id="quantum-heading">Quantum subspace methods for continuous range-angle estimation</h3>
    <p class="sc-words">Locating a source using covariance eigenspaces can require preparing many eigenvectors. I contributed to Q-SPARSE, which encodes candidate source wavefronts as quantum states. Spectral filtering then evaluates their overlap with the signal subspace without first preparing every covariance eigenvector.</p>
    <div class="sc-meta">Preprints · 2026</div>
    <div class="sc-links"><a href="https://arxiv.org/abs/2609.38500" aria-label="Q-SPARSE — Quantum signal processing · Q-SPARSE">Q-SPARSE</a><a href="https://arxiv.org/abs/2612.23260" aria-label="Finite-shot analysis — Quantum signal processing · Q-SPARSE">Finite-shot analysis</a><a href="https://arxiv.org/abs/2611.16049" aria-label="Waveform design — Quantum signal processing · Q-SPARSE">Waveform design</a></div>
    <details class="sc-more">
      <summary>Measurement uncertainty</summary>
      <p>The follow-up analysis separates the information in the antenna snapshots from the extra uncertainty introduced by a finite number of quantum readouts. A complementary study bounds how much arrival time and transverse wave number can reveal about each other using two uncertainty products.</p>
      <div class="sc-work"><a href="/publications/#laskar2026q">Q-SPARSE and quantum subspace projection</a><small>Preprint 2026</small></div>
      <div class="sc-work"><a href="/publications/#laskar2026qsparsefiltering">Spectral filtering with unknown eigenstates</a><small>Preprint 2026</small></div>
      <div class="sc-work"><a href="/publications/#laskar2026operator">Operator uncertainty and cross-domain information</a><small>Preprint 2026</small></div>
      <div class="sc-work"><a href="/publications/#laskar2026quantumroadmap">Quantum machine learning, its promise and limits</a><small>Preprint 2026</small></div>
    </details>
  </section>
  <div class="sc-group-end"><a href="#contributions-top">Back to topics ↑</a></div>
</div>
<nav class="sc-footer" aria-label="More on my research">
  <a href="/projects/">Research directions →</a>
  <a href="/publications/">All publications →</a>
  <a href="/talks/">Talks and slides →</a>
</nav>
</div>

<script>
  (() => {
    const byId = (id) => document.getElementById(id);
    const slider = byId('sinr-spread');
    if (!slider) return;
    const mean = 3;
    const baseline = Math.log2(1 + mean);
    const updateRates = () => {
      const d = Number(slider.value);
      const low = mean - d;
      const high = mean + d;
      const variance = d * d;
      const lowRate = Math.log2(1 + low);
      const highRate = Math.log2(1 + high);
      const exact = (lowRate + highRate) / 2;
      const correction = variance / (2 * Math.LN2 * (1 + mean) ** 2);
      const estimate = baseline - correction;
      const firstError = Math.abs(baseline - exact);
      const correctedError = Math.abs(estimate - exact);
      const lowLabel = Number(low.toFixed(2));
      const highLabel = Number(high.toFixed(2));
      const varLabel = Number(variance.toFixed(4));
      slider.setAttribute('aria-valuetext', 'SINR levels ' + lowLabel + ' and ' + highLabel + ', variance ' + varLabel);
      byId('rate-low').textContent = lowLabel;
      byId('rate-high').textContent = highLabel;
      byId('rate-variance').textContent = varLabel;
      byId('rate-low-r').textContent = lowRate.toFixed(3);
      byId('rate-high-r').textContent = highRate.toFixed(3);
      byId('rate-penalty').textContent = correction.toFixed(d && correction < 0.001 ? 5 : 3);
      byId('rate-est').textContent = estimate.toFixed(3);
      byId('rate-true').textContent = exact.toFixed(3);
      byId('rate-exact-formula').textContent = '(' + lowRate.toFixed(3) + ' + ' + highRate.toFixed(3) + ') / 2';
      byId('rate-est-bar').style.width = (100 * estimate / baseline) + '%';
      byId('rate-true-bar').style.width = (100 * exact / baseline) + '%';
      const result = byId('rate-result');
      if (d === 0) {
        result.textContent = 'The SINR is constant. The variance correction is zero and all three rates coincide.';
      } else if (firstError < 0.001) {
        result.textContent = 'With such small fluctuations, both predictions are within 0.001 bits/s/Hz of the actual average.';
      } else {
        const residual = correctedError < 0.001 ? 'less than 0.001' : correctedError.toFixed(3);
        const improvement = 100 * (1 - correctedError / firstError);
        result.textContent = 'Prediction error drops from ' + firstError.toFixed(3) + ' to ' + residual + ' bits/s/Hz, a reduction of ' + improvement.toFixed(1) + '% in this example.';
      }
    };
    slider.addEventListener('input', updateRates);
    updateRates();
  })();
</script>

<script defer src="/assets/paper-citations.js"></script>
