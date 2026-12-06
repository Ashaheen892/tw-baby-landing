import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.by-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: by-ofin .35s ease; }
@keyframes by-ofin { from { opacity: 0; } }
.by-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.by-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.by-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.by-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.by-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.by-of-time b { font-variant-numeric: tabular-nums; }
.by-of-note { display: block; opacity: .75; font-size: .76rem; }
.by-of-pic img, .by-of-pic .by-ph { width: 100%; height: 100%; object-fit: cover; }

.by-of-card { position: relative; display: grid; gap: 22px; align-items: center; max-width: 900px; margin-inline: auto; padding: clamp(30px, 5vw, 50px); border-radius: 50px; background: #cdebe5; color: #1f3b36; overflow: hidden; }
@container (min-width: 760px) { .by-of-card { grid-template-columns: auto 1fr 200px; } }
.by-of-ribbon { position: absolute; top: 0; bottom: 0; inset-inline-end: 230px; width: 26px; background: #f08a7e; opacity: .85; }
.by-of-ribbon::after { content: ""; position: absolute; top: 40%; left: -24px; width: 74px; height: 40px; border-radius: 50%; border: 10px solid #f08a7e; border-top-color: transparent; }
@container (max-width: 760px) { .by-of-ribbon { display: none; } }
.by-of-big { display: grid; place-items: center; width: 150px; height: 150px; border-radius: 50%; background: #fff; color: #f08a7e; font-family: var(--display); font-weight: 700; font-size: 2.8rem; box-shadow: 0 0 0 10px rgba(255,255,255,.4); }
.by-of-body { position: relative; z-index: 1; display: grid; gap: 10px; justify-items: start; }
.by-of-kick { font-weight: 700; font-size: .84rem; }
.by-of-title { font-family: var(--display); font-weight: 700; font-size: clamp(1.6rem, 3.6vw, 2.3rem); line-height: 1.35; }
.by-of-code { border-radius: 999px; overflow: hidden; background: #fff; box-shadow: 0 0 0 2px #1f3b36; }
.by-of-code code { color: #1f3b36; }
.by-of-code button { background: #f08a7e; color: #fff; }
.by-of-time { font-weight: 700; }
.by-of-pic { position: relative; z-index: 1; aspect-ratio: 1; border-radius: 50%; overflow: hidden; border: 8px solid #fff; }`;

export default class CradleOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "by-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-cradle-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`by-of-card ${inPop ? "is-pop" : "by-rev"}`}>
      <span class="by-of-ribbon" aria-hidden="true"></span>
      ${localizedString(cfg.percent) ? html`<p class="by-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="by-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="by-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="by-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="by-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="by-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="by-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="by-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="by-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`by-root by-sec by-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="by-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="by-of-popin"><button type="button" class="by-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
