# Sürüm notları

## [3.0.2] — 2026-12-18 · Yağmur yalnızca dışarıda

### Değişti
- Yağmur sesi yalnızca ev dışındaki sahnelerde çalar: ana menü, açılış hikâyesi ve evden çıkış.
- Eve girildiği andan itibaren yağmur kesilir; odalarda önceki hafif oda sesleri ve oyun müziği çalar.

## [3.0.1] — 2026-12-18 · Sağanak yağmur sesi ve ana menü

### Değişti
- Yağmur sesi yeniden yazıldı. Eski ses düz, tek kanallı bir hışırtıydı. Yenisi yoğun bir sağanak: gürültü zemininin üstünde binlerce küçük damla, suya düşen yakın damlalar ve zemine çarpan iri damlaların sıçraması.
- Ses artık stereo, şiddeti yavaşça dalgalanıyor ve iki katman farklı hızda çaldığı için tekrar ettiği duyulmuyor.
- Odalarda aynı yağmur, duvarın ardından geliyormuş gibi boğuk duyulur.
- Ses yine tarayıcıda üretilir; ses dosyası ve başkasına ait kayıt yoktur.
- Ana menüde öne çıkan düğme oyunun durumuna göre seçilir. Yarım kalmış oyun varsa **Devam Et** sarı ve üsttedir. İlk açılışta ve oyun bittiğinde **Yeni Macera** sarı ve üsttedir.
- Biten oyunun raporuna menüdeki **Macera Raporu** düğmesinden ulaşılır. Önceki sürümden kalan kayıt, devam edilene kadar ikinci sırada "Önceki sürüm kaydı" olarak görünür.

## [3.0.0] — 2026-12-18 · Kayıp Profesörün Sırrı

### Eklendi
- **Hikâye modu:** oyuncu adı girişi, üç sahnelik sinematik açılış (daktilo efekti, zarf, mektup, eve giriş), her bölüm için giriş ve bitiş sahnesi, *Hikâyeyi geç* düğmesi.
- **Karakterler ve diyalog sistemi:** Prof. Atlas, ORAN ve dedektif için özgün portreler; konuşan kişinin adı; küçük diyalog seçenekleri.
- **Bölümlere özel ilerleme:** mutfakta gizli formül (5 parça), oturma odasında televizyondaki güvenlik kaydının %20'şer onarılması, çalışma odasında bilgisayardaki sistem erişimi göstergesi. Çözülen her eşyanın kilidi açılır.
- **İki son:** “Yarım Kalan Gizem” ve “Kayıp Profesörün Sırrı Çözüldü”; karar anına geri dönüp diğer sonu keşfetme.
- **Final bulmacası:** oran, doğru orantı ve ters orantıyı birleştiren, rastgele değerlerle üretilen üç aşamalı son kod.
- **Dedektif günlüğü** (6 sekme), **envanter** (11 nesne, inceleme), odalara gizlenmiş **6 isteğe bağlı nesne**, tavandaki sensöre dokununca konuşan ORAN.
- **Üç kademeli ipucu:** kavram → yöntem → adım adım (son işlem öğrenciye bırakılır).
- **10 başarım** (kalıcı), **oyun sonu raporu** (süre, yanlış deneme, konu bazlı doğruluk, final ayrı, kişisel öneriler) ve yazdırılabilir **başarı belgesi**.
- **Ses sistemi:** 20 ses efekti, mekâna özgü 7 ortam sesi, hafif müzik, ses seviyesi, isteğe bağlı metin seslendirme. Tamamı tarayıcıda üretilir; ses dosyası yoktur.
- **Ana menü:** akşam vakti ev, yağmur, ışıklı ve titreyen pencereler, sallanan ağaçlar, yavaş yakınlaşma; *Öğrenme Çıktıları* ve *Başarımlar* pencereleri.
- **Otomatik testler:** `tests/tasks.test.js` (3472 denetim) ve `tests/story.test.js` (885 denetim).
- `README.md`, `STORY.md`, `TEST_REPORT.md`, `CHANGELOG.md`.

### Değişti
- Cevap alanı sadeleşti: etiket yalnızca **“Cevabın”**, kutuda **“Cevabını yaz...”**. Biçim uyarıları örnek sayı içermez; yardım metnindeki örnek oran kaldırıldı.
- Cevabı ya da çözüm yöntemini sezdiren görseller kaldırıldı: terazi sorusundaki parça modeli, harita sorusundaki “1 cm = … cm” satırı, grafik eksenindeki sayı etiketleri ve yöntem açıklayan alt yazılar.
- Renk dili akşam paletine geçti (gece laciverti, turkuaz, altın sarısı); odalar pastel kimliğini korur, pencerelerden yağmurlu gece görünür.
- Çalışma odasının ilk görevi hikâyeye uyarlandı (kişi/saat → işlemci/dakika); sayılar ve çözüm aynı.
- Bildirimler ekranın üst bölümünde ve birleştirilmiş olarak gösterilir.
- Telefonda oyun menüsü alt çubuğa taşındı (Günlük, Envanter, Yardım, Ayarlar, Menü).
- Kod tek dosyadan `css/` ve `js/` dosyalarına ayrıldı; hikâye metinleri tek bir veri dosyasında toplandı.
- Kayıt sürümü 3'e yükseldi. V1 ve V2 kayıtları ilk açılışta otomatik taşınır; eski kayıt silinmez.

### Korundu
- Üç oda, her odada beş görev, toplam 15 temel soru ve kademeli zorluk.
- Soruların matematiği, cevap denetimi (kesir çizgisi ve iki nokta ile oran, birimli sayı), tipik hata mesajları.
- Puanlama (ilk denemede 10, sonra 5; temel görevlerden en fazla 150), ipucunun puan düşürmemesi.
- Şifre rakamları, tuş takımlı kasa, üç anahtar ve çıkış kapısı.
- Süre sınırının olmaması, tekrar oynanabilirlik, kaldığı yerden devam.
- V2 sürümü `v2/` klasöründe olduğu gibi durur.

### Düzeltildi (geliştirme sırasında testlerle bulundu)
- Final bulmacasında oran 1/4 olduğunda üçüncü ipucu cevabı veriyordu; o değer çifti değiştirildi.
- Hikâye kutusunun iki sınıf adı V2 stilleriyle çakışıyordu; metin dar bir sütuna sıkışıyordu.
- Ev sahnesinde diyalog kutusu dokunulacak kapıyı kapatıyordu.
- Birden çok nesne kazanılınca bildirimler yığılıp diyaloğu kapatıyordu.
- Üst paneldeki etiket yazıları koyu zeminde görünmüyordu.
- 1366×768'de görev ve kasa panelleri ekrana sığmıyordu; telefonda üst panel sahneyi aşağı itiyordu.

## [2.0.0] — 2026-12-08
- 2.5D perspektifli oda sahneleri, özgün eşya çizimleri, pastel palet.
- Soru kartı, soruya özel destekleyici görseller, hata türüne özel geri bildirim.
- Tuş takımlı kasa, oda geçiş kartları, çıkış kapısı ve sonuç ekranı.
- Telefon ve tablet uyumu, kaldığı yerden devam.

## [1.0.0]
- İlk sürüm: üç oda, 15 soru, şifre defteri ve kasa.
