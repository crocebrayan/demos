(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// el cielo va del amanecer a la noche
const D=$(".dia");if(D){const C=[["#dce6ee","#ffffff"],["#f4f1ea","#fff6d8"],["#bcd9ea","#fffbe6"],["#efad72","#ffe9a8"],["#171c38","#e9ecf8"]].map(x=>x.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)))),caps=$$(".cap"),as=$(".astro"),mez=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`;let p=0;
const pon=()=>{p=0;const m=innerHeight/2,q=caps.map(c=>{const r=c.getBoundingClientRect();return r.top+r.height/2});let i=q.findIndex(y=>y>m);let t;if(i<0){i=q.length-1;t=0}else if(!i){t=0}else{t=(m-q[i-1])/(q[i]-q[i-1]);i--}const j=Math.min(i+1,C.length-1);t=Math.max(0,Math.min(1,(t-.25)*2));D.style.setProperty("--cielo",mez(C[i][0],C[j][0],t));D.style.setProperty("--sol",mez(C[i][1],C[j][1],t));D.style.setProperty("--letra",i+t>3.45?"#f5f1ec":"#1b2136");
const r=D.getBoundingClientRect(),k=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));as.style.transform=`translate(${-20+k*100}vw,${62-Math.sin(k*Math.PI)*72}vh)`};
const pide=()=>{if(!p)p=requestAnimationFrame(pon)};addEventListener("scroll",pide,{passive:true});addEventListener("resize",pide);pon()}
// el álbum pasa las páginas
const H=$$(".hoja");if(H.length){let n=0;const t=$(".libro__b span"),b=$$("[data-pag]"),ver=()=>{H.forEach((h,i)=>{h.classList.toggle("pasada",i<n);h.inert=i!==n});t.textContent=$(".hoja:not(.pasada) h3").textContent;b[0].disabled=!n;b[1].disabled=n===H.length-1;b.forEach(x=>x.style.opacity=x.disabled?.35:1)};b.forEach(x=>x.addEventListener("click",()=>{n=Math.max(0,Math.min(H.length-1,n+ +x.dataset.pag));ver()}));ver()}
})();
