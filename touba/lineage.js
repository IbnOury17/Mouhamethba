function mountLineage(root){
 const L=local
 const titles=['Cheikh Ahmadou Bamba',L('The eight Khalifs|Les huit khalifes|Xalifa yi juróom-ñett'),'Detroit']
 const themes=[
 'The first stone of the Mosque|La première pierre de la Mosquée|Doj wu jëkk wi ca jàkka ja',
 'The call to the Magal|L’appel au Magal|Woote Màggal gi',
 'Preserving sacred knowledge|Préserver le savoir religieux|Sàmm xam-xamu diine',
 'In the rows behind our imam|Dans les rangs derrière notre imam|Ci ginnaaw sunu imaam',
 'The daaras of Khelcom|Les daaras de Khelcom|Daara yi ci Khelcom',
 'In the service of his elders|Au service de ses aînés|Liggéeyal ay magam',
 'Two houses of Allah|Deux maisons d’Allah|Ñaari kër Yàlla',
 'From daara to university|Du daara à l’université|Dale ko ci daara ba ci universite'
 ]
 const lives=[
 'In Darou Salam in 1888, Allah blessed the household of Cheikh Ahmadou Bamba and Sokhna Aminata Lô with a son, Serigne Mouhamadou Moustapha Mbacké. In the daaras he later established, disciples learned the Holy Qur’an and worked with their hands to provide for one another.|En 1888, à Darou Salam, Allah accorda à Cheikh Ahmadou Bamba et à Sokhna Aminata Lô un fils, Serigne Mouhamadou Moustapha Mbacké. Dans les daaras qu’il fonda, les disciples apprenaient le Saint Coran et subvenaient ensemble à leurs besoins par le travail de leurs mains.|Ci Daaru Salaam ci 1888 la Yàlla may Seriñ Tuubaa ak Soxna Aminata Lóo doom ju tudd Seriñ Muhamadu Mustafaa Mbacke. Ci daara yi mu samp, taalibe yi daan nañu jàng Alxuraan te liggéey ngir dimbalante.',
 'Serigne Fallou Mbacké was born in Darou Salam in 1888 to Cheikh Ahmadou Bamba and Sokhna Awa Bousso. He expressed his love for his father and spiritual guide in verse. At the direction of his elder brother, Serigne Mouhamadou Moustapha Mbacké, he made the pilgrimage to Mecca.|Serigne Fallou Mbacké naquit à Darou Salam en 1888, de Cheikh Ahmadou Bamba et de Sokhna Awa Bousso. Dans ses vers, il exprima son amour pour son père et guide spirituel. Sur la recommandation de son frère aîné, Serigne Mouhamadou Moustapha Mbacké, il accomplit le pèlerinage à La Mecque.|Seriñ Fallu Mbacke juddoo na Daaru Salaam ci 1888. Seriñ Tuubaa mooy baayam, Soxna Awa Buso di yaayam. Ci ay taalifam la wone cofeel gi mu am ci baayam, mi di itam sëriñam. Ci ndigalu magam Seriñ Mustafaa la àjji Makka.',
 'Born in Diourbel in 1914, Serigne Abdoul Ahad Mbacké studied the writings of his father, Cheikh Ahmadou Bamba, with devotion. In his care for those books we recognize a duty that belongs to every student of sacred knowledge. What we learn from our teachers, we must guard and pass on.|Né à Diourbel en 1914, Serigne Abdoul Ahad Mbacké étudia avec ferveur les écrits de son père, Cheikh Ahmadou Bamba. Le soin qu’il apporta à ces livres nous rappelle le devoir de tout élève. Il nous appartient de préserver et de transmettre ce que nos maîtres nous enseignent.|Seriñ Abdoul Ahad Mbacke juddoo na Njaaréem ci 1914. Dafa farlu ci jàng téere yi baayam Seriñ Tuubaa bind. Ni mu leen toppatoo moo nuy fàttali sunu warugar. Li nu sunuy sëriñ jàngal, nanu ko sàmm te jottali ko.',
 'Serigne Abdou Khadre Mbacké was born at Ndame in 1914. His family entrusted his first lessons in the Holy Qur’an to Serigne Ndame Abdourahmane Lô. More than twenty years of service as imam at the Grand Mosque of Touba preceded his Khalifate.|Serigne Abdou Khadre Mbacké naquit à Ndame en 1914. Sa famille confia son apprentissage du Saint Coran à Serigne Ndame Abdourahmane Lô. Avant de recevoir la charge du khalifat, il servit les fidèles pendant plus de vingt ans comme imam de la Grande Mosquée de Touba.|Seriñ Abdou Khadre Mbacke juddoo na Ndame ci 1914. Ci Seriñ Ndame Abdourahmane Lóo la tàmbalee jàng Alxuraan. Lu ëpp ñaar-fukki at la nekk imaamu Jàkka ju Mag ji ci Tuubaa, bala muy yor xalifa bi.',
 'Born in Diourbel in 1915, Serigne Saliou Mbacké devoted his life to the religious education of children. In his daaras he brought the lessons of the Qur’an into daily life. The care a disciple gave to a shared task was part of that education.|Né à Diourbel en 1915, Serigne Saliou Mbacké consacra sa vie à l’éducation religieuse des enfants. Dans ses daaras, il faisait entrer les enseignements du Coran dans le quotidien. Le soin apporté par le disciple à une tâche commune participait de cette éducation.|Seriñ Saaliwu Mbacke juddoo na Njaaréem ci 1915. Jébbal na dundam ci yar xale yi ci diine. Ci daaraam yi, taalibe yi daan nañu jàng Alxuraan te di jëfe li ñu jàng. Farlu ci liggéey bi ñu bokk, loolu it bokk na ci yar wi.',
 'While still a child, El Hadji Bara went to study with the uncle whose name he bore, Serigne Mouhamadou Lamine Bara, son of Serigne Touba. With him he committed the Holy Qur’an to memory and learned to form its letters by hand. He then returned to his father to continue his spiritual education.|Dans son enfance, El Hadji Bara fut confié à son oncle et homonyme, Serigne Mouhamadou Lamine Bara, fils de Serigne Touba. Auprès de lui, il mémorisa le Saint Coran et apprit à en calligraphier les versets. Il rejoignit ensuite son père pour poursuivre son éducation spirituelle.|Bi mu nekkee xale, ci turandoom Seriñ Muhamadu Lamiin Baara, doomu Seriñ Tuubaa, la El Haaji Baara jàng. Ci moom la mokkale Alxuraan te jàng a bind aaya yi. Gannaaw gi mu dellu ci baayam, mu wéyal ko yar wi.',
 'Born at Mbacké Kajor in July 1924, Serigne Cheikh Sidy Mokhtar Mbacké sought knowledge in the company of several teachers. He completed his studies in Diourbel with Serigne Mouhamadou Lamine Diop Dagana. May Allah reward the teachers through whom we receive our knowledge of the faith.|Né à Mbacké Kajor en juillet 1924, Serigne Cheikh Sidy Mokhtar Mbacké rechercha le savoir auprès de plusieurs maîtres. Il acheva sa formation à Diourbel auprès de Serigne Mouhamadou Lamine Diop Dagana. Qu’Allah récompense les maîtres qui nous transmettent la connaissance de notre religion.|Seriñ Séex Sidi Muxtaar Mbacke juddoo na Mbacké Kajor ci sulet 1924. Jàng na ci ay sëriñ yu bari. Ci Njaaréem la matale njàngam ci Seriñ Muhamadu Lamiin Jóob Dagana. Yal na Yàlla fay sunuy sëriñ ñi nu jàngal sunu diine.',
 'Serigne Mountakha Bassirou Mbacké was born in Darou Kayel in 1933. In Porokhane he opened a daara for girls named after Sokhna Mame Diarra Bousso, the revered mother of Cheikh Ahmadou Bamba. There, young women who bear her name learn the Holy Qur’an by heart.|Serigne Mountakha Bassirou Mbacké naquit à Darou Kayel en 1933. À Porokhane, il ouvrit un daara pour les jeunes filles qui portent le nom de Sokhna Mame Diarra Bousso, la vénérée mère de Cheikh Ahmadou Bamba. Les jeunes homonymes de Sokhna Mame Diarra y apprennent le Saint Coran par cœur.|Seriñ Mountakha Bassirou Mbacke juddoo na Daaru Kayel ci 1933. Ca Poroxaan la ubbe daara ngir janq yi tudd Soxna Maam Jaara Buso, yaayu Seriñ Tuubaa. Foofa la turandooy Soxna Maam Jaara yi di mokkale Alxuraan.'
 ]
 const khalifs=stories[2][4].map(([date,name,body],i)=>({
  id:'khalif-'+(i+1),date,title:L(name),short:['Moustapha','Fallou','Abdoul Ahad','Abdou Khadre','Saliou','Lamine Bara','Sidy Mokhtar','Mountakha'][i],
  img:picture(i),topic:L(themes[i]),paragraphs:[L(lives[i]),L(body),more[i][l]],
  group:1,chapter:i,link:'history-khalifs'
 }))
 const founder=bio.map((b,i)=>({id:'life-'+(i+1),group:0,chapter:i,date:b[0],title:L(b[1]),short:['1853','1883','1887','1895','18 Safar','1902','1918','1927'][i],
 img:['46.jpeg','46.jpeg','0.jpeg','46.jpeg','36.jpeg','46.jpeg','47.jpeg','12.jpeg'].map(x=>'media/'+x)[i],topic:'Cheikh Ahmadou Bamba',link:i===4?'magal':i===2?'history-touba':'history-bamba',
 paragraphs:(l?[b.at(l-3)]:b.slice(2,-2)).map(p=>p.replace('The photographs below','The photographs from Diourbel'))}))
 const detroit=stories[3][4].map(([date,title,body],i)=>({id:'detroit-'+(i+1),group:2,chapter:i,date,title:L(title),short:['2000','2002','2004','2009','Livernois','2014','2015',L('Today|Aujourd’hui|Tey')][i],img:photoFiles[['1-0','0-4','2-7','4-13','1-0','0-4','2-7','4-13'][i]],topic:L('Detroit community today|La communauté aujourd’hui|Daayira bi tey'),paragraphs:[L(body)],link:'history-detroit'}))
 const groups=[founder,khalifs,detroit],all=groups.flat()
 const previous=new URLSearchParams(location.search).get('chapter')
 let current=Math.max(0,all.findIndex(c=>c.id===previous))
 const icon='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M6 10h8M10 6v8"/></svg>'
 root.innerHTML='<div class="lnHeading"><div class="kstKicker">TOUBA &nbsp; ✧ &nbsp; DETROIT</div><h1>'+L('Discover Mouridism|Découvrir le mouridisme|Xam Muridiyya')+'</h1><p>'+L('The word murīd means one who seeks. We seek the pleasure of Allah. Follow the life of our guide Cheikh Ahmadou Bamba, the service of his eight Khalifs and the story of our dahira in Detroit.|Le mot murīd désigne celui qui cherche. Nous recherchons l’agrément d’Allah. Découvrez la vie de notre guide Cheikh Ahmadou Bamba, le service de ses huit khalifes et l’histoire de notre dahira à Détroit.|Murid mooy kiy wut. Ngërëmu Yàlla lanuy wut. Xamleen jaar-jaaru Seriñ Tuubaa, liggéeyu xalifa yi juróom-ñett ak cosaanu sunu daayira ci Detroit.')+'</p></div><div class="lnGroups">'+titles.map((s,i)=>'<button data-group="'+i+'">'+s+'</button>').join('')+'</div><div class="lnRail"></div><div class="lnPaper"></div><div class="lnFollow"><a href="#history-khalifs">'+L('The Khalifs of Touba|Les khalifes de Touba|Xalifay Tuubaa')+' ↗</a><a href="#magal">'+L('Grand Magal|Grand Magal|Màggalu Tuubaa')+' ↗</a></div>'
 const rail=root.querySelector('.lnRail'),paper=root.querySelector('.lnPaper')
 const num=n=>String(n).padStart(2,'0')
 function render(n,move=false){
 const old=all[current],c=all[n]
 if(!c)return
 current=n
 const group=groups[c.group],isK=c.group===1
 root.dataset.chapter=c.id
 root.querySelectorAll('[data-group]').forEach((b,i)=>b.setAttribute('aria-pressed',i===c.group))
 if(old.group!==c.group||!rail.children.length){
 rail.classList.toggle('lnFaces',isK)
 rail.innerHTML=group.map(a=>'<button data-chapter="'+a.id+'" aria-label="'+a.date+' · '+a.title+'">'+(isK?'<img src="'+a.img+'" alt="">':'')+'<span>'+a.short+'</span>'+(isK?'<small>'+a.date.slice(0,4)+'</small>':'')+'</button>').join('')
 }
 ;[...rail.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===c.chapter))
 const active=rail.children[c.chapter]
 rail.scrollLeft=active.offsetLeft-(rail.clientWidth-active.offsetWidth)/2
 const label=isK?L('Khalif|Khalife|Xalifa')+' '+num(c.chapter+1)+' / 08':titles[c.group]+' · '+num(c.chapter+1)+' / '+num(group.length)
 const alt=isK?c.title:c.group===2?c.topic:c.img.includes('46.jpeg')?'Cheikh Ahmadou Bamba':c.img.includes('47.jpeg')?'Diourbel · 1918':'Touba'
 paper.innerHTML='<div class="lnBar"><button data-step="-1" aria-label="'+L('Previous chapter|Chapitre précédent|Bi jiitu')+'" '+(!n?'disabled':'')+'>←</button><span aria-live="polite">'+label+' &nbsp; ✧ &nbsp; '+(c.id==='khalif-8'?L('Since 2018|Depuis 2018|Dale ko 2018'):c.date)+'</span><button data-step="1" aria-label="'+L('Next chapter|Chapitre suivant|Bi ci topp')+'" '+(n===all.length-1?'disabled':'')+'>→</button></div><div class="lnSpread"><figure><button class="lnZoom" aria-label="'+L('Enlarge|Agrandir|Yaatal')+' · '+alt+'"><img src="'+c.img+'" alt="'+alt+'"><span>'+icon+'</span></button><figcaption>'+alt+'</figcaption></figure><div class="lnText"><div class="kstKicker">'+c.topic+'</div><h2 tabindex="-1">'+c.title+'</h2>'+c.paragraphs.map((p,i)=>(i===1&&isK?'<h3>'+L('Service to the community|Au service de la communauté|Liggeeyal daayira bi')+'</h3>':'')+'<p>'+p+'</p>').join('')+'<div class="lnActions"><button class="lnCopy">'+L('Copy chapter link|Copier le lien|Duppi lëkkalekaay bi')+'</button>'+(isK?'':'<a href="'+(c.link==='history-touba'?cityPath():'#'+c.link)+'">'+L('Explore further|En savoir plus|Xam lu ëpp')+' ↗</a>')+'</div></div></div><button class="lnNext" data-step="'+(n===all.length-1?-n:1)+'"><small>'+L(n===all.length-1?'Start again|Recommencer|Dellu ci njàlbéen':'Next chapter|Chapitre suivant|Pàcc bi ci topp')+'</small> '+all[(n+1)%all.length].title+' →</button>'
 if(move){
 const url=new URL(location.href)
 url.searchParams.set('chapter',c.id)
 history.replaceState(null,'',url)
 window.dispatchEvent(new Event('chapterchange'))
 if(rail.getBoundingClientRect().top<0)rail.scrollIntoView({block:'start',behavior:'instant'})
 }
 }
 root.onclick=async e=>{
 const b=e.target.closest('button')
 if(!b)return
 const c=all[current]
 if(b.dataset.group!==undefined)render(all.indexOf(groups[+b.dataset.group][0]),true)
 else if(b.dataset.chapter)render(all.findIndex(a=>a.id===b.dataset.chapter),true)
 else if(b.dataset.step){render(current+Number(b.dataset.step),true);if(e.detail===0)paper.querySelector('h2').focus({preventScroll:true})}
 else if(b.classList.contains('lnZoom'))show('<figure class="lnLarge"><img src="'+c.img+'" alt="'+b.querySelector('img').alt+'"><figcaption>'+c.title+' · '+c.date+'</figcaption></figure>')
 else if(b.classList.contains('lnCopy')){
 const link=ToubaPages.base+ToubaPages.path('discover',document.documentElement.lang)+'?chapter='+c.id
 try{await navigator.clipboard.writeText(link);b.textContent=L('Link copied ✓|Lien copié ✓|Duppi na ✓')}catch{show('<div class="kstDialog"><input readonly value="'+link+'"></div>')}
 }
 }
 root.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();render(current+(e.key==='ArrowRight'?1:-1),true);rail.querySelector('[aria-pressed=true]').focus({preventScroll:true})}}
 let start
 paper.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
 paper.ontouchend=e=>{if(!start||e.touches.length)return;let dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(dy))render(current+(dx<0?1:-1),true);start=null}
 render(current)
}
