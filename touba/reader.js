(() => {
 const doc=document.documentElement
 const $=selector=>document.querySelector(selector)
 const all=selector=>[...document.querySelectorAll(selector)]
 const jump=$('#jump'),sections=all('article section'),links=all('nav a[href^="#"]')
 let last=-1,queued=false
 function progress(){
  queued=false
  const y=scrollY
  const end=doc.scrollHeight-innerHeight
  const index=y>=end-3?sections.length-1:Math.max(0,sections.filter(el=>el.getBoundingClientRect().top<innerHeight*.33).length-1)
  $('.meter').style.setProperty('--read',Math.max(0,Math.min(1,y/Math.max(1,end))))
  const inBody=y>=$('.opening').offsetHeight
  if(index===last&&!!$('.languages a').hash===inBody)return
  last=index
  $('.counter').textContent=String(index+1).padStart(2,'0')+' / '+String(sections.length).padStart(2,'0')
  const hash='#'+sections[index].id
  for(const link of links){
   if(link.hash===hash)link.setAttribute('aria-current','location')
   else link.removeAttribute('aria-current')
  }
  const sidebar=$('aside'),active=$('aside a[aria-current]')
  if(active&&sidebar.clientHeight){
   const offset=active.offsetTop
   if(offset<sidebar.scrollTop||offset+active.offsetHeight>sidebar.scrollTop+sidebar.clientHeight)
    sidebar.scrollTop=offset-sidebar.clientHeight/2
  }
  for(const a of all('.languages a'))a.hash=inBody?hash:''
 }
 function queue(){if(!queued){queued=true;requestAnimationFrame(progress)}}
 addEventListener('scroll',queue,{passive:true})
 addEventListener('resize',queue)
 addEventListener('load',queue)
 document.addEventListener('click',e=>{if(!jump.querySelector('summary').contains(e.target))jump.open=false})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&jump.open){jump.open=false;jump.querySelector('summary').focus()}})
 function toggle(selector,key,style){
  const button=$(selector)
  function set(on){
   doc.classList.toggle(style,on)
   button.setAttribute('aria-pressed',String(on))
   if(selector==='#size')button.textContent=on?'A−':'A+'
   queue()
  }
  try{set(localStorage.getItem(key)==='1')}catch{}
  button.onclick=()=>{
   const y=sections[last]?.getBoundingClientRect().top
   set(!doc.classList.contains(style))
   if(selector==='#size'&&y!==undefined&&y<innerHeight*.33)scrollBy({top:sections[last].getBoundingClientRect().top-y,behavior:'instant'})
   try{localStorage.setItem(key,doc.classList.contains(style)?'1':'0')}catch{}
  }
 }
 toggle('#mode','nightK','night')
 toggle('#size','toubaLarge','large')
 $('#print').onclick=()=>print()
 const photo=$('dialog')
 for(const a of all('.zoom'))a.onclick=e=>{
  if(!photo.showModal||e.ctrlKey||e.metaKey)return
  e.preventDefault()
  const img=$('dialog img')
  img.src=a.href;img.alt=a.querySelector('img').alt
  $('dialog p').textContent=img.alt
  photo.showModal()
 }
 $('dialog button').onclick=()=>photo.close()
 photo.onclick=e=>{if(e.target===photo)photo.close()}
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})
 progress()
})()
