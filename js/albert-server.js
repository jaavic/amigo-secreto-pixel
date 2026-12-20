// ============================================================================
//  EVENTO ESPECIAL "CARTA DE ALBERT" — MODO DE PRUEBA
//  Estado compartido + validación central (el "servidor" del evento).
//  Solo se activa si ASP_CONFIG.ALBERT_TEST === true (lo pone la vista previa).
//  En la página en línea esta opción no existe, así que nada de esto corre.
// ============================================================================
const ALBERT=(()=>{
  // ---------- tiempos (segundos) compartidos por servidor y pantallas ----------
  const T={GIFT:2.2,STAR:3.4,PEEK:.9,FALL:5.4,ZOOM:13.4,ZOOM_DUR:2.6};
  const LETTER=[
    'Querida familia:',
    'Quería aprovechar esta Nochebuena, la primera en la que ya no estoy físicamente a su lado, para agradecerles todo lo lindo que hicieron por mí.',
    'Sé que es extraño que ya no puedan tocarme ni que yo pueda lamerles las piernitas, pero quiero que sepan algo: no porque no me vean significa que no esté por ahí.',
    'Cada vez que escuchen a los pajaritos cantar, acuérdense de mí. Seguramente soy yo, ladrándoles como siempre. Cuando vean una plaza llena de niños y perritos felices, ahí también estoy, disfrutando con ustedes (y probablemente gruñéndole a algún perro que se me cruce).',
    'Y cuando vean a otro perrito y les den ganas de acariciarlo, háganlo. No se guarden ese cariño. Todo el amor que me enseñaron a recibir también merece seguir siendo entregado.',
    'Quería dejarles estos pequeños ladridos para recordarles cuánto los amé y cuánto los sigo amando. Gracias por cada caricia, cada paseo, cada juego y por todos esos años en los que me hicieron sentir parte de algo tan lindo: una familia.',
    'Todos los días de mi vida fui feliz, y eso fue gracias a ustedes.',
    'Los quiero mucho.'];
  // horario de la lectura, en segundos desde que la carta toca el suelo
  // lectura un poco más rápida; ~10 s después de la huella la carta se desvanece hacia el abrazo,
  // a los pocos segundos bajan Albert y las ninfas del cielo, y luego se vuelve al menú principal
  const SCHED=(()=>{let t=T.ZOOM+T.ZOOM_DUR+1;const paras=LETTER.map(p=>{const w=p.split(/\s+/).length,d=Math.max(2,w*.3),r={at:t,dur:d};t+=d+.7;return r});
    const sig=t+.3,paw=sig+1.9+1.8,pawDur=2.8,out=paw+10,hug=out+1.2,heaven=hug+6,done=heaven+16;return{paras,sig,paw,pawDur,out,hug,heaven,done}})();
  const ACT_AT=Date.UTC(2026,11,25,3,0,0); // 25 dic 00:00 en Chile (UTC-3)
  const ORDER=[['gift','marion'],['star','javiera'],['peek','dani'],['pull','dani']];
  const empty=()=>({rid:1,active:false,cdStart:null,cdEnd:null,gift:null,star:null,starPt:null,peek:null,pull:null,pullPt:null,done:null,test:true});

  // ---------- validación central (la misma lógica que el SQL) ----------
  function reduce(s,a,who,now,isAdmin){
    s=JSON.parse(JSON.stringify(s||empty()));
    const ok=(m)=>({ok:true,state:s,msg:m}),no=(m)=>({ok:false,state:null,msg:m});
    const actor=a.as&&isAdmin?a.as:who; // solo la admin de prueba puede simular a otro
    if(a.type==='activate'){if(s.active||s.done)return no('ya activado');if(now<ACT_AT&&!(isAdmin&&a.force))return no('todavía no es la hora');
      s.active=true;s.cdStart=now;s.cdEnd=now+(isAdmin&&a.cd?a.cd:300)*1000;return ok('activado')}
    if(!s.active)return no('evento inactivo');
    if(a.type==='gift'){if(actor!=='marion')return no('no es tu turno');if(now<s.cdEnd)return no('cuenta regresiva');if(s.gift)return no('ya abierto');s.gift=now;return ok('regalo')}
    if(a.type==='star'){if(actor!=='javiera')return no('no es tu turno');if(!s.gift||now<s.gift+T.GIFT*1000)return no('antes de tiempo');if(s.star)return no('ya está');s.star=now;s.starPt=pt(a);return ok('estrella')}
    if(a.type==='peek'){if(actor!=='dani')return no('no es tu turno');if(!s.star||now<s.star+T.STAR*1000)return no('antes de tiempo');if(s.peek)return no('ya está');s.peek=now;return ok('bota')}
    if(a.type==='pull'){if(actor!=='dani')return no('no es tu turno');if(!s.peek||now<s.peek+T.PEEK*1000)return no('antes de tiempo');if(s.pull)return no('ya está');s.pull=now;s.pullPt=pt(a);return ok('carta')}
    if(a.type==='complete'){if(!s.pull||s.done||now<s.pull+(T.FALL+SCHED.done)*1000)return no('todavía no');s.done=now;return ok('fin')}
    return no('acción desconocida');
  }
  function pt(a){const x=+a.x,y=+a.y;return isFinite(x)&&isFinite(y)?{x:Math.max(0,Math.min(200,x)),y:Math.max(0,Math.min(164,y))}:null}
  // la admin puede saltar a cualquier etapa (deja las marcas de tiempo como si ya hubiera pasado)
  function stageState(stage,now){const s=empty(),ago=x=>now-x*1000;s.active=true;s.cdStart=ago(301);s.cdEnd=ago(1);
    const L=T.FALL;
    if(stage==='countdown'){s.cdStart=now;s.cdEnd=now+300000;return s}
    if(stage==='pistas')return s;
    s.gift=ago(stage==='gift'?0:T.GIFT+.5);if(stage==='gift')return s;
    s.star=ago(stage==='star'?0:T.STAR+.5);s.starPt={x:103,y:11};if(stage==='star')return s;
    if(stage==='waitDani')return s;
    s.peek=ago(stage==='peek'?0:T.PEEK+.5);if(stage==='peek')return s;
    const off={pull:0,cine:L,letter:L+T.ZOOM-.2,sign:L+SCHED.sig-2,hug:L+SCHED.out-.5,heaven:L+SCHED.heaven-1}[stage]??0;
    s.pull=ago(off);s.pullPt={x:185,y:48};return s}

  // ---------- adaptador de PRUEBA: estado aislado en este navegador + sincronización entre pestañas ----------
  function Test(){
    const KEY='asp_albert_test',CLK='asp_albert_clock';const bc='BroadcastChannel' in window?new BroadcastChannel('asp_albert_test'):null;
    const subs=new Set(),eph=new Set();
    const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||empty()}catch(e){return empty()}};
    const write=s=>{localStorage.setItem(KEY,JSON.stringify(s));bc&&bc.postMessage({k:'state'});subs.forEach(f=>f(s))};
    const shift=()=>{try{return +localStorage.getItem(CLK)||0}catch(e){return 0}};
    const who=()=>{try{return sessionStorage.getItem('asp2_demo_me')||localStorage.getItem('asp2_demo_me')}catch(e){return null}};
    const admin=()=>who()==='javiera';
    if(bc)bc.onmessage=e=>{const m=e.data||{};if(m.k==='state')subs.forEach(f=>f(read()));else if(m.k==='eph')eph.forEach(f=>f(m.d))};
    addEventListener('storage',e=>{if(e.key===KEY)subs.forEach(f=>f(read()))});
    return{
      kind:'test',
      now:()=>Date.now()+shift(),           // reloj central de la prueba
      async get(){return read()},
      async act(a){const r=reduce(read(),a,who(),this.now(),admin());if(r.ok)write(r.state);return r},
      async admin(op,arg){if(!admin())return{ok:false,msg:'solo admin'};const now=this.now();
        if(op==='reset'){const s=empty();s.rid=(read().rid||1)+1;write(s);return{ok:true}}
        if(op==='stage'){const s=stageState(arg,now);s.rid=(read().rid||1)+1;write(s);return{ok:true}}
        if(op==='start'){const s=empty();s.rid=(read().rid||1)+1;s.active=true;s.cdStart=now;s.cdEnd=now+(arg||300)*1000;write(s);return{ok:true}}
        if(op==='skipcd'){const s=read();if(!s.active)return{ok:false};s.cdEnd=now;write(s);return{ok:true}}
        if(op==='clock'){if(arg==null)localStorage.removeItem(CLK);else localStorage.setItem(CLK,String(arg-Date.now()));const s=read();write(s);return{ok:true}}
        if(op==='clean'){localStorage.removeItem(CLK);const s=empty();s.rid=(read().rid||1)+1;write(s);return{ok:true}}
        return{ok:false}},
      sub(f){subs.add(f);return()=>subs.delete(f)},
      send(d){bc&&bc.postMessage({k:'eph',d})},
      onEph(f){eph.add(f);return()=>eph.delete(f)},
      isAdmin:admin,who
    };
  }
  // ---------- adaptador EN LÍNEA (Supabase). Escrito pero NO activado ni probado:
  // requiere aplicar supabase/albert_event_PRUEBA_NO_APLICADO.sql y encender ALBERT en config.js ----------
  function Online(sb,me,adm){
    let off=0,ch=null;const subs=new Set(),eph=new Set();
    const fetch_=async()=>{const r=await sb.rpc('albert_get');if(r.error)throw r.error;off=new Date(r.data.server_now).getTime()-Date.now();return r.data.state};
    ch=sb.channel('albert-asp',{config:{broadcast:{self:false}}});
    ch.on('broadcast',{event:'state'},async()=>{try{const s=await fetch_();subs.forEach(f=>f(s))}catch(e){}}).on('broadcast',{event:'eph'},p=>eph.forEach(f=>f(p.payload))).subscribe();
    setInterval(async()=>{try{const s=await fetch_();subs.forEach(f=>f(s))}catch(e){}},4000);
    return{kind:'online',isAdmin:()=>!!adm,who:()=>me,now:()=>Date.now()+off,get:fetch_,
      async act(a){const r=await sb.rpc('albert_act',{p:a});if(r.error)return{ok:false,msg:r.error.message};ch.send({type:'broadcast',event:'state',payload:{}});const s=await fetch_();subs.forEach(f=>f(s));return{ok:!!r.data,state:s}},
      async admin(op,arg){if(op==='clock')return{ok:false,msg:'En línea se usa la hora real del servidor'};if(op==='stage'){op='set';arg=JSON.stringify(stageState(arg,this.now()))}const r=await sb.rpc('albert_admin',{p_op:op,p_arg:arg==null?null:String(arg)});ch.send({type:'broadcast',event:'state',payload:{}});const s=await fetch_();subs.forEach(f=>f(s));return{ok:!r.error}},
      sub(f){subs.add(f);return()=>subs.delete(f)},send(d){ch.send({type:'broadcast',event:'eph',payload:d})},onEph(f){eph.add(f);return()=>eph.delete(f)}};
  }
  return{T,LETTER,SCHED,ACT_AT,ORDER,reduce,stageState,Test,Online,empty};
})();
