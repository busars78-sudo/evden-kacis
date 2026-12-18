/* Evden Kaçış – oyun mantığı */
{
/* ---------- storage & settings ---------- */
const KEY='evden-kacis-v2',KEY1='evden-kacis-v1',SKEY='evden-kacis-ayar';
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const PHASES=['play','cleared','door','done'];
function migrate(d){
  if(!d||typeof d!=='object')return null;
  const o={v:2,phase:d.phase==='intro'?'play':d.phase,level:d.level,score:+d.score||0,keys:+d.keys||0,hints:+d.hints||0,first:+d.first||0,ns:d.ns,solved:d.solved,att:d.att,code:d.code,
    hintSeen:Array.isArray(d.hintSeen)&&d.hintSeen.length===5?d.hintSeen:Array(5).fill(false)};
  const arr=a=>Array.isArray(a)&&a.length===5;
  return Number.isInteger(o.level)&&o.level>=0&&o.level<3&&PHASES.includes(o.phase)&&arr(o.ns)&&arr(o.solved)&&arr(o.att)&&arr(o.code)?o:null;
}
function loadSave(){let d=migrate(store.get(KEY));if(!d){d=migrate(store.get(KEY1));if(d)store.set(KEY,d)}return d}
const save=()=>{if(S)store.set(KEY,S)};
const settings=Object.assign({sound:false,reduce:null},store.get(SKEY)||{});
const reduced=()=>settings.reduce===true||(settings.reduce!==false&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function applyMotion(){document.documentElement.dataset.motion=reduced()?'reduce':'full'}
const wait=ms=>new Promise(r=>setTimeout(r,reduced()?0:ms));

/* ---------- sound (synthesised, off by default) ---------- */
const Snd={ctx:null,play(kind){
  if(!settings.sound)return;
  try{
    this.ctx=this.ctx||new(window.AudioContext||window.webkitAudioContext)();const c=this.ctx;if(c.state==='suspended')c.resume();
    const seq={tap:[[660,.06]],ok:[[523,.1],[784,.16]],digit:[[880,.08],[1175,.14]],soft:[[392,.12],[349,.14]],safe:[[262,.12],[392,.1],[523,.2]],key:[[784,.08],[988,.08],[1319,.22]],door:[[262,.16],[330,.16],[392,.3]],win:[[523,.1],[659,.1],[784,.1],[1047,.4]]}[kind]||[];
    let t=c.currentTime+.01;
    for(const[f,d]of seq){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.14,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.03);t+=d*.8}
  }catch(e){}
}};

/* ---------- state ---------- */
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const roomState=()=>({ns:Array.from({length:5},()=>rnd(2,4)),solved:Array(5).fill(false),att:Array(5).fill(0),code:Array.from({length:5},()=>rnd(0,9)),hintSeen:Array(5).fill(false)});
const fresh=()=>({v:2,phase:'play',level:0,score:0,keys:0,hints:0,first:0,...roomState()});
let S=null,screen='menu',active=-1,flipIdx=-1,drawn='',busy=false,popKey=-1;
const Q=i=>ROOMS[S.level].make[i](S.ns[i]);
const doneCount=()=>S.phase==='door'||S.phase==='done'?15:S.level*5+S.solved.filter(Boolean).length;
const touch=matchMedia('(pointer:coarse)').matches;
const live=t=>{$('live').textContent='';setTimeout(()=>$('live').textContent=t,30)};
let toastT;function toast(t){document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);clearTimeout(toastT);toastT=setTimeout(()=>d.remove(),3400);live(t)}
const seen=e=>requestAnimationFrame(()=>e.scrollIntoView({block:'nearest',behavior:reduced()?'auto':'smooth'}));

/* ---------- screens ---------- */
function show(name){
  screen=name;$('menu').hidden=name!=='menu';$('game').hidden=name!=='game';$('result').hidden=name!=='result';
  window.scrollTo(0,0);
  if(name==='game')requestAnimationFrame(fit);
}
function showMenu(){
  const sv=loadSave(),has=sv&&sv.phase!=='done';
  $('contBtn').hidden=!has;
  $('contBtn').innerHTML=`${ic('play')}Kaldığın Yerden Devam Et`;
  $('newBtn').innerHTML=`${ic('key')}Maceraya Başla`;
  $('newBtn').className=has?'btn big soft':'btn big';
  document.documentElement.dataset.room='0';
  show('menu');
  (has?$('contBtn'):$('newBtn')).focus({preventScroll:true});
}
function newGame(){S=fresh();save();drawn='';show('game');renderAll(true);toast('Gizemli Mutfak’tasın. Numaralı eşyalara dokun!')}
function continueGame(){S=loadSave();if(!S)return newGame();drawn='';
  if(S.phase==='done')return showResult();
  show('game');renderAll(true);
  if(S.phase==='cleared')openCleared();else toast('Kaldığın yerden devam ediyorsun.');
}

/* ---------- rendering ---------- */
function renderAll(enter){
  save();
  document.documentElement.dataset.room=S.phase==='door'?'3':String(S.level);
  renderHUD();renderMap();renderScene(enter);renderHots();renderSide();fit();
}
function renderHUD(){
  const door=S.phase==='door',R=ROOMS[S.level];
  $('roomchip').innerHTML=door?`<span class="chip d3">${ic('door')}Çıkış kapısı</span>`:`<span class="chip">Oda ${S.level+1}/3</span><span class="chip dn">${R.short}</span><span class="chip d${S.level}">${R.diff}</span>`;
  $('hScore').innerHTML=`${ic('star')}<b>${S.score}</b><span class="sr">puan, en fazla 150</span><span aria-hidden="true">puan</span>`;
  $('hTasks').innerHTML=`${ic('check')}<b>${doneCount()}</b>/15<span class="sr">görev tamamlandı</span>`;
  $('hKeys').innerHTML=[0,1,2].map(i=>`<svg viewBox="0 0 60 30" class="${i<S.keys?'':'off'}${i===popKey?' pop':''}" aria-hidden="true"><use href="#k-gold"/></svg>`).join('');
  $('hKeys').setAttribute('aria-label',`${S.keys} / 3 anahtar`);popKey=-1;
}
function renderMap(){
  const st=i=>{
    if(i<3){if(S.phase==='door'||S.phase==='done'||i<S.level||(i===S.level&&S.phase==='cleared'))return'done';return i===S.level?'active':'locked'}
    return S.phase==='door'?'active':S.phase==='done'?'done':'locked';
  };
  $('path').innerHTML=NODES.map((n,i)=>{const s=st(i);return `${i?`<li class="link${s!=='locked'?' on':''}" aria-hidden="true"></li>`:''}<li class="node ${s}"${s==='active'?' aria-current="step"':''}><span class="ic">${MAPIC[i]}${s==='done'?`<span class="nb">${ic('check')}</span>`:s==='locked'?`<span class="nb">${ic('lock')}</span>`:''}</span><span>${n}<span class="sr">${s==='done'?', tamamlandı':s==='active'?', şu an buradasın':', kilitli'}</span></span></li>`}).join('');
  const d=doneCount();$('progTxt').textContent=`${d}/15 görev`;$('progFill').style.width=(d/15*100)+'%';$('progBar').setAttribute('aria-valuenow',d);
}
function renderScene(enter){
  const key=S.phase==='door'?'door':'r'+S.level;
  if(key!==drawn){
    drawn=key;wid=0;
    const svg=$('scene');
    let s=`<title id="sceneLbl">${S.phase==='door'?'Çıkış kapısı olan giriş holü':ROOMS[S.level].name}</title>`;
    if(S.phase==='door')s+=sDoor();
    else{const R=ROOMS[S.level];s+=R.draw();s+=R.items.map((it,i)=>{const z=SIZE(it.k);return `<g class="obj" id="ob${i}"><use href="#o-${it.k}" x="${it.x}" y="${it.y}" width="${z.w}" height="${z.h}"/></g>`}).join('')}
    svg.innerHTML=s;
    if(enter&&!reduced()){const st=$('stage');st.classList.remove('enter');void st.offsetWidth;st.classList.add('enter')}
  }
}
const pos=b=>`left:${b.x/12}%;top:${b.y/7}%;width:${b.w/12}%;height:${b.h/7}%`;
function renderHots(){
  if(S.phase==='door'){$('hots').innerHTML=`<button class="hot door" id="doorHot" style="${pos(DOORBOX)}" aria-label="Çıkış kapısını aç"><span class="mk"><span class="n">${ic('key')}</span><span class="nm">Kapıyı aç</span></span></button>`;return}
  const R=ROOMS[S.level];
  $('hots').innerHTML=R.items.map((it,i)=>{const d=S.solved[i],z=SIZE(it.k);
    return `<button class="hot${d?' done':''}" data-i="${i}" style="${pos({x:it.x,y:it.y,w:z.w,h:z.h})}" aria-label="${i+1}. görev: ${it.name}${d?`, çözüldü, şifre rakamı ${S.code[i]}`:', çözülmedi'}"><span class="mk"><span class="n">${d?ic('check'):i+1}</span><span class="nm">${it.name}</span>${d?`<span class="dg">${S.code[i]}</span>`:''}</span></button>`}).join('');
}
function renderSide(){
  if(S.phase==='door'){
    $('taskPanel').innerHTML=`<h2>Anahtarlar <small>3/3</small></h2><ul class="keylist">${ROOMS.map((r,i)=>`<li><svg class="k" viewBox="0 0 60 30" aria-hidden="true"><use href="#k-gold"/></svg>${ORD[i]} anahtar · ${r.short}${ic('check')}</li>`).join('')}</ul>`;
    $('vault').className='panel vault ready';
    $('vault').innerHTML=`<h2>Çıkış kapısı</h2><p>Üç anahtarı kilitlere tak ve kapıyı aç!</p><div class="vrow2"><svg class="safe" viewBox="0 0 40 40" aria-hidden="true">${MAPIC[3].replace(/<\/?svg[^>]*>/g,'')}</svg><button class="btn gold big" id="doorBtn">${ic('key')}Kapıyı aç</button></div>`;
    return;
  }
  const R=ROOMS[S.level],n=S.solved.filter(Boolean).length;
  $('taskPanel').innerHTML=`<h2>Görevler <small>${n}/5 · ${R.short}</small></h2><ol class="tasks">${R.items.map((it,i)=>{const d=S.solved[i];
    return `<li><button class="task${d?' done':''}" data-i="${i}" aria-label="${i+1}. görev: ${it.name}${d?`, çözüldü, şifre rakamı ${S.code[i]}`:', çözülmedi'}">${thumb(it.k,'th')}<span class="tn">${i+1}. ${it.name}<small>${d?'Çözüldü':'Görev'}</small></span>${d?`<span class="ok">${ic('check')}<b>${S.code[i]}</b></span>`:`<span class="go">Çöz</span>`}</button></li>`}).join('')}</ol>`;
  const ready=n===5&&S.phase==='play';
  $('vault').className='panel vault'+(ready?' ready':'');
  $('vault').innerHTML=`<h2>Şifre defteri <small>${n}/5 rakam</small></h2><div class="slots" role="group" aria-label="Şifre rakamları, eşya sırasıyla">${S.code.map((d,i)=>`<span class="slot${S.solved[i]?' on':''}${i===flipIdx?' flip':''}"><b aria-label="${i+1}. rakam ${S.solved[i]?d:'bilinmiyor'}">${S.solved[i]?d:'?'}</b><small>${i+1}</small></span>`).join('')}</div>
<div class="vrow2"><svg class="safe" viewBox="0 0 100 100" aria-hidden="true"><use href="#safe"/></svg><button class="btn ${ready?'gold':''}" id="safeBtn" ${ready?'':'disabled'}>${ic('lock')}Kasayı aç</button></div>
<p class="vmsg">${S.phase==='cleared'?'Kasa açıldı, anahtar sende!':ready?'Şifre tamamlandı! Kasayı açabilirsin.':`${n}/5 rakam bulundu. Eşyalardaki görevleri çöz.`}</p>`;
  flipIdx=-1;
}
function fit(){
  if(screen!=='game')return;
  const map=$('map'),mh=map.offsetParent?map.offsetHeight:0;
  document.documentElement.style.setProperty('--chrome',($('hud').offsetHeight+mh+52)+'px');
}

/* ---------- question card ---------- */
const qDlg=$('qDlg');
function check(raw,q){
  const ans=q[1],v=raw.toLocaleLowerCase('tr').replace(/,/g,'.').replace(/:/g,'/').replace(/[^0-9.\/-]/g,'');
  if(typeof ans==='number'){
    if(v.includes('/'))return{fmt:1,msg:'Bu soruda oran değil, tek bir sayı bekleniyor.'};
    if(v===''||isNaN(+v))return{fmt:1,msg:'Cevabını sayıyla yaz. TL, cm, saat gibi birimleri yazmana gerek yok.'};
    if(Math.abs(+v-ans)<1e-9)return{ok:1};
    const t=(q[4]||[]).find(([x])=>Math.abs(+v-x)<1e-9);
    return{msg:t?t[1]:''};
  }
  const m=v.match(/^(\d+)\/(\d+)$/);
  if(!m)return{fmt:1,msg:'Oranı iki sayıyla yaz: 2/3 ya da 2:3 gibi.'};
  const[a,b]=ans.split('/').map(Number),x=+m[1],y=+m[2];
  if(x===a&&y===b)return{ok:1};
  const t=(q[5]||[]).find(([r])=>{const[p,s]=r.split('/').map(Number);return y&&x*s===y*p});
  if(t)return{msg:t[1]};
  if(y&&x*b===y*a)return{msg:'Oran doğru ama en sade hâli değil. Pay ve paydayı ortak bölenlerine bölmeye devam et.'};
  if(x&&x*a===y*b)return{msg:'Sayılar doğru ama oranın hangi miktarla başladığını tekrar kontrol et.'};
  return{msg:''};
}
function fb(el,kind,title,body,extra=''){
  el.className='fb '+kind;
  el.innerHTML=`${ic(kind==='ok'?'check':kind==='hint'?'bulb':'think')}<div><h3>${title}</h3>${body.map(p=>`<p>${p}</p>`).join('')}${extra}</div>`;
  el.hidden=false;seen(el);
}
function setSel(i){document.querySelectorAll('.obj.sel,.hot.sel').forEach(e=>e.classList.remove('sel'));if(i>=0){$('ob'+i)?.classList.add('sel');document.querySelector(`.hot[data-i="${i}"]`)?.classList.add('sel')}}
function openTask(i){
  if(S.phase!=='play'&&S.phase!=='cleared')return;
  active=i;const R=ROOMS[S.level],it=R.items[i],q=Q(i),num=typeof q[1]==='number',d=S.solved[i];
  Snd.play('tap');
  $('qArt').innerHTML=thumb(it.k);
  $('qMeta').innerHTML=`<span class="chip">Görev ${i+1}/5</span><span class="chip dz">${R.diff}</span><span class="chip">${R.short}</span>`;
  $('qTitle').textContent=it.name;$('qText').textContent=q[0];
  $('qFig').innerHTML=R.viz[i](S.ns[i]);
  $('qLbl').textContent=num?'Cevabın (yalnızca sayı, birim gerekmez)':'Cevabın (oranı 2/3 ya da 2:3 biçiminde yaz)';
  const a=$('qAns');a.inputMode=num?'decimal':'text';a.value='';a.disabled=false;$('qCheck').disabled=false;
  $('qHint').hidden=true;$('qFb').hidden=true;$('qNext').hidden=true;$('qHintBtn').hidden=false;
  $('qHintBtn').innerHTML=`${ic('bulb')}İpucu`;$('qBack').innerHTML=`${ic('back')}Odaya dön`;
  if(S.hintSeen[i])showHint(false);
  if(d){a.value=String(q[1]);a.disabled=true;$('qCheck').disabled=true;$('qHintBtn').hidden=true;
    fb($('qFb'),'ok','Bu görevi çözdün',[`${q[3]}`],`<div class="reward"><span class="gd">Şifre rakamın <b>${S.code[i]}</b></span></div>`);showNext()}
  setSel(i);
  if(!qDlg.open)qDlg.showModal();
  qDlg.scrollTop=0;
  if(!d&&!touch)a.focus();else $('qTitle').focus({preventScroll:true});
}
function showHint(count=true){
  const q=Q(active),h=$('qHint');
  if(count&&!S.hintSeen[active]){S.hintSeen[active]=true;S.hints++;save()}
  h.className='fb hint';h.innerHTML=`${ic('bulb')}<div><h3>İpucu</h3><p>${q[2]}</p><p class="small">İpucu almak puanını düşürmez.</p></div>`;h.hidden=false;$('qHintBtn').hidden=true;
  if(count)seen(h);
}
function showNext(){
  const left=[1,2,3,4].map(k=>(active+k)%5).find(i=>!S.solved[i]),b=$('qNext');
  b.hidden=false;
  if(left==null){b.dataset.go='safe';b.innerHTML=`${ic('lock')}Kasaya git`}else{b.dataset.go=left;b.innerHTML=`Sıradaki görev${ic('arrow')}`}
}
$('qForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(active<0||S.solved[active]||S.phase!=='play')return;
  const q=Q(active),r=check($('qAns').value,q);
  if(r.fmt){Snd.play('soft');return fb($('qFb'),'bad','Yazım biçimini kontrol et',[r.msg])}
  S.att[active]++;
  if(r.ok){
    S.solved[active]=true;const p=S.att[active]===1?10:5;S.score+=p;if(p===10)S.first++;flipIdx=active;
    const R=ROOMS[S.level],all=S.solved.every(Boolean);
    $('qAns').disabled=true;$('qCheck').disabled=true;$('qHintBtn').hidden=true;
    fb($('qFb'),'ok',PRAISE[rnd(0,PRAISE.length-1)],[`${R.skills[active]}. ${q[3]}`,all?'<b>Şifre tamamlandı! Kasayı açabilirsin.</b>':'Şifre rakamını kazandın!'],`<div class="reward"><span class="pts">${ic('star')}+${p} puan</span><span class="gd">Şifre rakamın <b>${S.code[active]}</b></span></div>`);
    showNext();Snd.play('ok');setTimeout(()=>Snd.play('digit'),220);
    renderAll(false);setSel(active);
    live(`Doğru! ${active+1}. eşyanın şifre rakamı ${S.code[active]}.${all?' Şifre tamamlandı, kasayı açabilirsin.':''}`);
    $('qNext').focus({preventScroll:true});
  }else{
    Snd.play('soft');save();
    const tip=S.att[active]>=2&&!S.hintSeen[active]?' İstersen ipucuna bak, puanın azalmaz.':'';
    fb($('qFb'),'bad','Henüz doğru sonuca ulaşamadın',[(r.msg||'İşlemini adım adım kontrol et.')+tip,'Tekrar deneyebilirsin.']);
  }
});
function closeQ(refocus=true){
  if(qDlg.open)qDlg.close();
  setSel(-1);
  const b=document.querySelector(`#hots .hot[data-i="${active}"]`);
  if(refocus&&b&&screen==='game')b.focus({preventScroll:true});
}
$('qHintBtn').onclick=()=>showHint(true);
$('qBack').onclick=$('qX').onclick=()=>closeQ();
qDlg.addEventListener('cancel',e=>{e.preventDefault();closeQ()});
$('qNext').onclick=()=>{const g=$('qNext').dataset.go;if(g==='safe'){closeQ(false);openSafe()}else openTask(+g)};
$('qAns').addEventListener('focus',()=>{if(touch)setTimeout(()=>$('qAns').scrollIntoView({block:'center'}),320)});

/* ---------- safe ---------- */
const sDlg=$('sDlg');let pin='';
function renderPin(){
  $('sDisp').innerHTML=[0,1,2,3,4].map(i=>`<i class="${i===pin.length?'cur':''}">${pin[i]??''}</i>`).join('');
  $('sDial').style.transform=`rotate(${pin.length*72}deg)`;
  $('sLive').textContent=`${pin.length} rakam girildi`;
}
function openSafe(){
  if(S.phase!=='play'||!S.solved.every(Boolean))return;
  pin='';$('sArt').classList.remove('open');$('sMsg').hidden=true;
  $('sBook').innerHTML=`Şifre defterin:${S.code.map((d,i)=>`<span title="${i+1}. eşya">${d}</span>`).join('')}`;
  $('keypad').innerHTML=[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-k="${n}" aria-label="${n}">${n}</button>`).join('')+`<button type="button" class="kdel" data-k="del" aria-label="Son rakamı sil">${ic('del')}Sil</button><button type="button" data-k="0" aria-label="0">0</button><button type="button" class="kok" data-k="ok" aria-label="Şifreyi onayla">${ic('check')}Onay</button>`;
  renderPin();Snd.play('tap');
  if(!sDlg.open)sDlg.showModal();
  $('keypad').querySelector('button').focus({preventScroll:true});
}
function press(k){
  if(busy||!sDlg.open||S.phase!=='play')return;
  if(k==='del'){pin=pin.slice(0,-1)}
  else if(k==='ok'){return trySafe()}
  else if(/^\d$/.test(k)&&pin.length<5){pin+=k;Snd.play('tap')}
  $('sMsg').hidden=true;renderPin();
}
async function trySafe(){
  if(pin.length<5)return fb($('sMsg'),'bad','Şifre eksik',['Şifre beş rakamdan oluşuyor. Şifre defterine bak.']);
  if(pin!==S.code.join('')){Snd.play('soft');pin='';renderPin();return fb($('sMsg'),'bad','Şifre eşleşmedi',['Rakamları eşya numarası sırasıyla, 1. eşyadan 5. eşyaya doğru gir.'])}
  busy=true;S.keys++;S.phase='cleared';save();
  $('keypad').querySelectorAll('button').forEach(b=>b.disabled=true);
  $('sArt').classList.add('open');Snd.play('safe');setTimeout(()=>Snd.play('key'),500);
  fb($('sMsg'),'ok','Kasa açıldı!',['Altın anahtarı buldun.']);
  await wait(1500);
  busy=false;sDlg.close();popKey=S.keys-1;renderAll(false);openCleared();
}
$('keypad').addEventListener('click',e=>{const b=e.target.closest('button');if(b)press(b.dataset.k)});
sDlg.addEventListener('keydown',e=>{if(/^\d$/.test(e.key)){e.preventDefault();press(e.key)}else if(e.key==='Backspace'){e.preventDefault();press('del')}else if(e.key==='Enter'&&!e.target.closest('#keypad,#sX')){e.preventDefault();press('ok')}});
sDlg.addEventListener('cancel',e=>{e.preventDefault();if(!busy)sDlg.close()});
$('sX').onclick=()=>{if(!busy)sDlg.close()};

/* ---------- room cleared ---------- */
const cDlg=$('cDlg');
function openCleared(){
  const L=S.level,R=ROOMS[L];
  $('cArt').innerHTML=`<circle cx="75" cy="75" r="70" style="fill:var(--rb)"/><circle cx="75" cy="75" r="56" style="fill:var(--ra)"/><g transform="translate(39 18) scale(1.8)">${MAPIC[L].replace(/<\/?svg[^>]*>/g,'')}</g><circle cx="104" cy="108" r="26" fill="#FFFDF7"/><use href="#k-gold" x="80" y="96" width="48" height="24"/>`;
  $('cTitle').textContent=`${R.short} tamamlandı!`;
  $('cTicks').innerHTML=[`5/5 görev tamamlandı`,`${ORD[L]} anahtar bulundu`,L<2?`${ROOMS[L+1].short} açıldı`:'Çıkış kapısı açıldı'].map(t=>`<li>${ic('check')}${t}</li>`).join('');
  $('cNext').innerHTML=L<2?`Sonraki Odaya Geç${ic('arrow')}`:`Çıkış Kapısına Git${ic('door')}`;
  if(!cDlg.open)cDlg.showModal();
  $('cNext').focus({preventScroll:true});
}
$('cNext').onclick=()=>proceed();
cDlg.addEventListener('cancel',e=>{e.preventDefault();proceed()});
function proceed(){
  if(cDlg.open)cDlg.close();
  if(S.phase!=='cleared')return;
  if(S.level<2){S.level++;Object.assign(S,roomState());S.phase='play'}else S.phase='door';
  Snd.play('door');renderAll(true);
  toast(S.phase==='door'?'Üç anahtar da sende. Çıkış kapısını aç!':`${ROOMS[S.level].name} açıldı!`);
  $('stage').scrollIntoView({block:'nearest'});
}

/* ---------- exit door & result ---------- */
async function openDoor(){
  if(S.phase!=='door'||busy)return;busy=true;
  $('doorBtn')&&($('doorBtn').disabled=true);
  for(let k=0;k<3;k++){$('ks'+k)?.classList.add('in');Snd.play('key');await wait(320)}
  await wait(200);$('scene').classList.add('opened');Snd.play('door');
  await wait(1200);
  $('scene').classList.remove('opened');busy=false;
  S.phase='done';save();showResult(true);
}
function showResult(celebrate){
  $('resultArt').innerHTML=land(true);
  const rank=S.score>=130?'Orantı Ustası':S.score>=100?'Şifre Çözücü':'Cesur Kaşif';
  $('rRank').textContent=`Unvanın: ${rank}`;
  $('rTiles').innerHTML=[[`${S.score}/150`,'Toplam puan'],['15/15','Tamamlanan görev'],[`${S.keys}/3`,'Toplanan anahtar'],[`${S.first}/15`,'İlk denemede doğru'],[`${S.hints}`,'Bakılan ipucu']].map(([b,t])=>`<div class="tile"><b>${b}</b><span>${t}</span></div>`).join('');
  $('rGoals').innerHTML=ROOMS.map(r=>`<li>${ic('check')}<span><b>${r.short}:</b> ${r.goal}</span></li>`).join('')+`<li>${ic('bulb')}<span>${S.hints?`${S.hints} kez ipucuna bakıp yöntemini güçlendirdin. Merak etmek öğrenmenin parçası!`:'Bütün görevleri ipucuna bakmadan çözdün!'}</span></li>`;
  $('rAgain').innerHTML=`${ic('redo')}Tekrar Oyna`;$('rMenu').innerHTML=`${ic('home')}Ana Menüye Dön`;
  document.documentElement.dataset.room='3';
  show('result');
  if(celebrate){confetti();Snd.play('win')}
  $('rTitle').setAttribute('tabindex','-1');$('rTitle').focus({preventScroll:true});
}
function confetti(){
  if(reduced())return;const box=$('confetti'),cols=['#FFD779','#F5AE99','#BCE7D5','#BBDCF8','#D9CEF5','#397F76'];box.innerHTML='';
  for(let i=0;i<80;i++){const p=document.createElement('i');p.style.cssText=`left:${Math.random()*100}%;background:${cols[i%6]};animation-delay:${(Math.random()*.9).toFixed(2)}s;--r:${(Math.random()*720-360)|0}deg;--x:${(Math.random()*140-70)|0}px;width:${(6+Math.random()*6)|0}px;height:${(10+Math.random()*8)|0}px`;box.append(p)}
  setTimeout(()=>box.innerHTML='',4500);
}

/* ---------- dialogs: help, settings, confirm ---------- */
const hDlg=$('hDlg'),setDlg=$('setDlg'),confDlg=$('confDlg');
const openHelp=()=>{hDlg.showModal();$('hOk').focus({preventScroll:true})};
$('hOk').onclick=$('hX').onclick=()=>hDlg.close();
function syncSettings(){
  $('swSnd').setAttribute('aria-checked',settings.sound);$('swMot').setAttribute('aria-checked',reduced());
  $('mSound').innerHTML=`${ic(settings.sound?'snd':'mute')}Ses: ${settings.sound?'Açık':'Kapalı'}`;$('mSound').setAttribute('aria-pressed',settings.sound);
  applyMotion();
}
const toggleSound=()=>{settings.sound=!settings.sound;store.set(SKEY,settings);syncSettings();Snd.play('ok')};
$('swSnd').onclick=toggleSound;$('mSound').onclick=toggleSound;
$('swMot').onclick=()=>{settings.reduce=!reduced();store.set(SKEY,settings);syncSettings()};
$('setOk').onclick=$('setX').onclick=()=>setDlg.close();
$('setRestart').innerHTML=`${ic('redo')}Baştan başla`;
$('setRestart').onclick=()=>{setDlg.close();confDlg.showModal()};
$('confYes').onclick=()=>{confDlg.close();newGame()};
$('confNo').onclick=()=>confDlg.close();

/* ---------- events ---------- */
$('newBtn').onclick=()=>{const sv=loadSave();if(sv&&sv.phase!=='done')confDlg.showModal();else newGame()};
$('contBtn').onclick=continueGame;
$('mHelp').innerHTML=`${ic('help')}Nasıl Oynanır?`;$('mHelp').onclick=openHelp;
$('tHelp').innerHTML=ic('help');$('tHelp').onclick=openHelp;
$('tSet').innerHTML=ic('gear');$('tSet').onclick=()=>{syncSettings();setDlg.showModal()};
$('tHome').innerHTML=ic('home');$('tHome').onclick=showMenu;
$('qX').innerHTML=$('sX').innerHTML=$('hX').innerHTML=$('setX').innerHTML=ic('x');
$('rAgain').onclick=newGame;$('rMenu').onclick=showMenu;
$('hots').addEventListener('click',e=>{const b=e.target.closest('.hot');if(!b)return;if(b.id==='doorHot')openDoor();else openTask(+b.dataset.i)});
const hl=(e,on)=>{const b=e.target.closest('.hot[data-i]');if(b)$('ob'+b.dataset.i)?.classList.toggle('hl',on)};
$('hots').addEventListener('pointerover',e=>hl(e,true));$('hots').addEventListener('pointerout',e=>hl(e,false));
$('hots').addEventListener('focusin',e=>hl(e,true));$('hots').addEventListener('focusout',e=>hl(e,false));
$('side').addEventListener('click',e=>{const t=e.target.closest('.task');if(t)return openTask(+t.dataset.i);if(e.target.closest('#safeBtn'))return openSafe();if(e.target.closest('#doorBtn'))openDoor()});
$('side').addEventListener('pointerover',e=>{const t=e.target.closest('.task');document.querySelectorAll('.obj.hl').forEach(o=>o.classList.remove('hl'));if(t)$('ob'+t.dataset.i)?.classList.add('hl')});
$('side').addEventListener('pointerleave',()=>document.querySelectorAll('.obj.hl').forEach(o=>o.classList.remove('hl')));
const setVvh=()=>document.documentElement.style.setProperty('--vvh',(window.visualViewport?visualViewport.height:innerHeight)+'px');
window.visualViewport?.addEventListener('resize',setVvh);addEventListener('resize',()=>{setVvh();fit()});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',syncSettings);

/* ---------- boot ---------- */
buildSprite();setVvh();syncSettings();
$('menuArt').innerHTML=land(false);
window.claude?.hot?.snapshot?.(()=>({S,screen}));
const boot=d=>{
  if(d&&d.S&&migrate(d.S)){S=migrate(d.S);if(d.screen==='game'){show('game');renderAll(false);return}if(d.screen==='result'){showResult(false);return}}
  showMenu();
};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
}
