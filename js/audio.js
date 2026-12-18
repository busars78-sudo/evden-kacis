/* Evden Kaçış V3 – AudioManager
   Bütün sesler Web Audio API ile tarayıcıda üretilir; ses dosyası ve telifli içerik yoktur.
   Sesler varsayılan olarak kapalıdır ve yalnızca bir kullanıcı etkileşiminden sonra başlar.
   Web Audio ya da konuşma sentezi desteklenmiyorsa oyun sessizce çalışmaya devam eder. */
const AudioManager={
  ctx:null,master:null,sfxG:null,ambG:null,cfg:{sfx:false,music:false,vol:.7,tts:false},
  ambName:null,ambNodes:[],ambTimers:[],musName:null,musTimer:null,_noise:null,_rain:null,armed:false,

  configure(cfg){Object.assign(this.cfg,cfg);if(this.master)this.master.gain.value=this.cfg.vol;this.refresh()},
  /* İlk kullanıcı etkileşiminde çağrılır; ondan önce hiçbir ses bağlamı oluşturulmaz. */
  arm(){if(this.armed)return;this.armed=true;this.refresh()},
  unlock(){
    if(!this.armed||(!this.cfg.sfx&&!this.cfg.music))return false;
    try{
      if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
        this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=this.cfg.vol;this.master.connect(this.ctx.destination);
        this.sfxG=this.ctx.createGain();this.sfxG.connect(this.master);this.ambG=this.ctx.createGain();this.ambG.connect(this.master)}
      if(this.ctx.state==='suspended')this.ctx.resume();
      return true;
    }catch(e){return false}
  },
  noise(){
    if(this._noise)return this._noise;
    const n=this.ctx.sampleRate*2,b=this.ctx.createBuffer(1,n,this.ctx.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    return this._noise=b;
  },
  tone(dest,f,d,o={}){
    const c=this.ctx,t=c.currentTime+(o.at||0),osc=c.createOscillator(),g=c.createGain();
    osc.type=o.type||'sine';osc.frequency.setValueAtTime(f,t);if(o.to)osc.frequency.exponentialRampToValueAtTime(o.to,t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.g||.14,t+(o.attack||.015));g.gain.exponentialRampToValueAtTime(.0001,t+d);
    osc.connect(g).connect(dest);osc.start(t);osc.stop(t+d+.05);
  },
  burst(dest,d,o={}){
    const c=this.ctx,t=c.currentTime+(o.at||0),src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
    src.buffer=this.noise();src.loop=true;f.type=o.type||'lowpass';f.frequency.setValueAtTime(o.f||800,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.g||.1,t+(o.attack||.02));g.gain.exponentialRampToValueAtTime(.0001,t+d);
    src.connect(f).connect(g).connect(dest);src.start(t);src.stop(t+d+.05);
  },
  seq(notes,o={}){let at=o.at||0;for(const[f,d]of notes){this.tone(this.sfxG,f,d,{...o,at});at+=d*.8}},

  /* Kısa ses efektleri */
  sfx(name){
    if(!this.cfg.sfx||!this.unlock())return;
    try{
      const S=this.sfxG,T=(f,d,o)=>this.tone(S,f,d,o),N=(d,o)=>this.burst(S,d,o);
      ({
        tap:()=>T(660,.06,{g:.08}),
        ok:()=>this.seq([[523,.1],[784,.18]]),
        digit:()=>this.seq([[880,.08],[1175,.16]],{g:.1}),
        soft:()=>this.seq([[392,.12],[349,.16]],{g:.07}),
        hint:()=>this.seq([[740,.08],[988,.14]],{g:.07}),
        safe:()=>{N(.12,{f:1800,type:'highpass',g:.08});this.seq([[262,.12],[392,.1],[523,.22]],{at:.1})},
        key:()=>this.seq([[784,.08],[988,.08],[1319,.24]],{g:.12}),
        item:()=>this.seq([[659,.07],[880,.07],[1175,.16]],{g:.09}),
        chapter:()=>this.seq([[523,.12],[659,.12],[784,.12],[1047,.14],[1319,.36]],{g:.12}),
        doorOpen:()=>{N(.7,{f:300,to:1100,g:.12,attack:.2});T(170,.6,{type:'sawtooth',to:120,g:.025})},
        doorClose:()=>{T(95,.3,{to:45,g:.3});N(.08,{f:900,g:.1})},
        lock:()=>{N(.04,{f:2500,type:'highpass',g:.14});N(.05,{f:1800,type:'highpass',g:.14,at:.14})},
        paper:()=>{N(.16,{f:3200,type:'bandpass',g:.07});N(.2,{f:2400,type:'bandpass',g:.06,at:.14})},
        beep:()=>{T(880,.07,{type:'square',g:.04});T(1175,.09,{type:'square',g:.04,at:.1})},
        static:()=>N(.7,{f:2600,type:'highpass',g:.06}),
        thunder:()=>N(2.6,{f:160,to:60,g:.4,attack:.12}),
        alert:()=>this.seq([[587,.14],[440,.14],[587,.14],[440,.2]],{type:'triangle',g:.07}),
        powerdown:()=>T(440,1.3,{to:70,type:'triangle',g:.1}),
        ach:()=>this.seq([[784,.08],[1047,.08],[1319,.08],[1568,.3]],{g:.1}),
        win:()=>this.seq([[523,.14],[659,.14],[784,.14],[1047,.2],[784,.12],[1047,.5]],{g:.13})
      }[name]||(()=>{}))();
    }catch(e){}
  },

  /* Ortam sesi: her mekânın kendine özgü hafif bir arka planı vardır. */
  stopAmb(){this.ambNodes.forEach(n=>{try{n.stop()}catch(e){}try{n.disconnect()}catch(e){}});this.ambNodes=[];this.ambTimers.forEach(clearInterval);this.ambTimers=[]},
  loopNoise(type,f,g){const c=this.ctx,src=c.createBufferSource(),fl=c.createBiquadFilter(),gn=c.createGain();src.buffer=this.noise();src.loop=true;fl.type=type;fl.frequency.value=f;gn.gain.value=g;src.connect(fl).connect(gn).connect(this.ambG);src.start();this.ambNodes.push(src,gn);return gn},
  hum(f,g,type='sine'){const c=this.ctx,o=c.createOscillator(),gn=c.createGain();o.type=type;o.frequency.value=f;gn.gain.value=g;o.connect(gn).connect(this.ambG);o.start();this.ambNodes.push(o,gn)},
  every(ms,fn){this.ambTimers.push(setInterval(()=>{if(this.ctx&&this.ctx.state==='running')try{fn()}catch(e){}},ms))},
  /* Sağanak yağmur dokusu. Bir kez üretilir, döngüyle çalınır; özgün sentezdir, kayıt değildir.
     Zemin: pembe ve beyaz gürültü karışımı. Üstünde binlerce damla: kısa ve parlak küçük damlalar,
     suya düşüp tınlayan yakın damlalar ve zemine çarpan iri damlaların sıçraması.
     İki kanal ayrı üretilir; baş ve son birbirine geçişli olduğu için döngü yeri duyulmaz. */
  rainBuf(){
    if(this._rain)return this._rain;
    const sr=this.ctx.sampleRate,SEC=8,N=Math.floor(sr*SEC),F=Math.floor(sr*.08),b=this.ctx.createBuffer(2,N,sr),R=Math.random;
    let sum=0;
    for(let ch=0;ch<2;ch++){
      const d=b.getChannelData(ch),x=new Float32Array(N+F);
      let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
      for(let i=0;i<N+F;i++){
        const w=R()*2-1;
        b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;b3=.8665*b3+w*.3104856;b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;
        x[i]=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.085+w*.11;b6=w*.115926;
      }
      for(let i=0;i<N;i++){if(i<F){const k=i/F;d[i]=x[i]*Math.sqrt(k)+x[N+i]*Math.sqrt(1-k)}else d[i]=x[i]}
      for(let n=SEC*460;n--;){
        const p=Math.floor(R()*N),tau=sr*(.0004+R()*.0022),L=Math.floor(tau*4),q=Math.exp(-1/tau),al=.2+R()*.7;let y=0,e=.045+.38*Math.pow(R(),3);
        for(let k=0;k<L;k++){y+=al*(R()*2-1-y);d[(p+k)%N]+=y*e;e*=q}
      }
      for(let n=SEC*145;n--;){
        const p=Math.floor(R()*N),tau=sr*(.002+R()*.006),L=Math.floor(tau*4),q=Math.exp(-1/tau),f=2*Math.PI*(700+R()*3000)/sr,gl=R()*.35/L;let ph=0,e=.035+.68*Math.pow(R(),4);
        for(let k=0;k<L;k++){ph+=f*(1+gl*k);d[(p+k)%N]+=Math.sin(ph)*e*Math.min(1,k/8);e*=q}
      }
      for(let n=SEC*24;n--;){
        const p=Math.floor(R()*N),tau=sr*(.008+R()*.014),L=Math.floor(tau*4),q=Math.exp(-1/tau),al=.15+R()*.35;let lp=0,e=.11+.55*R()*R();
        for(let k=0;k<L;k++){const w=R()*2-1;lp+=al*(w-lp);d[(p+k)%N]+=(w-lp)*e*Math.min(1,k/90);e*=q}
      }
      for(let i=0;i<N;i++)sum+=d[i]*d[i];
    }
    const s=.2/Math.sqrt(sum/(2*N));
    for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<N;i++)d[i]=Math.tanh(d[i]*s)}
    return this._rain=b;
  },
  /* Yağmur: aynı dokunun iki katmanı farklı hızda çalar (tekrar duyulmaz), süzgeçler sesi biçimlendirir,
     iki yavaş salınım şiddeti hafifçe dalgalandırır. Yalnızca ev dışındaki sahnelerde çalar. */
  rain(level){
    const c=this.ctx,hp=c.createBiquadFilter(),pk=c.createBiquadFilter(),lo=c.createBiquadFilter(),out=c.createGain();
    hp.type='highpass';hp.frequency.value=150;hp.Q.value=.5;
    pk.type='peaking';pk.frequency.value=2600;pk.Q.value=.7;pk.gain.value=2;
    lo.type='lowpass';lo.frequency.value=8000;lo.Q.value=.5;out.gain.value=level;
    hp.connect(pk).connect(lo).connect(out).connect(this.ambG);
    [[1,0,1],[.88,3.1,.8]].forEach(([rate,off,g])=>{const s=c.createBufferSource(),gn=c.createGain();s.buffer=this.rainBuf();s.loop=true;s.playbackRate.value=rate;gn.gain.value=g;s.connect(gn).connect(hp);s.start(0,off);this.ambNodes.push(s,gn)});
    [[.071,.13],[.113,.08]].forEach(([f,dp])=>{const l=c.createOscillator(),lg=c.createGain();l.frequency.value=f;lg.gain.value=level*dp;l.connect(lg).connect(out.gain);l.start();this.ambNodes.push(l,lg)});
    this.ambNodes.push(hp,pk,lo,out);
  },
  ambient(name){
    this.ambName=name;this.stopAmb();
    if(!this.cfg.music||!name||!this.unlock())return;
    try{
      const tick=()=>this.burst(this.ambG,.03,{f:3000,type:'highpass',g:.02});
      const wind=()=>{const g=this.loopNoise('lowpass',380,.02);this.every(2600,()=>{const t=this.ctx.currentTime;g.gain.linearRampToValueAtTime(.012+Math.random()*.03,t+2.4)})};
      /* Yağmur yalnızca dışarıda duyulur (menü, açılış, evden çıkış). Evin içinde her odanın kendi hafif sesi vardır. */
      ({
        storm:()=>{this.rain(.22);wind()},
        rainlight:()=>{this.rain(.1);wind()},
        indoor:()=>{this.loopNoise('lowpass',650,.03);this.every(1000,tick)},
        room0:()=>{this.loopNoise('lowpass',650,.028);this.hum(55,.02);this.hum(110,.006)},
        room1:()=>{this.loopNoise('lowpass',650,.028);this.every(1000,tick)},
        room2:()=>{this.loopNoise('lowpass',650,.024);this.hum(180,.004,'triangle');this.loopNoise('bandpass',2400,.004)},
        morning:()=>{this.every(1300,()=>{const f=2200+Math.random()*1400;this.tone(this.ambG,f,.12,{to:f*1.25,g:.03});if(Math.random()>.5)this.tone(this.ambG,f*1.1,.1,{to:f*1.3,g:.025,at:.16})})}
      }[name]||(()=>{}))();
    }catch(e){}
  },
  /* Hafif müzik: yavaş bir arpej döngüsü (gizem için minör, final için majör). */
  music(name){
    this.musName=name;clearInterval(this.musTimer);this.musTimer=null;
    if(!this.cfg.music||!name||!this.unlock())return;
    const scale=name==='final'?[262,330,392,523,392,330,440,523]:[220,262,330,392,330,262,196,247];let i=0;
    const play=()=>{if(!this.ctx||this.ctx.state!=='running')return;try{const f=scale[i++%scale.length];this.tone(this.ambG,f,1.6,{g:.028,attack:.3});this.tone(this.ambG,f*2,1.2,{type:'triangle',g:.008,attack:.3})}catch(e){}};
    play();this.musTimer=setInterval(play,name==='final'?520:1100);
  },
  refresh(){this.ambient(this.ambName);this.music(this.musName)},

  /* İsteğe bağlı metin seslendirme */
  ttsOk(){return typeof window!=='undefined'&&'speechSynthesis'in window&&typeof SpeechSynthesisUtterance==='function'},
  speak(text){
    if(!this.cfg.tts||!this.ttsOk())return;
    try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(text).replace(/[“”"]/g,''));u.lang='tr-TR';u.rate=1;u.volume=Math.min(1,this.cfg.vol+.2);speechSynthesis.speak(u)}catch(e){}
  },
  hush(){if(this.ttsOk())try{speechSynthesis.cancel()}catch(e){}}
};
