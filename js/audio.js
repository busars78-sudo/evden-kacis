/* Evden Kaçış V3 – AudioManager
   Bütün sesler Web Audio API ile tarayıcıda üretilir; ses dosyası ve telifli içerik yoktur.
   Sesler varsayılan olarak kapalıdır ve yalnızca bir kullanıcı etkileşiminden sonra başlar.
   Web Audio ya da konuşma sentezi desteklenmiyorsa oyun sessizce çalışmaya devam eder. */
const AudioManager={
  ctx:null,master:null,sfxG:null,ambG:null,cfg:{sfx:false,music:false,vol:.7,tts:false},
  ambName:null,ambNodes:[],ambTimers:[],musName:null,musTimer:null,_noise:null,armed:false,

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
  ambient(name){
    this.ambName=name;this.stopAmb();
    if(!this.cfg.music||!name||!this.unlock())return;
    try{
      const tick=()=>this.burst(this.ambG,.03,{f:3000,type:'highpass',g:.02});
      const wind=()=>{const g=this.loopNoise('lowpass',380,.02);this.every(2600,()=>{const t=this.ctx.currentTime;g.gain.linearRampToValueAtTime(.012+Math.random()*.03,t+2.4)})};
      ({
        storm:()=>{this.loopNoise('highpass',1400,.045);wind()},
        rainlight:()=>{this.loopNoise('highpass',1800,.02);wind()},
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
