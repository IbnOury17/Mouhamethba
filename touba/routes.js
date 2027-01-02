// Legacy anchors continue to open the correct section when shared or bookmarked.
const siteKey = document.documentElement.dataset.page
const siteLanguage = document.documentElement.lang
const sitePath = (key, lang=siteLanguage)=>ToubaPages.path(key,lang)
const isSitePage = k=>[ToubaPages.pages,ToubaPages.aliases,ToubaPages.readers].some(list=>Object.hasOwn(list,k))
const isAlbum = k=>/^(?:album-|photo-|october-2026$|mawloud-2026$|bamba-day-2025$|safar-2024$|eid-2024$|family-2024$)/.test(k)
const currentView = ()=>siteKey==='gallery' && isAlbum(location.hash.slice(1)) ? location.hash : (siteKey==='home'?'':'#'+siteKey)

function followBookmark(){
  const slug = location.hash.slice(1)
  const url = new URL(location.href)
  let lang = url.searchParams.get('lang')
  if (!ToubaPages.languages.includes(lang)) lang=siteLanguage
  let target
  if (slug && isSitePage(slug)) target=sitePath(slug,lang)
  else if(isAlbum(slug) && siteKey!=='gallery')target=sitePath('gallery',lang)+location.hash
  else if(lang!==siteLanguage)target=sitePath(siteKey,lang)
  if(!target) return
  const destination = new URL(target,location.href)
  if (url.searchParams.has('chapter') && destination.pathname.endsWith(sitePath('discover',lang))) destination.searchParams.set('chapter',url.searchParams.get('chapter'))
  if(destination.pathname===location.pathname)history.replaceState(null,'',destination)
  else location.replace(destination)
}
followBookmark()
window.addEventListener('hashchange',event=>{
  // Section jumps (#queue, #heritage) stay on this page and keep the player running.
  event.stopImmediatePropagation()
  followBookmark()
  if(siteKey==='gallery' && (isAlbum(location.hash.slice(1))||isAlbum(new URL(event.oldURL).hash.slice(1)))) location.reload()
},true)
function linkPage(a){
  const href = a.getAttribute('href')
  if(!href || !href.startsWith('#'))return
  const name=href.slice(1)||'home'
  if(isSitePage(name)){
    const id=ToubaPages.aliases[name]||name
    a.dataset.destination=id
    a.href=sitePath(id)
    if(id===siteKey && a.closest('nav,#quickK'))a.setAttribute('aria-current','page')
  }else if(isAlbum(name))a.href=sitePath('gallery')+href
}
function resolveLinks(root){
  if(root.nodeType!==1)return
  if(root.matches('a'))linkPage(root)
  else root.querySelectorAll('a[href^="#"]').forEach(linkPage)
}

