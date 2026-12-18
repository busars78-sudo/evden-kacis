/* Evden Kaçış V3 – hikâye verisi ve kayıt sistemi testleri
   Çalıştırma:  node tests/story.test.js
   Tarayıcı gerektirmez: veri dosyalarını Node içinde yükler ve tutarlılığını denetler. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..');
const mem={};
const ctx=vm.createContext({console,localStorage:{getItem:k=>k in mem?mem[k]:null,setItem:(k,v)=>{mem[k]=String(v)},removeItem:k=>{delete mem[k]}}});
for(const f of['art.js','tasks.js','story.js','art-story.js','managers.js'])vm.runInContext(fs.readFileSync(path.join(root,'js',f),'utf8'),ctx,{filename:f});
const g=n=>vm.runInContext(n,ctx);
const {SCENES,SCENE_ORDER,CAST,LOG,DOCS,ITEMS,HIDDEN,ACHIEVEMENTS,MATH_NOTES,STORY_ART,ITEM_ART,HIDDEN_ART,PORTRAIT,ROOMS,FINAL,SYM,ORAN_SPOT,ENDINGS,OUTCOMES}=
  g('({SCENES,SCENE_ORDER,CAST,LOG,DOCS,ITEMS,HIDDEN,ACHIEVEMENTS,MATH_NOTES,STORY_ART,ITEM_ART,HIDDEN_ART,PORTRAIT,ROOMS,FINAL,SYM,ORAN_SPOT,ENDINGS,OUTCOMES})');
const gameSrc=fs.readFileSync(path.join(root,'js','game.js'),'utf8');
const ACTIONS=[...gameSrc.slice(gameSrc.indexOf('const ACTIONS={'),gameSrc.indexOf('function markEnding')).matchAll(/async (\w+)\(/g)].map(m=>m[1]);

let pass=0,fail=0;const fails=[];
const ok=(c,m)=>{if(c)pass++;else{fail++;fails.push(m)}};
const C={name:'Deniz'};
const KEYS=['who','text','note','art','tap','prompt','choice','give','doc','log','sfx','amb','music','do','letter','title','sub','end','ask'];

// 1) Sahneler: her adım geçerli, başvurduğu her şey tanımlı
const given=new Set(),logged=[],docsOpened=new Set();
function checkSteps(id,steps,state){
  for(const st of steps){
    for(const k of Object.keys(st))ok(KEYS.includes(k),`${id}: bilinmeyen adım alanı "${k}"`);
    if(st.who){ok(st.who in CAST,`${id}: konuşan "${st.who}" tanımlı değil`);ok(st.who==='nar'||st.who==='player'||st.who in PORTRAIT,`${id}: ${st.who} için portre yok`);
      const t=typeof st.text==='function'?st.text(C):st.text;ok(typeof t==='string'&&t.length>3&&!/undefined|NaN/.test(t),`${id}: konuşma metni geçersiz`);ok(t.length<=190,`${id}: konuşma çok uzun (${t.length} karakter)`)}
    if(st.art){ok(typeof STORY_ART[st.art]==='function',`${id}: görsel "${st.art}" tanımlı değil`);if(STORY_ART[st.art])state.art=STORY_ART[st.art](C)}
    if(st.tap){ok(!!st.prompt,`${id}: dokunma adımında yönlendirme metni yok`);ok((state.art||'').includes(`data-hit="${st.tap}"`),`${id}: "${st.tap}" dokunma hedefi o anki görselde yok`)}
    if(st.give)st.give.forEach(i=>{ok(i in ITEMS&&i in ITEM_ART,`${id}: nesne "${i}" tanımlı değil`);given.add(i)});
    if(st.doc){ok(st.doc in DOCS,`${id}: belge "${st.doc}" tanımlı değil`);docsOpened.add(st.doc)}
    if(st.log){ok(st.log in LOG,`${id}: günlük kaydı "${st.log}" tanımlı değil`);logged.push(st.log)}
    if(st.do)ok(ACTIONS.includes(st.do),`${id}: eylem "${st.do}" js/game.js içinde yok`);
    if(st.letter)ok(st.letter in DOCS&&(state.art||'').includes('letterBody'),`${id}: mektup adımı için görsel hazır değil`);
    if(st.choice){ok(st.choice.length>=2,`${id}: seçenek sayısı yetersiz`);st.choice.forEach(c=>{ok(c.label&&c.label.length>3,`${id}: seçenek etiketi boş`);if(c.steps)checkSteps(id,c.steps,state)})}
    if(st.end){ok(st.end.length>=1&&st.end.every(e=>e.label&&e.id),`${id}: sahne sonu düğmeleri eksik`);ok(st.end.filter(e=>e.primary).length<=1,`${id}: birden fazla birincil düğme`)}
    if(st.title)ok(st.title.length>5&&st.sub,`${id}: son kartı eksik`);
  }
}
for(const id in SCENES){
  const sc=SCENES[id];ok(['cine','box'].includes(sc.mode),`${id}: mod geçersiz`);
  checkSteps(id,sc.steps,{art:''});
  ok(sc.steps.filter(s=>s.log).length===1&&sc.steps.find(s=>s.log).log===id,`${id}: kendi günlük kaydını tam bir kez yazmalı`);
}
ok(logged.length===new Set(logged).size,'günlük kayıtları yinelenmemeli');
ok(Object.keys(LOG).every(k=>logged.includes(k)),'her günlük kaydı bir sahnede yazılmalı');
ok(Object.keys(DOCS).every(k=>docsOpened.has(k)),'her belge bir sahnede açılmalı');

// 2) Sahne sırası: yanlış sırada açılmayı önleyen yapı
ok(SCENE_ORDER.every(id=>id in SCENES),'SCENE_ORDER içindeki her sahne tanımlı olmalı');
ok(SCENE_ORDER.join()==='intro-1,intro-2,intro-3,ch1-intro,ch1-end,ch2-intro,ch2-end,ch3-intro,ch3-end,door','sahne sırası beklenenden farklı');
ok(Object.keys(SCENES).filter(id=>!SCENE_ORDER.includes(id)).sort().join()==='end-a,end-b','sıra dışındaki sahneler yalnızca iki son olmalı');
ok(SCENES['intro-2'].steps.find(s=>s.end).end.map(e=>e.id).join()==='again,go','mektup sahnesi: tekrar oku ve eve git');
ok(SCENES.door.steps.find(s=>s.end).ask===true&&SCENES.door.steps.find(s=>s.end).end.map(e=>e.id).join()==='A,B','kapı sahnesi iki sonu da sunmalı ve geçilememeli');
ok(SCENES['end-a'].steps.find(s=>s.end).ask===true&&SCENES['end-a'].steps.find(s=>s.end).end.some(e=>e.id==='back'),'A sonundan karar anına dönülebilmeli');
ok(SCENES['end-a'].steps.some(s=>s.do==='endA')&&SCENES['end-b'].steps.some(s=>s.do==='endB'),'sonlar kendilerini kaydetmeli');
for(const n of[1,2,3]){ok(SCENES[`ch${n}-intro`].mode==='box'&&SCENES[`ch${n}-end`].mode==='box',`bölüm ${n} sahneleri oda içinde oynamalı`);
  ok(SCENES[`ch${n}-end`].steps.some(s=>s.give&&s.give.includes('key'+n)),`bölüm ${n} sonu ${n}. anahtarı vermeli`)}
// oyuncu adı hikâyede kullanılıyor mu
const usesName=id=>SCENES[id].steps.some(s=>typeof s.text==='function'&&s.text(C).includes('Deniz'));
ok(usesName('intro-3')&&usesName('door')&&usesName('end-b'),'oyuncu adı açılışta, kapıda ve finalde kullanılmalı');
ok(DOCS.letter.x(C)[0]==='Sevgili Deniz,','mektup oyuncu adıyla başlamalı');
ok(STORY_ART.envelope({name:'<b>x'}).includes('&lt;b&gt;x'),'zarftaki ad HTML olarak işlenmemeli');

// 3) Envanter: 11 nesnenin hepsi elde edilebilir
const need=['letter','rustykey','recipe','photo','key1','recording','card','key2','map','research','key3'];
ok(Object.keys(ITEMS).sort().join()===need.slice().sort().join(),'envanter nesneleri listesi beklenenden farklı');
for(const i of need){const inCode=new RegExp(`InventoryManager\\.add\\('${i}'\\)`).test(gameSrc);ok(given.has(i)||inCode,`nesne "${i}" hiçbir yerde verilmiyor`);
  ok(ITEMS[i].name&&ITEMS[i].desc&&ITEMS[i].where,`nesne "${i}" için ad, açıklama ve bulunduğu yer olmalı`)}
ok(/S\.level===0&&all\)InventoryManager\.add\('recipe'\)/.test(gameSrc),'gizli tarif mutfak tamamlanınca verilmeli');
ok(/S\.level===2&&i===1\)InventoryManager\.add\('map'\)/.test(gameSrc),'gizli harita, harita görevi çözülünce verilmeli');

// 4) Gizli nesneler: her odada iki tane, sahnenin içinde, görev eşyalarıyla çakışmıyor
ok(HIDDEN.length===6&&[0,1,2].every(r=>HIDDEN.filter(h=>h.room===r).length===2),'her odada iki gizli nesne olmalı');
const hit=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
for(const h of HIDDEN){
  ok(h.id in HIDDEN_ART&&h.name&&h.text.length>30,`${h.id}: çizim, ad ve hikâye metni olmalı`);
  ok(h.x>=0&&h.y>=60&&h.x+h.w<=1200&&h.y+h.h<=700,`${h.id}: sahne dışında`);
  for(const it of ROOMS[h.room].items)ok(!hit(h,{x:it.x,y:it.y,w:SYM[it.k][0],h:SYM[it.k][1]}),`${h.id}: "${it.name}" eşyasıyla çakışıyor`);
  ok(!hit(h,ORAN_SPOT),`${h.id}: sensörle çakışıyor`);
}
ROOMS.forEach(R=>R.items.forEach(it=>{ok(it.k in SYM,`${R.short}: "${it.k}" çizimi yok`);ok(!hit({x:it.x,y:it.y,w:SYM[it.k][0],h:SYM[it.k][1]},ORAN_SPOT),`${R.short}: ${it.name} sensörle çakışıyor`)}));

// 5) Başarımlar ve öğrenme çıktıları
ok(ACHIEVEMENTS.length===10&&new Set(ACHIEVEMENTS.map(a=>a.id)).size===10,'on farklı başarım olmalı');
ok(ACHIEVEMENTS.every(a=>a.name&&a.desc&&a.icon),'her başarımın adı, açıklaması ve simgesi olmalı');
ok(MATH_NOTES.length===8&&OUTCOMES.length===4&&ENDINGS.A&&ENDINGS.B,'matematik notları, öğrenme çıktıları ve sonlar tanımlı olmalı');

// 6) SaveManager: yeni kayıt, doğrulama ve V2 → V3 geçişi
const SM=g('SaveManager'),set=o=>{ctx.__s=o;vm.runInContext('S=__s',ctx)};
const f=SM.fresh('  Ada   Lovelace <script>  ');
ok(f.name==='Ada Lovelace scri'.slice(0,16)&&!/[<>]/.test(f.name),`ad temizlenmeli: "${f.name}"`);
ok(SM.fresh('').name==='Dedektif'&&SM.fresh('   ').name==='Dedektif','boş ad "Dedektif" olmalı');
ok(SM.valid(f)&&SM.valid(JSON.parse(JSON.stringify(f))),'yeni kayıt geçerli olmalı ve JSON gidiş-dönüşünden sağ çıkmalı');
ok(f.stage==='intro-1'&&f.R.length===3&&f.fin.v.length===3&&f.score===0,'yeni kayıt açılış sahnesinden başlamalı');
ok(!SM.valid(null)&&!SM.valid({})&&!SM.valid({...f,stage:'x'})&&!SM.valid({...f,R:[]})&&!SM.valid({...f,v:2}),'bozuk kayıtlar reddedilmeli');
const v2=(phase,level)=>({v:2,phase,level,score:55,keys:1,hints:2,first:4,ns:[2,3,4,2,3],solved:[true,true,false,false,false],att:[1,2,0,0,0],code:[3,0,8,1,6],hintSeen:[false,true,false,false,false]});
for(const lv of[0,1,2])for(const ph of['play','cleared','door','done']){
  const o=SM.fromV2(v2(ph,lv)),over=ph==='door'||ph==='done',label=`V2 ${ph}/${lv}`;
  ok(o&&SM.valid(o),`${label}: taşınan kayıt geçerli olmalı`);if(!o)continue;
  ok(o.score===55&&o.keys===1&&o.hints===2&&o.first===4&&o.legacy===true,`${label}: puan, anahtar, ipucu ve ilk deneme korunmalı`);
  ok(o.stage===(over?'door':'room')&&o.sub===(over?'keys':ph==='cleared'?'cleared':'play'),`${label}: aşama doğru eşlenmeli`);
  if(!over){ok(o.level===lv&&o.R[lv].solved.join()==='true,true,false,false,false'&&o.R[lv].code.join('')==='30816'&&o.R[lv].att.join()==='1,2,0,0,0'&&o.R[lv].hint.join()==='0,1,0,0,0',`${label}: oda durumu korunmalı`);
    for(let r=0;r<lv;r++)ok(o.R[r].solved.every(Boolean),`${label}: önceki odalar tamamlanmış sayılmalı`)}
  else ok(o.R.every(r=>r.solved.every(Boolean)),`${label}: bütün odalar tamamlanmış sayılmalı`);
  ok(o.inv.includes('letter')&&o.seen.includes('intro-3')&&o.docs.includes('letter'),`${label}: açılış kazanımları eklenmeli`);
}
ok(SM.fromV2({phase:'play',level:5})===null&&SM.fromV2(null)===null&&SM.fromV2({phase:'x',level:0,ns:[1,2,3,4,5],solved:[],att:[],code:[]})===null,'bozuk V2 kayıtları reddedilmeli');
mem['evden-kacis-v2']=JSON.stringify(v2('play',1));delete mem['evden-kacis-v3'];
const loaded=SM.load();ok(loaded&&loaded.level===1&&!!mem['evden-kacis-v3']&&!!mem['evden-kacis-v2'],'load(): V2 kaydı V3 olarak yazılmalı, eski kayıt silinmemeli');
ok(!SM.inProgress(null)&&SM.inProgress(f)&&SM.inProgress({...f,stage:'room'})&&SM.inProgress({...f,stage:'end-a'}),'yarım oyun: başlanmış ve bitmemiş kayıt');
ok(!SM.inProgress({...f,stage:'report'}),'bitmiş oyun yarım sayılmamalı');
ok(loaded&&!SM.inProgress(loaded)&&SM.inProgress({...loaded,playMs:12000}),'eski sürüm kaydı, devam edilene kadar yarım sayılmamalı');

// 7) ProgressManager ve AchievementManager
const PM=g('ProgressManager'),AM=g('AchievementManager');
const s=SM.fresh('Test');set(s);
ok(PM.solvedCount()===0&&PM.mathNotes().length===0&&PM.clues().length===0,'başlangıçta ilerleme sıfır olmalı');
s.R[0].solved=[true,true,true,true,true];s.R[0].att=[1,2,1,1,3];s.R[0].hint=[0,1,0,0,2];s.score=40;s.first=3;s.hints=3;
const T=PM.topicStats();
ok(T.oran.solved===5&&T.oran.att===8&&T.oran.pct===63&&T.oran.hints===3&&T.dogru.pct===null,'konu istatistiği: 5 doğru / 8 deneme = %63');
ok(PM.wrong()===3&&PM.roomDone(0)&&!PM.roomDone(1)&&PM.mathNotes().map(n=>n.id).join()==='oran,sade,parca','yanlış sayısı ve matematik notları');
AM.data.got={};AM.data.ends={};AM.check();
ok(AM.has('ilk-adim')&&AM.has('oran-ustasi')&&!AM.has('goruntu-uzmani')&&!AM.has('kusursuz')&&!AM.has('ipucusuz'),'başarımlar: ilk adım ve oran ustası');
const p=SM.fresh('Usta');p.R.forEach(r=>{r.solved=r.solved.map(()=>true);r.att=r.att.map(()=>1)});p.score=150;p.first=15;p.hidden=HIDDEN.map(h=>h.id);set(p);
AM.data.got={};AM.data.ends={};AM.check();
ok(['goruntu-uzmani','sistem-uzmani','keskin-goz','kusursuz'].every(a=>AM.has(a))&&!AM.has('ipucusuz')&&!AM.has('usta-dedektif'),'hatasız oyun: kusursuz çözüm; son görülmeden ipucusuz verilmemeli');
p.ends=['B'];AM.ending('B');AM.check();ok(AM.has('ipucusuz')&&AM.has('usta-dedektif')&&!AM.has('ozgurluk')&&!AM.has('gizem-avcisi'),'B sonu: ipucusuz ve usta dedektif');
p.ends=['B','A'];AM.ending('A');AM.check();ok(AM.has('ozgurluk')&&AM.has('gizem-avcisi')&&AM.count()===10,'iki son: on başarımın tamamı');
const before=AM.count();set(SM.fresh('Yeni'));AM.check();ok(AM.count()===before&&!!mem['evden-kacis-basarim'],'yeni oyun başarımları silmemeli');
ok(PM.mathNotes().length===0,'yeni oyunda matematik notları kapalı olmalı');
set(p);ok(PM.mathNotes().length===8&&PM.clues().length===15+6,'bütün görevler çözülünce 8 not ve 21 ipucu açılmalı');
ok(PM.time(153016)==='2:33'&&PM.time(5000)==='0:05','süre biçimi');

console.log(`Sahne: ${Object.keys(SCENES).length} · Nesne: ${need.length} · Gizli nesne: ${HIDDEN.length} · Başarım: ${ACHIEVEMENTS.length}`);
console.log(`Denetim: ${pass} başarılı, ${fail} başarısız`);
if(fail){console.log(fails.slice(0,30).join('\n'));process.exit(1)}
