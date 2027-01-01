(()=>{const q=(s,e=document)=>[...e.querySelectorAll(s)],D=document,WA=D.documentElement.dataset.wa,liga=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,H=36e5,f12=d=>{const h=d.getHours();return`${h%12||12}:${String(d.getMinutes()).padStart(2,"0")} ${h<12?"a. m.":"p. m."}`},dia=d=>d.toLocaleDateString("es-VE",{weekday:"long",day:"numeric",month:"long"}).replace(",","");
/* 48 horas: una columna por hora */
q("[data-48]").forEach(z=>{const b=q("[data-dia]",z),t=z.querySelector("[name=hora]"),c=q(".col i",z),n=z.querySelector("[data-n]"),A=z.querySelector("[data-a]"),B=z.querySelector("[data-b]"),w=z.querySelector(".bt");let d=0;
const pon=()=>{if(!t.value)return;const a=new Date(),[h,m]=t.value.split(":"),i=new Date(a.getFullYear(),a.getMonth(),a.getDate()-d,+h,+m),p=(a-i)/H,li=new Date(+i+48*H),r=48-p;if(p<0){c.forEach(x=>x.classList.remove("ya"));z.classList.remove("tarde");n.textContent="?";A.textContent="Esa hora todavía no llega";B.textContent="Revisa el día o la hora.";return}
c.forEach((x,j)=>x.classList.toggle("ya",j<Math.floor(Math.min(48,p))));z.classList.toggle("tarde",r<=0);const e=Math.floor(r),mi=Math.floor((r-e)*60);
if(r<=0){n.textContent="48+";A.textContent="Ya pasó el plazo";B.textContent=`Venció el ${dia(li)}, a las ${f12(li)} Si no ha visto a un juez, avísale ya a un abogado.`}else{n.textContent=e||mi+"′";A.textContent=e?`${e==1?"hora queda":"horas quedan"}${mi?` y ${mi} min`:""}`:"minutos quedan";B.textContent=`Debe estar ante un juez antes del ${dia(li)}, a las ${f12(li)}`}
w.href=liga(`Hola, detuvieron a un familiar el ${dia(i)} a las ${f12(i)} Necesito al Dr. Salvador Acosta.`)};
b.forEach(x=>x.onclick=()=>{d=+x.dataset.dia;b.forEach(y=>y.setAttribute("aria-pressed",y==x));if(!t.value)t.focus();pon()});t.oninput=pon;setInterval(pon,3e4)});
/* frase que se completa */
q("[data-caso]").forEach(z=>{const s=z.querySelector("select"),p=q(".cp",z),pon=()=>p.forEach((x,i)=>x.hidden=i!=s.value);s.onchange=pon;pon()});
/* documentos marcados → hoja y mensaje */
q("[data-papeles]").forEach(z=>{const b=q(".chs button",z),o=z.querySelector("ol"),w=z.querySelector(".hoja .bt"),vac=o.innerHTML,base=w.href;b.forEach(x=>x.onclick=()=>{x.setAttribute("aria-pressed",x.getAttribute("aria-pressed")!="true");const l=b.filter(y=>y.getAttribute("aria-pressed")=="true").map(y=>y.textContent);o.innerHTML=l.length?l.map(t=>`<li>${t}</li>`).join(""):vac;w.href=l.length?liga(`Hola, necesito redactar con el Dr. Salvador Acosta: ${l.join(", ")}.`):base})});
})();
