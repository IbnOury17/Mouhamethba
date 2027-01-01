function mountLineage(root){
 const L=local
 const titles=['Cheikh Ahmadou Bamba',L('The eight Khalifs|Les huit khalifes|Xalifa yi juróom-ñett'),'Detroit']
 const themes=[
 'The railway to Touba|Le chemin de fer de Touba|Raayu Tuubaa',
 'A pilgrimage shared|Le rassemblement du Magal|Ndajem Màggal gi',
 'A library for Touba|Une bibliothèque pour Touba|Néegu téere yi',
 'A life leading prayer|Une vie au service de la prière|Njiitu julli',
 'The daaras of Khelcom|Les daaras de Khelcom|Daara yi ci Khelcom',
 'The first grandson|Le premier petit-fils|Sët bu jëkk bi',
 'Two great mosques|Deux grandes mosquées|Ñaari jàkka yu mag',
 'From daara to university|Du daara à l’université|Dale ko ci daara ba universite'
 ]
 const lives=[
 'Born in Darou Salam in 1888, Serigne Mouhamadou Moustapha Mbacké was the son of Cheikh Ahmadou Bamba and Sokhna Aminata Lô. In the daaras he established, disciples studied the Qur’an and learned to sustain their community through their own labor.|Né à Darou Salam en 1888, Serigne Mouhamadou Moustapha Mbacké était le fils de Cheikh Ahmadou Bamba et de Sokhna Aminata Lô. Dans ses daaras, les disciples étudiaient le Coran et travaillaient pour subvenir aux besoins de la communauté.|Darou Salam la Seriñ Mustafaa juddoo ci 1888. Sokhna Aminata Lô mooy yaayam. Ci daarayam yi, taalibe yi dañuy jàng Alxuraan te di liggéey.',
 'Serigne Fallou Mbacké was born in Darou Salam in 1888 to Cheikh Ahmadou Bamba and Sokhna Awa Bousso. His devotion to his father also found expression in poetry. He later made the pilgrimage to Mecca at the direction of his elder brother, Serigne Mouhamadou Moustapha Mbacké.|Né à Darou Salam en 1888, Serigne Fallou Mbacké était le fils de Cheikh Ahmadou Bamba et de Sokhna Awa Bousso. Il exprima son attachement à son père dans la poésie. Il accomplit le pèlerinage à La Mecque sur la recommandation de son frère aîné, Serigne Mouhamadou Moustapha Mbacké.|Seriñ Fallu juddoo na Darou Salam ci 1888. Sokhna Awa Bousso mooy yaayam. Ci ndigalu magam Seriñ Mustafaa la àjji Makka.',
 'Born in Diourbel in 1914, Serigne Abdoul Ahad Mbacké studied his father’s writings closely. His care for those texts would leave a lasting mark on the city. A pilgrim could come to Touba to pray, and a student could stay to read the works that shaped the community.|Né à Diourbel en 1914, Serigne Abdoul Ahad Mbacké étudia de près les écrits de son père. Son souci de les transmettre a marqué la ville. À Touba, le pèlerin venait prier et l’élève pouvait approfondir les textes qui avaient formé la communauté.|Seriñ Abdoul Ahad juddoo na Njaaréem ci 1914. Dafa fonk njàngum téere yi Seriñ Tuubaa bind ak jottali leen.',
 'Serigne Abdou Khadre Mbacké was born in 1914 at Ndame. His early Qur’anic education was entrusted to Serigne Ndame Abdourahmane Lô. By the time he received the responsibility of the Khalifate, worshippers had known his voice at the Grand Mosque for more than twenty years.|Né à Ndame en 1914, Serigne Abdou Khadre Mbacké reçut sa première formation coranique auprès de Serigne Ndame Abdourahmane Lô. Quand il devint khalife, les fidèles connaissaient sa voix à la Grande Mosquée depuis plus de vingt ans.|Seriñ Abdou Khadre juddoo na Ndame ci 1914. Ci Seriñ Ndame Abdourahmane Lô la jànge Alxuraan. Lu ëpp ñaar-fukki at la jiite julli bala muy nekk xalifa.',
 'Born in Diourbel in 1915, Serigne Saliou Mbacké devoted much of his life to the education of children. The rhythm of life in his daaras joined the recitation of the Qur’an to the shared responsibilities of a farming community.|Né à Diourbel en 1915, Serigne Saliou Mbacké consacra une grande partie de sa vie à l’éducation des enfants. Dans ses daaras, la récitation du Coran accompagnait les responsabilités communes de la vie agricole.|Seriñ Saaliwu juddoo na Njaaréem ci 1915. Dafa fonk yar ak njàngal xale yi Alxuraan. Ci daarayam yi njàng mi ànd ak liggéeyu tool.',
 'Known affectionately as El Hadji Bara, he learned from his namesake, Serigne Mouhamadou Lamine Bara, a son of Cheikh Ahmadou Bamba. In his care, the young disciple memorized the Qur’an and learned the art of copying its verses by hand.|Surnommé El Hadji Bara, il fut confié à son homonyme Serigne Mouhamadou Lamine Bara, fils de Cheikh Ahmadou Bamba. Auprès de lui, il mémorisa le Coran et apprit à en calligraphier les versets.|Seriñ Bara, mi ñuy wooye El Hadji Bara, ci turandoom Seriñ Mouhamadou Lamine Bara la mokkale Alxuraan te jàng a bind ko.',
 'Born in Mbacké Kajor in July 1924, Serigne Cheikh Sidy Mokhtar Mbacké pursued his studies with several teachers. His path took him to Diourbel, where he completed his formation with Mouhamadou Lamine Diop Dagana.|Né à Mbacké Kajor en juillet 1924, Serigne Cheikh Sidy Mokhtar Mbacké suivit plusieurs maîtres. Son parcours le conduisit à Diourbel, où il acheva ses études auprès de Mouhamadou Lamine Diop Dagana.|Seriñ Sidi Muxtaar juddoo na Mbacké Kajor ci sulyee 1924. Ci Njaaréem la matale njàngam ci Mouhamadou Lamine Diop Dagana.',
 'Born in Darou Kayel in 1933, Serigne Mountakha Bassirou Mbacké opened a daara in Porokhane for girls who share the name of Sokhna Diarra Bousso, the revered mother of Cheikh Ahmadou Bamba. There, generations of students have learned the Qur’an by heart.|Né à Darou Kayel en 1933, Serigne Mountakha Bassirou Mbacké ouvrit à Porokhane un daara pour les jeunes filles portant le nom de Sokhna Diarra Bousso, mère vénérée de Cheikh Ahmadou Bamba. Des générations d’élèves y ont mémorisé le Coran.|Seriñ Mountakha Bassirou juddoo na Darou Kayel ci 1933. Ubbina ci Poroxaan daara ngir janq yi tudd Sokhna Jaara Buso, yaayu Seriñ Tuubaa. Fa lañuy mokkale Alxuraan.'
 ]
 const khalifs=stories[2][4].map(([date,name,body],i)=>({
  id:'khalif-'+(i+1),date,title:L(name),short:['Moustapha','Fallou','Abdoul Ahad','Abdou Khadre','Saliou','Lamine Bara','Sidy Mokhtar','Mountakha'][i],
  img:picture(i),topic:L(themes[i]),paragraphs:[L(lives[i]),L(body),more[i][l].replace('Moustapha took','Serigne Mouhamadou Moustapha Mbacké took').replace('when he died in 1945','when he returned to Allah in 1945').replace('He died on May 18, 1990.','He returned to Allah on May 18, 1990.').replace('When he died in December 2007','When he returned to Allah in December 2007')],
  group:1,chapter:i,link:'history-khalifs'
 }))
 const founder=bio.map((b,i)=>({id:'life-'+(i+1),group:0,chapter:i,date:b[0],title:L(b[1]),short:['1853','1883','1887','1895','18 Safar','1902','1918','1927'][i],
 img:['46.jpeg','46.jpeg','0.jpeg','46.jpeg','36.jpeg','46.jpeg','47.jpeg','12.jpeg'].map(x=>'media/'+x)[i],topic:'Cheikh Ahmadou Bamba',link:i===4?'magal':i===2?'history-touba':'history-bamba',
 paragraphs:(l?[b.at(l-3)]:b.slice(2,-2)).map(p=>p.replace('The photographs below','The photographs from Diourbel'))}))
 const detroit=stories[3][4].map(([date,title,body],i)=>({id:'detroit-'+(i+1),group:2,chapter:i,date,title:L(title),short:['2001',L('Dahira|Dahira|Daayira'),'2015',L('Our home|Notre maison|Sunu kër')][i],img:photoFiles[['1-0','0-4','2-7','4-13'][i]],topic:L('Detroit community today|La communauté aujourd’hui|Daayira bi tey'),paragraphs:[L(body)],link:'history-detroit'}))
 const groups=[founder,khalifs,detroit],all=groups.flat()
 const previous=new URLSearchParams(location.search).get('chapter')
 let current=Math.max(0,all.findIndex(c=>c.id===previous))
 const icon='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M6 10h8M10 6v8"/></svg>'
 root.innerHTML='<div class="lnHeading"><div class="kstKicker">TOUBA &nbsp; ✧ &nbsp; DETROIT</div><h1>'+L('Discover Mouridism|Découvrir le mouridisme|Xam Muridiyya')+'</h1><p>'+L('Trace the life of Cheikh Ahmadou Bamba, meet each of the eight Khalifs and follow the Mouride community to Detroit.|Parcourez la vie de Cheikh Ahmadou Bamba, découvrez les huit khalifes et retrouvez la communauté mouride de Détroit.|Xam dundu Seriñ Tuubaa, xalifa yi juróom-ñett ak daayiray Detroit.')+'</p></div><div class="lnGroups">'+titles.map((s,i)=>'<button data-group="'+i+'">'+s+'</button>').join('')+'</div><div class="lnRail"></div><div class="lnPaper"></div><div class="lnFollow"><a href="#history-khalifs">'+L('All eight biographies|Les huit biographies|Dundu xalifa yi')+' ↗</a><a href="#magal">Grand Magal ↗</a></div>'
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
 const link='https://mouhamethba.com/touba/?chapter='+c.id+'#discover'
 try{await navigator.clipboard.writeText(link);b.textContent=L('Link copied ✓|Lien copié ✓|Duppi na ✓')}catch{show('<div class="kstDialog"><input readonly value="'+link+'"></div>')}
 }
 }
 root.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();render(current+(e.key==='ArrowRight'?1:-1),true);rail.querySelector('[aria-pressed=true]').focus({preventScroll:true})}}
 let start
 paper.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
 paper.ontouchend=e=>{if(!start||e.touches.length)return;let dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(dy))render(current+(dx<0?1:-1),true);start=null}
 render(current)
}
