import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, linesOf, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.by-mt-dots { position: relative; display: flex; justify-content: space-between; gap: 6px; max-width: 900px; margin: 0 auto 28px; overflow-x: auto; padding: 6px 4px 10px; }
.by-mt-dots::before { content: ""; position: absolute; inset-inline: 30px; top: 30px; border-top: 4px dotted var(--soft-2); }
.by-mt-dots button { position: relative; display: grid; justify-items: center; gap: 6px; min-width: 76px; padding: 0; border: 0; background: none; color: var(--muted); font-size: .8rem; cursor: pointer; }
.by-mt-dots i { display: grid; place-items: center; width: 50px; height: 50px; border-radius: 50%; background: var(--card); border: 3px solid var(--soft-2); font-style: normal; font-weight: 700; color: var(--ink); transition: transform .3s; }
.by-mt-dots button.is-on { color: var(--ink); font-weight: 700; }
.by-mt-dots button.is-on i { background: var(--accent); border-color: var(--accent); color: #fff; transform: scale(1.12); }
.by-mt-card { display: grid; gap: 24px; align-items: center; max-width: 980px; margin-inline: auto; padding: clamp(20px, 4vw, 36px); border-radius: 36px; background: color-mix(in srgb, var(--accent-2) 16%, var(--card)); }
@container (min-width: 760px) { .by-mt-card { grid-template-columns: 1fr 260px; } }
.by-mt-card h3 { font-family: var(--display); font-size: 1.7rem; }
.by-mt-card ul { display: grid; gap: 8px; margin-top: 14px; }
.by-mt-card li { display: flex; align-items: center; gap: 10px; }
.by-mt-card li::before { content: ""; width: 22px; height: 14px; background: var(--accent); -webkit-mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 64'><path d='M22 62C10 62 2 54 2 44c0-9 7-17 16-18C20 13 31 4 44 4c11 0 20 6 24 15 2-1 5-1 7-1 12 0 22 9 22 21 0 13-10 23-23 23z'/></svg>") center / contain no-repeat; mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 64'><path d='M22 62C10 62 2 54 2 44c0-9 7-17 16-18C20 13 31 4 44 4c11 0 20 6 24 15 2-1 5-1 7-1 12 0 22 9 22 21 0 13-10 23-23 23z'/></svg>") center / contain no-repeat; flex: none; }
.by-mt-card figure { aspect-ratio: 1; border-radius: 50%; overflow: hidden; background: var(--soft); border: 8px solid var(--card); }
.by-mt-card img { width: 100%; height: 100%; object-fit: cover; }`;

export default class MilestoneTrack extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-milestone-track", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ mark: localizedString(row.mark), label: localizedString(row.label), title: localizedString(row.title), needs: linesOf(localizedString(row.needs)), image: row.image }))
      .filter((row) => row.title);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="milestones" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="by-mt-dots by-rev" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}><i>${row.mark}</i>${row.label}</button>`)}</div>
        <div class="by-mt-card by-rev" style="--i:1" role="tabpanel">
          <div><h3>${item.title}</h3>${item.needs.length ? html`<ul>${item.needs.map((need) => html`<li>${need}</li>`)}</ul>` : nothing}</div>
          <figure>${img(item.image, item.title)}</figure>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
