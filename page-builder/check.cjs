// Local QA for the published HTML. Never executes site code or fetches network resources.
// Run "node check.cjs" after "node build.cjs".
const { JSDOM } = require('jsdom')
const fs = require('node:fs')
const path = require('node:path')
const { base, pages, readers, languages, path: fileName, aliases } = require('../touba/pages.js')
const root = path.resolve(__dirname, '../touba')
const read = name => fs.readFileSync(path.join(root, name), 'utf8')
const expected = new Map()
const urlFor = (key, lang) => new URL(fileName(key, lang), base).href
const failures = new Set(), warnings = new Set()
const requireCheck = (pass, error) => {if (!pass) failures.add(error)}
const ids = new Map(), links = [], incoming = new Set()
const siteFiles = new Set(fs.readdirSync(root))
const files = new Set([...siteFiles,...fs.readdirSync(path.join(root,'media')).map(x=>'media/'+x)])
for (const key of Object.keys({...pages,...readers})) {
  if (key==='store') continue
  for (const lang of languages) expected.set(urlFor(key, lang),{key,lang})
}
const xml = new JSDOM(read('sitemap.xml'), { contentType: 'application/xml' })
const locations = Array.from(xml.window.document.querySelectorAll('url > loc'), el => el.textContent.trim())
xml.window.close()
const urls = new Set(locations)
requireCheck(urls.size === locations.length,'Duplicate URL in sitemap')
requireCheck(read('../robots.txt').includes('Sitemap: '+base+'sitemap.xml'),'Missing robots sitemap')
requireCheck(!/^\s*Disallow:\s*\/(?:touba\/?|\*)?\s*$/im.test(read('../robots.txt')), 'Check robots exclusions')
for (const url of expected.keys()) requireCheck(urls.has(url), 'Missing page '+url)
for (const url of urls) requireCheck(expected.has(url), 'Unexpected page '+url)
for (const f of ['store.html','store-fr.html','store-wo.html','preview.html','studio-demo.html']) {
  requireCheck(!urls.has(base+f), 'Nonpublic page in sitemap '+f)
  requireCheck(/<meta[^>]+noindex[^>]*>/i.test(read(f)), 'No noindex directive for '+f)
}
const webFile = url => decodeURIComponent(url.pathname.slice(new URL(base).pathname.length)) || 'index.html'
for (const [url,{key,lang}] of expected) {
  const f=webFile(new URL(url))
  if(!files.has(f)){failures.add('Page missing '+f); continue}
  const html=read(f)
  const page = new JSDOM(html, {url})
  const d=page.window.document
  const all=sel=>[...d.querySelectorAll(sel)]
  const check=(ok,msg)=>requireCheck(ok,f+' — '+msg)
  check(d.documentElement.lang===lang,'Wrong html language')
  check(!!d.title.trim(),'No title')
  check(!!d.querySelector('meta[name="description"]')?.content?.trim(),'No description')
  check(all('h1').length===1 && d.querySelector('h1').textContent.trim(),'Expected exactly one non-empty h1')
  check(!/undefined|\[object Object\]|\uFFFD/.test(d.body.textContent),'Bad rendered content')
  check(!all('meta[name="robots"],meta[name="googlebot"]').some(x=>/noindex|nofollow|none/i.test(x.content)),'Robots exclusion')
  const canonical=all('link[rel=canonical]')
  check(canonical.length===1 && canonical[0].getAttribute('href')===url,'Canonical mismatch')
  for(const language of [...languages,'x-default']){
    const alts=all('link[rel=alternate][hreflang="'+language+'"]')
    check(alts.length===1 && alts[0].getAttribute('href')===urlFor(key,language==='x-default'?'en':language),'Alternate '+language+' mismatch')
  }
  const pageIds=all('[id]').map(x=>x.id)
  ids.set(f,new Set(pageIds))
  if(ids.get(f).size!==pageIds.length) warnings.add(f+' — duplicate IDs '+pageIds.filter((v,i)=>pageIds.indexOf(v)!==i).join(','))
  for(const node of all('script[type="application/ld+json"]')){
    try{ JSON.parse(node.textContent) }catch{failures.add(f+' — invalid structured data')}
  }
  for(const node of all('a[href], link[href], [src], video[poster]')) {
    for(const attr of ['src','href','poster']){
      if(!node.hasAttribute(attr))continue
      const href = node.getAttribute(attr).trim()
      if (!href){warnings.add(f+' — empty '+attr);continue}
      let u
      try{ u=new URL(href,url) }catch{failures.add(f+' — invalid URL '+href);continue}
      if (!u.href.startsWith(base))continue
      const file = webFile(u)
      check(files.has(file),'Missing internal file '+file)
      if(node.localName!=='a')continue
      if(f!==file)incoming.add(file)
      links.push({f,file,hash:u.hash})
    }
  }
  if(key==='home'){
    check(!/Touba at dusk|From Touba to Detroit|Voices of Touba|Grand Mosque of Touba/i.test(d.body.textContent),'Removed section is still on homepage')
    check(!!d.querySelector('#heroFilm'),'Missing arch film')
    if(lang==='en')check(!!d.querySelector('[name=google-site-verification]'),'Missing verification tag')
  }
  page.window.close()
}
for(const {f,file,hash} of links) {
  if(!hash || hash==='#top' || !ids.has(file)) continue
  const anchor=decodeURIComponent(hash.substring(1))
  if(ids.get(file).has(anchor)) continue
  if(file.startsWith('community-gallery') && /^(?:album-|photo-|october-2026$|mawloud-2026$|bamba-day-2025$|safar-2024$|eid-2024$|family-2024$)/.test(anchor)) continue
  if(file==='index.html' && [pages,readers,aliases].some(list=>Object.hasOwn(list,anchor))) {warnings.add('Legacy route in '+f);continue}
  failures.add(f+' — missing target '+file+hash)
}
for(const f of ids.keys()) if(!incoming.has(f)) warnings.add(f+' — no incoming page links')
console.log('Checked',urls.size,'sitemap URLs and',links.length,'internal hyperlinks. Errors:',failures.size,'warnings:',warnings.size)
for (const msg of [...failures,...warnings].slice(0,30))console.log(msg)
if(failures.size)process.exitCode=1
