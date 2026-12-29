/* The project pages. One layout for all of them: big name, one line on what it is, three facts, the work, one link.
   To change a page, change its entry here. Pieces: [file in w/<id>/, caption, size] where size is '' | 'wide' | 'tall' | 'full'.
   A file ending in .mp4 plays as a silent loop (give it a poster with the same name and .jpg). */
import { makeBook } from './book.js';
export const PAGES = {
  dropset: {
    name: 'Dropset', kind: 'Creative direction', year: '2026',
    line: 'Every screen, reel and post for a Barcelona club night',
    facts: [['My part', 'Creative director', 'Since October 2026'], ['Shown at', 'Luz de Gas + La Folie Douce', 'Barcelona and Val Thorens'], ['I make', 'Screens, reels, posts', 'The LED visuals behind the DJ and the whole Instagram']],
    links: [['Instagram', 'https://www.instagram.com/dropsetevents/'], ['YouTube', 'https://www.youtube.com/@DropsetEvents'], ['TikTok', 'https://www.tiktok.com/@dropsetevents'], ['Spotify', 'https://open.spotify.com/playlist/0IdSrM8X2vrDGtTq071rWx']],
    pieces: [['01-led-screen-simone-liberali.mp4', 'LED screen, Simone Liberali, 21.11', '', 'Loop for the big LED screen behind the DJ at Luz de Gas. A ticket wristband and ribbon over moving type.'], ['23-red-3d-loop-rings.mp4', 'Red 3D loop, letter rings, 21.11', '', 'Glossy red 3D letters turning in rings, for the big LED screen.'], ['17-led-screen-kaeru.mp4', 'LED screen, Kaeru, 21.11', '', 'Screen for Kaeru at Luz de Gas. Blue type on red and metal rings of text.'], ['03-sorley-reel.mp4', 'Reel, Sorley, 21.11', 'tap', 'Artist reel for Sorley, made for the night at Luz de Gas.'], ['24-red-3d-loop-letter-wall.mp4', 'Red 3D loop, letter wall, 21.11', '', 'A wall of glossy red 3D letters with the names of the night.'], ['18-led-screen-sorley.mp4', 'LED screen, Sorley, 21.11', '', 'Screen for Sorley at Luz de Gas. Red and blue rows that stretch and slide.'], ['09-led-screen-crusy-3d-stage.mp4', 'LED screen, Crusy, 24.10', '', 'Loop for the back LED screen. A red fur 3D stage with Crusy in the centre.'], ['28-red-3d-loop-tape.mp4', 'LED screen, metal tape, 24.10', '', 'A tangled metal tape with the DJ names, on red.'], ['04-simone-liberali-reel.mp4', 'Reel, Simone Liberali, 21.11', 'tap', 'Artist reel for Simone Liberali, made for the night at Luz de Gas.'], ['19-led-screen-fran-hernandez.mp4', 'LED screen, Fran Hernández, 24.10', '', 'Screen for Fran Hernández. A glowing red name, stretched across the wall.'], ['02-led-screen-3d-room.mp4', 'LED screen, 3D room, 21.11', '', 'Loop for the big LED screen. A 3D club room built around the Dropset logo.'], ['25-red-3d-loop-jelly-snowboards.mp4', 'Red 3D loop, jelly logo, 04.12', '', 'A red jelly Dropset logo between two snowboards, for Val Thorens.'], ['05-val-thorens-gta-reel.mp4', 'Reel, Val Thorens, 04.12', '', 'Promo reel in a video game style for the night at La Folie Douce, Val Thorens.'], ['20-led-screen-crusy-type.mp4', 'LED screen, Crusy type, 24.10', 'tap', 'Screen for Crusy. Sliced type in black, white and red.'], ['10-led-screen-sera-de-villalta.mp4', 'LED screen, Sera de Villalta, 04.12', '', 'Screen loop for Sera de Villalta at La Folie Douce. A chrome name, then moving type.'], ['21-led-screen-mecha.mp4', 'LED screen, Mecha, 24.10', 'tap', 'Screen for Mecha. A red tunnel of type and a spinning cylinder.'], ['22-led-screen-val-thorens-type.mp4', 'LED screen, Val Thorens, 04.12', '', 'Big moving type for Sera de Villalta at La Folie Douce.'], ['11-crusy-reel.mp4', 'Reel, Crusy, 24.10', 'tap', 'Artist reel for Crusy, made for the night at Luz de Gas.'], ['12-winter-barcelona-reel.mp4', 'Reel, winter in Barcelona, not released', '', 'End of year reel. A chrome Dropset D over a snowy Barcelona. Not released.'], ['41-thank-you-21-11-reel.mp4', 'Reel, thank you, 21.11', '', 'If you made it, you won it. The thank you reel after 21.11.'], ['43-barcelona-luz-de-gas-reel.mp4', 'Reel, back at Luz de Gas, 21.11', 'tap', 'Announcement reel for the second night at Luz de Gas.'], ['39-post-red-flyer-24-10.jpg', 'Post, line-up flyer, 24.10', '', 'The red line-up flyer for the first night.'], ['47-story-loud-year-done.jpg', 'Winter story, loud year, not released', '', 'End of year story for Dropset. A glossy green 3D tree with the logo embossed in it, modelled in Blender. Not released.'], ['c-sorley-01.jpg', 'Carousel, Sorley, 21.11', '', 'Carousel for Sorley at Luz de Gas, 21 November 2026. 4 slides, three of them move.', null, null, null, ['c-sorley-01.jpg', 'c-sorley-02.mp4', 'c-sorley-03.mp4', 'c-sorley-04.mp4']], ['c-simone-liberali-01.jpg', 'Carousel, Simone Liberali, 21.11', '', 'Carousel for Simone Liberali at Luz de Gas, 21 November 2026. 5 slides.', null, null, null, ['c-simone-liberali-01.jpg', 'c-simone-liberali-02.jpg', 'c-simone-liberali-03.mp4', 'c-simone-liberali-04.jpg', 'c-simone-liberali-05.jpg']], ['c-sera-de-villalta-01.jpg', 'Carousel, Sera de Villalta, 04.12', '', 'Carousel for Sera de Villalta at La Folie Douce, Val Thorens, 4 December 2026. 4 slides, three of them move.', null, null, null, ['c-sera-de-villalta-01.jpg', 'c-sera-de-villalta-02.mp4', 'c-sera-de-villalta-03.mp4', 'c-sera-de-villalta-04.mp4']], ['c-val-thorens-01.jpg', 'Carousel, Val Thorens, 04.12', '', 'The Val Thorens flyer and one moving slide from its carousel.', null, null, null, ['c-val-thorens-01.jpg', 'c-val-thorens-03.mp4']], ['c-mecha-01.jpg', 'Carousel, Mecha x Dropset, 24.10', '', 'The Mecha collab for the first night. 4 slides, with the animated ticket at the end.', null, null, null, ['c-mecha-01.jpg', 'c-mecha-02.mp4', 'c-mecha-03.jpg', 'c-mecha-04.mp4']], ['c-three-strips-24-10-01.jpg', 'Carousel, three strips, 24.10', '', 'Three slides for the first night, two of them move.', null, null, null, ['c-three-strips-24-10-01.jpg', 'c-three-strips-24-10-02.mp4', 'c-three-strips-24-10-03.mp4']], ['c-recap-24-10-01.jpg', 'Carousel, recap, 24.10', '', 'Three slides from the recap of the first night.', null, null, null, ['c-recap-24-10-01.jpg', 'c-recap-24-10-06.jpg', 'c-recap-24-10-07.jpg']], ['c-neon-21-11-01.jpg', 'Carousel, neon night, 21.11', '', 'Three slides from the neon carousel for the second night.', null, null, null, ['c-neon-21-11-01.jpg', 'c-neon-21-11-05.jpg', 'c-neon-21-11-06.jpg']], ['c-roro-tiramisu-01.jpg', 'Carousel, RORO tiramisu, 21.11', '', 'The RORO tiramisu collab. Three slides, two of them move.', null, null, null, ['c-roro-tiramisu-01.jpg', 'c-roro-tiramisu-03.mp4', 'c-roro-tiramisu-04.mp4']], ['r-coming-soon.mp4', 'Reel, coming soon, 21.11', 'tap', 'Teaser reel for the second night at Luz de Gas.'], ['r-red-recap.mp4', 'Reel, red recap, 24.10', 'tap', 'Recap reel of the first night, all in red.'], ['p-tonight-24-10.jpg', 'Post, tonight, 24.10', '', 'The post for the day of the first night.'], ['s-24-10-2.mp4', 'Story, the night, 24.10', '', 'Story from the first night at Luz de Gas.'], ['s-drop-2-sold-out.mp4', 'Story, drop 2 sold out, 21.11', '', 'Animated story: the second ticket drop is sold out.'], ['s-madrid-30-10.mp4', 'Story, Madrid, 30.10', '', 'Animated story for the Madrid date.'], ['s-val-thorens-abstract-1.mp4', 'Story, Val Thorens, 04.12', '', 'Abstract animated story for the night in Val Thorens.'], ['g-26-crusy-meet-the-artist-red-scribble.jpg', 'Meet the artist, Crusy, 24.10', '', 'Meet the artist post for Crusy, with a red scribble.'], ['g-15-fran-hernandez-film-credits-24-10.jpg', 'Story, Fran Hernández, 24.10', '', 'Fran Hernández announced like film credits.'], ['g-21-dress-up-show-up-21-11.jpg', 'Story, dress up, show up, 21.11', '', 'Story for the second night.'], ['s-xmas-video-1.mp4', 'Winter story, thank you 2026, not released', '', 'Animated end of year story for Dropset. Not released.'], ['s-xmas-10.jpg', 'Winter story, 2027, not released', '', 'End of year story for Dropset. Not released.'], ['s-xmas-11.jpg', 'Winter story, line-up tree, not released', '', 'End of year story for Dropset. Not released.']]
  },
  museum: {
    name: 'Burna Museum', long: true, kind: 'AR experience', year: '2026',
    line: 'An AR experience. A museum you walk through, with one zone for every Burna Boy album',
    facts: [['Made as', 'AR experience', 'A 7 minute walk through, best moments below'], ['Inside', '6 album zones', 'From L.I.F.E to I Told Them, in order'], ['Built in', 'Blender + Nomad Sculpt', 'Modelled and sculpted from scratch']],
    lead: [['01-entrance-fly-in.mp4', 'Flying in through the mouth'], ['08-outside-sky.mp4', 'The sky outside']], cols: 2,
    pieces: [['13-best-head-fly-in.mp4', 'Through the mouth', '', 'The camera glides up a red sequin carpet and into the museum through the giant sculpted head.'], ['14-best-red-path.mp4', 'The red path', '', 'Sequin stepping stones cross a black mirror floor towards the Twice as Tall zone.'], ['05-zone-love-damini.jpg', 'Love, Damini'], ['16-best-garden-gate.mp4', 'The way out', '', 'The dark hall opens through a tall arch onto a green garden and a sunset sky.'], ['06-zone-i-told-them.jpg', 'I Told Them'], ['17-best-garden-pool.mp4', 'The garden', '', 'A pool, a unicorn float, a sleeping leopard and two angels on the clouds.'], ['07-zone-twice-as-tall.jpg', 'Twice as Tall']]
  },
  toni: {
    name: 'Toni Novielli', kind: 'Web design', year: '2026',
    line: 'A website for a Barcelona event photographer, with a chain of 3D charms as the menu',
    facts: [['My part', 'Design, 3D and build', 'From the first sketch to the live site'], ['3D charms', '6 models', 'Cap, phone, his head, logo, flash, shades'], ['On the site', '11 projects', '113 photos and videos of his work']],
    links: [['Open toninovielli.com', 'https://toninovielli.com'], ['Toni on Instagram', 'https://www.instagram.com/toninovielli']],
    chain: 'w/toni/chain/index.html',
    text: 'Toni shoots events and nightlife in Barcelona. I modelled six things he is known for (his cap, his phone, his head, his logo, his flash and his shades) and hung them on one chain. That chain is the menu. The shades open the work, the phone opens the videos and the flash turns the lights on and off.',
    film: ['site-recording.mp4', 'A walk through toninovielli.com', 'loop'],
    pieces: []
  },
  typeg: {
    name: 'Type G', kind: 'Press kit', year: '2025', 
    line: 'An interactive press kit for a DJ, with her logo and look built from zero',
    facts: [['Client', 'Type G', 'DJ and producer'], ['My part', 'Press kit design', 'Photography was provided'], ['Format', '11 page interactive PDF', 'With links out to her sets and mixes']],
    lead: [['01-cover.jpg', 'Opening page']], cols: 2,
    pieces: [['02-logo-behind-decks.jpg', 'Her logo'], ['03-bio.jpg', 'Bio'], ['04-media-showcase.jpg', 'Media showcase'], ['05-promo-cassettes.jpg', 'Promo footage'], ['06-resources.jpg', 'Resources'], ['08-closing-page.jpg', 'Closing page']]
  },
  burnamag: {
    name: 'Burna Magazine', long: true, kind: 'Editorial', year: '2024', book: 'burnamag',
    line: 'A 16 page fanzine on Burna Boy, in loud red type and torn paper',
    facts: [['Made as', 'Self-initiated', 'One of my first editorial projects'], ['Format', '16 pages, A5', 'Plus a promo poster'], ['Built in', 'InDesign, Photoshop, Illustrator', 'Type, collage and layout']],
    cols: 3,
    pieces: [['01-front-cover.jpg', 'Front cover'], ['04-spread-its-plenty.jpg', 'Pages 8 and 9'], ['02-spread-portrait-lyrics.jpg', 'Pages 4 and 5'], ['05-spread-london-stadium.jpg', 'Pages 10 and 11'], ['07-back-cover.jpg', 'Back cover'], ['03-spread-love-damini.jpg', 'Pages 6 and 7'], ['06-spread-the-rise.jpg', 'Pages 12 and 13'], ['08-promo-poster.jpg', 'Promo poster']]
  },
  /* 16:56 Sofia: Dormant deserves its own page, with the floating magazine */
  dormant: {
    name: 'Dormant', dir: 'others', kind: 'Magazine', year: '2026', book: 'dormant',
    line: 'A magazine about sleep, designed by three of us',
    facts: [['Issue', '01, spring 2026', '192 pages. Flip through it below'], ['Made by', 'Three designers', 'Sofia Nikol, Anastasiia Zarva and Mariia Burmistrova'], ['My role', 'Art direction, 3D + AR', 'I made every 3D and AR piece, designed editorial pages and modelled in the shoots']],
    pieces: [['objects/obj-dormant-house.webp', 'Dormant, the house', '', 'House I sculpted for Dormant magazine, issue 01, 2026. Blender.'], ['01-dormant-cover.jpg', 'Dormant, cover', '', 'Dormant magazine, issue 01, spring 2026. Made with Anastasiia Zarva and Mariia Burmistrova.'], ['objects/obj-spiky-frame.webp', 'Dormant, 3D frame', '', '3D frame I built for a bedtime story in Dormant magazine, 2026.'], ['17-dormant-pages-16-17.jpg', 'Dormant, pages 16 and 17', '', 'Dormant magazine, issue 01, spring 2026. Made with Anastasiia Zarva and Mariia Burmistrova.'], ['objects/obj-dormant-pills.webp', 'Dormant, capsules', '', 'Capsules I made for Dormant magazine, 2026.'], ['52-dormant-pages-40-41.jpg', 'Dormant, pages 40 and 41', '', 'Dormant magazine, issue 01, spring 2026. Made with Anastasiia Zarva and Mariia Burmistrova.'], ['86-dormant-pages-114-115.jpg', 'Dormant, pages 114 and 115', '', 'Dormant magazine, issue 01, spring 2026. Made with Anastasiia Zarva and Mariia Burmistrova.']]
  },
  sn: {
    name: 'Everything else', long: true, dir: 'others', kind: 'More work', year: '',
    line: 'Dice, sweets, pillows and a 3D film',
    facts: [['Name dice', '3D animation', 'My name in falling dice and sweets'], ['Chaos / peace', '3D film', 'Three rooms, one ending'], ['sn. + VATA', 'Logos in motion', 'Pillows, a chrome globe, puffy tiles']],
    cols: 2,
    pieces: [['09-name-dice.mp4', 'Name dice', '', 'Red, lime and black dice raining around my name. Blender, December 2026.'], ['18-vata-puffy-plates.mp4', 'VATA, puffy logo', '', 'The VATA logo as green puffy tiles that inflate and let go. Logo animation.'], ['10-name-dice-wall.mp4', 'Name dice, wall', '', 'A wall of flipping dice that spells my name.'], ['20-sn-chrome-globe.mp4', 'sn. chrome globe', '', 'A chrome globe with my logos floating around it. Blender.'], ['14-chaos-peace-letters.mp4', 'Chaos / peace, ending', '', '“Give me your stars to hold.” The last shot of my chaos and peace film.'], ['19-vata-velvet-cushions.mp4', 'VATA, velvet cushions', '', 'A pile of velvet cushions in pink, blue, green and cream. Blender.'], ['12-name-dice-red-still.jpg', 'Name dice, close up', '', 'My name in dice, close up.'], ['13-chaos-peace-film.mp4', 'Chaos / peace, film', '', 'A green peace room, a purple tunnel and a checker room. It ends on “peace flows to me”.'], ['15-name-sweets.mp4', 'Name in sweets', '', 'My name in cookies, chocolate and candy.'], ['21-sn-pillows-falling.mp4', 'sn. pillows, falling', 'tap', 'My logo as velvet pillows that drop in and pile up. Blender.'], ['11-name-dice-pastel-still.jpg', 'Name dice, pastel', '', 'The same dice in pastel, on white.']]
  }
};
export const ORDER = ['dropset', 'museum', 'toni', 'typeg', 'burnamag', 'dormant', 'sn'];

const $ = s => document.querySelector(s), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = nb(h); return e; };
const box = $('#proj'), body = $('#projbody');
let last = null, names = {};
export function setNames(n) { names = n; }
export function has(id) { return !!PAGES[id]; }

const NAMES = ['Luz de Gas', 'La Folie Douce', 'Burna Boy', 'Nomad Sculpt', 'Type G', 'Toni Novielli', 'Hello Phone', 'Hello Kitty', 'Val Thorens', 'Simone Liberali', 'Fran Hernández', 'Sera de Villalta', 'Burna Magazine', 'Burna Museum', 'I Told Them', 'Love, Damini', 'Twice As Tall'];
const nb = t => NAMES.reduce((x, n) => x.split(n).join(n.replace(/ /g, '\u00a0')), String(t ?? ''));   /* a name never breaks over two lines */
function hl(text, tag, cls) {                       /* text on neon blocks, one block per line */
  const w = el(tag, 'hl ' + (cls || '')), s = el('span', '', text); w.append(s); return w;
}
/* the work as one strip bent away from you: small in the middle, big at the sides. Drag it, press a piece to open it big */
let stopStrip = null;
function strip(items, dir, proj) {
  const wrap = el('div', 'pc'), ring = el('div', 'pc-ring'), bar = el('div', 'pc-bar'), capl = el('span', '', 'Drag to explore. Press a piece to open it.'), capr = el('span', '', items.length + ' pieces');
  wrap.tabIndex = 0; wrap.setAttribute('aria-label', 'Work from ' + proj + '. Drag or use the arrow keys.');
  bar.append(capl, capr); wrap.append(ring);
  const reps = Math.max(1, Math.ceil(12 / items.length)), list = []; for (let r = 0; r < reps; r++) items.forEach((it, n) => list.push([it, n]));
  const tiles = list.map(([[file, cap, size], n]) => {
    const b = el('button', 'pc-t'), vid = /\.mp4$/.test(file), im = el('img');
    im.alt = cap; im.draggable = false; im.decoding = 'async'; im.src = dir + (vid ? file.replace(/\.mp4$/, '-poster.jpg') : file);
    b.append(im); if (vid && /tap/.test(size || '')) b.append(el('i', 'pc-v', ''));
    const t = { b, im, ar: 1.4, s: 0, w: 0, n, file, cap, vid, tap: /tap/.test(size || '') };
    im.onload = () => { if (im.decode) im.decode().catch(() => {}); t.ar = im.naturalWidth / im.naturalHeight || 1.4; lay(); };
    b.onmouseenter = b.onfocus = () => { capl.textContent = cap; };
    b.onmouseleave = b.onblur = () => { capl.textContent = 'Drag to explore. Press a piece to open it.'; };
    b.onclick = e => { if (moved > 6) { e.preventDefault(); return; } big(items, dir, n, proj); };
    ring.append(b); return t;
  });
  const DRIFT = 2 * Math.PI * 500 / 65.75 / 60, DRAG = 500 * .4 * Math.PI / 180;   /* per frame; per pixel dragged (0.4 degrees) */
  let W = 0, U = 1, total = 0, pos = 0, goal = 0, vel = 0, drag = null, moved = 0, raf = 0, auto = 1;
  const H = 240, TW = 280, P = 470, R = 500, Z0 = R, GAP = 2 * Math.PI * R / 11 - TW, WORLD = 1424;   /* the ring from her Framer site (Concept Art, Burna Museum): 11 cards of 280 x 240 on a circle of radius 500, seen from 470 */
  function lay() { let s = 0; for (const t of tiles) { t.w = TW; t.s = s + t.w / 2; s += t.w + GAP; t.b.style.width = t.w + 'px'; t.b.style.height = H + 'px'; t.b.style.margin = (-H / 2) + 'px 0 0 ' + (-t.w / 2) + 'px'; } total = s; draw(); }
  /* 29.12 Sofia: a piece vanished at the side while part of it was still in view. Pieces were hidden at one fixed angle, which on a wide window lies inside the picture. Now the angle is worked out from the window: a piece is hidden only once its nearest edge is outside, and shown again a little before it comes in, so its picture is ready */
  let edge = 2, edgeW = 0;
  function findEdge() { edgeW = W; const p = P * U; let a = .6; for (; a < 3; a += .01) { const x = R * Math.sin(a) - TW / 2 * Math.cos(a), z = -R * Math.cos(a) - TW / 2 * Math.sin(a); if (z >= p * .98 || R + p * Math.cos(a) < 0 || x * U * p / (p - z) > W / 2) break; } edge = a + .12; }
  function draw() {
    W = wrap.clientWidth || 1; U = Math.max(W / WORLD, W < 760 ? .5 : .95);   /* 28.12 Sofia: on the phone the ring is small and clearly curved, as on the computer */   /* on a phone the pieces are bigger, so the strip fills its band */ if (W !== edgeW) findEdge(); ring.style.perspective = P * U + 'px';
    for (const t of tiles) {
      const s = ((t.s - pos + total / 2) % total + total) % total - total / 2, th = s / R, x = R * Math.sin(th), z = -Z0 + R * (1 - Math.cos(th)), a = th * 180 / Math.PI, far = Math.abs(th) > edge;
      t.b.style.visibility = far ? 'hidden' : 'inherit';   /* 29.12 never 'visible': that kept the pieces of a closed page on top of the Work page, unseen but still pressable, so a tap on a piece there opened a piece of the project closed before */
      if (t.vid && !t.tap) {
        if (!far && !t.v) { const v = t.v = el('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.poster = t.im.src; kcChain(v, dir + t.file); v.setAttribute('aria-hidden', 'true');   /* the whole reel, never a cut; the short loop only where no full one exists */ t.b.insertBefore(v, t.im.nextSibling); }
        if (t.v) { if (far) { if (!t.v.paused) t.v.pause(); } else if (t.v.paused && !t.wait) { t.wait = 1; const q = t.v.play(); if (q && q.then) q.then(() => { t.wait = 0; t.b.classList.add('live'); }, () => { t.wait = 0; }); else t.wait = 0; } }
      }
      if (!far) { t.b.style.transform = `scale(${U}) translate3d(${x}px,0,${z}px) rotateY(${-a}deg)`; t.b.style.zIndex = Math.round(1000 + z); }
    }
  }
  const clampPos = () => {}, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick() {
    raf = 0; if (!wrap.isConnected) return;
    const now = performance.now(), dt = Math.min(50, now - (tick.t || now)) / 16.67; tick.t = now;
    if (!drag) { if (Math.abs(vel) > .05) { goal += vel * dt; vel *= Math.pow(.8, dt); } else if (!still) { goal += DRIFT * dt; } }   /* one turn in 65.75 s, as in Framer; it does not stop under the cursor */
    pos = goal; draw(); raf = requestAnimationFrame(tick);
  }
  wrap.addEventListener('pointerdown', e => { drag = { x: e.clientX, p: goal, t: performance.now(), lx: e.clientX }; moved = 0; vel = 0; wrap.classList.add('grab'); });
  addEventListener('pointermove', e => { if (!drag) return; const d = e.clientX - drag.x; moved = Math.max(moved, Math.abs(d)); goal = drag.p - d * DRAG / U; drag.lx = e.clientX;   /* no throw after letting go, as in Framer */ });
  const up = () => { if (!drag) return; drag = null; wrap.classList.remove('grab'); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  wrap.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); goal += e.deltaX * DRAG; } }, { passive: false });
  wrap.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { vel = 60; e.preventDefault(); } if (e.key === 'ArrowLeft') { vel = -60; e.preventDefault(); } });
  wrap.addEventListener('pointerenter', () => { auto = 0; }); wrap.addEventListener('pointerleave', () => { auto = 1; });
  addEventListener('resize', draw);
  if (stopStrip) stopStrip(); stopStrip = () => { cancelAnimationFrame(raf); removeEventListener('pointermove', up); removeEventListener('resize', draw); };
  const holder = el('div', 'pcw'); holder.append(wrap, bar);
  requestAnimationFrame(() => { lay(); pos = goal = tiles[0].w / 2; tick(); });
  return holder;
}
/* one piece, big, with its info box */
const lb = el('div', 'plb'); lb.hidden = true; document.body.append(lb);
/* 16:10 Sofia: a carousel is one piece that opens on the slides she picked. Its 8th field is the list of slide files; s is the slide shown */
/* 18:45 the sharp videos live in the site's media storage (window.KCBLOB in blobs.js: site path -> url). A video tries that copy first, then the -full file, then the short file */
const kcChain = window.kcChain;
const LIVE = { globe: ['live-globe.js', 'mountGlobe'], dice: ['live-dice.js', 'mountDice'], 'dormant-pills': ['live-capsules.js', 'mountCapsules'], 'spiky-frame': ['live-spiky-frame.js', 'mountSpikyFrame'], 'dormant-house': ['live-dormant-house.js', 'mountDormantHouse'], 'metal-shape': ['live-metal-shape.js', 'mountMetalShape'], 'sn-model': ['live-sn-logo.js', 'mountSnLogo'], pillow: ['live-pillow.js', 'mountPillow'], 'museum-head': ['live-museum-head.js', 'mountMuseumHead'], 'museum-angel': ['live-museum-angel.js', 'mountMuseumAngel'], 'sn-avatar-2': ['live-sn-avatar.js', 'mountSnAvatar'] };
const TONI = { head: 'cabeza', cap: 'gorra', glasses: 'gafas', light: 'flash', logo: 'logo', phone: 'movil' };   /* 18:03 Sofia: Toni's charms must turn too. They are drawn by his chain's own code, one charm at a time (w/toni/chain/one.html) */
const FLASH = /c-simone-liberali-03|c-sorley-02|c-sera-de-villalta-02|c-val-thorens-0[234]|c-three-strips-24-10-0[23]/;
function big(items, dir, n, proj, s = 0) {
  const go = k => big(items, dir, (k + items.length) % items.length, proj);
  const [f0, cap, size0, about] = items[n], sl = items[n][7]; if (sl) s = ((s % sl.length) + sl.length) % sl.length;
  const file = sl ? sl[s] : f0, size = (size0 || '') + (FLASH.test(file) ? ' tap' : ''), vid = /\.mp4$/.test(file); lb.textContent = ''; lb.hidden = false;
  const m = el(vid ? 'video' : 'img', 'plb-m' + (/\.(webp|png)$/.test(file) ? ' cut' : ''));   /* cut-out pictures float on the page, no dark box */
  if (vid) { m.controls = true; m.loop = m.playsInline = true; m.muted = true; m.autoplay = !/tap/.test(size || ''); m.poster = dir + file.replace(/\.mp4$/, '-poster.jpg'); } else m.alt = cap;
  if (vid && sl) m.src = dir + file;
  else if (vid) { kcChain(m, dir + file); }   /* the whole piece when there is one, else the short loop */
  else m.src = dir + file;
  /* 15:34 Sofia: an opened 3D object must turn. 16:14: the first version looked soft and jerky. Now it is drawn on a canvas at screen sharpness and blends between neighbouring views, so the turn is continuous. Sheets: turn-<name>-1/2/3.webp (48 views, 16 per sheet, 4 x 4) or the older single turn-<name>.webp (36 views, 6 x 6) */
  /* 17:03 Sofia: hard, shiny objects are real 3D, drawn live (LIVE: object name -> [module, function]); the still stays if 3D can't start */
  const lk = (file.match(/objects\/obj-([^/]+)\.webp$/) || [])[1];
  /* 20:26 Sofia: no flash of the big still before the 3D object. While it loads, the card shows the sn. logo and name (like the site's opening), then the object fades in */
  const wait = () => { const d = el('div', 'plb-ld'); d.append(el('i'), el('b', '', 'sofia nikol')); m.style.display = 'none'; setTimeout(() => { if (!lb.hidden && m.isConnected) m.after(d); }, 0); return d; };
  const show = (t, d) => { d.remove(); t.style.display = ''; t.classList.add('wait'); requestAnimationFrame(() => requestAnimationFrame(() => t.classList.remove('wait'))); };
  const tk = /toni\/objects\//.test(dir + file) && TONI[(lk || '').replace(/-\d+$/, '')];
  if (tk) { const t = el('iframe', 'plb-m cut turn live'); t.title = cap + '. Drag to turn it.'; t.setAttribute('allowtransparency', 'true'); t.style.setProperty('--ar', 1); t.style.display = 'none'; t.src = 'w/toni/chain/one.html?id=' + tk; const ld = wait(); setTimeout(() => { if (!lb.hidden && m.isConnected) m.after(t); }, 0);
    const on = e => { if (e.source !== t.contentWindow || !e.data || !e.data.toniOne) return; removeEventListener('message', on); if (e.data.toniOne !== 'ready' || lb.hidden || !t.isConnected) { t.remove(); ld.remove(); m.style.display = ''; return; } show(t, ld); m.remove(); info.insertBefore(el('span', 'plb-w', 'Drag to turn it any way.'), info.querySelector('.op') || info.querySelector('.plb-b')); };
    addEventListener('message', on); }
  else if (LIVE[lk]) { const [mod, fn] = LIVE[lk], base = (dir + file).replace(/obj-[^/]+$/, 'live/'), ld = wait();
    Promise.all([import('./three.module.min.js'), import('./' + base + mod)]).then(async ([T, M]) => { if (lb.hidden || !m.isConnected) return;
      const t = el('div', 'plb-m cut turn live wait'); t.setAttribute('role', 'img'); t.setAttribute('aria-label', cap + '. Drag to turn it.'); t.style.setProperty('--ar', 1); m.after(t); m.style.display = 'none';
      try { const g = await M[fn](t, { base, three: T }); const c = t.querySelector('canvas'); if (c) c.style.touchAction = 'none';
        if (lb.hidden || !t.isConnected) return g.dispose(); m.remove(); show(t, ld);
        info.insertBefore(el('span', 'plb-w', 'Drag to turn it any way.'), info.querySelector('.op') || info.querySelector('.plb-b'));
        const watch = () => { if (lb.hidden || !t.isConnected) g.dispose(); else setTimeout(watch, 300); }; watch();
      } catch (e) { window.kcLiveErr = String(e); t.remove(); ld.remove(); m.style.display = ''; } }, e => { window.kcLiveErr = String(e); ld.remove(); m.style.display = ''; }); }
  else if (/objects\/obj-[^/]+\.webp$/.test(file)) { const base = dir + file.replace('obj-', 'turn-').replace(/\.webp$/, '');
    const start = (sheets, cols, rows) => { if (lb.hidden || !m.isConnected) return; const per = cols * rows, N = per * sheets.length, cw = sheets[0].naturalWidth / cols, ch = sheets[0].naturalHeight / rows;
      const t = el('canvas', 'plb-m cut turn'); t.setAttribute('role', 'img'); t.setAttribute('aria-label', cap + '. Drag to turn it.'); t.style.setProperty('--ar', cw / ch); const cx = t.getContext('2d');
      let f = 0, v = N / 9, held = null, last = performance.now(), shown = -1, W = 0;
      const fit = () => { const r = t.getBoundingClientRect(), w = Math.max(2, Math.round(Math.min(r.width * Math.min(devicePixelRatio || 1, 3), cw * 1.5))); if (w !== W) { W = w; t.width = w; t.height = Math.round(w * ch / cw); shown = -1; } };
      const one = (k, a) => { k = ((k % N) + N) % N; const im = sheets[Math.floor(k / per)], q = k % per; cx.globalAlpha = a; cx.drawImage(im, (q % cols) * cw, Math.floor(q / cols) * ch, cw, ch, 0, 0, t.width, t.height); };
      const put = () => { fit(); const ff = ((f % N) + N) % N; if (Math.abs(ff - shown) < .004) return; shown = ff; const k = Math.floor(ff), a = ff - k; cx.clearRect(0, 0, t.width, t.height); cx.imageSmoothingQuality = 'high'; one(k, 1); if (a > .02) one(k + 1, a); };
      const tick = now => { if (!t.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now; if (!held) { f += v * dt; v += (N / 9 * Math.sign(v || 1) - v) * Math.min(1, dt * 1.2); } put(); requestAnimationFrame(tick); };
      t.onpointerdown = e => { held = { x: e.clientX, f, t: performance.now(), lx: e.clientX }; v = 0; t.setPointerCapture(e.pointerId); t.classList.add('grab'); e.preventDefault(); };
      t.onpointermove = e => { if (!held) return; const now = performance.now(), w = t.clientWidth || 300; f = held.f + (e.clientX - held.x) / w * N; v = (e.clientX - held.lx) / w * N / Math.max(.008, (now - held.t) / 1000); held.lx = e.clientX; held.t = now; };
      t.onpointerup = t.onpointercancel = () => { if (!held) return; held = null; t.classList.remove('grab'); v = Math.max(-N * 1.6, Math.min(N * 1.6, v)) || N / 9; };
      m.replaceWith(t); info.insertBefore(el('span', 'plb-w', 'Drag to turn it.'), info.querySelector('.op') || info.querySelector('.plb-b')); requestAnimationFrame(tick); };
    const load = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
    Promise.all([1, 2, 3].map(k => load(base + '-' + k + '.webp'))).then(a => start(a, 4, 4), () => load(base + '.webp').then(im => start([im], 6, 6), () => {})); }
  const info = el('div', 'plb-i'); info.append(el('span', 'plb-n', proj + '  ' + (n + 1) + ' / ' + items.length), hl(cap, 'strong', 'fb'), el('p', 'plb-a', about || PAGES[items[n][4] || last] && PAGES[items[n][4] || last].line + '.' || ''));
  if (vid && /tap/.test(size || '')) info.append(el('span', 'plb-w', 'This one flashes fast. Press play to watch it.'));
  if (sl && sl.length > 1) { const row = el('div', 'plb-s'), a = el('button', 'pb', '←'), b = el('button', 'pb', '→'), sw = d => big(items, dir, n, proj, s + d);
    a.setAttribute('aria-label', 'Previous slide'); b.setAttribute('aria-label', 'Next slide'); a.onclick = e => { e.stopPropagation(); sw(-1); }; b.onclick = e => { e.stopPropagation(); sw(1); };
    row.append(a, el('span', 'plb-n', 'Slide ' + (s + 1) + ' / ' + sl.length), b); info.append(row);
    let x0 = null; m.addEventListener('pointerdown', e => { x0 = e.clientX; }); m.addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 44) sw(e.clientX < x0 ? 1 : -1); x0 = null; }); if (!vid) m.style.touchAction = 'pan-y'; }
  const nav = el('div', 'plb-b'), pr = el('button', 'pb', '← Previous'), nx = el('button', 'pb', 'Next →'), cl = el('button', 'pb', 'Close ×');
  pr.onclick = e => { e.stopPropagation(); go(n - 1); }; nx.onclick = e => { e.stopPropagation(); go(n + 1); }; cl.onclick = shut;
  nav.append(pr, nx, cl); if (items[n][4]) { const op = el('button', 'pb op', 'Open the ' + PAGES[items[n][4]].name + ' project →'); op.onclick = e => { e.stopPropagation(); const id = items[n][4]; shut(); show(id); }; info.append(op); } info.append(nav); lb.append(m, info);
  lb.onclick = e => { if (e.target === lb) shut(); };
  lb.dataset.n = n; lb._go = go; cl.focus({ preventScroll: true });
}
function shut() { lb.querySelectorAll('video').forEach(v => v.pause()); lb.hidden = true; lb.textContent = ''; }
function render(id) {
  const p = PAGES[id]; body.textContent = '';
  const top = el('p', 'pk'); top.append(el('span', '', p.kind), el('span', '', p.year)); body.append(top);
  { const t = el('h2', 'pt' + (p.long ? ' long' : '')); t.setAttribute('aria-label', p.name); let n = 0; for (const ch of p.name) { if (/\s/.test(ch)) { t.append(ch); continue; } const c = el('span', 'ch', ch); c.setAttribute('aria-hidden', 'true'); c.style.setProperty('--i', n++); t.append(c); } body.append(t, hl(p.line, 'p', 'pl')); }   /* 15:04 Sofia: text arrives with motion. The name lands letter by letter */
  const f = el('div', 'pf'); for (const [a, b, c] of p.facts) { const d = el('div'); d.append(el('span', 'fa', a), hl(b, 'strong', 'fb'), el('span', 'fc', c)); f.append(d); } body.append(f);
  const dir = 'w/' + (p.dir || id) + '/';
  const piece = ([file, cap, size]) => {
    const fig = el('figure', size || ''), src = dir + file; let m;
    if (/\.mp4$/.test(file)) {
      const tap = /tap/.test(size || '');
      m = el('video'); m.muted = m.loop = m.playsInline = true; m.autoplay = !tap; m.preload = tap ? 'none' : 'metadata'; m.poster = src.replace(/\.mp4$/, '-poster.jpg'); kcChain(m, src);   /* the whole sharp file first, the short loop only if there is none */ m.setAttribute('aria-label', cap);
      if (tap) { const b = el('button', 'play', 'Play'); b.onclick = () => { if (m.paused) { m.play(); b.textContent = 'Pause'; } else { m.pause(); b.textContent = 'Play'; } }; fig.append(b); }
    } else { m = el('img'); m.loading = 'lazy'; m.decoding = 'async'; m.alt = cap; m.src = src; }
    fig.prepend(m); fig.append(el('figcaption', '', cap)); return fig;
  };
  if (p.hero) { const w = el('div', 'pw'); w.append(piece(p.hero), el('p', 'pp', p.text)); body.append(w); }
  if (p.chain) {                                     /* his real chain, live: swing it, press a charm */
    const w = el('div', 'pw live'), f = el('iframe', 'pch'), dark = () => document.documentElement.classList.contains('dark');
    f.title = 'The interactive chain from toninovielli.com'; f.setAttribute('allowtransparency', 'true'); f.loading = 'eager';
    f.src = p.chain + '?light=' + (dark() ? 0 : 1);
    const sync = () => { try { f.contentWindow.postMessage({ toniLuz: !dark(), from: 'page' }, '*'); } catch (e) {} };
    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    w.append(f, el('p', 'pp', p.text)); body.append(w);
  }
  const all = [...(p.lead || []), ...p.pieces];
  let behind = false;
  if (p.book) { const bk = makeBook(p.book), hint = el('p', 'bkh', 'Drag to turn it. Click a page to flip it.');
    if (all.length > 3) { behind = true; const w = el('div', 'bkw'); bk.append(el('div', 'bkz')); w.append(strip(all, dir, p.name), bk); body.append(w, hint); }   /* 17:36 Sofia: the moving carousel sits behind the floating magazine */
    else body.append(bk, hint); }   /* the magazine itself, floating, with pages that turn */
  if (p.film) {
    const [file, cap, mode] = p.film, fig = el('figure', 'pv'), v = el('video');
    v.playsInline = true; v.preload = 'metadata'; v.poster = dir + file.replace(/\.mp4$/, '-poster.jpg'); v.setAttribute('aria-label', cap);
    if (mode === 'loop') { v.muted = v.loop = v.autoplay = true; } else v.controls = true;
    kcChain(v, dir + file); fig.append(v, el('figcaption', '', cap)); body.append(fig);
  }
  if (behind) {} else if (all.length > 3) body.append(strip(all, dir, p.name));
  else if (all.length) { const g = el('div', 'pg'); all.forEach(x => g.append(piece(x))); body.append(g); }
  const e = el('div', 'pe');
  /* 28.12 Sofia: the social links are shown as icons, not as text buttons */
  const ICON = { Instagram: '<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.25"/>',
    YouTube: '<path fill-rule="evenodd" d="M12 4.6c-3.6 0-6.5.2-8 .6-1 .3-1.7 1-2 2C1.7 8.500 1.500 10.100 1.500 12s.2 3.500.5 4.800c.3 1 1 1.700 2 2 1.500.4 4.400.6 8 .6s6.500-.2 8-.6c1-.3 1.700-1 2-2 .3-1.300.5-2.900.5-4.800s-.2-3.500-.5-4.800c-.3-1-1-1.700-2-2-1.500-.4-4.400-.6-8-.6zM9.900 8.700l5.700 3.300-5.700 3.300z"/>',
    TikTok: '<path d="M16.600 5.820a4.280 4.280 0 0 1-1.050-2.820h-3.100v12.400a2.590 2.590 0 1 1-2.590-2.590c.270 0 .530.040.780.120V9.770a5.730 5.730 0 1 0 4.910 5.670V9.010a7.350 7.350 0 0 0 4.300 1.380V7.300a4.300 4.300 0 0 1-3.250-1.480z"/>',
    Spotify: '<circle cx="12" cy="12" r="10.2"/><g fill="none" stroke="var(--bg,#e6e6e7)" stroke-linecap="round"><path d="M6.600 9.300c3.700-1.100 7.800-.8 11 1.100" stroke-width="2"/><path d="M7.200 12.500c3.100-.9 6.500-.6 9.200 1" stroke-width="1.700"/><path d="M7.800 15.500c2.500-.7 5.200-.5 7.400.8" stroke-width="1.400"/></g>' };
  for (const k of p.links || (p.link ? [p.link] : [])) { const ic = ICON[k[0]], a = el('a', ic ? 'pb ico' : 'pb', ic ? '' : k[0] + ' \u2197\uFE0E'); if (ic) { a.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">' + ic + '</svg>'; a.setAttribute('aria-label', k[0]); a.title = k[0]; } a.href = k[1]; a.target = '_blank'; a.rel = 'noopener'; e.append(a); }
  const ids = ORDER.filter(has), nx = ids[(ids.indexOf(id) + 1) % ids.length];
  /* 29.12 Sofia: a previous project button beside the next one */
  const pv = ids[(ids.indexOf(id) - 1 + ids.length) % ids.length];
  if (pv && pv !== id) { const n = el('button', 'pb pv', '← Previous: ' + PAGES[pv].name); n.onclick = () => show(pv); e.append(n); }
  if (nx && nx !== id) { const n = el('button', 'pb nx', 'Next: ' + PAGES[nx].name + ' →'); n.onclick = () => show(nx); e.append(n); }
  body.append(e);
}
export function show(id, x, y) {
  if (!has(id)) return false;
  render(id); last = id; box.scrollTop = 0;
  box.style.setProperty('--x', (x ?? innerWidth / 2) + 'px'); box.style.setProperty('--y', (y ?? innerHeight / 2) + 'px');
  box.classList.add('on'); document.documentElement.classList.add('inproj'); $('#stage').inert = true;
  try { history.replaceState(null, '', '#' + id); } catch (e) {}
  return true;
}
/* 27.12 the floating work page opens one piece big, from any section */
export function piece(items, n, label) { big(items, '', n, label); }
export function hide() {
  if (!last) return; last = null; shut(); setTimeout(() => { if (!last) body.textContent = ''; }, 1000);   /* a closed page leaves nothing behind */
  if (stopStrip) { stopStrip(); stopStrip = null; } box.classList.remove('on'); document.documentElement.classList.remove('inproj'); $('#stage').inert = false;
  box.querySelectorAll('video').forEach(v => v.pause());
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
}
$('#projback').onclick = hide; { const w = $('#now'); if (w) w.addEventListener('click', e => { e.preventDefault(); hide(); }); }
addEventListener('keydown', e => { if (!lb.hidden) { if (e.key === 'Escape') { shut(); e.stopImmediatePropagation(); } else if (e.key === 'ArrowRight') lb._go(+lb.dataset.n + 1); else if (e.key === 'ArrowLeft') lb._go(+lb.dataset.n - 1); return; } if (e.key === 'Escape') hide(); });
function fromHash() { const h = location.hash.slice(1).replace(/~(dark|light)/, ''); if (has(h)) show(h); }
addEventListener('hashchange', fromHash); fromHash();
