(() => {
  'use strict';
  const guide = document.getElementById('avatar-guide');
  if (!guide) return;
  const $ = id => document.getElementById(id);
  const toggle = $('avatar-toggle'), body = $('avatar-body'), reply = $('avatar-reply');
  const answerLink = $('avatar-answer-link'), form = $('avatar-form'), field = $('avatar-question');
  const speech = $('avatar-read');
  const intro = reply.textContent.trim();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stream = navigator.connection;
  const projects = new Map((window.PROJECTS || []).map(item => [item.name, item]));
  const curated = {
    viewer: { project:'3D 查看器', match:/3d\s*(查看|viewer)|查看器|viewer|step|stl|cad|剖切|剖面|装配/i,
      text:'想看浏览器能做什么，可以先试 3D 查看器。拖一个 STEP 进去，就能看装配、拆开零件，或剖进去看内部。' },
    sketch: { project:'SimSketch', match:/sim\s*sketch|草图|画板|载荷|约束|边界条件/i,
      text:'SimSketch 可以直接在工程图上标固定点、载荷和方向，并保存图层继续编辑。' },
    print: { project:'3D 打印', match:/打印|抽屉|浮雕|料盘|从模型到实物|3d\s*print/i,
      text:'打印档案记录了抽屉、料盘和浮雕从模型到实物的迭代。可以直接看设计图，也能找部分可打印文件。' },
    guitar: { project:'吉他谱库', match:/吉他|琴谱|弹唱|guitar/i,
      text:'吉他谱库适合找一首歌开始练习，打开就能浏览。' },
    court: { project:'Rally Arena', match:/羽毛球|游戏|rally|badminton/i,
      text:'想玩点轻松的，可以在浏览器打开 Rally Arena，打一场羽毛球单打。' },
    about: { match:/你是|谁|介绍|关于|about|联系|合作/i,
      text:'我是这座主页的项目向导。mizy 做图形渲染、工程工具和 3D 打印。关于本人和开源项目，可以从主页介绍开始。', link:'#about', label:'关于 mizy' }
  };
  const choose = value => {
    if (curated[value]) return curated[value];
    const lower = value.toLowerCase();
    return Object.values(curated).find(item => item.match.test(lower))
      || [...projects.values()].map(project=>({project,text:project.description})).find(item=>lower.includes(item.project.name.toLowerCase()))
      || (window.SOURCE_PROJECTS || []).map(item=>({text:item.description,link:item.demo||('https://github.com/mizy/'+item.repo),label:item.name})).find(item=>lower.includes(item.label.toLowerCase()))
      || {text:'我主要能帮你找这座主页上的作品。试试「3D 查看器」「画工程草图」或「3D 打印」。',link:'#projects',label:'浏览全部项目'};
  };
  let current=intro, actor=null, loading=null, utterance=null, introShown=false;
  function localVoice(){
    return window.speechSynthesis?.getVoices().find(v=>v.localService&&/^zh[-_]/i.test(v.lang));
  }
  function stopReading(){
    if(utterance){window.speechSynthesis.cancel();utterance=null;}
    speech.textContent='朗读';speech.setAttribute('aria-pressed','false');
  }
  function speak(){
    const voice=localVoice();
    if(utterance){stopReading();return;}
    if(!voice)return;
    const u=new SpeechSynthesisUtterance(current);
    u.voice=voice;u.lang=voice.lang;u.rate=1;
    u.onstart=()=>{if(utterance===u)actor?.greet(Math.min(7,2+current.length/7));};
    u.onend=u.onerror=()=>{if(utterance===u){utterance=null;speech.textContent='朗读';speech.setAttribute('aria-pressed','false');}};
    utterance=u;speech.textContent='停止朗读';speech.setAttribute('aria-pressed','true');window.speechSynthesis.speak(u);
  }
  const checkVoice=()=>{speech.hidden=!localVoice();};
  window.speechSynthesis?.addEventListener('voiceschanged',checkVoice);
  checkVoice();speech.addEventListener('click',speak);
  function render(item) {
    stopReading();current=item.text;
    reply.textContent=current;
    const ref=typeof item.project==='string'?projects.get(item.project):item.project;
    const link=item.link||ref?.url;answerLink.hidden=!link;
    if(link){answerLink.href=link;answerLink.textContent=item.label||ref.name;}
    actor?.greet(2.8);
  }
  function mount(){
    if(actor||loading||document.hidden||reduced.matches||stream?.saveData||/^(slow-)?2g$/.test(stream?.effectiveType||''))return;
    loading=import('./avatar/actor.mjs').then(m=>m.mountActor($('avatar-canvas'))).then(next=>{
      actor=next;guide.dataset.avatarReady='yes';
      if(!document.hidden){next.resume();if(!introShown){introShown=true;next.greet(3.2);}}
    }).catch(()=>{guide.dataset.avatarReady='fallback';});
  }
  function setOpen(open){
    body.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
    const label=open?'收起对话':'展开对话';
    toggle.title=label;toggle.querySelector('.sr-only').textContent=label;
    toggle.querySelector('[aria-hidden]').textContent=open?'−':'＋';
    if(open){actor?.resume();mount();} else stopReading();
  }
  toggle.addEventListener('click',()=>setOpen(body.hidden));
  const figure=$('avatar-canvas');
  let touch=null;
  figure.addEventListener('pointerdown',e=>{touch=[e.clientX,e.clientY,performance.now(),e.pointerId];});
  figure.addEventListener('pointercancel',()=>{touch=null;});
  figure.addEventListener('pointerup',e=>{
    const old=touch;touch=null;
    if(!old||old[3]!==e.pointerId||performance.now()-old[2]>420||
       Math.hypot(e.clientX-old[0],e.clientY-old[1])>6)return;
    if(body.hidden)setOpen(true);
    actor?.greet(2.8);
  });
  guide.addEventListener('keydown',e=>{if(e.key==='Escape'&&!body.hidden){setOpen(false);toggle.focus();}});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){actor?.pause();stopReading();}
    else {actor?.resume();mount();}
  });
  form.addEventListener('submit',e=>{
    e.preventDefault(); const q=field.value.trim().slice(0,120); if(!q)return;
    field.value='';render(choose(q));
  });
  guide.querySelectorAll('[data-avatar-topic]').forEach(b=>b.addEventListener('click',()=>render(choose(b.dataset.avatarTopic))));
  guide.hidden=false;
  const schedule=()=>{if('requestIdleCallback' in window)requestIdleCallback(mount,{timeout:650});else setTimeout(mount,50);};
  if(document.readyState==='complete')schedule();else window.addEventListener('load',schedule,{once:true});
})();
