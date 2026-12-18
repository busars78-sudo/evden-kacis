# Test raporu — V3.0

Tarih: 18 Aralık 2026 · Dal: `feature/story-mode-v3`

Bu rapor yalnızca **gerçekten çalıştırılan** testleri “geçti” olarak gösterir. Çalıştırılamayan ya da doğrulanamayan her şey [Çalıştırılamayan testler](#çalıştırılamayan-ve-doğrulanamayan-testler) bölümündedir.

## Test ortamı

- **Otomatik testler:** Node.js 26, bağımlılık yok.
- **Tarayıcı testleri:** Chromium tabanlı uygulama içi tarayıcı, yerel sunucu (`python -m http.server`). Oyun, sayfaya gönderilen betiklerle gerçek düğmelere tıklanarak ve cevaplar yazılarak oynandı; kritik ekranlar ekran görüntüsüyle kontrol edildi.
- **Telefon ve tablet:** aynı tarayıcıda ekran boyutu taklit edilerek. Gerçek cihaz kullanılmadı.
- Playwright kullanılmadı (kurulumu tarayıcı indirmeyi gerektirir).

## Otomatik testler

| Dosya | Denetim | Sonuç |
|---|---|---|
| `node tests/tasks.test.js` | 3472 | Geçti |
| `node tests/story.test.js` | 885 | Geçti |

**`tasks.test.js`** — rastgele üretilebilen bütün değerler: 15 görev × 3 değer = 45 soru ve final bulmacasının 80 değer bileşimi.
- Cevap, soru metnindeki sayılardan **bağımsız bir çözücüyle** yeniden hesaplanıp oyunun cevabıyla karşılaştırıldı.
- Kabul edilen yazımlar: kesir çizgisi, iki nokta, boşluklu oran, birimli sayı, virgüllü ondalık.
- Reddedilenler: yanlış sayı, sadeleşmemiş oran, ters yazılmış oran (ikisi de açıklamalı).
- Biçim uyarıları örnek sayı içermiyor.
- Tipik hata (“tuzak”) değerleri hiçbir zaman doğru cevaba eşit değil ve kendi mesajını veriyor.
- Hikâye metni, soru, ipuçları ve görseller cevabı açığa çıkarmıyor.
- Her görevde üç kademeli ipucu, hikâye bağlamı, çözüm ve geri bildirim var.

**`story.test.js`**
- 12 sahnenin her adımı geçerli; başvurulan her görsel, nesne, belge, günlük kaydı ve eylem tanımlı.
- Dokunulacak hedef, o an ekranda olan görselde gerçekten var.
- Sahne sırası sabit; sıra dışında yalnızca iki son var; kapıdaki karar geçilemiyor.
- 11 envanter nesnesinin hepsi oyunda bir yerde veriliyor.
- 6 gizli nesne: her odada iki tane, sahnenin içinde, görev eşyalarıyla ve sensörle çakışmıyor.
- Kayıt: yeni kayıt geçerli; bozuk kayıtlar reddediliyor; V2 kaydının 12 durumu (3 oda × 4 aşama) V3'e doğru taşınıyor.
- Başarım kuralları ve konu bazlı istatistik (ör. 5 doğru / 8 deneme = %63).
- Oyuncu adı temizleniyor ve HTML olarak işlenmiyor.

## Tarayıcıda oynanarak test edilen senaryolar

| # | Senaryo | Sonuç | Not |
|---|---|---|---|
| 1 | Yeni oyun başlatma | Geçti | Kayıt varken onay isteniyor |
| 2 | Oyuncu adı girme | Geçti | Boş ad → “Dedektif”; `<b>` gibi işaretler temizleniyor; Türkçe karakterli ad |
| 3 | Açılış hikâyesini izleme | Geçti | Üç sahne; daktilo efekti; dokununca önce yazım tamamlanıyor, sonra ilerliyor |
| 4 | Açılış hikâyesini geçme | Geçti | Nesneler, belgeler ve günlük kayıtları yine veriliyor |
| 5 | Mektubu açma | Geçti | Zarf → mektup; *Mektubu Tekrar Oku* sahneyi yeniden oynatıyor |
| 6 | Mutfaktaki beş görev | Geçti | |
| 7 | Yanlış cevap | Geçti | Biçim hatası (deneme sayılmıyor), genel yanlış ve tipik hata mesajları |
| 8 | İpucu | Geçti | Üç kademe sırayla açılıyor; puan düşmüyor |
| 9 | Birinci kasa | Geçti | Yanlış şifre reddedildi; doğru şifre klavye ve tuş takımıyla |
| 10 | Fotoğrafı inceleme | Geçti | Bölüm sonunda ve envanterde çevriliyor |
| 11 | Oturma odasına geçiş | Geçti | |
| 12 | Televizyon görüntüsünü onarma | Geçti | %0 → %100; *Kaydı izle* penceresi %40'ta doğru metni gösterdi |
| 13 | İkinci anahtar | Geçti | Güvenlik kaydı ve erişim kartıyla birlikte |
| 14 | Çalışma odasına geçiş | Geçti | |
| 15 | Bilgisayara erişme | Geçti | Erişim kartı, araştırma dosyası, ORAN ile seçim |
| 16 | Üçüncü anahtar | Geçti | |
| 17 | Envanter | Geçti | 11 nesne; inceleme penceresi; mektup metni |
| 18 | Günlük | Geçti | Altı sekme; ok tuşlarıyla geçiş |
| 19 | Gizli nesneler | Geçti | 6/6 bulundu; “Keskin Göz” verildi |
| 20 | Sayfayı yenileyip devam | Geçti | Açılışın ortası, oda ortası, yarıda kalan sahne, bölüm sonu ve final bulmacasının ortası |
| 21 | Evden kaçış finali | Geçti | Karar anına dönüş de denendi |
| 22 | Profesörü kurtarma finali | Geçti | |
| 23 | Final matematik bulmacası | Geçti | Tipik hata mesajı, ipucu, üç aşama, kod (ör. 10 – 40 – 5) |
| 24 | Başarı ekranı (rapor) | Geçti | Sayılar oyun verisiyle karşılaştırıldı: 130/150 = 11 × 10 + 4 × 5 |
| 25 | Başarı belgesi | **Kısmen** | Önizleme doğru. Yazdırma penceresi ve PDF çıktısı denenmedi |
| 26 | Tekrar oynama | Geçti | Ad önceden dolu geliyor; başarımlar korunuyor |
| 27 | Mobil kullanım | **Kısmen** | Yedi boyut ve yatay telefon taklit edildi. Gerçek cihaz yok |
| 28 | Ses ayarları | **Kısmen** | 20 efekt, 7 ortam sesi ve müzik hatasız çalıştı; açma-kapama ve ses seviyesi çalışıyor. Sesler dinlenmedi |
| 29 | Kayıt uyumluluğu | Geçti | V2 kaydı tarayıcıda V3'e taşındı; eski ayar (`sound`) da taşındı |
| 30 | JavaScript konsol hataları | Geçti | Bütün senaryolarda konsol boş |

Ek olarak doğrulananlar:
- Hikâye sahneleri beklenen sırayla oynadı: `intro-1 … ch3-end, door`, sonra seçilen son.
- Hatasız bir oyunda 150 puan, 15/15 ilk deneme, “Kusursuz Çözüm” ve “İpucusuz Dedektif” verildi.
- Çözülmüş bir göreve tekrar cevap gönderilince puan artmıyor.
- İki son da görülünce “Gizem Avcısı” verildi; final çözülmüşse ikinci kez sorulmuyor.
- Klavye: Sekme ile eşyaya odak, Enter ile açma, Esc ile kapatma ve odağın eşyaya dönmesi; sahnedeki dokunma hedefleri Enter ile çalışıyor.
- Ses kapalıyken oyun baştan sona çalışıyor (varsayılan durum).

## Ekran boyutları

Oyun ekranında ölçüldü; ayrıca her boyutta soru kartı ve günlük açıldı.

| Boyut | Yatay kaydırma | Çakışan / taşan işaret | En küçük düğme | Soru kartı ve günlük ekranda |
|---|---|---|---|---|
| 1920 × 1080 | Yok | Yok | 44 px | Evet (oyunun tamamı tek ekranda) |
| 1366 × 768 | Yok | Yok | 44 px | Evet (sahne, görevler ve kasa tek ekranda; envanter şeridi hemen altında) |
| 1024 × 768 | Yok | Yok | 44 px | Evet |
| 768 × 1024 | Yok | Yok | 44 px | Evet |
| 430 × 932 | Yok | Yok | 46 px | Evet |
| 390 × 844 | Yok | Yok | 46 px | Evet |
| 360 × 800 | Yok | Yok | 46 px | Evet |
| 844 × 390 (yatay telefon) | Yok | Yok | 44 px | Evet |

Not: 360 × 800 ve 844 × 390 boyutlarında ilk otomatik ölçüm, boyut değişimi sayfaya ulaşmadan yapıldığı için kartı ekran dışında gösterdi. Yeniden ölçümde kart ekranın içindeydi (30–798 px ve 30–388 px); ayrıca pencere yüksekliği bu gecikmeye karşı sağlamlaştırıldı.

## Testlerde bulunan ve düzeltilen hatalar

1. Final bulmacasında oran 1/4 olduğunda üçüncü ipucu cevabı veriyordu (otomatik test yakaladı).
2. Hikâye kutusundaki bir sınıf adı kasa penceresinin stiliyle çakışıyor, metni dar sütuna sıkıştırıyordu.
3. Diyalog penceresinin sınıf adı ana menü paragrafının stiliyle çakışıyordu.
4. Ev sahnesinde diyalog kutusu, dokunulacak kapının üstünü kapatıyordu.
5. Soru cümlesinden sonra seçenekleri görmek için fazladan bir dokunuş gerekiyordu.
6. Üst paneldeki etiketlerin yazısı görünmüyordu.
7. Aynı anda kazanılan nesnelerin bildirimleri yığılıp diyaloğu kapatıyordu.
8. Sayı cevaplı oran sorularında genel yanlış mesajı “sadeleştirme”den söz ediyordu.
9. Raporda süre kutusu taşıyor, kutular 5 + 3 diziliyordu.
10. 1366 × 768'de görev ve kasa panelleri ekrana sığmıyordu.
11. Telefonda üst panel ve harita sahneyi ekranın %39'una kadar aşağı itiyordu.

## Çalıştırılamayan ve doğrulanamayan testler

- **Gerçek cihaz:** iPhone, iPad ve Android'de denenmedi. Özellikle ekran klavyesinin soru kartını nasıl etkilediği yalnızca kodla ele alındı, cihazda görülmedi.
- **Ses:** hiçbir ses dinlenmedi; yalnızca hatasız üretildikleri doğrulandı. Ses düzeylerinin dengesi kulakla ayarlanmadı.
- **Metin seslendirme:** tarayıcının desteklediği doğrulandı, ama Türkçe ses çıktısı dinlenmedi. Cihazda Türkçe ses yoksa farklı bir sesle okunabilir.
- **Yazdırma / PDF:** belge önizlemesi ve yazdırma stili hazır; yazdırma penceresi açılıp çıktı alınmadı.
- **Ekran okuyucu:** ARIA etiketleri, canlı bölgeler ve odak yönetimi var; NVDA ya da VoiceOver ile denenmedi.
- **Renk kontrastı:** ana düğme ve metin çiftleri elle hesaplandı (hepsi 4,5:1 üzerinde); otomatik bir denetim aracı çalıştırılmadı.
- **Diğer tarayıcılar:** yalnızca Chromium. Safari ve Firefox'ta denenmedi.
- **GitHub Pages:** dal henüz yayınlanmadığı için canlı adreste denenmedi; yerel sunucuda aynı dosyalarla denendi.
- **Gerçek öğrenciyle oynama süresi:** 15–25 dakika hedefi ölçülmedi.

## Bilinen sınırlamalar

- Gizli nesneler telefonda küçük görünür (isteğe bağlı oldukları için kısayol listesi yok).
- Kapıdaki karar penceresi seçim yapılmadan kapatılamaz.
- V2'den taşınan kayıtlarda önceki bölümlerin deneme sayıları tutulmadığı için o sorular konu bazlı istatistiğe girmez; raporda bu belirtilir.
- Yazı tipleri internetten yüklenir; bağlantı yoksa cihazın yazı tipleri kullanılır.
- Kayıt cihaza ve tarayıcıya özeldir.

## Ek: yağmurun çaldığı yerler (V3.0.2)

Yedi ortam sesi çevrimdışı işlenip yağmur dokusunu kullanıp kullanmadığına bakıldı; oyun akışında hangi sesin başladığı kaydedildi.

| Yer | Ortam sesi | Yağmur |
|---|---|---|
| Ana menü, açılış hikâyesi (ev dışı) | `storm` | Var |
| Evden çıkış sonu ve o sonun raporu | `rainlight` | Var |
| Giriş holü, çıkış kapısı, gizli laboratuvar | `indoor` | Yok |
| Mutfak, oturma odası, çalışma odası | `room0`–`room2` | Yok |
| Sabah (profesörü kurtarma sonu) | `morning` | Yok |

Ev içi seslerinin düzeyi V3.0 ile aynı ölçüldü (giriş holü −48 dBFS, mutfak −36 dBFS). Akış kaydı: menü → yağmur, açılışın üç sahnesi → yağmur, hole girince → ev içi sesi, mutfak → oda sesi; oyun müziği çalmaya devam ediyor. Sesler dinlenmedi.

## Ek: ana menü düğmeleri (V3.0.1)

Tarayıcıda dört durum denendi (1024 × 768, 390 × 844 ve 360 × 800):

| Durum | Üstte ve sarı | Altta |
|---|---|---|
| Kayıt yok (ilk açılış) | Yeni Macera | — |
| Yarım kalmış oyun | Devam Et | Yeni Macera |
| Bitmiş oyun | Yeni Macera | Macera Raporu |
| Önceki sürümden kalan, devam edilmemiş kayıt | Yeni Macera | Devam Et (Önceki sürüm kaydı) |

Önceki sürüm kaydıyla devam edilip oynandıktan sonra menüde Devam Et öne geçiyor. Klavye odağı her durumda üstteki düğmeye geliyor. Macera Raporu düğmesi raporu açıyor.

## Ek: yağmur sesi (V3.0.1)

Yeni yağmur sesi **dinlenmedi**. Tarayıcıda çevrimdışı işlenip (24 saniye, 48 kHz) sayılarla ölçüldü; ses düzeyi dışındaki ölçümler sesin "ne kadar yağmura benzediğini" değil, yalnızca eski sesten nasıl ayrıldığını gösterir.

| Ölçüm (ana menüdeki yağmur) | Eski | Yeni |
|---|---|---|
| Ortalama düzey | −31,7 dBFS | −25,8 dBFS |
| Tepe düzey | −22,4 dBFS | −9,3 dBFS (kırpılma yok) |
| Sol–sağ kanal benzerliği | 1,00 (tek kanal) | 0,00 (stereo) |
| Tizlerde 5 ms'lik güç dalgalanması (damla dokusu) | 0,06 | 0,55 |
| Saniyeden saniyeye düzey değişimi | 0 dB | yaklaşık 4 dB |
| En güçlü bölge | 16 kHz (tiz hışırtı) | 2–4 kHz; 250 Hz – 8 kHz arasına yayılmış |

- Döngünün ek yerindeki sıçrama, sesin kendi içindeki olağan sıçramalardan ayırt edilemiyor.
- Oyunda gerçek ses bağlamıyla denendi: ses açılınca çalışıyor, yedi ortam sesi arasında geçiş anında oluyor, kapatınca bütün ses düğümleri temizleniyor, konsol boş.
- Yağmur dokusu ses ilk açıldığında bir kez üretilir (test bilgisayarında yaklaşık 0,12 saniye). Yavaş telefonlarda o anda kısa bir takılma olabilir; cihazda denenmedi.
