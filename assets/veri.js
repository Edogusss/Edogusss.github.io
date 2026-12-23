/* =========================================================================
   SİTENİN TÜM İÇERİĞİ — Bilgilerini güncellemek için yalnızca bu dosyayı düzenle.
   Ana sayfa (index.html) hakkımda, deneyim, projeler ve yetenekler bölümlerini buradan okur.
   Metinler { tr: "...", en: "..." } şeklinde ya da tek dilde düz yazı olabilir.
   Projelerde "links" ile yeteneklere bağlantı verilir; proje kartında etiket olarak görünürler.
   ========================================================================= */
const PROFILE = {
  name: "Doğukan Sansar",
  fullName: "Talha Doğukan Sansar",
  alias: "Edogu",
  role: { tr: "Junior Pentester", en: "Junior Penetration Tester" },
  summary: {
    tr: "Lise öğrencisiyim ve 2 yılı aşkın süredir ForDefence'ta junior pentester olarak çalışıyorum. Sızma testleri ve phishing farkındalık simülasyonları yapıyor, boş zamanlarımda kendi güvenlik ve yapay zekâ araçlarımı geliştiriyorum.",
    en: "I'm a high school student and have been working as a junior penetration tester at ForDefence for over two years. I run penetration tests and phishing awareness simulations, and in my spare time I build my own security and AI tools.",
  },
  // Adres kaynakta düz yazılmıyor; adres toplayan botlar "@" içeren metni arar.
  email: ["iletisim", "edogu.online"].join(String.fromCharCode(64)),
  socials: [
    { label: "GitHub",   url: "https://github.com/Edogusss" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/do%C4%9Fukan-sansar-b55b90273" },
    { label: "Instagram", url: "https://www.instagram.com/dogukansansar/" },
  ],
  languages: { tr: "Türkçe (ana dil) · İngilizce (B2) · Almanca (A2)", en: "Turkish (native) · English (B2) · German (A2)" },
  cvPdf: { tr: "/assets/cv/Dogukan-Sansar-CV-TR.pdf", en: "/assets/cv/Dogukan-Sansar-CV-EN.pdf" },
};

const ITEMS = [
  // ---- Eğitim / Education
  { id: "school", type: "edu", year: 2023.7,
    title: { tr: "Lise Öğrenimi", en: "High School" },
    date: { tr: "Devam ediyor", en: "In progress" },
    desc: { tr: "Okulla birlikte profesyonel olarak siber güvenlik alanında çalışıyorum.", en: "Working professionally in cyber security alongside school." },
    links: ["linux"] },

  // ---- Deneyim / Experience
  { id: "fordefence", type: "job", year: 2024.35,
    title: { tr: "Junior Pentester", en: "Junior Penetration Tester" }, org: "ForDefence",
    date: { tr: "May 2024 — Günümüz", en: "May 2024 — Present" },
    points: {
      tr: ["Web uygulamaları ve ağ altyapıları için sızma testleri", "Bulguların raporlanması ve çözüm önerileri", "Kurumlar için phishing farkındalık simülasyonları", "Kendi kurduğum test laboratuvarını ekip içi pratik için paylaşma"],
      en: ["Penetration tests for web applications and network infrastructure", "Reporting findings with remediation advice", "Phishing awareness simulations for organisations", "Sharing my own test lab with the team for hands-on practice"],
    },
    links: ["pentest", "nmap", "kali", "websec", "phishing", "reporting", "linux"] },

  // ---- Projeler / Projects  (ilk link = projenin bağlı olduğu yer)
  { id: "testlab", type: "project", year: 2025.5, title: { tr: "Pentest Test Labı", en: "Pentest Test Lab" },
    desc: { tr: "Farklı zorluk seviyelerinde 4 test makinesi ve bir Active Directory laboratuvarından oluşan kendi test ortamım. Önce kendim için kurdum, herkesin işine yarayacağını fark edince ekip arkadaşlarımla paylaştım.",
            en: "My own test environment: 4 test machines of varying difficulty plus an Active Directory lab. I built it for myself first, then shared it with my teammates once I saw how useful it was." },
    links: ["me", "fordefence", "pentest", "ad", "linux", "kali"], url: "/blog/pentest-test-labi/" },
  { id: "xsslab", type: "project", year: 2026.6, title: { tr: "XSS Akademi", en: "XSS Academy" },
    desc: { tr: "Kendi öğrenimim için yaptığım, teori ve uygulamayı birleştiren, seviye seviye ilerleyen bir XSS eğitim platformu. Her seviyede açıklama, savunmasız kod örneği, ipucu ve çözüm var.",
            en: "A level-based XSS training platform I built for my own learning, combining theory and practice. Each level has an explanation, vulnerable code sample, hint and solution." },
    links: ["me", "websec", "node", "js"], url: "/blog/xss-akademi/" },
  { id: "orbit", type: "project", year: 2026.53, title: "Orbit",
    desc: { tr: "Kendi sunucumda çalışan, WhatsApp ve Telegram üzerinden konuşan, sesle uyanan ve sesimden beni tanıyan yapay zekâ asistanı. Takvim, mail, hatırlatma ve toplantı notlarını tek yerde topluyor.",
            en: "A self-hosted AI assistant that talks over WhatsApp and Telegram, wakes up by voice and recognises me by my voice. It brings calendar, mail, reminders and meeting notes together." },
    links: ["me", "python", "fastapi", "nextjs", "ts", "docker", "postgres", "redis", "llm", "voice"], url: "/blog/orbit/", site: "https://orbit.edogu.online/" },
  { id: "site", type: "project", year: 2026.97, title: { tr: "Bu site", en: "This site" },
    desc: { tr: "Şu an gezdiğin site: imleçle açık aranan bir açılış, saatime göre değişen bir \"Şu an\" bölümü, her projeye özel hareketli sahneler, ~ tuşuyla açılan gizli bir terminal ve Markdown dosyalarından kendiliğinden oluşan bir CTF ve blog bölümü.",
            en: "The site you're on: an opening where you hunt for flaws with your cursor, a \"right now\" section that follows my day, an animated scene for every project, a hidden terminal behind the ~ key and a CTF and blog section built automatically from Markdown files." },
    links: ["me", "js"], url: "/blog/bu-site/" },
  { id: "reconsuite", type: "project", year: 2026.72, title: "ReconSuite",
    with: { name: "Mert Ergün", url: "https://github.com/Mert305" },
    desc: { tr: "Mert Ergün ile birlikte geliştirdiğimiz, bug bounty ve sızma testi sırasında keşiften rapora kadar yardımcı olan bir Chrome eklentisi. Aktif testler yalnızca kapsam listesindeki hedeflerde ve açık onayla çalışıyor.",
            en: "A Chrome extension we built with Mert Ergün that helps during bug bounty and penetration testing, from recon to reporting. Active tests only run on in-scope targets with explicit consent." },
    links: ["me", "websec", "pentest", "js", "chromeext", "reporting"], url: "/blog/reconsuite/", site: "https://reconsuite.edogu.online/" },

  // ---- Yetenekler / Skills  (yılı otomatik)
  { id: "pentest", type: "skill", title: { tr: "Sızma Testi", en: "Penetration Testing" }, group: "sec" },
  { id: "websec", type: "skill", title: { tr: "Web Güvenliği", en: "Web Security" }, group: "sec" },
  { id: "phishing", type: "skill", title: { tr: "Phishing Simülasyonu", en: "Phishing Simulation" }, group: "sec" },
  { id: "ad", type: "skill", title: "Active Directory", group: "sec" },
  { id: "reporting", type: "skill", title: { tr: "Pentest Raporlama", en: "Pentest Reporting" }, group: "sec" },
  { id: "nmap", type: "skill", title: "Nmap", group: "tool" },
  { id: "kali", type: "skill", title: "Kali Linux", group: "tool" },
  { id: "linux", type: "skill", title: "Linux", group: "tool" },
  { id: "docker", type: "skill", title: "Docker", group: "tool" },
  { id: "python", type: "skill", title: "Python", group: "dev" },
  { id: "fastapi", type: "skill", title: "FastAPI", group: "dev" },
  { id: "js", type: "skill", title: "JavaScript", group: "dev" },
  { id: "ts", type: "skill", title: "TypeScript", group: "dev" },
  { id: "nextjs", type: "skill", title: "Next.js", group: "dev" },
  { id: "node", type: "skill", title: "Node.js", group: "dev" },
  { id: "chromeext", type: "skill", title: { tr: "Chrome Eklentisi (MV3)", en: "Chrome Extensions (MV3)" }, group: "dev" },
  { id: "postgres", type: "skill", title: "PostgreSQL", group: "dev" },
  { id: "redis", type: "skill", title: "Redis", group: "dev" },
  { id: "llm", type: "skill", title: { tr: "Yerel LLM (Ollama)", en: "Local LLMs (Ollama)" }, group: "ai" },
  { id: "voice", type: "skill", title: { tr: "Ses Tanıma (Whisper, Vosk)", en: "Speech (Whisper, Vosk)" }, group: "ai" },
];

/* ---- Şu an: günlük program (İstanbul saatiyle). Saatleri ve konuları buradan değiştirebilirsin.
   "items" birden fazlaysa o saat aralığında sırayla döner. "to" gece yarısını geçebilir (ör. 22:00 → 02:00). */
const SCHEDULE = {
  timezone: "Europe/Istanbul",
  blocks: [
    { from: "02:00", to: "07:00", kind: "sleep",
      title: { tr: "Uyuyorum", en: "Asleep" },
      items: { tr: ["Yazarsan sabah dönerim."], en: ["Write to me and I'll reply in the morning."] } },
    { from: "07:00", to: "09:00", kind: "road",
      title: { tr: "Yoldayım", en: "On the road" },
      items: { tr: ["İşe gidiyorum, mesajlara biraz geç dönebilirim."], en: ["Heading to work, I may reply a little late."] } },
    { from: "09:00", to: "17:00", kind: "work",
      title: { tr: "ForDefence'ta çalışıyorum", en: "Working at ForDefence" },
      items: {
        tr: ["Web uygulaması testi", "Phishing simülasyonu", "Ağ altyapısı testi", "Active Directory keşfi", "API güvenlik testi", "Pentest raporu yazımı", "Bulgular için çözüm önerileri"],
        en: ["Web application testing", "Phishing simulation", "Network infrastructure testing", "Active Directory recon", "API security testing", "Writing a pentest report", "Remediation advice for findings"] } },
    { from: "17:00", to: "19:00", kind: "road",
      title: { tr: "Yoldayım", en: "On the road" },
      items: { tr: ["Eve dönüyorum."], en: ["Heading home."] } },
    { from: "19:00", to: "20:00", kind: "break",
      title: { tr: "Akşam molası", en: "Evening break" },
      items: { tr: ["Biraz dinleniyorum."], en: ["Taking a short break."] } },
    { from: "20:00", to: "22:00", kind: "sport",
      title: { tr: "Spordayım", en: "Training" },
      items: { tr: ["Antrenman saati."], en: ["Workout time."] } },
    { from: "22:00", to: "02:00", kind: "projects",
      title: { tr: "Kişisel projelerimdeyim", en: "On my own projects" },
      items: {
        tr: ["Orbit'e yeni bir özellik", "ReconSuite'e yeni modül", "XSS Akademi'ye yeni seviye", "Yeni bir CTF makinesi", "Bir blog yazısı", "Test labında yeni senaryo"],
        en: ["A new feature for Orbit", "A new module for ReconSuite", "A new level for XSS Academy", "A new CTF machine", "A blog post", "A new scenario in the test lab"] } },
  ],
  /* Hafta sonu (cumartesi-pazar) için ayrı program istersen "weekend" içine aynı biçimde blocks yaz.
     Boş bırakırsan hafta sonu da yukarıdaki program gösterilir. Örnek:
     weekend: [ { from: "10:00", to: "14:00", kind: "projects", title: {...}, items: {...} }, ... ] */
  weekend: [
    { from: "02:00", to: "11:00", kind: "sleep",
      title: { tr: "Uyuyorum", en: "Asleep" },
      items: { tr: ["Hafta sonu uykusu. Yazarsan öğlen dönerim."], en: ["Weekend lie-in. Write to me and I'll reply around noon."] } },
    { from: "11:00", to: "12:00", kind: "prep",
      title: { tr: "Hazırlanıyorum", en: "Getting ready" },
      items: { tr: ["Güne yavaş başlıyorum."], en: ["Taking it slow this morning."] } },
    { from: "12:00", to: "13:00", kind: "meal",
      title: { tr: "Kahvaltıdayım", en: "Having breakfast" },
      items: { tr: ["Hafta sonu kahvaltısı."], en: ["Weekend breakfast."] } },
    { from: "13:00", to: "02:00", kind: "weekend",
      title: { tr: "Hafta sonu", en: "Weekend" },
      items: {
        tr: ["Kişisel projelerim üzerinde çalışıyorum", "Spordayım", "Ailemle vakit geçiriyorum", "Geziyorum", "Arkadaşlarımlayım"],
        en: ["Working on my own projects", "Training", "Spending time with my family", "Out exploring", "With friends"] } },
  ],
};

/* ---- CTF profilleri: doldurunca "CTF ve blog" bölümünün başında sayaç bandı olarak görünür. Boşsa görünmez.
   Örnek: { platform: "HackTheBox", url: "https://app.hackthebox.com/profile/12345", rank: "Hacker", solved: 25, label: { tr: "makine", en: "machines" } } */
const CTF_PROFILES = [
];

/* ---- Sertifikalar ve eğitimler: doldurunca "Deneyim ve eğitim" bölümünün altında görünür. Boşsa görünmez.
   status: "done" (alındı) ya da "preparing" (hazırlanıyor)
   Örnek: { title: "eJPT", org: "INE", year: 2026, status: "done", url: "https://..." } */
const CERTS = [
  { title: "Claude Code in Action", org: "Anthropic · Claude Academy", year: 2026, status: "done", url: "https://academy.claude.com/verify/3ec422624c6455ca3b4cc330abba8ebf" },
  { title: "Claude Code 101", org: "Anthropic · Claude Academy", year: 2026, status: "done", url: "https://academy.claude.com/verify/4c204de5c2cdfdf8da85a228292272cb" },
  { title: "Claude 101", org: "Anthropic · Claude Academy", year: 2026, status: "done", url: "https://academy.claude.com/verify/08add1b72be7c1a7fb04f1f4ba7ad0e1" }
];

/* ---- Ortak yardımcılar ---- */
// Dil: /en/ sayfası İngilizce açılır; ana sayfa, ziyaretçi değiştirmediyse Türkçedir (arama motorları da Türkçe görür).
let lang = document.documentElement.dataset.lang || null;
if (!lang) try { lang = localStorage.getItem("lang"); } catch (e) {}
if (lang !== "tr" && lang !== "en") lang = "tr";
function setLang(l) { lang = l; try { localStorage.setItem("lang", l); } catch (e) {} document.documentElement.lang = l; }
const T = (v) => (v == null ? "" : typeof v === "object" && !Array.isArray(v) ? (v[lang] ?? v.tr ?? v.en) : v);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const byId = Object.fromEntries(ITEMS.map((x) => [x.id, x]));
const ofType = (t) => ITEMS.filter((x) => x.type === t);
const skillsOf = (item) => (item.links || []).map((l) => byId[l]).filter((x) => x && x.type === "skill");
// Ortak geliştirici etiketi: "Mert Ergün ile" (profil bağlantılı)
const withHtml = (x) => {
  if (!x.with) return "";
  const a = `<a href="${esc(x.with.url)}" target="_blank" rel="noopener">${esc(x.with.name)}</a>`;
  return lang === "tr" ? `${a} ile` : `with ${a}`;
};
const SKILL_GROUPS = { sec: { tr: "Güvenlik", en: "Security" }, tool: { tr: "Araçlar", en: "Tools" }, dev: { tr: "Yazılım", en: "Development" }, ai: { tr: "Yapay Zekâ", en: "AI" } };
const BASE = "/";
const rootUrl = (u) => u;
async function loadPosts() {
  try { const r = await fetch(BASE + "yazilar/liste.json", { cache: "no-cache" }); return r.ok ? await r.json() : []; } catch (e) { return []; }
}
