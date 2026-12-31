/* Light or dark. Follows the device until someone uses the switch in Settings, and that choice stays in this browser.
   Loaded in the head, so the page never flashes in the other colors first. */
{
const KEY = "dendrite-theme", root = document.documentElement, device = matchMedia("(prefers-color-scheme: dark)");
const chosen = () => { try { const t = localStorage.getItem(KEY); return t === "dark" || t === "light" ? t : null; } catch { return null; } };
const apply = () => { if (chosen()) root.dataset.theme = chosen(); };
window.dendriteTheme = {
  apply,
  dark: () => (root.dataset.theme || (device.matches ? "dark" : "light")) === "dark",
  set(dark) { root.dataset.theme = dark ? "dark" : "light"; try { localStorage.setItem(KEY, root.dataset.theme); } catch { /* this visit only */ } }
};
apply();
addEventListener("storage", e => { if (e.key === KEY) apply(); });
}
