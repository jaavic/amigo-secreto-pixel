// Plaza navideña animada: personajes, mascotas y el secreto de las nubes.
const Scene=(()=>{
  const W=200,H=164,OY=44,GY0=124,GY1=158;
  const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
  const S_=()=>window.FX?FX.S:null;
  const SAY={
    all:['¡Feliz Navidad!','¿Quién será mi amigo secreto?','¡Jo jo jo!','¡Qué frío!','¡Guerra de nieve!','¡Mira mi pinta!','¿Jugamos?','¡Te desafío!','¡Vamos al ranking!','¡Qué lindo el árbol!'],
    marion:['¡Se me escapan las ninfas!','¡Vuelve a tu jaula!'],dani:['¡Pista libre!','¡Torre, listo para despegar!'],
    vicente:['¡Hoyo en uno!','¡Ace!'],javiera:['¡Ya voy, peques!','¡Se queman los nuggets!']};
  // frases cariñosas desde el cielo, personalizadas (20 por persona)
  const LOVE={
    javiera:['¡Javi! ¡Qué lindo lo que haces!','¡Javi, eres una mamá increíble!','¡Javi, gracias por tanto cariño!','¡Javi, te queremos mucho!','¡Javi, tus abrazos se sienten hasta acá!','¡Javi, qué orgullo verte!','¡Javi, eres pura luz!','¡Javi, descansa un ratito también!','¡Javi, tus peques tienen suerte!','¡Javi, te vemos siempre desde aquí!','¡Javi, qué buena idea este juego!','¡Javi, nunca te olvidamos!','¡Javi, gracias por cuidarnos tanto!','¡Javi, eres la mejor organizadora!','¡Javi, sigue riéndote así!','¡Javi, te mandamos lengüetazos!','¡Javi, eres valiente y bacán!','¡Javi, feliz Navidad!','¡Javi, aquí arriba te aplaudimos!','¡Javi, tu corazón es enorme!'],
    vicente:['¡Vicente, qué buen swing!','¡Vicente, eres un crack!','¡Vicente, gracias por tanto cariño!','¡Vicente, te queremos mucho!','¡Vicente, hoyo en uno seguro!','¡Vicente, qué saque más bueno!','¡Vicente, nunca te rindas!','¡Vicente, eres un campeón!','¡Vicente, tu risa se escucha hasta acá!','¡Vicente, te cuidamos desde aquí!','¡Vicente, qué buena onda eres!','¡Vicente, feliz Navidad!','¡Vicente, gana ese desafío!','¡Vicente, eres buenísimo!','¡Vicente, gracias por jugar con nosotros!','¡Vicente, te mandamos suerte!','¡Vicente, qué lindo corazón!','¡Vicente, eres el mejor tenista!','¡Vicente, sigue así!','¡Vicente, te queremos un montón!'],
    dani:['¡Dani, buen vuelo, capitán!','¡Dani, siempre llegas a destino!','¡Dani, qué lindo corazón tienes!','¡Dani, te queremos mucho!','¡Dani, aterrizaje perfecto!','¡Dani, el cielo es tuyo!','¡Dani, te vemos volar desde aquí!','¡Dani, eres un capo!','¡Dani, feliz Navidad!','¡Dani, gracias por tanto cariño!','¡Dani, pista libre para ti!','¡Dani, qué buena onda eres!','¡Dani, nos encanta verte!','¡Dani, vuela alto!','¡Dani, eres el mejor piloto!','¡Dani, te cuidamos en cada vuelo!','¡Dani, sigue brillando!','¡Dani, gracias por jugar con nosotros!','¡Dani, te mandamos buena suerte!','¡Dani, eres increíble!'],
    marion:['¡Marion, gracias por cuidarnos tanto!','¡Marion, eres la mejor!','¡Marion, te mandamos plumitas!','¡Marion, te queremos mucho!','¡Marion, cantamos para ti!','¡Marion, qué lindo corazón!','¡Marion, gracias por tanto amor!','¡Marion, feliz Navidad!','¡Marion, aquí arriba silbamos tu nombre!','¡Marion, tus manos son las más suaves!','¡Marion, nunca te olvidamos!','¡Marion, eres pura dulzura!','¡Marion, qué bien cuidas a todos!','¡Marion, te vemos siempre!','¡Marion, eres increíble!','¡Marion, sigue sonriendo!','¡Marion, te mandamos un fiu fiu!','¡Marion, gracias por jugar con nosotros!','¡Marion, qué orgullo verte!','¡Marion, la mejor cuidadora de pajaritos!']};
  const loveFor=(id,name)=>pick(LOVE[id]||[`¡${name}, te queremos mucho!`,`¡${name}, sigue brillando!`,`¡Feliz Navidad, ${name}!`]);
  // mascotas de la plaza a cada jugador (20)
  const GROUND=['¡{n}, juguemos!','¡{n}, tírame una bola de nieve!','¡{n}, te quiero!','¡Guau, {n}!','¡{n}, rasca mi guatita!','¡{n}, hueles a galleta!','¡{n}, vamos a pasear!','¡Pío, {n}!','¡{n}, cántame algo!','¡{n}, ¿tienes semillitas?','¡{n}, qué linda tu ropa!','¡{n}, ganaste mi corazón!','¡{n}, feliz Navidad!','¡{n}, corre conmigo!','¡{n}, hoy es tu día!','¡{n}, mira cómo salto!','¡{n}, no me olvides!','¡{n}, ¿me das un premio?','¡{n}, fiu fiu!','¡{n}, te sigo a todas partes!'];
  const groundFor=n=>pick(GROUND).replace('{n}',n);
  // respuestas de los jugadores (20)
  const REPLY=['¡Gracias!','¡Awww!','¡Los extraño!','❤','¡Yo también los quiero!','¡Qué lindos!','¡Hola, mis amores!','¡Me hicieron el día!','¡Los llevo siempre conmigo!','¡Gracias, angelitos!','¡Qué emoción!','¡Feliz Navidad a ustedes!','¡Los quiero mucho!','¡Qué ternura!','¡Siempre en mi corazón!','¡Qué bonito verlos!','¡Ustedes son lo máximo!','¡Gracias por cuidarnos!','¡Me hacen falta!','¡Un abrazo hasta el cielo!'];
  // conversaciones entre el cielo y la plaza (22)
  const PETTALK=[
    ['albert','bianca','¡Bianca! ¿Estás cuidando a todos?','¡Guau! ¡Sí, Albert! Te extraño'],
    ['charlie','teo','¡Teo, te ves guapísimo!','¡Gracias, Charlie! Fiu fiu'],
    ['ada','ayun','¡Ayún, canta fuerte que te escucho!','¡Fiuuu! ¡Hola, Ada!'],
    ['enzo','paris','¡Paris, qué linda de amarillo!','¡Hola, Enzo! ¡Pío!'],
    ['albert','paris','¡Paris, no te subas a la cabeza de nadie!','¡Jiji, pío!'],
    ['charlie','ayun','¡Ayún, somos igualitos!','¡Igualitos, Charlie!'],
    ['enzo','bianca','¡Bianca, guárdame una galleta!','¡Guau guau!'],
    ['ada','teo','¡Teo, aquí arriba todo es suavecito!','¡Qué bueno, Ada!'],
    ['albert','bianca','¡Bianca, corre por mí también!','¡Guau! ¡Corro el doble!'],
    ['albert','bianca','¿Te portaste bien este año, Bianca?','¡Casi siempre, guau!'],
    ['albert','teo','¡Teo, cuida a las ninfas!','¡Pío! ¡Lo prometo!'],
    ['charlie','paris','¡Paris, brillas como el sol!','¡Gracias, Charlie!'],
    ['ada','paris','¡Paris, enséñale a cantar a todos!','¡Fiu fiu fiu!'],
    ['enzo','teo','¡Teo, hagamos una carrera de vuelo!','¡Te gano, Enzo!'],
    ['enzo','ayun','¡Ayún, mándame una canción!','¡Fiuuu! ¡Para ti!'],
    ['charlie','bianca','¡Bianca, no persigas a las ninfas!','¡Solo jugaba, guau!'],
    ['ada','bianca','¡Bianca, qué blanquita estás!','¡Me bañaron, guau!'],
    ['albert','ayun','¡Ayún, súbete a mi lomo cuando vengas!','¡Sí, Albert!'],
    ['charlie','teo','¡Teo, aquí arriba hay semillas ricas!','¡Guárdame unas!'],
    ['ada','ayun','¡Ayún, te escuchamos silbar!','¡Fiu fiu, Ada!'],
    ['enzo','paris','¡Paris, feliz Navidad!','¡Feliz Navidad, Enzo!'],
    ['albert','paris','¡Paris, cuida a todos por mí!','¡Pío, lo haré!']];
  // ---------- ninfas y agapornis ----------
  const BASE=[".........c....","........cc....","........c.....",".......HHHH...","......HHHHEk..","......HHOOHkk.","...BBBBBHHH...","..BBBBBBBBB...",".BBBBBBBBBB...","TTBBBBBBBB....","TTT...ff......","T............."];
  const WUP={1:"..w...........",2:"..ww..........",3:"...www........",4:"...wwWW.......",5:"....wWWW......",6:"....wwww......"};
  const WDN={7:"....wWWW......",8:"....wwWW......",9:"...www........",10:"...ww.........",11:"..w..........."};
  const WMID={6:"...wwwww......",7:"..wwWWWww....."};
  const over=(b,o)=>b.map((r,i)=>o[i]?r.split('').map((ch,j)=>o[i][j]&&o[i][j]!=='.'?o[i][j]:ch).join(''):r);
  const NOCREST=BASE.map((r,i)=>i<3?'..............':r),BALD=BASE.map((r,i)=>i<2?'..............':i===2?'........c.....':r);
  const pal=(o)=>({E:'#202028',k:'#c8a888',f:'#d0a080',...o});
  const GRIS=pal({c:'#f0d040',H:'#f8e060',O:'#f07830',B:'#8c94a4',T:'#5c6474',w:'#7a8292',W:'#f8f8f8'});
  const BIRDS={
    charlie:{rows:BASE,p:GRIS},ayun:{rows:BASE,p:GRIS},
    ada:{rows:BASE,p:pal({c:'#a8acb8',H:'#d8dce4',O:'#c8ccd4',B:'#8c94a4',T:'#5c6474',w:'#7a8292',W:'#f0f0f4'})},
    teo:{rows:BALD,p:pal({c:'#f0d040',H:'#f2c4b0',O:'#f07830',B:'#8c94a4',T:'#5c6474',w:'#7a8292',W:'#f8f8f8'})},
    paris:{rows:BASE,p:pal({c:'#f8e070',H:'#f8ec90',O:'#f07830',B:'#f8f0b8',T:'#f0e098',w:'#f4e8a8',W:'#fffbe8'})},
    enzo:{rows:NOCREST,p:pal({H:'#f8a070',O:'#f06040',B:'#48b048',T:'#3a7ad0',w:'#3c9a3c',W:'#68c868',k:'#e83030',E:'#101014'})}};
  const birdCache={};
  function birdImg(id,fr,flip){const k=id+fr+flip;if(birdCache[k])return birdCache[k];const b=BIRDS[id],rows=[over(b.rows,WUP),over(b.rows,WMID),over(b.rows,WDN),over(b.rows,WMID)][fr];
    const c=document.createElement('canvas');c.width=14;c.height=12;const g=c.getContext('2d');rows.forEach((r,y)=>{for(let x=0;x<14;x++){const ch=r[x];if(ch==='.'||!b.p[ch])continue;g.fillStyle=b.p[ch];g.fillRect(flip?13-x:x,y,1,1)}});return birdCache[k]=c}
  // ---------- perritos (de lado, mirando a la derecha; y = patas) ----------
  const DOGSRC={albert:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAYCAYAAADtaU2/AAAFoElEQVR4XrWWa2xb5R2HH5/j+3Hi2LFzs2mTOFenlzWhKmHpLtVEVUSnjS9DZWgXisQ0Tds+jA8IQTc2dRNfpm5UQmJMINjoxJjGxoomrayiq1oV2oYmTdqu9JLQpGma5MQ+9rnYx+g9la04Sb8U+ElHst73+Dzv7387Bz5HtcSaSuJaDSF9VtylgDIwHArg97mr9spyf1pwGZjLZyu/lUCQdGeKsBIiEPBycnREYErXZqddnxpcBip+H/19adqTSS5PXefCpYuEggpT12c4v3iRYsnG7V4Z2DtyLKChgJ++rh7HVWM8wlxGZfjsGOnOTrpaE0TqQlydnuavB991TC51K3RHYKGAP4BhWugeA1E9x04O43a7kWUZSZLxBQK035XkgW1fRM1lee9YdajvqLjE6W/MzzNz8wampXPo6FHyeZPGeJxwrcLdm7qZz2nUhmtpicVZVHMrSqmS7LLKuVsemtUk7tWNHEF/kHgkRn19lIF0B1dnbiC5PYyOjrHtns2cPjvG+OWJqpBXORYP2rXzPjZ0p1ZtgeUSh/P7ggR8ATweD7JL4vT4RzS1JBgfP4dlWiSSjfxh/7P8Zs9P+dLgxspzK2ABdblsVFVnTXPSYZTdrzYIymuZrIbP46VUKpE3DArFItNXJlnf1cHep37Id7+9k9bNg7zz78Noao5sVr3FWupCLLQmEsQiUbweN28fPkSkNoKoYPFgTTcqt7tcUCjK1Gx9Fj7Yi+L3OAXX0drC7l3309ObIt4QQ2pqBCnE7375a1546XWSyWbOjH1UnWMBLhQselNdqJlF2pIt+H0+GuujLGgalm6iWybTs3OIUs7pBnOJXchSFnnsVZobYjzzs92k2u4iVBPkpprl+Ilh1q3rZnzsAslEE3ue28/4hcmV7ZTXdT6eusbWLXejZfOoWg7DLBDw+chbBbScQTCooGkawYAf9fIbsOknWPWbmFsY4b0jJwh6JRoaYtycz3Dqtbe4Hq7l9yeHCdYpqIu6UxtVfSwWhOtEczNa3mRWzWCYBhmXhCxLiPiKPhWyizayWyaERvbUPqS+3ajTcf5y8DDXpmZYl+7gR0/8wMm3OXwB6/RIBSr+v6KqPbKbeCxKRtMo2kUyixl0Q8cqFFBVlWKx6FxK6JbrcDhMsJRBHtmP7aplwduNWZzm6X0vs2Pnd7B9Xg5MXl0xvSrFJZyqmQU2dK8jpCj4fV7mFlQMw8Atux3ntm1TskuEakIUCgXHvWgjIdMwyWgZXv9FlGjYw/pd7+P3hyvFuHwuLJtcLnRdd0afJEkE/H56UmtwSS4kl+SsCQmoOISiKFiWRT6fJxqpYcfWAVy2xcL8ItHaW1ABXG0YVYGH+vsJKSHyho5uWGzZ2M2VyUlyOY3tQ/2ku9oI19Y4URDOZclVcezzSDz80A4uFR7mx88HWJtoY01T7LaDyAGLMLclmuhqbWWov5dEfYTGaJCRc+coWDbtiWaODY+wtiXCvf3dDKRT5M08WS2HltVQQjVMzaiMnp/g0JEPmJ1fJFyjsOeJxxncvH5VuJNjAf7z8z8nHqvn8qUr7PvjG3x47pITqi19nXxj2yAnzv6fN/9z1FkzTB2f109LQyP1dXW0JpvY0NvOn/7+Nh+OX2SgN833v7WDR773IITDPPPkc7z4yptVeXYL6JqWGENfuRe7YPO3dw470HJejo9S+ub9X2b7tkE8okL/9V8HKnT12gQbe1I89sgDDGz5Al/dPsTXvv4o5ycm+Oe7/yPd14Fpw/Hjp1Z/Own4Qw/eh6lbHHjrIB63vwIWe/FIiJ6OFKWSzZH3z1TtdbYneHX/r0i2t7F4c45XDvyDvb99yQHNLcwSrYutaCWhqnYqH2t5FS79kFttL6h46Eq1YReKnD4zhiR7K8Podq/XFe/jO9HyT9jbwZbqEwYsd507krubAAAAAElFTkSuQmCC',bianca:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAYCAYAAADtaU2/AAAExUlEQVR4XtVWbUyTVxg9MKSWD3VQpjLppkwEBRWmqElR8WODyTYXlThkmwOXCC4mRhc1bIlmcSzT/RhT5g8j84cmzs1tSsY0KouYoUO7kUlbQLRgaQWqbbGUUixnuS+lUijTzP3YTnL/vO99n/M8zzn3uS/wf0e0YgLFGlyHv2f/KgQBLU08feyQRD6w7K0aniw7MCwhgaAnzUCQnDl9BLDZkDUnEcvSF2DB3GTkrMpEqM2KWVOefVKK4RCkm/PeJmknj+ynu/woaWsinc0kbSTNNNVd4upXXvZb9T+GIL5x5QzJe7z/1T7S3EA6msm+NtJtImkh2UGbUTOMONAf61CTjLRHOVGB8LBQQKNB2IZ1gFwGyORAQAQQKAcQDCAcTbp6pKel+sQdRixIFw3Z5A9G852AFpMZTrsDiH0eCJIDcjkQGIVm9UW8+2YBtm/cBPSYYWi+jcqq36RvBmL5EAvS2is/YeXrGY/d/t/rdIBMBtjNQEAkgG4cLDsB5eQXcPL0eaC7G3NSk7F1y3v+KxakKYlTMWYUkP1OwWMTL1+iglWjA8JiANcdgDasWLoA2lo18nPfAMbFYOJ0FfCAeO2lpf5lFOTqsydI9lBdVeFzJv0NhrHBIfxsy/tkVwvZoSN7DB5DWcku4WwnyV4KfLFnlxRvUmSU/3Pc2+MGTQ1ITorDprxsjFMoEDtZibyCHV7yDwpyMWqUDDdv6nHn2Lf4Mmw0MpYtxtSF8wBzG6CIAEJC4erQ48fyc5idlIDoiHCUFu9A4c5PRRyv1hJERsnT4njxm8M01VaRdJF0S0eiHw7ScsNTmYOXTx3lzhnxLI6L5eYVmfy57ACd+ms01JwjXa3U15xjftJM7k9b5O3eQOd8JpfHdURQICbMTPUkJvyneNjpcUqg8zYQ7MS8V1chJESO40XFmKvVoGqHGscS4hEikyEnfy3SVmVh+YYcKJuNgLbex9U+EBUXrsv26GQhe9s8lQqIqsU0Eh0Q2gkI/Vw01V7kRznZXB8ZycKZUVwzfqxUYcnu7WyoOf/3U0tsXDw3hS1/XuoP2NdOsu8hQVsdea/BQybIhQxmTyJu9rVrmZ+VzvuVmSzf++KIxvR7jpPi4xDzjDiLbiBgoL19AHrQYTABT4/vf2e7BTy4C2AMIEnRjYDICKhU81GnbcVtg12KL6QbPDQGQxogotrp06Zg4/o1sJlFQDtgbwZgBXrbYLx6GVZLJzrrtehq/ANGXRNuVKsBT1KAHLA7sGThQvzSuAj2pzKQqfIdkUPhNdfBkj2ITVEBve3o1DVgTFQUrldXovLXGqjV15GuSsWsbhdCQ0bD1GFB9ETRkQfAXQMQHgZj4y10O51QTorGvDmJCAyVoyIjdxjhMFPZ9bWSpg69mhvXruYn2zYzbfZsluzcxrLiXQwPCpZ0KyrIY9ykGH5etJUm9YV+I1oaWXn8EBOUz3GFSkW2ayTtzfraRxuLXQbS3cZTh0u8xpifMIO6Cydp1VXzrZVZPoYRSVR//3X/XSxImq5535d+XERHax1pb3k08d7dH/LsiSM+G0Xwo6X72KqtptOs9/tPdfXCD9KIpcPAiu/6vx+8Ruq1d3QN3MFDXTj4bvbn0KF390gu/s/gL/tJDbJZdCSFAAAAAElFTkSuQmCC'};
  const DOGIMG={};for(const k in DOGSRC){const im=new Image();im.src=DOGSRC[k];DOGIMG[k]=im}
  function dog(g,kind,x,y,face,ph,moving,angel,jump){
    const im=DOGIMG[kind];if(!im||!im.complete)return;
    const trot=moving?Math.abs(Math.sin(ph*(kind==='bianca'?18:12))):0,jy=trot+(jump||0);
    g.save();g.translate(Math.round(x*2)/2,Math.round((y-jy)*2)/2);g.scale(face<0?-.5:.5,.5);
    g.drawImage(im,-15,-24);
    if(angel){const fl=Math.floor(ph*6)%2;g.fillStyle='rgba(255,255,255,.95)';g.fillRect(-7,-17-fl,6,3);g.fillRect(-6,-19-fl,4,2);g.fillRect(-9,-16-fl,2,2);
      g.strokeStyle='#f8d040';g.lineWidth=1;g.beginPath();g.ellipse(5,-25,4.5,1.4,0,0,7);g.stroke()}
    g.restore();
  }
  // ---------- fondo ----------
  function bg(){
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
    for(let y=0;y<OY;y++)R(0,y,W,1,y<16?'#a4c4e6':y<30?'#aac9e8':'#b2ceea');
    g.translate(0,OY);
    for(let y=0;y<70;y++)R(0,y,W,1,y<20?'#b8d4ee':y<40?'#c8def2':'#dceaf8');
    const mt=(pts,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,70);pts.forEach(([x,y])=>g.lineTo(x,y));g.lineTo(W,70);g.fill();g.fillStyle='#fff';pts.forEach(([x,y],i)=>{if(i&&i<pts.length-1&&y<pts[i-1][1]&&y<pts[i+1][1]){g.beginPath();g.moveTo(x,y);g.lineTo(x-7,y+7);g.lineTo(x-3,y+6);g.lineTo(x,y+9);g.lineTo(x+4,y+6);g.lineTo(x+7,y+7);g.fill()}})};
    mt([[0,46],[22,30],[44,42],[70,24],[96,40],[124,22],[150,38],[176,26],[200,40]],'#a6b8d6');
    mt([[0,58],[30,44],[58,56],[88,46],[118,58],[150,44],[182,56],[200,50]],'#8ea6ca');
    for(let i=0;i<14;i++){const x=i*15+((i*7)%9),h=10+((i*13)%6),y=66;g.fillStyle='#2f6a4c';g.beginPath();g.moveTo(x,y-h);g.lineTo(x-5,y);g.lineTo(x+5,y);g.fill();R(x-3,y-h+4,6,1,'#fff')}
    for(let y=64;y<H;y++)R(0,y,W,1,y<68?'#eef4fa':(y>>2)%2?'#f8fbfe':'#f0f5fb');
    for(let i=0;i<60;i++)R((i*37)%W,70+(i*23)%48,3,1,'#dfe8f2');
    g.fillStyle='#e2d8c8';g.beginPath();g.moveTo(84,H);g.lineTo(96,72);g.lineTo(104,72);g.lineTo(116,H);g.fill();
    const house=(x,w,wall,roof)=>{R(x,48,w,24,wall);g.fillStyle=roof;g.beginPath();g.moveTo(x-3,49);g.lineTo(x+w/2,34);g.lineTo(x+w+3,49);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(x-3,49);g.lineTo(x+w/2,34);g.lineTo(x+w+3,49);g.lineTo(x+w+3,46);g.lineTo(x+w/2,32);g.lineTo(x-3,46);g.fill();
      R(x+w/2-3,61,6,11,'#6a3a20');R(x+w/2+1,66,1,1,'#f8c830');[[x+4,54],[x+w-10,54]].forEach(([wx,wy])=>{R(wx-1,wy-1,8,8,'#5a3018');R(wx,wy,6,6,'#ffd870');R(wx+3,wy,1,6,'#5a3018');R(wx,wy+3,6,1,'#5a3018')});R(x+w-8,36,4,8,'#7a4a30');R(x+w-9,35,6,2,'#fff')};
    house(8,38,'#c8643c','#8a2c2c');house(156,38,'#5a7aa8','#2c4a7a');
    const tx=100;for(let k=0;k<4;k++){const top=18+k*12,half=10+k*7;g.fillStyle=k%2?'#2a7a44':'#2f8a4c';g.beginPath();g.moveTo(tx,top);g.lineTo(tx-half,top+16);g.lineTo(tx+half,top+16);g.fill();g.fillStyle='#ffffffcc';for(let x=-half+2;x<half-1;x+=3)g.fillRect(tx+x,top+15,2,1)}
    R(tx-3,70,6,6,'#6a3a20');R(tx-12,72,9,6,'#d23a3a');R(tx-8,72,1,6,'#f8c830');R(tx+4,73,8,5,'#3870e0');R(tx+7,73,1,5,'#fff');R(tx-2,76,6,4,'#f8c830');
    const sm=(x,y)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,y,6,0,7);g.arc(x,y-9,4,0,7);g.fill();g.fillStyle='#d8e2ee';g.fillRect(x-6,y+3,12,2);R(x-1,y-10,1,1,'#222');R(x+1,y-10,1,1,'#222');R(x,y-9,3,1,'#f08030');R(x-4,y-14,8,1,'#222');R(x-2,y-18,4,4,'#222');R(x-4,y-5,8,1,'#d23a3a')};
    sm(70,78);
    return c;
  }
  const BG=()=>bg._c||(bg._c=bg());
  const LIGHTS=[];{for(let k=0;k<4;k++){const top=18+k*12,half=10+k*7;for(let i=0;i<4+k;i++)LIGHTS.push([100-half+4+i*(2*half-8)/(3+k),top+13-((i%2)*3)+OY])}}
  const STRING=[];for(let i=0;i<14;i++){const x=46+i*8,t=i/13;STRING.push([x,40+OY+Math.sin(t*Math.PI)*8])}
  const LC=['#ff4a4a','#ffd23a','#4ad06a','#4aa8ff','#ff8ad8'];

  function create(cv,{getActors,onTap,meId,intro,eggKey,onEgg}){
    const g=cv.getContext('2d');let S=4,raf=0,alive=true,vis=true,last=performance.now(),T=0;
    const actors=new Map(),balls=[],puffs=[],drops=[],flakes=Array.from({length:60},()=>({x:rnd(0,W),y:rnd(0,H),v:rnd(6,14),s:Math.random()<.2?2:1}));
    let introT=intro?8:0;
    // nubes y secreto
    let found=false,lastTap=0;const seenBefore=()=>{try{return!!(eggKey&&localStorage.getItem(eggKey))}catch(e){return false}};
    let stage=0,weather=0,glow=0,talkT=6,gTalkT=5;
    const clouds=[{x:40,y:44,w:50,vx:2,hx:40},{x:104,y:38,w:58,vx:1.4,hx:104},{x:164,y:46,w:46,vx:1.8,hx:164}];
    // mascotas
    const pets=[];
    const mk=(id,name,kind,heaven,x,y)=>pets.push({id,name,kind,heaven,x,y,tx:x,ty:y,face:1,ph:rnd(0,6),st:'idle',t:rnd(1,3),say:null,sayT:0,hop:0,perch:null,home:{x,y}});
    mk('bianca','Bianca','dog',false,150,136);
    mk('teo','Teo','bird',false,60,140);mk('ayun','Ayún','bird',false,130,141);mk('paris','Paris','bird',false,40,132);
    mk('albert','Albert','dog',true,104,14);
    mk('charlie','Charlie','bird',true,34,10);mk('ada','Ada','bird',true,168,12);mk('enzo','Enzo','bird',true,120,6);
    const P=id=>pets.find(p=>p.id===id);
    function placeHeaven(){pets.filter(p=>p.heaven).forEach((p,i)=>{const c=clouds[(i+1)%3];p.cloud=c;p.x=c.x+(i%2?8:-8);p.y=p.kind==='dog'?c.y+1:c.y-9;p.tx=p.x;p.ty=p.y;p.t=rnd(1,3)})}
    function fit(){const r=cv.getBoundingClientRect(),dpr=devicePixelRatio||1;S=Math.max(2,2*Math.round(r.width*dpr/W/2));cv.width=W*S;cv.height=H*S}
    const ro=new ResizeObserver(fit);ro.observe(cv);fit();
    function sync(){
      const list=getActors();const ids=new Set(list.map(a=>a.id));
      for(const id of [...actors.keys()])if(!ids.has(id))actors.delete(id);
      list.forEach((a,i)=>{let s=actors.get(a.id);if(!s){s={id:a.id,x:30+i*45+rnd(-8,8),y:rnd(GY0+4,GY1-4),tx:0,ty:0,st:'idle',t:rnd(.5,2),face:1,bob:0,say:null,sayT:0,jump:0,hit:0,wave:0,blink:0};actors.set(a.id,s)}
        s.name=a.name;s.look=a.look;s.me=a.id===meId;s.img=CHAR.sprite(a.look);s.imgB=CHAR.sprite(a.look,{blink:true});s.imgO=CHAR.sprite(a.look,{mouth:'o'})});
    }
    sync();
    const others=s=>[...actors.values()].filter(o=>o!==s);
    function say(s,txt,t=2.6){s.say=txt;s.sayT=t}
    function decide(s){
      const r=Math.random(),o=others(s);
      if(r<.38){s.st='walk';s.tx=rnd(14,186);s.ty=rnd(GY0+2,GY1-2)}
      else if(r<.5&&o.length){const t=pick(o);s.st='throw';s.target=t;s.t=.5;s.face=t.x>s.x?1:-1}
      else if(r<.64&&o.length){const t=pick(o);s.st='walk';s.tx=t.x+(t.x>s.x?-16:16);s.ty=t.y;s.chat=t}
      else if(r<.74){s.st='jump';s.t=1.2}
      else if(r<.84){s.st='wave';s.t=1.6}
      else{s.st='idle';s.t=rnd(1,2.5)}
      if(Math.random()<.3&&!s.say){const pool=SAY.all.concat(SAY[s.id]||[]);say(s,pick(pool))}
    }
    // ----- mascotas -----
    function petDecide(p){
      const r=Math.random();p.perch=null;
      if(p.heaven){
        if(p.kind==='dog'){const c=pick(clouds);p.st='walk';p.tx=c.x+rnd(-c.w/2+8,c.w/2-8);p.cloud=c;p.t=rnd(2,4)}
        else if(r<.5){p.st='fly';const c=pick(clouds);p.tx=c.x+rnd(-12,12);p.ty=c.y-6+rnd(-6,4);p.t=rnd(1.5,3)}
        else if(r<.7){const a=P('albert');p.st='fly';p.perch=a;p.t=rnd(2,4)}
        else{p.st='idle';p.t=rnd(1,2.5)}
      }else{
        if(p.kind==='dog'){if(r<.35&&actors.size){const a=pick([...actors.values()]);p.st='walk';p.follow=a;p.t=rnd(2,3.5)}else{p.st='walk';p.follow=null;p.tx=rnd(14,186);p.ty=rnd(GY0+6,GY1);p.t=rnd(1,2.2)}
          if(Math.random()<.25)say(p,pick(['¡Guau!','¡Guau guau!','*mueve la cola*']),1.6)}
        else{if(r<.18&&actors.size){const a=pick([...actors.values()]);p.st='fly';p.perch=a;p.t=rnd(3,5)}
          else if(r<.3){p.st='fly';p.tx=rnd(86,114);p.ty=OY+rnd(40,62);p.t=rnd(2,4)}
          else{p.st='hop';p.tx=Math.max(10,Math.min(190,p.x+rnd(-30,30)));p.ty=rnd(GY0+8,GY1);p.t=rnd(1.5,3)}
          if(Math.random()<.25)say(p,pick(['¡Fiu fiu!','¡Pío!','¡Pío pío!','¡Fiuuu!']),1.4)}
      }
    }
    function petStep(p,dt){
      p.ph+=dt;p.sayT-=dt;if(p.sayT<=0)p.say=null;p.hop=Math.max(0,p.hop-dt);p.t-=dt;
      if(p.heaven&&stage<4)return;
      if(p.t<=0)petDecide(p);
      if(p.kind==='dog'){
        let tx=p.tx,ty=p.ty;if(p.heaven&&p.cloud){ty=p.cloud.y+1;tx=Math.max(p.cloud.x-p.cloud.w/2+6,Math.min(p.cloud.x+p.cloud.w/2-6,tx));p.x+=(p.cloud.vxNow||0)*dt}
        if(p.follow&&actors.has(p.follow.id)){tx=p.follow.x+(p.follow.x>p.x?-12:12);ty=p.follow.y}
        const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy),sp=(p.heaven?12:(p.id==='bianca'?52:26))*dt;
        p.jumpT=Math.max(0,(p.jumpT||0)-dt);if(p.id==='bianca'&&p.jumpT<=0&&Math.random()<dt*(d>1?.9:.5)){p.jumpT=.5;if(Math.random()<.3)S_()?.click?.()}
        if(d>1){p.x+=dx/d*Math.min(d,sp);p.y+=dy/d*Math.min(d,sp*.7);p.face=dx>0?1:-1;p.moving=true}else p.moving=false;
      }else{
        let tx=p.tx,ty=p.ty;
        if(p.perch){if(p.perch.kind==='dog'){tx=p.perch.x+(p.perch.face>0?-2:2);ty=p.perch.y-10}else{tx=p.perch.x;ty=p.perch.y-24}}
        const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy),fly=p.st==='fly'||p.heaven,sp=(fly?40:22)*dt;
        if(d>1){p.x+=dx/d*Math.min(d,sp);p.y+=dy/d*Math.min(d,sp);p.face=dx>0?1:-1;p.flying=fly||d>6;if(!fly&&Math.random()<dt*6)p.hop=.15}else p.flying=false;
        if(p.heaven&&!p.perch&&!p.flying)p.y+=Math.sin(T*3+p.ph)*.05;
      }
    }
    function petTalk(){
      if(stage<4)return;
      if(Math.random()<.55&&actors.size){const h=pick(pets.filter(p=>p.heaven)),a=pick([...actors.values()]);say(h,loveFor(a.id,a.name),3.4);setTimeout(()=>{if(actors.has(a.id)){a.face=h.x>a.x?1:-1;say(a,pick(REPLY),2.2);a.st='jump';a.t=.8}},1500)}
      else{const [hi,gi,l1,l2]=pick(PETTALK),h=P(hi),gp=P(gi);say(h,l1,3);setTimeout(()=>{say(gp,l2,2.8);if(gp.kind==='bird'){gp.st='fly';gp.perch=null;gp.tx=Math.max(20,Math.min(180,h.x));gp.ty=OY+40;gp.t=3}},1600)}
    }
    function tapClouds(){
      S_()?.sparkle?.();
      const now=performance.now();
      // hay que tocarlas seguido: si pasan más de 2,5 s entre toques, vuelve a empezar
      if(stage<4&&stage>0&&now-lastTap>2500){stage=0;weather=0}
      lastTap=now;
      if(stage<4){stage++;
        if(stage===1)toastIn('☁️');
        if(stage===2){weather=1}
        if(stage===3){weather=2}
        if(stage===4){weather=0;const first=!seenBefore();found=true;try{eggKey&&localStorage.setItem(eggKey,'1')}catch(e){}onEgg&&onEgg(first);S_()?.fanfare?.();
          placeHeaven();setTimeout(()=>{say(P('albert'),'¡Hola! ¡Aquí estamos!',3);},900);setTimeout(()=>petTalk(),3500)}
      }else{weather=(weather+1)%3}
      clouds.forEach(c=>c.kick=1.2+stage*.6);
    }
    function toastIn(){}
    function step(dt){
      T+=dt;introT=Math.max(0,introT-dt);glow+=((stage>=4?1:0)-glow)*dt*.8;
      for(const c of clouds){c.kick=Math.max(0,(c.kick||0)-dt);const v=c.vx*(1+(stage>=1?1.5:0)+(c.kick||0)*6)*(stage>=4?.35:1);c.vxNow=v*Math.sin(T*.15+c.hx);c.x+=c.vxNow*dt;c.x+=(c.hx-c.x)*dt*(stage>=4?.3:.08);c.x=Math.max(c.hx-20,Math.min(c.hx+20,c.x))}
      for(const s of actors.values()){
        s.sayT-=dt;if(s.sayT<=0)s.say=null;s.hit=Math.max(0,s.hit-dt);s.blink-=dt;if(s.blink<-3)s.blink=.15;
        if(s.st==='walk'){const dx=s.tx-s.x,dy=s.ty-s.y,d=Math.hypot(dx,dy);if(d<1.5){if(s.chat&&actors.has(s.chat.id)){const c=s.chat;s.face=c.x>s.x?1:-1;c.face=-s.face;const lines=pick([['¡Hola!','¡Holi!'],['¿A quién te tocó?','¡Secreto!'],['¿Te reto?','¡Dale!'],['¡Linda tu ropa!','¡Gracias!']]);say(s,lines[0],2);setTimeout(()=>say(c,lines[1],2),900);c.st='idle';c.t=2.4;s.st='idle';s.t=2.4;s.chat=null}else{s.st='idle';s.t=rnd(.6,1.6)}}
          else{const sp=20*dt;s.x+=dx/d*Math.min(d,sp);s.y+=dy/d*Math.min(d,sp*.6);s.face=dx>0?1:-1;s.bob+=dt*14}}
        else{s.t-=dt;if(s.st==='throw'&&s.t<=0&&s.target&&actors.has(s.target.id)){const t=s.target;balls.push({x0:s.x+s.face*6,y0:s.y-14,x1:t.x,y1:t.y-12,k:0,t,x:s.x,y:s.y});s.st='idle';s.t=1;s.target=null}
          if(s.t<=0)decide(s)}
      }
      pets.forEach(p=>petStep(p,dt));
      if(stage>=4){talkT-=dt;if(talkT<=0){petTalk();talkT=rnd(7,12)}}
      gTalkT-=dt;if(gTalkT<=0&&actors.size){gTalkT=rnd(9,15);const gp=pick(pets.filter(p=>!p.heaven)),a=pick([...actors.values()]);say(gp,groundFor(a.name),2.6);setTimeout(()=>{if(actors.has(a.id)){a.face=gp.x>a.x?1:-1;say(a,pick(REPLY),2)}},1300)}
      for(const b of balls.slice()){b.k+=dt*1.4;b.x=b.x0+(b.x1-b.x0)*b.k;b.y=b.y0+(b.y1-b.y0)*b.k-Math.sin(Math.PI*b.k)*14;
        if(b.k>=1){balls.splice(balls.indexOf(b),1);for(let i=0;i<8;i++)puffs.push({x:b.x,y:b.y,vx:rnd(-20,20),vy:rnd(-24,4),t:.5});if(actors.has(b.t.id)){b.t.hit=.4;say(b.t,Math.random()<.5?'¡Ay!':'¡Oye!',1.2)}}}
      for(const p of puffs.slice()){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt;if(p.t<=0)puffs.splice(puffs.indexOf(p),1)}
      // clima
      if(weather===1)for(let i=0;i<3;i++){const c=pick(clouds);drops.push({x:c.x+rnd(-c.w/2+4,c.w/2-4),y:c.y+6,v:rnd(110,150)})}
      for(const d of drops.slice()){d.y+=d.v*dt;d.x-=d.v*dt*.12;if(d.y>rnd(GY0-10,H)){drops.splice(drops.indexOf(d),1);puffs.push({x:d.x,y:d.y,vx:rnd(-8,8),vy:-12,t:.18,blue:1})}}
      const nf=weather===2?220:60;while(flakes.length<nf)flakes.push({x:rnd(0,W),y:rnd(-H,0),v:rnd(10,22),s:Math.random()<.4?2:1});if(flakes.length>nf)flakes.length=nf;
      for(const f of flakes){f.y+=f.v*dt*(weather===2?1.4:1);f.x+=Math.sin(T+f.v)*dt*(weather===2?8:3);if(f.y>H){f.y=-2;f.x=rnd(0,W)}}
    }
    function cloudShape(c,a){const blobs=[[0,0,c.w*.32],[-c.w*.28,3,c.w*.22],[c.w*.28,3,c.w*.24],[-c.w*.12,-4,c.w*.22],[c.w*.14,-3,c.w*.2]];
      g.fillStyle=`rgba(255,255,255,${a})`;g.beginPath();blobs.forEach(([dx,dy,r])=>{g.moveTo(c.x+dx+r,c.y+dy);g.arc(c.x+dx,c.y+dy,r*.55,0,7)});g.fill();
      g.fillStyle=`rgba(255,255,255,${a*.9})`;g.fillRect(Math.round(c.x-c.w/2+2),Math.round(c.y+2),Math.round(c.w-4),4)}
    function draw(){
      g.setTransform(S,0,0,S,0,0);g.imageSmoothingEnabled=false;g.drawImage(BG(),0,0);
      // luz del cielo
      if(glow>.02){const gr=g.createLinearGradient(0,0,0,60);gr.addColorStop(0,`rgba(255,236,170,${.55*glow})`);gr.addColorStop(1,'rgba(255,236,170,0)');g.fillStyle=gr;g.fillRect(0,0,W,60);
        g.fillStyle=`rgba(255,244,200,${.12*glow})`;for(let i=0;i<4;i++){const x=30+i*48+Math.sin(T*.4+i)*4;g.beginPath();g.moveTo(x-4,0);g.lineTo(x+4,0);g.lineTo(x+16,60);g.lineTo(x-8,60);g.fill()}}
      // nubes (atrás) y cielo
      clouds.forEach(c=>cloudShape(c,stage>=4?.6+.3*glow:.55));
      if(stage>=4)for(const p of pets.filter(p=>p.heaven))drawPet(p);
      clouds.forEach(c=>{if(weather===1){g.fillStyle='rgba(120,140,170,.25)';g.fillRect(Math.round(c.x-c.w/2+3),Math.round(c.y),Math.round(c.w-6),6)}});
      // luces
      LIGHTS.forEach(([x,y],i)=>{g.fillStyle=(Math.floor(T*2+i)%3)?LC[i%5]:'#ffffff';g.fillRect(Math.round(x),Math.round(y),2,2)});
      g.fillStyle='#3a2a2a';STRING.forEach(([x,y],i)=>{if(i)g.fillRect(Math.round(x),Math.round(y),1,1)});
      STRING.forEach(([x,y],i)=>{g.fillStyle=(Math.floor(T*3+i)%2)?LC[i%5]:'#fff8d0';g.fillRect(Math.round(x),Math.round(y)+1,2,2)});
      const sp=Math.floor(T*4)%4,sy=13+OY;g.fillStyle='#ffd23a';g.fillRect(98,sy,4,4);g.fillRect(99,sy-2,2,8);g.fillRect(96,sy+1,8,2);if(sp===0){g.fillStyle='#fff';g.fillRect(99,sy+1,2,2)}
      for(let i=0;i<3;i++){const k=(T*.4+i/3)%1;g.fillStyle=`rgba(255,255,255,${.7*(1-k)})`;g.fillRect(Math.round(38+Math.sin(k*6)*2),Math.round(34+OY-k*18),3,3);g.fillRect(Math.round(186+Math.sin(k*6+1)*2),Math.round(34+OY-k*18),3,3)}
      // personajes y mascotas de la tierra por profundidad
      const ground=[...actors.values()].map(s=>({s,y:s.y,a:1})).concat(pets.filter(p=>!p.heaven).map(p=>({s:p,y:p.perch?p.perch.y+.1:p.y,p:1}))).sort((a,b)=>a.y-b.y);
      for(const e of ground){if(e.p){drawPet(e.s);continue}const s=e.s;
        const jy=s.st==='jump'?Math.abs(Math.sin(s.t*Math.PI*2.5))*6:0,by=s.st==='walk'?Math.abs(Math.sin(s.bob)):0,hx=s.hit>0?Math.sin(s.hit*60):0;
        g.fillStyle='rgba(60,80,110,.18)';g.fillRect(Math.round(s.x-6),Math.round(s.y-1),12,2);
        const img=s.hit>0||s.st==='jump'?s.imgO:s.blink>0?s.imgB:s.img,X=Math.round(s.x-8+hx),Y=Math.round(s.y-24-jy-by);s.drawY=Y;
        g.save();if(s.face<0){g.translate(X+16,Y);g.scale(-1,1);g.drawImage(img,0,0)}else g.drawImage(img,X,Y);g.restore();
        if(s.st==='wave'){const up=Math.floor(s.t*8)%2;g.fillStyle=CHAR.SKINS[s.look.skin]||'#f0c090';g.fillRect(X+(s.face>0?14:0),Y+(up?12:14),2,3)}
        if(s.me){g.fillStyle='#2c6e3a';g.fillRect(X+3,Y-9,10,6);g.fillRect(X+7,Y-3,2,2)}
      }
      balls.forEach(b=>{g.fillStyle='#fff';g.fillRect(Math.round(b.x)-1,Math.round(b.y)-1,3,3)});
      g.fillStyle='rgba(120,160,220,.7)';drops.forEach(d=>g.fillRect(Math.round(d.x),Math.round(d.y),1,3));
      puffs.forEach(p=>{g.fillStyle=p.blue?'rgba(140,180,230,.8)':'#fff';g.fillRect(Math.round(p.x),Math.round(p.y),1,1)});
      g.fillStyle='rgba(255,255,255,.85)';flakes.forEach(f=>g.fillRect(Math.round(f.x),Math.round(f.y),f.s,f.s));
      // texto en alta resolución
      g.setTransform(1,0,0,1,0,0);
      const font=(px)=>g.font=`800 ${Math.round(px*S)}px Nunito, sans-serif`;
      for(const e of ground){const s=e.s;if(e.p)continue;if(s.me){font(3.6);g.fillStyle='#fff';g.textAlign='center';g.fillText('Tú',s.x*S,(s.drawY-4.6)*S)}}
      const bubbles=[];
      for(const s of actors.values()){let txt=s.say;if(s.me&&introT>0)txt='¡Este es tu personaje! Tócame';if(txt)bubbles.push([s.x,(s.drawY??s.y-24)-(s.me?11:3),txt,'#fff'])}
      pets.forEach(p=>{if(p.say&&(!p.heaven||stage>=4))bubbles.push([p.x,p.y-(p.kind==='dog'?15:8),p.say,p.heaven?'#fff6d8':'#fff'])});
      if(stage>0&&stage<4&&!found){const hint=['','☁️','🌧️','❄️'][stage];bubbles.push([clouds[1].x,clouds[1].y-6,hint,'rgba(255,255,255,.7)'])}
      bubbles.forEach(([x,y,txt,bgc])=>bubble(x,y,txt,bgc));
      function bubble(x,y,txt,bgc){font(4);const X=x*S,w=g.measureText(txt).width+5*S,h=7*S;let bx=Math.min(Math.max(X-w/2,2*S),W*S-w-2*S),by=Math.max(1*S,y*S-h-2*S);
        g.fillStyle='rgba(42,32,38,.15)';rr(bx+S*.6,by+S*.6,w,h,2*S);g.fill();g.fillStyle=bgc;rr(bx,by,w,h,2*S);g.fill();
        g.beginPath();g.moveTo(X-1.5*S,by+h);g.lineTo(X+1.5*S,by+h);g.lineTo(X,by+h+2*S);g.fill();
        g.fillStyle='#3a2a2a';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,bx+2.5*S,by+h/2+.3*S);g.textBaseline='alphabetic'}
      function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
    }
    function drawPet(p){
      g.setTransform(S,0,0,S,0,0);g.imageSmoothingEnabled=false;
      const jy=p.hop>0?2:0;
      if(p.kind==='dog'){if(!p.heaven){g.fillStyle='rgba(60,80,110,.18)';g.fillRect(Math.round(p.x-6),Math.round(p.y-1),12,1)}dog(g,p.id,p.x,p.y-jy,p.face,p.ph,p.moving,p.heaven,p.jumpT>0?Math.sin(p.jumpT/.5*Math.PI)*4:0)}
      else{const fr=p.flying?Math.floor(p.ph*14)%4:1,img=birdImg(p.id,fr,p.face<0?1:0);if(!p.heaven&&!p.perch){g.fillStyle='rgba(60,80,110,.15)';g.fillRect(Math.round(p.x-2),Math.round(p.y-1),4,1)}
        g.save();g.translate(Math.round(p.x*2)/2,Math.round((p.y-jy)*2)/2);g.scale(.5,.5);g.drawImage(img,-7,-12);g.restore();
        if(p.heaven){g.strokeStyle='#f8d040';g.lineWidth=.5;g.beginPath();g.ellipse(p.x+(p.face>0?1:-1),p.y-7.5,2,.6,0,0,7);g.stroke()}}
    }
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function loop(t){if(!alive)return;const dt=Math.min(.05,(t-last)/1000);last=t;if(vis&&!document.hidden){if(!still)step(dt);draw()}raf=requestAnimationFrame(loop)}
    raf=requestAnimationFrame(loop);
    const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(cv);
    cv.addEventListener('pointerdown',e=>{
      const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;
      // mascotas
      const pp=pets.filter(p=>!p.heaven||stage>=4).find(p=>{const h=p.kind==='dog'?14:9,w=p.kind==='dog'?9:6;return Math.abs(x-p.x)<w&&y>p.y-h&&y<p.y+3});
      if(pp){pp.hop=.4;if(pp.kind==='bird'){pp.st='fly';pp.perch=null;pp.tx=Math.max(10,Math.min(190,pp.x+rnd(-25,25)));pp.ty=pp.heaven?pp.y-4:Math.max(GY0+4,pp.y-rnd(0,8));pp.t=1.5}
        const meA=actors.get(meId);
        if(pp.heaven){say(pp,meA?loveFor(meA.id,meA.name):'¡Hola desde las nubes!',3.4);if(meA){meA.st='jump';meA.t=.8;setTimeout(()=>say(meA,pick(REPLY.concat(['¡Hola, '+pp.name+'!','¡Te quiero, '+pp.name+'!'])),2.2),1200)}}
        else{say(pp,meA?groundFor(meA.name):pick(['¡Guau!','¡Pío!']),2.4);if(meA)setTimeout(()=>say(meA,pick(REPLY),2),1100);
          if(stage>=4){const t=PETTALK.find(l=>l[1]===pp.id);if(t){setTimeout(()=>say(P(t[0]),t[2],3),900)}}}
        S_()?.click?.();return}
      // nubes
      if(clouds.some(c=>Math.abs(x-c.x)<c.w/2+4&&y>c.y-14&&y<c.y+10)){tapClouds();return}
      const hit=[...actors.values()].sort((a,b)=>b.y-a.y).find(s=>x>s.x-8&&x<s.x+8&&y>s.y-26&&y<s.y+2);
      if(hit){introT=0;hit.st='jump';hit.t=.8;onTap&&onTap(hit.id);return}
      const me=actors.get(meId);if(me&&y>GY0-6){me.st='walk';me.tx=Math.max(10,Math.min(190,x));me.ty=Math.max(GY0+2,Math.min(GY1-2,y));me.chat=null}
    });
    return{get eggStage(){return stage},resetEgg:()=>{stage=0;weather=0;found=false;lastTap=0;pets.filter(p=>p.heaven).forEach(p=>p.say=null)},sync,say:(id,txt)=>{const s=actors.get(id);if(s)say(s,txt,3)},pause:p=>{vis=!p},destroy:()=>{alive=false;cancelAnimationFrame(raf);ro.disconnect();io.disconnect()}};
  }
  return{create};
})();
