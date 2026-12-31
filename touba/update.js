;(function(){
const el=id=>document.getElementById(id)
const hero=document.querySelector('.hero')
hero.insertAdjacentHTML('afterend','<div id="horizon"></div>')
el('localStories').insertAdjacentHTML('beforebegin','<section id="journey"></section>')
document.body.insertAdjacentHTML('beforeend','<div id="toolsK"></div><div role="navigation" aria-label="Shortcuts" id="quickK"></div>')
const paths=['M3 11L12 3L21 11V21H15V14H9V21H3Z','M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 6V12L16 15','M3 5H21V21H3ZM3 10H21M8 2V8M16 2V8','M8 17V5L20 3V15M8 17a3 3 0 1 1-6 0a3 3 0 1 1 6 0M20 15a3 3 0 1 1-6 0a3 3 0 1 1 6 0','M12 21L3 12C-2 4 7 0 12 7C17 0 26 4 21 12Z']
let reminders=false,events=[],idx=0,dayKey
const tz='America/Detroit',dateFmt=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'})
const hijri=new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{timeZone:tz,month:'numeric',day:'numeric'})
function renderK(){
const L=local
el('quickK').innerHTML=['','prayers','events','media','give'].map((id,i)=>'<a href="#'+id+'"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'+L(['Home|Accueil|Kër','Prayers|Prières|Julli','Events|Agenda|Xew-xew','Khassidas|Khassidas|Xasida','Donate|Don|Adiya'][i])+'</a>').join('')
el('toolsK').innerHTML='<button id="nightK" aria-pressed="'+document.documentElement.classList.contains('nightK')+'">☾ '+L('Night mode|Mode nuit|Guddi')+'</button><button id="alertK" aria-pressed="'+reminders+'">'+L('Prayer & event alerts (while open)|Alertes sur cette page|Yégle yi')+'</button><button id="privacyK">'+L('Privacy|Confidentialité|Sutura')+'</button>'
el('nightK').onclick=e=>{let on=document.documentElement.classList.toggle('nightK');e.currentTarget.setAttribute('aria-pressed',on);localStorage.setItem('nightK',+on)}
el('privacyK').onclick=()=>show('<h2>Privacy</h2><p>This site saves display preferences on your device. Optional reminders run while the page is open. Volunteer email drafts share your details with the Dahira when you send them. Please include only details needed to coordinate your service.</p><p>Maps, social media, videos and payment services may receive information when you use their services. For corrections, photo removals or privacy questions, contact <a href="mailto:FKRM2021@outlook.com">FKRM2021@outlook.com</a>.</p>')
el('alertK').onclick=async()=>{try{if(!reminders&&await Notification.requestPermission()!=='granted')throw Error();reminders=!reminders;el('alertK').setAttribute('aria-pressed',reminders);el('alertK').textContent=reminders?'✓ Alerts on while open':'Alerts off'}catch{show('<h2>Alerts unavailable</h2><p>Allow notifications in a supported browser and keep this page open.</p>')}}
const b=[
['Service with sincerity|Le service sincère|Liggeey ci dëgg','In the example of Cheikh Ahmadou Bamba, service begins with intention. What can we do for a neighbor this week, seeking only the pleasure of Allah?|À l’exemple de Cheikh Ahmadou Bamba, servons avec une intention sincère. Que pouvons-nous faire pour un voisin cette semaine pour plaire à Allah ?|Nanu topp royukaayu Seex Ahmadu Bamba. Lan lañu man a defal sunu dëkkandoo ngir Yàlla rekk ?'],
['A moment for the Qur’an|Un moment pour le Coran|Waxtu Alxuraan','Let us make time each day to recite the Qur’an and carry what we learn into our words and actions.|Prenons chaque jour le temps de réciter le Coran et de mettre ses enseignements en pratique.|Nanu jàng Alxuraan bés bu nekk te jëfe li ñu ci jàng.'],
['Welcoming one another|Le sens de l’accueil|Teranga','At our next gathering, let us greet someone we have never met and make room beside us for them.|Lors de notre prochaine rencontre, saluons une personne que nous ne connaissons pas et faisons-lui une place à nos côtés.|Ci sunu ndaje, nanu nuyu ku ñu xamul te jox ko ab toogukaay.'],
['Remembering Allah|Le rappel d’Allah|Tudd Yàlla','Before the day grows busy, let us pause to remember Allah and send blessings upon the Prophet Muhammad ﷺ.|Avant les occupations du jour, prenons un moment pour évoquer Allah et prier sur le Prophète Muhammad ﷺ.|Nanu tudd Yàlla te sàlli ci Yónent bi Muhammad ﷺ bala ñuy tàmbali sunu liggeey.']
][Math.floor(Date.now()/604800000)%4]
function arch(key,title,url){return '<a href="'+url+'"><figure><img loading="lazy" src="'+key+'" alt=""><figcaption>'+title+'</figcaption></figure></a>'}
el('journey').innerHTML='<small>✧ &nbsp; Senegal &nbsp; · &nbsp; Michigan &nbsp; ✧</small><h2>'+L('From Touba to Detroit|De Touba à Détroit|Tukki Touba ba Detroit')+'</h2><div class="crossing">'+arch('media/36.jpeg','Touba','#history-touba')+'<article><small>'+L('Weekly reflection|Méditation de la semaine|Xalaatu ayu-bés bi')+'</small><h3>'+L(b[0])+'</h3><p></p><a href="#history-bamba">Cheikh Ahmadou Bamba &nbsp; ↗</a></article>'+arch(photoFiles['1-0'],'Detroit','#gallery')+'</div>'
document.querySelector('#journey p').textContent=L(b[1])
dayKey=dateFmt.format(new Date())
let d=new Date(new Intl.DateTimeFormat('sv-SE',{timeZone:tz}).format(new Date())+'T17:00Z'),days=0
d.setUTCHours(17)
while(days<365&&hijri.format(d)!=='2/18'){days++;d.setUTCDate(d.getUTCDate()+1)}
el('horizon').innerHTML='<a href="#magal"><small>Grand Magal · 18 Safar</small><strong>'+days+' '+L('days · estimated|jours · estimation|fan · ceeslaay')+'</strong></a><a href="#events" id="comingK"><small>Detroit · Michigan</small><strong></strong></a><button id="cycleK" hidden>Ⅱ</button>'
rotate()
}
function rotate(){
const now=new Date(),det=new Date(now.toLocaleString('en-US',{timeZone:tz}))
det.setDate(det.getDate()+(12-det.getDay())%7+(det.getDay()===5&&det.getHours()>=14?7:0))
const fri=new Date(Date.UTC(det.getFullYear(),det.getMonth(),det.getDate(),18))
fri.setUTCHours(32-Number(fri.toLocaleString('en-US',{timeZone:tz,hourCycle:'h23',hour:'numeric'})))
const c=window.studioContent||{}
events=[{title:'Jumu’ah',date:fri},c,...(c.settings?.events||[])].filter(v=>v.title&&new Date(v.date)>now).sort((a,b)=>new Date(a.date)-new Date(b.date))
let v=events[idx%events.length]
document.querySelector('#comingK strong').textContent=v.title+' · '+new Date(v.date).toLocaleString(locale,{timeZone:tz,weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})
let btn=el('cycleK');btn.hidden=events.length<2;btn.onclick=()=>{paused=!paused;btn.textContent=paused?'▶':'Ⅱ'};btn.setAttribute('aria-label',paused?'Resume events':'Pause events')
}
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches
document.documentElement.classList.toggle('nightK',localStorage.getItem('nightK')==='1')
renderK()
window.addEventListener("communityready",rotate)
langD.addEventListener('change',renderK)
let last=Date.now(),next=targetTime
setInterval(()=>{
let now=Date.now()
if(dayKey!==dateFmt.format(now))renderK()
if(reminders)for(let [date,name] of [[next,'Prayer time'],...events.map(v=>[+new Date(v.date),v.title])])if(date>last&&date<=now&&now-date<60000)navigator.serviceWorker?.ready.then(r=>r.showNotification(name,{body:'Keur Serigne Touba · Detroit'}))
last=now;next=targetTime
if(!paused&&!document.hidden)idx++
rotate()
},8000)
})()
