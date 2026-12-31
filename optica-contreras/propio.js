const $ = selector => document.querySelector(selector)
const {root,wa} = document.documentElement.dataset
const modal = $('dialog')
const query=new URLSearchParams(location.search)
const campaign=['utm_source','utm_campaign'].map(key=>query.get(key)).filter(value=>value && /^[a-zA-Z0-9_-]{1,48}$/.test(value)).join(' / ')
if(campaign){
  for(const a of document.querySelectorAll('a[href]')){
    const destination=new URL(a.href)
    if(destination.origin!==location.origin)continue
    for(const key of ['utm_source','utm_campaign']){
      const value=query.get(key)
      if(value && /^[a-zA-Z0-9_-]{1,48}$/.test(value))destination.searchParams.set(key,value)
    }
    a.href=destination.href
  }
}
function recordIntent(event,kind){
  window.dataLayer=window.dataLayer||[]
  window.dataLayer.push({event,kind,campaign})
}
if($('.hero') && 'IntersectionObserver' in window){
  const dock=$('.dock')
  const observer=new IntersectionObserver(([entry])=>{dock.hidden=entry.isIntersecting})
  observer.observe($('.hero .buttons'))
}
const shop = $('.shop')
const pdfs = {
  dama:'1rCrEC0H2TspyX36L3HW4ixCNrnJa_S9R',
  caballero:'1tYQT0Bm3P6Ty-mjhxXsy7C6GUdPTu3kI',
  alta:'1PFQRAFvpUJDb_yw-DVPB6fHC0zUNtlJe'
}
const groups = {dama:'Dama',caballero:'Caballero',infantil:'Niños',alta:'Gama alta'}
const models = []
function add(group,page,index=0){
  const premium=group==='alta'
  const audience=premium?(page<10?'dama':page<18?'caballero':'infantil'):group
  const position=[3,4,1,2][index]
  const code=group[0].toUpperCase()+String(page).padStart(2,'0')+(premium?'-'+position:'')
  models.push({position,group,page,index,audience,code})
}
for(let page=2;page<=12;page++){
  add('dama',page)
  if(page<=11) add('caballero',page)
}
for(let page=3;page<=22;page++){
  if(page===10||page===18) continue
  for(let i=0;i<4;i++) add('alta',page,i)
}
let group=shop?.dataset.group||'todos'
let count=8
const modelName = item => groups[item.audience]+(item.group==='alta'?' · Gama alta':'')+' '+item.code
function productPhoto(item){
  const style=item.group==='alta'?`width:200%;height:200%;left:-${item.index%2*100}%;top:-${Math.floor(item.index/2)*100}%`:''
  return `<span class="frame"><img style="${style}" src="${root}img/${item.group}-${item.page}.webp" alt=""></span>`
}
function draw(){
  const term=$('.search input').value.toUpperCase().replace(/[^A-Z0-9]/g,'')
  const choices=models.filter(m=>term ? m.code.replace('-','').includes(term) : group==='todos'||m.audience===group||m.group===group)
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===group))
  $('.products').innerHTML=choices.slice(0,count).map(m=>`<button data-code="${m.code}">${productPhoto(m)}<span class="caption"><span>${groups[m.audience]} <strong>Cód. ${m.code}</strong></span><b>Cotizar ↗</b></span></button>`).join('')
  $('.more button').hidden=count>=choices.length
  $('.more small').textContent=!choices.length?'No encontramos ese código. Prueba con la letra y el número de página.':`${Math.min(count,choices.length)} de ${choices.length} referencias`
}
function filter(value){
  $('.search input').value=''
  group=value
  count=8
  draw()
}
function display(title,body){
  $('.inner').innerHTML=`<h2 id="modal-title">${title}</h2>${body}`
  if(!modal.open) modal.showModal()
  modal.scrollTop=0
  $('.close').focus()
}
const direct=(title,msg)=>`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(msg)}">${title} ↗</a>`
function choose(title,values,name){
  return `<fieldset><legend>${title}</legend>${values.map(value=>`<label><input required type="radio" name="${name}" value="${value}"><span>${value}</span></label>`).join('')}</fieldset>`
}
function form(title,body,compose){
  display(title,`<form>${body}<button type="submit" class="btn">Revisar solicitud →</button><small>Podrás revisar los datos antes de abrir WhatsApp.</small></form>`)
  $('dialog form').onsubmit=event=>{
    event.preventDefault()
    const data=Object.fromEntries(new FormData(event.currentTarget))
    const message=compose(data)+(campaign?'\nReferencia de campaña: '+campaign:'')
    const purpose=title.split(' · ')[0]
    recordIntent('solicitud_revisada',purpose)
    const review=document.createElement('section')
    review.className='summary'
    review.innerHTML=`<p></p>${direct('Abrir WhatsApp',message)}<button type="button" class="under">Editar solicitud</button><small>La óptica confirma por WhatsApp el horario, precio o disponibilidad.</small>`
    review.querySelector('p').textContent=message
    const form=event.currentTarget
    const heading=$('#modal-title')
    const initial=heading.textContent
    heading.textContent='Revisa tu solicitud'
    form.hidden=true
    form.after(review)
    modal.scrollTop=0
    review.querySelector('a').onclick=()=>recordIntent('whatsapp_click',purpose)
    review.querySelector('a').focus()
    review.querySelector('button').onclick=()=>{
      heading.textContent=initial
      review.remove()
      form.hidden=false
      form.querySelector('input')?.focus()
    }
  }
}
function quote(m){
  const ref=new URL(root+'monturas/',location.href)
  ref.searchParams.set('modelo',m.code)
  const detail=`Catálogo ${groups[m.group]}, página ${m.page}${m.group==='alta'?', foto '+m.position+' ('+['arriba a la izquierda','arriba a la derecha','abajo a la izquierda','abajo a la derecha'][m.position-1]+')':''}`
  form('Cotizar · Código '+m.code,productPhoto(m)+`<small>${detail}</small>`+choose('¿Qué necesitas?',['Solo montura','Montura y cristales'],'tipo')+
    choose('¿Ya tienes fórmula?',['Sí','Necesito consulta','No aplica'],'formula')+
    choose('¿Cuándo te gustaría comprar?',['Esta semana','Este mes','Estoy comparando'],'plazo')+
    `<button type="button" class="under" data-book="${m.group}">Ver catálogo completo</button>`,
    d=>`Hola, ¿me confirman disponibilidad y precio en USD de la montura ${m.code}?\n${detail}.\n${ref.href}\nQuiero cotizar: ${d.tipo}. Fórmula: ${d.formula}. Compra: ${d.plazo}.`)
}
function book(key){
  if(!pdfs[key])key='alta'
  const url='https://drive.google.com/file/d/'+pdfs[key]
  display('Catálogo de '+groups[key].toLowerCase(),`<div class="book-buttons">${Object.keys(pdfs).map(k=>`<button data-book="${k}" aria-pressed="${k===key}">${groups[k]}</button>`).join('')}</div><iframe title="Catálogo original" src="${url}/preview"></iframe><button data-shop="${key}" class="btn">Elegir una montura</button><a class="under" target="_blank" rel="noopener" href="${url}/view">Abrir en Drive ↗</a>`)
}
const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Caracas'}).format(new Date())
const flows={
  pdf:()=>book(group),
  cita:()=>form('Solicita tu consulta',`<p>Elige tu preferencia. Te confirmamos la cita por WhatsApp.</p>`+
    choose('¿Qué quieres hacer?',['Revisar mi vista','Actualizar mi fórmula','Consulta y lentes'],'motivo')+
    choose('¿Para quién es?',['Adulto','Niño','Más de una persona'],'paciente')+
    `<label class="line-input">Día preferido<input type="date" name="fecha" min="${today}" required></label>`+
    choose('¿Qué turno te conviene?',['Mañana','Tarde'],'turno'),
    d=>`Hola, quisiera una consulta oftalmológica. ${d.motivo}. Paciente: ${d.paciente}. ¿Hay disponibilidad el ${d.fecha.split('-').reverse().join('/')} en la ${d.turno.toLowerCase()}? ¿Me confirman la hora y el costo en USD?`),
  pedido:()=>form('Consulta tu pedido',`<p>La óptica revisará tu orden y te responderá por WhatsApp.</p><label class="line-input">Número de orden<input name="orden" required maxlength="40" pattern=".*\\S.*" placeholder="Como aparece en tu recibo"></label>`+
    choose('¿Qué necesitas saber?',['Estado del pedido','Fecha de retiro'],'motivo'),d=>`Hola, mi orden es ${d.orden.trim()}. ¿Me ayudan con esta consulta? ${d.motivo}.`),
  promo:()=>form('Consulta las promociones',choose('¿Qué buscas?',['Lentes completos','Solo montura','Consulta oftalmológica'],'tipo')+
    choose('¿Para quién?',['Adulto','Niño','Familia'],'persona'),d=>`Hola, ¿qué promociones tienen vigentes para ${d.tipo.toLowerCase()}? Es para: ${d.persona}.`),
  cristales:()=>form('Cotiza tus cristales',choose('¿Qué indica tu fórmula?',['Visión sencilla','Bifocales','Multifocales','Quiero orientación'],'tipo')+choose('¿Tienes montura?',['Ya tengo','Quiero elegir una'],'marco'),d=>`Hola, quisiera cotizar cristales. ${d.tipo}. Montura: ${d.marco}. ¿Me confirman el total en USD y el plazo de entrega?`),
  visita:()=>display('Visítanos en La Hoyada',`<p>Oficentro Edal, Avenida Este 6, Caracas. Cerca del metro La Hoyada.</p><a class="btn" href="https://www.google.com/maps?cid=6299830503140019409" target="_blank" rel="noopener">Abrir Google Maps ↗</a>${direct('Confirmar horario','Hola, ¿me confirman el horario de atención para mi visita?')}<a class="under" href="tel:+584129251004">Llamar al 0412-9251004</a>`),
  chat:()=>display('¿Qué necesitas?',`<button class="btn" data-shop="todos">Cotizar monturas</button><button class="btn" data-open="cita">Solicitar consulta</button><button class="btn" data-open="pedido">Preguntar por mi pedido</button>${direct('Otra pregunta','Hola, quisiera hacerles una pregunta.')}`)
}
const slides=[
  ['mirada','Mujer con lentes oscuros de montura ancha','Encuentra tus<br><span>próximos lentes.</span>','dama'],
  ['hombre','Hombre con lentes de marco fino','Monturas para<br><span>cada día.</span>','caballero'],
  ['infantil','Niño con lentes frente a una cartilla','Lentes para<br><span>los más chicos.</span>','infantil']
]
function selectSlide(index){
  const [image,alt,title,collection]=slides[index]
  $('.scene img').src=root+'img/'+image+'.webp'
  $('.scene img').alt=alt
  $('.scene').dataset.index=index
  $('.copy h1').innerHTML=title
  document.querySelectorAll('[data-slide]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.slide===index))
  filter(collection)
}
function menu(open){
  $('.toggle').setAttribute('aria-expanded',open)
  $('#menu').classList.toggle('open',open)
}
document.addEventListener('click',event=>{
  const b=event.target.closest('button')
  if(!b?.matches('.toggle')) menu(false)
  if(!b) return
  const data=b.dataset
  if(b.matches('.toggle'))menu(b.getAttribute('aria-expanded')!=='true')
  if(b.matches('.close'))modal.close()
  if(data.open){
    flows[data.open]()
    if(data.open==='cristales'){
      const preset={'vision-sencilla':'Visión sencilla',bifocales:'Bifocales',multifocales:'Multifocales'}
      const type=preset[location.pathname.split('/').filter(Boolean).at(-1)]
      if(type) $('dialog input[value="'+type+'"]').checked=true
    }
  }
  if(data.crystal){
    flows.cristales()
    $('dialog input[value="'+data.crystal+'"]').checked=true
  }
  if(data.score){
    document.querySelectorAll('[data-score]').forEach(star=>{
      star.classList.toggle('gold',Number(star.dataset.score)<=Number(data.score))
      star.setAttribute('aria-pressed',star===b)
    })
    $('.rate small').textContent=data.score+' de 5. Selecciona también tus estrellas en Google.'
  }
  if(data.lens!==undefined){
    document.querySelectorAll('[data-lens]').forEach(el=>el.setAttribute('aria-pressed',el===b))
    document.querySelectorAll('.lens-panel article').forEach((el,i)=>el.hidden=i!==Number(data.lens))
  }
  if(data.filter)filter(data.filter)
  if(data.slide!==undefined)selectSlide(data.slide)
  if(data.code)quote(models.find(m=>m.code===data.code))
  if(data.book)book(data.book)
  if(b.matches('.more button')){ count+=12; draw() }
  if(data.shop){
    modal.close()
    if(!shop){location.href=root+'monturas/?grupo='+data.shop;return}
    filter(data.shop)
    shop.scrollIntoView()
  }
})
document.addEventListener('keydown',e=>{if(e.key==='Escape') menu(false)})
if(shop){
  $('.search input').addEventListener('input',()=>{
    count=8
    group='todos'
    draw()
  })
  const params=new URLSearchParams(location.search)
  const requested=params.get('grupo')
  if(Object.hasOwn(groups,requested))group=requested
  draw()
  const model=models.find(m=>m.code===params.get('modelo'))
  if(model) quote(model)
}





