// Conexión en vivo entre los jugadores que tienen la página abierta.
// Con Supabase usa un canal "broadcast" (mensajes efímeros, no se guardan).
// En modo demo usa BroadcastChannel: sirve para probar con dos pestañas del mismo navegador.
(function(){
  let ch=null,bc=null,me=null,onMsg=null;
  function start(opts){
    stop();me=opts.me;onMsg=opts.onMsg;
    const B=typeof Backend!=='undefined'?Backend:window.Backend,sb=B&&B.client&&B.client();
    if(sb){ch=sb.channel('plaza-asp',{config:{broadcast:{self:false}}});ch.on('broadcast',{event:'m'},({payload})=>recv(payload));ch.subscribe()}
    else if('BroadcastChannel' in window){bc=new BroadcastChannel('asp_live');bc.onmessage=e=>recv(e.data)}
  }
  function recv(m){if(!m||m.id===me)return;onMsg&&onMsg(m)}
  function send(m){m.id=me;m.ts=Date.now();try{if(ch)ch.send({type:'broadcast',event:'m',payload:m});else if(bc)bc.postMessage(m)}catch(e){}}
  function stop(){try{if(ch&&typeof Backend!=='undefined'&&Backend.client())Backend.client().removeChannel(ch)}catch(e){}try{bc&&bc.close()}catch(e){}ch=null;bc=null}
  window.Live={start,send,stop,get on(){return!!(ch||bc)}};
})();
