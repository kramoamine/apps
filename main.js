(() => {
  const fail = msg => { document.documentElement.classList.remove("js"); document.body.insertAdjacentHTML("afterbegin", `<div style="padding:24px;margin:20px;border:1px solid #f4cb85;border-radius:12px;color:#f4cb85;direction:ltr;font-family:sans-serif">${msg}</div>`); };
  if (!window.APPS || !window.I18N) return fail("Error: apps.js / i18n.js / site.js not loaded. Upload ALL files to the repository root (same folder as index.html). / لم تُحمَّل ملفات الموقع. ارفع كل الملفات في جذر المستودع بجانب index.html.");
  const A = window.APPS || [], S = window.SITE || {}, I = window.I18N || {};
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  let lang = store.get("kramotech-language");
  if (!I[lang]) { const n = (navigator.language || "").slice(0, 2); lang = I[n] ? n : "ar"; }
  const t = k => I[lang][k] ?? I.en[k] ?? k;
  const L = v => v == null ? "" : (typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? v.en ?? v.ar ?? v.fr ?? "") : v;
  const httpsUrl = v => { try { const u = new URL(String(v || ""), location.href); return u.protocol === "https:" ? u.href : ""; } catch { return ""; } };
  const img = a => { const s = String(a.image || "").trim(); return s && /^[\w][\w\-./]*$/.test(s) && !s.includes("..") ? s : "logo.svg"; };
  const dash = v => (v === "" || v == null) ? "—" : v;
  const date = v => { const d = new Date(v); return !v ? "—" : isNaN(d) ? v : d.toLocaleDateString(lang === "ar" ? "ar-MA-u-nu-latn" : lang, { year: "numeric", month: "long", day: "numeric" }); };
  const page = document.body.dataset.page;
  const SOC = [["facebook", "Facebook", "f"], ["youtube", "YouTube", "▶"], ["github", "GitHub", "‹›"]];
  const socialLinks = () => SOC.filter(([k]) => httpsUrl((S.social || {})[k]));

  function chrome() {
    const nav = [["index.html", "navHome", "home"], ["index.html#products", "navProducts", ""], ["index.html#apps", "libraryLabel", ""], ["about.html", "navAbout", "about"], ["contact.html", "navContact", "contact"], ["privacy.html", "navPrivacy", "privacy"]];
    const h = $("#site-header");
    if (h) h.outerHTML = `<header class="site-header"><div class="container nav"><a class="brand" href="index.html"><img src="logo.svg" alt="KramoTECH Apps" width="40" height="40"><span>KramoTECH <em>Apps</em></span></a><nav class="nav-links" id="site-nav" data-links>${nav.map(([href, k, p]) => `<a href="${href}"${p && p === page ? ' class="active"' : ""}>${esc(t(k))}</a>`).join("")}</nav><div class="nav-tools"><div class="lang-switch" role="group" data-lang aria-label="${esc(t("language"))}">${[["ar", "AR", "العربية"], ["fr", "FR", "Français"], ["en", "EN", "English"]].map(([k, c, n]) => `<button type="button" data-l="${k}" title="${n}" aria-label="${n}"${k === lang ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${c}</button>`).join("")}</div><button class="theme-toggle" data-theme aria-label="Theme"></button><button class="menu-toggle" data-menu aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><i></i><i></i><i></i></button></div></div></header>`;
    const f = $("#site-footer");
    if (f) f.outerHTML = `<footer class="footer"><div class="container footer-inner"><div class="footer-brand"><img src="logo.svg" alt="" width="28" height="28"><span>${esc(t("footer"))}</span></div><div class="footer-links">${socialLinks().map(([k, n]) => `<a href="${esc(httpsUrl(S.social[k]))}" target="_blank" rel="noopener">${n}</a>`).join("")}<a href="about.html">${esc(t("navAbout"))}</a><a href="contact.html">${esc(t("navContact"))}</a><a href="privacy.html">${esc(t("navPrivacy"))}</a></div></div></footer>`;
    if (store.get("kramotech-theme") === "light") document.body.classList.add("light");
    const th = $("[data-theme]"); if (!th) return; const paintTheme = () => th.textContent = document.body.classList.contains("light") ? "☾" : "☀";
    th.onclick = () => { document.body.classList.toggle("light"); store.set("kramotech-theme", document.body.classList.contains("light") ? "light" : "dark"); paintTheme(); }; paintTheme();
    const links = $("[data-links]"), mt = $("[data-menu]");
    const closeMenu = () => { links.classList.remove("open"); mt.setAttribute("aria-expanded", "false"); };
    mt.onclick = () => { const o = links.classList.toggle("open"); mt.setAttribute("aria-expanded", o); };
    links.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("click", e => { if (!e.target.closest(".nav")) closeMenu(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
    $("[data-lang]").onclick = e => { const b = e.target.closest("[data-l]"); if (!b || b.dataset.l === lang) return; store.set("kramotech-language", b.dataset.l); location.reload(); };
    const hd = $(".site-header"), up = document.createElement("button");
    up.type = "button"; up.className = "to-top"; up.setAttribute("aria-label", "Top"); up.textContent = "↑"; document.body.appendChild(up);
    up.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    const onScroll = () => { hd.classList.toggle("scrolled", window.scrollY > 8); up.classList.toggle("show", window.scrollY > 700); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
  function spy() {
    if (page !== "home" || !("IntersectionObserver" in window)) return;
    const ls = $$(".nav-links a"), setActive = h => ls.forEach(a => a.classList.toggle("active", a.getAttribute("href") === h));
    const io = new IntersectionObserver(es => es.forEach(en => { const h = "index.html#" + en.target.id; if (en.isIntersecting) setActive(h); else if (ls.find(a => a.classList.contains("active"))?.getAttribute("href") === h) setActive("index.html"); }), { rootMargin: "-40% 0px -55% 0px" });
    ["products", "apps"].forEach(id => { const n = document.getElementById(id); if (n) io.observe(n); });
  }
  function reveal() {
    const items = $$(".rv");
    if (!("IntersectionObserver" in window)) return items.forEach(n => n.classList.add("in"));
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .05 });
    items.forEach(n => io.observe(n));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) $$("svg.topo").forEach(s => s.pauseAnimations && s.pauseAnimations());
  }
  function statics() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(n => n.textContent = t(n.dataset.i18n));
    $$("[data-i18n-html]").forEach(n => n.innerHTML = t(n.dataset.i18nHtml));
    $$("[data-i18n-ph]").forEach(n => n.placeholder = t(n.dataset.i18nPh));
    const sub = $("[name=subject]"); if (sub) sub.value = t("subject");
    const titles = { home: "KramoTECH Apps", about: t("navAbout"), contact: t("navContact"), privacy: t("navPrivacy"), nf: t("pageNotFound") };
    if (titles[page]) document.title = page === "home" ? "KramoTECH Apps | " + t("heroTitle").replace(/<[^>]+>/g, "") : titles[page] + " | KramoTECH Apps";
  }
  const detailsLabel = () => t("details").replace(/\s*[←→]\s*/g, "");
  const artImg = a => `<img src="${esc(img(a))}" alt="${esc(a.name)}" data-icon="${esc(a.icon || String(a.name).slice(0, 2).toUpperCase())}" loading="lazy" width="96" height="96" decoding="async">`;
  const card = a => { const own = a.type === "own"; return `<article class="card acc-${esc(a.accent || "cyan")}${own ? " own" : ""}"><a class="card-link" href="app.html?id=${encodeURIComponent(a.id)}"><div class="card-art">${artImg(a)}</div><div class="card-body"><div class="card-top"><span class="category">${esc(L(a.category))}</span>${own ? `<span class="tag own-tag">${esc(t("ownBadge"))}</span>` : a.featured ? `<span class="tag">${esc(t("fromVideo"))}</span>` : ""}</div><h3>${esc(a.name)}</h3><p>${esc(L(a.short))}</p><div class="card-meta"><span>${esc(dash(L(a.version)))}</span><span class="go arr">${esc(detailsLabel())}</span></div></div></a></article>`; };
  const ownCard = a => {
    const dl = httpsUrl(a.downloadUrl), facts = [L(a.size), a.architecture, a.interface, a.fileType].filter(Boolean);
    const btn = dl ? `<a class="btn btn-primary" href="${esc(dl)}" target="_blank" rel="noopener noreferrer">${esc(L(a.downloadLabel) || t("download"))} ↓</a>` : `<span class="btn btn-disabled" aria-disabled="true">${esc(t("downloadSoon"))}</span>`;
    return `<article class="card own acc-${esc(a.accent || "cyan")}"><a class="card-art" href="app.html?id=${encodeURIComponent(a.id)}" tabindex="-1" aria-hidden="true">${artImg(a)}</a><div class="card-body"><div class="card-top"><span class="category">${esc(L(a.category))}</span><span class="tag own-tag">${esc(t("ownBadge"))}</span></div><h3>${esc(a.name)}</h3><p>${esc(L(a.short))}</p>${facts.length ? `<ul class="own-facts">${facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}<div class="card-actions">${btn}<a class="btn btn-ghost" href="app.html?id=${encodeURIComponent(a.id)}"><span class="arr">${esc(detailsLabel())}</span></a></div></div></article>`;
  };
  function social() {
    $$("[data-social]").forEach(n => n.innerHTML = SOC.map(([k, name, ic]) => { const u = httpsUrl((S.social || {})[k]); return u ? `<a class="social-card" href="${esc(u)}" target="_blank" rel="noopener"><i>${ic}</i><span>${name}</span></a>` : `<span class="social-card off" aria-disabled="true"><i>${ic}</i><span>${name}<small>${esc(t("linkSoon"))}</small></span></span>`; }).join(""));
  }
  function home() {
    const grid = $("[data-app-grid]"); if (!grid) return;
    const own = A.filter(a => a.type === "own"), og = $("[data-own-grid]");
    if (og) og.innerHTML = own.map(ownCard).join(""); if (!own.length) $("#products")?.remove();
    const cats = [...new Map(A.map(a => [L(a.category), 1])).keys()].filter(Boolean);
    const chips = [["all", t("all")], ...(own.length ? [["#own", t("navProducts")]] : []), ...cats.map(c => ["c:" + c, c])];
    const fl = $("[data-filters]"); let active = "all"; const q = $("[data-search]");
    fl.innerHTML = chips.map(([v, n], i) => `<button class="filter${i ? "" : " active"}" data-f="${esc(v)}">${esc(n)}</button>`).join("");
    const flat = a => [a.name, a.id, ...["category", "short"].flatMap(k => Object.values(a[k] || {}))].join(" ").toLowerCase();
    const paint = () => {
      const s = (q.value || "").trim().toLowerCase();
      const r = A.filter(a => (active === "all" || (active === "#own" ? a.type === "own" : "c:" + L(a.category) === active)) && (!s || flat(a).includes(s)));
      grid.innerHTML = r.length ? r.map(card).join("") : `<div class="empty">${esc(t("noResults"))}</div>`;
      $$("[data-count]").forEach(n => n.textContent = `${r.length} ${t("apps")}`);
    };
    fl.onclick = e => { const b = e.target.closest("[data-f]"); if (!b) return; active = b.dataset.f; $$(".filter", fl).forEach(x => x.classList.toggle("active", x === b)); paint(); };
    q.oninput = paint; paint();
    const ft = $("[data-featured-grid]"), fa = A.filter(a => a.featured);
    ft.innerHTML = fa.length ? fa.map(card).join("") : `<div class="empty">${esc(t("noFeatured"))}</div>`;
    $("[data-total]").innerHTML = `<b>${A.length} ${esc(t("apps"))}</b> ${esc(t("statLibrary"))}`;
  }
  const yt = v => { const s = String(v || "").trim(), m = s.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?.*v=|embed\/|shorts\/))([\w-]{6,})/); return m ? m[1] : (/^[\w-]{6,}$/.test(s) ? s : ""); };
  function appPage() {
    const root = $("[data-app-page]"); if (!root) return;
    const a = A.find(x => x.id === new URLSearchParams(location.search).get("id"));
    if (!a) { root.innerHTML = `<section class="content-card page-hero"><h1>${esc(t("pageNotFound"))}</h1><p>${esc(t("pageNotFoundText"))}</p><a class="btn btn-primary" href="index.html">${esc(t("homeButton"))}</a></section>`; return; }
    document.title = `${a.name} | KramoTECH Apps`; { const md = document.querySelector('meta[name="description"]'); if (md) md.content = `${a.name} — ${L(a.short)}`; const cn = document.querySelector('link[rel="canonical"]'); if (cn) cn.href = "https://kramoamine.github.io/apps/app.html?id=" + encodeURIComponent(a.id); }
    const own = a.type === "own", dl = httpsUrl(a.downloadUrl), off = httpsUrl(a.officialUrl), v = yt(a.youtubeId);
    const steps = (L(a.steps) || []), feats = (L(a.features) || []), ft = a.fileType || (["exe", "zip"].includes(a.downloadType) ? a.downloadType.toUpperCase() : "");
    const rows = [["version", dash(L(a.version))], ["size", dash(L(a.size))], ["system", dash(L(a.system))], ["license", dash(L(a.license))], ["released", date(a.releaseDate)], ...(ft ? [["fileType", ft]] : []), ...(a.fileName ? [["fileName", a.fileName]] : []), ...(a.architecture ? [["architecture", a.architecture]] : []), ...(a.interface ? [["uiType", a.interface]] : []), ...(a.developer ? [["developer", a.developer]] : [])];
    const btn = dl ? `<a class="btn btn-primary" href="${esc(dl)}" target="_blank" rel="noopener noreferrer">${esc(L(a.downloadLabel) || t("download"))} ↗</a>` : `<span class="btn btn-disabled" aria-disabled="true">${esc(t("downloadSoon"))}</span>`;
    root.innerHTML = `<div class="breadcrumbs"><a href="index.html">${esc(t("home"))}</a> / ${esc(a.name)}</div>
<div class="app-head"><div><span class="eyebrow">${esc(L(a.category))}${own ? " • " + esc(t("ownBadge")) : ""}</span><h1>${esc(a.name)}</h1><p class="lead">${esc(L(a.short))}</p><div class="hero-actions"><a class="btn btn-primary" href="#download">${esc(t("download"))} ↓</a>${off ? `<a class="btn btn-ghost" href="${esc(off)}" target="_blank" rel="noopener">${esc(t("officialLink"))} ↗</a>` : ""}<button class="btn btn-ghost" data-share>${esc(t("copyLink"))}</button></div></div><div class="app-image acc-${esc(a.accent || "cyan")}"><img src="${esc(img(a))}" alt="${esc(a.name)}" data-icon="${esc(a.icon || String(a.name).slice(0, 2).toUpperCase())}" width="180" height="180"></div></div>
<div class="app-layout"><div>${a.youtubeId ? `<section class="content-card"><h2>${esc(t("videoTitle"))}</h2><div class="video-box">${v ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v)}" title="${esc(a.name)}" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>` : `<div class="video-placeholder"><strong>${esc(t("videoInvalid"))}</strong></div>`}</div></section>` : ""}
<section class="content-card"><h2>${esc(t("aboutProgram"))}</h2><p>${esc(L(a.description))}</p></section>
${feats.length ? `<section class="content-card"><h2>${esc(t("featuresTitle"))}</h2><ul class="steps feats">${feats.map(s => `<li>${esc(s)}</li>`).join("")}</ul></section>` : ""}<section class="content-card"><h2>${esc(t("install"))}</h2>${steps.length ? `<ol class="steps">${steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : `<p>${esc(t("noSteps"))}</p>`}</section>
<section id="download" class="content-card"><div class="download-box"><div><h2>${esc(own ? t("download") : t("safeDownload"))}</h2><p>${esc(own ? (dl ? t("directDownload") : t("downloadSoon")) : t("safeDownloadText"))}</p></div>${btn}</div></section></div>
<aside><section class="content-card"><h2>${esc(t("info"))}</h2><dl class="meta-list">${rows.map(([k, x]) => `<div class="meta-row"><dt>${esc(t(k))}</dt><dd>${esc(x)}</dd></div>`).join("")}${a.sha256 ? `<div class="meta-row"><dt>SHA-256</dt><dd style="word-break:break-all;font-size:.75rem">${esc(a.sha256)}</dd></div>` : ""}</dl></section><div class="notice">${esc((a.downloadType === "exe") ? t("exeNotice") : t("sourceNotice"))}</div></aside></div>`;
    $("[data-share]").onclick = async e => { try { await navigator.clipboard.writeText(location.href); e.target.textContent = t("copied"); } catch { e.target.textContent = t("copyFail"); } };
  }
  function contact() {
    const f = $("[data-contact-form]"); if (!f) return;
    f.onsubmit = e => { e.preventDefault(); location.href = `mailto:${S.email || ""}?subject=${encodeURIComponent($("[name=subject]").value)}&body=${encodeURIComponent($("[name=message]").value)}`; };
    const m = $("[data-mail]"); if (m) { m.href = "mailto:" + S.email; m.textContent = S.email; }
  }
  const cand = s0 => { const b = s0.split("/").pop(), svg = b.replace(/\.\w+$/, ".svg"); return [...new Set([s0, b, "assets/" + b, svg, "assets/" + svg])]; };
  document.addEventListener("error", e => {
    const i = e.target; if (!i || i.tagName !== "IMG") return;
    if (!i.dataset.c) { i.dataset.c = JSON.stringify(cand(i.getAttribute("src") || "")); i.dataset.n = "0"; }
    const list = JSON.parse(i.dataset.c), n = +i.dataset.n + 1; i.dataset.n = n;
    if (n < list.length) { i.src = list[n]; return; }
    if (i.dataset.icon) { const d = document.createElement("span"); d.className = "icon-fallback"; d.textContent = i.dataset.icon; d.setAttribute("role", "img"); d.setAttribute("aria-label", i.alt || ""); i.replaceWith(d); } else i.style.visibility = "hidden";
  }, true);
  try { chrome(); statics(); social(); home(); appPage(); contact(); spy(); reveal(); window.__ready = true; } catch (e) { fail("Error: " + esc(e.message)); }
})();
