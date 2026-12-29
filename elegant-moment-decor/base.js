// Motor común de las demos: menú, formularios a WhatsApp, visor de fotos, filtro, calificar y entrada suave.
(()=>{const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],N=document.body.dataset;
document.documentElement.classList.add("js");const quieto=matchMedia("(prefers-reduced-motion:reduce)").matches;
// menú
const nav=$(".nav"),bm=$(".nav__boton");const baja=()=>nav.classList.toggle("baja",scrollY>40);baja();addEventListener("scroll",baja,{passive:true});
$$(".mega").forEach(m=>{const b=$("button",m);let t;const pon=v=>{clearTimeout(t);m.classList.toggle("abre",v);b.setAttribute("aria-expanded",v)};
 b.addEventListener("click",e=>{e.preventDefault();pon(!m.classList.contains("abre")||matchMedia("(hover:hover) and (min-width:1000px)").matches)});
 if(matchMedia("(hover:hover) and (min-width:1000px)").matches){m.addEventListener("pointerenter",()=>pon(true));m.addEventListener("pointerleave",()=>{t=setTimeout(()=>pon(false),180)})}
 m.addEventListener("focusout",e=>{if(!m.contains(e.relatedTarget)&&innerWidth>=1000)pon(false)});m.addEventListener("keydown",e=>{if(e.key==="Escape"){pon(false);b.focus()}})});
const menu=v=>{nav.classList.toggle("abierto",v);bm.setAttribute("aria-expanded",v);document.body.classList.toggle("fijo",v)};
bm.addEventListener("click",()=>menu(!nav.classList.contains("abierto")));$$(".nav a").forEach(a=>a.addEventListener("click",()=>menu(false)));
// formularios: arman el mensaje y abren WhatsApp; nada se guarda
$$("form[data-wa]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),v=k=>(d[k]||"").trim();
 let t="Hola"+(v("nombre")?`, soy ${v("nombre")}`:"")+".";if(v("servicio"))t+=` ${N.f1||"Necesito"}: ${v("servicio")}.`;if(v("zona"))t+=` ${N.f2||"Estoy en"} ${v("zona")}.`;if(v("detalle"))t+=` ${v("detalle")}`;if(v("telefono"))t+=` Mi teléfono: ${v("telefono")}.`;
 const u=`https://wa.me/${N.wa}?text=${encodeURIComponent(t)}`;const s=$(".aviso",f);if(s){s.textContent="";s.append("Tu mensaje está listo. ",Object.assign(document.createElement("a"),{href:u,target:"_blank",rel:"noopener",textContent:"Abrir WhatsApp"}))}window.open(u,"_blank","noopener")}));
// formulario por pasos
$$("form[data-pasos]").forEach(f=>{const p=$$(".paso",f);let i=0;const ver=(k,foco)=>{i=k;p.forEach((x,j)=>x.hidden=j!==k);$$(".avance i",f).forEach((x,j)=>x.classList.toggle("on",j<=k));if(foco)$("input,button",p[k])?.focus({preventScroll:true})};ver(0);
 $$(".sigue",f).forEach(b=>b.addEventListener("click",()=>{const mal=$$("input",p[i]).find(x=>!x.checkValidity());mal?mal.reportValidity():ver(i+1,1)}));$$(".vuelve",f).forEach(b=>b.addEventListener("click",()=>ver(i-1,1)));
 f.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("input")&&i<p.length-1){e.preventDefault();$(".sigue",p[i])?.click()}});
 $$('input[type=radio]',p[0]).forEach(r=>r.addEventListener("click",e=>{if(e.detail)setTimeout(()=>ver(1,1),220)}))});
// visor
const v=$(".visor");if(v){let l=[],k=0;const im=$("img",v),pon=()=>{const b=l[k];im.src=b.dataset.grande;im.alt=$("img",b).alt;$("p",v).textContent=im.alt};
 $$("[data-grande]").forEach(b=>b.addEventListener("click",()=>{l=$$("[data-grande]").filter(x=>!x.hidden);k=l.indexOf(b);pon();v.showModal()}));
 const mv=d=>{k=(k+d+l.length)%l.length;pon()};$(".visor__a",v).onclick=()=>mv(-1);$(".visor__s",v).onclick=()=>mv(1);$(".visor__x",v).onclick=()=>v.close();v.addEventListener("click",e=>{if(e.target===v)v.close()});v.addEventListener("keydown",e=>{if(e.key==="ArrowRight")mv(1);if(e.key==="ArrowLeft")mv(-1)})}
$$("[data-filtro]").forEach(b=>b.addEventListener("click",()=>{$$("[data-filtro]").forEach(x=>x.setAttribute("aria-pressed",x===b));$$("[data-tipo]").forEach(x=>x.hidden=b.dataset.filtro!=="todo"&&x.dataset.tipo!==b.dataset.filtro)}));
// calificar: 5 estrellas va directo a Google; con menos, la persona elige (Google no permite cerrarle la puerta a nadie)
const c=$(".califica");if(c)$$("input[name=nota]",c).forEach(r=>r.addEventListener("change",()=>{const n=+r.value;$(".cal5",c).hidden=n!==5;$(".cal4",c).hidden=n===5;if(n===5&&!c.dataset.ido){c.dataset.ido=1;setTimeout(()=>{location.href=N.resena},1600)}}));
// entrada suave: solo lo que aún no se ve
if(!quieto&&"IntersectionObserver"in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ya");o.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});$$("[data-entra]").forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add("espera");o.observe(e)}})}
})();
