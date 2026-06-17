/* ════════════════════════════════════════════════════════════════
   HAPPY BIRTHDAY, SONY — shared script
   Loaded on every page. Builds the nav/footer/preloader/background
   "components", wires shared effects, then runs a page-specific
   init function based on <body data-page="...">.
   ════════════════════════════════════════════════════════════════ */

/* ───────────────────────── content data ─────────────────────────
   CUSTOMIZE: every string in this block is yours to rewrite.        */

const NAV_LINKS = [
  { href:'index.html',   label:'Home',           key:'home'    },
  { href:'journey.html', label:'Our Journey',    key:'journey' },
  { href:'reasons.html', label:'Reasons',        key:'reasons' },
  { href:'letters.html', label:'Letters',        key:'letters' },
  { href:'dreams.html',  label:'Future Dreams',  key:'dreams'  },
  { href:'video.html',   label:'Birthday Video', key:'video'   },
];

const MEETING_DATE = new Date('2022-04-25T00:00:00');

const JOURNEY = [
  { date: 'April 25, 2022', title: 'The day we met', text: 'A message on a screen, sent by someone neither of us had met, and somehow, it turned into our beautiful beginning. I did not know it yet, but that was the day my favorite person walked into my life.' },
  { date: 'Summer 2022', title: 'Becoming Yours', text: 'Those sweet early days when you became my girlfriend. Even with the distance, holding your hand and feeling your warm hugs made everything feel perfect. We were so completely in love.' },
  { date: 'The Hard Times', title: 'The Space Between Us', text: 'Then came the distance, the misunderstandings, and the painful phase where we went our separate ways. Being exes was incredibly hard, and the silence was heavy, but we never truly forgot the bond we shared.' },
  { date: 'Lately', title: 'Finding Our Way Back', text: 'Lately, we have started talking again, and that old, beautiful warmth has returned. We are getting closer day by day, realizing that what we built was too special to stay broken.' },
  { date: 'Today', title: 'Your 23rd birthday', text: 'Twenty-three candles, and I am celebrating them with so much gratitude that life has brought us back together. I am so glad we are writing this new chapter, and I hope we keep getting closer.' },
];

const REASONS = [
  'Your eyes — I have never needed a photo to remember how beautiful they are in person.',
  'Your smile — I can hear that familiar warmth in your voice, just like I did back then.',
  'The memories of holding your hand — the soft, warm feeling that I\'ve never forgotten.',
  'Your warm hugs — how they used to make all the distance disappear, and how I long to feel them again.',
  'Your voice — my absolute favorite sound, especially when we talk late into the night again.',
  'The way we can talk for hours now, just like we did when you were my girlfriend.',
  'Your willingness to look past our painful breakup and find our way back together.',
  'How you still remember the little things I mentioned years ago, when we first started.',
  'Your intelligence — you still challenge me and inspire me just by being you.',
  'The strength you showed when we were apart, and the grace you show now as we heal.',
  'Your gentleness — you have a way of calming my heart that no one else ever could.',
  'The way our history makes our bond feel deeper and more unbreakable than ever.',
  'Your honesty — even when we had to face the hard truth of being apart.',
  'How familiar and safe it feels to be getting closer to you again.',
  'Your cuteness — how you still make me smile with the same silly things.',
  'The way you forgive, showing me what true love and maturity look like.',
  'How you make me want to be a better man, both back then and even more so now.',
  'Your courage in opening your heart to me again, despite the mistakes of our past.',
  'The quiet hope of our new beginning, and how right it feels to have you back in my life.',
  'You — simply, entirely, and the fact that through every chapter, my heart kept choosing you.',
];

const LETTERS = [
  { key:'miss',  label:"Open when you miss me",        icon:'<svg viewBox="0 0 24 24" width="48" height="48" stroke="var(--rose-soft)" stroke-width="1.5" fill="rgba(255, 127, 163, 0.15)" stroke-linecap="round" stroke-linejoin="round" class="letter-icon"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>',
    text:"If you're missing me right now, know that I'm missing you too. Through our time apart as exes, and now as we get closer again, you've never really left my mind. The distance makes me miss your hugs, but it also makes me sure that you are the one I want." },
  { key:'sad',   label:"Open when you're sad",          icon:'<svg viewBox="0 0 24 24" width="48" height="48" stroke="var(--rose-soft)" stroke-width="1.5" fill="rgba(255, 127, 163, 0.05)" stroke-linecap="round" stroke-linejoin="round" class="letter-icon"><path d="M17.5 19A5.5 5.5 0 0 0 18 8.02A7.5 7.5 0 0 0 4 11.5a4.5 4.5 0 0 0-.5 8.94Z"></path><path d="M12 13v6" stroke="var(--rose)"></path><path d="M8 15v4" stroke="var(--rose)"></path><path d="M16 15v4" stroke="var(--rose)"></path></svg>',
    text:"Whatever is weighing on you, you don't have to carry it alone. We've been through a lot, including the pain of being apart, but I'm back in your corner now. Let me share the weight, I'm not going anywhere this time." },
  { key:'lonely',label:"Open when you're lonely",       icon:'<svg viewBox="0 0 24 24" width="48" height="48" stroke="var(--rose-soft)" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="letter-icon"><path d="M12 2S9 5 9 7a3 3 0 0 0 6 0c0-2-3-5-3-5Z" fill="rgba(255, 127, 163, 0.3)" stroke="var(--rose)"></path><path d="M9 13v8a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-8Z"></path><path d="M6 13h12" stroke="var(--rose-soft)"></path></svg>',
    text:"When loneliness hits, remember our history and how we are finding our way back. We survived the silence of our breakup, and we are getting closer every day. You are loved, deeply and always, by the one who never stopped caring." },
  { key:'motiv', label:"Open when you need motivation", icon:'<svg viewBox="0 0 24 24" width="48" height="48" stroke="var(--rose-soft)" stroke-width="1.5" fill="rgba(255, 127, 163, 0.15)" stroke-linecap="round" stroke-linejoin="round" class="letter-icon"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    text:"You are so strong, Sony. You got through our hardest days apart, and you are building a beautiful life. I'm so proud of you, and I'm so excited to support you as we build our new chapter together. Keep going, I believe in you completely." },
  { key:'sleep', label:"Open when you can't sleep",     icon:'<svg viewBox="0 0 24 24" width="48" height="48" stroke="var(--rose-soft)" stroke-width="1.5" fill="rgba(255, 127, 163, 0.1)" stroke-linecap="round" stroke-linejoin="round" class="letter-icon"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="rgba(255, 127, 163, 0.15)"></path><path d="M19 3v4M21 5h-4M15 2v2M16 3h-2" stroke="var(--rose-soft)" stroke-width="1"></path></svg>',
    text:"Close your eyes and remember the warmth of holding my hand and hugging me. That feeling is still real, and it's waiting for us. Sleep peacefully, knowing that we are finding our way back to each other. I'll be right here." },
];

const DREAMS = [
  { emoji:'🎬', text:'Watch movies together again, cuddled up on the same couch, with no screens or miles between us.' },
  { emoji:'🎂', text:'Celebrate birthdays together in person, making up for the ones we had to spend apart.' },
  { emoji:'✈️', text:'Travel to new places together, creating a fresh chapter of adventures just for the two of us.' },
  { emoji:'💞', text:'Build new memories, healing the past and replacing old hurts with beautiful new moments side by side.' },
  { emoji:'📸', text:'Take loads of photos together, capturing our smiles in person so we never have to rely on memories alone.' },
  { emoji:'🌙', text:'Grow old together, never letting anything, not even our past mistakes or distance, pull us apart again.' },
];

/* ═══════════════════ preloader ═══════════════════ */
function initPreloader(){
  const pre = document.getElementById('preloader');
  if(!pre) return;
  const minDelay = new Promise(r=>setTimeout(r,900));
  const ready = new Promise(r=>{
    if(document.readyState==='complete') r();
    else window.addEventListener('load', r, { once:true });
  });
  Promise.all([minDelay, ready]).then(()=>{
    pre.classList.add('hide');
    document.body.classList.add('loaded');
  });
}

/* ═══════════════════ nav + footer (reusable components) ═══════════════════ */
function renderNav(){
  const mount = document.getElementById('site-nav');
  if(!mount) return;
  const current = document.body.dataset.page;
  const links = NAV_LINKS.map(l=>
    `<a href="${l.href}" data-internal class="${l.key===current?'active':''}">${l.label}</a>`
  ).join('');
  mount.innerHTML = `<div class="nav-inner glass"><span class="nav-brand">K &amp; S</span>${links}</div>`;
}

function renderFooter(){
  const mount = document.getElementById('site-footer');
  if(!mount) return;
  const year = new Date().getFullYear();
  mount.innerHTML = `<p>Made across the distance, ${year} — <span class="script" style="font-size:1.1em; color:var(--rose-soft);">Kiddo &amp; Sony</span></p>`;
}

/* ═══════════════════ ambient background ═══════════════════ */
function buildAmbience(){
  const bg = document.getElementById('bg-fx');
  if(!bg) return;
  for(let i=0;i<90;i++){
    const s = document.createElement('div');
    s.className = 'star';
    const size = (Math.random()*2.2+0.8).toFixed(1);
    s.style.width = size+'px'; s.style.height = size+'px';
    s.style.top = Math.random()*100+'%'; s.style.left = Math.random()*100+'%';
    s.style.animationDelay = (Math.random()*4)+'s';
    s.style.animationDuration = (2.4+Math.random()*2.4)+'s';
    bg.appendChild(s);
  }
  const blobs = [
    {w:320,h:320,top:'4%', left:'74%', c:'rgba(255,61,110,.35)'},
    {w:360,h:360,top:'62%',left:'4%',  c:'rgba(74,29,114,.55)'},
    {w:240,h:240,top:'38%',left:'46%', c:'rgba(92,14,42,.45)'}
  ];
  blobs.forEach(b=>{
    const n = document.createElement('div');
    n.className = 'nebula';
    n.style.width=b.w+'px'; n.style.height=b.h+'px';
    n.style.top=b.top; n.style.left=b.left; n.style.background=b.c;
    n.style.animationDuration = (16+Math.random()*10)+'s';
    bg.appendChild(n);
  });
  setInterval(()=>{
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = Math.random()<0.5 ? '✨' : '💗';
    p.style.left = Math.random()*100+'%';
    p.style.animationDuration = (8+Math.random()*6)+'s';
    bg.appendChild(p);
    setTimeout(()=>p.remove(), 15000);
  }, 1400);
}

/* ═══════════════════ cursor glow ═══════════════════ */
function initCursorGlow(){
  const glow = document.getElementById('cursor-glow');
  if(!glow) return;
  window.addEventListener('mousemove', e=>{
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
  });
}

/* ═══════════════════ page-fade navigation ═══════════════════ */
function initPageTransitions(){
  document.addEventListener('click', e=>{
    const a = e.target.closest('a[data-internal]');
    if(!a) return;
    e.preventDefault();
    const href = a.getAttribute('href');
    document.body.classList.add('fade-out');
    setTimeout(()=>{ window.location.href = href; }, 380);
  });
}

/* ═══════════════════ hidden heart easter egg ═══════════════════ */
function initHiddenHeart(){
  document.addEventListener('click', e=>{
    const egg = e.target.closest('.hidden-heart-egg');
    if(!egg) return;
    document.body.classList.add('fade-out');
    setTimeout(()=>{ window.location.href = 'secret.html'; }, 420);
  });
}

/* ═══════════════════ reveal on scroll ═══════════════════ */
function initReveal(){
  const els = document.querySelectorAll('.reveal');
  if(!els.length) return;
  const io = new IntersectionObserver(entries=>{
    entries.forEach(en=>{ if(en.isIntersecting) en.target.classList.add('in'); });
  }, { threshold:0.18 });
  els.forEach(el=>io.observe(el));
}

/* ═══════════════════ music player ═══════════════════ */
function initMusicPlayer(){
  const mount = document.getElementById('music-player');
  if(!mount) return;
  mount.innerHTML = `
    <audio id="bg-audio" loop>
      <source src="assets/audio/background-music.mp3" type="audio/mpeg">
    </audio>
    <button id="playIcon" aria-label="Play background music">🎵</button>`;
  const audio = document.getElementById('bg-audio');
  const btn = document.getElementById('playIcon');
  btn.addEventListener('click', ()=>{
    if(!audio.querySelector('source').getAttribute('src')){ showToast('Add a music file path in main.js to enable this 🎵'); return; }
    if(audio.paused){
      audio.play().catch(()=>showToast('Add a background music file to hear this 🎵'));
      mount.classList.add('playing'); btn.textContent='⏸';
    } else {
      audio.pause(); mount.classList.remove('playing'); btn.textContent='🎵';
    }
  });
}

/* ═══════════════════ toast / modal ═══════════════════ */
let toastTimer;
function showToast(msg){
  let t = document.getElementById('toast');
  if(!t){ t = document.createElement('div'); t.id='toast'; t.className='glass'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2800);
}
function ensureModal(){
  if(document.getElementById('modal-overlay')) return;
  const div = document.createElement('div');
  div.id='modal-overlay';
  div.innerHTML = `<div class="modal-box glass">
      <button class="modal-close" aria-label="Close">✕</button>
      <div class="modal-title" id="modalTitle"></div>
      <div id="modalBody"></div>
    </div>`;
  document.body.appendChild(div);
  div.addEventListener('click', e=>{ if(e.target===div) closeModal(); });
  div.querySelector('.modal-close').addEventListener('click', closeModal);
}
function showModal(title, html){
  ensureModal();
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('modal-overlay').classList.add('show');
}
function closeModal(){
  const m = document.getElementById('modal-overlay');
  if(m) m.classList.remove('show');
}

/* ═══════════════════ confetti ═══════════════════ */
function burstConfetti(count=34){
  const colors = ['#ff3d6e','#9c1f44','#4a1d72','#ff7fa3','#f4c9d8'];
  for(let i=0;i<count;i++){
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = Math.random()*100+'vw';
    p.style.background = colors[Math.floor(Math.random()*colors.length)];
    p.style.animationDuration = (2.2+Math.random()*1.6)+'s';
    document.body.appendChild(p);
    setTimeout(()=>p.remove(), 4200);
  }
}

/* ═══════════════════ 60-second surprise ═══════════════════ */
function initSixtySecondSurprise(){
  setTimeout(()=>{
    const t = document.createElement('div');
    t.id = 'surprise-toast';
    t.className = 'glass';
    t.innerHTML = `Still here, a whole minute later? <span class="script" style="color:var(--rose-soft);">That means more than you know.</span> 💗`;
    document.body.appendChild(t);
    requestAnimationFrame(()=>t.classList.add('show'));
    burstConfetti(16);
    setTimeout(()=>t.classList.remove('show'), 5000);
    setTimeout(()=>t.remove(), 6000);
  }, 60000);
}

/* ═══════════════════ PAGE: home ═══════════════════ */
function initHome(){
  const h1 = document.getElementById('heroHeading');
  if(h1){
    const text = h1.textContent;
    h1.textContent = '';
    let delay = 0;
    [...text].forEach(ch=>{
      const span = document.createElement('span');
      span.className = 'letter';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.animationDelay = delay+'s';
      h1.appendChild(span);
      delay += 0.045;
    });
  }
  const tw = document.getElementById('typewriter');
  if(tw){
    const full = 'Today is all about you.';
    let i = 0;
    tw.innerHTML = '<span class="txt"></span><span class="cursor">&nbsp;</span>';
    const txtEl = tw.querySelector('.txt');
    (function type(){
      if(i<=full.length){ txtEl.textContent = full.slice(0,i); i++; setTimeout(type, 55); }
    })();
  }
  setTimeout(()=>burstConfetti(46), 700);
}

/* ═══════════════════ PAGE: journey ═══════════════════ */
function initJourney(){
  const mount = document.getElementById('timelineMount');
  if(mount){
    mount.innerHTML = JOURNEY.map(item=>`
      <div class="t-item glass reveal">
        <div class="t-date">${item.date}</div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>`).join('');
  }
  startTogetherCounter();
  initReveal();
}
function startTogetherCounter(){
  const els = {
    d: document.getElementById('cd-days'),
    h: document.getElementById('cd-hours'),
    m: document.getElementById('cd-mins'),
    s: document.getElementById('cd-secs'),
  };
  if(!els.d) return;
  function tick(){
    const diff = Date.now() - MEETING_DATE.getTime();
    const day = Math.floor(diff/86400000);
    const hr  = Math.floor((diff%86400000)/3600000);
    const min = Math.floor((diff%3600000)/60000);
    const sec = Math.floor((diff%60000)/1000);
    els.d.textContent = day;
    els.h.textContent = String(hr).padStart(2,'0');
    els.m.textContent = String(min).padStart(2,'0');
    els.s.textContent = String(sec).padStart(2,'0');
  }
  tick();
  setInterval(tick, 1000);
}

/* ═══════════════════ PAGE: reasons ═══════════════════ */
function initReasons(){
  const grid = document.getElementById('reasonsGrid');
  if(!grid) return;
  grid.innerHTML = REASONS.map((text,i)=>`
    <div class="heart-card reveal" data-i="${i}">
      <div class="heart-card-inner">
        <div class="heart-face front glass"><div class="glow"></div><span class="idx">#${i+1}</span>❤️</div>
        <div class="heart-face back glass">${text}</div>
      </div>
    </div>`).join('');
  grid.querySelectorAll('.heart-card').forEach(card=>{
    card.addEventListener('click', ()=>card.classList.toggle('flipped'));
  });
  initReveal();
}

/* ═══════════════════ PAGE: letters ═══════════════════ */
function initLetters(){
  const grid = document.getElementById('lettersGrid');
  if(!grid) return;
  grid.innerHTML = LETTERS.map((l,i)=>`
    <div class="gift-box glass reveal" data-i="${i}">
      <div class="box-icon">${l.icon}</div>
      <span class="box-label">${l.label}</span>
    </div>`).join('');
  grid.querySelectorAll('.gift-box').forEach(box=>{
    box.addEventListener('click', ()=>{
      const i = parseInt(box.dataset.i);
      showModal('A letter for you', `<p>${LETTERS[i].text}</p>`);
    });
  });
  initReveal();
}

/* ═══════════════════ PAGE: dreams ═══════════════════ */
function initDreams(){
  const svg = document.getElementById('dreamSky');
  if(!svg) return;
  const positions = [
    {x:90, y:80}, {x:270,y:60}, {x:380,y:150},
    {x:320,y:280}, {x:140,y:300}, {x:40, y:200}
  ];
  let markup = `<path class="ring" d="M40,200 Q90,80 270,60 Q380,150 320,280 Q140,300 40,200 Z" fill="none" stroke="rgba(255,127,163,.25)" stroke-width="1"></path>`;
  DREAMS.forEach((d,i)=>{
    const p = positions[i];
    markup += `<g class="dream-star" data-i="${i}" transform="translate(${p.x},${p.y})">
        <circle class="ring" r="16"></circle>
        <circle class="core" r="6"></circle>
        <text text-anchor="middle" y="-16">${d.emoji}</text>
      </g>`;
  });
  svg.innerHTML = markup;
  svg.querySelectorAll('.dream-star').forEach(star=>{
    star.addEventListener('click', ()=>{
      star.classList.add('lit');
      const i = parseInt(star.dataset.i);
      showModal('A dream for us', `<p>${DREAMS[i].text}</p>`);
    });
  });
}

/* ═══════════════════ PAGE: secret ═══════════════════ */
function initSecret(){
  setTimeout(()=>burstConfetti(60), 300);
}

/* ═══════════════════ boot ═══════════════════ */
document.addEventListener('DOMContentLoaded', ()=>{
  initPreloader();
  renderNav();
  renderFooter();
  buildAmbience();
  initCursorGlow();
  initPageTransitions();
  initHiddenHeart();
  initMusicPlayer();
  initSixtySecondSurprise();

  const page = document.body.dataset.page;
  const inits = { home:initHome, journey:initJourney, reasons:initReasons, letters:initLetters, dreams:initDreams, secret:initSecret };
  if(inits[page]) inits[page]();
  initReveal();
});
