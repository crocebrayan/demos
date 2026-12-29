(()=>{const $$=(s,c=document)=>[...c.querySelectorAll(s)];
const b=$$(".punto"),p=$$(".pz");b.forEach((x,i)=>x.addEventListener("click",()=>{b.forEach((y,j)=>y.setAttribute("aria-pressed",i===j));p.forEach((y,j)=>y.hidden=i!==j)}));
// los puntos siguen a la foto aunque se recorte
const e=document.querySelector(".escena"),im=e&&e.querySelector("img");if(im){const X=b.map(x=>[parseFloat(x.style.left)/100,parseFloat(x.style.top)/100]);const pon=()=>{const w=im.clientWidth,h=im.clientHeight,k=Math.max(w/im.naturalWidth,h/im.naturalHeight)||1,W=im.naturalWidth*k,H=im.naturalHeight*k;b.forEach((x,i)=>{x.style.left=X[i][0]*W-(W-w)*.5+"px";x.style.top=X[i][1]*H-(H-h)*.7+"px"})};im.complete&&im.naturalWidth?pon():im.addEventListener("load",pon);addEventListener("resize",pon)}
const a=$$(".acabado__f div"),t=$$(".ac");$$(".muestras input").forEach((r,i)=>r.addEventListener("change",()=>{a.forEach((x,j)=>x.classList.toggle("on",i===j));t.forEach((x,j)=>x.hidden=i!==j)}));
})();
