// Villancicos clásicos (melodías tradicionales de dominio público) en chiptune.
// Lista aleatoria: cada canción suena completa varias veces (~1½ min, cambiando timbre)
// y luego pasa a otra distinta. Lo usan la plataforma y todos los juegos.
(function(){
  const NN={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  const midi=n=>{const m=n.match(/^([A-G])(#|b)?(\d)$/);return 12*(+m[3]+1)+NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)};
  const hz=m=>440*Math.pow(2,(m-69)/12);
  // m = tiempos por compás, bpm = velocidad del tiempo, key = tónica (0=Do), mode M/m
  const SONGS={
    // Para el evento de Nochebuena: versiones lentas y suaves (sin onda cuadrada). No entran en la lista aleatoria.
    greensleeves:{t:'Greensleeves (What Child Is This)',key:9,mode:'m',m:3,bpm:76,soft:1,only:1,n:`
      A4:1 | C5:2 D5:1 | E5:1.5 F5:.5 E5:1 | D5:2 B4:1 | G4:1.5 A4:.5 B4:1 | C5:2 A4:1 | A4:1.5 G#4:.5 A4:1 | B4:2 G#4:1 | E4:2 A4:1 |
      C5:2 D5:1 | E5:1.5 F5:.5 E5:1 | D5:2 B4:1 | G4:1.5 A4:.5 B4:1 | C5:1.5 B4:.5 A4:1 | G#4:1.5 F#4:.5 G#4:1 | A4:3 | A4:2 R:1 |
      G5:3 | G5:1.5 F#5:.5 E5:1 | D5:2 B4:1 | G4:1.5 A4:.5 B4:1 | C5:2 A4:1 | A4:1.5 G#4:.5 A4:1 | B4:2 G#4:1 | E4:3 |
      G5:3 | G5:1.5 F#5:.5 E5:1 | D5:2 B4:1 | G4:1.5 A4:.5 B4:1 | C5:1.5 B4:.5 A4:1 | G#4:1.5 F#4:.5 G#4:1 | A4:3 | R:3`},
    paz:{t:'Noche de Paz (suave)',key:0,mode:'M',m:6,bpm:150,soft:1,only:1,n:`
      G4:3 A4:1 G4:2 | E4:6 | G4:3 A4:1 G4:2 | E4:6 | D5:4 D5:2 | B4:6 | C5:4 C5:2 | G4:6 |
      A4:4 A4:2 | C5:3 B4:1 A4:2 | G4:3 A4:1 G4:2 | E4:6 | A4:4 A4:2 | C5:3 B4:1 A4:2 | G4:3 A4:1 G4:2 | E4:6 |
      D5:4 D5:2 | F5:3 D5:1 B4:2 | C5:6 | E5:6 | C5:2 G4:2 E4:2 | G4:3 F4:1 D4:2 | C4:6 | R:6`},
    jingle:{t:'Jingle Bells',key:0,mode:'M',m:4,bpm:150,n:`
      G4:1 E5:1 D5:1 C5:1 | G4:3 G4:.5 G4:.5 | G4:1 E5:1 D5:1 C5:1 | A4:4 |
      A4:1 F5:1 E5:1 D5:1 | B4:4 | G5:1 G5:1 F5:1 D5:1 | E5:4 |
      G4:1 E5:1 D5:1 C5:1 | G4:4 | G4:1 E5:1 D5:1 C5:1 | A4:3 A4:1 |
      A4:1 F5:1 E5:1 D5:1 | G5:1 G5:1 G5:1 G5:1 | A5:1 G5:1 F5:1 D5:1 | C5:3 R:1 |
      E5:1 E5:1 E5:2 | E5:1 E5:1 E5:2 | E5:1 G5:1 C5:1.5 D5:.5 | E5:4 |
      F5:1 F5:1 F5:1.5 F5:.5 | F5:1 E5:1 E5:1 E5:.5 E5:.5 | E5:1 D5:1 D5:1 E5:1 | D5:2 G5:2 |
      E5:1 E5:1 E5:2 | E5:1 E5:1 E5:2 | E5:1 G5:1 C5:1.5 D5:.5 | E5:4 |
      F5:1 F5:1 F5:1.5 F5:.5 | F5:1 E5:1 E5:1 E5:.5 E5:.5 | G5:1 G5:1 F5:1 D5:1 | C5:3 R:1`},
    deck:{t:'Deck the Halls',key:0,mode:'M',m:4,bpm:132,n:`
      G5:1.5 F5:.5 E5:1 D5:1 | C5:1 D5:1 E5:1 C5:1 | D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 | C5:1 B4:1 C5:2 |
      G5:1.5 F5:.5 E5:1 D5:1 | C5:1 D5:1 E5:1 C5:1 | D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 | C5:1 B4:1 C5:2 |
      D5:1.5 E5:.5 F5:1 D5:1 | E5:1.5 F5:.5 G5:1 D5:1 | E5:.5 F#5:.5 G5:1 A5:.5 B5:.5 C6:1 | B5:1 A5:1 G5:2 |
      G5:1.5 F5:.5 E5:1 D5:1 | C5:1 D5:1 E5:1 C5:1 | A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5 | E5:1 D5:1 C5:2`},
    wish:{t:'We Wish You a Merry Christmas',key:5,mode:'M',m:3,bpm:160,n:`
      R:2 C5:1 | F5:1 F5:.5 G5:.5 F5:.5 E5:.5 | D5:1 D5:1 D5:1 | G5:1 G5:.5 A5:.5 G5:.5 F5:.5 |
      E5:1 C5:1 C5:1 | A5:1 A5:.5 Bb5:.5 A5:.5 G5:.5 | F5:1 D5:1 C5:.5 C5:.5 | D5:1 G5:1 E5:1 | F5:2 C5:1 |
      F5:1 F5:1 F5:1 | E5:2 E5:1 | F5:1 E5:1 D5:1 | C5:2 G5:1 | A5:1 G5:1 F5:1 | C6:1 C5:1 C5:.5 C5:.5 |
      D5:1 G5:1 E5:1 | F5:2 C5:1 |
      F5:1 F5:.5 G5:.5 F5:.5 E5:.5 | D5:1 D5:1 D5:1 | G5:1 G5:.5 A5:.5 G5:.5 F5:.5 |
      E5:1 C5:1 C5:1 | A5:1 A5:.5 Bb5:.5 A5:.5 G5:.5 | F5:1 D5:1 C5:.5 C5:.5 | D5:1 G5:1 E5:1 | F5:3`},
    silent:{t:'Noche de Paz',key:0,mode:'M',m:6,bpm:200,n:`
      G4:3 A4:1 G4:2 | E4:6 | G4:3 A4:1 G4:2 | E4:6 | D5:4 D5:2 | B4:6 | C5:4 C5:2 | G4:6 |
      A4:4 A4:2 | C5:3 B4:1 A4:2 | G4:3 A4:1 G4:2 | E4:6 | A4:4 A4:2 | C5:3 B4:1 A4:2 | G4:3 A4:1 G4:2 | E4:6 |
      D5:4 D5:2 | F5:3 D5:1 B4:2 | C5:6 | E5:6 | C5:2 G4:2 E4:2 | G4:3 F4:1 D4:2 | C4:6 | R:6`},
    joy:{t:'Joy to the World',key:0,mode:'M',m:4,bpm:120,n:`
      C6:2 B5:1.5 A5:.5 | G5:3 F5:1 | E5:2 D5:2 | C5:3 G5:1 | A5:4 | B5:4 | C6:3 C6:1 |
      C6:1 B5:1 A5:1 G5:1 | G5:1.5 F5:.5 E5:1 C6:1 | C6:1 B5:1 A5:1 G5:1 | G5:1.5 F5:.5 E5:1 E5:1 |
      E5:1 E5:1 E5:1 E5:.5 F5:.5 | G5:3 F5:.5 E5:.5 | D5:1 D5:1 D5:1 D5:.5 E5:.5 | F5:3 E5:.5 D5:.5 |
      C5:1 C6:2 A5:1 | G5:1.5 F5:.5 E5:1 F5:1 | E5:2 D5:2 | C5:4`},
    hark:{t:'Hark! The Herald Angels Sing',key:0,mode:'M',m:4,bpm:128,n:`
      G4:1 C5:1 C5:1.5 B4:.5 | C5:1 E5:1 E5:1 D5:1 | G5:1 G5:1 G5:1.5 F5:.5 | E5:1 D5:1 E5:2 |
      G4:1 C5:1 C5:1.5 B4:.5 | C5:1 E5:1 E5:1 D5:1 | G5:1 D5:1 D5:1.5 B4:.5 | B4:1 A4:1 G4:2 |
      G5:1 G5:1 G5:1 C5:1 | F5:1 E5:1 E5:1 D5:1 | G5:1 G5:1 G5:1 C5:1 | F5:1 E5:1 E5:1 D5:1 |
      A5:1 A5:1 A5:1 G5:1 | F5:1 E5:1 F5:2 | D5:1 E5:.5 F5:.5 G5:1.5 C5:.5 | C5:1 D5:1 E5:2 |
      A5:1.5 A5:.5 A5:1 G5:1 | F5:1 E5:1 F5:2 | D5:1 E5:.5 F5:.5 G5:1.5 C5:.5 | C5:1 D5:1 C5:2`},
    godrest:{t:'God Rest Ye Merry Gentlemen',key:4,mode:'m',m:4,bpm:140,n:`
      R:3 E4:1 | E4:1 B4:1 B4:1 A4:1 | G4:1 F#4:1 E4:1 D4:1 | E4:1 F#4:1 G4:1 A4:1 | B4:3 E4:1 |
      E4:1 B4:1 B4:1 A4:1 | G4:1 F#4:1 E4:1 D4:1 | E4:1 F#4:1 G4:1 A4:1 | B4:3 B4:1 |
      C5:1 A4:1 B4:1 C5:1 | D5:1 E5:1 B4:1 A4:1 | G4:1 E4:1 F#4:1 G4:1 | A4:2 G4:1 A4:1 |
      B4:2 C5:1 B4:1 | B4:1 A4:1 G4:1 F#4:1 | E4:2 G4:.5 F#4:.5 E4:1 | A4:2 G4:1 A4:1 |
      B4:1 C5:1 D5:1 E5:1 | B4:1 A4:1 G4:1 F#4:1 | E4:4`},
    faithful:{t:'Adeste Fideles',key:7,mode:'M',m:4,bpm:120,n:`
      R:3 G4:1 | G4:2 D4:1 G4:1 | A4:2 D4:2 | B4:1 A4:1 B4:1 C5:1 | B4:2 A4:1 G4:1 |
      G4:2 F#4:1 E4:1 | F#4:1 G4:1 A4:1 B4:1 | F#4:2 E4:1.5 D4:.5 | D4:3 D5:1 |
      D5:2 C5:1 B4:1 | C5:2 B4:2 | A4:1 B4:1 G4:1 A4:1 | F#4:1.5 E4:.5 D4:1 G4:1 |
      G4:1 F#4:1 G4:1 A4:1 | G4:2 D4:1 B4:1 | B4:1 A4:1 B4:1 C5:1 | B4:2 A4:1 B4:1 |
      C5:1 B4:1 A4:1 G4:1 | F#4:2 G4:1 C5:1 | B4:2 A4:1.5 G4:.5 | G4:4`},
  };
  // acordes candidatos (en semitonos desde la tónica)
  const CH={M:[[0,4,7],[5,9,0],[7,11,2],[9,0,4],[2,5,9]],m:[[0,3,7],[5,8,0],[7,11,2],[3,7,10],[8,0,3],[10,2,5]]};
  const cache={};
  function build(id){
    if(cache[id])return cache[id];
    const s=SONGS[id],mel=[],bass=[];let t=0;
    s.n.split('|').forEach(bar=>{
      const notes=bar.trim().split(/\s+/).filter(Boolean).map(x=>{const[n,d]=x.split(':');return{p:n==='R'?null:midi(n),d:+d}});
      const t0=t;let len=0;
      notes.forEach(n=>{if(n.p!=null)mel.push({t,p:n.p,d:n.d});t+=n.d;len+=n.d});
      // armonía automática: el acorde que más contiene la melodía del compás
      let best=null,bs=-1;
      CH[s.mode].forEach((c,ci)=>{let sc=-ci*.01;let tt=0;notes.forEach((n,k)=>{if(n.p!=null&&c.includes(((n.p-s.key)%12+12)%12))sc+=n.d*(k===0?1.5:1);tt+=n.d});if(sc>bs){bs=sc;best=c}});
      if(notes.every(n=>n.p==null))return;
      const root=36+s.key+best[0],fifth=36+s.key+best[2]+(best[2]<best[0]?12:0);
      const pat=s.m===3?[[0,root,1],[1,fifth,.8],[2,fifth,.8]]:s.m===6?[[0,root,2.5],[3,fifth,2.5]]:[[0,root,1.6],[2,fifth,1.6]];
      pat.forEach(([o,p,d])=>{if(o<len)bass.push({t:t0+o,p:p+12,d})});
    });
    return cache[id]={id,title:s.t,beat:60/s.bpm,len:t,mel,bass,soft:!!s.soft};
  }
  let last=null;
  function pick(prefer,force){const ids=Object.keys(SONGS).filter(k=>k!==last&&!SONGS[k].only);const id=prefer&&SONGS[prefer]&&(force||prefer!==last)?prefer:ids[Math.floor(Math.random()*ids.length)];last=id;return id}
  // Crea un reproductor sobre un AudioContext y un nodo de salida
  function player(ac,dest){
    let timer=null,song=null,pass=0,t0=0,iM=0,iB=0,lockId=null;
    function note(f,at,d,type,v){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+.01);g.gain.setValueAtTime(v,at+Math.max(.02,d*.7));g.gain.exponentialRampToValueAtTime(.001,at+d);o.connect(g);g.connect(dest);o.start(at);o.stop(at+d+.03)}
    function load(id,at){song=build(id);pass=0;song.np=Math.max(2,Math.ceil(85/(song.len*song.beat)));t0=at;iM=0;iB=0}
    function tick(){
      const ahead=ac.currentTime+.5;
      while(song){
        const b=song.beat,mN=song.mel[iM],bN=song.bass[iB];
        const tm=mN?t0+mN.t*b:Infinity,tb=bN?t0+bN.t*b:Infinity;
        if(Math.min(tm,tb)>ahead)break;
        const late=ac.currentTime-.08;
        if(tm<=tb&&tm<late){iM++}else if(tm>tb&&tb<late){iB++}
        else if(tm<=tb){if(song.soft){note(hz(mN.p),Math.max(tm,ac.currentTime),mN.d*b*.96,'triangle',.5);note(hz(mN.p+12),Math.max(tm,ac.currentTime)+.01,mN.d*b*.8,'sine',.1)}else{const tri=pass%2===1;note(hz(mN.p),Math.max(tm,ac.currentTime),mN.d*b*.92,tri?'triangle':'square',tri?.55:.38);if(pass>0&&mN.d>=1)note(hz(mN.p+12),tm+.01,mN.d*b*.5,'sine',.12)}iM++}
        else{note(hz(bN.p),Math.max(tb,ac.currentTime),bN.d*b*.9,song.soft?'sine':'triangle',song.soft?.42:.5);iB++}
        if(iM>=song.mel.length&&iB>=song.bass.length){
          const end=t0+song.len*b;
          if(pass<song.np-1){pass++;t0=end+b;iM=0;iB=0}
          else load(lockId?pick(lockId,true):pick(),end+1.8);
        }
      }
    }
    return{
      start(prefer,lock){lockId=lock?prefer:null;if(timer)return;load(pick(prefer,!!lock),ac.currentTime+.15);timer=setInterval(tick,80);tick()},
      stop(){clearInterval(timer);timer=null},
      get playing(){return!!timer},
      get title(){return song&&song.title}
    };
  }
  window.Carols={player,songs:Object.keys(SONGS),build};
})();
