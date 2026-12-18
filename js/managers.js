/* Evden Kaçış V3 – durum yöneticileri
   SaveManager · AchievementManager · InventoryManager · ProgressManager
   Oyun durumu tek bir nesnede (S) tutulur ve her değişiklikte localStorage'a yazılır. */

const KEY3='evden-kacis-v3',KEY2='evden-kacis-v2',KEY1='evden-kacis-v1',SKEY='evden-kacis-ayar',AKEY='evden-kacis-basarim';
const store={
  get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
  del(k){try{localStorage.removeItem(k)}catch(e){}}
};

/* Oyun durumu (kayıt sürümü 3)
   stage: intro-1 | intro-2 | intro-3 | room | door | final | end-a | end-b | report
   sub:   odada intro | play | cleared · kapıda keys | choice */
let S=null;
const STAGES=['intro-1','intro-2','intro-3','room','door','final','end-a','end-b','report'];

const SaveManager={
  cleanName(n){const s=String(n||'').replace(/[<>&"'`]/g,'').replace(/\s+/g,' ').trim().slice(0,16);return s||'Dedektif'},
  fresh(name){
    return{v:3,name:SaveManager.cleanName(name),stage:'intro-1',level:0,sub:'intro',
      R:[0,1,2].map(()=>QuestionManager.newRoom()),fin:QuestionManager.newFinal(),
      score:0,finScore:0,keys:0,hints:0,first:0,inv:[],seen:[],docs:[],hidden:[],flags:{tv:false,pc:false},
      ends:[],playMs:0,legacy:false,scene:null};
  },
  valid(d){
    const arr=(a,n)=>Array.isArray(a)&&a.length===n;
    return !!d&&d.v===3&&typeof d.name==='string'&&STAGES.includes(d.stage)&&Number.isInteger(d.level)&&d.level>=0&&d.level<3
      &&arr(d.R,3)&&d.R.every(r=>r&&arr(r.ns,5)&&arr(r.solved,5)&&arr(r.att,5)&&arr(r.hint,5)&&arr(r.code,5))
      &&d.fin&&arr(d.fin.v,3)&&arr(d.fin.solved,3)&&arr(d.fin.att,3)&&arr(d.fin.hint,3)
      &&Array.isArray(d.inv)&&Array.isArray(d.seen)&&Array.isArray(d.docs)&&Array.isArray(d.hidden)&&Array.isArray(d.ends)&&d.flags&&typeof d.flags==='object';
  },
  /* V1/V2 kaydını V3 yapısına taşır. Eski kayıtlarda önceki odaların deneme ayrıntısı tutulmadığı için
     o odalar "legacy" sayılır ve konu bazlı istatistiklere katılmaz. */
  fromV2(d){
    const arr=a=>Array.isArray(a)&&a.length===5;
    if(!d||typeof d!=='object'||!Number.isInteger(d.level)||d.level<0||d.level>2||!arr(d.ns)||!arr(d.solved)||!arr(d.att)||!arr(d.code))return null;
    const ph=d.phase==='intro'?'play':d.phase;
    if(!['play','cleared','door','done'].includes(ph))return null;
    const o=SaveManager.fresh('Dedektif'),L=d.level,over=ph==='door'||ph==='done';
    o.legacy=true;o.level=L;o.score=+d.score||0;o.keys=Math.min(3,+d.keys||0);o.hints=+d.hints||0;o.first=+d.first||0;
    for(let r=0;r<3;r++)if(r<L||over)o.R[r].solved=Array(5).fill(true);
    if(!over){const hs=arr(d.hintSeen)?d.hintSeen:[];o.R[L]={ns:d.ns.map(n=>[2,3,4].includes(n)?n:2),solved:d.solved.map(Boolean),att:d.att.map(a=>Math.max(0,+a||0)),hint:hs.map(h=>h?1:0).concat([0,0,0,0,0]).slice(0,5),code:d.code.map(c=>Math.min(9,Math.max(0,+c||0)))}}
    o.stage=over?'door':'room';o.sub=over?'keys':ph==='cleared'?'cleared':'play';
    const ch=over?3:L;
    o.seen=['intro-1','intro-2','intro-3','ch1-intro'].concat(ch>=1?['ch1-end','ch2-intro']:[],ch>=2?['ch2-end','ch3-intro']:[],ch>=3?['ch3-end']:[]);
    o.docs=['letter','note-kitchen'].concat(ch>=1?['photo-back','note-secret']:[],ch>=2?['tv-message','research']:[]);
    o.inv=['letter','rustykey'].concat(ch>=1?['recipe','key1','photo']:[],ch>=2?['key2','recording','card','research']:[],ch>=3?['map','key3']:[]);
    o.flags={tv:ch===1,pc:ch>=2};
    if(ch===2&&o.R[2].solved[1])o.inv.push('map');
    return SaveManager.valid(o)?o:null;
  },
  /* Yarım kalmış oyun: bu sürümde başlanmış ve raporla bitmemiş kayıt. Bitmiş oyun ile eski sürümden taşınıp
     henüz devam edilmemiş kayıt yarım sayılmaz; ana menüde "Yeni Macera" öne geçer. */
  inProgress(d){return !!d&&d.stage!=='report'&&!(d.legacy&&!d.playMs)},
  load(){
    const d=store.get(KEY3);if(SaveManager.valid(d))return d;
    for(const k of[KEY2,KEY1]){const o=SaveManager.fromV2(store.get(k));if(o){store.set(KEY3,o);return o}}
    return null;
  },
  save(){if(S)store.set(KEY3,S)}
};

/* Ayarlar (eski "sound" ayarı müzik + efekt olarak taşınır) */
const settings=Object.assign({sfx:false,music:false,vol:.7,tts:false,reduce:null},(()=>{const o=store.get(SKEY)||{};if('sound'in o){o.sfx=o.music=!!o.sound;delete o.sound}return o})());
const saveSettings=()=>store.set(SKEY,settings);
const reduced=()=>settings.reduce===true||(settings.reduce!==false&&typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);

/* İlerleme ve istatistikler */
const ProgressManager={
  solvedIn:r=>S.R[r].solved.filter(Boolean).length,
  solvedCount:()=>S.R.reduce((n,r)=>n+r.solved.filter(Boolean).length,0),
  roomDone:r=>S.R[r].solved.every(Boolean),
  finalDone:()=>S.fin.solved.every(Boolean),
  wrong:()=>S.R.reduce((n,r)=>n+r.att.reduce((m,a,i)=>m+Math.max(0,a-(r.solved[i]?1:0)),0),0),
  /* Konu bazlı performans: doğruluk = çözülen görev / toplam deneme. Eski kayıttan aktarılan (denemesi bilinmeyen) görevler sayılmaz. */
  topicStats(){
    const out={};for(const k in TOPICS)out[k]={name:TOPICS[k],total:0,solved:0,att:0,first:0,hints:0};
    ROOMS.forEach((R,r)=>R.tasks.forEach((t,i)=>{const st=S.R[r],o=out[t.topic];o.total++;
      if(st.solved[i]&&st.att[i]===0)return;
      if(st.solved[i]){o.solved++;if(st.att[i]===1)o.first++}
      o.att+=st.att[i];o.hints+=st.hint[i]}));
    for(const k in out){const o=out[k];o.pct=o.att?Math.round(100*o.solved/o.att):null}
    return out;
  },
  finalStats(){const f=S.fin,att=f.att.reduce((a,b)=>a+b,0),solved=f.solved.filter(Boolean).length;
    return{played:att>0,solved,att,first:f.solved.filter((s,i)=>s&&f.att[i]===1).length,hints:f.hint.reduce((a,b)=>a+b,0),pct:att?Math.round(100*solved/att):null}},
  /* Günlük → Mevcut Görev */
  objective(){
    if(S.stage.startsWith('intro'))return{t:'Profesörün çağrısı',x:['Mektubu oku ve profesörün evine git.']};
    if(S.stage==='room'){
      if(S.sub==='cleared')return{t:ROOMS[S.level].chapter,x:['Kasadan çıkanları incele ve sonraki odaya geç.']};
      return[{t:'Bölüm 1 · Profesörün Gizemli Tarifi',x:['Mutfaktaki beş kilidi aç ve gizli formülü tamamla.','Kasayı açıp birinci güvenlik anahtarını al.']},
        {t:'Bölüm 2 · Fotoğraftaki Gizem',x:['Beş veri parçasını bularak güvenlik kaydını onar.','Fotoğraftaki siluetin sırrını çöz ve ikinci anahtarı al.']},
        {t:'Bölüm 3 · Proje ORAN',x:['Profesörün nerede olduğunu belirle.','Güvenlik sistemini devre dışı bırak.','Üçüncü anahtarı bul.','Profesörü kurtar.']}][S.level];
    }
    if(S.stage==='door')return{t:'Çıkış kapısı',x:S.sub==='keys'?['Üç güvenlik anahtarını kapıdaki kilitlere tak.']:['Kararını ver: evden kaç ya da profesörü kurtar.']};
    if(S.stage==='final')return{t:'Gizli laboratuvar',x:['Enerji panelindeki üç aşamalı bulmacayı çöz.','Son kodu oluştur ve güvenlik sistemini kapat.']};
    return{t:'Macera tamamlandı',x:[S.ends.length<2?'Diğer sonu keşfetmek için karar anına dönebilirsin.':'İki sonu da keşfettin!']};
  },
  /* Günlük → Matematik Notları: ilgili görev çözüldükçe açılır. */
  mathNotes(){
    const s=(r,i)=>S.R[r].solved[i],any=r=>S.R[r].solved.some(Boolean);
    const open={oran:any(0),sade:s(0,0)||s(0,1),parca:s(0,4),dogru:any(1),sabit:s(1,3),ters:s(2,0)||s(2,2)||s(2,3),olcek:s(2,1),cok:s(2,4)};
    return MATH_NOTES.filter(n=>open[n.id]);
  },
  /* Günlük → Keşfedilen İpuçları */
  clues(){
    const out=[];
    ROOMS.forEach((R,r)=>R.tasks.forEach((t,i)=>{if(S.R[r].solved[i])out.push({t:`${R.short} · ${t.title}`,x:t.clue})}));
    FINAL.forEach((t,i)=>{if(S.fin.solved[i])out.push({t:`Laboratuvar · ${t.title}`,x:t.clue})});
    HIDDEN.forEach(h=>{if(S.hidden.includes(h.id))out.push({t:`Gizli nesne · ${h.name}`,x:h.text,secret:true})});
    return out;
  },
  time(ms){const m=Math.floor(ms/60000),s=Math.floor(ms%60000/1000);return `${m}:${String(s).padStart(2,'0')}`}
};

/* Envanter */
const InventoryManager={
  onAdd:null,
  has:id=>S.inv.includes(id),
  add(id,quiet){if(!ITEMS[id]||S.inv.includes(id))return false;S.inv.push(id);SaveManager.save();if(InventoryManager.onAdd)InventoryManager.onAdd(id,quiet);return true},
  list:()=>S.inv.map(id=>({id,...ITEMS[id]}))
};

/* Başarımlar: oyun kaydından ayrı saklanır; yeni oyun başlatmak silmez. */
const AchievementManager={
  onGrant:null,
  data:(()=>{const d=store.get(AKEY);return{got:(d&&d.got)||{},ends:(d&&d.ends)||{}}})(),
  has(id){return!!this.data.got[id]},
  count(){return ACHIEVEMENTS.filter(a=>this.data.got[a.id]).length},
  grant(id){if(this.data.got[id])return false;this.data.got[id]=Date.now();store.set(AKEY,this.data);if(this.onGrant)this.onGrant(ACHIEVEMENTS.find(a=>a.id===id));return true},
  ending(e){this.data.ends[e]=true;store.set(AKEY,this.data)},
  /* Durumdan türetilebilen bütün başarımları denetler. */
  check(){
    if(!S)return;
    if(ProgressManager.solvedCount()>0)this.grant('ilk-adim');
    if(ProgressManager.roomDone(0))this.grant('oran-ustasi');
    if(ProgressManager.roomDone(1))this.grant('goruntu-uzmani');
    if(ProgressManager.roomDone(2))this.grant('sistem-uzmani');
    if(S.hidden.length>=HIDDEN.length)this.grant('keskin-goz');
    if(!S.legacy&&ProgressManager.solvedCount()===15&&S.first===15)this.grant('kusursuz');
    if(!S.legacy&&S.ends.length&&S.hints===0)this.grant('ipucusuz');
    if(this.data.ends.A)this.grant('ozgurluk');
    if(this.data.ends.B)this.grant('usta-dedektif');
    if(this.data.ends.A&&this.data.ends.B)this.grant('gizem-avcisi');
  }
};
