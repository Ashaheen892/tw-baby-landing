import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.by-ch { position: relative; overflow: hidden; text-align: center; }
.by-ch-copy { display: grid; justify-items: center; gap: 14px; max-width: 780px; margin-inline: auto; }
.by-ch-badge { display: inline-flex; align-items: center; gap: 8px; padding: 8px 18px; border-radius: 999px; background: color-mix(in srgb, var(--accent-2) 25%, var(--card)); font-size: .86rem; font-weight: 600; }
.by-ch-title { font-family: var(--display); font-weight: 700; font-size: clamp(2.4rem, 6vw, 4.4rem); line-height: 1.3; }
.by-ch-title em { font-style: normal; color: var(--accent); }
.by-ch-buy { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 16px; margin-top: 6px; }
.by-ch-buy strong { font-size: 1.5rem; }
.by-ch-art { position: relative; width: min(100%, 760px); margin: 40px auto 0; }
.by-ch-cloud { aspect-ratio: 100 / 64; -webkit-mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 64'><path d='M22 62C10 62 2 54 2 44c0-9 7-17 16-18C20 13 31 4 44 4c11 0 20 6 24 15 2-1 5-1 7-1 12 0 22 9 22 21 0 13-10 23-23 23z'/></svg>") center / contain no-repeat; mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 64'><path d='M22 62C10 62 2 54 2 44c0-9 7-17 16-18C20 13 31 4 44 4c11 0 20 6 24 15 2-1 5-1 7-1 12 0 22 9 22 21 0 13-10 23-23 23z'/></svg>") center / contain no-repeat; background: var(--soft); }
.by-ch-cloud img { width: 100%; height: 100%; object-fit: cover; }
.by-ch-tag { position: absolute; display: grid; gap: 2px; padding: 12px 18px; border-radius: 22px; background: var(--card); box-shadow: 0 20px 34px -24px rgba(46,53,80,.45); font-size: .84rem; text-align: start; }
.by-ch-tag b { font-size: 1.05rem; color: var(--accent); }
.by-ch-tag:nth-of-type(1) { top: 8%; inset-inline-start: -2%; transform: rotate(-4deg); }
.by-ch-tag:nth-of-type(2) { bottom: 6%; inset-inline-end: -2%; transform: rotate(3deg); }
.by-ch-star { position: absolute; width: 26px; height: 26px; background: var(--accent-2); clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); animation: by-twinkle 3s ease-in-out infinite; }
.by-ch-star.a { top: 18%; inset-inline-end: 8%; }
.by-ch-star.b { top: 40%; inset-inline-start: 6%; width: 18px; height: 18px; background: var(--accent); animation-delay: -1s; }
.by-ch-star.c { top: 12%; inset-inline-start: 22%; width: 14px; height: 14px; animation-delay: -2s; }
@keyframes by-twinkle { 50% { transform: scale(.6) rotate(30deg); opacity: .6; } }
@container (max-width: 640px) { .by-ch-tag { display: none; } }`;

export default class CradleHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-cradle-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const tags = rows<Record<string, any>>(cfg, "tags").map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) })).filter((row) => row.value).slice(0, 2);
    return html`<section class=${`by-root by-sec by-ch ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <span class="by-ch-star a" aria-hidden="true"></span><span class="by-ch-star b" aria-hidden="true"></span><span class="by-ch-star c" aria-hidden="true"></span>
      <div class="by-wrap">
        <div class="by-ch-copy by-rev">
          ${localizedString(cfg.badge) ? html`<span class="by-ch-badge">${localizedString(cfg.badge)}</span>` : nothing}
          <h1 class="by-ch-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="by-lead">${localizedString(cfg.text)}</p>` : nothing}
          <div class="by-ch-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
        </div>
        <div class="by-ch-art by-rev" style="--i:1">
          <figure class="by-ch-cloud">${img(cfg.image, title)}</figure>
          ${tags.map((row) => html`<span class="by-ch-tag"><b>${row.value}</b>${row.label}</span>`)}
        </div>
      </div>
    </section>`;
  }
}
