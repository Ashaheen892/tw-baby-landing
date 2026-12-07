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
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function emptyCopy() {
  return html`<p class="by-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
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
.by-sg-facts span { padding: 8px 16px; border-radius: 999px; border: 2px dashed var(--line); font-size: .88rem; }`, _SizeGuide = class _SizeGuide extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.age = -1;
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "by-size-guide", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), sizes = rows(cfg, "sizes").map((row) => ({ label: localizedString(row.label), from: numOf(row.from), to: numOf(row.to, 3), height: localizedString(row.height), weight: localizedString(row.weight) })).filter((row) => row.label).sort((a, b) => a.from - b.from), top = Math.max(12, ...sizes.map((row) => row.to)), age = this.age >= 0 ? this.age : numOf(cfg.start, 6), size = sizes.find((row) => age >= row.from && age < row.to) || sizes[sizes.length - 1], months = /* @__PURE__ */ __name((n) => t(n === 0 ? { ar: "حديث الولادة", en: "Newborn" } : { ar: `${localDigits(n)} ${n <= 10 && n > 2 ? "أشهر" : "شهراً"}`, en: `${n} months` }), "months");
    return html`<section id="size" class=${`by-root by-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="by-wrap">
        ${heading(cfg)}
        ${size ? html`<div class="by-sg by-rev">
          <div class="by-sg-top" aria-live="polite">
            <p class="by-sg-age"><small>${t({ ar: "عمر طفلك", en: "Baby's age" })}</small><output>${months(age)}</output></p>
            <p class="by-sg-size"><small>${t({ ar: "المقاس", en: "Size" })}</small><b>${size.label}</b></p>
          </div>
          <input type="range" min="0" max=${top} .value=${String(age)} aria-label=${t({ ar: "العمر بالأشهر", en: "Age in months" })} @input=${(e) => {
      this.age = Number(e.target.value);
    }} />
          <div class="by-sg-scale" style=${`--n:${sizes.length}`}>${sizes.map((row) => html`<span class=${row === size ? "is-on" : ""}>${row.label}</span>`)}</div>
          <div class="by-sg-facts">${size.height ? html`<span>${t({ ar: "الطول", en: "Height" })}: ${size.height}</span>` : nothing}${size.weight ? html`<span>${t({ ar: "الوزن", en: "Weight" })}: ${size.weight}</span>` : nothing}</div>
          ${localizedString(cfg.note) ? html`<p class="by-hint">${localizedString(cfg.note)}</p>` : nothing}
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_SizeGuide, "SizeGuide");
let SizeGuide = _SizeGuide;
__decorateClass([
  property({ type: Object })
], SizeGuide.prototype, "config");
__decorateClass([
  state()
], SizeGuide.prototype, "age");
typeof SizeGuide < "u" && SizeGuide.registerSallaComponent("salla-size-guide");
export {
  SizeGuide as default
};
