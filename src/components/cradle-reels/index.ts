import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t, isRtl } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { watchReels } from "../../utils/reels.js";
import { clipUrl, isFileClip, frameSrc } from "../../utils/video.js";
import { mount } from "../../utils/section.js";

const css = `.by-rl-media { position: relative; overflow: hidden; background: #111; }
.by-rl-media > video, .by-rl-media > img, .by-rl-media > iframe, .by-rl-media > .by-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.by-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.by-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.by-rl-ph { display: grid; justify-items: center; gap: 16px; }
.by-rl-dev { position: relative; width: min(82vw, 320px); aspect-ratio: 9 / 18.5; padding: 12px; border-radius: 46px; background: var(--ink); box-shadow: 0 40px 70px -40px rgba(0,0,0,.6); }
.by-rl-dev::before { content: ""; position: absolute; z-index: 5; top: 20px; left: 50%; width: 90px; height: 22px; margin-left: -45px; border-radius: 999px; background: var(--ink); }
.by-rl-dev .by-rl-media { height: 100%; border-radius: 36px; }
.by-rl-dev .by-rl-snd { top: 52px; }
.by-rl-ov { position: absolute; z-index: 3; inset: auto 12px 12px; display: grid; gap: 6px; padding: 40px 18px 22px; border-radius: 0 0 36px 36px; background: linear-gradient(0deg, rgba(0,0,0,.75), transparent); color: #fff; pointer-events: none; }
.by-rl-ov .by-btn { pointer-events: auto; }
.by-rl-ctl { display: flex; align-items: center; gap: 14px; }
.by-rl-ctl button { width: 46px; height: 46px; border: 0; border-radius: 50%; background: var(--card); color: var(--ink); font-size: 1.2rem; cursor: pointer; box-shadow: 0 8px 18px -12px rgba(0,0,0,.5); }
.by-rl-dots { display: flex; gap: 6px; }
.by-rl-dots i { width: 8px; height: 8px; border-radius: 50%; background: var(--soft-2); }
.by-rl-dots i.is-on { width: 22px; border-radius: 999px; background: var(--accent); }`;

export default class CradleReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private active = -1;
  @state() private opened: number[] = [];
  @state() private at = 0;
  private stopReels = () => {};
  protected updated() {
    this.stopReels();
    this.stopReels = watchReels(this);
  }
  private tap(index: number, video: string) {
    this.at = index;
    if (!video) return;
    if (!isFileClip(video)) {
      if (!this.opened.includes(index)) this.opened = [...this.opened, index];
      return;
    }
    this.active = this.active === index ? -1 : index;
    this.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((el) => {
      const mine = Number(el.dataset.reel) === this.active;
      el.muted = !mine;
      if (mine) void el.play().catch(() => undefined);
    });
  }
  private media(clip: { video: string; poster: string; name: string }, index: number) {
    const file = clip.video && isFileClip(clip.video);
    const frame = clip.video && !file && this.opened.includes(index);
    return html`${file
      ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>`
      : frame
        ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>`
        : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="by-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="by-rl-tap" aria-label=${file ? (this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" })) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="by-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "by-cradle-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopReels();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const clips = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() }))
      .filter((row) => row.video || row.poster);
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    void at;

    const clip = clips[at];
    const go = (d: number) => { this.at = (at + d + clips.length) % clips.length; this.active = -1; };
    return html`<section id="reels" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">
        ${heading(cfg)}
        ${clip ? html`<div class="by-rl-ph by-rev">
          <div class="by-rl-dev">
            <div class="by-rl-media">${this.media(clip, at)}</div>
            <div class="by-rl-ov"><b>${clip.name}</b>${clip.detail ? html`<small>${clip.detail}</small>` : nothing}${clip.button ? renderCta(clip.button, clip.url, "light") : nothing}</div>
          </div>
          ${clips.length > 1 ? html`<div class="by-rl-ctl"><button type="button" aria-label=${t({ ar: "السابق", en: "Previous" })} @click=${() => go(-1)}>${isRtl() ? "›" : "‹"}</button><span class="by-rl-dots" aria-hidden="true">${clips.map((_, i) => html`<i class=${i === at ? "is-on" : ""}></i>`)}</span><button type="button" aria-label=${t({ ar: "التالي", en: "Next" })} @click=${() => go(1)}>${isRtl() ? "‹" : "›"}</button></div>` : nothing}
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
