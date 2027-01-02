// Present one section per URL. Resolve older in-page links after each dynamic render.
;(() => {
  const {languages,pages}=ToubaPages
  const lang=languages.indexOf(siteLanguage)
  if(lang){
    langD.selectedIndex=lang
    langD.dispatchEvent(new Event('change'))
  }
  langD.addEventListener('change',()=>{
    const url=new URL(sitePath(siteKey,languages[langD.selectedIndex]),location.href)
    if(siteKey==='discover')url.search=location.search
    url.hash=location.hash
    location.assign(url)
  })
  const title=pages[siteKey][lang+1]
  const home=siteKey==='home'
  const enter=document.querySelector('main')
  const overview=siteKey==='about'
  const intros={
    prayers:[
      'May Allah accept our prayers. Join us for Jumu’ah every Friday at 2 PM at Keur Serigne Touba, 21500 Schoolcraft Road, Detroit.',
      'Qu’Allah accepte nos prières. Nous nous retrouvons pour la prière de Jumu’ah chaque vendredi à 14 h à Keur Serigne Touba, au 21500 Schoolcraft Road à Detroit.',
      'Yàlla na Yàlla nangu sunuy julli. Nanu daje àjjuma ju nekk ci 14 h ngir julli àjjuma ci Keur Serigne Touba, 21500 Schoolcraft Road, Detroit.'],
    events:[
      'We gather for prayer, the recitation of the Holy Qur’an and the Khassidas of Serigne Touba. May Allah bless our gatherings and everyone who serves our guests.',
      'Nous nous réunissons pour prier, réciter le Saint Coran et chanter les khassaïdes de Serigne Touba. Qu’Allah bénisse nos assemblées et toutes les personnes qui accueillent nos hôtes.',
      'Danuy daje di julli, di jàng Alxuraan ak xasiday Seriñ Tuubaa. Yàlla na Yàlla barkeel sunuy ndaje ak ñépp ñiy teral sunuy gan.'],
    media:[
      'In these poems, Cheikh Ahmadou Bamba Mbacké, may Allah be pleased with him, praises Allah and sends blessings upon our beloved Prophet Muhammad ﷺ. Listen to the voices of the kourel as they recite together.',
      'Dans ces poèmes, Cheikh Ahmadou Bamba Mbacké, qu’Allah l’agrée, loue Allah et prie sur notre bien-aimé Prophète Mouhammad ﷺ. Écoutons les voix du kourel s’unir dans la récitation.',
      'Ci xasida yii la Séex Ahmadu Bàmba Mbacke, Yàlla na ko Yàlla gërëm, màggale Yàlla te di sàlli ci sunu Boroom Muhammat ﷺ. Nanu déglu kurel gi muy jàngandoo.'],
    give:[
      'With your adiya, we can care for this house of prayer and welcome those who come to worship Allah. May Allah accept your offering and bless you and your family.',
      'Votre adiya nous permet d’entretenir ce lieu de prière et d’accueillir celles et ceux qui viennent y adorer Allah. Qu’Allah accepte votre don et vous bénisse, vous et vos proches.',
      'Seen adiya moo nu may nu toppatoo sunu kërug julli te dalal ñiy ñëw jaamu Yàlla. Yàlla na Yàlla nangu seen adiya te barkeel leen, yéen ak seen njaboot.']
  }
  function addWelcome(){
    if(!intros[siteKey])return
    const top=document.createElement('div')
    top.className='pageWelcome'
    top.innerHTML='<div class="gilded" aria-hidden="true"></div><span>Keur Serigne Touba · Detroit</span><h1>'+title+'</h1><p>'+intros[siteKey][lang]+'</p>'
    enter.prepend(top)
  }
  function nav(){
    if(!q('#communityList [data-reading]')){
      const item=document.createElement('a')
      item.href=sitePath('mother')
      item.dataset.reading='mother'
      item.textContent=t('Sokhna Mame Diarra Bousso','Sokhna Mame Diarra Bousso','Soxna Maam Jaara Buso')
      const before=dropList.querySelector('a[href="#history-khalifs"],[data-destination="history-khalifs"]')
      if(before)before.before(item)
      else dropList.append(item)
      const glossary=item.cloneNode(false)
      glossary.dataset.reading='glossary'
      glossary.href=sitePath('glossary')
      glossary.textContent=t('Mouride glossary','Lexique mouride','Baati Muridiyya')
      dropList.append(glossary)
    }
    q('header select').setAttribute('aria-label',t('Language','Langue','Làkk'))
    document.title=title+(home?'':' · Keur Serigne Touba Detroit')
  }
  const active={
    home:['hero','bulletins','prayers','doors','localStories'],
    prayers:['prayers'],
    media:['media'],
    events:['bulletins','events','featured','notices','horizon'],
    give:['members']
  }
  function arrange(){
    for(const el of enter.children){
      if(el.classList.contains('pageWelcome'))continue
      el.toggleAttribute('data-inactive',!active[siteKey]?.includes(el.id||el.className.split(' ')[0]))
    }
    if(!active[siteKey])q('#stories').setAttribute('role','main')
    // Keep one clock on the prayer page and one weekly time on the welcome page.
    if(home){
      const discover=q('.hero .actions a.outline')
      discover.href=sitePath('discover')
      discover.textContent=t('Discover Mouridism','Découvrir le mouridisme','Xam Muridiyya')
      q('#prayers').insertAdjacentHTML('beforeend','<div class="prayerRoutes"><a href="#prayers">'+
        t('Full prayer schedule','Tous les horaires','Waxtuy julli yépp')+' <span>↗</span></a><a href="#events">'+
        t('Upcoming gatherings','Nos prochaines rencontres','Ndaje yiy ñëw')+' <span>↗</span></a></div>')
      const photos=q('#localStories')
      const films=q('#toubaTV')
      const tabs=document.createElement('div')
      tabs.className='memoriesBar'
      tabs.innerHTML='<div><small>'+t('Touba Michigan','Touba Michigan','Touba Michigan')+'</small><h2>'+t('Our gatherings','Nos rencontres','Sunuy ndaje')+'</h2></div><div class="memoryChoice" role="group" aria-label="'+t('Our gatherings','Nos rencontres','Sunuy ndaje')+'"><button aria-controls="localStories">'+t('Photos','Photos','Nataal')+'</button><button aria-controls="toubaTV">'+t('Videos','Vidéos','Widewo')+'</button></div>'
      const memory=document.createElement('section')
      memory.id='memories'
      memory.append(tabs,photos,films)
      enter.append(memory)
      const choose=(i)=>{
        ;[photos,films].forEach((node,n)=>node.hidden=n!==i)
        tabs.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
      }
      tabs.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>choose(j))
      choose(0)
      q('#doors .arches a:last-child').setAttribute('href','#about')
      q('#doors .arches a:last-child > span:last-child').textContent=t('Our Dahira, service and gatherings','Le dahira, le service et nos rencontres','Daayira bi, liggéey ak ndaje yi')
    } else if(siteKey==='events'){
      q('#events details').open=true
      q('#notices').after(q('#horizon'))
    } else if(siteKey==='media'){
      q('#deck').insertAdjacentHTML('afterend','<a class="reciteMore" href="'+sitePath('glossary')+'">'+t('Learn about the kourel and the Khassidas','Découvrir le kourel et les khassaïdes','Xam kurel gi ak xasida yi')+' →</a>')
    } else if(siteKey==='give'){
      const side=q('#members .family')
      side.innerHTML='<div class="gilded"></div><h2>'+t('Serving the house of Allah','Au service de la maison d’Allah','Liggéeyal kër Yàlla')+'</h2><p>'+t('You may help repair the center, provide heat and light, or leave your gift for the Dahira to use where it is most needed.','Vous pouvez contribuer aux travaux, au chauffage et à l’éclairage ou confier votre adiya au dahira pour les besoins les plus urgents.','Mën ngeen jàppale ci defaraat kër gi, fey tàngaay ak leer, walla dénk daayira bi seen adiya ngir soxla yi gën a gaaw.')+'</p><a href="#about">'+t('Other ways to serve','Autres façons de servir','Yeneen yoonu ndimbal')+' →</a>'
    } else if(overview){
      const shell=q('.welcomePage')
      q('#about a[href="#library"]').href='#heritage'
      const list=document.createElement('div')
      list.id='heritage'
      list.innerHTML='<h2>'+t('Our spiritual heritage','Notre héritage spirituel','Sunu cosaan ci diine')+'</h2>'
      for(const a of dropList.querySelectorAll('a')){
        if(a.getAttribute('href')!=='#about')list.append(a.cloneNode(true))
      }
      const join=q('.family button')
      if(join)q('#communityHub .hubRow').append(join)
      shell.append(list,q('#communityHub'))
    }
    if(siteKey==='gallery'){
      const heading=q('#localStories>h2')
      if(heading){const h=document.createElement('h1');h.textContent=title;heading.replaceWith(h)}
    }
    // Keep site utilities available in a single expandable footer.
    const tools=document.createElement('details')
    tools.className='siteTools'
    tools.innerHTML='<summary>'+t('Site settings & sharing','Préférences et partage','Tànneef yi ak séddoo')+'</summary>'
    document.body.append(tools)
    tools.append(q('#toolsK'))
    const footer=q('footer')
    footer.before(tools)
    footer.querySelector('a[href="#top"]')?.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'})})
  }
  addWelcome()
  nav()
  arrange()
  resolveLinks(document.body)
  window.addEventListener('pageshow',()=>{langD.selectedIndex=lang;document.querySelectorAll('.opening').forEach(a=>a.classList.remove('opening'));activeDoor=null})
  // Turn async flyer, announcement and album links into direct paths too.
  new MutationObserver(changes=>{
    for(const c of changes)if(c.type==='attributes')linkPage(c.target)
    else c.addedNodes.forEach(resolveLinks)
  }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']})
  document.documentElement.classList.add('ready')
})()

