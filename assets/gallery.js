const items=[{"name": "数字人工作台", "repo": "mz-avatar-workbench", "description": "在本地预览 GLB 与 MMD 角色动作。", "cat": "图形", "url": "/mz-avatar-workbench/"}, {"name": "复古模拟器", "repo": "mz-retro-player", "description": "把小时候的掌机装进浏览器。", "cat": "游戏", "url": "/mz-retro-player/"}, {"name": "3D 打印", "category": "创作", "description": "从设计到实物，整理正在制作的模型与打印项目。", "url": "/mz-3d-print/", "kind": "COLLECTION", "icon": "layers", "color": "#353027", "ink": "#d8c7a8", "cat": "生活", "repo": "mz-3d-print"}, {"name": "PhoneBot", "repo": "phonebot-platform", "description": "以 Android 手机为核心的模块化机器人平台，从仿真开始。", "cat": "工具"}, {"name": "退休人生模拟器", "repo": "mz-retire-sim", "description": "模拟不同退休选择下的生活与开支。", "cat": "生活", "url": "/mz-retire-sim/"}, {"name": "Magpie Agent", "repo": "magpie-agent-nano-agent", "description": "Nano Agent 的模型与路由插件。", "cat": "AI"}, {"name": "SimSketch", "category": "工具", "description": "在画布上为仿真图片添加约束、载荷和文字，支持图层与本地保存。", "url": "/sim-sketch/", "kind": "WEB APP", "icon": "layers", "color": "#303864", "ink": "#c7cdf8", "cat": "工具", "repo": "sim-sketch"}, {"name": "3D 查看器", "category": "工具", "description": "在浏览器里查看本地 3D 文件，支持 STL、OBJ、glTF、3MF 与 STEP。", "url": "/mz-3d-viewer/", "kind": "WEB APP", "icon": "cube", "color": "#27352e", "ink": "#bed6ad", "cat": "图形", "repo": "mz-3d-viewer"}, {"name": "小药仓", "category": "工具", "description": "用药记录与药品库存管理，把日常信息整理在一处。", "url": "/pillbox/", "kind": "WEB APP", "icon": "pill", "color": "#2f303b", "ink": "#bdbbd9", "cat": "生活", "repo": "pillbox"}, {"name": "吉他谱库", "category": "创作", "description": "收集与浏览吉他谱，给下一次练习找一首歌。", "url": "/mz-guitar-tabs-collect/", "kind": "COLLECTION", "icon": "music", "color": "#362b29", "ink": "#d6b0a3", "cat": "生活", "repo": "mz-guitar-tabs-collect"}, {"name": "Rally Arena", "category": "游戏", "description": "打开浏览器，来一场羽毛球单打。", "url": "/badminton-web/", "kind": "WEB GAME", "icon": "racket", "color": "#263236", "ink": "#acd0d5", "cat": "游戏", "repo": "badminton-web"}, {"name": "MiniGL", "group": "图形渲染", "description": "2D WebGL 渲染库，适配 DragonBones 骨骼与网格动画。保留了当时做的视线跟随演示。", "repo": "MiniGL", "demo": "/MiniGL/", "extra": {"label": "DragonBones 演示", "url": "/MiniGL/demo/dragonBones/eyetrack.html"}, "cat": "图形"}, {"name": "miniGPU", "group": "图形渲染", "description": "基于 WebGPU 的渲染引擎，继续探索浏览器里的图形渲染。", "repo": "miniGPU", "demo": "/miniGPU/", "cat": "图形"}, {"name": "pigeonGL", "group": "地图与可视化", "description": "3D 地图渲染项目。", "repo": "pigeonGL", "demo": "/pigeonGL/", "cat": "图形"}, {"name": "MMEditor", "group": "编辑器", "description": "基于 SVG 的流程图编辑器。", "repo": "MMEditor", "demo": "/MMEditor/", "cat": "工具"}, {"name": "OREditor", "group": "编辑器", "description": "基于 SVG 的富文本编辑器，探索不同于常规 DOM 排版的渲染方式。", "repo": "OREditor", "demo": "/OREditor/", "cat": "工具"}, {"name": "re-my-mind", "group": "编辑器", "description": "用于生成和渲染思维导图的 JavaScript 库。", "repo": "re-my-mind", "demo": "/re-my-mind/", "cat": "工具"}, {"name": "CAE Toolkit", "group": "私有项目", "private": true, "description": "CAD 曲面网格、汽车与飞机气动系数预测、线性静力分析。", "repo": "cae-toolkit", "cat": "工具"}, {"name": "fund-analyzer", "group": "命令行工具", "description": "基金数据分析工具，支持多维评分、批量对比、持仓分析与回测。", "repo": "fund-analyzer", "cat": "工具"}, {"name": "dark-isle", "group": "游戏引擎", "description": "基于 Phaser 3 和 TypeScript 的 2.5D 等距游戏引擎。", "repo": "dark-isle", "cat": "游戏"}, {"name": "react-virtual-table", "group": "组件", "description": "支持虚拟加载和表头缩放的表格组件。", "repo": "react-virtual-table", "demo": "/react-virtual-table/", "cat": "工具"}, {"name": "local-agent-chat", "group": "本地应用", "description": "基于 Flutter 与 llama.cpp 的本地离线大模型聊天应用。", "repo": "local-agent-chat", "cat": "AI"}, {"name": "ant-cron", "group": "组件", "description": "基于 Ant Design 组件的 Cron 表达式生成器。", "repo": "ant-cron", "cat": "工具"}, {"name": "three-mapbox-layer", "group": "地图与可视化", "description": "让 Three.js 场景接入地图的 Mapbox 自定义图层。", "repo": "three-mapbox-layer", "cat": "图形"}, {"name": "heartdance", "group": "视觉实验", "description": "基于 Three.js 的 Shader 视觉实验。", "repo": "heartdance", "demo": "/heartdance/", "cat": "图形"}, {"name": "CAH", "repo": "workflow", "description": "把一句需求拆成一张工作流。多个智能体可以并行制作、交叉验收，带着问题退回修改，最后把结果送回飞书。"}, {"name": "Nano Agent", "repo": "nano", "description": "一个可以独立运行的轻量智能体。用日常语言说出想法，让它调用工具完成修改，下一次对话还能接着做。"}],images={"sim-sketch": "assets/sim-sketch.webp", "mz-guitar-tabs-collect": "assets/mz-guitar-tabs-collect.webp", "pillbox": "assets/pillbox.webp", "mz-3d-print": "assets/mz-3d-print.webp", "mz-retire-sim": "assets/mz-retire-sim.webp", "badminton-web": "assets/badminton-web.webp", "nano": "assets/nano.webp", "mz-3d-viewer": "assets/mz-3d-viewer.webp", "mz-avatar-workbench": "assets/mz-avatar-workbench.webp", "mz-retro-player": "assets/mz-retro-player.webp", "workflow": "assets/workflow.webp"},stages=[
 [0,[0,1,2],[0],'拆解需求，把界面、文案和插图分给三个智能体。'],
 [0,[3,4,5],[1,2,3],'三路并行制作，各自交付后再合并成一个页面。'],
 [1,[6],[4],'把初版送到手机和桌面检查，发现手机上的按钮挤在了一起。'],
 [1,[8],[5],'验收未通过。带着具体问题退回修改，保留已完成的设计和文案。'],
 [1,[6],[4],'调整按钮间距，重新提交双端验收。'],
 [2,[7],[5],'复查通过，把预览发回飞书，等待确认。'],
 [2,[9,10],[6],'交付后同时生成检查报告、归档本次成果。'],
 [2,[],[7,8],'9 个节点全部完成，经历 1 次返工。预览、报告和归档已就绪。']]

const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],quiet=matchMedia('(prefers-reduced-motion: reduce)').matches
const fields=[['图形与渲染','GRAPHICS','从 WebGL 到 WebGPU，把模型和光影带进浏览器。',[7,12,11,0,13,23,24]],['AI 与智能体','AGENTS','编排多智能体工作流，让长任务可以接着做。',[25,26,5,21]],['工程与制造','MAKING','从受力草图、网格分析到手里的打印件。',[2,6,17,3]],['应用与游戏','PLAY','做日常用得上的小工具，也做随时能玩的游戏。',[10,1,4,8,9,19,14,15,16,18,20,22]]]
const cats=['全部','图形','AI','工程','应用游戏','在线应用']
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function art(j){
const shapes=[
'<g class="spin">'+seq(17,i=>`<ellipse cx="120" cy="100" rx="82" ry="38" transform="rotate(${i*10.59} 120 100)" stroke="${i%4?'#426c8a':'#cf829e'}"/>`)+'</g>',
seq(3,i=>`<path d="M30 100C78 100 68 ${43+i*57} 120 ${43+i*57}S164 100 210 100" stroke-width="2"/><path class="flow" style="animation-delay:-${i*.5}s" stroke="#ce728d" stroke-width="4" d="M30 100C78 100 68 ${43+i*57} 120 ${43+i*57}S164 100 210 100"/><circle cx="120" cy="${43+i*57}" r="12" fill="#fff7f5" stroke-width="2"/>`)+'<g fill="#355c77"><circle cx="30" cy="100" r="10"/><circle cx="210" cy="100" r="10"/></g>',
seq(10,i=>`<path class="sheet" style="animation-delay:-${i*.17}s" d="M48 ${136-i*8}l72 -35 72 35 -72 35Z" fill="${i===9?'#e0adba':'#dbe6ed'}"/>`),
'<g class="pixel" stroke-width="7"><rect x="49" y="56" width="142" height="93" rx="29" fill="#f9f8f6"/><path d="M88 82v42M67 103h42"/><circle fill="#cf8ba1" stroke="none" cx="142" cy="116" r="10"/><circle fill="#3e6481" cx="165" cy="94" r="8"/></g>']
return '<svg aria-hidden="true" viewBox="0 0 240 200" fill="none" stroke="#486c85">'+shapes[j]+'</svg>'
}
let cat=0,idx=0,rows=[],timer=null,paused=quiet
const animate=(el,frames,ms=440)=>{if(!quiet&&!paused)return el.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.75,.2,1)'})}
const visibility=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.classList.toggle('inactive',!e.isIntersecting);if(e.isIntersecting)e.target.classList.remove('wait')}))
visibility.observe($('figure'))
fields.forEach(([name,en,text,ids],i)=>{
let b=document.createElement('button');b.className='field reveal wait';b.style.transitionDelay=i%2*.09+'s';b.innerHTML=`<small>0${i+1}　/　${en}</small><b>${name}</b><span>${text}</span><i>↗　${ids.length} 件</i>`+art(i);b.onclick=()=>choose(i+1,true);$('.fields').append(b);visibility.observe(b)
})
const names=fields.map(f=>f[0])
const group=i=>fields.findIndex(f=>f[3].includes(i))
const order=[7,25,2,10,...fields.flatMap(f=>f[3]).filter(i=>![7,25,2,10].includes(i))]
const stage=$('#stage'),rail=$('#rail'),dialog=$('dialog')
function links(p){
 const a=(url,label,style='under')=>`<a class="${style}" href="${url}">${label} ↗</a>`
 const showSource=p.repo&&!p.private&&!['workflow','nano','mz-3d-print'].includes(p.repo)
 return (p.url?a('https://mizy.github.io'+p.url,p.repo==='mz-3d-print'?'查看模型':'打开应用','primary'):'')+(p.demo?a('https://mizy.github.io'+p.demo,'在线演示','primary'):'')+(p.extra?a('https://mizy.github.io'+p.extra.url,'DragonBones'):'')+(showSource?a('https://github.com/mizy/'+p.repo,'源码'):'')+(p.private?'<span class="mono">私有项目 · 不提供公开源码</span>':'')
}
function emblem(i){
 const tags={3:'PHONEBOT',5:'MAGPIE',11:'MINIGL',12:'MINIGPU',13:'PIGEON GL',14:'MM EDITOR',15:'OR EDITOR',16:'MIND MAP',17:'CAE',18:'FUND',19:'DARK ISLE',20:'TABLE',21:'LOCAL AI',22:'CRON',23:'MAPBOX',24:'HEART'}
 const glyph=seq(10+i%8,j=>{
 let w=47+16*Math.sin(j*.26+i),h=12+j*(1.3+i%3*.38)
 return '<rect x="'+(120-w)+'" y="'+(85-h)+'" width="'+w*2+'" height="'+h*2+'" rx="'+(i%4*9+1)+'" transform="rotate('+j*(4+i%12)+' 120 85)" stroke="'+(j%4?'#3d6382':'#bb7389')+'"/>'
 })
 return '<svg viewBox="0 0 240 200" fill="none"><g stroke-width="1.1">'+glyph+'</g><text x="120" y="183" fill="#365672" font-family="Menlo,monospace" font-size="15" text-anchor="middle" letter-spacing="3">'+tags[i]+'</text></svg>'
}
function pic(i){const p=items[i];return images[p.repo]?`<img alt="${p.name}预览" draggable="false" src="${images[p.repo]}">`:emblem(i)}
function dark(i){return i>=25?' dark '+items[i].repo:''}
cats.forEach((v,i)=>{let b=document.createElement('button');b.textContent=v;b.onclick=()=>choose(i);$('#apps').append(b)})
$('#apps').insertAdjacentHTML('beforeend','<input type="search" placeholder="搜索项目…" aria-label="搜索项目">')
const input=$('input')
function choose(c,scroll=false){cat=c;input.value='';render();if(scroll)$('#work').scrollIntoView()}
$('#launch').onclick=e=>{e.preventDefault();choose(5,true)}
all('a[href="#work"]').forEach(a=>a.onclick=()=>choose(0));input.oninput=render
function render(){
 $('details').open=false
 rows=(cat===5?order.filter(i=>items[i].url):cat?fields[cat-1][3]:order).filter(i=>[items[i].name,items[i].repo,items[i].description].join(' ').toLowerCase().includes(input.value.trim().toLowerCase()))
 all('#apps button').forEach((b,j)=>b.setAttribute('aria-pressed',j===cat))
 rail.innerHTML=rows.map(i=>`<button><span class="mini${dark(i)}">${pic(i)}</span>${items[i].name}</button>`).join('')
 all('#rail button').forEach((b,i)=>b.onclick=()=>show(i,i<idx?-1:1))
 $('summary').textContent='展开项目目录　·　'+rows.length
 $('details').hidden=!rows.length
 $('#list').innerHTML=rows.map(i=>`<div class="row"><button>${items[i].name}　↗</button>${links(items[i])}</div>`).join('')
 all('.row button').forEach((b,j)=>b.onclick=()=>{show(j);openDetail(b)})
 if(!rows.length){stage.innerHTML='<p>没有找到项目。 <button class="under">清空筛选</button></p>';stage.querySelector('button').onclick=()=>choose(0);return}
 show(0)
}
function show(k,dir=1){
 idx=(k+rows.length)%rows.length
 const i=rows[idx],p=items[i]
 stage.innerHTML=`<button class="photo${dark(i)}" aria-label="查看${p.name}详情">${pic(i)}</button><div class="copy"><small>${names[group(i)]}　/　${p.private?'私有项目':i>=25?'闭源':p.url?'在线应用':p.demo?'开源演示':'开源项目'}</small><h3>${p.name}</h3><p>${p.description}</p><div class="actions">${links(p)}<button id="more" class="${i>=25?'primary':'under'}">${i===25?'播放工作流':'查看详情'}　↗</button></div><div class="controls"><span class="mono">${String(idx+1).padStart(2,'0')}　/　${rows.length}</span><button aria-label="上一个" ${rows.length<2?'disabled':''}>←</button><button aria-label="下一个" ${rows.length<2?'disabled':''}>→</button></div></div>`
 $('.photo').onclick=$('#more').onclick=()=>openDetail($('.photo'))
 all('.controls button').forEach((b,n)=>b.onclick=()=>show(idx+(n?1:-1),n?1:-1))
 all('#rail button').forEach((b,j)=>{b.setAttribute('aria-current',j===idx);if(j===idx)rail.scrollTo({left:b.offsetLeft-rail.offsetLeft-rail.clientWidth/2+b.clientWidth/2,behavior:quiet?'instant':'smooth'})})
 animate($('.photo'),[{opacity:.2,transform:'translateX('+dir*18+'px) scale(.975)'},{opacity:1,transform:'none'}])
 animate($('.copy'),[{opacity:.1,transform:'translateY(15px)'},{opacity:1,transform:'none'}],530)
}
let origin,closing=false
function openDetail(anchor){
 let i=rows[idx],p=items[i];origin=anchor.getBoundingClientRect()
 $('dialog h2').textContent=p.name
 $('#detail').innerHTML=`<div class="detailArt">${pic(i)}${i===25?$('#diagram').innerHTML:''}</div>`+(i===25?'<p id="status"></p><div class="actions"><button id="toggle" class="primary"></button><button id="step">下一步 →</button><span class="mono"></span></div>':`<p>${p.description}</p><div class="actions">${links(p)}</div>`)
 dialog.showModal();document.body.style.overflow='hidden';dialog.scrollTop=0
 animate(dialog,[{opacity:0,transform:zoom()},{opacity:1,transform:'none'}])
 if(i===25){
 let n=0,running=!paused
 function draw(){
 clearTimeout(timer)
 const [,edges,current,tip]=stages[n]
 $('#status').textContent=tip
 all('.track path').forEach((el,j)=>{el.classList.toggle('live',edges.includes(j));el.style.animationPlayState=running?'running':'paused'})
 all('.track rect').forEach((r,j)=>r.setAttribute('class',n===7?'done':current.includes(j)?'now':j<current[0]?'done':''))
 if(n===7)running=false
 $('#toggle').textContent=n===7?'重新演示':running?'暂停演示':'继续演示'
 $('#step').disabled=n===7;$('#detail .mono').textContent=(n+1)+' / 8'
 if(running)timer=setTimeout(()=>{n++;draw()},1700)
 }
 $('#toggle').onclick=()=>{if(n===7)n=0;running=!running;draw()}
 $('#step').onclick=()=>{running=false;n=Math.min(7,n+1);draw()};draw()
 }
}
function zoom(){return 'translate('+(origin.x+origin.width/2-innerWidth/2)+'px,'+(origin.y+origin.height/2-innerHeight/2)+'px) scale(.55)'}
async function closeDetail(){if(closing)return;closing=true;clearTimeout(timer);await animate(dialog,[{opacity:1,transform:'none'},{opacity:0,transform:zoom()}],260)?.finished;dialog.close();document.body.style.overflow='';closing=false}
$('.close').onclick=closeDetail;dialog.oncancel=e=>{e.preventDefault();closeDetail()};dialog.onclick=e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closeDetail()}
let touch
stage.ontouchstart=e=>touch=e.touches[0]
stage.ontouchend=e=>{if(!touch||!rows.length)return;let x=touch.clientX-e.changedTouches[0].clientX,y=touch.clientY-e.changedTouches[0].clientY;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.5){e.preventDefault();show(idx+Math.sign(x),Math.sign(x))}}
document.onkeydown=e=>{if(dialog.open||e.target===input||!rows.length||$('#work').getBoundingClientRect().top>innerHeight*.7)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){let sign=e.key==='ArrowLeft'?-1:1;show(idx+sign,sign)}}
window.onscroll=()=>$('aside').classList.toggle('scrolled',scrollY>20)
$('figure').onpointermove=e=>{if(!paused)$('figure').style.setProperty('--x',(e.clientX/innerWidth-.65)*46+'px')}
$('#pause').onclick=()=>{paused=!paused;$('#pause').textContent=paused?'▷　播放动效':'Ⅱ　暂停动效';$('main').classList.toggle('paused',paused)}
if(quiet)$('#pause').hidden=true
render()

if(location.hash==='#apps') choose(5)
if(['#projects','#source','#agents'].includes(location.hash)){
  if(location.hash==='#agents') choose(2)
  if(location.hash==='#source') $('details').open=true
  $('#work').scrollIntoView({behavior:'instant'})
}
