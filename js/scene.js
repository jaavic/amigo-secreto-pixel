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
  // ---------- Pipa, la hámster dorada (mismo diseño que en Run Pipa Run, en miniatura) ----------
  const pipaCache={};
  function pipaImg(fr){if(pipaCache[fr])return pipaCache[fr];const c=document.createElement('canvas');c.width=22;c.height=16;const x=c.getContext('2d');
    const E=(cx,cy,rx,ry,col)=>{x.fillStyle=col;for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++){const t=(y+.5-cy)/ry;if(Math.abs(t)>1)continue;const w=rx*Math.sqrt(1-t*t);x.fillRect(Math.round(cx-w),y,Math.max(1,Math.round(2*w)),1)}};
    const by=fr===1?-1:0;x.fillStyle='#f4a0a0';const lf=fr===1?[6,13]:fr===2?[8,11]:[7,12];x.fillRect(lf[0],13+by,2,2);x.fillRect(lf[1],13+by,2,2);
    E(9,10+by,7,4.2,'#e8902e');E(8,8+by,4.5,1.6,'#f8b45a');E(10,12+by,5.5,2,'#fff0d8');E(15,7.5+by,4.2,3.8,'#e8902e');E(17,9.2+by,2.4,1.9,'#fff0d8');
    E(12.6,4+by,1.7,1.7,'#e8902e');x.fillStyle='#f4a0a0';x.fillRect(12,4+by,1,1);x.fillStyle='#1a1018';x.fillRect(16,6+by,2,2);x.fillStyle='#fff';x.fillRect(16,6+by,1,1);x.fillStyle='#f4a0a0';x.fillRect(19,8+by,2,1);
    x.fillStyle='#d8283a';x.beginPath();x.moveTo(12,4+by);x.lineTo(17,3+by);x.lineTo(10,0+by);x.fill();x.fillStyle='#fff';x.fillRect(12,3+by,5,1);x.fillRect(9,0+by,2,2);
    const d=x.getImageData(0,0,22,16),a=d.data,o=new Uint8ClampedArray(a);for(let yy=0;yy<16;yy++)for(let xx=0;xx<22;xx++){const k=(yy*22+xx)*4;if(a[k+3]>40)continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>{const X=xx+dx,Y=yy+dy;return X>=0&&Y>=0&&X<22&&Y<16&&a[(Y*22+X)*4+3]>40})){o[k]=74;o[k+1]=36;o[k+2]=16;o[k+3]=255}}
    d.data.set(o);x.putImageData(d,0,0);return pipaCache[fr]=c}
  const PIPA_CHASE=['¡Guau! ¡Pipa, ven a jugar!','*persigue a Pipa*','¡Te voy a alcanzar, Pipa!','¡Guau guau! ¡Esa bolita dorada!'];
  const PIPA_RUN=['¡Iiik! 🐹','¡No me alcanzas, Bianca!','*corre a toda velocidad*','¡Socorro! ¡Bianca otra vez!','¡Soy más rápida que tú!'];
  const PIPA_MISS=['¡Guau… se me escapó otra vez!','*jadea*… ¡qué rápida es!','¿Dónde se metió Pipa? 🐾'];
  const PIPA_SAFE=['*se esconde detrás del árbol*','¡Jijí! A salvo 🐹','*se come una semillita*'];
  const PIPA_HUMAN=['¡Bianca, deja tranquila a Pipa!','¡Corre, Pipa, corre!','Esa Pipa es más rápida que Bianca 😂','¡Bianca, no! ¡Es tu amiga!'];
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

  // ===================== INTERIOR (Nochebuena) =====================
  const IN={win:{x:10,y:20,w:34,h:46},door:{x:56,y:46,w:20,h:66},tx:106,fire:{x:142,y:58,w:50,h:54},open:{x:152,y:80,w:30,h:32},mantelY:56};
  const SAY_IN=['¡Feliz Nochebuena!','¡Qué rico huele!','¿Ya abrimos los regalos?','¡Qué lindo el árbol!','¡Qué calentito aquí!','¡Salud! 🥂','¡Te quiero, familia!','¿Quién trajo más regalos?','¡Mira la nieve afuera!','¡Este año estuvo lindo!','¡Qué rico estar juntos!','¿Alguien quiere cola de mono?','¡Ho ho ho! 🎅','¡Me encanta esta casa!'];
  const BIANCA_SEE=['¿Guau…? 🐾','¿Albert? ¿Eres tú?','*mira fijo a la chimenea*','¡Guau! ¿Charlie?','*mueve la cola mirando a la nada*','¿Quién está ahí? 🐶','*inclina la cabeza, confundida*','¡Guau guau!… ¿Ada?','*olfatea el aire*','¿Enzo? ¿Eras tú?','*le ladra suavecito al árbol*','*se sienta y mira hacia arriba*'];
  const RESP_IN=['¿Qué miras, Bianca?','Bianca ve algo que nosotros no…','Están aquí, ¿cierto? ✨','Se siente bonito, ¿no? 💛','Yo también los siento ❤️','Bianca sabe… 🥹','Hola, chiquitos ✨'];
  const HIN={albert:[166,134],charlie:[152,50],ada:[118,40],enzo:[24,70],bianca:[120,146],teo:[60,150],ayun:[140,152],paris:[30,140]};
  const PERCH=[[96,52],[176,52],[26,16],[118,70]];
  const GIFTS=[{x:84,y:112,w:9,h:7,c:'#d23a3a',r:'#f8d030'},{x:95,y:113,w:7,h:6,c:'#3870e0',r:'#ffffff'},{x:114,y:112,w:10,h:7,c:'#2f9a4c',r:'#f04848'},{x:125,y:113,w:7,h:5,c:'#f8d030',r:'#d23a3a'},{x:76,y:113,w:7,h:5,c:'#a050d0',r:'#f8d030'},{x:104,y:114,w:8,h:5,c:'#f088b8',r:'#ffffff'}];
  const STOCK=[{x:147,c:'#d23a3a'},{x:159,c:'#2f9a4c'},{x:171,c:'#3870e0'},{x:183,c:'#f088b8'}];
  const TREEL=[];{for(let k=0;k<5;k++){const top=8+k*17,half=8+k*5,n=3+k;for(let i=0;i<=n;i++)TREEL.push([IN.tx-half+3+i*(2*half-6)/n,top+17-((i%2)*4)])}}
  function bgIn(){
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
    R(0,0,W,112,'#8a2d35');for(let x=0;x<W;x+=8)R(x,0,3,86,'#93353d');
    for(let y=14;y<84;y+=10)for(let x=((y/10)%2)*4+2;x<W;x+=8)R(x,y,1,1,'#c99a4a');
    R(0,0,W,4,'#4e2418');R(0,4,W,1,'#c8a070');
    R(0,86,W,26,'#6e4228');R(0,86,W,2,'#c8a070');R(0,88,W,1,'#4e2a18');
    for(let x=4;x<W;x+=24){R(x,92,18,16,'#7a4a2e');R(x,92,18,1,'#5a3420');R(x,107,18,1,'#8e5a38');R(x,92,1,16,'#5a3420')}
    for(let y=112;y<H;y++)R(0,y,W,1,((y-112)>>2)%2?'#b98552':'#ad7a49');
    for(let y=112;y<H;y+=4)for(let x=((y>>2)%3)*14;x<W;x+=42)R(x,y,1,4,'#8a5a32');
    R(0,112,W,1,'#5a3420');
    g.fillStyle='#e8d8a0';g.beginPath();g.ellipse(102,141,66,15,0,0,7);g.fill();
    g.fillStyle='#2f6a4c';g.beginPath();g.ellipse(102,141,63,13,0,0,7);g.fill();
    g.fillStyle='#3d7d5a';g.beginPath();g.ellipse(102,141,50,9,0,0,7);g.fill();
    for(let a=0;a<6.28;a+=.45)R(Math.round(102+Math.cos(a)*57),Math.round(141+Math.sin(a)*11),2,1,'#c84a4a');
    // ventana: marco, barra y cortinas (el exterior se anima en draw)
    const w=IN.win;R(w.x-9,w.y-5,w.w+18,2,'#3a2418');
    R(w.x-2,w.y-2,w.w+4,w.h+4,'#f0e6d4');R(w.x-3,w.y+w.h+1,w.w+6,3,'#d8ccb4');
    const cur=x=>{for(let i=0;i<8;i++)R(x+i,w.y-4,1,w.h+10,i%3===0?'#7a1a24':'#a8283a');R(x,w.y+24,8,2,'#f2c14a')};
    cur(w.x-7);cur(w.x+w.w-1);
    // puerta abierta hacia la noche
    const d=IN.door;R(d.x-3,d.y-3,d.w+6,d.h+3,'#4e2a18');R(d.x,d.y,d.w,d.h,'#1c2848');
    R(d.x,d.y+d.h-12,d.w,12,'#e8eef6');R(d.x+3,d.y+d.h-20,5,8,'#20402c');R(d.x+2,d.y+d.h-22,7,3,'#e8eef6');
    R(d.x+d.w-5,d.y,5,d.h,'#7a4a2e');R(d.x+d.w-4,d.y+d.h/2,1,2,'#f2c14a');
    R(d.x+d.w/2,d.y-12,1,6,'#2f6a4c');g.fillStyle='#3d8a54';g.beginPath();g.ellipse(d.x+d.w/2-2,d.y-6,3,1.5,0,0,7);g.ellipse(d.x+d.w/2+3,d.y-6,3,1.5,0,0,7);g.fill();R(d.x+d.w/2,d.y-5,1,1,'#f0f0f0');R(d.x+d.w/2+1,d.y-6,1,1,'#f0f0f0');
    // cuadro familiar
    R(d.x-1,16,d.w+2,15,'#c8a050');R(d.x,17,d.w,13,'#f4ead8');['#e04848','#40b050','#3870e0','#f088b8'].forEach((col,i)=>{R(d.x+2+i*4.5,24,3,5,col);R(d.x+2+i*4.5,21,3,3,'#f0c8a0');R(d.x+2+i*4.5,20,3,1,'#5a3420')});
    // chimenea de ladrillo
    const f=IN.fire,o=IN.open;R(f.x,f.y,f.w,f.h,'#9a4a36');
    for(let y=f.y;y<f.y+f.h;y+=4){R(f.x,y,f.w,1,'#7a3628');for(let x=f.x+((y/4)%2)*5;x<f.x+f.w;x+=10)R(x,y,1,4,'#7a3628')}
    R(f.x-4,IN.mantelY,f.w+8,4,'#5a3420');R(f.x-4,IN.mantelY,f.w+8,1,'#8a5a38');
    R(o.x-2,o.y-2,o.w+4,o.h+2,'#5a2a1e');R(o.x,o.y,o.w,o.h,'#1a1010');
    R(o.x+6,o.y+o.h-5,18,3,'#6a3a20');R(o.x+8,o.y+o.h-7,14,2,'#7a4a2c');R(f.x-2,f.y+f.h-2,f.w+4,2,'#4a2418');
    for(let x=f.x-3;x<f.x+f.w+3;x+=2){R(x,IN.mantelY-2+((x>>1)%2),2,2,(x>>1)%3?'#2f6a4c':'#3d8a54');if(x%8===0)R(x,IN.mantelY-2,1,1,'#e04848')}
    // corona sobre la chimenea
    const cx=167,cy=32;for(let a=0;a<6.28;a+=.18)R(Math.round(cx+Math.cos(a)*9),Math.round(cy+Math.sin(a)*9),2,2,(a*5|0)%2?'#2f6a4c':'#3d8a54');
    [[cx-7,cy-3],[cx+6,cy+2],[cx-2,cy-8],[cx+3,cy+7]].forEach(([x,y])=>R(x,y,1,1,'#e04848'));R(cx-2,cy+8,5,3,'#d23a3a');R(cx-1,cy+11,1,3,'#d23a3a');R(cx+1,cy+11,1,3,'#d23a3a');
    // árbol grande
    const tx=IN.tx;for(let k=0;k<5;k++){const top=8+k*17,half=8+k*5;g.fillStyle=k%2?'#1f6a3c':'#24784a';g.beginPath();g.moveTo(tx,top);g.lineTo(tx-half,top+22);g.lineTo(tx+half,top+22);g.fill();
      g.fillStyle='#185a32';g.beginPath();g.moveTo(tx,top+2);g.lineTo(tx+half-2,top+22);g.lineTo(tx+2,top+22);g.fill();
      for(let x=-half+2;x<half-1;x+=3)R(tx+x,top+21,2,1,'#e8c050');
      for(let i=0;i<half;i+=3)R(Math.round(tx-half/2+i),Math.round(top+9+i*.45),1,1,'#f0d070')}
    R(tx-3,98,6,6,'#6a3a20');R(tx-8,103,16,9,'#b8322e');R(tx-9,102,18,2,'#d8a040');R(tx-8,106,16,1,'#d8a040');
    return c;
  }
  const BGIN=()=>bgIn._c||(bgIn._c=bgIn());

  const BGH=()=>BGH._c||(BGH._c=window.HOME?HOME.bg(W,H):null);
  function create(cv,{getActors,onTap,meId,intro,eggKey,onEgg,place:place0,cine,onMe,onAct,onItemTap,onPet,albert:alCb}){
    const g=cv.getContext('2d');let S=4,raf=0,alive=true,vis=true,last=performance.now(),T=0;
    const actors=new Map(),balls=[],puffs=[],drops=[],flakes=Array.from({length:60},()=>({x:rnd(0,W),y:rnd(0,H),v:rnd(6,14),s:Math.random()<.2?2:1}));
    let introT=intro?8:0;
    // nubes y secreto
    let found=false,lastTap=0;const seenBefore=()=>{try{return!!(eggKey&&localStorage.getItem(eggKey))}catch(e){return false}};
    let stage=0,weather=0,glow=0,talkT=6,gTalkT=5;
    // interior / Nochebuena
    let place=place0==='in'||place0==='home'?place0:'out',reveal=0,winStage=0,winTap=0,winFlash=0,lightMode=0,fireBoost=0,dusk=0,duskTo=0,fade=0,fadeTo=0,warm=0,seeT=rnd(10,16),shimT=rnd(5,9),doorGlow=0;
    const sparks=[],golds=[],winFlakes=Array.from({length:26},()=>({x:Math.random()*IN.win.w,y:Math.random()*IN.win.h,v:rnd(5,10)}));
    const gifts=GIFTS.map(x=>({...x,hop:0})),stocks=STOCK.map(x=>({...x,sw:0}));
    let scripted=false,script=[],scriptT=0;
    // ===== Evento "Carta de Albert" (modo de prueba). Todo se calcula desde marcas de tiempo centrales =====
    const ALT={GIFT:2.2,STAR:3.4,PEEK:.9,FALL:5.4};
    const AL0={x:IN.tx+.5,y:4},LAND={x:100,y:144},STK=()=>stocks[3],stkTop=()=>({x:STK().x+2,y:IN.mantelY+4});
    let AL=null,alSent=0,alTrail=[],alHug=false,alLift=0,alHide=false,heavenOn=false,finalOn=false;
    const bez=(p0,p1,p2,p3,t)=>{const u=1-t;return{x:u*u*u*p0.x+3*u*u*t*p1.x+3*u*t*t*p2.x+t*t*t*p3.x,y:u*u*u*p0.y+3*u*u*t*p1.y+3*u*t*t*p2.y+t*t*t*p3.y}};
    const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
    const STAR_END=()=>({x:STK().x-6,y:IN.mantelY-3});
    function alAge(k){return AL&&AL[k]?(AL.now-AL[k])/1000:-1}
    // estrella fugaz: curva desde donde Javi la soltó hasta la repisa, al lado de la cuarta bota
    function starAt(t){const p0=AL.starPt||{x:AL0.x,y:AL0.y+6},p3=STAR_END(),p1={x:p0.x-34,y:p0.y-6},p2={x:p0.x+70,y:-8};return bez(p0,p1,p2,p3,ease(Math.min(1,t)))}
    // carta que cae como una hoja de papel: se balancea y gira, y llega al centro del suelo
    function letterAt(t){const q=AL.pullPt||{x:stkTop().x,y:stkTop().y-10};t=Math.min(1,Math.max(0,t));const k=1-Math.pow(1-t,1.6)*.15-(1-t)*.85,
        y=q.y+(LAND.y-q.y)*(t*t*(3-2*t)*.35+t*.65),sw=Math.sin(t*Math.PI*2*1.6)*(1-t)*14,x=q.x+(LAND.x-q.x)*(t*.9+t*t*.1)+sw,r=Math.cos(t*Math.PI*2*1.6)*.55*(1-t*t);return{x,y,r}}
    function drawStar(x,y,big,a=1){const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};x=Math.round(x);y=Math.round(y);g.globalAlpha=a;
      g.fillStyle=`rgba(255,220,90,${(.25+.15*Math.sin(T*5))*a})`;g.beginPath();g.arc(x+.5,y+2,big?9:7,0,7);g.fill();R(x-2,y,5,5,'#ffd23a');R(x,y-3,1,11,'#ffd23a');R(x-4,y+2,9,1,'#ffd23a');R(x,y+1,1,2,'#ffffff');g.globalAlpha=1}
    function drawLetter(x,y,r,sc=1){g.save();g.translate(x,y);g.rotate(r||0);g.scale(sc,sc);g.fillStyle='rgba(60,30,20,.18)';g.fillRect(-4,1,9,2);
      g.fillStyle='#fbf1dc';g.fillRect(-4.5,-3,9,6);g.fillStyle='#e8d6b0';g.fillRect(-4.5,2,9,1);g.fillStyle='#d8c098';g.beginPath();g.moveTo(-4.5,-3);g.lineTo(0,.6);g.lineTo(4.5,-3);g.lineTo(4.5,-2.2);g.lineTo(0,1.4);g.lineTo(-4.5,-2.2);g.fill();
      g.fillStyle='#c23a4a';g.fillRect(-1,0,2,2);g.fillRect(-1.5,-.4,1.3,1.2);g.fillRect(.2,-.4,1.3,1.2);g.restore()}
    function heavenGlow(){if(!heavenOn||place!=='in')return;for(const p of pets){if(!p.heaven||p.gone)continue;const y=p.y-(p.kind==='dog'?7:4);
        if(p.descend){g.fillStyle=`rgba(255,236,170,${.28+.1*Math.sin(T*4+p.ph)})`;g.beginPath();g.arc(p.x,y,p.kind==='dog'?9:6,0,7);g.fill();if(Math.random()<.35)golds.push({x:p.x+rnd(-4,4),y:y+rnd(-3,3),vx:rnd(-3,3),vy:rnd(2,6),t:rnd(.6,1.1),max:1.1})}
        else{g.fillStyle=`rgba(255,236,170,${.1+.06*Math.sin(T*2+p.ph)})`;g.beginPath();g.arc(p.x,y,p.kind==='dog'?7:4,0,7);g.fill()}}}
    function alFront(){heavenGlow();if(!AL||place!=='in')return;const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
      // luz que sale del regalo vacío y sube hasta la estrella
      const ga=alAge('gift');if(ga>=0&&!AL.star){const k=Math.min(1,ga/ALT.GIFT);
        if(k>.45){const u=Math.min(1,(k-.45)/.55),py=104-u*96;g.fillStyle=`rgba(255,236,160,${.55*(1-u*.4)})`;g.beginPath();g.arc(IN.tx+1,py,2.2,0,7);g.fill();if(Math.random()<.5)golds.push({x:IN.tx+1+rnd(-2,2),y:py,vx:rnd(-3,3),vy:rnd(-4,4),t:.7,max:.7})}
        if(k>=1&&Math.random()<.06)shimmer(AL0.x,AL0.y+2,2)}
      // estrella: arrastrada (yo u otro), volando o descansando en la repisa
      const sa=alAge('star'),drag=AL.drag&&AL.drag.obj==='star'?AL.drag:(AL.net&&AL.net.obj==='star'&&!AL.star?AL.net:null);
      if(sa>=0){const t=sa/ALT.STAR,p=starAt(t);if(t<1){alTrail.push({x:p.x,y:p.y,t:.6});if(Math.random()<.7)golds.push({x:p.x+rnd(-2,2),y:p.y+rnd(-1,3),vx:rnd(-4,4),vy:rnd(2,8),t:rnd(.5,1),max:1})}
        alTrail=alTrail.filter(q=>(q.t-=1/60)>0);alTrail.forEach((q,i)=>{g.fillStyle=`rgba(255,236,150,${q.t*.7})`;g.fillRect(Math.round(q.x),Math.round(q.y)+1,2,2)});
        drawStar(p.x,p.y,t<1);if(t>=1&&!AL.peek&&Math.random()<.05)shimmer(p.x,p.y,2)}
      else if(drag){alTrail.push({x:drag.x,y:drag.y,t:.4});alTrail=alTrail.filter(q=>(q.t-=1/60)>0);alTrail.forEach(q=>{g.fillStyle=`rgba(255,236,150,${q.t})`;g.fillRect(Math.round(q.x),Math.round(q.y)+1,1,1)});drawStar(drag.x-.5,drag.y-2,true)}
      // carta: arrastrada, cayendo o en el suelo
      const la=alAge('pull'),ld=AL.drag&&AL.drag.obj==='letter'?AL.drag:(AL.net&&AL.net.obj==='letter'&&!AL.pull?AL.net:null);
      if(la>=0&&!alHide){const t=la/ALT.FALL;if(t<1){const q=letterAt(t);drawLetter(q.x,q.y,q.r,1.15)}else{const lift=alLift;drawLetter(LAND.x,LAND.y-lift*5,0,1.15+lift*.25);if(lift>0&&Math.random()<.2)shimmer(LAND.x,LAND.y-6-lift*5,1)}}
      else if(ld)drawLetter(ld.x,ld.y,Math.sin(T*6)*.12,1.15);
    }
    function alCan(k){return !!(AL&&AL.can&&AL.can[k]&&!scripted)}
    function alEmit(e){alCb&&alCb.onEvt&&alCb.onEvt(e)}
    // en vivo / casa
    const joy={x:0,y:0};let homeItems=[],placing=null,ghost=null,hearts=[],lastSent=0;
    const clouds=[{x:40,y:44,w:50,vx:2,hx:40},{x:104,y:38,w:58,vx:1.4,hx:104},{x:164,y:46,w:46,vx:1.8,hx:164}];
    // mascotas
    const pets=[];
    const mk=(id,name,kind,heaven,x,y)=>pets.push({id,name,kind,heaven,x,y,tx:x,ty:y,face:1,ph:rnd(0,6),st:'idle',t:rnd(1,3),say:null,sayT:0,hop:0,perch:null,home:{x,y}});
    mk('bianca','Bianca','dog',false,150,136);
    mk('pipa','Pipa','hamster',false,118,148);
    mk('teo','Teo','bird',false,60,140);mk('ayun','Ayún','bird',false,130,141);mk('paris','Paris','bird',false,40,132);
    mk('albert','Albert','dog',true,104,14);
    mk('charlie','Charlie','bird',true,34,10);mk('ada','Ada','bird',true,168,12);mk('enzo','Enzo','bird',true,120,6);
    const P=id=>pets.find(p=>p.id===id);
    const visP=p=>!p.gone&&(!p.heaven||(place==='out'?stage>=4:place==='in'?(reveal>0||heavenOn):false));
    function placeHeaven(){pets.filter(p=>p.heaven).forEach((p,i)=>{const c=clouds[(i+1)%3];p.cloud=c;p.x=c.x+(i%2?8:-8);p.y=p.kind==='dog'?c.y+1:c.y-9;p.tx=p.x;p.ty=p.y;p.t=rnd(1,3)})}
    function fit(){const r=cv.getBoundingClientRect(),dpr=devicePixelRatio||1;S=Math.max(2,2*Math.round(r.width*dpr/W/2));cv.width=W*S;cv.height=H*S}
    const ro=new ResizeObserver(fit);ro.observe(cv);fit();
    function sync(){
      const list=getActors();const ids=new Set(list.map(a=>a.id));
      for(const id of [...actors.keys()])if(!ids.has(id))actors.delete(id);
      list.forEach((a,i)=>{let s=actors.get(a.id);if(!s){s={id:a.id,x:30+i*45+rnd(-8,8),y:rnd(GY0+4,GY1-4),tx:0,ty:0,st:'idle',t:rnd(.5,2),face:1,bob:0,say:null,sayT:0,jump:0,hit:0,wave:0,blink:0};actors.set(a.id,s)}
        s.name=a.name;s.motto=a.motto||null;s.look=a.look;s.me=a.id===meId;s.img=CHAR.sprite(a.look);s.imgB=CHAR.sprite(a.look,{blink:true});s.imgO=CHAR.sprite(a.look,{mouth:'o'})});
    }
    sync();
    const others=s=>[...actors.values()].filter(o=>o!==s);
    function say(s,txt,t=2.6){s.say=txt;s.sayT=t}
    function decide(s){
      if(place==='in'){const r=Math.random(),o=others(s);
        if(r<.35){s.st='walk';s.tx=rnd(14,186);s.ty=rnd(GY0+2,GY1-2)}
        else if(r<.55&&o.length){const t=pick(o);s.st='walk';s.tx=t.x+(t.x>s.x?-14:14);s.ty=t.y;s.chat=t}
        else if(r<.68){s.st='jump';s.t=1}
        else if(r<.8){s.st='wave';s.t=1.4}
        else{s.st='idle';s.t=rnd(1.5,3)}
        if(Math.random()<.32&&!s.say)say(s,s.motto&&Math.random()<.45?s.motto:pick(SAY_IN));return}
      const r=Math.random(),o=others(s);
      if(r<.38){s.st='walk';s.tx=rnd(14,186);s.ty=rnd(GY0+2,GY1-2)}
      else if(r<.5&&o.length){const t=pick(o);s.st='throw';s.target=t;s.t=.5;s.face=t.x>s.x?1:-1}
      else if(r<.64&&o.length){const t=pick(o);s.st='walk';s.tx=t.x+(t.x>s.x?-16:16);s.ty=t.y;s.chat=t}
      else if(r<.74){s.st='jump';s.t=1.2}
      else if(r<.84){s.st='wave';s.t=1.6}
      else{s.st='idle';s.t=rnd(1,2.5)}
      if(Math.random()<(AL?.04:.3)&&!s.say){const pool=SAY.all.concat(SAY[s.id]||[]);say(s,s.motto&&Math.random()<.45?s.motto:pick(pool))}
    }
    // ----- mascotas -----
    function petDecide(p){
      const r=Math.random();p.perch=null;
      if(p.heaven&&place==='in'&&heavenOn){
        if(p.kind==='dog'){p.st='walk';p.tx=rnd(40,160);p.ty=rnd(GY0+10,GY1-2);p.spd=9;p.t=rnd(4,8)}
        else if(r<.45&&actors.size){p.st='fly';p.perch=pick([...actors.values()]);p.spd=14;p.t=rnd(5,9)}
        else{p.st='fly';const pr=pick(PERCH);p.tx=pr[0];p.ty=pr[1];p.spd=14;p.t=rnd(4,8)}
        return}
      if(p.heaven&&place==='out'){
        if(p.kind==='dog'){const c=pick(clouds);p.st='walk';p.tx=c.x+rnd(-c.w/2+8,c.w/2-8);p.cloud=c;p.t=rnd(2,4)}
        else if(r<.5){p.st='fly';const c=pick(clouds);p.tx=c.x+rnd(-12,12);p.ty=c.y-6+rnd(-6,4);p.t=rnd(1.5,3)}
        else if(r<.7){const a=P('albert');p.st='fly';p.perch=a;p.t=rnd(2,4)}
        else{p.st='idle';p.t=rnd(1,2.5)}
      }else if(p.kind==='hamster'){
        if(p.flee>0)return;
        if(heavenOn&&finalOn){p.st='walk';p.tx=Math.max(70,Math.min(130,p.x+rnd(-18,18)));p.ty=rnd(GY0+14,GY1);p.t=rnd(2,4);return}
        if(r<.5){p.st='walk';p.tx=Math.max(40,Math.min(160,p.x+rnd(-45,45)));p.ty=Math.max(GY0+6,Math.min(GY1,p.y+rnd(-12,12)));p.t=rnd(1,2.4)}
        else if(r<.8){p.st='eat';p.t=rnd(1.4,3)}else{p.st='idle';p.t=rnd(.8,2)}
        if(Math.random()<(AL?.02:.08)&&visP(p))say(p,pick(['*olfatea*','¡Iik!','*se lava la carita*','*mastica una semillita*']),1.5)
      }else{
        if(p.kind==='dog'){if(r<.35&&actors.size){const a=pick([...actors.values()]);p.st='walk';p.follow=a;p.t=rnd(2,3.5)}else{p.st='walk';p.follow=null;p.tx=rnd(14,186);p.ty=rnd(GY0+6,GY1);p.t=rnd(1,2.2)}
          if(Math.random()<(AL?.04:.25)&&visP(p))say(p,pick(['¡Guau!','¡Guau guau!','*mueve la cola*']),1.6)}
        else{if(r<.18&&actors.size){const a=pick([...actors.values()]);p.st='fly';p.perch=a;p.t=rnd(3,5)}
          else if(r<.3){p.st='fly';if(place==='home'){p.tx=rnd(104,196);p.ty=rnd(86,92)}else if(place==='in'){const pr=pick(PERCH);p.tx=pr[0];p.ty=pr[1]}else{p.tx=rnd(86,114);p.ty=OY+rnd(40,62)}p.t=rnd(2,4)}
          else{p.st='hop';p.tx=Math.max(10,Math.min(190,p.x+rnd(-30,30)));p.ty=rnd(GY0+8,GY1);p.t=rnd(1.5,3)}
          if(Math.random()<(AL?.04:.25)&&visP(p))say(p,pick(['¡Fiu fiu!','¡Pío!','¡Pío pío!','¡Fiuuu!']),1.4)}
      }
    }
    function petStep(p,dt){
      p.ph+=dt;p.sayT-=dt;if(p.sayT<=0)p.say=null;p.hop=Math.max(0,p.hop-dt);p.t-=dt;
      if(p.gone||(p.heaven&&((place==='out'&&stage<4)||place==='home'||(place==='in'&&reveal<=0&&!heavenOn))))return;
      if(p.t<=0)petDecide(p);
      // Bianca persigue a Pipa cuando están cerca… y Pipa siempre se escapa
      if(p.id==='bianca'&&!scripted&&!finalOn&&visP(p)){const pp=P('pipa');
        if(pp&&visP(pp)&&!(p.chase>0)&&!(pp.flee>0)&&(p.chaseCd=(p.chaseCd||0)-dt)<=0&&Math.hypot(pp.x-p.x,pp.y-p.y)<50&&Math.random()<dt*.35){
          p.chase=3.2;pp.flee=3.8;p.chaseCd=rnd(10,18);p.follow=null;const q=AL?.25:1;
          if(Math.random()<.7*q)say(p,pick(PIPA_CHASE),1.8);setTimeout(()=>{if(Math.random()<.75*q)say(pp,pick(PIPA_RUN),1.8)},700);
          if(actors.size&&Math.random()<.45*q)setTimeout(()=>{const a=pick([...actors.values()].filter(a=>!a.gone));if(a){a.face=pp.x>a.x?1:-1;say(a,pick(PIPA_HUMAN),2.2)}},1500)}
        if(p.chase>0){p.chase-=dt;if(pp){p.tx=pp.x;p.ty=pp.y;p.st='walk';p.t=.3}if(p.chase<=0){p.t=rnd(1,2);if(Math.random()<(AL?.15:.55))say(p,pick(PIPA_MISS),2);setTimeout(()=>{if(pp&&Math.random()<(AL?.1:.5))say(pp,pick(PIPA_SAFE),2)},1400)}}}
      if(p.kind==='hamster'){
        const b=P('bianca');if(p.flee>0&&b){p.flee-=dt;let ax=p.x-b.x,ay=p.y-b.y,d=Math.hypot(ax,ay)||1;ax/=d;ay/=d;let tx=p.x+ax*30,ty=p.y+ay*12;
          if(tx<44||tx>156){tx=p.x+(p.x<100?14:-14);ty=p.y+(p.y<(GY0+GY1)/2?18:-18)}p.tx=Math.max(40,Math.min(160,tx));p.ty=Math.max(GY0+6,Math.min(GY1,ty));p.st='walk'}
        const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy),sp=(p.flee>0?78:p.spd||(finalOn?10:30))*dt;
        if(d>1&&p.st!=='eat'){p.x+=dx/d*Math.min(d,sp);p.y+=dy/d*Math.min(d,sp);p.face=dx>0?1:-1;p.moving=true}else p.moving=false;
        return}
      if(p.kind==='dog'){
        let tx=p.tx,ty=p.ty;if(place==='out'&&p.heaven&&p.cloud){ty=p.cloud.y+1;tx=Math.max(p.cloud.x-p.cloud.w/2+6,Math.min(p.cloud.x+p.cloud.w/2-6,tx));p.x+=(p.cloud.vxNow||0)*dt}
        if(p.follow&&actors.has(p.follow.id)){tx=p.follow.x+(p.follow.x>p.x?-12:12);ty=p.follow.y}
        const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy),sp=(p.spd||(p.heaven?12:(p.id==='bianca'?52:26)))*dt;
        p.jumpT=Math.max(0,(p.jumpT||0)-dt);if(p.id==='bianca'&&p.jumpT<=0&&Math.random()<dt*(d>1?.9:.5)){p.jumpT=.5;if(Math.random()<.3)S_()?.click?.()}
        if(d>1){p.x+=dx/d*Math.min(d,sp);p.y+=dy/d*Math.min(d,sp*(p.descend?1:.7));p.face=dx>0?1:-1;p.moving=!p.descend}else{p.moving=false;if(p.goneOnArrive){p.gone=1;p.goneOnArrive=0}}
      }else{
        let tx=p.tx,ty=p.ty;
        if(p.perch){if(p.perch.kind==='dog'){tx=p.perch.x+(p.perch.face>0?-2:2);ty=p.perch.y-10}else{tx=p.perch.x;ty=p.perch.y-24}}
        const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy),fly=p.st==='fly'||p.heaven,sp=(p.spd||(fly?40:22))*dt;
        if(d>1){p.x+=dx/d*Math.min(d,sp);p.y+=dy/d*Math.min(d,sp);p.face=dx>0?1:-1;p.flying=fly||d>6;if(!fly&&Math.random()<dt*6)p.hop=.15}else{p.flying=false;if(p.goneOnArrive){p.gone=1;p.goneOnArrive=0}}
        if(place==='out'&&p.heaven&&!p.perch&&!p.flying)p.y+=Math.sin(T*3+p.ph)*.05;
      }
    }
    function petTalk(){
      if(place==='out'?stage<4:reveal<=0)return;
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
    function shimmer(x,y,n){for(let i=0;i<n;i++)golds.push({x:x+rnd(-5,5),y:y+rnd(-5,4),vx:rnd(-3,3),vy:rnd(-9,-3),t:rnd(.9,1.8),max:1.8,h:Math.random()<.18})}
    const spark=()=>({x:IN.open.x+rnd(6,24),y:IN.open.y+IN.open.h-8,vx:rnd(-5,5),vy:rnd(-26,-12),t:rnd(.5,1.1)});
    function tapWindow(){
      S_()?.sparkle?.();const now=performance.now();
      if(winStage>0&&now-winTap>2500)winStage=0;winTap=now;
      if(reveal>0){reveal=Math.max(reveal,8);return}
      winStage++;winFlash=1;
      {const w=IN.win;shimmer(w.x+w.w/2,w.y+w.h/2,3+winStage*3);const me=actors.get(meId);
        if(me&&winStage<4)say(me,['','¿Y eso? 👀','La ventana está brillando…','¡Algo está pasando! ✨'][winStage],1.8)}
      if(winStage>=4){winStage=0;reveal=16;warm=1;let first=true;try{first=!localStorage.getItem((eggKey||'asp_egg')+'_win');localStorage.setItem((eggKey||'asp_egg')+'_win','1')}catch(e){}onEgg&&onEgg(first,'window');S_()?.fanfare?.();
        pets.filter(p=>p.heaven).forEach(p=>{const h=HIN[p.id];p.x=h[0];p.y=h[1];p.tx=p.x;p.ty=p.y;p.t=rnd(2,4);shimmer(p.x,p.y-5,10)});
        setTimeout(()=>say(P('albert'),'¡Aquí estamos, siempre con ustedes! 💛',3.4),700);
        setTimeout(()=>{const b=P('bianca');if(b&&!b.gone)say(b,'¡GUAU! ¡Lo sabía! 🐾',2.6)},2000);
        setTimeout(()=>petTalk(),4200)}
    }
    function setPlace(pl,hide){
      if(finalOn&&pl!=='in')return;
      place=pl==='in'||pl==='home'?pl:'out';stage=0;weather=0;reveal=0;winStage=0;balls.length=0;drops.length=0;
      for(const s of actors.values()){s.x=rnd(20,180);s.y=rnd(GY0+4,GY1-4);s.st='idle';s.t=rnd(.5,2);s.chat=null;s.target=null;s.say=null;s.gone=hide?1:0}
      pets.forEach(p=>{p.gone=hide&&!p.heaven?1:0;p.perch=null;p.follow=null;p.say=null;p.goneOnArrive=0;p.st='idle';p.t=rnd(1,3);p.cloud=null;
        if(place==='in'){const h=HIN[p.id];p.x=h?h[0]:rnd(30,170);p.y=h?h[1]:rnd(GY0+6,GY1)}else{p.x=p.home.x;p.y=p.home.y}p.tx=p.x;p.ty=p.y});
    }
    // ----- guion de la animación de Nochebuena -----
    function at(t,fn){script.push({t,fn});script.sort((a,b)=>a.t-b.t)}
    function buildCine(){
      scripted=true;script=[];scriptT=0;introT=0;
      const me=actors.get(meId),others=[...actors.values()].filter(a=>a!==me),o=i=>others.length?others[i%others.length]:me;
      const nm=cine.meName||(me&&me.name)||'';const cap=(a,b)=>cine.onCap&&cine.onCap(a||'',b||'');
      const L=(t,who,txt,d=2.8)=>at(t,()=>{const s=typeof who==='function'?who():who;if(s&&!s.gone)say(s,txt.replace(/\{me\}/g,nm),d)});
      const birds=()=>pets.filter(p=>!p.heaven&&p.kind==='bird');
      for(const s of actors.values()){s.st='idle';s.t=99}
      pets.forEach(p=>{p.t=99;p.st='idle'});
      at(0,()=>{cap('24 de diciembre · 18:00','Nochebuena en Chiguayork ✨')});
      at(.3,()=>{duskTo=1});
      L(1.2,o(0),'¡Ya es Nochebuena! 🎄');L(2.1,o(1),'¡Vamos todos a la casa! 🏠');L(3,me,'¡Vamos! ❄️');
      at(3.6,()=>{doorGlow=9;[...actors.values()].forEach((s,i)=>{s.st='walk';s.spd=30;s.tx=27;s.ty=GY0+1;s.delay=i*.45;s.onArrive=()=>{s.gone=1;S_()?.click?.()}});
        const b=P('bianca');b.st='walk';b.follow=null;b.tx=27;b.ty=GY0+1;b.t=99;b.goneOnArrive=1;
        birds().forEach(p=>{p.st='fly';p.perch=null;p.tx=27;p.ty=GY0-4;p.t=99;p.goneOnArrive=1})});
      at(4.6,()=>cap('Todos van entrando a la casa…',''));
      at(10,()=>{fadeTo=1});
      at(11.3,()=>{setPlace('in',true);for(const s of actors.values()){s.st='idle';s.t=99}pets.forEach(p=>{p.t=99})});
      at(11.6,()=>{fadeTo=0;cap('Adentro, todos juntos 🏡','')});
      const spots=[[80,134],[128,133],[148,151]],order=[...others,me].filter(Boolean);
      order.forEach((s,i)=>at(12.2+i*.9,()=>{s.gone=0;s.x=IN.door.x+8;s.y=GY0;s.st='walk';s.spd=26;const sp=s===me?[104,149]:spots[i%3];s.tx=sp[0];s.ty=sp[1];s.onArrive=()=>{s.face=s.x<IN.tx?1:-1;s.t=99}}));
      const tb=12.2+order.length*.9;
      at(tb,()=>{const b=P('bianca');b.gone=0;b.x=IN.door.x+8;b.y=GY0+2;b.follow=me||null;b.st='walk';b.t=99;
        birds().forEach((p,i)=>{p.gone=0;p.x=IN.door.x+8;p.y=GY0-10;p.st='fly';const pr=PERCH[i%PERCH.length];p.tx=pr[0];p.ty=pr[1];p.t=99})});
      let t=tb+3.2;
      L(t,o(0),'¡{me}! ¡Qué bueno que llegaste! 🤗');t+=3;
      L(t,o(1),'¡Miren el árbol, está precioso! 🎄');at(t,()=>{lightMode=1});t+=3;
      L(t,o(2),'{me}, ¿adivinaste quién es tu amigo secreto? 👀',3.1);t+=3.2;
      L(t,me,'¡Secreto hasta el final! 🤫');t+=3;
      at(t,()=>{cap('Hay alguien más con nosotros…','');lightMode=2;const a=P('albert');shimmer(a.x,a.y-6,12);const b=P('bianca');b.follow=null;b.tx=a.x-12;b.ty=a.y;b.st='walk'});t+=1.8;
      L(t,()=>P('bianca'),'¿Guau…? 🐾',2.4);t+=2.5;
      L(t,()=>P('bianca'),'¿Albert…? ¿Eres tú?',2.8);at(t,()=>{const a=P('albert');shimmer(a.x,a.y-6,16)});t+=3;
      L(t,o(0),'¿Qué miras, Bianca?',2.6);t+=2.7;
      L(t,()=>P('bianca'),'*mueve la cola mirando a la nada*',3);
      ['charlie','ada','enzo'].forEach((id,i)=>at(t+.4+i*.6,()=>{const q=P(id);shimmer(q.x,q.y-4,12)}));t+=3.2;
      at(t,()=>{warm=1;cap('No los vemos… pero los sentimos 💛','')});
      L(t,o(1),'{me}, ¿lo sientes? Están aquí con nosotros ✨',3.3);t+=3.4;
      L(t,me,'Albert, Charlie, Ada y Enzo… siempre con nosotros 💛',3.6);at(t,()=>pets.filter(p=>p.heaven).forEach(q=>shimmer(q.x,q.y-5,8)));t+=3.7;
      L(t,o(2),'Nunca se fueron del todo ❤️');t+=3;
      L(t,()=>P('teo'),'¡Fiu fiu! 🎶',1.8);L(t+.7,()=>P('paris'),'¡Pío pío!',1.8);L(t+1.3,()=>P('ayun'),'¡Fiuuu!',1.6);t+=2.6;
      at(t,()=>{lightMode=3;cap('','')});
      L(t,o(0),'¡Ahora sí… a esperar los regalitos! 🎁',3);at(t+.2,()=>{for(const s of actors.values()){s.st='jump';s.t=1.2}gifts.forEach((g2,i)=>setTimeout(()=>g2.hop=.5,i*120))});t+=3.3;
      at(t,()=>{cap('¡Feliz Nochebuena! 🎄','Todos juntos, esperando los regalitos 🎁');S_()?.fanfare?.();warm=1});t+=4.6;
      at(t,()=>{scripted=false;lightMode=0;cine.onDone&&cine.onDone()});
    }
    // ----- guion del evento de Albert -----
    function alCine(off){
      scripted=true;script=[];scriptT=0;introT=0;alHide=false;alLift=0;
      const list=[...actors.values()].filter(a=>!a.gone).sort((a,b)=>a.x-b.x),n=list.length,b=P('bianca'),birds=pets.filter(p=>!p.heaven&&p.kind==='bird');
      const look=()=>{list.forEach(s=>{s.face=LAND.x>s.x?1:-1});if(b&&!b.gone){b.face=LAND.x>b.x?1:-1}};
      list.forEach(s=>{s.st='idle';s.t=99;s.say=null;s.chat=null});pets.forEach(p=>{p.t=99;p.st='idle';p.follow=null});
      at(0,()=>{look();if(b){b.st='idle';b.moving=false}});
      at(.6,()=>{list.forEach((s,i)=>{if(i%2===0){s.st='jump';s.t=.35}})});
      at(1.2,()=>{const s=list[Math.floor(n/2)];if(s)say(s,'¿Y eso…?',2.2)});
      at(2.2,()=>{if(b&&!b.gone)say(b,'*olfatea despacito*',2.2);const s=list[0];if(s&&n>1)say(s,'¿Una carta?',2)});
      const sp=15,spots=list.map((s,i)=>({x:LAND.x+(i-(n-1)/2)*sp,y:(i===0||i===n-1)&&n>2?134:132}));
      at(3.2,()=>{list.forEach((s,i)=>{s.st='walk';s.spd=13;s.tx=spots[i].x;s.ty=spots[i].y;s.delay=i*.25;s.onArrive=()=>{s.face=1;s.t=99}});
        if(b){b.gone=0;b.st='walk';b.follow=null;b.chase=0;b.tx=LAND.x+(n%2?8:0);b.ty=138;b.t=99}
        const pp=P('pipa');if(pp){pp.gone=0;pp.flee=0;pp.st='walk';pp.tx=LAND.x-12;pp.ty=147;pp.t=99}
        birds.forEach((p,i)=>{p.gone=0;p.st='fly';p.perch=list[(i*2+1)%Math.max(1,n)]||null;p.t=99})});
      at(9.6,()=>{list.forEach(s=>{s.st='walk';s.spd=6;s.ty=s.y+4;s.tx=s.x;s.onArrive=()=>{s.face=1;s.t=99}});if(b){b.ty=140}});
      at(11.6,()=>{list.forEach(s=>{s.crouch=1})});
      at(12.2,()=>{alLift=.01});
      at(13.4,()=>{list.forEach(s=>{s.crouch=0});alEmit({t:'zoom'})});
      at(13.6,()=>{alHide=true});
      const t0=performance.now();for(let i=0;i<off*30&&i<3000;i++)step(1/30);
    }
    function alHugStart(off){
      scripted=true;script=[];scriptT=0;alHide=true;alHug=true;lightMode=2;
      const list=[...actors.values()].filter(a=>!a.gone).sort((a,b)=>a.x-b.x),n=list.length,b=P('bianca'),birds=pets.filter(p=>!p.heaven&&p.kind==='bird');
      list.forEach(s=>{s.say=null;s.crouch=0});
      const spots=list.map((s,i)=>({x:LAND.x+(i-(n-1)/2)*9.5,y:136+(i%2)}));
      at(.4,()=>{list.forEach((s,i)=>{s.st='walk';s.spd=9;s.tx=spots[i].x;s.ty=spots[i].y;s.delay=i*.2;s.onArrive=()=>{s.face=i<(n-1)/2?1:i>(n-1)/2?-1:(i%2?-1:1);s.st='hug';s.t=999}});
        if(b){b.st='walk';b.chase=0;b.tx=LAND.x+6;b.ty=147;b.t=999}
        const pp=P('pipa');if(pp){pp.flee=0;pp.st='walk';pp.tx=LAND.x-6;pp.ty=149;pp.t=999}
        birds.forEach((p,i)=>{p.st='fly';p.perch=list[i%Math.max(1,n)]||null;p.t=999})});
      at(6,()=>{warmHold=.55});
      for(let i=0;i<off*30&&i<6000;i++)step(1/30);
    }
    // Albert y las ninfas del cielo bajan con ternura y se posan entre todos
    function alHeaven(off){
      heavenOn=true;const hp=pets.filter(p=>p.heaven),list=[...actors.values()].filter(a=>!a.gone).sort((a,b)=>a.x-b.x);
      hp.forEach((p,i)=>{p.gone=0;p.x=LAND.x+(p.kind==='dog'?-4:(i-2)*16);p.y=-14-i*10;p.cloud=null;p.perch=null;p.descend=1;p.t=999;p.face=1});
      const a=P('albert');
      at(scriptT+.2,()=>{a.st='walk';a.tx=LAND.x-15;a.ty=148;a.spd=16;a.t=999});
      hp.filter(p=>p.kind==='bird').forEach((p,i)=>at(scriptT+1.6+i*1.3,()=>{p.st='fly';p.spd=15;p.perch=list[(i+1)%Math.max(1,list.length)]||null;if(!p.perch){p.tx=LAND.x+(i-1)*14;p.ty=140}p.t=999}));
      // las ninfas de la casa se bajan al piso para dejarles espacio
      pets.filter(p=>!p.heaven&&p.kind==='bird').forEach((p,i)=>at(scriptT+1.2,()=>{p.perch=null;p.st='hop';p.tx=LAND.x-24+i*24;p.ty=150;p.t=999}));
      at(scriptT+11,()=>{hp.forEach(p=>{p.descend=0})});
      for(let i=0;i<off*30&&i<6000;i++)step(1/30);
    }
    // escena final que queda quieta en la página: todos abrazados y las mascotas del cielo paseando
    function alFinalSet(on){
      if(!on){finalOn=false;heavenOn=false;alHug=false;scripted=false;script=[];warmHold=0;pets.forEach(p=>{p.spd=0;p.descend=0});return}
      if(place!=='in')setPlace('in');finalOn=true;AL=null;alHugStart(20);heavenOn=true;
      const list=[...actors.values()].filter(a=>!a.gone);pets.filter(p=>p.heaven).forEach((p,i)=>{p.gone=0;p.descend=0;p.x=rnd(50,150);p.y=p.kind==='dog'?rnd(GY0+12,GY1):rnd(60,110);p.tx=p.x;p.ty=p.y;p.t=rnd(.5,3)});
      warmHold=.45}
    let warmHold=0;
    // ----- en vivo -----
    function clampPos(id,x,y){const it=HOME.I[id];if(!it)return{x,y};if(it.l==='orn')return HOME.clampOrn(id,x,y);
      if(it.l==='wall'){const Wl=HOME.WALL;return{x:Math.max(Wl.x0+it.w/2,Math.min(Wl.x1-it.w/2,x)),y:Math.max(Wl.y0+it.h,Math.min(Wl.y1,y))}}
      return{x:Math.max(2+it.w/2,Math.min(198-it.w/2,x)),y:Math.max(GY0-2,Math.min(GY1+4,y))}}
    function validPos(){return true}
    const others2=s=>[...actors.values()].filter(a=>a!==s&&!a.gone);
    function nearest(s,r){let b=null,bd=r;for(const a of others2(s)){const d=Math.hypot(a.x-s.x,(a.y-s.y)*1.5);if(d<bd){bd=d;b=a}}return b}
    function aimTarget(s){const o=others2(s);if(!o.length)return null;const fr=o.filter(a=>(a.x-s.x)*s.face>0);return (fr.length?fr:o).sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y))[0]}
    function doAct(s,a,toId){if(!s||s.gone)return null;
      if(a==='jump'){s.st='jump';s.t=1}
      else if(a==='wave'){s.st='wave';s.t=1.6}
      else if(a==='dance'){s.st='dance';s.t=3.2;S_()?.sparkle?.()}
      else if(a==='hug'){const t=toId?actors.get(toId):nearest(s,40);if(t&&!t.gone){s.face=t.x>s.x?1:-1;t.face=-s.face;if(!toId){s.x=t.x-s.face*9;s.y=t.y}s.st='hug';s.t=2.2;t.st='hug';t.t=2.2;return t.id}s.st='wave';s.t=1.2}
      else if(a==='snow'){const t=toId?actors.get(toId):aimTarget(s);if(t&&!t.gone){s.face=t.x>s.x?1:-1;balls.push({x0:s.x+s.face*6,y0:s.y-14,x1:t.x,y1:t.y-12,k:0,t,x:s.x,y:s.y});S_()?.click?.();return t.id}}
      return null}
    function toastIn(){}
    function step(dt){
      if(scripted){scriptT+=dt;while(script.length&&script[0].t<=scriptT)script.shift().fn()}
      dusk+=(duskTo-dusk)*Math.min(1,dt*1.1);if(warmHold>0)warm=Math.max(warm,Math.min(warmHold,warm+dt*.08));if(alLift>0&&alLift<1)alLift=Math.min(1,alLift+dt/1.1);fade+=(fadeTo-fade)*Math.min(1,dt*3.2);warm=Math.max(0,warm-dt*.3);doorGlow=Math.max(0,doorGlow-dt);
      reveal=Math.max(0,reveal-dt);winFlash=Math.max(0,winFlash-dt*2.5);fireBoost=Math.max(0,fireBoost-dt*.4);
      gifts.forEach(x=>x.hop=Math.max(0,x.hop-dt));stocks.forEach(x=>x.sw*=Math.pow(.2,dt));
      for(const f of winFlakes){f.y+=f.v*dt*(winStage>0?2.2:1);f.x+=Math.sin(T+f.v)*dt*3;if(f.y>IN.win.h){f.y=-1;f.x=Math.random()*IN.win.w}}
      for(const q of golds.slice()){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy*=.98;if(q.t<=0)golds.splice(golds.indexOf(q),1)}
      for(const q of sparks.slice()){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.t<=0)sparks.splice(sparks.indexOf(q),1)}
      if(place==='in'){if(Math.random()<dt*2.5*(1+fireBoost*3))sparks.push(spark());
        if(!scripted){shimT-=dt;if(shimT<=0){shimT=rnd(7,12);const h=pick(pets.filter(p=>p.heaven));shimmer(h.x,h.y-5,6)}
          seeT-=dt;if(seeT<=0){seeT=rnd(16,26);const b=P('bianca'),h=pick(pets.filter(p=>p.heaven));
            if(b&&!b.gone){b.follow=null;b.st='walk';b.tx=Math.max(10,Math.min(190,h.x+(h.x>100?-10:10)));b.ty=Math.max(GY0+4,Math.min(GY1,h.y));b.t=4;shimmer(h.x,h.y-5,8);
              setTimeout(()=>{say(b,pick(BIANCA_SEE),2.8);if(Math.random()<.5&&actors.size){const a=pick([...actors.values()]);setTimeout(()=>{a.face=b.x>a.x?1:-1;say(a,pick(RESP_IN),2.6)},1600)}},1200)}}}}
      T+=dt;introT=Math.max(0,introT-dt);glow+=((stage>=4?1:0)-glow)*dt*.8;
      for(const c of clouds){c.kick=Math.max(0,(c.kick||0)-dt);const v=c.vx*(1+(stage>=1?1.5:0)+(c.kick||0)*6)*(stage>=4?.35:1);c.vxNow=v*Math.sin(T*.15+c.hx);c.x+=c.vxNow*dt;c.x+=(c.hx-c.x)*dt*(stage>=4?.3:.08);c.x=Math.max(c.hx-20,Math.min(c.hx+20,c.x))}
      for(const s of actors.values()){
        s.sayT-=dt;if(s.sayT<=0)s.say=null;s.hit=Math.max(0,s.hit-dt);s.blink-=dt;if(s.blink<-3)s.blink=.15;
        if(s.st==='hug'&&Math.random()<dt*(alHug?.35:5))hearts.push({x:s.x+rnd(-4,4),y:s.y-26,t:1});
        if(!scripted&&s.ctl){
          s.mv=Math.max(0,(s.mv||0)-dt);
          if(s.ctl==='net'&&s.nx!=null){const dx=s.nx-s.x,dy=s.ny-s.y,d=Math.hypot(dx,dy);if(d>.4){const k=Math.min(1,dt*9);s.x+=dx*k;s.y+=dy*k;s.bob+=dt*14;s.mv=.12;if(Math.abs(dx)>.3)s.face=dx>0?1:-1}}
          if(s.ctl==='me'){
            if(joy.x||joy.y){s.arrive=null;s.run=0;s.x=Math.max(8,Math.min(192,s.x+joy.x*46*dt));s.y=Math.max(GY0+1,Math.min(GY1-1,s.y+joy.y*32*dt));if(joy.x)s.face=joy.x>0?1:-1;s.bob+=dt*14;s.mv=.12;if(s.st==='walk')s.st='idle'}
            else if(s.st==='walk'){const dx=s.tx-s.x,dy=s.ty-s.y,d=Math.hypot(dx,dy);if(d<1.5){s.st='idle';s.run=0;const f=s.arrive;s.arrive=null;f&&f()}else{const sp=(s.run?64:34)*dt;s.x+=dx/d*Math.min(d,sp);s.y+=dy/d*Math.min(d,sp*.7);s.face=dx>0?1:-1;s.bob+=dt*14;s.mv=.12}}
            const now=performance.now();if(onMe&&now-lastSent>110&&(s.mv>0||now-lastSent>2000)){lastSent=now;onMe(Math.round(s.x*10)/10,Math.round(s.y*10)/10,s.face)}}
          if(s.st!=='walk'&&s.st!=='idle'){s.t-=dt;if(s.st==='dance'&&Math.random()<dt*3)s.face*=-1;if(s.t<=0)s.st='idle'}
          continue}
        if(scripted){if(s.delay>0){s.delay-=dt;continue}
          if(s.st==='walk'){const dx=s.tx-s.x,dy=s.ty-s.y,d=Math.hypot(dx,dy);if(d<1.5){s.st='idle';s.t=99;const f=s.onArrive;s.onArrive=null;f&&f()}else{const sp=(s.spd||20)*dt;s.x+=dx/d*Math.min(d,sp);s.y+=dy/d*Math.min(d,sp*.8);s.face=dx>0?1:-1;s.bob+=dt*14}}
          else if(s.st==='jump'||s.st==='wave'){s.t-=dt;if(s.t<=0){s.st='idle';s.t=99}}
          continue}
        if(s.st==='walk'){const dx=s.tx-s.x,dy=s.ty-s.y,d=Math.hypot(dx,dy);if(d<1.5){if(s.chat&&actors.has(s.chat.id)){const c=s.chat;s.face=c.x>s.x?1:-1;c.face=-s.face;const lines=pick([['¡Hola!','¡Holi!'],['¿A quién te tocó?','¡Secreto!'],['¿Te reto?','¡Dale!'],['¡Linda tu ropa!','¡Gracias!']]);say(s,lines[0],2);setTimeout(()=>say(c,lines[1],2),900);c.st='idle';c.t=2.4;s.st='idle';s.t=2.4;s.chat=null}else{s.st='idle';s.t=rnd(.6,1.6)}}
          else{const sp=20*dt;s.x+=dx/d*Math.min(d,sp);s.y+=dy/d*Math.min(d,sp*.6);s.face=dx>0?1:-1;s.bob+=dt*14}}
        else{s.t-=dt;if(s.st==='throw'&&s.t<=0&&s.target&&actors.has(s.target.id)){const t=s.target;balls.push({x0:s.x+s.face*6,y0:s.y-14,x1:t.x,y1:t.y-12,k:0,t,x:s.x,y:s.y});s.st='idle';s.t=1;s.target=null}
          if(s.t<=0)decide(s)}
      }
      pets.forEach(p=>petStep(p,dt));
      if(!scripted&&(place==='out'?stage>=4:reveal>0)){talkT-=dt;if(talkT<=0){petTalk();talkT=rnd(6,10)}}
      if(!scripted)gTalkT-=dt*(AL?.15:1);if(gTalkT<=0&&actors.size){gTalkT=rnd(9,15);const gp=pick(pets.filter(p=>!p.heaven&&!p.gone)),a=pick([...actors.values()]);if(gp){say(gp,groundFor(a.name),2.6);setTimeout(()=>{if(actors.has(a.id)){a.face=gp.x>a.x?1:-1;say(a,pick(REPLY),2)}},1300)}}
      for(const b of balls.slice()){b.k+=dt*1.4;b.x=b.x0+(b.x1-b.x0)*b.k;b.y=b.y0+(b.y1-b.y0)*b.k-Math.sin(Math.PI*b.k)*14;
        if(b.k>=1){balls.splice(balls.indexOf(b),1);for(let i=0;i<8;i++)puffs.push({x:b.x,y:b.y,vx:rnd(-20,20),vy:rnd(-24,4),t:.5});if(actors.has(b.t.id)){b.t.hit=.4;say(b.t,pick(['¡Ay!','¡Oye!','¡Me pegaste!','¡Toma!','¡Brrr! 🥶']),1.2);b.onHit&&b.onHit()}}}
      for(const h of hearts.slice()){h.t-=dt;h.y-=dt*10;if(h.t<=0)hearts.splice(hearts.indexOf(h),1)}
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
    function drawInBack(){
      const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
      g.drawImage(BGIN(),0,0);
      const w=IN.win;g.save();g.beginPath();g.rect(w.x,w.y,w.w,w.h);g.clip();
      const gr=g.createLinearGradient(0,w.y,0,w.y+w.h);gr.addColorStop(0,'#0e1838');gr.addColorStop(1,'#2c4272');g.fillStyle=gr;g.fillRect(w.x,w.y,w.w,w.h);
      const ws=(winStage>0&&performance.now()-winTap<2600)?winStage:0;
      if(reveal>0){g.fillStyle=`rgba(255,226,150,${Math.min(.5,reveal*.08)})`;g.fillRect(w.x,w.y,w.w,w.h)}
      if(ws>0){g.fillStyle=`rgba(255,226,150,${.08*ws+.05*Math.sin(T*6)})`;g.fillRect(w.x,w.y,w.w,w.h)}
      for(let i=0;i<9;i++){g.fillStyle=(Math.floor(T*1.5+i)%4)?'#ffffff':'#ffe9a0';g.fillRect(w.x+2+(i*11)%(w.w-4),w.y+2+(i*7)%18,1,1)}
      g.fillStyle='#fff7d6';g.beginPath();g.arc(w.x+w.w-8,w.y+9,4,0,7);g.fill();g.fillStyle='#16224a';g.beginPath();g.arc(w.x+w.w-6.5,w.y+8,3.4,0,7);g.fill();
      g.fillStyle='#dfe8f4';g.beginPath();g.moveTo(w.x,w.y+w.h);g.lineTo(w.x,w.y+34);g.lineTo(w.x+12,w.y+30);g.lineTo(w.x+24,w.y+35);g.lineTo(w.x+w.w,w.y+31);g.lineTo(w.x+w.w,w.y+w.h);g.fill();
      [[w.x+6,w.y+33],[w.x+21,w.y+35],[w.x+29,w.y+32]].forEach(([x,y])=>{g.fillStyle='#1d3a2c';g.beginPath();g.moveTo(x,y-8);g.lineTo(x-4,y);g.lineTo(x+4,y);g.fill();R(x-3,y-2,6,1,'#ffffff')});
      R(w.x+12,w.y+37,7,4,'#4a3020');R(w.x+14,w.y+38,2,2,(Math.floor(T)%3)?'#ffd870':'#ffe9a0');
      winFlakes.forEach((f,i)=>{g.fillStyle=ws>=2&&i%2===0?'#ffd860':'#ffffff';g.fillRect(Math.round(w.x+f.x),Math.round(w.y+f.y),1,1)});
      if(winFlash>0){g.fillStyle=`rgba(255,255,255,${winFlash*.6})`;g.fillRect(w.x,w.y,w.w,w.h)}
      g.restore();
      if(ws>0||reveal>0){const k=reveal>0?4:ws,a=(.1+.06*k)*(1+.25*Math.sin(T*5));
        for(let i=1;i<=k;i++){g.strokeStyle=`rgba(255,214,110,${a/i})`;g.lineWidth=1;g.strokeRect(w.x-2-i*1.5,w.y-2-i*1.5,w.w+4+i*3,w.h+4+i*3)}
        if(k>=3){g.fillStyle=`rgba(255,226,150,${.12+.05*Math.sin(T*4)})`;g.beginPath();g.moveTo(w.x+4,w.y+w.h);g.lineTo(w.x+w.w-4,w.y+w.h);g.lineTo(w.x+w.w+34,H-6);g.lineTo(w.x+10,H-6);g.fill()}}
      R(w.x+w.w/2-1,w.y,2,w.h,'#f0e6d4');R(w.x,w.y+w.h/2-1,w.w,2,'#f0e6d4');
      g.fillStyle='rgba(255,255,255,.5)';[[w.x,w.y,1,1],[w.x+w.w,w.y,-1,1],[w.x,w.y+w.h,1,-1],[w.x+w.w,w.y+w.h,-1,-1]].forEach(([x,y,sx,sy])=>{g.beginPath();g.moveTo(x,y);g.lineTo(x+5*sx,y);g.lineTo(x,y+5*sy);g.fill()});
      // guirnalda del techo con luces
      for(let x=0;x<W;x+=2){const y=8+Math.round(Math.abs(Math.sin(x/16))*4);R(x,y,2,2,(x>>1)%2?'#2f6a4c':'#3d8a54')}
      for(let x=4;x<W;x+=10){const y=10+Math.round(Math.abs(Math.sin(x/16))*4);R(x,y,2,2,(Math.floor(T*2.5+x/10)%3)?LC[(x/10|0)%5]:'#fff8d0')}
      // luces del árbol (tocar el árbol cambia el modo)
      TREEL.forEach(([x,y],i)=>{let col;
        if(lightMode===0)col=(Math.floor(T*2+i*1.3)%3)?LC[i%5]:'#ffffff';
        else if(lightMode===1)col=((Math.floor(T*8)+i)%7<2)?'#fff4b0':LC[i%5];
        else if(lightMode===2)col=Math.sin(T*4+i)>0?'#ffd23a':'#ffefb0';
        else col=`hsl(${(T*140+i*25)%360},90%,62%)`;
        g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),2,2)});
      const sx=IN.tx,sy=3,alAway=AL&&(AL.star||(AL.drag&&AL.drag.obj==='star')||(AL.net&&AL.net.obj==='star'));if(!alAway){const glowB=AL&&alAge('gift')>=ALT.GIFT?.18*Math.sin(T*4)+.12:0;g.fillStyle=`rgba(255,220,90,${.22+glowB+.14*Math.sin(T*3)})`;g.beginPath();g.arc(sx+.5,sy+2,7,0,7);g.fill();R(sx-2,sy,5,5,'#ffd23a');R(sx,sy-3,1,11,'#ffd23a');R(sx-4,sy+2,9,1,'#ffd23a');if(Math.floor(T*4)%4===0)R(sx,sy+1,1,2,'#ffffff')}
      // fuego
      const o=IN.open,b=o.y+o.h-5,boost=1+fireBoost*1.6;
      g.fillStyle=`rgba(255,140,50,${.16+.06*Math.sin(T*9)})`;g.fillRect(o.x,o.y,o.w,o.h);
      for(let i=0;i<7;i++){const fx=o.x+3+i*4,h=(5+Math.sin(T*9+i*1.7)*2.2+(i%2?2:0))*boost;
        const fl=(col,hh,ww)=>{g.fillStyle=col;g.beginPath();g.moveTo(fx-ww,b);g.lineTo(fx+ww,b);g.lineTo(fx+Math.sin(T*7+i),b-hh);g.fill()};
        fl('#ff5a1a',h+3,3);fl('#ff9a1a',h+1,2.2);fl('#ffe05a',h*.55,1.2)}
      const gl=g.createRadialGradient(o.x+o.w/2,124,4,o.x+o.w/2,124,48);gl.addColorStop(0,`rgba(255,160,70,${.22+.05*Math.sin(T*8)+fireBoost*.1})`);gl.addColorStop(1,'rgba(255,160,70,0)');g.fillStyle=gl;g.fillRect(o.x-44,100,o.w+88,64);
      [[IN.fire.x+2,IN.mantelY-7],[IN.fire.x+IN.fire.w-4,IN.mantelY-7]].forEach(([x,y],i)=>{R(x,y,2,6,'#f4ead8');R(x,y+5,2,1,'#c8a050');const fh=Math.sin(T*11+i*3)>0?3:2;R(x,y-fh,2,fh,'#ffb030');R(x,y-fh+1,1,1,'#fff2a0')});
      if(AL){const st4=stocks[3];if(alAge('star')>=ALT.STAR&&!AL.peek&&Math.random()<.004)st4.sw=Math.max(st4.sw,.5)}
      stocks.forEach((st,si)=>{g.save();g.translate(st.x+2,IN.mantelY+4);g.rotate(Math.sin(T*7)*st.sw*.45);
        if(si===3&&AL&&AL.peek&&!AL.pull&&!(AL.drag&&AL.drag.obj==='letter')&&!(AL.net&&AL.net.obj==='letter')){const k=Math.min(1,alAge('peek')/ALT.PEEK),up=Math.round(k*4);g.fillStyle='#fbf1dc';g.fillRect(-1.5,-up,5,up+2);g.fillStyle='#d8c098';g.fillRect(-1.5,-up,5,1);g.fillStyle='#c23a4a';g.fillRect(0,-up+1,2,1);if(k>=1&&Math.random()<.04)golds.push({x:st.x+3,y:IN.mantelY+2,vx:rnd(-3,3),vy:rnd(-8,-3),t:.8,max:.8})}
        R(-2,0,5,2,'#ffffff');R(-2,2,5,8,st.c);R(-2,8,8,3,st.c);R(3,9,3,2,'#ffffff');g.restore()});
      const pinkG=gifts[5];
      gifts.forEach(x=>{if(x===pinkG&&AL&&AL.gift){const k=Math.min(1,alAge('gift')/ALT.GIFT),y=x.y-x.h,m=Math.floor(x.w/2);
          R(x.x,y,x.w,x.h,x.c);R(x.x+m,y,1,x.h,x.r);R(x.x,y,x.w,1,'#b85a88');R(x.x+1,y,x.w-2,1,'#5a2a44');R(x.x,y+x.h-1,x.w,1,'rgba(0,0,0,.18)');
          const lk=Math.min(1,k/.55),lx=x.x+lk*9,ly=y-2-Math.sin(lk*Math.PI)*5+lk*4,lr=lk*.9;g.save();g.translate(lx+5,ly+1);g.rotate(lr);R(-5,-1,10,2,x.c);R(-1,-1,1,2,x.r);R(-3,-3,2,2,x.r);R(0,-3,2,2,x.r);g.restore();
          if(k<.7){g.fillStyle=`rgba(255,236,170,${(1-k/.7)*.5})`;g.beginPath();g.moveTo(x.x+1,y);g.lineTo(x.x+x.w-1,y);g.lineTo(x.x+x.w+4,y-18);g.lineTo(x.x-4,y-18);g.fill()}
          return}
        const j=x.hop>0?Math.round(Math.sin(x.hop/.5*Math.PI)*3):0,y=x.y-x.h-j,m=Math.floor(x.w/2);R(x.x,y,x.w,x.h,x.c);R(x.x+m,y,1,x.h,x.r);R(x.x,y+Math.floor(x.h/2),x.w,1,x.r);R(x.x+m-2,y-2,2,2,x.r);R(x.x+m+1,y-2,2,2,x.r);R(x.x,y+x.h-1,x.w,1,'rgba(0,0,0,.18)')});
    }
    function drawHomeBack(){
      const b=BGH();if(b)g.drawImage(b,0,0);
      g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<26;i++){const x=100+((i*37+T*6*(1+i%3))%100),y=((i*53)+T*14*(1+i%2))%112;g.fillRect(Math.round(x),Math.round(y),1,1)}
      if(window.HOME)homeItems.filter(it=>HOME.I[it.item]&&HOME.I[it.item].l==='wall').forEach(it=>HOME.draw(g,it.item,it.x,it.y,T,it.flip));
      if(window.HOME){const TR=HOME.TREE;for(let i=0;i<10;i++){const k=(i*0.37+T*.25)%1,y=TR.top+12+((i*29)%90);const hw=2+(y-TR.top)/(TR.base-TR.top)*28-3;const x=TR.x+Math.sin(i*7.3)*hw;if(Math.sin(T*3+i*2)>.6){g.fillStyle='#fff8d0';g.fillRect(Math.round(x),Math.round(y),1,1)}}
        homeItems.filter(it=>HOME.I[it.item]&&HOME.I[it.item].l==='orn').forEach(it=>HOME.draw(g,it.item,it.x,it.y,T,it.flip));
        homeItems.filter(it=>HOME.I[it.item]&&HOME.I[it.item].flat).forEach(it=>HOME.draw(g,it.item,it.x,it.y,T,it.flip))}
    }
    function draw(){
      g.setTransform(S,0,0,S,0,0);g.imageSmoothingEnabled=false;
      if(place==='home')drawHomeBack();else if(place==='in')drawInBack();else{g.drawImage(BG(),0,0);
      // luz del cielo
      if(glow>.02){const gr=g.createLinearGradient(0,0,0,60);gr.addColorStop(0,`rgba(255,236,170,${.55*glow})`);gr.addColorStop(1,'rgba(255,236,170,0)');g.fillStyle=gr;g.fillRect(0,0,W,60);
        g.fillStyle=`rgba(255,244,200,${.12*glow})`;for(let i=0;i<4;i++){const x=30+i*48+Math.sin(T*.4+i)*4;g.beginPath();g.moveTo(x-4,0);g.lineTo(x+4,0);g.lineTo(x+16,60);g.lineTo(x-8,60);g.fill()}}
      // nubes (atrás) y cielo
      clouds.forEach(c=>cloudShape(c,stage>=4?.6+.3*glow:.55));
      if(stage>=4)for(const p of pets.filter(p=>p.heaven&&!p.gone))drawPet(p);
      clouds.forEach(c=>{if(weather===1){g.fillStyle='rgba(120,140,170,.25)';g.fillRect(Math.round(c.x-c.w/2+3),Math.round(c.y),Math.round(c.w-6),6)}});
      // luces
      LIGHTS.forEach(([x,y],i)=>{g.fillStyle=(Math.floor(T*2+i)%3)?LC[i%5]:'#ffffff';g.fillRect(Math.round(x),Math.round(y),2,2)});
      g.fillStyle='#3a2a2a';STRING.forEach(([x,y],i)=>{if(i)g.fillRect(Math.round(x),Math.round(y),1,1)});
      STRING.forEach(([x,y],i)=>{g.fillStyle=(Math.floor(T*3+i)%2)?LC[i%5]:'#fff8d0';g.fillRect(Math.round(x),Math.round(y)+1,2,2)});
      const sp=Math.floor(T*4)%4,sy=13+OY;g.fillStyle='#ffd23a';g.fillRect(98,sy,4,4);g.fillRect(99,sy-2,2,8);g.fillRect(96,sy+1,8,2);if(sp===0){g.fillStyle='#fff';g.fillRect(99,sy+1,2,2)}
      for(let i=0;i<3;i++){const k=(T*.4+i/3)%1;g.fillStyle=`rgba(255,255,255,${.7*(1-k)})`;g.fillRect(Math.round(38+Math.sin(k*6)*2),Math.round(34+OY-k*18),3,3);g.fillRect(Math.round(186+Math.sin(k*6+1)*2),Math.round(34+OY-k*18),3,3)}
      if(dusk>.01){g.fillStyle=`rgba(16,20,56,${dusk*.48})`;g.fillRect(0,0,W,H);
        [[12,98],[36,98],[160,98],[184,98]].forEach(([x,y])=>{g.fillStyle=`rgba(255,214,110,${dusk*.35})`;g.fillRect(x-2,y-2,10,10);g.fillStyle=`rgba(255,226,140,${.5+dusk*.5})`;g.fillRect(x,y,6,6)});
        g.fillStyle=`rgba(255,220,130,${Math.min(1,dusk)*.9})`;g.fillRect(24,105,6,11);if(doorGlow>0){g.fillStyle=`rgba(255,236,170,${.25+.15*Math.sin(T*6)})`;g.fillRect(18,100,18,20)}}
      }
      // personajes y mascotas de la tierra por profundidad
      const ground=[...actors.values()].filter(s=>!s.gone).map(s=>({s,y:s.y,a:1})).concat(place==='home'&&window.HOME?homeItems.filter(it=>HOME.I[it.item]&&HOME.I[it.item].l==='floor'&&!HOME.I[it.item].flat).map(it=>({s:it,y:it.y,it:1})):[]).concat(pets.filter(p=>visP(p)&&(!p.heaven||place==='in')).map(p=>({s:p,y:p.perch?p.perch.y+.1:p.y,p:1}))).sort((a,b)=>a.y-b.y);
      for(const e of ground){if(e.it){HOME.draw(g,e.s.item,e.s.x,e.s.y,T,e.s.flip);continue}if(e.p){if(e.s.heaven)g.globalAlpha=.5+.2*Math.sin(T*3);drawPet(e.s);g.globalAlpha=1;continue}const s=e.s;
        const jy=s.st==='jump'?Math.abs(Math.sin(s.t*Math.PI*2.5))*6:s.st==='dance'?Math.abs(Math.sin(T*9))*2:0,by=(s.st==='walk'||s.mv>0)?Math.abs(Math.sin(s.bob)):0,hx=s.hit>0?Math.sin(s.hit*60):s.st==='dance'?Math.sin(T*10)*1.2:0;
        g.fillStyle='rgba(60,80,110,.18)';g.fillRect(Math.round(s.x-6),Math.round(s.y-1),12,2);
        const img=s.hit>0||s.st==='jump'?s.imgO:s.blink>0?s.imgB:s.img,X=Math.round(s.x-8+hx),Y=Math.round(s.y-24-jy-by+(s.crouch?2:0));s.drawY=Y;
        g.save();if(s.face<0){g.translate(X+16,Y);g.scale(-1,1);g.drawImage(img,0,0)}else g.drawImage(img,X,Y);g.restore();
        if(s.st==='hug'&&alHug){g.fillStyle=CHAR.SKINS[s.look.skin]||'#f0c090';g.fillRect(X+(s.face>0?13:0),Y+13,3,2);g.fillRect(X+(s.face>0?0:13),Y+14,3,2)}
        if(s.st==='wave'){const up=Math.floor(s.t*8)%2;g.fillStyle=CHAR.SKINS[s.look.skin]||'#f0c090';g.fillRect(X+(s.face>0?14:0),Y+(up?12:14),2,3)}
        if(s.me){g.fillStyle='#2c6e3a';g.fillRect(X+3,Y-9,10,6);g.fillRect(X+7,Y-3,2,2)}
        else if(s.online){g.fillStyle='#ffffff';g.fillRect(X+12,Y-1,4,4);g.fillStyle=(Math.floor(T*2)%2)?'#30c050':'#50e070';g.fillRect(X+13,Y,2,2)}
      }
      alFront();
      balls.forEach(b=>{g.fillStyle='#fff';g.fillRect(Math.round(b.x)-1,Math.round(b.y)-1,3,3)});
      g.fillStyle='rgba(120,160,220,.7)';drops.forEach(d=>g.fillRect(Math.round(d.x),Math.round(d.y),1,3));
      hearts.forEach(h=>{g.globalAlpha=Math.max(0,h.t);g.fillStyle='#f05a7a';const x=Math.round(h.x),y=Math.round(h.y);g.fillRect(x-1,y,1,1);g.fillRect(x+1,y,1,1);g.fillRect(x-1,y+1,3,1);g.fillRect(x,y+2,1,1);g.globalAlpha=1});
      if(placing&&window.HOME){if(!ghost){const it0=HOME.I[placing.id];ghost=clampPos(placing.id,it0.l==='wall'?48:150,it0.l==='wall'?60:140)}const ok=true;HOME.draw(g,placing.id,ghost.x,ghost.y,T,false,.45+.2*Math.sin(T*6));const it=HOME.I[placing.id];g.strokeStyle=ok?'#30c050':'#e04848';g.lineWidth=1;g.strokeRect(Math.round(ghost.x-it.w/2)-1.5,Math.round(ghost.y-it.h)-1.5,it.w+3,it.h+3)}
      puffs.forEach(p=>{g.fillStyle=p.blue?'rgba(140,180,230,.8)':'#fff';g.fillRect(Math.round(p.x),Math.round(p.y),1,1)});
      if(place==='out'){g.fillStyle='rgba(255,255,255,.85)';flakes.forEach(f=>g.fillRect(Math.round(f.x),Math.round(f.y),f.s,f.s))}
      sparks.forEach(q=>{g.fillStyle=q.t>.4?'#ffd23a':'#ff7a2a';g.fillRect(Math.round(q.x),Math.round(q.y),1,1)});
      golds.forEach(q=>{g.globalAlpha=Math.min(1,q.t/q.max*1.6);g.fillStyle='#ffe48a';if(q.h){g.fillStyle='#ffc0d0';g.fillRect(Math.round(q.x)-1,Math.round(q.y),1,1);g.fillRect(Math.round(q.x)+1,Math.round(q.y),1,1);g.fillRect(Math.round(q.x)-1,Math.round(q.y)+1,3,1);g.fillRect(Math.round(q.x),Math.round(q.y)+2,1,1)}else g.fillRect(Math.round(q.x),Math.round(q.y),1+(q.t>1?1:0),1+(q.t>1?1:0));g.globalAlpha=1});
      if(place==='in'){g.fillStyle='rgba(255,190,110,.05)';g.fillRect(0,0,W,H)}
      if(warm>0){g.fillStyle=`rgba(255,214,120,${warm*.22})`;g.fillRect(0,0,W,H)}
      if(fade>.01){g.fillStyle=`rgba(8,6,14,${Math.min(1,fade)})`;g.fillRect(0,0,W,H)}
      // texto en alta resolución
      g.setTransform(1,0,0,1,0,0);
      const font=(px)=>g.font=`800 ${Math.round(px*S)}px Nunito, sans-serif`;
      if(fade>.6)return;
      for(const e of ground){const s=e.s;if(e.p)continue;if(s.me){font(3.6);g.fillStyle='#fff';g.textAlign='center';g.fillText('Tú',s.x*S,(s.drawY-4.6)*S)}}
      const bubbles=[];
      for(const s of actors.values()){if(s.gone)continue;let txt=alHug?null:s.say;if(s.me&&introT>0)txt='¡Este es tu personaje! Tócame';if(txt)bubbles.push([s.x,(s.drawY??s.y-24)-(s.me?11:3),txt,'#fff'])}
      pets.forEach(p=>{if(p.say&&visP(p))bubbles.push([p.x,p.y-(p.kind==='dog'?15:8),p.say,p.heaven?'#fff6d8':'#fff'])});
      if(place==='out'&&stage>0&&stage<4&&!found){const hint=['','☁️','🌧️','❄️'][stage];bubbles.push([clouds[1].x,clouds[1].y-6,hint,'rgba(255,255,255,.7)'])}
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
      if(p.kind==='hamster'){const fr=p.moving?1+Math.floor(p.ph*(p.flee>0?22:12))%2:0,ey=p.st==='eat'&&!p.moving?Math.round(Math.abs(Math.sin(p.ph*8))*.5):0;g.fillStyle='rgba(60,80,110,.18)';g.fillRect(Math.round(p.x-4),Math.round(p.y-1),9,1);
        g.save();g.translate(Math.round(p.x*2)/2,Math.round((p.y-ey)*2)/2);g.scale(p.face<0?-.5:.5,.5);g.drawImage(pipaImg(fr),-11,-15);g.restore();
        if(p.flee>0&&Math.random()<.3){g.fillStyle='rgba(255,255,255,.7)';g.fillRect(Math.round(p.x-(p.face>0?7:-5)),Math.round(p.y-3),2,1)}return}
      if(p.kind==='dog'){if(!p.heaven){g.fillStyle='rgba(60,80,110,.18)';g.fillRect(Math.round(p.x-6),Math.round(p.y-1),12,1)}dog(g,p.id,p.x,p.y-jy,p.face,p.ph,p.moving,p.heaven,p.jumpT>0?Math.sin(p.jumpT/.5*Math.PI)*4:0)}
      else{const fr=p.flying?Math.floor(p.ph*14)%4:1,img=birdImg(p.id,fr,p.face<0?1:0);if(!p.heaven&&!p.perch){g.fillStyle='rgba(60,80,110,.15)';g.fillRect(Math.round(p.x-2),Math.round(p.y-1),4,1)}
        g.save();g.translate(Math.round(p.x*2)/2,Math.round((p.y-jy)*2)/2);g.scale(.5,.5);g.drawImage(img,-7,-12);g.restore();
        if(p.heaven){g.strokeStyle='#f8d040';g.lineWidth=.5;g.beginPath();g.ellipse(p.x+(p.face>0?1:-1),p.y-7.5,2,.6,0,0,7);g.stroke()}}
    }
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function loop(t){if(!alive)return;const dt=Math.min(.05,(t-last)/1000);last=t;if(vis&&!document.hidden){if(!still)step(dt);draw()}raf=requestAnimationFrame(loop)}
    raf=requestAnimationFrame(loop);
    const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(cv);
    cv.addEventListener('pointermove',e=>{if(!placing)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;const it=HOME.I[placing.id];ghost=clampPos(placing.id,Math.round(x/2)*2,Math.round(y/2)*2+it.h/2)});
    // un toque cuenta solo si el dedo casi no se movió (así deslizar no mueve al personaje)
    let down=null;
    const toScene=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}};
    cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()};
      if(AL&&place==='in'&&!scripted){const q=toScene(e);
        if(alCan('star')&&Math.hypot(q.x-AL0.x,(q.y-AL0.y-2)*1.1)<11){AL.drag={obj:'star',x:q.x,y:q.y,x0:q.x,y0:q.y};alEmit({t:'grab',obj:'star'});try{cv.setPointerCapture(e.pointerId)}catch(_){}S_()?.sparkle?.();down=null;return}
        const tp=stkTop();if(alCan('letter')&&q.x>tp.x-7&&q.x<tp.x+9&&q.y>tp.y-12&&q.y<tp.y+14){AL.drag={obj:'letter',x:tp.x+.5,y:tp.y-3,x0:q.x,y0:q.y,dx:tp.x+.5-q.x,dy:tp.y-3-q.y};alEmit({t:'grab',obj:'letter'});try{cv.setPointerCapture(e.pointerId)}catch(_){}down=null;return}}});
    cv.addEventListener('pointermove',e=>{if(!AL||!AL.drag)return;const q=toScene(e),d=AL.drag;d.x=Math.max(4,Math.min(W-4,q.x+(d.dx||0)));d.y=Math.max(2,Math.min(H-4,q.y+(d.dy||0)));const now=performance.now();if(now-alSent>70){alSent=now;alEmit({t:'drag',obj:d.obj,x:Math.round(d.x*10)/10,y:Math.round(d.y*10)/10})}});
    const alUp=e=>{if(!AL||!AL.drag)return false;const d=AL.drag;AL.drag=null;const tp=stkTop();
      if(d.obj==='star'){const moved=Math.hypot(d.x-d.x0,d.y-d.y0),x=moved<4?AL0.x-3:d.x,y=moved<4?AL0.y+7:d.y;alEmit({t:'release',obj:'star',x,y});return true}
      if(d.obj==='letter'){const out=tp.y-d.y>10||Math.hypot(d.x-tp.x,d.y-tp.y)>14;if(out)alEmit({t:'release',obj:'letter',x:d.x,y:d.y});else alEmit({t:'drop',obj:'letter'});return true}
      return false};
    cv.addEventListener('pointercancel',e=>{if(AL&&AL.drag){const o=AL.drag.obj;AL.drag=null;alEmit({t:'drop',obj:o})}});
    cv.addEventListener('pointerup',e=>{
      if(alUp(e))return;
      if(!down)return;const moved=Math.hypot(e.clientX-down.x,e.clientY-down.y);down=null;if(moved>12)return;
      const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;
      // mascotas
      if(scripted)return;
      // los objetos del acertijo tienen prioridad sobre las mascotas que pasen por encima
      if(place==='in'&&AL){
        const pg=gifts[5];if(x>pg.x-3&&x<pg.x+pg.w+3&&y>pg.y-pg.h-6&&y<pg.y+3){if(alCan('gift'))alEmit({t:'tap',obj:'gift'});else pg.hop=.3;return}
        const tp=stkTop();if(x>tp.x-6&&x<tp.x+8&&y>tp.y-4&&y<tp.y+14){if(alCan('stock'))alEmit({t:'tap',obj:'stock'});else stocks[3].sw=.4;return}
        if(Math.abs(x-AL0.x)<10&&y<16)return}
      if(placing){const sx=Math.round(x/2)*2,sy=Math.round(y/2)*2+HOME.I[placing.id].h/2;
        const pl=placing;placing=null;ghost=null;pl.cb(sx,sy);return}
      if(place==='home'&&window.HOME){const it=[...homeItems].reverse().find(q=>{const d=HOME.I[q.item];return d&&x>q.x-d.w/2-1&&x<q.x+d.w/2+1&&y>q.y-d.h-2&&y<q.y+2});
        const a0=[...actors.values()].find(s=>!s.gone&&Math.abs(s.x-x)<8&&y>s.y-26&&y<s.y+2);
        if(it&&!a0){onItemTap&&onItemTap(it);return}}
      const pp=pets.filter(visP).find(p=>{const h=p.kind==='dog'?14:9,w=p.kind==='dog'?9:6;return Math.abs(x-p.x)<w&&y>p.y-h&&y<p.y+3});
      if(pp){onPet&&onPet(pp.id);pp.hop=.4;if(pp.kind==='bird'){pp.st='fly';pp.perch=null;pp.tx=Math.max(10,Math.min(190,pp.x+rnd(-25,25)));pp.ty=pp.heaven?pp.y-4:Math.max(GY0+4,pp.y-rnd(0,8));pp.t=1.5}
        const meA=actors.get(meId);
        if(pp.heaven){say(pp,meA?loveFor(meA.id,meA.name):'¡Hola desde las nubes!',3.4);if(meA){meA.st='jump';meA.t=.8;setTimeout(()=>say(meA,pick(REPLY.concat(['¡Hola, '+pp.name+'!','¡Te quiero, '+pp.name+'!'])),2.2),1200)}}
        else{say(pp,meA?groundFor(meA.name):pick(['¡Guau!','¡Pío!']),2.4);if(meA)setTimeout(()=>say(meA,pick(REPLY),2),1100);
          if(stage>=4){const t=PETTALK.find(l=>l[1]===pp.id);if(t){setTimeout(()=>say(P(t[0]),t[2],3),900)}}}
        S_()?.click?.();return}
      // nubes
      if(place==='out'&&clouds.some(c=>Math.abs(x-c.x)<c.w/2+4&&y>c.y-14&&y<c.y+10)){tapClouds();return}
      const hit=[...actors.values()].sort((a,b)=>b.y-a.y).find(s=>x>s.x-8&&x<s.x+8&&y>s.y-26&&y<s.y+2);
      if(hit){introT=0;hit.st='jump';hit.t=.8;onTap&&onTap(hit.id);return}
      if(place==='in'){
        const w=IN.win;if(x>w.x-3&&x<w.x+w.w+3&&y>w.y-3&&y<w.y+w.h+3){tapWindow();return}
        const gi=gifts.find(q=>x>q.x-1&&x<q.x+q.w+1&&y>q.y-q.h-4&&y<q.y+1);if(gi){gi.hop=.5;S_()?.click?.();const a=actors.get(meId);if(a)say(a,pick(['🎁 ¡Todavía no se abre!','¿Será para mí? 👀','¡Suena algo adentro!','¡Qué misterio! 🤫','¡Pesa harto! 😮']),2);return}
        const o=IN.open;if(x>o.x-2&&x<o.x+o.w+2&&y>o.y-4&&y<o.y+o.h+2){fireBoost=1;S_()?.sparkle?.();for(let i=0;i<14;i++)sparks.push(spark());return}
        const sk=stocks.find(q=>x>q.x-3&&x<q.x+8&&y>IN.mantelY+2&&y<IN.mantelY+16);if(sk){sk.sw=1;S_()?.click?.();return}
        if(Math.abs(x-IN.tx)<30&&y>2&&y<106){lightMode=(lightMode+1)%4;S_()?.sparkle?.();shimmer(IN.tx,30,5);return}
      }
      const me=actors.get(meId);if(me&&y>GY0-6){me.ctl='me';introT=0;me.st='walk';me.tx=Math.max(10,Math.min(190,x));me.ty=Math.max(GY0+2,Math.min(GY1-2,y));me.chat=null}
    });
    if(place==='in')setPlace('in');
    if(cine)buildCine();
    return{
      walkMe:(x,y,cb)=>{const m=actors.get(meId);if(!m||m.gone){cb&&cb();return}m.ctl='me';introT=0;m.st='walk';m.tx=x;m.ty=y;m.run=1;m.chat=null;m.target=null;m.arrive=cb||null},
      placeMe:(x,y,tx,ty)=>{const m=actors.get(meId);if(!m)return;m.ctl='me';m.gone=0;m.x=x;m.y=y;m.arrive=null;m.run=0;if(tx!=null){m.st='walk';m.tx=tx;m.ty=ty}else m.st='idle'},
      joy:(x,y)=>{if(finalOn)return;joy.x=x;joy.y=y;if(x||y){const m=actors.get(meId);if(m){m.ctl='me';introT=0}}},
      act:(a,to)=>{if(finalOn)return;const m=actors.get(meId);if(m){m.ctl='me';introT=0}return doAct(m,a,to)},
      netPos:(id,x,y,f,here)=>{if(finalOn)return;const s=actors.get(id);if(!s||id===meId)return;s.online=true;if(!here){s.gone=1;return}if(s.gone||s.ctl!=='net'){s.x=x;s.y=y}s.gone=0;s.ctl='net';s.nx=x;s.ny=y;if(f)s.face=f},
      netOff:id=>{const s=actors.get(id);if(!s||id===meId)return;s.online=false;s.ctl=null;s.nx=null;s.gone=0;s.st='idle';s.t=1},
      netAct:(id,a,to)=>{if(finalOn)return;return doAct(actors.get(id),a,to)},
      petPoke:id=>{const p=P(id);if(!p||!visP(p))return;p.hop=.4;if(p.kind==='bird'){p.st='fly';p.perch=null;p.tx=Math.max(10,Math.min(190,p.x+rnd(-25,25)));p.ty=Math.max(GY0+4,p.y-rnd(0,8));p.t=1.5}else{p.st='jump';p.t=.5}say(p,p.kind==='dog'?pick(['¡Guau!','¡Guau guau!','*mueve la cola*']):pick(['¡Fiu fiu!','¡Pío!']),1.4)},
      setHome:list=>{homeItems=(list||[]).slice().sort((a,b)=>a.y-b.y)},
      startPlacing:(id,cb)=>{placing={id,cb:(x,y)=>{const q=clampPos(id,x,y);cb(q.x,q.y)}};ghost=null},
      cancelPlacing:()=>{placing=null;ghost=null},
      get placing(){return!!placing},
      get eggStage(){return stage},get place(){return place},setPlace:pl=>{if(pl!==place)setPlace(pl)},resetEgg:()=>{stage=0;weather=0;found=false;lastTap=0;winStage=0;reveal=0;pets.filter(p=>p.heaven).forEach(p=>p.say=null)},sync,say:(id,txt)=>{const s=actors.get(id);if(s)say(s,txt,3)},alSet:st=>{AL=st?Object.assign(AL&&AL.drag?{drag:AL.drag}:{},st):null},alCine:off=>alCine(off||0),alHug:off=>alHugStart(off||0),alHeaven:off=>alHeaven(off||0),alFinal:on=>alFinalSet(on),get finalOn(){return finalOn},alLift:k=>{alLift=k},
      alScreen:(x,y)=>{const r=cv.getBoundingClientRect();return{x:r.left+(x??LAND.x)/W*r.width,y:r.top+(y??LAND.y)/H*r.height,s:r.width/W}},get alHugging(){return alHug},
      pause:p=>{vis=!p},destroy:()=>{alive=false;cancelAnimationFrame(raf);ro.disconnect();io.disconnect()}};
  }
  return{create};
})();
