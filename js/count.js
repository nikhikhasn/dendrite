/* Anonymous counts for the hosted site, through Vercel Web Analytics: no cookies, names, lessons or answers.
   Only the five names below are ever sent, each at most once per page load. They show up as pages in Vercel's
   Analytics, because its free plan counts page views but not custom events. See docs/HOSTING.md. */
(() => {
  const STEPS = { guest: "/guest", popup: "/sign-in-popup", signedIn: "/signed-in", newAccount: "/new-account", member: "/member" };
  const sent = new Set(), queue = [], MEMBER = "dendrite-member";
  const off = !window.DENDRITE?.count || !!window.claude?.use || location.protocol !== "https:";
  function start() {
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    /* replaces the address before anything leaves the browser, and drops what this file didn't ask for */
    window.va("beforeSend", e => { const path = queue.shift(); return path ? { ...e, url: location.origin + path } : null; });
    const s = document.createElement("script"); s.src = "/_vercel/insights/script.js"; s.defer = true; s.dataset.disableAutoTrack = "1";
    document.head.append(s);
  }
  function step(name) {
    if (off || !STEPS[name] || sent.has(name)) return;
    if (!sent.size) start();
    sent.add(name); queue.push(STEPS[name]);
    window.va("pageview", { route: STEPS[name], path: STEPS[name] });
  }
  window.dendriteCount = {
    popup: () => step("popup"),
    /* called whenever the site learns who is signed in. A mark in this browser tells a new log-in from coming back. */
    person(signedIn, fresh) {
      if (off) return;
      try {
        if (!signedIn) { localStorage.removeItem(MEMBER); if (!sent.size) step("guest"); return; }
        const back = localStorage.getItem(MEMBER); localStorage.setItem(MEMBER, "1");
        if (!back) { step("signedIn"); if (fresh) step("newAccount"); } else if (!sent.size) step("member");
      } catch { /* this browser keeps nothing, so there is no telling them apart */ }
    }
  };
})();
