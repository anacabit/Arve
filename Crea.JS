(()=>{
const CLAVES=[ // borra la línea del número para anular
 'd8b3c603b6b2f7f6f2b7f304556db9f54b6360c4ba1d79b64924ba0c08f32c16', // 1
 '39ecb11be5f1a15592da205a5ea1d0a2d76f214909742cc3cc1296ef9cd81ad0', // 2
 '08f4e5327f0ceba174180160a9b8ad6d4d070fafc8b2f6c95d69ba213019a72c', // 3
 'b0260818d5bb1869b50462ec7f8e0f27dc1b7c28f3940599d01b04e4746dbe60', // 4
 'b91bcc3f560175b94c58fd71f52118e15fe3aa30d3338bbbbcb3ebc3acb7c886', // 5
 'f57e04bbc7b16d279ceba04d3595c7275bd4a07f15397d49a14100684d4ac992', // 6
 'c880e72fef07a17dd2221ee80383a3558d60c5d0eea45b046123ae1e7f99b135', // 7
 '94810db0c3eaee7fb92b64530460b0ae87944b6b285a5dc0f745c357c6a41e7e', // 8
 '64f62007afb78eeab9ccf20311bef5e8862942799c224f70bab21967d3914fe4', // 9
 '336453defa8adac8966e253bfb70a7f73769b9b50e7fbcfebe98f3a7e53e5412', // 10
 '6815307b99cce466f578f653bac57f026400f13ef42aca1130d25b62633728fc', // 11
 '641f0df217ea023ced99f024ec259189d8967d5c9919dd00b8d02f1492411c50', // 12
 '92f36b6574f54c0b0ba86c0db4f03ba1134e90e43cf4259975612c9133756ce9', // 13
 'ce71f7dca6eb1042151f92c75f6b68d181e1bea606256e1cee29c77f966851e8', // 14
 'd8465473bceb80de2e7cc93be297b6205742c37d1f5eba240ceefbbc3795e9b8', // 15
 'bb86e4b64c8269d9221821adc260640a793980da2cbe1b441a17d301502c6fb6', // 16
 '5a3c74ba0f3f16b2a0577c4aff22c70e68835870a451d8b560506058e8d63838', // 17
 '6464ea9eaea89545ce9ea82a34cb56599d80d381fac281926593b10514fc51d4', // 18
 '10cdd9936c218e0d422ec1af5579e7395d9925e0b299cc02cb636de416e003ec', // 19
 'a9f3940a8f8a924f4bb3103eea164b64ba264052d773d88c0b0983152829fbe9', // 20
];
const huella=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(n=>n.toString(16).padStart(2,'0')).join('');
const guardado='libro-clave';
try{if(CLAVES.includes(localStorage.getItem(guardado)))return}catch(e){}
const v=document.createElement('div');
v.style.cssText='position:fixed;inset:0;z-index:9999;background:#FFF8F0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center';
v.innerHTML='<h2>🔒 Mi Libro de Colorear</h2><p>Escribe tu clave</p><input type="text" autocomplete="off" style="font-size:1.4rem;padding:12px;text-align:center;width:100%;max-width:280px;border:3px solid #FF6B9D;border-radius:12px"><button style="font-size:1.2rem;padding:12px 30px;border:0;border-radius:14px;background:#2E7D32;color:white">Entrar</button><p style="color:#C62828"></p>';
document.body.appendChild(v);
v.querySelector('button').onclick=async()=>{
 const c=v.querySelector('input').value.trim().toUpperCase();
 const h=await huella(c);
 if(CLAVES.includes(h)){
  try{localStorage.setItem(guardado,h)}catch(e){}
  v.remove();
 }else v.querySelector('p:last-child').textContent='Clave incorrecta';
};
})();
/* ===== PALETA PASTEL ===== */
['#FFB3BA','#FFDFBA','#FFFFBA','#BAFFC9','#BAE1FF','#D5BAFF','#FFC8DD','#D7B899','#8D5524','#006D5B','#1E3A8A','#9E9E9E'].forEach(c=>{
 COLORS.push(c);
 const b=document.createElement('button');b.className='cbtn';b.style.background=c;
 b.onclick=()=>{
  isEraser=false;currentColor=c;
  document.querySelectorAll('.cbtn').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');
  const e=document.getElementById('btn-borra');e.style.opacity='1';e.querySelector('span').textContent='🩹';
 };
 document.getElementById('palette').appendChild(b);
});

/* ===== INSTRUCCIONES ===== */
(()=>{
const boton=document.createElement('button');
boton.textContent='❓ Cómo usar';
boton.style.cssText='margin-top:6px;border:0;background:white;color:#E91E63;padding:8px 16px;border-radius:20px;font-weight:bold';
document.querySelector('header').appendChild(boton);
const v=document.createElement('div');
v.style.cssText='display:none;position:fixed;inset:0;z-index:800;background:#FFF8F0;overflow:auto;padding:20px;line-height:1.7;color:#333';
v.innerHTML=`<h2>🎨 Cómo usar</h2><ol style="padding-left:22px">
<li>Toca un dibujo de la fila de arriba.</li>
<li>Arrastra las piezas hasta que se vea como el modelo.</li>
<li>Toca <b>Pintar</b>, elige un color y toca una zona.</li>
<li>Toca fuera del dibujo para pintar el fondo.</li>
<li>Toca <b>📐</b> para crear con figuras y lápiz.</li>
<li>En 📐, toca <b>Fondo</b> para pintar la hoja y <b>Al libro</b> para colorear tu creación.</li>
<li>Toca <b>Guardar</b> para tener tu obra en el teléfono.</li></ol>
<h2>📱 Cómo instalar</h2><ol style="padding-left:22px">
<li>Abre el enlace en <b>Chrome</b>.</li>
<li>Escribe tu clave.</li>
<li>Toca <b>Instalar App</b>. Si no aparece, toca <b>⋮</b> y elige <b>Instalar aplicación</b> o <b>Agregar a la pantalla principal</b>.</li>
<li>Abre el ícono nuevo en tu pantalla de inicio.</li></ol>
<button style="width:100%;padding:14px;border:0;border-radius:14px;background:#2E7D32;color:white;font-size:1.1rem">¡A pintar!</button>`;
document.body.appendChild(v);
boton.onclick=()=>v.style.display='block';
v.querySelector('button').onclick=()=>v.style.display='none';
})();

/* ===== DIBUJOS NUEVOS ===== */
(()=>{
const C=(cx,cy,r)=>({t:'circle',a:{cx,cy,r}});
const E=(cx,cy,rx,ry)=>({t:'ellipse',a:{cx,cy,rx,ry}});
const P=points=>({t:'polygon',a:{points}});
const R=(x,y,width,height,rx)=>({t:'rect',a:{x,y,width,height,rx}});
const L=(x1,y1,x2,y2)=>({t:'line',a:{x1,y1,x2,y2}});
const Q=d=>({t:'path',a:{d}});
const nuevos=[
['🎈 Globo aerostático',
 [E(150,110,90,95),E(150,110,55,95),E(150,110,20,95),P('110,195 190,195 172,218 128,218'),R(120,248,60,40,8),E(42,235,32,18),E(258,215,32,18)],
 [L(130,218,126,248),L(170,218,174,248),L(150,218,150,248),L(120,262,180,262),L(120,275,180,275)]],
['🐱 Gato',
 [E(225,235,45,16),E(150,225,65,60),P('85,95 80,30 140,65'),P('215,95 220,30 160,65'),C(150,115,70),C(125,105,13),C(175,105,13),P('140,132 160,132 150,145')],
 [C(125,105,5),C(175,105,5),Q('M135,155 Q150,168 150,145 Q150,168 165,155'),L(110,140,55,130),L(110,150,55,160),L(190,140,245,130),L(190,150,245,160)]],
['🐶 Perro',
 [E(150,230,70,55),C(150,120,75),Q('M100,58 C55,45 30,95 38,160 C42,190 75,192 85,165 C92,135 88,90 100,58 Z'),Q('M200,58 C245,45 270,95 262,160 C258,190 225,192 215,165 C208,135 212,90 200,58 Z'),E(150,155,45,32),C(120,100,12),C(180,100,12),E(150,140,17,12)],
 [C(120,100,5),C(180,100,5),L(150,152,150,168),Q('M130,165 Q150,185 170,165')]],
['🐰 Conejo',
 [E(150,235,60,52),E(115,70,24,65),E(185,70,24,65),E(115,75,11,45),E(185,75,11,45),C(150,155,65),C(125,143,10),C(175,143,10),P('140,165 160,165 150,177')],
 [C(125,143,4),C(175,143,4),Q('M135,190 Q150,200 150,177 Q150,200 165,190'),L(115,175,60,170),L(185,175,240,170)]],
['🪁 Papagayo',
 [P('150,15 150,105 70,105'),P('150,15 230,105 150,105'),P('70,105 150,105 150,200'),P('150,105 230,105 150,200'),P('135,218 155,228 135,238'),P('175,218 155,228 175,238'),P('125,258 145,268 125,278'),P('165,258 145,268 165,278')],
 [Q('M150,200 Q165,215 155,228 Q130,248 145,268 Q160,285 150,298')]],
['🌳 Árbol',
 [R(128,170,44,110,8),C(90,135,60),C(210,135,60),C(150,90,70),C(150,150,60),C(100,110,15),C(190,85,15),C(150,145,15),C(215,150,15),C(85,165,15),R(30,272,240,20,8)],
 [L(100,95,104,85),L(190,70,194,60),L(150,130,154,120),L(215,135,219,125),L(85,150,89,140)]]
];
nuevos.forEach(([name,zones,decos])=>{
 const d={name,vb:'0 0 300 300',zones,decos},i=DRAWINGS.push(d)-1;
 colors.push(zones.map(()=>'white'));
 if(typeof fondos!=='undefined')fondos.push('white');
 const t=document.createElement('div');t.className='thumb';t.innerHTML=buildMiniSVG(d);
 t.onclick=()=>{
  document.querySelectorAll('.thumb').forEach(x=>x.classList.remove('active'));
  t.classList.add('active');currentIdx=i;
  document.getElementById('drawing-label').textContent=name;
  armados.has(i)?pintar():iniciarArmado();
 };
 gallery.appendChild(t);
});
})();

/* ===== PÁGINA EN BLANCO CON FIGURAS ===== */
(()=>{
const v=document.createElement('div');
v.innerHTML=`<style>
#crear{display:none;position:fixed;inset:0;background:#FFF8F0;z-index:500;overflow:auto;text-align:center;padding:8px}
#crear canvas{width:100%;max-width:520px;background:white;border-radius:14px;box-shadow:0 2px 10px #0003;touch-action:none}
#crear button{border:0;border-radius:12px;padding:10px;margin:3px;font-weight:700;font-size:.9rem;background:#FFE0B2}
#crear button.on{background:#FF6B9D;color:white}
#crear .col button{width:34px;height:34px;border:2px solid #999;border-radius:50%}
#crear>div{display:flex;gap:4px;width:var(--ancho,100%);margin:4px auto;overflow-x:auto;justify-content:safe center;align-items:center;padding:3px;background:white;border-radius:14px}
#crear>div button{flex:0 0 auto;white-space:nowrap;margin:0}
#crear .col{display:grid;grid-template-rows:repeat(3,38px);grid-auto-flow:column;grid-auto-columns:38px;justify-content:safe center}
#crear .col button{flex:0 0 38px;height:38px;width:38px}
</style><div id="crear">
<div><button data-a="salir">⬅️ Volver</button><button data-a="nueva">➕ Nueva</button><button data-a="guardar">💾 Guardar</button><button data-a="libro">📚 Al libro</button></div>
<div>Ideas: <button data-i="casa">🏠 Casa</button><button data-i="robot">🤖 Robot</button><button data-i="helado">🍦 Helado</button></div>
<div>Hoja: <button data-h="carta">Carta</button><button data-h="oficio">Oficio</button><button data-h="tabloide">Tabloide</button><button data-a="pdf">📄 PDF</button></div>
<canvas width="600" height="600"></canvas>
<div><button data-f="circulo">⚪ Círculo</button><button data-f="cuadro">⬜ Cuadrado</button><button data-f="tri">🔺 Triángulo</button><button data-f="rect">▬ Rectángulo</button><button data-f="medio">◗ Medio círculo</button><button data-f="elipse">⬭ Elipse</button><button data-f="ovalo">🥚 Óvalo</button><button data-f="cilindro">🛢️ Cilindro</button><button data-f="trapecio">⏢ Trapecio</button><button data-f="estrella">⭐ Estrella</button><button data-f="punto">• Punto</button><button data-f="luna">🌙 Luna</button><button data-f="sol">☀️ Sol</button><button data-f="linea">➖ Línea</button><button data-f="onda">〰️ Onda</button></div>
<div><button data-a="fondo">🖼️ Fondo</button><button data-a="sinfondo">🚫 Quitar fondo</button><button data-a="lapiz">✏️ Lápiz</button><button data-a="mas">➕ Grande</button><button data-a="menos">➖ Chico</button><button data-a="girar">🔄 Girar</button><button data-a="copiar">📋 Copiar</button><button data-a="pegar">📌 Pegar</button><button data-a="borrar">🩹 Borrar</button></div>
<div>Fondo: <button data-e="liso">Liso</button><button data-e="degradado">Degradado</button><button data-e="puntos">Puntos</button><button data-e="rayas">Rayas</button><button data-e="cuadros">Cuadros</button><button data-e="mio">Mi patrón</button></div>
<div><input id="letras" placeholder="Escribe aquí" style="flex:1;min-width:110px;padding:8px;font-size:1rem"><select id="fuente" style="padding:8px"><option value="sans-serif">Normal</option><option value="serif">Clásica</option><option value="cursive">Cursiva</option><option value="casual">Infantil</option><option value="monospace">Máquina</option></select><button data-a="texto">🔤 Poner</button></div>
<div><button data-a="bote">🪣 Bote</button><button data-a="regla">📏 Regla</button></div>
<div>Columnas: <button data-c="1">1</button><button data-c="2">2</button><button data-c="3">3</button><button data-c="4">4</button></div>
<div>Filas: <button data-r="1">1</button><button data-r="2">2</button><button data-r="3">3</button><button data-r="4">4</button></div>
<div><button data-a="favorito">⭐ Guardar favorito</button><label style="font-weight:700">Mi color <input type="color" id="micolor" value="#ff6b9d"></label></div>
<div id="favoritos"></div>
<div class="col"></div></div>`;
document.body.appendChild(v);
const caja=v.querySelector('#crear'),cv=caja.querySelector('canvas'),g=cv.getContext('2d');
let items=[],sel=null,lapiz=false,color=COLORS[4],guia=[],toque=null,bg='white',mios=[];
let Z=2,hoja='carta';
const HOJAS={carta:[612,792],oficio:[612,936],tabloide:[792,1224]};
function elegirHoja(h){
 hoja=h;const [an,al]=HOJAS[h],p=al/an;
 cv.height=Math.round(600*p);
 cv.style.width='min(100%,520px,'+(65/p)+'vh)';
 caja.style.setProperty('--ancho',cv.style.width);
 caja.querySelectorAll('[data-h]').forEach(b=>b.classList.toggle('on',b.dataset.h===h));
 pintarTodo();
}
function guardarPDF(){
 const alto=cv.height,[an,al]=HOJAS[hoja];
 Z=6;cv.width=1800;cv.height=alto*3;pintarTodo(true);
 const bin=atob(cv.toDataURL('image/jpeg',.92).split(',')[1]),img=Uint8Array.from(bin,c=>c.charCodeAt(0));
 const iw=cv.width,ih=cv.height;
 Z=2;cv.width=600;cv.height=alto;pintarTodo();
 const k=Math.min((an-56)/iw,(al-56)/ih),w=iw*k,h=ih*k;
 const orden='q '+w.toFixed(2)+' 0 0 '+h.toFixed(2)+' '+((an-w)/2).toFixed(2)+' '+((al-h)/2).toFixed(2)+' cm /I Do Q';
 const partes=[],marcas=[];let n=0;
 const poner=x=>{partes.push(x);n+=x.length};
 const obj=(i,...c)=>{marcas[i]=n;poner(i+' 0 obj\n');c.forEach(poner);poner('\nendobj\n')};
 poner('%PDF-1.4\n');
 obj(1,'<</Type/Catalog/Pages 2 0 R>>');
 obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');
 obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+an+' '+al+']/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>');
 obj(4,'<</Type/XObject/Subtype/Image/Width '+iw+'/Height '+ih+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+img.length+'>>\nstream\n',img,'\nendstream');
 obj(5,'<</Length '+orden.length+'>>\nstream\n'+orden+'\nendstream');
 const x=n;
 poner('xref\n0 6\n0000000000 65535 f \n'+marcas.slice(1).map(m=>String(m).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(partes,{type:'application/pdf'}));
 a.download='dibujo-'+hoja+'-'+Date.now()+'.pdf';a.click();toast('PDF guardado 🎉');
}
const IDEAS={
 casa:[['cuadro',150,190,2.2],['tri',150,85,2.6],['rect',150,220,.8,90],['cuadro',110,170,.6],['cuadro',190,170,.6]],
 robot:[['cuadro',150,80,1.3],['cuadro',150,175,1.8],['circulo',130,75,.4],['circulo',170,75,.4],['rect',75,170,1,90],['rect',225,170,1,90],['rect',125,255,1,90],['rect',175,255,1,90]],
 helado:[['tri',150,210,2,180],['circulo',150,130,1.7]]
};
const abierta=f=>f.k==='linea'||f.k==='onda';
const trazo=k=>k==='linea'?[[-45,0],[45,0]]:[...Array(37)].map((_,i)=>[i*2.5-45,12*Math.sin(i*Math.PI/9)]);
const arco=(rx,ry,cy,desde,hasta)=>[...Array(33)].map((_,i)=>{const t=desde+(hasta-desde)*i/32;return[rx*Math.cos(t),cy+ry*Math.sin(t)]});
const EXTRA={
 elipse:arco(42,25,0,0,6.2832),
 ovalo:arco(26,40,0,0,6.2832),
 punto:arco(6,6,0,0,6.2832),
 trapecio:[[-22,-25],[22,-25],[40,25],[-40,25]],
 estrella:[...Array(10)].map((_,i)=>{const t=i*Math.PI/5-Math.PI/2,r=i%2?15:36;return[r*Math.cos(t),r*Math.sin(t)]}),
 cilindro:[...arco(26,10,-28,3.1416,6.2832),...arco(26,10,28,0,3.1416)],
 tapa:arco(26,10,-28,0,6.2832),
 luna:[...arco(34,34,0,1.0472,5.236),...arco(34,34,0,4.1888,2.0944).map(([x,y])=>[x+34,y])],
 sol:[...Array(24)].map((_,i)=>{const t=i*Math.PI/12,r=i%2?26:40;return[r*Math.cos(t),r*Math.sin(t)]}),
 centro:arco(22,22,0,0,6.2832)
};
const TAPAS={cilindro:'tapa',sol:'centro'};
let cols=1,filas=1,favs=[];
let borde=true,colorBorde='#222222';
let copia=null,estilo='liso',patron=null,bote=false,regla=false;
const fuente=f=>'bold 36px '+f.font;
function escribir(c,f,relleno){
 c.font=fuente(f);c.textAlign='center';c.textBaseline='middle';
 if(relleno){c.fillStyle=f.c;c.fillText(f.txt,0,0)}else{c.strokeStyle='#222';c.lineWidth=1.5;c.strokeText(f.txt,0,0)}
}
function pintarFondo(){
 const H=cv.height/Z;g.setTransform(Z,0,0,Z,0,0);
 g.fillStyle=estilo==='liso'?bg:'white';
 if(estilo==='degradado'){const d=g.createLinearGradient(0,0,0,H);d.addColorStop(0,bg);d.addColorStop(1,'white');g.fillStyle=d}
 g.fillRect(0,0,300,H);g.fillStyle=g.strokeStyle=bg;
 if(estilo==='puntos')for(let y=15;y<H;y+=30)for(let x=15;x<300;x+=30){g.beginPath();g.arc(x,y,5,0,7);g.fill()}
 if(estilo==='rayas')for(let x=0;x<300;x+=30)g.fillRect(x,0,14,H);
 if(estilo==='cuadros')for(let y=0;y<H;y+=30)for(let x=0;x<300;x+=30)if((x+y)%60===0)g.fillRect(x,y,30,30);
 if(estilo==='mio'&&patron)for(let y=30;y<H;y+=60)for(let x=30;x<300;x+=60){
  forma({...patron,x,y,s:.45});g.globalAlpha=.5;
  if(abierta(patron)){g.strokeStyle=patron.c;g.lineWidth=3;g.stroke()}else{g.fillStyle=patron.c;g.fill()}
  g.globalAlpha=1;
 }
 g.setTransform(Z,0,0,Z,0,0);
}
function divisiones(){
 const H=cv.height/Z,l=[];
 for(let i=1;i<cols;i++)l.push([300*i/cols,0,300*i/cols,H]);
 for(let i=1;i<filas;i++)l.push([0,H*i/filas,300,H*i/filas]);
 return l;
}
const ICONOS={circulo:'⚪',cuadro:'⬜',tri:'🔺',rect:'▬',medio:'◗',elipse:'⬭',ovalo:'🥚',cilindro:'🛢️',trapecio:'⏢',estrella:'⭐',punto:'•',luna:'🌙',sol:'☀️',linea:'➖',onda:'〰️'};
function mostrarFavoritos(){
 const fila=caja.querySelector('#favoritos');fila.innerHTML=favs.length?'':'Favoritos: vacío';
 favs.forEach((f,i)=>{
  const b=document.createElement('button');b.textContent=ICONOS[f.k]||f.txt;b.style.borderBottom='6px solid '+f.c;
  b.onclick=()=>{sel={...f,x:150,y:150};items.push(sel);pintarTodo()};
  b.oncontextmenu=e=>{e.preventDefault();if(confirm('¿Quitar de favoritos?')){favs.splice(i,1);guardarFavoritos()}};
  fila.appendChild(b);
 });
}
function guardarFavoritos(){
 try{localStorage.setItem('libro-favoritos',JSON.stringify(favs))}catch(e){}
 mostrarFavoritos();
}
function pintarRegla(){
 const cm=300/(([an])=>(an-56)*2.54/72)(HOJAS[hoja]),H=cv.height/Z;
 g.setTransform(Z,0,0,Z,0,0);g.fillStyle='#FFF3B0';g.fillRect(0,0,300,14);g.fillRect(0,0,14,H);
 g.fillStyle=g.strokeStyle='#333';g.lineWidth=.8;g.font='7px sans-serif';g.textAlign='center';g.textBaseline='middle';
 for(let i=1;i*cm<300;i++){g.beginPath();g.moveTo(i*cm,0);g.lineTo(i*cm,5);g.stroke();g.fillText(i,i*cm,10)}
 for(let i=1;i*cm<H;i++){g.beginPath();g.moveTo(0,i*cm);g.lineTo(5,i*cm);g.stroke();g.fillText(i,10,i*cm)}
}
function forma(f){
 const extra=EXTRA[f.k];
 g.setTransform(Z,0,0,Z,0,0);g.translate(f.x,f.y);g.rotate(f.r*Math.PI/180);g.scale(f.s,f.s);g.beginPath();
 if(abierta(f))trazo(f.k).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));
 if(extra){extra.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath()}
 if(f.k==='texto'){g.font=fuente(f);const w=g.measureText(f.txt).width;g.rect(-w/2-4,-22,w+8,44)}
 if(f.k==='circulo')g.arc(0,0,30,0,7);
 if(f.k==='cuadro')g.rect(-30,-30,60,60);
 if(f.k==='rect')g.rect(-40,-18,80,36);
 if(f.k==='tri'){g.moveTo(0,-32);g.lineTo(34,28);g.lineTo(-34,28);g.closePath()}
 if(f.k==='medio'){g.arc(0,15,34,Math.PI,0);g.closePath()}
 g.setTransform(Z,0,0,Z,0,0);
}
function pintarTodo(limpio){
 pintarFondo();
 g.lineCap=g.lineJoin='round';
 items.forEach(f=>{
  if(f.pts){g.beginPath();f.pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle=f.c;g.lineWidth=5;g.stroke();return}
  forma(f);
  if(f.k==='texto'){
   if(f===sel&&!limpio){g.strokeStyle='#FF6B9D';g.lineWidth=2;g.stroke()}
   g.translate(f.x,f.y);g.rotate(f.r*Math.PI/180);g.scale(f.s,f.s);escribir(g,f,true);g.setTransform(Z,0,0,Z,0,0);return;
  }
  if(abierta(f)){
   if(f===sel&&!limpio){g.strokeStyle='#FF6B9D';g.lineWidth=11;g.stroke()}
   g.strokeStyle=f.c;g.lineWidth=5;g.stroke();return;
  }
  g.fillStyle=f.c;g.fill();
  const marcada=f===sel&&!limpio,conLinea=borde||marcada;
  g.strokeStyle=marcada?'#FF6B9D':colorBorde;g.lineWidth=marcada?5:2;if(conLinea)g.stroke();
  if(TAPAS[f.k]){forma({...f,k:TAPAS[f.k]});g.fillStyle=f.c;g.fill();if(conLinea)g.stroke()}
 });
 if(!limpio){g.setLineDash([6,6]);guia.forEach(([k,x,y,s,r=0])=>{forma({k,x,y,s,r});g.strokeStyle='#999';g.lineWidth=2;g.stroke()});g.setLineDash([])}
 g.setTransform(Z,0,0,Z,0,0);g.strokeStyle='#222';g.lineWidth=1.5;
 divisiones().forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()});
 if(!limpio&&regla)pintarRegla();
}
const pos=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*300/b.width,(e.clientY-b.top)*300/b.width]};
cv.onpointerdown=e=>{
 const [x,y]=pos(e);cv.setPointerCapture(e.pointerId);
 if(bote){
  const f=[...items].reverse().find(f=>{if(f.pts)return false;forma(f);return g.isPointInPath(x*2,y*2)||(abierta(f)&&(g.lineWidth=24,g.isPointInStroke(x*2,y*2)))});
  if(f)f.c=color;else{bg=color;estilo='liso'}
  sel=null;toque=null;
 }
 else if(lapiz){sel=null;toque={pts:[[x,y],[x+.1,y]],c:color};items.push(toque)}
 else{
  sel=[...items].reverse().find(f=>{if(f.pts)return false;forma(f);if(f.k==='punto')return Math.hypot(x-f.x,y-f.y)<15;if(abierta(f)){g.lineWidth=24;return g.isPointInStroke(x*2,y*2)}return g.isPointInPath(x*2,y*2)})||null;
  toque=sel&&{dx:x-sel.x,dy:y-sel.y};
 }
 pintarTodo();
};
cv.onpointermove=e=>{
 if(!toque)return;
 const [x,y]=pos(e);
 if(toque.pts){if(regla)toque.pts=items[items.length-1].pts=[toque.pts[0],[x,y]];else toque.pts.push([x,y])}else{sel.x=x-toque.dx;sel.y=y-toque.dy}
 pintarTodo();
};
cv.onpointerup=cv.onpointercancel=()=>toque=null;
COLORS.forEach(c=>{
 const b=document.createElement('button');b.style.background=c;
 b.onclick=()=>{color=c;if(sel)sel.c=c;pintarTodo()};
 caja.querySelector('.col').appendChild(b);
});
caja.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>elegirHoja(b.dataset.h));
caja.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{
 if(b.dataset.e==='mio'){
  if(!sel||sel.k==='texto'){toast('Toca primero una figura');return}
  patron={...sel};items.splice(items.indexOf(sel),1);sel=null;
 }else bg=color==='#FFFFFF'?'#5AC8FA':color;
 estilo=b.dataset.e;pintarTodo();
});
const marcar=()=>caja.querySelectorAll('[data-c],[data-r]').forEach(b=>b.classList.toggle('on',b.dataset.c?+b.dataset.c===cols:+b.dataset.r===filas));
caja.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cols=+b.dataset.c;marcar();pintarTodo()});
caja.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{filas=+b.dataset.r;marcar();pintarTodo()});
marcar();
caja.querySelector('#micolor').onchange=e=>{color=e.target.value;if(sel)sel.c=color;pintarTodo()};
try{favs=JSON.parse(localStorage.getItem('libro-favoritos'))||[]}catch(e){}
mostrarFavoritos();
caja.querySelector('#fuente').onchange=e=>{if(sel&&sel.k==='texto'){sel.font=e.target.value;pintarTodo()}};
elegirHoja('carta');
caja.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
 lapiz=bote=false;caja.querySelectorAll('[data-a=lapiz],[data-a=bote]').forEach(x=>x.classList.remove('on'));
 sel={k:b.dataset.f,x:150,y:150,s:1,r:0,c:color};items.push(sel);pintarTodo();
});
caja.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{guia=IDEAS[b.dataset.i];items=[];sel=null;pintarTodo()});
caja.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{
 const a=b.dataset.a;
 if(a==='salir')caja.style.display='none';
 if(a==='nueva'&&confirm('¿Empezar una página nueva?')){items=[];guia=[];sel=null;bg='white';estilo='liso'}
 if(a==='lapiz'){bote=false;caja.querySelector('[data-a=bote]').classList.remove('on');lapiz=!lapiz;sel=null;b.classList.toggle('on',lapiz)}
 if(a==='mas'&&sel)sel.s*=1.15;
 if(a==='menos'&&sel)sel.s/=1.15;
 if(a==='girar'&&sel)sel.r+=45;
 if(a==='borrar'){if(sel)items.splice(items.indexOf(sel),1);else items.pop();sel=null}
 if(a==='fondo'){bg=color;estilo='liso'}
 if(a==='texto'){
  const txt=caja.querySelector('#letras').value.trim();
  if(!txt){toast('Escribe algo primero')}else{sel={k:'texto',txt,font:caja.querySelector('#fuente').value,x:150,y:150,s:1,r:0,c:color};items.push(sel);lapiz=bote=false;caja.querySelectorAll('[data-a=lapiz],[data-a=bote]').forEach(x=>x.classList.remove('on'))}
 }
 if(a==='bote'){bote=!bote;lapiz=false;sel=null;b.classList.toggle('on',bote);caja.querySelector('[data-a=lapiz]').classList.remove('on')}
 if(a==='favorito'){if(sel){favs.push({...sel});guardarFavoritos();toast('Guardado en favoritos')}else toast('Toca primero una figura')}
 if(a==='regla'){regla=!regla;b.classList.toggle('on',regla)}
 if(a==='sinfondo'){bg='white';estilo='liso'}
 if(a==='libro')alLibro();
 if(a==='copiar'){if(sel){copia={...sel};toast('Copiado')}else toast('Toca primero una figura')}
 if(a==='pegar'){if(copia){sel={...copia,x:copia.x+20,y:copia.y+20};copia={...sel};items.push(sel)}else toast('Copia una figura primero')}
 if(a==='pdf'){guardarPDF();return}
 if(a==='guardar'){
  pintarTodo(true);const l=document.createElement('a');l.download='figuras-'+Date.now()+'.png';l.href=cv.toDataURL();l.click();toast('¡Guardado! 🎉');
 }
 pintarTodo();
});
function puntos(f){
 const n=(r,desde,hasta,dy)=>[...Array(33)].map((_,i)=>{const t=desde+(hasta-desde)*i/32;return[r*Math.cos(t),dy+r*Math.sin(t)]});
 const p=abierta(f)?trazo(f.k):EXTRA[f.k]||{circulo:()=>n(30,0,6.283,0),medio:()=>n(34,3.1416,6.2832,15),cuadro:()=>[[-30,-30],[30,-30],[30,30],[-30,30]],rect:()=>[[-40,-18],[40,-18],[40,18],[-40,18]],tri:()=>[[0,-32],[34,28],[-34,28]]}[f.k]();
 const a=f.r*Math.PI/180;
 return p.map(([x,y])=>[f.x+f.s*(x*Math.cos(a)-y*Math.sin(a)),f.y+f.s*(x*Math.sin(a)+y*Math.cos(a))]);
}
const texto=p=>{const k=Math.min(1,600/cv.height);return p.map(([x,y])=>[(x-150)*k+150,y*k]).map(q=>q.map(n=>n.toFixed(1)).join(',')).join(' ')};
function poner(d){
 const i=DRAWINGS.push(d)-1;
 colors.push(d.zones.map(()=>'white'));
 if(typeof fondos!=='undefined')fondos.push(d.fondo||'white');
 const t=document.createElement('div');t.className='thumb';t.innerHTML=buildMiniSVG(d);
 t.onclick=()=>{
  document.querySelectorAll('.thumb').forEach(x=>x.classList.remove('active'));
  t.classList.add('active');currentIdx=i;
  document.getElementById('drawing-label').textContent=d.name;
  pintar();
 };
 gallery.appendChild(t);return t;
}
function alLibro(){
 if(!items.length&&cols*filas===1){toast('Primero dibuja algo');return}
 const zones=[],decos=[];
 items.forEach(f=>{
  if(f.k==='texto'){const k=Math.min(1,600/cv.height);return decos.push({t:'path',c:f.c,a:{d:''},txt:{...f,x:(f.x-150)*k+150,y:f.y*k,s:f.s*k}})}
  if(abierta(f))return decos.push({t:'path',c:f.c,a:{d:puntos(f).map((q,i)=>(i?'L':'M')+texto([q])).join(' ')}});
  if(!f.pts){
   zones.push({t:'polygon',a:{points:texto(puntos(f))}});
   if(TAPAS[f.k])zones.push({t:'polygon',a:{points:texto(puntos({...f,k:TAPAS[f.k]}))}});
   return;
  }
  const [a,b]=[f.pts[0],f.pts[f.pts.length-1]];
  if(f.pts.length>8&&Math.hypot(a[0]-b[0],a[1]-b[1])<20)zones.push({t:'polygon',a:{points:texto(f.pts)}});
  else decos.push({t:'path',c:f.c,a:{d:f.pts.map((q,i)=>(i?'L':'M')+texto([q])).join(' ')}});
 });
 const k=Math.min(1,600/cv.height);
 divisiones().forEach(([a,b,c,d])=>decos.push({t:'line',a:{x1:(a-150)*k+150,y1:b*k,x2:(c-150)*k+150,y2:d*k}}));
 const d={name:'✨ Mi dibujo '+(1+Math.max(0,...mios.map(m=>+m.name.split(' ').pop()||0))),vb:'0 0 300 300',zones,decos,fondo:estilo==='liso'?bg:'white'};
 mios.push(d);
 let aviso='¡Agregado al libro! 🎉';
 try{localStorage.setItem('libro-mios',JSON.stringify(mios))}catch(e){aviso='Agregado, pero no se pudo guardar'}
 caja.style.display='none';poner(d).click();toast(aviso);
}
try{mios=JSON.parse(localStorage.getItem('libro-mios'))||[]}catch(e){}
mios.forEach(poner);
const quitar=document.createElement('button');
quitar.textContent='🗑️ Borrar del libro';
quitar.style.cssText='display:none;border:0;border-radius:14px;padding:11px 18px;margin:4px;font-weight:700;background:#FFCDD2;color:#C62828';
document.getElementById('canvas-wrap').after(quitar);
gallery.addEventListener('click',()=>quitar.style.display=mios.includes(DRAWINGS[currentIdx])?'block':'none');
quitar.onclick=()=>{
 const d=DRAWINGS[currentIdx];
 if(!confirm('¿Borrar "'+d.name+'" del libro?'))return;
 mios=mios.filter(m=>m!==d);
 try{localStorage.setItem('libro-mios',JSON.stringify(mios))}catch(e){}
 document.querySelector('.thumb.active').remove();
 gallery.querySelectorAll('.thumb')[1].click();
 toast('Dibujo borrado');
};
const dibujarElemento=drawEl;
drawEl=(el,relleno,isDeco)=>{
 if(!el.c)return dibujarElemento(el,relleno,isDeco);
 if(el.txt){const f=el.txt,k=scale();ctx.save();ctx.translate(f.x*k,f.y*k);ctx.rotate(f.r*Math.PI/180);ctx.scale(f.s*k,f.s*k);escribir(ctx,f,false);ctx.restore();return}
 const sc=scale();ctx.save();ctx.beginPath();drawSVGPath(el.a.d,sc);
 ctx.strokeStyle=el.c;ctx.lineWidth=5*sc;ctx.lineCap=ctx.lineJoin='round';ctx.stroke();ctx.restore();
};
cv.after(caja.querySelector('.col'));
/* pestañas: una sola tira a la vez */
const fila=q=>caja.querySelector(q).parentElement;
const grupos={
 '🔷 Figuras':[fila('[data-i]'),fila('[data-f]'),fila('[data-a=favorito]'),caja.querySelector('#favoritos'),fila('#letras')],
 '🎨 Colores':[caja.querySelector('.col'),fila('[data-a=bote]')],
 '🖼️ Fondo':[fila('[data-e]')],
 '📄 Hoja':[fila('[data-h]'),fila('[data-c]'),fila('[data-r]')]
};
fila('[data-a=bote]').appendChild(fila('#micolor'));
const barra=document.createElement('div'),botones=[];
const abrirGrupo=n=>Object.entries(grupos).forEach(([nombre,filas_],j)=>{
 filas_.forEach(x=>x.style.display=nombre===n?'':'none');
 botones[j].classList.toggle('on',nombre===n);
});
Object.keys(grupos).forEach(n=>{
 const b=document.createElement('button');b.textContent=n;b.style.padding='14px 10px';
 b.onclick=()=>abrirGrupo(n);botones.push(b);barra.appendChild(b);
});
cv.after(barra);
abrirGrupo('🔷 Figuras');

/* deshacer y guardado automático de la hoja */
const atras=document.createElement('button');atras.textContent='↩️ Deshacer';
fila('[data-a=salir]').appendChild(atras);
const estado=()=>JSON.stringify({items,bg,estilo,patron,cols,filas,hoja,borde,colorBorde});
function poner_estado(t){
 const e=JSON.parse(t);
 items=e.items;bg=e.bg;estilo=e.estilo;patron=e.patron;cols=e.cols;filas=e.filas;borde=e.borde!==false;colorBorde=e.colorBorde||'#222222';sel=null;toque=null;guia=[];
 elegirHoja(e.hoja);marcar();
}
try{const t=localStorage.getItem('libro-hoja');if(t)poner_estado(t)}catch(e){}
const historia=[estado()];
function registrar(){
 const t=estado();
 if(t===historia[historia.length-1])return;
 historia.push(t);if(historia.length>40)historia.shift();
 try{localStorage.setItem('libro-hoja',t)}catch(e){}
}
atras.onclick=()=>{
 if(historia.length<2){toast('No hay nada que deshacer');return}
 historia.pop();const t=historia[historia.length-1];poner_estado(t);
 try{localStorage.setItem('libro-hoja',t)}catch(e){}
};
['click','change','pointerup','pointercancel'].forEach(ev=>caja.addEventListener(ev,()=>setTimeout(registrar,0)));
/* ver página, acercar, mover y cortar */
const vista=document.createElement('div');
vista.innerHTML='<button>✂️ Cortar</button><button>📌 Pegar</button><button>👁️ Ver página</button><button>🔍 Acercar</button><button>✋ Mover</button>';
vista.style.cssText='position:sticky;top:0;z-index:5';
cv.before(vista);
const [bCortar,bPegar,bVer,bCerca,bMover]=vista.querySelectorAll('button');
let mover=false,normal='';
const ponerMover=v=>{mover=v;toque=null;cv.style.touchAction=v?'pan-x pan-y':'none';bMover.classList.toggle('on',v)};
bCortar.onclick=()=>{
 if(!sel){toast('Toca primero una figura');return}
 copia={...sel};items.splice(items.indexOf(sel),1);sel=null;pintarTodo();toast('Cortado');
};
bPegar.onclick=()=>{
 if(!copia){toast('Corta o copia una figura primero');return}
 sel={...copia};items.push(sel);pintarTodo();
};
bCerca.onclick=()=>{
 const cerca=cv.style.maxWidth!=='none';
 if(cerca){normal=cv.style.width;cv.style.width='200%';cv.style.maxWidth='none'}
 else{cv.style.width=normal;cv.style.maxWidth='';caja.scrollLeft=0;ponerMover(false)}
 bCerca.textContent=cerca?'🔍 Alejar':'🔍 Acercar';
};
bMover.onclick=()=>ponerMover(!mover);
const alTocar=cv.onpointerdown;
cv.onpointerdown=e=>{if(!mover)alTocar(e)};
bVer.onclick=()=>{
 pintarTodo(true);const imagen=cv.toDataURL();pintarTodo();
 const p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;z-index:900;background:#333;display:flex;flex-direction:column;padding:10px;gap:8px';
 p.innerHTML='<img style="flex:1;min-height:0;width:100%;object-fit:contain"><button>⬅️ Seguir dibujando</button>';
 p.querySelector('img').src=imagen;
 p.querySelector('button').onclick=()=>p.remove();
 document.body.appendChild(p);
};
/* tamaño ajustable de la hoja */
const ajuste=document.createElement('div');
ajuste.innerHTML='<label style="display:flex;align-items:center;gap:8px;width:100%;font-weight:700">📐 Tamaño <input type="range" min="60" max="250" value="100" style="flex:1;height:36px"></label>';
cv.before(ajuste);
bCerca.style.display='none';
const control=ajuste.querySelector('input');
control.oninput=()=>{
 const v=+control.value;
 cv.style.maxWidth='none';
 cv.style.width='calc(var(--ancho) * '+v/100+')';
 if(v<=100){caja.scrollLeft=0;ponerMover(false)}
};
caja.querySelectorAll('[data-h]').forEach(b=>b.addEventListener('click',()=>{control.value=100;cv.style.maxWidth=''}));
/* ángulo, paletas a los lados, candado y borde */
const lados=document.createElement('style');
lados.textContent=`#crear.izq{padding-left:58px}#crear.der{padding-right:58px}
#crear.izq>div.lado,#crear.der>div.lado{display:flex!important;flex-direction:column;position:fixed;width:50px;overflow-y:auto;justify-content:flex-start;z-index:6}
#crear.izq>div.lado{left:4px}#crear.der>div.lado{right:4px}
#crear>div.lado.figs{top:8px;height:47%}#crear>div.lado.col{bottom:8px;height:47%}`;
document.body.appendChild(lados);
const figs=fila('[data-f]'),paleta=caja.querySelector('.col'),figuras=caja.querySelectorAll('[data-f]');
figs.classList.add('figs');
const nombres=[...figuras].map(b=>b.textContent);
const panelExtra=document.createElement('div');
panelExtra.innerHTML='<button>◀</button><button>⬇️</button><button>▶</button><button>🔒 Candado</button><button>⬛ Borde: sí</button><input type="color" value="#222222" style="flex:0 0 44px;height:38px">';
cv.before(panelExtra);
const [bIzq,bAbajo,bDer,bCandado,bBorde]=panelExtra.querySelectorAll('button');
function mover_paletas(lado){
 caja.classList.remove('izq','der');if(lado)caja.classList.add(lado);
 [figs,paleta].forEach(x=>x.classList.toggle('lado',!!lado));
 figuras.forEach((b,i)=>b.textContent=lado?ICONOS[b.dataset.f]:nombres[i]);
}
bIzq.onclick=()=>mover_paletas('izq');
bDer.onclick=()=>mover_paletas('der');
bAbajo.onclick=()=>mover_paletas('');
let candado=false;
bCandado.onclick=()=>{
 candado=!candado;ponerMover(false);
 cv.style.pointerEvents=candado?'none':'';control.disabled=candado;bMover.disabled=candado;
 caja.style.overflowX=candado?'hidden':'auto';
 bCandado.classList.toggle('on',candado);
};
const colorLinea=panelExtra.querySelector('input');
colorLinea.value=colorBorde;
bBorde.textContent='⬛ Borde: '+(borde?'sí':'no');
bBorde.onclick=()=>{borde=!borde;bBorde.textContent='⬛ Borde: '+(borde?'sí':'no');pintarTodo()};
colorLinea.onchange=()=>{colorBorde=colorLinea.value;borde=true;bBorde.textContent='⬛ Borde: sí';pintarTodo()};
const angulos=document.createElement('div');
angulos.innerHTML='<label style="display:flex;align-items:center;gap:6px;flex:1;font-weight:700">🔄 <input type="range" min="0" max="355" step="5" value="0" style="flex:1;min-width:80px;height:36px"><span>0°</span></label><button>15°</button><button>30°</button><button>45°</button>';
cv.before(angulos);
const giro=angulos.querySelector('input'),grados=angulos.querySelector('span');
const girar=v=>{
 if(!sel){toast('Toca primero una figura');return}
 sel.r=v;giro.value=v;grados.textContent=v+'°';pintarTodo();
};
giro.oninput=()=>girar(+giro.value);
angulos.querySelectorAll('button').forEach(b=>b.onclick=()=>girar(parseInt(b.textContent)));
cv.addEventListener('pointerup',()=>{if(sel){giro.value=((sel.r%360)+360)%360;grados.textContent=giro.value+'°'}});
const abrir=document.createElement('div');abrir.className='thumb';abrir.textContent='📐';abrir.style.fontSize='1.8rem';
abrir.onclick=()=>{caja.style.display='block';pintarTodo()};
gallery.prepend(abrir);
})();

/* ===== COLOR PERSONALIZADO ===== */
(()=>{
const l=document.createElement('label');
l.style.cssText='display:flex;justify-content:center;align-items:center;gap:10px;margin-top:10px;font-weight:700;color:#555';
l.innerHTML='🎨 Mi color <input type="color" value="#ff6b9d" style="width:60px;height:44px;border:0;background:none">';
const i=l.querySelector('input');
const usar=()=>{
 isEraser=false;currentColor=i.value;
 document.querySelectorAll('.cbtn').forEach(b=>b.classList.remove('sel'));
 const e=document.getElementById('btn-borra');e.style.opacity='1';e.querySelector('span').textContent='🩹';
};
i.onclick=i.onchange=usar;
document.getElementById('palette-wrap').appendChild(l);
})();

/* ===== GUARDADO AUTOMÁTICO DE LOS COLORES ===== */
(()=>{
const hayFondos=typeof fondos!=='undefined';
try{
 const g=JSON.parse(localStorage.getItem('libro-colores'))||{};
 DRAWINGS.forEach((d,i)=>{
  const x=g[d.name];
  if(!x||x.zonas.length!==d.zones.length)return;
  colors[i]=x.zonas;if(hayFondos&&x.fondo)fondos[i]=x.fondo;
 });
}catch(e){}
const guardar=()=>setTimeout(()=>{
 const g={};DRAWINGS.forEach((d,i)=>g[d.name]={zonas:colors[i],fondo:hayFondos?fondos[i]:null});
 try{localStorage.setItem('libro-colores',JSON.stringify(g))}catch(e){}
},0);
['click','pointerup'].forEach(ev=>document.addEventListener(ev,guardar));
redraw();
})();
