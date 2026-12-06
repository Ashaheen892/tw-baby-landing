import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.by-bq { max-width: 880px; margin-inline: auto; padding: 10px clamp(16px, 3vw, 30px); border-radius: 40px; background: var(--card); }
.by-bq details + details { border-top: 2px dashed var(--line); }
.by-bq summary { list-style: none; display: grid; grid-template-columns: 40px 1fr auto; gap: 14px; align-items: center; padding: 18px 0; cursor: pointer; font-weight: 700; }
.by-bq summary::-webkit-details-marker { display: none; }
.by-bq summary span { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--soft); color: var(--accent); }
.by-bq details[open] summary span { background: var(--accent); color: #fff; }
.by-bq summary::after { content: "⌄"; color: var(--muted); font-size: 1.2rem; transition: transform .3s; }
.by-bq details[open] summary::after { transform: rotate(180deg); }
.by-bq p { padding: 0 0 18px; padding-inline-start: 54px; color: var(--ink-soft); }`;

export default class BabyFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-baby-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="by-bq by-rev">${items.map((row, at) => html`<details ?open=${at === 0}>
          <summary><span>${localDigits(at + 1)}</span>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
