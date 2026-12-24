{
  const $ = id => document.getElementById(id);
  const root = document.documentElement, project = $('project');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 760px)');

  /* La luz: cada página tiene la suya hasta que alguien toca el interruptor o el flash */
  const CLARAS = ['trabajo', 'video', 'sobre-mi'];
  let chosen = null;
  const light = on => {
    if (root.classList.contains('on') === on && window.luz.set) return;
    window.luz.set = true;
    root.classList.toggle('on', on);
    $('switch').setAttribute('aria-checked', on);
    document.querySelector('meta[name="theme-color"]').content = on ? '#e8e8e8' : '#1e1d1c';
    dispatchEvent(new CustomEvent('luz', { detail: on }));
  };
  window.luz = {
    get on() { return root.classList.contains('on'); },
    flash() {
      light(chosen = !this.on);
      if (!still) $('burst').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 650, easing: 'ease-out' });
    }
  };
  $('switch').addEventListener('click', () => light(chosen = !window.luz.on));

  /* Menú del móvil */
  const menu = open => {
    document.body.classList.toggle('menu', open);
    $('burger').setAttribute('aria-expanded', open);
  };
  $('burger').addEventListener('click', () => menu(!document.body.classList.contains('menu')));
  $('menu').addEventListener('click', () => menu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

  /* Horas del pie */
  const clock = () => {
    const now = new Date(), f = { hour: '2-digit', minute: '2-digit' };
    $('bcn').textContent = now.toLocaleTimeString('es', { ...f, timeZone: 'Europe/Madrid' });
    $('you').textContent = now.toLocaleTimeString('es', f);
  };
  clock();
  setInterval(clock, 10000);

  /* Vídeos: solo se cargan y se reproducen cuando están a la vista */
  const watcher = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }
  }, { threshold: 0.25 });
  const watch = video => { if (!still) watcher.observe(video); };
  document.querySelectorAll('#video video').forEach(watch);

  /* Trabajo: al pasar por un proyecto con vídeo, su tira empieza a reproducirlo */
  document.querySelectorAll('#trabajo .strip video').forEach(video => {
    const cell = video.closest('a');
    video.addEventListener('playing', () => video.classList.add('live'));
    cell.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !still) video.play().catch(() => {}); });
    cell.addEventListener('pointerleave', () => { video.pause(); video.classList.remove('live'); });
  });

  /* Sobre mí: la foto cambia con el recorrido */
  const story = $('story'), steps = [...story.querySelectorAll('li')], frames = [...story.querySelectorAll('.frames img')];
  const mark = i => [steps, frames].forEach(list => list.forEach((n, k) => n.classList.toggle('now', k === i)));
  const travel = () => story.offsetHeight - innerHeight;
  mark(0);
  addEventListener('scroll', () => {
    if ($('sobre-mi').hidden || small.matches) return;
    const t = (scrollY - story.offsetTop) / travel();
    mark(Math.max(0, Math.min(steps.length - 1, Math.floor(t * steps.length))));
  }, { passive: true });
  steps.forEach((s, i) => s.addEventListener('click', () => {
    if (small.matches) mark(i);
    else scrollTo({ top: story.offsetTop + travel() * (i + .5) / steps.length, behavior: still ? 'auto' : 'smooth' });
  }));

  /* Contacto: prepara el correo con lo que se ha escrito */
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.target);
    const lines = [['Nombre', d.get('nombre')], ['Sala o marca', d.get('marca')], ['Fecha y ciudad', d.get('cuando')], ['Necesito', d.getAll('tipo').join(', ')], ['El evento', d.get('evento')]];
    const body = lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
    location.href = `mailto:toninovielli.cc@gmail.com?subject=${encodeURIComponent('Evento')}&body=${encodeURIComponent(body)}`;
  });

  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };
  const clip = m => {
    const video = el('video', { src: `assets/video/${m.video}.mp4`, poster: `assets/video/${m.video}.jpg`, muted: true, loop: true, playsInline: true, preload: 'none' });
    watch(video);
    return video;
  };

  /* Reparte las piezas en filas completas sin recortar ninguna */
  const rows = (items, width) => {
    const goal = small.matches ? 330 : Math.min(760, width * 0.52);
    const cost = [0], from = [0];
    for (let end = 1; end <= items.length; end++) {
      cost[end] = Infinity;
      let sum = 0;
      for (let start = end - 1; start >= 0; start--) {
        sum += items[start].w / items[start].h;
        const total = cost[start] + (Math.log(width / sum / goal)) ** 2;
        if (total < cost[end]) { cost[end] = total; from[end] = start; }
        if (items[start].salto === 'siempre' || (items[start].salto && !small.matches)) break; // "salto": true empieza fila nueva en ordenador; "siempre", también en móvil
      }
    }
    const out = [];
    for (let end = items.length; end > 0; end = from[end]) out.unshift(items.slice(from[end], end));
    return out;
  };

  let current = null, wasSmall = null;
  const forget = box => box.querySelectorAll('video').forEach(v => watcher.unobserve(v));
  const layout = () => {
    const box = project.querySelector('.photos');
    wasSmall = small.matches;
    forget(box);
    box.replaceChildren(...rows(current.media, box.clientWidth).map(row =>
      el('div', { className: 'row' }, ...row.map(m => {
        const share = Math.round(100 * (m.w / m.h) / row.reduce((s, x) => s + x.w / x.h, 0));
        const tile = el('button', { type: 'button' }, m.video ? clip(m) : el('img', {
          alt: m.alt, loading: 'lazy', sizes: `${share}vw`,
          srcset: `assets/fotos/${m.foto}-720.webp 720w, assets/fotos/${m.foto}.webp ${m.w}w`,
          src: `assets/fotos/${m.foto}.webp`
        }));
        if (m.video) tile.setAttribute('aria-label', m.alt || `Vídeo de ${current.nombre}`);
        tile.addEventListener('click', () => view(current.media, current.media.indexOf(m)));
        tile.style.setProperty('--r', (m.w / m.h).toFixed(4));
        if (m.pie) tile.append(el('span', { className: 'tag', textContent: m.pie }));
        return tile;
      }))
    ));
  };

  const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const render = p => {
    current = p;
    const i = PROYECTOS.indexOf(p);
    const before = PROYECTOS[i - 1] || { id: 'trabajo', nombre: 'Trabajo' };
    const after = PROYECTOS[i + 1] || { id: 'contacto', nombre: 'Cuéntame tu evento' };
    const films = p.media.filter(m => m.video).length, photos = p.media.length - films;
    const names = p.media.filter(m => m.pie && !m.sala).map(m => m.pie).filter((x, k, all) => all.indexOf(x) === k);
    const title = el('h1', { textContent: `${p.nombre}.`, tabIndex: -1 });
    const list = items => el('ul', {}, ...items.map(t => el('li', { textContent: t })));
    const col = (name, ...kids) => el('div', {}, el('h2', { textContent: name }), ...kids);
    project.replaceChildren(
      el('div', { className: 'title' }, title, el('p', { className: 'mono', textContent: `Caso ${String(i + 1).padStart(2, '0')}` })),
      el('img', { className: 'cover', src: `assets/fotos/tira-${p.id}.webp`, alt: '', width: 1440, height: 655 }),
      el('div', { className: 'about' },
        el('div', { className: 'info' }, col('Lugar', list([p.tipo])), el('big', { textContent: p.texto })),
        el('div', { className: 'info' },
          col('Piezas', list([photos && count(photos, 'foto', 'fotos'), films && count(films, 'vídeo', 'vídeos')].filter(Boolean))),
          col('Cómo', el('p', { textContent: 'Grabado con móvil desde dentro del evento y entregado el mismo día.' })),
          names.length ? col('En cabina y en escena', el('p', { textContent: `${names.map(x => x.replaceAll(' ', '\u00a0')).join(', ')}.` })) : '')),
      el('div', { className: 'photos' }),
      el('div', { className: 'next' },
        el('a', { href: `#${before.id}`, className: 'pill', textContent: `← ${before.nombre}` }),
        el('a', { href: `#${after.id}`, className: 'pill solid', textContent: `${after.nombre} →` }))
    );
    layout();
    title.focus({ preventScroll: true });
  };

  /* Cada página y cada proyecto tienen su propio enlace: toninovielli.com/#solace */
  const pages = [...document.querySelectorAll('.page')], links = [...document.querySelectorAll('nav a')];
  const pageTitle = document.title;
  const route = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const p = PROYECTOS.find(x => x.id === id);
    const name = p ? 'project' : pages.some(x => x.id === id && id !== 'project') ? id : 'inicio';
    if ($('viewer').open) $('viewer').close();
    if (current) { forget(project); project.replaceChildren(); current = null; }
    document.body.dataset.page = name;
    pages.forEach(x => { x.hidden = x.id !== name; });
    links.forEach(a => {
      if (a.hash === `#${p ? 'trabajo' : name}`) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    light(chosen ?? CLARAS.includes(name));
    if (p) render(p);
    const label = p?.nombre || links.find(a => a.hash === `#${name}`)?.textContent;
    document.title = label ? `${label[0].toUpperCase()}${label.slice(1)}, Toni Novielli` : pageTitle;
    mark(0);
    scrollTo({ top: 0, behavior: 'instant' });
    if (!still && name !== 'inicio') $(name).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
  };
  addEventListener('hashchange', route);
  addEventListener('resize', () => { if (current && small.matches !== wasSmall) layout(); });

  /* Visor de fotos y vídeos */
  const viewer = $('viewer'), show = $('show');
  let set = [], at = 0;
  const step = by => {
    at = (at + by + set.length) % set.length;
    const m = set[at];
    show.replaceChildren(m.video
      ? el('video', { src: `assets/video/${m.video}.mp4`, poster: `assets/video/${m.video}.jpg`, muted: true, loop: true, playsInline: true, autoplay: !still })
      : el('img', { src: `assets/fotos/${m.foto}.webp`, alt: m.alt }));
    $('count').textContent = `${m.pie || current?.nombre || ''} · ${at + 1} de ${set.length}`;
    control(m.video && show.firstChild);
  };

  /* Pausa y barra de avance de los vídeos */
  const ctl = $('ctl'), play = $('play'), seek = $('seek');
  let film = null, held = false, resume = false;
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const paint = () => {
    const total = film.duration || 0, now = held ? seek.value / 1000 * total : film.currentTime;
    if (!held) seek.value = total ? now / total * 1000 : 0;
    seek.style.setProperty('--p', `${seek.value / 10}%`);
    seek.setAttribute('aria-valuetext', `${mmss(now)} de ${mmss(total)}`);
    $('time').textContent = `${mmss(now)} / ${mmss(total)}`;
  };
  const state = () => {
    ctl.classList.toggle('stop', film.paused && !held);
    play.setAttribute('aria-label', film.paused ? 'Reproducir' : 'Pausar');
  };
  const toggle = () => { if (film.paused) film.play().catch(() => {}); else film.pause(); };
  /* Algunos servidores no permiten saltar dentro del archivo: entonces se carga entero una vez */
  const jump = (v, to) => {
    const s = v.seekable;
    v.goal = to;
    if (v.whole || (s.length && s.end(s.length - 1) >= to)) { v.currentTime = to; return; }
    if (v.fetching) return;
    v.fetching = true;
    const src = v.src;
    fetch(src).then(r => r.blob()).then(b => {
      if (film !== v) return;
      const url = URL.createObjectURL(b), go = !v.paused || resume;
      v.addEventListener('loadedmetadata', () => { v.whole = true; v.currentTime = v.goal; if (go && !held) v.play().catch(() => {}); }, { once: true });
      v.addEventListener('error', () => { v.src = src; }, { once: true });
      v.blobUrl = url;
      v.autoplay = false;
      v.src = url;
    }).catch(() => { v.fetching = false; });
  };
  const follow = v => {
    if (film !== v) return;
    if (!v.paused && !held) paint();
    requestAnimationFrame(() => follow(v));
  };
  function control(video) {
    if (film?.blobUrl) URL.revokeObjectURL(film.blobUrl);
    film = video || null;
    held = false;
    ctl.hidden = !film;
    viewer.classList.toggle('film', !!film);
    if (!film) return;
    ['play', 'pause'].forEach(n => film.addEventListener(n, () => film === video && state()));
    ['loadedmetadata', 'seeked'].forEach(n => film.addEventListener(n, () => film === video && paint()));
    film.addEventListener('click', toggle);
    ctl.classList.toggle('stop', still);
    play.setAttribute('aria-label', still ? 'Reproducir' : 'Pausar');
    paint();
    follow(film);
  }
  play.addEventListener('click', toggle);
  seek.addEventListener('input', () => {
    if (!film) return;
    if (!held) { held = true; resume = !film.paused; film.pause(); }
    if (film.duration) jump(film, Math.min(seek.value / 1000 * film.duration, film.duration - .05));
    paint();
  });
  seek.addEventListener('change', () => {
    if (!film) return;
    held = false;
    if (resume) film.play().catch(() => {});
    resume = false;
    state();
  });
  const view = (items, i) => { set = items; at = i; step(0); viewer.showModal(); };
  const clips = [...document.querySelectorAll('[data-clip]')];
  clips.forEach((b, i) => b.addEventListener('click', () => view(clips.map(c => ({ video: c.dataset.clip, pie: `${c.querySelector('h2').textContent}, ${c.querySelector('p').textContent}` })), i)));
  $('back').addEventListener('click', () => step(-1));
  $('fwd').addEventListener('click', () => step(1));
  $('close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => { show.replaceChildren(); control(null); });
  viewer.addEventListener('keydown', e => {
    if (e.target === seek) return;
    if (e.key === ' ' && film && e.target.tagName !== 'BUTTON') { e.preventDefault(); toggle(); }
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  let x0 = null;
  viewer.addEventListener('touchstart', e => { x0 = ctl.contains(e.target) ? null : e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  route();
}
