// Utilidades compartidas por los juegos del Amigo Secreto Pixel
const PX=(()=>{
  const $=id=>document.getElementById(id);
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const clamp=(v,a,b)=>v<a?a:v>b?b:v;
  const Q=new URLSearchParams(window.__Q||location.search);
  const mode=Q.get('mode')==='challenge'?'challenge':'solo';
  const vs=Q.get('vs')||'';
  let look=null;try{look=JSON.parse(Q.get('look')||'null')}catch(e){}
  let finished=false;
  // ---- canvas de resolución baja con escala entera ----
  function canvas(cv,W,onResize){
    const o={cv,g:cv.getContext('2d'),W,H:300,S:1};
    function fit(skip){
      const r=cv.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
      o.S=Math.max(1,Math.round(r.width*dpr/W));
      o.H=Math.max(200,Math.floor(r.height*dpr/o.S));
      cv.width=W*o.S;cv.height=o.H*o.S;
      o.g.setTransform(o.S,0,0,o.S,0,0);o.g.imageSmoothingEnabled=false;
      if(!skip&&onResize)onResize(o);
    }
    o.fit=fit;addEventListener('resize',()=>fit());fit(true);
    // texto nítido: se dibuja a la resolución real de la pantalla y no a la del pixel art
    const g=o.g,raw=g.fillText.bind(g);
    g.fillText=function(s,x,y){const m=g.getTransform(),sc=Math.hypot(m.a,m.b);if(sc<=1.01)return raw(s,x,y);const f=g.font;g.save();g.setTransform(1,0,0,1,0,0);g.font=f.replace(/([\d.]+)px/,(_,n)=>(n*sc)+'px');raw(s,m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f);g.restore()};
    o.pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*o.H}};
    return o;
  }
  function spr(rows,pal,flip){
    const w=Math.max(...rows.map(r=>r.length)),h=rows.length,c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d');
    rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const k=r[x];if(k==='.'||!pal[k])continue;g.fillStyle=pal[k];g.fillRect(flip?w-1-x:x,y,1,1)}});
    return c;
  }
  // ---- audio ----
  let ac=null,master=null,muted=false;
  try{muted=localStorage.getItem('asp_mute')==='1'}catch(e){}
  function initAudio(){
    if(ac){if(ac.state==='suspended')ac.resume();return}
    try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=muted?0:.35;master.connect(ac.destination)}catch(e){ac=null}
  }
  addEventListener('pointerdown',initAudio,true);
  function beep(f,d=.08,type='square',v=.3,f2,delay=0,dest){
    if(!ac||muted)return;const t=ac.currentTime+delay,o=ac.createOscillator(),gn=ac.createGain();
    o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
    gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(gn);gn.connect(dest||master);o.start(t);o.stop(t+d+.02);
  }
  function noise(d=.2,v=.3,hp=0){
    if(!ac||muted)return;const n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);
    for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);
    const s=ac.createBufferSource(),gn=ac.createGain();s.buffer=b;gn.gain.value=v;
    if(hp){const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=hp;s.connect(f);f.connect(gn)}else s.connect(gn);
    gn.connect(master);s.start();
  }
  const SFX={
    click:()=>beep(660,.05),
    good:()=>{beep(660,.07);beep(990,.1,'square',.3,0,.07)},
    coin:()=>{beep(988,.06,'square',.25);beep(1319,.18,'square',.25,0,.06)},
    bad:()=>beep(200,.25,'sawtooth',.25,90),
    tick:()=>beep(1200,.03,'square',.12),
    win:()=>[523,659,784,1046].forEach((f,i)=>beep(f,.16,'square',.25,0,i*.11)),
    fanfare:()=>[[523,.12],[523,.12],[523,.12],[659,.35],[587,.12],[659,.12],[784,.5]].reduce((t,[f,d])=>{beep(f,d,'square',.25,0,t);beep(f/2,d,'triangle',.2,0,t);return t+d*.95},0),
    level:()=>[392,523,659,784,1046].forEach((f,i)=>beep(f,.09,'square',.22,0,i*.06)),
    boom:()=>noise(.5,.45),
    whoosh:()=>noise(.6,.25,900),
    swing:()=>noise(.15,.25,1800),
    hit:()=>{beep(180,.05,'square',.35,90);noise(.05,.3,2000)},
    flap:()=>beep(380,.04,'triangle',.15,520),
    jet:()=>{beep(90,1.2,'sawtooth',.12,220);noise(1.2,.12,500)},
  };
  // ---- sonidos temáticos ----
  const T0=()=>ac?ac.currentTime:0;
  function chirp(base=2400,n=3,v=.12){if(!ac||muted)return;for(let i=0;i<n;i++){const f=base*(1+Math.random()*.25);beep(f,.06,'sine',v,f*1.35,i*.08)}}
  function fiufiu(){beep(1800,.12,'sine',.14,2600,0);beep(1800,.16,'sine',.14,2900,.18)}
  function sadChirp(){beep(2600,.25,'sine',.12,1300,0);beep(2200,.3,'sine',.1,1000,.22)}
  function applause(d=1.6,v=.22){if(!ac||muted)return;for(let t=0;t<d;t+=.02+Math.random()*.03){const s=ac.createBufferSource(),n=Math.floor(ac.sampleRate*.03),b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);s.buffer=b;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1200+Math.random()*1800;const gn=ac.createGain();gn.gain.value=v*(1-t/d*.6)*(.4+Math.random()*.6);s.connect(f);f.connect(gn);gn.connect(master);s.start(ac.currentTime+t)}}
  function ooh(){beep(220,.6,'triangle',.18,170);beep(277,.6,'triangle',.12,210)}
  function tock(){beep(900,.04,'sine',.4,500);noise(.03,.15,3000)}
  function pok(){beep(620,.05,'sine',.4,320);noise(.04,.2,1500)}
  function clunk(){beep(210,.08,'square',.3,120);beep(150,.12,'square',.25,90,.09)}
  function babyCry(){if(!ac||muted)return;[0,.42].forEach(st=>{const o=ac.createOscillator(),g=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain(),t=ac.currentTime+st;o.type='triangle';o.frequency.setValueAtTime(480,t);o.frequency.linearRampToValueAtTime(640,t+.12);o.frequency.linearRampToValueAtTime(420,t+.35);lf.frequency.value=7;lg.gain.value=18;lf.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.05);g.gain.linearRampToValueAtTime(0,t+.36);o.connect(g);g.connect(master);o.start(t);lf.start(t);o.stop(t+.4);lf.stop(t+.4)})}
  function giggle(){[0,.09,.18,.29].forEach((t,i)=>beep(900+i*90,.07,'triangle',.14,1100+i*90,t))}
  let eng=null;function engine(level){if(!ac)return;if(!eng){const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=58;f.type='lowpass';f.frequency.value=260;g.gain.value=0;o.connect(f);f.connect(g);g.connect(master);o.start();eng={o,g}}
    eng.g.gain.setTargetAtTime(muted?0:Math.min(.09,level*.018),ac.currentTime,.3);eng.o.frequency.setTargetAtTime(52+level*5,ac.currentTime,.5)}
  function screech(){noise(.18,.18,4000);beep(1400,.15,'sawtooth',.05,900)}
  Object.assign(SFX,{chirp,fiufiu,sadChirp,applause,ooh,tock,pok,clunk,babyCry,giggle,screech,engine});
  // ---- música navideña chiptune (melodías tradicionales) ----
  const SONGS={
    jingle:'E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2',
    deck:'G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2 G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2',
    wish:'C5:1 F5:1 F5:.5 G5:.5 F5:.5 E5:.5 D5:1 D5:1 D5:1 G5:1 G5:.5 A5:.5 G5:.5 F5:.5 E5:1 C5:1 C5:1 A5:1 A5:.5 A#5:.5 A5:.5 G5:.5 F5:1 D5:1 C5:.5 C5:.5 D5:1 G5:1 E5:1 F5:2',
    silent:'G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3'};
  const NN={C:0,D:2,E:4,F:5,G:7,A:9,B:11},hz=n=>{const m=n.match(/([A-G])(#?)(\d)/);return 440*Math.pow(2,(12*(+m[3]+1)+NN[m[1]]+(m[2]?1:0)-69)/12)};
  let mOn=true;try{mOn=localStorage.getItem('asp_music')!=='0'}catch(e){}
  let mTimer=null,mG=null;
  const music={start(name='jingle',beat=.2){initAudio();if(!ac||mTimer||!mOn)return;if(!mG){mG=ac.createGain();mG.gain.value=.09;mG.connect(master)}
      const seq=SONGS[name].split(' ').map(s=>{const[n,d]=s.split(':');return[n,+d]});let i=0,next=ac.currentTime+.15;
      mTimer=setInterval(()=>{while(next<ac.currentTime+.4){const[n,d]=seq[i];if(!muted){beep(hz(n),d*beat*.85,'square',.5,0,next-ac.currentTime,mG);if(i%2===0)beep(hz(n)/4,beat*.7,'triangle',.6,0,next-ac.currentTime,mG)}next+=d*beat;i=(i+1)%seq.length;if(!i)next+=beat*2}},60);
      if(mG)mG.gain.value=.09},
    stop(){clearInterval(mTimer);mTimer=null}};
  // las notas de la música van por su propia ganancia más baja
  // ---- adornos navideños ----
  const LC=['#ff4a4a','#ffd23a','#4ad06a','#4aa8ff','#ff8ad8'];
  const xmas={
    lights(g,x0,y,w,t,step=6){g.fillStyle='#2a2a2a';g.fillRect(x0,y,w,1);for(let x=x0+2,i=0;x<x0+w;x+=step,i++){g.fillStyle=(Math.floor(t*3+i)%3)?LC[i%5]:'#fffbe0';g.fillRect(Math.round(x),y+1,2,2)}},
    tree(g,x,y,s=1,t=0){for(let k=0;k<3;k++){const top=y-22*s+k*6*s,half=(5+k*3)*s;g.fillStyle=k%2?'#2a7a44':'#2f8a4c';g.beginPath();g.moveTo(x,top);g.lineTo(x-half,top+9*s);g.lineTo(x+half,top+9*s);g.fill()}
      g.fillStyle='#6a3a20';g.fillRect(x-1,y-4*s,2,4*s);g.fillStyle='#ffd23a';g.fillRect(x-1,y-24*s,3,3);for(let i=0;i<6;i++){g.fillStyle=(Math.floor(t*2+i)%2)?LC[i%5]:'#fff';g.fillRect(Math.round(x-6*s+((i*5)%12)*s),Math.round(y-18*s+i*2.2*s),1,1)}},
    wreath(g,x,y,hole='#f0dcb4'){g.fillStyle='#2f8a4c';g.beginPath();g.arc(x,y,6,0,7);g.fill();g.fillStyle=hole;g.beginPath();g.arc(x,y,3,0,7);g.fill();g.fillStyle='#d23a3a';[[0,-5],[4,3],[-4,3]].forEach(([a,b])=>g.fillRect(x+a,y+b,2,2));g.fillRect(x-2,y+4,4,3)},
    snow:[],
    snowfall(g,W,H,dt,n=40){const S=xmas.snow;while(S.length<n)S.push({x:Math.random()*W,y:Math.random()*H,v:6+Math.random()*10});g.fillStyle='rgba(255,255,255,.8)';for(const f of S){f.y+=f.v*dt;f.x+=Math.sin(f.y*.05+f.v)*dt*4;if(f.y>H){f.y=-2;f.x=Math.random()*W}g.fillRect(Math.round(f.x),Math.round(f.y),f.v>12?2:1,f.v>12?2:1)}},
    hat(g,x,y){g.fillStyle='#d23a3a';g.fillRect(x-3,y-3,6,3);g.fillRect(x-1,y-5,3,2);g.fillStyle='#fff';g.fillRect(x-4,y,8,1);g.fillRect(x+2,y-6,2,2)}};
  function toggleMute(btn){initAudio();muted=!muted;if(mG)mG.gain.value=muted?0:.09;if(master)master.gain.value=muted?0:.35;try{localStorage.setItem('asp_mute',muted?'1':'0')}catch(e){}if(btn)btn.textContent=muted?'×':'♪'}
  function best(key,val){
    let b=0;try{b=+localStorage.getItem('asp_best_'+key)||0}catch(e){}
    if(val!=null&&val>b){try{localStorage.setItem('asp_best_'+key,val)}catch(e){}return{best:val,isNew:true}}
    return{best:b,isNew:false};
  }
  // ---- comunicación con la plataforma ----
  const post=m=>{try{if(window.parent!==window)window.parent.postMessage(m,'*')}catch(e){}};
  function report(game,data){finished=true;post({type:'result',game,mode,data})}
  function leave(){post({type:'home'});if(window.parent===window)location.href='../index.html'}
  function home(){
    if(mode==='challenge'&&!finished){confirmQuit();return}
    leave();
  }
  function confirmQuit(){
    let ov=$('quitOv');
    if(!ov){ov=document.createElement('div');ov.id='quitOv';ov.className='overlay';
      ov.innerHTML='<div class="title">¿ABANDONAR?</div><div class="panel box" style="text-align:center;font-size:10px;line-height:2">Es un desafío de un solo intento.<br>Si sales ahora tu puntaje queda en <b style="color:#e04848">0</b>.</div><button class="btn" id="qNo">SEGUIR JUGANDO</button><div class="btns"><button class="btn alt" id="qYes" style="background:#e04848;box-shadow:inset 0 -5px 0 #a02830,0 4px 0 #303040">SALIR Y PERDER</button></div>';
      $('wrap').appendChild(ov);
      ov.querySelector('#qNo').onclick=()=>{SFX.click();ov.classList.add('hidden');window.dispatchEvent(new Event('px-resume'))};
      ov.querySelector('#qYes').onclick=()=>{finished=true;post({type:'quit',mode});leave()};
    }
    ov.classList.remove('hidden');window.dispatchEvent(new Event('px-pause'));
  }
  // ---- pantalla final ----
  function end({title,big,lines=[],key,score,onAgain}){
    music.stop();
    let ov=$('endOv');
    if(!ov){ov=document.createElement('div');ov.id='endOv';ov.className='overlay';$('wrap').appendChild(ov)}
    const ch=mode==='challenge',b=key&&!ch?best(key,score):null;
    ov.innerHTML=`<div class="title"></div><div class="panel box" id="endBox"></div>${ch?'<button class="btn" id="bhome">VER RESULTADO ▶</button>':'<button class="btn" id="again">↻ OTRA VEZ</button><div class="btns"><button class="btn alt" id="bhome">◀ VOLVER</button></div>'}`;
    ov.querySelector('.title').textContent=ch?'¡INTENTO LISTO!':title;
    const eb=ov.querySelector('#endBox');
    eb.innerHTML=`<div>${ch?'TU PUNTAJE DEL DESAFÍO':'PUNTAJE'}</div><b class="cnt">0</b>${lines.map(()=>'<div class="ln"></div>').join('')}<div class="rec"></div>`;
    eb.querySelectorAll('.ln').forEach((d,i)=>d.textContent=lines[i]);
    if(b)eb.querySelector('.rec').textContent=b.isNew?'★ ¡NUEVO RÉCORD PERSONAL!':'Récord: '+b.best;
    if(ch)eb.querySelector('.rec').textContent='Queda guardado. El resultado se revela cuando juegue el otro.';
    ov.classList.remove('hidden');
    // contador animado
    const el=eb.querySelector('.cnt'),target=+big||0,t0=performance.now(),dur=Math.min(1600,300+target*2);
    const step=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(target*(1-Math.pow(1-k,3)));el.textContent=isNaN(+big)?big:v;if(k<1){if(Math.random()<.4)beep(800+k*600,.02,'square',.08);requestAnimationFrame(step)}else if(b&&b.isNew)SFX.win()};
    requestAnimationFrame(step);
    if(!ch)ov.querySelector('#again').onclick=()=>{SFX.click();ov.classList.add('hidden');onAgain&&onAgain()};
    ov.querySelector('#bhome').onclick=leave;
  }
  function big(html,ms=1400){const el=$('big');if(!el)return;el.innerHTML=html;el.classList.remove('hidden');el.style.animation='none';void el.offsetWidth;el.style.animation='';clearTimeout(big.t);big.t=setTimeout(()=>el.classList.add('hidden'),ms)}
  // banner de desafío
  addEventListener('DOMContentLoaded',()=>{
    if(mode!=='challenge')return;
    const b=document.createElement('div');b.id='chBanner';b.textContent='⚔ DESAFÍO'+(vs?' VS '+vs.toUpperCase():'')+' · UN SOLO INTENTO';
    $('wrap').appendChild(b);
    const p=$('play');if(p)p.textContent='⚔ ¡ES EN SERIO!';
  });
  const who=id=>(window.CHAR?CHAR.norm(look,id):null);
  return{$,rnd,clamp,canvas,spr,SFX,beep,noise,initAudio,toggleMute,best,report,home,end,big,mode,vs,look,who,music,xmas,get muted(){return muted}};
})();
