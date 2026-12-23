// Yayından hemen önce çalışır: arama motorlarının JavaScript beklemeden okuyabileceği hazır HTML üretir.
//   node araclar/sayfa-uret.js _site
// Üretilenler: /blog/<yazi>/, /konu/<konu>/, /en/ ve ana sayfa ile yazı listesindeki hazır bağlantılar.
const fs = require("fs"), path = require("path"), vm = require("vm");
const { marked } = require("./marked.min.js");
const { build, parseFrontMatter } = require("./liste-olustur.js");
const KONULAR = require("./konular.js");

const OUT = path.resolve(process.argv[2] || "_site"), SRC = path.join(__dirname, "..");
const SITE = "https://edogu.online";
const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");
const write = (f, s) => { const p = path.join(OUT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
function swap(s, from, to) { if (!s.includes(from)) throw new Error("Şablonda bulunamadı: " + from.slice(0, 80)); return s.replace(from, () => to); }

// Tarayıcıdaki yardımcıların aynısını kullan
const ctx = vm.createContext({ URLSearchParams, encodeURIComponent });
vm.runInContext(read("assets/blog.js") + "\n" + read("assets/yazi.js") + "\nglobalThis.B = { headHtml, pagerHtml, slugify, esc, fmtDate, UI, postUrl };", ctx);
const { headHtml, pagerHtml, slugify, esc, fmtDate, UI } = ctx.B;
const vctx = vm.createContext({ document: { documentElement: { dataset: {} } } });
vm.runInContext(read("assets/veri.js") + "\nglobalThis.V = { PROFILE };", vctx);
const { PROFILE } = vctx.V;

const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const PERSON = { "@type": "Person", "@id": SITE + "/#person", name: "Doğukan Sansar", alternateName: "Edogu", url: SITE + "/", jobTitle: "Junior Penetration Tester" };

const page = ({ title, desc, url, type, ld, body, scripts = "" }) => `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Doğukan Sansar">
<meta property="og:locale" content="tr_TR">
<meta property="og:image" content="${SITE}/assets/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="author" content="Talha Doğukan Sansar">
<meta name="theme-color" content="#F2F4F7">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="icon" href="/assets/logo-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<script type="application/ld+json">${json(ld)}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/blog.css">
</head>
<body>
${body}
<footer class="foot"></footer>
${scripts}
</body>
</html>
`;
const crumbs = (list) => ({ "@type": "BreadcrumbList", itemListElement: list.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });

// Yazı içindeki ham HTML etiketleri çalıştırılmaz, düz metin olarak gösterilir (yalnızca yorumlar silinir)
marked.use({ gfm: true, renderer: { html: (h) => { const s = typeof h === "string" ? h : h.text; return /^\s*<!--[\s\S]*-->\s*$/.test(s) ? "" : esc(s); } } });

function article(md) {
  const used = {}, heads = [];
  const html = marked.parse(md)
    .replace(/<(h[23])>([\s\S]*?)<\/\1>/g, (_, tag, inner) => {
      const text = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
      let id = slugify(text); used[id] = (used[id] || 0) + 1; if (used[id] > 1) id += "-" + used[id];
      heads.push({ tag, id, text });
      return `<${tag} id="${id}">${inner}</${tag}>`;
    })
    .replace(/<img src="(?!https?:|data:|\/)(?:\.\/)?/g, '<img loading="lazy" src="/yazilar/')
    .replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http')
    .replace(/(<pre>[\s\S]*?<\/pre>)|<code>([A-Za-z0-9_]{2,24}\{[^{}\s<]+\})<\/code>/g, (m, pre, flag) => pre || `<code class="flag">${flag}</code>`);
  if (/<script|<iframe|\son\w+\s*=\s*["']|href="\s*javascript:/i.test(html.replace(/<pre>[\s\S]*?<\/pre>/g, ""))) throw new Error("Yazıda çalıştırılabilir HTML var");
  return { html, heads };
}

const { posts } = build();
posts.forEach((p, i) => {
  const { body } = parseFrontMatter(read(`yazilar/${p.slug}.md`));
  const { html, heads } = article(body);
  const url = `${SITE}/blog/${p.slug}/`;
  const kisa = (x) => x && { slug: x.slug, baslik: x.baslik };
  const veri = { ...p, eski: kisa(posts[i + 1]), yeni: kisa(posts[i - 1]) };
  const toc = heads.length > 1 ? `<h4>${UI.tr.toc}</h4>` + heads.map((h) => `<a href="#${h.id}" class="${h.tag}">${esc(h.text)}</a>`).join("") : "";
  const img = (html.match(/<img[^>]*src="(\/[^"]+)"/) || [])[1];
  write(`blog/${p.slug}/index.html`, page({
    title: `${p.baslik} — Doğukan Sansar`, desc: p.ozet || p.baslik, url, type: "article",
    ld: { "@context": "https://schema.org", "@graph": [
      { "@type": "BlogPosting", "@id": url + "#yazi", headline: p.baslik, description: p.ozet, url, mainEntityOfPage: url, datePublished: p.tarih, inLanguage: "tr",
        image: SITE + (img || "/assets/og.png"), keywords: p.etiketler.map((e) => e.replace(/-/g, " ")).join(", "), author: PERSON, publisher: { "@id": SITE + "/#person" } },
      crumbs([["Doğukan Sansar", SITE + "/"], ["CTF ve blog", SITE + "/yazilar.html"], [p.baslik, url]]),
    ] },
    body: `<div class="progress" id="progress"></div>
<header class="nav"></header>
<main>
  <section class="phead" id="head">${headHtml(veri)}</section>
  <div class="layout">
    <div>
      <article class="prose" id="prose">${html}</article>
      <div class="pager" id="pager">${pagerHtml(veri)}</div>
    </div>
    <aside class="toc" id="toc">${toc}</aside>
  </div>
</main>`,
    scripts: `<script type="application/json" id="post">${json(veri)}</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
<script src="/assets/blog.js"></script>
<script src="/assets/yazi.js"></script>`,
  }));
});

const rows = (list) => list.map((p) => {
  const d = new Date(p.tarih + "T12:00:00"), ctf = p.tur === "ctf";
  return `<a class="prow" href="/blog/${p.slug}/">
      <div class="when"><b>${d.getDate()}</b>${esc(fmtDate(p.tarih, { month: "short", year: "numeric" }))}</div>
      <div><div class="meta-line"><span class="badge${ctf ? " ctf" : ""}">${ctf ? "CTF" : "Blog"}</span><span>${p.dakika} dk okuma</span></div>
        <h2>${esc(p.baslik)}</h2><p>${esc(p.ozet)}</p></div>
      <span class="go"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5"/></svg></span>
    </a>`;
}).join("\n");

for (const k of KONULAR) {
  const url = `${SITE}/konu/${k.slug}/`, list = posts.filter(k.uygun);
  write(`konu/${k.slug}/index.html`, page({
    title: `${k.baslik} — Doğukan Sansar`, desc: k.aciklama, url, type: "website",
    ld: { "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", "@id": url, url, name: k.baslik, description: k.aciklama, inLanguage: "tr", author: PERSON,
        mainEntity: { "@type": "ItemList", itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/blog/${p.slug}/`, name: p.baslik })) } },
      crumbs([["Doğukan Sansar", SITE + "/"], ["CTF ve blog", SITE + "/yazilar.html"], [k.ad, url]]),
    ] },
    body: `<header class="nav"></header>
<main>
  <section class="phead"><a class="back" href="/yazilar.html">← Tüm yazılar</a><h1>${esc(k.ad)}</h1><p class="sub">${esc(k.alt)}</p></section>
  <div class="layout konu"><article class="prose">${k.govde}<h2>Bu konudaki yazılar</h2></article></div>
  <div class="plist">${rows(list)}</div>
</main>`,
    scripts: `<script src="/assets/blog.js"></script>\n<script>mountChrome(() => {});</script>`,
  }));
}

// Yazı listesi ve ana sayfa: JavaScript çalışmadan da bağlantılar ve özet görünsün
write("yazilar.html", swap(read("yazilar.html"), '<div class="plist" id="posts"></div>', `<div class="plist" id="posts">${rows(posts)}</div>`));
const kart = posts.slice(0, 6).map((p) => `<a class="post" href="/blog/${p.slug}/"><span class="kind"><b>${p.tur === "ctf" ? "CTF" : "Blog"}</b></span><h4>${esc(p.baslik)}</h4></a>`).join("");
let home = swap(read("index.html"), '<div class="posts" id="posts"></div>', `<div class="posts" id="posts">${kart}</div>`);
write("index.html", swap(home, '<p id="summary"></p>', `<p id="summary">${esc(PROFILE.summary.tr)}</p>`));

// İngilizce ana sayfa: /en/
const STR = vm.runInNewContext("(" + home.match(/const STR = (\{[\s\S]*?\n\});/)[1] + ")");
const EN = { title: "Doğukan Sansar (Edogu) — Cyber Security, Pentesting and AI", desc: "Doğukan Sansar (Edogu): junior penetration tester at ForDefence. Penetration testing, phishing simulations, AI projects, CTF write-ups and the tools I build." };
let en = swap(home, '<p id="summary"></p>', `<p id="summary">${esc(PROFILE.summary.en)}</p>`);
en = swap(en, '<html lang="tr">', '<html lang="en" data-lang="en">');
en = en.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(EN.title)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(EN.desc))
  .replace(/(<meta (?:property="og|name="twitter):title" content=")[^"]*/g, (_, a) => a + esc(EN.title))
  .replace(/(<meta (?:property="og|name="twitter):description" content=")[^"]*/g, (_, a) => a + esc(EN.desc))
  .replace(/(data-i18n="(\w+)"[^>]*>)([^<]+)(?=<)/g, (m, a, k) => STR.en[k] ? a + esc(STR.en[k]) : m);
en = swap(en, '<link rel="canonical" href="https://edogu.online/">', '<link rel="canonical" href="https://edogu.online/en/">');
en = swap(en, '<meta property="og:url" content="https://edogu.online/">', '<meta property="og:url" content="https://edogu.online/en/">');
en = swap(en, '<meta property="og:locale" content="tr_TR">', '<meta property="og:locale" content="en_GB">');
en = swap(en, '<meta property="og:locale:alternate" content="en_GB">', '<meta property="og:locale:alternate" content="tr_TR">');
write("en/index.html", en);
write("blog/index.html", `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>CTF ve blog — Doğukan Sansar</title><link rel="canonical" href="${SITE}/yazilar.html"><meta http-equiv="refresh" content="0; url=/yazilar.html"></head><body><a href="/yazilar.html">Tüm yazılar</a></body></html>\n`);

console.log(`✓ ${posts.length} yazı, ${KONULAR.length} konu sayfası, /en/ → ${path.relative(process.cwd(), OUT)}`);
