const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
const file='touba/gallery.json'
let cache={youtube:[],instagram:[]}
if(fs.existsSync(file))cache=JSON.parse(fs.readFileSync(file,'utf8'))
const local=s=>/d[eé]troit|michigan/i.test(s||'')
const sorted=a=>a.sort((x,y)=>Date.parse(y.date)-Date.parse(x.date))
const merge=(a,b)=>sorted([...new Map([...a,...b].map(v=>[v.id,v])).values()])
async function request(url,options={}){
 const r=await fetch(url,{...options,signal:AbortSignal.timeout(16000),redirect:'error'})
 if(!r.ok)throw Error('HTTP '+r.status)
 return r
}
async function youtube(){
 const xml=await (await request('https://www.youtube.com/feeds/videos.xml?channel_id=UC3f9WrLWvb4ovcaGChoYodg')).text()
 if(!xml.includes('<feed')||!xml.includes('</feed>'))throw Error('Invalid feed')
 return xml.split('<entry>').slice(1).map(s=>({
 id:s.match(/<yt:videoId>([^<]+)/)?.[1],
 title:s.match(/<title>([^<]+)/)?.[1]?.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#39;',"'"),
 date:s.match(/<published>([^<]+)/)?.[1]
 })).filter(x=>/^[\w-]{11}$/.test(x.id||'')&&local(x.title)&&Date.parse(x.date))
}
async function instagram(){
 const token=process.env.INSTAGRAM_TOKEN
 const headers={Authorization:'Bearer '+token}
 const get=async endpoint=>(await request('https://graph.instagram.com/'+endpoint,{headers})).json()
 const account=await get('me?fields=username')
 if(account.username?.toLowerCase()!=='dahira_touba_michigan')throw Error('Wrong profile')
 let result=[],after=''
 for(let page=0;page<10;page++){
 const obj=await get('me/media?fields=caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=50'+after)
 if(!Array.isArray(obj.data))throw Error('Invalid Instagram response')
 for(const row of obj.data){
 const match=row.permalink?.match(/^https:\/\/www\.instagram\.com\/(?:[\w.]+\/)?(p|reel)\/([\w-]+)/)
 const image=row.media_type==='VIDEO'?row.thumbnail_url:row.media_url
 if(!match||!image?.startsWith('https://')||!local(row.caption)||!Date.parse(row.timestamp))continue
 result.push({id:match[2],kind:match[1],image,date:row.timestamp,title:row.caption.trim().split('\n')[0].slice(0,70),flyer:/#flyer\b/i.test(row.caption)})
 }
 if(!obj.paging?.next||!obj.paging.cursors?.after)break
 after='&after='+encodeURIComponent(obj.paging.cursors.after)
 }
 return sorted(result)
}
let busy=false
async function refresh(){
 if(busy)return
 busy=true
 try{
 await Promise.all([['youtube',youtube],['instagram',instagram]].map(async ([name,fn])=>{
 if(name==='instagram'&&!process.env.INSTAGRAM_TOKEN){return}
 try{
 const rows=await fn()
 if(name==='youtube')rows=rows.filter(v=>!cache[name].some(old=>old.id===v.id));cache[name]=name==='youtube'?merge(cache[name],rows):rows
 console.log(name,cache[name].length,'local posts')
 }catch{console.warn(name,'refresh failed. Keeping previous results.')}
 }))
 fs.writeFileSync(file+'.tmp',JSON.stringify(cache),{mode:0o600})
 fs.renameSync(file+'.tmp',file)
 }finally{busy=false}
}
refresh()
