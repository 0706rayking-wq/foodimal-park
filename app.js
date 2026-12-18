const bodyScale=[
 1.19,.88,1.15,.76,.72,
 .98,.54,.93,.67,1.16,
 .74,.86,1.23,.75,.75,
 .55,1.15,1.12,.92,.83,
 .99,1.25,1.04,1.7,.78
]
const glyphs=['🗺️','🍓','📖','🏝️','🎒','🔎','☀️','🌧️','❄️','🌷','🌲','⛲','🪑','🏡','🍄','🛝','🪴','🌿','🍎','🌽','🍇','🔴','🫧','🎈','⚙','💤','♥']
const labels=['鬱金香','松樹','噴泉','木椅','草莓屋','蘑菇','溜滑梯','盆栽']
function art(i){
 return '<b aria-hidden="true" class="art art'+i+'" style="background-image:url(paint'+Math.floor(i/9)+'.webp);background-position:'+i%3*50+'% '+Math.floor(i%9/3)*50+'%"></b>'
}
function ink(str){return glyphs.reduce((v,g,i)=>v.includes(g)?v.replaceAll(g,art(i)):v,str)}
const names="泡芙暴龍 葡萄綿羊 巧克力小鹿 杯子蛋糕小兔 草莓蛋糕捲蝸牛 漢堡烏龜 鑫鑫腸小雞 爆米花豬 玉米螳螂 番茄乳牛 果凍青蛙 蘋果小蛇 鳳梨鱷魚 地瓜螃蟹 甜筒寄居蟹 馬卡龍金魚 糖果粉紅鯊 披薩魟魚 火龍果章魚 金針菇花園鰻 提拉米蘇海豹 鮭魚壽司北極熊 大白菜翻車魚 可樂鯨魚 咖啡水母".split(" ")
const bios="聞到草莓就忘了生氣，嘴角還掛著卡士達。 害羞時縮進葡萄裡，只露出兩顆眼睛。 最怕角上的巧克力曬融，午睡總挑樹蔭。 聽到紙杯沙沙響，長耳朵就豎起來。 沿著奶油小徑慢慢爬，從不急著回家。 走到一半就睡著，醒來背上常多了乘客。 喜歡排隊，常跟著漢堡烏龜去散步。 興奮時打個噴嚏，就爆出一朵玉米花。 站在玉米田裡，連朋友也找不到牠。 尾巴輕輕一甩，就能把午後的蒼蠅趕走。 雨點落下時，最愛和池塘比誰彈得高。 把身子繞回果核，假裝是一顆完整的蘋果。 看起來很威風，卻怕弄亂頭頂的葉子。 倒著挖洞，偶爾會把自己埋住。 把撿到的小貝殼藏在甜筒深處。 每天對著水面整理尾鰭。 有一口尖牙，卻只想輕輕蹭你的手。 順著海流滑翔，偶爾翻面曬曬餅皮。 八條腕足各有主意，玩球時總搶成一團。 風一吹就一起搖頭，從不落單。 翻個身就能在雪地印出可可色的圓圈。 背著鮭魚片滑過冰面，總忘記煞車。 隨波漂流，遠看像一片迷路的菜葉。 心情好時，頭頂會噴出一串汽水泡。 沿著陽光漂浮，留下淡淡咖啡香。".split(" ")
const islands="甜點森林 豐收牧場 果香沼澤 糖果珊瑚海 奶霜極地 我的島嶼".split(" ")
const foods=['🍓 草莓','🍎 蘋果','🌽 玉米','🍇 葡萄'],fav=[0,3,1,0,0,1,2,2,2,1,3,1,1,2,0,0,3,2,1,2,0,1,2,3,0]
const toys=['🔴 小皮球','🫧 泡泡機','🎈 氣球'],furn=['🌷','🌲','⛲','🪑','🏡','🍄','🛝','🪴']
const key='foodimal-v1', portrait=matchMedia('(orientation:portrait)'),rand=n=>Math.floor(Math.random()*n)
let state={bond:Array(25).fill(0),seen:[],house:[],items:[],stock:[8,8,8,8],eco:matchMedia('(prefers-reduced-motion:reduce)').matches,climate:0,area:0,theme:5}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{note.textContent='無法儲存，請到設定匯出進度'}}
let group=[],near=false,tool=null,chosen=0,rain=0,t=0,last=0,elapsed=0,eventTime=22
const msg=s=>note.innerHTML=ink(s)
const btn=(label,fn,on=false)=>'<button class="'+(on?'on':'')+'" onclick="'+fn+'">'+label+'</button>'
const grid=arr=>'<div class="grid">'+arr.join('')+'</div>'
function show(h,body){content.innerHTML='<h2>'+art(17)+h+'</h2>'+ink(body);if(!panel.open)panel.showModal();panel.scrollTop=0}
const icon=i=>'<img alt="" src="t'+i+'.webp?v=6">'
const pic=i=>i===3?'reef.webp':i?'b'+i+'.webp':portrait.matches?'tall.webp':'wide.webp'
const aquatic=id=>id>=15&&id!==20&&id!==21
let deep=false,diving=false
function layout(){
 let bg=state.area===5?state.theme:state.area
 scene.classList.toggle('square',!!bg&&!deep)
 world.classList.toggle('ocean',deep);world.style.setProperty('--view','url('+pic(bg)+')');world.classList.toggle('squareView',!!bg&&!deep);scene.style.backgroundImage='url('+(deep?(state.area===4?'polar.webp':'reef.webp'):pic(bg))+')'
 scene.style.transform=near?(deep?'scale(1.12)':'scale(1.32)'):''
 lens.innerHTML=art(5)+(near?'全景':'近看')
}
portrait.onchange=layout
function zoom(){near=!near;layout()}
function climate(){
 rain=state.climate||[1,1,2,1,3][(Math.floor(Date.now()/600000)+state.area)%5]
 weather.innerHTML=ink(deep?'🫧 海中 ⚙':['','☀️','🌧️','❄️'][rain]+' 白天 ⚙')
 sky.innerHTML=state.eco?'':deep?Array.from({length:12},(_,i)=>'<b style="left:'+rand(100)+'%;animation-delay:-'+rand(12)+'s;animation-duration:'+(7+rand(7))+'s"></b>').join(''):Array.from({length:rain>1?18:0},(_,i)=>'<b style="left:'+rand(100)+'%;animation-delay:-'+rand(50)/10+'s;animation-duration:'+(rain===2?1:6)+'s">'+(rain===2?'╱':rain===3?'❄':'✧')+'</b>').join('')
}
setInterval(()=>{if(!document.hidden)climate()},60000)
function enter(k,all=false,dive=false){
 panel.close();state.area=k;tool=null;near=false;place.textContent=islands[k]
 let ids=k===5?[...state.house]:Array.from({length:5},(_,i)=>5*k+i)
 let mixed=ids.some(aquatic)&&ids.some(i=>!aquatic(i))
 deep=k===3||mixed&&dive||ids.length>0&&ids.every(aquatic)
 diving=mixed
 diveBtn.hidden=!mixed
 diveBtn.textContent=deep?'回到岸上':'潛入海中'
 if(mixed)ids=ids.filter(i=>aquatic(i)===deep)
 if(k===2)ids=[11,10,12,13,14]
 if(k!==2&&k!==3&&!all&&ids.length===5&&k!==5&&state.seen.includes(k*5))ids.splice(1+rand(4),1)
 layout();climate()
 group=[];pets.replaceChildren();drawDecor()
 let spots=[[50,56],[25,48],[75,48],[33,65],[68,65]]
 if(portrait.matches)spots=[[50,54],[23,46],[77,46],[26,61],[74,61]]
 if(deep)spots=[[51,52],[25,32],[74,35],[31,66],[74,65]]
 if(!deep&&ids.length===2)spots=[[33,55],[67,56]]
 ids.forEach((id,i)=>{
  if(!state.seen.includes(id))state.seen.push(id)
  let el=document.createElement('button');el.className='pet';el.style.setProperty('--body',bodyScale[id]);el.setAttribute('aria-label',names[id])
  let [x,y]=spots[i];if(deep&&ids.includes(23)){[x,y]=id===23?[50,54]:[[23,30],[76,32],[28,69],[72,69]][ids.filter(v=>v!==23).indexOf(id)]}if(id===19){x=portrait.matches?55:60;y=80;el.classList.add('eel')}
  el.innerHTML='<span style="background-image:url(a'+id+'.webp?v=6)"></span><em></em>'
  let p={id,el,x,y,base:x,depth:y,goal:x+(i%2?5:-5),energy:55+rand(45),food:50+rand(50),mood:65,action:id===19||i&&!deep?'idle':'walk',age:0,duration:2+rand(5),flip:false}
  el.onclick=e=>{if(tool?.kind==="furn")return;e.stopPropagation();interact(p)}
  pets.append(el);group.push(p);measureDecor();paint(p)
 })
 save();msg(deep?'點水中任一處，帶牠游過去':ids.length?'點居民摸摸牠，點空地帶牠散步':'從圖鑑邀請五顆心的朋友入住')
}
function act(p,a,d=3){p.action=a;p.age=0;p.duration=d}
function bond(p,d){state.bond[p.id]=Math.min(5,state.bond[p.id]+d);p.mood=100;save()}
function interact(p){
 if(p.pair){let {a,b,ay,by}=p.pair;a.y=ay;b.y=by;a.pair=b.pair=null;act(a,'idle');act(b,'idle')}
 p.pending=null;chosen=p.id
 if(tool?.kind==='furn')return msg('點空地擺設，點已放好的家具收回')
 let n=names[p.id]
 if(tool?.kind==='food'){
  let f=tool.id;if(!state.stock[f]){tool=null;return msg('背包裡可以再採收')}
  state.stock[f]--;p.food=100;bond(p,f===fav[p.id]?2:1);act(p,'eat',3)
  p.snack=f;msg(n+'吃了'+foods[f]+(f===fav[p.id]?'，是最愛！':''))
 }else if(tool?.kind==='toy'){
  p.toy=tool.id;act(p,'play',4);bond(p,1);msg(n+'在玩'+toys[p.toy])
 }else{
  bond(p,1);act(p,'happy',2);msg(n+'　'+'♥'.repeat(state.bond[p.id])+(state.bond[p.id]===5?'　可入住我的島':''))
 }
 tool=null
}
function move(p,x,y){if(p.id===19){if(p.pending){let old=tool;tool=p.pending;interact(p);tool=old}else act(p,'peek',3);return}if(p.pair){let {a,b,ay,by}=p.pair;a.y=ay;b.y=by;a.pair=b.pair=null;act(a,'idle');act(b,'idle')}if(deep)p.dest=Math.max(30,Math.min(73,y??p.depth+rand(11)-5));let edge=p.id===23?26:18;p.goal=Math.max(edge,Math.min(100-edge,x));act(p,'walk',20)}
scene.onclick=e=>{
 const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100
 if(tool?.kind==='furn'){
  if(!placeItem(tool.id,x,y)){tool=null;return msg('空間不足，請先收回一件家具')}
  tool=null;return msg('點家具即可收回')
 }
 let p=group.find(p=>p.id===chosen)||group[0];if(!p)return
 if(tool){p=group.slice().sort((a,b)=>score(a,x)-score(b,x))[0];p.pending=tool;tool=null;move(p,x,y);msg(names[p.id]+'正在靠近');return}
 p.pending=null;move(p,x,y);msg(p.id===19?'花園鰻縮回沙洞裡了':names[p.id]+'出發了')
}
function score(p,x){return Math.abs(p.x-x)+(tool.kind==='food'?(p.food/10-(fav[p.id]===tool.id?12:0)):0)}

let obstacles=[]
function depthIndex(y){return Math.round(y*100)}
function measureDecor(){
 const w=scene.clientWidth,h=scene.clientHeight
 obstacles=Array.from(decor.children,(node,i)=>{
  const [,x,y]=state.items[i],size=node.offsetWidth
  return {x,y,w:100*size/w,h:100*size/h}
 })
 for(const p of group){
  p.fw=100*p.el.offsetWidth/w;p.fh=100*p.el.offsetHeight/h
 }
}
new ResizeObserver(measureDecor).observe(scene)
function drawDecor(){
 decor.replaceChildren()
 if(state.area===5&&!deep)state.items.forEach(([id,x,y],i)=>{
  const node=document.createElement('button')
  node.className='item';node.setAttribute('aria-label','收回'+labels[id])
  Object.assign(node.style,{left:x+'%',top:y+'%',zIndex:depthIndex(y)})
  node.innerHTML=art(9+id)
  node.onclick=e=>{
   if(tool?.kind==='furn')return
   e.stopPropagation();state.items.splice(i,1);drawDecor();save();msg('已收回'+labels[id])
  }
  decor.append(node)
 })
 measureDecor()
}
function placeItem(id,x,y){
 if(state.items.length>=12)return
 const probe=document.createElement('button')
 probe.className='item';probe.innerHTML=art(9+id);decor.append(probe)
 const w=100*probe.offsetWidth/scene.clientWidth,h=100*probe.offsetHeight/scene.clientHeight
 probe.remove()
 const margin=Math.max(portrait.matches?11:6, (100-100/1.32)/2*(near?1:0))+w*.45
 let best=null,cost=Infinity
 for(let b=43;b<=67;b+=1)for(let a=Math.ceil(margin);a<=100-margin;a++){
  const d=(x-a)**2+1.2*(y-b)**2
  if(d>=cost)continue
  if(obstacles.some(o=>Math.abs(o.x-a)<.46*(w+o.w)&&b>o.y-o.h*.78&&b<o.y+h*.78))continue
  if(group.some(p=>Math.abs(p.x-a)<.43*(w+p.fw)&&b>p.drawY-p.fh*.78&&b<p.drawY+h*.83))continue
  best=[id,a,b];cost=d
 }
 if(!best)return false
 state.items.push(best);drawDecor();save();return true
}
// Offset the rendered walking lane near a footprint, including during social actions.
function ground(p){
 let y=p.y
 for(const o of obstacles){
  const distance=Math.abs(o.x-p.x)/(.38*(o.w+p.fw))
  if(distance>=1.55)continue
  const shift=Math.min(1,(1.55-distance)/.55)
  const gap=Math.min(7,.14*(o.h+p.fh))
  const front=o.y+gap
  if(p.y>=o.y-gap && p.y<front && front<=70)
   y=Math.max(y,p.y+(front-p.y)*shift)
  else if(front>70 && p.y>o.y-gap)
   y=Math.min(y,p.y+(o.y-gap-p.y)*shift)
 }
 return y
}
function paint(p){
 const {el,id,action:a,age:u}=p,swim=id>=15&&id!==21&&id!==20
 let f=0,dy=0,s=''
 if(id===24){
  const floating=a==='walk'||a==='idle'
  if(el.classList.contains('floating')!==floating)el.classList.toggle('floating',floating)
  if(floating){
   const phase=t*2*Math.PI/4.32,frame=Math.floor(t/.12)%36
   el.style.left=p.x+'%';p.drawY=ground(p);el.style.top=p.drawY+'%';el.style.zIndex=depthIndex(p.drawY)
   el.firstChild.style.backgroundPosition=(frame%6*20)+'% '+(Math.floor(frame/6)*20)+'%'
   el.firstChild.style.transform='translate('+6*Math.sin(phase)+'%,'+15*Math.sin(phase)+'%)'
   el.lastChild.textContent='';el.lastChild.dataset.mark=''
   return
  }
 }
 if(a==='walk')f=1+Math.floor(u*(id===4?2:swim?4:6))%4
 if(a==='walk'||a==='idle'){
  if(id===17) f=1+Math.floor(t*2.5)%4
  if(id===18) f=[1,0,2,3,2,0,4,1][Math.floor(t/.44)%8]
 }
 if(a==='sleep'){f=5;s='💤';dy=Math.sin(u*2)*1.4}
 if(a==='play'){f=p.toy?7:u%1<.65?6:0;s=['','🫧','🎈'][p.toy||0];dy=-Math.abs(Math.sin(u*3.14))*5}
 if(a==='happy'){f=7;dy=-Math.abs(Math.sin(u*5))*16}
 if(a==='eat'){f=p.snack?0:u%1.2<1?8:0;s=foods[p.snack||0].split(' ')[0];dy=Math.sin(u*10)*2}
 if(id===4)dy=0
 el.lastChild.style.transform=a==='eat'?'translate('+(p.flip?29:-29)+'%,'+(30+Math.sin(u*9)*5)+'%) scale('+(1-u/4)+')':''
 if(id===19){
 f=a==='play'?6:a==='eat'?(p.snack?0:8):a==='happy'?7:0
 dy=a==='sleep'?55:a==='peek'?45*Math.sin(u*Math.PI/3):a==='happy'?0:5+4*Math.sin(t*1.3)
 el.firstChild.style.transform='translateY('+dy+'%) rotate('+(Math.sin(t*1.3)*5)+'deg)'
 }else if(id===18)dy+=Math.sin(t*1.78)*15
 else if(id===17)dy+=Math.sin(t*1.25)*10
 else if(swim)dy+=Math.sin(t*1.4+id)*7
 el.style.left=p.x+'%';p.drawY=ground(p);el.style.top=p.drawY+'%';el.style.zIndex=depthIndex(p.drawY)
 el.firstChild.style.backgroundPosition=(f%3)*50+'% '+Math.floor(f/3)*50+'%'
 if(id===18)el.firstChild.style.transform='translate('+Math.sin(t*.95)*8+'px,'+dy+'px)'
 else if(id!==19)el.firstChild.style.transform='translateY('+dy+'px) scaleX('+(p.flip?-1:1)+')'
 if(el.lastChild.dataset.mark!==s){el.lastChild.dataset.mark=s;el.lastChild.innerHTML=ink(s)}
}

function update(p,dt){
 p.age+=dt
 const a=p.action
 p.food-=dt*.74;p.energy=Math.min(100,p.energy+dt*(a==='sleep'?10:-.85));p.mood-=dt*.6
 if(a==='walk'&&p.id!==19){
  let delta=p.goal-p.x;if(Math.abs(delta)>.01)p.flip=delta>0
  let step=dt*(p.id===23?4:p.id===24?2:p.id===18?2.4: p.id===17?8.4:[4,5,19].includes(p.id)?3.5:7)
  p.x+=Math.sign(delta)*Math.min(step,Math.abs(delta))
  let rise=deep?(p.dest??p.depth)-p.y:0;
  if(p.id===17||p.id===18)step*=.76
  p.y+=Math.sign(rise)*Math.min(step,Math.abs(rise));if(Math.abs(delta)<=step&&Math.abs(rise)<=step){
   act(p,'idle',deep?1:2+rand(4))
   if(p.pending){let old=tool;tool=p.pending;p.pending=null;interact(p);tool=old}
  }
 }else if(p.age>p.duration){
  if(a!=='idle')act(p,'idle',1+rand(4))
  else if(p.food<25){p.food=95;p.snack=fav[p.id];act(p,'eat')}
  else if(p.energy<24||rand(13)===0){p.energy=30;act(p,'sleep',7)}
  else if(p.mood<35||rand(p.id===10&&rain===2?2:6)===0){p.mood=90;p.toy=0;act(p,'play')}
  else if(p.id===23)move(p,p.x<50?71:29,48+rand(10))
  else if(p.id===24)move(p,48+rand(25),p.y>47?34:61)
  else if(p.id===18)move(p,28+rand(44),37+rand(29))
  else move(p,deep?(p.x<50?58+rand(23):20+rand(23)):p.base+rand(15)-7)
 }
 paint(p)
}
function social(){
 let pairs=[[0,1,'泡芙暴龍追著葡萄綿羊跑！'],[2,3,'小鹿和小兔約好一起午睡。'],[5,6,'小雞搭上烏龜便車！'],[7,6,'小雞跑去撿爆米花！'],[10,11,'青蛙和小蛇玩捉迷藏。'],[23,24,'可樂泡泡把水母托起來了！']]
 let options=pairs.map(([i,j,s])=>[group.find(p=>p.id===i),group.find(p=>p.id===j),s]).filter(([a,b])=>a&&b)
 let moving=group.filter(p=>p.id!==19);if(!options.length&&moving.length>1)options=[[moving[0],moving[1],'一起玩球吧！']]
 if(!options.length||tool)return
 let [a,b,s]=options[rand(options.length)]
 if(a.pending||b.pending||[a,b].some(p=>!['walk','idle'].includes(p.action)))return
 msg(s)
 let start=t,ay=a.y,by=b.y
 for(let p of [a,b])act(p,a.id===2?'sleep':a.id===0?'walk':a.id===7?'eat':'happy',6)
 let obj={a,b,start,ay,by}
 a.pair=b.pair=obj
}
function paired(p){
 let {a,b,start,ay,by}=p.pair,u=t-start
 if(u>=5){a.y=ay;b.y=by;for(let q of [a,b]){q.pair=null;act(q,'idle',1)}return}
 let x=40+u*4
 p.age=u;p.flip=p===a;p.x=p===a?x:x+16;p.y=56
 if(a.id===5){a.action='walk';b.action='idle';b.x=x;b.y=56-100*a.el.offsetWidth/scene.clientHeight*.45}
 if(a.id===2)b.action='sleep';if(a.id===23)b.y=47-10*Math.sin(u*.63)
 if(a.id===10)b.action=u%2<1?'sleep':'happy'
 if(a.id===7)b.action='eat'
 paint(p)
}
function loop(now){
 if(!document.hidden&&!panel.open){
 let dt=Math.min(.2,(now-last)/1000);t+=dt
 for(let p of group)p.pair?paired(p):update(p,dt)
 if(t>eventTime){social();eventTime=t+22+rand(12)}
 }
 last=now;setTimeout(()=>loop(performance.now()),document.hidden||panel.open?350:state.eco?125:40)
}
function mapPanel(){
 show('雲上群島',grid(islands.map((s,i)=>btn('<img class="isle" src="'+pic(i)+'">'+s,'enter('+i+')',state.area===i)))+btn('召集本島居民','enter(state.area,true)')+'<p>再次造訪，可能有朋友外出散步。</p>')
}
function bag(food){
 let html=grid(foods.map((s,i)=>btn(s+' × '+state.stock[i],'pick(0,'+i+')')))+btn('採收果籃','harvest()')
 if(!food)html+='<h3>一起玩</h3>'+toys.map((s,i)=>btn(s,'pick(1,'+i+')')).join('')+'<p>到我的島嶼，可以擺放家具。</p>'+btn('去布置','home()')
 show(food?'選一份點心':'我的背包',html)
}
function harvest(){state.stock=state.stock.map(n=>Math.min(20,n+4));save();bag(0)}
function pick(k,i){
 if(!k&&!state.stock[i])return harvest()
 if(k===2&&deep)return alert('家具要在岸上擺放。');if(k===2&&state.items.length>=12)return alert('島上已有 12 件家具，請先收回一件。')
 tool={kind:['food','toy','furn'][k],id:i};panel.close()
 msg([foods,toys,furn][k][i]+(k===2?' · 點空地擺放':' · 點居民或空地'))
}
function book(){
 show('生物圖鑑 · '+state.seen.length+'/25',grid(names.map((s,i)=>state.seen.includes(i)?btn(icon(i)+s+'<br>♥ '+state.bond[i],'detail('+i+')'):btn('？<br>'+islands[Math.floor(i/5)],'enter('+Math.floor(i/5)+',true)'))))
}
function detail(i){
 let p=group.find(q=>q.id===i)
 show(names[i],icon(i)+'<p>№ '+String(i+1).padStart(3,'0')+' · '+islands[Math.floor(i/5)]+' · 最愛'+foods[fav[i]]+'</p><p>'+bios[i]+'</p>'+(p?'<p>飽足 '+Math.round(p.food)+'　體力 '+Math.round(p.energy)+'　心情 '+Math.round(p.mood)+'</p>':'')+'<p>'+'♥'.repeat(state.bond[i])+'♡'.repeat(5-state.bond[i])+'</p>'+btn('回圖鑑','book()')+(state.bond[i]===5?btn(state.house.includes(i)?'送回家鄉':'邀請入住','invite('+i+')',true):'<p>集滿五顆心，可邀請入住。</p>'))
}
function invite(i){
 if(state.house.includes(i))state.house=state.house.filter(x=>x!==i)
 else if(state.house.length<5)state.house.push(i)
 else return alert('島上住滿了，請先送一位朋友回家。')
 enter(5,true,aquatic(i));home()
}
function storedItems(){
 return state.items.length?'<details><summary>收回已擺放的家具</summary>'+state.items.map(([id],i)=>btn(furn[id]+' 收回'+labels[id]+' '+(i+1),'collectItem('+i+')')).join('')+'</details>':''
}
function collectItem(i){state.items.splice(i,1);drawDecor();save();home()}
function home(){
 if(state.area!==5)enter(5)
 show('我的島嶼 · '+state.house.length+'/5',btn('回到島上','panel.close()',true)+btn('從圖鑑邀請','book()')+grid(state.house.map(i=>btn(icon(i)+'送回家鄉','invite('+i+')')))+'<h3>家具 · '+state.items.length+'/12</h3>'+'<div class="furniture">'+furn.map((s,i)=>btn(s+labels[i],'pick(2,'+i+')')).join('')+'</div>'+'<p>點島上家具就能收回。</p>'+storedItems()+'<h3>更換地景</h3>'+islands.map((s,i)=>btn(s,'theme('+i+')',i===state.theme)).join(''))
}
function theme(i){if(i===3)return alert('邀請海洋居民後，會自動開放海中區域。');state.theme=i;save();layout();home()}
function settings(){
 show('園區設定',btn('省電模式 '+(state.eco?'開':'關'),'toggleEco()',state.eco)+'<h3>島上天氣</h3>'+['自動','晴天','下雨','下雪'].map((s,i)=>btn(s,'setRain('+i+')',state.climate===i)).join('')+'<p>全園固定白天。自動天氣每十分鐘變化。省電時關閉粒子。</p><h3>搬家手冊</h3><p>進度存在此瀏覽器，換裝置請先匯出。</p>'+btn('匯出存檔','backup()')+btn('匯入存檔','restore.click()'))
}
function toggleEco(){state.eco=!state.eco;save();climate();settings()}
function setRain(i){state.climate=i;save();climate();settings()}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='食光生態園.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
restore.onchange=async()=>{
 try{
 let f=restore.files[0];if(!f||f.size>20000)throw Error()
 let v=JSON.parse(await f.text()),ok=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n
 if(!ok(v.area,5)||!ok(v.theme,5)||!ok(v.climate,3)||typeof v.eco!=='boolean'||v.stock.length!==4||!v.stock.every(x=>ok(x,20))||v.bond.length!==25||!v.bond.every(x=>ok(x,5))||v.seen.length>25||!v.seen.every(x=>ok(x,24))||v.house.length>5||!v.house.every(x=>ok(x,24))||v.items.length>12||!v.items.every(([i,x,y])=>ok(i,7)&&Number.isFinite(x)&&Number.isFinite(y)))throw Error()
 if(confirm('要用這份存檔覆蓋目前進度嗎？')){state=v;enter(v.area,true)}
 }catch{alert('無法讀取這份存檔。')}finally{restore.value=''}
}
if(location.hash==='#apple')enter(2,true);else if(location.hash==='#reef')enter(3,true);else if(location.hash==='#polar')enter(4,true,true);else enter(state.area,true);loop(performance.now())

window.addEventListener('hashchange',()=>{if(location.hash==='#apple')enter(2,true);if(location.hash==='#polar')enter(4,true,true);if(location.hash==='#reef')enter(3,true)})

