(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],q=matchMedia("(prefers-reduced-motion:reduce)").matches;
const G=$$(".gl");if(!q)$$(".guirnalda .gl").forEach(g=>g.classList.add("infla"));
// reventar un globo y que vuelva a inflarse
G.forEach(g=>g.addEventListener("click",()=>{g.classList.remove("infla");g.classList.add("pum");setTimeout(()=>{g.classList.remove("pum");g.style.setProperty("--n",0);if(!q)g.classList.add("infla")},1600)}));
const f=$(".arma__g");if(f){const n=$("#nombre-fiesta"),t=$("#nom"),pinta=()=>{const c=$("[name=_col]:checked"),e=$("[name=_que]:checked").value;c.dataset.c.split(",").forEach((x,i)=>f.style.setProperty("--g"+i,x));const v=n.value.trim();t.textContent=v||"Tu nombre";t.setAttribute("font-size",Math.min(82,560/Math.max(6,(v||"Tu nombre").length)*1.12|0));$("#que").textContent=e;f.elements.servicio.value=e;f.elements.detalle.value=`Me gustan los colores ${c.value.toLowerCase()}${v?`. Es para ${v}`:""}.`};f.addEventListener("input",pinta);f.addEventListener("change",pinta);pinta()}
})();
