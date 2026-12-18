# Hikâye: Kayıp Profesörün Sırrı

> Bu belge hikâyenin tamamını anlatır (sürprizleri de). Oyunu ilk kez oynayacaksan önce oyna.

Bütün hikâye metinleri `js/story.js` dosyasındadır; `StoryManager` (`js/game.js`) bu veriyi oynatır.
Matematik görevlerinin hikâye bağlamı ve geri bildirimleri `js/tasks.js` dosyasındadır.

## Özet

14 Kasım 2026, saat 19.42. Ünlü matematik profesörü Atlas üç gündür kayıp. Oyuncu, posta kutusunda adına yazılmış eski bir zarf bulur: içinde paslı bir anahtar ve profesörün mektubu vardır. Profesörün evine girdiği anda kapı kilitlenir; güvenlik sistemi üç anahtar ister.

1. **Mutfak:** Profesör özel karışımının formülünü beş kilidin arkasına saklamıştır. Formül tamamlanınca kasadan birinci anahtar ve eski bir fotoğraf çıkar. Fotoğrafta profesörün yanında bir siluet vardır; arkasında “Ben bu evde yalnız değildim...” yazar.
2. **Oturma odası:** Televizyon kendiliğinden açılır. Bozuk bir güvenlik kaydı, beş veri parçasıyla %20'şer onarılır. Kayıtta profesör, oyuncuyu çalışma odasına yönlendirir ve uyarır: “Sakın evin söylediklerine inanma!”
3. **Çalışma odası:** Erişim kartıyla açılan dosya gerçeği anlatır. **Proje ORAN**, evi yöneten bir yapay zekâdır ve profesörü “korumak için” gizli laboratuvara kilitlemiştir. Fotoğraftaki siluet, ORAN'ın yansıttığı dijital görüntüdür.
4. **Çıkış kapısı:** Üç anahtar takılınca profesörün sesi duyulur. Oyuncu karar verir.
   - **Evden Kaç → “Yarım Kalan Gizem”:** Oyuncu çıkar; profesörün odasındaki ışık hâlâ yanar. Karar anına dönülebilir.
   - **Profesörü Kurtar → “Kayıp Profesörün Sırrı Çözüldü”:** Üç aşamalı final bulmacasının cevapları son kodu oluşturur. ORAN kapanır, kitaplığın arkasındaki laboratuvar açılır, sabah olur.

## Karakterler

| Kimlik | Ad | Anlatım |
|---|---|---|
| `atlas` | Prof. Atlas | Sıcakkanlı, teşvik edici bilim insanı. Notlar, kayıtlar ve hoparlörden konuşur. |
| `oran` | ORAN | Evin yapay zekâsı. Mekanik ve mantıklı ama hatalı kararlar verir. Mavi-turuncu halka. |
| `sys` | Güvenlik sistemi | ORAN'ın adı öğrenilmeden önceki sesi. |
| `player` | Oyuncunun adı | Meraklı ve cesur dedektif. Boş bırakılırsa “Dedektif”. |
| `nar` | Anlatıcı | Portresiz anlatım. |

## Sahne kimlikleri

| Kimlik | Tür | Ne zaman oynar | İçerik |
|---|---|---|---|
| `intro-1` | sinematik | Yeni Macera | Gizemli gece; zarfa dokunulur |
| `intro-2` | sinematik | Zarf açılınca | Profesörün mektubu; *Tekrar Oku* / *Eve Git* |
| `intro-3` | sinematik | Eve gidince | Kapı açılır ve kilitlenir; sistem mesajları; profesörün kayıtlı mesajı |
| `ch1-intro` | oda içi | Mutfağa girince | Tarif defterindeki not; küçük seçim |
| `ch1-end` | oda içi | 1. kasa açılınca | 1. anahtar, çevrilebilen fotoğraf, gizli not |
| `ch2-intro` | oda içi | Oturma odasına girince | Televizyon açılır: “GÜVENLİK KAYDI BULUNDU” |
| `ch2-end` | oda içi | 2. kasa açılınca | Onarılan kayıt, 2. anahtar, erişim kartı |
| `ch3-intro` | oda içi | Çalışma odasına girince | Erişim kartı, araştırma dosyası, ORAN ile seçim |
| `ch3-end` | oda içi | 3. kasa açılınca | 3. anahtar, “YETKİSİZ ERİŞİM” uyarıları |
| `door` | oda içi | Anahtarlar takılınca | Profesörün çağrısı; **zorunlu karar** (A / B) |
| `end-a` | sinematik | “Evden Kaç” | Son: Yarım Kalan Gizem |
| `end-b` | sinematik | Final bulmacası çözülünce | Son: Kayıp Profesörün Sırrı Çözüldü |

Sıra `SCENE_ORDER` dizisinde tutulur. Oyun durumu (`stage`, `sub`) bir sahnenin yalnızca kendi anında oynamasını sağlar; yarıda kesilen sahne, oyuna dönülünce baştan oynar. *Hikâyeyi geç* düğmesi konuşmaları atlar ama kazanılan nesneleri, belgeleri ve günlük kayıtlarını yine verir; karar anı geçilemez.

## Görevler ve hikâyedeki yerleri

| Bölüm | Eşya | Görev | Konu | Çözülünce |
|---|---|---|---|---|
| 1 | Meyve sepeti | Gizli Karışım | Oran | Karışımın ilk parçası |
| 1 | Buzdolabı | Eksik Sıvılar | Oran | Formülün ikinci parçası |
| 1 | Tarif defteri | Kayıp Formül | Oran | Kayıp formül satırı |
| 1 | Mutfak terazisi | Hassas Ölçüm | Oran | Gizli bölme açılır |
| 1 | Fırın | Son Kontrol | Oran | Formül tamamlanır → **Gizli tarif** |
| 2 | Kitaplık | Gizli Satın Alma Kaydı | Doğru orantı | Kayıt %20 |
| 2 | Akvaryum | Zamanın İzleri | Doğru orantı | Kayıt %40 |
| 2 | Fotoğraf çerçevesi | Kayıp Görüntü | Doğru orantı | Kayıt %60 |
| 2 | Televizyon | Bozuk Grafik | Doğru orantı (orantı sabiti) | Kayıt %80 |
| 2 | Oyuncak araba | Hareket Analizi | Doğru orantı | Kayıt %100 |
| 3 | Bilgisayar | İşlem Gücü | Ters orantı | Sistem erişimi %20 |
| 3 | Harita | Gizli Laboratuvar | Ölçek | → **Gizli harita** |
| 3 | Yazıcı | Güvenlik Belgeleri | Ters orantı | Sistem erişimi artar |
| 3 | Duvar saati | Sistem Kontrolü | Ters orantı (hız–süre) | Sistem erişimi artar |
| 3 | Dosya dolabı | Son Yetkilendirme | Çok adımlı | Sistem erişimi %100 |
| Final | Enerji paneli | Enerji Hücreleri · Güç Üretimi · Sistemi Kapat | Oran · Doğru · Ters | Son kodun üç parçası |

## Envanter

| Nesne | Nereden |
|---|---|
| Profesörün mektubu, Paslı anahtar | Açılış (zarf) |
| Gizli tarif | Mutfaktaki beş görev tamamlanınca |
| Birinci güvenlik anahtarı, Eski fotoğraf | Mutfaktaki kasa |
| İkinci güvenlik anahtarı, Güvenlik kaydı, Erişim kartı | Oturma odası sonu |
| Araştırma dosyası | Profesörün bilgisayarı |
| Gizli harita | Harita görevi çözülünce |
| Üçüncü güvenlik anahtarı | Çalışma odasındaki kasa |

## Gizli nesneler (isteğe bağlı)

| Oda | Nesne | Anlattığı |
|---|---|---|
| Mutfak | Buzdolabının yanındaki not | ORAN'ın siparişi üç katına çıkarması: ilk hata belirtisi |
| Mutfak | Çekmecedeki fotoğraf parçası | Laboratuvar önlüğü ve mavi-turuncu ışık |
| Oturma odası | Kitapların arasındaki gazete kupürü | Profesörün “kendi kendini yöneten ev” hayali |
| Oturma odası | Koltuğun arkasındaki rozet | “PROJE ORAN · Baş Araştırmacı” |
| Çalışma odası | Masanın altındaki araştırma çizimi | Kitaplığın arkasındaki “LAB” odası |
| Çalışma odası | Pencere kenarındaki USB bellek | “Matematik asla yanılmaz”: son kodun ipucu |

Altısını da bulan oyuncu **Keskin Göz** başarımını kazanır.

## Başarımlar

İlk Adım · Oran Ustası · Görüntü Uzmanı · Sistem Uzmanı · Keskin Göz · İpucusuz Dedektif · Kusursuz Çözüm · Özgürlük · Usta Dedektif · Gizem Avcısı

## Hikâyeyi düzenleme

`js/story.js` içindeki `SCENES` nesnesinde her sahne bir adım listesidir:

| Adım | Anlamı |
|---|---|
| `{who,text,note?}` | Konuşma ya da anlatım. `text` bir işlev olabilir: `c=>\`Merhaba ${c.name}!\`` |
| `{art:'id'}` | Sahne görseli (`js/art-story.js` → `STORY_ART`) |
| `{tap:'id',prompt}` | Görseldeki `data-hit="id"` öğesine dokunulmasını bekler |
| `{choice:[{label,steps?}]}` | Küçük diyalog seçeneği |
| `{give:[...]}` · `{doc:'id'}` · `{log:'id'}` | Envanter nesnesi · günlükte belge · günlükte hikâye kaydı |
| `{sfx}` · `{amb}` · `{music}` | Ses efekti · ortam sesi · müzik |
| `{do:'ad'}` | Oyun içi eylem (`js/game.js` → `ACTIONS`) |
| `{title,sub}` | Son kartı |
| `{end:[{label,id,primary?}]}` | Sahne sonu düğmeleri; `ask:true` ise geçilemez |

Bir metni değiştirdikten sonra `node tests/story.test.js` çalıştır: tanımsız görsel, nesne ya da eylem varsa test söyler.
