/* Evden Kaçış V3 – otomatik matematik testleri
   Çalıştırma:  node tests/tasks.test.js
   Rastgele üretilebilen BÜTÜN soru değerleri için cevabı, soru metnindeki sayılardan
   bağımsız bir çözücüyle yeniden hesaplar ve oyunun kabul ettiği cevapla karşılaştırır. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ctx=vm.createContext({console});
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','js','tasks.js'),'utf8'),ctx,{filename:'tasks.js'});
const {ROOMS,FINAL,QM,TOPICS}=vm.runInContext('({ROOMS,FINAL,QM:QuestionManager,TOPICS})',ctx);

let pass=0,fail=0;const fails=[];
const ok=(cond,msg)=>{if(cond)pass++;else{fail++;fails.push(msg)}};
const nums=s=>(s.match(/\d+/g)||[]).map(Number);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const red=(a,b)=>{const g=gcd(a,b);return`${a/g}/${b/g}`};

/* Bağımsız çözücüler: yalnızca soru metnindeki sayıları kullanır (oyunun ans() fonksiyonunu kullanmaz). */
const SOLVE=[
 [ q=>{const[a,b]=nums(q);return red(a,b)},                       // elma / portakal
   q=>{const[a,b]=nums(q);return red(a,b)},                       // süt / meyve suyu
   q=>{const[u,s,U]=nums(q);return U*s/u},                        // 2 un : 3 süt, U un
   q=>{const[p,r,G]=nums(q);return G*p/r},                        // şeker/un = p/r, G g un
   q=>{const[k,c]=nums(q);return red(k,k+c)} ],                   // kurabiye / toplam
 [ q=>{const[a,P,b]=nums(q);return P/a*b},                        // 3 kitap P TL, 5 kitap
   q=>{const[a,L,b]=nums(q);return L/a*b},                        // 4 dk L litre, 10 dk
   q=>{const[e,b,E]=nums(q);return E/e*b},                        // en 4 boy 6, yeni en E
   q=>{const[x,y]=nums(q);return y/x},                            // x=4 iken y
   q=>{const[a,M,b]=nums(q);return M/a*b} ],                      // 3 sn M metre, 8 sn
 [ q=>{const[m1,t,m2]=nums(q);return m1*t/m2},                    // 4 işlemci t dk, 6 işlemci
   q=>{const[one,S,cm]=nums(q);return cm*S/one/100},              // 1:S, 5 cm → metre
   q=>{const[m1,t,m2]=nums(q);return m1*t/m2},                    // 2 yazıcı t dk, 8 yazıcı
   q=>{const[v1,t,v2]=nums(q);return v1*t/v2},                    // v1 hızla t saat, v2 hız
   q=>{const[k1,s1,D,k2,s2]=nums(q);return D/(k1*s1)*k2*s2} ]     // 3 kişi 6 saat D dosya; 5 kişi 4 saat
];
const SOLVE_FINAL=[
  q=>{const[a,b,T]=nums(q);return T/(a+b)*a},
  q=>{const[c,P,d]=nums(q);return P/c*d},
  q=>{const[m1,t1,m2]=nums(q);return m1*t1/m2}
];

function common(b,label){
  const isRatio=typeof b.ans==='string';
  // doğru cevap ve yazım biçimleri
  ok(QM.check(String(b.ans),b).ok,`${label}: doğru cevap kabul edilmeli`);
  if(isRatio){
    const[a,c]=b.ans.split('/');
    ok(QM.check(`${a}:${c}`,b).ok,`${label}: iki nokta ile oran kabul edilmeli`);
    ok(QM.check(` ${a} / ${c} `,b).ok,`${label}: boşluklu oran kabul edilmeli`);
    const u=QM.check(`${a*2}/${c*2}`,b);ok(!u.ok&&u.msg,`${label}: sadeleşmemiş oran reddedilip açıklanmalı`);
    const r=QM.check(`${c}/${a}`,b);ok(!r.ok&&r.msg,`${label}: ters yazılmış oran reddedilip açıklanmalı`);
    const f=QM.check('abc',b);ok(f.fmt&&!/\d/.test(f.msg),`${label}: biçim mesajı örnek sayı içermemeli`);
    for(const t of[b.story,b.q,b.hints[0],b.hints[1],b.hints[2],b.viz])ok(!t.includes(b.ans)&&!t.includes(`${a}:${c}`),`${label}: metin cevabı (${b.ans}) açığa çıkarmamalı`);
  }else{
    ok(QM.check(`${b.ans} TL`,b).ok,`${label}: birimli cevap kabul edilmeli`);
    ok(QM.check(String(b.ans).replace('.',',')+',0',b).ok,`${label}: virgüllü ondalık kabul edilmeli`);
    ok(!QM.check(String(b.ans+1),b).ok,`${label}: yanlış cevap reddedilmeli`);
    const f=QM.check('1/2',b);ok(f.fmt&&!/\d/.test(f.msg),`${label}: oran yazılınca biçim mesajı örnek sayı içermemeli`);
    const g=QM.check('yirmi',b);ok(g.fmt&&!/\d/.test(g.msg),`${label}: harf yazılınca biçim mesajı örnek sayı içermemeli`);
    for(const h of b.hints)ok(!new RegExp(`=\\s*${b.ans}(?![\\d.,])`).test(h),`${label}: ipucu sonucu (= ${b.ans}) vermemeli`);
    const cells=[...b.viz.matchAll(/<(?:td|b)[^>]*>\s*([^<]*?)\s*</g)].map(m=>m[1]);
    ok(!cells.some(c=>nums(c).length===1&&nums(c)[0]===b.ans),`${label}: görsel cevabı hücrede göstermemeli`);
  }
  // tuzaklar (tipik hatalar)
  for(const[x,msg]of b.traps){ok(x!==b.ans,`${label}: tuzak değeri cevaba eşit olmamalı`);const r=QM.check(String(x),b);ok(!r.ok&&r.msg===msg,`${label}: tuzak ${x} kendi mesajını vermeli`)}
  for(const[x,msg]of b.rtraps){const r=QM.check(x,b);ok(!r.ok&&r.msg===msg,`${label}: oran tuzağı ${x} kendi mesajını vermeli`)}
  // içerik
  ok(b.hints.length===3&&b.hints.every(h=>h.length>15),`${label}: üç kademeli ipucu olmalı`);
  ok(b.story.length>20&&b.q.length>20&&b.expl.length>5&&b.clue.length>5,`${label}: hikâye, soru, çözüm ve geri bildirim dolu olmalı`);
  ok(b.topic in TOPICS,`${label}: konu etiketi geçerli olmalı`);
  ok(!/undefined|NaN/.test(b.story+b.q+b.hints.join('')+b.expl+b.viz),`${label}: metinlerde undefined/NaN olmamalı`);
}

// 1) Üç oda × beş görev × n = 2,3,4
ok(ROOMS.length===3,'üç bölüm olmalı');
ROOMS.forEach((R,r)=>{
  ok(R.tasks.length===5&&R.items.length===5,`${R.short}: beş görev ve beş eşya olmalı`);
  R.tasks.forEach((t,i)=>{for(const n of[2,3,4]){
    const b=QM.room(r,i,n),label=`${R.short} ${i+1} (n=${n})`,exp=SOLVE[r][i](b.q);
    ok(typeof b.ans==='number'?Math.abs(exp-b.ans)<1e-9:exp===b.ans,`${label}: bağımsız çözüm ${exp}, oyunun cevabı ${b.ans}`);
    ok(typeof b.ans==='string'||Number.isInteger(b.ans),`${label}: cevap tam sayı olmalı`);
    common(b,label);
  }});
});

// 2) Final bulmacası: üretilebilen bütün değer bileşimleri
ok(FINAL.length===3,'final üç aşamalı olmalı');
let finalCombos=0;
FINAL.forEach((st,i)=>{for(const v of st.all()){
  finalCombos++;const b=QM.final(i,v),label=`Final ${i+1} (${v.join(',')})`,exp=SOLVE_FINAL[i](b.q);
  ok(Math.abs(exp-b.ans)<1e-9&&Number.isInteger(b.ans)&&b.ans>0,`${label}: bağımsız çözüm ${exp}, oyunun cevabı ${b.ans}`);
  common(b,label);
}});
ok(FINAL.map(s=>s.topic).join()==='oran,dogru,ters','final aşamaları oran, doğru orantı ve ters orantıyı sırayla kapsamalı');

// 3) Rastgele üretim aralıkları
for(let k=0;k<300;k++){
  const R=QM.newRoom();
  ok(R.ns.length===5&&R.ns.every(n=>n>=2&&n<=4)&&R.code.length===5&&R.code.every(d=>Number.isInteger(d)&&d>=0&&d<=9),'newRoom: değerler aralık dışında');
  const F=QM.newFinal();
  F.v.forEach((v,i)=>ok(FINAL[i].all().some(a=>a.join()===v.join()),`newFinal: aşama ${i+1} değeri (${v}) all() listesinde olmalı`));
}

// 4) Konu dağılımı (rapordaki konu bazlı performans için)
const dist={};ROOMS.forEach(R=>R.tasks.forEach(t=>dist[t.topic]=(dist[t.topic]||0)+1));
ok(dist.oran===5&&dist.dogru===5&&dist.ters===3&&dist.olcek===1&&dist.cok===1,`konu dağılımı beklenenden farklı: ${JSON.stringify(dist)}`);

console.log(`Temel görev: 15 görev × 3 değer = 45 soru · Final: ${finalCombos} değer bileşimi`);
console.log(`Denetim: ${pass} başarılı, ${fail} başarısız`);
if(fail){console.log(fails.slice(0,25).join('\n'));process.exit(1)}
