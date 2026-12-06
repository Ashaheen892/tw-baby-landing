import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.by-gs { display: grid; gap: 24px; }
@container (min-width: 900px) { .by-gs { grid-template-columns: 1.2fr .8fr; align-items: start; } }
.by-gs-items { display: grid; gap: 10px; }
.by-gs-row { display: grid; grid-template-columns: 70px 1fr auto; gap: 14px; align-items: center; padding: 10px; padding-inline-end: 14px; border-radius: 26px; background: var(--card); }
.by-gs-row figure { width: 70px; height: 70px; border-radius: 22px; overflow: hidden; background: var(--soft); }
.by-gs-row img { width: 100%; height: 100%; object-fit: cover; }
.by-gs-row small { display: block; color: var(--muted); }
.by-gs-step { display: inline-flex; align-items: center; gap: 4px; padding: 4px; border-radius: 999px; background: var(--soft); }
.by-gs-step button { width: 34px; height: 34px; border: 0; border-radius: 50%; background: var(--card); color: var(--ink); font-size: 1.1rem; cursor: pointer; }
.by-gs-step b { min-width: 24px; text-align: center; }
.by-gs-box { position: sticky; top: 100px; display: grid; gap: 16px; padding: 24px; border-radius: 32px; background: var(--b, var(--accent)); color: #fff; }
.by-gs-lid { height: 34px; margin: -8px -8px 0; border-radius: 14px; background: rgba(255,255,255,.25); position: relative; }
.by-gs-lid::after { content: ""; position: absolute; left: 50%; top: -14px; width: 46px; height: 26px; margin-left: -23px; border-radius: 50% 50% 0 0; border: 5px solid rgba(255,255,255,.7); border-bottom: 0; }
.by-gs-chips { display: flex; flex-wrap: wrap; gap: 6px; min-height: 40px; }
.by-gs-chips span { padding: 4px 12px; border-radius: 999px; background: rgba(255,255,255,.22); font-size: .8rem; }
.by-gs-colors { display: flex; gap: 8px; }
.by-gs-colors button { width: 32px; height: 32px; border-radius: 50%; border: 3px solid rgba(255,255,255,.6); cursor: pointer; }
.by-gs-colors button.is-on { border-color: #fff; box-shadow: 0 0 0 3px rgba(0,0,0,.15); }
.by-gs-box strong { font-size: 1.6rem; }`;

export default class GiftSet extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private qty: Record<number, number> = { 0: 1, 1: 1 };
  @state() private box = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-gift-set", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const boxes = rows<Record<string, any>>(cfg, "boxes").map((row) => ({ name: localizedString(row.name), color: String(row.color || "#f08a7e") })).filter((row) => row.name);
    const bi = Math.min(this.box, Math.max(0, boxes.length - 1));
    const count = (i: number) => this.qty[i] || 0;
    const set = (i: number, d: number) => { this.qty = { ...this.qty, [i]: Math.max(0, Math.min(9, count(i) + d)) }; };
    const total = items.reduce((sum, row, i) => sum + row.price * count(i), 0) + numOf(cfg.box_price);
    return html`<section id="gift" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="by-gs">
          <div class="by-gs-items">${items.map((row, i) => html`<div class="by-gs-row by-rev" style=${`--i:${i % 4}`}>
            <figure>${img(row.image, row.name)}</figure>
            <div><b>${row.name}</b><small>${row.note} · ${priceText(row.price)}</small></div>
            <span class="by-gs-step"><button type="button" aria-label=${t({ ar: "أقل", en: "Less" })} @click=${() => set(i, -1)}>−</button><b>${localDigits(count(i))}</b><button type="button" aria-label=${t({ ar: "أكثر", en: "More" })} @click=${() => set(i, 1)}>+</button></span>
          </div>`)}</div>
          <aside class="by-gs-box by-rev" style=${boxes[bi] ? `--b:${boxes[bi].color}` : ""} aria-live="polite">
            <span class="by-gs-lid" aria-hidden="true"></span>
            <b>${localizedString(cfg.box_title)}</b>
            <div class="by-gs-chips">${items.flatMap((row, i) => count(i) ? [html`<span>${localDigits(count(i))} × ${row.name}</span>`] : [])}</div>
            ${boxes.length > 1 ? html`<div class="by-gs-colors" role="radiogroup">${boxes.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === bi ? "true" : "false"} aria-label=${row.name} class=${i === bi ? "is-on" : ""} style=${`background:${row.color}`} @click=${() => { this.box = i; }}></button>`)}</div>` : nothing}
            <strong>${priceText(total)}</strong>
            ${renderCta(cfg.button, String(cfg.url || ""), "light")}
          </aside>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
