import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.by-mc { display: grid; gap: 16px; max-width: 820px; margin-inline: auto; }
.by-mc-msg { display: grid; grid-template-columns: 48px 1fr; gap: 12px; align-items: end; max-width: 620px; }
.by-mc-msg:nth-child(even) { grid-template-columns: 1fr 48px; justify-self: end; }
.by-mc-msg:nth-child(even) .by-mc-av { order: 2; background: var(--accent-2); }
.by-mc-av { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--accent); color: #fff; font-weight: 800; }
.by-mc-bubble { padding: 16px 20px; border-radius: 26px 26px 26px 6px; background: var(--card); box-shadow: 0 14px 26px -22px rgba(46,53,80,.4); }
html[dir="rtl"] .by-mc-bubble { border-radius: 26px 26px 6px 26px; }
.by-mc-msg:nth-child(even) .by-mc-bubble { border-radius: 26px 26px 6px 26px; background: color-mix(in srgb, var(--accent-2) 20%, var(--card)); }
html[dir="rtl"] .by-mc-msg:nth-child(even) .by-mc-bubble { border-radius: 26px 26px 26px 6px; }
.by-mc-bubble small { display: block; margin-top: 6px; color: var(--muted); font-size: .78rem; }`;

export default class MomChat extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-mom-chat", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), text: localizedString(row.text) })).filter((row) => row.text);
    return html`<section id="reviews" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="by-mc">${items.map((row, i) => html`<div class="by-mc-msg by-rev" style=${`--i:${i % 4}`}>
          <span class="by-mc-av" aria-hidden="true">${row.name.slice(0, 1)}</span>
          <p class="by-mc-bubble">${row.text}<small>${row.name}${row.note ? ` · ${row.note}` : ""}</small></p>
        </div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
