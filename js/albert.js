// ============================================================================
//  EVENTO ESPECIAL "CARTA DE ALBERT" — MODO DE PRUEBA (solo vista previa)
//  Controlador de pantallas: cuenta regresiva, escena con pistas, acertijo de
//  los tres hermanos, cinemática, carta con huella y abrazo final.
//  Todo se deriva del estado central + reloj central, así que quien entra tarde
//  o se reconecta cae en el mismo momento que los demás.
// ============================================================================
const Albert=(()=>{
  const {T,LETTER,SCHED,ACT_AT}=ALBERT;
  const HINTS={
    marion:'Un regalo espera bajo la estrella, pero no todos los regalos vienen envueltos para guardar algo.',
    javiera:'Hay luces que, cuando son fugaces, abandonan el cielo para cumplir un deseo.',
    dani:'Bajo el calor de la chimenea, la carta espera a quien sepa encontrarla.'};
  const NAMES={marion:'Marion',javiera:'Javi',dani:'Dani',vicente:'Vicente'};
  let srv=null,me=null,opts=null,S=null,finalShown=null,heavenOn=false,root=null,scene=null,builtRid=null,phase='none',raf=0,lastAuto=0,net=null,here={},hereT=0,cineOn=false,hugOn=false,letterMode=null,leaving=0,musicSoft=false;
  const $=id=>document.getElementById(id);
  const css=`
#alRoot{position:fixed;inset:0;z-index:400;pointer-events:none;font-family:Nunito,system-ui,sans-serif}
#alRoot>*{pointer-events:auto}
.alHide{display:none!important}
#alCd{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:22px;background:radial-gradient(ellipse at 50% 30%,#3a1e2a 0%,#160c14 70%);animation:alIn 1s ease both}
#alCd .card{max-width:420px;text-align:center;color:#fbefd8;border:2px solid #c8a050;border-radius:18px;padding:26px 22px;background:rgba(40,20,28,.7);box-shadow:0 0 0 6px rgba(200,160,80,.12),0 20px 60px rgba(0,0,0,.5)}
#alCd h2{font-size:28px;letter-spacing:.18em;color:#f2c14a;margin:0 0 14px}
#alCd p{font-size:17px;line-height:1.5;margin:0 0 10px}
#alCd .t{font-size:56px;font-weight:900;color:#fff;letter-spacing:.06em;margin:16px 0 6px;font-variant-numeric:tabular-nums;text-shadow:0 0 18px rgba(242,193,74,.45)}
#alCd .alWho{font-size:13px;color:#d8c0a0;margin-top:12px;line-height:1.9}
#alCd .alWho span{display:inline-block;margin:0 5px}#alCd .alWho span.on{color:#fff;font-weight:800}
#alStage .alHints,#alStage .hdr{transition:opacity 2.4s ease}#alStage.solved .alHints,#alStage.solved .hdr{opacity:0;pointer-events:none}
#alStage{position:fixed;inset:0;overflow-y:auto;background:#1c1016;display:flex;flex-direction:column;align-items:center;padding:max(10px,env(safe-area-inset-top)) 10px 20px;transition:opacity 3.5s ease}
#alStage .hdr{color:#e8c890;font-size:12px;letter-spacing:.2em;text-transform:uppercase;margin:4px 0 8px;opacity:.85}
#alStage canvas{width:min(100%,560px);aspect-ratio:200/164;image-rendering:pixelated;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.5);display:block;touch-action:none}
.alHints{width:min(100%,560px);margin-top:12px;display:grid;gap:10px}
.alHint{border-radius:14px;padding:14px 16px;background:linear-gradient(180deg,#fbf3e2,#f3e4c6);color:#4a2e24;box-shadow:inset 0 0 0 1px rgba(160,110,60,.25),0 6px 18px rgba(0,0,0,.25)}
.alHint .k{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#a0603a;font-weight:800;margin-bottom:4px}
.alHint .q{font-family:'Caveat','Kalam','Patrick Hand','Bradley Hand','Segoe Print',cursive;font-size:23px;line-height:1.25}
.alHint.mine{background:linear-gradient(180deg,#fff6e8,#f6e2c0);box-shadow:inset 0 0 0 2px rgba(200,140,60,.45),0 6px 18px rgba(0,0,0,.25)}
.alHint .lock{font-size:12px;color:#8a6a50;margin-top:6px}
#alLetter{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 40%,rgba(60,30,20,.82),rgba(10,6,8,.96));opacity:0;transition:opacity 1.6s ease}
#alLetter.on{opacity:1}
.alPaper{position:relative;width:min(92vw,560px);height:min(88vh,860px);border-radius:6px;transform-origin:50% 50%;
  background-color:#f8eed6;
  background-image:radial-gradient(ellipse at 22% 12%,rgba(255,252,240,.95),rgba(255,252,240,0) 55%),radial-gradient(ellipse at 85% 95%,rgba(170,120,60,.22),rgba(170,120,60,0) 55%),radial-gradient(ellipse at 0% 100%,rgba(150,100,50,.18),transparent 40%),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' seed='4'/><feColorMatrix values='0 0 0 0 .42 0 0 0 0 .30 0 0 0 0 .16 0 0 0 .10 0'/></filter><rect width='220' height='220' filter='url(%23n)'/></svg>");
  box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 0 60px rgba(150,100,50,.22),inset 0 0 0 1px rgba(150,110,60,.25)}
.alPaper::after{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:linear-gradient(90deg,transparent,rgba(140,100,60,.18),transparent)}
.alScroll{position:absolute;inset:0;overflow:hidden;padding:9% 9% 14%;-webkit-mask-image:linear-gradient(transparent 0,#000 7%,#000 91%,transparent 100%);mask-image:linear-gradient(transparent 0,#000 7%,#000 91%,transparent 100%)}
.alText{font-family:'Caveat','Kalam','Patrick Hand','Bradley Hand','Segoe Print',cursive;color:#3c2a22;font-size:clamp(21px,5.6vw,30px);line-height:1.38}
.alText p{margin:0 0 .75em}
.alText .w{opacity:0;transition:opacity .9s ease,filter .9s ease;filter:blur(1.2px)}
.alText .w.on{opacity:1;filter:none}
.alText .greet{font-size:1.12em}
.alSigRow{display:flex;align-items:flex-end;gap:14px;margin-top:.4em;padding-left:38%}
.alSig{font-family:'Caveat','Kalam','Bradley Hand','Segoe Print',cursive;font-size:1.7em;color:#3a241c;clip-path:inset(0 100% 0 0);transition:clip-path 1.9s linear}
.alSig.on{clip-path:inset(0 0 0 0)}
.alPaw{width:3.2em;height:3.2em;margin-bottom:-.2em;transform:rotate(-14deg)}
.alPaw .pad{opacity:0;transform-box:fill-box;transform-origin:center}
.alPaw.on .pad{animation:alPress 1.1s cubic-bezier(.2,.7,.2,1) forwards}
.alPaw.on .p0{animation-delay:0s}.alPaw.on .p1{animation-delay:.45s}.alPaw.on .p2{animation-delay:.6s}.alPaw.on .p3{animation-delay:.75s}.alPaw.on .p4{animation-delay:.9s}
@keyframes alPress{0%{opacity:0;transform:scale(1.18)}55%{opacity:.86;transform:scale(.97)}100%{opacity:.8;transform:scale(1)}}
.alEnv{position:absolute;inset:0;border-radius:6px;background:linear-gradient(160deg,#efe0bc,#e2cc9c);transition:opacity 1.4s ease 1.2s}
.alEnv::before{content:'';position:absolute;left:0;right:0;top:0;height:55%;background:linear-gradient(180deg,#dcc490,#e8d4a8);clip-path:polygon(0 0,100% 0,50% 100%)}
.alEnv::after{content:'';position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#d65a6a,#a8283a);box-shadow:0 2px 4px rgba(0,0,0,.25)}
#alLetter.open .alEnv{opacity:0}
.alText,.alSigRow{transition:opacity 1.4s ease 1.6s}
#alLetter:not(.open) .alText,#alLetter:not(.open) .alSigRow{opacity:0}
#alX{z-index:9}
#alAdmin{position:fixed;inset:0;display:flex;align-items:flex-end;justify-content:center;background:rgba(20,10,16,.55);z-index:5}
#alAdmin .box{width:min(100%,520px);max-height:86vh;overflow:auto;background:#fff8ee;border-radius:18px 18px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));color:#3a2a2a;box-shadow:0 -10px 40px rgba(0,0,0,.3)}
#alAdmin h3{margin:0 0 4px;font-size:17px}#alAdmin h4{margin:14px 0 6px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#a0603a}
#alAdmin .row{display:flex;flex-wrap:wrap;gap:6px}
#alAdmin button{font:700 13px Nunito,system-ui,sans-serif;border:1px solid #d8c4a8;background:#fff;border-radius:10px;padding:8px 10px;color:#3a2a2a}
#alAdmin button.pri{background:#2c6e3a;color:#fff;border-color:#2c6e3a}#alAdmin button.dan{background:#8a2d35;color:#fff;border-color:#8a2d35}
#alAdmin .st{font-size:12px;background:#f3e6d2;border-radius:10px;padding:8px 10px;margin-top:6px;white-space:pre-wrap;font-family:ui-monospace,monospace}
#alAdmin .tip{font-size:12px;color:#7a6050;margin-top:8px;line-height:1.4}
@keyframes alIn{from{opacity:0}to{opacity:1}}
#alBye{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(ellipse at 50% 40%,rgba(255,236,190,.35),rgba(30,16,22,.55));opacity:0;transition:opacity 1.6s ease}
#alBye.on{opacity:1}
#alBye .card{max-width:400px;text-align:center;border-radius:20px;padding:26px 22px;background:linear-gradient(180deg,#fff8ea,#f6e6c6);color:#5a2a2a;box-shadow:0 20px 60px rgba(0,0,0,.35),inset 0 0 0 2px rgba(200,150,70,.4)}
#alBye .tree{font-size:40px;margin-bottom:6px}#alBye h2{margin:0 0 10px;font-size:28px;color:#8a2030;line-height:1.15}
#alBye p{margin:0;font-family:'Caveat','Kalam','Patrick Hand','Bradley Hand','Segoe Print',cursive;font-size:26px;line-height:1.25;color:#4a2e24}
`;
  // ---------------------------------------------------------------------------
  function ensureRoot(){if(root)return;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    try{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&display=swap';document.head.appendChild(l)}catch(e){}
    root=document.createElement('div');root.id='alRoot';document.body.appendChild(root);
    const x=document.createElement('button');x.id='alX';x.className='simX';x.hidden=true;x.setAttribute('aria-label','Salir de la simulación');x.textContent='✕';root.appendChild(x);
    x.onclick=()=>{try{sessionStorage.setItem('asp_al_dismiss',String(S.rid))}catch(e){}teardown(true);phase='none';x.hidden=true;opts.onBusy&&opts.onBusy(false);window.FX&&FX.musicLevel&&FX.musicLevel(null)}}
  const now=()=>srv.now();
  // X de la versión de prueba: salir de la simulación en este dispositivo (el evento sigue para los demás)
  const dismissed=()=>{try{return sessionStorage.getItem('asp_al_dismiss')===String(S&&S.rid)}catch(e){return false}};
  function computePhase(s,t){if(!s||!s.active||dismissed())return'none';if(s.done&&t>s.done+1500)return'none';if(t<s.cdEnd)return'countdown';
    if(!s.pull)return'puzzle';const L=s.pull+T.FALL*1000,lt=(t-L)/1000;if(t<L)return'puzzle';if(lt<T.ZOOM)return'cine';if(lt<SCHED.out)return'letter';return'hug'}
  // ---------------------------------------------------------------------------
  async function start(o){opts=o;me=o.me;ensureRoot();
    srv=o.online?ALBERT.Online(o.online,o.me,o.isAdmin):ALBERT.Test();
    S=await srv.get();srv.sub(s=>{S=s});
    if(S&&S.done&&now()>S.done+1500)setFinal(true);
    srv.onEph(d=>{if(d.t==='here'){here[d.id]=performance.now();return}if(d.by===me)return;if(d.t==='grab'||d.t==='drag')net={obj:d.obj,x:d.x??(d.obj==='star'?106:185),y:d.y??(d.obj==='star'?6:56),at:performance.now()};if(d.t==='drop')net=null});
    here[me]=performance.now();
    cancelAnimationFrame(raf);const loop=()=>{try{tick()}catch(e){console.error(e)}raf=requestAnimationFrame(loop)};loop()}
  function tick(){if(!S||!srv)return;const t=now();
    // activación automática la primera vez que alguien entra después de las 00:00 del 25
    if(!S.active&&!S.done&&t>=ACT_AT&&performance.now()-lastAuto>3000){lastAuto=performance.now();srv.act({type:'activate'})}
    if(performance.now()-hereT>2500){hereT=performance.now();here[me]=hereT;srv.send({t:"here",id:me})}
    const ph=computePhase(S,t);
    if(builtRid!==S.rid){const first=builtRid==null;teardown();builtRid=S.rid;if(!first&&!S.done)setFinal(false)}
    if(ph!==phase){onPhase(phase,ph);phase=ph}
    {const x=$('alX');if(x)x.hidden=ph==='none'||(!opts.test&&!opts.isAdmin)}
    if(ph==='countdown')drawCd(t);
    if(['puzzle','cine','letter','hug'].includes(ph))runStage(t,ph);
    if(S.pull&&!S.done&&t>=S.pull+(T.FALL+SCHED.done)*1000&&performance.now()-lastAuto>3000){lastAuto=performance.now();srv.act({type:'complete'})}
    if($('alAdmin'))renderAdminState();
  }
  function onPhase(a,b){
    const busy=b!=='none';opts.onBusy&&opts.onBusy(busy);
    if(busy&&!musicSoft){musicSoft=true;window.FX&&FX.musicLevel&&FX.musicLevel(.085,'greensleeves',true)}
    if(b==='countdown')showCd();else hideCd();
    if(['puzzle','cine','letter','hug'].includes(b))buildStage();else if(b==='none'){if(a==='hug'&&$('alStage'))leave();else teardown(true)}
  }
  // ----------------------------- cuenta regresiva -----------------------------
  function showCd(){if($('alCd'))return;const d=document.createElement('div');d.id='alCd';d.innerHTML=`<div class="card"><h2>ATENCIÓN</h2><p>En cinco minutos comenzará el último juego de Navidad.</p><p>Reúnanse con los demás participantes para descubrir juntos una sorpresa especial.</p><p><b>Esta vez necesitarán estar todos juntos.</b></p><div class="t" id="alCdT">5:00</div><div class="alWho" id="alCdWho"></div></div>`;root.appendChild(d)}
  function hideCd(){const d=$('alCd');if(d){d.style.transition='opacity 1.2s';d.style.opacity='0';setTimeout(()=>d.remove(),1200)}}
  function drawCd(t){const el=$('alCdT');if(!el)return;const r=Math.max(0,Math.ceil((S.cdEnd-t)/1000));el.textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0');
    const ids=['marion','javiera','dani','vicente'].filter(id=>(opts.players||[]).some(p=>p.id===id));const w=$('alCdWho');if(w)w.innerHTML='Conectados ahora:<br>'+ids.map(id=>performance.now()-(here[id]||-1e9)<7000?`<span class="on">${NAMES[id]} ✓</span>`:`<span>${NAMES[id]} …</span>`).join('')}
  // ----------------------------- escena + pistas -----------------------------
  function buildStage(){if($('alStage'))return;const d=document.createElement('div');d.id='alStage';
    const mine=HINTS[me];
    d.innerHTML=`<div class="hdr">Nochebuena · 25 de diciembre</div><canvas id="alCv"></canvas><div class="alHints"><div class="alHint"><div class="k">Pista para todos</div><div class="q">“Tres hermanos, un toque cada uno.”</div></div>${mine?`<div class="alHint mine"><div class="k">Tu pista, ${NAMES[me]}</div><div class="q">“${mine}”</div><div class="lock">🔒 Solo tú puedes leer esta pista.</div></div>`:`<div class="alHint mine"><div class="k">${NAMES[me]||''}</div><div class="q">Esta noche acompañas a los tres hermanos. Mira con atención… 💛</div></div>`}</div>`;
    root.appendChild(d);cineOn=false;hugOn=false;
    scene=Scene.create($('alCv'),{place:'in',getActors:opts.getActors,meId:me,albert:{onEvt}});
    stageSet(now())}
  function teardown(all){if(scene){scene.destroy();scene=null}const st=$('alStage');if(st)st.remove();const l=$('alLetter');if(l)l.remove();cineOn=false;hugOn=false;heavenOn=false;letterMode=null;leaving=0;
    if(musicSoft){musicSoft=false;window.FX&&FX.musicLevel&&FX.musicLevel(null)}if(all){const c=$('alCd');if(c)c.remove()}}
  function can(t){const s=S,a=k=>s[k]?(t-s[k])/1000:-1;return{
    gift:me==='marion'&&t>=s.cdEnd&&!s.gift,
    star:me==='javiera'&&a('gift')>=T.GIFT&&!s.star,
    stock:me==='dani'&&a('star')>=T.STAR&&!s.peek,
    letter:me==='dani'&&a('peek')>=T.PEEK&&!s.pull}}
  function stageSet(t){if(!scene)return;if(net&&performance.now()-net.at>1600)net=null;
    if(net&&((net.obj==='star'&&S.star)||(net.obj==='letter'&&S.pull)))net=null;
    scene.alSet({now:t,gift:S.gift,star:S.star,starPt:S.starPt,peek:S.peek,pull:S.pull,pullPt:S.pullPt,can:can(t),net})}
  async function onEvt(e){const t=now(),c=can(t);
    if(e.t==='grab'||e.t==='drag'||e.t==='drop'){srv.send({...e,by:me});return}
    if(e.t==='tap'&&e.obj==='gift'&&c.gift){await srv.act({type:'gift'});return}
    if(e.t==='tap'&&e.obj==='stock'&&c.stock){await srv.act({type:'peek'});return}
    if(e.t==='release'&&e.obj==='star'&&c.star){srv.send({t:'drop',obj:'star',by:me});await srv.act({type:'star',x:e.x,y:e.y});return}
    if(e.t==='release'&&e.obj==='letter'&&c.letter){srv.send({t:'drop',obj:'letter',by:me});await srv.act({type:'pull',x:e.x,y:e.y});return}}
  function runStage(t,ph){if(!scene){buildStage();if(!scene)return}stageSet(t);
    const L=S.pull?S.pull+T.FALL*1000:Infinity,lt=(t-L)/1000;const stg=$('alStage');if(stg)stg.classList.toggle('solved',lt>=0);
    if(lt>=0&&!cineOn&&lt<SCHED.hug){cineOn=true;scene.alCine(Math.min(lt,T.ZOOM+.5))}
    if(lt>=SCHED.hug&&!hugOn){hugOn=true;if(!cineOn){cineOn=true;scene.alCine(T.ZOOM+.5)}scene.alHug(lt-SCHED.hug)}
    if(lt>=SCHED.heaven&&!heavenOn){heavenOn=true;scene.alHeaven(lt-SCHED.heaven);window.FX&&FX.musicLevel&&FX.musicLevel(.09,'paz',true)}
    if(lt>=T.ZOOM&&lt<SCHED.out+3.2)runLetter(lt);else{const l=$('alLetter');if(l&&lt>=SCHED.out+3.2)l.remove()}
  }
  // ----------------------------- la carta -----------------------------
  const PAW=`<svg class="alPaw" viewBox="0 0 100 100" aria-hidden="true"><defs><filter id="alInk" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="7" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="6"/><feGaussianBlur stdDeviation=".35"/></filter>
    <filter id="alGrain"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.6 2.05" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs>
    <g filter="url(#alGrain)"><g filter="url(#alInk)" fill="#4a2a1c">
    <path class="pad p0" d="M50 52c-10 0-20 8-23 17-3 8 2 15 9 15 5 0 9-3 14-3s9 3 14 3c7 0 12-7 9-15-3-9-13-17-23-17z"/>
    <ellipse class="pad p1" cx="21" cy="44" rx="8" ry="10.5" transform="rotate(-24 21 44)"/>
    <ellipse class="pad p2" cx="38" cy="26" rx="8.5" ry="11" transform="rotate(-8 38 26)"/>
    <ellipse class="pad p3" cx="62" cy="26" rx="8.5" ry="11" transform="rotate(8 62 26)"/>
    <ellipse class="pad p4" cx="79" cy="44" rx="8" ry="10.5" transform="rotate(24 79 44)"/></g></g></svg>`;
  function buildLetter(){const d=document.createElement('div');d.id='alLetter';
    const paras=LETTER.map((p,i)=>`<p class="${i===0?'greet':''}" data-i="${i}">${p.split(/\s+/).map(w=>`<span class="w">${w.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`).join(' ')}</p>`).join('');
    d.innerHTML=`<div class="alPaper" id="alPaper"><div class="alScroll" id="alScroll"><div class="alText">${paras}<div class="alSigRow"><span class="alSig" id="alSig">Albert</span>${PAW}</div></div></div><div class="alEnv"></div></div>`;
    root.appendChild(d);return d}
  function paperFromScene(paper,instant){if(!scene)return;const p=scene.alScreen(100,140),r=paper.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,sc=Math.max(.02,(11*p.s)/r.width);
    paper.style.transition=instant?'none':'';paper.style.transform=`translate(${p.x-cx}px,${p.y-cy}px) scale(${sc}) rotate(-4deg)`}
  function runLetter(lt){let d=$('alLetter');const fresh=!d;if(!d)d=buildLetter();const paper=$('alPaper');
    // 1) acercamiento: la carta sube hacia la cámara
    if(fresh){const into=lt-T.ZOOM;if(into<T.ZOOM_DUR-.2){paperFromScene(paper,true);void paper.offsetWidth;d.classList.add('on');paper.style.transition=`transform ${Math.max(.6,T.ZOOM_DUR-into)}s cubic-bezier(.45,.05,.25,1)`;paper.style.transform='none';setTimeout(()=>d.classList.add('open'),300)}
      else{d.style.transition='none';d.classList.add('on','open');paper.style.transition='none';paper.style.transform='none';d.querySelectorAll('.alText,.alSigRow,.alEnv').forEach(x=>x.style.transition='none');void d.offsetWidth;setTimeout(()=>{d.style.transition='';d.querySelectorAll('.alText,.alSigRow,.alEnv').forEach(x=>x.style.transition='')},60)}}
    // 2) lectura: las palabras aparecen despacio, sincronizadas con el reloj central
    const scroll=$('alScroll');let focus=null;
    SCHED.paras.forEach((sc,i)=>{const p=d.querySelector(`p[data-i="${i}"]`);if(!p)return;const ws=p.querySelectorAll('.w'),k=(lt-sc.at)/(sc.dur*.88);if(k<0)return;const n=Math.min(ws.length,Math.ceil(k*ws.length));for(let j=0;j<n;j++)if(!ws[j].classList.contains('on'))ws[j].classList.add('on');focus=p});
    const sig=$('alSig'),paw=d.querySelector('.alPaw');
    if(lt>=SCHED.sig&&!sig.classList.contains('on')){sig.classList.add('on');focus=sig}
    if(lt>=SCHED.sig)focus=sig.parentElement;
    if(lt>=SCHED.paw&&!paw.classList.contains('on'))paw.classList.add('on');
    if(focus&&scroll){const target=Math.max(0,focus.offsetTop+focus.offsetHeight-scroll.clientHeight*.78);scroll.scrollTop+=(target-scroll.scrollTop)*.025}
    // 3) se aleja de vuelta a la escena para el abrazo
    // 3) se desvanece suavemente hacia la escena del abrazo
    if(lt>=SCHED.out&&!d.dataset.out){d.dataset.out=1;d.style.transition='opacity 3s ease';paper.style.transition='opacity 2.6s ease,transform 3s ease';paper.style.opacity='0';paper.style.transform='scale(.97)';d.classList.remove('on')}
  }
  function leave(){leaving=1;opts.onBusy&&opts.onBusy(true);setFinal(true);const st=$('alStage');if(st){st.style.opacity='0'}
    setTimeout(()=>{teardown(true);opts.onBusy&&opts.onBusy(false);showBye()},3600)}
  // vuelta al menú: la escena principal queda en el abrazo, con las mascotas del cielo paseando
  function setFinal(on){if(finalShown===on)return;finalShown=on;opts.onFinal&&opts.onFinal(on);if(!on&&window.FX&&FX.musicLevel)FX.musicLevel(null)}
  function showBye(){if($('alBye'))return;const d=document.createElement('div');d.id='alBye';d.innerHTML=`<div class="card"><div class="tree">🎄</div><h2>Feliz Navidad<br>y feliz 2027</h2><p>a todos los que son y fueron parte de esta familia 💛</p></div>`;root.appendChild(d);
    requestAnimationFrame(()=>d.classList.add('on'));const close=()=>{if(d.dataset.c)return;d.dataset.c=1;d.classList.remove('on');setTimeout(()=>d.remove(),1600);window.FX&&FX.musicLevel&&FX.musicLevel(null)};d.onclick=close;setTimeout(close,11000)}
  // ----------------------------- panel ADMIN (solo prueba) -----------------------------
  function openAdmin(){if(!srv||!srv.isAdmin||!srv.isAdmin()){alert('Solo la administradora puede abrir este panel.');return}
    let d=$('alAdmin');if(d)return;d=document.createElement('div');d.id='alAdmin';
    const B=(id,txt,cls='')=>`<button data-a="${id}" class="${cls}">${txt}</button>`;
    d.innerHTML=`<div class="box"><h3>🧪 ADMIN · Evento “Carta de Albert” (prueba)</h3><div class="tip">${srv.kind==='test'?'Todo esto ocurre solo en esta versión de prueba. Nada toca la página en línea ni los datos reales.':'Panel solo para ti. Lo que inicies aquí lo ven todos los conectados. Cuando terminen de probar, toca <b>Terminar y limpiar la prueba</b> para que el evento quede listo para el 25 a las 00:00.'}</div>
      <h4>Iniciar</h4><div class="row">${B('start300','Iniciar evento (5 min)','pri')}${B('start10','Iniciar con cuenta de 10 s','pri')}${B('skip','Saltar la cuenta regresiva')}</div>
      ${srv.kind==='test'?`<h4>Activación automática</h4><div class="row">${B('clock','Simular 24 dic · 23:59:50')}${B('clockoff','Volver a la hora real')}</div>`:''}
      <h4>Etapas</h4><div class="row">${B('st:pistas','Pistas')}${B('st:gift','Regalo abriéndose')}${B('st:star','Estrella fugaz')}${B('st:waitDani','Turno de Dani')}${B('st:peek','Carta asomándose')}${B('st:pull','Carta cayendo')}${B('st:cine','Descubren la carta')}${B('st:letter','Lectura de la carta')}${B('st:sign','Firma y huella')}${B('st:hug','Abrazo final')}${B('st:heaven','Bajan del cielo')}</div>
      <h4>Simular a los hermanos</h4><div class="row">${B('as:gift','Marion abre el regalo')}${B('as:star','Javi suelta la estrella')}${B('as:peek','Dani toca la bota')}${B('as:pull','Dani saca la carta')}</div>
      <h4>Probar fuera de orden</h4><div class="row">${B('bad:star','Javi antes que Marion')}${B('bad:peek','Dani antes que Javi')}${B('bad:giftJ','Javi toca el regalo')}</div>
      <h4>Limpiar</h4><div class="row">${B('reset','Reiniciar evento','dan')}${B('clean','Terminar y limpiar la prueba','dan')}${B('close','Cerrar panel')}</div>
      <div class="st" id="alAdmSt"></div>
      <div class="tip">${srv.kind==='test'?'Para probar la sincronización: abre esta misma página en otras pestañas del navegador y entra como Marion, Dani o Vicente.':'Para probar la sincronización: que Marion, Dani y Vicente tengan la página abierta en sus teléfonos.'}</div></div>`;
    root.appendChild(d);
    d.onclick=async e=>{if(e.target===d){d.remove();return}const a=e.target.dataset&&e.target.dataset.a;if(!a)return;let r;
      if(a==='close'){d.remove();return}
      if(a==='start300')r=await srv.admin('start',300);else if(a==='start10')r=await srv.admin('start',10);else if(a==='skip')r=await srv.admin('skipcd');
      else if(a==='clock')r=await srv.admin('clock',ACT_AT-10000);else if(a==='clockoff')r=await srv.admin('clock',null);
      else if(a.startsWith('st:'))r=await srv.admin('stage',a.slice(3));
      else if(a==='as:gift')r=await srv.act({type:'gift',as:'marion'});else if(a==='as:star')r=await srv.act({type:'star',as:'javiera',x:103,y:11});
      else if(a==='as:peek')r=await srv.act({type:'peek',as:'dani'});else if(a==='as:pull')r=await srv.act({type:'pull',as:'dani',x:186,y:46});
      else if(a==='bad:star')r=await srv.act({type:'star',as:'javiera',x:103,y:11});else if(a==='bad:peek')r=await srv.act({type:'peek',as:'dani'});else if(a==='bad:giftJ')r=await srv.act({type:'gift',as:'javiera'});
      else if(a==='reset')r=await srv.admin('reset');else if(a==='clean'){r=await srv.admin('clean');d.remove()}
      if(r){d.dataset.last=(r.ok?'✔ ':'✖ ')+a+(r.msg?' — '+r.msg:'')}renderAdminState()};
    if(phase!=='none'){/* el panel queda encima de todo */}renderAdminState()}
  function renderAdminState(){const el=$('alAdmSt');if(!el||!S)return;const t=now(),f=x=>x?new Date(x).toLocaleTimeString('es-CL'):'—',ag=x=>x?((t-x)/1000).toFixed(1)+' s':'—';
    el.textContent=`Fase: ${computePhase(S,t)}   reloj: ${new Date(t).toLocaleString('es-CL')}\nActivo: ${S.active?'sí':'no'}  cuenta termina: ${f(S.cdEnd)}\nRegalo: ${ag(S.gift)}  Estrella: ${ag(S.star)}  Bota: ${ag(S.peek)}  Carta: ${ag(S.pull)}  Fin: ${f(S.done)}\n${$('alAdmin').dataset.last||''}`}
  return{start,openAdmin,get phase(){return phase},get state(){return S},_srv:()=>srv};
})();
