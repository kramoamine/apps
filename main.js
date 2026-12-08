(() => {
  const fail = msg => { document.body.insertAdjacentHTML("afterbegin", `<div style="padding:24px;margin:20px;border:1px solid #f4cb85;border-radius:12px;color:#f4cb85;direction:ltr;font-family:sans-serif">${msg}</div>`); };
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
  const img = a => String(a.image || "").startsWith("assets/") ? a.image : "assets/logo.svg";
  const dash = v => (v === "" || v == null) ? "—" : v;
  const date = v => { const d = new Date(v); return !v ? "—" : isNaN(d) ? v : d.toLocaleDateString(lang === "ar" ? "ar-MA-u-nu-latn" : lang, { year: "numeric", month: "long", day: "numeric" }); };
  const page = document.body.dataset.page;
  const SOC = [["facebook", "Facebook", "f"], ["youtube", "YouTube", "▶"], ["github", "GitHub", "‹›"]];
  const socialLinks = () => SOC.filter(([k]) => httpsUrl((S.social || {})[k]));

  function chrome() {
    const nav = [["index.html", "navHome", "home"], ["index.html#products", "navProducts", ""], ["about.html", "navAbout", "about"], ["contact.html", "navContact", "contact"], ["privacy.html", "navPrivacy", "privacy"]];
    const h = $("#site-header");
    if (h) h.outerHTML = `<header class="site-header"><div class="container nav"><a class="brand" href="index.html"><img src="assets/logo.svg" alt="KramoTECH Apps" width="43" height="43"><span>KramoTECH <em>Apps</em></span></a><button class="menu-toggle" data-menu aria-expanded="false" aria-label="Menu">☰</button><nav class="nav-links" data-links>${nav.map(([href, k, p]) => `<a href="${href}"${p && p === page ? ' class="active"' : ""}>${esc(t(k))}</a>`).join("")}</nav><select class="language-select" data-lang aria-label="${esc(t("language"))}">${[["ar", "العربية"], ["fr", "Français"], ["en", "English"]].map(([k, n]) => `<option value="${k}"${k === lang ? " selected" : ""}>${n}</option>`).join("")}</select><button class="theme-toggle" data-theme aria-label="Theme"></button></div></header>`;
    const f = $("#site-footer");
    if (f) f.outerHTML = `<footer class="footer"><div class="container footer-inner"><span>${esc(t("footer"))}</span><div class="footer-links">${socialLinks().map(([k, n]) => `<a href="${esc(httpsUrl(S.social[k]))}" target="_blank" rel="noopener">${n}</a>`).join("")}<a href="about.html">${esc(t("navAbout"))}</a><a href="contact.html">${esc(t("navContact"))}</a><a href="privacy.html">${esc(t("navPrivacy"))}</a></div></div></footer>`;
    if (store.get("kramotech-theme") === "light") document.body.classList.add("light");
    const th = $("[data-theme]"); if (!th) return; const paintTheme = () => th.textContent = document.body.classList.contains("light") ? "☾" : "☀";
    th.onclick = () => { document.body.classList.toggle("light"); store.set("kramotech-theme", document.body.classList.contains("light") ? "light" : "dark"); paintTheme(); }; paintTheme();
    $("[data-menu]").onclick = e => { const o = $("[data-links]").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); };
    $("[data-lang]").onchange = e => { store.set("kramotech-language", e.target.value); location.reload(); };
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
  const card = a => { const own = a.type === "own"; return `<article class="card${own ? " own" : ""}"><a href="app.html?id=${encodeURIComponent(a.id)}"><div class="card-art"><img src="${esc(img(a))}" alt="${esc(a.name)}" loading="lazy" width="800" height="450"></div><div class="card-body"><div class="card-top"><span class="category">${esc(L(a.category))}</span>${own ? `<span class="tag own-tag">${esc(t("ownBadge"))}</span>` : a.featured ? `<span class="tag">${esc(t("fromVideo"))}</span>` : ""}</div><h3>${esc(a.name)}</h3><p>${esc(L(a.short))}</p><div class="card-meta"><span>${esc(dash(L(a.version)))}</span><span>${esc(t("details"))} →</span></div></div></a></article>`; };
  function social() {
    $$("[data-social]").forEach(n => n.innerHTML = SOC.map(([k, name, ic]) => { const u = httpsUrl((S.social || {})[k]); return u ? `<a class="social-card" href="${esc(u)}" target="_blank" rel="noopener"><i>${ic}</i><span>${name}</span></a>` : `<span class="social-card off" aria-disabled="true"><i>${ic}</i><span>${name}<small>${esc(t("linkSoon"))}</small></span></span>`; }).join(""));
  }
  function home() {
    const grid = $("[data-app-grid]"); if (!grid) return;
    const own = A.filter(a => a.type === "own"), og = $("[data-own-grid]");
    if (og) og.innerHTML = own.map(card).join(""); if (!own.length) $("#products")?.remove();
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
    document.title = `${a.name} | KramoTECH Apps`;
    const own = a.type === "own", dl = httpsUrl(a.downloadUrl), off = httpsUrl(a.officialUrl), v = yt(a.youtubeId);
    const steps = (L(a.steps) || []), feats = (L(a.features) || []), ft = a.fileType || (["exe", "zip"].includes(a.downloadType) ? a.downloadType.toUpperCase() : "");
    const rows = [["version", dash(L(a.version))], ["size", dash(L(a.size))], ["system", dash(L(a.system))], ["license", dash(L(a.license))], ["released", date(a.releaseDate)], ...(ft ? [["fileType", ft]] : []), ...(a.fileName ? [["fileName", a.fileName]] : []), ...(a.architecture ? [["architecture", a.architecture]] : []), ...(a.interface ? [["uiType", a.interface]] : []), ...(a.developer ? [["developer", a.developer]] : [])];
    const btn = dl ? `<a class="btn btn-primary" href="${esc(dl)}" target="_blank" rel="noopener noreferrer">${esc(L(a.downloadLabel) || t("download"))} ↗</a>` : `<span class="btn btn-disabled" aria-disabled="true">${esc(t("downloadSoon"))}</span>`;
    root.innerHTML = `<div class="breadcrumbs"><a href="index.html">${esc(t("home"))}</a> / ${esc(a.name)}</div>
<div class="app-head"><div><span class="eyebrow">${esc(L(a.category))}${own ? " • " + esc(t("ownBadge")) : ""}</span><h1>${esc(a.name)}</h1><p class="lead">${esc(L(a.short))}</p><div class="hero-actions"><a class="btn btn-primary" href="#download">${esc(t("download"))} ↓</a>${off ? `<a class="btn btn-ghost" href="${esc(off)}" target="_blank" rel="noopener">${esc(t("officialLink"))} ↗</a>` : ""}<button class="btn btn-ghost" data-share>${esc(t("copyLink"))}</button></div></div><div class="app-image"><img src="${esc(img(a))}" alt="${esc(a.name)}"></div></div>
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
  document.addEventListener("error", e => { const i = e.target; if (i.tagName !== "IMG") return; const s = i.getAttribute("src") || ""; if (/\.(png|jpe?g|webp)$/i.test(s)) i.src = s.replace(/\.\w+$/, ".svg"); else if (!s.endsWith("logo.svg")) i.src = "assets/logo.svg"; }, true);
  try { chrome(); statics(); social(); home(); appPage(); contact(); } catch (e) { fail("Error: " + esc(e.message)); }
})();
