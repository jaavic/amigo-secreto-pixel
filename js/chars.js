// Personajes chibi en pixel art + catálogo de ropa navideña.
// Lo usan la plataforma y los juegos (games/*.html cargan ../js/chars.js).
const CHAR=(()=>{
  const W=16,H=24;
  // ---------- cuerpo base (frente) ----------
  const BASE=[
    "................","................","................","................","................","................",
    "....oooooooo....",
    "...ohhhhhhhho...",
    "..ohhhhhhhhhho..",
    "..ohhhhhhhhhho..",
    "..ohssssssssho..",
    "..ossessssesso..",
    "..osssssssssso..",
    "..oscssmmsscso..",
    "...osssssssso...",
    "....oooooooo....",
    "...obbbbbbbbo...",
    "..obbbbbbbbbbo..",
    ".osbbbbbbbbbbso.",
    ".osbbbbbbbbbbso.",
    "..obbbbbbbbbbo..",
    "...ollloollloo..",
    "...ollo..ollo...",
    "...offo..offo..."];
  // ---------- peinados (se superponen) ----------
  const HAIR={
    corto:{},
    largo:{10:"..h..........h..",11:".oh..........ho.",12:".oh..........ho.",13:".oh..........ho.",14:".ohh........hho.",15:".ohh........hho.",16:"..oh........ho..",17:"..o..........o.."},
    mono:{3:"......oooo......",4:".....ohhhho.....",5:".....ohhhho.....",6:"....oooooooo...."},
    rulos:{5:"....o.o..o.o....",6:"...ohohhohoho...",7:"..ohhhhhhhhhho..",8:".ohhhhhhhhhhhho.",9:".ohhhhhhhhhhhho.",10:".oh..........ho.",11:".oh..........ho.",12:"..h..........h.."},
    cola:{8:"..ohhhhhhhhhhoo.",9:"..ohhhhhhhhhhhho",10:"..ohssssssssohho",11:"..ossessssesso.h",12:"..osssssssssso.h",13:"..oscssmmsscso.."}};
  // ---------- ropa ----------
  // cada prenda: slot, nombre, filas superpuestas {fila:"16 chars"}, colores propios
  const IP={r:'#d23a3a',R:'#8a1c2c',w:'#ffffff',W:'#e8eef4',g:'#2f9a4c',G:'#1c5c30',y:'#f8c830',Y:'#c89818',k:'#8a5a30',K:'#3a2418',n:'#ff3030',p:'#f8a0c8',P:'#d86098',B:'#3870e0',L:'#a8d8f8',t:'#2a2a3a',c:'#c89058',x:'#f0c888'};
  const ITEMS={
    gorro_santa:{slot:'head',n:'Gorro de Viejito Pascuero',rows:{0:"...........ww...",1:"..........wwr...",2:".........rrr....",3:".......rrrrr....",4:"......rrrrrrr...",5:".....rrrrrrrr...",6:"...wwwwwwwwwww..",7:"..wwwwwwwwwwwww."}},
    cuernos_reno:{slot:'head',n:'Cuernos de reno',rows:{0:"..k.k......k.k..",1:"..kkk......kkk..",2:"...k.k....k.k...",3:"...kk......kk...",4:"....k......k....",5:"....kk....kk....",6:"....rrrrrrrr...."}},
    gorro_duende:{slot:'head',n:'Gorro de duende',rows:{0:"............y...",1:"...........gg...",2:"..........ggg...",3:"........gggg....",4:"......ggggg.....",5:".....gggggg.....",6:"....rrrrrrrr....",7:"...rrrrrrrrrr..."}},
    gorro_lana:{slot:'head',n:'Gorro de lana',rows:{2:".......ww.......",3:"......wwww......",4:".....BBBBBB.....",5:"....BBBBBBBB....",6:"...BBwwBBwwBB...",7:"..BBBBBBBBBBBB..",8:"..wwwwwwwwwwww.."}},
    corona_acebo:{slot:'head',n:'Corona de acebo',rows:{4:".....r....r.....",5:"....grg..grg....",6:"...gggggggggg...",7:"..g..........g.."}},
    orejeras:{slot:'head',n:'Orejeras rosadas',rows:{5:"....PPPPPPPP....",6:"...P........P...",7:"..P..........P..",8:".pp..........pp.",9:"pppp........pppp",10:"pppp........pppp",11:".pp..........pp."}},
    estrella:{slot:'head',n:'Cintillo estrella',rows:{0:".......y........",1:"......yyy.......",2:"....yyyyyyy.....",3:".....yyyyy......",4:".....yy.yy......",5:"................",6:"...kkkkkkkkkk..."}},
    gorro_jengibre:{slot:'head',n:'Gorro de chef galleta',rows:{1:".....wwwwww.....",2:"....wwwwwwww....",3:"....wwwwwwww....",4:".....wwwwww.....",5:".....wwwwww.....",6:"....cccccccc...."}},
    nariz_reno:{slot:'face',n:'Nariz de reno',rows:{12:".......nn.......",13:"......onno......"}},
    lentes_estrella:{slot:'face',n:'Lentes de estrella',rows:{10:"....yyy..yyy....",11:"....yeyyyyey....",12:"....yyy..yyy...."}},
    barba_santa:{slot:'face',n:'Barba de Pascuero',rows:{12:"..w..........w..",13:"..wwwwwmmwwwww..",14:"...wwwwwwwwww...",15:"....wwwwwwww....",16:".....wwwwww....."}},
    gafas_nieve:{slot:'face',n:'Antiparras de nieve',rows:{10:"..tttttttttttt..",11:"..tLLLtttLLLtt..",12:"...tttt..tttt..."}},
    mejillas:{slot:'face',n:'Mejillas de frío',rows:{12:"...pp......pp...",13:"...pp......pp..."}},
    bufanda_roja:{slot:'neck',n:'Bufanda roja',rows:{15:"...rrrrrrrrrr...",16:"...rRrRrRrRrr...",17:".........rr.....",18:".........rR....."}},
    bufanda_verde:{slot:'neck',n:'Bufanda verde',rows:{15:"...gggggggggg...",16:"...gGgGgGgGgg...",17:".........gg.....",18:".........gG....."}},
    bufanda_rayas:{slot:'neck',n:'Bufanda a rayas',rows:{15:"...rwrwrwrwrw...",16:"...wrwrwrwrwr...",17:".........rw.....",18:".........wr....."}},
    collar_luces:{slot:'neck',n:'Collar de luces',rows:{15:"...tttttttttt...",16:"...y.r.g.B.y.r.."}},
    sueter_rojo:{slot:'body',n:'Suéter navideño rojo',body:'#d23a3a',rows:{17:"..o.w.w.w.w.wo..",18:".os.wwwwwwww.so.",19:".osw.w.w.w.w.so."}},
    sueter_arbol:{slot:'body',n:'Suéter con arbolito',body:'#8a1c2c',rows:{16:".......y........",17:"......ggg.......",18:".....ggrgg......",19:"....ggggyggg....",20:".......kk......."}},
    chaqueta_duende:{slot:'body',n:'Chaqueta de duende',body:'#2f9a4c',rows:{16:"...oyGGGGGGyo...",17:"..obbbbybbbbbo..",19:".osbbbbbybbbbso.",20:"..oKKKKyyKKKKo.."}},
    traje_santa:{slot:'body',n:'Traje de Viejito Pascuero',body:'#d23a3a',legs:'#d23a3a',feet:'#2a2a3a',rows:{16:"...owwwwwwwwo...",17:"..obbbbwwbbbbo..",18:".osbbbbwwbbbbso.",19:".oKKKKKyyKKKKKo.",20:"..owwwwwwwwwwo.."}},
    chaleco_jengibre:{slot:'body',n:'Chaleco galleta de jengibre',body:'#c07838',rows:{17:"..ow.w.w.w.w.o..",18:".os....w.....so.",19:".os....w.....so.",20:"..ow.w.w.w.w.o.."}},
    sueter_reno:{slot:'body',n:'Suéter de reno',body:'#3058a8',rows:{16:"...o.k....k.o...",17:"..o..kk..kk..o..",18:".os...kkkk...so.",19:".os...knnk...so.",20:"..o.w.w.w.w..o.."}},
    baston:{slot:'hand',n:'Bastón de caramelo',rows:{13:"..............ww",14:".............r.r",15:"...............w",16:"...............r",17:"...............w",18:"...............r",19:"...............w"}},
    taza:{slot:'hand',n:'Taza de chocolate',rows:{15:".............w.w",16:"..............w.",17:".............rrr",18:".............rKr",19:".............rrr"}},
    campana:{slot:'hand',n:'Campanita dorada',rows:{16:"..............r.",17:".............yyy",18:".............yyy",19:"............yyyy",20:"..............Y."}},
    regalito:{slot:'hand',n:'Regalito',rows:{15:".............yry",16:"............ryr.",17:"............rrrr",18:"............yyyy",19:"............rrrr",20:"............rrrr"}},
    farol:{slot:'hand',n:'Farolito',rows:{14:"..............t.",15:".............ttt",16:".............tyt",17:".............yYy",18:".............tyt",19:".............ttt"}},
  };
  const SLOTS=[['head','Cabeza'],['face','Cara'],['neck','Cuello'],['body','Cuerpo'],['hand','Mano']];
  const SKINS=['#f8d8b8','#f0c090','#d09868','#8a5a38'];
  const HAIRS=['#2a1c14','#7a4a28','#c08848','#e8c060','#b04020','#9098a8'];
  const STYLES=[['corto','Corto'],['largo','Largo'],['mono','Moño'],['rulos','Rulos'],['cola','Cola']];
  const SHIRTS=['#e04848','#40b050','#3870e0','#f878b8','#f8a830','#8858c8'];
  const DEFAULT={
    javiera:{skin:0,hair:1,style:'largo',shirt:0},
    vicente:{skin:1,hair:1,style:'corto',shirt:1},
    dani:{skin:1,hair:0,style:'corto',shirt:2},
    marion:{skin:0,hair:2,style:'largo',shirt:3}};
  const norm=(look,pid)=>({...(DEFAULT[pid]||DEFAULT.dani),...(look||{})});
  const cache=new Map();
  // opts: back (de espaldas), blink, mouth:'o'
  function sprite(look,opts={}){
    const L=norm(look),key=JSON.stringify([L,opts]);if(cache.has(key))return cache.get(key);
    let rows=BASE.slice();
    const put=(over)=>{for(const y in over){const r=over[y];rows[y]=rows[y].split('').map((c,x)=>r[x]&&r[x]!=='.'?r[x]:c).join('')}};
    if(opts.back){for(let y=10;y<=14;y++)rows[y]=rows[y].replace(/[secm]/g,'h')}
    if(L.style&&HAIR[L.style])put(HAIR[L.style]);
    if(opts.blink)rows[11]=rows[11].replace(/e/g,'o');
    if(opts.mouth==='o')rows[13]=rows[13].replace('mm','oo');
    const item=s=>L[s]&&ITEMS[L[s]];
    const pal={o:'#2a2026',s:SKINS[L.skin]||SKINS[0],h:HAIRS[L.hair]||HAIRS[0],e:'#2a2026',m:'#c04848',c:'#f4a0a0',b:SHIRTS[L.shirt]||SHIRTS[0],l:'#3a3a58',f:'#2a2026',...IP};
    const body=item('body');if(body){pal.b=body.body;if(body.legs)pal.l=body.legs;if(body.feet)pal.f=body.feet}
    const order=opts.back?['body','neck','hand','head']:['body','neck','face','hand','head'];
    const over={};order.forEach(s=>{const it=item(s);if(it){if(s==='body'||!opts.back||s!=='face')put(it.rows)}});
    // pintar
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
    rows.forEach((r,y)=>{for(let x=0;x<W;x++){const k=r[x];if(!k||k==='.')continue;const col=pal[k];if(!col)continue;g.fillStyle=col;g.fillRect(x,y,1,1)}});
    cache.set(key,c);return c;
  }
  // mini-ícono de una prenda sola (para el ropero)
  function itemIcon(id){
    const it=ITEMS[id];if(!it)return null;const key='icon:'+id;if(cache.has(key))return cache.get(key);
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
    // silueta tenue
    g.globalAlpha=.18;g.drawImage(sprite({skin:0,hair:5,style:'corto',shirt:5}),0,0);g.globalAlpha=1;
    const pal={...IP,b:it.body||'#888',o:'#2a2026',e:'#2a2026',m:'#c04848',s:'#f0c090',l:it.legs||'#3a3a58'};
    for(const y in it.rows){const r=it.rows[y];for(let x=0;x<W;x++){const k=r[x];if(!k||k==='.')continue;g.fillStyle=pal[k]||'#888';g.fillRect(x,+y,1,1)}}
    if(it.body){g.fillStyle=it.body;for(let y=16;y<=20;y++)for(let x=3;x<13;x++){if(!it.rows[y]||it.rows[y][x]==='.'||it.rows[y][x]==='b')g.fillRect(x,y,1,1)}for(const y in it.rows){const r=it.rows[y];for(let x=0;x<W;x++){const k=r[x];if(!k||k==='.'||k==='b'||k==='s'||k==='o')continue;g.fillStyle=pal[k]||'#888';g.fillRect(x,+y,1,1)}}}
    cache.set(key,c);return c;
  }
  // regalo pixel
  function giftCanvas(open=0){
    const c=document.createElement('canvas');c.width=20;c.height=20;const g=c.getContext('2d'),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
    const lift=Math.round(open*6);
    R(2,9,16,10,'#2a2026');R(3,10,14,8,'#d23a3a');R(9,10,2,8,'#f8c830');R(3,10,14,1,'#e86060');
    R(1,6-lift,18,4,'#2a2026');R(2,7-lift,16,2,'#e04848');R(9,7-lift,2,2,'#f8c830');
    R(5,3-lift,4,3,'#f8c830');R(11,3-lift,4,3,'#f8c830');R(6,4-lift,2,1,'#c89818');R(12,4-lift,2,1,'#c89818');R(8,5-lift,4,2,'#c89818');
    return c;
  }
  return{W,H,ITEMS,SLOTS,SKINS,HAIRS,STYLES,SHIRTS,DEFAULT,sprite,itemIcon,giftCanvas,norm};
})();
if(typeof window!=='undefined')window.CHAR=CHAR;
