/* Light or dark. Follows the device until someone uses the switch in Settings, and that choice stays in this browser.
   Loaded in the head, so the page never flashes in the other colors first, and so the home page doesn't show for a moment before the intro video. */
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
/* only a guess at who gets the video. app.js decides, and takes the class away again */
try {
  const keys = Object.keys(localStorage), known = keys.some(k => /^sb-.+-auth-token$/.test(k) || k === "dendrite-demo-login");
  if (/^(#(home)?)?$/.test(location.hash) && !known && !sessionStorage.getItem("dendrite-intro-seen") && !/"state-/.test(localStorage.getItem("dendrite") || "")) root.classList.add("hush");
} catch { /* no storage: the page just shows */ }
}
