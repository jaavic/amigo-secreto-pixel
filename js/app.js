// Amigo Secreto Pixel · lógica de la plataforma
(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'$'+Math.round(+n||0).toLocaleString('es-CL');
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};

// ================= íconos pixel =================
const ICONS={
  house:["....oooo....","...orrrro...","..orrrrrro..",".orrrrrrrro.","oooooooooooo",".owwwwwwwwo.",".owyywwkkwo.",".owyywwkkwo.",".owwwwwkkwo.",".oooooooooo."],
  gift:["..yy....yy..","...yy..yy...","oooooyyooooo","orrrryyrrrro","oooooyyooooo",".orrryyrrro.",".orrryyrrro.",".orrryyrrro.",".orrryyrrro.",".oooooooooo."],
  swords:["o..........o",".o........o.","..o......o..","...o....o...","....o..o....",".....oo.....",".....oo.....","...ky..yk...","..ko....ok..",".kk......kk."],
  trophy:["oooooooooooo","oyyyyyyyyyyo",".oyyyyyyyyo.",".oyyyyyyyyo.","..oyyyyyyo..","...oyyyyo...","....oyyo....","....oyyo....","...oooooo...","..okkkkkko.."],
  crown:["y....y....y.","yy..yyy..yy.","yyyyyyyyyyy.","yryyyByyyry.","yyyyyyyyyyy."]};
const IPAL={o:'#3a2a2a',r:'#c83a3a',w:'#fff6e8',y:'#f2c14a',k:'#8a5a30',B:'#3870e0'};
function icon(name,cv){const rows=ICONS[name],w=rows[0].length;cv.width=w;cv.height=rows.length;const g=cv.getContext('2d');rows.forEach((r,y)=>{for(let x=0;x<w;x++){const c=IPAL[r[x]];if(c){g.fillStyle=c;g.fillRect(x,y,1,1)}}});return cv}

// ================= personajes =================
let D=null,me=null;
const lookOf=pid=>CHAR.norm(D?.looks?.find(l=>l.player_id===pid)?.look,pid);
function avatar(pid,opts){const c=document.createElement('canvas');c.width=16;c.height=24;c.getContext('2d').drawImage(CHAR.sprite(lookOf(pid),opts),0,0);return c}
const fillAv=root=>root.querySelectorAll('.cv').forEach(s=>s.replaceWith(avatar(s.dataset.p)));

// ================= juegos =================
const GAMES={
  mama:{file:'games/mama.html',name:'Mamá Chef',txt:'Nuggets, mamadera, pañales y legos: atiende a Valentín y Amanda al estilo Overcooked, ¡rapidísimo!'},
  vicente:{file:'games/vicente.html',name:'Vicente Pro',txt:'8 pruebas que intercalan golf y tenis: putts largos, diana en el green, saque al blanco, voleas y passing.'},
  piloto:{file:'games/piloto.html',name:'Pista Libre',txt:'Torre de control: dibuja las rutas de aterrizaje y desliza para despegar. Si chocan, pierdes.'},
  ninfas:{file:'games/ninfas.html',name:'Ninfas de Marion',txt:'Las ninfas vuelan rapidísimo. Marion las atrapa con sus manos y tú las llevas a su jaula.'}};
const ownerOf=game=>(D?.players||PLAYERS_DEFAULT).find(p=>p.game===game)?.id;
const NB=[".........c....","........cc....","........c.....",".......HHHH...","......HHHHEk..","......HHOOHkk.","...BBBBBHHH...","..wwWWWww.....",".BBBBBBBBBB...","TTBBBBBBBB....","TTT...ff......","T............."];
const JET=[".....oo......",".....oRo.....",".....oRRo....","oo...oRRRo...","oRooooRRRRooo","oRRWWWWWWWWBo","oRooooRRRRooo","oo...oRRRo...",".....oRRo....",".....oRo.....",".....oo......"];
function spr(g,rows,map,x0,y0){rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const c=r[x];if(c==='.'||!map[c])continue;g.fillStyle=map[c];g.fillRect(x0+x,y0+y,1,1)}})}
function thumb(game,c){
  const g=c.getContext('2d');c.width=56;c.height=40;const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};const who=ownerOf(game),ch=who?CHAR.sprite(lookOf(who)):null;
  if(game==='ninfas'){
    for(let y=0;y<40;y++)R(0,y,56,1,y<30?(y%2?'#f0dcb4':'#ecd6ac'):'#a06c38');R(3,3,20,14,'#f8f8f8');R(5,5,16,10,'#88c8f0');
    g.fillStyle='#b8bcc8';for(let x=36;x<54;x+=3)g.fillRect(x,16,1,16);R(35,15,20,2,'#b8bcc8');R(35,31,20,3,'#f8e070');
    spr(g,NB,{c:'#f0d040',H:'#f8e060',O:'#f07830',B:'#8c94a4',T:'#5c6474',w:'#7a8292',W:'#f8f8f8',E:'#202028',k:'#c8a888',f:'#d0a080'},22,2);
    if(ch)g.drawImage(ch,14,15);
  }else if(game==='piloto'){
    for(let y=0;y<40;y++)R(0,y,56,1,(y>>2)&1?'#68b850':'#60b048');R(4,26,48,9,'#303040');R(5,27,46,7,'#585868');g.fillStyle='#f8f8f8';for(let x=10;x<48;x+=7)g.fillRect(x,30,4,1);
    g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<10;i++)g.fillRect(40-i*2,22-i,2,1);
    spr(g,JET,{o:'#303040',R:'#e04848',W:'#f8f8f8',B:'#88d0f8'},24,4);spr(g,JET,{o:'#303040',R:'#f8c830',W:'#f8f8f8',B:'#88d0f8'},40,10);
    R(2,2,12,14,'#e0e0e8');R(3,3,10,6,'#88c8f0');if(ch){g.save();g.beginPath();g.rect(3,3,10,6);g.clip();g.drawImage(ch,0,0,16,24,3,1,10,15);g.restore()}
  }else if(game==='mama'){
    for(let y=0;y<40;y++)for(let x=0;x<56;x++)R(x,y,1,1,((x>>3)+(y>>3))&1?'#f0e0c0':'#e4d0a8');
    R(0,0,56,10,'#303040');R(1,1,54,8,'#a8acb8');R(6,2,10,7,'#404050');R(8,4,6,3,'#f06030');R(9,3,4,2,'#e0a040');R(40,2,9,7,'#f8f8f8');
    if(ch)g.drawImage(ch,22,13);R(6,28,10,9,'#e8b080');R(7,24,8,5,'#503020');R(44,30,8,6,'#f8a8c8');R(45,25,6,5,'#f8d8b8');R(14,34,6,4,'#e04848');
  }else if(game==='vicente'){
    for(let x=0;x<28;x++)R(x,0,1,40,(x>>2)&1?'#62c45e':'#58b854');R(14,6,1,12,'#fff');R(15,6,5,3,'#e04848');R(12,18,4,2,'#101010');R(10,32,2,2,'#fff');
    R(28,0,28,40,'#2c6a3c');R(30,2,24,36,'#3a70c8');g.fillStyle='#f8f8f8';[[30,2,24,1],[30,37,24,1],[30,2,1,36],[53,2,1,36],[30,19,24,1],[42,10,1,18]].forEach(r=>g.fillRect(...r));
    R(30,19,24,2,'#303040');if(ch)g.drawImage(ch,34,15);R(48,8,3,3,'#d8f040');
  }
}

// ================= retos y puntos =================
const RETOS={
  ninfas:[['ninfas_1','Enjaula 25 ninfas en una partida',d=>d.caged>=25],['ninfas_2','Haz un combo de 10 seguidas',d=>d.maxCombo>=10],['ninfas_3','Atrapa una ninfa dorada',d=>d.golds>=1],['ninfas_4','Llega al nivel 4',d=>d.level>=4],['ninfas_5','Haz 600 puntos',d=>d.score>=600]],
  piloto:[['piloto_1','Aterriza 12 aeronaves en un turno',d=>d.landed>=12],['piloto_2','Haz despegar 5 aviones',d=>d.departures>=5],['piloto_3','Llega al nivel 3',d=>d.level>=3],['piloto_4','Haz 350 puntos',d=>d.score>=350],['piloto_5','Despega 3 y aterriza 10 en el mismo turno',d=>d.departures>=3&&d.landed>=10]],
  mama:[['mama_1','Atiende 14 pedidos',d=>d.served>=14],['mama_2','Llega a la hora de dormir (2:00 completos)',d=>d.completed],['mama_3','Ordena 5 legos',d=>d.legos>=5],['mama_4','Haz 350 puntos',d=>d.score>=350],['mama_5','Termina con máximo 2 pedidos fallados',d=>d.completed&&d.fails<=2]],
  vicente:[['vicente_1','Mete un putt',d=>d.holed>=1],['vicente_2','Da en el centro de una diana',d=>d.bull>=1],['vicente_3','Haz un ace al blanco en el saque',d=>d.ace>=1],['vicente_4','Suma 450 en el circuito',d=>d.score>=450],['vicente_5','10 voleas perfectas en un circuito',d=>d.perf>=10],['vicente_6','Gana el passing shot',d=>d.winner>=1]]};
const EGG_PTS=[100,60],EGG_COMPETE=['dani','marion'],HINTS=[['2026-12-21','lunes 21','Lo que buscas no está escondido: está a la vista de todos, en el primer lugar que miras cada día.'],['2026-12-22','martes 22','A veces hay que levantar la vista para encontrar a quienes extrañamos.'],['2026-12-23','miércoles 23','La insistencia cambia el clima.']];
const RETO_PTS=40,GUESS_PTS=150,CH={PLAY:10,AWAY:120,HOME:60,TIE:40};
const retosFor=(day,pid,game)=>{const r=rng(hash('r'+day+pid));return (RETOS[game]||[]).slice().sort(()=>r()-.5).slice(0,2)};
// ================= estado =================
let tab='inicio',rkMode='general',ctx=null,busy=false,scene=null,loginScene=null,giftOpen=false;
const P=id=>D?.players.find(p=>p.id===id)||PLAYERS_DEFAULT.find(p=>p.id===id)||{id,name:id,game:'',color:'#888'};
const myP=()=>P(me);
const isAdmin=()=>!!myP().is_admin;
const settings=()=>({...SETTINGS_DEFAULT,...(D?.settings||{})});
const ended=()=>Date.now()>new Date(settings().end_at).getTime();
const scoreOf=(cid,pid)=>D.scores.find(s=>s.challenge_id===cid&&s.player_id===pid)?.score;
const myAssign=()=>D.assignments.find(a=>a.giver===me);
const drawn=()=>!!settings().drawn_at||D.assignments.length>0;

function standings(){
  const t={},today=clToday();
  D.players.forEach(p=>t[p.id]={bonus:0,prog:0,chal:0,guess:0,egg:0,w:0,l:0,tie:0,days:{},best:0,bestScore:0,plays:0,today:0,retos:0});
  D.runs.forEach(r=>{const x=t[r.player_id];if(!x)return;x.plays++;x.days[r.day]=Math.max(x.days[r.day]||0,r.pts);x.best=Math.max(x.best,r.pts);x.bestScore=Math.max(x.bestScore,r.score)});
  for(const id in t){const x=t[id];x.prog=Object.values(x.days).reduce((a,b)=>a+b,0);x.today=x.days[today]||0}
  D.retos.forEach(r=>{const x=t[r.player_id];if(!x)return;x.prog+=RETO_PTS;x.retos++;if(r.day===today)x.today+=RETO_PTS});
  D.challenges.filter(c=>c.status==='done').forEach(c=>{const a=t[c.challenger],b=t[c.owner];if(!a||!b)return;a.chal+=CH.PLAY;b.chal+=CH.PLAY;
    if(c.winner==='empate'){a.chal+=CH.TIE;b.chal+=CH.TIE;a.tie++;b.tie++}else if(c.winner===c.challenger){a.chal+=CH.AWAY;a.w++;b.l++}else{b.chal+=CH.HOME;b.w++;a.l++}});
  // adivinanza: solo se puede calcular cuando el sorteo completo es visible (al cierre)
  if(D.assignments.length===D.players.length)D.guesses.forEach(g=>{const giver=D.assignments.find(a=>a.receiver===g.player_id)?.giver;if(t[g.player_id]&&giver===g.guess)t[g.player_id].guess=GUESS_PTS});
  eggOrder().forEach((e,i)=>{if(t[e.player_id])t[e.player_id].egg=EGG_PTS[i]||0});
  (D.bonus||[]).forEach(b=>{const x=t[b.player_id];if(!x)return;x.bonus+=b.pts||0;if(b.day===today)x.today+=b.pts||0});
  for(const id in t)t[id].total=t[id].prog+t[id].chal+t[id].guess+t[id].egg+t[id].bonus;
  return t;
}
const eggAll=()=>(D.eggRank||[]).filter(e=>e.status==='aprobado').sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));
const eggOrder=()=>(D.eggRank||[]).filter(e=>e.status==='aprobado'&&EGG_COMPETE.includes(e.player_id)).sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));
const medal=b=>b>=190?'Diamante':b>=150?'Oro':b>=100?'Plata':b>=50?'Bronce':'—';

// ================= UI básica =================
function toast(s,kind='',ms=3000){const t=$('toast');t.textContent=s;t.className='on '+kind;clearTimeout(toast.t);toast.t=setTimeout(()=>t.className=kind,ms)}
// modal(título, html, [[texto,clase],...]) → índice del botón (o -1)
function modal(title,html,btns=[['OK','']],onShow){return new Promise(res=>{$('mTitle').textContent=title;$('mBody').innerHTML=html;const b=$('mBtns');b.innerHTML='';
  btns.forEach(([t,c],i)=>{const x=document.createElement('button');x.className='btn '+(c||'');x.textContent=t;x.onclick=()=>{$('modal').hidden=true;res(i)};b.appendChild(x)});
  $('modal').hidden=false;FX.S.whoosh();onShow&&onShow($('mBody'))})}
function show(view){['vLogin','vSetPass','vSetName','vNoInvite','vHome'].forEach(v=>$(v).hidden=v!==view);scrollTo(0,0)}
document.addEventListener('click',e=>{if(e.target.closest('.btn,.seg button,.ops button,.who button,.it,.picks button,.chips button,.sw button'))FX.S.click()});
document.querySelectorAll('.bicon').forEach(c=>c.getContext('2d').drawImage(CHAR.giftCanvas(),0,0));

// ================= arranque y login =================
async function boot(){
  Backend.onAuth(ev=>{if(ev==='SIGNED_IN'&&!me)start()});
  if(Backend.mode!=='demo'||(window.ASP_CONFIG&&ASP_CONFIG.GUEST_HASH))$('guestBox').hidden=false;
  if(Backend.mode==='demo'){$('loginMail').hidden=true;$('loginDemo').hidden=false;const w=$('demoWho');w.innerHTML='';
    PLAYERS_DEFAULT.forEach(p=>{const b=document.createElement('button');b.appendChild(avatar(p.id));const s=document.createElement('span');s.textContent=p.name+(p.is_admin?' (admin)':'');b.appendChild(s);b.onclick=async()=>{await Backend.demoLogin(p.id);start()};w.appendChild(b)})}
  await start();
}
let starting=null;
function start(){return starting||(starting=startNow().finally(()=>{starting=null}))}
async function startNow(){
  if(me&&scene)return;
  try{const r=await Backend.init();
    if(!r.user){show('vLogin');if(!loginScene)loginScene=Scene.create($('loginScene'),{place:Date.now()>=XMAS_AT?'in':'out',getActors:()=>PLAYERS_DEFAULT.map(p=>({id:p.id,name:p.name,look:CHAR.norm(null,p.id)})),meId:null});return}
    if(!r.me){show('vNoInvite');return}
    if(r.needName){show('vSetName');setTimeout(()=>$('nameIn').focus(),100);return}
    if(r.needPass){$('spUser').value=r.email||'';show('vSetPass');setTimeout(()=>$('spPass').focus(),100);return}
    me=r.me;if(loginScene){loginScene.destroy();loginScene=null}
    show('vHome');await Backend.forfeitStale();await Backend.claimGifts();await refresh(true);freshStart();route();
    scene=Scene.create($('scene'),{place:placeFor(),onMe:onMeMove,onItemTap:itemTap,onPet:id=>Live.send({t:'pet',w:world,pet:id}),getActors:()=>D.players.map(p=>({id:p.id,name:p.name,look:lookOf(p.id),motto:p.motto})),meId:me,intro:!ls.get('asp_intro_'+me),onTap:tapActor,eggKey:'asp_egg_'+me,onEgg:(first,src)=>{FX.confetti(160,.5,.2);if(!first)return;if(src==='window')toast('💛 Descubriste el secreto de Nochebuena: ¡nuestras mascotas están aquí! (es un regalo, no da puntos)','good',6000);else toast('✨ ¡Descubriste el secreto de las nubes! '+(EGG_COMPETE.includes(me)?'Anótalo en el desafío principal':'Cuéntalo en el desafío principal (tú juegas por diversión)'),'good',5000)}});
    ls.set('asp_intro_'+me,'1');
    Backend.onChange(debounce(()=>{if(!ctx)refresh()},800));
    setInterval(()=>{if(!ctx)refresh()},45000);
    addEventListener('focus',()=>{if(!ctx)refresh()});
    setTimeout(()=>notifyNew(true),900);
    if(window.ASP_CONFIG&&ASP_CONFIG.PREVIEW)$('previewBox').hidden=false;
    // Evento especial "Carta de Albert": solo existe en la versión de prueba (ASP_CONFIG.ALBERT_TEST)
    if(typeof Albert!=='undefined'&&(Backend.mode!=='demo'||(window.ASP_CONFIG&&ASP_CONFIG.ALBERT_TEST))){
      Albert.start({me,isAdmin:Backend.mode==='demo'&&isAdmin(),online:Backend.mode!=='demo'?Backend.client():null,test:Backend.mode==='demo',players:D.players,getActors:()=>D.players.map(p=>({id:p.id,name:p.name,look:lookOf(p.id),motto:p.motto})),
        onBusy:b=>{albertBusy=b;if(b&&cineOn&&cineSkip)cineSkip();document.body.classList.toggle('albertOn',b);if(scene)scene.pause(b||tab!=='inicio')},
        onFinal:on=>{finalMode=on;document.body.classList.toggle('xmasFinal',on);if(scene){if(on){if(world!=='plaza'){world='plaza'}scene.alFinal(true)}else{scene.alFinal(false);scene.setPlace(placeFor())}}renderWorld()}});
      // En línea no hay panel ni pruebas: el evento es sorpresa para todos, también para la admin
      $('albertAdmin').hidden=!(Backend.mode==='demo'&&isAdmin());$('albertAdminBtn').onclick=()=>Albert.openAdmin()}
    setTimeout(checkXmas,1500);setInterval(checkXmas,15000);setInterval(eggReminder,60000);
    startLive();loadHome();renderWorld();setTimeout(dailyBonus,1200);setTimeout(checkNewItems,4500);if(ls.get('asp_pad')==='0')$('ctrl').classList.add('off');
  }catch(e){console.error(e);show('vLogin');$('loginErr').textContent='Error: '+e.message}
}
// Cada vez que se crea la base de datos de nuevo (temporada nueva), se borra todo lo guardado en este navegador
function freshStart(){
  const season=(D.settings.season||'demo')+'|'+Backend.mode;if(ls.get('asp_season')===season)return;
  const keep=Backend.mode==='demo'?['asp_mute','asp_music','asp2_demo','asp2_demo_me','asp_home_demo']:['asp_mute','asp_music'];
  try{Object.keys(localStorage).filter(k=>k.startsWith('asp')&&!keep.includes(k)).forEach(k=>localStorage.removeItem(k))}catch(e){}
  ls.set('asp_season',season);
}
function debounce(f,ms){let t;return()=>{clearTimeout(t);t=setTimeout(f,ms)}}
const authMsg=m=>/invalid login/i.test(m)?'Correo o contraseña incorrectos. Si es tu primera vez, usa la clave inicial que te dio Javiera.':/not confirmed/i.test(m)?'Primero abre la invitación que te llegó al correo.':/rate limit/i.test(m)?'⏳ El sistema de correos llegó a su límite por ahora (envía solo 2 invitaciones por hora entre todos). Inténtalo de nuevo en un rato, sin apretar varias veces.':/seconds|security purposes/i.test(m)?'Espera unos segundos antes de pedir otra invitación.':/at least|characters|weak/i.test(m)?'La contraseña debe tener al menos 6 caracteres.':/same/i.test(m)?'Esa ya es tu contraseña actual. Elige otra o entra con ella.':m;
const validMail=em=>/^\S+@\S+\.\S+$/.test(em);
$('loginForm').onsubmit=async e=>{e.preventDefault();const em=$('email').value.trim(),pw=$('pass').value;if(!validMail(em)){$('loginErr').textContent='Escribe un correo válido';return}
  $('loginBtn').disabled=true;$('loginErr').textContent='';try{await Backend.signIn(em,pw);await start()}catch(er){$('loginErr').textContent=authMsg(er.message)}finally{$('loginBtn').disabled=false}};
$('passForm').onsubmit=async e=>{e.preventDefault();const a=$('spPass').value,b=$('spPass2').value;
  if(a.length<6){$('spErr').textContent='Usa al menos 6 caracteres';return}if(a!==b){$('spErr').textContent='Las contraseñas no coinciden';return}
  $('spBtn').disabled=true;$('spErr').textContent='';try{await Backend.setPassword(a);toast('🔑 ¡Contraseña guardada!','good');await start()}catch(er){$('spErr').textContent=authMsg(er.message)}finally{$('spBtn').disabled=false}};
$('chPass').onclick=()=>{if(Backend.mode==='demo'){toast('En modo demo no hay contraseñas');return}try{localStorage.setItem('asp_wantpass','1')}catch(e){}location.reload()};
$('noInvOut').onclick=$('outBtn').onclick=async()=>{await Backend.logout();me=null;location.hash='';location.reload()};

// ================= carga y render =================
async function refresh(first){
  try{D=await Backend.load()}catch(e){toast('No pude cargar los datos: '+e.message,'bad');return}
  renderAll(first);if(first&&tab==='amigo')gateAmigo();if(!first&&scene)notifyNew(false);
}
// ---------- avisos al abrir la página ----------
function notifyKey(){return 'asp_notified_'+me}
let quiet=false;
function markSeen(keys){let seen=[];try{seen=JSON.parse(ls.get(notifyKey())||'[]')}catch(e){}ls.set(notifyKey(),JSON.stringify(seen.concat(keys).slice(-300)))}
async function notifyNew(onOpen){
  if(!onOpen&&(quiet||ctx||frame.classList.contains('on')||!$('reveal').hidden||!$('modal').hidden||giftOpen))return;
  let seen=[];try{seen=JSON.parse(ls.get(notifyKey())||'[]')}catch(e){}
  const inc=D.challenges.filter(c=>c.owner===me&&c.status==='waiting_owner'),rv=toReveal();
  const fresh=inc.filter(c=>!seen.includes('c'+c.id)),freshRv=rv.filter(c=>!seen.includes('r'+c.id)),freshN=(D.notes||[]).filter(n=>!n.mine&&!seen.includes('n'+n.id));
  document.title=(inc.length+rv.length?'('+(inc.length+rv.length)+') ':'')+'Amigo Secreto Cárdenas-Orellana';
  if(!fresh.length&&!freshRv.length&&!freshN.length){if(onOpen)showGifts();return}
  ls.set(notifyKey(),JSON.stringify(seen.concat(fresh.map(c=>'c'+c.id),freshRv.map(c=>'r'+c.id),freshN.map(n=>'n'+n.id)).slice(-300)));
  if(!onOpen&&(ctx||giftOpen||!$('modal').hidden||!$('reveal').hidden)){toast('🔔 '+(fresh.length?P(fresh[0].challenger).name+' te desafió':freshN.length?'📮 Tu amigo secreto te escribió':'Hay un resultado por revelar'),'good',4000);FX.S.coin();return}
  FX.S.sparkle();
  const lines=fresh.map(c=>`<div class="giftrow"><span class="cv" data-p="${esc(c.challenger)}"></span><span><b>${esc(P(c.challenger).name)}</b> te desafió en tu juego. ¡Defiéndelo!</span></div>`).concat(freshRv.map(c=>{const o=c.challenger===me?c.owner:c.challenger;return `<div class="giftrow"><span class="cv" data-p="${esc(o)}"></span><span>Tu desafío con <b>${esc(P(o).name)}</b> terminó: ¡revela quién ganó!</span></div>`}));
  freshN.forEach(n=>lines.unshift(`<div class="giftrow"><span style="font-size:26px">📮</span><span><b>Tu amigo secreto te dejó un mensaje</b> (anónimo). ¡Míralo en Mi Amigo!</span></div>`));
  const onlyN=!fresh.length&&!freshRv.length;
  const i=await modal('🔔 ¡Tienes novedades!',`<div class="stack">${lines.join('')}</div>`,[[onlyN?'📮 Ver mensaje':'⚔ Ver desafíos',''],['Después','ghost']],b=>fillAv(b));
  if(i===0)location.hash=onlyN?'amigo':'desafios';
  setTimeout(showGifts,500);
}
// regalo gigante: cada vez que entras a Mi Amigo hay que abrirlo de nuevo
function gateAmigo(){const g=$('amigoGate'),b=$('amigoBody'),on=!!(D&&drawn()&&myAssign()&&ls.get('asp_seen_draw_'+me));
  g.hidden=!on;b.hidden=on;g.classList.remove('opening');$('gateBtn').disabled=false;
  if(on){const c=$('gateCv'),x=c.getContext('2d');x.clearRect(0,0,20,20);x.drawImage(CHAR.giftCanvas(),0,0)}}
$('gateBtn').onclick=async()=>{const g=$('amigoGate');if(g.classList.contains('opening'))return;$('gateBtn').disabled=true;g.classList.add('opening');try{FX.S.drum&&FX.S.drum(1.2)}catch(e){}
  await FX.sleep(1400);g.hidden=true;$('amigoBody').hidden=false;try{FX.S.fanfare()}catch(e){}FX.confetti(110,.5,.25);scrollTo({top:0})};
function renderAll(){renderInicio();renderSanta();renderAdvent();renderBuzon();renderAmigo();renderDesafios();renderRanking();renderPerfil();renderBadges();scene&&scene.sync();renderNav()}
function renderNav(){document.querySelectorAll('[data-icon]').forEach(c=>{if(c.dataset.icon==='me'){c.width=16;c.height=16;const g=c.getContext('2d');g.clearRect(0,0,16,16);g.drawImage(CHAR.sprite(lookOf(me)),0,-6)}else if(!c.dataset.done){icon(c.dataset.icon,c);c.dataset.done=1}})}
function renderCount(){
  if(!D)return;const end=new Date(settings().end_at),ms=end-Date.now();
  const s=Math.max(0,Math.floor(ms/1000));$('cdD').textContent=Math.floor(s/86400);$('cdH').textContent=String(Math.floor(s%86400/3600)).padStart(2,'0');$('cdM').textContent=String(Math.floor(s%3600/60)).padStart(2,'0');$('cdS').textContent=String(s%60).padStart(2,'0');
  $('cdDate').textContent=isNaN(ms)?'':(ms<=0?'¡Terminó el concurso! ':'')+end.toLocaleString('es-CL',{timeZone:'America/Santiago',weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+' h';
  const t=clToday(),[y]=t.split('-'),xd=Math.round((new Date(y+'-12-25T12:00:00')-new Date(t+'T12:00:00'))/86400000);
  $('xmasDays').textContent=xd>0?xd:'🎄';$('xmasTxt').textContent=xd>1?'días para Navidad':xd===1?'día para Navidad':'¡Feliz Navidad!';
}
setInterval(renderCount,1000);

// ---------- inicio ----------
function renderInicio(){
  const p=myP(),G=GAMES[p.game],st=standings()[me],today=clToday();
  const heroCard=$('heroCv').closest('.card');if(heroCard)heroCard.hidden=!G;if(!G){$('guestProfile')&&($('guestProfile').hidden=false)}
  $('hello').textContent='¡Hola, '+p.name+'!';renderCount();
  if(G){thumb(p.game,$('heroCv'));$('heroName').textContent=G.name;$('heroTxt').textContent=G.txt}
  FX.count($('stBest'),st.bestScore);FX.count($('stToday'),st.today);FX.count($('stPlays'),st.plays);$('stMedal').textContent=medal(st.best);
  $('playBtn').disabled=ended()||!G;$('playBtn').textContent=ended()?'Concurso cerrado':G?'▶ Jugar '+G.name:'';
  const inc=D.challenges.filter(c=>c.owner===me&&c.status==='waiting_owner').length,rv=toReveal().length,gifts=D.items.filter(i=>!i.opened).length;
  const n=$('notice');n.hidden=!(inc||rv||gifts||(drawn()&&!ls.get('asp_seen_draw_'+me)));
  n.textContent=gifts?'🎁 Tienes '+gifts+' regalo'+(gifts>1?'s':'')+' por abrir. Toca aquí.':rv?'✨ ¡Hay un resultado de desafío por revelar!':inc?'⚔ ¡Te desafiaron! Defiende tu juego.':'🎲 ¡Ya se hizo el sorteo! Descubre a quién le regalas.';
  n.onclick=()=>{if(gifts)showGifts();else location.hash=rv||inc?'desafios':'amigo'};
  const rs=G?retosFor(today,me,p.game):[],done=new Set(D.retos.filter(r=>r.player_id===me&&r.day===today).map(r=>r.reto_id));
  {const rc=$('retos').closest('.card');if(rc)rc.hidden=!rs.length}
  $('retos').innerHTML=rs.map(([id,t])=>`<div class="reto${done.has(id)?' done':''}"><span class="ck">${done.has(id)?'✓':''}</span><span>${esc(t)}<small>${esc(G.name)}</small></span><b class="pts">+${RETO_PTS}</b></div>`).join('');
  const days=[];for(let i=6;i>=0;i--)days.push(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago'}).format(new Date(Date.now()-i*86400000)));
  $('chart').innerHTML=days.map(d=>`<div><b>${st.days[d]||0}</b><i class="${d===today?'today':''}" data-h="${Math.round((st.days[d]||0)/2)}"></i><small>${['do','lu','ma','mi','ju','vi','sá'][new Date(d+'T12:00:00').getDay()]}</small></div>`).join('');
  requestAnimationFrame(()=>$('chart').querySelectorAll('i').forEach(i=>i.style.height=Math.max(3,+i.dataset.h)+'%'));
  renderFeed();renderEgg();
}
function renderFeed(){
  const ev=[];
  D.runs.slice(0,30).forEach(r=>ev.push({t:new Date(r.created_at),p:r.player_id,s:`hizo <b>${r.pts} pts</b> en ${esc(GAMES[r.game]?.name||'')}`}));
  D.challenges.forEach(c=>{if(c.status==='done')ev.push({t:new Date(c.done_at),p:c.challenger,s:`vs ${esc(P(c.owner).name)}: ${c.winner==='empate'?'¡empate!':'ganó <b>'+esc(P(c.winner).name)+'</b>'}`});
    else ev.push({t:new Date(c.created_at),p:c.challenger,s:`desafió a <b>${esc(P(c.owner).name)}</b>`})});
  if(settings().drawn_at)ev.push({t:new Date(settings().drawn_at),p:'javiera',s:'lanzó el <b>sorteo del amigo secreto</b> 🎲'});
  ev.sort((a,b)=>b.t-a.t);
  $('feed').innerHTML=ev.length?ev.slice(0,8).map(e=>`<div><span class="cv" data-p="${esc(e.p)}"></span><span><b>${esc(P(e.p).name)}</b> ${e.s}</span><span class="t">${ago(e.t)}</span></div>`).join(''):'<p class="muted">Todavía no hay jugadas. ¡Sé la primera persona en jugar!</p>';
  fillAv($('feed'));
}
const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'recién':m<60?m+' min':m<1440?Math.round(m/60)+' h':Math.round(m/1440)+' d'};
async function tapActor(id){
  if(id===me){location.hash='perfil';return}
  const p=P(id),open=D.challenges.filter(c=>c.challenger===me&&c.owner===id&&c.status!=='done').length>=3;
  const i=await modal(p.name,`<div class="gift"><div class="box"></div><p>Su juego es <b>${esc(GAMES[p.game]?.name||'')}</b>.</p></div>`,[[open?'Ya tiene 3 desafíos tuyos pendientes':'⚔ Desafiar a '+p.name,'wine'],['Cerrar','ghost']],b=>b.querySelector('.box').appendChild(Object.assign(avatar(id),{className:'char'})));
  if(i===0&&!open)challenge(id);
}


// ---------- desafío principal: easter egg ----------
let eggMode=null;
function renderEgg(){
  const el=$('eggCard');if(el.contains(document.activeElement)&&document.activeElement.tagName==='TEXTAREA')return;
  const keep=$('eggTxt')?.value;
  const mine=(D.eggReports||[]).find(e=>e.player_id===me),order=eggOrder(),pos=order.findIndex(e=>e.player_id===me),today=clToday();
  const hints=HINTS.map(([d,lbl,t],i)=>today>=d?`<div class="hint${today===d?' new':''}"><b>Pista ${i+1}</b><span>${esc(t)}</span></div>`:`<div class="hint lock"><b>Pista ${i+1}</b><span>Se revela el ${lbl}</span></div>`).join('');
  const found=order.length?`<p class="muted sm" style="margin-top:8px">Ya lo encontraron: ${order.map((e,i)=>esc(P(e.player_id).name)+' ('+(i+1)+'º)').join(', ')}</p>`:'';
  let body;
  if(mine&&mine.status==='aprobado')body=EGG_COMPETE.includes(me)?`<div class="status aprobado">🏆 ¡Lo encontraste! Quedaste ${pos+1}º y ganaste +${EGG_PTS[pos]||0} pts.</div>`:`<div class="status aprobado">🎉 ¡Lo encontraste! (Tú juegas por diversión, sin puntos.)</div>`;
  else if(mine&&mine.status==='pendiente'&&eggMode!=='si')body=`<div class="status pendiente">⏳ Tu respuesta está en revisión. Javiera la va a revisar.<br><small class="muted">"${esc(mine.answer)}"</small></div><button class="btn ghost sm" id="eggEdit" style="margin-top:8px">Cambiar mi respuesta</button>`;
  else{
    body=(mine&&mine.status==='rechazado'?'<div class="status rechazado">Esa no era. ¡Sigue buscando!</div>':'')+`<div class="yn"><button class="btn ${eggMode==='si'?'on':''}" id="eggYes">Sí</button><button class="btn ghost ${eggMode==='no'?'on':''}" id="eggNo">No</button></div>`;
    if(eggMode==='si')body+=`<label class="sm" for="eggTxt"><b>¿Qué encontraste?</b> Explica qué hiciste y qué pasó.</label><textarea id="eggTxt" maxlength="500" placeholder="Cuéntalo con detalle…" style="margin-top:6px"></textarea><button class="btn" id="eggSend" style="margin-top:8px">Enviar para revisión</button>`;
    if(eggMode==='no')body+=`<p class="sm"><b>¡Sigue buscando!</b> Hay algo escondido en esta página. Mira las pistas.</p>`;
  }
  el.innerHTML=`<small class="kicker">⭐ DESAFÍO PRINCIPAL</small><h3 style="margin:4px 0 2px">¿Encontraste el easter egg?</h3><p class="muted sm">Hay un secreto escondido en la página. Quien lo encuentre primero gana +${EGG_PTS[0]} pts y el segundo +${EGG_PTS[1]}.${EGG_COMPETE.includes(me)?' ¡Apúrate! 👀':' (Tú lo buscas por diversión, sin puntos.)'}</p>${body}<div class="hints">${hints}</div>${found}`;
  if(keep&&$('eggTxt'))$('eggTxt').value=keep;
  if($('eggYes'))$('eggYes').onclick=()=>{eggMode='si';renderEgg();setTimeout(()=>$('eggTxt')?.focus(),50)};
  if($('eggNo'))$('eggNo').onclick=()=>{eggMode='no';renderEgg()};
  if($('eggEdit'))$('eggEdit').onclick=()=>{eggMode='si';renderEgg()};
  if($('eggSend'))$('eggSend').onclick=async()=>{const t=$('eggTxt').value.trim();if(t.length<3){toast('Cuéntanos qué encontraste','bad');return}
    try{$('eggTxt').blur();await Backend.submitEgg(t);eggMode=null;FX.S.sparkle();toast('¡Enviado! Javiera lo va a revisar','good');await refresh()}catch(e){toast(e.message,'bad')}};
}
function renderEggRank(){
  const order=eggOrder(),fun=eggAll().filter(e=>!EGG_COMPETE.includes(e.player_id)),pend=(D.eggRank||[]).filter(e=>e.status==='pendiente');
  $('eggRank').innerHTML=`<h3>⭐ Ranking del easter egg</h3>${order.length?`<div class="list">${order.map((e,i)=>`<div class="erow"><span class="pos">${i+1}º</span><span class="cv" data-p="${esc(e.player_id)}"></span><span><b>${esc(P(e.player_id).name)}</b><br><small class="muted">${new Date(e.created_at).toLocaleString('es-CL',{timeZone:'America/Santiago',weekday:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})}</small></span><b class="pts">+${EGG_PTS[i]||0}</b></div>`).join('')}</div>`:'<p class="muted">Nadie lo ha encontrado todavía. 👀</p>'}${fun.length&&!EGG_COMPETE.includes(me)?`<p class="muted sm" style="margin-top:8px">También lo encontraron (por diversión): ${fun.map(e=>esc(P(e.player_id).name)).join(', ')}</p>`:''}${pend.length?`<p class="muted sm" style="margin-top:8px">En revisión: ${pend.map(e=>esc(P(e.player_id).name)).join(', ')}</p>`:''}`;
  fillAv($('eggRank'));
}
function renderEggAdmin(box){
  const reps=(D.eggReports||[]).slice().sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));
  const div=document.createElement('details');div.style.marginTop='12px';div.open=reps.some(r=>r.status==='pendiente');
  div.innerHTML=`<summary>Revisar easter egg (${reps.filter(r=>r.status==='pendiente').length} pendientes)</summary>${reps.length?reps.map(r=>`<div class="rep"><b>${esc(P(r.player_id).name)}</b> · <span class="muted sm">${new Date(r.created_at).toLocaleString('es-CL',{timeZone:'America/Santiago'})} · ${esc(r.status)}</span><p>${esc(r.answer)}</p>${r.status==='pendiente'?`<div class="row"><button class="btn sm" data-ok="${esc(r.player_id)}">✓ Aprobar</button><button class="btn ghost sm" data-no="${esc(r.player_id)}">✕ No es</button></div>`:''}</div>`).join(''):'<p class="muted sm">Nadie ha enviado nada todavía.</p>'}`;
  box.appendChild(div);
  div.querySelectorAll('[data-ok],[data-no]').forEach(b=>b.onclick=async()=>{try{await Backend.reviewEgg(b.dataset.ok||b.dataset.no,b.dataset.ok?'aprobado':'rechazado');toast('Revisado','good');await refresh()}catch(e){toast(e.message,'bad')}});
}

// ---------- mi amigo ----------
function renderAmigo(){
  const box=$('drawBox'),a=myAssign();
  // invitados: no entran al sorteo
  const isGuest=!GAMES[myP().game];['guessBox','buzon','finalBox'].forEach(id=>{const el=$(id);if(el)el.hidden=isGuest});
  if(isGuest){box.innerHTML=`<div class="card envelope"><canvas id="envCv" width="20" height="20"></canvas><h2>¡Hola, ${esc(myP().name)}! 🎄</h2><p class="muted">Como invitado/a no participas del sorteo del amigo secreto, pero sí puedes jugar los juegos para todos, desafiar a los demás en sus juegos y aparecer en el ranking.</p></div>`;$('envCv').getContext('2d').drawImage(CHAR.giftCanvas(),0,0);return}
  if(!drawn()){
    box.innerHTML=`<div class="card envelope"><canvas id="envCv" width="20" height="20"></canvas><h2>El sorteo todavía no se hace</h2><p class="muted">${isAdmin()?'Tú eres la administradora: cuando estén todos listos, lanza el sorteo. Se puede hacer <b>una sola vez</b> y nadie (ni tú) verá a quién le tocó a los demás.':'Javiera lo va a lanzar pronto. Cuando pase, aquí vas a descubrir a quién le regalas.'}</p>${isAdmin()?'<button class="btn wine" id="drawBtn">🎲 Lanzar el sorteo</button>':''}</div>`;
    $('envCv').getContext('2d').drawImage(CHAR.giftCanvas(),0,0);
    if($('drawBtn'))$('drawBtn').onclick=runDraw;
  }else if(a){
    const seen=ls.get('asp_seen_draw_'+me);
    if(!seen){box.innerHTML=`<div class="card envelope" id="env"><canvas id="envCv" width="20" height="20"></canvas><h2>¡Ya se hizo el sorteo!</h2><p class="muted">Toca el regalo para descubrir a quién le regalas. Es secreto: solo tú lo vas a ver.</p></div>`;
      $('envCv').getContext('2d').drawImage(CHAR.giftCanvas(),0,0);$('env').onclick=()=>revealDraw(a.receiver)}
    else{const r=P(a.receiver),w=D.wishes.filter(x=>x.player_id===r.id);
      box.innerHTML=`<div class="card"><small class="kicker">LE REGALAS A</small><div class="receiver" style="margin-top:8px"><div class="mirror"><span class="cv" data-p="${esc(r.id)}"></span></div><div><h2>${esc(r.name)}</h2><p class="muted sm">Solo tú sabes esto. 🤫</p></div></div></div>
        <div class="card"><h3>Su lista de deseos</h3><div class="list">${w.length?w.map(it=>wishRow(it,false)).join(''):'<p class="muted">Todavía no anota nada.</p>'}</div></div>
        <div class="card"><h3>Mándale un regalito</h3><p class="muted sm">Puedes mandarle ropa navideña de tu ropero. Le llega como "de tu amigo secreto", sin tu nombre.</p><button class="btn ghost" id="toGifts" style="margin-top:10px">Elegir del ropero</button></div>`;
      fillAv(box);$('toGifts').onclick=()=>{location.hash='perfil';setTimeout(()=>$('giftsBox').scrollIntoView({behavior:'smooth'}),300)}}
  }else box.innerHTML='<div class="card"><p>El sorteo ya se hizo. Recarga la página para ver a quién le regalas.</p></div>';
  // adivinanza
  const gs=D.guesses.find(g=>g.player_id===me)?.guess,others=D.players.filter(p=>p.id!==me&&GAMES[p.game]);
  $('guessBox').innerHTML=`<h3>¿Quién crees que es tu amigo secreto?</h3><p class="muted sm">Sin pistas: solo tu intuición. Puedes cambiarla hasta el cierre. Si le achuntas, ganas <b>+${GUESS_PTS} pts</b> en la final.</p><div class="picks" style="margin-top:10px">${others.map(p=>`<button data-g="${esc(p.id)}" class="${gs===p.id?'on':''}" ${ended()?'disabled':''}><span class="cv" data-p="${esc(p.id)}"></span>${esc(p.name)}</button>`).join('')}</div>`;
  fillAv($('guessBox'));$('guessBox').querySelectorAll('[data-g]').forEach(b=>b.onclick=async()=>{try{await Backend.saveGuess(b.dataset.g);FX.S.sparkle();toast('Anotado: crees que es '+P(b.dataset.g).name,'good');refresh()}catch(e){toast(e.message,'bad')}});
  // mis deseos
  const mine=D.wishes.filter(w=>w.player_id===me),keep={};$('myWishes').querySelectorAll('input').forEach(i=>keep[i.id]=i.value);
  $('myWishes').innerHTML=`<h3>Lo que te gustaría recibir</h3><p class="muted sm">Tu amigo secreto ve esta lista.</p><div class="list">${mine.length?mine.map(it=>wishRow(it,true)).join(''):'<p class="muted">Agrega tu primer deseo.</p>'}</div>
    <div class="wadd"><input id="wt" placeholder="Qué te gustaría (ej: polerón talla M)" maxlength="120" aria-label="Regalo"><input id="wn" placeholder="Detalle: color, tienda, talla… (opcional)" maxlength="160" aria-label="Detalle"><input id="wk" placeholder="Link https://… (opcional)" maxlength="300" aria-label="Link"><button class="btn" id="wAdd">Agregar deseo</button></div>`;
  for(const k in keep)if($(k))$(k).value=keep[k];
  $('myWishes').querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{try{await Backend.delWish(isNaN(+b.dataset.del)?b.dataset.del:+b.dataset.del);refresh()}catch(e){toast(e.message,'bad')}});
  $('wAdd').onclick=async()=>{const text=$('wt').value.trim(),note=$('wn').value.trim(),link=$('wk').value.trim();if(!text){toast('Escribe qué te gustaría','bad');return}
    try{await Backend.addWish({text,note,link:/^https:\/\//i.test(link)?link:''});['wt','wn','wk'].forEach(i=>$(i).value='');FX.S.sparkle();toast('Deseo agregado','good');refresh()}catch(e){toast(e.message,'bad')}};
  // gran revelación al cierre
  const fb=$('finalBox');
  if(D.assignments.length===D.players.length&&ended()){
    fb.innerHTML=`<div class="card"><h3>🎉 Gran revelación</h3><div class="list">${D.assignments.map(x=>{const g=D.guesses.find(q=>q.player_id===x.receiver);return `<div><div class="pair"><span class="cv" data-p="${esc(x.giver)}"></span><span>${esc(P(x.giver).name)}</span><span>→ 🎁</span><span style="display:flex;gap:6px;align-items:center"><span class="cv" data-p="${esc(x.receiver)}"></span>${esc(P(x.receiver).name)}</span></div><small class="muted">${g?(g.guess===x.giver?`¡${esc(P(x.receiver).name)} le achuntó! +${GUESS_PTS}`:`${esc(P(x.receiver).name)} creía que era ${esc(P(g.guess).name)}`):`${esc(P(x.receiver).name)} no adivinó`}</small></div>`}).join('')}</div></div>`;fillAv(fb);
  }else fb.innerHTML='';
}
const wishRow=(it,mine)=>`<div class="wish"><canvas class="g" data-gift></canvas><span class="t">${esc(it.text)}${it.note?`<small>${esc(it.note)}</small>`:''}${it.link&&/^https:\/\//i.test(it.link)?`<small><a href="${esc(it.link)}" target="_blank" rel="noopener">ver link ↗</a></small>`:''}</span>${mine?`<button data-del="${esc(it.id)}" aria-label="Borrar">✕</button>`:''}</div>`;
new MutationObserver(()=>document.querySelectorAll('canvas[data-gift]:not([data-done])').forEach(c=>{c.dataset.done=1;c.width=20;c.height=20;c.getContext('2d').drawImage(CHAR.giftCanvas(),0,0)})).observe(document.body,{childList:true,subtree:true});
async function runDraw(){
  const i=await modal('🎲 Lanzar el sorteo','Se asigna a cada participante a quién le regala, al azar y sin que nadie se toque a sí mismo.<br><br><b>Solo se puede hacer una vez.</b> Tú solo vas a ver a quién le regalas tú; nadie ve el resultado completo hasta el cierre del concurso.',[['¡Lanzar sorteo!','wine'],['Todavía no','ghost']]);
  if(i!==0)return;
  try{FX.S.drum(1.6);await FX.sleep(1600);await Backend.runDraw();FX.S.fanfare();FX.confetti(160);toast('¡Sorteo listo! Cada uno ya puede ver su amigo secreto','good',4000);await refresh()}catch(e){toast(e.message,'bad')}
}
async function revealDraw(rid){
  const r=P(rid);ls.set('asp_seen_draw_'+me,'1');
  await modal('Le regalas a…',`<div class="gift" id="dg"><div class="box"><canvas width="20" height="20"></canvas></div><p class="from">Abriendo…</p></div>`,[['¡Qué bueno!','']],async b=>{
    const g=b.querySelector('.gift'),cv=b.querySelector('canvas');cv.getContext('2d').drawImage(CHAR.giftCanvas(),0,0);g.classList.add('shake');FX.S.drum(1.2);
    await FX.sleep(1200);const c=CHAR.giftCanvas(1);cv.getContext('2d').clearRect(0,0,20,20);cv.getContext('2d').drawImage(c,0,0);await FX.sleep(250);
    const box=b.querySelector('.box');box.innerHTML='';const av=avatar(rid);av.className='char';box.appendChild(av);box.classList.add('burst');b.querySelector('.from').innerHTML=`<span style="font:700 30px var(--h);color:var(--wine)">${esc(r.name)}</span>`;FX.S.fanfare();FX.confetti(140)});
  renderAmigo();renderInicio();
}

// ---------- regalos y ropero ----------
async function showGifts(){
  if(giftOpen||ctx||!$('reveal').hidden||!$('modal').hidden)return;
  const g=D.items.find(i=>!i.opened);if(!g)return;giftOpen=true;
  const fromAmigo=g.source==='amigo',it=CHAR.ITEMS[g.item]||{n:g.item,slot:'head'};
  let i=await modal('¡Tienes un regalo!',`<div class="gift"><p class="from">${fromAmigo?'🤫 ¡Te lo mandó tu amigo secreto!':'Te lo ganaste jugando'}</p><div class="box"><canvas width="20" height="20"></canvas></div></div>`,[['Abrir regalo','']],b=>b.querySelector('canvas').getContext('2d').drawImage(CHAR.giftCanvas(),0,0));
  let item=null;try{item=await Backend.openGift(g.id)}catch(e){toast(e.message,'bad')}
  FX.S.drum(.9);
  const look={...lookOf(me),[it.slot]:g.item};
  i=await modal(it.n,`<div class="gift"><div class="box"><canvas width="20" height="20"></canvas></div><p class="muted">${esc(CHAR.SLOTS.find(s=>s[0]===it.slot)?.[1]||'')} · ${fromAmigo?'regalo de tu amigo secreto':'nueva prenda para tu ropero'}</p><ul><li>${esc(it.n)}</li></ul></div>`,[['¡Me lo pongo!',''],['Guardar en el ropero','ghost']],async b=>{
    const cv=b.querySelector('canvas'),g2=cv.getContext('2d');g2.drawImage(CHAR.giftCanvas(),0,0);b.querySelector('.gift').classList.add('shake');await FX.sleep(700);
    g2.clearRect(0,0,20,20);g2.drawImage(CHAR.giftCanvas(1),0,0);await FX.sleep(200);const box=b.querySelector('.box');box.innerHTML='';const c=document.createElement('canvas');c.width=16;c.height=24;c.className='char';c.getContext('2d').drawImage(CHAR.sprite(look),0,0);box.appendChild(c);box.classList.add('burst');FX.S.sparkle();FX.confetti(90)});
  if(i===0&&item){try{await Backend.saveLook(look);toast('¡Te queda increíble!','good')}catch(e){toast(e.message,'bad')}}
  giftOpen=false;await refresh();setTimeout(showGifts,400);
}
let slot='head',draft=null;
function renderPerfil(){
  const p=myP();if(document.activeElement!==$('mottoIn')){$('mottoIn').value=p.motto||'';$('mottoCnt').textContent=($('mottoIn').value.length)+'/40'}$('meName').textContent=p.name;$('meGame').textContent='Tu juego: '+(GAMES[p.game]?.name||'');
  if(!draft)draft={...lookOf(me)};
  drawMirror();
  $('slotSeg').innerHTML=CHAR.SLOTS.map(([k,n])=>`<button data-s="${k}" class="${k===slot?'on':''}">${n}</button>`).join('');
  $('slotSeg').querySelectorAll('button').forEach(b=>b.onclick=()=>{slot=b.dataset.s;FX.S.tab();renderPerfil()});
  const owned={};D.items.filter(i=>i.opened).forEach(i=>owned[i.item]=(owned[i.item]||0)+1);
  const ids=Object.keys(CHAR.ITEMS).filter(k=>CHAR.ITEMS[k].slot===slot);
  $('items').innerHTML=`<button class="it none${!draft[slot]?' on':''}" data-i=""><canvas width="16" height="24"></canvas>Nada</button>`+ids.map(k=>`<button class="it${owned[k]?'':' lock'}${draft[slot]===k?' on':''}" data-i="${k}" ${owned[k]?'':'disabled'}>${owned[k]>1?`<span class="n">x${owned[k]}</span>`:''}<canvas width="16" height="24"></canvas>${owned[k]?esc(CHAR.ITEMS[k].n):'???'}</button>`).join('');
  $('items').querySelectorAll('.it').forEach(b=>{const k=b.dataset.i,c=b.querySelector('canvas').getContext('2d');c.drawImage(CHAR.sprite({...draft,[slot]:k||undefined,...(k?{}:{[slot]:null})}),0,0);if(!owned[k]&&k)c.globalCompositeOperation='source-atop';
    b.onclick=()=>{if(k&&!owned[k])return;draft={...draft,[slot]:k||null};renderPerfil()}});
  // base
  const sw=(arr,key)=>`<div class="sw">${arr.map((c,i)=>`<button data-k="${key}" data-v="${i}" class="${draft[key]===i?'on':''}" style="background:${c}" aria-label="${key} ${i+1}"></button>`).join('')}</div>`;
  $('baseOpts').innerHTML=`<b>Piel</b>${sw(CHAR.SKINS,'skin')}<b>Pelo</b>${sw(CHAR.HAIRS,'hair')}<b>Peinado</b><div class="chips">${CHAR.STYLES.map(([k,n])=>`<button data-st="${k}" class="${draft.style===k?'on':''}">${n}</button>`).join('')}</div><b>Polera base</b>${sw(CHAR.SHIRTS,'shirt')}`;
  $('baseOpts').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{draft={...draft,[b.dataset.k]:+b.dataset.v};renderPerfil()});
  $('baseOpts').querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{draft={...draft,style:b.dataset.st};renderPerfil()});
  // regalos
  const unopened=D.items.filter(i=>!i.opened).length,recv=D.items.filter(i=>i.source==='amigo').length,a=myAssign();
  const sendable=D.items.filter(i=>i.opened);
  $('giftsBox').innerHTML=`<h3>Tus regalos</h3><div class="giftrow"><canvas width="20" height="20"></canvas><div><b>${D.items.length} prenda${D.items.length===1?'':'s'}</b> en tu ropero${recv?` · ${recv} de tu amigo secreto 🤫`:''}<br><span class="muted sm">Ganas ropa jugando: cada 120 pts de progreso, por cada desafío ganado y por ser constante.</span></div></div>
    ${unopened?`<button class="btn gold" id="openGifts" style="margin-top:10px">Abrir ${unopened} regalo${unopened>1?'s':''}</button>`:''}
    <details style="margin-top:12px"><summary>Regalarle ropa a mi amigo secreto</summary>${!a?'<p class="muted sm">Disponible después del sorteo.</p>':sendable.length?`<p class="muted sm">Le llega a ${esc(P(a.receiver).name)} como regalo de su amigo secreto, sin tu nombre. La prenda sale de tu ropero.</p><div class="items" style="margin-top:8px">${sendable.map(i=>`<button class="it" data-send="${i.id}"><canvas width="16" height="24"></canvas>${esc(CHAR.ITEMS[i.item]?.n||i.item)}</button>`).join('')}</div>`:'<p class="muted sm">Aún no tienes prendas para regalar.</p>'}</details>`;
  $('giftsBox').querySelector('canvas').getContext('2d').drawImage(CHAR.giftCanvas(),0,0);
  if($('openGifts'))$('openGifts').onclick=showGifts;
  $('giftsBox').querySelectorAll('[data-send]').forEach(b=>{const it=D.items.find(i=>i.id==b.dataset.send);b.querySelector('canvas').getContext('2d').drawImage(CHAR.itemIcon(it.item),0,0);
    b.onclick=async()=>{const r=P(a.receiver);const k=await modal('Regalar a '+r.name,`¿Le mandas <b>${esc(CHAR.ITEMS[it.item]?.n||'')}</b>? Le va a llegar como regalo de su amigo secreto y sale de tu ropero.`,[['🎁 Mandar regalo',''],['Mejor no','ghost']]);
      if(k!==0)return;try{await Backend.sendGift(it.id);FX.S.sparkle();FX.confetti(80);toast('¡Regalo enviado en secreto!','good');await refresh()}catch(e){toast(e.message,'bad')}}});
  renderAdmin();
}
function drawMirror(){const c=$('meCv'),g=c.getContext('2d');g.clearRect(0,0,16,24);g.drawImage(CHAR.sprite(draft||lookOf(me)),0,0)}
$('lookReset').onclick=()=>{draft={...lookOf(me)};renderPerfil()};
$('lookSave').onclick=async()=>{try{const l={...draft};for(const[s]of CHAR.SLOTS)if(!l[s])delete l[s];await Backend.saveLook(l);FX.S.sparkle();toast('¡Pinta guardada!','good');await refresh();draft=null;renderPerfil()}catch(e){toast(e.message,'bad')}};
function renderAdmin(){
  const box=$('adminBox');box.hidden=!isAdmin();if(!isAdmin())return;if(box.contains(document.activeElement))return;
  const S=settings(),loc=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date(S.end_at)).replace(' ','T');
  box.innerHTML=`<h3>Administración</h3>
    <div class="giftrow"><canvas width="20" height="20"></canvas><div><b>Sorteo:</b> ${drawn()?'listo ('+new Date(S.drawn_at||Date.now()).toLocaleString('es-CL',{timeZone:'America/Santiago'})+')':'pendiente'}</div></div>
    ${drawn()?'':'<button class="btn wine" id="drawBtn2" style="margin-top:10px">🎲 Lanzar el sorteo (una sola vez)</button>'}
    <details style="margin-top:12px"><summary>Ajustes del concurso</summary>
      <div class="sg"><label>Meta del fondo ($)<input id="sGoal" inputmode="numeric" value="${S.goal}"></label><label>% del fondo para el premio del 1º<input id="sSplit" inputmode="numeric" value="${S.split}"></label><label>Cierre<input id="sEnd" type="datetime-local" value="${loc}"></label></div>
      <div class="sg"><label>Premio 1º lugar<input id="sP1" maxlength="80" placeholder="ej: Gift card + chocolate" value="${esc(S.prize1)}"></label><label>Premio 2º lugar<input id="sP2" maxlength="80" placeholder="ej: Taza navideña" value="${esc(S.prize2)}"></label></div>
      <b class="sm">Calibración (puntaje que vale 100 pts)</b><div class="sg">${Object.keys(GAMES).map(g=>`<label>${esc(GAMES[g].name)}<input data-ref="${g}" inputmode="numeric" value="${+S.refs[g]||400}"></label>`).join('')}</div>
      <button class="btn" id="saveSet">Guardar ajustes</button></details>`;
  renderEggAdmin(box);
  box.querySelector('canvas').getContext('2d').drawImage(CHAR.giftCanvas(),0,0);
  if($('drawBtn2'))$('drawBtn2').onclick=runDraw;
  $('saveSet').onclick=async()=>{const goal=Math.max(0,parseInt(String($('sGoal').value).replace(/\D/g,''))||0),split=Math.max(50,Math.min(100,parseInt($('sSplit').value)||60));
    const ev=$('sEnd').value?$('sEnd').value+':00-03:00':SETTINGS_DEFAULT.end_at,refs={};box.querySelectorAll('[data-ref]').forEach(i=>refs[i.dataset.ref]=Math.max(10,parseInt(i.value)||400));
    try{await Backend.saveSettings({goal,split,end_at:new Date(ev).toISOString(),refs,prize1:$('sP1').value.trim(),prize2:$('sP2').value.trim()});toast('Ajustes guardados','good');refresh()}catch(e){toast(e.message,'bad')}};
}

// ---------- desafíos ----------
const toReveal=()=>D.challenges.filter(c=>c.status==='done'&&((c.challenger===me&&!c.seen_challenger)||(c.owner===me&&!c.seen_owner)));
function renderBadges(){const n=toReveal().length+D.challenges.filter(c=>c.owner===me&&c.status==='waiting_owner').length;$('badge').hidden=!n;$('badge').textContent=n;const g=D.items.filter(i=>!i.opened).length;$('badgeP').hidden=!g;$('badgeP').textContent=g}
function renderDesafios(){
  const rv=toReveal(),inc=D.challenges.filter(c=>c.owner===me&&c.status==='waiting_owner');
  $('dsReveal').innerHTML=rv.map(c=>{const o=c.challenger===me?c.owner:c.challenger;return `<div class="alert rv"><h3>¡Resultado listo!</h3><div class="row"><span class="cv" data-p="${esc(o)}"></span><span>Desafío con <b>${esc(P(o).name)}</b> en ${esc(GAMES[c.game]?.name||'')}</span></div><button class="btn gold" data-rv="${c.id}">✨ Revelar ganador</button></div>`}).join('');
  $('dsIncoming').innerHTML=inc.map(c=>`<div class="alert in"><h3>¡${esc(P(c.challenger).name)} te desafió!</h3><div class="row"><span class="cv" data-p="${esc(c.challenger)}"></span><span>Ya jugó tu juego y su puntaje está escondido. Defiende tu cancha: un solo intento.</span></div><button class="btn wine" data-def="${c.id}">🛡 Defender</button></div>`).join('');
  $('rivals').innerHTML=D.players.filter(p=>p.id!==me&&GAMES[p.game]).map(p=>{
    const openN=D.challenges.filter(c=>c.challenger===me&&c.owner===p.id&&c.status!=='done').length;
    const vs=D.challenges.filter(c=>c.status==='done'&&((c.challenger===me&&c.owner===p.id)||(c.owner===me&&c.challenger===p.id)));
    const w=vs.filter(c=>c.winner===me).length,l=vs.filter(c=>c.winner===p.id).length;
    return `<div class="card rival"><div class="hd"><span class="cv" data-p="${esc(p.id)}"></span><div><b>${esc(p.name)}</b><small>${esc(GAMES[p.game]?.name||'')}</small></div></div><canvas class="thumb" data-g="${esc(p.game)}"></canvas><span class="muted sm">Entre ustedes: ${w} ganados · ${l} perdidos${openN?` · ${openN} esperando respuesta`:''}</span>${openN>=3?`<button class="btn ghost" disabled>3 desafíos esperando a ${esc(p.name)}</button>`:`<button class="btn wine" data-ch="${esc(p.id)}" ${ended()?'disabled':''}>⚔ Desafiar${openN?` (${openN}/3)`:''}</button>`}</div>`}).join('');
  $('rivals').querySelectorAll('canvas.thumb').forEach(c=>thumb(c.dataset.g,c));
  const wt=D.challenges.filter(c=>c.challenger===me&&(c.status==='waiting_owner'||c.status==='owner_playing'));
  $('dsWaiting').innerHTML=wt.map(c=>`<div class="alert wait"><div class="row"><span class="cv" data-p="${esc(c.owner)}"></span><span>Tu puntaje en ${esc(GAMES[c.game]?.name||'')} está guardado en secreto. Falta que juegue <b>${esc(P(c.owner).name)}</b>.</span></div></div>`).join('');
  const hist=D.challenges.filter(c=>c.status==='done'&&(c.challenger===me||c.owner===me)&&!rv.includes(c));
  $('dsHist').innerHTML=hist.length?hist.map(c=>{const o=c.challenger===me?c.owner:c.challenger,away=c.challenger===me,mine=scoreOf(c.id,me),his=scoreOf(c.id,o);
    const r=c.winner==='empate'?['tie','Empate','+'+(CH.TIE+CH.PLAY)]:c.winner===me?['w','Ganaste','+'+((away?CH.AWAY:CH.HOME)+CH.PLAY)]:['l','Perdiste','+'+CH.PLAY];
    return `<div class="h"><span class="cv" data-p="${esc(o)}"></span><div><b class="${r[0]}">${r[1]}</b> vs ${esc(P(o).name)}<small>${esc(GAMES[c.game]?.name||'')} · ${away?'visitante':'local'} · tú ${mine??'?'} – ${his??'?'}</small></div><span class="pts">${r[2]}</span></div>`}).join(''):'<p class="muted">Todavía no terminas ningún desafío.</p>';
  ['dsReveal','dsIncoming','rivals','dsWaiting','dsHist'].forEach(i=>fillAv($(i)));
  $('t-desafios').querySelectorAll('[data-rv]').forEach(b=>b.onclick=()=>reveal(+b.dataset.rv));
  $('t-desafios').querySelectorAll('[data-def]').forEach(b=>b.onclick=()=>defend(+b.dataset.def));
  $('t-desafios').querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>challenge(b.dataset.ch));
}
async function challenge(pid){
  const p=P(pid),G=GAMES[p.game];
  const i=await modal('Desafiar a '+p.name,`Vas a jugar <b>${esc(G.name)}</b>, el juego de ${esc(p.name)}.<br><br>• <b>Un solo intento.</b> Si sales antes de terminar, quedas con 0.<br>• Tu puntaje queda escondido.<br>• Después ${esc(p.name)} juega su intento y se revela quién ganó.<br>• Si ganas de visitante: +${CH.AWAY} pts.`,[['⚔ ¡Vamos!','wine'],['Cancelar','ghost']]);
  if(i!==0)return;
  try{const id=await Backend.createChallenge(pid);openGame(p.game,{kind:'challenge',id,role:'challenger',vs:p.name})}catch(e){toast(e.message,'bad')}
}
async function defend(id){
  const c=D.challenges.find(c=>c.id===id);if(!c)return;const a=P(c.challenger);
  const i=await modal('Defender tu juego',`<b>${esc(a.name)}</b> ya jugó tu juego. Su puntaje está escondido.<br><br>Ahora te toca: <b>un solo intento</b>. Si sales antes de terminar, quedas con 0. Al final se revela quién ganó.`,[['🛡 ¡A defender!','wine'],['Después','ghost']]);
  if(i!==0)return;
  try{await Backend.startOwnerTurn(id);openGame(myP().game,{kind:'challenge',id,role:'owner',vs:a.name})}catch(e){toast(e.message,'bad');refresh()}
}
async function reveal(id){
  markSeen(['r'+id]);
  if(!D.challenges.find(c=>c.id===id)?.winner)await refresh();
  const c=D.challenges.find(c=>c.id===id);if(!c||c.status!=='done')return;
  const sa=scoreOf(c.id,c.challenger)??0,sb=scoreOf(c.id,c.owner)??0,el=$('reveal');
  const setP=(box,pid,role)=>{box.className='rv-p';const av=box.querySelector('.av');av.innerHTML='';av.appendChild(avatar(pid));box.querySelector('.nm').textContent=P(pid).name;box.querySelector('.rl').textContent=role;box.querySelector('.sc').textContent='???';const cr=box.querySelector('.crown');cr.innerHTML='';cr.appendChild(icon('crown',document.createElement('canvas')))};
  setP($('rvA'),c.challenger,'visitante');setP($('rvB'),c.owner,'dueño del juego');
  $('rvGame').textContent='en '+(GAMES[c.game]?.name||'');$('rvBanner').textContent='';$('rvBanner').className='rv-banner';$('rvOk').hidden=true;el.className='';
  el.hidden=false;FX.pauseMusic(true);scene&&scene.pause(true);FX.S.whoosh();
  el.querySelectorAll('.rv-title,#rvA,#rvB,.rv-vs').forEach(x=>{x.style.animation='none';void x.offsetWidth;x.style.animation=''});
  await FX.sleep(1200);FX.S.thud();
  const A=$('rvA').querySelector('.sc'),B=$('rvB').querySelector('.sc'),mx=Math.max(sa,sb,99);
  FX.S.drum(2.6);let spin=true;
  (function roll(){if(!spin)return;A.textContent=Math.floor(Math.random()*mx*1.3);B.textContent=Math.floor(Math.random()*mx*1.3);setTimeout(roll,60)})();
  await FX.sleep(1500);
  spin=false;A.textContent=sa;$('rvA').classList.add('lock');FX.S.thud();delete B.dataset.stop;
  (function rollB(){if(B.dataset.stop)return;B.textContent=Math.floor(Math.random()*mx*1.3);setTimeout(rollB,60)})();
  await FX.sleep(1400);B.dataset.stop=1;B.textContent=sb;$('rvB').classList.add('lock');FX.S.thud();el.classList.add('shake');
  await FX.sleep(900);
  const ban=$('rvBanner');
  if(c.winner==='empate'){ban.innerHTML='¡Empate!<small>+'+(CH.TIE+CH.PLAY)+' pts para cada uno</small>';FX.S.good()}
  else{const wBox=c.winner===c.challenger?$('rvA'):$('rvB'),lBox=wBox===$('rvA')?$('rvB'):$('rvA');wBox.classList.add('winner');lBox.classList.add('loser');el.classList.add('win');
    const pts=(c.winner===c.challenger?CH.AWAY:CH.HOME)+CH.PLAY;ban.innerHTML='¡Gana '+esc(P(c.winner).name)+'!<small>'+(c.winner===c.challenger?'Ganó de visitante':'Defendió su juego')+' · +'+pts+' pts'+(c.winner===me?' para ti 🎉':'')+'</small>';
    FX.S.fanfare();FX.confetti(180,.5,.4);setTimeout(()=>FX.confetti(120,.2,.5),500);setTimeout(()=>FX.confetti(120,.8,.5),900)}
  ban.classList.add('show');$('rvOk').hidden=false;el.classList.remove('shake');
  $('rvOk').onclick=async()=>{el.hidden=true;FX.pauseMusic(false);scene&&scene.pause(false);try{await Backend.markSeen(c.id)}catch(e){}await afterPoints()};
}

// ---------- ranking y premio ----------
const fundTotal=()=>D.fund.reduce((a,f)=>a+(+f.amount||0),0);
function renderRanking(){
  const st=standings(),key=rkMode==='general'?'total':rkMode==='progreso'?'prog':'chal';
  const order=D.players.slice().sort((a,b)=>st[b.id][key]-st[a.id][key]||a.name.localeCompare(b.name));
  const pod=[order[1],order[0],order[2]].filter(Boolean),pl=[2,1,3],hs=[100,140,70],cl=['#e4e8f0','#f2c14a','#e8b888'];
  $('podium').innerHTML=pod.map((p,i)=>`<div class="pod" style="--i:${i}"><span class="nm">${esc(p.name)}</span><span class="cv" data-p="${esc(p.id)}"></span><div class="blk" style="height:${hs[i]}px;background:${cl[i]};--i:${i}">${pl[i]}º<b>${st[p.id][key]}</b></div></div>`).join('');
  fillAv($('podium'));
  const max=Math.max(1,...order.map(p=>st[p.id][key]));
  $('rkList').innerHTML=order.map((p,i)=>{const x=st[p.id],sub=rkMode==='general'?`Progreso ${x.prog} · Desafíos ${x.chal}${x.egg?' · Easter egg +'+x.egg:''}${x.guess?' · Adivinó +'+x.guess:''}${x.bonus?' · Extras +'+x.bonus:''} · hoy +${x.today}`:rkMode==='progreso'?`Medalla ${medal(x.best)} · récord ${x.bestScore} · ${x.retos} retos · ${x.plays} partidas`:`${x.w} ganados · ${x.l} perdidos · ${x.tie} empates`;
    return `<div class="r${p.id===me?' me':''}" style="animation-delay:${i*70}ms"><span class="pos">${i+1}º</span><span class="cv" data-p="${esc(p.id)}"></span><div><div class="nm">${esc(p.name)}</div><div class="sub">${esc(sub)}</div><div class="barw"><i style="background:${p.color}" data-w="${x[key]/max*100}"></i></div></div><span class="tot">${x[key]}</span></div>`}).join('');
  renderEggRank();renderGameTop();
  fillAv($('rkList'));requestAnimationFrame(()=>$('rkList').querySelectorAll('.barw i').forEach(i=>i.style.width=i.dataset.w+'%'));
  // premio especial
  const S=settings(),tot=fundTotal(),o=D.players.slice().sort((a,b)=>st[b.id].total-st[a.id].total);
  FX.count($('fTot'),tot);setTimeout(()=>$('fTot').textContent=fmt(tot),950);
  $('fBar').style.width=Math.min(100,S.goal?tot/S.goal*100:0)+'%';
  $('fGoal').textContent='Meta: '+fmt(S.goal)+(tot>=S.goal?' · ¡meta cumplida!':' · faltan '+fmt(S.goal-tot));
  $('p1l').textContent='🥇 Premio 1º lugar';$('p2l').textContent='🥈 Premio 2º lugar';
  $('p1').textContent=fmt(tot*S.split/100);$('p2').textContent=fmt(tot*(100-S.split)/100);
  $('p1d').textContent=(S.prize1?S.prize1+' · ':'')+(ended()?'Para ':'Hoy va ')+o[0].name;$('p2d').textContent=(S.prize2?S.prize2+' · ':'')+(ended()?'Para ':'Hoy va ')+o[1].name;
  $('contr').innerHTML=D.players.map(p=>`<div><span class="cv" data-p="${esc(p.id)}"></span><span>${esc(p.name)}: ${fmt(D.fund.find(f=>f.player_id===p.id)?.amount||0)}</span></div>`).join('');fillAv($('contr'));
  if(document.activeElement!==$('myAmt'))$('myAmt').value=D.fund.find(f=>f.player_id===me)?.amount||'';
}
$('mottoIn').oninput=()=>{$('mottoCnt').textContent=$('mottoIn').value.length+'/40'};
$('mottoSave').onclick=async()=>{const v=$('mottoIn').value.trim().slice(0,40);try{await Backend.setMotto(v);FX.S.coin&&FX.S.coin();toast(v?'💬 ¡Listo! Tu personaje lo dirá en la pantalla':'Frase borrada','good');await refresh();if(v&&scene)scene.say(me,v)}catch(e){toast(e.message,'bad')}};
$('rkSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;rkMode=b.dataset.r;$('rkSeg').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));FX.S.tab();renderRanking()};
$('saveAmt').onclick=async()=>{const v=Math.max(0,parseInt(String($('myAmt').value).replace(/\D/g,''))||0);try{await Backend.setFund(v);FX.S.coin();toast('Aporte guardado: '+fmt(v),'good');refresh()}catch(e){toast(e.message,'bad')}};

// ================= pestañas =================
const TABS=['inicio','amigo','desafios','ranking','perfil'];
// ================= Nochebuena =================
const XMAS_AT=new Date('2026-12-24T18:00:00-03:00').getTime();
const isXmas=()=>Date.now()>=XMAS_AT||ls.get('asp_simxmas')==='1';
let cineOn=false,albertBusy=false; // el evento de Navidad tiene prioridad sobre la animación de Nochebuena
function checkXmas(){
  if(!scene||cineOn||finalMode||albertBusy)return;
  if(isXmas()&&!ls.get('asp_xmas_'+me)){if(!ctx)playCine();return}
  const want=placeFor();if(scene.place!==want)scene.setPlace(want);
}
// ---- entrada de invitado (versión de prueba) ----
$('guestForm').onsubmit=async e=>{e.preventDefault();$('guestErr').textContent='';$('guestBtn').disabled=true;
  try{const r=await Backend.guestLogin($('guestPass').value);$('guestPass').value='';if(r.needName){show('vSetName');setTimeout(()=>$('nameIn').focus(),100)}else start()}catch(err){$('guestErr').textContent=err.message}finally{$('guestBtn').disabled=false}};
$('nameForm').onsubmit=async e=>{e.preventDefault();$('nameErr').textContent='';try{await Backend.setName($('nameIn').value);start()}catch(err){$('nameErr').textContent=err.message}};
$('guestRename').onclick=async()=>{const i=await modal('Cambiar mi nombre','<input id="renIn" maxlength="18" style="width:100%;font-size:16px;padding:10px;border-radius:10px;border:1px solid #ddd" value="'+esc(myP().name)+'">',[['Guardar','btn'],['Cancelar','btn ghost']]);
  if(i!==0)return;try{const n=await Backend.setName(document.getElementById('renIn').value);toast('Ahora te llamas '+n+' 🎄','good');await refresh()}catch(err){toast(err.message,'bad')}};
let cineSkip=null;
function playCine(){
  if(cineOn)return;cineOn=true;placeDoor();
  const box=$('cine'),cv=$('cineCv');box.hidden=false;box.className='in';document.body.style.overflow='hidden';
  if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
  FX.playSong&&FX.playSong('silent');scene&&scene.pause(true);
  const capEl=$('cineCap'),subEl=$('cineSub');
  let cs=null;
  if(window.ASP_CONFIG&&ASP_CONFIG.PREVIEW){$('cineX').hidden=false}
  const done=()=>{if(!cineOn||box.className==='out')return;$('cineX').hidden=true;ls.set('asp_xmas_'+me,'1');box.className='out';FX.confetti&&FX.confetti(120,.5,.3);
    setTimeout(()=>{cs&&cs.destroy();box.hidden=true;box.className='';document.body.style.overflow='';cineOn=false;placeDoor();
      if(scene){scene.setPlace(placeFor());scene.pause(albertBusy||tab!=='inicio')}if(!albertBusy)toast('🎄 ¡Feliz Nochebuena! Ahora estamos todos adentro de la casa','good',5000)},1200)};
  cineSkip=done;
  cs=Scene.create(cv,{getActors:()=>D.players.map(p=>({id:p.id,name:p.name,look:lookOf(p.id),motto:p.motto})),meId:me,
    cine:{meName:myP().name,onCap:(a,b)=>{if(a!==capEl.textContent){capEl.textContent=a;capEl.classList.remove('pop');void capEl.offsetWidth;capEl.classList.add('pop')}subEl.textContent=b},onDone:done}});
}
['pointerdown','click','keydown','touchmove','wheel'].forEach(ev=>$('cine').addEventListener(ev,e=>{if(e.target&&e.target.id==='cineX')return;e.preventDefault();e.stopPropagation()},{passive:false}));
$('cineX').onclick=e=>{e.stopPropagation();cineSkip&&cineSkip()};
$('simXmas').onclick=()=>{ls.set('asp_simxmas','1');ls.del('asp_xmas_'+me);go('inicio');setTimeout(checkXmas,300)};
$('simOut').onclick=()=>{ls.del('asp_simxmas');ls.del('asp_xmas_'+me);if(scene)scene.setPlace(placeFor());toast('De vuelta afuera ❄️')};


// ================= en vivo: moverse y jugar juntos =================
let world='plaza',peers={},homeList=[],placingId=null,lastMe={};
let finalMode=false;
const placeFor=()=>finalMode?'in':world==='home'?'home':(isXmas()&&ls.get('asp_xmas_'+me)?'in':'out');
const snowKey=()=>'asp_snow_'+me+'_'+clToday();
let mySnow=0;
function startLive(){
  mySnow=+(ls.get(snowKey())||0);
  Live.start({me,onMsg:onLive});
  Live.send({t:'hb',w:world,snow:mySnow});
  setInterval(()=>{if(!scene||document.hidden)return;Live.send({t:'hb',w:world,snow:mySnow,...lastMe});prunePeers();renderLiveBar()},2000);
  renderLiveBar();
}
function onMeMove(x,y,f){lastMe={x,y,f};Live.send({t:'pos',w:world,x,y,f})}
function onLive(m){
  if(!D||!D.players.some(p=>p.id===m.id))return;
  const prev=peers[m.id],fresh=!prev;
  peers[m.id]={seen:Date.now(),w:m.w||(prev&&prev.w)||'plaza',snow:m.snow!=null?m.snow:(prev&&prev.snow)||0};
  if(fresh&&m.t!=='bye'){award('juntos',null);renderLiveBar();toast('🟢 '+P(m.id).name+' está conectad'+(['javiera','marion'].includes(m.id)?'a':'o')+' ahora','',2600);Live.send({t:'hb',w:world,snow:mySnow,...lastMe})}
  const here=m.w===world;
  switch(m.t){
    case 'hb':case 'pos':if(m.x!=null)scene&&scene.netPos(m.id,m.x,m.y,m.f,here);else if(!here)scene&&scene.netPos(m.id,0,0,0,false);break;
    case 'act':if(here&&scene)scene.netAct(m.id,m.a,m.to);if(m.a==='hug'&&m.to===me)toast('🤗 '+P(m.id).name+' te dio un abrazo','good');break;
    case 'snow':if(here&&scene)scene.netAct(m.id,'snow',m.to);if(m.to===me)toast('❄️ ¡'+P(m.id).name+' te lanzó una bola de nieve!','',2200);break;
    case 'say':if(here&&scene)scene.say(m.id,m.text,3.4);break;
    case 'pet':if(here&&scene)scene.petPoke(m.pet);break;
    case 'home':loadHome();break;
    case 'bye':delete peers[m.id];scene&&scene.netOff(m.id);renderLiveBar();break;
  }
}
function prunePeers(){for(const id in peers)if(Date.now()-peers[id].seen>7000){scene&&scene.netOff(id);delete peers[id]}}
window.addEventListener('pagehide',()=>{try{Live.send({t:'bye'})}catch(e){}});
function renderLiveBar(){
  if(!$('liveBar'))return;const on=Object.keys(peers);
  const where=id=>peers[id].w===world?'':peers[id].w==='home'?' (en la casa)':' (en la plaza)';
  const sc=[[me,mySnow],...on.map(id=>[id,peers[id].snow||0])].filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
  $('liveBar').innerHTML=`<span class="chip"><i class="dot"></i>${on.length?'En línea: Tú, '+on.map(id=>esc(P(id).name)+where(id)).join(', '):'Ahora estás solo/a en línea'}</span>${sc.length?`<span class="chip">❄️ Bolas de hoy: ${sc.map(([id,n])=>(id===me?'Tú':esc(P(id).name))+' '+n).join(' · ')}</span>`:''}`;
}
// controles tipo consola: joystick deslizante
(()=>{const base=$('joy'),knob=$('knob');let pid=null;const R=()=>base.getBoundingClientRect().width*.37;
  const set=(dx,dy)=>{const r=R(),d=Math.hypot(dx,dy),k=d>r?r/d:1;dx*=k;dy*=k;knob.style.transform=`translate(${dx}px,${dy}px)`;let x=dx/r,y=dy/r;if(Math.hypot(x,y)<.22){x=0;y=0}scene&&scene.joy(x,y)};
  const center=e=>{const b=base.getBoundingClientRect();return[e.clientX-(b.left+b.width/2),e.clientY-(b.top+b.height/2)]};
  base.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pid=e.pointerId;try{base.setPointerCapture(pid)}catch(_){}base.classList.add('on');set(...center(e))});
  base.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;e.preventDefault();set(...center(e))});
  const end=e=>{if(e.pointerId!==pid)return;pid=null;base.classList.remove('on');knob.style.transform='';scene&&scene.joy(0,0)};
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>base.addEventListener(ev,end));
  base.addEventListener('contextmenu',e=>e.preventDefault());
  const K={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]},held=new Set();
  const upd=()=>{let x=0,y=0;held.forEach(k=>{x+=K[k][0];y+=K[k][1]});scene&&scene.joy(x,y)};
  addEventListener('keydown',e=>{if(tab!=='inicio'||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if(K[e.key]){e.preventDefault();held.add(e.key);upd()}else if(e.key===' '){e.preventDefault();$('bSnow').click()}});
  addEventListener('keyup',e=>{if(K[e.key]){held.delete(e.key);upd()}});
})();
// pantalla completa de la escena
let fsHome=null;
function setFull(on){const card=$('scene').closest('.scenecard');
  // se mueve la escena directo al <body> para que ocupe toda la pantalla aunque la pestaña tenga animaciones
  if(on&&!fsHome){fsHome=document.createElement('div');fsHome.id='fsHome';card.parentNode.insertBefore(fsHome,card);document.body.appendChild(card)}
  if(!on&&fsHome){fsHome.parentNode.insertBefore(card,fsHome);fsHome.remove();fsHome=null}
  card.classList.toggle('fs',on);document.body.classList.toggle('fsOn',on);setTimeout(placeDoor,60);setTimeout(placeDoor,400);$('bFull').textContent=on?'✕':'⛶';
  try{if(on&&card.requestFullscreen&&!document.fullscreenElement)card.requestFullscreen().catch(()=>{});if(!on&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}}
$('bFull').onclick=()=>setFull(!$('scene').closest('.scenecard').classList.contains('fs'));
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&$('scene').closest('.scenecard').classList.contains('fs'))setFull(false)});
$('bSnow').onclick=()=>{if(!scene)return;const to=scene.act('snow');if(to){if(peers[to]&&peers[to].w===world)award('bola',null);mySnow++;ls.set(snowKey(),mySnow);Live.send({t:'snow',w:world,to,snow:mySnow});renderLiveBar()}else toast('No hay nadie a quien lanzarle ❄️')};
$('bJump').onclick=()=>{if(!scene)return;scene.act('jump');Live.send({t:'act',w:world,a:'jump'})};
$('bEmote').onclick=()=>{$('emotes').hidden=!$('emotes').hidden};
$('emotes').onclick=e=>{const b=e.target.closest('button');if(!b||!scene)return;const a=b.dataset.a;$('emotes').hidden=true;const to=scene.act(a);if(a==='hug'&&to&&peers[to]&&peers[to].w===world)award('abrazo',null);Live.send({t:'act',w:world,a,to});if(a==='hug'&&!to)toast('Acércate a alguien para abrazarlo 🤗')};
$('bChat').onclick=()=>{$('chatBar').hidden=!$('chatBar').hidden;if(!$('chatBar').hidden)$('chatIn').focus()};
$('chatBar').onsubmit=e=>{e.preventDefault();const t=$('chatIn').value.trim().slice(0,40);if(!t||!scene)return;scene.say(me,t,3.4);Live.send({t:'say',w:world,text:t});$('chatIn').value='';$('chatBar').hidden=true};
$('bPad').onclick=()=>{$('ctrl').classList.toggle('off');ls.set('asp_pad',$('ctrl').classList.contains('off')?'0':'1')};
// cambiar de mundo: plaza <-> casa y patio
function setWorld(w,left,after){if(w===world||!scene||cineOn||finalMode)return;const cv=$('scene'),fwd=left!=null?left:w==='home';
  scene.cancelPlacing();placingId=null;$('emotes').hidden=true;cv.classList.add(fwd?'slideOut':'slideOutR');FX.S.tab&&FX.S.tab();
  setTimeout(()=>{world=w;scene.setPlace(placeFor());after&&after();for(const id in peers)if(peers[id].w!==world)scene.netPos(id,0,0,0,false);
    cv.classList.remove('slideOut','slideOutR');cv.classList.add(fwd?'slideIn':'slideInL');setTimeout(()=>cv.classList.remove('slideIn','slideInL'),420);
    renderWorld();if(world==='home')loadHome();lastMe={};Live.send({t:'hb',w:world,snow:mySnow});renderLiveBar()},320)}
// botón para entrar a la casa azul y para salir de la casa
const DOOR={plaza:{lbl:'🏠 Entrar a la casa',x:175,y:76,walk:[175,125],to:'home',arrive:[8,140,64,132]},home:{lbl:'🚪 Salir a la plaza',x:66,y:22,walk:[6,146],to:'plaza',arrive:[175,125,170,138]}};
let doorBusy=false;
function placeDoor(){const b=$('doorBtn');if(!b||!scene)return;const d=DOOR[world],on=!!d&&!cineOn&&placeFor()!=='in';b.hidden=!on;if(!on)return;
  b.textContent=d.lbl;b.classList.toggle('out',world==='home');const cv=$('scene'),x=cv.offsetLeft+d.x/200*cv.offsetWidth,bw=b.offsetWidth,cw=cv.closest('.scenecard').clientWidth,l=Math.max(bw/2+6,Math.min(cw-bw/2-6,x));
  b.style.left=l+'px';b.style.top=(cv.offsetTop+d.y/164*cv.offsetHeight)+'px';b.style.setProperty('--ax',(x-l)+'px')}
addEventListener('resize',()=>requestAnimationFrame(placeDoor));
$('doorBtn').onclick=e=>{e.stopPropagation();if(doorBusy||!scene||cineOn)return;const d=DOOR[world];if(!d)return;doorBusy=true;try{FX.S.click&&FX.S.click()}catch(_){}
  let done=false;const go_=()=>{if(done)return;done=true;const a=d.arrive;setWorld(d.to,null,()=>{scene.placeMe(a[0],a[1],a[2],a[3])});setTimeout(()=>{doorBusy=false},700)};
  scene.walkMe(d.walk[0],d.walk[1],go_);setTimeout(go_,4500)};
function renderWorld(){document.querySelector('.scenecard .sign').hidden=world==='home';$('swipeHint').innerHTML=`<span class="hand">👆</span> Desliza con el dedo sobre la escena para ir a ${world==='home'?'<b>la Plaza</b>':'<b>la Casa y patio</b>'} <span class="dots"><i class="${world==='plaza'?'on':''}"></i><i class="${world==='home'?'on':''}"></i></span>`;$('homeInv').hidden=world!=='home';requestAnimationFrame(placeDoor);$('hello').hidden=world==='home';resetInvHelp();renderInv()}
(()=>{const cv=$('scene');let s=null;
  cv.addEventListener('pointerdown',e=>{if(cineOn||(scene&&scene.placing))return;s={x:e.clientX,y:e.clientY,t:Date.now(),drag:false}});
  cv.addEventListener('pointermove',e=>{if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;if(!s.drag&&Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)*1.3)s.drag=true;
    if(s.drag){cv.classList.add('drag');cv.style.transform=`translateX(${dx*.6}px)`;cv.style.opacity=String(1-Math.min(.5,Math.abs(dx)/600))}});
  const end=e=>{if(!s)return;const dx=e.clientX-s.x,was=s.drag;s=null;cv.classList.remove('drag');cv.style.transform='';cv.style.opacity='';
    if(was&&Math.abs(dx)>60)setWorld(world==='home'?'plaza':'home',dx<0)};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('pointerleave',e=>{if(s&&s.drag)end(e)});
})();
// casa y patio: objetos para decorar
async function loadHome(){try{homeList=await Backend.loadHome()}catch(e){homeList=[]}scene&&scene.setHome(homeList);renderInv()}
function resetInvHelp(){$('invHelp').textContent='Toca un objeto y después toca el lugar donde lo quieres. Los cuadros van en la pared de la casa y los adornos, en el gran árbol del patio.';$('placeCancel').hidden=true}
let invCat='xmas';
$('invSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;invCat=b.dataset.c;$('invSeg').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));renderInv()};
function renderInv(){if(world!=='home'||!window.HOME)return;const un=unlockedSet(),all=HOME.OWN(me,invCat).concat(invCat==='xmas'?Object.keys(HOME.I).filter(k=>HOME.I[k].adv):[]),mine=all.filter(k=>un.has(k)),locked=all.length-mine.length,nx=HOME.nextCount(me,clToday());
  const orn=homeList.filter(h=>HOME.I[h.item]&&HOME.I[h.item].l==='orn'),totalOrn=Object.values(HOME.I).filter(v=>v.l==='orn').reduce((a,v)=>a+(v.o==='*'?1:1),0);
  $('treeProg').textContent=`🎄 Árbol entre todos: ${orn.length} de ${totalOrn} adornos puestos`+(orn.some(h=>h.item==='punta')?' · ⭐ ¡ya tiene estrella!':'');
  $('invGrid').innerHTML=mine.map(id=>{const pl=homeList.some(h=>(h.owner===me||id==='punta')&&h.item===id);return`<button class="inv${pl?' placed':''}${placingId===id?' sel':''}" data-i="${id}"><canvas width="44" height="44"></canvas>${esc(HOME.I[id].n)}<small>${pl?'✓ Puesto':HOME.I[id].l==='wall'?'Para la pared':HOME.I[id].l==='orn'?'Para el árbol':'Para el piso'}</small></button>`}).join('');
  if(locked>0)$('invGrid').insertAdjacentHTML('beforeend',`<div class="inv" style="opacity:.6;cursor:default"><span style="font-size:26px">🔒</span>${locked} más<small>${nx?'Mañana llegan '+nx+' cositas':'En el calendario'}</small></div>`);
  $('invGrid').querySelectorAll('canvas').forEach((cv,i)=>HOME.icon(cv,mine[i]))}
$('invGrid').onclick=e=>{const b=e.target.closest('.inv');if(b)startPlace(b.dataset.i)};
function startPlace(id){if(!scene)return;placingId=id;renderInv();$('placeCancel').hidden=false;
  $('invHelp').textContent='👉 Ahora toca la escena donde quieres poner: '+HOME.I[id].n+(HOME.I[id].l==='wall'?' (va en la pared de la casa)':HOME.I[id].l==='orn'?' (va en el gran árbol del patio)':'');
  $('scene').scrollIntoView({behavior:'smooth',block:'center'});
  const firstTime=!homeList.some(h=>h.owner===me&&h.item===id);
  scene.startPlacing(id,async(x,y)=>{placingId=null;try{await Backend.placeHome({item:id,x:Math.round(x),y:Math.round(y)});if(firstTime)award(HOME.I[id].l==='orn'?'adorno':'decorar',id);FX.S.coin&&FX.S.coin();FX.confetti&&FX.confetti(30,.5,.3);Live.send({t:'home'});await loadHome()}catch(er){toast(er.message,'bad')}resetInvHelp();renderInv()})}
$('placeCancel').onclick=()=>{scene&&scene.cancelPlacing();placingId=null;resetInvHelp();renderInv()};
async function itemTap(it){const d=HOME.I[it.item];if(!d)return;
  if(it.owner!==me&&it.item!=='punta'){toast(`${d.n} · lo puso ${P(it.owner).name}`);return}
  const i=await modal(d.n,'<p class="muted">¿Qué quieres hacer con este objeto?</p>',[['Moverlo',''],['Guardarlo','ghost'],['Nada','ghost']]);
  if(i===0)startPlace(it.item);
  else if(i===1){try{await Backend.removeHome(it.item);Live.send({t:'home'});await loadHome();toast('Guardado en tus cosas')}catch(er){toast(er.message,'bad')}}}


// ================= puntos extra, calendario de adviento, cositas diarias y buzón =================
const BONUS_LBL={pipa:'en Run Pipa Run',santa:'en Santa Express',calor:'en Calurosa Navidad',dulces:'en Dulce Navidad',visita:'por pasar hoy',racha:'🔥 por tu racha',decorar:'por decorar la casa',adorno:'por adornar el árbol',bola:'por la bola de nieve',abrazo:'por el abrazo',juntos:'por jugar juntos en línea',adviento:'del calendario',buzon:'por escribirle a tu amigo secreto'};
async function award(kind,ref,quiet,ask){try{const pts=await Backend.awardBonus(kind,ref,ask);if(pts>0){D.bonus=D.bonus||[];D.bonus.push({player_id:me,day:clToday(),kind,ref:ref||null,pts});if(!quiet){toast(`+${pts} ⭐ ${BONUS_LBL[kind]||''}`,'good',2400);FX.S.coin&&FX.S.coin()}renderAdvent();if(tab==='ranking')renderRanking()}return pts}catch(e){return 0}}
async function dailyBonus(){const a=await award('visita',null,true),b=await award('racha',null,true);if(a||b)toast(`☀️ ¡Hola de nuevo! +${a+b} ⭐ por entrar hoy`+(streak()>1?` · 🔥 ${streak()} días seguidos`:''),'good',3500)}
function streak(){const days=new Set((D.bonus||[]).filter(b=>b.player_id===me&&b.kind==='visita').map(b=>b.day));let s=0;const t=new Date(clToday()+'T12:00:00Z');while(days.has(t.toISOString().slice(0,10))){s++;t.setUTCDate(t.getUTCDate()-1)}return s}
const advOpened=()=>(D.bonus||[]).filter(b=>b.player_id===me&&b.kind==='adviento').map(b=>b.ref);
const ADV_MSG={'2026-12-19':'¡Primera puertita! 🎉 Que empiece la cuenta regresiva más linda del año.','2026-12-20':'Dato navideño: en Chile el Viejito Pascuero llega a medianoche… ¡a portarse bien! 🎅','2026-12-21':'Hoy es el día más largo del año acá en el sur. ¡Más luz para jugar! ☀️','2026-12-22':'Ya falta poquito 👀 ¿Ya sabes qué le vas a regalar a tu amigo secreto?','2026-12-23':'Mañana es Nochebuena. ¡Que no falte el pan de pascua y la cola de mono! 🥂','2026-12-24':'¡Llegó Nochebuena! 🎄 Hoy a las 18:00 pasa algo mágico en la plaza…'};
function levelOf(b){const m=String(b.ref||'').match(/lvl:(\d+)/);return m?+m[1]:0}
function maxLevel(pid){return Math.max(0,...(D.bonus||[]).filter(b=>b.kind==='dulces'&&b.player_id===pid).map(levelOf))}
function levelTop(){return D.players.map(p=>[p.id,maxLevel(p.id)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])}
function extraBest(k){const best={};(D.bonus||[]).filter(b=>b.kind===k).forEach(b=>{const s=+(String(b.ref||'').split(':')[1]||0);if(!best[b.player_id]||s>best[b.player_id])best[b.player_id]=s});return Object.entries(best).sort((a,b)=>b[1]-a[1])}
function drawExtraThumb(k,cv){const gx=cv.getContext('2d'),W=cv.width,H=cv.height;const F=(x,y,w,h,c)=>{gx.fillStyle=c;gx.fillRect(x,y,w,h)};
  if(k==='santa'){const gr=gx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0b1236');gr.addColorStop(1,'#34488a');gx.fillStyle=gr;gx.fillRect(0,0,W,H);gx.fillStyle='#fff6d0';gx.beginPath();gx.arc(W-14,12,6,0,7);gx.fill();
    [[8,40,16,12,'#c86a4a'],[30,36,18,16,'#5a7ab8'],[52,42,16,10,'#e8c07a']].forEach(([x,y,w,h,c])=>{F(x,y,w,h,c);F(x-1,y-2,w+2,2,'#fff');F(x+3,y+4,3,3,'#ffd870')});
    F(10,18,14,5,'#d8283a');F(9,23,17,1,'#f2c14a');F(16,12,5,5,'#fff');F(16,10,5,2,'#d8283a');F(30,18,8,4,'#9a6034');F(42,17,8,4,'#9a6034');F(51,17,2,2,'#ff3030')}
  else if(k==='pipa'){F(0,0,W,H,'#4a2c48');F(0,H-8,W,8,'#e8cfa0');gx.strokeStyle='#2f6fe0';gx.lineWidth=3;gx.beginPath();gx.arc(W/2,H/2-2,14,0,7);gx.stroke();gx.strokeStyle='#6aa8ff';gx.lineWidth=1;gx.beginPath();gx.arc(W/2,H/2-2,15.5,3.3,5.3);gx.stroke();
    gx.fillStyle='#e8902e';gx.beginPath();gx.ellipse(W/2,H/2+6,7,4.5,0,0,7);gx.fill();gx.beginPath();gx.arc(W/2+6,H/2+3,4,0,7);gx.fill();gx.fillStyle='#fff0d8';gx.beginPath();gx.ellipse(W/2+1,H/2+8,5,2,0,0,7);gx.fill();gx.fillStyle='#1a1018';gx.fillRect(W/2+7,H/2+2,1,1);gx.fillStyle='#d8283a';gx.fillRect(W/2+3,H/2-3,5,2);gx.fillStyle='#fff';gx.fillRect(W/2+2,H/2-1,7,1)}
  else if(k==='dulces'){F(0,0,W,H,'#1a2050');const C=['#e8283c','#3cb64a','#ffcc22','#3c8cf0','#c07438','#b04ce0'];for(let y=0;y<5;y++)for(let x=0;x<7;x++){const c=C[(x*3+y*5+(x*y))%6];F(1+x*8,1+y*8,7,7,(x+y)%2?'#2a3060':'#323a70');gx.fillStyle=c;gx.beginPath();gx.arc(4.5+x*8,4.5+y*8,2.6,0,7);gx.fill()}
    for(let x=0;x<W;x+=4){F(x,0,2,1,'#fff');F(x+2,0,2,1,'#e8283c')}}
  else{const gr=gx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#3a9ee8');gr.addColorStop(.55,'#bfe8ff');gr.addColorStop(.55,'#7cc858');gr.addColorStop(1,'#6cb84c');gx.fillStyle=gr;gx.fillRect(0,0,W,H);
    gx.fillStyle='#ffe066';gx.beginPath();gx.arc(W-12,11,7,0,7);gx.fill();F(W-17,9,10,2,'#202028');
    F(30,22,14,10,'#f8c8a0');gx.fillStyle='#f8c8a0';gx.beginPath();gx.ellipse(37,30,9,7,0,0,7);gx.fill();F(31,17,12,6,'#ffffff');F(32,12,10,5,'#f8c8a0');F(31,13,12,2,'#202028');F(32,9,10,3,'#e03a3a');F(31,35,13,6,'#e03a3a');F(33,41,3,7,'#f8c8a0');F(38,41,3,7,'#f8c8a0');
    gx.fillStyle='#4ab0f0';[[14,40],[20,34],[25,30]].forEach(([x,y])=>{gx.beginPath();gx.arc(x,y,2,0,7);gx.fill()});F(4,44,8,8,'#f08030')}}
function renderSanta(){if(!$('santaCard')||!D)return;
  $('santaCard').innerHTML=`<small class="kicker">JUEGOS PARA TODOS · NUEVOS</small>`+Object.entries(EXTRA_GAMES).map(([k,G])=>{const top=extraBest(k).slice(0,3),todayN=(D.bonus||[]).filter(b=>b.kind===k&&b.pts>0&&b.player_id===me&&b.day===clToday()).length;
    return `<div class="xg"><div class="row" style="gap:12px;align-items:center"><canvas data-x="${k}" width="72" height="52"></canvas><div><h3 style="margin:0">${G.emoji} ${esc(G.name)}</h3><p class="muted sm" style="margin:2px 0 0">${esc(G.txt)}</p></div></div>
    ${k==='dulces'?`<p class="muted sm">🏔️ Nivel más alto: ${levelTop().length?levelTop().slice(0,4).map(([id,l],i)=>['🥇','🥈','🥉','4º'][i]+' '+esc(P(id).name)+' nivel '+l).join(' · '):'nadie todavía'}${maxLevel(me)?` · <b>tú puedes retomar en el nivel ${maxLevel(me)}</b>`:''}</p>`:''}<p class="muted sm">${top.length?'Récords: '+top.map(([id,s],i)=>['🥇','🥈','🥉'][i]+' '+esc(P(id).name)+' '+s).join(' · '):'Nadie ha jugado todavía: ¡sé el primero!'} · Hasta +20 ⭐ por partida (3 al día, llevas ${todayN}).</p>
    <button class="btn" data-play="${k}">▶ Jugar ${esc(G.name)}</button></div>`}).join('');
  $('santaCard').querySelectorAll('canvas[data-x]').forEach(cv=>drawExtraThumb(cv.dataset.x,cv));
  $('santaCard').querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>openGame(b.dataset.play,{kind:b.dataset.play}));
}
function renderAdvent(){if(!$('advent')||!D)return;const today=clToday(),op=new Set(advOpened()),s=streak();
  $('advent').innerHTML=`<div class="cardhead"><h3>🗓️ Calendario de Adviento</h3><span class="streak">🔥 ${s} día${s===1?'':'s'} seguido${s===1?'':'s'}</span></div><p class="muted sm">Abre una puertita cada día: trae puntos y un regalo dorado para decorar. ¡Si no entras ese día, se cierra!</p>
  <div class="doors">${ADV_DAYS.map((d,i)=>{const st=op.has(d)?'open':d===today?'today':d<today?'missed':'future';return`<button class="door ${st}" data-d="${d}" ${st==='today'?'':'disabled'}><b>${+d.slice(8)}</b>${st==='open'?'<canvas width="28" height="28"></canvas>':''}<small>${st==='open'?'+'+ADV_PTS[i]+' ⭐':st==='today'?'¡Ábrela!':st==='missed'?'Se cerró':'dic'}</small></button>`}).join('')}</div>`;
  $('advent').querySelectorAll('.door.open canvas').forEach(cv=>HOME.icon(cv,'adv_'+cv.parentNode.dataset.d.slice(8)));
}
$('advent').onclick=async e=>{const b=e.target.closest('.door.today');if(!b||b.classList.contains('opening'))return;const d=b.dataset.d;b.classList.add('opening');FX.S.sparkle&&FX.S.sparkle();
  await new Promise(r=>setTimeout(r,600));const pts=await award('adviento',d,true);if(!pts){renderAdvent();toast('Esta puertita ya no se puede abrir');return}
  FX.confetti&&FX.confetti(120,.5,.3);FX.S.fanfare&&FX.S.fanfare();const k='adv_'+d.slice(8);
  await modal(`🎁 Puertita del ${+d.slice(8)} de diciembre`,`<div class="advgift"><canvas id="advCv" width="96" height="96"></canvas><p><b>+${pts} puntos</b> y un regalo para decorar la Casa y patio: <b>${esc(HOME.I[k].n)}</b></p><p class="muted">${ADV_MSG[d]||''}</p></div>`,[['¡Genial!','']],()=>HOME.icon($('advCv'),k));
  renderAdvent();renderInv()};
function unlockedSet(){return HOME.unlocked(me,clToday(),advOpened())}
async function checkNewItems(){if(!D||!window.HOME)return;if(!$('modal').hidden||ctx||cineOn){setTimeout(checkNewItems,4000);return}
  const ord=HOME.order(me),un=unlockedSet(),n=ord.filter(k=>un.has(k)).length,key='asp_unl_'+me,seen=+(ls.get(key)||0);ls.set(key,n);
  if(n<=seen)return;const nuevos=ord.filter(k=>un.has(k)).slice(seen,n);
  await modal(seen?'🎁 ¡Te llegaron cositas nuevas!':'🎁 ¡Tienes cositas para decorar!',`<p class="muted">${seen?'Hoy':'Para empezar'} recibiste ${nuevos.length} cosas para la <b>Casa y patio</b> (desliza la escena de inicio para ir). Cada día llegan más, y decorar también da puntos.</p><div class="invgrid newitems">${nuevos.map(k=>`<div class="inv"><canvas width="44" height="44" data-k="${k}"></canvas>${esc(HOME.I[k].n)}</div>`).join('')}</div>`,[['¡A decorar!',''],['Después','ghost']],b=>b.querySelectorAll('canvas[data-k]').forEach(cv=>HOME.icon(cv,cv.dataset.k))).then(i=>{if(i===0){go('inicio');setWorld('home')}});
}
function renderBuzon(){if(!$('buzon')||!D)return;const a=D.assignments.find(x=>x.giver===me),rec=(D.notes||[]).filter(n=>!n.mine),sent=(D.notes||[]).filter(n=>n.mine);
  const fmtD=s=>new Date(s).toLocaleString('es-CL',{timeZone:'America/Santiago',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  $('buzon').innerHTML=`<h3>📮 Buzón secreto</h3>${a?`<p class="muted sm">Escríbele a <b>${esc(P(a.receiver).name)}</b> sin que sepa que eres tú: un saludo, una pista falsa, un piropo… (+5 ⭐ una vez al día)</p><textarea id="noteIn" maxlength="140" placeholder="Ej: Este año te tengo una sorpresa que te va a encantar 🤫"></textarea><div class="row" style="justify-content:space-between;align-items:center"><small class="muted" id="noteCnt">0/140</small><button class="btn sm" id="noteSend">Enviar anónimo</button></div>`:'<p class="muted sm">Cuando Javiera lance el sorteo, podrás escribirle mensajes anónimos a tu amigo secreto.</p>'}
  ${rec.length?`<h4>Mensajes que te dejó tu amigo secreto</h4>${rec.slice().reverse().map(n=>`<div class="note">${esc(n.text)}<small>${fmtD(n.created_at)} · anónimo</small></div>`).join('')}`:'<p class="muted sm">Todavía no te han escrito. 👀</p>'}
  ${sent.length?`<details><summary class="muted sm">Lo que tú has enviado (${sent.length})</summary>${sent.slice().reverse().map(n=>`<div class="note mine">${esc(n.text)}<small>${fmtD(n.created_at)}</small></div>`).join('')}</details>`:''}`;
  if(a){$('noteIn').oninput=()=>$('noteCnt').textContent=$('noteIn').value.length+'/140';
    $('noteSend').onclick=async()=>{const t=$('noteIn').value.trim();if(!t)return toast('Escribe algo primero');$('noteSend').disabled=true;try{const pts=await Backend.sendNote(t);toast('📮 ¡Mensaje enviado en secreto!'+(pts?` +${pts} ⭐`:''),'good');FX.S.coin&&FX.S.coin();await refresh()}catch(e){toast(e.message,'bad')}finally{if($('noteSend'))$('noteSend').disabled=false}}}
}

// ================= recordatorio del easter egg =================
let lastRemind=Date.now();
const EGG_NUDGES=['👀 Psst… ¿ya encontraste el easter egg? Está más cerca de lo que crees.','🥚 El easter egg sigue escondido… ¡date una vuelta por la pantalla de inicio!','✨ Hay un secreto en la escena de inicio esperando que lo descubras.','🔎 ¿Y el easter egg? Todavía no lo has encontrado…','🌨️ Algo mágico se esconde en la escena… ¿te animas a buscarlo?'];
function eggReminder(){
  if(!D||ctx||cineOn||tab!=='inicio'||document.hidden||isXmas()||ended())return;
  if((D.eggReports||[]).some(e=>e.player_id===me))return;
  if(Date.now()-lastRemind<4*60*1000)return;lastRemind=Date.now();
  toast(EGG_NUDGES[Math.floor(Math.random()*EGG_NUDGES.length)]+(EGG_COMPETE.includes(me)?'':' (tú juegas por diversión)'),'',6000);
}

// ================= récords por juego =================
function renderGameTop(){
  const rows=Object.keys(GAMES).map(gk=>{const best={},own=ownerOf(gk);
    D.runs.filter(r=>r.game===gk).forEach(r=>{if(!best[r.player_id]||r.score>best[r.player_id].s)best[r.player_id]={s:r.score,ch:false}});
    D.scores.forEach(s=>{const ch=D.challenges.find(c=>c.id===s.challenge_id);if(!ch||ch.status!=='done'||ch.owner!==own)return;if(!best[s.player_id]||s.score>best[s.player_id].s)best[s.player_id]={s:s.score,ch:s.player_id!==own}});
    return{gk,top:Object.entries(best).sort((a,b)=>b[1].s-a[1].s).slice(0,3)}});
  Object.keys(EXTRA_GAMES).forEach(k=>rows.push({gk:k,top:extraBest(k).slice(0,3).map(([id,s])=>[id,{s,ch:false}])}));
  rows.push({gk:'dulces',name:'Dulce Navidad · nivel más alto',top:levelTop().slice(0,4).map(([id,l])=>[id,{s:'Nivel '+l,ch:false}])});
  $('gameTop').innerHTML=`<h3>🏅 Récords por juego</h3><p class="muted sm">El mejor puntaje de cada uno en cada juego (incluye los desafíos ya revelados).</p><div class="gtop">${rows.map(({gk,top,name})=>`<div class="g"><canvas data-g="${gk}" width="56" height="40"></canvas><div><b>${esc(name||(GAMES[gk]||EXTRA_GAMES[gk]).name)}</b><ol>${top.length?top.map(([pid,x],i)=>`<li><span>${['🥇','🥈','🥉','4º'][i]} ${esc(P(pid).name)}${x.ch?' <small>(desafío)</small>':''}</span><b>${x.s}</b></li>`).join(''):'<li><small>Nadie ha jugado todavía</small></li>'}</ol></div></div>`).join('')}</div>`;
  $('gameTop').querySelectorAll('canvas[data-g]').forEach(cv=>{if(EXTRA_GAMES[cv.dataset.g]){cv.width=72;cv.height=52;drawExtraThumb(cv.dataset.g,cv)}else thumb(cv.dataset.g,cv)});
}

function route(){const t=location.hash.slice(1);go(TABS.includes(t)?t:'inicio',true)}
function go(t,silent){
  const prev=TABS.indexOf(tab),next=TABS.indexOf(t);tab=t;
  TABS.forEach(x=>{const s=$('t-'+x);s.hidden=x!==t;if(x===t){s.classList.toggle('fromL',next<prev);s.style.animation='none';void s.offsetWidth;s.style.animation=''}});
  document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===t));
  if(!silent)FX.S.tab();scrollTo({top:0,behavior:'smooth'});
  if(t==='amigo')gateAmigo();if(t==='inicio')requestAnimationFrame(placeDoor);
  if(D){if(t==='ranking')renderRanking();if(t==='perfil'){draft=null;renderPerfil()}}
  scene&&scene.pause(t!=='inicio');
  if(scene&&t==='inicio'&&prev!==next)scene.resetEgg();
}
addEventListener('hashchange',route);
$('musicBtn').classList.toggle('off',!FX.music);$('muteBtn').classList.toggle('off',FX.muted);
$('musicBtn').onclick=()=>{const on=FX.toggleMusic();$('musicBtn').classList.toggle('off',!on);toast(on?'Música navideña ♫':'Música apagada')};
$('muteBtn').onclick=()=>{const m=FX.toggleMute();$('muteBtn').classList.toggle('off',m);$('muteBtn').textContent=m?'×':'♪'};

// ================= juegos en marco =================
const frame=$('frame');
$('playBtn').onclick=()=>{if(ended()){toast('El concurso ya cerró','bad');return}openGame(myP().game,{kind:'solo'})};
const EXTRA_GAMES={santa:{file:'games/santa.html',name:'Santa Express',emoji:'🎅',ref:2500,txt:'Guía el trineo por el cielo y lanza a cada chimenea el regalo que pide su letrero. ¡Cada nivel es más difícil!'},calor:{file:'games/calor.html',name:'Calurosa Navidad',emoji:'☀️',ref:4000,txt:'El Viejito Pascuero en traje de baño esquiva el agua. ¡Déjalo empapado antes de que el solazo lo seque!'},pipa:{file:'games/pipa.html',name:'Run Pipa Run',emoji:'🐹',ref:12000,txt:'Pipa, la hámster dorada, comió demasiado en Navidad. Gira su rueda azul con el dedo, dale comida y agua… ¡y que no se te suelte!'},dulces:{file:'games/dulces.html',name:'Dulce Navidad',emoji:'🍬',ref:180000,txt:'Junta 3 o más dulces navideños iguales, arma especiales y cumple la meta de cada nivel antes de quedarte sin movimientos.'}};
async function openGame(game,c){
  ctx={...c,game,sent:false};FX.pauseMusic(true);scene&&scene.pause(true);FX.S.whoosh();
  const cu=$('curtain');cu.classList.remove('go');void cu.offsetWidth;cu.classList.add('go');
  await FX.sleep(380);
  const owner=ownerOf(game)||me,q=new URLSearchParams({mode:c.kind==='challenge'?'challenge':'solo',vs:c.vs||'',look:JSON.stringify(lookOf(owner))});if(game==='dulces')q.set('lvl',String(maxLevel(me)||1));
  if(window.GAMEFILES&&GAMEFILES[game]){if(openGame.url)URL.revokeObjectURL(openGame.url);const html=GAMEFILES[game].replace('<head>','<head><script>window.__Q='+JSON.stringify(q.toString()).replace(/</g,'\\u003c')+'<\/script>');openGame.url=URL.createObjectURL(new Blob([html],{type:'text/html'}));frame.src=openGame.url}
  else frame.src=(GAMES[game]||EXTRA_GAMES[game]).file+'?'+q;
  frame.classList.add('on');document.body.style.overflow='hidden';
}
async function closeGame(){
  const cu=$('curtain');cu.classList.remove('go');void cu.offsetWidth;cu.classList.add('go');
  await FX.sleep(380);frame.classList.remove('on');frame.src='about:blank';document.body.style.overflow='';FX.pauseMusic(false);scene&&scene.pause(tab!=='inicio');if(scene&&tab==='inicio')scene.resetEgg();
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&scene&&tab==='inicio'&&!frame.classList.contains('on'))scene.resetEgg()});
async function afterPoints(){const n=await Backend.claimGifts();await refresh();if(n)setTimeout(showGifts,500)}
async function sendChallenge(score,data){if(ctx.sent)return ctx.res;ctx.sent=true;ctx.res=Backend.submitChallengeScore(ctx.id,score,data).catch(e=>{toast(e.message,'bad');return null});return ctx.res}
addEventListener('message',async e=>{
  if(e.source!==frame.contentWindow||!ctx)return;const m=e.data;if(!m||typeof m!=='object')return;
  if(m.type==='result'&&m.data&&typeof m.data==='object'){
    const score=Math.max(0,+m.data.score||0);
    if(EXTRA_GAMES[ctx.kind]){const k=ctx.kind,G=EXTRA_GAMES[k],pts=Math.min(20,Math.round(score/G.ref*20));
      const ref='score:'+score+(k==='dulces'?':lvl:'+Math.max(1,+m.data.level||1):''),prevLv=k==='dulces'?maxLevel(me):0;const got=await award(k,ref,true,pts);if(!got&&!(D.bonus||[]).some(b=>b.player_id===me&&b.kind===k&&b.ref===ref))D.bonus.push({player_id:me,day:clToday(),kind:k,ref,pts:0});renderSanta();if(k==='dulces'&&maxLevel(me)>prevLv&&prevLv)setTimeout(()=>toast('🍬 ¡Nuevo nivel más alto en Dulce Navidad: '+maxLevel(me)+'!','good',4000),4700);
      toast(got?`${G.emoji} ¡${score} puntos en ${G.name}! +${got} ⭐ para el ranking`:pts?`${G.emoji} ${score} puntos · ya sumaste los 3 premios de hoy en ${G.name}`:`${G.emoji} ¡Sigue practicando!`,'good',4500)}
    else if(ctx.kind==='solo'){
      const today=clToday(),done=new Set(D.retos.filter(r=>r.player_id===me&&r.day===today).map(r=>r.reto_id));
      const newly=retosFor(today,me,myP().game).filter(([id,,f])=>!done.has(id)&&f(m.data)),best=standings()[me].best;
      try{const pts=await Backend.submitRun(score,m.data,newly.map(r=>r[0]));let msg='+'+pts+' pts de progreso';if(pts>best)msg+=' · ¡nuevo récord!';if(newly.length)msg+=' · ¡reto cumplido! +'+newly.length*RETO_PTS;toast(msg,'good',4500);if(newly.length||pts>best)setTimeout(()=>FX.confetti(140),300);
        D=await Backend.load();ctx.gifts=(ctx.gifts||0)+await Backend.claimGifts()}catch(err){toast(err.message,'bad')}
    }else await sendChallenge(score,m.data);
  }
  if(m.type==='quit'&&ctx.kind==='challenge')await sendChallenge(0,{abandono:true});
  if(m.type==='home'){
    const c=ctx;quiet=true;if(c.kind==='challenge')markSeen(['r'+c.id]);
    if(c.kind==='challenge'&&!c.sent)await sendChallenge(0,{abandono:true});
    const res=c.kind==='challenge'?await c.res:null;
    ctx=null;await closeGame();await afterPoints();
    if(c.kind==='challenge'&&res){
      if(res.status==='done'){location.hash='desafios';reveal(c.id)}
      else{FX.S.good();await modal('🤫 Puntaje guardado en secreto',`Listo. Ahora le toca a <b>${esc(c.vs)}</b> defender su juego. Cuando juegue, se revela quién ganó con una animación sorpresa.`,[['¡OK!','']])}
    }
    quiet=false;setTimeout(showGifts,600);
  }
});

boot();
})();

