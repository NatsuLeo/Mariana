// Para Mariana · Se carga con defer, después de script.js.
(() => {
  const section = document.querySelector('#letter-section');
  if (!section || document.querySelector('#recuerdos')) return;

  // Título, texto e ilustración de cada tarjeta.
  const cards = [
    ['Tus ojos', 'Amo tus hermosos ojos cafés. Amo cómo se iluminan al hacer algo que te gusta, al hablar de lo que te apasiona y al mirarme c:', 'ojos'],
    ['Tu inteligencia', 'Amo lo inteligente que eres, cómo analizas las cosas y no te quedas con la primera idea que se te plantea. Amo lo dedicada que eres y cómo, a pesar de lo frustrante que puede llegar a ser, te esfuerzas por entender aquellas cosas que se te dificultan.', 'luz'],
    ['Lo atenta que eres', 'Me encanta la atención que les prestas a las cosas que me gustan o me interesan. Aunque a veces se te olviden algunas jajajaja, me doy cuenta de lo mucho que te interesa conocerme.', 'lazo'],
    ['Tus labios', 'Amo tus labios, tu sonrisa, lo suaves y delicados que se ven. Me encanta morderlos.', 'beso'],
    ['Tu creatividad', 'Amo cómo has hecho mil cosas y sabes hacer muchas otras jajajaja. Amo lo bonito que haces todo, la dedicación y el amor que le pones a cada cosa que haces. Tus pinturas (al menos las que he visto en tu cuarto jajajaja), la cerámica, la natación... Todo lo que haces.', 'pincel'],
    ['Lo cariñosa que eres', 'Amo tus abrazos, tus besos, tus mimos, cómo me muerdes jajajaja. Amo lo cariñosa y tierna que puedes llegar a ser.', 'abrazo'],
    ['Tu aroma', 'Amo la manera en la que tu aroma me transmite tranquilidad y paz. Amo ese aroma tan único, tan especial y tan tuyo.', 'flor'],
    ['Lo talentosa que eres', 'Esto es algo que amo y admiro mucho de ti. Sin quitarle mérito a todo el esfuerzo que hay detrás, siento que todas las cosas que te he visto hacer las haces muy bien. Me sorprende la facilidad y rapidez con la que puedes aprender cosas nuevas.', 'estrella'],
    ['Lo noble que eres con los animales', 'Amo lo mucho que te preocupas por los animales, lo mucho que los quieres y cómo intentas hacer algo por ayudarlos cada vez que tienes la oportunidad.', 'huellas'],
    ['Todo lo que eres', 'Sé que con el tiempo conoceré muchas más cosas que amaré de ti y quiero que nos demos esa oportunidad para conocer todo lo que eres y todo lo que serás en un futuro.', 'futuro']
  ];

  const heart = 'M0 14C-6 8 -21 -2 -13 -11Q-6 -18 0 -9Q6 -18 13 -11C21 -2 6 8 0 14Z';
  const group = (transform, body) => `<g transform="${transform}">${body}</g>`;
  const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
  const sparkle = (x,y,s=1) => group(`translate(${x} ${y}) scale(${s})`, '<path class="twinkle" fill="currentColor" d="M0 -7Q0 0 6 0Q0 0 0 7Q0 0 -6 0Q0 0 0 -7Z"/>');
  const pair = (hug) => [-1,1].map(d=>group(`translate(${80+d*(hug?20:40)} 49)`,`<path class="${hug?'hug':''}" style="--move:${-d*9}px" stroke="${d===1?'#ffe1a9':'#f2d9ff'}" fill="${d===1?'#91628c':'#78528b'}" d="${heart}"/>`)).join('');
  const art = {
    ojos: `<g class="blink"><path d="M33 46Q80 -4 127 46Q80 96 33 46Z"/><circle cx="80" cy="46" r="19" fill="#925e41"/><circle cx="80" cy="46" r="10" fill="#392335" stroke="none"/>${sparkle(87,39,.8)}</g>${sparkle(122,21)}`,
    luz: `<path class="glow" d="M69 65C69 55 57 53 57 36A23 23 0 1 1 103 36C103 53 91 55 91 65Z"/><path d="M70 71H90M74 77H86M80 65V44L72 36M80 44L88 36"/>${sparkle(43,23)}${sparkle(117,42)}`,
    lazo: `<path class="draw" pathLength="1" d="M55 48C61 70 101 31 80 31S98 70 105 48"/>${pair(false)}`,
    beso: `<path fill="#b16b8e" d="M40 54Q66 29 80 43Q94 29 120 54Q80 96 40 54Z"/><path d="M40 54Q80 62 120 54"/>${group('translate(103 32) scale(.47)',`<path class="kiss" fill="currentColor" d="${heart}"/>`)}`,
    pincel: group('translate(70 49) scale(1.85)',`<path class="draw" pathLength="1" d="${heart}"/>`)+ '<g class="brush"><path d="M93 47L124 10Q131 7 128 16L99 53Z" fill="#956aa6"/><path fill="currentColor" d="M93 47Q86 47 84 61Q98 60 99 53Z"/></g>',
    abrazo: pair(true)+sparkle(80,20),
    flor: repeat(8,i=>group(`translate(80 46) rotate(${45*i})`, '<ellipse class="petal" cx="0" cy="-17" rx="9" ry="17" fill="#c3a6d544"/>'))+'<circle cx="80" cy="46" r="8" fill="currentColor"/>',
    estrella: `<path class="glow" d="M80 9L90 34L117 36L96 54L103 80L80 65L57 80L64 54L43 36L70 34Z"/>${sparkle(42,16)}${sparkle(124,61)}${sparkle(119,19,.65)}`,
    huellas: repeat(3,i=>group(`translate(${42+i*38} ${65-i*19}) rotate(${i===1?5:38}) scale(.8)`,`<g class="paw" style="animation-delay:${.45*i}s" fill="currentColor" stroke="none"><path d="M-13 8Q0 -15 13 8Q18 21 0 16Q-18 21 -13 8"/>${repeat(4,j=>`<ellipse cx="${j*10-15}" cy="${j===0||j===3?-4:-13}" rx="4" ry="6"/>`)}</g>`)),
    futuro: repeat(64,i=>{
      const t=i*Math.PI/32;
      const x=80+36*Math.sin(t)**3;
      const y=41-2.2*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
      return `<circle class="grain" cx="${x}" cy="${y}" r="${i%3?1.45:2}" stroke="none" fill="${i%2?'#f1dbff':'currentColor'}" style="--x:${(x-80)*1.6}px;--y:${(y-46)*1.6}px;animation-delay:${i*.014}s"/>`;
    })+sparkle(80,46)
  };

  const host = document.createElement('div');
  host.id='recuerdos';
  section.after(host);
  const root=host.attachShadow({mode:'open'});
  root.innerHTML=`<style>
    :host{display:block;position:relative;z-index:1;color:#fff8ef;text-align:center;padding:0 14px 12svh;font-family:var(--font-body,Georgia,serif)}
    :host([hidden]),[hidden]{display:none!important}
    *{box-sizing:border-box}
    button{color:inherit;background:none;font:inherit;border:0;cursor:pointer;touch-action:manipulation}
    button:focus-visible,section:focus-visible{outline:2px solid #f7d697;outline-offset:4px}
    .intro{font:italic 500 clamp(1.35rem,5vw,1.85rem) var(--font-title,Georgia,serif);padding:12px 0 46px;color:#ede3f3}
    .intro svg{display:block;margin:14px auto 0;animation:down 2s infinite}
    section{margin:auto;width:min(100%,520px);scroll-margin-top:6svh}
    h2,h3{font-family:var(--font-title,Georgia,serif);font-style:italic;font-weight:600;line-height:1.08;text-wrap:balance}
    h2{font-size:clamp(2.35rem,8vw,3.7rem);margin:0 0 26px}
    .deck{display:grid;touch-action:pan-y pinch-zoom;isolation:isolate;background:radial-gradient(ellipse at 50% 0,#936da5,transparent 68%),linear-gradient(150deg,#775089,#533362);border:1px solid #d6b77e;border-radius:23px;box-shadow:0 18px 42px #180c223f;position:relative}
    .deck:before{content:'';position:absolute;inset:7px;border:1px solid #e9c98c55;border-radius:17px;pointer-events:none}
    article{grid-area:1/1;padding:27px clamp(23px,6vw,40px) 36px;display:flex;flex-direction:column;align-items:center;justify-content:center;visibility:hidden}
    article.active{visibility:visible;animation:enter .46s ease-out both}
    article:not(.active) *{animation:none!important}
    .art{width:155px;height:90px;color:#ffdfaa;overflow:visible}
    h3{font-size:clamp(1.94rem,6vw,2.65rem);margin:12px 0 16px}
    p{font-size:clamp(.96rem,3.8vw,1.08rem);line-height:1.72;margin:0;text-wrap:pretty}
    .nav{display:flex;justify-content:center;align-items:center;gap:28px;margin-top:24px}
    .nav button{border:1px solid #dab88099;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;color:#ffe1ad}
    .nav button:active{background:#ffffff22}
    .nav button[aria-disabled=true]{opacity:.35;cursor:default}
    .count{color:#e9cf9c;font-size:.87rem;letter-spacing:3px;font-variant-numeric:tabular-nums}
    .dots{display:flex;justify-content:center}
    .dots button{width:clamp(24px,7vw,32px);height:44px;padding:0}
    .dots button:before{content:'';display:block;margin:auto;background:#c3a6d580;border-radius:50%;width:6px;height:6px}
    .dots button[aria-current=true]:before{background:#ffdda3;transform:scale(1.5)}
    .blink,.twinkle,.petal,.glow{transform-box:fill-box;transform-origin:center}
    .blink{animation:blink 4s infinite}
    .twinkle{animation:shine 2.4s infinite}
    .glow{fill:#ffe4a929;animation:light 3s infinite}
    .draw{stroke-dasharray:1;animation:draw 4s ease-in-out infinite}
    .kiss{animation:kiss 3s infinite}
    .brush{animation:brush 4s ease-in-out infinite}
    .hug{animation:hug 3s ease-in-out infinite}
    .petal{transform-origin:center bottom;animation:bloom 3.5s ease-in-out infinite}
    .paw{animation:step 3.3s infinite both}
    .grain{animation:join 1.3s ease-out both}
    @keyframes enter{from{opacity:0;transform:translateX(var(--dir,12px))}}
    @keyframes down{50%{transform:translateY(7px)}}
    @keyframes blink{0%,43%,51%,100%{transform:scaleY(1)}47%{transform:scaleY(.06)}}
    @keyframes shine{50%{opacity:.45;transform:scale(.6) rotate(45deg)}}
    @keyframes light{50%{fill:#ffe4a98a;filter:drop-shadow(0 0 6px #ffda90)}}
    @keyframes draw{0%{stroke-dashoffset:1}60%,94%{stroke-dashoffset:0;opacity:1}100%{opacity:0}}
    @keyframes kiss{0%,100%{opacity:0}25%,70%{opacity:1}95%,100%{transform:translate(28px,-44px)}}
    @keyframes brush{0%{transform:translate(-14px,14px)}15%{transform:translate(-41px,-25px)}30%{transform:translate(-14px,-29px)}45%{transform:translate(13px,-25px)}60%,100%{transform:translate(-14px,14px)}}
    @keyframes hug{45%,65%{transform:translateX(var(--move))}}
    @keyframes bloom{0%,100%{transform:scale(.6)}50%{transform:scale(1)}}
    @keyframes step{0%,95%,100%{opacity:.1}20%,70%{opacity:1}}
    @keyframes join{from{transform:translate(var(--x),var(--y));opacity:0}}
    @media(prefers-reduced-motion:reduce){*{animation:none!important}}
  </style>
  <button class="intro">Y por si todavía te quedan dudas...
    <svg width="26" height="16" aria-hidden="true"><path d="M2 2L13 13L24 2" fill="none" stroke="#e5c085" stroke-width="2"/></svg>
  </button>
  <section tabindex="0" aria-roledescription="carrusel" aria-labelledby="heading">
    <h2 id="heading">Cosas que amo de ti</h2>
    <div class="deck" aria-live="polite" aria-atomic="true"></div>
    <div class="nav">
      <button aria-label="Anterior"><svg aria-hidden="true" width="20" height="24"><path d="M15 3L6 12L15 21" stroke="currentColor" fill="none" stroke-width="2"/></svg></button>
      <span class="count"></span>
      <button aria-label="Siguiente"><svg aria-hidden="true" width="20" height="24"><path d="M5 3L14 12L5 21" stroke="currentColor" fill="none" stroke-width="2"/></svg></button>
    </div>
    <div class="dots"></div>
  </section>`;
  const get = s=>root.querySelector(s);
  const deck=get('.deck'), panel=get('section');
  const [prev,next]=root.querySelectorAll('.nav button');
  let current=0;
  const slides=cards.map(([title,text,key],i)=>{
    const el=document.createElement('article');
    el.innerHTML=`<svg class="art" aria-hidden="true" viewBox="0 0 160 92" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${art[key]}</svg><h3></h3><p></p>`;
    el.querySelector('h3').textContent=title;
    el.querySelector('p').textContent=text;
    deck.append(el);
    const dot=document.createElement('button');
    dot.setAttribute('aria-label',`${i+1}. ${title}`);
    dot.onclick=()=>show(i);
    get('.dots').append(dot);
    return {el,dot};
  });
  function show(i){
    if(i<0||i>=slides.length)return;
    deck.style.setProperty('--dir',i<current?'-14px':'14px');
    current=i;
    slides.forEach(({el,dot},j)=>{
      el.classList.toggle('active',i===j);
      el.setAttribute('aria-hidden',String(i!==j));
      dot.setAttribute('aria-current',String(i===j));
    });
    get('.count').textContent=String(i+1).padStart(2,'0')+' / '+slides.length;
    prev.setAttribute('aria-disabled',String(i===0));
    next.setAttribute('aria-disabled',String(i===slides.length-1));
  }
  prev.onclick=()=>show(current-1);
  next.onclick=()=>show(current+1);
  panel.onkeydown=e=>{
    const keys={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:slides.length-1};
    if(Object.hasOwn(keys,e.key)){e.preventDefault();show(keys[e.key]);}
  };
  let start;
  deck.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    start=e;
    deck.setPointerCapture(e.pointerId);
  };
  deck.onpointercancel=()=>start=null;
  deck.onpointerup=e=>{
    if(!start||start.pointerId!==e.pointerId)return;
    const dx=e.clientX-start.clientX,dy=e.clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.4)show(current-Math.sign(dx));
  };
  get('.intro').onclick=()=>{
    panel.focus({preventScroll:true});
    panel.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  };
  function sync(){host.hidden=section.hidden;}
  sync();
  new MutationObserver(sync).observe(section,{attributes:true,attributeFilter:['hidden']});
  show(0);
})();
