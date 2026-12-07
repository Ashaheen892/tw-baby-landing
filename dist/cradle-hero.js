var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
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
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="by-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function priceText(amount) {
  const sar = `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`, api = window.Salla;
  if (api != null && api.money)
    try {
      const formatted = String(api.money(amount)).trim();
      if (/(?:ر\.?\s?س|\bSAR\b|\bSR\b)/.test(formatted) && !/(?:ج\.?\s?م|EGP|USD|\$|AED|د\.?\s?إ)/.test(formatted)) return formatted;
    } catch {
    }
  return sar;
}
__name(priceText, "priceText");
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
@container (max-width: 640px) { .by-ch-tag { display: none; } }`, _CradleHero = class _CradleHero extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "by-cradle-hero", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), title = localizedString(cfg.title), price = numOf(cfg.price), tags = rows(cfg, "tags").map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) })).filter((row) => row.value).slice(0, 2);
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
};
__name(_CradleHero, "CradleHero");
let CradleHero = _CradleHero;
__decorateClass([
  property({ type: Object })
], CradleHero.prototype, "config");
typeof CradleHero < "u" && CradleHero.registerSallaComponent("salla-cradle-hero");
export {
  CradleHero as default
};
