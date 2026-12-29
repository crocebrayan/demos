(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const b=$$(".suelo button"),p=$$(".pan");b.forEach((x,i)=>x.addEventListener("click",()=>{b.forEach((y,j)=>y.setAttribute("aria-pressed",i===j));p.forEach((y,j)=>y.hidden=i!==j)}));
const hoy=$(`.semana [data-d="${new Date().getDay()}"]`);if(hoy)hoy.classList.add("hoy");
const a=$("#arranca");if(a){let t=0;const s=$("#seg"),r=$(".reloj"),l=$$(".reloj li"),fin=$("#fin");const para=()=>{clearInterval(t);t=0;a.textContent="Empezar";s.textContent=60;r.style.setProperty("--k",0);l.forEach(x=>x.classList.remove("on"))};
a.addEventListener("click",()=>{if(t)return para();fin.hidden=true;a.textContent="Parar";const i=performance.now();const pon=()=>{const e=(performance.now()-i)/1000;if(e>=60){para();s.textContent=0;r.style.setProperty("--k",1);a.textContent="Otra vez";fin.hidden=false;return}s.textContent=Math.ceil(60-e);r.style.setProperty("--k",e/60);l.forEach((x,k)=>x.classList.toggle("on",k===Math.floor(e/20)))};pon();t=setInterval(pon,200)})}
})();
