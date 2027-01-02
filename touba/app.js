const images={0:"media/0.jpeg",12:"media/12.jpeg",14:"media/13.jpeg",15:"media/1.jpeg"};const q=s=>document.querySelector(s),nav=q('nav'),menu=q('#menu'),modal=q('dialog'),zone='America/Detroit',pics=[0,12,14,15]
let l=0,n=0,locale='en-US'
const t=(...v)=>v[l],fmt=(d,o)=>d.toLocaleString(locale,o),today=()=>new Date(new Date().toLocaleString('en-US',{timeZone:zone}).split(',')[0]+' 12:00:00')
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false)
function slide(i){n=(n+i+4)%4;q('.hero').style.setProperty('--img','url('+images[pics[n]]+')')}
function show(html){q('#content').innerHTML=html;modal.showModal()}
q('#close').onclick=()=>modal.close()
function photo(i){show('<img src="'+images[i]+'" alt="Touba, Sénégal">')}
function play(i){drone.pause();sound.pause();started=false;paint();const id=['bge2NvZQhmM','FjamLoRuVJA','IPfltLT8sFU'][i];q('#player').innerHTML='<iframe title="Touba USA TV · Video" allowfullscreen allow="autoplay" src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1"></iframe><a target="_blank" href="https://www.youtube.com/watch?v='+id+'">'+t('Open on YouTube','Ouvrir sur YouTube','Seetaan ci YouTube')+'</a>　<button onclick="this.parentNode.replaceChildren()">× '+t('Close','Fermer','Tëj')+'</button>'}
function inquire(g){
show('<h3>'+ (g?t('Donate','Faire un don','Adiya'):t('Membership','Adhésion','Bokk ci daayira bi'))+'</h3><p>'+t('As-salāmu ʿalaykum. Write to the Dahira for guidance. This form prepares an email and does not enroll you or send a payment.','As-salāmu ʿalaykum. Écrivez au dahira pour connaître la marche à suivre. Ce formulaire prépare un courriel sans vous inscrire ni effectuer de paiement.','Asalaamu maalekum. Bindal daayira bi ngir ñu gindi la. Fii, bataaxal rekk ngay waajal. Doo fi bindu, te doo fi yónnee xaalis.')+'</p><form><label>'+(g?t('Intended gift (USD)','Montant envisagé (USD)','Adiya (USD)'):t('Your name','Votre nom','Sa tur'))+'<input required '+(g?'type="number" min="1"':'maxlength="70"')+'></label><button class="btn">'+t('Prepare email','Préparer le courriel','Waajal bataaxal bi')+'</button></form><p>FKRM2021@outlook.com</p>')
q('dialog form').onsubmit=e=>{e.preventDefault();let v=q('dialog input').value.trim();if(!v)return;location.href='mailto:FKRM2021@outlook.com?subject=Detroit%20'+(g?'Donation':'Membership')+'&body='+encodeURIComponent(g?'Please send the official donation instructions for Keur Serigne Touba Detroit. Intended contribution: $'+v:'My name is '+v+'. Please send me the steps to join Keur Serigne Touba Detroit.')}
}
const profileBase='https://www.instagram.com/dahira_touba_michigan/'
const memories=[
 [6,'DenH9L3BkVL','2026-10-17','Kourel Taysiroul Assir'],
 [9,'DcfuUaLB7jV','2026-08-26','Mawloud 2026'],
 [8,'Demy_9vAZNe','2026-10-17','Touba Michigan'],
 [10,'Dcfi31RhWq3','2026-08-25','Dahira Taysiroul Assir'],
 [7,'Dem7SUzAX5l','2026-10-17','Keur Serigne Touba']
]
;[memories[0],memories[2]]=[memories[2],memories[0]]
const flyers=[
 [3,'DhQyjmsBHZF','2026-12-25','Ngontum Mame Cheikh Ibrahima Fall'],
 [5,'DgEgC7HhCxd','2026-12-06','General Assembly 2026'],
 [4,'DgarOD4hhBi','2026-12-06','Board Election 2026']
]
const photoFiles={3:'media/14.jpeg',4:'media/15.jpeg',5:'media/16.jpeg',6:'media/17.jpeg',7:'media/18.jpeg',8:'media/19.jpeg',9:'media/20.jpeg',10:'media/21.jpeg'}
const miSources={"1":"media/22.jpeg","3":"media/23.jpeg","4":"media/24.jpeg","5":"media/25.jpeg","9":"media/26.jpeg","10":"media/27.jpeg","14":"media/28.jpeg","17":"media/29.jpeg","27":"media/30.jpeg","28":"media/31.jpeg","34":"media/32.jpeg","36":"media/33.jpeg","37":"media/34.jpeg","47":"media/35.jpeg"}
const picsMI=[
[47,'DYSlIewJ1Yy','2026','Kourel Taysiroul Assir','jaalibatoul_marahib_usa'],
[5,'DXz8yy7JzIj','2026','Khassida Day · Detroit'],
[10,'DWz_2kPjBxd','2026','Wathiaye · Touba Michigan'],
[28,'DMWbFZqpSZL','2025','Bamba Day · Detroit'],
[27,'DMXKPKVMAeo','2025','Journée Khadim Rassoul'],
[37,'C8c_oYHR3sY','2024','Eid al-Adha · Michigan'],
[36,'C90LOPmxqVv','2024','Family Fun Day'],
[34,'C-jMFhqRDlT','2024','Safar · Touba Michigan']]
const postersMI=[
[1,'DbRg47YB94f','2026','Grand Magal de Touba',null,'reel'],
[4,'DZ58MfihHeN','2026','Family Fun Day',null,'reel'],
[3,'DaJirQYBnaN','2026','Magal Darou Khoudoss'],
[9,'DW2pB16DIfq','2026','Khassida Day · Detroit',null,'reel'],
[14,'DVthj69ETVr','2026','20th Day of Ramadan'],
[17,'DQ2izsXkqiJ','2025','Thiant & Dinner']]
for(const row of [...picsMI,...postersMI]){
 let n=row[0]
 photoFiles[n+100]=miSources[n]
 row[0]+=100
 row[5] ||= picsMI.includes(row)?'reel':'p'
}
memories.splice(3,0,...picsMI.slice(0,3))
memories.push(...picsMI.slice(3))
flyers.push(...postersMI)

const igDate=s=>s.length===4?s:fmt(new Date(s+'T12:00:00'),{month:'long',day:'numeric',year:'numeric'})
const reelUrl=item=>item[4]===null&&item[5]==='p'?'https://www.instagram.com/p/'+item[1]+'/':item[5]?'https://www.instagram.com/'+(item[4]||'dahira_touba_michigan')+'/'+item[5]+'/'+item[1]+'/':profileBase+(item[0]>=6?'reel/':'p/')+item[1]+'/'
function exhibit(items,i){
 const item=items[i],pic=item[5]?item[5]==='reel':item[0]>=6
 show('<div class="exhibit"><img alt="'+item[3]+'" src="'+photoFiles[item[0]]+'"><div><button aria-label="Previous" id="exPrev">‹</button><span>'+item[3]+'</span><button aria-label="Next" id="exNext">›</button></div></div>')
 if(items.length===1)q('#exPrev').hidden=q('#exNext').hidden=true
 q('#exPrev').onclick=()=>exhibit(items,(i+items.length-1)%items.length)
 q('#exNext').onclick=()=>exhibit(items,(i+1)%items.length)
}
modal.addEventListener('keydown',e=>{if(!q('.exhibit'))return;if(e.key==='ArrowRight')q('#exNext').click();if(e.key==='ArrowLeft')q('#exPrev').click()})
const localSection=q('#localStories')
const oldArchive=document.createElement('details')
oldArchive.className='oldArchive'
oldArchive.innerHTML='<summary></summary>'
oldArchive.append(q('.locals'))
localSection.append(oldArchive)
oldArchive.insertAdjacentHTML('beforebegin','<div class="memoryGrid"></div><div id="posterHistory"></div>')
const drone=document.createElement('video')
drone.poster='media/36.jpeg'
drone.src='media/37.mp4'
drone.preload='none'
function displayCommunity(){
 q('#localStories .label').textContent=t('Community gallery','Galerie de la Dahira','Nataali daayira bi')
 q('.oldArchive summary').textContent=t('2009 · Religious talks and portraits','2009 · Causeries religieuses et portraits','2009 · Waxtaani diine ak nataal')
 q('.memoryGrid').innerHTML=memories.map(([id,slug,date,title],i)=>'<button onclick="exhibit(memories,'+i+')"><img loading="lazy" src="'+photoFiles[id]+'" alt="'+title+'"><span><small>'+igDate(date)+'</small><b>'+title+'</b></span><i aria-hidden="true">▷</i></button>').join('')
 const past=flyers.filter(item=>typeof item[0]==='string'||item[2].length===4||new Date(item[2]+'T12:00:00')<today())
 q('#posterHistory').innerHTML='<h3>'+t('Past event flyers','Affiches des événements passés','Yégle yi weesu')+'</h3>'+past.map(item=>'<button onclick="exhibit(flyers,'+flyers.indexOf(item)+')"><img loading="lazy" alt="" src="'+photoFiles[item[0]]+'"><span>'+item[3]+'<small>'+igDate(item[2])+'</small></span></button>').join('')
}
function actualNotice(){
 const f=flyers[0]
 q('#flyCopy').innerHTML='<div class="label">Touba Michigan · Detroit</div><h2>'+f[3]+'</h2><p>'+igDate(f[2])+' · Detroit, MI<br>'+t('Please confirm the time and place with our Dahira.','Contactez la Dahira pour confirmer le lieu et l’heure.','Laajal daayira bi waxtu ak bérab bi.')+'</p>'
 q('#poster').innerHTML='<img class="realPoster" src="'+photoFiles[3]+'" alt="'+f[3]+'">'
 q('#poster').setAttribute('aria-label',t('Enlarge','Agrandir','Yaatal')+' · '+f[3])
 q('#poster').onclick=()=>exhibit([f],0)
}
function eventDay(date){
 const items=flyers.filter(f=>new Date(f[2]+'T12:00:00').toDateString()===date.toDateString()).map(f=>f[3])
 if(date.getDay()===5)items.unshift('Jumu’ah · 2:00 PM')
 return items.join(' · ')
}

const prayerKeys=['fajr','sunrise','dhuhr','asr','maghrib','isha']
const cities={Detroit:[42.33,-83.05],Dearborn:[42.322,-83.176],Southfield:[42.473,-83.22]}
const methods={NorthAmerica:'ISNA',MuslimWorldLeague:'Muslim World League',Egyptian:'Egyptian'}
let city='Detroit',method='NorthAmerica',offset=0,stamp='',targetTime=0,monthStamp='',notice=2
const hourLocal=d=>fmt(d,{timeZone:zone,hour:'numeric',minute:'2-digit'})
function scheduleFor(d){
 const times=new adhan.PrayerTimes(new adhan.Coordinates(...cities[city]),d,adhan.CalculationMethod[method]())
 if(d.getDay()===5){
  // Use the Detroit offset at midday, independent of the visitor's timezone.
  const utc=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),14))
  const localHour=Number(new Intl.DateTimeFormat('en-US',{hour:'numeric',hourCycle:'h23',timeZone:zone}).format(utc))
  times.dhuhr=new Date(+utc+(14-localHour)*3600000)
 }
 for(const k of ['fajr','dhuhr','asr','maghrib','isha']){const m=window.studioContent?.settings?.adjust?.[k];if(city==='Detroit'&&Number.isInteger(m)&&Math.abs(m)<=30&&!(k==='dhuhr'&&d.getDay()===5))times[k]=new Date(+times[k]+60000*m)}
 return times
}
const shifted=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12)
q('#times').insertAdjacentHTML('beforebegin','<div class="timeTools"><span id="hijri"></span><b id="countdown"></b><button id="prefsBtn"></button></div>')
q('#times').insertAdjacentHTML('afterend','<div class="timeTools"><small id="calcNote"></small><button aria-expanded="false" aria-controls="monthTable" id="monthBtn"></button></div><div hidden id="monthTable" tabindex="0"></div>')
q('#events').insertAdjacentHTML('afterend','<section id="notices"><div id="flyCopy"></div><div class="posterWrap"><button id="poster"></button><div id="noticeControls"><button>‹</button><span></span><button>›</button></div></div></section>')
function drawNotice(){queueMicrotask(addContacts);
 const liveFlyer=today()<=new Date('2026-12-25T12:00:00');if(!liveFlyer&&notice===2)notice=1;if(notice===1){
 const date=today()
 let ahead=(5-date.getDay()+7)%7
 if(!ahead&&new Date()>=scheduleFor(date).dhuhr)ahead=7
 const friday=shifted(date,ahead)
 const dateLabel=fmt(friday,{weekday:'long',month:'long',day:'numeric'})
 const timeLabel=hourLocal(scheduleFor(friday).dhuhr)
 q('#flyCopy').innerHTML='<div class="label">Detroit · Michigan</div><h2>'+t('Friday prayer','Prière du vendredi','Julli àjjuma')+'</h2><p>'+dateLabel+' · '+timeLabel+'<br>Khadimur Rassul Islamic Center of Michigan<br>21500 Schoolcraft Road, Detroit, MI 48223</p><a class="btn" href="#visit">'+t('Plan your visit','Votre visite','Waajal sa ñëw')+'</a> <button id="saveFriday" class="flyVisit">'+t('Add to calendar','Ajouter au calendrier','Yokk ci arminaat')+' ↓</button>'
 q('#saveFriday').onclick=()=>{
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 const start=stamp(scheduleFor(friday).dhuhr)
 const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Touba Detroit//Friday//EN','BEGIN:VEVENT','UID:'+start+'-friday@touba-detroit.local','DTSTAMP:'+stamp(new Date()),'DTSTART:'+start,'SUMMARY:Jumu’ah · Keur Serigne Touba Detroit','LOCATION:21500 Schoolcraft Road Detroit MI 48223','END:VEVENT','END:VCALENDAR',''].join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));a.download='Detroit-Jumuah.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 q('#poster').innerHTML='<span class="flyArt"><small>KEUR SERIGNE TOUBA<br>✦　DETROIT　✦</small><b>Jumu’ah</b><em>'+dateLabel+'</em><span>'+timeLabel+' · DETROIT</span></span>'
 q('#poster').setAttribute('aria-label',t('Enlarge','Agrandir','Yaatal')+' · Jumu’ah')
 }else{
 const title=notice?t('Gather in the remembrance of Allah','Réunissons-nous pour évoquer Allah','Nanu daje di fàttaliku Yàlla'):t('Support our house of prayer','Soutenons notre lieu de prière','Nanu toppatoo sunu kërug julli')
 const label=notice?t('Community gathering','Rencontre communautaire','Ndaje'):t('Community fundraiser','Collecte de fonds','Adiya')
 const sub=notice?t('Contact the Dahira for the next confirmed date and location.','Contactez la fondation pour confirmer la date et le lieu.','Wooteel ngir xam fan ak bés bi.'):t('Your adiya helps us maintain this house of worship, keep it warm and welcome those who come to pray.','Votre adiya contribue à l’entretien et au chauffage de notre lieu de prière, pour que chacun y soit accueilli.','Jàppaleel defaraat kër gi ak fay paas yi.')
 q('#flyCopy').innerHTML='<div class="label">'+label+'</div><h2>'+title+'</h2><p>'+sub+'</p><a class="btn" href="'+(notice?'mailto:FKRM2021@outlook.com':'#give')+'">'+(notice?t('Ask about gatherings','Nous contacter','Laaj ndaje yi'):t('Ways to give','Faire un don','Adiya'))+'</a> <a class="flyVisit" href="#visit">'+t('Visit details','Votre visite','Gane')+' →</a>'
 const poster=q('#poster')
 poster.innerHTML='<span class="flyArt"><small>KEUR SERIGNE TOUBA<br>✦　DETROIT　✦</small><b>'+title+'</b><em>'+(notice?'Fondation Cheikh Ahmadou Bamba':'Keur Serigne Touba')+'</em><span>'+(notice?'FKRM2021@outlook.com':'DONATION　/　ADIYA')+'</span></span>'
 poster.setAttribute('aria-label',t('Enlarge','Agrandir','Yaatal')+' · '+title)
 }
 const poster=q('#poster')
 poster.style.setProperty('--photo','url("'+photoFiles[8]+'")')
 poster.onclick=()=>{show(poster.innerHTML);q('#content .flyArt').style.setProperty('--photo',poster.style.getPropertyValue('--photo'))}
 if(notice===2)actualNotice();const order=liveFlyer?[2,1,0]:[1,0];q('#noticeControls span').textContent='0'+(order.indexOf(notice)+1)+'  /  0'+order.length
 document.querySelectorAll('#noticeControls button').forEach((b,i)=>{b.setAttribute('aria-label',i?t('Next flyer','Affiche suivante','Li topp'):t('Previous flyer','Affiche précédente','Li jiitu'));b.onclick=()=>{notice=order[(order.indexOf(notice)+(i?1:-1)+order.length)%order.length];drawNotice()}})
}
function prayerSettings(){
 const options=(values,current)=>Object.entries(values).map(([k,v])=>'<option value="'+k+'" '+(k==current?'selected':'')+'>'+v+'</option>').join('')
 show('<form id="prefs"><h2>'+t('Prayer settings','Réglages des prières','Tànn waxtu')+'</h2><label>'+t('City','Ville','Dëkk')+'<select name="place">'+options(Object.fromEntries(Object.keys(cities).map(c=>[c,c+', MI'])),city)+'</select></label><label>'+t('Calculation method','Méthode de calcul','Xayma')+'<select name="method">'+options(methods,method)+'</select></label><label>'+t('Hijri date adjustment (days)','Correction hégirienne (jours)','Yeesal bis yi')+'<select name="shift">'+options({'-2':'−2','-1':'−1',0:'0',1:'+1',2:'+2'},offset)+'</select></label><button class="btn gold">'+t('Apply settings','Appliquer','Dëggal')+'</button></form>')
 q('#prefs').onsubmit=e=>{e.preventDefault();const data=new FormData(e.target);city=data.get('place');method=data.get('method');offset=Number(data.get('shift'));modal.close();tick()}
}
q('#prefsBtn').onclick=prayerSettings
q('#monthBtn').onclick=()=>{const panel=q('#monthTable');panel.hidden=!panel.hidden;tick()}
function tick(){
 const now=new Date(),day=today(),id=[day.getTime(),city,method,offset,l].join('|')
 if(id!==stamp||now>=targetTime){
 stamp=id
 const p=scheduleFor(day), names=['Fajr',t('Sunrise','Lever','Fenk'),'Dhuhr','Asr','Maghrib','Isha']
 if(day.getDay()===5)names[2]="Jumu’ah"
 const index=prayerKeys.findIndex(k=>k!=='sunrise'&&p[k]>now)
 const next=index<0?0:index,upcoming=index<0?scheduleFor(shifted(day,1)).fajr:p[prayerKeys[next]]
 targetTime=+upcoming
 q('#localDate').textContent=city+', MI · '+fmt(day,{weekday:'long',month:'long',day:'numeric',year:'numeric'})
 q('#hijri').textContent='☾  '+fmt(shifted(day,offset),{calendar:'islamic-umalqura',day:'numeric',month:'long',year:'numeric'})
 q('#prefsBtn').textContent='⚙  '+t('Settings','Réglages','Tànn')
 q('#countdown').innerHTML=(index<0?t('Tomorrow','Demain','Ëllëg'):t('Next','À venir','Li topp'))+' · '+names[next]+' '+hourLocal(upcoming)+'　<span></span>'
 q('#times').innerHTML=prayerKeys.map((k,i)=>'<div class="'+(index===i?'next':'')+'">'+names[i]+'<span class="arabicPrayer" lang="ar">'+(day.getDay()===5&&i===2?'الجمعة':['الفجر','الشروق','الظهر','العصر','المغرب','العشاء'][i])+'</span><strong>'+hourLocal(p[k])+'</strong></div>').join('')
 q('#calcNote').textContent=methods[method]+' · '+t('Estimates except Jumu’ah · Hijri date approximate','Horaires estimés sauf Jumu’ah · Date hégirienne approximative','Waxtu yi ak bésu hijri xayma lañu, ba mu des julli àjjuma')
 drawNotice()
 if(q("#atAGlance"))entryPrayer()
 }
 const secs=Math.max(0,Math.ceil((targetTime-now)/1000))
 q('#countdown span').textContent=[Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60].map(v=>String(v).padStart(2,'0')).join(':')
 const table=q('#monthTable')
 q('#monthBtn').setAttribute('aria-expanded',!table.hidden)
 q('#monthBtn').textContent=(table.hidden?'+ ':'− ')+t('Monthly timetable','Horaires du mois','Waxtuy weer wi')
 if(!table.hidden&&monthStamp!==id){
 monthStamp=id
 let rows=''
 for(let d=1;d<=31;d++){
 const date=shifted(day,d-day.getDate());if(date.getMonth()!==day.getMonth())break
 const p=scheduleFor(date)
 rows+='<tr class="'+(day.getDate()===d?'todayRow':'')+'"><th scope="row">'+d+'</th>'+prayerKeys.map(k=>'<td>'+(date.getDay()===5&&k==='dhuhr'?'<b>Jumu’ah</b><br>':'')+hourLocal(p[k])+'</td>').join('')+'</tr>'
 }
 table.innerHTML='<table><caption>'+city+' · '+fmt(day,{month:'long',year:'numeric'})+'</caption><thead><tr>'+[t('Day','Jour','Bés'),'Fajr',t('Sunrise','Lever','Fenk'),'Dhuhr','Asr','Maghrib','Isha'].map(k=>'<th>'+k+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table>'
 }
}
setInterval(()=>{if(!document.hidden)tick()},1000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()})

let chosen=today()
function change(month,day=1){chosen=new Date(chosen.getFullYear(),chosen.getMonth()+month,day,12);calendar()}
function calendar(){
let m=chosen.getMonth(),y=chosen.getFullYear(),count=new Date(y,m+1,0).getDate()
let h='<div class="month"><button aria-label="Previous" class="round" onclick="change(-1)">‹</button><b>'+fmt(chosen,{month:'long',year:'numeric'})+'</b><button aria-label="Next" class="round" onclick="change(1)">›</button></div><div class="grid">'
for(let i=0;i<7;i++)h+='<b>'+fmt(new Date(2024,0,7+i),{weekday:'short'})+'</b>'
h+='<i></i>'.repeat(new Date(y,m,1).getDay())
for(let i=1;i<=count;i++)h+='<button class="'+(i==chosen.getDate()?'chosen ':'')+(new Date(y,m,i).toDateString()==today().toDateString()?'today':'')+'" onclick="change(0,'+i+')">'+i+'</button>'
q('#calendar').innerHTML=h+'</div>'
let hijri=new Intl.DateTimeFormat('en-US-u-ca-islamic-civil',{day:'numeric',month:'numeric'}).format(chosen)
q('#selected').textContent=fmt(chosen,{dateStyle:'long'})
q('#status').textContent=eventDay(chosen)||({'2/18':'Grand Magal de Touba','10/1':'Eid al-Fitr','12/10':'Eid al-Adha','9/1':'Ramadan'}[hijri]||'')+( ['2/18','10/1','12/10','9/1'].includes(hijri)?t(' (estimated). ',' (estimation). ',' (xayma). '):'')+t('The Dahira has yet to announce a gathering for this day.','Aucune rencontre confirmée à Detroit pour cette date.','Amul ndaje buñu dëggal ci Detroit bés bii.')
q('#ask').href='mailto:FKRM2021@outlook.com?subject='+encodeURIComponent('Detroit – '+q('#selected').textContent)
}
document.querySelectorAll('[data-fr]').forEach(e=>{e.dataset.en=e.textContent})
q('select').onchange=e=>{l=e.target.selectedIndex;locale=t('en-US','fr-FR','wo-SN');document.documentElement.lang=locale.slice(0,2);document.querySelectorAll('[data-fr]').forEach(el=>el.textContent=t(el.dataset.en,el.dataset.fr,el.dataset.wo));tick();calendar();q('#player').replaceChildren();updateGift()}
let amount=50,monthly=false,fund=0
const custom=q('#custom input')
function group(selector,cb){const els=document.querySelectorAll(selector);els.forEach((b,i)=>b.onclick=()=>{els.forEach(e=>e.setAttribute('aria-pressed',e===b));cb(i);updateGift()})}
group('.fund',i=>fund=i)
group('.amounts button',i=>{amount=[20,50,100,0][i];custom.disabled=q('#custom').hidden=!!amount;if(!amount)custom.focus()})
group('.freq button',i=>monthly=!!i)
function updateGift(){let v=amount||custom.value;q('#amountNote').textContent=(v&&custom.validity.valid?'$'+v+' · ':'')+document.querySelectorAll('.fund b')[fund].textContent+(monthly?t(' · Monthly',' · Chaque mois',' · Weer wu nekk'):''); q('#pledge').textContent=t('Pledge','Promettre','Dige')+(v?' $'+v:'')+(monthly?t(' monthly',' par mois',' weer wu nekk'):'')+t(' by email',' par courriel',' ci bataaxal')}
custom.oninput=updateGift
q('#give').onsubmit=e=>e.preventDefault()
updateGift();tick();calendar();


group('.methods button',i=>{q('#cash').hidden=i!==1;q('#paypal').hidden=i!==2;q('#zelle').hidden=!!i;q('#copied').textContent=''})
q('#copyAddr').onclick=async()=>{try{await navigator.clipboard.writeText(q('#address').textContent);q('#copied').textContent=t('Email copied','Adresse copiée','Duppi na')}catch{let r=document.createRange();r.selectNodeContents(q('#address'));let s=getSelection();s.removeAllRanges();s.addRange(r);q('#copied').textContent=t('Select Copy','Choisissez Copier','Tànnal Duppi')}}

const sources={'Touba Michigan · 2001':'https://toubamichigan.yourwebsitespace.com/about_us.html',
Touba:'https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/touba',
'Visit Touba':'https://visitouba.com/histoire',
'EnQuête':'https://www.enqueteplus.com/node/57004',
'Hizbut Tarqiyyah':'https://htcom.sn/-historique-.html',
'Touba Tawfeex':'https://www.toubatawfeex.org.uk/fr/about',
APS:'https://aps.sn/touba-le-coran-socle-de-luniversite-cheikh-ahmadoul-khadim/',
FONCAB:'https://foncab.org/','Keur Serigne Touba Founé':'https://foncab.org/kstf/','Touba Michigan':'https://linktr.ee/ToubaMichigan'}
const stories=[
['touba','History of Touba|Histoire de Touba|Cosaanu Tuubaa','Touba,Visit Touba,EnQuête,APS',0,[
['1887','A city dedicated to Allah|Une cité vouée à l’adoration d’Allah|Dëkku jaamu Yàlla','In 1887 our revered guide Cheikh Ahmadou Bamba Mbacké, may Allah be pleased with him, founded Touba in Senegal. He dedicated this place to the worship of Allah, the study of the Holy Qur’an and the practice of the Sunnah of the Prophet Muhammad ﷺ. Generations of pupils have learned to recite the Qur’an in its daaras.|En 1887, notre vénéré guide Cheikh Ahmadou Bamba Mbacké, qu’Allah l’agrée, fonda Touba au Sénégal. Il consacra cette terre à l’adoration d’Allah, à l’étude du Saint Coran et à la pratique de la Sunna du Prophète Mouhammad ﷺ. Dans ses daaras, des générations d’élèves ont appris à réciter le Coran.|Ci atum 1887 la Seriñ Tuubaa samp Tuubaa ci Senegaal. Yal na ko Yàlla gërëm. Jaamu Yàlla, jàng Alxuraan ak topp Sunnas sunu Yónent Muhammad ﷺ moo taxoon mu samp dëkk bi. Ay maas a fa jàng Alxuraan ci daara yi.'],
['1927 – 1963','The first Jumu’ah in the Grand Mosque|La première prière du vendredi à la Grande Mosquée|Àjjuma ju jëkk ji ci Jàkka ju Mag ji','When Serigne Touba returned to Allah in 1927, he was laid to rest in Touba. There, his sons and disciples devoted themselves to building the Grand Mosque he had wished for. On June 7, 1963, the faithful stood in rows behind Serigne Fallou Mbacké for the first Jumu’ah in the completed Mosque.|En 1927, Serigne Touba fut rappelé à Allah. Il repose à Touba, où ses fils et ses disciples se consacrèrent à la construction de la Grande Mosquée qu’il avait tant souhaitée. Le 7 juin 1963, les fidèles se rangèrent derrière Serigne Fallou Mbacké pour y accomplir la première prière du vendredi.|Ci 1927, bi Seriñ Tuubaa delloo ca Boroomam, ci Tuubaa lañu ko suul. Foofa la doomam yi ak taalibe yi boole doole ngir tabax Jàkka ju Mag ji. Bésub 7 suwe 1963, Seriñ Fallu Mbacke moo fa jiite julli àjjuma ju jëkk ji.'],
['18 Safar','The Grand Magal of Touba|Le Grand Magal de Touba|Màggalu Tuubaa','On 18 Safar we commemorate the departure of Cheikh Ahmadou Bamba, may Allah be pleased with him, into exile in 1895. Why do we give thanks on the anniversary of such a trial? Our elders teach us that Serigne Touba invited us to thank Allah with him for the blessings he received in those years of service to the Prophet Muhammad ﷺ.|Le 18 Safar, nous commémorons le départ en exil de Cheikh Ahmadou Bamba, qu’Allah l’agrée, en 1895. Pourquoi rendre grâce au souvenir d’une telle épreuve ? Nos aînés nous enseignent que Serigne Touba nous a invités à remercier Allah avec lui pour les grâces reçues durant ces années au service du Prophète Mouhammad ﷺ.|Bésub 18 Safar, danuy fàttaliku bés ba Seriñ Tuubaa demoon gàddaay ci 1895. Yal na ko Yàlla gërëm. Lu tax nuy sànt Yàlla ci bésub nattu boobu? Sunuy mag jàngal nañu nu ne Seriñ bi moo nu woo nu ànd ak moom di sànt Yàlla ci yiw yi Mu ko may, bi muy liggéeyal Yónent bi ﷺ.']]],
['bamba','Cheikh Ahmadou Bamba','Touba,Visit Touba,Hizbut Tarqiyyah',15,[
['Xaadimu Rasuul','The path of the Murīdiyya|La voie de la Mouridiyya|Yoonu murid yi','Cheikh Ahmadou Bamba Mbacké, may Allah be pleased with him, was born in Mbacké into a family of Muslim scholars. We know him as Serigne Touba and as Khadimou Rassoul, the Servant of the Messenger of Allah ﷺ. On the Sufi path he founded, the Murīdiyya, we seek the pleasure of Allah through sacred knowledge, worship and service to one another.|Issu d’une famille de savants musulmans, Cheikh Ahmadou Bamba Mbacké, qu’Allah l’agrée, naquit à Mbacké. Nous l’appelons Serigne Touba et Khadimou Rassoul, le Serviteur du Messager d’Allah ﷺ. Sur la voie soufie qu’il fonda, la Mouridiyya, nous recherchons l’agrément d’Allah par le savoir, l’adoration et le service du prochain.|Ci Mbacke la Seex Ahmadu Bamba Mbacke juddoo, ci njabootu boroom xam-xam. Yal na ko Yàlla gërëm. Nun ñu ngi koy wooye Seriñ Tuubaa ak Xaadimu Rasuul, ki liggéeyal Yónentu Yàlla bi ﷺ. Ci yoonu murid yi mu samp, danuy wut ngërëmu Yàlla ci jàng, jaamu Ko ak dimbalante.'],
['1895','Reliance upon Allah in exile|La confiance en Allah dans l’exil|Dénkoo ci Yàlla ci gàddaay gi','In 1895 the French colonial authorities deported Serigne Touba to Gabon. A second exile took him to Mauritania. Though separated from their guide, disciples continued to study his teachings. His patience in those years still teaches us to place our trust in Allah. The Cheikh spent his last years in Diourbel, where he returned to Allah in 1927.|En 1895, les autorités coloniales françaises déportèrent Serigne Touba au Gabon. Un second exil le conduisit en Mauritanie. Loin de leur guide, les disciples restèrent fidèles à son enseignement. Sa patience nous apprend encore à nous en remettre à Allah. Le Cheikh passa ses dernières années à Diourbel, où il fut rappelé à Allah en 1927.|Ci 1895 la nguuru Farãas bi yóbbu Seriñ Tuubaa Gaboŋ. Gannaaw gi ñu yóbbu ko Gànnaar. Doonte taalibe yi sore woon nañu Seriñ bi, dañoo sax ci njàngaleem. Muñam ci nattu yooyu mooy jàngal nu dénkoo ci Yàlla. Ci Njaaréem la mujje dëkk, ba mu dellu ca Boroomam ci 1927.'],
['Khassida','Praising the Messenger of Allah ﷺ|À la louange du Messager d’Allah ﷺ|Màggal Yónentu Yàlla bi ﷺ','Among the Khassidas that Serigne Touba composed in Arabic are poems in praise of our beloved Prophet Muhammad ﷺ. When a kourel, a circle of reciters, gathers to recite them, we join our voices in that praise. May Allah grant us the love of His Messenger ﷺ and the grace to follow his Sunnah.|Parmi les khassaïdes que Serigne Touba composa en arabe, beaucoup célèbrent notre bien-aimé Prophète Mouhammad ﷺ. Dans un kourel, cercle de récitation, nous unissons nos voix pour chanter ses louanges. Qu’Allah nous accorde l’amour de Son Messager ﷺ et la grâce de suivre sa Sunna.|Ci xasaayid yi Seriñ Tuubaa bind ci làkku araab, yu bare ci ñu ngi màggal sunu Yónent Muhammad ﷺ. Bu kureel gi dajee, danuy ànd di leen jàng. Yal na nu Yàlla may nu bëgg Yónentam ﷺ te topp Sunnam.']]],
['khalifs','The Khalifs of Touba|Les khalifes de Touba|Xaliifay Tuubaa','Hizbut Tarqiyyah,EnQuête,Touba Tawfeex,APS',14,[
['1927 – 1945','Serigne Mouhamadou Moustapha Mbacké','In 1927, after the return of Serigne Touba to Allah, his eldest son received the trust of guiding the disciples. Serigne Mouhamadou Moustapha Mbacké, may Allah be pleased with him, sought the counsel of his brothers, sisters and the elders. Together they called upon the faithful to build the Grand Mosque of Touba.|En 1927, après le rappel à Allah de Serigne Touba, la charge de guider les disciples revint à son fils aîné. Serigne Mouhamadou Moustapha Mbacké, qu’Allah l’agrée, consulta ses frères, ses sœurs et les anciens. Ensemble, ils appelèrent les fidèles à édifier la Grande Mosquée de Touba.|Bi Seriñ Tuubaa delloo ca Boroomam ci 1927, doomam ju mag ji, Seriñ Muhamadu Mustafaa Mbacke, moo yor xalifa bi. Yal na ko Yàlla gërëm. Dafa diisoo ak ay doomi baayam, góor ñi ak jigéen ñi, ak taalibe yu mag yi, ñu woo mbooloo mi ci tabax Jàkka ju Mag ji.'],
['1945 – 1968','Serigne Fallou Mbacké','In many homes disciples already marked 18 Safar in gratitude to Allah. In the late 1940s Serigne Fallou Mbacké, may Allah be pleased with him, called them to gather in Touba for the Magal. Each year, when a family opens its door to pilgrims, we see the fruit of that invitation.|Dans bien des foyers, les disciples rendaient déjà grâce à Allah le 18 Safar. À la fin des années 1940, Serigne Fallou Mbacké, qu’Allah l’agrée, les invita à se réunir à Touba pour le Magal. Chaque année, quand une famille ouvre sa porte aux pèlerins, nous voyons le fruit de cet appel.|Taalibe yu bare daan nañu sànt Yàlla ci seeni kër bésub 18 Safar. Ci mujug fukki at yi tàmbali ci 1940, Seriñ Fallu Mbacke woo leen ñu daje ci Tuubaa ngir Màggal gi. Yal na ko Yàlla gërëm. At mu nekk, bu njaboot ubbee buntam di dalal gan yi, danuy gis njariñu woote boobu.'],
['1968 – 1989','Serigne Abdoul Ahad Mbacké','As the rows of worshippers grew in Touba, Serigne Abdoul Ahad Mbacké, may Allah be pleased with him, enlarged the Grand Mosque. In caring for the city and providing for its growing population, he made room for pilgrims alongside those who called Touba home.|À mesure que les rangs des fidèles s’allongeaient, Serigne Abdoul Ahad Mbacké, qu’Allah l’agrée, fit agrandir la Grande Mosquée. Les aménagements qu’il entreprit dans la cité permirent aux habitants de Touba d’accueillir auprès d’eux des pèlerins toujours plus nombreux.|Bi jullit yi gënee bari ci Tuubaa, Seriñ Abdoul Ahad Mbacke yaatal Jàkka ju Mag ji. Yal na ko Yàlla gërëm. Liggéey bi mu def ci dëkk bi moo tax waa Tuubaa gën a mën a dalal ñiy fa ñëw ngir siyaare.'],
['1989 – 1990','Serigne Abdou Khadre Mbacké','For years, worshippers in Touba had stood behind Serigne Abdou Khadre Mbacké, may Allah be pleased with him, as he led them in prayer. When he became the fourth Khalif in 1989, the community already knew him through his recitation and his teaching of the Holy Qur’an.|Des années durant, les fidèles de Touba se rangèrent derrière Serigne Abdou Khadre Mbacké, qu’Allah l’agrée, pour la prière. Lorsqu’il devint le quatrième khalife en 1989, ils connaissaient déjà sa voix par sa récitation et son enseignement du Saint Coran.|Yàgg na lool, jullit yi ci Tuubaa di raŋoo ci ginnaaw Seriñ Abdou Khadre Mbacke, mu jiite leen ci julli. Yal na ko Yàlla gërëm. Bi mu nekkee ñeenteelu xalifa bi ci 1989, xamoon nañu baatam ci njàngam ak njàngaleem Alxuraan.'],
['1990 – 2007','Serigne Saliou Mbacké','At Khelcom disciples worked side by side in the fields under the guidance of Serigne Saliou Mbacké, may Allah be pleased with him. In the daaras he established, children learned to recite the Holy Qur’an. Here in Michigan we remember with gratitude that it was Serigne Saliou who gave our dahira the name Taissirul Hassir.|À Khelcom, les disciples cultivaient ensemble la terre sous la direction de Serigne Saliou Mbacké, qu’Allah l’agrée. Dans les daaras qu’il fonda, les enfants apprenaient à réciter le Saint Coran. Ici au Michigan, nous nous souvenons avec gratitude que Serigne Saliou donna à notre dahira le nom de Taissirul Hassir.|Ca Khelcom, taalibe yi daan nañu ànd di bey ci ndigalu Seriñ Saaliwu Mbacke. Yal na ko Yàlla gërëm. Ci daara yi mu samp, xale yi daan nañu jàng Alxuraan. Fii ci Michigan, danuy sànt Yàlla di fàttaliku ne Seriñ Saaliwu moo tudde sunu daayira Taissirul Hassir.'],
['2007 – 2010','Serigne Mouhamadou Lamine Bara Mbacké','Serigne Mouhamadou Lamine Bara Mbacké, may Allah be pleased with him, was a son and disciple of Serigne Fallou Mbacké. In December 2007 he became the first grandson of Cheikh Ahmadou Bamba to receive the trust of guiding the Mourides as Khalif.|Serigne Mouhamadou Lamine Bara Mbacké, qu’Allah l’agrée, était à la fois le fils et le disciple de Serigne Fallou Mbacké. En décembre 2007, il fut le premier petit-fils de Cheikh Ahmadou Bamba à recevoir la charge de guider les mourides comme khalife.|Seriñ Muhamadu Lamiin Baara Mbacke, yal na ko Yàlla gërëm, doomu Seriñ Fallu Mbacke la, di itam taalibeem. Ci desàmbar 2007 la nekk sëtu Seriñ Tuubaa bu jëkk a yor xalifay murid yi.'],
['2010 – 2018','Serigne Cheikh Sidy Mokhtar Mbacké','We remember Serigne Cheikh Sidy Mokhtar Mbacké, may Allah be pleased with him, whenever we think of two houses of Allah. In Touba he continued the enlargement of the Grand Mosque. In Dakar he oversaw the building of the Massalikoul Jinaan Mosque, which bears the name of a work of Serigne Touba.|Deux maisons d’Allah nous rappellent le dévouement de Serigne Cheikh Sidy Mokhtar Mbacké, qu’Allah l’agrée. À Touba, il poursuivit l’agrandissement de la Grande Mosquée. À Dakar, il veilla à la construction de la mosquée Massalikoul Jinaan, qui porte le nom d’un ouvrage de Serigne Touba.|Ñaari kër Yàlla dañu nuy fàttali liggéeyu Seriñ Séex Sidi Muxtaar Mbacke. Yal na ko Yàlla gërëm. Ci Tuubaa, mu wéyal liggéeyu yaatal Jàkka ju Mag ji. Ci Ndakaaru, mu jiite tabaxum jàkkay Masaalikul Jinaan, mi tudd turu téere bu Seriñ Tuubaa bind.'],
['2018','Serigne Mountakha Bassirou Mbacké','In January 2018 Serigne Mountakha Bassirou Mbacké, son of Serigne Bassirou Mbacké and grandson of Serigne Touba, became the eighth Khalif of the Mourides. In Touba the Cheikh Ahmadoul Khadim educational complex gives the study of the Holy Qur’an a central place in university education.|En janvier 2018, Serigne Mountakha Bassirou Mbacké, fils de Serigne Bassirou Mbacké et petit-fils de Serigne Touba, devint le huitième khalife des mourides. À Touba, le complexe Cheikh Ahmadoul Khadim fait une place centrale à l’étude du Saint Coran dans l’enseignement supérieur.|Ci sãwiye 2018 la Seriñ Mountakha Bassirou Mbacke, doomu Seriñ Basiiru Mbacke di sëtu Seriñ Tuubaa, nekk juróom-ñetteelu xalifay murid yi. Ci Complexe Cheikh Ahmadoul Khadim ci Tuubaa, njàngum Alxuraan am na bérab bu mag ci njàngum universite bi.']]],
['detroit','History of Touba Detroit|Histoire de Touba Detroit|Cosaanu Tuubaa Detroit','FONCAB,Keur Serigne Touba Founé,Touba Michigan,Touba Michigan · 2001',null,[
["2000","A brother at the airport|Un frère à l’aéroport|Mbokk mi dalaloon gan gi","One of our brothers recalls his first day in Michigan. He has forgotten the date of his arrival, but he still remembers the Mouride brother who came to meet him at the airport. Far from his family in Senegal, he had someone to welcome him. In 2000, several small circles of disciples of Cheikh Ahmadou Bamba came together in Detroit. Our fifth Khalif, Serigne Saliou Mbacké, may Allah be pleased with him, gave our dahira the name Taissirul Hassir.|L’un de nos frères a oublié la date de son arrivée au Michigan. Il se souvient pourtant du frère mouride venu l’accueillir à l’aéroport. Si loin de sa famille au Sénégal, quelqu’un l’attendait. En 2000, plusieurs petits groupes de disciples de Cheikh Ahmadou Bamba se réunirent à Detroit. Notre cinquième khalife, Serigne Saliou Mbacké, qu’Allah l’agrée, donna à notre dahira le nom de Taissirul Hassir.|Kenn ci sunuy mbokk fàtte na bés bi mu ñëwee Michigan. Waaye fàttewul mbokkam mi, di murid, mi ko dalaloon ca biir ayroopoor bi. Mu sore njabootam ga Senegaal, fekk ne am na ku koy xaar. Ci 2000 la ay mboolooy taalibey Seriñ Tuubaa booloo ci Detroit. Seriñ Saaliwu Mbacke, juróomeelu xalifay murid yi, moo tudde sunu daayira Taissirul Hassir. Yàlla na ko Yàlla gërëm."],
["2002","An apartment for the dahira|Un appartement pour le dahira|Néegu daayira bi","In 2002 the dahira registered with the State of Michigan. In Southfield, the disciples rented a small apartment in the Lexington complex. There they sat together with copies of the Holy Qur’an in their hands. They recited the Khassidas of Khadimou Rassoul in praise of the Prophet Muhammad ﷺ. When a spiritual guide arrived from Senegal, the brothers prepared a place for him to stay. In their care for their guests, the teachings of Serigne Touba found a home in Michigan.|En 2002, le dahira fut enregistré auprès de l’État du Michigan. À Southfield, les disciples louaient un petit appartement dans la résidence Lexington. Assis côte à côte, chacun tenait entre ses mains un exemplaire du Saint Coran. Ils y chantaient aussi les khassaïdes de Khadimou Rassoul à la louange du Prophète Mouhammad ﷺ. Quand un guide religieux venait du Sénégal, les frères lui préparaient une place où séjourner. Dans cette attention portée à leurs hôtes, ils faisaient vivre au Michigan les enseignements de Serigne Touba.|Ci 2002 la daayira bi bindu ci nguurug Michigan. Ca Southfield, taalibe yi dañoo luwoon ab néeg ca dëkkuwaay bu ñuy wax Lexington. Fa lañu daan toogandoo, ku nekk yor Alxuraanam, ñuy jàng. Fa lañu daan jànge it xasiday Xaadimu Rasuul yiy màggal sunu Sang Muhammad ﷺ. Bu seriñ jógee Senegaal ñëw, ñu waajal ko fu mu dal. Ci teraanga jooju lañu daan jëfe njàngalem Seriñ Tuubaa ci Michigan."],
["2004","Detroit’s first Bamba Day|Le premier Bamba Day à Detroit|Bamba Day bu jëkk bi ci Detroit","In 2004, under the guidance of Serigne Mame Mor Mbacké, Detroit observed its first Bamba Day. For the disciples who had gathered in a small apartment, here was an occasion to share with others their love for Cheikh Ahmadou Bamba, may Allah be pleased with him. His name Khadimou Rassoul, Servant of the Messenger of Allah ﷺ, invites each of us to ask how we might serve.|En 2004, sous la direction de Serigne Mame Mor Mbacké, Detroit célébra son premier Bamba Day. Les disciples qui se retrouvaient dans un petit appartement purent alors partager avec d’autres leur amour pour Cheikh Ahmadou Bamba, qu’Allah l’agrée. Son nom de Khadimou Rassoul, Serviteur du Messager d’Allah ﷺ, invite chacun de nous à se demander quel service il peut rendre.|Ci 2004, ci njitalu Seriñ Maam Moor Mbacke, lañu màggale Bamba Day bu jëkk bi ci Detroit. Taalibe ya daan daje ca néeg sa mën nañoo séddoo ak ñeneen mbëggeel gi ñu am ci Seriñ Tuubaa. Yàlla na ko Yàlla gërëm. Turam Xaadimu Rasuul, kiy liggéeyal Yónentu Yàlla bi ﷺ, dafay woo ku nekk ci nun mu laaj boppam lan la mën a liggéeyal ñeneen."],
["2009","The day the landlord heard the Qur’an|Le jour où le propriétaire entendit le Coran|Bés bi boroom kër gi déggee Alxuraan","In 2009 the dahira moved into a larger apartment offered by the owner of the Lexington complex. One of the brothers remembers how that kindness came about. Concerned neighbors had asked the landlord about the gatherings. He came in during a recitation of the Holy Qur’an and asked the brothers to see him afterward. They went to his office fearing they might lose their meeting place. He offered them a larger apartment, rent free. We give thanks to Allah for the generosity of this neighbor.|En 2009, le dahira s’installa dans un appartement plus grand mis à sa disposition par le propriétaire de la résidence Lexington. L’un de nos frères se souvient des circonstances de ce geste. Alerté par des voisins inquiets, le propriétaire entra pendant la récitation du Saint Coran. Il demanda aux frères de passer à son bureau après la lecture. Ils s’y rendirent dans la crainte de perdre leur lieu de rencontre. Il leur proposa un appartement plus grand, sans loyer. Nous rendons grâce à Allah pour la générosité de ce voisin.|Ci 2009 la daayira bi toxu ci néeg bu gën a yaatu, bu leen boroom Lexington jox. Kenn ci sunuy mbokk nettali na nu mbir mi deme. Ay dëkkandoo yu jaaxle laajoon nañu boroom kër gi li waral ndajey taalibe yi. Mu dugg ci ñoom, fekk ñuy jàng Alxuraan. Mu wax leen ñu ñëw ci biroom bi bu njàng mi jeexee. Ñu dem, ragal ne dinañu ñàkk seen bérabu daje. Mu jox leen néeg bu gën a yaatu te laaju leen peyoor. Nuy sant Yàlla ci yewenutey dëkkandoo boobu."],
["Livernois · 2009","Patience in the search for a home|La patience dans la recherche d’un foyer|Muñ ci wutug kër","As the dahira grew, it took the name Foundation Khadimu Rassul of Michigan (FKRM). In the middle of 2009, the Foundation purchased a building on Livernois. The site could not meet Detroit’s parking requirements for a community center. The Foundation sold it and began looking again. For nearly five more years the families of the dahira kept faith with the hope of a home where they could pray and teach their children together.|En grandissant, le dahira prit le nom de Foundation Khadimu Rassul of Michigan (FKRM). Au milieu de l’année 2009, la Fondation acheta un bâtiment sur Livernois. Faute de places de stationnement suffisantes, la Ville de Detroit ne put en autoriser l’usage comme centre communautaire. La Fondation le revendit et reprit ses recherches. Pendant près de cinq ans encore, les familles gardèrent l’espoir de trouver une maison où prier ensemble et instruire leurs enfants.|Bi daayira bi di màgg lañu ko tudde Foundation Khadimu Rassul of Michigan (FKRM). Ci diggu atum 2009 la fondaasiyoŋ bi jënd kër ci Livernois. Bérabu taxawaayu oto yi doyul woon ci li dëkku Detroit laaj ngir kër gu ñuy daje. Fondaasiyoŋ bi jaayaat na ko, door a wutaat. Lu tollu ci juróomi at, njaboot yi muñ te yaakaar ne dinañu am kër gu ñuy julli ak a jàngale seeni doom."],
["2014 · Schoolcraft Road","A place for prayer and a table for guests|Un lieu pour prier, une table pour les hôtes|Fu ñuy julli ak fu ñuy teral gan","In May 2014, by the grace of Allah, the Foundation purchased a former church on Schoolcraft Road in Detroit. There was room for a mosque and classrooms, a large kitchen and a dining hall. Think of what that meant to the brothers who once made space for a visiting guide in an apartment. At Keur Serigne Touba, a child could sit down to learn the Qur’an while a family prepared a meal for guests.|En mai 2014, par la grâce d’Allah, la Fondation acheta une ancienne église sur Schoolcraft Road à Detroit. On y trouvait de la place pour une mosquée et des salles de classe, une grande cuisine et un réfectoire. Songeons aux frères qui, autrefois, faisaient une place à un guide de passage dans un appartement. À Keur Serigne Touba, un enfant pouvait désormais s’asseoir pour apprendre le Coran pendant qu’une famille préparait le repas des hôtes.|Ci weeru me 2014, ci ndimbalu Yàlla, fondaasiyoŋ bi jënd na kër gu nekkoon éggaliis ci Schoolcraft Road ci Detroit. Am na fa bérabu jàkka, ay néegi njàng, waañ wu yaatu ak bérabu lekk. Nanu fàttaliku mbokk ya daan waajal néeg sa ngir dalal seriñ bu ñëw. Ci Kër Seriñ Tuubaa, xale man na faa toog di jàng Alxuraan, fekk njaboot di toggal gan yi."],
["2015","When the dahiras met in Detroit|Quand les dahiras se sont réunis à Détroit|Bi daayira yi dajee ci Detroit","In 2015 delegates met in Detroit under the guidance of Serigne Mame Mor Mbacké. Their gathering led to the establishment of Fondation Cheikh Ahmadou Bamba (FONCAB). Through the Foundation our dahira shares in the work of Mouride communities across the United States and Canada. We ask Allah to keep us united in serving Him.|En 2015, des délégués se réunirent à Détroit sous la présidence de Serigne Mame Mor Mbacké. Cette rencontre donna naissance à la Fondation Cheikh Ahmadou Bamba (FONCAB). Par la Fondation, notre dahira prend part aux œuvres des communautés mourides des États-Unis et du Canada. Qu’Allah nous garde unis dans Son service.|Ci 2015, Seriñ Maam Moor Mbacke jiite na ndaje mi ñu def ci Detroit. Foofu lañu sos Fondation Cheikh Ahmadou Bamba (FONCAB). Ci FONCAB la sunu daayira di bokk liggéey ak yeneen daayiray murid yi ci Amerig ak Kanada. Yal na nu Yàlla boole ci jaamu Ko."],
["Detroit · Michigan","A prayer for those who came before us|Une prière pour celles et ceux qui nous ont précédés|Ñaanal ñi nu jiitu","Each Friday at two o’clock we stand shoulder to shoulder for Jumu’ah at Keur Serigne Touba. We remember those who kept the dahira together when it met in an apartment, those who are far from Detroit today, and those who have returned to their Lord. O Allah, forgive our departed brothers and sisters. Accept the service of our elders and grant our children the joy of reciting Your Book and welcoming those who come through these doors. Āmīn.|Chaque vendredi à 14 h, nos rangs se forment pour la prière de Jumu’ah à Keur Serigne Touba. Nous pensons à celles et ceux qui ont fait vivre le dahira au temps de l’appartement, à ceux qui sont loin de Detroit aujourd’hui et à ceux qui ont été rappelés à leur Seigneur. Ô Allah, pardonne à nos frères et sœurs disparus. Agrée le service de nos aînés et accorde à nos enfants la joie de réciter Ton Livre et d’accueillir celles et ceux qui franchissent cette porte. Āmīn.|Àjjuma ju nekk ci 14 h, danuy taxawandoo ngir julli àjjuma ci Kër Seriñ Tuubaa. Danuy fàttaliku ñi daan yore daayira bi ba ñu daan daje ca néeg sa, ñi sore Detroit tey ak ñi dellu ca seen Boroom. Yàlla, nanga jéggal sunuy mbokk yi génn àdduna. Nanga nangu liggéeyu sunuy mag te may sunuy doom ñu bég ci jàng sa Téere ak ci dalal ñiy dugg ci kër gii. Aamiin."]]]]
const local=s=>s.split('|')[l]||s.split('|')[0]
const bio=[
['Mbacké · 1853','A household devoted to the Qur’an|Une famille au service du Coran|Njabootu Alxuraan','In the land of Baol, in the town of Mbacké, Allah blessed the household of the scholar Serigne Mor Anta Saly Mbacké and the revered Sokhna Mame Diarra Bousso with a son. He would become known to generations of Muslims as Cheikh Ahmadou Bamba Mbacké, Serigne Touba. May Allah be pleased with him and with his noble parents.','Mouride families remember Sokhna Mame Diarra Bousso with particular tenderness for her devotion to Allah. In the school of his father, the young Cheikh pursued the Islamic sciences and, in time, took on the responsibility of teaching. His early writings show the care he gave to his students. He rendered works of religious instruction in Arabic verse so that those entrusted to him could more readily learn them by heart.','À Mbacké, dans le Baol, Allah accorda au savant Serigne Mor Anta Saly Mbacké et à la vénérée Sokhna Mame Diarra Bousso un fils, Cheikh Ahmadou Bamba Mbacké, Serigne Touba. Qu’Allah soit satisfait de lui et de ses nobles parents. Nos familles gardent avec tendresse le souvenir de la piété de sa mère. Le Cheikh étudia les sciences islamiques à l’école de son père avant d’y enseigner à son tour. Pour aider ses élèves à retenir leurs leçons, il mit en vers arabes des ouvrages d’instruction religieuse.','Ci Mbacke ci Bawol la Yàlla may Seriñ Moor Anta Sali Mbacke ak Soxna Maam Jaara Buso doom ju tudd Seex Ahmadu Bamba Mbacke. Yal na Yàlla gërëm Seriñ Tuubaa ak i way-juram. Ci sunuy kër, danuy fàttaliku ni yaayam fonke woon jaamu Yàlla. Ci daaray baayam la Seriñ Tuubaa jànge xam-xamu diine, ba di fa jàngale moom itam. Ngir taalibe yi gën a mën a mokkal seen njàng, mu def ay téerey diine ay taalif ci làkku araab.'],
['1883','The intention within every act|L’intention au cœur de chaque acte|Yéene ci jëf','After his father’s return to Allah in 1883, disciples gathered around the Cheikh for spiritual guidance. They came to study, to learn the proper conduct of a Muslim and to purify the heart. The Arabic word murīd means one who seeks. For a disciple of the Murīdiyya, the object of that seeking is the pleasure of Allah.','In Masālik al-Jinān, or Pathways of Paradise, the Cheikh counsels the believer to guard the heart against pride and the desire to be seen. His instruction reaches into the ordinary moments of our lives. When we give in charity, what do we hope to receive in return? Would we serve with the same care if no one knew what we had done?','Such reflection is part of the practice of ikhlāṣ, sincerity before Allah. In the Mouride tradition, the study of sacred knowledge, the discipline of worship and the service of others belong together.','Après le rappel à Allah de son père en 1883, des disciples se réunirent auprès du Cheikh pour apprendre leur religion et purifier leur cœur. Le mot arabe murīd désigne celui qui cherche. Le mouride recherche l’agrément d’Allah. Dans Masālik al-Jinān, le Cheikh nous met en garde contre l’orgueil et l’ostentation. Lorsque nous donnons en aumône, qu’attendons-nous en retour ? Servirions-nous avec le même soin si personne ne devait le savoir ? Cette vigilance du cœur relève de l’ikhlāṣ, la sincérité devant Allah.','Bi baayam delloo ca Boroomam ci 1883, ay taalibe daje ci wetu Seriñ Tuubaa ngir jàng seen diine te sellal seen xol. Murid mooy kiy wut. Ngërëmu Yàlla la murid biy wut. Ci Masaalikul Jinaan, Seriñ bi digle nu moytu réy-réylu ak ngistal. Bu nu saraxee, lan lanuy yaakaar ci? Su kenn dul yég li nu def, ndax dinañu koy def ak noonu? Loolu moo nuy fàttali ikhlaas, mooy jëf ngir Yàlla rekk.'],
['1887 · Touba','A prayer for a city and its people|Une prière pour la cité et ses habitants|Ñaanal Tuubaa ak waa dëkk bi','In 1887, Serigne Touba founded the blessed city of Touba. Mouride tradition preserves the memory of his prayer beneath a tree there. Long before the minarets of the Grand Mosque rose above the city, the Cheikh had dedicated this place to the worship of Allah, the teaching of the Qur’an and the service of His Messenger ﷺ.','In the supplication Maṭlab al-Fawzayn, the Cheikh asks Allah to bestow His blessings upon Touba and its people. For those of us who call our community in Detroit Keur Serigne Touba, that prayer carries a responsibility. We honor the name of his city in the way we welcome a guest, teach a child and care for one another.','En 1887, Serigne Touba fonda la cité bénie de Touba. Nos aînés nous rapportent sa prière sous un arbre. Bien avant que les minarets de la Grande Mosquée ne s’élèvent, le Cheikh avait consacré ce lieu à l’adoration d’Allah, à l’enseignement du Coran et au service de Son Messager ﷺ. Dans Maṭlab al-Fawzayn, il implore les bénédictions d’Allah pour la ville et ses habitants. À Détroit, porter le nom de Touba nous engage à accueillir nos hôtes, à instruire nos enfants et à prendre soin les uns des autres.','Ci 1887 la Seriñ Tuubaa samp Tuubaa. Sunuy mag dañu nuy nettali ñaan wi mu ñaan ca suufu garab ga. Bala ñuy tabax Jàkka ju Mag ji, Seriñ bi jébbaloon na bérab bi jaamu Yàlla, jàngale Alxuraan ak liggéeyal Yónent bi ﷺ. Ci Maṭlab al-Fawzayn la ñaanal Tuubaa ak waa dëkk bi. Fii ci Detroit, gannaaw Kër Seriñ Tuubaa lanu tudde sunu kër, nanu teral gan yi, yar sunuy doom te dimbalante.'],
['1895 · Saint-Louis','Steadfast in prayer|La constance dans la prière|Sax ci julli','As the number of disciples grew, the French colonial authorities regarded the Cheikh’s influence with suspicion. In September 1895, the colonial council at Saint-Louis ordered his deportation to Gabon.','The faithful remember the two rakʿahs, or units of prayer, that Serigne Touba is said to have offered in Saint-Louis. Each September 5, Muslims gather in the city to commemorate that act of worship. As the colonial authorities decided where he might live, the Cheikh turned in prayer to Allah.','Le nombre des disciples grandissait et les autorités coloniales françaises se méfiaient de l’influence du Cheikh. En septembre 1895, le conseil colonial réuni à Saint-Louis décida de le déporter au Gabon. De cette journée, la mémoire mouride retient les deux rakʿahs, les deux unités de prière que Serigne Touba aurait accomplies à Saint-Louis. Chaque 5 septembre, les fidèles s’y réunissent pour commémorer cette prière. Au moment où les autorités décidaient de son sort, le Cheikh se tourna vers Allah.','Bi taalibe yi gënee bari, nguuru Farãas bi tàmbali tiit ci dooley Seriñ bi. Ci sàttumbar 1895, ñu dogal ci Ndar ne dinañu yóbbu Seriñ Tuubaa Gaboŋ. Ci li nu sunuy mag nettali, ñaari ràkkaa la Seriñ bi julli ca Ndar. At mu nekk, bésub 5 sàttumbar, murid yi dañuy daje foofa di fàttaliku julli googu ak ni Seriñ bi dénkoowoo ci Yàlla.'],
['18 Safar · 1895 – 1902','The gratitude at the heart of the Grand Magal|La gratitude au cœur du Grand Magal|Sant Yàlla ci Màggal gi','Every year on the 18th of Safar, families travel to Touba in thanksgiving. The day they commemorate is the departure of Serigne Touba into exile. More than seven years would pass before his return from Gabon.','How did the beginning of such a painful separation become a day of gratitude? The answer is found in the spiritual meaning that Khadimou Rassoul himself gave to the ordeal. As his disciples relate, he recognized in those years a blessing from Allah and an opportunity to deepen his service to the beloved Prophet Muhammad ﷺ. He invited the faithful to join him in thanking Allah.','That invitation is renewed each time a family opens its home to pilgrims, prepares a meal for a stranger or gathers to recite the Khassidas. The Magal gives each of us a share in an act of thanksgiving that began with the Cheikh himself.','Chaque 18 Safar, les familles se rendent à Touba pour rendre grâce à Allah. Elles commémorent le départ en exil de Serigne Touba. Plus de sept ans devaient s’écouler avant son retour du Gabon. Pourquoi tant de gratitude au souvenir d’une séparation si douloureuse ? Selon la tradition mouride, Khadimou Rassoul vit dans cette épreuve une grâce d’Allah et une occasion d’approfondir son service auprès du Prophète Mouhammad ﷺ. Il invita les fidèles à s’associer à sa gratitude. Chaque famille qui accueille un pèlerin, prépare un repas ou récite les khassaïdes répond encore à cet appel.','Bésub 18 Safar, njaboot yi dañuy daje ci Tuubaa ngir sànt Yàlla. Bés ba Seriñ Tuubaa demoon gàddaay lañuy màggal. Lu ëpp juróom-ñaari at la def ca Gaboŋ bala muy dellusi. Lu tax nuy sànt Yàlla ci bésub nattu boobu? Ci li nu sunuy mag jàngal, Xaadimu Rasuul gis na ci gàddaay gi yiwu Yàlla ak yoonu gën a liggéeyal Yónent Muhammad ﷺ. Moo nu woo nu ànd ak moom di sànt Yàlla. Bu nu teralee gan, séddoo ñam walla jàng xasaayid, danuy wuyuji ci woote boobu.'],
['1902 – 1912','Patience through the years of separation|La patience dans l’épreuve|Muñ ak dénkoowoo ci Yàlla','Serigne Touba returned to Senegal in 1902. In 1903 the colonial administration again separated him from his disciples, sending him to Mauritania. There he spent several years in the company of the scholar Cheikh Sidia Baba. In 1907 the authorities placed him under surveillance at Thiéyène in Jolof.','In January 1912, the Cheikh was permitted to settle in Diourbel. Nearly seventeen years had passed since the decision at Saint-Louis. In recounting these years, Mouride families teach their children about ṣabr, patient steadfastness, and tawakkul, reliance upon Allah.','En 1902, Serigne Touba revint au Sénégal. Dès 1903, les autorités coloniales le séparèrent à nouveau de ses disciples en l’envoyant en Mauritanie, où il passa plusieurs années auprès du savant Cheikh Sidia Baba. En 1907, elles le placèrent en résidence surveillée à Thiéyène dans le Djolof. En janvier 1912, près de dix-sept ans après la décision de Saint-Louis, le Cheikh put s’établir à Diourbel. En racontant ces années à leurs enfants, les familles mourides leur enseignent le ṣabr, la patience dans l’épreuve, et le tawakkul, la confiance en Allah.','Seriñ Tuubaa dellusi na Senegaal ci 1902. Ci 1903 nguuru Farãas bi yóbbu ko Gànnaar, fu mu def ay at ci wetu Séex Sidiya Baaba. Ci 1907 ñu tëj ko Ceyeen ci Jolof, di ko saytu. Ci sãwiye 1912 la ñëw Njaaréem, lu tollu ci fukki at ak juróom-ñaar gannaaw àtte ba ca Ndar. Bu nuy nettali sunuy doom jaar-jaaru Seriñ bi, danu leen di jàngal muñ ci nattu ak dénkoo ci Yàlla.'],
['1918 · Diourbel','The foundation of a house of worship|La première pierre d’une mosquée|Doju jëkk ci jàkkay Njaaréem','Many of us grew up with the familiar portrait of Serigne Touba dressed in white. Photographs from 1918 preserve another precious moment. They show the Cheikh among the faithful gathered to lay the foundation stone of the mosque in Diourbel.','In 2023, following work to establish the authenticity of the photographs, a group of Mouride disciples presented them to the Senegalese ambassador in Paris. More than a century separates us from that gathering. Through these images we can see the community assembled around its spiritual guide to establish a place of prayer.','Beaucoup de familles connaissent le portrait de Serigne Touba vêtu de blanc. D’autres photographies préservent un instant précieux de 1918. Le Cheikh y apparaît entouré des fidèles lors de la pose de la première pierre de la mosquée de Diourbel. En 2023, après un travail d’authentification, des disciples mourides remirent ces images à l’ambassadeur du Sénégal à Paris. Plus d’un siècle après cette assemblée, nous pouvons contempler la communauté réunie autour de son guide pour fonder un lieu de prière.','Ñu bare ci nun xam nañu nataalu Seriñ Tuubaa bi mu sol yére yu weex. Am na it ay nataal yu ñu def ci 1918, bi ñuy teg doj wu jëkk wi ci jàkkay Njaaréem. Ci 2023, gannaaw bi ñu seetee ba xam ne nataal yi dëgg lañu, ay taalibe jébbal leen ambasadeeru Senegaal ci Pari. Lu ëpp téeméeri at gannaaw ndaje moomu, mën nanu gis mbooloo mi daje ci wetu Seriñ Tuubaa ngir tabax kër Yàlla gi.'],
['1927 · Touba','His return to Allah and the trust we inherit|Son rappel à Allah et notre responsabilité|Dellug Seriñ Tuubaa ci Yàlla','In July 1927, Cheikh Ahmadou Bamba Mbacké returned to Allah in Diourbel. He was laid to rest in Touba. His eldest son, Serigne Mouhamadou Moustapha Mbacké, assumed the responsibility of the Khalifate. Under his guidance, the disciples united to carry forward the Cheikh’s wish for the Grand Mosque of Touba.','Here in Detroit, when the voices of a kourel rise together in a Khassida, we recite words of praise that Khadimou Rassoul devoted to our beloved Prophet Muhammad ﷺ. We pray that what we recite with our tongues may also be reflected in our conduct.','May Allah be pleased with Serigne Touba, grant us sincerity in our worship and accept our service to one another. May the peace and blessings of Allah be upon our master Muhammad, his family and his companions. Āmīn.','En juillet 1927, Cheikh Ahmadou Bamba Mbacké fut rappelé à Allah à Diourbel. Il repose à Touba. Son fils aîné, Serigne Mouhamadou Moustapha Mbacké, lui succéda. Sous sa conduite, les disciples s’unirent pour édifier la Grande Mosquée tant souhaitée par le Cheikh. Ici à Détroit, nos kourels récitent les louanges de notre bien-aimé Prophète Mouhammad ﷺ composées par Khadimou Rassoul. Que nos actes témoignent de ce que nos langues récitent. Qu’Allah agrée Serigne Touba et accepte nos œuvres. Que Sa paix et Ses bénédictions soient sur notre maître Mouhammad, sa famille et ses compagnons. Āmīn.','Ci sulet 1927 la Seex Ahmadu Bamba Mbacke dellu ca Boroomam ca Njaaréem. Ci Tuubaa lañu ko suul. Doomam ju mag ji, Seriñ Muhamadu Mustafaa Mbacke, moo ko wuutu. Ci ndigalam la taalibe yi boole doole ngir tabax Jàkka ju Mag ji. Fii ci Detroit, kureel yi dañuy jàng xasaayidi Xaadimu Rasuul yi di màggal sunu Yónent Muhammad ﷺ. Yal na nu Yàlla may nu jëfe li nuy jàng. Yal na Yàlla gërëm Seriñ Tuubaa te nangu sunuy jëf. Yal na Yàlla dolli julli ak jàmm ci sunu Sang Muhammad, waa këram ak i sahaabaam. Aamiin.']]
const portraitsFrom=["https://magal-touba.org/2024/01/03/cheikh-mouhammadou-moustapha-mbacke/","https://magal-touba.org/2024/01/03/el-hadji-fadilou-mbacke/","https://magal-touba.org/2024/01/03/serigne-abdoul-ahad-mbacke/","https://magal-touba.org/2024/01/03/serigne-abdou-khadr-mbacke/","https://magal-touba.org/2024/01/03/serigne-saliou-mbacke/","https://magal-touba.org/2024/01/03/serigne-mouhamadou-lamine-bara-mbacke/","https://magal-touba.org/2024/01/03/serigne-sidy-mokhtar-mbacke/","https://magal-touba.org/2024/01/03/serigne-mountakha-bassirou-mbacke/"]
const archivePages=["-cheikh-mouhammadou-moustapha-mbacke-1927-1945-.html","-el-hadji-fadilou-mbacke-1945-1968-.html","-serigne-abdoul-ahad-mbacke-1968-1989-.html","-serigne-abdoul-khadre-mbacke-1989-1990-.html","-serigne-saliou-mbacke-.html","-serigne-el-hadj-mouhammadou-lamine-bara-mbacke-2007-2010-.html","-serigne-cheikh-sidy-moukhtar-mbacke-2010-2018-.html","-serigne-mountakha-mbacke-.html"]
const more=[
['Under his guidance, disciples laid a railway from Diourbel to Touba. The same line that carried stone for the Mosque would bring pilgrims to the city. On March 4, 1932, the Khalif laid the first stone. When he returned to Allah in 1945, eighteen years still lay between that generation of builders and the first Jumu’ah in the completed Mosque.','Sous sa conduite, les disciples relièrent Diourbel à Touba par le rail. La voie qui acheminait les matériaux de la Mosquée allait aussi conduire les pèlerins à Touba. Le khalife posa la première pierre le 4 mars 1932. À son rappel à Allah en 1945, dix-huit ans séparaient encore les bâtisseurs de la première prière du vendredi dans la Mosquée achevée.','Ci ndigalam la taalibe yi teg raayu saxaar bi dale ko Njaaréem ba Tuubaa. Saxaar gi daan na yóbbu jumtukaayi tabax yi ak ñiy siyaare. Ci 4 màrs 1932 la Seriñ Mustafaa teg doj wu jëkk wi. Bi mu delloo ca Boroomam ci 1945, fukki at ak juróom-ñett a desoon bala ñuy julli àjjuma ju jëkk ji ci jàkka ji.'],
['In 1949 the Khalif gathered the family and disciples of Serigne Touba to resume the work his elder brother had begun. On Friday, June 7, 1963, Serigne Fallou stood before the faithful and led the first Jumu’ah in the Grand Mosque. May Allah reward every hand that helped build His house.','En 1949, le khalife réunit la famille et les disciples de Serigne Touba pour reprendre le chantier de son frère aîné. Le vendredi 7 juin 1963, Serigne Fallou dirigea la première prière du vendredi dans la Grande Mosquée. Qu’Allah récompense toutes les mains qui ont contribué à bâtir Sa maison.','Ci 1949 mu dajale njabootu Seriñ Tuubaa ak taalibe yi ngir ñu wéyal liggéey bi magam tàmbali woon. Bésub 7 suwe 1963, Seriñ Fallu moo jiite julli àjjuma ju jëkk ji ci Jàkka ju Mag ji. Yal na Yàlla fay ñépp ñi bokkoon ci tabax këram.'],
['Baye Lahad, as we know him with affection, worked the land himself at Touba Bélel. He also tended to the books Serigne Touba had gathered. In 1977, with the opening of the Cheikhoul Khadim Library, Daaray Kaamil, students gained a place in Touba to sit with these works and seek knowledge for the sake of Allah.','Baye Lahad, comme nous l’appelons avec affection, cultivait lui-même la terre à Touba Bélel. Il prit aussi soin des livres réunis par Serigne Touba. En 1977, la bibliothèque Cheikhoul Khadim, Daaray Kaamil, offrit aux étudiants un lieu où consulter ces ouvrages et rechercher le savoir pour l’amour d’Allah.','Baay Laat, ni nu koy wooye, daan na bey ci boppam ca Tuubaa Belel. Toppatoo na it téere yi Seriñ Tuubaa dajale woon. Ci 1977, bi mu ubbee Daaray Kaamil, ndongo yi am bérab bu ñuy jànge téere yooyu di wut xam-xam ngir Yàlla.'],
['His Khalifate lasted less than a year. His years as imam included a service dear to grieving families. He stood with them to lead the funeral prayer and ask Allah to forgive their loved ones. On May 18, 1990, he too returned to Allah. May Allah envelop him in His mercy.','Son khalifat dura moins d’un an. De ses longues années d’imamat, les familles gardent aussi le souvenir des prières mortuaires qu’il dirigeait à leurs côtés, implorant pour leurs proches le pardon d’Allah. Le 18 mai 1990, il fut à son tour rappelé à Allah. Qu’Allah le couvre de Sa miséricorde.','Xalifaam matul woon at. Ci at yi mu nekkoon imaam, daan na taxaw ak njaboot yi, jiite jullig néew, ñaanal ñi faatu Yàlla baal leen. Ci 18 me 1990 la dellu ca Boroomam. Yal na ko Yàlla yërëm.'],
['In Touba the Khalif oversaw the renovation of the Grand Mosque. He was the last of the five sons of Serigne Touba to guide the Mouride community as Khalif. When he returned to Allah in December 2007, eighty years after his father, that trust passed for the first time to a grandson of the Cheikh.','À Touba, le khalife veilla à la rénovation de la Grande Mosquée. Il fut le dernier des cinq fils de Serigne Touba à exercer le khalifat. À son rappel à Allah en décembre 2007, quatre-vingts ans après celui de son père, cette charge revint pour la première fois à un petit-fils du Cheikh.','Ci Tuubaa, Seriñ Saaliwu moo jiite liggéeyu yeesalaat Jàkka ju Mag ji. Moo mujj a yor xalifa bi ci juróomi doomi Seriñ Tuubaa yi ko yor. Bi mu delloo ca Boroomam ci desàmbar 2007, juróom-ñett-fukki at gannaaw baayam, la xalifa bi jàll ci sët yi.'],
['Long before his Khalifate, El Hadji Bara served his father in the tasks entrusted to him. At Khelcom he brought the family of Serigne Fallou and the disciples together to clear the ground, tend the crops and gather the harvest in the service of Serigne Saliou. May Allah give us that readiness to serve.','Bien avant son khalifat, El Hadji Bara se dévouait aux missions que lui confiait son père. À Khelcom, il réunissait la famille de Serigne Fallou et les disciples pour défricher, cultiver et récolter au service de Serigne Saliou. Qu’Allah nous accorde cette même disponibilité pour servir.','Laata muy yor xalifa bi, Seriñ Baara daan na liggéeyal baayam ci li mu ko dénk. Ca Khelcom, daan na dajale njabootu Seriñ Fallu ak taalibe yi, ñu ruuj, bey te góob ci tooli Seriñ Saaliwu. Yal na nu Yàlla may nu fonk liggéey boobu.'],
['Also known as Serigne Cheikh Maty Lèye, he had guided the family of his father, Serigne Bara, a son of Serigne Touba, before becoming Khalif in 2010. He returned to Allah in January 2018. When the faithful gathered for the opening of the Dakar Mosque in 2019, they entered a place of prayer he had helped prepare for them.','Également connu sous le nom de Serigne Cheikh Maty Lèye, il avait guidé la famille de son père, Serigne Bara, fils de Serigne Touba, avant de devenir khalife en 2010. Il fut rappelé à Allah en janvier 2018. En 2019, lors de l’inauguration de la mosquée de Dakar, les fidèles entrèrent dans la maison de prière qu’il avait contribué à leur préparer.','Seriñ Séex Mati Leye lañu ko di wooye itam. Mu jiite woon na njabootu baayam Seriñ Baara, doomu Seriñ Tuubaa, laata muy yor xalifa bi ci 2010. Ci sãwiye 2018 la dellu ca Boroomam. Ci 2019 lañu ubbi jàkkay Ndakaaru ji mu bokkoon ci ñi ko tabaxal jullit yi.'],
['A child who once sat before a teacher to learn the first verses of the Qur’an can now pursue higher studies in the same blessed city. May Allah preserve our Khalif, strengthen him in his service and grant us knowledge that bears fruit in our conduct. Āmīn.','L’enfant qui apprit ses premiers versets du Coran auprès de son maître peut désormais poursuivre ses études supérieures dans la même cité bénie. Qu’Allah préserve notre khalife, le soutienne dans sa mission et nous accorde un savoir qui porte ses fruits dans nos actes. Āmīn.','Xale bi toogoon ci kanamu sëriñam di jàng aayaam yu jëkk yi mën na tey wéyal njàngam ba ci universite, ci Tuubaa. Yal na Yàlla sàmm sunu xalifa, dimbali ko ci liggéeyam te may nu xam-xam bu nu mën a jëfe. Aamiin.']]
Object.assign(sources,{'UCAD · Moustapha Samb':'https://editions.ucad.sn/storage/ouvrages/pdf/ouvrage_pdf_296775.pdf#page=40','Masālik al-Jinān':'https://www.hub-foundation.org/assets/downloads/Pathways-of-Paradise.pdf','Grand Magal':'https://magal-touba.org/2026/01/02/origines-et-sens-dun-pelerinage/','Saint-Louis · APS':'https://aps.sn/saint-louis-la-priere-des-deux-rakkas-perpetuee-par-la-communaute-mouride/','1918 · Ambassade du Sénégal':'https://www.ambasenparis.gouv.sn/2023/04/11/ceremonie-de-restitution-officielle-des-photos-de-cheikh-ahmadou-bamba-mbacke/','Le rail':'https://www.igfm.sn/Chiffres-dates-couts-l-histoire-de-la-construction-du-rail-de-a-a-z','L’Essentiel':'https://www.lessentiel.sn/Magal-de-Touba-Sur-les-traces-des-huit-Khalifes-de-Serigne-Touba_a14738.html','Serigne Bara':'https://www.mourides.com/IMG/article_PDF/article_a2.pdf'})
const drop=q('#community'),dropList=q('#communityList')
function openList(on){dropList.hidden=!on;drop.setAttribute('aria-expanded',on)}
drop.onclick=e=>{e.stopPropagation();openList(dropList.hidden)}
document.addEventListener('click',e=>{openList(false);if(!e.target.closest('header'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!dropList.hidden){openList(false);drop.focus()}else toggle(false)}})
const picture=i=>["media/38.webp","media/39.webp","media/40.webp","media/41.webp","media/42.webp","media/43.webp","media/44.webp","media/45.webp"][i]
function richHistory(id,links){
const reading=q('.reading'),head=q('.chapter')
const invocationsByHistory={"khalifs":"All praise belongs to Allah. May His peace and blessings be upon our beloved Prophet Muhammad ﷺ. Since the return of Serigne Touba to Allah in 1927, five of his sons and three of his grandsons have guided the Mourides. In the prayers each Khalif leads, the knowledge he imparts and the service to which he calls us, we recognize the sacred trust he bears.|Louange à Allah. Que Sa paix et Ses bénédictions soient sur notre bien-aimé Prophète Mouhammad ﷺ. Depuis le rappel à Allah de Serigne Touba en 1927, cinq de ses fils et trois de ses petits-fils ont guidé les mourides. Dans la prière que dirige le khalife, dans le savoir qu’il transmet et dans le service auquel il nous appelle, nous reconnaissons la charge qui lui est confiée.|Cant yépp ñeel na Yàlla. Yal na Yàlla dolli julli ak jàmm ci sunu Sang Muhammad ﷺ. Gannaaw bi Seriñ Tuubaa delloo ca Boroomam ci 1927, juróomi doomam ak ñetti sëtam ñoo yor xalifay murid yi. Ci julli gi xalifa bi jiite, ci xam-xam bi mu jàngale ak ci liggéey bi mu nu woo lanuy gis li ñu ko dénk.","detroit":"In the name of Allah, the Most Compassionate, the Most Merciful. We give thanks to Allah for bringing us together in Detroit. May His peace and blessings be upon our beloved Prophet Muhammad ﷺ. May Allah be pleased with our guide Cheikh Ahmadou Bamba Mbacké and bless the families who have made a home here for his disciples.|Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux. Nous rendons grâce à Allah de nous avoir réunis à Détroit. Que Sa paix et Ses bénédictions soient sur notre bien-aimé Prophète Mouhammad ﷺ. Qu’Allah agrée notre guide Cheikh Ahmadou Bamba Mbacké et bénisse les familles qui ont fait de ce lieu un foyer pour ses disciples.|Ci turu Yàlla, Yërmaakoon bi, Yërmaakant bi. Danuy sànt Yàlla mi nu boole fii ci Detroit. Yal na Yàlla dolli julli ak jàmm ci sunu Sang Muhammad ﷺ. Yal na Yàlla gërëm sunu kilifa Seex Ahmadu Bamba Mbacke, barkeel njaboot yi sampal taalibe yi kër fii."}
if(invocationsByHistory[id]){const invocation=document.createElement('p');invocation.className='opening';invocation.textContent=local(invocationsByHistory[id]);reading.prepend(invocation)}
if(id==='detroit')reading.querySelector('aside').insertAdjacentHTML('beforebegin','<a class="btn" href="#localStories">'+t('Detroit community archive','Archives de Detroit','Cosaanu Detroit')+'</a>');if(id==='bamba'){
head.classList.add('author')
head.innerHTML='<div><div class="basmala" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>'+head.innerHTML+'<div class="honor">'+t('Khadimou Rassoul · Servant of the Messenger of Allah ﷺ','Khadimou Rassoul · Serviteur du Messager d’Allah ﷺ','Xaadimu Rasuul · Jawriñu Yónentu Yàlla bi ﷺ')+'</div><p>'+t('May Allah be pleased with Serigne Touba and grant us sincerity in following his teachings.','Qu’Allah soit satisfait de Serigne Touba et nous accorde la sincérité dans la pratique de ses enseignements.','Yàlla na Yàlla gërëm Seriñ Tuubaa te may nu nu topp njàngaleem ak xol bu sell.')+'</p><button class="btn gold" onclick="document.querySelector(\'.reading\').scrollIntoView()">'+t('Read his story','Lire son histoire','Jàng jaar-jaaram')+'</button></div><div class="portrait"><img src="media/46.jpeg" alt="Cheikh Ahmadou Bamba"></div>'
reading.innerHTML='<p class="opening">'+t('In the name of Allah, the Most Compassionate, the Most Merciful. All praise belongs to Allah, Lord of the worlds. May His peace and blessings be upon our beloved Prophet Muhammad ﷺ, his family and his companions.</p><p>Of the many names by which we honor Cheikh Ahmadou Bamba Mbacké, one expresses the devotion at the heart of his life. He called himself Khadimou Rassoul, the Servant of the Messenger of Allah ﷺ. In his teaching of the Qur’an, in the verses he composed in exile and in the spiritual guidance he entrusted to his disciples, we encounter that same devotion.','Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux. Louange à Allah, Seigneur des mondes. Que la paix et les bénédictions d’Allah soient sur notre bien-aimé Prophète Mouhammad ﷺ, sa famille et ses compagnons.</p><p>Le nom de Khadimou Rassoul, Serviteur du Messager d’Allah ﷺ, exprime la dévotion qui inspira toute la vie de Cheikh Ahmadou Bamba Mbacké, de son enseignement du Coran aux khassaïdes composées en exil.','Ci turu Yàlla, Yërmaakoon bi, Yërmaakant bi. Cant yépp ñeel na Yàlla. Yàlla na Yàlla dolli jàmm ak mucc ci sunu Boroom Muhammat ﷺ, ak waa këram ak i sahabaam.</p><p>Seriñ Tuubaa, Séex Ahmadu Bàmba Mbacké, moo tudd Xaadimu Rasuul, di liggéeyal Yónentu Yàlla bi ﷺ.')+'</p><details class="chapters"><summary>'+t('Explore eight chapters','Les huit chapitres','Juróom-ñetti pàcc yi')+'</summary>'+bio.map((b,i)=>'<button onclick="document.getElementById(\'part'+i+'\').scrollIntoView()">'+local(b[1])+'</button>').join('')+'</details>'+bio.map((b,i)=>'<article id="part'+i+'"><div class="label">'+b[0]+'</div><h2>'+local(b[1])+'</h2>'+(i===6?'<figure><img src="media/47.jpeg" alt="Diourbel, 1918"></figure>':'')+(l?[b.at(l-3)]:b.slice(2,-2)).map(p=>'<p>'+p+'</p>').join('')+'</article>').join('')+'<a class="btn" href="#media">'+t('Listen to the Khassidas','Écouter les khassaïdes','Déglu xasaayid')+'</a>'+reading.querySelector('aside').outerHTML+links
}else if(id==='khalifs'){
reading.querySelectorAll('article').forEach((a,i)=>{let label=a.querySelector('h2').textContent;a.insertAdjacentHTML('afterbegin','<div class="portraitCredit"><img class="kphoto" src="'+picture(i)+'" alt="'+label+'"></div>');a.insertAdjacentHTML('beforeend','<p>'+more[i][l]+'</p>')})
}}
stories[1][2]+=',UCAD · Moustapha Samb,Masālik al-Jinān,Grand Magal,Saint-Louis · APS,1918 · Ambassade du Sénégal'
stories[2][2]+=',Le rail,L’Essentiel,Serigne Bara'

function cityPath(){return t('history-of-touba.html','histoire-de-touba.html','cosaanu-tuubaa.html')}
function renderHistory(){
if(currentView()==='#history-touba'){location.replace(cityPath());return}
let page=stories.find(a=>currentView()==='#history-'+a[0]),links='<div class="storyLinks">'+stories.map(a=>'<a href="#history-'+a[0]+'">'+local(a[1])+'</a>').join('')+'</div>'
dropList.innerHTML='<a href="#about">'+t('Community overview','Notre communauté','Sunu daayira')+'</a>'+links;q('#historyLinks').innerHTML=stories.map(([id,name],i)=>'<a href="#history-'+id+'">'+(i===3?'<div class="detroitArt"><svg viewBox="0 0 320 200" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="160" cy="92" r="76"/><circle cx="160" cy="92" r="82"/><path d="M0 170H320M0 178H320M0 159H32V122H53V104H70V84H86V105H103V75H116V62H125V45H135V61H142V115H152V65H170V42H176V28H187V42H192V65H209V119H222V96H236V70H243V55H250V70H257V117H274V133H296V159H320M159 69V155M166 69V155M176 48V155M182 48V155M188 48V155M197 69V155M203 69V155M111 80V155M118 80V155M126 66V155M133 66V155"/></svg></div>':'<img alt="" src="'+[images[0],"media/46.jpeg",picture(7)][i]+'">')+'<strong>'+local(name)+'</strong></a>').join('')
document.querySelectorAll('#communityList a[href="#history-touba"],#historyLinks a[href="#history-touba"]').forEach(a=>a.href=cityPath());document.body.classList.toggle('storyMode',!!page)
document.title=page?local(page[1])+' · Keur Serigne Touba Detroit':'Keur Serigne Touba Detroit | Touba Michigan'
if(!page){q('#stories').replaceChildren();return}
let [id,title,refs,img,parts]=page
q('#stories').innerHTML='<div class="chapter"><a href="#about">'+t('Our community','Notre communauté','Sunu daayira')+'</a><h1 tabindex="-1">'+local(title)+'</h1></div><div class="reading">'+(img===null?'':'<img alt="Touba, Sénégal" src="'+images[img]+'">')+parts.map(([year,name,p])=>'<article><div class="label">'+year+'</div><h2>'+local(name)+'</h2><p>'+local(p)+'</p></article>').join('')+'<aside></aside>'+links+'</div>';richHistory(id,links);q('.reading aside')?.remove()
}
function routeHistory(){renderHistory();if(currentView()==='#events')q('#events details').open=true}
window.addEventListener('hashchange',routeHistory)
q('select').addEventListener('change',renderHistory)
renderHistory()

const tracks=[
['Rabiya Ahmadou','HT · Magal 2009','Rabiya_Ahmadou_HT_Magal_2009'],
['Midadi · Nawaytou','Touba Michigan','Midadi__syn__Nawaytou'],
['Muqaddimat','SMM · HT','Muqaddimat__SMM__HT'],
['Mwahibou 71','HTDK · Gamou 2009','Mwahibou_71_Gamou_09_HTDK'],
['Mwahibou 71','HTDK · Ramadan 2000','Mwahibou_71_HTDK_Ramadan_2000'],
['Mwahibou','SCG','Mwahibou__SCG_'],
['Alainnan','Touba Michigan','Alainnan']]
const sound=q('#sound'),seek=q('#seek'),deck=q('#deck'),baseURL='https://toubamichigan.yourwebsitespace.com/uploads/'
let current=0,started=false
const fmtTime=s=>Number.isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'–:––'
function paint(){if(q("#listenTools"))listView();
const row=tracks[current],playing=!sound.paused
q('#song').textContent=q('#miniName').textContent=row[0]
q('#artist').textContent=row[1]
q('#direct').href=baseURL+row[2]+'.mp3'
document.querySelectorAll('.playSwitch').forEach(b=>{b.textContent=playing?'Ⅱ':'▶';b.setAttribute('aria-label',playing?t('Pause','Pause','Taxaw'):t('Play','Lecture','Déglu'))})
document.querySelectorAll('.songBtn').forEach((el,i)=>{el.setAttribute('aria-current',i===current);el.querySelector('i').textContent=i===current&&playing?'Ⅱ':'▷'})
deck.classList.toggle('playing',playing)
q('#mini').hidden=!started||(!playing&&!sound.currentTime)
}
function progress(){
let pct=sound.duration?100*sound.currentTime/sound.duration:0
seek.value=pct;seek.style.setProperty('--pct',pct+'%')
q('#elapsed').textContent=fmtTime(sound.currentTime);q('#total').textContent=fmtTime(sound.duration)
seek.setAttribute('aria-valuetext',fmtTime(sound.currentTime))
}
function failed(){q('#playError').textContent=t('Stream unavailable. Try the original link below.','Flux indisponible. Essayez le lien ci-dessous.','Jéemal lëkkalekaay bi ci suuf.');paint()}
function togglePlay(){
if(!sound.paused){sound.pause();return}
started=true;q('#player').replaceChildren();q('#playError').textContent=''
if(sound.error)sound.load()
sound.play().catch(e=>{if(e.name!=='AbortError')failed()})
}
function pick(index,autoplay=true){
current=(index+tracks.length)%tracks.length;sound.pause();sound.src=baseURL+tracks[current][2]+'.mp3';paint();progress();if(autoplay)togglePlay()
}
q('#queue').innerHTML=tracks.map(([name,artist],i)=>'<button class="songBtn" onclick="current==='+i+'?togglePlay():pick('+i+')"><i></i><span><b>'+name+'</b><small>'+artist+'</small></span></button>').join('')
sound.onplay=sound.onpause=paint;sound.ontimeupdate=sound.ondurationchange=progress;sound.onerror=()=>{if(started)failed()};sound.onended=()=>{if(sound.loop)return;if(current<tracks.length-1)pick(current+1);else{started=false;paint()}}
seek.oninput=()=>{if(Number.isFinite(sound.duration))sound.currentTime=sound.duration*seek.value/100;progress()}
q('#repeat').onclick=()=>{sound.loop=!sound.loop;q('#repeat').setAttribute('aria-pressed',sound.loop)}
q('#hideMini').onclick=()=>{sound.pause();started=false;paint()}
pick(0,false);q('select').addEventListener('change',paint)
new IntersectionObserver(entries=>document.body.classList.toggle('deckVisible',entries[0].isIntersecting)).observe(q('#deck'))
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');reveal.unobserve(e.target)}}),{rootMargin:'0px 0px 25px'})
document.querySelectorAll('.arches a,#about,#historyLinks,#localStories,#deck,.gallery,#give').forEach(el=>reveal.observe(el))
}

const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
const vista=q('#vista'),pausePic=q('#pausePic'),heroFilm=q('#heroFilm')
heroFilm.muted=true
heroFilm.poster=drone.poster
if(!currentView()&&!reduceMotion.matches&&!navigator.connection?.saveData&&navigator.onLine)heroFilm.src='media/37.mp4';else{heroFilm.autoplay=false;pausePic.addEventListener('click',()=>{if(!heroFilm.getAttribute('src'))heroFilm.src=drone.src},{capture:true,once:true})}
let manuallyPaused=reduceMotion.matches||!heroFilm.hasAttribute('src'),onScreen=false
function filmStatus(){
 const stop=!heroFilm.paused
 pausePic.textContent=stop?'Ⅱ':'▶'
 pausePic.setAttribute('aria-label',stop?t('Pause drone video','Pause vidéo','Taxawal'):t('Play drone video','Lire la vidéo','Seetaan'))
}
function runFilm(){
 if(!onScreen||document.hidden||manuallyPaused)heroFilm.pause()
 else heroFilm.play().catch(filmStatus)
 filmStatus()
}
heroFilm.onplaying=heroFilm.onpause=filmStatus
heroFilm.ontimeupdate=()=>{
 if(heroFilm.currentTime>=20.6)heroFilm.currentTime=0
}
pausePic.onclick=()=>{manuallyPaused=!heroFilm.paused;runFilm()}
reduceMotion.onchange=()=>{manuallyPaused=reduceMotion.matches;runFilm()}
document.addEventListener('visibilitychange',runFilm)
q('select').addEventListener('change',filmStatus)
new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;runFilm()}).observe(vista)

const headerShadow=()=>document.querySelector('header').classList.toggle('lifted',window.scrollY>30)
window.addEventListener('scroll',headerShadow,{passive:true});headerShadow()
const entrance=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){e.target.classList.add('silk');entrance.unobserve(e.target)}}))
document.querySelectorAll('.locals article,.family,#visit>div,#traditions,.track,.gallery button').forEach(el=>entrance.observe(el))

document.querySelectorAll('.arches,#deck,#give,#localStories>h2,#media>h2,#library>h2').forEach(el=>entrance.observe(el))
function observeStories(){
 document.querySelectorAll('.reading article,.reading aside').forEach(el=>entrance.observe(el))
}
observeStories()
new MutationObserver(observeStories).observe(q('#stories'),{childList:true})

let activeDoor=null
document.querySelectorAll('.arches a').forEach(link=>{
 link.insertAdjacentHTML('afterbegin','<span aria-hidden="true" class="welcome"></span><i aria-hidden="true" class="leaf"></i><i aria-hidden="true" class="leaf right"></i>')
 link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return
  event.preventDefault()
  if(activeDoor)return
  const go=()=>location.assign(link.href)
  if(reduceMotion.matches){go();return}
  activeDoor=link
  link.querySelector('.welcome').textContent=link.dataset.destination==='visit'?t('Welcome','Bienvenue','Dalal ak jàmm'):t('Our community','Notre communauté','Sunu daayira')
  link.classList.add('opening')
  setTimeout(()=>{go();setTimeout(()=>{link.classList.remove('opening');activeDoor=null},650)},860)
 })
})

const contactLinks=document.createElement('div')
contactLinks.className='flyContact'
function addContacts(){
 q('#flyCopy .shareNotice')?.remove()
 const map=q('#visit a[href*="maps"]')
 contactLinks.innerHTML='<a href="tel:+18104796189">'+t('Call the Dahira','Appeler la fondation','Wooteel')+'</a><a href="'+map.href+'" target="_blank" rel="noopener">'+t('Directions to the center','Itinéraire vers le centre','Yoonu kër gi')+' ↗</a>'
 if(q('#poster .realPoster')) contactLinks.innerHTML='<a href="tel:+17342624972">(734) 262-4972</a><a href="tel:+13137782406">(313) 778-2406</a>'
 q('#flyCopy').append(contactLinks)
const shareButton=document.createElement('button')
shareButton.className='shareNotice'
shareButton.textContent=t('Share invitation','Partager','Séddale')+' ↗'
shareButton.onclick=async()=>{
 const text=[q('#flyCopy h2').textContent,q('#flyCopy p').innerText,q('#poster .realPoster')?reelUrl(flyers[0]):'Keur Serigne Touba Detroit · '+emailD].join('\n')
 if(navigator.share){try{await navigator.share({title:'Keur Serigne Touba Detroit',text});return}catch(e){if(e.name==='AbortError')return}}
 show('<p style="white-space:pre-line">'+text+'</p><a class="btn" href="https://wa.me/?text='+encodeURIComponent(text)+'" target="_blank" rel="noopener">WhatsApp ↗</a> <a class="btn" href="mailto:?subject=Keur%20Serigne%20Touba&body='+encodeURIComponent(text)+'">Email ↗</a>')
}
q('#flyCopy').append(shareButton)

}
addContacts()

const emailD='FKRM2021@outlook.com',mailD=(subject,body='')=>'mailto:'+emailD+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
const langD=q('header select')
function tri(a,b,c){return t(a,b,c)}
function entryPrayer(){
 const isDay=new Date(),schedule=scheduleFor(today()),sun=isDay>=schedule.sunrise&&isDay<schedule.maghrib
 const label=q('#countdown').firstChild.textContent.trim()
 q('#atAGlance').innerHTML='<span aria-hidden="true">'+(sun?'☀':'☾')+'</span> '+label+' <small>'+(label.includes('Jumu’ah')?t('Detroit · every Friday','Detroit · chaque vendredi','Detroit · àjjuma ju nekk'):city+' · '+t('estimate','estimation','xayma'))+'</small> ↘'
 const active=prayerKeys.findLastIndex(k=>schedule[k]<=isDay)
 document.querySelectorAll('#times>div').forEach((el,i)=>{
 el.classList.toggle('currentTime',i===active&&i!==1)
 if(i===active&&i!==1)el.insertAdjacentHTML('beforeend','<small>'+t('Latest prayer','Dernière prière','Julli bi')+'</small>')
 })
 q('#friday').innerHTML='<b>'+t('Jumu’ah · Fridays at 2:00 PM','Jumu’ah · Vendredi à 14 h','Julli àjjuma · 14:00')+'</b><span>Detroit, MI</span><a href="'+mailD('Detroit · Iqamah')+'">'+t('Ask about Iqamah','Horaires des Iqama','Laaj Iqaama')+' ↗</a>'
}
q('.hero .actions').insertAdjacentHTML('afterend','<a href="#prayers" id="atAGlance"></a>')
q('#prayers').insertAdjacentHTML('beforeend','<div id="friday"></div>')
entryPrayer()
function storyIndex(){
 const reading=q('.reading')
 if(!reading||reading.querySelector('.chapterIndex'))return
 const articles=[...reading.querySelectorAll('article')]
 if(!articles.length)return
 const ix=document.createElement('div')
 ix.className='chapterIndex'
 ix.innerHTML='<div class="inkTools"><b>'+t('Explore the chapters','Parcourir les chapitres','Xool pàcc yi')+'</b><button aria-label="Smaller text">A−</button><button aria-label="Larger text">A+</button></div><div class="chapterRail"></div>'
 articles.forEach((el,i)=>{
 const b=document.createElement('button'),portrait=el.querySelector('img.kphoto')
 if(portrait){const p=portrait.cloneNode();p.alt='';p.className='';b.append(p)}
 const year=document.createElement('small');year.textContent=el.querySelector('.label')?.textContent||String(i+1)
 b.append(year,document.createTextNode(el.querySelector('h2').textContent))
 b.onclick=()=>{el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}
 ix.lastChild.append(b)
 if(i<articles.length-1){
 const next=document.createElement('button')
 next.className='nextChapter';next.textContent=articles[i+1].querySelector('h2').textContent+' →'
 next.onclick=()=>ix.lastChild.children[i+1].click();el.append(next)
 }
 })
 let scale=1.32
 ix.querySelectorAll('.inkTools button').forEach((b,i)=>b.onclick=()=>{scale=Math.max(1.05,Math.min(2,scale+(i?.12:-.12)));reading.style.setProperty('--reader',scale+'rem')})
 articles[0].before(ix)
}
new MutationObserver(storyIndex).observe(q('#stories'),{childList:true})
storyIndex()
const prefKey='kst-list-v1'
let savedList=[]
try {savedList=JSON.parse(localStorage.getItem(prefKey)||'[]').filter(i=>Number.isInteger(i)&&tracks[i])}catch{}
let listOnly=false
q('#queue').before(Object.assign(document.createElement('div'),{id:'listenTools'}))
function listView(){
 const tools=q('#listenTools')
 if(!savedList.length)listOnly=false
 tools.innerHTML='<button aria-pressed="'+listOnly+'">♥ '+t('My playlist','Ma liste','Sama lim')+' · '+savedList.length+'</button><button aria-pressed="'+savedList.includes(current)+'">'+(savedList.includes(current)?t('− Remove','− Retirer','− Dindi'):t('+ Save track','+ Ajouter','+ Yokk'))+'</button>'
 tools.firstChild.onclick=()=>{if(!savedList.length){show('<p>'+t('Choose a recitation, then select “Save track” to start your playlist on this device.','Ajoutez un titre pour créer votre liste.','Tànnal xasida te yokk ko.')+'</p>');return}listOnly=!listOnly;listView()}
 tools.lastChild.onclick=()=>{savedList=savedList.includes(current)?savedList.filter(i=>i!==current):[...savedList,current];savedList.sort((a,b)=>a-b);try{localStorage.setItem(prefKey,JSON.stringify(savedList))}catch{}listView()}
 document.querySelectorAll('.songBtn').forEach((b,i)=>{b.hidden=listOnly&&!savedList.includes(i);b.classList.toggle('liked',savedList.includes(i))})
}
function stepTrack(dir,automatic=false){
 const order=listOnly?savedList:tracks.map((_,i)=>i)
 const pos=order.indexOf(current)
 if(automatic&&pos===order.length-1){started=false;paint();return}
 pick(order[pos<0?0:(pos+dir+order.length)%order.length])
}
sound.onended=()=>{if(!sound.loop)stepTrack(1,true)}
deck.querySelector('.meter').innerHTML='<i></i>'.repeat(15)
q('#deck').insertAdjacentHTML('beforebegin','<div id="studio"></div>')
q('#localStories').insertAdjacentHTML('beforeend','<div id="communityHub"></div>')
const speakers=[...document.querySelectorAll('.locals img')]
speakers.forEach((im,i)=>{const button=document.createElement('button');button.className='photoOpen';im.before(button);button.append(im);button.onclick=()=>viewSpeaker(i)})
function viewSpeaker(i){
 const pic=speakers[i];show('<figure class="archiveView"><img src="'+pic.src+'" alt=""><figcaption>'+pic.alt+' · 2009</figcaption></figure><button class="btn" id="swapPic">'+t('Next portrait','Portrait suivant','Nataal bi ci topp')+' →</button>')
 q('#swapPic').onclick=()=>viewSpeaker(1-i)
}
function hub(){
 q('#communityHub').innerHTML='<div class="label">'+t('In service to the Dahira','Au service du dahira','Liggéeyal daayira bi')+'</div><div class="hubRow"><button class="btn" id="helpD">'+t('Help at a gathering','Aider lors d’une rencontre','Jàppale ci ndaje')+'</button><a href="'+mailD('Detroit · WhatsApp invitation')+'">'+t('Request a WhatsApp invite','Invitation WhatsApp','Bokk ci WhatsApp')+' ↗</a><a href="'+mailD('Detroit · Livestream link')+'">'+t('Request broadcast link','Demander le direct','Laaj lëkkalekaayu direct')+' ↗</a><a href="https://toubamichigan.yourwebsitespace.com/video.html">'+t('Video archive','Vidéos','Wideo yi')+' ↗</a></div>'
 q('#helpD').onclick=()=>{
 show('<form id="volunteer"><h2>'+t('Serve at a gathering','Servir lors d’une rencontre','Liggéey ci ndaje')+'</h2><p>'+t('May Allah accept your service. Please complete every field so the Dahira can contact you.','Qu’Allah agrée votre service. Merci de remplir tous les champs afin que le dahira puisse vous contacter.','Yàlla na Yàlla nangu sa liggéey. Bindal lépp ngir daayira bi mën la a jot.')+'</p>'+[
 ['who',t('Full name','Nom complet','Tur ak sant'),'text','name',70],
 ['phone',t('Phone number','Numéro de téléphone','Nimero telefon'),'tel','tel',30],
 ['email',t('Email address','Adresse e-mail','Màkkaanu email'),'email','email',254],
 ['gathering',t('Event','Événement','Ndaje'),'text','off',100],
 ['how',t('How would you like to help?','Comment souhaitez-vous aider ?','Naka nga bëgge jàppale ?'),'text','off',220],
 ['when',t('When can you help?','Quand êtes-vous disponible ?','Kañ nga mën a jàppale ?'),'text','off',120]
 ].map(([name,label,type,auto,len])=>'<label>'+label+' *<input required type="'+type+'" autocomplete="'+auto+'" maxlength="'+len+'" name="'+name+'"></label>').join('')+'<p>'+t('Send the draft from the address you entered above. Keep the subject unchanged so the Dahira can recognize your offer of help.','Envoyez le courriel depuis l’adresse indiquée ci-dessus. Gardez le même objet pour que le dahira reconnaisse votre proposition d’aide.','Yónneel bataaxal bi ci màkkaanu email bi nga bind. Bul soppi turu bataaxal bi ngir daayira bi xam ne bëgg nga jàppale.')+'</p><button class="btn">'+t('Prepare email','Préparer le courriel','Waajal bataaxal')+'</button><p><a href="tel:+18104796189">+1 (810) 479-6189</a> · <a href="mailto:FKRM2021@outlook.com">FKRM2021@outlook.com</a></p></form>')
 const form=q('#volunteer')
 form.oninput=e=>e.target.setCustomValidity('')
 form.onsubmit=e=>{
 e.preventDefault()
 const fields=[...form.querySelectorAll('input')]
 for(const input of fields){
 const value=input.value.trim()
 if(!value)input.setCustomValidity(t('Please complete this field.','Veuillez remplir ce champ.','Bindal fii.'))
 else if(input.type==='tel'&&(!/^\+?[0-9 ().-]+$/.test(value)||!/^\d{7,15}$/.test(value.replace(/\D/g,''))))input.setCustomValidity(t('Enter a phone number with 7 to 15 digits.','Entrez un numéro de 7 à 15 chiffres.','Bindal 7 ba 15 sifar.'))
 else if(input.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))input.setCustomValidity(t('Enter a valid email address.','Indiquez une adresse valide.','Bindal email bu baax.'))
 if(!input.reportValidity())return
 }
 const labels=['Name','Phone','Email','Event','Service','Availability']
 location.href=mailD('KST Detroit | Event volunteer',fields.map((x,i)=>labels[i]+': '+x.value.trim()).join('\r\n'))
 }
 }
 q('#communityHub').insertAdjacentHTML('beforeend','')
 q('#studio').hidden=true
 listView()
}
function room(){
 const active=currentView()==='#media'
 document.body.classList.toggle('listening',active)
 hub()
 if(active){document.title='Khassidas · Keur Serigne Touba Detroit';window.scrollTo(0,0)}
}
window.addEventListener('hashchange',room)
langD.addEventListener('change',hub)
room()
let installEvent
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;q('#installSite').hidden=false})
q('footer').insertAdjacentHTML('beforeend','<button id="installSite" hidden>Install app ↓</button>')
q('#installSite').onclick=async()=>{if(installEvent){await installEvent.prompt();installEvent=null;q('#installSite').hidden=true}}
if(location.protocol!=='file:'&&'serviceWorker'in navigator&&!["4190","4228"].includes(location.port))navigator.serviceWorker.register('./sw.js').catch(()=>{})

displayCommunity();langD.addEventListener("change",displayCommunity)

drone.addEventListener("play",()=>{drone.style.borderRadius="8px"});
const films=[
['IPfltLT8sFU',1,'Grand Magal de Touba 2026 · Detroit, Michigan'],
['fs3WwlDvdQs',2,'Gamou Detroit 2025'],
['Lhm_sVzbJV8',1,'Magal Touba Detroit 2025'],
['WA41M_1T9u8',2,'Gamou Detroit Michigan 2024'],
['CYqWRcisjno',3,'Bamba Day 2023 · Touba Detroit'],
['GA6DmV_-_zA',2,'Mawlid Naby 1445 · Detroit 2023'],
['0BDd7-xuAFg',1,'Magal Touba 2023 · Touba Michigan'],
['2-uqc8yjJMs',1,'Jaalibatoul Maraakhib 2023 · Touba Detroit'],
['ezz5CsRJfMk',1,'Jaalibatoul Maraakhib 2023 · Sñ Abdou Lahat Diouf · Detroit'],
['xwdaIb0CcRc',4,'Zikroulah · Jaalibatoul Maraakhib 2023 · Detroit'],
['S_D9Kz971i4',1,'Ndawyii · Magal Touba 2023 Detroit'],
['WWEchz208ws',3,'Serigne Touba ak Ndawyii · Seydina Issa Laye Samb · Detroit 2023 · 1'],
['jreVpsxcQ5g',3,'Serigne Touba ak Ndawyii · Seydina Issa Laye Samb · Detroit 2023 · 2'],
['_82a-bZacgw',1,'Waajal Magal Touba 2023 · Michigan'],
['sBOAQ7eKvUU',3,'Khadimu Rassul Islamic Center of Michigan · Annual fundraiser 2023'],
['sL38jgJog2k',1,'Kazu Rajab 2023 · Touba Detroit'],
['dNpjLRe9C14',2,'Gamou Detroit Michigan 2022 · Mawlid Naby'],
['t6A6qG_ZWnc',3,'Waxtaan ak Seydina Issa Laye Samb · Magal Touba Michigan 2022'],
['Re1XTDQFV5w',1,'Magal Touba Michigan 2022'],
['rXinrWt1g6c',1,'Magal · Touba Michigan 2022'],
['QINy6J7T1aQ',1,'Waadial Magal Touba Michigan 2022'],
['gGH6SGEaDlk',1,'Mäggalu Sèrin Suhaybu Mbäkke Xaadim Rasuul · Detroit Michigan 2022'],
['OnNABW3YKUg',1,'Magal Kazu Rajab 2022 · Islamic Center of Michigan'],
['SCfqCDD-thg',1,'Magal Touba 2021 · Khadimmur Rassul Islamic Center of Michigan'],
['DVZuUWK_NpE',1,'Magal 2021 · Touba Detroit · Michigan'],
['UHS6sz5_los',1,'Magal 2021 · Touba Detroit · Islamic Center of Michigan'],
['sTV_qF9ASDs',1,'Magal 2021 · Dahira Touba Detroit'],
['gqP8RmpmLoA',1,'Magal Touba 2021 · Dahira Touba Michigan'],
['fCUrhqbetWU',4,'Jottayu Xassidayi · S. Ngouda Gueye · Detroit'],
['ShK-bMM2mZk',4,'Magal Touba Michigan · S. Sidy Diouf · Xassoida'],
['rnUWh4b8NSs',3,'Fatalikou Mbindoum Serigne Touba · S. Mamoune Mbacke Falilou · Michigan'],
['QV-zCPcRITg',3,'Ndimmbal COVID-19 · Khadimur Rassul Islamic Center of Michigan'],
['227W-DMiqtA',3,'Fattali · S. Mourtada Mbacke ak S. Bousra Samb · Michigan · 1'],
['BQJNMKqqWGk',2,'Gamu · Imam Abdoul Ahad Mbacke ak Imam Abdoulaye Ndaw · Detroit'],
['Vdcr6Kbi4G8',2,'Gamou · Jawrigne Pape Alioune Diaw ak Jawrign Thierno Diop · Detroit'],
['aSCZRqP0Dh8',3,'Ligueyeul Serigne Touba · Trailer · Detroit'],
['gaJ_-SKDL3E',3,'Sr. Massamba Diouf · Khadimur Rassul Islamic Center of Michigan'],
['KfGV8rvAoZY',3,'Ligueyeul Serigne Touba · Khadimur Rassul Islamic Center of Michigan'],
['I5wZNNpZmLQ',1,'Magal Touba Detroit · Khadimmur Rassul Islamic Center of Michigan'],
['WHbeghoJUVc',3,'Khadimmur Rassul Islamic Center of Michigan'],
['Fg4YBx3vXBo',1,'Yeglee Magal Touba · Dahira Taysirul Hasir Detroit'],
['xK01KbQwkYQ',4,'S. Ngounda Gueye · Xassida Touba Michigan']
]
const videoShelf=q('#toubaTV')
let topic=0,limit=7,term=''
function openFilm([id,cat,title]){
 sound.pause();drone.pause()
 show('<div class="screenD"><iframe title="'+title+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1"></iframe><h3>'+title+'</h3><a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">'+t('Open on YouTube','Ouvrir sur YouTube','Seetaan ci YouTube')+' ↗</a></div>')
}
modal.addEventListener('close',()=>q('#content .screenD')?.remove())
function tvGallery(){
 const full=currentView()==='#videos'
 const tags=[t('All','Tout','Lépp'),'Magal','Gamou',t('Community','Communauté','Daayira'),'Khassidas & Zikr']
 videoShelf.innerHTML='<div class="tvHead"><div><small>DETROIT　/　MICHIGAN</small><h2>'+t('Gatherings of our Dahira','Les rencontres de notre dahira','Ndajey sunu daayira')+'</h2></div></div><div class="tvTools"><div></div><input type="search" aria-label="'+t('Search videos','Rechercher des vidéos','Seet wideo')+'" placeholder="'+t('Search videos or year','Titre ou année','Seet wideo')+'"></div><div id="tvCount" role="status"></div><div class="filmGrid"></div><button class="btn" id="moreFilms"></button><div id="player"></div>'
 const search=q('.tvTools input'),more=q('#moreFilms')
 if(!full){
 q('.tvTools').removeAttribute('style')
 more.insertAdjacentHTML('afterend','<a class="btn viewFilms" href="#videos">'+t('View all videos','Voir toutes les vidéos','Seetaan wideo yépp')+' →</a>')
 }else{
 const heading=q('.tvHead h2'),h=document.createElement('h1');h.textContent=heading.textContent;heading.replaceWith(h)
 }
 search.value=term
 tags.forEach((tag,i)=>{let el=document.createElement('button');el.textContent=tag;el.onclick=()=>{topic=i;limit=7;draw()};q('.tvTools div').append(el)})
 function draw(){
 document.querySelectorAll('.tvTools button').forEach((btn,i)=>btn.setAttribute('aria-pressed',topic===i))
 const list=films.filter(([,cat,title])=>(!topic||cat===topic)&&title.toLowerCase().includes(term.trim().toLowerCase()))
 q('#tvCount').textContent=list.length+' '+t('videos','vidéos','wideo')
 const grid=q('.filmGrid');grid.replaceChildren()
 for(const film of list.slice(0,full?limit:3)){
 const [id,category,title]=film,btn=document.createElement('button')
 btn.innerHTML='<span class="stillFrame"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg"><i aria-hidden="true">▶</i></span><span class="filmMeta"><small>'+tags[category]+'</small><strong>'+title+'</strong></span>'
 const image=btn.querySelector('img')
 image.onerror=()=>{image.onerror=null;image.src=photoFiles[8]}
 btn.onclick=()=>openFilm(film);grid.append(btn)
 }
 more.hidden=list.length<=limit;more.textContent=t('Show more','Voir plus','Wone yeneen')+' ↓'
 }
 more.onclick=()=>{limit+=9;draw()}
 search.oninput=()=>{term=search.value;limit=7;draw()}
 draw()
 q('#tvNav').textContent=t('Event videos','Vidéos des événements','Wideo yi')+' ↗'
}
q('#studio').insertAdjacentHTML('beforebegin','<a id="tvNav" href="#videos"></a>')
const homeSlot=videoShelf.parentElement, nextSlot=videoShelf.nextSibling
function videoRoute(){
 const full=currentView()==='#videos'
 const name=t('Video gallery','Vidéothèque','Wideo yi')
 topic=0;term='';limit=7
 if(full){
 document.body.classList.add('storyMode')
 document.title=name+' · Keur Serigne Touba Detroit'
 q('#stories').innerHTML='<div id="videos"><a href="#toubaTV">← '+t('Back to home','Accueil','Kër gi')+'</a></div>'
 q('#videos').append(videoShelf)
 window.scrollTo(0,0)
 }else{
 homeSlot.insertBefore(videoShelf,nextSlot)
 }
 tvGallery()
 if(currentView()==='#toubaTV')videoShelf.scrollIntoView()
}
videoRoute();window.addEventListener('hashchange',videoRoute);langD.addEventListener('change',videoRoute)

function albumMI(){
 const grid=q('.memoryGrid')
 if(!grid)return
 let bar=q('#albumMI')
 if(!bar){
 bar=document.createElement('div');bar.id='albumMI';grid.before(bar)
 }
 bar.replaceChildren()
 const years=[t('All years','Toutes les années','At yépp'),...new Set(memories.map(row=>row[2].slice(0,4)).sort().reverse()),t('Flyers','Affiches','Yégle yi')]
 years.forEach((year,i)=>{
 const btn=document.createElement('button')
 btn.textContent=year;btn.setAttribute('aria-pressed',i===0)
 btn.onclick=()=>{
 Array.from(bar.children).forEach(b=>b.setAttribute('aria-pressed',b===btn))
 const showItems=memories.filter(row=>!i||row[2].startsWith(year))
 Array.from(grid.children).forEach((card,n)=>{
 card.hidden=!showItems.includes(memories[n])
 card.onclick=()=>exhibit(showItems,showItems.indexOf(memories[n]))
 })
 grid.style.display=i===years.length-1?'none':'grid'
 q('#posterHistory').style.display=!i||i===years.length-1?'':'none'
 }
 bar.append(btn)
 })
}
albumMI();langD.addEventListener('change',albumMI)

const albumAnchor=document.createComment('Community gallery')
localSection.before(albumAnchor)
function resetAlbum(){
 if(localSection.parentNode!==albumAnchor.parentNode)albumAnchor.after(localSection)
}
function galleryRoute(){
 const full=currentView()==='#gallery'
 const title=t('Community gallery','Galerie de la Dahira','Nataali daayira bi')
 dropList.querySelectorAll('a[href="#gallery"]').forEach(a=>a.remove())
 resetAlbum()
 localSection.querySelectorAll('.albumAction').forEach(a=>a.remove())
 localSection.classList.toggle('albumPreview',!full)
 displayCommunity()
 albumMI()
 const grid=localSection.querySelector('.memoryGrid')
 grid.style.display=''
 q('#posterHistory').style.display=''
 if(full){
 document.body.classList.add('storyMode')
 document.title=title+' · Keur Serigne Touba Detroit'
 const page=document.createElement('div')
 page.id='gallery'
 q('#stories').replaceChildren(page)
 page.append(localSection)
 localSection.insertAdjacentHTML('afterbegin','<a class="albumAction albumBack" href="#localStories">← '+t('Back to home','Accueil','Kër gi')+'</a>')
 window.scrollTo({top:0,behavior:'instant'})
 }else{
 const cards=Array.from(grid.children)
 const recent=memories.map((row,i)=>({row,card:cards[i]})).sort((a,b)=>b.row[2].localeCompare(a.row[2])).slice(0,3)
 grid.replaceChildren(...recent.map(x=>x.card))
 recent.forEach(({card},i)=>card.onclick=()=>exhibit(recent.map(x=>x.row),i))
 grid.insertAdjacentHTML('afterend','<a class="albumAction btn viewFilms" href="#gallery">'+t('View all photos','Voir toutes les photos','Gis nataal yépp')+' →</a>')
 if(currentView()==='#localStories')localSection.scrollIntoView()
 }
}
window.addEventListener('hashchange',resetAlbum,true)
langD.addEventListener('change',resetAlbum,true)
window.addEventListener('hashchange',galleryRoute)
langD.addEventListener('change',galleryRoute)
galleryRoute()

;(()=>{
 const originals=[...films],photos=[...memories],notices=[...flyers]
 const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
 const localDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Detroit'})
 let last='',pending=false
 async function sync(){
 if(pending||document.hidden||modal.open)return
 pending=true
 try{
 let res;if(location.hostname==='mouhamethba.com')try{res=await fetch('https://raw.githubusercontent.com/IbnOury17/Mouhamethba/main/touba/gallery.json',{cache:'no-store',signal:AbortSignal.timeout(5000)})}catch{};if(!res?.ok)res=await fetch('./gallery.json',{cache:'no-store'})
 if(!res.ok)return
 const data=await res.json(),stamp=JSON.stringify(data)
 if(stamp===last||modal.open)return
 const dates=new Map([['IPfltLT8sFU',Date.parse('2026-08-04T13:14:25Z')]])
 const vids=new Map(originals.map(v=>[v[0],v]))
 for(const v of data.youtube){
 dates.set(v.id,Date.parse(v.date))
 if(!vids.has(v.id))vids.set(v.id,[v.id,/gamou|mawl/i.test(v.title)?2:/khass|zikr/i.test(v.title)?4:/magal/i.test(v.title)?1:3,safe(v.title)])
 }
 const rank=v=>dates.get(v[0])||Date.parse((v[2].match(/20\d\d/)||['1970'])[0]+'-01-01')
 films.splice(0,films.length,...[...vids.values()].sort((a,b)=>rank(b)-rank(a)))
 tvGallery()
 if(data.instagram.length||last){
 const seen=new Set([...photos,...notices].map(v=>v[1])),fresh=[],posters=[]
 for(const row of data.instagram){
 if(seen.has(row.id))continue
 seen.add(row.id)
 const id='post_'+row.id
 photoFiles[id]=safe(row.image)
 const item=[id,row.id,localDay.format(new Date(row.date)),safe(row.title),null,row.kind]
 if(row.flyer)posters.push(item)
 else fresh.push(item)
 }
 memories.splice(0,memories.length,...[...fresh,...photos].sort((a,b)=>b[2].localeCompare(a[2])))
 flyers.splice(0,flyers.length,...notices,...posters)
 const x=scrollX,y=scrollY
 galleryRoute();eventRoute()
 window.scrollTo({left:x,top:y,behavior:'instant'})
 }
 last=stamp
 }catch{ /* The bundled archive remains available offline. */ }
 finally{pending=false}
 }
 if(location.protocol.startsWith('http')){
 sync();setInterval(sync,60000);document.addEventListener('visibilitychange',sync)
 }
})()

Object.assign(photoFiles,{"0-0":"media/48.jpeg","0-1":"media/49.jpeg","0-10":"media/50.jpeg","0-11":"media/51.jpeg","0-12":"media/52.jpeg","0-13":"media/53.jpeg","0-2":"media/54.jpeg","0-3":"media/55.jpeg","0-4":"media/56.jpeg","0-5":"media/57.jpeg","0-6":"media/58.jpeg","0-7":"media/59.jpeg","0-8":"media/60.jpeg","0-9":"media/61.jpeg","1-0":"media/62.jpeg","1-1":"media/63.jpeg","1-10":"media/64.jpeg","1-11":"media/65.jpeg","1-12":"media/66.jpeg","1-13":"media/67.jpeg","1-2":"media/68.jpeg","1-3":"media/69.jpeg","1-4":"media/70.jpeg","1-5":"media/71.jpeg","1-6":"media/72.jpeg","1-7":"media/73.jpeg","1-8":"media/74.jpeg","1-9":"media/75.jpeg","2-0":"media/76.jpeg","2-1":"media/77.jpeg","2-10":"media/78.jpeg","2-11":"media/79.jpeg","2-12":"media/80.jpeg","2-13":"media/81.jpeg","2-14":"media/82.jpeg","2-2":"media/83.jpeg","2-3":"media/84.jpeg","2-4":"media/85.jpeg","2-5":"media/86.jpeg","2-6":"media/87.jpeg","2-7":"media/88.jpeg","2-8":"media/89.jpeg","2-9":"media/90.jpeg","3-0":"media/91.jpeg","3-1":"media/92.jpeg","3-10":"media/93.jpeg","3-11":"media/94.jpeg","3-12":"media/95.jpeg","3-13":"media/96.jpeg","3-14":"media/97.jpeg","3-15":"media/98.jpeg","3-16":"media/99.jpeg","3-17":"media/100.jpeg","3-18":"media/101.jpeg","3-19":"media/102.jpeg","3-2":"media/103.jpeg","3-3":"media/104.jpeg","3-4":"media/105.jpeg","3-5":"media/106.jpeg","3-6":"media/107.jpeg","3-7":"media/108.jpeg","3-8":"media/109.jpeg","3-9":"media/110.jpeg","4-0":"media/111.jpeg","4-1":"media/112.jpeg","4-10":"media/113.jpeg","4-11":"media/114.jpeg","4-12":"media/115.jpeg","4-13":"media/116.jpeg","4-14":"media/117.jpeg","4-15":"media/118.jpeg","4-16":"media/119.jpeg","4-17":"media/120.jpeg","4-18":"media/121.jpeg","4-19":"media/122.jpeg","4-2":"media/123.jpeg","4-3":"media/124.jpeg","4-4":"media/125.jpeg","4-5":"media/126.jpeg","4-6":"media/127.jpeg","4-7":"media/128.jpeg","4-8":"media/129.jpeg","4-9":"media/130.jpeg"})
const albumKeys=(...posts)=>posts.flatMap(n=>Array.from({length:[14,14,15,20,20][n]},(_,i)=>n+'-'+i))
const occasions=[
 ['khassida-day','Khassida Day 2026',albumKeys(3,4,2),[2,3,4]],
 ['grand-magal','Grand Magal 2026',albumKeys(1,0),[0,1]]
]
const eventPosts=['DborVcXmn8t','DboZ1mcmlKl','DYQFNjSGkhE','DYLAndmFpty','DYNl3DtFjxj']
const byline=n=>n<3?'Mouridou-lahii':'Juzbu Images'
let managedAlbums=[];
function collections(){
 const other=(slug,title,date,ids)=>[slug,title,ids,[],date,ids[0],ids.map(id=>memories.find(m=>m[0]===id))]
 const albums=[
 other('october-2026',t('October gathering','Rencontre d’octobre','Ndaje oktobar'),'2026-10-17',[8,6,7]),
 other('mawloud-2026','Mawloud','2026-08-26',[9,10]),
 [...occasions[1],'2026-08','1-0'],
 [...occasions[0],'2026-05','4-13'],
 other('bamba-day-2025','Bamba Day','2025',[128,127]),
 other('safar-2024','Safar','2024',[134]),
 other('eid-2024','Eid al-Adha','2024',[137]),
 other('family-2024','Family Fun Day','2024',[136])]
 for(const row of memories){
 if(typeof row[0]!=='string'||eventPosts.includes(row[1]))continue
 const match=albums.find(a=>a[4].slice(0,4)===row[2].slice(0,4)&&a[6]&&row[3].toLowerCase().includes(a[1].toLowerCase()))
 if(match){match[2].unshift(row[0]);match[6].unshift(row);match[4]=row[2];match[5]=row[0]}
 else albums.push(other('photo-'+row[1],row[3],row[2],[row[0]]))
 }
 return [...managedAlbums,...albums].sort((a,b)=>b[4].localeCompare(a[4]))
}
function eventRoute(){
 const albums=collections(),full=currentView()==='#gallery'
 const entry=albums.find(a=>currentView()==='#'+a[0])
 document.querySelectorAll('.eventShelf,.eventMenu').forEach(el=>el.remove())
 const bar=q('#albumMI'),grid=q('.memoryGrid')
 grid.hidden=true
 const shelf=document.createElement('div')
 shelf.className='eventShelf'
 bar.after(shelf)
 const count=n=>n+' '+(n===1?t('photo','photo','nataal'):t('photos','photos','nataal'))
 const cards=full?albums:albums.slice(0,3)
 for(const [slug,title,keys,,date,cover] of cards){
 const a=document.createElement('a')
 a.href='#'+slug
 a.dataset.year=date.slice(0,4)
 const stamp=date.length===4?date:fmt(new Date(date.slice(0,7)+'-01T12:00:00'),{month:'long',year:'numeric'})
 a.innerHTML='<img loading="lazy" src="'+photoFiles[cover]+'" alt=""><em>'+count(keys.length)+'</em><span><small>'+stamp+'</small>'+title.replace(/ 2026$/,'')+'</span><i aria-hidden="true">↗</i>'
 shelf.append(a)
 }
 const action=q('.albumPreview .viewFilms')
 if(action)action.textContent=t('View all albums','Voir tous les albums','Gis album yépp')+' →'
 if(full){
 const years=[...new Set(albums.map(a=>a[4].slice(0,4)))]
 bar.replaceChildren()
 ;[t('All albums','Tous les albums','Album yépp'),...years,t('Flyers','Affiches','Yégle yi')].forEach((label,i)=>{
 const b=document.createElement('button');b.textContent=label
 b.onclick=()=>{
 Array.from(bar.children).forEach(el=>el.setAttribute('aria-pressed',el===b))
 shelf.hidden=i>years.length
 Array.from(shelf.children).forEach(a=>a.hidden=!!i&&a.dataset.year!==label)
 q('#posterHistory').style.display=shelf.hidden?'':'none'
 oldArchive.hidden=i!==0
 }
 bar.append(b)
 if(!i)b.click()
 else b.setAttribute('aria-pressed','false')
 })
 }
 if(!entry)return
 const [id,title,keys,sources,date,cover,rows]=entry
 document.body.classList.add('storyMode')
 document.title=title+' · Touba Detroit'
 const items=rows||keys.map((key,i)=>[key,eventPosts[+key[0]],'2026',title+' · '+(i+1)+' / '+keys.length,null,'p'])

 q('#stories').innerHTML='<div class="occasion"><a href="#gallery">← '+t('Community gallery','Galerie de la Dahira','Nataali daayira bi')+'</a><div class="occasionTitle"><small>DETROIT　✦　MICHIGAN</small><h1>'+title+'</h1><span>'+count(keys.length)+'</span></div><div class="photoWall"></div></div>'
 if(rows)q('.photoWall').classList.add('shortWall')
 items.forEach((item,i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<img alt="'+item[3]+'" src="'+photoFiles[item[0]]+'">'
 btn.querySelector('img').loading=i<6?'eager':'lazy';btn.onclick=()=>exhibit(items,i)
 q('.photoWall').append(btn)
 })
 window.scrollTo({top:0,behavior:'instant'})
}
eventRoute();window.addEventListener('hashchange',eventRoute);langD.addEventListener('change',eventRoute)

function storeRoute(){
 const link=q('nav a[href="#store"],nav a[data-destination="store"]')
 link.removeAttribute('aria-current')
 if(currentView()!=='#store')return
 link.setAttribute('aria-current','page')
 document.body.classList.add('storyMode')
 const name=t('Store','Boutique','Bitig bi')
 document.title=name+' · Keur Serigne Touba Detroit'
 q('#stories').innerHTML='<div id="store"><h1>'+name+'</h1><p>'+t('This section is under construction.','Cette section est en cours de construction.','Nu ngi waajal wàll wii.')+'</p></div>'
 window.scrollTo({top:0,behavior:'instant'})
}
storeRoute()
window.addEventListener('hashchange',storeRoute)
langD.addEventListener('change',storeRoute)

q("#imageTerms").onclick=()=>show("<small>© John Crane · <a href=\"https://creativecommons.org/licenses/by/2.0/\">CC BY 2.0</a> · Wikimedia Commons <a href=\"https://commons.wikimedia.org/wiki/File:Touba_034_%2845718877585%29.jpg\">034</a> · <a href=\"https://commons.wikimedia.org/wiki/File:Touba_023_%2831692241357%29.jpg\">023</a> · <a href=\"https://commons.wikimedia.org/wiki/File:Touba_031_%2845718879345%29.jpg\">031</a> · <a href=\"https://commons.wikimedia.org/wiki/File:Touba_035_%2845718876175%29.jpg\">035</a></small>")

const welcomeSections=['about','visit','give'].map(id=>{
 const el=document.getElementById(id),slot=document.createComment(id)
 el.before(slot)
 return {el,slot}
})
const [overview,visitBlock,giving]=welcomeSections.map(x=>x.el)
const restoreWelcome=()=>welcomeSections.forEach(({el,slot})=>slot.after(el))
function welcomeRoute(){
 const visit=currentView()==='#visit',about=currentView()==='#about'
 if(!visit&&!about)return
 restoreWelcome()
 const title=visit?t('Visit us','Nous rendre visite','Ganesi'):t('Community overview','Notre communauté','Sunu daayira')
 document.title=title+' · Keur Serigne Touba Detroit'
 document.body.classList.add('storyMode')
 const shell=document.createElement('div')
 shell.className='welcomePage'
 q('#stories').replaceChildren(shell)
 const intro=visit?t('I’m new here','Ma première visite','Damaa bees fii'):title
 const lead=visit?t('As-salāmu ʿalaykum. Peace be upon you. Whether you have come to pray, to hear the Khassidas or simply to meet us, we welcome you and your family to Keur Serigne Touba.','As-salāmu ʿalaykum. Que la paix soit sur vous. Que vous veniez prier, écouter les khassaïdes ou simplement faire connaissance, soyez les bienvenus à Keur Serigne Touba, vous et votre famille.','Asalaamu maalekum. Jàmm ci yéen. Yaw ak sa njaboot, dalal-leen ak jàmm ci Keur Serigne Touba, muy ngir julli, déglu xasaayid yi walla xamante ak nun.'):t('By the grace of Allah, our dahira gathers in Detroit for prayer and the recitation of the Holy Qur’an. We are united by our love for the Prophet Muhammad ﷺ and the teachings of Serigne Touba.','Par la grâce d’Allah, notre dahira se réunit à Detroit pour prier et réciter le Saint Coran. L’amour du Prophète Mouhammad ﷺ et les enseignements de Serigne Touba nous unissent.','Ci ndimbalu Yàlla, sunu daayira day daje ci Detroit ngir julli ak jàng Alxuraan. Li nu boole mooy mbëggeelu Yónent Muḥammad ﷺ ak njàngalem Seriñ Tuubaa.')
 shell.innerHTML='<div class="welcomeTop"><div><small>KEUR SERIGNE TOUBA　✦　DETROIT</small><h1>'+intro+'</h1><p>'+lead+'</p></div><img alt="" src="'+photoFiles[visit?'3-0':'4-13']+'"></div>'
 if(about){
 const purpose=document.createElement('div')
 purpose.className='dahiraPurpose'
 const mission=t('Following the peaceful teachings of Cheikh Ahmadou Bamba, may Allah be pleased with him, we seek the pleasure of Allah by serving our neighbors. We work to strengthen families through education, mutual aid and the transmission of our faith and culture.','Fidèles aux enseignements de paix de Cheikh Ahmadou Bamba, qu’Allah l’agrée, nous recherchons l’agrément d’Allah en servant notre prochain. Nous soutenons les familles par l’éducation, l’entraide et la transmission de notre foi et de notre culture.','Ci topp njàngalem jàmm ji Seriñ Tuubaa jàngale, Yàlla na ko Yàlla gërëm, danuy wut ngërëmu Yàlla ci liggéeyal sunuy dëkkandoo. Ci njàng, dimbalante ak jottali sunu diine ak sunu cosaan lanuy dooleel njaboot yi.')
 const vision=t('May Allah grant our community lasting prosperity. May He make Keur Serigne Touba a home where our children learn the Qur’an at the side of their elders and, in their turn, teach it to those who follow them. May He keep our hearts close to Touba.','Qu’Allah accorde à notre communauté une prospérité durable. Qu’Il fasse de Keur Serigne Touba un foyer où nos enfants apprennent le Coran auprès de leurs aînés et l’enseignent à leur tour aux générations suivantes. Qu’Il garde nos cœurs proches de Touba.','Yàlla na sunu mbooloo naataange te sax. Yàlla na Keur Serigne Touba nekk kër gu sunuy doom di jànge Alxuraan ci sunuy mag te ñoom it ñu ko jàngal ñi leen di wuutu. Yàlla na sunuy xol sax ci Tuubaa.')
 const values=[
 [t('Faith','Foi','Ngëm'),t('We stand together in prayer and remember Allah throughout the day.','Nous prions ensemble et gardons le rappel d’Allah tout au long de la journée.','Danuy bokk julli te di fàttaliku Yàlla ci bis bi bépp.')],
 [t('Learning','Transmission','Njàng'),t('We learn a verse from our elders and help a child recite it.','Nous apprenons un verset auprès de nos aînés et aidons un enfant à le réciter.','Danuy jàng ab aaya ci sunuy mag te di ko jàngal xale.')],
 [t('Service · Khidma','Service · Khidma','Liggéey · Xidma'),t('We seek Allah’s pleasure in preparing a meal or tending to the mosque.','Nous recherchons l’agrément d’Allah en préparant un repas ou en entretenant la mosquée.','Danuy wut ngërëmu Yàlla ci toggal nit ñi ak toppatoo jàkka ji.')],
 [t('Hospitality','Hospitalité','Terànga'),t('We offer the greeting of peace and make room beside us for each guest.','Nous adressons le salut de paix à chaque hôte et lui faisons une place à nos côtés.','Danuy nuyoo gan gu nekk ak jàmm, ubbi ko bérab ci sunu wet.')]
 ]
 purpose.innerHTML='<div class="purposePair"><div><h2>'+t('Our mission','Notre mission','Sunu sas')+'</h2><p>'+mission+'</p></div><div><h2>'+t('Our vision','Notre vision','Sunu yéene')+'</h2><p>'+vision+'</p></div></div><div class="valuesPanel"><h2>'+t('Our values','Nos valeurs','Li nu gëm')+'</h2><div>'+values.map(([name,copy])=>'<div><h3>'+name+'</h3><p>'+copy+'</p></div>').join('')+'</div></div>'
 shell.append(purpose)
 const cards=overview.querySelector('.communityMedia')
 const holder=document.createElement('div')
 holder.className='welcomeCards'
 const captions=[t('Watch','Regarder','Seetaan'),t('Explore','Découvrir','Xool'),t('55 photos','55 photos','55 nataal')]
 Array.from(cards.children).forEach((link,i)=>{
 const el=link.cloneNode(true)
 el.innerHTML='<img alt="" src="'+photoFiles[['1-0','0-4','2-7'][i]]+'"><div><small>'+captions[i]+'</small>'+link.textContent+'</div>'
 holder.append(el)
 })
 shell.append(holder,overview)
 }else{
 shell.append(visitBlock)
 const paths=[
 ['#prayers',t('Prayer times','Horaires de prière','Waxtuy julli'),t('Join the congregation for Jumu’ah every Friday at 2 PM, Detroit time.','Rejoignez-nous pour la prière du vendredi à 14 h, heure de Detroit.','Àjjuma ju nekk, ñëwal nu bokk julli ci 14 h, ci waxtu Detroit.')],
 ['#events',t('Gatherings','Rencontres','Ndaje yi'),t('Find the date and place of our next gathering on the calendar or flyer.','Consultez le calendrier ou l’affiche pour connaître la date et le lieu de notre prochaine rencontre.','Xoolal arminaat bi walla yégle bi ngir xam bés ak bérabu ndaje mi di ñëw.')],
 ['#about',t('Meet the Dahira','Découvrir le dahira','Xam daayira bi'),t('Learn how we pray, recite the Khassidas and serve one another.','Découvrez comment nous prions, récitons les khassaïdes et nous entraidons.','Xamal ni nuy bokk julli, jàng xasaayid yi te di dimbalante.')]]
 shell.insertAdjacentHTML('beforeend','<div class="visitPaths">'+paths.map(([href,name,copy])=>'<a href="'+href+'"><b>'+name+' ↗</b>'+copy+'</a>').join('')+'</div><div class="welcomeGiving"><div><h2>'+t('How your gift serves the Dahira','Votre don au service du dahira','Li sa adiya di jàppale')+'</h2><p>'+t('Your gift helps care for the place where we stand together in prayer. You may help with repairs, keep the center warm and lit, or entrust your contribution to the Dahira for its most pressing needs.','Votre don aide à entretenir le lieu où nous prions ensemble. Vous pouvez contribuer aux travaux, au chauffage et à l’éclairage, ou confier votre don au dahira pour ses besoins les plus urgents.','Sa adiya day jàppale ci toppatoo sunu bérabu julli. Mën nga bokk ci defaraat kër gi, feyug leer ak tàngal, walla dénk sa adiya daayira bi ngir mu faj soxla yi gën a jamp.')+'</p><p>'+t('Giving is voluntary. You are always welcome here. May Allah accept every act of generosity.','Chacun donne librement. Vous êtes toujours les bienvenus. Qu’Allah agrée chaque geste de générosité.','Joxe ab coobare la. Dalal ak jàmm saa su nekk. Yàlla na Yàlla nangu sunuy may.')+'</p></div></div>')
 shell.querySelector('.welcomeGiving').append(giving)
 }
 window.scrollTo({top:0,behavior:'instant'})
}
window.addEventListener('hashchange',restoreWelcome,true)
langD.addEventListener('change',restoreWelcome,true)
window.addEventListener('hashchange',welcomeRoute)
langD.addEventListener('change',welcomeRoute)
welcomeRoute()
window.addEventListener('load',()=>{
 if(['#about','#visit'].includes(currentView()))requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}))
})

;;(function(){
const people=[['MT','Mame Thierno','Dieuwrine'],['M','Moussa','President|Président|Njiit'],['AMF','Adjaratou Maame Fatou','Women’s President|Présidente des femmes|Njiitu jigéen ñi'],['AC','Ablaye Cissokho','Secretary|Secrétaire|Sekreter']]
const el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls})
const label='Help at a gathering|Aider lors d’une rencontre|Jàppale ci ndaje'
const strip=el('div','newsK'),panel=el('div','eventK'),learn=el('div','learnK')
strip.id='bulletins';panel.id='featured';strip.style.scrollMarginTop=panel.style.scrollMarginTop='110px';q('#prayers').before(strip);q('#events').after(panel);q('#deck').after(learn)
let data={},pos=0,items=[],deadline
function rotate(i){
 pos=(i+items.length)%items.length
 strip.querySelector('a').textContent=items[pos][0]+'  ↗'
 strip.querySelector('a').href=items[pos][1]
}
function clock(){
 const out=panel.querySelector('time')
 if(!out)return
 let sec=Math.ceil((deadline-Date.now())/1000)
 if(sec<=0)return renderEvent()
 out.textContent=Math.floor(sec/86400)+' '+local('days|jours|fan')+' · '+[Math.floor(sec/3600)%24,Math.floor(sec/60)%60,sec%60].map(x=>String(x).padStart(2,'0')).join(':')
}
function renderEvent(){
 const now=new Date(),day=new Date(now.toLocaleString('en-US',{timeZone:'America/Detroit'}))
 day.setDate(day.getDate()+(5-day.getDay()+7)%7+(day.getDay()===5&&day.getHours()>=14?7:0))
 const date=[day.getFullYear(),String(day.getMonth()+1).padStart(2,'0'),String(day.getDate()).padStart(2,'0')].join('-')
 const noon=new Date(date+'T18:00:00Z')
 const friday=+noon+(14-Number(noon.toLocaleString('en-US',{timeZone:'America/Detroit',hour:'numeric',hourCycle:'h23'})))*3600000
 const custom=data.title&&Date.parse(data.date)>Date.now()
 deadline=custom?Date.parse(data.date):friday
 let title=custom?data.title:'Jumu’ah'
 panel.innerHTML='<div><small>DETROIT · MI</small><h3></h3><span></span><time></time><button class="btn">'+local(label)+'</button></div>'
 panel.dataset.confirmed=custom?'yes':'no';panel.querySelector('h3').textContent=title
 panel.querySelector('span').textContent=new Date(deadline).toLocaleString(['en-US','fr-FR','wo-SN'][l],{timeZone:'America/Detroit',dateStyle:'full',timeStyle:'short'})
 panel.querySelector('button').onclick=()=>{q('#helpD').click();q('#volunteer [name=gathering]').value=title}
 if((custom||!data.date)&&data.flyer?.startsWith('data:image/')){let im=new Image();im.src=data.flyer;im.alt=title;panel.append(im)}
 items=[[local('Explore our community|Découvrir le dahira|Xam sunu daayira'),'#about'],[title+' · Detroit','#events'],[local('Listen to Khassidas|Écouter les khassaïdes|Déglu xasaayid'),'#listen']]
 if(data.notice)items.unshift([data.notice,'#events'])
 strip.innerHTML='<button aria-label="Previous">‹</button><a></a><button aria-label="Next">›</button><button aria-label="Pause" aria-pressed="false">Ⅱ</button>'
 let [prev,next,pause]=strip.querySelectorAll('button')
 prev.onclick=()=>rotate(pos-1);next.onclick=()=>rotate(pos+1)
 pause.onclick=()=>{paused=!paused;pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-pressed',paused)}
 if(paused)pause.onclick(),pause.onclick()
 rotate(0);clock()
}
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
setInterval(()=>{if(!paused&&!document.hidden&&!strip.matches(':hover,:focus-within'))rotate(pos+1)},8500)
setInterval(clock,1000)
function render(){
 renderEvent()
 const page=q('.welcomePage .welcomeCards')
 if(page&&!q('.teamK')){
 const team=el('div','teamK')
 team.innerHTML='<small>KEUR SERIGNE TOUBA · DETROIT</small><h2>'+local('Those who serve our Dahira|Au service de notre dahira|Ñiy liggéeyal sunu daayira')+'</h2><div class="rosterK">'+people.map(([initials,name,role])=>'<article><span aria-hidden="true">'+initials+'</span><small>'+local(role)+'</small><h3>'+name+'</h3><div>'+local('Phone|Téléphone|Telefon')+' <b>—</b></div><div>'+local('Email|Courriel|Email')+' <b>—</b></div></article>').join('')+'</div><div class="joinK"><div><h3>'+local('Membership|Adhésion|Bokk ci daayira bi')+'</h3>'+local('We welcome those who wish to join our dahira. The membership form will be available soon, in shā’ Allāh.|Bienvenue à celles et ceux qui souhaitent rejoindre notre dahira. Le formulaire d’adhésion sera bientôt disponible, in chā’ Allah.|Ñi bëgg bokk ci sunu daayira, dalal-leen ak jàmm. Formileeru dugg ci daayira bi dina ñëw léegi, su soobee Yàlla.')+'</div><button class="btn">'+local(label)+'</button></div>'
 team.querySelectorAll('article').forEach((a,i)=>{const p=data.settings?.leaders?.[i];if(!p)return;const [phone,email]=a.querySelectorAll('b');phone.textContent=p.phone||'—';email.textContent=p.email||'—';if(p.photo?.startsWith('data:image/')){let img=new Image();img.src=p.photo;img.alt='';img.style='width:100%;height:112px;border-radius:inherit;object-fit:cover';a.querySelector('span').replaceChildren(img)}})
 page.before(team);team.querySelector('button').onclick=()=>q('#helpD').click()
 if(data.photo?.startsWith('data:image/')){let im=new Image();im.src=data.photo;im.alt=data.caption||'';team.after(im);im.className='featureK'}
 }
 const first=q('#part0')
 if(first&&currentView()==='#history-bamba'&&!q('.timelineK')){
 const row=el('div','timelineK')
 row.innerHTML='<h2>'+local('A life of devotion|Une vie de dévotion|Dundu jaamu Yàlla')+'</h2>'+bio.map((b,i)=>'<button data-i="'+i+'"><strong>'+b[0]+'</strong>'+local(b[1])+' ↘</button>').join('')
 first.before(row)
 row.querySelectorAll('button').forEach(b=>b.onclick=()=>{let a=q('#part'+b.dataset.i);a.tabIndex=-1;a.focus({preventScroll:true});a.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})})
 }
 learn.innerHTML='<details><summary>'+local('New to the Mouride path?|Découvrir la voie mouride|Xam yoonu murit')+'</summary><p>'+local(stories[1][4][0][2])+'</p><a href="#history-bamba">'+local('Life and teachings|Vie et enseignements|Dund ak njàngale')+' ↗</a></details><details><summary>'+local('Reading the Khassidas|Lire les khassaïdes|Jàng xasaayid')+'</summary><p>'+local(stories[1][4][2][2])+'</p><a href="#listen">'+local('Listening room|Espace d’écoute|Déglukaay')+' ↗</a></details><details><summary>18 Safar · Grand Magal</summary><p>'+local(stories[0][4][2][2])+'</p><a href="#history-touba">Touba ↗</a></details>'
 if(!q('.bulletinK')){let a=el('a','bulletinK');a.href='mailto:FKRM2021@outlook.com?subject=Detroit%20newsletter%20signup&body=Please%20add%20me%20to%20the%20Dahira%20email%20list.';q('#communityHub').append(a)}
 q('.bulletinK').textContent=local('Request email updates ↗|Recevoir les nouvelles par courriel ↗|Laaj xibaar ci email ↗')
 if(data.goal>0&&data.total>=0&&!q('.progressK')){const p=el('div','progressK');p.textContent='$'+data.total+' / $'+data.goal;const meter=el('progress','');meter.max=data.goal;meter.value=data.total;p.append(meter);q('#give h2').after(p)}
}
render();window.addEventListener('hashchange',render);langD.addEventListener('change',render)
if(location.protocol.startsWith('http'))(async()=>{
 const fallback=()=>fetch('./community.json',{cache:'no-store'}).then(r=>r.json())
 if(!['mouhamethba.com','www.mouhamethba.com'].includes(location.hostname))return fallback()
 try{
 const r=await fetch('https://touba-detroit-studio.ibnoury17.workers.dev/community.json',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error()
 const v=await r.json()
 if(!Array.isArray(v.albums)||!v.albums.every(a=>typeof a.id==='string'&&typeof a.day==='string'&&Array.isArray(a.pics)&&a.pics.every(pic=>typeof pic==='string'&&/^data:image\/(webp|jpeg|png);base64,[a-zA-Z0-9+/]+=*$/.test(pic))))throw Error()
 return v
 }catch{try{const mirror=await fetch("https://raw.githubusercontent.com/IbnOury17/Mouhamethba/main/touba/community.json",{cache:"no-store",signal:AbortSignal.timeout(5000)});if(mirror.ok)return await mirror.json()}catch{}return fallback()}
})().then(v=>{data=v;window.studioContent=v;stamp="";window.dispatchEvent(new Event("communityready"))
 const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 managedAlbums=(v.albums||[]).filter(a=>a.pics.length&&/^[a-z0-9-]+$/.test(a.id)).map(a=>{
 const title=esc(a.name),keys=a.pics.map((pic,i)=>{let k='kst-'+a.id+'-'+i;photoFiles[k]=pic;return k})
 return ['album-'+a.id,title,keys,[],a.day,keys[0],keys.map((k,i)=>[k,null,a.day,title+' · '+(i+1)+' / '+keys.length,null,'p'])]
 })
 if(managedAlbums.length)eventRoute()
 q('.teamK')?.remove();render();if(['#featured','#bulletins'].includes(currentView()))q(currentView()).scrollIntoView()}).catch(()=>{})
})()
