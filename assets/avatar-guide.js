(() => {
  'use strict';
  const guide = document.getElementById('avatar-guide');
  if (!guide) return;
  const trigger = document.getElementById('avatar-trigger');
  const reply = document.getElementById('avatar-reply');
  const loadStatus = document.getElementById('avatar-load-status');
  const figure = document.getElementById('avatar-canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stream = navigator.connection;
  const intro = '你好，我是 mizy 的数字分身。';
  const lines = [
    {text:'想看 3D？首页的查看器可以直接打开 STEP。', motion:'present'},
    {text:'下面有些打印作品，从草图到实物都能看到。', motion:'nod'},
    {text:'逛累了，吉他谱库里可以挑首歌。', motion:'cheer'},
    {text:'嘿！', motion:'hop'},
    {text:'先伸个懒腰。', motion:'stretch'},
    {text:'让我想想，还有什么有意思的。', motion:'think'},
    {text:'看，这里都是我想分享的作品。', motion:'openArms'},
    {text:'谢谢你来逛。', motion:'bow'}
  ];
  let actor, loading, mode, hideTimer, hoverTimer, started = false;
  let next = 0, press = null, moved = false;
  let pending = null, needsWelcome = true, retries = 0;
  const modelURL = new URL('./avatar/guide-expressions.glb', document.currentScript.src);
  function clearBubble() {
    clearTimeout(hideTimer);
    mode = null;
    reply.textContent = '';
  }
  function say(text, kind, ms) {
    clearTimeout(hideTimer);
    mode = kind;
    reply.textContent = text;
    if(ms) hideTimer = setTimeout(clearBubble, ms);
  }
  function activate() {
    if (!actor || document.hidden || reduced.matches) return;
    if (pending) {
      const turn = pending;
      say(turn.text, 'click', 6500);
      pending = null;
      needsWelcome = false;
      if (actor.react) actor.react(turn.motion); else actor.greet(2.8);
    } else if (mode === 'hover') {
      needsWelcome = false;
      actor.notice();
    } else if (needsWelcome) {
      needsWelcome = false;
      say(intro, 'intro', 6500);
      actor.greet();
    }
  }
  function setLoadState(state, text = '') {
    guide.dataset.avatarReady = state;
    if (state === 'loading') trigger.setAttribute('aria-busy', 'true');
    else trigger.removeAttribute('aria-busy');
    if (loadStatus) loadStatus.textContent = text;
  }
  function mount(interactive = false) {
    if (actor || loading || document.hidden || reduced.matches || !navigator.onLine) return;
    if (!interactive && (guide.dataset.avatarReady === 'fallback' || stream?.saveData || /^(slow-)?2g$/.test(stream?.effectiveType || ''))) return;
    setLoadState('loading', '数字人加载中…');
    const aborter = new AbortController();
    const timer = setTimeout(() => aborter.abort(), 60000);
    const model = fetch(modelURL, {signal:aborter.signal}).then(response => {
      if (!response.ok) throw new Error('3D asset could not be downloaded');
      return response.arrayBuffer();
    });
    const module = retries ? import('./avatar/actor.mjs?retry=' + retries) : import('./avatar/actor.mjs');
    loading = Promise.all([module,model]).then(([m,buffer]) => m.mountActor(figure,buffer)).then(next => {
      actor = next;
      setLoadState('yes');
      if (document.hidden || reduced.matches) actor.pause();
      else activate();
    }).catch(() => {
      setLoadState('fallback', '加载失败，点我重试');
      // Keep the gesture queued so retrying does not advance the conversation.
      retries++;
    }).finally(() => {
      clearTimeout(timer);
      aborter.abort();
      loading = null;
    });
  }
  function start() {
    if (!started) {
      started = true;
      say(intro, 'intro', 6500);
    }
    mount();
  }
  trigger.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse' || mode === 'click') return;
    hoverTimer = setTimeout(() => {
      if (press || mode === 'click') return;
      say('嗨，点我打个招呼。', 'hover');
      if(!reduced.matches) {
        if (actor) {needsWelcome = false; actor.notice();}
        else mount();
      }
    }, 110);
  });
  trigger.addEventListener('pointerleave', () => {
    clearTimeout(hoverTimer);
    if (mode === 'hover') clearBubble();
  });
  // Orbiting the 3D figure is not a click and should not advance the line.
  trigger.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    clearTimeout(hoverTimer);
    press = [e.clientX, e.clientY, e.pointerId];
    moved = false;
  });
  const testMove = e => {
    if (press?.[2] === e.pointerId && Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 6 && !moved) {
      moved = true;
      actor?.drag?.(true);
    }
  };
  const endDrag = () => { press = null; actor?.drag?.(false); };
  trigger.addEventListener('pointermove', testMove);
  trigger.addEventListener('pointerup', e => { testMove(e); endDrag(); });
  trigger.addEventListener('pointercancel', () => { moved = true; endDrag(); });
  trigger.addEventListener('lostpointercapture', endDrag);
  let looking = false;
  document.addEventListener('pointermove', e => {
    if (!actor?.look || reduced.matches || document.hidden || press || e.pointerType !== 'mouse') return;
    const r = trigger.getBoundingClientRect();
    const x = (e.clientX - (r.left+r.right)*.5)/(r.width*.65);
    const y = ((r.top+r.bottom)*.5 - e.clientY)/(r.height*.64);
    const near = Math.hypot(x,y) < 1.75;
    if (near || looking) actor.look(near?x:0,near?y:0);
    looking = near;
  }, {passive:true});
  document.addEventListener('pointerleave', () => {
    if (looking) actor?.look?.(0,0);
    looking = false;
  });
  trigger.addEventListener('click', e => {
    if (e.detail && moved) return;
    clearTimeout(hoverTimer);
    const line = pending || lines[next++ % lines.length];
    if (reduced.matches || !navigator.onLine) {
      say(line.text, 'click', 6500);
      return;
    }
    pending = line;
    if (actor) activate();
    else {
      clearBubble();
      mount(true);
    }
  });
  trigger.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    clearTimeout(hoverTimer);
    pending = null;
    needsWelcome = false;
    clearBubble();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTimeout(hoverTimer);
      if (mode === 'hover') clearBubble();
      actor?.pause();
    } else {
      if (!reduced.matches) actor?.resume();
      start();
      activate();
    }
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) actor?.pause();
    else if (!document.hidden) { actor?.resume(); mount(); activate(); }
  });
  guide.hidden = false;
  if (!document.hidden) {
    started = true;
    say(intro, 'intro', 6500);
  }
  const schedule = () => {
    if ('requestIdleCallback' in window) requestIdleCallback(() => mount(), {timeout:650});
    else setTimeout(() => mount(), 50);
  };
  schedule();
})();
