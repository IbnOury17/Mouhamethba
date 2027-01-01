// Run from anywhere with node .github/build-history.cjs after updating the article.
const fs = require('node:fs')
const path = require('node:path')
const site = path.join(__dirname, '../touba')
const chapters = require('./touba-history.cjs')
const base = 'https://mouhamethba.com/touba/'
const pages = ['history-of-touba.html','histoire-de-touba.html','cosaanu-tuubaa.html']
const languages = ['en','fr','wo']
const ids = ['founding','prayer','exile','first-khalif','railway','mosque','magal','learning','detroit']
const escape = v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num = n=>String(n+1).padStart(2,'0')
const rosette='<svg viewBox="-100 -100 200 200" aria-hidden="true">'+Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+')" d="M0 -99 30 -39 0 -8 -30 -39Z M0 -79 22 -29 0 9 -22 -29Z M0 -68 11 -33 0 -10 -11 -33Z"/>').join('')+'</svg>'
if(chapters.length!==ids.length)throw Error('Check the chapter list')
const headLinks=pages.map((page,i)=>'<link rel="alternate" hreflang="'+languages[i]+'" href="'+base+page+'">').join('\n')
const read=fs.readFileSync(path.join(site,'index.html'),'utf8')
const license=JSON.parse(read.split('q("#imageTerms").onclick=()=>show(')[1].split(')\n')[0].split(')\r')[0])
for (const [i,lang] of languages.entries()){
 const t=(...a)=>a[i]
 const title=t('History of Touba','Histoire de Touba','Cosaanu Tuubaa')
 const lead=t('Cheikh Ahmadou Bamba Mbacké, may Allah be pleased with him, founded Touba as a home for the worship of Allah, the study of the Holy Qur’an and the practice of the Sunnah of the Prophet Muhammad ﷺ.','Cheikh Ahmadou Bamba Mbacké, qu’Allah l’agrée, a fondé Touba pour y consacrer sa vie à l’adoration d’Allah, à l’étude du Saint Coran et à la Sunna du Prophète Mouhammad ﷺ.','Seriñ Tuubaa, Yal na ko Yàlla gërëm, dafa samp Tuubaa ngir jaamu Yàlla, jàng Alxuraan ak topp Sunnay Yonent Yàlla Muhammad ﷺ.')
 const tocTitle=t('Chapters','Chapitres','Pàcc yi')
 const start=t('Read the history','Lire l’histoire','Jàng cosaan bi')
 const back=t('Home','Accueil','Kër')
 const related=t('Discover Mouridism','Découvrir le mouridisme','Xam Muridiyya')
 const mosque=t('The Grand Mosque of Touba','La Grande Mosquée de Touba','Jàkka ju mag ji ci Tuubaa')
 const photos={
  0:['46.jpeg','Cheikh Ahmadou Bamba · Serigne Touba'],
  1:['13.jpeg',t('A gateway to the Grand Mosque','Une entrée de la Grande Mosquée','Buntu jàkka ju mag ji')],
  3:['38.webp','Serigne Mouhamadou Moustapha Mbacké'],
  5:['1.jpeg',t('Inside the Grand Mosque of Touba','À l’intérieur de la Grande Mosquée de Touba','Biir jàkka ju mag ji ci Tuubaa')],
  6:['12.jpeg',mosque],
  8:['62.jpeg',t('Grand Magal in Detroit · 2026','Grand Magal à Detroit · 2026','Màggalu Detroit · 2026')]
 }
 const further={2:['./#history-bamba','Cheikh Ahmadou Bamba'],3:['./?chapter=khalif-1#discover',t('The eight Khalifs','Les huit khalifes','Xalifa yi juróom-ñett')],6:['./#magal',t('Grand Magal of Touba','Grand Magal de Touba','Màggalu Tuubaa')],7:['./#media',t('Listen to Khassidas','Écouter les khassaïdes','Déglu xasida yi')],8:['./#history-detroit',t('Our Detroit history','Notre histoire à Detroit','Sunu cosaan ci Detroit')]}
 const sections=chapters.map((c,j)=>{
  const h=escape(c.title[i]),date=escape(Array.isArray(c.date)?c.date[i]:c.date),p=c.paragraphs[i]
  if(!Array.isArray(p)||!p.length||!p.every(s=>typeof s==='string'&&s.length>0)||h==='undefined')throw Error('Missing chapter '+j)
  const image=photos[j],aside=[0,3].includes(j),extra=further[j]
  const photo=image?'<figure class="'+(aside?'portrait':'scene')+'"><a class="zoom" href="media/'+image[0]+'" aria-label="'+escape(image[1])+'"><img loading="lazy" src="media/'+image[0]+'" alt="'+escape(image[1])+'"><span aria-hidden="true">⤢</span></a><figcaption>'+escape(image[1])+'</figcaption></figure>':''
  return '<section id="'+ids[j]+'" tabindex="-1"><div class="stamp"><span>'+num(j)+'</span>'+date+'</div><h2>'+h+'</h2>'+(aside?photo:'')+p.map(text=>'<p>'+escape(text)+'</p>').join('\n')+(!aside?photo:'')+(extra?'<a class="related" href="'+extra[0]+'">'+extra[1]+' ↗</a>':'')+'</section>'
 }).join('\n')
 const contents=chapters.map((c,j)=>'<a href="#'+ids[j]+'"><b>'+num(j)+'</b><span>'+escape(c.title[i])+'</span></a>').join('\n')
 const slug=base+pages[i]
 const schema=JSON.stringify({'@context':'https://schema.org','@type':'Article',inLanguage:lang,headline:title,description:lead,image:base+'media/0.jpeg',mainEntityOfPage:slug,author:{'@type':'Organization',name:'Keur Serigne Touba Detroit',url:base}})
 const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Keur Serigne Touba Detroit</title>
<meta name="description" content="${escape(lead)}">
<meta name="theme-color" content="#033b31"><link rel="icon" href="mark192.png">
<link rel="canonical" href="${slug}">
${headLinks}
<link rel="alternate" hreflang="x-default" href="${base+pages[0]}">
<meta property="og:title" content="${title} · Keur Serigne Touba Detroit">
<meta property="og:description" content="${escape(lead)}">
<meta property="og:url" content="${slug}"><meta property="og:type" content="article">
<meta property="og:image" content="${base}media/0.jpeg"><meta property="og:image:alt" content="${mosque}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${schema}</script>
<link rel="stylesheet" href="reader.css"><script src="reader.js" defer></script>
</head><body id="top">
<header><a class="brand" href="./"><img src="media/9.png" alt="Khadimur Rassul Islamic Center of Michigan"><span>Keur Serigne Touba<small>Detroit</small></span></a>
<a class="return" href="./">← ${back}</a><a class="discover" href="./#discover">${related} ↗</a>
<nav class="languages" aria-label="${t('Language','Langue','Làkk')}">${pages.map((p,j)=>'<a lang="'+languages[j]+'" '+(i===j?'aria-current="page" ':'')+'href="'+p+'">'+languages[j].toUpperCase()+'</a>').join('')}</nav>
</header>
<main><div class="opening"><div class="words"><div class="bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div><div class="eyebrow">${t('Touba, Senegal','Touba, Sénégal','Tuubaa, Senegaal')} &nbsp; ✧ &nbsp; 1887</div>
<h1>${title}</h1>
<p>${lead}</p>
<a class="begin" href="#founding">${start} <span>↓</span></a>
</div><div class="arch">${rosette}<img fetchpriority="high" src="media/0.jpeg" alt="${mosque}" width="1280" height="960"></div></div>
<div class="tools"><div class="meter"></div>
<details id="jump"><summary>${tocTitle} <span>⌄</span></summary><nav>${contents}</nav></details>
<span class="pageName">${title}</span><span class="counter" aria-hidden="true">01 / 09</span>
<button id="size" aria-label="${t('Larger text','Agrandir le texte','Yaatal mbind mi')}" aria-pressed="false">A+</button>
<button id="mode" aria-label="${t('Night mode','Mode nuit','Guddi')}" aria-pressed="false">☾</button>
<button id="print">${t('Print','Imprimer','Móol')}</button>
<a href="#top" aria-label="${t('Back to top','Haut de page','Dellu ci kaw')}">↑</a>
</div>
<div class="pages"><aside><div class="eyebrow">${tocTitle}</div><nav>${contents}</nav></aside><article>${sections}</article></div>
</main>
<footer><span>Keur Serigne Touba · Detroit</span><a href="./#discover">${related} ↗</a><a href="./#visit">${t('Plan your visit','Préparer votre visite','Ganesi')} ↗</a>
<details><summary>${t('Photo credits','Crédits photographiques','Nataal yi')}</summary>${license}</details></footer>
<dialog><button aria-label="${t('Close','Fermer','Tëj')}">×</button><img alt=""><p></p></dialog></body></html>`
 const localized=lang==='en'?html:html.replaceAll('href="./#','href="./?lang='+lang+'#').replaceAll('href="./"','href="./?lang='+lang+'"').replaceAll('href="./?chapter=', 'href="./?lang='+lang+'&amp;chapter=')
 fs.writeFileSync(path.join(site,pages[i]),localized+'\n')
}
fs.writeFileSync(path.join(site,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['',...pages].map(page=>'  <url><loc>'+base+page+'</loc></url>').join('\n')+'\n</urlset>\n')

