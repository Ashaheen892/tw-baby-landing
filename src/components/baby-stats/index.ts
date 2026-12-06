import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.by-bs { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.by-bs-cloud { display: grid; place-content: center; justify-items: center; aspect-ratio: 100 / 64; padding: 18px 16px 8px; text-align: center; background: var(--c); -webkit-mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 64'><path d='M22 62C10 62 2 54 2 44c0-9 7-17 16-18C20 13 31 4 44 4c11 0 20 6 24 15 2-1 5-1 7-1 12 0 22 9 22 21 0 13-10 23-23 23z'/></svg>") center / contain no-repeat; mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 64'><path d='M22 62C10 62 2 54 2 44c0-9 7-17 16-18C20 13 31 4 44 4c11 0 20 6 24 15 2-1 5-1 7-1 12 0 22 9 22 21 0 13-10 23-23 23z'/></svg>") center / contain no-repeat; color: #2e3550; }
.by-bs-cloud b { font-family: var(--display); font-size: 2.2rem; line-height: 1.1; }
.by-bs-cloud span { font-size: .82rem; }`;

export default class BabyStats extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".by-bs-cloud b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-baby-stats", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const tones = ["#ffd3c9", "#cdebe5", "#e3dcf7", "#fde7b4", "#d6e8fb", "#f8d7e6"];
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="by-bs">${items.map((row, at) => html`<div class="by-bs-cloud by-rev" style=${`--i:${at};--c:${tones[at % tones.length]}`}><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
