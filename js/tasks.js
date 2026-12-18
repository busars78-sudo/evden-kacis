/* Evden Kaçış V3 – QuestionManager
   Bölümler, 15 temel görev, üç aşamalı final bulmacası ve cevap denetimi.
   Bu dosya DOM kullanmaz: tarayıcıda ve Node testlerinde (tests/tasks.test.js) aynı şekilde yüklenir.
   Her görev rastgele bir değerle (odalarda n = 2–4) üretilir; metinler ve görseller o değerle birlikte değişir. */

const TOPICS={oran:'Oran',dogru:'Doğru orantı',ters:'Ters orantı',olcek:'Ölçek',cok:'Çok adımlı problemler'};

/* ---------- soru görselleri için küçük çizimler (yalnızca metin üretir) ---------- */
const escT=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const VI={
  apple:'<circle cx="20" cy="23" r="13" fill="#E8705A"/><circle cx="15" cy="18" r="3.5" fill="#fff" opacity=".5"/><path d="M20 10V5" stroke="#8A5A33" stroke-width="2.5" stroke-linecap="round"/><path d="M21 8c3-4 7-4 9-3-2 3-6 4-9 3z" fill="#5FAE8F"/>',
  orange:'<circle cx="20" cy="22" r="14" fill="#F6A54B"/><circle cx="15" cy="17" r="3.5" fill="#fff" opacity=".5"/><path d="M20 8c2-3 5-4 8-3-1 3-5 4-8 3z" fill="#5FAE8F"/>',
  milk:'<path d="M15 7h10v5l4 6v18a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V18l4-6z" fill="#FFFDF7" stroke="#9EC8EE" stroke-width="2"/><rect x="13" y="21" width="14" height="10" rx="2" fill="#BBDCF8"/><rect x="14" y="3" width="12" height="5" rx="1.5" fill="#5275CF"/>',
  juice:'<path d="M15 7h10v5l4 6v18a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V18l4-6z" fill="#FFD9B0" stroke="#F6A54B" stroke-width="2"/><rect x="13" y="21" width="14" height="10" rx="2" fill="#F5AE99"/><rect x="14" y="3" width="12" height="5" rx="1.5" fill="#E8705A"/>',
  flour:'<path d="M8 13h22l-3 21a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3z" fill="#F4EEDF" stroke="#C9BDA3" stroke-width="2"/><path d="M9 13q10-9 20 0z" fill="#fff" stroke="#E0D6C4"/><path d="M30 17c5 0 5 8 0 8" stroke="#C9BDA3" stroke-width="2.5" fill="none"/>',
  milkc:'<path d="M8 13h22l-3 21a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3z" fill="#FFFDF7" stroke="#9EC8EE" stroke-width="2"/><path d="M10 19h18l-1.8 15a2 2 0 0 1-2 2H13.8a2 2 0 0 1-2-2z" fill="#BBDCF8"/><path d="M30 17c5 0 5 8 0 8" stroke="#9EC8EE" stroke-width="2.5" fill="none"/>',
  sack:'<path d="M12 36c-4-12 0-20 5-23l-3-6h12l-3 6c5 3 9 11 5 23z" fill="#F4EEDF" stroke="#D2C3A5" stroke-width="2"/><path d="M15 26h10" stroke="#D2B36B" stroke-width="2.5"/>',
  sugar:'<rect x="8" y="21" width="11" height="11" rx="2" fill="#fff" stroke="#D9CFBC" stroke-width="1.5"/><rect x="21" y="21" width="11" height="11" rx="2" fill="#fff" stroke="#D9CFBC" stroke-width="1.5"/><rect x="14.5" y="10" width="11" height="11" rx="2" fill="#fff" stroke="#D9CFBC" stroke-width="1.5"/>',
  cookie:'<circle cx="20" cy="20" r="14" fill="#D9A86C"/><circle cx="14" cy="16" r="2.5" fill="#7A4E35"/><circle cx="24" cy="14" r="2" fill="#7A4E35"/><circle cx="22" cy="25" r="2.5" fill="#7A4E35"/><circle cx="13" cy="25" r="2" fill="#7A4E35"/>',
  cake:'<path d="M7 20h26v14H7z" fill="#F5AE99"/><path d="M7 20h26v5H7z" fill="#FFFDF7"/><path d="M7 20q4-8 13-8t13 8z" fill="#FCE4DF"/><circle cx="20" cy="10" r="3" fill="#E8705A"/>',
  person:'<circle cx="20" cy="11" r="6.5" fill="#397F76"/><path d="M8 37v-8a12 12 0 0 1 24 0v8z" fill="#8CC2B9"/>',
  printer:'<rect x="11" y="5" width="18" height="10" fill="#fff" stroke="#C9BDA3"/><rect x="4" y="13" width="32" height="16" rx="4" fill="#C9C1D4"/><rect x="9" y="24" width="22" height="11" fill="#fff" stroke="#C9BDA3"/><circle cx="31" cy="18" r="1.8" fill="#397F76"/>',
  chip:'<path d="M14 5v4M20 5v4M26 5v4M14 31v4M20 31v4M26 31v4M5 14h4M5 20h4M5 26h4M31 14h4M31 20h4M31 26h4" stroke="#8597B2" stroke-width="2" stroke-linecap="round"/><rect x="9" y="9" width="22" height="22" rx="4" fill="#3E4C66"/><rect x="14" y="14" width="12" height="12" rx="2" fill="#3EC1B8"/>'
};
const icons=(n,k)=>`<span class="vset">${Array.from({length:n},()=>`<svg viewBox="0 0 40 40" aria-hidden="true">${VI[k]}</svg>`).join('')}</span>`;
const fig=(label,inner)=>`<figure class="fig" role="group" aria-label="${escT(label)}">${inner}</figure>`;
const tab=(heads,cols)=>`<table class="ptab"><tbody>${heads.map((h,r)=>`<tr><th scope="row">${h}</th>${cols.map(c=>`<td class="${c[r]==='?'?'q':''}">${c[r]}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const carMini='<svg viewBox="0 0 115 70" aria-hidden="true"><use href="#o-car"/></svg>';
const flagMini='<svg class="fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4" stroke="#29364A" stroke-width="2"/><path d="M6 4h12l-3 4 3 4H6z" fill="#FFD779"/></svg>';

/* ---------- bölümler ve görevler ----------
   Her görev: title (hikâyedeki adı), topic, story (kısa bağlam), q (soru), ans (cevap),
   h (üç kademeli ipucu: kavram → yöntem → adım adım; son işlem öğrenciye bırakılır),
   expl (doğru cevaptan sonra gösterilen çözüm), traps (tipik hatalar), clue (hikâye geri bildirimi). */
const ROOMS=[
{id:'mutfak',name:'Gizemli Mutfak',short:'Mutfak',chapter:'Profesörün Gizemli Tarifi',diff:'Kolay',goal:'Oran oluşturma, sadeleştirme ve oran problemleri',
 meter:c=>`Gizli formül: ${c}/5 parça`,meterName:'Gizli formül',
 items:[{k:'basket',name:'Meyve sepeti',x:410,y:242},{k:'fridge',name:'Buzdolabı',x:895,y:140},{k:'book',name:'Tarif defteri',x:175,y:460},{k:'scale',name:'Mutfak terazisi',x:785,y:232},{k:'oven',name:'Fırın',x:640,y:338}],
 tasks:[
 {title:'Gizli Karışım',topic:'oran',skill:'Oranı en sade hâline getirdin',clue:'Karışımın ilk parçasını keşfettin!',
  story:n=>`Meyve sepetinin altında küçük bir dijital kilit buldun. Üzerinde profesörün el yazısıyla bir not var: “Şifre, elmaların portakallara oranında gizli.”`,
  q:n=>`Sepette ${2*n} elma ve ${3*n} portakal var. Kilide, elma sayısının portakal sayısına oranının en sade hâlini gir.`,
  ans:n=>'2/3',
  h:[n=>`Oran, iki çokluğu belli bir sırayla karşılaştırır. Soruda önce hangi meyve geçiyor?`,
     n=>`Elma sayısını üste, portakal sayısını alta yaz. Sonra iki sayıyı da bölen ortak bir sayı ara.`,
     n=>`${2*n}/${3*n} oranında iki sayı da ${n} ile bölünür. Bölmeleri yap ve bulduğun oranı yaz.`],
  expl:n=>`${2*n}/${3*n} oranında iki sayıyı da ${n} ile bölünce 2/3 bulunur.`,
  viz:n=>fig(`Sepette ${2*n} elma ve ${3*n} portakal`,`<div class="vrow"><span class="vl">Elma</span>${icons(2*n,'apple')}<b class="vn">${2*n}</b></div><div class="vrow"><span class="vl">Portakal</span>${icons(3*n,'orange')}<b class="vn">${3*n}</b></div>`)},
 {title:'Eksik Sıvılar',topic:'oran',skill:'Oranın sırasını koruyarak sadeleştirdin',clue:'Eksik sıvıların oranı tamam. Formülün ikinci parçası sende!',
  story:n=>`Buzdolabının kapağında bir etiket var: “Deney sıvıları. Oranı bozma!” Rafların yanındaki kilit bir oran bekliyor.`,
  q:n=>`Dolapta ${3*n} şişe süt ve ${4*n} şişe meyve suyu var. Sütün meyve suyuna oranını en sade hâliyle yaz.`,
  ans:n=>'3/4',
  h:[n=>`Oranın sırası sorudaki sırayla aynı olmalı: önce süt, sonra meyve suyu.`,
     n=>`İki sayının ortak bölenini bul ve ikisini de o sayıya böl.`,
     n=>`${3*n} ve ${4*n} sayılarının ikisi de ${n} ile bölünür. ${3*n} ÷ ${n} ve ${4*n} ÷ ${n} işlemlerini yap.`],
  expl:n=>`İki sayı da ${n} ile bölünür: ${3*n}/${4*n} = 3/4.`,
  viz:n=>fig(`Dolapta ${3*n} süt ve ${4*n} meyve suyu`,`<div class="vrow"><span class="vl">Süt</span>${icons(3*n,'milk')}<b class="vn">${3*n}</b></div><div class="vrow"><span class="vl">Meyve suyu</span>${icons(4*n,'juice')}<b class="vn">${4*n}</b></div>`)},
 {title:'Kayıp Formül',topic:'oran',skill:'Tarifi oranını bozmadan büyüttün',clue:'Kayıp formül satırını tamamladın!',
  story:n=>`Tarif defterinin bir sayfası yırtılmış. Kalan satırda şöyle yazıyor: “Karışımı büyütürken oranı koru.”`,
  q:n=>`Tarifte 2 bardak una 3 bardak süt gerekiyor. ${2*n} bardak un kullanılırsa kaç bardak süt gerekir?`,
  ans:n=>3*n,
  h:[n=>`Tarif büyürken malzemeler arasındaki oran değişmez.`,
     n=>`Unun kaç katına çıktığını bul. Süt de aynı katına çıkmalı.`,
     n=>`Un 2 bardaktan ${2*n} bardağa çıktı: ${2*n} ÷ 2 = ${n} kat. Şimdi sütü de ${n} ile çarp.`],
  expl:n=>`Un ${n} katına çıktı, süt de ${n} katına çıkar: 3 × ${n} = ${3*n} bardak.`,
  traps:n=>[[2*n+1,'Toplama değil, çarpma ilişkisi var: un kaç katına çıktıysa süt de o kadar katına çıkar.']],
  viz:n=>fig(`Tarif 2 bardak una 3 bardak süt; sen ${2*n} bardak un kullanıyorsun`,`<div class="vrow"><span class="vl">Tarif</span>${icons(2,'flour')}<span class="va">→</span>${icons(3,'milkc')}</div><div class="vrow"><span class="vl">Karışımın</span>${icons(2*n,'flour')}<span class="va">→</span><span class="qbox">? bardak süt</span></div>`)},
 {title:'Hassas Ölçüm',topic:'oran',skill:'Oranı eşit parçalarla çözdün',clue:'Terazi dengelendi. Gizli bölme açılıyor!',
  story:n=>`Terazinin kefesinde küçük bir kart duruyor: “Hassas ölçüm yapmadan gizli bölme açılmaz.”`,
  q:n=>`Profesörün karışımında şekerin una oranı 2/5. Terazide ${500*n} g un varsa kaç g şeker gerekir?`,
  ans:n=>200*n,
  h:[n=>`2/5 oranı, un 5 eş parçaysa şekerin 2 parça olduğunu söyler.`,
     n=>`Önce bir parçanın kaç gram olduğunu bul, sonra şekerin parça sayısıyla çarp.`,
     n=>`Bir parça: ${500*n} ÷ 5 = ${100*n} g. Şeker 2 parça: şimdi 2 × ${100*n} işlemini yap.`],
  expl:n=>`Bir parça ${500*n} ÷ 5 = ${100*n} g, şeker 2 × ${100*n} = ${200*n} g.`,
  traps:n=>[[100*n,'Bir parçayı doğru buldun! Şeker kaç parçaydı?'],[1250*n,'Oranın yönüne dikkat: şeker 2 parça, un 5 parça.']],
  viz:n=>fig(`Terazide ${500*n} g un var, şeker miktarı bilinmiyor`,`<div class="vrow"><span class="vl">Un</span>${icons(1,'sack')}<b class="vn">${500*n} g</b></div><div class="vrow"><span class="vl">Şeker</span>${icons(1,'sugar')}<b class="vn q">? g</b></div>`)},
 {title:'Son Kontrol',topic:'oran',skill:'Parça–bütün oranını buldun',clue:'Son kontrol tamam. Profesörün formülü ortaya çıktı!',
  story:n=>`Fırının ekranında “SON KONTROL” yazıyor. Profesör, tepsideki tatlıları sayarak sistemi doğruluyormuş.`,
  q:n=>`Fırında ${3*n} kurabiye ve ${n} kek pişiyor. Kurabiye sayısının fırındaki tüm tatlıların sayısına oranının en sade hâli nedir?`,
  ans:n=>'3/4',
  h:[n=>`Bu kez bir parçayı bütünle karşılaştırıyorsun: kurabiyeler ve tüm tatlılar.`,
     n=>`Önce fırındaki toplam tatlı sayısını bul. Oranı kurabiye / toplam olarak yaz ve sadeleştir.`,
     n=>`Toplam: ${3*n} + ${n} = ${4*n} tatlı. Şimdi ${3*n}/${4*n} oranını ${n} ile sadeleştir.`],
  expl:n=>`Toplam ${4*n} tatlı var; ${3*n}/${4*n} sadeleşince 3/4 olur.`,
  rtraps:[['3/1','Bu, kurabiyenin keke oranı. Soru kurabiyenin tüm tatlılara oranını soruyor.']],
  viz:n=>fig(`Fırında ${3*n} kurabiye ve ${n} kek`,`<div class="tray">${icons(3*n,'cookie')}${icons(n,'cake')}</div><div class="vrow"><span class="vl">Kurabiye</span><b class="vn">${3*n}</b><span class="vl">Kek</span><b class="vn">${n}</b></div>`)}
 ]},
{id:'oturma',name:'Kilitli Oturma Odası',short:'Oturma Odası',chapter:'Fotoğraftaki Gizem',diff:'Orta',goal:'Doğru orantı ve orantı sabiti',
 meter:c=>`Dosya bütünlüğü: %${c*20}`,meterName:'Güvenlik kaydı',
 items:[{k:'shelf',name:'Kitaplık',x:158,y:130},{k:'fish',name:'Akvaryum',x:343,y:292},{k:'frame',name:'Fotoğraf çerçevesi',x:640,y:150},{k:'tv',name:'Televizyon',x:872,y:265},{k:'car',name:'Oyuncak araba',x:760,y:570}],
 tasks:[
 {title:'Gizli Satın Alma Kaydı',topic:'dogru',skill:'Birim fiyatı kullanarak doğru orantıyı çözdün',clue:'Birinci veri parçası kurtarıldı: satın alma kaydı.',
  story:n=>`Kitapların arasına sıkıştırılmış bir fiş buldun. Profesör, deney günlükleri için aynı kitaptan toplu alım yapmış.`,
  q:n=>`Fişe göre 3 kitap ${30*n} TL tutuyor. Aynı fiyattan 5 kitap kaç TL tutar?`,
  ans:n=>50*n,
  h:[n=>`Kitap sayısı arttıkça ödenen para da aynı oranda artar. Bu bir doğru orantı.`,
     n=>`Önce bir kitabın fiyatını bul, sonra kitap sayısıyla çarp.`,
     n=>`Bir kitap: ${30*n} ÷ 3 = ${10*n} TL. Şimdi 5 × ${10*n} işlemini yap.`],
  expl:n=>`Bir kitap ${30*n} ÷ 3 = ${10*n} TL, beş kitap 5 × ${10*n} = ${50*n} TL.`,
  traps:n=>[[10*n,'Bu bir kitabın fiyatı. Beş kitap kaç TL eder?']],
  viz:n=>fig('Kitap sayısı ve fiyat tablosu',tab(['Kitap sayısı','Fiyat (TL)'],[[3,30*n],[5,'?']]))},
 {title:'Zamanın İzleri',topic:'dogru',skill:'Birim oranı buldun',clue:'İkinci veri parçası kurtarıldı: zaman damgası.',
  story:n=>`Akvaryumun otomatik dolum sayacı hâlâ çalışıyor. Sayaç, profesörün odadan ne zaman ayrıldığını gösterebilir.`,
  q:n=>`Akvaryuma 4 dakikada ${4*n} litre su doluyor. Aynı hızla 10 dakikada kaç litre dolar?`,
  ans:n=>10*n,
  h:[n=>`Süre arttıkça dolan su da aynı oranda artar.`,
     n=>`Bir dakikada dolan su miktarını bul, sonra dakika sayısıyla çarp.`,
     n=>`Bir dakikada: ${4*n} ÷ 4 = ${n} litre. Şimdi 10 × ${n} işlemini yap.`],
  expl:n=>`Dakikada ${n} litre, 10 dakikada ${10*n} litre.`,
  traps:n=>[[n,'Bu bir dakikada dolan su. 10 dakikada ne kadar dolar?']],
  viz:n=>fig('Süre ve su miktarı tablosu',tab(['Süre (dakika)','Su (litre)'],[[4,4*n],[10,'?']]))},
 {title:'Kayıp Görüntü',topic:'dogru',skill:'Orantılı büyütmeyi uyguladın',clue:'Üçüncü veri parçası kurtarıldı: fotoğraftaki sembol okunuyor.',
  story:n=>`Fotoğrafın arkasında fark edemediğin küçük bir sembol var. Sembolü okuyabilmek için fotoğrafı büyütmen gerekiyor.`,
  q:n=>`Fotoğrafın eni 4 cm, boyu 6 cm. Enini ${4*n} cm olacak şekilde orantılı büyütürsen boyu kaç cm olur?`,
  ans:n=>6*n,
  h:[n=>`Orantılı büyütmede en ve boy aynı sayıyla çarpılır.`,
     n=>`Enin kaç katına çıktığını bul. Boyu da aynı sayıyla çarp.`,
     n=>`En: ${4*n} ÷ 4 = ${n} kat. Şimdi 6 × ${n} işlemini yap.`],
  expl:n=>`En ${n} katına çıktı, boy da ${n} katına çıkar: 6 × ${n} = ${6*n} cm.`,
  traps:n=>[[4*n+2,'Toplama değil, katsayı ile çarpma: en kaç katına çıktıysa boy da o kadar katına çıkar.']],
  viz:n=>{const H=150,W=100,h=H/n,w=W/n;return fig(`Küçük fotoğraf 4 cm × 6 cm, büyük fotoğrafın eni ${4*n} cm`,`<svg class="vsvg" viewBox="0 0 360 200" aria-hidden="true"><rect x="60" y="${178-h}" width="${w}" height="${h}" rx="4" fill="#BBDCF8" stroke="#5275CF" stroke-width="2"/><text class="t" x="${60+w/2}" y="196">4 cm</text><text class="te" x="54" y="${183-h/2}">6 cm</text><path d="M${74+w} 104h${120-w}" stroke="#9AA6B8" stroke-width="3" stroke-dasharray="6 5"/><path d="M194 96l10 8-10 8" stroke="#9AA6B8" stroke-width="3" fill="none"/><rect x="212" y="28" width="${W}" height="${H}" rx="6" fill="#BBDCF8" stroke="#5275CF" stroke-width="2.5"/><text class="t" x="${212+W/2}" y="196">${4*n} cm</text><text class="ts" x="${218+W}" y="108">?</text></svg>`)}},
 {title:'Bozuk Grafik',topic:'dogru',skill:'Orantı sabitini buldun',clue:'Dördüncü veri parçası kurtarıldı: grafik onarıldı.',
  story:n=>`Ekrandaki parazitin arasında bir grafik beliriyor. Kaydı çözmek için grafiğin orantı sabiti gerekli.`,
  q:n=>`Grafikte y = k × x ilişkisi var. x = 4 iken y = ${4*n}. Orantı sabiti k kaçtır?`,
  ans:n=>n,
  h:[n=>`Doğru orantıda y, x’in hep aynı katıdır. Bu kata orantı sabiti denir.`,
     n=>`Orantı sabitini bulmak için y değerini x değerine böl.`,
     n=>`k = y ÷ x. Yani ${4*n} ÷ 4 işlemini yap.`],
  expl:n=>`k = ${4*n} ÷ 4 = ${n}.`,
  traps:n=>[[16*n,'k bulmak için çarpma değil bölme yapılır: k = y ÷ x.']],
  viz:n=>{const X=u=>44+u*270/6,py=86;return fig(`y = k × x grafiği; x = 4 iken y = ${4*n}`,`<svg class="vsvg" viewBox="0 0 360 224" aria-hidden="true"><g stroke="#E1E8F2">${[1,2,3,4,5,6].map(u=>`<path d="M${X(u)} 24V190"/>`).join('')}</g><path d="M44 190H338M44 190V16" stroke="#5275CF" stroke-width="2.5"/><path d="M44 190 ${X(6)} 34" stroke="#397F76" stroke-width="3.5" stroke-linecap="round"/><path d="M${X(4)} 190V${py}H44" stroke="#E8705A" stroke-width="2" stroke-dasharray="5 4" fill="none"/><circle cx="${X(4)}" cy="${py}" r="6.5" fill="#FFD779" stroke="#29364A" stroke-width="2"/><text class="t" x="${X(4)}" y="210">4</text><text class="te" x="38" y="${py+5}">${4*n}</text><text class="ts" x="${X(4)+12}" y="${py-10}">(4, ${4*n})</text><text class="t" x="346" y="195">x</text><text class="t" x="44" y="12">y</text><text class="t" x="36" y="207">0</text></svg>`)}},
 {title:'Hareket Analizi',topic:'dogru',skill:'Doğru orantıyı başarıyla kullandın',clue:'Beşinci veri parçası kurtarıldı: hareket analizi tamam.',
  story:n=>`Halının üzerindeki oyuncak araba aslında profesörün hareket sensörü. Kayıt, arabanın gittiği yol hesaplanınca tamamlanacak.`,
  q:n=>`Araba sabit hızla 3 saniyede ${3*n} metre gidiyor. 8 saniyede kaç metre gider?`,
  ans:n=>8*n,
  h:[n=>`Sabit hızda süre arttıkça gidilen yol da aynı oranda artar.`,
     n=>`Bir saniyede gidilen yolu bul, sonra saniye sayısıyla çarp.`,
     n=>`Bir saniyede: ${3*n} ÷ 3 = ${n} metre. Şimdi 8 × ${n} işlemini yap.`],
  expl:n=>`Saniyede ${n} metre, 8 saniyede 8 × ${n} = ${8*n} metre.`,
  traps:n=>[[n,'Bu bir saniyede gidilen yol. 8 saniyede ne kadar gider?']],
  viz:n=>fig('Süre ve yol tablosu',tab(['Süre (saniye)','Yol (metre)'],[[3,3*n],[8,'?']]))}
 ]},
{id:'calisma',name:'Şifreli Çalışma Odası',short:'Çalışma Odası',chapter:'Proje ORAN',diff:'Zor',goal:'Ters orantı, ölçek ve çok adımlı problemler',
 meter:c=>`Sistem erişimi: %${c*20}`,meterName:'Sistem erişimi',
 items:[{k:'pc',name:'Bilgisayar',x:520,y:220},{k:'map',name:'Harita',x:630,y:78},{k:'printer',name:'Yazıcı',x:832,y:323},{k:'clock',name:'Duvar saati',x:845,y:100},{k:'cab',name:'Dosya dolabı',x:330,y:295}],
 tasks:[
 {title:'İşlem Gücü',topic:'ters',skill:'Ters orantıyı doğru kullandın',clue:'İşlem gücü artık sende. Sistem erişimin arttı!',
  story:n=>`ORAN’ın işlemcileri bir şifre taraması yapıyor. Taramayı senin yönetebilmen için süreyi doğru hesaplaman gerek.`,
  q:n=>`Eşit hızda çalışan 4 işlemci bir taramayı ${3*n} dakikada bitiriyor. 6 işlemci aynı taramayı kaç dakikada bitirir?`,
  ans:n=>2*n,
  h:[n=>`İşlemci sayısı artınca süre uzar mı, kısalır mı? Çokluklardan biri artarken diğeri azalıyorsa bu bir ters orantıdır.`,
     n=>`Ters orantıda iki çokluğun çarpımı sabittir: işlemci sayısı × süre.`,
     n=>`4 × ${3*n} = ${12*n}. Şimdi ${12*n} ÷ 6 işlemini yap.`],
  expl:n=>`4 × ${3*n} = ${12*n}; ${12*n} ÷ 6 = ${2*n} dakika.`,
  traps:n=>[[4.5*n,'İşlemci sayısı artınca süre azalır. Bu bir ters orantı: işlemci × süre sabit kalır.']],
  viz:n=>fig(`4 işlemci ${3*n} dakikada, 6 işlemci kaç dakikada?`,`<div class="vrow"><span class="vl">4 işlemci</span>${icons(4,'chip')}<b class="vn">${3*n} dk</b></div><div class="vrow"><span class="vl">6 işlemci</span>${icons(6,'chip')}<b class="vn q">? dk</b></div>`)},
 {title:'Gizli Laboratuvar',topic:'olcek',skill:'Ölçeği doğru uyguladın',clue:'Laboratuvarın yeri belirlendi. Gizli harita artık sende!',
  story:n=>`Duvardaki haritada kırmızı bir çarpı var: profesörün gizli laboratuvarı! Haritadaki iki işaretli nokta arasını cetvelle ölçtün.`,
  q:n=>`Haritanın ölçeği 1:${1000*n}. Harita üzerinde 5 cm olan uzaklık gerçekte kaç metredir?`,
  ans:n=>50*n,
  h:[n=>`Ölçek, haritadaki 1 birimin gerçekte kaç birime karşılık geldiğini söyler.`,
     n=>`Önce gerçek uzunluğu santimetre olarak bul. Sonra metreye çevir: 100 cm, 1 metredir.`,
     n=>`5 × ${1000*n} = ${5000*n} cm. Şimdi ${5000*n} ÷ 100 işlemini yap.`],
  expl:n=>`5 × ${1000*n} = ${5000*n} cm; ${5000*n} ÷ 100 = ${50*n} metre.`,
  traps:n=>[[5000*n,'Bu sonuç santimetre cinsinden. Metreye çevirmek için 100’e böl.'],[5*n,'Ölçeği tekrar kontrol et: haritadaki 1 cm gerçekte kaç cm?']],
  viz:n=>{const seg=56;return fig(`Ölçek 1:${1000*n}, haritada 5 cm`,`<svg class="vsvg" viewBox="0 0 360 100" aria-hidden="true"><text class="t" x="180" y="18">Ölçek 1 : ${1000*n}</text><rect x="40" y="32" width="${seg*5}" height="34" rx="6" fill="#FFF2CD" stroke="#E2B04E" stroke-width="2"/>${[0,1,2,3,4,5].map(i=>`<path d="M${40+i*seg} 32v${i%5?16:34}" stroke="#29364A" stroke-width="2"/><text class="t" x="${40+i*seg}" y="86">${i}</text>`).join('')}<text class="ts" x="${48+seg*5}" y="86">cm</text></svg>`)}},
 {title:'Güvenlik Belgeleri',topic:'ters',skill:'Ters orantıyı doğru kullandın',clue:'Güvenlik belgeleri basıldı. Sistem erişimin arttı!',
  story:n=>`Yazıcı, güvenlik belgelerini basmak için bekliyor. ORAN yazıcıları yavaşlatmış; işi hızlandırmanın yolunu bulmalısın.`,
  q:n=>`2 özdeş yazıcı belgeleri ${4*n} dakikada basıyor. 8 yazıcı aynı belgeleri kaç dakikada basar?`,
  ans:n=>n,
  h:[n=>`Yazıcı sayısı arttıkça gereken süre azalır.`,
     n=>`Yazıcı sayısı × süre çarpımı değişmez. Önce bu çarpımı bul.`,
     n=>`2 × ${4*n} = ${8*n}. Şimdi ${8*n} ÷ 8 işlemini yap.`],
  expl:n=>`2 × ${4*n} = ${8*n}; ${8*n} ÷ 8 = ${n} dakika.`,
  traps:n=>[[16*n,'Yazıcı sayısı artınca süre uzamaz, kısalır. Bu bir ters orantı.']],
  viz:n=>fig(`2 yazıcı ${4*n} dakikada, 8 yazıcı kaç dakikada?`,`<div class="vrow"><span class="vl">2 yazıcı</span>${icons(2,'printer')}<b class="vn">${4*n} dk</b></div><div class="vrow"><span class="vl">8 yazıcı</span>${icons(8,'printer')}<b class="vn q">? dk</b></div>`)},
 {title:'Sistem Kontrolü',topic:'ters',skill:'Hız ile süre arasındaki ters orantıyı çözdün',clue:'Sistem saati artık senin kontrolünde!',
  story:n=>`Duvar saatinin arkasında bir seyir defteri var. Profesörün malzeme aracı laboratuvara hep aynı yoldan gidiyormuş.`,
  q:n=>`Araç bu yolu ${20*n} km/sa hızla 6 saatte gidiyor. Hızı ${30*n} km/sa olursa aynı yolu kaç saatte gider?`,
  ans:n=>4,
  h:[n=>`Yol aynı kalırken hız artarsa süre azalır.`,
     n=>`Yol = hız × süre. Önce yolun uzunluğunu bul, sonra yeni hıza böl.`,
     n=>`Yol: ${20*n} × 6 = ${120*n} km. Şimdi ${120*n} ÷ ${30*n} işlemini yap.`],
  expl:n=>`Yol ${20*n} × 6 = ${120*n} km; ${120*n} ÷ ${30*n} = 4 saat.`,
  traps:n=>[[9,'Hız artınca süre azalır. Önce yolun uzunluğunu bul.']],
  viz:n=>fig('Aynı yol iki farklı hızla gidiliyor',`<div class="road"><span class="small">Hız ${20*n} km/sa · Süre 6 saat</span><div class="rd">${carMini}${flagMini}</div></div><div class="road"><span class="small">Hız ${30*n} km/sa · Süre <b class="qbox">? saat</b></span><div class="rd">${carMini}${flagMini}</div></div>`)},
 {title:'Son Yetkilendirme',topic:'cok',skill:'Çok adımlı problemi adım adım çözdün',clue:'Son yetkilendirme tamam. Sistem erişimi: %100!',
  story:n=>`Son yetkilendirme için dosya dolabındaki kayıtların düzenlenmesi gerekiyor. Kaç dosya düzenleneceğini sisteme sen gireceksin.`,
  q:n=>`3 kişi 6 saatte ${18*n} dosya düzenliyor. Aynı hızda çalışan 5 kişi 4 saatte kaç dosya düzenler?`,
  ans:n=>20*n,
  h:[n=>`Bu problem iki adımlı: hem kişi sayısı hem süre değişiyor.`,
     n=>`Önce bir kişinin bir saatte kaç dosya düzenlediğini bul. Sonra yeni kişi sayısı ve süreyle çarp.`,
     n=>`Bir kişi bir saatte: ${18*n} ÷ (3 × 6) = ${n} dosya. Şimdi 5 × 4 × ${n} işlemini yap.`],
  expl:n=>`Bir kişi saatte ${18*n} ÷ (3 × 6) = ${n} dosya; 5 × 4 × ${n} = ${20*n} dosya.`,
  traps:n=>[[n,'Bir kişinin bir saatte düzenlediği dosyayı buldun! Şimdi 5 kişi ve 4 saat için hesapla.']],
  viz:n=>fig('Kişi, saat ve dosya tablosu',`<table class="ptab"><thead><tr><th>Kişi</th><th>Saat</th><th>Dosya</th></tr></thead><tbody><tr><td>3</td><td>6</td><td>${18*n}</td></tr><tr><td>5</td><td>4</td><td class="q">?</td></tr></tbody></table>`)}
 ]}
];

/* ---------- final bulmacası: üç bölümün kazanımlarını birleştirir ----------
   Her aşamanın değerleri gen() ile rastgele üretilir; all() testler için bütün olası değerleri verir. */
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
const combos=(...lists)=>lists.reduce((acc,l)=>acc.flatMap(x=>l.map(y=>[...x,y])),[[]]);
const FINAL=[
 {title:'Enerji Hücreleri',topic:'oran',skill:'Oranı kullanarak bütünü paylaştırdın',clue:'Kodun birinci parçası hazır.',
  gen:()=>{const[a,b]=pickOne(FINAL[0].pairs);return[a,b,pickOne(FINAL[0].ks)]},pairs:[[2,3],[3,4],[2,5],[3,5],[4,5]],ks:[3,4,5,6],
  all:()=>FINAL[0].pairs.flatMap(([a,b])=>FINAL[0].ks.map(k=>[a,b,k])),
  story:v=>`Laboratuvar kapısının enerji panelinde kırmızı ve mavi hücreler yanıp sönüyor. Kodun ilk parçası burada gizli.`,
  q:([a,b,k])=>`Panelde kırmızı hücrelerin mavi hücrelere oranı ${a}/${b}. Toplam ${k*(a+b)} enerji hücresi varsa kaç tanesi kırmızıdır?`,
  ans:([a,b,k])=>a*k,
  h:[([a,b,k])=>`Oran, hücrelerin kaç eş gruptan oluştuğunu söyler: kırmızılar ${a}, maviler ${b} grup.`,
     ([a,b,k])=>`Önce toplam grup sayısını bul. Toplam hücre sayısını buna bölersen bir gruptaki hücre sayısını bulursun.`,
     ([a,b,k])=>`Toplam ${a+b} grup var: ${k*(a+b)} ÷ ${a+b} = ${k} hücre. Kırmızılar ${a} grup: şimdi ${a} × ${k} işlemini yap.`],
  expl:([a,b,k])=>`Bir grup ${k*(a+b)} ÷ ${a+b} = ${k} hücre; kırmızılar ${a} × ${k} = ${a*k} hücre.`,
  traps:([a,b,k])=>[[b*k,'Bu mavi hücrelerin sayısı. Kilit kırmızı hücreleri soruyor.'],[k,'Bir gruptaki hücre sayısını buldun. Kırmızılar kaç gruptu?'],[k*(a+b),'Bu toplam hücre sayısı. Kırmızılar bunun yalnızca bir bölümü.']]},
 {title:'Güç Üretimi',topic:'dogru',skill:'Doğru orantıyı yeni bir durumda kullandın',clue:'Kodun ikinci parçası hazır.',
  gen:()=>[pickOne([3,4,5]),pickOne([2,3,4,5]),pickOne([8,10,12])],
  all:()=>combos([3,4,5],[2,3,4,5],[8,10,12]),
  story:v=>`Hücreler güç üretmeye başladı. Kapıyı açmak için gereken gücü hesaplamalısın.`,
  q:([c,p,d])=>`${c} enerji hücresi ${c*p} birim güç üretiyor. Aynı hücrelerden ${d} tanesi kaç birim güç üretir?`,
  ans:([c,p,d])=>d*p,
  h:[v=>`Hücre sayısı arttıkça üretilen güç de aynı oranda artar.`,
     v=>`Bir hücrenin ürettiği gücü bul, sonra hücre sayısıyla çarp.`,
     ([c,p,d])=>`Bir hücre: ${c*p} ÷ ${c} = ${p} birim. Şimdi ${d} × ${p} işlemini yap.`],
  expl:([c,p,d])=>`Bir hücre ${c*p} ÷ ${c} = ${p} birim; ${d} × ${p} = ${d*p} birim.`,
  traps:([c,p,d])=>[[p,'Bu bir hücrenin ürettiği güç. Bütün hücreler ne kadar üretir?']],
  viz:([c,p,d])=>fig('Hücre sayısı ve güç tablosu',tab(['Enerji hücresi','Güç (birim)'],[[c,c*p],[d,'?']]))},
 {title:'Sistemi Kapat',topic:'ters',skill:'Ters orantıyı yeni bir durumda kullandın',clue:'Kodun son parçası hazır!',
  gen:()=>[pickOne([2,3,4]),pickOne([2,3]),pickOne([4,5,6,8])],
  all:()=>combos([2,3,4],[2,3],[4,5,6,8]),
  story:v=>`Son adım: ORAN’ın güvenlik sistemini kapatacak işlemcileri devreye al.`,
  q:([m,f,t])=>`Aynı hızda çalışan ${m} işlemci güvenlik sistemini ${t*f} dakikada kapatıyor. ${m*f} işlemci kaç dakikada kapatır?`,
  ans:([m,f,t])=>t,
  h:[v=>`İşlemci sayısı artınca gereken süre azalır.`,
     v=>`İşlemci sayısı × süre çarpımı sabittir. Önce bu çarpımı bul.`,
     ([m,f,t])=>`${m} × ${t*f} = ${m*t*f}. Şimdi ${m*t*f} ÷ ${m*f} işlemini yap.`],
  expl:([m,f,t])=>`${m} × ${t*f} = ${m*t*f}; ${m*t*f} ÷ ${m*f} = ${t} dakika.`,
  traps:([m,f,t])=>[[t*f*f,'İşlemci sayısı artınca süre uzamaz, kısalır. Bu bir ters orantı.']],
  viz:([m,f,t])=>fig(`${m} işlemci ${t*f} dakikada, ${m*f} işlemci kaç dakikada?`,`<div class="vrow"><span class="vl">${m} işlemci</span>${icons(m,'chip')}<b class="vn">${t*f} dk</b></div><div class="vrow"><span class="vl">${m*f} işlemci</span>${icons(m*f,'chip')}<b class="vn q">? dk</b></div>`)}
];

/* ---------- QuestionManager ---------- */
const QuestionManager={
  rnd:(a,b)=>Math.floor(Math.random()*(b-a+1))+a,
  /* Bir oda için rastgele değerler ve beş haneli kasa şifresi üretir. */
  newRoom(){const r=QuestionManager.rnd;return{ns:Array.from({length:5},()=>r(2,4)),solved:Array(5).fill(false),att:Array(5).fill(0),hint:Array(5).fill(0),code:Array.from({length:5},()=>r(0,9))}},
  newFinal(){return{v:FINAL.map(s=>s.gen()),solved:[false,false,false],att:[0,0,0],hint:[0,0,0]}},
  /* Görev tanımını verilen değerle metne çevirir. */
  build(t,v){const ans=t.ans(v);return{title:t.title,topic:t.topic,skill:t.skill,clue:t.clue,story:t.story(v),q:t.q(v),ans,hints:t.h.map(f=>f(v)),expl:t.expl(v),
    traps:(t.traps?t.traps(v):[]).filter(([x])=>x!==ans),rtraps:t.rtraps||[],viz:t.viz?t.viz(v):''}},
  room(r,i,n){return QuestionManager.build(ROOMS[r].tasks[i],n)},
  final(i,v){return QuestionManager.build(FINAL[i],v)},
  /* Cevabı denetler. Sonuç: {ok} doğru · {fmt,msg} biçim hatası (deneme sayılmaz) · {msg} yanlış (msg boş olabilir). */
  check(raw,b){
    const v=String(raw).toLocaleLowerCase('tr').replace(/,/g,'.').replace(/:/g,'/').replace(/[^0-9.\/-]/g,'');
    if(typeof b.ans==='number'){
      if(v.includes('/'))return{fmt:1,msg:'Bu soruda oran değil, tek bir sayı bekleniyor.'};
      if(v===''||isNaN(+v))return{fmt:1,msg:'Cevabını rakamlarla yaz. Birim eklemene gerek yok.'};
      if(Math.abs(+v-b.ans)<1e-9)return{ok:1};
      const t=b.traps.find(([x])=>Math.abs(+v-x)<1e-9);
      return{msg:t?t[1]:''};
    }
    const m=v.match(/^(\d+)\/(\d+)$/);
    if(!m)return{fmt:1,msg:'Bu soruda bir oran bekleniyor. İki sayının arasına kesir çizgisi ya da iki nokta koyarak yaz.'};
    const[a,c]=b.ans.split('/').map(Number),x=+m[1],y=+m[2];
    if(x===a&&y===c)return{ok:1};
    const t=b.rtraps.find(([r])=>{const[p,s]=r.split('/').map(Number);return y&&x*s===y*p});
    if(t)return{msg:t[1]};
    if(y&&x*c===y*a)return{msg:'Oran doğru ama en sade hâli değil. Pay ve paydayı ortak bölenlerine bölmeye devam et.'};
    if(x&&x*a===y*c)return{msg:'Sayılar doğru ama oranın hangi çoklukla başladığını tekrar kontrol et.'};
    return{msg:''};
  }
};
