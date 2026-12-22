/* The English Corner — éléments communes à toutes les pages */
window.EC = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // Icônes fines (traits), dessinées à la main
  const ICONS = {
    toolbox:  '<path d="M4 9h16v10H4z"/><path d="M9 9V6h6v3"/><path d="M4 13h16"/>',
    vocab:    '<path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4"/><path d="M8 13h8M8 16h5"/>',
    sound:    '<path d="M5 10v4h3l4 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
    strat:    '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/><path d="M9 11h4M11 9v4"/>',
    practice: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
    level:    '<path d="M4 20h16"/><path d="M6 20v-5M11 20V10M16 20V5"/>',
    play:     '<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4"/><circle cx="15.5" cy="12" r=".8"/><circle cx="17.5" cy="14" r=".8"/>',
    extra:    '<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z"/>',
    rescue:   '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M6.5 6.5l3 3M17.5 6.5l-3 3M6.5 17.5l3-3M17.5 17.5l-3-3"/>',
    compass:  '<circle cx="12" cy="12" r="8"/><path d="M15 9l-2 4-4 2 2-4z"/>',
    clock:    '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    speaker:  '<path d="M5 10v4h3l4 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6"/>',
    search:   '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    bulb:     '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    check:    '<path d="M5 12.5l4.5 4.5L19 7"/>',
    pen:      '<path d="M4 20l4-1 11-11-3-3L5 16z"/>'
  };
  const icon = (n, cls = 'icon') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  // Les huit rubriques du site (noms provisoires du cahier des charges)
  const RUBRICS = [
    {id:'toolbox',  name:'Language Toolbox',   fr:'Grammaire et syntaxe',             tag:'Understand how English works.',       href:'toolbox.html'},
    {id:'vocab',    name:'Vocabulary',         fr:'Vocabulaire',                      tag:'Find the right words.',               href:'vocab.html'},
    {id:'sound',    name:'Sound & Speak',      fr:'Phonologie et prononciation',      tag:'Speak clearly. Speak confidently.', href:'sound.html'},
    {id:'strat',    name:'Learning Strategies',fr:'Méthodologie',                     tag:'Learn how to learn.',                 href:'strategies.html'},
    {id:'practice', name:'Practice Zone',      fr:'Textes et exercices par niveau',   tag:'Practise. Make mistakes. Improve.',   href:'practice.html'},
    {id:'play',     name:'English Playground', fr:'Jeux et activités interactives',   tag:'Play your way to better English.'},
    {id:'extra',    name:'Extra Challenges',   fr:'Expression écrite',                tag:'Go further. Challenge yourself.',     href:'extra.html'}
  ];

  const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="11" fill="#dcd2f5"/><path d="M10 18h17v5a8.5 8.5 0 0 1-17 0z" fill="#fff" stroke="#4b3a8c" stroke-width="1.8" stroke-linejoin="round"/><path d="M27 19.5h1.8a3 3 0 0 1 0 6H26" fill="none" stroke="#4b3a8c" stroke-width="1.8" stroke-linecap="round"/><path d="M8.5 31.5h20" stroke="#4b3a8c" stroke-width="1.8" stroke-linecap="round"/><path d="M15 14c-1.5-1.5 1.5-2.5 0-4M19.5 14c-1.5-1.5 1.5-2.5 0-4" fill="none" stroke="#e58aa6" stroke-width="1.6" stroke-linecap="round"/><text x="18.5" y="26.3" font-family="Fraunces,serif" font-weight="700" font-size="7" text-anchor="middle" fill="#4b3a8c">EC</text></svg>`;

  function header(current) {
    const links = [['index.html','Accueil'],['toolbox.html','Language Toolbox'],['vocab.html','Vocabulary'],['strategies.html','Strategy Lab'],['daily.html','Révision du jour'],['index.html#archive','Word of the Day']];
    return `<header class="top"><div class="wrap">
      <button type="button" class="menubtn" id="menubtn" aria-expanded="false" aria-controls="ecmenu"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>Menu</button>
      <a class="logo" href="index.html">${LOGO}<span>The English Corner</span></a>
      <nav class="nav" aria-label="Navigation principale">${links.map(([h,t]) => `<a href="${h}"${h===current?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
    </div></header>`;
  }
  function footer() {
    return `<footer class="foot"><div class="wrap">
      <span><strong>The English Corner</strong> — Small steps, big progress.</span>
      <span>Explications en français · exemples en anglais · de A1 à B2+</span>
      <label style="font-size:14px;display:flex;gap:6px;align-items:center">Voix anglaise : <select id="voicesel" style="min-height:34px;padding:2px 8px;font-size:14px;max-width:260px"></select></label>
      <p class="legal">© ${new Date().getFullYear()} Lorie PROUX — Tous droits réservés. L'ensemble des contenus de ce site (textes, fiches, exercices, mise en forme) est la propriété intellectuelle de Lorie PROUX. Toute reproduction ou diffusion, même partielle, est interdite sans son autorisation écrite. · <a href="mentions-legales.html">Mentions légales</a></p>
    </div></footer>`;
  }
  function frame(current) {
    if (!document.querySelector('link[rel=icon]')) { const l = document.createElement('link'); l.rel = 'icon'; l.href = 'data:image/svg+xml,' + encodeURIComponent(LOGO.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')); document.head.appendChild(l); }
    document.body.insertAdjacentHTML('afterbegin', header(current));
    document.body.insertAdjacentHTML('beforeend', footer());
    voicePicker();
    menu(current);
  }

  // ---------- Menu déroulant (rubriques › dossiers › sous-dossiers › fiches)
  // Construit à la première ouverture à partir des index déjà utilisés par les pages.
  const PAGE_OF = {toolbox:'toolbox.html', vocab:'vocab.html', strat:'strategies.html', sound:'sound.html', practice:'practice.html', extra:'extra.html'};
  const MENU_ORDER = ['toolbox', 'vocab', 'strat', 'sound', 'practice', 'extra'];
  const link = (href, text, extra = '') => href ? `<a href="${esc(href)}">${esc(text)}${extra}</a>` : `<span class="soon">${esc(text)} <em>bientôt</em></span>`;
  const branch = (title, inner, open = false) => `<details${open ? ' open' : ''}><summary>${esc(title)}</summary><div class="mbody">${inner}</div></details>`;
  const leafList = items => `<ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const ficheHref = f => f.ready === false ? null : (f.href || 'fiche.html#' + f.id);

  // Dossiers de fiches (Language Toolbox, Sound & Speak) : dossier › sous-dossier › fiche
  function folderTree(idx, page) {
    return idx.folders.map(d => {
      const fs = idx.fiches.filter(f => f.folder === d.id);
      const fl = f => link(ficheHref(f), f.title, f.level ? ` <span class="lv">${esc(f.level)}</span>` : '');
      let inner = `<p class="mall">${link(page + '#' + d.id, 'Ouvrir le dossier →')}</p>`;
      if (d.subs && d.subs.length) {
        inner += d.subs.map(sn => { const l = fs.filter(f => f.sub === sn); return l.length ? branch(sn, leafList(l.map(fl))) : ''; }).join('');
        const rest = fs.filter(f => !f.sub || !d.subs.includes(f.sub));
        if (rest.length) inner += leafList(rest.map(fl));
      } else inner += leafList(fs.map(fl));
      return branch(d.title, inner);
    }).join('');
  }
  const BUILD = {
    toolbox: () => data('fiches-index.json').then(idx => folderTree(idx, 'toolbox.html')),
    sound: () => data('sons-index.json').then(idx => folderTree(idx, 'sound.html')),
    vocab: () => data('vocab-taxo.json').then(X => {
      const CL = [['seconde', 'Seconde'], ['premiere', 'Première'], ['terminale', 'Terminale']];
      const enc = encodeURIComponent;
      const themes = X.sections.map(s => branch(`${s.n}. ${s.title}`, `<p class="mall">${link('vocab.html#theme/' + s.id, 'Tout le thème →')}</p>` +
        leafList(s.champs.map(c => link(`vocab.html#theme/${s.id}/${enc(c.name)}`, c.name))))).join('');
      const axes = CL.map(([c, n]) => branch(n, leafList(X.axes.filter(a => a.classe === c).map(a => link('vocab.html#axe/' + a.id, `Axe ${a.n} : ${a.title}`))))).join('');
      const banks = X.banks.map(g => branch(g.title, `<p class="mall">${link('vocab.html#bank/' + g.id, 'Toute la banque →')}</p>` +
        leafList(g.banks.map(b => link(`vocab.html#bank/${g.id}/${enc(b.name)}`, b.name))))).join('');
      return branch('Par thème', themes) + branch('Par classe et axe', axes) + branch('Vocabulary Toolbox', banks) +
        leafList([link('vocab.html#all', 'Tout le lexique'), link('vocab.html#mine', 'Mes mots et mes listes'), link('vocab.html#review', 'Mes révisions')]);
    }),
    strat: () => data('labs-index.json').then(({labs}) => {
      const lab = labs.filter(l => l.page !== 'module'), mods = labs.filter(l => l.page === 'module');
      const href = l => l.ready === false ? null : (l.page || 'module') + '.html#' + l.id;
      return (lab.length ? branch('Strategy Lab : parcours complets', leafList(lab.map(l => link(href(l), l.title, ` <span class="lv">${esc(l.level)}</span>`)))) : '') +
        (mods.length ? branch('Les stratégies une par une', leafList(mods.map(l => link(href(l), l.title, ` <span class="lv">${esc(l.skill)}</span>`)))) : '');
    }),
    practice: () => data('practice-index.json').then(({levels}) => levels.map(l => branch(l.title,
      `<p class="mall">${link('practice.html#' + l.id, 'Ouvrir le niveau →')}</p>` +
      (l.texts.length ? branch('Textes', leafList(l.texts.map(x => link('texte.html#' + x.id, x.title)))) : '') +
      (l.exos.length ? branch('Exercices de grammaire', leafList(l.exos.map(x => link('fiche.html#' + x.id, x.title)))) : ''))).join('')),
    extra: () => data('extra.json').then(X => ['A2', 'B1', 'B2'].map(lv => {
      const t = X.topics.filter(x => x.level === lv);
      return t.length ? branch(`Niveau ${lv} · ${X.min[lv]} mots minimum`, `<p class="mall">${link('extra.html#' + lv, 'Tous les sujets →')}</p>` + leafList(t.map(x => link('extra.html#' + x.id, x.title)))) : '';
    }).join(''))
  };

  function menu(current) {
    const here = Object.keys(PAGE_OF).find(k => PAGE_OF[k] === current);
    document.body.insertAdjacentHTML('beforeend', `<div class="mshade" id="mshade" hidden></div>
      <nav class="ecmenu" id="ecmenu" aria-label="Menu du site" hidden>
        <div class="mhead"><b>Menu</b><button type="button" class="mclose" id="mclose" aria-label="Fermer le menu">✕</button></div>
        <p class="mtop"><a href="index.html">Accueil</a> · <a href="daily.html">Révision du jour</a></p>
        ${MENU_ORDER.map(id => { const r = RUBRICS.find(x => x.id === id); return `<details class="cat" data-cat="${id}" style="--c:var(--${id});--ci:var(--${id}-ink)"${id === here ? ' open' : ''}>
          <summary>${icon(id)}<span><b>${esc(r.name)}</b><small>${esc(r.fr)}</small></span></summary>
          <div class="mbody"><p class="mall">${link(r.href, 'Ouvrir la rubrique →')}</p><div class="mtree"><p class="small muted">Chargement…</p></div></div></details>`; }).join('')}
      </nav>`);
    const btn = document.getElementById('menubtn'), panel = document.getElementById('ecmenu'), shade = document.getElementById('mshade');
    const fill = cat => {
      if (cat.dataset.done) return; cat.dataset.done = 1;
      const tree = cat.querySelector('.mtree');
      BUILD[cat.dataset.cat]().then(html => tree.innerHTML = html).catch(() => { tree.innerHTML = '<p class="small muted">Le contenu n\'a pas pu être chargé.</p>'; delete cat.dataset.done; });
    };
    panel.querySelectorAll('details.cat').forEach(cat => {
      cat.addEventListener('toggle', () => { if (cat.open) fill(cat); });
      if (cat.open) fill(cat);
    });
    const open = () => { panel.hidden = shade.hidden = false; btn.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); document.getElementById('mclose').focus(); };
    const close = () => { panel.hidden = shade.hidden = true; btn.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); };
    btn.onclick = () => panel.hidden ? open() : close();
    document.getElementById('mclose').onclick = () => { close(); btn.focus(); };
    shade.onclick = close;
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { close(); btn.focus(); } });
    panel.addEventListener('click', e => { if (e.target.closest('a[href]')) close(); });
  }

  async function data(path) {
    const r = await fetch(path, {cache:'no-cache'});
    if (!r.ok) throw new Error(path + ' : ' + r.status);
    return r.json();
  }

  // Petite mémoire locale (facultative : le site fonctionne sans)
  const store = {
    get(k, d) { try { const v = localStorage.getItem('ec:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('ec:' + k, JSON.stringify(v)); } catch {} }
  };

  // Date du jour locale (jamais toISOString)
  const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const dayIndex = d => Math.round((d - new Date(d.getFullYear(), 0, 1)) / 864e5) + d.getFullYear() * 366;
  const fmtDate = d => d.toLocaleDateString('fr-FR', {weekday:'long', day:'numeric', month:'long'});

  // Prononciation : TOUJOURS une voix anglaise (britannique ou américaine), jamais la voix française de l'appareil
  let VOICES = [];
  const loadVoices = () => { try { VOICES = speechSynthesis.getVoices(); } catch { VOICES = []; } };
  const voicesReady = new Promise(res => {
    loadVoices(); if (VOICES.length) return res();
    try { speechSynthesis.addEventListener('voiceschanged', () => { loadVoices(); if (VOICES.length) res(); }); } catch {}
    setTimeout(() => { loadVoices(); res(); }, 2500);
  });
  const englishVoices = () => VOICES.filter(v => /^en([-_]|$)/i.test(v.lang));
  function voiceScore(v) {
    let sc = 0, accent = store.get('accent', 'GB');
    if (new RegExp('en[-_]' + accent, 'i').test(v.lang)) sc += 20; else if (/en[-_](GB|US)/i.test(v.lang)) sc += 10;
    if (/natural|neural|online|premium|enhanced|google/i.test(v.name)) sc += 5;
    if (/daniel|serena|kate|libby|sonia|ryan|thomas|samantha|ava|aria|jenny|guy|martha|arthur/i.test(v.name)) sc += 2;
    return sc;
  }
  function bestVoice(accent) {
    const en = englishVoices();
    if (accent) { // accent imposé (bouton UK / US)
      const sc = v => (new RegExp('en[-_]' + accent, 'i').test(v.lang) ? 100 : 0) + voiceScore(v);
      return en.slice().sort((a, b) => sc(b) - sc(a))[0] || null;
    }
    const wanted = store.get('voice', '');
    return en.find(v => v.name === wanted) || en.sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null;
  }
  function noVoiceHelp() {
    if (document.getElementById('novoice')) return;
    document.body.insertAdjacentHTML('beforeend', `<div id="novoice" role="alert" style="position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;z-index:50;background:var(--paper);border:2px solid var(--sound-ink);border-radius:20px;padding:16px 18px;box-shadow:var(--shadow);font-size:15px">
      <b>Aucune voix anglaise n'est installée sur cet appareil.</b> Pour entendre un vrai accent anglais, ajoute une voix anglaise :<br>
      · <b>Windows</b> : Paramètres › Heure et langue › Voix › Ajouter des voix › English (United Kingdom)<br>
      · <b>Mac / iPhone / iPad</b> : Réglages › Accessibilité › Contenu énoncé › Voix › English<br>
      · <b>Android</b> : Paramètres › Synthèse vocale › Moteur Google › Installer les données vocales › English<br>
      Ou utilise <b>Chrome</b>, qui propose des voix anglaises intégrées.
      <button type="button" style="display:block;margin-top:10px" onclick="this.parentNode.remove()">Compris</button></div>`);
  }
  // Renvoie une promesse résolue à la fin de la lecture
  async function speak(text, rate, accent) {
    try {
      await voicesReady;
      const v = bestVoice(accent);
      if (!v) { noVoiceHelp(); return; }
      return await new Promise(res => {
        const u = new SpeechSynthesisUtterance(text);
        u.voice = v; u.lang = v.lang; u.rate = rate || .9;
        let done = false; const end = () => { if (!done) { done = true; res(); } };
        u.onend = end; u.onerror = end; setTimeout(end, 4000 + text.length * 150);
        speechSynthesis.cancel(); speechSynthesis.speak(u);
      });
    } catch {}
  }
  // Choix de la voix (pied de page)
  async function voicePicker() {
    await voicesReady;
    const sel = document.getElementById('voicesel'); if (!sel) return;
    const en = englishVoices().sort((a, b) => voiceScore(b) - voiceScore(a));
    if (!en.length) { sel.parentNode.hidden = true; return; }
    const cur = bestVoice();
    sel.innerHTML = en.map(v => `<option value="${esc(v.name)}"${cur && v.name === cur.name ? ' selected' : ''}>${esc(v.name.replace(/Microsoft |Google |Online \(Natural\) - /g, ''))} (${/GB/i.test(v.lang) ? 'britannique' : /US/i.test(v.lang) ? 'américain' : v.lang})</option>`).join('');
    sel.onchange = () => { store.set('voice', sel.value); const v = en.find(x => x.name === sel.value); if (v) store.set('accent', /US/i.test(v.lang) ? 'US' : 'GB'); speak('Hello! This is my English accent.'); };
  }

  // Fond décoratif : quelques halos pastel + icônes flottantes, placés de façon fixe (pas d'aléatoire au chargement)
  function deco(el, names = ['vocab', 'sound', 'bulb', 'pen', 'extra', 'play']) {
    const blobs = [['toolbox', 4, 8, 340, 60, -30], ['vocab', 62, -10, 300, -50, 40], ['sound', 80, 55, 260, -40, -40], ['strat', 30, 70, 280, 50, -20]];
    const spots = [[1.2, 14, 34], [1, 70, 30], [96.5, 8, 34], [96, 74, 30], [38, 93, 24], [58, 3, 26]];
    const inks = ['toolbox', 'vocab', 'sound', 'strat', 'practice', 'extra'];
    el.classList.add('has-deco');
    el.insertAdjacentHTML('afterbegin', `<div class="deco" aria-hidden="true">
      ${blobs.map(([c, x, y, s, dx, dy], i) => `<span class="blob" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;background:var(--${c});--dx:${dx}px;--dy:${dy}px;animation-delay:-${i * 6}s"></span>`).join('')}
      ${spots.map(([x, y, s], i) => `<span class="float" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;color:var(--${inks[i]}-ink);animation-delay:-${i * 1.7}s">${icon(names[i % names.length])}</span>`).join('')}
    </div>`);
  }

  return {esc, icon, RUBRICS, frame, data, store, today, dayIndex, fmtDate, speak, deco};
})();
