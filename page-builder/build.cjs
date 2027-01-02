// Run pnpm install in this directory, then node build.cjs. No external data is fetched.
const {JSDOM,VirtualConsole}=require('jsdom')
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const root=path.join(__dirname,'../touba')
const read=f=>fs.readFileSync(path.join(root,f),'utf8')
const write=(f,s)=>fs.writeFileSync(path.join(root,f),s)
const {pages,readers,path:relative,base,languages}=require('../touba/pages.js')
const scripts=['pages','routes','shell','adhan','app','update','lineage','experience','home-polish','presentation']
const css=['update','experience','lineage','home-polish','site','sanctuary']
const absolute=(k,l)=>new URL(relative(k,l),base).href
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const homepage=read('index.html')
const tag=homepage.match(/<meta name="google-site-verification"[^>]*>/)[0]
const mosque=JSON.parse(homepage.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)[1])
const app=scripts.map(name=>'<script>\n'+read(name+'.js')+'\n//# sourceURL='+name+'.js\n</script>').join('')
const external=scripts.map(name=>'<script defer src="'+name+'.js"></script>').join('\n')
const links=css.map(name=>'<link rel="stylesheet" href="'+name+'.css">').join('\n')
const header=(key,lang)=>'<!doctype html><html lang="'+lang+'" data-page="'+key+'"><head><meta charset="utf-8">'
const langIdx=l=>languages.indexOf(l)
const clean=s=>s.replace(/\s+/g,' ').trim()
const available=[]
async function page(k,l){
  const url=absolute(k,l)
  const report=new VirtualConsole(),errors=[]
  report.on('jsdomError',e=>errors.push(e.detail?.stack||e.message))
  const dom=new JSDOM(header(k,l)+'</head><body>'+app+'</body></html>',{
    url,runScripts:'dangerously',virtualConsole:report,pretendToBeVisual:true,
    beforeParse(w){
      w.matchMedia=()=>({matches:true,addEventListener(){}})
      w.IntersectionObserver=class {observe(){}unobserve(){}disconnect(){}}
      w.scrollTo=w.HTMLElement.prototype.scrollIntoView=()=>{}
      w.HTMLMediaElement.prototype.pause=w.HTMLMediaElement.prototype.load=()=>{}
      w.HTMLMediaElement.prototype.play=()=>Promise.resolve()
      w.fetch=async()=>({ok:true,json:async()=>({albums:[]})})
      w.AbortSignal.timeout=()=>new w.AbortController().signal
    }
  })
  const d=dom.window.document
  try{
    await new Promise(resolve=>setImmediate(resolve))
    if(errors.length)throw Error(k+' '+l+' '+errors.slice(0,2).join('\n').slice(0,980))
    assert(d.documentElement.classList.contains('ready'),k+' JS did not finish')
    assert.equal(d.documentElement.lang,l)
    const select=s=>d.querySelector(s)
    const contents=select('body.storyMode')?select('#stories'):select('main')
    if(k==='home')assert.equal(select('#memories .eventShelf').children.length,3)
    if(k==='events')assert(select('#events details').open)
    if(k==='media')assert(select('#deck'))
    if(k==='about')assert(select('#heritage a[href*="glossary"]'))
    assert.equal(select('.brand').getAttribute('href'),relative('home',l))
    assert(select('nav a[href*="prayer-times"]'))
    assert(select('nav a[href*="mame-diarra-bousso"]'))
    const heading=contents.querySelectorAll('h1')
    if(!heading.length){
      const h=d.createElement('h1')
      h.textContent=pages[k][langIdx(l)+1]
      contents.prepend(h)
    }
    // Ephemeral times, account controls and rotating reminders are populated on load.
    const body=d.createElement('body')
    body.className=d.body.className
    body.append(select('header'),contents,select('footer'))
    body.querySelectorAll('[data-inactive],#toolsK,#mini,dialog,#bulletins,#featured,#horizon,#calendar,#selected,#status,#atAGlance,#prefsBtn,#monthTable,#monthBtn,#countdown,#hijri,#localDate,#times,#notices,#calcNote,#installSite,.leaf,.welcome,#imageTerms,#listenTools,.timeTools,.lnCopy,.lnZoom button').forEach(el=>el.remove())
    if(k==='home'){
      body.querySelector('#prayers .prayerTitle')?.remove()
      body.querySelector('#friday')?.remove()
      body.querySelector('#localStories>h2')?.remove()
      body.querySelector('#localStories>.label')?.remove()
      body.querySelector('#toubaTV').hidden=false
      body.querySelector('.memoryChoice')?.remove()
      body.querySelector('#communityHub')?.remove()
      body.querySelectorAll('.oldArchive,#posterHistory,#albumMI,.memoryGrid,.tvTools,#moreFilms,#tvCount').forEach(el=>el.remove())
    }
    if(k==='media')body.querySelectorAll('#toubaTV,#tvNav,.learnK').forEach(el=>el.remove())
    if(k==='give')body.querySelector('.progressK')?.remove()
    body.querySelectorAll('audio,video').forEach(el=>el.removeAttribute('src'))
    body.querySelectorAll('[data-fr]').forEach(el=>{delete el.dataset.fr;delete el.dataset.wo;delete el.dataset.en})
    body.querySelectorAll('[onclick]').forEach(el=>el.removeAttribute('onclick'))
    body.querySelectorAll('a[data-destination]').forEach(el=>delete el.dataset.destination)
    const dropdown=body.querySelector('#communityList')
    dropdown.hidden=false
    const menu=d.createElement('details')
    const summary=d.createElement('summary')
    summary.textContent=body.querySelector('#community').textContent
    menu.append(summary,dropdown)
    body.querySelector('.dropdown').replaceChildren(menu)
    body.querySelectorAll('header select,#menu').forEach(el=>el.remove())
    const isHome=k==='home'
    const h1=body.querySelectorAll('h1')
    assert.equal(h1.length,1,k+' needs 1 heading, got '+h1.length)
    assert(!/undefined|\[object Object\]/.test(body.innerHTML),k+' invalid contents')
    const headingText=pages[k][langIdx(l)+1],title=headingText+(isHome?'':' · Keur Serigne Touba Detroit')
    const description=[...body.querySelectorAll('p')].map(el=>clean(el.textContent)).find(v=>v.length>42)
    const altDescriptions=[
      'Join the Dahira of Keur Serigne Touba Detroit, also known as Touba Michigan, for prayer, recitation and service.',
      'Retrouvez le dahira de Keur Serigne Touba Detroit, aussi appelé Touba Michigan, pour prier, réciter et servir.',
      'Nanu daje ci Keur Serigne Touba Detroit, di Touba Michigan, ngir julli, jàng ak liggéeyal Yàlla.']
    const lead=isHome?[
      'Keur Serigne Touba Detroit, also known as Touba Michigan, welcomes you for Jumu’ah every Friday at 2 PM, Qur’an study and the recitation of Khassidas.',
      'Keur Serigne Touba Detroit, aussi appelé Touba Michigan, vous accueille pour la prière du vendredi à 14 h, l’étude du Coran et la récitation des khassaïdes.',
      'Keur Serigne Touba Detroit, di Touba Michigan, da leen di dalal àjjuma ju nekk ci 14 h ngir julli, jàng Alxuraan ak xasida yi.'
    ][langIdx(l)]:description||headingText+' · '+altDescriptions[langIdx(l)]
    const meta=esc(lead.length>185?lead.slice(0,181).replace(/\s+\S*$/,'')+'…':lead)
    const schema=isHome?mosque:{'@context':'https://schema.org','@type':({about:'AboutPage',visit:'ContactPage',videos:'CollectionPage',gallery:'CollectionPage'})[k]||'WebPage',name:title,inLanguage:l,url,isPartOf:{'@type':'WebSite',name:'Keur Serigne Touba Detroit',url:base}}
    const alternates=[...languages,'x-default'].map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+absolute(k,code==='x-default'?'en':code)+'">').join('\n')
    const out=header(k,l)+(isHome&&l==='en'?tag:'')+'\n'+
      '<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#063e34">\n'+
      '<meta name="robots" content="'+(k==='store'?'noindex,follow':'index,follow,max-image-preview:large')+'">\n'+
      '<title>'+esc(title)+'</title><meta name="description" content="'+meta+'">\n'+
      '<link rel="canonical" href="'+url+'">\n'+alternates+'\n'+
      '<meta property="og:url" content="'+url+'"><meta property="og:description" content="'+meta+'"><meta property="og:title" content="'+esc(title)+'">\n'+
      '<meta property="og:type" content="website"><meta property="og:image" content="'+base+'touba-share.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">\n'+
      '<link rel="manifest" href="app.webmanifest"><link rel="icon" href="mark192.png"><link rel="apple-touch-icon" href="mark192.png"><link rel="sitemap" type="application/xml" href="sitemap.xml">\n'+
      '<script type="application/ld+json">'+JSON.stringify(schema)+'</script>\n'+links+'\n'+external+'\n</head>\n'+body.outerHTML+'\n</html>'
    write(isHome&&l==='en'?'index.html':relative(k,l),out)
    if(k!=='store')available.push(url)
  } finally {dom.window.close()}
}
;(async()=>{
 for(const key of Object.keys(pages)){
   for(const lang of languages)await page(key,lang)
   console.log(key,'EN FR WO')
 }
 for(const k of Object.keys(readers))for(const l of languages){
   const url=absolute(k,l)
   assert(read(relative(k,l)).includes(url),url)
   available.push(url)
 }
 write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+available.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
 console.log('Published locally',available.length,'searchable addresses')
})().catch(e=>{console.error(e.stack.slice(0,1250));process.exitCode=1})

