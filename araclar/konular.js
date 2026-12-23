/* Konu sayfaları: edogu.online/konu/<slug>/
   Metinleri buradan değiştirebilirsin. "etiketler" listesindeki etiketlerden birini taşıyan
   her yeni yazı ilgili konu sayfasında kendiliğinden görünür. */
const secim = (etiketler) => (p) => (p.etiketler || []).some((e) => etiketler.includes(e));

module.exports = [
  {
    slug: "siber-guvenlik",
    ad: "Siber güvenlik",
    baslik: "Siber güvenlik yazıları ve başlangıç rehberi",
    aciklama: "Siber güvenlik (bilişim güvenliği) nedir, neleri kapsar, nereden başlanır? Pentester Doğukan Sansar'ın Türkçe yazıları, rehberleri ve CTF çözümleri.",
    alt: "Siber güvenliğe nereden başlanır, hangi alanları var ve burada ne bulabilirsin.",
    uygun: (p) => p.tur === "ctf" || secim(["siber-güvenlik", "güvenlik", "pentest", "phishing", "web-güvenliği", "nmap", "farkındalık", "linux"])(p),
    govde: `
<h2>Siber güvenlik nedir?</h2>
<p>Siber güvenlik ya da bilişim güvenliği; sistemleri, ağları, uygulamaları ve onları kullanan insanları saldırılara karşı koruma işidir. Ben bu işin saldırgan tarafındayım: ForDefence'ta junior pentester olarak izinli sızma testleri ve phishing simülasyonları yapıyor, bulduğum açıkları nasıl kapatılacağıyla birlikte raporluyorum.</p>
<h2>Hangi alanları var?</h2>
<ul>
<li><strong>Sızma testi:</strong> Sisteme bir saldırgan gibi, ama izinle bakmak. <a href="/konu/sizma-testi/">Sızma testi yazıları</a></li>
<li><strong>Web güvenliği:</strong> XSS, IDOR ve SQL enjeksiyonu gibi uygulama açıkları.</li>
<li><strong>Sosyal mühendislik:</strong> Yazılımı değil insanı hedef alan saldırılar. <a href="/blog/adim-adim-phishing/">Phishing adım adım nasıl ilerler?</a></li>
<li><strong>Savunma:</strong> Firewall, izleme ve olay müdahalesi. <a href="/blog/firewall-varken-pentest/">Firewall varken pentest'e gerek var mı?</a></li>
</ul>
<h2>Nereden başlamalı?</h2>
<p>Önce temel ağ ve Linux bilgisi, sonra bol pratik. Sıfırdan başlıyorsan <a href="/blog/nmap-101/">Nmap 101</a> ile ilk taramanı yapabilir, ardından <a href="/blog/htb-cap/">HackTheBox Cap çözümü</a> ile bir makinenin baştan sona nasıl ele geçirildiğini görebilirsin. Denemelerini yalnızca kendi labında ya da izinli ortamlarda yap.</p>`,
  },
  {
    slug: "sizma-testi",
    ad: "Sızma testi",
    baslik: "Sızma testi (pentest) yazıları ve CTF çözümleri",
    aciklama: "Sızma testi (pentest) nedir, hangi adımlardan oluşur, firewall varken neden gerekir? Nmap rehberi, test labı ve HackTheBox çözümleriyle Türkçe yazılar.",
    alt: "Pentest nedir, nasıl ilerler ve nasıl pratik yapılır.",
    uygun: (p) => p.tur === "ctf" || secim(["pentest", "nmap", "xss", "web-güvenliği", "bug-bounty", "active-directory"])(p),
    govde: `
<h2>Sızma testi nedir?</h2>
<p>Sızma testi (pentest), bir sisteme gerçek bir saldırganın gözüyle, ama izinle ve belirlenen kapsam içinde saldırmaktır. Amaç uzun bir açık listesi çıkarmak değil, gerçekten neyin risk altında olduğunu göstermektir.</p>
<h2>Hangi adımlardan oluşur?</h2>
<ol>
<li><strong>Kapsam ve izin:</strong> Neyin, ne zaman, hangi sınırlarla test edileceği yazılı olarak netleşir.</li>
<li><strong>Keşif:</strong> Açık portlar, servisler ve teknolojiler çıkarılır. <a href="/blog/nmap-101/">Nmap 101</a> bu adımın temelini anlatıyor.</li>
<li><strong>Zafiyet tespiti ve sömürü:</strong> Bulunan açıkların gerçekten işe yarayıp yaramadığı kontrollü biçimde denenir.</li>
<li><strong>Yetki yükseltme:</strong> İçeri girildiyse ne kadar ileri gidilebildiğine bakılır.</li>
<li><strong>Raporlama:</strong> Her bulgu, riski ve çözüm önerisiyle yazılır.</li>
</ol>
<h2>Nasıl pratik yapılır?</h2>
<p>En iyi yol kendi ortamını kurmak ve CTF çözmek. <a href="/blog/pentest-test-labi/">Kendi test labımı</a> bu yüzden kurdum, <a href="/blog/xss-akademi/">XSS Akademi'yi</a> de aynı sebeple yazdım.</p>`,
  },
  {
    slug: "yapay-zeka",
    ad: "Yapay zekâ",
    baslik: "Yapay zekâ ve siber güvenlik yazıları",
    aciklama: "Yapay zekâ (AI) güvenliği, yapay zekâ ajanlarının riskleri ve kendi asistanım Orbit. Siber güvenlik tarafında çalışan biri olarak Türkçe yazılarım.",
    alt: "Yapay zekânın riskleri, saldırı ve savunmadaki yeri ve kendi yaptığım asistan.",
    uygun: secim(["yapay-zeka", "ajanlar"]),
    govde: `
<h2>Yapay zekâ siber güvenliği nasıl değiştiriyor?</h2>
<p>İki yönlü. Saldırgan tarafında daha inandırıcı phishing mesajları ve daha hızlı açık arama, savunma tarafında daha hızlı analiz var. Sohbet eden bir modelden farklı olarak yapay zekâ ajanları komut çalıştırıp dosya açabildiği için, benim için asıl soru bir sistemin neler söyleyebildiği değil, neye dokunabildiği.</p>
<p>Bu konuyu <a href="/blog/yapay-zekadan-korkmali-miyiz/">Yapay Zekâdan Korkmalı mıyız?</a> yazısında güncel örneklerle anlattım. Ekim 2025'te atv Ana Haber'in yapay zekâ risklerini ele alan haberinde de yer aldım.</p>
<h2>Kendi yapay zekâ asistanım</h2>
<p>Orbit, kendi sunucumda çalışan ve sesimden beni tanıyan asistanım. <a href="/blog/orbit/">Neden ve nasıl yaptığımı</a> yazdım, <a href="https://orbit.edogu.online/">tanıtım sayfasına</a> da göz atabilirsin.</p>`,
  },
];
