;(function(){
const L=local,base='https://mouhamethba.com/touba/'
const star='<span class="kstStar" aria-hidden="true">✧</span>'
const paths=['discover','magal']
const discover=()=>L('Discover Mouridism|Découvrir le mouridisme|Xam Muridiyya')
const magal=()=>L('Grand Magal of Touba|Grand Magal de Touba|Màggalu Tuubaa')
const light=()=>L('Read the full story|Lire la suite|Jàng beneen pàcc')
const motif='<svg class="kstMotif" viewBox="-100 -100 200 200" aria-hidden="true">'+Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+')" d="M0 -99L29 -30 0 10 -29 -30Z M0 -84L19 -36 0 -9 -19 -36Z"/>').join('')+'</svg>'
const cover=(image,alt)=>'<div class="kstCover">'+motif+'<img src="'+image+'" alt="'+alt+'"></div>'
function count(){
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Detroit'}).format(new Date())
 const f=new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{month:'numeric',day:'numeric',timeZone:'America/Detroit'})
 let d=new Date(today+'T17:00Z'),n=0
 while(n<365&&f.format(d)!=='2/18'){d.setUTCDate(d.getUTCDate()+1);n++}
 return n<365?{n,date:d.toLocaleDateString(locale,{timeZone:'America/Detroit',month:'long',day:'numeric',year:'numeric'})}:null
}
const page=()=>currentView().slice(1)
function countdown(){
 const c=count()
 if(!q('#kstTime'))return
 q('#kstTime').innerHTML=c?'<b>'+c.n+'</b><span>'+L('days to 18 Safar|jours avant le 18 Safar|fan bala 18 Safar')+'<br><small>'+L('Estimated|Estimation|Ceeslaay')+' · '+c.date+'</small></span>':'18 Safar'
}
function magalPage(){
 return '<div class="kstTop"><div><div class="kstKicker">18 SAFAR &nbsp; '+star+' &nbsp; TOUBA · DETROIT</div><h1>'+magal()+'</h1><p>'+L(stories[0][4][2][2])+'</p><div id="kstTime"></div><a class="kstBtn" href="#history-bamba">'+L('The story of the exile|Le récit de l’exil|Gàddaay gi')+' ↗</a></div>'+cover('media/36.jpeg','Touba')+'</div>'+
 '<div class="kstPaper"><div class="kstKicker">KEUR SERIGNE TOUBA · DETROIT</div><h2>'+L('Giving thanks to Allah in Detroit|Rendre grâce à Allah à Détroit|Sànt Yàlla fii ci Detroit')+'</h2><p>'+L('In Touba, a pilgrim arrives at the door and a family welcomes them to the table. We know this generous sharing of food as berndé. Here in Detroit we share in the same thanksgiving when we recite the Holy Qur’an, gather for the Khassidas of Khadimou Rassoul and make room at our table for a guest. May Allah accept our worship and our hospitality. Āmīn.|À Touba, un pèlerin se présente à la porte et une famille lui fait place à sa table. Nous appelons berndé cette généreuse offrande de nourriture. Ici à Détroit, nous prenons part à la même action de grâce lorsque nous récitons le Saint Coran et les khassaïdes de Khadimou Rassoul, et accueillons un hôte à notre table. Qu’Allah accepte nos actes d’adoration et notre hospitalité. Āmīn.|Ci Tuubaa, bu gan agsee ci bunt bi, waa kër gi dalal ko, séddoo ak moom seen ñam. Loolu lanuy wooye bernde. Fii ci Detroit itam, danuy bokk ci sànt Yàlla googu, di jàng Alxuraan ak xasaayidi Xaadimu Rasuul, di teral gan yi. Yal na Yàlla nangu sunu jaamu ak sunu teranga. Aamiin.')+'</p><div class="kstCards">'+
 [[L('Our gathering in Detroit|Notre rencontre à Détroit|Sunu ndaje ci Detroit'),L('The countdown estimates 18 Safar. Please wait for the Dahira to confirm the date, time and place of our gathering before traveling.|Le décompte donne une estimation du 18 Safar. Avant de vous déplacer, attendez que le dahira confirme la date, l’heure et le lieu de notre rencontre.|Bésub 18 Safar bi ñu wone fii, yaakaar la. Bala ngeen di jóge, xaarleen ba daayira bi yégle bés bi, waxtu wi ak bérabu ndaje mi.'),'<a href="#events">'+L('Event calendar|Calendrier|Arminaat')+' ↗</a>'],
 [L('Khidma at the Magal|La khidma au Magal|Liggéey ci Màggal gi'),L('Welcome a guest, serve a meal or stay to help put the room in order. We pray that Allah accepts every act of service, even one that only He sees.|Accueillir un hôte, servir un repas ou rester pour ranger la salle, autant de façons de servir. Qu’Allah accepte chaque geste, même celui que Lui seul voit.|Dalal gan, séddale ñam walla des ngir set-setal, lépp bokk na ci liggéey bi. Yal na Yàlla nangu jëf ju nekk, doonte kenn gisuko lu dul Moom.'),'<button id="kstHelp">'+L('Volunteer by email|Proposer mon aide|Jàppale ci email')+' ↗</button>'],
 [L('Our Magal in 2026|Notre Magal de 2026|Sunu Màggalu 2026'),L('Join us in remembering the 2026 Magal in Detroit on Touba USA TV. The Dahira has yet to confirm a livestream for our next gathering.|Retrouvez notre Magal de 2026 à Détroit sur Touba USA TV. Le dahira n’a pas encore confirmé de retransmission en direct pour la prochaine rencontre.|Seetaanleen Màggalu Detroit gu 2026 ci Touba USA TV. Daayira bi biralul léegi ndax dinañu wone ndaje mi ci topp ci saa si.'),'<a href="https://youtu.be/IPfltLT8sFU" target="_blank" rel="noopener">▶ Detroit 2026</a>']].map(([h,p,a],i)=>'<div><small>0'+(i+1)+' '+star+'</small><h3>'+h+'</h3><p>'+p+'</p>'+a+'</div>').join('')+'</div>'+
 '<a class="kstArchive" href="#grand-magal"><img loading="lazy" src="'+photoFiles['1-0']+'" alt=""><span><small>DETROIT · 2026</small><strong>'+L('The Magal in pictures|Le Magal en images|Nataali Màggal gi')+' ↗</strong></span></a><a class="kstLine" href="#videos">'+L('Explore the video archive|Voir les vidéos|Seetaan widewo yi')+' →</a></div>'
}
function timeline(){return '<div id="lineage"></div>'}
function draw(){
 const isBook=page()==='discover'
 if(!paths.includes(page()))return
 document.body.classList.add('storyMode')
 document.title=(isBook?discover():magal())+' · Keur Serigne Touba Detroit'
 q('#stories').innerHTML='<div id="kstExperience" role="main"><div class="kstTrail"><a href="#">← '+L('Home|Accueil|Kër')+'</a><a href="'+(isBook?'#magal':'#discover')+'">'+(isBook?magal():discover())+' ↗</a></div>'+(isBook?timeline():magalPage())+'</div>'
 window.scrollTo({top:0,behavior:'instant'})
 if(!isBook){
 countdown()
 q('#kstHelp').onclick=()=>{q('#helpD').click();q('#volunteer [name=gathering]').value='Grand Magal · Detroit'}
 return
 }
 mountLineage(q("#lineage"))
}
function links(){
 if(!q('#communityList a[href="#discover"],#communityList a[data-destination="discover"]'))q('#communityList a').insertAdjacentHTML('afterend','<a href="#discover">'+discover()+'</a><a href="#magal">'+magal()+'</a>')
 q('#horizon a').href='#magal'
}
function tools(){
 const host=q('#toolsK')
 host.querySelectorAll('.kstTool').forEach(b=>b.remove())
 const add=(txt,fn)=>{const b=document.createElement('button');b.className='kstTool';b.textContent=txt;b.onclick=fn;host.append(b)}
 add(L('Install app|Installer|Samp'),()=>{
 if(!q('#installSite').hidden)return q('#installSite').click()
 show('<div class="kstDialog"><h2>Keur Serigne Touba</h2><p>'+L('Open the website directly in your phone browser.|Ouvrez le site dans le navigateur du téléphone.|Ubbil dal bi ci sa telefon.')+'</p><p>iPhone · Safari → Share → Add to Home Screen</p><p>Android · Chrome → ⋮ → Add to Home screen</p><a href="'+base+'" target="_blank" rel="noopener">'+base+'</a></div>')
 })
 add(L('Share & QR code|Partager et QR code|Séddoo ak QR'),()=>{
 show('<div class="kstDialog"><h2>Keur Serigne Touba</h2><img src="touba-qr.svg" width="228" alt="QR · mouhamethba.com/touba/"><p>'+base+'</p><a href="touba-qr.svg" download>QR ↓</a> · <a href="touba-card.pdf" target="_blank">'+L('Print|Imprimer|Móol')+' ↗</a><button id="kstShare">'+L('Share link|Partager|Séddoo')+'</button></div>')
 q('#kstShare').onclick=async e=>{const b=e.currentTarget;try{if(navigator.share)return await navigator.share({title:document.title,url:location.href});await navigator.clipboard.writeText(location.href);b.textContent='✓ '+L('Copied|Copié|Duppi')}catch(err){if(err.name!=='AbortError')b.textContent=location.href}}
 })
 add(L('Give feedback|Votre avis|Sa xalaat'),()=>{
 show('<form class="kstDialog" id="kstFeedback"><h2>'+L('Your feedback|Votre avis|Sa xalaat')+'</h2><label>'+L('What worked well? What would you change?|Que garder ou améliorer ?|Lan nga bëgg nu soppi ?')+'<textarea maxlength="900" rows="6" required></textarea></label><button>'+L('Open email draft|Ouvrir le courriel|Ubbi email')+' ↗</button><p>FKRM2021@outlook.com</p></form>')
 q('#kstFeedback').onsubmit=e=>{e.preventDefault();location.href='mailto:FKRM2021@outlook.com?subject=Keur%20Serigne%20Touba%20%E2%80%94%20Website%20feedback&body='+encodeURIComponent(document.title+'\n'+location.href+'\n\n'+q('#kstFeedback textarea').value)}
 })
}
function route(){links();draw();document.querySelectorAll('#quickK a').forEach(a=>{if((a.dataset.destination||a.hash.slice(1)||'home')===siteKey)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
window.addEventListener('hashchange',route)
langD.addEventListener('change',()=>{tools();route()})
window.addEventListener('communityready',()=>queueMicrotask(links))
setInterval(()=>{countdown();links()},60000)
tools();route()
let y=null,x,armed=false
const pull=document.createElement('div')
pull.id='kstPull';document.body.append(pull)
function reset(){pull.style.transform='';y=null;armed=false}
document.addEventListener('touchstart',e=>{reset();if(scrollY<=0&&e.touches.length===1&&!e.target.closest('dialog,input,textarea,video,button,.gallery')&&!q('dialog[open]')){y=e.touches[0].clientY;x=e.touches[0].clientX}},{passive:true})
document.addEventListener('touchmove',e=>{if(y===null)return;let d=e.touches[0].clientY-y;if(d<0||e.touches.length!==1||Math.abs(e.touches[0].clientX-x)>d||scrollY>1)return reset();armed=d>104;pull.textContent=armed?L('Release to refresh|Relâchez pour actualiser|Bàyyil ngir yeesal'):'↓';pull.style.transform='translate(-50%,'+Math.min(96,d*.8)+'px)'},{passive:true})
document.addEventListener('touchend',()=>{if(armed&&navigator.onLine)location.reload();reset()})
document.addEventListener('touchcancel',reset)
})()
