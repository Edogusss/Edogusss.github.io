/* CTF ve blog sayfalarının ortak yardımcıları */
const UI = {
  tr: {
    k1: "Siber güvenlik", k2: "Sızma testi", k3: "Yapay zekâ",
    about: "Hakkımda", projects: "Projeler", blog: "CTF ve blog", home: "Ana sayfa", top: "Başa dön",
    title: "CTF ve blog", sub: "CTF çözümlerim, siber güvenlik ve yapay zekâ üzerine yazılarım.",
    all: "Tümü", ctf: "CTF", post: "Blog", search: "Başlık, etiket ya da platform ara",
    ctfCount: "CTF çözümü", blogCount: "blog yazısı", platforms: "platform",
    min: "dk okuma", back: "Tüm yazılar", prev: "Önceki yazı", next: "Sonraki yazı",
    toc: "İçindekiler", copy: "Kopyala", copied: "Kopyalandı",
    platform: "Platform", category: "Kategori", difficulty: "Zorluk", date: "Tarih",
    empty: "Henüz yazı yok.", noMatch: "Aramana uyan yazı yok.",
    notFound: "Bu yazı bulunamadı.", tagFilter: "Etiket:", clear: "Temizle",
    offline: "Yazılar yüklenemedi. Dosyayı çift tıklayarak açtıysan yazılar görünmez; siteyi GitHub Pages ya da yerel bir sunucu üzerinden açman gerekiyor.",
  },
  en: {
    k1: "Cyber security", k2: "Penetration testing", k3: "AI",
    about: "About", projects: "Projects", blog: "CTF & blog", home: "Home", top: "Back to top",
    title: "CTF & blog", sub: "My CTF write-ups and posts on cyber security (in Turkish).",
    all: "All", ctf: "CTF", post: "Blog", search: "Search title, tag or platform",
    ctfCount: "CTF write-ups", blogCount: "blog posts", platforms: "platforms",
    min: "min read", back: "All posts", prev: "Previous post", next: "Next post",
    toc: "Contents", copy: "Copy", copied: "Copied",
    platform: "Platform", category: "Category", difficulty: "Difficulty", date: "Date",
    empty: "No posts yet.", noMatch: "No posts match your search.",
    notFound: "This post could not be found.", tagFilter: "Tag:", clear: "Clear",
    offline: "Posts could not be loaded. If you opened the file by double-clicking, posts won't show; open the site through GitHub Pages or a local server.",
  },
};
const DIFF_EN = { Kolay: "Easy", Orta: "Medium", Zor: "Hard" };

let lang = null;
try { lang = localStorage.getItem("lang"); } catch (e) {}
if (lang !== "tr" && lang !== "en") lang = "tr"; // varsayılan Türkçe: arama motorları da sayfayı Türkçe görür
const u = () => UI[lang];
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const diffText = (d) => (lang === "en" ? DIFF_EN[d] || d : d);
const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5"/></svg>';

/* .md dosyasının başındaki --- ... --- bilgilerini okur (araclar/liste-olustur.js ile aynı kurallar). */
function parseFrontMatter(text) {
  text = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: text };
  const meta = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^\s*([\w-]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^\[.*\]$/.test(v)) v = v.slice(1, -1).split(",").map((x) => x.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
    else if (v === "true" || v === "false") v = v === "true";
    else v = v.replace(/^["']|["']$/g, "");
    meta[kv[1].toLowerCase()] = v;
  }
  return { meta, body: text.slice(m[0].length) };
}

function fmtDate(iso, opts = { day: "numeric", month: "long", year: "numeric" }) {
  const d = new Date(iso + "T12:00:00");
  if (isNaN(d)) return iso || "";
  return d.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", opts);
}

async function loadList() {
  const r = await fetch("/yazilar/liste.json", { cache: "no-cache" });
  if (!r.ok) throw new Error(r.status);
  const d = await r.json();
  return (Array.isArray(d) ? d : d.yazilar || []).filter((p) => !p.taslak)
    .sort((a, b) => (b.tarih || "").localeCompare(a.tarih || ""));
}

function mountChrome(onLang) {
  document.documentElement.lang = lang;
  const t = u();
  document.querySelector(".nav").innerHTML = `
    <a href="/" class="brand"><img src="/assets/avatar.jpg" alt="" width="32" height="32">Doğukan Sansar</a>
    <div class="nav-links">
      <a href="/#hakkimda">${t.about}</a>
      <a href="/#projeler">${t.projects}</a>
      <a href="/yazilar.html" class="on">${t.blog}</a>
      <div class="lang" role="group" aria-label="Dil / Language">
        <button type="button" data-lang="tr" aria-pressed="${lang === "tr"}">TR</button>
        <button type="button" data-lang="en" aria-pressed="${lang === "en"}">EN</button>
      </div>
    </div>`;
  document.querySelector(".foot").innerHTML = `
    <span>© ${new Date().getFullYear()} Doğukan Sansar</span>
    <nav><a href="/">${t.home}</a><a href="/yazilar.html">${t.blog}</a><a href="/konu/siber-guvenlik/">${t.k1}</a><a href="/konu/sizma-testi/">${t.k2}</a><a href="/konu/yapay-zeka/">${t.k3}</a><a href="#" id="toTop">${t.top}</a></nav>`;
  $("toTop").onclick = (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); };
  document.querySelectorAll(".lang button").forEach((b) => (b.onclick = () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("lang", lang); } catch (e) {}
    mountChrome(onLang); onLang();
  }));
}
