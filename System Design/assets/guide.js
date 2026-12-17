const topics=mods.flatMap((m,i)=>m.items.map(t=>Object.assign(t,{i}))), $=x=>document.querySelector(x)
const paths={layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',save:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',menu:'M3 4h18v16H3z M9 4v16',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',down:'M6 9l6 6 6-6',circle:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',cube:'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',code:'M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 3l-4 18',db:'M4 6a8 3 0 1 1 16 0 8 3 0 1 1-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0',bolt:'M14 2L4 14h7l-1 8 10-12h-7z',chart:'M4 20V9m8 11V4m8 16v-7'}
const icon=(n,s=18)=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`
for(let [el,n] of Object.entries({logo:'layers',glass:'search',menu:'menu',sep:'right'}))$('#'+el).innerHTML=icon(n,el==='logo'?28:el==='sep'?14:18)
const groups=['All topics','Fundamentals','Real-world systems','Case studies'],group=i=>i<14?1:i<17?2:3
let progress={done:[],saved:[]},key='sd-guide-v1'
try{progress=JSON.parse(localStorage.getItem(key))||progress}catch{}
const has=(k,i)=>progress[k].includes(i),route=()=>location.hash.slice(1)||'home',mobile=()=>matchMedia('(max-width:900px)').matches
const art=`<div class=art><svg viewBox="0 0 350 200" fill="none" stroke-linejoin="round" aria-hidden="true"><defs>
<linearGradient id=top x2="1" y2="1"><stop stop-color="#326d60"/><stop offset="1" stop-color="#12342f"/></linearGradient>
<g id=box stroke="#68dfb7" stroke-width="1.2"><path fill="#183d34" d="M-33 0L0 17v33l-33-17Z"/><path fill="#102821" d="M33 0L0 17v33l33-17Z"/><path fill="url(#top)" d="M0-17L33 0 0 17-33 0Z"/><path opacity=".55" d="M-33 11L0 28l33-17M-33 22L0 39l33-17"/><path stroke-width="2.5" stroke-linecap="round" d="M-26 10l3 1.5m-3 9.5 3 1.5m-3 9.5 3 1.5"/></g></defs>
<g stroke="#40826f"><path stroke-dasharray="4 4" d="M4 110l172 87 171-87M8 90L174 7l168 84M175 0v200"/><path d="M0 150l72-36 103 52 103-52 72 36M0 84l72 36 103-52 103 52 72-36M108 198l67-32 68 32M2 50l68 34 106-53 104 53 68-34"/></g>
<g fill="#81f8cd">${[[122,95],[227,95],[175,166],[70,84],[280,84],[42,129],[307,129]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
<use href="#box" x="175" y="37"/><use href="#box" x="72" y="94"/><use href="#box" x="278" y="94"/><use href="#box" transform="translate(175 133) scale(.75)"/></svg></div>`
const search=$('#search'),main=$('main')
let tab=0,opened=new Set([0])
function action(k,id,large=false){
let yes=has(k,id),label=k==='done'?(yes?'Mark incomplete':'Mark complete'):(yes?'Remove bookmark':'Bookmark')
return `<button data-kind="${k}" data-id="${id}" title="${label}" aria-label="${label}" aria-pressed="${yes}" class="${large?'primary':'square '+(yes?k:'')}">${icon(k==='saved'?'save':yes?'check':'circle',19)}${large?label:''}</button>`
}
function row(t){return `<div class=line>${action('done',t.id)}<a href="#${t.slug}">${t.title}</a>${action('saved',t.id)}${icon('right',15)}</div>`}
function section(m,i,items,force){
let open=force||opened.has(i)
return `<section id="mod${i}"><button class="head ${open?'open':''}" aria-expanded="${open}" data-mod="${i}"><span class=tile>${icon('cube code db grid bolt layers db layers search chart bolt grid layers chart code cube layers book'.split(' ')[i],23)}</span><span><small>MODULE ${m.num}</small><strong>${m.name}</strong></span><span class=count>${items.length} topic${items.length===1?'':'s'}</span>${icon('down')}</button><div ${open?'':'hidden'}>${items.map(row).join('')}</div></section>`
}
function status(){
let n=progress.done.length
$('#bar').style.width=n/2+'%'
$('#total').textContent=n+' / 200 complete'
$('#savedcount').textContent=progress.saved.length
let complete=0
$('#percent').textContent=(100*n/topics.length)+'%'
$('#segments').setAttribute('aria-valuenow',n)
$('#segments').innerHTML=mods.map(m=>{
const count=m.items.filter(t=>has('done',t.id)).length
if(count===m.items.length)complete++
return '<span title="'+m.name+' · '+count+' / '+m.items.length+' complete" style="--fill:'+100*count/m.items.length+'%"></span>'
}).join('')
$('#finished').textContent=complete+' / '+mods.length+' modules'
const left=topics.length-n
$('#remaining').textContent=left===0?'All done':left+' topic'+(left===1?'':'s')+' left'
}
const lessons=[],loading=new Map()
function registerModule(i,entries){
  const m=mods[i]
  for (const {id,note,q,lesson,exercise,resources} of entries){
    Object.assign(topics[id],{note,q,exercise,resources})
    lessons[id]=lesson
  }
  m.loaded=true
}
function loadModule(i){
  if(mods[i].loaded)return Promise.resolve()
  if(loading.has(i))return loading.get(i)
  const file='System Design/modules/'+mods[i].folder+'/lessons.js'
  const p=new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src=file
    script.onload=()=>mods[i].loaded?resolve():reject(Error(file))
    script.onerror=()=>reject(Error(file))
    document.head.append(script)
  }).catch(error=>{loading.delete(i);throw error})
  loading.set(i,p)
  return p
}
let revision=0
function draw(){
  const token=++revision
  const t=topics.find(x=>x.slug===route())
  const needed=search.value.trim()?mods.map((m,i)=>i):t?[t.i]:[]
  if(needed.every(i=>mods[i].loaded)){renderPage();return}
  main.innerHTML='<p class="empty" role="status">Opening study material…</p>'
  Promise.all(needed.map(loadModule)).then(()=>{
    if(revision===token)renderPage()
  }).catch(e=>{
    if(revision!==token)return
    main.innerHTML='<h1 class="sub">Module unavailable</h1><p id="missing"></p><button class="primary" style="margin-top:18px" onclick="draw()">Try again</button>'
    $('#missing').textContent='Keep the System Design folder beside this HTML file. Check '+e.message
  })
}
function moreStudy(t){
  const [title,prompt,solution]=t.exercise
  return `<section class="challenge"><small>APPLY THE CONCEPT</small><h2>${title}</h2><p>${prompt}</p>
  <details><summary><span>Work through the solution</span><span>Hide solution</span></summary><p>${solution}</p></details></section>
  <div class="deeper"><h2>Go deeper</h2><p>Online resources · Opens in a new tab</p>
  ${t.resources.map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><span class="kind">${url.includes('youtube.com')?'▶ YouTube':'Reading'}</span><span>${name}</span><span aria-hidden="true">↗</span></a>`).join('')}
  </div>`
}
const fmt=x=>x.toLocaleString('en-US',{maximumFractionDigits:3})
const labs={
3:['Followers',1000,100000,50000,1000,x=>fmt(x*20)+' inbox writes per day at 20 posts/day'],
5:['Stored copies',1,6,3,1,x=>fmt(x*259.2)+' GB over 30 days at 8.64 GB/day, before overhead'],
6:['Requests per second',10,500,200,10,x=>fmt(x*.1)+' concurrent requests on average at 100 ms each, using '+fmt(x*.002)+' CPU cores at 2 ms of CPU per request'],
7:['Lock duration in ms',1,100,10,1,x=>fmt(1000/x)+' updates/s maximum on one serialized row'],
11:['Edge hit rate (%)',0,100,90,1,x=>fmt(2000*(1-x/100))+' GB from origin, with 2,000 GB delivered to users'],
22:['Items in a batch',1,100,100,1,x=>fmt((5+.1*x)/x)+' ms per item, excluding the wait to fill the batch'],
23:['Consumer rate per second',100,1000,500,10,x=>x>=800?'No sustained buildup at 800 items/s':fmt(3000/(800-x))+' seconds to fill 3,000 slots at 800 arrivals/s'],
24:['Independent calls',1,200,10,1,x=>fmt(100*(1-.99**x))+'% chance at least one call misses the deadline when each has a 1% risk'],
35:['Reads served by followers (%)',0,100,80,1,x=>fmt(10000-100*x)+' primary reads/s plus 500 writes/s'],
44:['Counter buckets',1,64,16,1,x=>fmt(80000/x)+' writes/s per bucket on average, with '+x+' values to sum'],
48:['Sequence bits',1,20,12,1,x=>fmt(2**x)+' IDs per worker per tick. Increasing this field leaves fewer bits for time or workers.'],
58:['Cache hit rate (%)',0,100,99,.1,x=>fmt(500*(100-x))+' origin reads/s at 50,000 total. '+(x<96?'Over the 2,000/s limit.':'Within the 2,000/s limit.')],
64:['Voting members',1,11,5,1,x=>Math.floor(x/2+1)+' votes required. Can lose '+Math.floor((x-1)/2)+' members and still reach a majority.'],
72:['Bytes per index entry',16,128,40,1,x=>x+' GB per billion entries, excluding allocator overhead'],
78:['Live data in a 100 MB segment (MB)',0,99,90,1,x=>fmt(x/(100-x))+' bytes copied per byte reclaimed'],
83:['Write amplification',1,20,5,1,x=>fmt(500/x)+' MB/s theoretical client throughput for a 500 MB/s device'],
95:['New jobs per second',0,200,120,1,x=>x>=150?(x===150?'Queue remains at 900 jobs.':'Queue grows by '+(x-150)+' jobs/s.'):fmt(900/(150-x))+' seconds to drain 900 jobs at 150 completions/s'],
105:['Matching documents out of 1,000',1,1000,50,1,x=>'IDF = ln(1,000 / '+x+') = '+fmt(Math.log(1000/x))],
106:['Term occurrences',1,40,10,1,x=>'BM25 frequency factor = '+fmt(2.2*x/(x+1.2))+' at average length and k1 = 1.2'],
122:['Register count as a power of two',6,18,10,1,x=>fmt(2**x)+' registers, approximately '+fmt(104/Math.sqrt(2**x))+'% relative standard error'],
128:['Sample size',1,1000,10,1,x=>fmt(x/10)+'% inclusion probability for each of 1,000 records'],
131:['Frames per second',1,60,10,1,x=>fmt(x*100000)+' logical deliveries/s to 100,000 viewers'],
148:['False-positive rate (%)',0,10,1,.1,x=>fmt(x*100)+' unseen candidates suppressed on average out of 10,000'],
155:['Network throughput (Mb/s)',1,16,4,.5,x=>fmt(24/x)+' s per 4-second segment. Buffer change '+(x>6?'+':'')+fmt(4-24/x)+' s per segment.'],
162:['Bad events per million',0,2000,750,10,x=>fmt(Math.abs(1000-x))+(x>1000?' events over the 99.9% budget':' events left in the 99.9% budget')],
166:['Shadow traffic (%)',0,100,1,1,x=>fmt(50*x)+' extra reads/s at 5,000 live reads/s'],
174:['Characters per short code',3,8,7,1,x=>fmt(62**x)+' possible base-62 codes'],
176:['Edge hit rate (%)',0,100,99,.1,x=>fmt(1000*(100-x))+' origin lookups/s for 100,000 redirects/s'],
190:['Average bitrate (Mb/s)',.5,20,4,.5,x=>fmt(x*.45)+' GB per viewer per hour before overhead'],
194:['Daily uploads in millions',1,20,1,1,x=>fmt(x*3)+' TB/day for 3 MB originals, excluding derivatives']
}
function lab(i){
if(!labs[i])return ''
const [name,min,max,val,step,calc]=labs[i]
return `<div class="lab"><small class=green>TRY THE NUMBERS</small><label>${name}<b>${fmt(val)}</b><input type="range" min="${min}" max="${max}" value="${val}" step="${step}" data-lab="${i}"></label><output>${calc(val)}</output></div>`
}
main.addEventListener('input',e=>{
let el=e.target,i=el.dataset.lab
if(i===undefined)return
el.previousElementSibling.textContent=fmt(+el.value)
el.closest('.lab').querySelector('output').textContent=labs[i][5](+el.value)
})
function teaching(t){
let [heading,example,answer]=lessons[t.id]
return `<h2>${heading}</h2><p class="explain">${example}</p>${lab(t.id)}
<section><small class=green>DESIGN QUESTION</small><p>${t.q}</p>
<details><summary><span>Show answer</span><span>Hide answer</span></summary><p>${answer}</p></details></section>
`
}

function lesson(t){
let m=mods[t.i],p=topics[t.id-1],n=topics[t.id+1]
return `<article><div class=flex><a class=green href="#m${t.i}">${icon('left',16)}${m.name}</a><span style="margin-left:auto">${action('saved',t.id)}</span></div>
<h1>${t.title}</h1><p>${t.note}</p>${teaching(t)}${moreStudy(t)}
<div class=flex>${action('done',t.id,true)}<span class=count>Topic ${t.id+1} of 200</span></div><div class="foot flex">
${p?`<a href="#${p.slug}">${icon('left')}${p.title}</a>`:'<span></span>'}
${n?`<a href="#${n.slug}">${n.title}${icon('right')}</a>`:'<a href="#home">Overview</a>'}</div></article>`
}
function renderPage(){
let r=route(),q=search.value.trim().toLowerCase(),t=topics.find(x=>x.slug===r),idx=t?.i??mods.findIndex((_,i)=>r==='m'+i),saved=r==='saved',home=!q&&!saved&&idx<0
let title=q?'Search results':saved?'Bookmarks':idx>=0?mods[idx].name:'Overview'
document.title=title+' · System Design'
$('#crumb').textContent=title
$('#links').innerHTML=`<a href="#home" class="${home?'on':''}">${icon('grid')}Overview</a><a href="#saved" class="${saved&&!q?'on':''}">${icon('save')}Bookmarks<span class=count id=savedcount></span></a>`
let nav=$('nav'),pos=nav.scrollTop
nav.innerHTML=mods.map((m,i)=>([0,14,17].includes(i)?`<small>${groups[group(i)]}</small>`:'')+`<a href="#m${i}" class="${!q&&idx===i?'on':''}"><span>${m.num}</span>${m.name}</a>`).join('')
nav.scrollTop=pos
status()
if(t&&!q){document.title=t.title+' · System Design';main.innerHTML=lesson(t);return}
let content='',count=0
mods.forEach((m,i)=>{
if(!q&&(home&&tab&&tab!==group(i)||idx>=0&&idx!==i))return
let items=m.items.filter(x=>q?q.split(/\s+/).every(w=>(m.name+' '+x.title+' '+x.slug+' '+x.note+' '+x.q+' '+lessons[x.id].join(' ')+' '+x.exercise.join(' ')+' '+x.resources.map(r=>r[0]).join(' ')).toLowerCase().includes(w)):!saved||has('saved',x.id))
if(items.length){count+=items.length;content+=section(m,i,items,!home)}
})
main.innerHTML=(home?`<div class=hero>${art}<h1>System Design</h1><p>Explore the building blocks of distributed systems, then apply them to real-world designs and case studies.</p><div class=stats><span>${icon('layers')}18 modules</span><i></i><span>${icon('book')}200 topics</span></div></div><div class=tabs>${groups.map((x,i)=>`<button data-tab="${i}" class="${tab===i?'active':''}">${x}</button>`).join('')}</div>`:`<h1 class=sub>${title}${q?' · '+count:''}</h1>`)+(content||`<p class=empty>${q?'No matching topics. Try a shorter search.':'Use the bookmark icon on a topic to save it here.'}</p>`)+(home?'<footer>Topic index based on <a href="https://fanout.sh/system/overview" target="_blank" rel="noopener">Fanout</a>. 200 lessons · 400 solved questions · 30 interactive examples. Videos and further reading require internet access.</footer>':'')
}
function navigate(){
search.value=''
if(mobile())document.body.classList.remove('toggle')
if(route()==='home'){tab=0;opened=new Set([0])}
draw();scrollTo(0,0)
}
window.onhashchange=navigate
$('#menu').onclick=$('#shade').onclick=$('#close').onclick=()=>document.body.classList.toggle('toggle')
document.onclick=e=>{
let a=e.target.closest('a'),b=e.target.closest('button')
if(a&&a.hash==='#'+route()){e.preventDefault();navigate()}
if(!b)return
let {kind,id,mod,tab:v}=b.dataset
if(kind){
id=+id
progress[kind]=has(kind,id)?progress[kind].filter(x=>x!==id):[...progress[kind],id]
try{localStorage.setItem(key,JSON.stringify(progress))}catch{$('#total').title='Progress available only in this session'}
if(kind==='saved'&&route()==='saved'&&!search.value){draw();return}
status();b.outerHTML=action(kind,id,b.classList.contains('primary'))
}else if(mod!==undefined){
let open=b.classList.toggle('open')
b.nextElementSibling.hidden=!open;b.setAttribute('aria-expanded',open)
if(route()==='home'&&!search.value)open?opened.add(+mod):opened.delete(+mod)
}else if(v!==undefined){tab=+v;opened=new Set([[0,0,14,17][tab]]);draw();$('.active').scrollIntoView({block:'nearest',inline:'nearest'})}
}
search.oninput=()=>{draw();scrollTo(0,0)}
document.onkeydown=e=>{
if(e.key==='/'&&document.activeElement!==search&&!e.ctrlKey&&!e.metaKey){e.preventDefault();document.body.classList.toggle('toggle',mobile());search.focus()}
if(e.key==='Escape'){search.value='';search.blur();draw();if(mobile())document.body.classList.remove('toggle')}
if(e.key==='Enter'&&document.activeElement===search){search.blur();if(mobile())document.body.classList.remove('toggle')}
}
navigate()