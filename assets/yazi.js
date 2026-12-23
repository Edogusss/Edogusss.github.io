/* Blog yazısı sayfasının ortak parçası.
   Yayın sırasında araclar/sayfa-uret.js bununla hazır HTML üretir; tarayıcıda da dil değişimi,
   kod kopyalama, görsel büyütme ve içindekiler takibi buradan çalışır. (blog.js'ten sonra yüklenir) */
const slugify = (s) => s.toLocaleLowerCase("tr")
  .replace(/[çğıöşü]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" }[c]))
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "bolum";
const postUrl = (slug) => `/blog/${encodeURIComponent(slug)}/`;

function headHtml(p) {
  const t = u(), isCtf = p.tur === "ctf", tags = p.etiketler || [];
  const box = isCtf ? [[t.platform, p.platform], [t.category, p.kategori], [t.difficulty, p.zorluk], [t.date, fmtDate(p.tarih)]]
    .filter(([, v]) => v).map(([k, v]) => `<div><small>${k}</small><span${k === t.difficulty ? ` class="diff ${esc(String(v).toLocaleLowerCase("tr"))}"` : ""}>${esc(k === t.difficulty ? diffText(v) : v)}</span></div>`).join("") : "";
  return `
    <a class="back" href="/yazilar.html">← ${t.back}</a>
    <div class="meta-line"><span class="badge${isCtf ? " ctf" : ""}">${isCtf ? "CTF" : "Blog"}</span>
      ${isCtf ? "" : `<time datetime="${esc(p.tarih)}">${esc(fmtDate(p.tarih))}</time>`}<span>${p.dakika} ${t.min}</span></div>
    <h1>${esc(p.baslik)}</h1>
    ${p.ozet ? `<p class="sub">${esc(p.ozet)}</p>` : ""}
    ${box ? `<div class="ctf-box">${box}</div>` : ""}
    ${tags.length ? `<div class="tags">${tags.map((x) => `<a class="tag" href="/yazilar.html?etiket=${encodeURIComponent(x)}">#${esc(x)}</a>`).join("")}</div>` : ""}`;
}
function pagerHtml(p) {
  const t = u();
  return (p.eski ? `<a href="${postUrl(p.eski.slug)}"><small>← ${t.prev}</small><b>${esc(p.eski.baslik)}</b></a>` : "") +
    (p.yeni ? `<a class="next" href="${postUrl(p.yeni.slug)}"><small>${t.next} →</small><b>${esc(p.yeni.baslik)}</b></a>` : "");
}

if (typeof document !== "undefined" && document.getElementById("post")) {
  const post = JSON.parse($("post").textContent), prose = $("prose");
  const toc = $("toc");

  prose.querySelectorAll("img").forEach((img) => {
    img.onclick = () => {
      const z = document.createElement("div"); z.className = "zoom";
      const big = document.createElement("img"); big.src = img.src; big.alt = img.alt; z.appendChild(big);
      z.onclick = () => z.remove(); document.body.appendChild(z);
      addEventListener("keydown", function k(e) { if (e.key === "Escape") { z.remove(); removeEventListener("keydown", k); } });
    };
  });
  // kod blokları: renklendirme + dil etiketi + kopyala
  prose.querySelectorAll("pre > code").forEach((code) => {
    const pre = code.parentElement, m = code.className.match(/language-([\w+-]+)/);
    if (window.hljs) { try { if (m && hljs.getLanguage(m[1])) hljs.highlightElement(code); } catch (e) {} }
    const box = document.createElement("div"); box.className = "codeblock";
    pre.replaceWith(box);
    if (m) { const l = document.createElement("span"); l.className = "lang-label"; l.textContent = m[1]; box.appendChild(l); }
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "copy";
    btn.onclick = () => {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(code.textContent).then(() => {
        btn.textContent = u().copied; btn.classList.add("done");
        setTimeout(() => { btn.textContent = u().copy; btn.classList.remove("done"); }, 1500);
      });
    };
    box.prepend(pre); box.appendChild(btn);
  });
  // okuma ilerlemesi ve içindekilerde okunan bölüm
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("progress").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    let cur = null;
    prose.querySelectorAll("h2, h3").forEach((h) => { if (h.getBoundingClientRect().top < 140) cur = h.id; });
    toc.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
  }, { passive: true });

  const render = () => {
    $("head").innerHTML = headHtml(post);
    $("pager").innerHTML = pagerHtml(post);
    const h = toc.querySelector("h4"); if (h) h.textContent = u().toc;
    prose.querySelectorAll(".copy").forEach((b) => (b.textContent = u().copy));
    prose.lang = "tr";
  };
  mountChrome(render);
  render();
}
