var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function isRtl() {
  return (document.documentElement.dir || (getLocale() === "ar" ? "rtl" : "ltr")) === "rtl";
}
__name(isRtl, "isRtl");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "by-btn ghost" : tone === "light" ? "by-btn light" : "by-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "by-dark" : scheme === "light" ? "by-light" : "by-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Playpen+Sans+Arabic:wght@300;400;500;600;700&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("by-kit-font", on), document.getElementById("by-fonts")) return;
  const link = document.createElement("link");
  link.id = "by-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("by-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--by-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".by-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".by-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#2e3550; --ink-soft:#4b5272; --muted:#8c90a6; --line:#ece3da; --page:#fdf8f3; --card:#ffffff; --soft:#f4ece4; --soft-2:#e9ddd1; --accent:#f08a7e; --accent-2:#7cc5b8;", DARK = "--ink:#f2f0fa; --ink-soft:#d6d5e6; --muted:#a2a5bd; --line:rgba(242,240,250,.13); --page:#161a26; --card:#1f2433; --soft:#272d3f; --soft-2:#31384d; --accent:#f59d92; --accent-2:#8fd3c6;", baseCss = `
html[data-lp-editing="0"] .by-empty, html[data-lp-editing="0"] .by-hint { display: none !important; }
.by-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.by-host) { background: #fdf8f3; }
html.by-mode-light { ${LIGHT} }
html.by-mode-dark { ${DARK} }
html.by-mode-dark body:has(.by-host) { background: #161a26; }
.component-card:has(> .by-host:not(:empty)) { min-height: 0; }
.by-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--by-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.by-kit-font .by-root { --display:'Playpen Sans Arabic', cursive; --sans:'Playpen Sans Arabic', system-ui, sans-serif; font-family: var(--sans); }
.by-root.by-light { ${LIGHT} }
.by-root.by-dark, html.by-mode-dark .by-root.by-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.by-mode-light) body:has(.by-host) { background: #161a26; }
  html:not(.by-mode-light) .by-root.by-auto { ${DARK} }
}
.by-root *, .by-root *::before, .by-root *::after { box-sizing: border-box; }
.by-root img { max-width: 100%; display: block; }
.by-root :where(a) { color: inherit; text-decoration: none; }
.by-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.by-root :where(ul, ol) { padding: 0; list-style: none; }
.by-root :where(button, a, input, select, textarea) { font: inherit; }
.by-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.by-sec { padding-block: clamp(56px, 8vw, 112px); }
.by-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.by-head.is-start { margin-inline: 0; text-align: start; }
.by-lead { color: var(--muted); margin-top: 10px; }
.by-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.by-root a.by-btn, .by-root button.by-btn { color: var(--color-primary-reverse, #fff); }
.by-root a.by-btn.ghost, .by-root button.by-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.by-root a.by-btn.ghost:hover, .by-root button.by-btn.ghost:hover { border-color: var(--ink); }
.by-root a.by-btn.light, .by-root button.by-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.by-btn:focus-visible, .by-root a:focus-visible, .by-root button:focus-visible, .by-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.by-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.by-rev.in { opacity: 1; transform: none; }
.by-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.by-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.by-hint { font-size: .72rem; color: var(--muted); }
.by-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 8px; padding: 4px 14px; border-radius: 999px; background: color-mix(in srgb, var(--accent) 16%, transparent); color: var(--accent); font-size: .82rem; font-weight: 700; }
.by-h2 { font-family: var(--display); font-weight: 700; font-size: clamp(1.9rem, 4.2vw, 2.9rem); line-height: 1.4; }
.by-btn { border-radius: 999px; padding-inline: 30px; box-shadow: 0 10px 0 -4px color-mix(in srgb, var(--color-primary, var(--accent)) 40%, transparent); }
.by-btn:hover { transform: translateY(-2px); }
.by-card { background: var(--card); border-radius: 30px; }
@media (prefers-reduced-motion: reduce) {
  .by-rev { opacity: 1; transform: none; transition: none; }
  .by-root *, .by-root *::before, .by-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function emptyCopy() {
  return html`<p class="by-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="by-head ${extra}">
    ${kicker ? html`<p class="by-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="by-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="by-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function watchReels(root, selector = "video[data-reel]") {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window)) return () => {
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      entry.isIntersecting && entry.intersectionRatio > 0.55 && !reduced ? video.play().catch(() => {
      }) : video.paused || video.pause();
    });
  }, { threshold: [0, 0.55, 1] });
  return root.querySelectorAll(selector).forEach((video) => io.observe(video)), () => io.disconnect();
}
__name(watchReels, "watchReels");
function clipUrl(value) {
  const raw = unwrapValue(value);
  if (typeof raw == "string") return raw.trim();
  if (raw && typeof raw == "object") {
    const url = raw.url ?? raw.src;
    if (typeof url == "string") return url.trim();
  }
  return "";
}
__name(clipUrl, "clipUrl");
function isFileClip(url) {
  return /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i.test(url);
}
__name(isFileClip, "isFileClip");
function kindOf(url) {
  if (isFileClip(url)) return "file";
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host === "youtu.be" || host.includes("youtube.com") || host.includes("youtube-nocookie.com")) return "youtube";
    if (host.includes("vimeo.com")) return "vimeo";
  } catch {
  }
  return "other";
}
__name(kindOf, "kindOf");
function frameSrc(url) {
  var _a, _b;
  let frame = url;
  const kind = kindOf(url);
  try {
    const parsed = new URL(url);
    if (kind === "youtube") {
      const host = parsed.hostname.replace(/^www\./, "");
      let id = "";
      host === "youtu.be" ? id = parsed.pathname.split("/").filter(Boolean)[0] || "" : parsed.pathname.includes("/embed/") ? id = ((_a = parsed.pathname.split("/embed/")[1]) == null ? void 0 : _a.split("/")[0]) || "" : parsed.pathname.includes("/shorts/") ? id = ((_b = parsed.pathname.split("/shorts/")[1]) == null ? void 0 : _b.split("/")[0]) || "" : id = parsed.searchParams.get("v") || "", id && (frame = `https://www.youtube-nocookie.com/embed/${id}`);
    } else if (kind === "vimeo") {
      const id = parsed.pathname.split("/").filter(Boolean).pop() || "";
      /^\d+$/.test(id) && (frame = `https://player.vimeo.com/video/${id}`);
    }
  } catch {
    frame = url;
  }
  if (kind === "file") return frame;
  const params = new URLSearchParams();
  return params.set("autoplay", "1"), params.set("playsinline", "1"), kind === "youtube" ? (params.set("mute", "1"), params.set("rel", "0"), params.set("enablejsapi", "1")) : (kind === "vimeo" || params.set("mute", "1"), params.set("muted", "1")), `${frame}${frame.includes("?") ? "&" : "?"}${params.toString()}`;
}
__name(frameSrc, "frameSrc");
function mount(host, id, css2) {
  host.classList.add("by-host"), injectFonts(), injectStyles("by-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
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
.by-rl-dots i.is-on { width: 22px; border-radius: 999px; background: var(--accent); }`, _CradleReels = class _CradleReels extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.active = -1, this.opened = [], this.at = 0, this.stopReels = () => {
    };
  }
  updated() {
    this.stopReels(), this.stopReels = watchReels(this);
  }
  tap(index, video) {
    if (this.at = index, !!video) {
      if (!isFileClip(video)) {
        this.opened.includes(index) || (this.opened = [...this.opened, index]);
        return;
      }
      this.active = this.active === index ? -1 : index, this.querySelectorAll("video[data-reel]").forEach((el) => {
        const mine = Number(el.dataset.reel) === this.active;
        el.muted = !mine, mine && el.play().catch(() => {
        });
      });
    }
  }
  media(clip, index) {
    const file = clip.video && isFileClip(clip.video), frame = clip.video && !file && this.opened.includes(index);
    return html`${file ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>` : frame ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>` : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="by-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="by-rl-tap" aria-label=${file ? this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" }) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="by-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "by-cradle-reels", css);
  }
  disconnectedCallback() {
    this.stop(), this.stopReels(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), clips = rows(cfg, "items").map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() })).filter((row) => row.video || row.poster), at = Math.min(this.at, Math.max(0, clips.length - 1)), clip = clips[at], go = /* @__PURE__ */ __name((d) => {
      this.at = (at + d + clips.length) % clips.length, this.active = -1;
    }, "go");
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
};
__name(_CradleReels, "CradleReels");
let CradleReels = _CradleReels;
__decorateClass([
  property({ type: Object })
], CradleReels.prototype, "config");
__decorateClass([
  state()
], CradleReels.prototype, "active");
__decorateClass([
  state()
], CradleReels.prototype, "opened");
__decorateClass([
  state()
], CradleReels.prototype, "at");
typeof CradleReels < "u" && CradleReels.registerSallaComponent("salla-cradle-reels");
export {
  CradleReels as default
};
