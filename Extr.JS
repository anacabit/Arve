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
</style><div id="crear">
<div><button data-a="salir">⬅️ Volver</button><button data-a="nueva">➕ Nueva</button><button data-a="guardar">💾 Guardar</button><button data-a="libro">📚 Al libro</button></div>
<div>Ideas: <button data-i="casa">🏠 Casa</button><button data-i="robot">🤖 Robot</button><button data-i="helado">🍦 Helado</button></div>
<canvas width="600" height="600"></canvas>
<div><button data-f="circulo">⚪ Círculo</button><button data-f="cuadro">⬜ Cuadrado</button><button data-f="tri">🔺 Triángulo</button><button data-f="rect">▬ Rectángulo</button><button data-f="medio">◗ Medio círculo</button><button data-f="elipse">⬭ Elipse</button><button data-f="ovalo">🥚 Óvalo</button><button data-f="cilindro">🛢️ Cilindro</button><button data-f="trapecio">⏢ Trapecio</button><button data-f="estrella">⭐ Estrella</button><button data-f="punto">• Punto</button><button data-f="luna">🌙 Luna</button><button data-f="sol">☀️ Sol</button><button data-f="linea">➖ Línea</button><button data-f="onda">〰️ Onda</button></div>
<div><button data-a="fondo">🖼️ Fondo</button><button data-a="sinfondo">🚫 Quitar fondo</button><button data-a="lapiz">✏️ Lápiz</button><button data-a="mas">➕ Grande</button><button data-a="menos">➖ Chico</button><button data-a="girar">🔄 Girar</button><button data-a="copiar">📋 Copiar</button><button data-a="pegar">📌 Pegar</button><button data-a="borrar">🩹 Borrar</button></div>
<div class="col"></div></div>`;
document.body.appendChild(v);
const caja=v.querySelector('#crear'),cv=caja.querySelector('canvas'),g=cv.getContext('2d');
let items=[],sel=null,lapiz=false,color=COLORS[4],guia=[],toque=null,bg='white',mios=[];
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
let copia=null;
function forma(f){
 const extra=EXTRA[f.k];
 g.setTransform(2,0,0,2,0,0);g.translate(f.x,f.y);g.rotate(f.r*Math.PI/180);g.scale(f.s,f.s);g.beginPath();
 if(abierta(f))trazo(f.k).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));
 if(extra){extra.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath()}
 if(f.k==='circulo')g.arc(0,0,30,0,7);
 if(f.k==='cuadro')g.rect(-30,-30,60,60);
 if(f.k==='rect')g.rect(-40,-18,80,36);
 if(f.k==='tri'){g.moveTo(0,-32);g.lineTo(34,28);g.lineTo(-34,28);g.closePath()}
 if(f.k==='medio'){g.arc(0,15,34,Math.PI,0);g.closePath()}
 g.setTransform(2,0,0,2,0,0);
}
function pintarTodo(limpio){
 g.setTransform(2,0,0,2,0,0);g.fillStyle=bg;g.fillRect(0,0,300,300);
 g.lineCap=g.lineJoin='round';
 items.forEach(f=>{
  if(f.pts){g.beginPath();f.pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle=f.c;g.lineWidth=5;g.stroke();return}
  forma(f);
  if(abierta(f)){
   if(f===sel&&!limpio){g.strokeStyle='#FF6B9D';g.lineWidth=11;g.stroke()}
   g.strokeStyle=f.c;g.lineWidth=5;g.stroke();return;
  }
  g.fillStyle=f.c;g.fill();
  g.strokeStyle=f===sel&&!limpio?'#FF6B9D':'#222';g.lineWidth=f===sel&&!limpio?5:2;g.stroke();
  if(TAPAS[f.k]){forma({...f,k:TAPAS[f.k]});g.fillStyle=f.c;g.fill();g.stroke()}
 });
 if(!limpio){g.setLineDash([6,6]);guia.forEach(([k,x,y,s,r=0])=>{forma({k,x,y,s,r});g.strokeStyle='#999';g.lineWidth=2;g.stroke()});g.setLineDash([])}
}
const pos=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*300/b.width,(e.clientY-b.top)*300/b.height]};
cv.onpointerdown=e=>{
 const [x,y]=pos(e);cv.setPointerCapture(e.pointerId);
 if(lapiz){sel=null;toque={pts:[[x,y],[x+.1,y]],c:color};items.push(toque)}
 else{
  sel=[...items].reverse().find(f=>{if(f.pts)return false;forma(f);if(f.k==='punto')return Math.hypot(x-f.x,y-f.y)<15;if(abierta(f)){g.lineWidth=24;return g.isPointInStroke(x*2,y*2)}return g.isPointInPath(x*2,y*2)})||null;
  toque=sel&&{dx:x-sel.x,dy:y-sel.y};
 }
 pintarTodo();
};
cv.onpointermove=e=>{
 if(!toque)return;
 const [x,y]=pos(e);
 if(toque.pts)toque.pts.push([x,y]);else{sel.x=x-toque.dx;sel.y=y-toque.dy}
 pintarTodo();
};
cv.onpointerup=cv.onpointercancel=()=>toque=null;
COLORS.forEach(c=>{
 const b=document.createElement('button');b.style.background=c;
 b.onclick=()=>{color=c;if(sel)sel.c=c;pintarTodo()};
 caja.querySelector('.col').appendChild(b);
});
caja.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
 lapiz=false;caja.querySelector('[data-a=lapiz]').classList.remove('on');
 sel={k:b.dataset.f,x:150,y:150,s:1,r:0,c:color};items.push(sel);pintarTodo();
});
caja.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{guia=IDEAS[b.dataset.i];items=[];sel=null;pintarTodo()});
caja.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{
 const a=b.dataset.a;
 if(a==='salir')caja.style.display='none';
 if(a==='nueva'&&confirm('¿Empezar una página nueva?')){items=[];guia=[];sel=null;bg='white'}
 if(a==='lapiz'){lapiz=!lapiz;sel=null;b.classList.toggle('on',lapiz)}
 if(a==='mas'&&sel)sel.s*=1.15;
 if(a==='menos'&&sel)sel.s/=1.15;
 if(a==='girar'&&sel)sel.r+=45;
 if(a==='borrar'){if(sel)items.splice(items.indexOf(sel),1);else items.pop();sel=null}
 if(a==='fondo')bg=color;
 if(a==='sinfondo')bg='white';
 if(a==='libro')alLibro();
 if(a==='copiar'){if(sel){copia={...sel};toast('Copiado')}else toast('Toca primero una figura')}
 if(a==='pegar'){if(copia){sel={...copia,x:copia.x+20,y:copia.y+20};copia={...sel};items.push(sel)}else toast('Copia una figura primero')}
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
const texto=p=>p.map(q=>q.map(n=>n.toFixed(1)).join(',')).join(' ');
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
 if(!items.length){toast('Primero dibuja algo');return}
 const zones=[],decos=[];
 items.forEach(f=>{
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
 const d={name:'✨ Mi dibujo '+(1+Math.max(0,...mios.map(m=>+m.name.split(' ').pop()||0))),vb:'0 0 300 300',zones,decos,fondo:bg};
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
 const sc=scale();ctx.save();ctx.beginPath();drawSVGPath(el.a.d,sc);
 ctx.strokeStyle=el.c;ctx.lineWidth=5*sc;ctx.lineCap=ctx.lineJoin='round';ctx.stroke();ctx.restore();
};
const abrir=document.createElement('div');abrir.className='thumb';abrir.textContent='📐';abrir.style.fontSize='1.8rem';
abrir.onclick=()=>{caja.style.display='block';pintarTodo()};
gallery.prepend(abrir);
})();
