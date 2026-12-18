# Evden Kaçış: Kayıp Profesörün Sırrı (V3.0)

7. sınıf matematik dersinin **oran ve orantı** konusu için hikâye tabanlı bir macera oyunu.
Kayıp Profesör Atlas'ın evinde üç odayı keşfet, on beş görevi çöz, üç güvenlik anahtarını topla ve kararını ver: evden kaç ya da profesörü kurtar.

> “Üç anahtar, on beş görev ve çözülmeyi bekleyen bir sır...”

- **Oyna:** https://busars78-sudo.github.io/evden-kacis/ (bu dal `main` ile birleştirildikten sonra V3 yayınlanır)
- **V2 yedeği:** [`v2/index.html`](v2/index.html) — önceki sürüm olduğu gibi korunur ve `/v2/` adresinden oynanabilir.
- **Hedef kitle:** 7. sınıf · **Süre:** 15–25 dakika · **Dil:** Türkçe

## Öne çıkanlar

- **Hikâye modu:** sinematik açılış (daktilo efekti, zarf ve mektup, eve giriş), her bölümün giriş ve bitiş sahnesi, iki farklı son.
- **Üç bölüm, 15 temel görev:** oran (kolay), doğru orantı (orta), ters orantı · ölçek · çok adımlı problemler (zor). Sayılar her oyunda rastgele değişir.
- **Final bulmacası:** üç bölümün kazanımlarını birleştiren üç aşamalı son kod.
- **Karakterler:** Prof. Atlas, evin yapay zekâsı ORAN ve oyuncunun adını taşıyan dedektif; portreli diyaloglar ve küçük seçimler.
- **Dedektif günlüğü:** hikâye, mevcut görev, ipuçları, mektuplar, matematik notları ve tamamlanan görevler.
- **Envanter:** 11 nesne, her biri özgün çizimle incelenebilir. Ayrıca odalara gizlenmiş 6 isteğe bağlı nesne.
- **Öğretici geri bildirim:** üç kademeli ipucu (kavram → yöntem → adım adım), tipik hatalara özel açıklamalar, cezalandırmayan dil.
- **10 başarım** (kalıcı), **oyun sonu raporu** (konu bazlı performans, kişisel öneriler) ve yazdırılabilir **başarı belgesi**.
- **Ses:** tamamı tarayıcıda üretilen efektler, ortam sesleri ve hafif müzik (varsayılan kapalı); isteğe bağlı metin seslendirme.
- Telefon, tablet ve bilgisayarda çalışır; kaldığın yerden devam eder; V2 kayıtlarını otomatik taşır.

## Çalıştırma

Sunucu, derleme ya da kurulum gerekmez.

- **En kolay yol:** `index.html` dosyasını tarayıcıda aç.
- **Önerilen (kayıt ve yazı tipleri için):** klasörü basit bir web sunucusuyla aç:

```
python -m http.server 8000
```

Sonra `http://localhost:8000` adresine git. Bazı tarayıcılar dosya doğrudan açıldığında (`file://`) ilerlemeyi kaydetmez.

İnternet yoksa oyun çalışır; yalnızca Fredoka, Nunito ve Caveat yazı tipleri yerine cihazın yazı tipleri kullanılır.

## Dosya yapısı

| Dosya | İçerik |
|---|---|
| `index.html` | Ekranlar ve pencereler (ana menü, sinematik sahne, oyun, rapor, belge) |
| `css/game.css` | Temel stiller (V2'den) |
| `css/story.css` | V3 görünümü: akşam paleti, yağmur, diyalog kutusu, günlük, envanter, rapor, belge, yazdırma |
| `js/art.js` | Simgeler, eşya çizimleri, oda sahneleri |
| `js/art-story.js` | Hikâye çizimleri: ev, zarf, mektup, portreler, envanter ikonları, televizyon kaydı, laboratuvar |
| `js/tasks.js` | **QuestionManager:** 15 görev, final bulmacası, ipuçları, cevap denetimi |
| `js/story.js` | Hikâye verisi: sahneler, diyaloglar, nesneler, gizli nesneler, başarımlar, günlük |
| `js/audio.js` | **AudioManager:** ses efektleri, ortam sesi, müzik, metin seslendirme |
| `js/managers.js` | **SaveManager, ProgressManager, InventoryManager, AchievementManager** |
| `js/game.js` | **StoryManager, DialogueManager**, sahne çizimi, soru kartı, kasa, günlük, rapor, olaylar |
| `tests/` | Otomatik testler (Node) |
| `v2/` | V2 sürümünün yedeği |
| `STORY.md` | Hikâye, sahne kimlikleri ve hikâye verisini düzenleme rehberi |
| `TEST_REPORT.md` | Yapılan testler ve sonuçları |
| `CHANGELOG.md` | Sürüm notları |

## Testler

Node.js yüklüyse (bağımlılık gerekmez):

```
node tests/tasks.test.js
node tests/story.test.js
```

- `tasks.test.js`, rastgele üretilebilen **bütün** soru değerleri için cevabı soru metnindeki sayılardan bağımsız olarak yeniden hesaplar; yazım biçimlerini, tipik hata mesajlarını ve ipuçlarının cevabı ele vermediğini denetler.
- `story.test.js`, sahne sırasını, nesnelerin elde edilebilirliğini, gizli nesnelerin konumunu, V2 → V3 kayıt geçişini ve başarım kurallarını denetler.

Ayrıntılı sonuçlar ve tarayıcıda oynanarak yapılan testler için [TEST_REPORT.md](TEST_REPORT.md).

## Kayıt

Oyun yalnızca tarayıcının yerel deposunu (`localStorage`) kullanır; hiçbir veri sunucuya gönderilmez.

| Anahtar | İçerik |
|---|---|
| `evden-kacis-v3` | Oyun kaydı: oyuncu adı, bölüm, sahne, görevler, üretilen soru değerleri, envanter, günlük, puan, süre |
| `evden-kacis-basarim` | Başarımlar ve keşfedilen sonlar (yeni oyun silmez) |
| `evden-kacis-ayar` | Ses, ses seviyesi, seslendirme ve hareket ayarları |
| `evden-kacis-v2`, `-v1` | Eski kayıtlar; ilk açılışta V3'e taşınır, silinmez |

Ortak kullanılan cihazlarda sıradaki öğrenci **Yeni Macera** ile başlamalıdır.

## Sürümler

- **V3.0** — Hikâye modu: Kayıp Profesörün Sırrı
- **V2.0** — 2.5D oda tasarımı, tuş takımlı kasa (`v2/`)
- **V1** — İlk sürüm
