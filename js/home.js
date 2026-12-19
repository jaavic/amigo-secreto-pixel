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

  // ---------- 15 cosas de Navidad distintas para cada jugador ----------
  const K='#282830';
  const T={
    wreath:(a,b,bow)=>({l:'wall',w:12,h:12,r:[[3,0,6,2,a],[1,1,3,3,a],[8,1,3,3,a],[0,3,3,6,a],[9,3,3,6,a],[1,8,3,3,a],[8,8,3,3,a],[3,10,6,2,a],[2,2,2,2,b],[8,4,2,2,b],[2,7,2,2,b],[7,9,2,2,b],[4,9,4,3,bow],[3,11,2,1,bow],[7,11,2,1,bow],[1,5,1,1,'#e04848'],[10,6,1,1,'#e04848']]}),
    stocking:(a,b)=>({l:'wall',w:9,h:12,r:[[1,0,6,3,'#ffffff'],[1,3,5,6,a],[1,8,8,4,a],[6,10,3,2,b],[2,4,1,1,b],[4,6,1,1,b],[3,1,1,1,'#e8e8e8']]}),
    ginger:()=>({l:'floor',w:15,h:14,r:[[1,6,13,8,'#c07840'],[0,4,15,3,'#ffffff'],[2,1,11,4,'#a85a30'],[6,0,3,2,'#a85a30'],[6,9,3,5,'#7a3a20'],[2,8,3,3,'#f8d030'],[10,8,3,3,'#f8d030'],[1,13,13,1,'#ffffff'],[3,5,2,1,'#e04848'],[9,5,2,1,'#40b050'],[6,4,2,1,'#3870e0']]}),
    gingerMan:()=>({l:'wall',w:10,h:12,r:[[3,0,4,4,'#c07840'],[1,4,8,2,'#c07840'],[2,6,6,3,'#c07840'],[2,9,2,3,'#c07840'],[6,9,2,3,'#c07840'],[4,1,1,1,K],[5,1,1,1,K],[4,5,1,1,'#ffffff'],[4,7,1,1,'#e04848'],[1,4,1,1,'#ffffff'],[8,4,1,1,'#ffffff']]}),
    candles:a=>({l:'floor',w:12,h:11,r:[[0,8,12,3,'#8a5a32'],[1,4,2,4,a],[5,2,2,6,a],[9,5,2,3,a],[1,2,2,2,'#ffb030'],[5,0,2,2,'#ffb030'],[9,3,2,2,'#ffb030'],[3,7,6,1,'#2f7a3c']],flick:1}),
    santa:()=>({l:'floor',w:10,h:17,r:[[3,0,4,2,'#d23a3a'],[7,1,2,2,'#ffffff'],[2,2,6,2,'#ffffff'],[3,4,4,3,'#f8d0a8'],[2,6,6,3,'#ffffff'],[1,8,8,6,'#d23a3a'],[1,11,8,1,K],[4,11,2,1,'#f8d030'],[4,9,2,2,'#ffffff'],[2,14,2,3,K],[6,14,2,3,K],[4,5,1,1,K]]}),
    teddy:a=>({l:'floor',w:10,h:11,r:[[1,0,3,3,a],[6,0,3,3,a],[2,1,6,5,a],[3,4,4,2,'#f0d0a0'],[4,4,2,1,K],[3,2,1,1,K],[6,2,1,1,K],[1,6,8,5,a],[3,7,4,3,'#f0d0a0'],[4,6,2,1,'#d23a3a']]}),
    horse:()=>({l:'floor',w:15,h:12,r:[[0,10,15,2,'#a06a3a'],[3,8,2,2,'#a06a3a'],[10,8,2,2,'#a06a3a'],[3,4,9,4,'#f0e8d8'],[10,0,4,5,'#f0e8d8'],[9,0,2,4,'#c84848'],[12,1,1,1,K],[2,4,2,3,'#c84848'],[5,4,4,1,'#3870e0']]}),
    train:a=>({l:'floor',w:22,h:9,r:[[0,8,22,1,'#606060'],[0,3,7,5,a],[1,0,4,3,a],[2,1,2,2,'#bfe0f8'],[6,1,2,3,K],[8,4,6,4,'#40b050'],[15,4,6,4,'#3870e0'],[1,7,2,2,K],[4,7,2,2,K],[9,7,2,2,K],[12,7,2,2,K],[16,7,2,2,K],[19,7,2,2,K]]}),
    poinsettia:(a)=>({l:'floor',w:11,h:11,r:[[3,7,5,4,'#c8a050'],[2,7,7,1,'#a08040'],[1,2,3,3,a],[7,2,3,3,a],[4,0,3,3,a],[3,4,5,3,a],[0,4,2,2,'#2f7a3c'],[9,4,2,2,'#2f7a3c'],[5,3,1,1,'#f8d030']]}),
    sign:(txt,a)=>{const w=Math.max(26,Math.ceil(txt.length*2.6)+6);return{l:'wall',w,h:9,r:[[0,0,w,9,'#8a5a32'],[1,1,w-2,7,a],[0,0,2,2,'#40b050'],[w-2,0,2,2,'#40b050']],txt}},
    cocoa:()=>({l:'floor',w:11,h:10,r:[[0,5,11,2,'#a06a3a'],[1,7,2,3,'#7a4a2c'],[8,7,2,3,'#7a4a2c'],[3,1,4,4,'#d23a3a'],[7,2,1,2,'#d23a3a'],[3,1,4,1,'#7a4020'],[4,0,1,1,'#ffffff'],[5,-1,1,1,'#ffffff']]}),
    cookies:()=>({l:'floor',w:11,h:9,r:[[1,4,9,1,'#ffffff'],[0,5,11,1,'#d8d8e0'],[4,6,3,3,'#8a5a32'],[2,2,3,2,'#c07840'],[5,1,3,3,'#e0a060'],[7,3,3,1,'#c07840'],[6,2,1,1,'#d23a3a']]}),
    angel:a=>({l:'floor',w:11,h:14,r:[[4,0,3,1,'#f8d030'],[4,2,3,3,'#f8d0a8'],[3,5,5,8,a],[2,12,7,2,a],[0,5,3,5,'#f0f4ff'],[8,5,3,5,'#f0f4ff'],[4,1,3,1,'#f2c14a']]}),
    garland:a=>({l:'wall',w:26,h:6,r:[[0,0,26,2,'#2f7a3c'],[0,1,2,3,'#2f7a3c'],[24,1,2,3,'#2f7a3c'],[4,2,4,2,'#2f7a3c'],[11,3,4,2,'#2f7a3c'],[18,2,4,2,'#2f7a3c'],[5,3,1,1,a],[13,4,1,1,a],[19,3,1,1,a],[1,4,1,2,a],[24,4,1,2,a]]}),
    snowmanGolf:()=>({l:'floor',w:14,h:17,r:[[3,7,6,10,'#ffffff'],[2,9,8,6,'#ffffff'],[4,2,4,5,'#ffffff'],[3,0,6,2,'#3870e0'],[4,-1,4,1,'#ffffff'],[5,4,2,1,'#f08030'],[3,7,6,1,'#3870e0'],[10,5,1,11,'#c0c0c8'],[10,15,3,2,'#606068'],[9,8,2,1,'#c0c0c8'],[6,3,1,1,K],[4,3,1,1,K]]}),
    sled:a=>({l:'floor',w:18,h:8,r:[[1,1,14,3,a],[0,0,2,2,a],[2,4,1,2,'#909098'],[12,4,1,2,'#909098'],[0,6,17,1,'#909098'],[16,4,2,2,'#909098'],[3,2,10,1,'#ffffff']]}),
    penguin:a=>({l:'floor',w:9,h:12,r:[[2,0,5,4,K],[1,3,7,8,K],[3,4,3,6,'#ffffff'],[3,1,1,1,'#ffffff'],[5,1,1,1,'#ffffff'],[4,3,1,1,'#f8a030'],[1,4,7,1,a],[6,5,2,2,a],[2,11,2,1,'#f8a030'],[5,11,2,1,'#f8a030']]}),
    soldier:a=>({l:'floor',w:7,h:17,r:[[2,0,3,4,K],[2,4,3,2,'#f8d0a8'],[1,6,5,6,a],[1,8,5,1,'#f8d030'],[3,6,1,6,'#ffffff'],[1,12,2,5,'#202028'],[4,12,2,5,'#202028'],[0,7,1,4,a],[6,7,1,4,a]]}),
    drum:a=>({l:'floor',w:10,h:9,r:[[0,2,10,7,a],[0,2,10,1,'#ffffff'],[0,8,10,1,'#ffffff'],[1,3,1,5,'#f8d030'],[4,3,1,5,'#f8d030'],[7,3,1,5,'#f8d030'],[2,0,1,3,'#c8a050'],[7,0,1,3,'#c8a050']]}),
    skates:()=>({l:'wall',w:12,h:11,r:[[2,0,1,3,'#8a5a32'],[9,0,1,3,'#8a5a32'],[1,3,4,6,'#ffffff'],[7,3,4,6,'#ffffff'],[1,9,5,1,'#c0c0c8'],[7,9,5,1,'#c0c0c8'],[2,4,1,4,'#d23a3a'],[8,4,1,4,'#d23a3a']]}),
    reindeer:(nose)=>({l:'floor',w:16,h:15,r:[[3,7,10,4,'#a06a3a'],[3,11,2,4,'#7a4a2c'],[11,11,2,4,'#7a4a2c'],[11,3,4,5,'#a06a3a'],[14,5,2,2,nose],[12,4,1,1,K],[11,0,1,3,'#6a4a2c'],[13,0,1,3,'#6a4a2c'],[10,0,1,1,'#6a4a2c'],[14,0,1,1,'#6a4a2c'],[2,7,2,2,'#f0e8d8'],[5,8,6,1,'#d23a3a'],[7,8,1,2,'#f8d030']]}),
    gifts:(a,b,c)=>({l:'floor',w:15,h:14,r:[[0,6,9,8,a],[4,6,1,8,'#ffffff'],[0,9,9,1,'#ffffff'],[8,8,7,6,b],[11,8,1,6,'#f8d030'],[2,1,7,5,c],[5,1,1,5,'#ffffff'],[4,0,1,1,'#ffffff'],[6,0,1,1,'#ffffff']]}),
    lantern:a=>({l:'floor',w:7,h:12,r:[[3,0,1,2,K],[1,2,5,1,a],[1,3,5,7,'#ffe48a'],[1,3,1,7,a],[5,3,1,7,a],[0,10,7,2,a]],glow:[3,6]}),
    igloo:()=>({l:'floor',w:22,h:12,r:[[4,2,14,10,'#f0f6ff'],[2,5,18,7,'#f0f6ff'],[7,0,8,3,'#f0f6ff'],[8,7,6,5,'#2a3a5a'],[2,8,18,1,'#c8d8e8'],[4,4,14,1,'#c8d8e8'],[11,2,1,3,'#c8d8e8'],[6,5,1,3,'#c8d8e8'],[15,5,1,3,'#c8d8e8']]}),
    bells:a=>({l:'wall',w:12,h:11,r:[[1,4,4,5,a],[0,8,6,1,a],[7,4,4,5,a],[6,8,6,1,a],[2,9,2,2,'#a07020'],[8,9,2,2,'#a07020'],[3,0,6,3,'#d23a3a'],[5,2,2,2,'#2f7a3c']]}),
    star:a=>({l:'wall',w:11,h:11,r:[[5,0,1,11,a],[0,5,11,1,a],[4,2,3,7,a],[2,4,7,3,a],[3,3,5,5,a],[5,4,1,2,'#ffffff']],glow:[5,5]}),
    santaPlane:()=>({l:'floor',w:20,h:13,r:[[9,9,2,4,'#606060'],[6,12,8,1,K],[2,4,15,4,'#d23a3a'],[16,3,3,3,'#d23a3a'],[7,0,4,10,'#ffffff'],[0,5,2,2,'#c0c0c0'],[12,2,3,2,'#f8d0a8'],[12,0,3,2,'#d23a3a'],[15,0,1,1,'#ffffff'],[3,5,1,1,'#f8d030'],[5,5,1,1,'#f8d030']]}),
    globe:a=>({l:'floor',w:9,h:11,r:[[1,0,7,7,'#cfe8f8'],[2,4,5,2,'#ffffff'],[3,2,3,3,'#2f8a4c'],[4,1,1,1,'#ffd23a'],[2,1,1,1,'#ffffff'],[6,3,1,1,'#ffffff'],[0,7,9,4,a],[1,8,7,1,'#f8d030']]}),
    polar:()=>({l:'floor',w:17,h:11,r:[[2,3,12,6,'#f8f8f0'],[12,1,5,5,'#f8f8f0'],[12,0,2,2,'#f8f8f0'],[15,3,1,1,K],[16,4,1,1,K],[2,9,3,2,'#f0f0e8'],[10,9,3,2,'#f0f0e8'],[11,4,3,1,'#d23a3a'],[11,5,1,3,'#d23a3a']]}),
    elf:a=>({l:'floor',w:9,h:15,r:[[3,0,3,2,a],[6,1,2,1,a],[8,2,1,1,'#ffffff'],[2,2,5,1,'#d23a3a'],[2,3,5,4,'#f8d0a8'],[1,4,1,2,'#f8d0a8'],[7,4,1,2,'#f8d0a8'],[2,7,5,5,a],[2,9,5,1,K],[2,12,2,3,'#d23a3a'],[5,12,2,3,'#d23a3a'],[3,5,1,1,K],[5,5,1,1,K]]}),
    mistletoe:()=>({l:'wall',w:9,h:10,r:[[4,0,1,4,'#d23a3a'],[3,0,3,1,'#d23a3a'],[1,4,3,3,'#3d8a54'],[5,4,3,3,'#3d8a54'],[3,6,3,3,'#2f7a3c'],[4,5,1,1,'#ffffff'],[3,7,1,1,'#ffffff'],[5,7,1,1,'#ffffff']]}),
    lights:a=>({l:'wall',w:26,h:5,r:[[0,1,26,1,'#2f6a4c'],[0,0,1,2,'#2f6a4c'],[25,0,1,2,'#2f6a4c']],strand:a}),
    pinecones:()=>({l:'floor',w:12,h:7,r:[[0,5,12,2,'#c8a050'],[1,1,3,4,'#7a4a2c'],[5,0,3,5,'#8a5a32'],[9,2,3,3,'#7a4a2c'],[2,2,1,1,'#a06a3a'],[6,1,1,1,'#a06a3a'],[6,3,1,1,'#a06a3a'],[10,3,1,1,'#a06a3a'],[4,0,1,1,'#ffffff'],[8,1,1,1,'#ffffff']]}),
    birdhouseX:()=>({l:'floor',w:11,h:19,r:[[5,9,1,10,'#8a5a32'],[3,18,5,1,'#6a4a2c'],[1,4,9,6,'#d23a3a'],[0,2,11,3,'#ffffff'],[2,0,7,2,'#ffffff'],[4,6,3,3,'#4a3020'],[2,4,1,1,'#2f7a3c'],[8,4,1,1,'#2f7a3c'],[1,1,1,1,'#e8d040'],[0,1,1,1,'#f08040']]}),
    wreathBird:()=>({l:'wall',w:13,h:13,r:[[3,0,7,2,'#2f7a3c'],[1,1,3,3,'#2f7a3c'],[9,1,3,3,'#2f7a3c'],[0,3,3,7,'#2f7a3c'],[10,3,3,7,'#2f7a3c'],[1,9,3,3,'#2f7a3c'],[9,9,3,3,'#2f7a3c'],[3,11,7,2,'#2f7a3c'],[9,2,3,3,'#e8d040'],[11,2,1,1,'#f08040'],[9,1,1,1,'#c0c0c0'],[5,10,3,3,'#d23a3a']]}),
  };
  const X=(n,o,t)=>({n,o,...t});
  const XMAS={
    j_corona:X('Corona roja','javiera',T.wreath('#2f7a3c','#3d9a4c','#d23a3a')),j_calce:X('Calcetín rojo','javiera',T.stocking('#d23a3a','#ffffff')),
    j_jengibre:X('Casita de jengibre','javiera',T.ginger()),j_galleta:X('Galleta de jengibre','javiera',T.gingerMan()),
    j_velas:X('Velas de Navidad','javiera',T.candles('#d23a3a')),j_viejito:X('Viejito Pascuero','javiera',T.santa()),
    j_oso:X('Oso de peluche','javiera',T.teddy('#a8704a')),j_caballito:X('Caballito de balancín','javiera',T.horse()),
    j_tren:X('Tren de juguete','javiera',T.train('#d23a3a')),j_flor:X('Flor de Pascua','javiera',T.poinsettia('#d23a3a')),
    j_letrero:X('Letrero Feliz Navidad','javiera',T.sign('FELIZ NAVIDAD','#d23a3a')),j_cocoa:X('Chocolate caliente','javiera',T.cocoa()),
    j_galletas:X('Plato de galletas','javiera',T.cookies()),j_angel:X('Angelito','javiera',T.angel('#ffffff')),j_guirnalda:X('Guirnalda dorada','javiera',T.garland('#f8d030')),
    v_corona:X('Corona azul','vicente',T.wreath('#2a6a44','#3d8a54','#3870e0')),v_calce:X('Calcetín azul','vicente',T.stocking('#3870e0','#f8d030')),
    v_golfista:X('Mono de nieve golfista','vicente',T.snowmanGolf()),v_trineo:X('Trineo rojo','vicente',T.sled('#d23a3a')),
    v_pinguino:X('Pingüino con bufanda','vicente',T.penguin('#d23a3a')),v_soldado:X('Soldadito azul','vicente',T.soldier('#3870e0')),
    v_tambor:X('Tambor','vicente',T.drum('#d23a3a')),v_patines:X('Patines de hielo','vicente',T.skates()),
    v_reno:X('Reno','vicente',T.reindeer('#202028')),v_regalos:X('Regalos apilados','vicente',T.gifts('#3870e0','#d23a3a','#40b050')),
    v_farol:X('Farolito rojo','vicente',T.lantern('#d23a3a')),v_iglu:X('Iglú','vicente',T.igloo()),
    v_campanas:X('Campanas doradas','vicente',T.bells('#f2c14a')),v_estrella:X('Estrella dorada','vicente',T.star('#f2c14a')),v_letrero:X('Letrero Ho Ho Ho','vicente',T.sign('HO HO HO','#2f7a3c')),
    d_avion:X('Avión del Viejito','dani',T.santaPlane()),d_calce:X('Calcetín verde','dani',T.stocking('#2f8a4c','#d23a3a')),
    d_rudolf:X('Reno nariz roja','dani',T.reindeer('#e02828')),d_trineo:X('Trineo azul','dani',T.sled('#3870e0')),
    d_soldado:X('Soldadito rojo','dani',T.soldier('#d23a3a')),d_cascanueces:X('Cascanueces','dani',T.soldier('#2f8a4c')),
    d_luces:X('Luces de colores','dani',T.lights('multi')),d_farol:X('Farolito dorado','dani',T.lantern('#c8a050')),
    d_polar:X('Oso polar','dani',T.polar()),d_regalos:X('Regalos azules','dani',T.gifts('#3870e0','#80c0f0','#ffffff')),
    d_esfera:X('Esfera de nieve','dani',T.globe('#3870e0')),d_estrella:X('Estrella plateada','dani',T.star('#d8d8e8')),
    d_letrero:X('Letrero Navidad','dani',T.sign('NAVIDAD','#3870e0')),d_duende:X('Duende verde','dani',T.elf('#2f8a4c')),d_muerdago:X('Muérdago','dani',T.mistletoe()),
    m_casita:X('Casita de pájaros navideña','marion',T.birdhouseX()),m_corona:X('Corona con pajarito','marion',T.wreathBird()),
    m_calce:X('Calcetín rosado','marion',T.stocking('#f088b8','#ffffff')),m_pinguino:X('Pingüino rosado','marion',T.penguin('#f088b8')),
    m_duende:X('Duende rojo','marion',T.elf('#d23a3a')),m_flor:X('Flor de Pascua blanca','marion',T.poinsettia('#f8f0e8')),
    m_pinas:X('Piñas nevadas','marion',T.pinecones()),m_campanas:X('Campanas plateadas','marion',T.bells('#d8d8e8')),
    m_esfera:X('Esfera de nieve rosada','marion',T.globe('#f088b8')),m_cascanueces:X('Cascanueces verde','marion',T.soldier('#40b050')),
    m_velas:X('Velas blancas','marion',T.candles('#f8f0e8')),m_guirnalda:X('Guirnalda roja','marion',T.garland('#d23a3a')),
    m_luces:X('Luces cálidas','marion',T.lights('warm')),m_oso:X('Oso de peluche rosado','marion',T.teddy('#f0a0c0')),m_angel:X('Angelito dorado','marion',T.angel('#f2c14a')),
  };
  Object.entries(XMAS).forEach(([k,v])=>{v.cat='xmas';I[k]=v});
  // regalos del Calendario de Adviento (para todos, se ganan abriendo la puertita de cada día)
  const ADV={'2026-12-19':X('Trineo dorado','*',T.sled('#f2c14a')),'2026-12-20':X('Regalos dorados','*',T.gifts('#f2c14a','#d8d8e8','#d23a3a')),
    '2026-12-21':X('Reno de nariz dorada','*',T.reindeer('#ffd23a')),'2026-12-22':X('Farol mágico','*',T.lantern('#8a50d0')),
    '2026-12-23':X('Estrella fugaz','*',T.star('#fff0a0')),'2026-12-24':X('Cascanueces dorado','*',T.soldier('#f2c14a'))};
  Object.entries(ADV).forEach(([d,v])=>{v.cat='xmas';v.adv=d;I['adv_'+d.slice(8)]=v});
  // ---------- adornos para el gran árbol del patio ----------
  const ball=(a,b)=>({w:5,h:6,r:[[2,0,1,1,'#c8a050'],[1,1,3,1,a],[0,2,5,3,a],[1,5,3,1,a],[1,2,1,1,b||'#ffffff']]});
  const O=(n,o,t)=>({n,o,l:'orn',cat:'orn',...t});
  const ORN={
    o_j1:O('Bola roja','javiera',ball('#d23a3a')),o_j2:O('Bola dorada','javiera',ball('#f2c14a')),o_j3:O('Galletita','javiera',{w:5,h:6,r:[[1,0,3,2,'#c07840'],[0,2,5,2,'#c07840'],[1,4,1,2,'#c07840'],[3,4,1,2,'#c07840'],[2,2,1,1,'#ffffff']]}),
    o_j4:O('Botita de guagua','javiera',{w:5,h:6,r:[[2,0,1,1,'#c8a050'],[1,1,3,1,'#ffffff'],[1,2,3,3,'#f8a8c8'],[1,4,4,2,'#f8a8c8']]}),o_j5:O('Corazón','javiera',{w:5,h:5,r:[[0,0,2,2,'#e04870'],[3,0,2,2,'#e04870'],[0,1,5,2,'#e04870'],[1,3,3,1,'#e04870'],[2,4,1,1,'#e04870']]}),
    o_j6:O('Campanita','javiera',{w:5,h:6,r:[[2,0,1,1,'#d23a3a'],[1,1,3,3,'#f2c14a'],[0,4,5,1,'#f2c14a'],[2,5,1,1,'#a07020']]}),
    o_v1:O('Pelota de golf','vicente',ball('#ffffff','#d8d8d8')),o_v2:O('Pelota de tenis','vicente',ball('#d8f040','#ffffff')),o_v3:O('Bola azul','vicente',ball('#3870e0')),
    o_v4:O('Estrellita plateada','vicente',{w:5,h:5,r:[[2,0,1,5,'#e0e0f0'],[0,2,5,1,'#e0e0f0'],[1,1,3,3,'#e0e0f0']]}),o_v5:O('Trofeíto','vicente',{w:5,h:6,r:[[0,0,5,3,'#f2c14a'],[2,3,1,2,'#d8a030'],[1,5,3,1,'#6a4a2c']]}),
    o_v6:O('Bastón de caramelo','vicente',{w:4,h:7,r:[[1,0,2,1,'#ffffff'],[3,1,1,1,'#d23a3a'],[0,1,1,1,'#d23a3a'],[0,2,1,5,'#ffffff'],[0,3,1,1,'#d23a3a'],[0,5,1,1,'#d23a3a']]}),
    o_d1:O('Avioncito','dani',{w:7,h:5,r:[[0,2,7,1,'#f0f0f0'],[3,0,1,5,'#d0d0d8'],[6,1,1,1,'#e04848'],[1,2,1,1,'#5090d0']]}),o_d2:O('Bola verde','dani',ball('#2f9a4c')),o_d3:O('Estrella dorada','dani',{w:5,h:5,r:[[2,0,1,5,'#f8d030'],[0,2,5,1,'#f8d030'],[1,1,3,3,'#f8d030']]}),
    o_d4:O('Copo de nieve','dani',{w:5,h:5,r:[[2,0,1,5,'#ffffff'],[0,2,5,1,'#ffffff'],[0,0,1,1,'#ffffff'],[4,0,1,1,'#ffffff'],[0,4,1,1,'#ffffff'],[4,4,1,1,'#ffffff'],[1,1,3,3,'#cfe8f8']]}),
    o_d5:O('Nubecita','dani',{w:6,h:4,r:[[1,0,3,1,'#ffffff'],[0,1,6,2,'#ffffff'],[1,3,4,1,'#e0ecf8']]}),o_d6:O('Globo aerostático','dani',{w:5,h:7,r:[[1,0,3,1,'#e04848'],[0,1,5,3,'#e04848'],[2,1,1,3,'#f8d030'],[1,4,3,1,'#e04848'],[2,5,1,1,'#8a5a32'],[1,6,3,1,'#8a5a32']]}),
    o_m1:O('Ninfita','marion',{w:5,h:6,r:[[2,0,1,1,'#f0d040'],[1,1,3,2,'#f0d040'],[1,2,1,1,'#f07830'],[1,3,4,2,'#9098a8'],[3,5,2,1,'#9098a8']]}),o_m2:O('Pajarito rojo','marion',{w:6,h:4,r:[[1,0,3,3,'#d23a3a'],[4,1,2,1,'#f8a030'],[0,2,2,2,'#a02828'],[2,1,1,1,K]]}),
    o_m3:O('Pluma','marion',{w:3,h:7,r:[[1,0,1,7,'#c0c0c8'],[0,1,1,4,'#e0e0e8'],[2,1,1,4,'#e0e0e8'],[1,0,1,2,'#f0d040']]}),o_m4:O('Bola rosada','marion',ball('#f088b8')),
    o_m5:O('Piñita','marion',{w:4,h:6,r:[[1,0,2,1,'#2f7a3c'],[0,1,4,4,'#8a5a32'],[1,5,2,1,'#8a5a32'],[1,2,1,1,'#ffffff']]}),o_m6:O('Campanita plateada','marion',{w:5,h:6,r:[[2,0,1,1,'#2f7a3c'],[1,1,3,3,'#d8d8e8'],[0,4,5,1,'#d8d8e8'],[2,5,1,1,'#909098']]}),
    punta:O('Estrella de la punta (para todos)','*',{w:9,h:9,r:[[4,0,1,9,'#ffd23a'],[0,4,9,1,'#ffd23a'],[3,2,3,5,'#ffd23a'],[2,3,5,3,'#ffd23a'],[4,3,1,2,'#ffffff']],glow:[4,4]}),
  };
  Object.entries(ORN).forEach(([k,v])=>I[k]=v);
  Object.values(I).forEach(v=>{if(!v.cat)v.cat='mine'});
  // árbol grande del patio
  const TREE={x:150,top:14,base:110};
  const treeHalf=y=>2+(y-TREE.top)/(TREE.base-TREE.top)*28;
  const OWN=(o,cat)=>Object.entries(I).filter(([k,v])=>(v.o===o||v.o==='*')&&!v.adv&&(!cat||v.cat===cat)).map(([k])=>k);
  // cosas que llegan día a día: 10 el primer día y 5 más cada día (mezclando Navidad, adornos y cosas propias)
  const START='2026-12-19';
  function order(o){const a=OWN(o,'xmas'),b=OWN(o,'orn'),m=OWN(o,'mine'),out=[];const L=[a,b,m,a];let i=0;while(a.length||b.length||m.length){const q=L[i%4];if(q.length)out.push(q.shift());i++}return out}
  function dayIdx(day){return Math.max(0,Math.round((Date.parse(day+'T12:00:00Z')-Date.parse(START+'T12:00:00Z'))/864e5))}
  function unlocked(o,day,advDays){const ord=order(o),n=Math.min(ord.length,10+5*dayIdx(day));const s=new Set(ord.slice(0,n));(advDays||[]).forEach(d=>{const k='adv_'+d.slice(8);if(I[k])s.add(k)});return s}
  function nextCount(o,day){const ord=order(o),n=10+5*dayIdx(day);return Math.max(0,Math.min(5,ord.length-n))}
  function draw(g,id,x,y,T,flip,alpha){
    const it=I[id];if(!it)return;const L=Math.round(x-it.w/2),Tp=Math.round(y-it.h);
    g.save();if(alpha!=null)g.globalAlpha=alpha;
    if(flip){g.translate(L*2+it.w,0);g.scale(-1,1)}
    for(const [rx,ry,rw,rh,c] of it.r){g.fillStyle=c;g.fillRect(L+rx,Tp+ry,rw,rh)}
    if(it.wave){g.fillStyle=it.r[1][4];const k=Math.floor(T*6)%2;g.fillRect(L+it.r[1][0]+it.r[1][2]-1,Tp+it.r[1][1]+k,1,1)}
    if(it.lights){const cols=['#e04848','#f8d030','#3870e0','#40b050','#f088b8'];
      if(id==='pista')for(let i=0;i<6;i++){g.fillStyle=(Math.floor(T*6)%6===i)?'#ffffff':'#f8d030';g.fillRect(L+1+i*4,Tp,2,1)}
      else for(let i=0;i<6;i++){g.fillStyle=(Math.floor(T*2+i)%3)?cols[i%5]:'#ffffff';g.fillRect(L+2+(i*5)%11,Tp+4+i*2,1,1)}}
    if(it.txt){g.font='800 4px Nunito, sans-serif';g.textAlign='center';g.fillStyle='#ffffff';g.fillText(it.txt,L+it.w/2,Tp+6.2)}
    if(it.strand){const cols=it.strand==='warm'?['#ffd870','#ffb040','#fff0b0']:['#e04848','#f8d030','#3870e0','#40b050','#f088b8'];for(let i=0;i<8;i++){g.fillStyle=(Math.floor(T*3+i)%3)?cols[i%cols.length]:'#ffffff';g.fillRect(L+1+i*3,Tp+2+(i%2),2,2)}}
    if(it.flick){g.fillStyle=Math.sin(T*12)>0?'#fff2a0':'#ffb030';g.fillRect(L+5,Tp,2,1)}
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
    // gran árbol del patio
    for(let k=0;k<5;k++){const top=TREE.top+k*18,yb=top+24,half=treeHalf(yb);g.fillStyle=k%2?'#1f6a3c':'#24784a';g.beginPath();g.moveTo(TREE.x,top);g.lineTo(TREE.x-half,yb);g.lineTo(TREE.x+half,yb);g.fill();g.fillStyle='#185a32';g.beginPath();g.moveTo(TREE.x,top+2);g.lineTo(TREE.x+half-2,yb);g.lineTo(TREE.x+2,yb);g.fill();for(let x=-half+2;x<half-1;x+=3)R(TREE.x+x,yb-1,2,1,'#ffffff')}
    R(TREE.x-3,TREE.base+2,6,6,'#6a3a20');R(TREE.x-9,TREE.base+6,18,3,'#ffffff');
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
  function clampOrn(id,x,y){const it=I[id];if(id==='punta')return{x:TREE.x,y:TREE.top+4};
    y=Math.max(TREE.top+10,Math.min(TREE.base,y));const yc=y-it.h/2,hw=treeHalf(yc)-it.w/2-1;return{x:Math.max(TREE.x-hw,Math.min(TREE.x+hw,x)),y}}
  window.HOME={I,OWN,draw,icon,bg,clampOrn,TREE,unlocked,nextCount,order,WALL:{x0:4,x1:92,y0:14,y1:84}};
})();
