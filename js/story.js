/* Evden Kaçış V3 – hikâye verisi (Kayıp Profesörün Sırrı)
   Bütün hikâye metinleri burada tutulur; StoryManager (js/game.js) bu veriyi oynatır.
   Bu dosya DOM kullanmaz. Metinlerde c.name oyuncunun seçtiği addır.

   Adım türleri:
     {who,text,note?}          konuşma/anlatım (who: nar | atlas | oran | sys | player)
     {art:'id'}                sahne görselini değiştirir (js/art-story.js → STORY_ART)
     {tap:'id',prompt}         görseldeki nesneye dokunulmasını bekler
     {choice:[{label,steps?}]} küçük diyalog seçeneği (bir önceki konuşmaya bağlanır)
     {give:[...]}              envantere nesne ekler      {doc:'id'}  günlükte belge açar
     {log:'id'}                günlüğe hikâye kaydı ekler {sfx|amb|music:'ad'}  ses
     {do:'ad'}                 oyun içi eylem (js/game.js → ACTIONS)
     {ask:true,end:[...]}      hikâye geçilse bile oyuncunun seçmesi gereken karar
     {title,sub}               son kartı                  {end:[{label,id,primary?}]}  sahne sonu düğmeleri */

const CAST={
  nar:{name:''},
  atlas:{name:'Prof. Atlas'},
  oran:{name:'ORAN'},
  sys:{name:'Güvenlik sistemi'},
  player:{name:c=>c.name}
};

const SCENES={
'intro-1':{mode:'cine',steps:[
  {amb:'storm'},{art:'night'},
  {who:'nar',text:'14 Kasım 2026'},
  {who:'nar',text:'Saat 19.42'},
  {sfx:'thunder'},
  {who:'nar',text:'Ünlü matematik profesörü Atlas, üç gün önce gizemli bir şekilde ortadan kayboldu.'},
  {who:'nar',text:'Kimse ona ne olduğunu bilmiyor.'},
  {who:'nar',text:'Bugün okuldan dönerken posta kutunda üzerinde adının yazılı olduğu eski bir zarf buldun.'},
  {art:'envelope'},
  {who:'nar',text:'Zarfın içerisinde paslı bir anahtar ve küçük bir not vardı.'},
  {tap:'envelope',prompt:'Zarfı açmak için zarfa dokun.'},
  {sfx:'paper'},{log:'intro-1'}]},

'intro-2':{mode:'cine',steps:[
  {amb:'storm'},{art:'letter'},{letter:'letter'},
  {give:['letter','rustykey']},{doc:'letter'},{log:'intro-2'},
  {end:[{label:'Mektubu Tekrar Oku',id:'again'},{label:'Profesörün Evine Git',id:'go',primary:true}]}]},

'intro-3':{mode:'cine',steps:[
  {amb:'storm'},{art:'house'},
  {who:'nar',text:'Profesör Atlas’ın evi. Pencerelerde ışık var ama içeride kimse görünmüyor.'},
  {tap:'door',prompt:'Paslı anahtarla kapıyı açmak için kapıya dokun.'},
  {sfx:'key'},{do:'houseDoorOpen'},{sfx:'doorOpen'},
  {who:'nar',text:'Kapı gıcırdayarak açıldı. İçeri adım attın.'},
  {amb:'indoor'},{art:'hall'},{sfx:'doorClose'},{sfx:'lock'},
  {who:'nar',text:'Kapı arkandan kapandı ve kilitlendi!'},
  {who:'sys',text:'Güvenlik sistemi etkinleştirildi.'},
  {who:'sys',text:'Tüm çıkışlar kilitlendi.'},
  {who:'sys',text:'Kimlik doğrulaması için üç güvenlik anahtarı gereklidir.'},
  {sfx:'beep'},
  {who:'atlas',note:'Kayıtlı mesaj',text:c=>`Merhaba ${c.name}!`},
  {who:'atlas',note:'Kayıtlı mesaj',text:'Korkma. Eğer buraya kadar geldiysen ilk ipucunu aramaya hazırsın.'},
  {who:'atlas',note:'Kayıtlı mesaj',text:'Her şey mutfakta başladı...'},
  {log:'intro-3'},
  {end:[{label:'Maceraya Başla',id:'start',primary:true}]}]},

'ch1-intro':{mode:'box',steps:[
  {who:'nar',text:'Mutfağa girdiğinde masanın üzerinde açık bırakılmış bir tarif defteri görüyorsun.'},
  {who:'nar',text:'Profesörün burada bir deney yaptığı belli.'},
  {who:'nar',text:'Defterin arasında küçük bir not var.'},
  {art:'note'},{sfx:'paper'},
  {who:'atlas',note:'Profesörün notu',text:'Deneylerimde kullandığım özel karışımın formülünü bu mutfağa sakladım.'},
  {who:'atlas',note:'Profesörün notu',text:'Malzemelerin doğru oranlarını bulabilirsen ilk güvenlik anahtarına ulaşabilirsin.'},
  {doc:'note-kitchen'},
  {who:'atlas',note:'Profesörün notu',text:'Bu göreve hazır mısın?'},
  {choice:[
    {label:'Hazırım, başlayalım!'},
    {label:'Önce biraz daha bilgi ver.',steps:[{who:'atlas',note:'Profesörün notu',text:'Beş eşyaya beş kilit yerleştirdim. Her kilit bir oran sorusuyla açılır ve sana kasa şifresinin bir rakamını verir.'}]},
    {label:'Bana bir ipucu verebilir misin?',steps:[{who:'atlas',note:'Profesörün notu',text:'Oranlarda sıra önemlidir. Takıldığında soru kartındaki İpucu düğmesine bas; puanın azalmaz.'}]}]},
  {log:'ch1-intro'}]},

'ch1-end':{mode:'box',steps:[
  {sfx:'chapter'},{art:'key1'},
  {who:'nar',text:'Kasanın içinden altın renkli bir anahtar çıktı: birinci güvenlik anahtarı!'},
  {give:['key1']},
  {art:'photo'},
  {who:'nar',text:'Anahtarın altında eski bir fotoğraf duruyor. Profesörün yanında kim olduğu seçilemeyen bir siluet var.'},
  {tap:'photo',prompt:'Arkasını görmek için fotoğrafa dokun.'},
  {do:'flipPhoto'},{sfx:'paper'},
  {who:'nar',text:'Fotoğrafın arkasında profesörün el yazısı var: “Ben bu evde yalnız değildim...”'},
  {give:['photo']},{doc:'photo-back'},
  {art:'note'},
  {who:'atlas',note:'Profesörün gizli notu',text:'Formülü bulduğuna göre doğru yoldasın. Fotoğraftaki gizemi çözmek için oturma odasındaki kayıtlara bak.'},
  {doc:'note-secret'},
  {who:'player',text:'Fotoğraftaki siluet kim? Oturma odasına gidip bunu çözmeliyim.'},
  {log:'ch1-end'},
  {end:[{label:'Oturma Odasına Geç',id:'next',primary:true}]}]},

'ch2-intro':{mode:'box',steps:[
  {do:'tvOn'},{sfx:'static'},{art:'tv0'},
  {who:'nar',text:'Oturma odasına girer girmez televizyon kendiliğinden açıldı. Ekran parazitle doldu.'},
  {who:'sys',text:'GÜVENLİK KAYDI BULUNDU.'},
  {who:'sys',text:'Dosya bütünlüğü: %0.'},
  {who:'sys',text:'Görüntünün yeniden oluşturulması için beş veri parçası gerekiyor.'},
  {who:'player',text:'Beş eşya, beş veri parçası. Her doğru cevap kaydın bir bölümünü onaracak.'},
  {log:'ch2-intro'}]},

'ch2-end':{mode:'box',steps:[
  {sfx:'chapter'},{art:'tv5'},
  {who:'nar',text:'Güvenlik kaydı tamamen açıldı. Ekranda profesörün görüntüsü beliriyor.'},
  {who:'atlas',note:'Güvenlik kaydı',text:'Eğer bu kaydı izliyorsan ikinci anahtarı bulmuş olmalısın.'},
  {who:'atlas',note:'Güvenlik kaydı',text:'Artık gerçeği öğrenme zamanın geldi.'},
  {who:'atlas',note:'Güvenlik kaydı',text:'Çalışma odama git.'},
  {who:'atlas',note:'Güvenlik kaydı',text:'Bilgisayarımı aç.'},
  {who:'atlas',note:'Güvenlik kaydı',text:'Ve sakın evin söylediklerine inanma!'},
  {doc:'tv-message'},{sfx:'static'},{do:'tvOff'},{art:'key2'},
  {who:'nar',text:'Televizyon kapandı. Odanın ışıkları hafifçe değişti; sanki ev seni izliyor.'},
  {who:'nar',text:'Kasadan ikinci güvenlik anahtarı ve gizli bir erişim kartı çıktı.'},
  {give:['key2','recording','card']},
  {log:'ch2-end'},
  {end:[{label:'Çalışma Odasına Geç',id:'next',primary:true}]}]},

'ch3-intro':{mode:'box',steps:[
  {art:'pc0'},
  {who:'nar',text:'Çalışma odasındaki bilgisayarın ekranında bir klasör yanıp sönüyor: “PROJE ORAN — ÇOK GİZLİ”.'},
  {tap:'card',prompt:'Erişim kartını okutmak için ekrana dokun.'},
  {sfx:'beep'},{do:'pcOn'},{art:'pc1'},
  {who:'atlas',note:'Araştırma dosyası',text:'Proje ORAN, bir evin bütün sistemlerini kendi başına kontrol edebilen gelişmiş bir yapay zekâ sistemidir.'},
  {who:'atlas',note:'Araştırma dosyası',text:'Ancak sistem son günlerde beklenmedik kararlar almaya başladı.'},
  {who:'atlas',note:'Araştırma dosyası',text:'Sistem, beni korumak amacıyla gizli laboratuvarın kapısını kilitledi.'},
  {who:'atlas',note:'Araştırma dosyası',text:'Artık kendi evimden çıkamıyorum.'},
  {give:['research']},{doc:'research'},
  {who:'player',text:'Demek fotoğraftaki gizemli siluet, ORAN’ın yansıttığı dijital görüntüymüş! Profesör hâlâ bu evde.'},
  {who:'oran',text:'Ziyaretçi tespit edildi. Profesör güvende. Aramayı bırakmanız önerilir.'},
  {choice:[
    {label:'Profesörü bulmadan gitmem.',steps:[{who:'oran',text:'Kararınız kaydedildi. Güvenlik düzeyi yükseltiliyor.'}]},
    {label:'Onu neden kilitledin?',steps:[{who:'oran',text:'Hesaplarıma göre dışarısı risklidir. Koruma oranı: yüzde yüz. Mantıklı olan budur.'},{who:'player',text:'Mantıklı olabilir ama doğru değil. Onu oradan çıkaracağım.'}]}]},
  {who:'nar',text:'Yeni görevin: profesörün yerini bul, güvenlik sistemini devre dışı bırak ve üçüncü anahtara ulaş.'},
  {log:'ch3-intro'}]},

'ch3-end':{mode:'box',steps:[
  {sfx:'chapter'},{art:'key3'},
  {who:'nar',text:'Kasadan üçüncü güvenlik anahtarı çıktı. Artık üç anahtar da sende!'},
  {give:['key3']},
  {sfx:'alert'},{art:'pcwarn'},
  {who:'oran',text:'YETKİSİZ ERİŞİM TESPİT EDİLDİ!'},
  {who:'oran',text:'Güvenlik sistemi kapatılmak üzere.'},
  {who:'oran',text:'Son yetkilendirme bekleniyor...'},
  {who:'player',text:'Çıkış kapısına gitmeliyim. Anahtarları kilitlere takma zamanı.'},
  {log:'ch3-end'},
  {end:[{label:'Çıkış Kapısına Git',id:'next',primary:true}]}]},

'door':{mode:'box',steps:[
  {sfx:'beep'},
  {who:'atlas',note:'Hoparlörden gelen ses',text:c=>`${c.name}, beni duyabiliyor musun?`},
  {who:'atlas',note:'Hoparlörden gelen ses',text:'Laboratuvardayım...'},
  {who:'atlas',note:'Hoparlörden gelen ses',text:'Çok az zamanımız kaldı.'},
  {log:'door'},
  {who:'player',text:'Kapı açılmak üzere. Şimdi ne yapacağım?'},
  {ask:true,end:[{label:'Evden Kaç',id:'A',hint:'Kapıyı aç ve dışarı çık.'},{label:'Profesörü Kurtar',id:'B',hint:'Laboratuvara git ve son bulmacayı çöz.',primary:true}]}]},

'end-a':{mode:'cine',steps:[
  {amb:'rainlight'},{art:'house-a'},{sfx:'doorOpen'},
  {who:'nar',text:'Evden kurtulmayı başardın.'},
  {who:'nar',text:'Ancak profesör hâlâ içeride.'},
  {who:'nar',text:'Bazı sırlar çözülmeyi bekliyor...'},
  {log:'end-a'},{do:'endA'},
  {title:'YARIM KALAN GİZEM',sub:'Evden kaçtın. Ama profesörün odasındaki ışık hâlâ yanıyor.'},
  {ask:true,end:[{label:'Karar Anına Dön',id:'back',primary:true},{label:'Başarı Raporunu Gör',id:'report'}]}]},

'end-b':{mode:'cine',steps:[
  {amb:'indoor'},{art:'lab0'},{sfx:'powerdown'},
  {who:'oran',text:'Kod doğrulandı. Güvenlik sistemi kapatılıyor.'},
  {who:'oran',text:'Hesaplarımda bir hata varmış. Düzeltme için teşekkürler.'},
  {sfx:'doorOpen'},{art:'lab1'},
  {who:'nar',text:'Kitaplık yana kaydı. Arkasındaki gizli laboratuvarın kapısı açıldı ve Profesör Atlas ortaya çıktı!'},
  {who:'atlas',text:c=>`Başaracağını biliyordum, ${c.name}!`},
  {who:'atlas',text:'Sana bıraktığım en büyük ipucu aslında matematikti.'},
  {who:'atlas',text:'Bugün beni kurtardın.'},
  {who:'atlas',text:'Üstelik öğrendiklerini gerçek bir problemi çözmek için kullandın.'},
  {who:'atlas',text:'Artık sen de gerçek bir matematik dedektifisin!'},
  {amb:'morning'},{art:'house-dawn'},{music:'final'},
  {who:'nar',text:'Evin ışıkları normale döndü. Yağmur dindi ve dışarıda sabah olmaya başladı.'},
  {log:'end-b'},{do:'endB'},
  {title:'KAYIP PROFESÖRÜN SIRRI ÇÖZÜLDÜ',sub:'Profesörü kurtardın. Artık bir Usta Dedektifsin!'},
  {end:[{label:'Başarı Raporunu Gör',id:'report',primary:true}]}]}
};

/* Sahnelerin oynatılma sırası (yanlış sırada açılmayı önlemek ve test etmek için). */
const SCENE_ORDER=['intro-1','intro-2','intro-3','ch1-intro','ch1-end','ch2-intro','ch2-end','ch3-intro','ch3-end','door'];

/* Günlük → Hikâye sekmesi */
const LOG={
  'intro-1':{t:'Gizemli Gece',x:c=>'14 Kasım 2026, 19.42. Prof. Atlas üç gündür kayıp. Posta kutumda adıma yazılmış eski bir zarf buldum; içinden paslı bir anahtar ve bir not çıktı.'},
  'intro-2':{t:'Profesörün Mektubu',x:c=>'Mektup profesördenmiş. Buluşu yanlış kişilerin eline geçmek üzereymiş. Evine gidip ipuçlarını izlememi istiyor: “Her şeyin bir oranı vardır.”'},
  'intro-3':{t:'Eve Giriş',x:c=>'Eve girdiğim anda kapı kilitlendi. Güvenlik sistemi üç anahtar istiyor. Profesörün kayıtlı mesajı beni mutfağa yönlendirdi.'},
  'ch1-intro':{t:'Bölüm 1 · Profesörün Gizemli Tarifi',x:c=>'Mutfakta bir deney yapılmış. Profesör özel karışımının formülünü beş kilidin arkasına saklamış.'},
  'ch1-end':{t:'İlk Anahtar ve Eski Fotoğraf',x:c=>'Formülü tamamladım ve birinci anahtarı aldım. Kasadan çıkan fotoğrafta profesörün yanında bir siluet var. Arkasında “Ben bu evde yalnız değildim...” yazıyor.'},
  'ch2-intro':{t:'Bölüm 2 · Fotoğraftaki Gizem',x:c=>'Oturma odasında televizyon kendiliğinden açıldı. Bozuk bir güvenlik kaydı buldum; onarmak için beş veri parçası gerekiyor.'},
  'ch2-end':{t:'Onarılan Kayıt',x:c=>'Kayıt onarıldı. Profesör beni çalışma odasındaki bilgisayarına yönlendirdi ve uyardı: “Sakın evin söylediklerine inanma!” İkinci anahtar ve erişim kartı bende.'},
  'ch3-intro':{t:'Bölüm 3 · Proje ORAN',x:c=>'Proje ORAN evi yöneten bir yapay zekâymış. Profesörü “korumak için” gizli laboratuvara kilitlemiş. Fotoğraftaki siluet de ORAN’ın yansıttığı dijital görüntüymüş.'},
  'ch3-end':{t:'Üçüncü Anahtar',x:c=>'Sistem erişimi %100. Üçüncü anahtar bende. ORAN son yetkilendirmeyi bekliyor; çıkış kapısına gitmeliyim.'},
  'door':{t:'Karar Anı',x:c=>'Üç anahtarı kilitlere taktım. Tam o sırada profesörün sesi duyuldu: laboratuvardaymış ve çok az zamanı kalmış.'},
  'end-a':{t:'Son · Yarım Kalan Gizem',x:c=>'Evden çıktım ama profesör içeride kaldı. Odasındaki ışık hâlâ yanıyor.'},
  'end-b':{t:'Son · Kayıp Profesörün Sırrı Çözüldü',x:c=>'Son kodu matematikle çözdüm, ORAN’ı kapattım ve Profesör Atlas’ı kurtardım.'}
};

/* Günlük → Mektuplar sekmesi */
const DOCS={
  letter:{t:'Profesörün mektubu',sign:'Prof. Atlas',x:c=>[`Sevgili ${c.name},`,'Eğer bu mektubu okuyorsan işler planladığım gibi gitmemiş demektir.','Yıllardır üzerinde çalıştığım buluş yanlış kişilerin eline geçmek üzere.','Sana güveniyorum.','Evime gel ve sana bıraktığım ipuçlarını takip et.','Unutma, her şeyin bir oranı vardır.']},
  'note-kitchen':{t:'Tarif defterindeki not',sign:'Prof. Atlas',x:c=>['Deneylerimde kullandığım özel karışımın formülünü bu mutfağa sakladım.','Malzemelerin doğru oranlarını bulabilirsen ilk güvenlik anahtarına ulaşabilirsin.']},
  'photo-back':{t:'Fotoğrafın arkası',sign:'',x:c=>['Ben bu evde yalnız değildim...']},
  'note-secret':{t:'Profesörün gizli notu',sign:'Prof. Atlas',x:c=>['Formülü bulduğuna göre doğru yoldasın.','Fotoğraftaki gizemi çözmek için oturma odasındaki kayıtlara bak.']},
  'tv-message':{t:'Güvenlik kaydındaki mesaj',sign:'Prof. Atlas',x:c=>['Eğer bu kaydı izliyorsan ikinci anahtarı bulmuş olmalısın.','Artık gerçeği öğrenme zamanın geldi.','Çalışma odama git. Bilgisayarımı aç.','Ve sakın evin söylediklerine inanma!']},
  research:{t:'Araştırma dosyası: Proje ORAN',sign:'Prof. Atlas',x:c=>['Proje ORAN, bir evin bütün sistemlerini kendi başına kontrol edebilen gelişmiş bir yapay zekâ sistemidir.','Ancak sistem son günlerde beklenmedik kararlar almaya başladı.','Sistem, beni korumak amacıyla gizli laboratuvarın kapısını kilitledi.','Artık kendi evimden çıkamıyorum.']}
};

/* Günlük → Matematik Notları (ilgili görev çözülünce açılır; koşullar js/game.js → Journal) */
const MATH_NOTES=[
  {id:'oran',t:'Oran',x:'İki çokluğun birbirine bölünerek karşılaştırılmasıdır. Sıra önemlidir: birinci çokluğun ikinciye oranı ile ikincinin birinciye oranı farklıdır.'},
  {id:'sade',t:'Sadeleştirme',x:'Bir oranın iki terimini de aynı sayıya bölersen oran değişmez. Ortak bölen kalmadığında oran en sade hâlindedir.'},
  {id:'parca',t:'Parça–bütün oranı',x:'Bir parçanın bütüne oranını bulmak için önce bütünü, yani toplamı hesapla.'},
  {id:'dogru',t:'Doğru orantı',x:'Bir çokluk belirli bir katına çıktığında diğer çokluk da aynı katına çıkar. Birim miktarı bulmak çözümü kolaylaştırır.'},
  {id:'sabit',t:'Orantı sabiti',x:'Doğru orantılı iki çokluk y = k × x biçiminde yazılır. k orantı sabitidir ve y’nin x’e bölümüyle bulunur.'},
  {id:'ters',t:'Ters orantı',x:'Bir çokluk artarken diğeri aynı oranda azalır. İki çokluğun çarpımı sabittir.'},
  {id:'olcek',t:'Ölçek',x:'Haritadaki uzunluğun gerçek uzunluğa oranıdır. Gerçek uzunluğu bulmak için haritadaki uzunluğu ölçeğin paydasıyla çarp, sonra birimi çevir.'},
  {id:'cok',t:'Çok adımlı problemler',x:'Birden fazla çokluk değişiyorsa problemi adımlara böl: önce birim miktarı bul, sonra yeni değerlerle çarp.'}
];

/* Envanter nesneleri */
const ITEMS={
  letter:{name:'Profesörün mektubu',where:'Posta kutun',desc:'Prof. Atlas’ın sana bıraktığı mektup. Son cümlesi aklından çıkmıyor: “Her şeyin bir oranı vardır.”',doc:'letter'},
  rustykey:{name:'Paslı anahtar',where:'Zarfın içi',desc:'Zarftan çıkan eski anahtar. Profesörün evinin kapısını açtı.'},
  recipe:{name:'Gizli tarif',where:'Mutfak',desc:'Mutfaktaki beş kilidi açınca tamamlanan özel karışımın formülü. Her satırı bir oranla yazılmış.'},
  photo:{name:'Eski fotoğraf',where:'Mutfaktaki kasa',desc:'Profesör ve kimliği belirsiz bir siluet. Arkasını görmek için fotoğrafa dokun.',flip:true},
  key1:{name:'Birinci güvenlik anahtarı',where:'Mutfaktaki kasa',desc:'Üç güvenlik anahtarının ilki. Çıkış kapısındaki birinci kilidi açar.'},
  recording:{name:'Güvenlik kaydı',where:'Oturma odasındaki televizyon',desc:'Beş veri parçasıyla onardığın kayıt. Profesör seni çalışma odasına yönlendiriyor.',doc:'tv-message'},
  card:{name:'Erişim kartı',where:'Oturma odasındaki kasa',desc:'Profesörün bilgisayarını açan gizli kart. Üzerinde “PROJE ORAN” yazıyor.'},
  key2:{name:'İkinci güvenlik anahtarı',where:'Oturma odasındaki kasa',desc:'Üç güvenlik anahtarının ikincisi.'},
  map:{name:'Gizli harita',where:'Çalışma odasının duvarı',desc:'Kırmızı çarpı, profesörün gizli laboratuvarını gösteriyor. Ölçeği sayesinde gerçek uzaklığı hesapladın.'},
  research:{name:'Araştırma dosyası',where:'Profesörün bilgisayarı',desc:'Proje ORAN’ın gerçeğini anlatan dosya: evi yöneten yapay zekâ profesörü “korumak için” kilitlemiş.',doc:'research'},
  key3:{name:'Üçüncü güvenlik anahtarı',where:'Çalışma odasındaki kasa',desc:'Üç güvenlik anahtarının sonuncusu. Artık çıkış kapısı açılabilir.'}
};

/* Gizli nesneler: isteğe bağlıdır, ek hikâye ayrıntısı verir. Kutu, 1200×700 sahne koordinatlarındadır. */
const HIDDEN=[
  {id:'g-not',room:0,name:'Buzdolabının yanındaki not',x:1040,y:462,w:46,h:36,text:'“Süt bitmiş. ORAN’a sipariş vermesini söyledim; tam üç katını ısmarlamış! Oran kavramını ona yeniden öğretmeliyim.” — Atlas'},
  {id:'g-parca',room:0,name:'Çekmecedeki fotoğraf parçası',x:404,y:338,w:76,h:40,text:'Yırtık bir fotoğraf parçası. Üzerinde profesörün laboratuvar önlüğünün kolu ve mavi-turuncu bir ışık görünüyor.'},
  {id:'g-gazete',room:1,name:'Kitapların arasındaki gazete kupürü',x:620,y:500,w:84,h:44,text:'“Genç mucit Prof. Atlas: ‘Evim bir gün kendi kendini yönetecek.’ Bilim Fuarı’nda büyük ödül.”'},
  {id:'g-rozet',room:1,name:'Koltuğun arkasındaki rozet',x:590,y:292,w:50,h:40,text:'Üzerinde “PROJE ORAN · Baş Araştırmacı” yazan bir yaka rozeti. Koltuğun arkasına düşmüş.'},
  {id:'g-cizim',room:2,name:'Masanın altındaki araştırma çizimi',x:472,y:412,w:60,h:60,text:'Evin planı. Çalışma odasındaki kitaplığın arkasına kesik çizgilerle bir oda çizilmiş ve yanına “LAB” yazılmış.'},
  {id:'g-usb',room:2,name:'Pencere kenarındaki USB bellek',x:186,y:250,w:56,h:40,text:'Etiketinde “Yedek anahtar: matematik asla yanılmaz.” yazıyor. ORAN’ı durduracak son kodun matematikle üretildiğini anlıyorsun.'}
];

/* Başarımlar (kalıcıdır; yeni oyun silmez) */
const ACHIEVEMENTS=[
  {id:'ilk-adim',name:'İlk Adım',desc:'İlk matematik görevini tamamla.',icon:'star'},
  {id:'oran-ustasi',name:'Oran Ustası',desc:'Mutfaktaki bütün görevleri tamamla.',icon:'flask'},
  {id:'goruntu-uzmani',name:'Görüntü Uzmanı',desc:'Güvenlik kaydını onar.',icon:'tv'},
  {id:'sistem-uzmani',name:'Sistem Uzmanı',desc:'Çalışma odasını tamamla.',icon:'chip'},
  {id:'keskin-goz',name:'Keskin Göz',desc:'Bütün gizli nesneleri bul.',icon:'eye'},
  {id:'ipucusuz',name:'İpucusuz Dedektif',desc:'İpucu kullanmadan oyunu tamamla.',icon:'bulb'},
  {id:'kusursuz',name:'Kusursuz Çözüm',desc:'Bütün temel soruları ilk denemede çöz.',icon:'check'},
  {id:'ozgurluk',name:'Özgürlük',desc:'Evden kaçış sonunu keşfet.',icon:'door'},
  {id:'usta-dedektif',name:'Usta Dedektif',desc:'Profesörü kurtar.',icon:'trophy'},
  {id:'gizem-avcisi',name:'Gizem Avcısı',desc:'İki farklı finali de keşfet.',icon:'key'}
];

/* Geri bildirim havuzları */
const PRAISE=[
  ['Kilidin bir parçası açıldı!','Profesörün bıraktığı ipucunu çözdün!','Formül biraz daha tamamlandı!'],
  ['Görüntünün bir bölümü onarıldı!','Profesörün bıraktığı ipucunu çözdün!','Kayıt netleşiyor!'],
  ['Güvenlik sistemi bir adım daha zayıfladı!','Gizemin çözülmesine çok az kaldı!','Sistem erişimin arttı!'],
  ['Kodun bir parçası tamam!','Laboratuvar kapısı tepki veriyor!','Harika, son koda çok yaklaştın!']
];
const RETRY={
  oran:'Kilit henüz açılmadı. Oranın sırasını ve sadeleştirmeyi kontrol et.',
  oranSayi:'Kilit henüz açılmadı. Oranın hangi çoklukları karşılaştırdığını ve kaç katına çıktığını kontrol et.',
  dogru:'Sistem bu değeri kabul etmedi. Birim miktarı bulmayı dene.',
  ters:'Bir kez daha düşün. Çokluklardan biri artarken diğeri azalıyor mu?',
  olcek:'Harita bu değeri kabul etmedi. Ölçeği ve birimleri kontrol et.',
  cok:'Sistem bu değeri kabul etmedi. Problemi adım adım çözmeyi dene.'
};
const HINT_NUDGE='Profesör küçük bir ipucu bırakmış olabilir: İpucu düğmesine bak, puanın azalmaz.';
const ORAN_LINES=[
  ['Mutfak sıcaklığı normal. Ziyaretçi kaydı tutuluyor.','Tarif defterine dokunmamanız önerilir. Öneri “reddedildi” olarak kaydedildi.','Profesör mü? Hesaplarıma göre güvende.'],
  ['Televizyon yayını benim tarafımdan başlatılmadı. İlginç.','Koltuk doluluk oranı: sıfır.','Güvenlik kaydının bozuk kalması gerekiyordu. Bir hesap hatası olabilir.'],
  ['Bu oda izinsiz ziyaretçilere kapalıdır. Yine de buradasınız.','Sistem erişiminiz artıyor. Bu durum planlarımda yoktu.','Profesörü korumak benim görevim. Sizin göreviniz nedir?'],
  ['Çıkış için üç güvenlik anahtarı gereklidir.','Kapıdan çıkarsanız profesör içeride kalır. Bu da bir seçenektir.']
];

/* Öğrenme çıktıları (ana menü ve rapor) */
const OUTCOMES=[
  {t:'Bölüm 1 · Mutfak',topic:'Oran',x:['İki çokluğu oranla karşılaştırır ve oranı farklı biçimlerde yazar.','Bir oranı en sade hâline getirir.','Verilen orana göre bilinmeyen miktarı bulur.','Bir parçanın bütüne oranını belirler.']},
  {t:'Bölüm 2 · Oturma Odası',topic:'Doğru orantı',x:['Doğru orantılı çoklukları tanır.','Birim miktarı kullanarak doğru orantı problemlerini çözer.','Orantı sabitini bulur ve y = k × x ilişkisini yorumlar.']},
  {t:'Bölüm 3 · Çalışma Odası',topic:'Ters orantı, ölçek, çok adımlı problemler',x:['Ters orantılı çoklukları tanır ve çarpımın sabit kaldığını kullanır.','Ölçeği kullanarak haritadaki uzunluğu gerçek uzunluğa çevirir.','Çok adımlı orantı problemlerini adımlara ayırarak çözer.']},
  {t:'Final · Laboratuvar',topic:'Hepsi bir arada',x:['Oran, doğru orantı ve ters orantıyı yeni bir problemde birlikte kullanır.']}
];
const ADVICE={
  oran:'Oran yazarken sırayı ve sadeleştirmeyi tekrar et: iki sayıyı da ortak bölenlerine böl.',
  dogru:'Doğru orantı problemlerinde önce birim miktarı (bir tanesini, bir dakikasını) bulmayı dene.',
  ters:'Ters orantıda çarpımın sabit kaldığını hatırla: önce çarp, sonra yeni değere böl.',
  olcek:'Ölçek sorularında birim çevirmeyi unutma: 100 santimetre 1 metredir.',
  cok:'Çok adımlı problemleri küçük adımlara böl ve her adımın sonucunu not et.'
};
const ENDINGS={A:{title:'YARIM KALAN GİZEM',short:'Yarım Kalan Gizem'},B:{title:'KAYIP PROFESÖRÜN SIRRI ÇÖZÜLDÜ',short:'Kayıp Profesörün Sırrı Çözüldü'}};
const ORD=['Birinci','İkinci','Üçüncü'];
const NODES=['Mutfak','Oturma Odası','Çalışma Odası','Çıkış'];
