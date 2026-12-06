/* Sidebar index, filterable work grid, case-study reveals. No dependencies. */
(() => {
  const D = document, H = D.documentElement, S = window.SITE;
  const $ = (s, r = D) => r.querySelector(s);
  const $$ = (s, r = D) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
    sget: k => { try { return sessionStorage.getItem(k); } catch { return null; } },
    sset: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} }
  };
  const app = $('#app'), main = $('main.main'), kind = main.dataset.view, slug = main.dataset.slug || '';
  const NAV = [['Work', 'index.html', 'work'], ['Profile', 'about.html', 'about']];
  const name = S.name.join(' ');

  /* ---------------------------------------------------------------- sidebar */
  function buildSide() {
    const side = D.createElement('aside'); side.className = 'side'; side.setAttribute('aria-label', 'Site index');
    const cur = (k, s) => (k === kind && !s) || (s && s === slug) ? ' aria-current="page"' : '';
    side.innerHTML = `
      <div class="side-head"><a class="who" href="index.html">${esc(name)}</a><button type="button" class="menu-btn" aria-expanded="false">Menu</button></div>
      <div class="side-scroll">
        <nav class="side-group" aria-label="Pages">
          <p class="side-label">${esc(S.role.join(' '))}</p>
          ${NAV.map(([l, h, k]) => `<a class="item" href="${h}"${cur(k)}>${l}</a>`).join('')}
        </nav>
        <nav class="side-group projects" aria-label="Projects">
          <p class="side-label">Projects</p>
          ${S.projects.map(p => `<a class="item" href="${p.slug}.html" data-slug="${p.slug}"${cur('case', p.slug)}><span>${esc(p.title)}</span><span class="yr">${esc(p.year)}</span></a>`).join('')}
        </nav>
        ${S.fun && S.fun.items.length ? `<nav class="side-group fun-links" aria-label="Fun">
          <p class="side-label">Fun</p>
          ${S.fun.items.map(f => `<a class="item" href="fun.html#${f.slug}" data-fun="${f.slug}"><span>${esc(f.title)}</span></a>`).join('')}
        </nav>` : ''}
        ${(S.external || []).filter(g => g.items && g.items.length).map(g => `<nav class="side-group fun-links ext-links" aria-label="${esc(g.label)}">
          <p class="side-label">${esc(g.label)}</p>
          ${g.items.map(l => `<a class="item" href="${esc(l.url)}" target="_blank" rel="noopener"><span>${esc(l.title)}</span><i aria-hidden="true">↗</i></a>`).join('')}
        </nav>`).join('')}
      </div>
      <div class="side-foot">
        <div class="clock"><span>Local time</span><span class="time"></span></div>
        <div class="themes" role="group" aria-label="Theme">${[['night', 'Dark'], ['day', 'Light']].map(([t, l]) => `<button type="button" data-theme-set="${t}">${l}</button>`).join('')}</div>
      </div>`;
    app.prepend(side);
    const btn = $('.menu-btn', side);
    btn.addEventListener('click', () => { const o = side.classList.toggle('is-open'); btn.setAttribute('aria-expanded', String(o)); btn.textContent = o ? 'Close' : 'Menu'; D.body.style.overflow = o ? 'hidden' : ''; });
    return side;
  }
  // The choice is kept in three places so it follows the visitor to every page, even where storage is blocked.
  function setTheme(t) {
    H.setAttribute('data-mode', t); store.set('sc-mode', t); store.sset('sc-mode', t);
    try { window.name = (window.name || '').replace(/(?:^|;)scmode=\w+/g, '') + ';scmode=' + t; } catch {}
    $$('[data-theme-set]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)));
  }
  function tick() {
    const d = new Date(), p = n => String(n).padStart(2, '0');
    const el = $('.clock .time'); if (el) el.innerHTML = `${p(d.getHours())}<span class="colon">:</span>${p(d.getMinutes())}`;
  }

  /* ---------------------------------------------------------------- top bar + footer */
  function buildBar(rightHTML = '') {
    const bar = D.createElement('div'); bar.className = 'bar';
    const title = main.dataset.title || '';
    const crumbs = kind === 'case' ? `<a href="index.html">Work</a><span class="sep">/</span><span class="here">${esc(title)}</span>` : `<span class="here">${esc(title)}</span>`;
    bar.innerHTML = `<div class="crumbs">${crumbs}</div><div class="chips">${rightHTML}</div>`;
    main.prepend(bar);
    const foot = D.createElement('footer'); foot.className = 'foot';
    const fl = ((S.about && S.about.links) || []).filter(l => l.url && !/^mailto:/.test(l.url));   // Resume, LinkedIn
    foot.innerHTML = `<span>${esc(S.copyright)}</span><nav class="foot-links" aria-label="Links">${fl.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</nav><button type="button" class="js-top">Back to top ↑</button>`;
    main.appendChild(foot);
    return bar;
  }

  /* ---------------------------------------------------------------- work grid */
  function initWork(side) {
    const groups = ['All', ...new Set(S.projects.map(p => p.discipline))];
    const count = g => g === 'All' ? S.projects.length : S.projects.filter(p => p.discipline === g).length;
    const bar = buildBar(groups.map(g => `<button type="button" class="chip" data-filter="${esc(g)}">${esc(g)}<sup>${count(g)}</sup></button>`).join(''));
    const grid = $('#grid');
    grid.innerHTML = S.projects.map((p, i) => {
      const media = p.video ? `<video src="${p.video}" poster="${p.cover}" muted loop playsinline autoplay preload="metadata"></video>` : `<img src="${p.cover}" alt="${esc(p.title)}" ${i < 4 ? '' : 'loading="lazy"'}>`;
      return `<a class="card enter" href="${p.slug}.html" data-slug="${p.slug}" data-d="${esc(p.discipline)}" style="--i:${i}"><div class="card-media" style="aspect-ratio:${p.ratio || '1/1'}">${media}</div><div class="card-cap"><span class="t">${esc(p.title)}</span><span class="muted">${esc(p.category)}</span><span class="y">${esc(p.year)}</span></div></a>`;
    }).join('');
    const cards = $$('.card', grid);
    // Cards are dealt left to right into columns, so the order reads across each row while columns stay uneven.
    let filter = 'All', colCount = 0;
    const wanted = () => innerWidth > 1180 ? 3 : innerWidth > 520 ? 2 : 1;
    const deal = () => {
      colCount = wanted();
      const cols = Array.from({ length: colCount }, () => { const c = D.createElement('div'); c.className = 'grid-col'; return c; });
      cards.filter(c => filter === 'All' || c.dataset.d === filter).forEach((c, i) => { c.style.setProperty('--i', i); cols[i % colCount].appendChild(c); });
      grid.replaceChildren(...cols);
    };
    const apply = (g, animate) => {
      filter = g; store.sset('filter', g);
      $$('.chip', bar).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.filter === g)));
      cards.forEach(c => c.classList.toggle('enter', false));
      deal();
      if (animate) { void grid.offsetWidth; cards.forEach(c => c.classList.add('enter')); }
    };
    addEventListener('resize', () => { if (wanted() !== colCount) deal(); });
    const saved = store.sget('filter');
    apply(groups.includes(saved) ? saved : 'All', true);
    bar.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) apply(c.dataset.filter, true); });
    // the index and the grid point at each other
    const light = s => {
      grid.classList.toggle('has-lit', !!s);
      cards.forEach(c => c.classList.toggle('is-lit', c.dataset.slug === s));
      $$('.projects .item', side).forEach(i => i.classList.toggle('is-lit', !!s && i.dataset.slug === s));
    };
    if (matchMedia('(hover: hover)').matches) {
      $('.projects', side).addEventListener('pointerover', e => { const i = e.target.closest('.item'); if (i) light(i.dataset.slug); });
      $('.projects', side).addEventListener('pointerleave', () => light(''));
      grid.addEventListener('pointerover', e => { const c = e.target.closest('.card'); $$('.projects .item', side).forEach(i => i.classList.toggle('is-lit', !!c && i.dataset.slug === c.dataset.slug)); });
      grid.addEventListener('pointerleave', () => $$('.projects .item', side).forEach(i => i.classList.remove('is-lit')));
    }
  }

  /* ---------------------------------------------------------------- interactive pieces (WebGL image effects) */
  const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const HEAD = 'precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 m;uniform float time,hov,prs,asp;';
  const FX = {
    wave: HEAD + 'void main(){vec2 uv=(v-.5)*.955+.5;vec2 a=vec2(asp,1.);vec2 dv=(uv-m)*a;float d=length(dv);float loc=exp(-d*d*7.);' +
      'float amp=hov*(.005+.02*loc);' +
      'uv.y+=amp*sin(uv.x*17.+time*2.3+uv.y*5.);uv.x+=amp*.7*sin(uv.y*13.-time*1.9);' +
      'uv+=hov*.011*loc*(dv/(d+.0001))/a*sin(d*42.-time*6.);' +
      'vec3 c=texture2D(t,uv).rgb;c+=hov*.07*loc*(.6+.4*sin(time*3.+d*30.));gl_FragColor=vec4(c,1.);}',
    lens: HEAD + 'vec2 rot(vec2 q,float s){float c=cos(s),n=sin(s);return vec2(q.x*c-q.y*n,q.x*n+q.y*c);}' +
      'void main(){vec2 a=vec2(asp,1.);vec2 dv=(v-m)*a;float d=length(dv);float r=.24;float k=smoothstep(r,0.,d);' +
      'vec2 q=dv*(1.-.46*k*hov);q=rot(q,prs*2.6*k*k);' +
      'vec2 dir=dv/(d+.0001);q+=hov*.005*sin(d*64.-time*5.)*smoothstep(r,r*.55,d)*smoothstep(0.,r*.45,d)*dir;' +
      'vec2 uv=m+q/a;float ca=.012*hov*k*(1.-k);vec2 o=dir*ca/a;' +
      'vec3 c=vec3(texture2D(t,uv+o).r,texture2D(t,uv).g,texture2D(t,uv-o).b);' +
      'c+=hov*.16*smoothstep(.01,0.,abs(d-r*.97));c+=hov*.10*k*smoothstep(.09,0.,length(dv+vec2(.07,-.08)));gl_FragColor=vec4(c,1.);}',
    puff: HEAD + 'void main(){vec2 a=vec2(asp,1.);float s=1.+hov*(.03+.012*sin(time*2.2));vec2 uv=(v-.5)/s+.5;' +
      'vec2 dv=(uv-m)*a;float d=length(dv);float r=.36;float k=smoothstep(r,0.,d);k=k*k*(3.-2.*k);' +
      'float push=hov*.22*k-prs*.62*k;uv=m+(uv-m)*(1.-push);' +
      'vec3 c=texture2D(t,uv).rgb;c*=1.+.16*hov*k-.34*max(prs,0.)*k;gl_FragColor=vec4(c,1.);}'
  };
  // If WebGL or the image is unavailable (for example when the page is opened straight from disk), the still image stays.
  function setupStage(stage) {
    const cv = D.createElement('canvas');
    const gl = cv.getContext('webgl', { antialias: false, alpha: false }) || cv.getContext('experimental-webgl');
    if (!gl) return;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
    const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FX[stage.dataset.fx]);
    if (!vs || !fs) return;
    const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['m', 'time', 'hov', 'prs', 'asp'].forEach(n => { U[n] = gl.getUniformLocation(pr, n); });
    const st = { mx: .5, my: .5, tx: .5, ty: .5, hov: 0, hovT: 0, prs: 0, prsV: 0, prsT: 0, ready: false, visible: false, raf: 0, t0: performance.now(), demo: null, demoed: false };
    const resize = () => {
      const r = stage.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      return r.width / Math.max(1, r.height);
    };
    const draw = () => {
      const asp = resize();
      gl.uniform2f(U.m, st.mx, 1 - st.my); gl.uniform1f(U.time, (performance.now() - st.t0) / 1000);
      gl.uniform1f(U.hov, st.hov); gl.uniform1f(U.prs, st.prs); gl.uniform1f(U.asp, asp);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const kick = () => { if (!st.raf) st.raf = requestAnimationFrame(step); };
    const step = () => {
      st.raf = 0; if (!st.ready) return;
      if (st.demo) {
        const e = (performance.now() - st.demo) / 2200;
        if (e >= 1) { st.demo = null; st.hovT = 0; } else { st.tx = .2 + .6 * e; st.ty = .5 + .22 * Math.sin(e * 6.283); st.hovT = 1; }
      }
      st.mx += (st.tx - st.mx) * .16; st.my += (st.ty - st.my) * .16;
      st.hov += (st.hovT - st.hov) * .07;
      st.prsV += (st.prsT - st.prs) * .16; st.prsV *= .80; st.prs += st.prsV;
      draw();
      const moving = st.demo || st.hovT > 0 || st.hov > .004 || Math.abs(st.prs) > .004 || Math.abs(st.prsV) > .004;
      if (moving && st.visible) kick(); else if (!moving) { st.hov = 0; st.prs = 0; draw(); }
    };
    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); } catch { return; }
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      stage.appendChild(cv); stage.classList.add('gl'); st.ready = true; draw();
    };
    img.src = stage.dataset.src;
    const at = e => { const r = stage.getBoundingClientRect(); st.tx = clamp01((e.clientX - r.left) / r.width); st.ty = clamp01((e.clientY - r.top) / r.height); };
    const clamp01 = v => Math.min(1, Math.max(0, v));
    const up = () => { st.prsT = 0; kick(); };
    stage.addEventListener('pointerenter', e => { st.demo = null; at(e); st.mx = st.tx; st.my = st.ty; st.hovT = 1; kick(); });
    stage.addEventListener('pointermove', e => { st.demo = null; at(e); st.hovT = 1; kick(); });
    stage.addEventListener('pointerdown', e => { st.demo = null; at(e); st.hovT = 1; st.prsT = 1; kick(); });
    stage.addEventListener('pointerup', e => { up(); if (e.pointerType !== 'mouse') st.hovT = 0; });
    stage.addEventListener('pointercancel', () => { up(); st.hovT = 0; });
    stage.addEventListener('pointerleave', () => { up(); st.hovT = 0; kick(); });
    addEventListener('resize', () => { if (st.ready) draw(); });
    // the first time a piece is properly on screen it plays itself once, so people see that it moves
    new IntersectionObserver(es => es.forEach(en => {
      st.visible = en.isIntersecting;
      if (en.isIntersecting && en.intersectionRatio > .55 && !st.demoed && !reduced() && st.ready && st.hovT === 0) { st.demoed = true; st.demo = performance.now(); st.mx = .2; st.my = .5; }
      if (en.isIntersecting) kick();
    }), { threshold: [0, .55] }).observe(stage);
  }

  /* ---------------------------------------------------------------- case study */
  function initCase() {
    const order = S.projects.map(p => p.slug), at = order.indexOf(slug);
    const prev = S.projects[(at - 1 + order.length) % order.length], next = S.projects[(at + 1) % order.length];
    buildBar(`<a class="chip" href="${prev.slug}.html" aria-label="Previous project: ${esc(prev.title)}">← Prev</a><a class="chip" href="${next.slug}.html" aria-label="Next project: ${esc(next.title)}">Next →</a>`);
    // clips load and play only near the screen
    const vio = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play?.().catch(() => {}); } else v.pause?.();
    }), { rootMargin: '300px 0px' });
    $$('video[data-src]').forEach(v => vio.observe(v));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.blk.reveal, .blk .shot, .blk .embed').forEach(el => io.observe(el));
    $$('.stage[data-fx]').forEach(el => { try { setupStage(el); } catch {} });
  }

  /* ---------------------------------------------------------------- profile */
  function initAbout() {
    buildBar();
    if (S.about.adobeFontsKit) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = S.about.adobeFontsKit; document.head.appendChild(l); }
    const a = S.about, tilt = i => ((i * 37) % 9 - 4) * 0.55;       // a small, repeatable lean per photo
    const shots = (a.travel || []).map((t, i) => {
      const media = t.video ? `<video src="${t.video}" poster="${t.src}" muted loop playsinline preload="none"></video>` : `<img src="${t.src}" alt="" loading="lazy">`;
      return `<figure class="polaroid" tabindex="0" role="button" data-i="${i}" aria-label="Open photo: ${esc(t.caption || 'travel')}" style="--tilt:${tilt(i)}deg"><div class="polaroid-photo">${media}</div><figcaption>${esc(t.caption || '')}</figcaption></figure>`;
    }).join('');
    $('#about').innerHTML = `
      <section class="about-card">
        <div class="portrait">${a.portrait ? `<img src="${a.portrait}" alt="Portrait of ${esc(name)}">` : ''}</div>
        <h1 class="about-name">${S.name.map(esc).join('<br>')}</h1>
        <div class="about-summary">${a.summary.map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <nav class="about-links" aria-label="Links">${(a.links || []).filter(l => l.url).map(l => {
          const mail = /^mailto:/.test(l.url), addr = l.url.replace(/^mailto:/, '');
          return mail
            ? `<span class="mail"><a href="${esc(l.url)}" title="${esc(addr)}">${esc(l.label)}</a><button type="button" class="copy" data-copy="${esc(addr)}" aria-label="Copy email address" title="Copy ${esc(addr)}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg></button></span>`
            : `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`;
        }).join('')}</nav>
      </section>
      <section class="travel"><h2>${esc(a.travelTitle || 'Travel')}</h2><div class="board">${shots}</div></section>`;
    // copy the email address
    $$('.about-links .copy').forEach(b => b.addEventListener('click', async () => {
      const text = b.dataset.copy; let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
        const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (e2) {} t.remove();
      }
b._icon = b._icon || b.innerHTML;
      b.innerHTML = ok ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Copied</span>' : `<span>${esc(text)}</span>`; b.classList.toggle('done', ok);
      clearTimeout(b._t); b._t = setTimeout(() => { b.innerHTML = b._icon; b.classList.remove('done'); }, ok ? 1800 : 6000);
    }));
    // click a polaroid to open it large, in colour
    const list = a.travel || [];
    const box = document.createElement('div');
    box.className = 'lightbox'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Photo');
    box.innerHTML = `<button class="lb-close" type="button" aria-label="Close"><span>Close</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><button class="lb-nav lb-prev" type="button" aria-label="Previous photo"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><figure class="lb-fig"><div class="lb-media"></div><figcaption></figcaption></figure><button class="lb-nav lb-next" type="button" aria-label="Next photo"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`;
    document.body.appendChild(box);
    let cur = -1, opener = null;
    const show = i => {
      cur = (i + list.length) % list.length; const t = list[cur];
      $('.lb-media', box).innerHTML = t.video ? `<video src="${t.video}" poster="${t.src}" autoplay muted loop playsinline></video>` : `<img src="${t.full || t.src}" alt="${esc(t.caption || '')}">`;
      $('figcaption', box).innerHTML = `<span>${esc(t.caption || '')}</span><span>${cur + 1} / ${list.length}</span>`;
    };
    const fit = () => box.style.setProperty('--lbh', box.clientHeight + 'px');
    addEventListener('resize', fit);
    const open = i => { opener = document.activeElement; box.hidden = false; fit(); document.documentElement.classList.add('lb-open'); show(i); $('.lb-close', box).focus(); };
    const close = () => { box.hidden = true; $('.lb-media', box).innerHTML = ''; document.documentElement.classList.remove('lb-open'); opener && opener.focus && opener.focus({ preventScroll: true }); };
    $('.board').addEventListener('click', e => { const f = e.target.closest('.polaroid'); if (f) open(+f.dataset.i); });
    $('.board').addEventListener('keydown', e => { const f = e.target.closest('.polaroid'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+f.dataset.i); } });
    box.addEventListener('click', e => {
      if (e.target.closest('.lb-prev')) show(cur - 1);
      else if (e.target.closest('.lb-next')) show(cur + 1);
      else if (e.target.closest('.lb-close') || !e.target.closest('.lb-fig')) close();
    });
    document.addEventListener('keydown', e => {
      if (box.hidden) return;
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'Tab') { const b = $$('button', box), k = b.indexOf(document.activeElement); e.preventDefault(); b[(k + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus(); }
    });
    // moving clips play only while pointed at or focused
    $$('.polaroid video').forEach(v => {
      const f = v.closest('.polaroid');
      const on = () => v.play?.().catch(() => {}), off = () => v.pause?.();
      f.addEventListener('pointerenter', on); f.addEventListener('focus', on);
      f.addEventListener('pointerleave', off); f.addEventListener('blur', off);
    });
  }

  /* ---------------------------------------------------------------- fun: live side projects */
  function initFun(side) {
    buildBar(S.fun.items.map(f => `<a class="chip" href="#${f.slug}">${esc(f.title)}</a>`).join(''));
    $('#fun').innerHTML = `<header class="fun-head"><h1>${(S.fun.heading || ['Fun']).map(esc).join('<br>')}</h1><p>${esc(S.fun.intro)}</p><p class="muted">Each one is the live site, so it may take a moment to load.</p></header>` +
      S.fun.items.map((f, i) => `<section class="fun-item" id="${f.slug}">
        <div class="fun-info"><div><p class="muted">${String(i + 1).padStart(2, '0')} · ${esc(f.kind)}</p><h2>${esc(f.title)}</h2><p class="fun-text">${esc(f.text)}</p></div>
          <a class="btn" href="${f.url}" target="_blank" rel="noopener">Open in new tab ↗</a></div>
        <div class="fun-frame"><a class="fun-fallback" href="${f.url}" target="_blank" rel="noopener">Open ${esc(f.title)} ↗</a>
          <iframe src="${f.url}" title="${esc(f.title)}" loading="lazy" allow="clipboard-write; fullscreen"></iframe></div>
      </section>`).join('');
    // the sidebar marks whichever project is on screen
    const mark = slug => $$('.fun-links .item', side).forEach(a => { if (a.dataset.fun === slug) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mark(e.target.id); }), { rootMargin: '-40% 0px -50% 0px' });
    $$('.fun-item').forEach(el => io.observe(el));
    if (location.hash) requestAnimationFrame(() => D.getElementById(location.hash.slice(1))?.scrollIntoView());
  }

  /* ---------------------------------------------------------------- events */
  addEventListener('click', e => {
    const t = e.target; if (!(t instanceof Element)) return;
    const th = t.closest('[data-theme-set]'); if (th) { setTheme(th.dataset.themeSet); return; }
    if (t.closest('.js-top')) { scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }); return; }
    const a = t.closest('a[href]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || a.target === '_blank' || a.protocol === 'mailto:' || a.origin !== location.origin) return;
    if (a.pathname === location.pathname) {
      e.preventDefault();
      const to = a.hash && D.getElementById(a.hash.slice(1));
      if (to) { to.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); history.replaceState(null, '', a.hash); } else scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
      const sd = $('.side.is-open'); if (sd) $('.menu-btn', sd).click();
      return;
    }
    if (reduced()) return;
    e.preventDefault(); H.classList.add('leaving');           // the page fades, the index stays put
    setTimeout(() => { location.href = a.href; }, 200);
  });
  addEventListener('pageshow', e => { if (e.persisted) H.classList.remove('leaving'); });

  /* ---------------------------------------------------------------- start */
  const side = buildSide();
  setTheme(H.getAttribute('data-mode') === 'day' ? 'day' : 'night');   // dark unless the visitor has chosen light
  tick(); setInterval(tick, 1000);
  ({ work: () => initWork(side), case: initCase, about: initAbout, fun: () => initFun(side) }[kind] || (() => buildBar()))();
  const current = $('.side [aria-current="page"]'), sc = $('.side-scroll');
  if (current && innerWidth > 860 && current.offsetTop + current.offsetHeight > sc.clientHeight) sc.scrollTop = current.offsetTop - sc.clientHeight / 2;
  requestAnimationFrame(() => H.classList.add('ready'));
})();
