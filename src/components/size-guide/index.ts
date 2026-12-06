import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.by-sg { display: grid; gap: 22px; max-width: 980px; margin-inline: auto; padding: clamp(22px, 4vw, 40px); border-radius: 40px; background: var(--card); }
.by-sg-top { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 16px; }
.by-sg-age { display: grid; }
.by-sg-age small { color: var(--muted); }
.by-sg-age output { font-family: var(--display); font-size: 2.6rem; line-height: 1.1; color: var(--accent); }
.by-sg-size { display: grid; place-items: center; min-width: 150px; padding: 14px 22px; border-radius: 30px; background: var(--accent-2); color: #1f3b36; text-align: center; }
.by-sg-size b { font-family: var(--display); font-size: 2.2rem; line-height: 1.1; }
.by-sg input { width: 100%; accent-color: var(--accent); height: 30px; }
.by-sg-scale { display: grid; grid-template-columns: repeat(var(--n), 1fr); gap: 4px; }
.by-sg-scale span { padding: 8px 4px; border-radius: 14px; background: var(--soft); text-align: center; font-size: .76rem; color: var(--muted); }
.by-sg-scale span.is-on { background: var(--accent); color: #fff; font-weight: 700; }
.by-sg-facts { display: flex; flex-wrap: wrap; gap: 10px; }
.by-sg-facts span { padding: 8px 16px; border-radius: 999px; border: 2px dashed var(--line); font-size: .88rem; }`;

export default class SizeGuide extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private age = -1;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-size-guide", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const sizes = rows<Record<string, any>>(cfg, "sizes")
      .map((row) => ({ label: localizedString(row.label), from: numOf(row.from), to: numOf(row.to, 3), height: localizedString(row.height), weight: localizedString(row.weight) }))
      .filter((row) => row.label).sort((a, b) => a.from - b.from);
    const top = Math.max(12, ...sizes.map((row) => row.to));
    const age = this.age >= 0 ? this.age : numOf(cfg.start, 6);
    const size = sizes.find((row) => age >= row.from && age < row.to) || sizes[sizes.length - 1];
    const months = (n: number) => n === 0 ? t({ ar: "حديث الولادة", en: "Newborn" }) : t({ ar: `${localDigits(n)} ${n <= 10 && n > 2 ? "أشهر" : "شهراً"}`, en: `${n} months` });
    return html`<section id="size" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">
        ${heading(cfg)}
        ${size ? html`<div class="by-sg by-rev">
          <div class="by-sg-top" aria-live="polite">
            <p class="by-sg-age"><small>${t({ ar: "عمر طفلك", en: "Baby's age" })}</small><output>${months(age)}</output></p>
            <p class="by-sg-size"><small>${t({ ar: "المقاس", en: "Size" })}</small><b>${size.label}</b></p>
          </div>
          <input type="range" min="0" max=${top} .value=${String(age)} aria-label=${t({ ar: "العمر بالأشهر", en: "Age in months" })} @input=${(e: Event) => { this.age = Number((e.target as HTMLInputElement).value); }} />
          <div class="by-sg-scale" style=${`--n:${sizes.length}`}>${sizes.map((row) => html`<span class=${row === size ? "is-on" : ""}>${row.label}</span>`)}</div>
          <div class="by-sg-facts">${size.height ? html`<span>${t({ ar: "الطول", en: "Height" })}: ${size.height}</span>` : nothing}${size.weight ? html`<span>${t({ ar: "الوزن", en: "Weight" })}: ${size.weight}</span>` : nothing}</div>
          ${localizedString(cfg.note) ? html`<p class="by-hint">${localizedString(cfg.note)}</p>` : nothing}
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
