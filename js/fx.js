// Sonido, música, confeti y animaciones de la plataforma
const FX=(()=>{
  let ac=null,master=null,musicG=null,muted=false,music=false,musicTimer=null;
  try{muted=localStorage.getItem('asp_mute')==='1';music=localStorage.getItem('asp_music')!=='0'}catch(e){}
  // Un solo AudioContext para toda la página (los juegos lo comparten, ver games/common.js).
  // Arreglo del corte de música:
  //  · En el celular, 'pointerdown' NO cuenta como gesto que permita encender el audio; sí 'pointerup', 'touchend' y 'click'.
  //  · Si iOS deja el audio 'interrupted' (bloqueo de pantalla, llamada, otro audio) o 'suspended', se reanuda en el siguiente gesto o al volver a la página.
  //  · Ya no se crean otros AudioContext dentro de los juegos, que eran los que dejaban mudo el de la página.
  let paused=false,level=.12;
  function init(){
    if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=muted?0:.4;master.connect(ac.destination);musicG=ac.createGain();musicG.gain.value=paused?0:level;musicG.connect(master);
        ac.onstatechange=()=>{if(ac.state==='running'&&music)startMusic()}}catch(e){ac=null;return}}
    if(ac.state!=='running'){try{const r=ac.resume();r&&r.catch&&r.catch(()=>{})}catch(e){}}
    if(music)startMusic();
  }
  ['pointerdown','pointerup','touchend','click','keydown'].forEach(ev=>addEventListener(ev,init,{capture:true,passive:true}));
  const wake=()=>{if(ac&&!document.hidden&&ac.state!=='running'){try{const r=ac.resume();r&&r.catch&&r.catch(()=>{})}catch(e){}}};
  document.addEventListener('visibilitychange',wake);addEventListener('pageshow',wake);addEventListener('focus',wake);
  function tone(f,d=.08,type='square',v=.25,f2,at=0,dest){
    if(!ac||muted)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();
    o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(dest||master);o.start(t);o.stop(t+d+.03);
  }
  function noise(d=.2,v=.25,hp=0,at=0){
    if(!ac||muted)return;const n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);
    for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);
    const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v;
    if(hp){const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=hp;s.connect(f);f.connect(g)}else s.connect(g);g.connect(master);s.start(ac.currentTime+at);
  }
  const S={
    click:()=>tone(720,.04,'square',.15),
    tab:()=>{tone(520,.05,'triangle',.2);tone(780,.06,'triangle',.2,0,.05)},
    whoosh:()=>noise(.35,.18,1200),
    coin:()=>{tone(988,.06);tone(1319,.2,'square',.25,0,.06)},
    good:()=>[659,784,1046].forEach((f,i)=>tone(f,.1,'square',.2,0,i*.07)),
    bad:()=>tone(220,.3,'sawtooth',.2,110),
    fanfare:()=>[[523,.12],[523,.12],[523,.12],[659,.32],[587,.12],[659,.12],[784,.6]].reduce((t,[f,d])=>{tone(f,d,'square',.22,0,t);tone(f/2,d,'triangle',.18,0,t);return t+d*.95},0),
    drum:(dur=2.2)=>{for(let t=0;t<dur;t+=.045)noise(.04,.12+t/dur*.2,300,t)},
    thud:()=>{tone(110,.25,'sine',.5,55);noise(.12,.3,0)},
    sparkle:()=>[1568,2093,2637,3136].forEach((f,i)=>tone(f,.08,'triangle',.12,0,i*.05)),
  };
  // Villancicos clásicos en lista aleatoria (js/carols.js)
  let carol=null;
  function startMusic(){if(!ac||!window.Carols)return;if(!carol)carol=Carols.player(ac,musicG);if(!carol.playing)carol.start()}
  function playSong(id,lock){if(!music||!ac||!window.Carols)return;if(!carol)carol=Carols.player(ac,musicG);carol.stop();carol.start(id,lock)}
  function stopMusic(){if(carol)carol.stop()}
  function toggleMusic(){init();music=!music;try{localStorage.setItem('asp_music',music?'1':'0')}catch(e){}music?startMusic():stopMusic();return music}
  function toggleMute(){init();muted=!muted;if(master)master.gain.value=muted?0:.4;try{localStorage.setItem('asp_mute',muted?'1':'0')}catch(e){}return muted}
  function pauseMusic(p){paused=!!p;if(musicG)musicG.gain.setTargetAtTime(paused?0:level,ac.currentTime,.05)}
  // volumen/canción especial (evento de Navidad); null vuelve a lo normal
  function musicLevel(v,song,lock){level=v==null?.12:v;if(musicG&&ac)musicG.gain.setTargetAtTime(paused?0:level,ac.currentTime,.8);if(song)playSong(song,lock);else if(v==null&&carol&&ac){carol.stop();carol.start()}}
  function ctx(){init();return ac?{ac,out:master}:null}

  // ---------- confeti ----------
  const cv=document.createElement('canvas');cv.id='confetti';cv.setAttribute('aria-hidden','true');
  Object.assign(cv.style,{position:'fixed',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:60});
  let parts=[],raf=0;
  addEventListener('DOMContentLoaded',()=>document.body.appendChild(cv));
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function confetti(n=120,x=.5,y=.35){
    if(reduce)return;const w=cv.width=innerWidth,h=cv.height=innerHeight;
    for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=4+Math.random()*9;parts.push({x:w*x,y:h*y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-6,c:['#f8d030','#e04848','#3870e0','#40b050','#f878b8','#fff'][i%6],r:Math.random()*6,vr:Math.random()*.4-.2,s:4+Math.random()*5,t:0})}
    if(!raf)raf=requestAnimationFrame(step);
  }
  function step(){const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);
    parts=parts.filter(p=>{p.t++;p.vy+=.25;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);g.restore();return p.y<cv.height+20&&p.t<400});
    raf=parts.length?requestAnimationFrame(step):0;if(!raf)g.clearRect(0,0,cv.width,cv.height)}

  // ---------- contador animado ----------
  function count(el,to,dur=900){const from=+el.dataset.v||0;el.dataset.v=to;if(reduce||from===to){el.textContent=to;return}
    const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));el.textContent=v;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

  return{init,S,playSong,toggleMusic,toggleMute,pauseMusic,musicLevel,ctx,confetti,count,get muted(){return muted},get music(){return music},sleep:ms=>new Promise(r=>setTimeout(r,reduce?Math.min(ms,150):ms))};
})();
