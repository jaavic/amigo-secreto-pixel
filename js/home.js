// "Casa y patio": mundo para decorar entre todos (tipo Habbo).
// Cada jugador recibe objetos propios + algunos que tienen todos.
// Cada objeto se dibuja con rectángulos [x,y,ancho,alto,color] desde su esquina superior izquierda;
// en la escena se ancla por el centro de su base.
(function(){
  const I={
    // ---------- Javiera ----------
    cuna:{n:'Cuna',o:'javiera',l:'floor',w:20,h:14,r:[[0,2,20,2,'#a87850'],[0,2,2,12,'#a87850'],[18,2,2,12,'#a87850'],[4,4,1,6,'#c8a070'],[7,4,1,6,'#c8a070'],[10,4,1,6,'#c8a070'],[13,4,1,6,'#c8a070'],[16,4,1,6,'#c8a070'],[2,9,16,2,'#f8b8d0'],[2,11,16,2,'#a87850'],[5,7,4,2,'#ffffff']]},
    juguetes:{n:'Caja de juguetes',o:'javiera',l:'floor',w:12,h:9,r:[[0,3,12,6,'#d04848'],[0,2,12,2,'#a83030'],[2,0,3,3,'#f8d030'],[7,0,3,3,'#3870e0'],[4,5,4,1,'#f8d030'],[9,1,2,2,'#40b050']]},
    silla_bebe:{n:'Silla de comer',o:'javiera',l:'floor',w:10,h:15,r:[[1,6,2,9,'#e8e0d0'],[7,6,2,9,'#e8e0d0'],[1,2,8,6,'#f8a8c8'],[0,6,10,2,'#ffffff'],[2,0,6,3,'#f8a8c8'],[0,13,10,1,'#c8c0b0']]},
    alfombra_juego:{n:'Alfombra de juegos',o:'javiera',l:'floor',w:24,h:5,flat:1,r:[[0,0,24,5,'#f8d030'],[0,0,6,5,'#e04848'],[12,0,6,5,'#3870e0'],[6,0,6,5,'#40b050'],[18,0,6,5,'#f088b8'],[0,4,24,1,'rgba(0,0,0,.15)']]},
    cocinita:{n:'Cocinita de juguete',o:'javiera',l:'floor',w:14,h:15,r:[[0,3,14,12,'#f8f0e0'],[0,0,14,3,'#f088b8'],[2,5,4,4,'#303040'],[8,5,4,4,'#303040'],[3,6,2,2,'#e04848'],[9,6,2,2,'#e04848'],[2,10,10,4,'#e8d8c0'],[6,11,2,1,'#a08060']]},
    cuadro_ninos:{n:'Cuadro de Valentín y Amanda',o:'javiera',l:'wall',w:14,h:11,r:[[0,0,14,11,'#c8a050'],[1,1,12,9,'#fdf6e8'],[2,3,4,3,'#503020'],[2,2,1,1,'#503020'],[5,2,1,1,'#503020'],[3,4,2,3,'#f8d0a8'],[2,7,4,3,'#40b050'],[8,4,3,3,'#f8d8b8'],[8,3,3,1,'#c08050'],[8,7,3,3,'#f8a8c8']]},
    lampara:{n:'Lámpara de pie',o:'javiera',l:'floor',w:8,h:20,r:[[0,0,8,6,'#f8d878'],[1,1,6,4,'#fff0b0'],[3,6,2,12,'#6a5040'],[1,18,6,2,'#6a5040']],glow:[4,3]},
    coche:{n:'Coche de guagua',o:'javiera',l:'floor',w:15,h:12,r:[[1,2,11,6,'#7a8ad0'],[1,0,6,4,'#5a6ab0'],[12,0,1,4,'#404040'],[12,0,3,1,'#404040'],[0,8,13,1,'#404040'],[1,9,3,3,'#303030'],[9,9,3,3,'#303030'],[2,10,1,1,'#909090'],[10,10,1,1,'#909090']]},
    // ---------- Vicente ----------
    bandera:{n:'Bandera de golf',o:'vicente',l:'floor',w:10,h:20,r:[[4,0,1,19,'#ffffff'],[5,0,5,4,'#e04848'],[1,18,8,2,'#2a7a3a'],[3,18,3,1,'#101010']],wave:1},
    trofeo:{n:'Trofeo',o:'vicente',l:'floor',w:8,h:11,r:[[1,0,6,5,'#f2c14a'],[0,1,1,3,'#d8a030'],[7,1,1,3,'#d8a030'],[3,5,2,3,'#d8a030'],[1,8,6,3,'#6a4a2c'],[2,9,4,1,'#f2c14a'],[2,1,1,3,'#fff4c0']]},
    bolsa_golf:{n:'Bolsa de golf',o:'vicente',l:'floor',w:8,h:17,r:[[1,5,6,12,'#2c5ea8'],[1,5,6,1,'#1c3e78'],[2,0,1,6,'#c0c0c8'],[4,1,1,5,'#c0c0c8'],[6,0,1,6,'#c0c0c8'],[1,0,2,1,'#606068'],[5,0,2,1,'#606068'],[1,10,6,2,'#ffffff']]},
    green:{n:'Green de putt',o:'vicente',l:'floor',w:26,h:5,flat:1,r:[[0,0,26,5,'#3d9a4c'],[1,1,24,3,'#4cb05a'],[19,2,3,1,'#101010'],[20,0,1,2,'#ffffff'],[4,2,1,1,'#ffffff']]},
    pelotas:{n:'Canasto de pelotas',o:'vicente',l:'floor',w:10,h:8,r:[[0,3,10,5,'#8a6a4a'],[0,3,10,1,'#6a4a2c'],[1,1,3,3,'#d8f040'],[4,0,3,3,'#d8f040'],[7,1,3,3,'#d8f040']]},
    raquetas:{n:'Raquetas en la pared',o:'vicente',l:'wall',w:12,h:14,r:[[0,0,5,6,'#e04848'],[1,1,3,4,'#f0f0f0'],[2,6,1,8,'#303030'],[7,0,5,6,'#3870e0'],[8,1,3,4,'#f0f0f0'],[9,6,1,8,'#303030']]},
    banca:{n:'Banca',o:'vicente',l:'floor',w:20,h:9,r:[[0,0,20,2,'#8a5a32'],[0,3,20,2,'#a06a3a'],[1,5,2,4,'#4a3020'],[17,5,2,4,'#4a3020']]},
    red_tenis:{n:'Red de tenis',o:'vicente',l:'floor',w:24,h:10,r:[[0,0,1,10,'#404040'],[23,0,1,10,'#404040'],[1,1,22,1,'#ffffff'],[1,2,22,6,'rgba(40,40,40,.35)'],[1,4,22,1,'rgba(40,40,40,.5)'],[1,6,22,1,'rgba(40,40,40,.5)']]},
    // ---------- Dani ----------
    avion:{n:'Avión a escala',o:'dani',l:'floor',w:18,h:12,r:[[8,7,2,5,'#606060'],[5,11,8,1,'#404040'],[1,3,16,3,'#f0f0f0'],[15,2,3,2,'#f0f0f0'],[0,4,2,1,'#c0c0c0'],[6,0,4,9,'#d0d0d8'],[3,3,1,1,'#5090d0'],[5,3,1,1,'#5090d0'],[1,5,16,1,'#e04848'],[16,0,1,3,'#e04848']]},
    globo:{n:'Globo terráqueo',o:'dani',l:'floor',w:9,h:13,r:[[1,0,7,7,'#3870e0'],[2,1,2,2,'#40b050'],[5,3,2,3,'#40b050'],[0,3,1,1,'#c8a050'],[8,3,1,1,'#c8a050'],[4,7,1,4,'#c8a050'],[2,11,5,2,'#6a4a2c']]},
    poster_avion:{n:'Póster de aviones',o:'dani',l:'wall',w:14,h:11,r:[[0,0,14,11,'#ffffff'],[1,1,12,9,'#9ad0f8'],[3,5,8,2,'#f0f0f0'],[6,3,2,6,'#e0e0e8'],[10,4,1,2,'#e04848'],[2,8,3,1,'#ffffff'],[9,2,3,1,'#ffffff']]},
    manga:{n:'Manga de viento',o:'dani',l:'floor',w:14,h:20,r:[[1,0,1,20,'#909098'],[2,1,4,4,'#f08030'],[6,2,3,3,'#ffffff'],[9,2,3,3,'#f08030'],[12,3,2,2,'#ffffff']],wave:1},
    sillon_piloto:{n:'Sillón de piloto',o:'dani',l:'floor',w:12,h:13,r:[[1,0,10,8,'#3a3a48'],[2,1,8,6,'#4a4a5c'],[0,6,12,4,'#3a3a48'],[1,10,2,3,'#202028'],[9,10,2,3,'#202028'],[4,2,4,1,'#f2c14a']]},
    mapa:{n:'Mapa del mundo',o:'dani',l:'wall',w:18,h:11,r:[[0,0,18,11,'#c8a050'],[1,1,16,9,'#9ad0f8'],[3,2,4,4,'#60b060'],[9,3,3,5,'#60b060'],[13,2,3,3,'#60b060'],[7,6,2,2,'#e04848'],[12,4,2,2,'#e04848'],[8,6,5,1,'#e04848']]},
    maleta:{n:'Maleta de viaje',o:'dani',l:'floor',w:9,h:12,r:[[3,0,3,2,'#303030'],[0,2,9,9,'#c04848'],[0,5,9,1,'#902828'],[1,11,2,1,'#202020'],[6,11,2,1,'#202020'],[2,3,2,2,'#f2c14a']]},
    pista:{n:'Luces de pista',o:'dani',l:'floor',w:24,h:3,flat:1,r:[[0,1,24,2,'#505060']],lights:1},
    // ---------- Marion ----------
    jaula:{n:'Jaula de ninfas',o:'marion',l:'floor',w:12,h:17,r:[[5,0,2,2,'#c8a050'],[1,2,10,1,'#c8a050'],[1,2,1,12,'#c8a050'],[4,2,1,12,'#c8a050'],[7,2,1,12,'#c8a050'],[10,2,1,12,'#c8a050'],[0,13,12,2,'#a07838'],[3,15,6,2,'#6a4a2c'],[5,6,3,3,'#e8d040'],[5,5,1,1,'#f08040']]},
    percha:{n:'Percha de pájaros',o:'marion',l:'floor',w:14,h:15,r:[[6,2,2,11,'#8a5a32'],[0,2,14,2,'#a06a3a'],[3,13,8,2,'#6a4a2c'],[1,0,3,2,'#c0c0c0'],[2,0,2,1,'#f08040']]},
    planta:{n:'Planta grande',o:'marion',l:'floor',w:12,h:17,r:[[3,11,6,6,'#c06838'],[2,11,8,1,'#a05028'],[5,3,2,9,'#2f7a3c'],[1,2,4,6,'#3d9a4c'],[7,0,4,7,'#3d9a4c'],[3,6,6,5,'#2f8a44'],[0,7,3,3,'#4cb05a'],[9,6,3,3,'#4cb05a']]},
    comedero:{n:'Comedero de pájaros',o:'marion',l:'floor',w:10,h:18,r:[[4,6,2,12,'#8a5a32'],[0,2,10,2,'#c04838'],[1,4,8,3,'#f0e0b0'],[0,7,10,1,'#8a5a32'],[3,5,1,1,'#c8a050'],[6,5,1,1,'#c8a050'],[2,0,6,2,'#a03828']]},
    casita_pajaros:{n:'Casita de pájaros',o:'marion',l:'wall',w:10,h:12,r:[[1,4,8,8,'#f2c14a'],[0,3,10,2,'#c04838'],[2,1,6,2,'#c04838'],[4,0,2,1,'#c04838'],[4,7,2,2,'#4a3020'],[4,10,2,1,'#8a5a32']]},
    flores:{n:'Maceta con flores',o:'marion',l:'floor',w:9,h:10,r:[[2,6,5,4,'#c06838'],[1,6,7,1,'#a05028'],[4,2,1,4,'#2f7a3c'],[1,1,2,2,'#f088b8'],[3,0,2,2,'#f8d030'],[6,1,2,2,'#e04848'],[5,3,2,1,'#3d9a4c']]},
    cuadro_plumas:{n:'Cuadro de plumas',o:'marion',l:'wall',w:11,h:11,r:[[0,0,11,11,'#8a5a32'],[1,1,9,9,'#f8f0e0'],[3,2,2,6,'#c0c0c8'],[6,3,2,5,'#f0d040'],[4,7,1,2,'#606060'],[7,7,1,2,'#606060']]},
    bebedero:{n:'Bebedero de pájaros',o:'marion',l:'floor',w:12,h:12,r:[[0,0,12,3,'#c8c0b8'],[1,1,10,1,'#7ab8e8'],[5,3,2,7,'#b8b0a8'],[3,10,6,2,'#a8a098']]},
    // ---------- para todos ----------
    mono_nieve:{n:'Muñeco de nieve',o:'*',l:'floor',w:10,h:17,r:[[2,7,6,10,'#ffffff'],[1,9,8,6,'#ffffff'],[3,2,4,5,'#ffffff'],[2,0,6,2,'#303030'],[3,-2,4,2,'#303030'],[5,4,2,1,'#f08030'],[4,3,1,1,'#202020'],[6,3,1,1,'#202020'],[2,7,6,1,'#d23a3a'],[4,10,1,1,'#303030'],[4,12,1,1,'#303030']]},
    farol:{n:'Farol',o:'*',l:'floor',w:6,h:20,r:[[2,4,2,14,'#303038'],[0,18,6,2,'#303038'],[0,0,6,5,'#303038'],[1,1,4,3,'#ffe48a']],glow:[3,2]},
    regalo:{n:'Regalo gigante',o:'*',l:'floor',w:12,h:11,r:[[0,3,12,8,'#d23a3a'],[0,2,12,2,'#b02828'],[5,2,2,9,'#f8d030'],[0,6,12,1,'#f8d030'],[3,0,3,2,'#f8d030'],[6,0,3,2,'#f8d030']]},
    arbolito:{n:'Arbolito de Navidad',o:'*',l:'floor',w:14,h:19,r:[[6,15,2,2,'#6a3a20'],[4,17,6,2,'#b8322e'],[7,0,1,1,'#ffd23a'],[5,2,4,4,'#2f8a4c'],[3,6,8,4,'#2a7a44'],[1,10,12,5,'#2f8a4c']],lights:1},
  };
  const OWN=o=>Object.entries(I).filter(([k,v])=>v.o===o||v.o==='*').map(([k])=>k);
  function draw(g,id,x,y,T,flip,alpha){
    const it=I[id];if(!it)return;const L=Math.round(x-it.w/2),Tp=Math.round(y-it.h);
    g.save();if(alpha!=null)g.globalAlpha=alpha;
    if(flip){g.translate(L*2+it.w,0);g.scale(-1,1)}
    for(const [rx,ry,rw,rh,c] of it.r){g.fillStyle=c;g.fillRect(L+rx,Tp+ry,rw,rh)}
    if(it.wave){g.fillStyle=it.r[1][4];const k=Math.floor(T*6)%2;g.fillRect(L+it.r[1][0]+it.r[1][2]-1,Tp+it.r[1][1]+k,1,1)}
    if(it.lights){const cols=['#e04848','#f8d030','#3870e0','#40b050','#f088b8'];
      if(id==='pista')for(let i=0;i<6;i++){g.fillStyle=(Math.floor(T*6)%6===i)?'#ffffff':'#f8d030';g.fillRect(L+1+i*4,Tp,2,1)}
      else for(let i=0;i<6;i++){g.fillStyle=(Math.floor(T*2+i)%3)?cols[i%5]:'#ffffff';g.fillRect(L+2+(i*5)%11,Tp+4+i*2,1,1)}}
    if(it.glow){g.fillStyle=`rgba(255,228,140,${.25+.08*Math.sin(T*3)})`;g.beginPath();g.arc(L+it.glow[0],Tp+it.glow[1],7,0,7);g.fill()}
    g.restore();
  }
  function icon(cv,id){const it=I[id];const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);const s=Math.max(1,Math.floor(Math.min((cv.width-4)/it.w,(cv.height-4)/(it.h+2))));
    g.save();g.imageSmoothingEnabled=false;g.translate(cv.width/2,cv.height/2+it.h*s/2);g.scale(s,s);draw(g,id,0,0,0);g.restore()}
  // fondo: casa (izquierda) + patio (derecha)
  function bg(W,H){
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
    // patio
    const sky=g.createLinearGradient(0,0,0,100);sky.addColorStop(0,'#9cc8ec');sky.addColorStop(1,'#d8ecf8');g.fillStyle=sky;g.fillRect(100,0,W-100,112);
    g.fillStyle='#eef4fa';g.beginPath();g.moveTo(100,92);g.lineTo(130,74);g.lineTo(160,86);g.lineTo(186,70);g.lineTo(W,80);g.lineTo(W,100);g.lineTo(100,100);g.fill();
    for(let i=0;i<5;i++){const x=112+i*20,h=12+(i%2)*5;g.fillStyle='#2f6a4c';g.beginPath();g.moveTo(x,96-h);g.lineTo(x-5,96);g.lineTo(x+5,96);g.fill();R(x-3,96-h+4,6,1,'#fff')}
    R(100,96,W-100,16,'#e8f0e0');for(let x=104;x<W;x+=8){R(x,90,5,22,'#ffffff');R(x+1,88,3,2,'#ffffff');R(x,96,5,1,'#d8d8d8')}R(100,97,W-100,2,'#f0f0f0');R(100,104,W-100,2,'#f0f0f0');
    for(let y=112;y<H;y++)R(100,y,W-100,1,((y>>2)%2)?'#8cc070':'#84b868');
    for(let i=0;i<40;i++)R(102+((i*37)%96),114+((i*23)%48),3,1,'#eef6ea');
    for(let i=0;i<5;i++)R(112+i*16,140+(i%2)*6,7,4,'#c8c0b0');
    R(170,6,10,10,'#fff4c0');R(171,5,8,12,'#fff4c0');
    // casa (corte interior)
    R(0,0,100,112,'#f3e3c6');for(let x=0;x<100;x+=10)R(x,0,1,86,'#ead6b4');for(let y=10;y<86;y+=12)for(let x=5;x<100;x+=10)R(x,y,1,1,'#e2c89e');
    R(0,0,100,4,'#a07850');R(0,86,100,26,'#c89a6a');R(0,86,100,2,'#f8e8c8');for(let x=4;x<96;x+=16){R(x,92,12,14,'#d4a878');R(x,92,12,1,'#b08050')}
    for(let y=112;y<H;y++)R(0,y,100,1,((y-112)>>2)%2?'#c89058':'#bc8450');for(let y=112;y<H;y+=4)for(let x=((y>>2)%3)*12;x<100;x+=36)R(x,y,1,4,'#9a6a3a');
    R(0,112,100,1,'#8a5a32');
    // ventana de la casa
    R(14,28,30,30,'#ffffff');R(16,30,26,26,'#bfe0f8');R(28,30,2,26,'#ffffff');R(16,42,26,2,'#ffffff');R(12,58,34,3,'#e8d8b8');
    // muro con puerta hacia el patio
    R(96,0,8,112,'#d8b88a');R(96,0,8,112,'rgba(0,0,0,.06)');R(94,40,12,72,'#8a5a32');R(96,42,8,70,'#5a8a4c');R(96,42,8,4,'#9cc8ec');
    // lámpara de techo
    R(49,0,1,10,'#6a5040');R(44,10,11,4,'#f2c14a');R(46,14,7,1,'#fff0b0');
    return c;
  }
  window.HOME={I,OWN,draw,icon,bg,WALL:{x0:4,x1:92,y0:14,y1:84}};
})();
