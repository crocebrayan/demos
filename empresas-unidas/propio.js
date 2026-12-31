/* Lo propio de esta web: la etiqueta que se llena y el viaje del grano. Sin esto, todo se lee igual. */
(()=>{const q=(s,e=document)=>[...e.querySelectorAll(s)],quieto=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* etiqueta y portada que se llenan con lo que la persona elige */
q("[data-arma]").forEach(m=>{const a=m.querySelector("[data-pedir]"),r=m.querySelector("[data-resumen]"),ent=m.querySelector("[data-refleja]"),eco=m.querySelector("[data-eco]"),bo=q("[data-item]",m);
const pon=()=>{const n=ent.value.trim();eco.textContent=n||eco.dataset.base;eco.classList.toggle("lleno",!!n);
q("[data-eti]",m).forEach(e=>{const g=e.dataset.eti,l=bo.filter(b=>b.getAttribute("aria-pressed")=="true"&&(g=="varios"?!b.dataset.uno:b.dataset.uno==g)).map(b=>b.dataset.corto);e.textContent=l.join(" · ")||e.dataset.base||""});
/* el kit ya escribió el mensaje; aquí se le suma el nombre */
const u=new URL(a.href),t=u.searchParams.get("text").replace(/ Es para: .*$/,"");a.href="https://wa.me/"+document.documentElement.dataset.wa+"?text="+encodeURIComponent(n?t+" Es para: "+n+".":t);
r.textContent=r.textContent.replace(/^Tu pedido: /,"Llevas: ")};
m.addEventListener("click",e=>e.target.closest("[data-item]")&&pon());ent.addEventListener("input",pon);pon()});
/* el viaje: cada foto sube sobre la anterior mientras bajas */
if(!quieto)q("[data-viaje]").forEach(z=>{const li=q("li",z),n=li.length,h=z.querySelector(".hilo b");z.classList.add("vivo");q("img",z).forEach(i=>i.loading="eager");let p=0;
const pinta=()=>{p=0;const r=z.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;const g=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),s=g*(n-1)*1.06;let va=0;
li.forEach((l,i)=>{const t=i?Math.min(1,Math.max(0,(s-i+1)/.72)):1,e=1-Math.pow(1-t,3);l.style.setProperty("--e",e.toFixed(4));if(t>.55)va=i});
li.forEach((l,i)=>{l.classList.toggle("va",i==va);l.classList.toggle("ya",i<va)});z.style.setProperty("--c",li[va].dataset.c);h.style.transform=`scaleY(${g.toFixed(4)})`},pide=()=>{if(!p)p=requestAnimationFrame(pinta)};
addEventListener("scroll",pide,{passive:true});addEventListener("resize",pide);pinta()});
})();
