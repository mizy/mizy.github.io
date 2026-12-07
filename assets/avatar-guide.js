(() => {
  'use strict';
  const guide = document.getElementById('avatar-guide');
  if (!guide) return;
  const trigger = document.getElementById('avatar-trigger');
  const reply = document.getElementById('avatar-reply');
  const figure = document.getElementById('avatar-canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stream = navigator.connection;
  const intro = '你好，我是 mizy 的数字分身。';
  const lines = [
    '想看 3D？首页的查看器可以直接打开 STEP。',
    '下面有些打印作品，从草图到实物都能看到。',
    '逛累了，吉他谱库里可以挑首歌。'
  ];
  let actor, loading, mode, hideTimer, hoverTimer, started = false;
  let next = 0, press = null, moved = false;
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
  function mount() {
    if (actor || loading || document.hidden || reduced.matches || stream?.saveData || /^(slow-)?2g$/.test(stream?.effectiveType || '')) return;
    loading = import('./avatar/actor.mjs').then(m => m.mountActor(figure)).then(model => {
      actor = model;
      guide.dataset.avatarReady = 'yes';
      if(document.hidden || reduced.matches) actor.pause();
      else if(mode === 'hover') actor.notice();
      else if(mode) actor.greet();
    }).catch(() => { guide.dataset.avatarReady = 'fallback'; });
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
      if(!reduced.matches) actor?.notice();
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
    if (press?.[2] === e.pointerId && Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 6) moved = true;
  };
  trigger.addEventListener('pointermove', testMove);
  trigger.addEventListener('pointerup', e => { testMove(e); press = null; });
  trigger.addEventListener('pointercancel', () => { press = null; moved = true; });
  trigger.addEventListener('lostpointercapture', () => { press = null; });
  trigger.addEventListener('click', e => {
    if (e.detail && moved) return;
    clearTimeout(hoverTimer);
    say(lines[next++ % lines.length], 'click', 6500);
    if(!reduced.matches) actor?.greet(2.8);
    mount();
  });
  trigger.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    clearTimeout(hoverTimer);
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
    }
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) actor?.pause();
    else if (!document.hidden) { actor?.resume(); mount(); }
  });
  guide.hidden = false;
  if (!document.hidden) {
    started = true;
    say(intro, 'intro', 6500);
  }
  const schedule = () => {
    if ('requestIdleCallback' in window) requestIdleCallback(mount, {timeout:650});
    else setTimeout(mount, 50);
  };
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, {once:true});
})();
