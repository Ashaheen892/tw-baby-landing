import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.by-sc { display: grid; gap: 14px; max-width: 900px; margin-inline: auto; }
.by-sc-row { display: grid; grid-template-columns: 110px 1fr auto; gap: 14px; align-items: center; }
.by-sc-row > b { font-size: .92rem; }
.by-sc-bar { display: flex; height: 34px; border-radius: 999px; overflow: hidden; background: var(--soft); }
.by-sc-bar span { display: grid; place-items: center; width: var(--w); font-size: .76rem; font-weight: 700; white-space: nowrap; }
.by-sc-bar .n { background: var(--ink); color: var(--page); }
.by-sc-bar .d { background: var(--accent-2); color: #1f3b36; }
.by-sc-row > small { min-width: 56px; color: var(--muted); text-align: end; }
.by-sc-key { display: flex; justify-content: center; gap: 18px; margin-top: 16px; font-size: .86rem; }
.by-sc-key span::before { content: ""; display: inline-block; width: 14px; height: 14px; margin-inline-end: 6px; vertical-align: -2px; border-radius: 50%; background: var(--ink); }
.by-sc-key span + span::before { background: var(--accent-2); }`;

export default class SleepChart extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-sleep-chart", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ age: localizedString(row.age), night: numOf(row.night), day: numOf(row.day) })).filter((row) => row.age);
    const h = t({ ar: "س", en: "h" });
    return html`<section id="sleep" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="by-sc">${items.map((row, i) => html`<div class="by-sc-row by-rev" style=${`--i:${i}`}>
          <b>${row.age}</b>
          <span class="by-sc-bar"><span class="n" style=${`--w:${(row.night / 24) * 100}%`}>${localDigits(row.night)} ${h}</span><span class="d" style=${`--w:${(row.day / 24) * 100}%`}>${row.day ? `${localDigits(row.day)} ${h}` : ""}</span></span>
          <small>${localDigits(row.night + row.day)} ${h}</small>
        </div>`)}</div>
        <p class="by-sc-key"><span>${t({ ar: "نوم الليل", en: "Night sleep" })}</span><span>${t({ ar: "قيلولة النهار", en: "Day naps" })}</span></p>
        ${localizedString(cfg.note) ? html`<p class="by-hint" style="text-align:center">${localizedString(cfg.note)}</p>` : nothing}` : emptyCopy()}
      </div>
    </section>`;
  }
}
