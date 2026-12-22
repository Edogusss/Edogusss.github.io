---
baslik: "Bu siteyi nasıl yaptım?"
tarih: 2026-12-20
tur: blog
ozet: Sitemi baştan yeniden tasarladım. İmleçle açık aranan açılış ekranı, saate göre değişen "Şu an" bölümü, gizli terminal ve arkadaki basit yapı.
etiketler: [web, javascript, canvas, tasarım]
---

## Neden yeniden yaptım?

İlk sürümde aynı içeriği birçok farklı şekilde gösteriyordum: klasik bir CV, bir evren görünümü ve telefona özel dört ayrı deneyim. Fikir eğlenceliydi ama bakımı zordu ve ziyaret eden biri neye bakacağını kestiremiyordu. Bu sefer tek bir sayfa yaptım ve o sayfanın iyi olmasına odaklandım.

İlham aldığım yerler Apple, OpenAI ve Google'ın Antigravity sayfaları oldu: büyük yazılar, bol boşluk ve kaydırdıkça bir şeylerin olduğu sayfalar.

## Açılış: açığı bul

Açılış ekranı bir nokta ağı. İmleç bir tarayıcı gibi üzerinde dolaşıyor, yaklaştığı noktalar mavileşip kenara itiliyor. Ağın içinde rastgele yerlere 12 tane "açık" saklı: XSS, SQL Injection, IDOR, SSRF, açık port, zayıf parola gibi. Bazıları imleç değince hemen çıkıyor; SQL Injection, IDOR, SSRF ve RCE gibi derin olanlar için imleci bir saniye kadar üzerinde tutmak gerekiyor, etrafında dolan bir halka taramanın ilerlediğini gösteriyor. Bulunan her açığın adı kısa süre yanında beliriyor ve sayaç artıyor. Telefonda aynı şey parmakla yapılıyor. Bir de ayrı bir nokta katmanı var: noktalar bir araya gelip Edogu, Doğukan Sansar, Orbit, ReconSuite ve Pentester yazıyor, aralarda kilit, terminal, böcek ve kalkan şekline giriyor. Ekrana tıklayınca bir şok dalgası yayılıyor. Aşağı kaydırınca aynı noktalar sonraki bölüme akıyor ve metin şifreden çözülürken önce açık bir kilide, sonra bir böceğe, en son da bir kalkana dönüşüyor. Başlıktaki cümle de işimi özetliyor: "Saldırgan gibi düşünürüm, savunma için."

Her şey tek bir `<canvas>` üzerinde çiziliyor. Her karede her noktanın imlece uzaklığına bakılıyor ve bu uzaklıktan yumuşak bir etki değeri hesaplanıyor:

```js
const k = Math.max(0, 1 - dist / R);
const e = k * k * (3 - 2 * k);   // yumuşak geçiş (smoothstep)
d.s += (e - d.s) * 0.18;          // ani değil, süzülerek değişsin
```

## "Şu an" bölümü

Bu bölüm ziyaretçi nerede olursa olsun İstanbul saatine bakıyor ve o an ne yaptığımı gösteriyor. Mesai saatlerinde web testi, phishing simülasyonu gibi konular sırayla dönüyor; gece geç saatlerde kişisel projelerim. Altındaki 24 saatlik şeritte şu anki saat kırmızı bir çizgiyle görünüyor. Programın kendisi tek bir veri dosyasında duruyor, değiştirmek için sadece saatleri düzenlemem yetiyor.

## Her projeye bir sahne

Projeler bölümünde sol tarafta yazı, sağ tarafta kaydırdıkça değişen bir sahne var. Orbit için konuşan bir küre, ReconSuite için tarama yapan bir eklenti penceresi, test labı için makineleri sırayla ele geçiren bir saldırı haritası, XSS Akademi için seviye seviye değişen payload'lar. Hepsi resim ya da video değil; HTML, CSS ve biraz JavaScript.

## Gizli terminal

Klavyede `~` tuşuna basınca üstten bir terminal açılıyor. `help` yazınca komutlar çıkıyor: `whoami`, `ls projeler`, `cat orbit`, `nmap edogu.online` gibi. `nmap` çıktısındaki portlara tıklayınca sitenin ilgili bölümüne gidiyorsun. Bir de `cat flag.txt` var; ama açılış ekranındaki 7 açığı bulmadan okunmuyor.

## Arkadaki yapı

- **Derleme adımı yok.** Site saf HTML, CSS ve JavaScript.
- **Tek veri dosyası.** Deneyimim, projelerim, yeteneklerim ve günlük programım `assets/veri.js` dosyasında. Bir bilgiyi orada güncelleyince sayfanın her yerinde değişiyor.
- **Yazılar Markdown.** `yazilar/` klasörüne yeni bir `.md` dosyası koyunca GitHub Actions listeyi kendisi oluşturuyor ve yazı yayına giriyor.
- **İki dil.** Sağ üstteki düğmeyle Türkçe ve İngilizce arasında geçiş yapılabiliyor; seçim tarayıcıda hatırlanıyor.
- **Barındırma.** Site GitHub Pages'te duruyor. Alan adı edogu.online; DNS'i Cloudflare'da.
- **Güvenlik.** Sitede bir açık bulan biri bana nasıl ulaşacağını `/.well-known/security.txt` dosyasında bulabiliyor.

## Sırada ne var?

- Daha fazla CTF çözümü
- CTF profillerim ve sertifikalarım için ayrı bölümler
- Hafta sonu için ayrı bir "Şu an" programı
