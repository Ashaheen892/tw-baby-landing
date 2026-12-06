import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.by-bp { display: grid; gap: 24px; align-items: center; }
@container (min-width: 880px) { .by-bp { grid-template-columns: .9fr 1.1fr; } }
.by-bp-copy p:last-child { margin-top: 10px; color: var(--ink-soft); }
.by-bp-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 10px; }
.by-bp-item { display: flex; align-items: center; gap: 12px; padding: 10px; padding-inline-end: 18px; border-radius: 999px; background: var(--card); color: var(--ink); }
.by-bp-item > span { display: grid; place-items: center; flex: none; width: 46px; height: 46px; border-radius: 50%; background: var(--soft); color: var(--accent); font-weight: 800; }
.by-bp-item img { max-height: 32px; width: auto; }
.by-bp-item small { display: block; color: var(--muted); font-size: .78rem; }`;

export default class BabyPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-baby-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<span aria-hidden="true">${row.name.slice(0, 1)}</span><div>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}</div>`;
    return html`<section id="partners" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap by-bp">
        <div class="by-bp-copy by-rev">
          ${localizedString(cfg.kicker) ? html`<p class="by-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="by-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="by-bp-list by-rev" style="--i:1">${items.map((row) => row.url
          ? html`<a class="by-bp-item" href=${row.url}>${inner(row)}</a>`
          : html`<div class="by-bp-item">${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
