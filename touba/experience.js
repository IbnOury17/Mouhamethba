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
const page=()=>location.hash.slice(1)
function countdown(){
 const c=count()
 if(!q('#kstTime'))return
 q('#kstTime').innerHTML=c?'<b>'+c.n+'</b><span>'+L('days to 18 Safar|jours avant le 18 Safar|fan bala 18 Safar')+'<br><small>'+L('Estimated|Estimation|Ceeslaay')+' · '+c.date+'</small></span>':'18 Safar'
}
function magalPage(){
 return '<div class="kstTop"><div><div class="kstKicker">18 SAFAR &nbsp; '+star+' &nbsp; TOUBA · DETROIT</div><h1>'+magal()+'</h1><p>'+L(stories[0][4][2][2])+'</p><div id="kstTime"></div><a class="kstBtn" href="#history-bamba">'+L('The story of the exile|Le récit de l’exil|Gàddaay gi')+' ↗</a></div>'+cover('media/36.jpeg','Touba')+'</div>'+
 '<div class="kstPaper"><div class="kstKicker">KEUR SERIGNE TOUBA · DETROIT</div><h2>'+L('Gathering in gratitude|Se réunir dans la gratitude|Sant Yàlla ci ndaje mi')+'</h2><p>'+L('The Magal commemorates the departure of Cheikh Ahmadou Bamba into exile in 1895. In remembrance of his steadfast devotion to Allah, we gather for prayer, recitation of Khassidas and service to one another.|Le Magal commémore le départ en exil de Cheikh Ahmadou Bamba en 1895. En souvenir de sa dévotion à Allah, nous nous réunissons pour prier, réciter les Khassidas et servir notre prochain.|Màggal gi dafay fàttali gàddaayu Seriñ Tuubaa ci 1895. Dañuy daje, julli, jàng xasida yi te di jàppalante.')+'</p><div class="kstCards">'+
 [[L('Detroit schedule|Programme à Détroit|Tëralinu Detroit'),L('The local date, time and venue await confirmation. The countdown follows the estimated lunar calendar.|Date, heure et lieu à confirmer. Le compte à rebours suit le calendrier lunaire estimé.|Bés bi, waxtu wi ak bérab bi dañuy xaar ndigal.'),'<a href="#events">'+L('Event calendar|Calendrier|Arminaat')+' ↗</a>'],
 [L('Lend a hand|Devenir bénévole|Jàppale'),L('Offer your time to welcome guests, prepare meals or help the team clean up.|Aidez à accueillir les invités, préparer les repas ou ranger la salle.|Jàppale ci teral gan yi, togg walla set-setal.'),'<button id="kstHelp">'+L('Volunteer by email|Proposer mon aide|Jàppale ci email')+' ↗</button>'],
 [L('Livestream|En direct|Ci saa si'),L('No broadcast is confirmed yet. Revisit the 2026 Detroit celebration on Touba USA TV.|Aucun direct confirmé. Retrouvez le Magal 2026 de Détroit sur Touba USA TV.|Amul ndigal ci siiwal gi. Seetaan Màggalu Detroit 2026 ci Touba USA TV.'),'<a href="https://youtu.be/IPfltLT8sFU" target="_blank" rel="noopener">▶ Detroit 2026</a>']].map(([h,p,a],i)=>'<div><small>0'+(i+1)+' '+star+'</small><h3>'+h+'</h3><p>'+p+'</p>'+a+'</div>').join('')+'</div>'+
 '<a class="kstArchive" href="#grand-magal"><img loading="lazy" src="'+photoFiles['1-0']+'" alt=""><span><small>DETROIT · 2026</small><strong>'+L('The Magal in pictures|Le Magal en images|Nataali Màggal gi')+' ↗</strong></span></a><a class="kstLine" href="#videos">'+L('Explore the video archive|Voir les vidéos|Seetaan widewo yi')+' →</a></div>'
}
function timeline(){
 const steps=[[1,0,'1853','media/46.jpeg'],[0,0,'1887','media/0.jpeg'],[1,1,'1895','media/46.jpeg'],[2,0,'1927','media/38.webp'],[3,0,'2001',photoFiles['1-0']]]
 const labels=[L('Cheikh Ahmadou Bamba|Cheikh Ahmadou Bamba|Seriñ Tuubaa'),L('The founding of Touba|La fondation de Touba|Njàlbéenu Tuubaa'),L('Years of exile|Les années d’exil|Gàddaay gi'),L('The first Khalif|Le premier khalife|Xaliifa bu jëkk bi'),L('A dahira in Detroit|Un dahira à Détroit|Daayira ci Detroit')]
 return '<div class="kstBook"><div class="kstKicker">SENEGAL &nbsp; '+star+' &nbsp; MICHIGAN</div><h1>'+discover()+'</h1><p>'+L('Follow the life and teachings of Cheikh Ahmadou Bamba from Mbacké to the community that gathers in Detroit today.|Suivez le parcours et les enseignements de Cheikh Ahmadou Bamba, de Mbacké à notre communauté de Détroit.|Toppal dundu Seriñ Tuubaa ak njàngaleem, dale ko Mbacké ba Detroit.')+'</p><div class="kstYears">'+steps.map((s,i)=>'<button aria-label="'+s[2]+' · '+labels[i]+'" aria-pressed="'+(i===0)+'">'+s[2]+'</button>').join('')+'</div><div class="kstLeaves" aria-live="polite">'+steps.map(([id,j,year,img],i)=>'<div class="kstLeaf" '+(i?'hidden':'')+'>'+cover(img,labels[i])+'<div><div class="kstKicker">'+year+' &nbsp; / &nbsp; 0'+(i+1)+' '+star+' 05</div><h2>'+labels[i]+'</h2><p>'+L(stories[id][4][j][2]).replace('century, Ahmadou Bamba grew','century, Cheikh Ahmadou Bamba grew')+'</p><a href="#history-'+stories[id][0]+'">'+light()+' ↗</a></div></div>').join('')+'</div><div class="kstTurn"><button id="kstPrev" disabled>← '+L('Previous|Précédent|Bi jiitu')+'</button><button id="kstNext">'+L('Next|Suivant|Bi ci topp')+' →</button></div><a class="kstBtn" href="#magal">'+magal()+' ↗</a></div>'
}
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
 let n=0
 const tabs=[...document.querySelectorAll('.kstYears button')],leaves=[...document.querySelectorAll('.kstLeaf')]
 function select(i){
 n=Math.max(0,Math.min(i,4))
 tabs.forEach((b,k)=>{b.setAttribute('aria-pressed',n===k);leaves[k].hidden=n!==k})
 q('#kstPrev').disabled=!n;q('#kstNext').disabled=n===4
 }
 tabs.forEach((b,i)=>{b.onclick=()=>select(i);b.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();select(i+(e.key==='ArrowRight'?1:-1));tabs[n].focus()}}})
 q('#kstPrev').onclick=()=>select(n-1);q('#kstNext').onclick=()=>select(n+1)
}
function links(){
 if(!q('#communityList a[href="#discover"]'))q('#communityList a').insertAdjacentHTML('afterend','<a href="#discover">'+discover()+'</a><a href="#magal">'+magal()+'</a>')
 q('#horizon a').href='#magal'
 if(!q('#journey .kstBtn'))q('#journey').insertAdjacentHTML('beforeend','<a class="kstBtn" href="#discover">'+discover()+' →</a>')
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
 q('#kstShare').onclick=async e=>{const b=e.currentTarget;try{if(navigator.share)return await navigator.share({title:document.title,url:base+location.hash});await navigator.clipboard.writeText(base+location.hash);b.textContent='✓ '+L('Copied|Copié|Duppi')}catch(err){if(err.name!=='AbortError')b.textContent=base+location.hash}}
 })
 add(L('Give feedback|Votre avis|Sa xalaat'),()=>{
 show('<form class="kstDialog" id="kstFeedback"><h2>'+L('Your feedback|Votre avis|Sa xalaat')+'</h2><label>'+L('What worked well? What would you change?|Que garder ou améliorer ?|Lan nga bëgg nu soppi ?')+'<textarea maxlength="900" rows="6" required></textarea></label><button>'+L('Open email draft|Ouvrir le courriel|Ubbi email')+' ↗</button><p>FKRM2021@outlook.com</p></form>')
 q('#kstFeedback').onsubmit=e=>{e.preventDefault();location.href='mailto:FKRM2021@outlook.com?subject=Keur%20Serigne%20Touba%20%E2%80%94%20Website%20feedback&body='+encodeURIComponent(document.title+'\n'+base+location.hash+'\n\n'+q('#kstFeedback textarea').value)}
 })
}
function route(){links();draw();document.querySelectorAll('#quickK a').forEach(a=>{if(a.hash===location.hash)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
window.addEventListener('hashchange',route)
langD.addEventListener('change',()=>{tools();route()})
window.addEventListener('communityready',()=>queueMicrotask(links))
setInterval(()=>{countdown();links()},60000)
tools();route()
const intro=document.createElement('div')
intro.id='kstIntro';intro.setAttribute('aria-hidden','true')
intro.innerHTML='<img src="media/9.png" alt=""><span>Keur Serigne Touba</span><small>D E T R O I T</small>'
if(!location.hash&&!sessionStorage.getItem('kstWelcome')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 sessionStorage.setItem('kstWelcome','1');document.body.append(intro);setTimeout(()=>intro.remove(),1550)
}
let y=null,x,armed=false
const pull=document.createElement('div')
pull.id='kstPull';document.body.append(pull)
function reset(){pull.style.transform='';y=null;armed=false}
document.addEventListener('touchstart',e=>{reset();if(scrollY<=0&&e.touches.length===1&&!e.target.closest('dialog,input,textarea,video,button,.gallery')&&!q('dialog[open]')){y=e.touches[0].clientY;x=e.touches[0].clientX}},{passive:true})
document.addEventListener('touchmove',e=>{if(y===null)return;let d=e.touches[0].clientY-y;if(d<0||e.touches.length!==1||Math.abs(e.touches[0].clientX-x)>d||scrollY>1)return reset();armed=d>104;pull.textContent=armed?L('Release to refresh|Relâchez pour actualiser|Bàyyil ngir yeesal'):'↓';pull.style.transform='translate(-50%,'+Math.min(96,d*.8)+'px)'},{passive:true})
document.addEventListener('touchend',()=>{if(armed&&navigator.onLine)location.reload();reset()})
document.addEventListener('touchcancel',reset)
})()
