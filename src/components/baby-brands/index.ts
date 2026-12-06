import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.by-bb { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px 26px; }
.by-bb-item { display: grid; justify-items: center; gap: 8px; width: 150px; text-align: center; color: var(--ink); transition: transform .3s; }
.by-bb-item:nth-child(odd) { transform: rotate(-4deg); }
.by-bb-item:nth-child(even) { transform: rotate(3deg) translateY(16px); }
.by-bb-item:hover { transform: rotate(0) scale(1.05); }
.by-bb-item figure { width: 140px; height: 140px; border-radius: 50%; overflow: hidden; background: var(--soft); border: 6px solid var(--card); box-shadow: 0 0 0 2px var(--line), 0 16px 26px -20px rgba(0,0,0,.4); }
.by-bb-item img { width: 100%; height: 100%; object-fit: cover; }
.by-bb-item figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 2.6rem; color: var(--accent); }
.by-bb-item b { padding: 2px 14px; border-radius: 999px; background: var(--card); font-size: .92rem; }
.by-bb-item small { color: var(--muted); font-size: .78rem; }`;

export default class BabyBrands extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-baby-brands", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="by-bb">${items.map((row, at) => row.url
          ? html`<a class="by-bb-item by-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="by-bb-item by-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
