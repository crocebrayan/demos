const $ = selector => document.querySelector(selector)
const {root,wa} = document.documentElement.dataset
const modal = $('dialog')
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
  const code=group[0].toUpperCase()+String(page).padStart(2,'0')+(premium?'-'+(index+1):'')
  models.push({group,page,index,audience,code})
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
  const choices=models.filter(m=>group==='todos'||m.audience===group||m.group===group)
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===group))
  $('.products').innerHTML=choices.slice(0,count).map(m=>`<button data-code="${m.code}">${productPhoto(m)}<span class="caption">${modelName(m)}<b>Cotizar ↗</b></span></button>`).join('')
  $('.more button').hidden=count>=choices.length
  $('.more small').textContent=`${Math.min(count,choices.length)} de ${choices.length} referencias`
}
function filter(value){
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
  display(title,`<form>${body}<button type="submit" class="btn">Continuar a WhatsApp ↗</button><small>Revisa el mensaje en WhatsApp antes de enviarlo.</small></form>`)
  $('dialog form').onsubmit=event=>{
    event.preventDefault()
    const data=Object.fromEntries(new FormData(event.currentTarget))
    window.open('https://wa.me/'+wa+'?text='+encodeURIComponent(compose(data)),'_blank','noopener')
  }
}
function quote(m){
  const ref=new URL(root+'monturas/',location.href)
  ref.searchParams.set('modelo',m.code)
  form('Cotizar '+modelName(m),productPhoto(m)+choose('¿Qué necesitas?',['Solo montura','Montura y cristales'],'tipo')+
    choose('¿Ya tienes fórmula?',['Sí','Necesito consulta','No aplica'],'formula')+
    choose('¿Cuándo te gustaría comprar?',['Esta semana','Este mes','Estoy comparando'],'plazo')+
    `<button type="button" class="under" data-book="${m.group}">Ver catálogo completo</button>`,
    d=>`Hola, ¿tienen disponible esta montura? ${modelName(m)}, pág. ${m.page}. ${ref.href} Quiero cotizar: ${d.tipo}. Fórmula: ${d.formula}. Compra: ${d.plazo}.`)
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
    choose('¿Para quién es?',['Adulto','Niño','Más de una persona'],'paciente')+
    `<label class="line-input">Día preferido<input type="date" name="fecha" min="${today}" required></label>`+
    choose('¿Qué turno te conviene?',['Mañana','Tarde'],'turno'),
    d=>`Hola, quisiera una consulta oftalmológica. Paciente: ${d.paciente}. ¿Hay disponibilidad el ${d.fecha.split('-').reverse().join('/')} en la ${d.turno.toLowerCase()}?`),
  pedido:()=>form('Consulta tu pedido',`<p>La óptica revisará tu orden y te responderá por WhatsApp.</p><label class="line-input">Número de orden<input name="orden" required maxlength="40" pattern=".*\\S.*" placeholder="Como aparece en tu recibo"></label>`+
    choose('¿Qué necesitas saber?',['Estado del pedido','Fecha de retiro'],'motivo'),d=>`Hola, mi orden es ${d.orden.trim()}. ¿Me ayudan con esta consulta? ${d.motivo}.`),
  promo:()=>form('Consulta las promociones',choose('¿Qué buscas?',['Lentes completos','Solo montura','Consulta oftalmológica'],'tipo')+
    choose('¿Para quién?',['Adulto','Niño','Familia'],'persona'),d=>`Hola, ¿qué promociones tienen vigentes para ${d.tipo.toLowerCase()}? Es para: ${d.persona}.`),
  cristales:()=>form('Cotiza tus cristales',choose('¿Qué indica tu fórmula?',['Visión sencilla','Bifocales','Multifocales','Quiero orientación'],'tipo')+choose('¿Tienes montura?',['Ya tengo','Quiero elegir una'],'marco'),d=>`Hola, quisiera cotizar cristales. ${d.tipo}. Montura: ${d.marco}.`),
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
  if(data.open)flows[data.open]()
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
  const params=new URLSearchParams(location.search)
  const requested=params.get('grupo')
  if(Object.hasOwn(groups,requested))group=requested
  draw()
  const model=models.find(m=>m.code===params.get('modelo'))
  if(model) quote(model)
}

