/* Evden Kaçış V3 – oyun akışı ve arayüz
   StoryManager (sahne oynatıcı) · DialogueManager (sinematik ve oda içi diyalog yüzeyleri)
   SceneManager işlevleri (oda çizimi, dokunma alanları, yan panel) · soru kartı · kasa
   günlük · envanter · başarımlar · rapor ve başarı belgesi · olaylar ve başlatma */

/* ---------- yardımcılar ---------- */
const wait=ms=>new Promise(r=>setTimeout(r,reduced()?Math.min(ms,40):ms));
const touchDev=matchMedia('(pointer:coarse)').matches;
const DRAW=[sKitchen,sLiving,sStudy];
const SIZE=k=>({w:SYM[k][0],h:SYM[k][1]});
const PANELBOX={x:520,y:150,w:160,h:300};
let view='menu',busy=false,drawn='',flipIdx=-1,popKey=-1;
const live=t=>{const e=$('live');e.textContent='';setTimeout(()=>e.textContent=t,30)};
function toast(text,o={}){
  const box=$('toasts'),d=document.createElement('div');d.className='toast';
  d.innerHTML=(o.icon||'')+`<span>${esc(text)}</span>`;box.append(d);
  while(box.children.length>3)box.firstElementChild.remove();
  try{if(box.showPopover){if(box.matches(':popover-open'))box.hidePopover();box.showPopover()}}catch(e){}
  setTimeout(()=>{d.remove();if(!box.children.length)try{box.hidePopover&&box.hidePopover()}catch(e){}},o.ms||3800);
  live(text);
}
const seenEl=e=>e&&requestAnimationFrame(()=>e.scrollIntoView({block:'nearest',behavior:reduced()?'auto':'smooth'}));
function show(name){
  view=name;for(const k of['menu','cine','game','result'])$(k).hidden=k!==name;
  if(name!=='cine')$('cineArt').innerHTML='';
  window.scrollTo(0,0);if(name==='game')requestAnimationFrame(fit);
}
function fit(){
  if(view!=='game')return;
  const map=$('map'),mh=map.offsetParent?map.offsetHeight:0;
  document.documentElement.style.setProperty('--chrome',($('hud').offsetHeight+mh+46)+'px');
}
const run=p=>Promise.resolve(p).catch(e=>console.error(e));

/* Oyun süresi: yalnızca hikâye ya da oyun ekranı görünürken sayılır. */
let lastTick=Date.now();
setInterval(()=>{
  const now=Date.now(),dt=now-lastTick;lastTick=now;
  if(S&&(view==='game'||view==='cine')&&S.stage!=='report'&&document.visibilityState==='visible'&&dt<5000){
    const before=S.playMs;S.playMs+=dt;if(Math.floor(S.playMs/10000)!==Math.floor(before/10000))SaveManager.save();
  }
},1000);

/* ---------- StoryManager: hikâye sahnelerini oynatır (veri: js/story.js → SCENES) ---------- */
const StoryManager={
  ui:null,skipping:false,typing:null,_res:null,
  ctx:()=>({name:S?S.name:'Dedektif'}),
  txt(t){return typeof t==='function'?t(this.ctx()):t},
  hold(){return new Promise(r=>{this._res=r})},
  go(v){const r=this._res;this._res=null;if(r)r(v)},
  skip(){if(!this.ui)return;this.skipping=true;if(this.typing)this.typing();AudioManager.hush();this.go()},
  play(id,o={}){const sc=SCENES[id];return this.run(sc.steps,sc.mode,{id,skip:o.skip})},
  async run(steps,mode,o={}){
    if(this.ui)return;
    const ui=this.ui=SURF[mode];this.skipping=!!o.skip;
    if(o.id&&S){S.scene=o.id;SaveManager.save()}
    ui.open();let result;
    try{for(let k=0;k<steps.length;k++){const r=await this.step(steps[k],ui,steps[k+1]);if(r!==undefined)result=r}}
    finally{ui.close();AudioManager.hush();this.ui=null;this.typing=null;if(o.id&&S){S.scene=null;SaveManager.save()}}
    return result;
  },
  async step(st,ui,nx){
    const sk=this.skipping;
    if(st.amb)return void AudioManager.ambient(st.amb);
    if(st.music)return void AudioManager.music(st.music);
    if(st.sfx){if(!sk)AudioManager.sfx(st.sfx);return}
    if(st.art)return void ui.setArt(st.art);
    if(st.give){
      const got=st.give.filter(id=>InventoryManager.add(id,true));
      if(got.length&&!sk){toast(`Envantere eklendi: ${got.map(id=>ITEMS[id].name).join(', ')}`,{icon:itemSvg(got[0])});AudioManager.sfx('item');bagPop()}
      return;
    }
    if(st.doc){if(!S.docs.includes(st.doc)){S.docs.push(st.doc);SaveManager.save()}return}
    if(st.log){if(!S.seen.includes(st.log)){S.seen.push(st.log);SaveManager.save()}return}
    if(st.do){await ACTIONS[st.do](ui,sk);return}
    if(st.letter){await ui.letter(DOCS[st.letter]);return}
    if(st.title)return void ui.title(st);
    if(st.tap){if(!sk)await ui.waitTap(st.tap,st.prompt);return}
    if(st.who){if(!sk)await ui.say(st,!!(nx&&(nx.choice||nx.end)));return}
    if(st.choice){
      if(sk)return;
      const i=await ui.pick(st.choice,false),c=st.choice[i];
      if(c&&c.steps)for(const s2 of c.steps)await this.step(s2,ui);
      return;
    }
    if(st.end){
      if(sk&&!st.ask)return(st.end.find(e=>e.primary)||st.end[0]).id;
      this.skipping=false;
      return st.end[await ui.pick(st.end,true)].id;
    }
  }
};
const ACTIONS={
  async houseDoorOpen(ui,fast){ui.setArt('house-open');if(!fast)await wait(800)},
  async flipPhoto(ui,fast){const f=ui.art.querySelector('#flipIn');if(f)f.classList.add('on');if(!fast)await wait(750)},
  async tvOn(){S.flags.tv=true;SaveManager.save();renderOverlay();renderSide()},
  async tvOff(){S.flags.tv=false;SaveManager.save();renderOverlay();renderSide()},
  async pcOn(){S.flags.pc=true;SaveManager.save();renderOverlay()},
  async endA(){markEnding('A')},
  async endB(){markEnding('B')}
};
function markEnding(e){if(!S.ends.includes(e))S.ends.push(e);AchievementManager.ending(e);SaveManager.save();AchievementManager.check()}

/* ---------- DialogueManager: konuşan kişi, portre, daktilo efekti ve seçenekler ---------- */
const DialogueManager={
  make(root,artEl,mode){
    root.innerHTML='<div class="sart" hidden></div><div class="sline" hidden><div class="sport"></div><div class="sbd"><p class="swho"></p><p class="stext" tabindex="-1"></p></div></div><p class="sprompt" hidden></p><div class="sacts"></div><p class="sr" aria-live="polite"></p>';
    const q=s=>root.querySelector(s),SM=StoryManager,art=artEl||q('.sart'),dlg=$('stDlg'),skipBtn=$(mode==='cine'?'cineSkip':'stSkip');
    const el={line:q('.sline'),port:q('.sport'),who:q('.swho'),text:q('.stext'),prompt:q('.sprompt'),acts:q('.sacts'),live:q('.sr')};
    const type=(node,text,speed)=>new Promise(res=>{
      if(reduced()||SM.skipping){node.textContent=text;return res()}
      let i=0;node.textContent='';
      const done=()=>{clearInterval(tm);node.textContent=text;SM.typing=null;res()};
      const tm=setInterval(()=>{i++;node.textContent=text.slice(0,i);if(i>=text.length)done()},speed||22);
      SM.typing=done;
    });
    const mkBtn=(html,cls,fn)=>{const b=document.createElement('button');b.type='button';b.className='btn '+cls;b.innerHTML=html;b.onclick=fn;return b};
    const ui={
      mode,art,
      open(){
        el.acts.replaceChildren();el.line.hidden=true;el.prompt.hidden=true;el.text.textContent='';el.text.onclick=null;skipBtn.hidden=false;
        if(mode==='cine')show('cine');else{art.hidden=true;art.innerHTML='';if(!dlg.open)dlg.showModal()}
      },
      close(){if(mode==='box'&&dlg.open)dlg.close()},
      setArt(id){
        const f=STORY_ART[id];art.innerHTML=f?f(SM.ctx()):'';
        if(mode==='box')art.hidden=!f;
        else{$('cine').dataset.layout=/^house/.test(id)?'side':'';const r=$('cineRain'),rainy={night:1,envelope:1,letter:1,house:1,'house-open':1,'house-a':2}[id];r.hidden=!rainy;r.classList.toggle('light',rainy===2)}
      },
      speaker(st){
        const name=SM.txt((CAST[st.who]||CAST.nar).name),p=PORTRAIT[st.who];
        el.line.dataset.who=st.who;el.port.innerHTML=p||'';el.port.hidden=!p;
        el.who.textContent=[name,st.note].filter(Boolean).join(' · ');el.who.hidden=!el.who.textContent;
      },
      /* Bir konuşma satırı: metin daktilo gibi yazılır; dokunmak önce yazımı tamamlar, sonra ilerletir. */
      async say(st,asks){
        const text=SM.txt(st.text);ui.speaker(st);el.prompt.hidden=true;el.line.hidden=false;el.text.className='stext';
        el.live.textContent=(el.who.textContent?el.who.textContent+': ':'')+text;AudioManager.speak(text);
        const next=mkBtn(`Devam et${ic('arrow')}`,'gold',()=>{if(SM.typing)SM.typing();else SM.go()});
        el.acts.replaceChildren(next);el.text.onclick=()=>next.click();
        if(!touchDev)next.focus({preventScroll:true});
        await type(el.text,text);
        if(SM.skipping||asks)return;
        await SM.hold();
      },
      waitTap(id,prompt){
        el.acts.replaceChildren();el.text.onclick=null;el.prompt.textContent=prompt;el.prompt.hidden=false;el.live.textContent=prompt;
        const t=art.querySelector(`[data-hit="${id}"]`);if(!t)return Promise.resolve();
        t.classList.add('hit');
        const fire=e=>{if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();t.classList.remove('hit');SM.go()};
        t.addEventListener('click',fire);t.addEventListener('keydown',fire);
        if(!touchDev)try{t.focus({preventScroll:true})}catch(e){}
        return SM.hold().then(()=>{el.prompt.hidden=true});
      },
      async pick(list,final){
        el.text.onclick=null;el.prompt.hidden=true;skipBtn.hidden=!!final;
        let i;
        do{
          el.acts.replaceChildren(...list.map((o,k)=>mkBtn(esc(o.label)+(o.hint?`<small>${esc(o.hint)}</small>`:''),(final&&o.primary?'gold':'soft')+' opt',()=>SM.go(k))));
          if(!touchDev)(el.acts.querySelector('.gold')||el.acts.firstElementChild).focus({preventScroll:true});
          i=await SM.hold();
        }while(final&&!(i>=0));
        el.acts.replaceChildren();return i;
      },
      title(st){
        el.line.hidden=false;el.line.dataset.who='nar';el.port.hidden=true;el.who.hidden=true;el.text.onclick=null;el.acts.replaceChildren();
        el.text.className='stext title';el.text.innerHTML=`<b>${esc(st.title)}</b><span>${esc(st.sub)}</span>`;el.live.textContent=`${st.title}. ${st.sub}`;
      },
      async letter(doc){
        const body=art.querySelector('#letterBody');if(!body)return;
        el.line.hidden=true;el.acts.replaceChildren();body.replaceChildren();
        const lines=doc.x(SM.ctx());AudioManager.speak(lines.join(' '));
        art.onclick=()=>{if(SM.typing)SM.typing()};
        for(const l of lines){const p=document.createElement('p');body.append(p);await type(p,l,14);if(!SM.skipping)await wait(160)}
        if(doc.sign){const p=document.createElement('p');p.className='sign';p.textContent=doc.sign;body.append(p)}
        art.onclick=null;
      }
    };
    return ui;
  }
};
const SURF={};

/* ---------- ana menü ve oyun akışı ---------- */
const whereText=sv=>sv.stage==='room'?`Bölüm ${sv.level+1}: ${ROOMS[sv.level].short}`:sv.stage.startsWith('intro')?'Açılış hikâyesi':sv.stage==='door'?'Çıkış kapısı':sv.stage==='final'?'Gizli laboratuvar':'Macera raporu';
function showMenu(){
  if(StoryManager.ui)return;
  /* Yarım kalmış oyun varsa "Devam Et" sarı ve üsttedir; yoksa (ilk açılış, bitmiş oyun) "Yeni Macera". */
  const sv=SaveManager.load(),half=SaveManager.inProgress(sv),cont=$('contBtn'),nw=$('newBtn'),first=half?cont:nw,done=!!sv&&sv.stage==='report';
  cont.hidden=!sv;
  if(sv)cont.innerHTML=`${ic(done?'trophy':'play')}<span>${done?'Macera Raporu':'Devam Et'}<small>${done?esc(sv.name)+' · tamamlandı':half?esc(sv.name)+' · '+whereText(sv):'Önceki sürüm kaydı · '+whereText(sv)}</small></span>`;
  cont.className='btn big '+(half?'gold':'soft');nw.className='btn big '+(half?'soft':'gold');
  first.parentNode.prepend(first);first.after(half?nw:cont);
  document.documentElement.dataset.room='0';
  show('menu');AudioManager.ambient('storm');AudioManager.music('calm');
  first.focus({preventScroll:true});
}
function askName(){
  const sv=SaveManager.load();$('nameIn').value=sv&&sv.name!=='Dedektif'?sv.name:'';
  syncSettings();$('nameDlg').showModal();if(!touchDev)$('nameIn').focus();
}
function startNew(name){S=SaveManager.fresh(name);SaveManager.save();drawn='';run(runIntro('intro-1'))}
async function runIntro(from){
  const order=['intro-1','intro-2','intro-3'];let skipAll=false;
  for(let k=Math.max(0,order.indexOf(from));k<order.length;k++){
    const id=order[k];S.stage=id;SaveManager.save();let r;
    do{r=await StoryManager.play(id,{skip:skipAll});if(StoryManager.skipping)skipAll=true}while(r==='again');
  }
  S.stage='room';S.level=0;S.sub='intro';SaveManager.save();
  return enterRoom();
}
async function enterRoom(resumed){
  show('game');drawn='';renderAll(true);AudioManager.ambient('room'+S.level);AudioManager.music('calm');
  if(S.sub==='intro'){
    await StoryManager.play(`ch${S.level+1}-intro`);
    S.sub='play';SaveManager.save();renderAll();
    toast(['Numaralı eşyalara dokun ve mutfaktaki beş kilidi aç!','Beş veri parçasını bul: numaralı eşyalara dokun!','Sistem erişimini %100’e çıkar: numaralı eşyalara dokun!'][S.level]);
  }else if(S.sub==='cleared')return chapterEnd();
  else if(resumed)toast('Kaldığın yerden devam ediyorsun.');
}
async function chapterEnd(){
  const L=S.level;await StoryManager.play(`ch${L+1}-end`);
  if(L<2){S.level++;S.sub='intro';SaveManager.save();return enterRoom()}
  S.stage='door';S.sub='keys';SaveManager.save();return enterDoor();
}
function enterDoor(){
  show('game');drawn='';renderAll(true);AudioManager.ambient('indoor');AudioManager.music('calm');
  if(S.sub==='choice')return doorChoice();
  toast('Üç anahtar da sende. Anahtarları çıkış kapısındaki kilitlere tak!');
}
async function placeKeys(){
  if(S.stage!=='door'||busy)return;
  if(S.sub==='choice')return doorChoice();
  busy=true;const b=$('doorBtn');if(b)b.disabled=true;
  for(let k=0;k<3;k++){const e=$('scene').querySelector('#ks'+k);if(e)e.classList.add('in');AudioManager.sfx('key');await wait(320)}
  AudioManager.sfx('lock');busy=false;S.sub='choice';SaveManager.save();renderAll();
  return doorChoice();
}
async function doorChoice(){
  /* Karar anına geri dönüldüyse profesörün çağrısı yinelenmez; doğrudan seçim sorulur. */
  const r=S.seen.includes('door')?await StoryManager.run(SCENES.door.steps.slice(-2),'box',{id:'door'}):await StoryManager.play('door');
  if(r==='A'){$('scene').classList.add('opened');AudioManager.sfx('doorOpen');await wait(1100);return endingA()}
  return startFinal();
}
async function endingA(){
  S.stage='end-a';SaveManager.save();
  const r=await StoryManager.play('end-a');
  if(r==='back'){S.stage='door';S.sub='choice';SaveManager.save();return enterDoor()}
  S.stage='report';SaveManager.save();showReport(true);
}
function startFinal(){
  if(ProgressManager.finalDone())return endingB();
  S.stage='final';SaveManager.save();show('game');drawn='';renderAll(true);AudioManager.ambient('room2');
  toast('Gizli laboratuvarın enerji paneli karşında. Üç aşamalı son bulmacayı çöz!');
}
async function endingB(){
  S.stage='end-b';SaveManager.save();
  await StoryManager.play('end-b');
  S.stage='report';SaveManager.save();showReport(true);
}
function resume(){
  const sv=SaveManager.load();if(!sv)return askName();
  S=sv;drawn='';const st=S.stage;
  if(st.startsWith('intro'))return run(runIntro(st));
  if(st==='room')return run(enterRoom(true));
  if(st==='door')return run(enterDoor());
  if(st==='final'){show('game');renderAll(true);AudioManager.ambient('room2');return toast('Kaldığın yerden devam ediyorsun.')}
  if(st==='end-a')return run(endingA());
  if(st==='end-b')return run(endingB());
  showReport(false);
}

/* ---------- SceneManager: üst panel, harita, sahne, dokunma alanları, yan panel ---------- */
function renderAll(enter){
  SaveManager.save();
  document.documentElement.dataset.room=S.stage==='room'?String(S.level):'3';
  renderHUD();renderMap();renderScene(enter);renderOverlay();renderHots();renderSide();fit();
}
function renderHUD(){
  const R=ROOMS[S.level];
  $('roomchip').innerHTML=S.stage==='room'?`<span class="chip">Bölüm ${S.level+1}/3</span><span class="chip dn">${R.short}</span><span class="chip d${S.level}">${R.diff}</span>`
    :S.stage==='final'?`<span class="chip d3">${ic('flask')}Gizli laboratuvar</span>`:`<span class="chip d3">${ic('door')}Çıkış kapısı</span>`;
  $('hScore').innerHTML=`${ic('star')}<b>${S.score+S.finScore}</b>puan`;
  $('hTasks').innerHTML=`${ic('check')}<b>${ProgressManager.solvedCount()}</b>/15<span class="sr">görev tamamlandı</span>`;
  $('hKeys').innerHTML=[0,1,2].map(i=>`<svg viewBox="0 0 60 30" class="${i<S.keys?'':'off'}${i===popKey?' pop':''}" aria-hidden="true"><use href="#k-gold"/></svg>`).join('');
  $('hKeys').setAttribute('aria-label',`${S.keys} / 3 güvenlik anahtarı`);popKey=-1;
}
function renderMap(){
  const past=S.stage!=='room';
  const st=i=>i<3?(past||i<S.level||(i===S.level&&S.sub==='cleared')?'done':i===S.level?'active':'locked'):(S.stage==='door'||S.stage==='final'?'active':past?'done':'locked');
  $('path').innerHTML=NODES.map((n,i)=>{const s=st(i);return `${i?`<li class="link${s!=='locked'?' on':''}" aria-hidden="true"></li>`:''}<li class="node ${s}"${s==='active'?' aria-current="step"':''}><span class="ic">${MAPIC[i]}${s==='done'?`<span class="nb">${ic('check')}</span>`:s==='locked'?`<span class="nb">${ic('lock')}</span>`:''}</span><span>${n}<span class="sr">${s==='done'?', tamamlandı':s==='active'?', şu an buradasın':', kilitli'}</span></span></li>`}).join('');
  const d=ProgressManager.solvedCount();$('progTxt').textContent=`${d}/15 görev`;$('progFill').style.width=(d/15*100)+'%';$('progBar').setAttribute('aria-valuenow',d);
}
function renderScene(enter){
  const key=S.stage==='room'?'r'+S.level:S.stage==='final'?'lab':'door',svg=$('scene');
  if(key!==drawn){
    drawn=key;wid=0;
    let s=`<title id="sceneLbl">${key==='door'?'Çıkış kapısının olduğu giriş holü':key==='lab'?'Gizli laboratuvarın girişi':ROOMS[S.level].name}</title>`;
    if(key==='door')s+=sDoor();else if(key==='lab')s+=labArt(false);
    else{const R=ROOMS[S.level];s+=DRAW[S.level]()+R.items.map((it,i)=>{const z=SIZE(it.k);return `<g class="obj" id="ob${i}"><use href="#o-${it.k}" x="${it.x}" y="${it.y}" width="${z.w}" height="${z.h}"/></g>`}).join('')}
    svg.innerHTML=s+'<g id="ov"></g>';svg.classList.remove('opened');
    if(enter&&!reduced()){const st=$('stage');st.classList.remove('enter');void st.offsetWidth;st.classList.add('enter')}
  }
  if(key==='door'&&S.sub==='choice')svg.querySelectorAll('.kslot').forEach(k=>k.classList.add('in'));
  if(S.stage==='room')S.R[S.level].solved.forEach((d,i)=>{const o=svg.querySelector('#ob'+i);if(o)o.classList.toggle('solved',d)});
}
function renderOverlay(){
  const ov=$('scene').querySelector('#ov');if(!ov||!S)return;
  ov.innerHTML=S.stage==='final'?'':sceneOverlay({level:S.level,door:S.stage!=='room',solved:S.R[S.level].solved,found:S.hidden,tvOn:S.flags.tv,pcIntro:!S.flags.pc,tense:S.stage!=='room'||S.level===2});
}
const pos=b=>`left:${b.x/12}%;top:${b.y/7}%;width:${b.w/12}%;height:${b.h/7}%`;
const taskLabel=(i,name,d,code)=>`${i+1}. görev: ${name}${d?`, çözüldü, şifre rakamı ${code}`:', çözülmedi'}`;
function renderHots(){
  let h='';
  if(S.stage==='room'){
    const R=ROOMS[S.level],st=S.R[S.level];
    h+=R.items.map((it,i)=>{const d=st.solved[i],z=SIZE(it.k);
      return `<button class="hot${d?' done':''}" data-i="${i}" style="${pos({x:it.x,y:it.y,w:z.w,h:z.h})}" aria-label="${taskLabel(i,it.name,d,st.code[i])}"><span class="mk"><span class="n">${d?ic('check'):i+1}</span><span class="nm">${it.name}</span>${d?`<span class="dg">${st.code[i]}</span>`:''}</span></button>`}).join('');
    h+=HIDDEN.filter(x=>x.room===S.level).map(x=>`<button class="hot secret" data-h="${x.id}" style="${pos(x)}" aria-label="${S.hidden.includes(x.id)?'Bulunan gizli nesne: '+x.name:'Dikkat çeken bir ayrıntı'}"></button>`).join('');
  }else if(S.stage==='final')h+=`<button class="hot door" id="panelHot" style="${pos(PANELBOX)}" aria-label="Enerji panelini aç"><span class="mk"><span class="n">${ic('flask')}</span><span class="nm">Enerji paneli</span></span></button>`;
  else{const t=S.sub==='keys'?'Anahtarları tak':'Kararını ver';h+=`<button class="hot door" id="doorHot" style="${pos(DOORBOX)}" aria-label="${t}"><span class="mk"><span class="n">${ic('key')}</span><span class="nm">${t}</span></span></button>`}
  if(S.stage!=='final')h+=`<button class="hot oran" id="oranHot" style="${pos(ORAN_SPOT)}" aria-label="Tavandaki sensör"></button>`;
  $('hots').innerHTML=h;
}
function renderSide(){
  const tp=$('taskPanel'),vp=$('vault');
  if(S.stage==='room'){
    const L=S.level,R=ROOMS[L],st=S.R[L],n=ProgressManager.solvedIn(L);
    tp.innerHTML=`<h2>Görevler <small>${n}/5 · ${R.short}</small></h2>
<div class="meter"><b>${R.meter(n)}</b><div class="segs" aria-hidden="true">${[0,1,2,3,4].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>${L===1&&S.flags.tv?`<button class="btn soft" id="recBtn">${ic('tv')}Kaydı izle</button>`:''}</div>
<ol class="tasks">${R.items.map((it,i)=>{const d=st.solved[i];
      return `<li><button class="task${d?' done':''}" data-i="${i}" aria-label="${taskLabel(i,it.name,d,st.code[i])}">${thumb(it.k,'th')}<span class="tn">${i+1}. ${it.name}<small>${R.tasks[i].title}</small></span>${d?`<span class="ok">${ic('check')}<b>${st.code[i]}</b></span>`:`<span class="go">Çöz</span>`}</button></li>`}).join('')}</ol>`;
    const ready=n===5&&S.sub==='play';
    vp.className='panel vault'+(ready?' ready':'');
    vp.innerHTML=`<h2>Şifre defteri <small>${n}/5 rakam</small></h2><div class="slots" role="group" aria-label="Şifre rakamları, eşya sırasıyla">${st.code.map((d,i)=>`<span class="slot${st.solved[i]?' on':''}${i===flipIdx?' flip':''}"><b aria-label="${i+1}. rakam ${st.solved[i]?d:'bilinmiyor'}">${st.solved[i]?d:'?'}</b><small>${i+1}</small></span>`).join('')}</div>
<div class="vrow2"><svg class="safe" viewBox="0 0 100 100" aria-hidden="true"><use href="#safe"/></svg><button class="btn ${ready?'gold':''}" id="safeBtn" ${ready?'':'disabled'}>${ic('lock')}Kasayı aç</button></div>
<p class="vmsg">${S.sub==='cleared'?'Kasa açıldı, güvenlik anahtarı sende!':ready?'Şifre tamamlandı! Kasayı açabilirsin.':`${n}/5 rakam bulundu. Eşyalardaki kilitleri aç.`}</p>`;
  }else if(S.stage==='final'){
    const f=S.fin,n=f.solved.filter(Boolean).length;
    tp.innerHTML=`<h2>Son bulmaca <small>${n}/3 aşama</small></h2><div class="meter"><b>Güvenlik sistemini kapatacak kod üç parçadan oluşuyor.</b><div class="segs" style="grid-template-columns:repeat(3,minmax(0,1fr))" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</div></div>
<ol class="tasks">${FINAL.map((t,i)=>{const d=f.solved[i],lock=i>0&&!f.solved[i-1];
      return `<li><button class="task${d?' done':''}" data-f="${i}" ${lock?'disabled':''} aria-label="${i+1}. aşama: ${t.title}${d?', çözüldü':lock?', kilitli':', çözülmedi'}"><span class="th fn">${i+1}</span><span class="tn">${t.title}<small>${TOPICS[t.topic]}</small></span>${d?`<span class="ok">${ic('check')}</span>`:lock?ic('lock'):`<span class="go">Çöz</span>`}</button></li>`}).join('')}</ol>`;
    vp.className='panel vault'+(n===3?' ready':'');
    vp.innerHTML=`<h2>Son kod</h2>${codeSlots()}<div class="vrow2"><button class="btn ${n===3?'gold big':''}" id="finBtn" ${n===3?'':'disabled'}>${ic('lock')}Güvenlik sistemini kapat</button></div><p class="vmsg">${n===3?'Kod tamamlandı! Güvenlik sistemini kapatabilirsin.':'Her aşamanın cevabı kodun bir parçasıdır.'}</p>`;
  }else{
    tp.innerHTML=`<h2>Güvenlik anahtarları <small>3/3</small></h2><ul class="keylist">${ROOMS.map((r,i)=>`<li><svg class="k" viewBox="0 0 60 30" aria-hidden="true"><use href="#k-gold"/></svg>${ORD[i]} anahtar · ${r.short}${ic('check')}</li>`).join('')}</ul>`;
    vp.className='panel vault ready';
    vp.innerHTML=S.sub==='keys'?`<h2>Çıkış kapısı</h2><p>Üç anahtarı kilitlere tak.</p><div class="vrow2"><button class="btn gold big" id="doorBtn">${ic('key')}Anahtarları tak</button></div>`
      :`<h2>Karar anı</h2><p>Kapı açılmak üzere. Profesör laboratuvarda seni bekliyor.</p><div class="vrow2"><button class="btn gold big" id="doorBtn">${ic('door')}Kararını ver</button></div>`;
  }
  flipIdx=-1;renderInv();
}
const codeSlots=()=>`<div class="codeslots" role="group" aria-label="Son kod">${S.fin.solved.map((d,i)=>`<span class="${d?'':'no'}">${d?QuestionManager.final(i,S.fin.v[i]).ans:'?'}</span>`).join('<b aria-hidden="true">–</b>')}</div>`;
function renderInv(newId){
  const n=S.inv.length;
  $('invPanel').innerHTML=`<h2>Envanter <small>${n} nesne</small></h2>${n?`<div class="invstrip">${S.inv.map(id=>`<button class="invb${id===newId?' new':''}" data-item="${id}" aria-label="${ITEMS[id].name}" title="${ITEMS[id].name}">${itemSvg(id)}</button>`).join('')}</div>`:'<p class="invempty">Henüz bir nesne bulmadın.</p>'}`;
  $('tBag').innerHTML=ic('bag')+(n?`<span class="bn">${n}</span>`:'');
}

/* ---------- soru kartı (oda görevleri ve final aşamaları ortak) ---------- */
const qDlg=$('qDlg');
const Card={kind:'room',i:-1,b:null};
const cardSt=()=>Card.kind==='room'?S.R[S.level]:S.fin;
function feedback(kind,title,paras,extra=''){
  const el=$('qFb');el.className='fb '+kind;
  el.innerHTML=`${ic(kind==='ok'?'check':'think')}<div><h3>${title}</h3>${paras.map(p=>`<p>${p}</p>`).join('')}${extra}</div>`;
  el.hidden=false;seenEl(el);
}
function setSel(i){
  document.querySelectorAll('.obj.sel,.hot.sel').forEach(e=>e.classList.remove('sel'));
  if(i>=0){const o=$('scene').querySelector('#ob'+i),h=document.querySelector(`.hot[data-i="${i}"]`);if(o)o.classList.add('sel');if(h)h.classList.add('sel')}
}
function renderHints(){
  const st=cardSt(),lv=st.hint[Card.i],names=['Kavram','Yöntem','Adım adım'];
  $('qHints').innerHTML=Card.b.hints.slice(0,lv).map((h,k)=>`<div class="fb hint">${ic('bulb')}<div><h3>İpucu ${k+1} · ${names[k]}</h3><p>${esc(h)}</p>${k===0?'<p class="small">İpucu almak puanını düşürmez.</p>':''}</div></div>`).join('');
  const b=$('qHintBtn');b.hidden=st.solved[Card.i]||lv>=3;b.innerHTML=`${ic('bulb')}İpucu ${Math.min(lv+1,3)}/3`;
}
function renderCode(){$('qCode').innerHTML=`<span class="sr">Son kod</span>${codeSlots()}`}
function openCard(kind,i){
  if(!S||(kind==='room'?S.stage!=='room':S.stage!=='final'))return;
  if(kind==='final'&&i>0&&!S.fin.solved[i-1])return;
  Card.kind=kind;Card.i=i;
  const fin=kind==='final',st=cardSt(),d=st.solved[i];
  const b=Card.b=fin?QuestionManager.final(i,S.fin.v[i]):QuestionManager.room(S.level,i,st.ns[i]);
  AudioManager.sfx('tap');
  if(fin){
    $('qArt').innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true">${oranRing(32,32,30,{warn:true})}</svg>`;
    $('qMeta').innerHTML=`<span class="chip">Aşama ${i+1}/3</span><span class="chip dz">${TOPICS[b.topic]}</span><span class="chip">Laboratuvar</span>`;renderCode();
  }else{
    const R=ROOMS[S.level],it=R.items[i];$('qArt').innerHTML=thumb(it.k);
    $('qMeta').innerHTML=`<span class="chip">Görev ${i+1}/5</span><span class="chip dz">${R.diff}</span><span class="chip">${it.name}</span>`;
  }
  $('qCode').hidden=!fin;$('qTitle').textContent=b.title;
  $('qStory').innerHTML=`${ic('book')}<span>${esc(b.story)}</span>`;
  $('qText').textContent=b.q;$('qFig').innerHTML=b.viz;
  const a=$('qAns');a.inputMode=typeof b.ans==='number'?'decimal':'text';a.value='';a.disabled=false;$('qCheck').disabled=false;
  $('qFb').hidden=true;$('qNext').hidden=true;$('qBack').innerHTML=`${ic('back')}${fin?'Laboratuvara dön':'Odaya dön'}`;
  renderHints();
  if(d){
    a.value=String(b.ans);a.disabled=true;$('qCheck').disabled=true;
    feedback('ok','Bu görevi çözdün',[b.expl,b.clue],fin?'':`<div class="reward"><span class="gd">Şifre rakamın <b>${st.code[i]}</b></span></div>`);showNext();
  }
  setSel(fin?-1:i);
  if(!qDlg.open)qDlg.showModal();
  qDlg.scrollTop=0;
  if(!d&&!touchDev)a.focus();else $('qTitle').focus({preventScroll:true});
}
function showNext(){
  const st=cardSt(),n=st.solved.length,b=$('qNext'),fin=Card.kind==='final';
  const left=Array.from({length:n-1},(_,k)=>(Card.i+k+1)%n).find(i=>!st.solved[i]);
  if(left==null){
    if(!fin&&S.sub!=='play'){b.hidden=true;return}
    b.dataset.go='end';b.innerHTML=fin?`${ic('lock')}Güvenlik sistemini kapat`:`${ic('lock')}Kasaya git`;
  }else{b.dataset.go=left;b.innerHTML=`${fin?'Sıradaki aşama':'Sıradaki görev'}${ic('arrow')}`}
  b.hidden=false;
}
function closeCard(refocus=true){
  if(qDlg.open)qDlg.close();setSel(-1);
  const b=Card.kind==='room'?document.querySelector(`#hots .hot[data-i="${Card.i}"]`):$('panelHot');
  if(refocus&&b&&view==='game')b.focus({preventScroll:true});
}
$('qForm').addEventListener('submit',e=>{
  e.preventDefault();
  const fin=Card.kind==='final',st=cardSt(),i=Card.i,b=Card.b;
  if(i<0||!b||st.solved[i]||(fin?S.stage!=='final':S.stage!=='room'||S.sub!=='play'))return;
  const r=QuestionManager.check($('qAns').value,b);
  if(r.fmt){AudioManager.sfx('soft');return feedback('bad','Yazım biçimini kontrol et',[r.msg])}
  st.att[i]++;
  if(!r.ok){
    AudioManager.sfx('soft');SaveManager.save();
    return feedback('bad','Henüz doğru sonuca ulaşamadın',[r.msg||RETRY[b.topic==='oran'&&typeof b.ans==='number'?'oranSayi':b.topic],st.att[i]>=2&&st.hint[i]===0?HINT_NUDGE:'','Tekrar deneyebilirsin.'].filter(Boolean));
  }
  st.solved[i]=true;
  const p=st.att[i]===1?10:5,pool=PRAISE[fin?3:S.level],head=pool[QuestionManager.rnd(0,pool.length-1)];
  $('qAns').disabled=true;$('qCheck').disabled=true;AudioManager.sfx('ok');setTimeout(()=>AudioManager.sfx('digit'),240);
  if(fin){
    S.finScore+=p;renderCode();
    feedback('ok',head,[`${b.skill}. ${b.expl}`,b.clue],`<div class="reward"><span class="pts">${ic('star')}+${p} bonus puan</span></div>`);
    live(`Doğru! Kodun ${i+1}. parçası ${b.ans}.`);
  }else{
    S.score+=p;if(p===10)S.first++;flipIdx=i;
    const all=ProgressManager.roomDone(S.level),n=ProgressManager.solvedIn(S.level);
    feedback('ok',head,[`${b.skill}. ${b.expl}`,b.clue,all?'<b>Şifre tamamlandı! Kasayı açabilirsin.</b>':`${ROOMS[S.level].meter(n)}.`],
      `<div class="reward"><span class="pts">${ic('star')}+${p} puan</span><span class="gd">Şifre rakamın <b>${st.code[i]}</b></span></div>`);
    if(S.level===0&&all)InventoryManager.add('recipe');
    if(S.level===2&&i===1)InventoryManager.add('map');
    live(`Doğru! ${i+1}. eşyanın şifre rakamı ${st.code[i]}.${all?' Şifre tamamlandı, kasayı açabilirsin.':''}`);
  }
  renderHints();showNext();renderAll();setSel(fin?-1:i);AchievementManager.check();
  $('qNext').focus({preventScroll:true});
});
$('qHintBtn').onclick=()=>{
  const st=cardSt();if(Card.i<0||st.hint[Card.i]>=3||st.solved[Card.i])return;
  st.hint[Card.i]++;S.hints++;SaveManager.save();AudioManager.sfx('hint');renderHints();seenEl($('qHints').lastElementChild);
};
$('qBack').onclick=$('qX').onclick=()=>closeCard();
qDlg.addEventListener('cancel',e=>{e.preventDefault();closeCard()});
$('qNext').onclick=()=>{
  const g=$('qNext').dataset.go,fin=Card.kind==='final';
  if(g!=='end')return openCard(Card.kind,+g);
  closeCard(false);if(fin)submitCode();else openSafe();
};
$('qAns').addEventListener('focus',()=>{if(touchDev)setTimeout(()=>$('qAns').scrollIntoView({block:'center'}),320)});
function submitCode(){if(S.stage==='final'&&ProgressManager.finalDone()&&!busy)run(endingB())}

/* ---------- kasa ---------- */
const sDlg=$('sDlg');let pin='';
function renderPin(){
  $('sDisp').innerHTML=[0,1,2,3,4].map(i=>`<i class="${i===pin.length?'cur':''}">${pin[i]??''}</i>`).join('');
  $('sDial').style.transform=`rotate(${pin.length*72}deg)`;$('sLive').textContent=`${pin.length} rakam girildi`;
}
function openSafe(){
  if(S.stage!=='room'||S.sub!=='play'||!ProgressManager.roomDone(S.level))return;
  pin='';$('sArt').classList.remove('open');$('sMsg').hidden=true;
  $('sBook').innerHTML=`Şifre defterin:${S.R[S.level].code.map((d,i)=>`<span title="${i+1}. eşya">${d}</span>`).join('')}`;
  $('keypad').innerHTML=[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-k="${n}" aria-label="${n}">${n}</button>`).join('')+`<button type="button" class="kdel" data-k="del" aria-label="Son rakamı sil">${ic('del')}Sil</button><button type="button" data-k="0" aria-label="0">0</button><button type="button" class="kok" data-k="ok" aria-label="Şifreyi onayla">${ic('check')}Onay</button>`;
  renderPin();AudioManager.sfx('tap');
  if(!sDlg.open)sDlg.showModal();
  $('keypad').querySelector('button').focus({preventScroll:true});
}
function safeMsg(kind,title,text){const el=$('sMsg');el.className='fb '+kind;el.innerHTML=`${ic(kind==='ok'?'check':'think')}<div><h3>${title}</h3><p>${text}</p></div>`;el.hidden=false;seenEl(el)}
function press(k){
  if(busy||!sDlg.open||S.stage!=='room'||S.sub!=='play')return;
  if(k==='ok')return trySafe();
  if(k==='del')pin=pin.slice(0,-1);
  else if(/^\d$/.test(k)&&pin.length<5){pin+=k;AudioManager.sfx('tap')}
  $('sMsg').hidden=true;renderPin();
}
async function trySafe(){
  if(pin.length<5)return safeMsg('bad','Şifre eksik','Şifre beş rakamdan oluşuyor. Şifre defterine bak.');
  if(pin!==S.R[S.level].code.join('')){AudioManager.sfx('soft');pin='';renderPin();return safeMsg('bad','Şifre eşleşmedi','Rakamları eşya numarası sırasıyla, birinci eşyadan beşinci eşyaya doğru gir.')}
  busy=true;S.keys++;S.sub='cleared';SaveManager.save();
  $('keypad').querySelectorAll('button').forEach(b=>b.disabled=true);
  $('sArt').classList.add('open');AudioManager.sfx('safe');setTimeout(()=>AudioManager.sfx('key'),500);
  safeMsg('ok','Kasa açıldı!','İçinde bir güvenlik anahtarı var.');
  await wait(1500);
  busy=false;sDlg.close();popKey=S.keys-1;renderAll();
  return chapterEnd();
}
$('keypad').addEventListener('click',e=>{const b=e.target.closest('button');if(b)run(press(b.dataset.k))});
sDlg.addEventListener('keydown',e=>{
  if(/^\d$/.test(e.key)){e.preventDefault();press(e.key)}
  else if(e.key==='Backspace'){e.preventDefault();press('del')}
  else if(e.key==='Enter'&&!e.target.closest('#keypad,#sX')){e.preventDefault();run(press('ok'))}
});
sDlg.addEventListener('cancel',e=>{e.preventDefault();if(!busy)sDlg.close()});
$('sX').onclick=()=>{if(!busy)sDlg.close()};

/* ---------- bilgi penceresi, gizli nesneler, envanter ---------- */
const infoDlg=$('infoDlg');
function openInfo(o){
  $('iTitle').textContent=o.title;$('iArt').innerHTML=o.art||'';$('iArt').hidden=!o.art;
  $('iNote').textContent=o.note||'';$('iNote').hidden=!o.note;$('iText').innerHTML=o.html||'';
  if(!infoDlg.open)infoDlg.showModal();$('iOk').focus({preventScroll:true});
}
const docHtml=id=>{const d=DOCS[id];return `<div class="jent doc">${d.x(StoryManager.ctx()).map(l=>`<p>${esc(l)}</p>`).join('')}${d.sign?`<p class="sign">${esc(d.sign)}</p>`:''}</div>`};
function findHidden(id){
  const h=HIDDEN.find(x=>x.id===id);if(!h)return;
  const fresh=!S.hidden.includes(id);
  if(fresh){S.hidden.push(id);SaveManager.save();AudioManager.sfx('item');renderOverlay();renderHots();AchievementManager.check()}
  openInfo({title:h.name,art:hiddenSvg(h,'big'),note:`Gizli nesne · ${S.hidden.length}/${HIDDEN.length} bulundu${fresh?' · Günlüğe eklendi':''}`,html:`<p>${esc(h.text)}</p>`});
}
function inspectItem(id){
  const it=ITEMS[id];if(!it)return;
  const art=it.flip?`<div class="flip" id="iFlip" tabindex="0" role="button" aria-label="Fotoğrafı çevir"><div class="flip-in"><div class="flip-f">${photoFront}</div><div class="flip-b"><p class="hand">Ben bu evde<br>yalnız değildim...</p></div></div></div>`:itemSvg(id,'big');
  openInfo({title:it.name,art,note:`Bulunduğu yer: ${it.where}`,html:`<p>${esc(it.desc)}</p>${it.doc&&S.docs.includes(it.doc)?docHtml(it.doc):''}`});
  const f=$('iFlip');if(f){const t=()=>{f.firstElementChild.classList.toggle('on');AudioManager.sfx('paper')};f.onclick=t;f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}}
}
const REC_TEXT=['Tamamen bozuk görüntü.','Siluetler görünmeye başlıyor.','Odanın ayrıntıları ortaya çıkıyor.','Profesör seçilebiliyor.','Sistem ekranı okunabiliyor.','Kayıt tamamen açıldı.'];
function watchRec(){const n=ProgressManager.solvedIn(1);AudioManager.sfx('static');openInfo({title:'Güvenlik kaydı',art:screenFrame(recArt(n),[280,184]),note:`Dosya bütünlüğü: %${n*20}`,html:`<p>${REC_TEXT[n]}</p>${n<5?'<p>Her doğru cevap kaydın %20’sini onarır.</p>':''}`})}
function openInventory(){
  $('invBody').innerHTML=S.inv.length?`<div class="invgrid">${InventoryManager.list().map(it=>`<button class="invcard" data-item="${it.id}">${itemSvg(it.id)}<span>${it.name}</span></button>`).join('')}</div><p class="small" style="margin-top:12px">İncelemek için bir nesneye dokun. Gizli nesneler: ${S.hidden.length}/${HIDDEN.length}</p>`
    :'<p class="invempty">Henüz bir nesne bulmadın. Hikâye ilerledikçe envanterin dolacak.</p>';
  $('invDlg').showModal();
}
function oranSpeak(){
  if(StoryManager.ui)return;
  const pool=ORAN_LINES[S.stage==='room'?S.level:3];AudioManager.sfx('beep');
  run(StoryManager.run([{who:S.stage==='room'&&S.level<2&&!S.seen.includes('ch3-intro')?'sys':'oran',text:pool[QuestionManager.rnd(0,pool.length-1)]}],'box'));
}

/* ---------- dedektif günlüğü ---------- */
const JTABS=['Hikâye','Mevcut Görev','Keşfedilen İpuçları','Mektuplar','Matematik Notları','Tamamlanan Görevler'];
let jTab=1;
function journalPage(t){
  const c=StoryManager.ctx(),empty=x=>`<p class="jempty">${x}</p>`;
  if(t===0)return S.seen.length?S.seen.filter(id=>LOG[id]).map(id=>`<div class="jent"><h3>${LOG[id].t}</h3><p>${esc(LOG[id].x(c))}</p></div>`).join(''):empty('Henüz bir hikâye kaydı yok.');
  if(t===1){const o=ProgressManager.objective();
    return `<div class="jent"><h3>${o.t}</h3><ul>${o.x.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="jent"><h3>Durum</h3><p>${S.stage==='room'?ROOMS[S.level].meter(ProgressManager.solvedIn(S.level))+' · ':''}Görev: ${ProgressManager.solvedCount()}/15 · Anahtar: ${S.keys}/3 · Gizli nesne: ${S.hidden.length}/${HIDDEN.length}</p></div>`}
  if(t===2){const cl=ProgressManager.clues();return cl.length?cl.map(x=>`<div class="jent${x.secret?' secret':''}"><h3>${x.t}</h3><p>${esc(x.x)}</p></div>`).join(''):empty('Henüz bir ipucu keşfetmedin. Görevleri çözdükçe ipuçları buraya yazılır.')}
  if(t===3)return S.docs.length?S.docs.filter(id=>DOCS[id]).map(id=>`<div class="jent"><h3>${DOCS[id].t}</h3>${docHtml(id)}</div>`).join(''):empty('Henüz bir mektup ya da not bulmadın.');
  if(t===4){const n=ProgressManager.mathNotes();return n.length?n.map(x=>`<div class="jent"><h3>${x.t}</h3><p>${x.x}</p></div>`).join(''):empty('Görevleri çözdükçe ilgili matematik notları burada açılır.')}
  const reach=S.stage==='room'?S.level:2;let h='';
  for(let r=0;r<=reach;r++){const R=ROOMS[r],st=S.R[r];h+=`<div class="jent"><h3>Bölüm ${r+1} · ${R.chapter}</h3><ul class="jlist">${R.tasks.map((x,i)=>`<li class="${st.solved[i]?'on':''}">${st.solved[i]?ic('check'):ic('lock')}<span>${R.items[i].name} · ${x.title}</span>${st.solved[i]?`<span class="dg">${st.code[i]}</span>`:'<span></span>'}</li>`).join('')}</ul></div>`}
  if(S.fin.solved.some(Boolean))h+=`<div class="jent"><h3>Final · Laboratuvar</h3><ul class="jlist">${FINAL.map((x,i)=>`<li class="${S.fin.solved[i]?'on':''}">${S.fin.solved[i]?ic('check'):ic('lock')}<span>${x.title}</span><span></span></li>`).join('')}</ul></div>`;
  return h;
}
function renderJournal(){
  $('jTabs').innerHTML=JTABS.map((n,i)=>`<button class="jtab" role="tab" id="jt${i}" aria-selected="${i===jTab}" aria-controls="jBody" tabindex="${i===jTab?0:-1}" data-t="${i}">${n}</button>`).join('');
  const b=$('jBody');b.innerHTML=journalPage(jTab);b.setAttribute('aria-labelledby','jt'+jTab);b.scrollTop=0;
}
function openJournal(){renderJournal();$('jDlg').showModal();AudioManager.sfx('paper')}
$('jTabs').addEventListener('click',e=>{const t=e.target.closest('.jtab');if(t){jTab=+t.dataset.t;renderJournal();$('jt'+jTab).focus()}});
$('jTabs').addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();jTab=(jTab+d+JTABS.length)%JTABS.length;renderJournal();$('jt'+jTab).focus()}});

/* ---------- başarımlar, öğrenme çıktıları ---------- */
const medal=a=>`<span class="med">${ic(a.icon)}</span>`;
function openAch(){
  $('achNote').textContent=`${AchievementManager.count()}/${ACHIEVEMENTS.length} başarım kazanıldı. Başarımlar bu cihazda kalıcıdır; yeni maceraya başlamak onları silmez.`;
  $('achBody').innerHTML=ACHIEVEMENTS.map(a=>{const on=AchievementManager.has(a.id);return `<div class="ach${on?' on':''}">${medal(a)}<div><b>${a.name}${on?'':' · kilitli'}</b><span>${a.desc}</span></div></div>`}).join('');
  $('achDlg').showModal();
}
function openOutcomes(){
  $('outBody').innerHTML=OUTCOMES.map(o=>`<div class="outsec"><h3>${o.t}</h3><span class="small">${o.topic}</span><ul>${o.x.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
  $('outDlg').showModal();
}

/* ---------- oyun sonu raporu ve başarı belgesi ---------- */
function showReport(celebrate){
  AchievementManager.check();SaveManager.save();
  const T=ProgressManager.topicStats(),F=ProgressManager.finalStats(),best=S.ends.includes('B')?'B':'A',other=best==='B'?'A':'B';
  const weak=Object.keys(T).filter(k=>T[k].pct!==null&&(T[k].pct<70||T[k].hints>=2));
  const got=ACHIEVEMENTS.filter(a=>AchievementManager.has(a.id));
  const tile=(b,t)=>`<div class="tile"><b>${b}</b><span>${t}</span></div>`;
  $('resultArt').innerHTML=best==='B'?houseArt({time:'dawn'}):houseArt({lit:['attic']});
  $('rCard').innerHTML=`<div class="rhead"><span class="rank">Dedektif raporu · ${esc(S.name)}</span><h1 id="rTitle" tabindex="-1">${ENDINGS[best].title}</h1>
<p>${best==='B'?'Profesör Atlas’ı kurtardın ve gizemi çözdün.':'Evden kaçtın ama profesör hâlâ içeride. Diğer sonu keşfedebilirsin.'}${S.ends.length===2?' İki sonu da keşfettin!':''}</p></div>
<div class="tiles">${tile(`${S.score}/150`,'Toplam puan')}${tile(ProgressManager.time(S.playMs),'Oyun süresi (dk:sn)')}${tile(`${ProgressManager.solvedCount()}/15`,'Çözülen temel soru')}${tile(`${S.first}/15`,'İlk denemede doğru')}${tile(ProgressManager.wrong(),'Yanlış deneme')}${tile(S.hints,'Kullanılan ipucu')}${tile(`${S.hidden.length}/${HIDDEN.length}`,'Gizli nesne')}${tile(`${S.keys}/3`,'Güvenlik anahtarı')}</div>
<section class="rsec"><h2>Konu bazlı performans</h2>${Object.keys(T).map(k=>{const o=T[k];return `<div class="topic"><span>${o.name}<small>${o.pct===null?'Ayrıntı yok':`${o.solved} doğru / ${o.att} deneme${o.hints?` · ${o.hints} ipucu`:''}`}</small></span><div class="tbar" role="img" aria-label="${o.name} doğruluk oranı ${o.pct===null?'bilinmiyor':'yüzde '+o.pct}"><i style="width:${o.pct||0}%"></i></div><b>${o.pct===null?'—':'%'+o.pct}</b></div>`}).join('')}
<p class="small">Doğruluk = doğru cevap sayısı ÷ toplam deneme sayısı (yalnızca 15 temel soru).${S.legacy?' Eski sürüm kaydından aktarılan bölümlerin deneme ayrıntısı bulunmadığı için o sorular hesaba katılmadı.':''}</p></section>
<section class="rsec"><h2>Final bulmacası (isteğe bağlı)</h2>${F.played?`<div class="topic"><span>Üç aşamalı son kod<small>${F.solved}/3 aşama · ${F.att} deneme${F.hints?` · ${F.hints} ipucu`:''} · +${S.finScore} bonus puan</small></span><div class="tbar" role="img" aria-label="Final doğruluk oranı yüzde ${F.pct}"><i style="width:${F.pct}%"></i></div><b>%${F.pct}</b></div>`:'<p>Final bulmacasını henüz çözmedin. Profesörü kurtarmayı seçersen oran, doğru orantı ve ters orantıyı birleştiren üç aşamalı bir bulmaca seni bekliyor.</p>'}</section>
<section class="rsec"><h2>Sana özel öneriler</h2><ul class="advice">${weak.length?weak.map(k=>`<li>${ic('bulb')}<span><b>${T[k].name}:</b> ${ADVICE[k]}</span></li>`).join(''):`<li>${ic('star')}<span>Bütün konularda güçlü bir performans gösterdin. ${S.hints?'İpuçlarını da yerinde kullandın.':'Üstelik hiç ipucuna ihtiyaç duymadın.'} Kendi oran problemlerini yazıp bir arkadaşına sormayı dene!</span></li>`}</ul></section>
<section class="rsec"><h2>Kazanılan başarımlar <small class="small">${got.length}/${ACHIEVEMENTS.length}</small></h2><div class="achgrid">${got.length?got.map(a=>`<div class="ach on">${medal(a)}<div><b>${a.name}</b><span>${a.desc}</span></div></div>`).join(''):'<p>Henüz başarım yok.</p>'}</div></section>
<section class="rsec"><h2>Tamamladığın öğrenme çıktıları</h2><ul class="goals">${OUTCOMES.filter((o,i)=>i<3||F.solved===3).map(o=>`<li>${ic('check')}<span><b>${o.t}:</b> ${o.x.join(' ')}</span></li>`).join('')}</ul></section>
<div class="rbtns"><button class="btn big gold" id="rCert">${ic('print')}Başarı Belgesini İndir</button><button class="btn big" id="rOther">${ic('door')}${S.ends.length===2?'Sonları Yeniden İzle':'Diğer Sonu Keşfet'}</button><button class="btn big soft" id="rAgain">${ic('redo')}Tekrar Oyna</button><button class="btn big soft" id="rAch">${ic('trophy')}Başarımlar</button><button class="btn big soft" id="rMenu">${ic('home')}Ana Menü</button></div>`;
  $('rCert').onclick=openCert;$('rAch').onclick=openAch;$('rMenu').onclick=showMenu;$('rAgain').onclick=()=>$('confDlg').showModal();
  $('rOther').onclick=()=>{
    if(other==='A'&&!S.ends.includes('A'))return run(endingA());
    S.stage='door';S.sub='choice';SaveManager.save();run(enterDoor());
  };
  document.documentElement.dataset.room='3';show('result');
  AudioManager.ambient(best==='B'?'morning':'rainlight');AudioManager.music(best==='B'?'final':'calm');
  if(celebrate&&best==='B'){confetti();AudioManager.sfx('win')}
  $('rTitle').focus({preventScroll:true});
}
function openCert(){
  const best=S.ends.includes('B')?'B':'A',d=new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
  $('certPage').innerHTML=`<svg viewBox="0 0 60 30" aria-hidden="true"><use href="#k-gold"/></svg><h1>BAŞARI BELGESİ</h1><p>Bu belge,</p><div class="cname">${esc(S.name)}</div>
<p><b>Evden Kaçış: Kayıp Profesörün Sırrı</b> adlı matematik macerasında oran, doğru orantı ve ters orantı problemlerini çözerek <b>“${ENDINGS[best].short}”</b> sonuna ulaştığı için verilmiştir.</p>
<p>Puan: <b>${S.score}/150</b>${S.finScore?` + ${S.finScore} bonus`:''} · İlk denemede doğru: <b>${S.first}/15</b> · Başarım: <b>${AchievementManager.count()}/${ACHIEVEMENTS.length}</b></p>
<div class="cfoot"><span>${d}</span><span><span class="csign">Prof. Atlas</span><br>Proje ORAN · Baş Araştırmacı</span></div>`;
  $('cert').hidden=false;$('certPrint').focus({preventScroll:true});
}
$('certPrint').innerHTML=`${ic('print')}Yazdır / PDF olarak kaydet`;$('certClose').innerHTML=`${ic('x')}Kapat`;
$('certPrint').onclick=()=>{try{window.print()}catch(e){toast('Yazdırma penceresi açılamadı. Tarayıcının Yazdır menüsünü kullanabilirsin.')}};
$('certClose').onclick=()=>{$('cert').hidden=true;const b=$('rCert');if(b)b.focus({preventScroll:true})};
function confetti(){
  if(reduced())return;const box=$('confetti'),cols=['#F2C14E','#F5AE99','#BCE7D5','#BBDCF8','#D9CEF5','#3EC1B8'];box.innerHTML='';
  for(let i=0;i<80;i++){const p=document.createElement('i');p.style.cssText=`left:${Math.random()*100}%;background:${cols[i%6]};animation-delay:${(Math.random()*.9).toFixed(2)}s;--r:${(Math.random()*720-360)|0}deg;--x:${(Math.random()*140-70)|0}px;width:${(6+Math.random()*6)|0}px;height:${(10+Math.random()*8)|0}px`;box.append(p)}
  setTimeout(()=>box.innerHTML='',4500);
}

/* ---------- ayarlar ---------- */
function syncSettings(){
  const set=(id,v)=>$(id).setAttribute('aria-checked',!!v);
  set('swMus',settings.music);set('swSfx',settings.sfx);set('swTts',settings.tts);set('swMot',reduced());set('swSnd0',settings.music&&settings.sfx);
  $('volRange').value=Math.round(settings.vol*100);$('volTxt').textContent=`%${Math.round(settings.vol*100)}`;
  $('ttsRow').hidden=!AudioManager.ttsOk();
  document.documentElement.dataset.motion=reduced()?'reduce':'full';
  AudioManager.configure({sfx:settings.sfx,music:settings.music,vol:settings.vol,tts:settings.tts});
}
const flipSetting=k=>()=>{settings[k]=!settings[k];saveSettings();AudioManager.arm();syncSettings();if(k==='sfx'&&settings.sfx)AudioManager.sfx('ok');if(k==='tts'&&!settings.tts)AudioManager.hush()};
$('swMus').onclick=flipSetting('music');$('swSfx').onclick=flipSetting('sfx');$('swTts').onclick=flipSetting('tts');
$('swSnd0').onclick=()=>{const on=!(settings.music&&settings.sfx);settings.music=settings.sfx=on;saveSettings();AudioManager.arm();syncSettings();if(on)AudioManager.sfx('ok')};
$('swMot').onclick=()=>{settings.reduce=!reduced();saveSettings();syncSettings()};
$('volRange').oninput=e=>{settings.vol=e.target.value/100;saveSettings();syncSettings()};
$('volRange').onchange=()=>AudioManager.sfx('tap');

/* ---------- olaylar ---------- */
const closer=(dlg,...ids)=>ids.forEach(id=>$(id).onclick=()=>$(dlg).close());
closer('jDlg','jX');closer('invDlg','invX');closer('infoDlg','iX','iOk');closer('hDlg','hX','hOk');closer('outDlg','outX');closer('achDlg','achX');closer('setDlg','setX','setOk');closer('confDlg','confNo');closer('nameDlg','nameNo');
$('newBtn').onclick=()=>{AudioManager.arm();if(SaveManager.load())$('confDlg').showModal();else askName()};
$('contBtn').onclick=()=>{AudioManager.arm();resume()};
$('confYes').onclick=()=>{$('confDlg').close();if($('setDlg').open)$('setDlg').close();askName()};
$('nameForm').addEventListener('submit',e=>{e.preventDefault();$('nameDlg').close();AudioManager.arm();startNew($('nameIn').value)});
$('mHelp').onclick=$('tHelp').onclick=()=>{$('hDlg').showModal();$('hOk').focus({preventScroll:true})};
$('mOut').onclick=openOutcomes;$('mAch').onclick=openAch;
$('mSet').onclick=$('tSet').onclick=()=>{syncSettings();$('setRestart').hidden=view==='menu';$('setDlg').showModal()};
$('setRestart').onclick=()=>$('confDlg').showModal();
$('tJournal').onclick=openJournal;$('tBag').onclick=openInventory;$('tHome').onclick=showMenu;
$('cineSkip').onclick=$('stSkip').onclick=()=>StoryManager.skip();
$('stDlg').addEventListener('cancel',e=>{e.preventDefault();if(StoryManager.typing)StoryManager.typing()});
$('hots').addEventListener('click',e=>{
  const b=e.target.closest('.hot');if(!b||busy)return;
  if(b.id==='doorHot')return run(placeKeys());
  if(b.id==='panelHot'){const i=S.fin.solved.findIndex(d=>!d);return i<0?submitCode():openCard('final',i)}
  if(b.id==='oranHot')return oranSpeak();
  if(b.dataset.h)return findHidden(b.dataset.h);
  openCard('room',+b.dataset.i);
});
const hl=(e,on)=>{const b=e.target.closest('.hot[data-i]'),o=b&&$('scene').querySelector('#ob'+b.dataset.i);if(o)o.classList.toggle('hl',on)};
$('hots').addEventListener('pointerover',e=>hl(e,true));$('hots').addEventListener('pointerout',e=>hl(e,false));
$('hots').addEventListener('focusin',e=>hl(e,true));$('hots').addEventListener('focusout',e=>hl(e,false));
$('side').addEventListener('click',e=>{
  const t=e.target.closest('.task'),it=e.target.closest('[data-item]');
  if(t)return t.dataset.f!==undefined?openCard('final',+t.dataset.f):openCard('room',+t.dataset.i);
  if(it)return inspectItem(it.dataset.item);
  if(e.target.closest('#safeBtn'))return openSafe();
  if(e.target.closest('#doorBtn'))return run(placeKeys());
  if(e.target.closest('#finBtn'))return submitCode();
  if(e.target.closest('#recBtn'))watchRec();
});
$('invBody').addEventListener('click',e=>{const it=e.target.closest('[data-item]');if(it)inspectItem(it.dataset.item)});
$('side').addEventListener('pointerover',e=>{const t=e.target.closest('.task[data-i]');$('scene').querySelectorAll('.obj.hl').forEach(o=>o.classList.remove('hl'));const o=t&&$('scene').querySelector('#ob'+t.dataset.i);if(o)o.classList.add('hl')});
$('side').addEventListener('pointerleave',()=>$('scene').querySelectorAll('.obj.hl').forEach(o=>o.classList.remove('hl')));
const setVvh=()=>document.documentElement.style.setProperty('--vvh',(window.visualViewport?visualViewport.height:innerHeight)+'px');
if(window.visualViewport)visualViewport.addEventListener('resize',setVvh);
addEventListener('resize',()=>{setVvh();fit()});
addEventListener('pointerdown',()=>AudioManager.arm(),{passive:true});addEventListener('keydown',()=>AudioManager.arm());
document.addEventListener('visibilitychange',()=>{lastTick=Date.now();if(document.visibilityState==='hidden'){SaveManager.save();AudioManager.hush()}});
const mq=matchMedia('(prefers-reduced-motion: reduce)');if(mq.addEventListener)mq.addEventListener('change',syncSettings);
AchievementManager.onGrant=a=>{toast(`Başarım kazanıldı: ${a.name}`,{icon:ic('trophy'),ms:4600});AudioManager.sfx('ach')};
const bagPop=()=>{const b=$('tBag');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};
InventoryManager.onAdd=(id,quiet)=>{renderInv(id);if(quiet)return;toast(`Envantere eklendi: ${ITEMS[id].name}`,{icon:itemSvg(id)});AudioManager.sfx('item');bagPop()};

/* ---------- başlatma ---------- */
buildSprite();setVvh();
SURF.cine=DialogueManager.make($('cineUi'),$('cineArt'),'cine');
SURF.box=DialogueManager.make($('stBox'),null,'box');
$('menuArt').innerHTML=houseArt({flick:'ur'});
$('newBtn').innerHTML=`${ic('key')}Yeni Macera`;
$('mHelp').innerHTML=`${ic('help')}Nasıl Oynanır?`;$('mOut').innerHTML=`${ic('list')}Öğrenme Çıktıları`;$('mAch').innerHTML=`${ic('trophy')}Başarımlar`;$('mSet').innerHTML=`${ic('gear')}Ayarlar`;
$('nameGo').innerHTML=`${ic('play')}Maceraya Başla`;$('setRestart').innerHTML=`${ic('redo')}Yeni macera`;
$('cineSkip').innerHTML=$('stSkip').innerHTML=`${ic('skip')}Hikâyeyi geç`;
[['tJournal','book','Günlük'],['tHelp','help','Yardım'],['tSet','gear','Ayarlar'],['tHome','home','Menü']].forEach(([id,i,l])=>{$(id).innerHTML=ic(i);$(id).dataset.l=l});
$('tBag').dataset.l='Envanter';$('tBag').innerHTML=ic('bag');
['qX','sX','jX','invX','iX','hX','outX','achX','setX'].forEach(id=>$(id).innerHTML=ic('x'));
syncSettings();showMenu();
