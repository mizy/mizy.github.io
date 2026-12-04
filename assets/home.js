'use strict';
const appDescriptions={
'sim-sketch':'在画布上为仿真图片添加约束、载荷和文字，支持图层与本地保存。',
'mz-3d-print':'狗碗、收纳架、浮雕和日用小物。查看设计与试作，下载当前模型文件。',
'mz-3d-viewer':'在浏览器里查看本地 3D 文件，支持 STL、OBJ、glTF、3MF 和 STEP。可以拆解装配、查看剖面，文件不需要上传。',
'pillbox':'记录用药、管理药品库存，整理配药清单和日历提醒。数据保存在本机。',
'mz-guitar-tabs-collect':'按歌手、歌名、演奏方式和标签找谱，支持全屏查看与翻页。',
'badminton-web':'浏览器里的 3D 羽毛球单打游戏。可以人机训练或比赛，支持触屏、键盘和手柄。'};
const apps=PROJECTS,appGrid=document.querySelector('#app-grid'),sourceList=document.querySelector('#source-list');
for(const p of apps){const repo=p.url.split('/')[1],a=document.createElement('article');a.className='app';a.dataset.search=`${p.name} ${appDescriptions[repo]}`;const isPrint=repo==='mz-3d-print',shot=`assets/thumbnails/${repo}.webp`;a.innerHTML=`<a class="app-preview" href="${p.url}" aria-label="打开${p.name}"><span class="shell-chrome-browser"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span><span class="shell-chrome-phone"></span><span class="shell-screen"><img src="${shot}" alt="${p.name}${isPrint?'真实模型正面预览':'实际应用界面'}" width="900" height="585" loading="lazy"></span><span class="tag">${isPrint?'模型预览':'应用实景'}</span></a><div class="app-body"><span class="badge">${p.category} · ${isPrint?'模型项目':'在线应用'}</span><h3>${p.name}</h3><p>${appDescriptions[repo]}</p><div class="links"><a href="${p.url}">${isPrint?'查看模型 ↗':'打开应用 ↗'}</a>${isPrint?'':`<a class="secondary" href="https://github.com/mizy/${repo}">查看源码</a>`}</div></div>`;appGrid.append(a)}
for(const p of SOURCE_PROJECTS){const a=document.createElement('article');a.className='source-item';a.dataset.search=`${p.name} ${p.group} ${p.description}`;a.innerHTML=`<span class="badge">${p.group}${p.demo?' · 有演示':' · 源码项目'}</span><h3>${p.name}</h3><p>${p.description}</p><div class="links"><a href="https://github.com/mizy/${p.repo}">查看源码 ↗</a>${p.demo?`<a class="secondary" href="${p.demo}">打开演示</a>`:''}${p.extra?`<a class="secondary" href="${p.extra.url}">${p.extra.label}</a>`:''}</div>`;sourceList.append(a)}
let filter='all';const search=document.querySelector('#search');function apply(){let count=0;for(const [id,cls]of[['apps','.app'],['source','.source-item']]){let n=0;document.querySelectorAll(cls).forEach(a=>{a.hidden=!(filter==='all'||filter===id)||!a.dataset.search.toLowerCase().includes(search.value.trim().toLowerCase());if(!a.hidden)n++});document.getElementById(id).hidden=n===0;count+=n}document.getElementById('empty').hidden=count>0;document.getElementById('results').textContent=`找到 ${count} 个项目`}
search.addEventListener('input',apply);document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));apply()}));apply();

const viewToggle=document.querySelector('.view-toggle');
if(viewToggle){
 const applyShell=v=>{document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===v)));document.body.dataset.shell=v;try{localStorage.setItem('mizy-shell',v)}catch(e){}};
 viewToggle.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)applyShell(b.dataset.view)});
 let saved='phone';try{saved=localStorage.getItem('mizy-shell')||'phone'}catch(e){}
 applyShell(saved);
}

/* shell-switch effects */
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const vt=document.querySelector('.view-toggle');
 document.querySelectorAll('.app').forEach((a,i)=>a.style.setProperty('--i',i));
 if(vt){
  const pill=document.createElement('span');pill.className='pill';vt.prepend(pill);
  const move=()=>{const b=vt.querySelector('[aria-pressed=true]');if(!b)return;pill.style.width=b.offsetWidth+'px';pill.style.transform=`translateX(${b.offsetLeft-3}px)`};
  vt.addEventListener('click',e=>{if(!e.target.closest('[data-view]'))return;document.body.classList.remove('shell-switching');void document.body.offsetWidth;document.body.classList.add('shell-switching');setTimeout(()=>document.body.classList.remove('shell-switching'),1200);requestAnimationFrame(move)});
  new MutationObserver(move).observe(vt,{attributes:true,subtree:true,attributeFilter:['aria-pressed']});
  addEventListener('resize',move);requestAnimationFrame(move);
 }
 if(reduce)return;
 document.querySelectorAll('.app-preview').forEach(p=>{
  let raf=0;
  p.addEventListener('pointermove',e=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(8px)`})});
  p.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);p.style.transform=''});
 });
})();
