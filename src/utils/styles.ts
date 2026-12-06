/** Editor hints ("add items in the settings") show in the Salla editor and local preview, never on the live page. */
function markEditing(): void {
  const root = document.documentElement;
  const read = () => {
    let on = true;
    try {
      const salla = (window as any).Salla;
      on = window.self !== window.top || salla?.config?.get?.("page.is_landing_page") !== true;
    } catch {
      on = true;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  };
  if (root.dataset.lpEditing) return;
  read();
  try { (window as any).Salla?.onReady?.(read); } catch { /* Salla is not on the page */ }
}

export function injectStyles(id: string, css: string): void {
  markEditing();
  let style = document.getElementById(id) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

const KIT_FONT = "https://fonts.googleapis.com/css2?family=Playpen+Sans+Arabic:wght@300;400;500;600;700&display=swap";

/** When on, sections use the collection typeface. When off, they inherit the Salla store font. */
export function setKitFont(on: boolean): void {
  document.documentElement.classList.toggle("by-kit-font", on);
  const current = document.getElementById("by-fonts");
  if (!on) {
    current?.remove();
    return;
  }
  if (current) return;
  const link = document.createElement("link");
  link.id = "by-fonts";
  link.rel = "stylesheet";
  link.href = KIT_FONT;
  document.head.appendChild(link);
}

export function injectFonts(): void {
  if (!document.documentElement.classList.contains("by-kit-font")) return;
  setKitFont(true);
}

export function sectionStyle(cfg: Record<string, any>): string {
  return cfg.bg_color ? `--by-section-bg:${cfg.bg_color}` : "";
}

export function watchReveal(host: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    host.querySelectorAll(".by-rev").forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const scan = () => host.querySelectorAll(".by-rev:not(.in)").forEach((el) => io.observe(el));
  const mo = new MutationObserver(scan);
  mo.observe(host, { childList: true, subtree: true });
  scan();
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

const LIGHT = `--ink:#2e3550; --ink-soft:#4b5272; --muted:#8c90a6; --line:#ece3da; --page:#fdf8f3; --card:#ffffff; --soft:#f4ece4; --soft-2:#e9ddd1; --accent:#f08a7e; --accent-2:#7cc5b8;`;
const DARK = `--ink:#f2f0fa; --ink-soft:#d6d5e6; --muted:#a2a5bd; --line:rgba(242,240,250,.13); --page:#161a26; --card:#1f2433; --soft:#272d3f; --soft-2:#31384d; --accent:#f59d92; --accent-2:#8fd3c6;`;

export const baseCss = `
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
