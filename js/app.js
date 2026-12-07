// Atlas Wrapped 2026: navigation, auto-play and soundtrack.
(() => {
  // Built-in soundtrack: drop an MP3 at this path (or change it). Leave '' for no default track.
  const TRACK = 'assets/soundtrack.mp3';
  const DEFAULT_DUR = 5.5; // seconds per card in auto-play
  document.documentElement.classList.add('js');
  const $ = id => document.getElementById(id);
  const deck = $('deck'), bar = $('bar'), ct = $('ct'), prev = $('prev'), next = $('next');
  const pp = $('pp'), mus = $('mus'), file = $('file'), aud = $('aud'), trk = $('trk');
  const slides = [...deck.querySelectorAll('.slide')];
  bar.innerHTML = slides.map(() => '<i><b></b></i>').join('');
  const fills = [...bar.querySelectorAll('b')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = -1, playing = false, elapsed = 0, t0 = 0, muted = false, hasTrack = false, fadeId = 0;

  const dur = i => (parseFloat(slides[i].dataset.dur) || DEFAULT_DUR) * 1000;
  const paint = () => {
    const f = playing || elapsed > 0 ? Math.min(1, elapsed / dur(cur)) : 1;
    fills.forEach((b, j) => { b.style.width = j < cur ? '100%' : j === cur ? (f * 100) + '%' : '0%'; });
  };
  const set = i => {
    if (i === cur) return;
    cur = i; elapsed = 0; t0 = performance.now();
    slides.forEach((s, j) => s.classList.toggle('on', j === i));
    bar.classList.toggle('lt', slides[i].classList.contains('c-cobalt'));
    ct.textContent = (i + 1) + ' / ' + slides.length;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
    paint();
  };
  const go = i => {
    i = Math.max(0, Math.min(slides.length - 1, i));
    deck.scrollTo({ left: i * deck.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
    set(i);
  };

  const fade = (to, ms, done) => {
    const id = ++fadeId, from = aud.volume, start = performance.now();
    const step = now => {
      if (id !== fadeId) return;
      const k = Math.min(1, (now - start) / ms);
      aud.volume = from + (to - from) * k;
      if (k < 1) requestAnimationFrame(step); else if (done) done();
    };
    requestAnimationFrame(step);
  };
  const music = on => {
    if (!hasTrack) return;
    if (on && !muted) {
      const p = aud.play();
      if (p && p.catch) p.catch(() => {});
      fade(1, 800);
    } else {
      fade(0, 600, () => aud.pause());
    }
  };
  const setMuted = m => {
    muted = m;
    mus.setAttribute('aria-pressed', String(hasTrack && !m));
    mus.classList.toggle('off', hasTrack && m);
    mus.setAttribute('aria-label', !hasTrack ? 'Choose a music track' : m ? 'Unmute music' : 'Mute music');
    if (playing) music(!m);
  };
  const loadTrack = (src, name) => {
    aud.src = src; aud.volume = 0; hasTrack = true;
    trk.textContent = '♪ ' + name;
    mus.title = 'Mute or unmute the music. Shift-click to choose a different track.';
    setMuted(false);
  };
  if (TRACK) {
    // If the file isn't there, quietly fall back to "choose a track".
    aud.addEventListener('error', () => {
      if (aud.src.endsWith(TRACK)) { hasTrack = false; trk.textContent = ''; setMuted(false); }
    }, { once: true });
    loadTrack(TRACK, 'Soundtrack');
  }

  const play = on => {
    if (on && cur === slides.length - 1) go(0);
    playing = on;
    t0 = performance.now() - elapsed;
    pp.textContent = on ? '❚❚' : '▶';
    pp.setAttribute('aria-label', on ? 'Pause' : 'Play');
    pp.setAttribute('aria-pressed', String(on));
    music(on);
    paint();
  };
  const tick = now => {
    if (playing) {
      elapsed = now - t0;
      if (elapsed >= dur(cur)) {
        if (cur < slides.length - 1) go(cur + 1);
        else { elapsed = dur(cur); play(false); }
      }
      paint();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  const seen = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) set(slides.indexOf(e.target)); });
  }, { root: deck, threshold: 0.6 });
  slides.forEach(s => seen.observe(s));
  set(0);

  const stop = e => e.stopPropagation();
  prev.addEventListener('click', e => { stop(e); go(cur - 1); });
  next.addEventListener('click', e => { stop(e); go(cur + 1); });
  pp.addEventListener('click', e => { stop(e); play(!playing); });
  $('start').addEventListener('click', e => { stop(e); go(1); play(true); });
  $('replay').addEventListener('click', e => { stop(e); go(0); });
  mus.addEventListener('click', e => {
    stop(e);
    if (!hasTrack || e.shiftKey) file.click(); else setMuted(!muted);
  });
  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    loadTrack(URL.createObjectURL(f), f.name.replace(/\.[a-z0-9]+$/i, ''));
    file.value = '';
    if (!playing) play(true);
  });
  $('fs').addEventListener('click', e => {
    stop(e);
    try {
      const d = document;
      const p = d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen();
      if (p && p.catch) p.catch(() => {});
    } catch (err) {}
  });
  deck.addEventListener('click', e => {
    if (e.target.closest('button,a,input')) return;
    const r = deck.getBoundingClientRect();
    go(e.clientX - r.left < r.width * 0.3 ? cur - 1 : cur + 1);
  });
  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('button') && (e.key === ' ' || e.key === 'Enter')) return;
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); play(!playing); }
    else if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(slides.length - 1); }
    else if (e.key === 'm' && hasTrack) setMuted(!muted);
  });
  const fit = new ResizeObserver(() => { deck.scrollTo({ left: cur * deck.clientWidth }); });
  fit.observe(deck);
})();
