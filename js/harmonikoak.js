/* Harmonikoen seriea / La serie de armónicos */
(function () {
  'use strict';
  const G = window.Glifoak, $ = id => document.getElementById(id);
  const T = {
    eu: {
      title: 'Harmonikoen seriea',
      intro: 'Soinua da musikariok eta fisikari akustikoek partekatzen dugun lehengaia. Harmonikoen serieak oso ondo erakusten du bi diziplinen arteko topagune bat: gauza bera aztertzen dugu, bakoitzak bere hizkuntzan.',
      propTitle: 'Soinuaren lau ezaugarriak',
      props: [['Altuera', 'Soinua grabea edo zorrotza den.'], ['Tinbrea', 'Soinuaren kolorea: instrumentu bat bestetik bereizten duena.'], ['Intentsitatea', 'Soinua indartsua edo ahula den.'], ['Iraupena', 'Soinuak zenbat irauten duen.']],
      pitch1: 'Altuerari dagokionez, soinu batzuek altuera zehaztua dute, biolin baten nota batek adibidez. Beste batzuek, berriz, altuera zehaztugabea dute, danbor-kolpe batek adibidez.',
      pitch2: 'Harmonia egiteko, altuera zehaztua dutenetan zentratuko gara. Ikusiko dugu nola aztertuko lukeen soinu hori akustikari batek, bere espektrogramarekin, eta nola itzultzen dugun musikariok pentagramara.',
      labTitle: 'Soinu bakar bat, nota asko',
      labText: 'Nota bat entzuten dugunean, ez dugu frekuentzia bakar bat entzuten. Oinarrizko frekuentziarekin batera, haren multiploak ere entzuten dira: bikoitza, hirukoitza, laukoitza… Multiplo bakoitzari partzial edo harmoniko bat dagokio. Soinu horren osagai txikiak dira.',
      root: 'Aukeratu oinarrizko nota',
      physTitle: 'Akustikariaren begirada: espektrograma', physCap: 'Marra bakoitza frekuentzia bat da, beti distantzia berera. Zenbat eta argiagoa, orduan eta anplitude handiagoa.',
      musTitle: 'Musikariaren begirada: pentagrama', musCap: 'Frekuentzia berak, notatan idatzita. Gorantz goazen heinean, tarteak gero eta txikiagoak dira.',
      time: 'denbora', specAlt: 'Lehen hamabi partzialen espektrograma', staffAlt: 'Lehen hamabi partzialak Fa eta Sol giltzetan', partial: n => `${n}. partziala`,
      fam: ['Oinarrizkoa', 'Bostduna', 'Hiruduna', 'Zazpiduna', 'Beste batzuk'], low: '↓ = idatzitako nota baino apur bat baxuago',
      play: '▶ Entzun soinua', stop: '■ Gelditu', walk: 'Partzialak banan-banan', clickHint: 'Partzial bat bakarrik entzuteko, sakatu haren gainean.',
      timbreTitle: 'Partzialak eta tinbrea',
      timbreText: 'Partzialek tinbrea zehazten laguntzen dute. Klarinete baten La eta biolin baten La ez dira berdinak, harmoniko bakoitzaren indarra eta presentzia desberdinak direlako. Mugitu barrak soinua entzuten ari zaren bitartean, eta tinbrea aldatu egingo da.',
      presets: { vln: 'Biolina', cl: 'Klarinetea', sine: 'Oinarrizkoa bakarrik', all: 'Denak berdin' }, presetHint: 'Biolinaren eta klarinetearen balioak gutxi gorabeherakoak dira. Klarinetean, partzial bakoitiak nabarmentzen dira.',
      amp: n => `${n}. partzialaren anplitudea`,
      harmTitle: 'Harmonia, naturan',
      cards: [
        ['Triada maiorra', 'Ikus daitekeenez, lehen bost partzialen artean triada maior bat osatzen da. Hau da, naturan bertan dago: ez dugu guk asmatu.'],
        ['Zazpidun dominanteko akordea', 'Zazpigarren partzialarekin, zazpidun dominanteko akordea agertzen da. Hain garrantzitsua da musika tonalean, eta zentzu «fisikoa» ematen dio sistema horri.']],
      hear: 'Entzun',
      note: 'Ñabardura bat: pentagramak ez du dena zehatz-mehatz jasotzen. 7. eta 11. partzialak pianoaren notak baino nabarmen baxuagoak dira, eta 5.a ere bai, apur bat. Naturak eredua ematen digu, eta guk gure sistemara egokitzen dugu.'
    },
    es: {
      title: 'La serie de armónicos',
      intro: 'El sonido es la materia prima que compartimos los músicos y los físicos acústicos. La serie de armónicos ejemplifica muy bien un punto de encuentro entre ambas disciplinas: estudiamos lo mismo, cada uno en su lenguaje.',
      propTitle: 'Las cuatro propiedades del sonido',
      props: [['Altura', 'Si el sonido es grave o agudo.'], ['Timbre', 'El color del sonido: lo que distingue un instrumento de otro.'], ['Intensidad', 'Si el sonido es fuerte o débil.'], ['Duración', 'Cuánto tiempo dura el sonido.']],
      pitch1: 'En cuanto a la altura, hay sonidos de altura determinada, como una nota de un violín, y sonidos de altura indeterminada, como un golpe de tambor.',
      pitch2: 'Para hacer armonía nos centraremos en los de altura determinada. Veremos cómo analizaría ese sonido un acústico, con su espectrograma, y cómo lo traducimos los músicos a un pentagrama.',
      labTitle: 'Un solo sonido, muchas notas',
      labText: 'Cuando oímos una nota, no oímos una sola frecuencia. Junto a la frecuencia fundamental suenan también sus múltiplos: el doble, el triple, el cuádruple… A cada múltiplo le corresponde un parcial o armónico. Son los minicomponentes de ese sonido.',
      root: 'Elige la fundamental',
      physTitle: 'La mirada del acústico: el espectrograma', physCap: 'Cada línea es una frecuencia, siempre a la misma distancia de la siguiente. Cuanto más brillante, mayor es su amplitud.',
      musTitle: 'La mirada del músico: el pentagrama', musCap: 'Las mismas frecuencias, escritas como notas. A medida que subimos, los intervalos son cada vez más pequeños.',
      time: 'tiempo', specAlt: 'Espectrograma de los doce primeros parciales', staffAlt: 'Los doce primeros parciales en clave de fa y de sol', partial: n => `Parcial ${n}`,
      fam: ['Fundamental', 'Quinta', 'Tercera', 'Séptima', 'Otros'], low: '↓ = algo más bajo que la nota escrita',
      play: '▶ Escuchar el sonido', stop: '■ Parar', walk: 'Los parciales, uno a uno', clickHint: 'Para oír un parcial solo, pulsa sobre él.',
      timbreTitle: 'Los parciales y el timbre',
      timbreText: 'Los parciales ayudan a determinar el timbre. El La de un clarinete no es el de un violín, porque la fuerza y la presencia de sus armónicos difieren. Mueve las barras mientras escuchas el sonido y oirás cómo cambia el timbre.',
      presets: { vln: 'Violín', cl: 'Clarinete', sine: 'Solo la fundamental', all: 'Todos iguales' }, presetHint: 'Los valores del violín y del clarinete son aproximados. En el clarinete destacan los parciales impares.',
      amp: n => `Amplitud del parcial ${n}`,
      harmTitle: 'La armonía, en la naturaleza',
      cards: [
        ['Tríada mayor', 'Como se puede observar, entre los cinco primeros parciales se forma una tríada mayor. Es decir, está presente en la naturaleza: no la hemos inventado.'],
        ['Acorde de séptima de dominante', 'Con el séptimo parcial aparece el acorde de séptima de dominante, tan importante en la música tonal, que dota de un sentido «físico» a este sistema.']],
      hear: 'Escuchar',
      note: 'Un matiz: el pentagrama no lo recoge todo con exactitud. Los parciales 7 y 11 son claramente más bajos que las notas del piano, y el 5 también, un poco. La naturaleza nos da el modelo y nosotros lo adaptamos a nuestro sistema.'
    }
  };
  const load = (k, d) => { try { return localStorage.getItem('harmonikoak-' + k) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem('harmonikoak-' + k, v); } catch (e) {} };
  let lang = load('lang', 'eu') === 'es' ? 'es' : 'eu';
  const t = k => T[lang][k];

  /* ================= Seriea / La serie ================= */
  const LET = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], NAT = [0, 2, 4, 5, 7, 9, 11];
  // step: 0 = Do4. Sib1 – La2
  const ROOTS = [[-15, -1], [-15, 0], [-14, 0], [-13, -1], [-13, 0], [-12, -1], [-12, 0], [-11, 0], [-11, 1], [-10, 0], [-9, -1], [-9, 0]];
  const DSTEP = [0, 7, 11, 14, 16, 18, 20, 21, 22, 23, 24, 25], DSEMI = [0, 12, 19, 24, 28, 31, 34, 36, 38, 40, 42, 43];
  const FAM = [0, 0, 1, 0, 2, 1, 3, 0, 4, 2, 4, 1];
  const INKC = ['#17605a', '#b3541e', '#6a4c93', '#c2255c', '#5b6b6e'], LIGHT = ['#7ff0dc', '#ffb27a', '#cdb0ff', '#ff8fb4', '#dfe9ea'];
  const nat = s => 60 + 12 * Math.floor(s / 7) + NAT[((s % 7) + 7) % 7];
  const letter = s => ((s % 7) + 7) % 7;
  let ri = 2, f0, P;
  function build() {
    const [st, ac] = ROOTS[ri], m0 = nat(st) + ac; f0 = 440 * Math.pow(2, (m0 - 69) / 12);
    P = DSTEP.map((d, i) => { const s = st + d; return { n: i + 1, step: s, acc: m0 + DSEMI[i] - nat(s), f: f0 * (i + 1), fam: FAM[i] }; });
  }
  const acc = a => a ? `<span class="acc">${a > 0 ? '♯' : '♭'}</span>` : '';
  const name = p => LET[letter(p.step)] + acc(p.acc);
  const PRE = {
    vln: [1, .8, .6, .55, .5, .35, .3, .22, .2, .18, .14, .12], cl: [1, .06, .7, .08, .5, .12, .32, .14, .22, .14, .15, .1],
    sine: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], all: Array(12).fill(1)
  };
  let amp = PRE.vln.slice(), preset = 'vln';

  /* ================= Espektrograma ================= */
  function spec() {
    const W = 520, H = 372, L = 74, B = 26, top = 8, h = H - B - top, y = n => H - B - n / 12.7 * h;
    let o = `<defs><linearGradient id="env" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".06" stop-color="#fff"/><stop offset=".7" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="${L}" y="0" width="${W - L}" height="${H}"><rect x="${L}" width="${W - L}" height="${H}" fill="url(#env)"/></mask><filter id="b" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="0 3"/></filter></defs>`;
    o += `<rect width="${W}" height="${H}" rx="10" fill="#0c1f24"/><path d="M${L} ${top}V${H - B}H${W - 10}" stroke="#7d9a9a" fill="none"/>`;
    o += `<text x="${W - 12}" y="${H - 9}" text-anchor="end" fill="#b9cfce">${t('time')} →</text><text x="10" y="${H - 9}" fill="#b9cfce">Hz ↑</text>`;
    P.forEach((p, i) => {
      const a = amp[i], c = LIGHT[p.fam], yy = y(p.n);
      o += `<g class="pt" data-n="${i}" tabindex="0" role="button" aria-label="${t('partial')(p.n)}, ${Math.round(p.f)} Hz"><rect class="hit" x="2" y="${yy - 13}" width="${W - 4}" height="26" rx="4"/>
        <text x="${L - 8}" y="${yy + 4}" text-anchor="end" fill="${c}">${p.n === 1 ? '' : p.n + '× '}${Math.round(p.f)}</text>
        <path d="M${L} ${yy}H${W - 14}" stroke="${c}" stroke-opacity=".28" stroke-dasharray="2 5"/>
        <g mask="url(#m)"><rect x="${L}" y="${yy - 5}" width="${W - L - 14}" height="10" fill="${c}" opacity="${.6 * a}" filter="url(#b)"/><rect x="${L}" y="${yy - 1 - 1.8 * a}" width="${W - L - 14}" height="${2 + 3.6 * a}" rx="2" fill="${c}" opacity="${a ? .15 + .85 * a : 0}"/></g></g>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${t('specAlt')}">${o}</svg>`;
  }

  /* ================= Pentagrama bikoitza / Sistema ================= */
  function grand(list, chord) {
    const INK = '#10262b', TB = 98, BB = 188, HW = 16.9, X0 = 66, GAP = chord ? 0 : 42, W = chord ? 152 : X0 + 12 * GAP + 4;
    const yOf = s => s >= 0 ? TB - (s - 2) * 5 : BB - (s + 10) * 5;
    let o = '';
    [TB, BB].forEach(b => { for (let i = 0; i < 5; i++) o += `<path d="M14 ${b - i * 10}H${W - 4}" stroke="${INK}" stroke-width="1.1"/>`; });
    o += `<path d="M14 ${TB - 40}V${BB}M${W - 4} ${TB - 40}V${BB}" stroke="${INK}" stroke-width="1.3"/><path transform="translate(4 ${BB}) scale(1.6 3.25)" d="${G.brace}" fill="${INK}"/>`;
    o += `<path transform="translate(19 ${TB - 10})" d="${G.sol}" fill="${INK}"/><path transform="translate(19 ${BB - 30})" d="${G.fa}" fill="${INK}"/>`;
    const cols = [];
    list.forEach((p, i) => {
      const x = chord ? 98 : X0 + 14 + i * GAP, y = yOf(p.step), c = INKC[p.fam], q = [];
      if (p.step === 0) q.push(0);
      for (let s = 12; s <= p.step; s += 2) q.push(s);
      for (let s = -12; s >= p.step; s -= 2) q.push(s);
      let k = 0;
      if (chord && p.acc) { k = cols.findIndex(z => z.every(v => Math.abs(v - y) >= 30)); if (k < 0) { cols.push([]); k = cols.length - 1; } cols[k].push(y); }
      const g = q.map(s => `<path d="M${x - 4} ${yOf(s)}h${HW + 8}" stroke="${INK}" stroke-width="1.5"/>`).join('') +
        `<path transform="translate(${x} ${y})" d="${G.whole}" fill="${c}"/>` +
        (p.acc ? `<path transform="translate(${x - (p.acc > 0 ? 12.5 : 11.5) - k * 11.5} ${y})" d="${p.acc > 0 ? G.sharp : G.flat}" fill="${c}"/>` : '') +
        (p.n === 7 || p.n === 11 ? `<text x="${x + (chord ? HW + 10 : HW / 2)}" y="${chord ? y + 4 : y + 20}" text-anchor="middle" style="font-size:14px" fill="${c}">↓</text>` : '');
      o += chord ? g : `<g class="pt" data-n="${p.n - 1}" tabindex="0" role="button" aria-label="${t('partial')(p.n)}: ${LET[letter(p.step)]}${p.acc > 0 ? '♯' : p.acc < 0 ? '♭' : ''}"><rect class="hit" x="${x - 14}" y="14" width="${GAP - 1}" height="242" rx="6"/>${g}<text x="${x + HW / 2}" y="236" text-anchor="middle" style="font-size:15px" fill="${c}">${p.n}</text><text x="${x + HW / 2}" y="251" text-anchor="middle" fill="${INK}">${LET[letter(p.step)]}${p.acc ? `<tspan dy="-3" style="font-family:Alterazioak">${p.acc > 0 ? '♯' : '♭'}</tspan>` : ''}</text></g>`;
    });
    return `<svg viewBox="0 ${chord ? 40 : 12} ${W} ${chord ? 188 : 248}" role="${chord ? 'img' : 'group'}" aria-label="${t('staffAlt')}">${o}</svg>`;
  }

  /* ================= Soinua / Sonido ================= */
  let ac = null, out, sus = null, one = null, timers = [];
  function ctx() {
    try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createDynamicsCompressor(); out.connect(ac.destination); } ac.resume(); return true; } catch (e) { return false; }
  }
  const vol = () => .5 / Math.max(1, Math.sqrt(amp.reduce((a, b) => a + b * b, 0)) * 1.4);
  function update() {
    if (!sus) return; const n = ac.currentTime;
    sus.o.forEach((o, i) => { o.frequency.setTargetAtTime(P[i].f, n, .015); sus.g[i].gain.setTargetAtTime(amp[i], n, .02); });
    sus.m.gain.setTargetAtTime(vol(), n, .03);
  }
  function quiet() {
    timers.forEach(clearTimeout); timers = []; light(-1);
    if (one) { one.gain.setTargetAtTime(0, ac.currentTime, .03); one = null; }
    if (sus) { const s = sus; sus = null; s.m.gain.setTargetAtTime(0, ac.currentTime, .05); s.o.forEach(o => o.stop(ac.currentTime + .5)); }
    btn();
  }
  function sustain() {
    if (sus) return quiet();
    quiet(); if (!ctx()) return;
    const m = ac.createGain(); m.gain.value = 0; m.connect(out); const o = [], g = [];
    P.forEach((p, i) => { const os = ac.createOscillator(), ga = ac.createGain(); os.frequency.value = p.f; ga.gain.value = amp[i]; os.connect(ga); ga.connect(m); os.start(); o.push(os); g.push(ga); });
    m.gain.setTargetAtTime(vol(), ac.currentTime, .06); sus = { m, o, g }; btn();
  }
  function tone(f, at, dur, v) {   // sinusoide hutsa / sinusoide pura
    const t0 = ac.currentTime + .05 + at, o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .03); g.gain.setValueAtTime(v, t0 + dur - .15); g.gain.linearRampToValueAtTime(0, t0 + dur);
    o.connect(g); g.connect(one); o.start(t0); o.stop(t0 + dur + .05);
  }
  const loud = f => Math.min(.5, .22 * Math.pow(330 / f, .45));   // grabeak indartu / refuerza los graves
  function begin() { quiet(); if (!ctx()) return false; one = ac.createGain(); one.connect(out); return true; }
  const at = (s, f) => timers.push(setTimeout(f, s * 1000 + 50));
  function single(i) { if (!begin()) return; tone(P[i].f, 0, 1.6, loud(P[i].f)); light(i); at(1.6, () => light(-1)); }
  function walk(count, chord) {
    if (!begin()) return; const st = .6;
    for (let i = 0; i < count; i++) { tone(P[i].f, i * st, chord ? st : .75, loud(P[i].f)); at(i * st, () => light(i)); }
    at(count * st, () => light(-1));
    if (chord) for (let i = 0; i < count; i++) tone(P[i].f, count * st + .1, 3, loud(P[i].f) * .45);
  }
  const light = i => document.querySelectorAll('.pt').forEach(e => e.classList.toggle('on', +e.dataset.n === i));
  const btn = () => { $('play').textContent = t(sus ? 'stop' : 'play'); };

  /* ================= Marraztu / Dibujar ================= */
  const focusKeep = f => { const a = document.activeElement, k = a && a.dataset && a.dataset.r; f(); if (k !== undefined && k !== null) { const e = document.querySelector(`[data-r="${k}"]`); if (e) e.focus(); } };
  function draw() {
    $('roots').innerHTML = ROOTS.map(([s, a], i) => `<button type="button" data-r="${i}" aria-pressed="${i === ri}">${LET[letter(s)]}${acc(a)}</button>`).join('');
    $('spec').innerHTML = spec(); $('staff').innerHTML = grand(P);
    P.forEach((p, i) => { const e = $('faders').children[i]; if (e) e.querySelector('small').innerHTML = name(p); });
    $('cards').innerHTML = t('cards').map(([h, x], c) => { const n = c ? 7 : 5, l = P.slice(0, n);
      return `<article class="card"><div><h3>${h}</h3><p>${x}</p><p class="names">${l.map(p => `<span style="color:${INKC[p.fam]}"><small>${p.n}</small> ${name(p)}</span>`).join('')}</p><button type="button" class="btn" data-c="${n}" aria-label="${t('hear')}: ${h}">${t('hear')}</button></div>${grand(l, true)}</article>`; }).join('');
  }
  function drawPresets() { $('presets').innerHTML = Object.keys(PRE).map(k => `<button type="button" data-r="p-${k}" data-p="${k}" aria-pressed="${k === preset}">${t('presets')[k]}</button>`).join(''); }
  function applyLang() {
    document.documentElement.lang = lang; document.title = t('title');
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('.lang button').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('props').innerHTML = t('props').map(([a, b], i) => `<div class="${i ? '' : 'key'}"><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    $('legend').innerHTML = t('fam').map((x, i) => `<span><i style="background:${INKC[i]}"></i>${x}</span>`).join('') + `<span>${t('low')}</span>`;
    $('faders').innerHTML = amp.map((a, i) => `<label class="fader"><input type="range" min="0" max="100" value="${Math.round(a * 100)}" data-i="${i}" aria-label="${t('amp')(i + 1)}" style="accent-color:${INKC[FAM[i]]}"><b style="color:${INKC[FAM[i]]}">${i + 1}</b><small></small></label>`).join('');
    drawPresets(); draw(); btn();
  }

  /* ================= Gertaerak / Eventos ================= */
  $('roots').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ri = +b.dataset.r; if (!sus) quiet(); build(); focusKeep(draw); update(); });
  $('presets').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; preset = b.dataset.p; amp = PRE[preset].slice(); document.querySelectorAll('.fader input').forEach((x, i) => { x.value = amp[i] * 100; }); focusKeep(drawPresets); $('spec').innerHTML = spec(); update(); });
  $('faders').addEventListener('input', e => { amp[+e.target.dataset.i] = e.target.value / 100; if (preset) { preset = null; drawPresets(); } $('spec').innerHTML = spec(); update(); });
  ['spec', 'staff'].forEach(id => {
    $(id).addEventListener('click', e => { const g = e.target.closest('.pt'); if (g) single(+g.dataset.n); });
    $(id).addEventListener('keydown', e => { const g = e.target.closest('.pt'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); single(+g.dataset.n); } });
  });
  $('play').addEventListener('click', sustain);
  $('walk').addEventListener('click', () => walk(12));
  $('cards').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) walk(+b.dataset.c, true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && ac) quiet(); });
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; save('lang', lang); applyLang(); }));
  build(); applyLang();
})();
