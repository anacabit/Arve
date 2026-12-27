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
<div><button data-f="circulo">⚪ Círculo</button><button data-f="cuadro">⬜ Cuadrado</button><button data-f="tri">🔺 Triángulo</button><button data-f="rect">▬ Rectángulo</button><button data-f="medio">◗ Medio círculo</button><button data-f="linea">➖ Línea</button><button data-f="onda">〰️ Onda</button></div>
<div><button data-a="fondo">🖼️ Fondo</button><button data-a="sinfondo">🚫 Quitar fondo</button><button data-a="lapiz">✏️ Lápiz</button><button data-a="mas">➕ Grande</button><button data-a="menos">➖ Chico</button><button data-a="girar">🔄 Girar</button><button data-a="borrar">🩹 Borrar</button></div>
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
function forma(f){
 g.setTransform(2,0,0,2,0,0);g.translate(f.x,f.y);g.rotate(f.r*Math.PI/180);g.scale(f.s,f.s);g.beginPath();
 if(abierta(f))trazo(f.k).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));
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
 });
 if(!limpio){g.setLineDash([6,6]);guia.forEach(([k,x,y,s,r=0])=>{forma({k,x,y,s,r});g.strokeStyle='#999';g.lineWidth=2;g.stroke()});g.setLineDash([])}
}
const pos=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*300/b.width,(e.clientY-b.top)*300/b.height]};
cv.onpointerdown=e=>{
 const [x,y]=pos(e);cv.setPointerCapture(e.pointerId);
 if(lapiz){sel=null;toque={pts:[[x,y],[x+.1,y]],c:color};items.push(toque)}
 else{
  sel=[...items].reverse().find(f=>{if(f.pts)return false;forma(f);if(abierta(f)){g.lineWidth=24;return g.isPointInStroke(x*2,y*2)}return g.isPointInPath(x*2,y*2)})||null;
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
 if(a==='guardar'){
  pintarTodo(true);const l=document.createElement('a');l.download='figuras-'+Date.now()+'.png';l.href=cv.toDataURL();l.click();toast('¡Guardado! 🎉');
 }
 pintarTodo();
});
function puntos(f){
 const n=(r,desde,hasta,dy)=>[...Array(33)].map((_,i)=>{const t=desde+(hasta-desde)*i/32;return[r*Math.cos(t),dy+r*Math.sin(t)]});
 const p=abierta(f)?trazo(f.k):{circulo:()=>n(30,0,6.283,0),medio:()=>n(34,3.1416,6.2832,15),cuadro:()=>[[-30,-30],[30,-30],[30,30],[-30,30]],rect:()=>[[-40,-18],[40,-18],[40,18],[-40,18]],tri:()=>[[0,-32],[34,28],[-34,28]]}[f.k]();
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
  if(!f.pts)return zones.push({t:'polygon',a:{points:texto(puntos(f))}});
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
