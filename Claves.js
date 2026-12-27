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
