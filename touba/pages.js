// Shared by the static publisher and the interactive site. Each page has one URL per language.
const ToubaPages = (() => {
  const languages = ['en','fr','wo']
  const pages = {
    home:['','Keur Serigne Touba Detroit | Touba Michigan','Keur Serigne Touba Detroit | Touba Michigan','Keur Serigne Touba Detroit | Touba Michigan'],
    about:['community','Our Dahira in Detroit','Notre dahira à Detroit','Sunu daayira ci Detroit'],
    visit:['visit','Visit Keur Serigne Touba','Venir à Keur Serigne Touba','Ganesi Keur Serigne Touba'],
    prayers:['prayer-times','Prayer times in Detroit','Horaires de prière à Detroit','Waxtuy julli ci Detroit'],
    events:['events','Gatherings of the Dahira','Les rencontres du dahira','Ndajey daayira bi'],
    media:['khassidas','The Khassidas of Serigne Touba','Les khassaïdes de Serigne Touba','Xasiday Seriñ Tuubaa'],
    give:['give','Give an Adiya','Offrir une adiya','Joxe adiya'],
    discover:['discover','Discover Mouridism','Découvrir le mouridisme','Xam Muridiyya'],
    magal:['magal','Grand Magal of Touba','Grand Magal de Touba','Màggalu Tuubaa'],
    'history-bamba':['cheikh-ahmadou-bamba','Cheikh Ahmadou Bamba Mbacké','Cheikh Ahmadou Bamba Mbacké','Séex Ahmadu Bàmba Mbacke'],
    'history-khalifs':['khalifs','The Khalifs of Touba','Les Khalifes de Touba','Xaliifay Tuubaa'],
    'history-detroit':['history-of-touba-detroit','History of Touba Detroit','Histoire de Touba Detroit','Cosaanu Tuubaa Detroit'],
    gallery:['community-gallery','Community photo albums','Albums du dahira','Nataali daayira bi'],
    videos:['video-gallery','Videos of our gatherings','Nos rencontres en vidéo','Widewoy sunuy ndaje'],
    'khassida-day':['khassida-day','Khassida Day 2026','Journée des khassaïdes 2026','Bésub Xasida 2026'],
    'grand-magal':['magal-2026','Detroit Magal 2026 in pictures','Le Magal de Detroit 2026 en images','Nataali Màggalu Detroit 2026'],
    store:['store','Store','Boutique','Bitig bi']
  }
  const readers = {
    'history-touba':['history-of-touba','histoire-de-touba','cosaanu-tuubaa'],
    mother:['mame-diarra-bousso','mame-diarra-bousso-fr','mame-diarra-bousso-wo'],
    glossary:['glossary','glossary-fr','glossary-wo']
  }
  const aliases = {listen:'media', members:'about', library:'about', aerial:'history-touba', localStories:'gallery', toubaTV:'videos', featured:'events', bulletins:'events',notices:'events'}
  const base = 'https://mouhamethba.com/touba/'
  function path(id, lang='en'){
    const index = languages.indexOf(lang)
    if (Object.hasOwn(readers,id)) return readers[id][index]+'.html'
    if (Object.hasOwn(aliases,id)) id = aliases[id]
    if(id==='home') return index ? lang+'.html':'./'
    if(!Object.hasOwn(pages,id)) throw Error('Unknown page '+id)
    return pages[id][0]+(index?'-'+lang:'')+'.html'
  }
  return {base,pages,readers,languages,aliases,path}
})()
if(typeof module!=='undefined') module.exports = ToubaPages

