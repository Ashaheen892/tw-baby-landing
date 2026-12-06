import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.by-fp { display: grid; gap: 28px; align-items: center; }
@container (min-width: 900px) { .by-fp { grid-template-columns: 1fr 1fr; } }
.by-fp-art { position: relative; }
.by-fp-art figure { aspect-ratio: 1; border-radius: 48% 52% 46% 54% / 54% 46% 54% 46%; overflow: hidden; background: var(--soft); }
.by-fp-art img { width: 100%; height: 100%; object-fit: cover; }
.by-fp-lens { position: absolute; inset-inline-end: 0; bottom: 4%; display: grid; place-items: center; width: 150px; height: 150px; border-radius: 50%; background: var(--card); box-shadow: 0 0 0 8px color-mix(in srgb, var(--accent-2) 40%, transparent); text-align: center; font-size: .82rem; padding: 18px; }
.by-fp-lens b { display: block; font-family: var(--display); font-size: 1.9rem; line-height: 1.1; color: var(--accent); }
.by-fp-list { display: grid; gap: 12px; margin-top: 18px; }
.by-fp-list li { display: grid; grid-template-columns: 54px 1fr; gap: 14px; align-items: center; padding: 12px; border-radius: 24px; background: var(--card); }
.by-fp-list li > span { display: grid; place-items: center; width: 54px; height: 54px; border-radius: 18px; background: color-mix(in srgb, var(--c, var(--accent-2)) 28%, var(--card)); font-weight: 800; color: var(--ink); }
.by-fp-list small { display: block; color: var(--muted); font-size: .84rem; }`;

export default class FabricPromise extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-fabric-promise", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ title: localizedString(row.title), text: localizedString(row.text), short: localizedString(row.short), color: String(row.color || "") }))
      .filter((row) => row.title);
    return html`<section id="fabric" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap by-fp">
        <div class="by-fp-art by-rev">
          <figure>${img(cfg.image, localizedString(cfg.title))}</figure>
          ${localizedString(cfg.lens_value) ? html`<span class="by-fp-lens"><span><b>${localizedString(cfg.lens_value)}</b>${localizedString(cfg.lens_label)}</span></span>` : nothing}
        </div>
        <div class="by-rev" style="--i:1">
          ${heading(cfg, "is-start")}
          ${items.length ? html`<ul class="by-fp-list">${items.map((row) => html`<li style=${row.color ? `--c:${row.color}` : ""}><span>${row.short}</span><div><b>${row.title}</b>${row.text ? html`<small>${row.text}</small>` : nothing}</div></li>`)}</ul>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
