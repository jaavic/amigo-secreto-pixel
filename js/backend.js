// Capa de datos: Supabase (producción) o modo demo (localStorage)
const PLAYERS_DEFAULT=[
  {id:'javiera',name:'Javiera',game:'mama',color:'#e04848',is_admin:true},
  {id:'vicente',name:'Vicente',game:'vicente',color:'#40b050'},
  {id:'dani',name:'Dani',game:'piloto',color:'#3870e0'},
  {id:'marion',name:'Marion',game:'ninfas',color:'#f878b8'}];
const SETTINGS_DEFAULT={goal:40000,split:60,end_at:'2026-12-24T20:00:00-03:00',refs:{ninfas:500,piloto:320,mama:330,vicente:420},prize1:'',prize2:'',drawn_at:null};
const CATALOG_IDS=['gorro_santa','cuernos_reno','gorro_duende','gorro_lana','corona_acebo','orejeras','estrella','gorro_jengibre','nariz_reno','lentes_estrella','barba_santa','gafas_nieve','mejillas','bufanda_roja','bufanda_verde','bufanda_rayas','collar_luces','sueter_rojo','sueter_arbol','chaqueta_duende','traje_santa','chaleco_jengibre','sueter_reno','baston','taza','campana','regalito','farol'];
const clToday=()=>{try{return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}catch(e){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}};
// puntos extra (plaza, casa, calendario, buzón): puntos y máximo por día de cada actividad
const BONUS={santa:{max:20,day:3},calor:{max:20,day:3},dulces:{max:20,day:3},pipa:{max:20,day:3},visita:{pts:5,day:1},racha:{day:1},adviento:{day:1},decorar:{pts:3,day:5,uniq:1},adorno:{pts:4,day:3,uniq:1},bola:{pts:1,day:8},abrazo:{pts:3,day:2},juntos:{pts:5,day:1},buzon:{pts:5,day:1}};
const ADV_DAYS=['2026-12-19','2026-12-20','2026-12-21','2026-12-22','2026-12-23','2026-12-24'],ADV_PTS=[15,20,15,25,20,30];

const Backend=(()=>{
  const cfg=window.ASP_CONFIG||{};
  const useSupa=!!(cfg.SUPABASE_URL&&cfg.SUPABASE_ANON_KEY&&window.supabase);
  return useSupa?Supa(cfg):Demo();
})();

// ------------------------------------------------------------------
function Supa(cfg){
  const sb=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  const err=r=>{if(r.error)throw new Error(r.error.message);return r.data};
  let me=null;
  return{
    mode:'supabase',
    async init(){
      const {data:{session}}=await sb.auth.getSession();
      if(!session)return{user:null,me:null};
      me=err(await sb.rpc('claim_player'));
      let want=false;try{want=localStorage.getItem('asp_wantpass')==='1'}catch(e){}
      const guest=!!(session.user.user_metadata||{}).guest;
      const needPass=!!me&&!guest&&(want||!(session.user.user_metadata||{}).has_password);
      let needName=false;if(guest&&me){const r=await sb.from('players').select('name').eq('id',me).maybeSingle();needName=!(r.data&&r.data.name)}
      return{user:session.user,me,needPass,needName,email:session.user.email};
    },
    // ----- entrada de invitado: la clave la valida el servidor (guest_signup), nunca la página -----
    async guestLogin(pass){let saved=null;try{saved=JSON.parse(localStorage.getItem('asp_guest_cred')||'null')}catch(e){}
      const r=await sb.rpc('guest_signup',{p_pass:String(pass||''),p_reuse:saved&&saved.email||null});if(r.error)throw new Error(r.error.message);
      const cred=r.data&&r.data.reuse?saved:r.data;err(await sb.auth.signInWithPassword({email:cred.email,password:cred.password}));
      try{localStorage.setItem('asp_guest_cred',JSON.stringify({email:cred.email,password:cred.password}))}catch(e){}
      const meId=err(await sb.rpc('claim_player'));me=meId;const p=await sb.from('players').select('name').eq('id',meId).maybeSingle();return{needName:!(p.data&&p.data.name)}},
    async setName(name){return err(await sb.rpc('set_guest_name',{p_name:String(name||'')}))},
    async signIn(email,password){err(await sb.auth.signInWithPassword({email,password}));try{localStorage.removeItem('asp_wantpass')}catch(e){}},
    async setPassword(password){err(await sb.auth.updateUser({password,data:{has_password:true}}));try{localStorage.removeItem('asp_wantpass')}catch(e){}},
    async sendLink(email){try{localStorage.setItem('asp_wantpass','1')}catch(e){}err(await sb.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname,shouldCreateUser:true}}))},
    async verifyCode(email,token){err(await sb.auth.verifyOtp({email,token,type:'email'}))},
    async logout(){await sb.auth.signOut();me=null},
    onAuth(cb){sb.auth.onAuthStateChange((ev)=>{if(ev==='SIGNED_IN'||ev==='SIGNED_OUT')cb(ev)})},
    async load(){
      const q=t=>sb.from(t).select('*');
      const [players,settings,runs,retos,quiz,challenges,scores,wishes,fund,assignments,guesses,items,looks,eggRank,eggReports,bonus,notes]=await Promise.all([
        sb.from('players').select('id,name,game,color,is_admin,motto,is_guest'),q('settings').eq('id',1).maybeSingle(),
        sb.from('runs').select('id,player_id,game,score,pts,day,created_at').order('created_at',{ascending:false}).limit(3000),
        q('retos_done'),q('quiz_answers'),q('challenges').order('created_at',{ascending:false}),q('challenge_scores'),q('wishes').order('created_at'),q('fund'),
        sb.from('assignments').select('giver,receiver'),q('guesses'),sb.from('items').select('id,owner,item,source,opened,created_at').order('created_at'),q('looks'),sb.rpc('egg_ranking'),q('egg_reports'),q('bonus_points'),sb.rpc('my_notes')]);
      return{players:err(players).filter(p=>!p.is_guest||p.name),settings:{...SETTINGS_DEFAULT,...(err(settings)||{})},runs:err(runs),retos:err(retos),quiz:err(quiz),challenges:err(challenges),scores:err(scores),wishes:err(wishes),fund:err(fund),assignments:err(assignments),guesses:err(guesses),items:err(items),looks:err(looks),eggRank:err(eggRank)||[],eggReports:err(eggReports)||[],bonus:bonus.error?[]:bonus.data,notes:notes.error?[]:notes.data};
    },
    async submitRun(score,data,retos){return err(await sb.rpc('submit_run',{p_score:Math.round(score),p_data:data,p_retos:retos}))},
    async answerQuiz(choice,ok){err(await sb.rpc('answer_quiz',{p_choice:choice,p_ok:ok}))},
    async createChallenge(owner){return err(await sb.rpc('create_challenge',{p_owner:owner}))},
    async startOwnerTurn(id){err(await sb.rpc('start_owner_turn',{p_id:id}))},
    async submitChallengeScore(id,score,data){return err(await sb.rpc('submit_challenge_score',{p_id:id,p_score:Math.round(score),p_data:data}))},
    async forfeitStale(){try{err(await sb.rpc('forfeit_stale'))}catch(e){}},
    async markSeen(id){err(await sb.rpc('mark_seen',{p_id:id}))},
    async addWish(w){err(await sb.from('wishes').insert({player_id:me,text:w.text,note:w.note||null,link:w.link||null}))},
    async delWish(id){err(await sb.from('wishes').delete().eq('id',id))},
    async setFund(a){err(await sb.rpc('set_fund',{p_amount:Math.round(a)}))},
    async saveSettings(s){err(await sb.from('settings').update({goal:s.goal,split:s.split,end_at:s.end_at,refs:s.refs,prize1:s.prize1||'',prize2:s.prize2||''}).eq('id',1))},
    async runDraw(){err(await sb.rpc('run_draw'))},
    async submitEgg(t){err(await sb.rpc('submit_egg',{p_answer:t}))},
    async reviewEgg(p,st){err(await sb.rpc('review_egg',{p_player:p,p_status:st}))},
    async saveGuess(g){err(await sb.rpc('save_guess',{p_guess:g}))},
    async claimGifts(){try{return err(await sb.rpc('claim_gifts'))||0}catch(e){return 0}},
    async openGift(id){return err(await sb.rpc('open_gift',{p_id:id}))},
    async sendGift(id){err(await sb.rpc('send_gift',{p_id:id}))},
    async saveLook(l){err(await sb.rpc('save_look',{p_look:l}))},
    async setMotto(m){err(await sb.rpc('set_motto',{p_motto:m}))},
    client:()=>sb,
    async awardBonus(kind,ref,pts){return err(await sb.rpc('award_bonus',{p_kind:kind,p_ref:ref||null,p_pts:pts??null}))||0},
    async sendNote(text){return err(await sb.rpc('send_note',{p_text:text}))||0},
    async loadHome(){return err(await sb.from('home_items').select('uid,owner,item,x,y,flip'))||[]},
    async placeHome(it){err(await sb.rpc('place_home_item',{p_item:it.item,p_x:it.x,p_y:it.y,p_flip:!!it.flip}))},
    async removeHome(item){err(await sb.rpc('remove_home_item',{p_item:item}))},
    onChange(cb){try{sb.channel('asp').on('postgres_changes',{event:'*',schema:'public',table:'challenges'},cb).on('postgres_changes',{event:'INSERT',schema:'public',table:'runs'},cb).subscribe()}catch(e){}},
  };
}

// ------------------------------------------------------------------
function Demo(){
  const KEY='asp2_demo';
  const blank=()=>({settings:{...SETTINGS_DEFAULT},runs:[],retos:[],quiz:[],challenges:[],scores:[],wishes:[],fund:[],assignments:[],guesses:[],items:[],looks:[],eggs:[],bonus:[],notes:[],seq:1});
  let db;try{db=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  if(!db||!db.items)db=blank();if(!db.eggs)db.eggs=[];
  let me=null;try{me=sessionStorage.getItem('asp2_demo_me')}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
  const nid=()=>db.seq++;
  const now=()=>new Date().toISOString();
  const need=()=>{if(!me)throw new Error('Elige un jugador')};
  const open=()=>Date.now()<new Date(db.settings.end_at).getTime();
  const game=p=>(PLAYERS_DEFAULT.find(x=>x.id===p)||{}).game||'';
  const guests=()=>db.guests||(db.guests=[]);
  const allPlayers=()=>PLAYERS_DEFAULT.concat(guests().filter(g=>g.name));
  function closeTurn(id,p,score,data){
    const c=db.challenges.find(c=>c.id===id);if(!c)throw new Error('No existe');
    if(c.status==='challenger_playing'&&c.challenger===p){db.scores.push({challenge_id:id,player_id:p,score,data});c.status='waiting_owner';save();return{status:'waiting_owner'}}
    if(c.status==='owner_playing'&&c.owner===p){db.scores.push({challenge_id:id,player_id:p,score,data});const a=db.scores.find(s=>s.challenge_id===id&&s.player_id===c.challenger).score;
      c.winner=a>score?c.challenger:score>a?c.owner:'empate';c.status='done';c.done_at=now();c.seen_owner=false;c.seen_challenger=false;save();return{status:'done',winner:c.winner}}
    throw new Error('No te corresponde jugar este desafío ahora');
  }
  return{
    mode:'demo',
    async init(){const gu=guests().find(g=>g.id===me);return{user:me?{email:'demo'}:null,me,needName:!!(gu&&!gu.name)}},
    // ----- entrada de invitado (solo versión de prueba): la clave se compara con su huella SHA-256, no se guarda en texto -----
    async guestLogin(pass){const want=(window.ASP_CONFIG||{}).GUEST_HASH;if(!want)throw new Error('La entrada de invitado no está disponible');
      const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(pass||'')));const hex=[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
      if(hex!==want)throw new Error('Esa no es la clave de invitado');
      let id=null;try{id=localStorage.getItem('asp_guest_id')}catch(e){}if(!id||!guests().some(g=>g.id===id)){id='inv_'+Math.random().toString(36).slice(2,7);guests().push({id,name:'',game:'',color:'#c08040',guest:true});save();try{localStorage.setItem('asp_guest_id',id)}catch(e){}}
      await this.demoLogin(id);const gu=guests().find(g=>g.id===id);return{needName:!gu.name}},
    async setName(name){need();name=String(name||'').trim().replace(/\s+/g,' ').slice(0,18);if(name.length<2)throw new Error('Escribe un nombre de al menos 2 letras');
      const gu=guests().find(g=>g.id===me);if(!gu)throw new Error('Solo los invitados pueden cambiar su nombre aquí');
      if(allPlayers().some(p=>p.id!==me&&p.name.toLowerCase()===name.toLowerCase()))throw new Error('Ese nombre ya lo tiene otra persona');gu.name=name;save();return name},
    async demoLogin(p){me=p;try{sessionStorage.setItem('asp2_demo_me',p);localStorage.setItem('asp2_demo_me',p)}catch(e){}},
    async logout(){me=null;try{sessionStorage.removeItem('asp2_demo_me');localStorage.removeItem('asp2_demo_me')}catch(e){}},
    client:()=>null,
    async awardBonus(kind,ref,ask){need();if(!open())return 0;const R=BONUS[kind];if(!R)return 0;const d=clToday();db.bonus=db.bonus||[];
      const mine=db.bonus.filter(b=>b.player_id===me&&b.kind===kind);
      if(R.uniq&&mine.some(b=>b.ref===ref))return 0;if(mine.filter(b=>b.day===d&&b.pts>0).length>=R.day){if(kind==='santa'||kind==='calor'||kind==='dulces'||kind==='pipa'){db.bonus.push({player_id:me,day:d,kind,ref:ref||null,pts:0,created_at:new Date().toISOString()});save()}return 0}
      let pts=R.pts||0;if(R.max)pts=Math.max(0,Math.min(R.max,Math.round(+ask||0)));
      if(kind==='adviento'){const i=ADV_DAYS.indexOf(d);if(i<0||ref!==d)return 0;pts=ADV_PTS[i]}
      if(kind==='racha'){const days=new Set(db.bonus.filter(b=>b.player_id===me&&b.kind==='visita').map(b=>b.day));let s=0;const t=new Date(d+'T12:00:00Z');while(days.has(t.toISOString().slice(0,10))){s++;t.setUTCDate(t.getUTCDate()-1)}pts=Math.min(10,2*(s-1));if(pts<=0)return 0}
      db.bonus.push({player_id:me,day:d,kind,ref:ref||null,pts,created_at:new Date().toISOString()});save();return pts},
    async sendNote(text){need();const a=db.assignments.find(x=>x.giver===me);if(!a)throw new Error('Todavía no se hace el sorteo');text=String(text||'').trim().slice(0,140);if(!text)throw new Error('Escribe algo');
      db.notes=db.notes||[];db.notes.push({id:db.seq++,from:me,to:a.receiver,text,created_at:new Date().toISOString()});save();return this.awardBonus('buzon')},
    async loadHome(){try{return JSON.parse(localStorage.getItem('asp_home_demo')||'[]')}catch(e){return[]}},
    async placeHome(it){need();const l=await this.loadHome();const uid=(it.item==='punta'?'todos':me)+':'+it.item;const i=l.findIndex(q=>q.uid===uid);const row={uid,owner:me,item:it.item,x:it.x,y:it.y,flip:!!it.flip};if(i>=0)l[i]=row;else l.push(row);localStorage.setItem('asp_home_demo',JSON.stringify(l))},
    async removeHome(item){need();const l=(await this.loadHome()).filter(q=>q.uid!==(item==='punta'?'todos':me)+':'+item);localStorage.setItem('asp_home_demo',JSON.stringify(l))},
    onAuth(){},
    async load(){
      const vis=db.scores.filter(s=>s.player_id===me||db.challenges.find(c=>c.id===s.challenge_id)?.status==='done');
      const op=open();
      return JSON.parse(JSON.stringify({players:allPlayers().map(p=>({...p,motto:(db.mottos||{})[p.id]||null})),settings:db.settings,runs:db.runs.slice().reverse(),retos:db.retos,quiz:db.quiz,challenges:db.challenges.slice().reverse(),scores:vis,wishes:db.wishes,fund:db.fund,
        assignments:db.assignments.filter(a=>a.giver===me||!op),guesses:db.guesses.filter(g=>g.player_id===me||!op),items:db.items.filter(i=>i.owner===me).map(({earned_by,...r})=>r),looks:db.looks,
        eggRank:db.eggs.map(({answer,...r})=>r).sort((a,b)=>a.created_at<b.created_at?-1:1),eggReports:db.eggs.filter(e=>e.player_id===me||me==='javiera'),bonus:db.bonus||[],notes:(db.notes||[]).filter(n=>n.to===me||n.from===me).map(n=>({id:n.id,text:n.text,created_at:n.created_at,mine:n.from===me}))}));
    },
    async submitRun(score,data,retos){need();if(!open())throw new Error('El concurso ya cerró');const g=game(me),ref=db.settings.refs[g]||400,pts=Math.min(200,Math.round(100*score/ref)),d=clToday();
      db.runs.push({id:nid(),player_id:me,game:g,score:Math.round(score),pts,day:d,created_at:now()});
      (retos||[]).forEach(r=>{if(r.startsWith(g)&&!db.retos.some(x=>x.player_id===me&&x.day===d&&x.reto_id===r))db.retos.push({player_id:me,day:d,reto_id:r})});save();return pts},
    async answerQuiz(choice,ok){need();const d=clToday();if(!db.quiz.some(q=>q.player_id===me&&q.day===d))db.quiz.push({player_id:me,day:d,choice,ok});save()},
    async createChallenge(owner){need();if(!open())throw new Error('El concurso ya cerró');if(owner===me)throw new Error('No puedes desafiarte a ti mismo');
      if(db.challenges.filter(c=>c.challenger===me&&c.owner===owner&&c.status!=='done').length>=3)throw new Error('Ya tienes 3 desafíos esperando respuesta de esa persona');const d=clToday();
      const c={id:nid(),challenger:me,owner,game:game(owner),status:'challenger_playing',winner:null,turn_started_at:now(),created_at:now(),day:d,seen_challenger:false,seen_owner:false};db.challenges.push(c);save();return c.id},
    async startOwnerTurn(id){need();const c=db.challenges.find(c=>c.id===id);if(!c||c.owner!==me||c.status!=='waiting_owner')throw new Error('Este desafío no está esperando tu turno');c.status='owner_playing';c.turn_started_at=now();save()},
    async submitChallengeScore(id,score,data){need();return closeTurn(id,me,Math.round(score),data)},
    async forfeitStale(){db.challenges.filter(c=>(c.status==='challenger_playing'||c.status==='owner_playing')&&Date.now()-new Date(c.turn_started_at)>20*60000).forEach(c=>{try{closeTurn(c.id,c.status==='challenger_playing'?c.challenger:c.owner,0,{abandono:true})}catch(e){}})},
    async markSeen(id){const c=db.challenges.find(c=>c.id===id);if(c){if(c.challenger===me)c.seen_challenger=true;if(c.owner===me)c.seen_owner=true;save()}},
    async addWish(w){need();db.wishes.push({id:nid(),player_id:me,text:w.text,note:w.note||null,link:w.link||null,created_at:now()});save()},
    async delWish(id){db.wishes=db.wishes.filter(w=>!(w.id===id&&w.player_id===me));save()},
    async setFund(a){need();const f=db.fund.find(f=>f.player_id===me);if(f)f.amount=a;else db.fund.push({player_id:me,amount:a});save()},
    async saveSettings(s){if(me!=='javiera')throw new Error('Solo la administradora');db.settings={...db.settings,...s};save()},
    async runDraw(){if(me!=='javiera')throw new Error('Solo la administradora puede lanzar el sorteo');if(db.assignments.length)throw new Error('El sorteo ya se hizo');
      const ids=PLAYERS_DEFAULT.map(p=>p.id);let perm;do{perm=ids.slice().sort(()=>Math.random()-.5)}while(perm.some((x,i)=>x===ids[i]));
      db.assignments=ids.map((g,i)=>({giver:g,receiver:perm[i]}));db.settings.drawn_at=now();save()},
    async submitEgg(t){need();if(!open())throw new Error('El concurso ya cerró');const e=db.eggs.find(e=>e.player_id===me);if(e&&e.status==='aprobado')throw new Error('Ya te lo aprobaron');db.eggs=db.eggs.filter(e=>e.player_id!==me);db.eggs.push({player_id:me,answer:t.slice(0,500),status:'pendiente',created_at:now()});save()},
    async reviewEgg(p,st){if(me!=='javiera')throw new Error('Solo la administradora puede revisar');const e=db.eggs.find(e=>e.player_id===p);if(e){e.status=st;save()}},
    async saveGuess(g){need();if(!open())throw new Error('El concurso ya cerró');if(g===me)throw new Error('No puedes ser tu propio amigo secreto');db.guesses=db.guesses.filter(x=>x.player_id!==me);db.guesses.push({player_id:me,guess:g});save()},
    async claimGifts(){if(!me)return 0;const runs=db.runs.filter(r=>r.player_id===me),days={};runs.forEach(r=>days[r.day]=Math.max(days[r.day]||0,r.pts));
      const prog=Object.values(days).reduce((a,b)=>a+b,0)+40*db.retos.filter(r=>r.player_id===me).length;
      const wins=db.challenges.filter(c=>c.status==='done'&&c.winner===me).length,ent=1+Math.floor(prog/120)+wins+Math.min(3,Math.floor(runs.length/5));
      let have=db.items.filter(i=>i.earned_by===me).length,n=0;
      while(have<ent&&n<10){const mine=new Set(db.items.filter(i=>i.owner===me||i.earned_by===me).map(i=>i.item));const pool=CATALOG_IDS.filter(x=>!mine.has(x));const it=(pool.length?pool:CATALOG_IDS)[Math.floor(Math.random()*(pool.length||CATALOG_IDS.length))];
        db.items.push({id:nid(),owner:me,earned_by:me,item:it,source:'premio',opened:false,created_at:now()});have++;n++}
      save();return n},
    async openGift(id){const i=db.items.find(i=>i.id===id&&i.owner===me);if(!i)return null;i.opened=true;save();return i.item},
    async sendGift(id){const a=db.assignments.find(a=>a.giver===me);if(!a)throw new Error('Primero tiene que hacerse el sorteo');const i=db.items.find(i=>i.id===id&&i.owner===me&&i.opened);if(!i)throw new Error('Ese regalo no es tuyo');
      const lk=(db.looks.find(l=>l.player_id===me)||{}).look||{};if(Object.values(lk).includes(i.item)&&db.items.filter(x=>x.owner===me&&x.item===i.item&&x.opened).length===1)throw new Error('Te lo tienes puesto: sácatelo primero en el ropero');
      i.owner=a.receiver;i.source='amigo';i.opened=false;i.created_at=now();save()},
    async setMotto(m){need();db.mottos=db.mottos||{};db.mottos[me]=String(m||'').trim().slice(0,40)||null;save()},
    async saveLook(l){need();const mine=new Set(db.items.filter(i=>i.owner===me&&i.opened).map(i=>i.item));for(const s of ['head','face','neck','body','hand'])if(l[s]&&!mine.has(l[s]))throw new Error('No tienes esa prenda');
      db.looks=db.looks.filter(x=>x.player_id!==me);db.looks.push({player_id:me,look:l});save()},
    onChange(cb){addEventListener('storage',e=>{if(e.key===KEY){try{db=JSON.parse(e.newValue)}catch(_){};cb()}})},
    reset(){db=blank();save()},
  };
}
