import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.by-bh { display: grid; justify-items: center; gap: 14px; max-width: 900px; margin-inline: auto; padding: clamp(30px, 5vw, 56px) clamp(20px, 4vw, 44px); border-radius: 60px; background: color-mix(in srgb, var(--accent) 16%, var(--card)); text-align: center; }
.by-bh-moon { width: 74px; height: 74px; border-radius: 50%; box-shadow: inset -16px -6px 0 0 var(--accent); transform: rotate(-20deg); }
.by-bh-text { max-width: 56ch; color: var(--ink-soft); }
.by-bh-hours { padding: 6px 16px; border-radius: 999px; background: var(--card); font-size: .84rem; font-weight: 600; }
.by-bh-acts { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 8px; }
.by-bh-acts a { display: grid; gap: 2px; min-width: 190px; padding: 16px 24px; border-radius: 999px; background: var(--card); color: var(--ink); box-shadow: 0 12px 24px -20px rgba(46,53,80,.6); transition: transform .3s; }
.by-bh-acts a:first-child { background: var(--accent); color: #fff; }
.by-bh-acts a:hover { transform: translateY(-3px); }
.by-bh-acts small { font-size: .74rem; opacity: .8; }
.by-bh-acts b { overflow-wrap: anywhere; }`;

export default class BabyHelp extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-baby-help", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="by-wrap">
        <div class="by-bh by-rev">
          <span class="by-bh-moon" aria-hidden="true"></span>
          ${localizedString(cfg.kicker) ? html`<p class="by-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="by-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="by-bh-text">${localizedString(cfg.text)}</p>` : nothing}
          ${localizedString(cfg.hours) ? html`<p class="by-bh-hours">${localizedString(cfg.hours)}</p>` : nothing}
          ${actions.length ? html`<div class="by-bh-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
