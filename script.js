(function () {
  'use strict';

  /* ============================================================
     Sandhiya J portfolio. Content lives in content.json.
     Secret editor: click the (c) in the footer 5 times, then log in.
     ============================================================ */

  var NAV = [
    ['about', 'About', 'user'], ['education', 'Education', 'cap'], ['publications', 'Papers', 'book'],
    ['skills', 'Skills', 'code'], ['certifications', 'Certificates', 'award'], ['more', 'Beyond', 'shield'],
    ['work', 'Projects', 'folder'], ['contact', 'Contact', 'mail']
  ];
  var DEFAULT_STATUS = '<b>Editor open.</b> Change anything, then publish.';
  var SYMBOLS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<symbol id="i-code" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></symbol>' +
    '<symbol id="i-db" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/></symbol>' +
    '<symbol id="i-layers" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></symbol>' +
    '<symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/></symbol>' +
    '<symbol id="i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></symbol>' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></symbol>' +
    '<symbol id="i-arrow" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></symbol>' +
    '<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></symbol>' +
    '<symbol id="i-pencil" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></symbol>' +
    '<symbol id="i-plus" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></symbol>' +
    '<symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol>' +
    '<symbol id="i-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></symbol>' +
    '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></symbol>' +
    '<symbol id="i-cap" viewBox="0 0 24 24"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><line x1="22" y1="10" x2="22" y2="16"/></symbol>' +
    '<symbol id="i-book" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></symbol>' +
    '<symbol id="i-folder" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></symbol>' +
    '<symbol id="i-file" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></symbol>' +
    '<symbol id="i-ext" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></symbol>' +
    '<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></symbol>' +
    '<symbol id="i-lock" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></symbol>' +
    '</defs></svg>';

  var app = document.getElementById('app');
  var S = null, D = null, editing = false, dirty = false, session = null;
  var pending = {}, preview = {}, busy = 0;
  var photoTarget = 0, modalEl = null, lightEl = null, lightIdx = 0, menuOpen = false, activeId = '';
  var photoIn = document.createElement('input');
  photoIn.type = 'file'; photoIn.accept = 'image/*'; photoIn.multiple = true; photoIn.hidden = true;
  document.body.appendChild(photoIn);

  /* ---------------- helpers ---------------- */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(n) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function okSrc(p) { p = String(p || ''); return /^(images|papers)\/[A-Za-z0-9._-]+$/.test(p) || /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(p); }
  function res(p) { return preview[p] || p; }
  function cur() { return editing ? D : S; }
  function E(h) { return editing ? h : ''; }
  function initials(n) { var w = String(n || '').trim().split(/\s+/); return ((w[0] || 'S')[0] + (w[1] ? w[1][0] : '')).toUpperCase(); }
  function slug(n) { var w = String(n || 'me').trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, ''); return w || 'me'; }
  function safeUrl(u) {
    u = String(u || '').trim(); if (!u) return '';
    u = u.replace(/^http:\/\//i, 'https://');
    if (!/^https:\/\//i.test(u)) u = 'https://' + u.replace(/^\/+/, '');
    return /^https:\/\/[^\s]+$/i.test(u) ? u : '';
  }
  function list(v) { return String(v || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
  function chunk(a, n) { var r = []; for (var i = 0; i < a.length; i += n) r.push(a.slice(i, i + n)); return r; }
  function plural(n, one, many) { return n === 1 ? one : many; }
  function normalize(s) {
    s = s || {}; s.profile = s.profile || {}; s.contact = s.contact || {};
    ['edu', 'skills', 'certs', 'langs', 'projects', 'publications'].forEach(function (k) { if (!Array.isArray(s[k])) s[k] = []; });
    if (!Array.isArray(s.beyond)) {
      var ex = s.examiner;
      s.beyond = ex && ex.title ? [{ title: ex.title, text: ex.text || '', photos: (ex.photos || []).map(function (p) { return { src: p.src || p.id || '', cap: p.cap || '' }; }) }] : [];
    }
    delete s.examiner;
    s.beyond.forEach(function (b) { if (!Array.isArray(b.photos)) b.photos = []; });
    return s;
  }
  function stackNames(st) {
    var out = [];
    st.skills.forEach(function (g) { if (g.tiles) out.push(g.label || g.title); else (g.chips || []).forEach(function (c) { out.push(c); }); });
    return out;
  }
  function tickerNames(st) {
    var out = [];
    st.skills.forEach(function (g) { if (g.tiles) g.tiles.forEach(function (t) { out.push(t[1]); }); else (g.chips || []).forEach(function (c) { out.push(c); }); });
    st.certs.forEach(function (c) { out.push(c.title); });
    return out;
  }
  function head(eyebrow, title, sub) {
    return '<div class="sec-head"><p class="eyebrow">' + esc(eyebrow) + '</p><h2>' + esc(title) + '</h2>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '') + '</div>';
  }

  /* ---------------- sections ---------------- */
  function header(st) {
    var p = st.profile;
    var badge = okSrc(p.photo) ? '<img src="' + esc(res(p.photo)) + '" alt="">' : esc(initials(p.name));
    var links = NAV.map(function (n) { return '<a href="#' + n[0] + '" data-nav="' + n[0] + '" title="' + n[1] + '">' + ic(n[2]) + '<span class="lbl">' + n[1] + '</span></a>'; }).join('');
    var menu = NAV.map(function (n) { return '<a href="#' + n[0] + '" data-nav="' + n[0] + '">' + ic(n[2]) + n[1] + '</a>'; }).join('');
    return '<header class="site"><div class="wrap"><div class="pill" id="pill">' +
      '<a class="brand" href="#top" aria-label="' + esc(p.name) + ', back to top"><span class="bav"><span class="mono-badge">' + badge + '</span></span><span class="bname"><b>' + esc(p.name) + '</b><small>' + esc(p.short || 'Portfolio') + '</small></span></a>' +
      '<nav class="nav" id="nav" aria-label="Sections">' + links + '</nav>' +
      '<div class="tools">' +
      '<button type="button" class="ibtn theme" data-act="theme" aria-label="Switch light or dark theme"><svg class="ic moon" aria-hidden="true"><use href="#i-moon"/></svg><svg class="ic sun" aria-hidden="true"><use href="#i-sun"/></svg></button>' +
      '<a class="btn sm cta" href="#contact">Let’s talk</a>' +
      (editing ? '<span class="editchip">' + ic('pencil') + '<span>Editing</span></span>' : '<button type="button" class="adminbtn" data-act="admin" aria-label="Admin login">' + ic('lock') + '<span>Admin</span></button>') +
      '<button type="button" class="ibtn menu-btn" data-act="menu" aria-expanded="' + menuOpen + '" aria-label="Menu">' + ic('menu') + '</button>' +
      '</div><div class="menu' + (menuOpen ? ' open' : '') + '" id="menu">' + menu + '</div></div></div></header>';
  }

  function q(s) { return '<span class="s">"' + esc(s) + '"</span>'; }
  function codeLines(st) {
    var p = st.profile, c = '<span class="p">,</span>', L = [];
    L.push('<span class="k">const</span> <span class="n">' + esc(slug(p.name)) + '</span> <span class="p">=</span> <span class="p">{</span>');
    L.push('  <span class="n">role</span><span class="p">:</span> ' + q(p.short || '') + c);
    L.push('  <span class="n">college</span><span class="p">:</span> ' + q(p.college || '') + c);
    var rows = chunk(stackNames(st), 3);
    rows.forEach(function (r, i) {
      L.push((i === 0 ? '  <span class="n">stack</span><span class="p">:</span> <span class="p">[</span>' : '           ') + r.map(q).join('<span class="p">,</span> ') + (i === rows.length - 1 ? '<span class="p">],</span>' : c));
    });
    if (st.publications.length) L.push('  <span class="n">papers</span><span class="p">:</span> <span class="s">' + st.publications.length + '</span>' + c);
    if (st.langs.length) L.push('  <span class="n">speaks</span><span class="p">:</span> <span class="p">[</span>' + st.langs.map(q).join('<span class="p">,</span> ') + '<span class="p">],</span>');
    L.push('  <span class="n">motto</span><span class="p">:</span> ' + q('Build Beyond Boundaries') + '<span class="caret"></span>');
    L.push('<span class="p">};</span>');
    return L.map(function (l) { return '<span class="ln">' + l + '</span>'; }).join('');
  }

  function hero(st) {
    var p = st.profile, e0 = st.edu[0] || {};
    var av = okSrc(p.photo) ? '<img class="avatar" src="' + esc(res(p.photo)) + '" alt="' + esc(p.name) + '">' : '<span class="avatar">' + esc(initials(p.name)) + '</span>';
    var tech = 0; st.skills.forEach(function (g) { tech += g.tiles ? 1 : (g.chips || []).length; });
    var stats = '';
    if (e0.cgpa) stats += '<div class="stat"><b>' + esc(e0.cgpa) + '</b><span>CGPA in ' + esc(e0.short || 'my latest course') + (e0.note ? ', ' + esc(e0.note) : '') + '</span></div>';
    if (st.publications.length) stats += '<div class="stat"><b>' + st.publications.length + '</b><span>' + plural(st.publications.length, 'Published paper', 'Published papers') + '</span></div>';
    stats += '<div class="stat"><b>' + st.certs.length + '</b><span>' + plural(st.certs.length, 'Certification earned', 'Certifications earned') + '</span></div>';
    stats += '<div class="stat"><b>' + tech + '</b><span>' + plural(tech, 'Technology in my toolkit', 'Technologies in my toolkit') + '</span></div>';
    stats += '<div class="stat"><b>' + st.langs.length + '</b><span>' + plural(st.langs.length, 'Language spoken', 'Languages spoken') + '</span></div>';
    return '<div class="hero"><div class="wrap"><div class="hero-grid"><div>' +
      '<div class="who">' + av + '<div><b>' + esc(p.name) + '</b><span class="r">' + esc(p.role) + '</span></div></div>' +
      '<h1>Build <span class="grad">Beyond</span> Boundaries.</h1>' +
      '<p class="lede">Where curiosity meets code, and ideas become reality.</p>' +
      '<div class="actions"><a class="btn" href="#contact">Get in touch ' + ic('arrow') + '</a><a class="btn ghost" href="#about">About me</a></div>' +
      '</div><div class="stage"><span class="float a">JS</span><div class="win"><div class="win-bar"><i></i><i></i><i></i><span>' + esc(slug(p.name)) + '.js</span></div><pre class="code"><code>' + codeLines(st) + '</code></pre></div><span class="float b">MySQL</span></div></div>' +
      '<div class="stats">' + stats + '</div></div></div>';
  }

  function ticker(st) {
    var names = tickerNames(st); if (!names.length) return '';
    var one = names.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('');
    return '<div class="ticker" aria-hidden="true"><div class="track">' + one + one + '</div></div>';
  }

  function about(st) {
    var p = st.profile, e0 = st.edu[0] || {};
    var paras = String(p.about || '').split(/\n{2,}/).map(function (t) { return t.trim(); }).filter(Boolean).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
    var pf = okSrc(p.photo) ? '<img src="' + esc(res(p.photo)) + '" alt="Portrait of ' + esc(p.name) + '">' : '<span class="big">' + esc(initials(p.name)) + '</span>';
    var facts = '';
    if (e0.short) facts += '<div class="fact"><small>Studying</small><b>' + esc(e0.short) + (p.college ? ' at ' + esc(p.college) : '') + '</b></div>';
    if (st.contact.location) facts += '<div class="fact"><small>Based in</small><b>' + esc(st.contact.location) + '</b></div>';
    if (st.langs.length) facts += '<div class="fact"><small>Languages</small><b>' + esc(st.langs.join(', ')) + '</b></div>';
    var sn = stackNames(st).slice(0, 4);
    if (sn.length) facts += '<div class="fact"><small>Works with</small><b>' + esc(sn.join(', ')) + '</b></div>';
    return '<section id="about"><div class="wrap"><div class="about">' +
      '<div class="photo"><div class="pf">' + pf + '</div><div class="tagchip"><b>' + esc(p.short || p.name) + '</b><span>' + esc(p.college || '') + '</span></div></div>' +
      '<div class="about-text"><p class="eyebrow">About me</p><h2>Hi, I’m ' + esc(String(p.name || '').split(' ')[0]) + '.</h2>' +
      '<div class="paras">' + (paras || '<p>Add a short introduction about yourself.</p>') + '</div>' +
      '<div class="facts">' + facts + '</div>' +
      E('<div class="etools"><button type="button" class="ebtn" data-act="edit-profile">' + ic('pencil') + ' Edit photo and about</button></div>') +
      '</div></div></div></section>';
  }

  function education(st) {
    var items = st.edu.map(function (e, i) {
      var pct = Math.max(0, Math.min(100, Math.round((parseFloat(e.cgpa) || 0) * 10)));
      return '<li class="' + (e.now ? 'now' : '') + '"><article class="card edu"><div>' +
        '<span class="yr">' + esc(e.from) + ' – ' + esc(e.to) + '</span>' +
        '<h3>' + esc(e.degree) + (e.now ? ' <span class="live">In progress</span>' : '') + '</h3>' +
        '<p class="where">' + esc(e.school) + '</p>' +
        E('<div class="etools"><button type="button" class="ebtn" data-act="edit-edu" data-i="' + i + '">' + ic('pencil') + ' Edit</button><button type="button" class="ebtn danger" data-act="rm-edu" data-i="' + i + '">Remove</button></div>') +
        '</div>' +
        (e.cgpa ? '<div><div class="ring" style="--p:' + pct + '" role="img" aria-label="CGPA ' + esc(e.cgpa) + ' out of 10"><div><b>' + esc(e.cgpa) + '</b><span>CGPA</span></div></div>' + (e.note ? '<p class="note">' + esc(e.note) + '</p>' : '') + '</div>' : '') +
        '</article></li>';
    }).join('');
    return '<section id="education" class="tight"><div class="wrap">' + head('Education', 'From BCA to MCA, one step further each time.') +
      '<ol class="timeline">' + items + E('<li class="add"><button type="button" class="addtile" data-act="add-edu">' + ic('plus') + ' Add education</button></li>') + '</ol></div></section>';
  }

  function publications(st) {
    var cards = st.publications.map(function (p, i) {
      var link = safeUrl(p.link), pdf = okSrc(p.pdf) || /^(papers\/[A-Za-z0-9._-]+|blob:.+)$/.test(String(p.pdf || '')) ? res(p.pdf) : '';
      var links = '';
      if (link) links += '<a class="plink" href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">Read the paper ' + ic('ext') + '</a>';
      if (pdf) links += '<a class="plink" href="' + esc(pdf) + '" target="_blank" rel="noopener noreferrer">Download PDF ' + ic('file') + '</a>';
      return '<article class="card pub"><span class="icon-tile">' + ic('book') + '</span><div>' +
        '<div class="pub-top"><span class="pub-badge">Published</span><span class="pub-venue">' + esc(p.venue) + (p.year ? ' · ' + esc(p.year) : '') + '</span></div>' +
        '<h3>' + esc(p.title) + '</h3>' + (p.authors ? '<p class="by">' + esc(p.authors) + '</p>' : '') + (p.summary ? '<p class="sum">' + esc(p.summary) + '</p>' : '') +
        (links ? '<div class="plinks">' + links + '</div>' : '') +
        E('<div class="etools"><button type="button" class="ebtn" data-act="edit-pub" data-i="' + i + '">' + ic('pencil') + ' Edit</button><button type="button" class="ebtn danger" data-act="rm-pub" data-i="' + i + '">Remove</button></div>') +
        '</div></article>';
    }).join('');
    var empty = (!st.publications.length && !editing) ? '<div class="slot"><b>My published paper will appear here.</b><span>Details coming soon.</span></div>' : '';
    return '<section id="publications" class="tight"><div class="wrap">' + head('Publications', 'Research I have published.', st.publications.length ? '' : '') +
      '<div class="pubs">' + cards + empty + E('<button type="button" class="addtile" data-act="add-pub">' + ic('plus') + ' Add publication</button>') + '</div></div></section>';
  }

  function skills(st) {
    var cards = st.skills.map(function (g, i) {
      var body;
      if (g.tiles) {
        body = '<div class="mern">' + g.tiles.map(function (t) { return '<div><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></div>'; }).join('') + '</div>';
      } else {
        body = '<div class="chips">' + (g.chips || []).map(function (c, j) {
          return '<span class="chip">' + esc(c) + E('<button type="button" class="x" data-act="rm-chip" data-g="' + i + '" data-c="' + j + '" aria-label="Remove ' + esc(c) + '">×</button>') + '</span>';
        }).join('') + E('<button type="button" class="chip add" data-act="add-chip" data-g="' + i + '">+ Add</button>') + '</div>';
      }
      return '<article class="card skill"><span class="icon-tile">' + ic(g.icon || 'layers') + '</span>' +
        '<h3>' + esc(g.title) + (g.badge ? ' <span class="badge">' + esc(g.badge) + '</span>' : '') + '</h3>' +
        (g.desc ? '<p>' + esc(g.desc) + '</p>' : '') + body +
        E('<div class="etools"><button type="button" class="ebtn" data-act="edit-group" data-g="' + i + '">' + ic('pencil') + ' Edit group</button><button type="button" class="ebtn danger" data-act="rm-group" data-g="' + i + '">Remove</button></div>') +
        '</article>';
    }).join('');
    return '<section id="skills" class="tight"><div class="wrap">' + head('Skills', 'The toolkit I build with.') +
      '<div class="grid3">' + cards + E('<button type="button" class="addtile" data-act="add-group">' + ic('plus') + ' Add skill group</button>') + '</div></div></section>';
  }

  function certs(st) {
    var cards = st.certs.map(function (c, i) {
      var cl = safeUrl(c.link), cf = okSrc(c.file) ? c.file : '', view = '';
      if (cf && /^papers\//.test(cf)) view = '<a class="plink" href="' + esc(res(cf)) + '" target="_blank" rel="noopener noreferrer">' + ic('link') + ' View certificate</a>';
      else if (cf) view = '<button type="button" class="plink pbtn" data-act="cert-view" data-i="' + i + '">' + ic('link') + ' View certificate</button>';
      else if (cl) view = '<a class="plink" href="' + esc(cl) + '" target="_blank" rel="noopener noreferrer">' + ic('link') + ' View certificate</a>';
      return '<article class="card cert"><div class="top"><span class="org">' + esc(c.org) + '</span>' + ic('award') + '</div><h3>' + esc(c.title) + '</h3>' + view +
        E('<div class="etools"><button type="button" class="ebtn" data-act="edit-cert" data-i="' + i + '">' + ic('pencil') + ' Edit</button><button type="button" class="ebtn danger" data-act="rm-cert" data-i="' + i + '">Remove</button></div>') + '</article>';
    }).join('');
    return '<section id="certifications" class="tight"><div class="wrap">' + head('Certifications', 'Learning beyond the syllabus.') +
      '<div class="grid3">' + cards + E('<button type="button" class="addtile" data-act="add-cert">' + ic('plus') + ' Add certification</button>') + '</div></div></section>';
  }

  function more(st) {
    var items = st.beyond.map(function (b, bi) {
      var photos = b.photos.map(function (p, pi) {
        if (!okSrc(p.src)) return '';
        return '<div class="phw"><button type="button" class="ph" data-act="lightbox" data-i="' + bi + '" data-p="' + pi + '"><img src="' + esc(res(p.src)) + '" alt="' + esc(p.cap || b.title) + '" loading="lazy">' + (p.cap ? '<span class="cap">' + esc(p.cap) + '</span>' : '') + '</button>' +
          E('<div class="phtools"><button type="button" class="mini" data-act="cap-photo" data-i="' + bi + '" data-p="' + pi + '">Caption</button><button type="button" class="mini danger" data-act="rm-photo" data-i="' + bi + '" data-p="' + pi + '" aria-label="Remove photo">×</button></div>') + '</div>';
      }).join('');
      var gal = (photos || editing) ? '<div class="gal">' + photos + E('<button type="button" class="addtile ph" data-act="add-photos" data-i="' + bi + '">' + ic('plus') + ' Add photos</button>') + '</div>' : '';
      return '<article class="card feature"><div class="ftop"><span class="icon-tile">' + ic('shield') + '</span><div><h3>' + esc(b.title) + '</h3>' + (b.text ? '<p>' + esc(b.text) + '</p>' : '') + '</div></div>' + gal +
        E('<div class="etools"><button type="button" class="ebtn" data-act="edit-beyond" data-i="' + bi + '">' + ic('pencil') + ' Edit text</button><button type="button" class="ebtn danger" data-act="rm-beyond" data-i="' + bi + '">Remove</button></div>') + '</article>';
    }).join('');
    var langs = st.langs.map(function (l, i) {
      return '<span class="lang"><i></i>' + esc(l) + E('<button type="button" class="x" data-act="rm-lang" data-i="' + i + '" aria-label="Remove ' + esc(l) + '">×</button>') + '</span>';
    }).join('');
    return '<section id="more" class="tight"><div class="wrap">' + head('Activities', 'Beyond the classroom.') +
      '<div class="more-grid">' + items + E('<button type="button" class="addtile" data-act="add-beyond">' + ic('plus') + ' Add an activity or achievement</button>') +
      '<article class="card langs"><div class="lang-head"><span class="icon-tile">' + ic('globe') + '</span><h3>Languages</h3></div><div class="lang-row">' + langs + E('<button type="button" class="chip add" data-act="add-lang">+ Add language</button>') + '</div></article>' +
      '</div></div></section>';
  }

  function work(st) {
    var cards = st.projects.map(function (p, i) {
      var url = safeUrl(p.link);
      return '<article class="card pcard">' +
        (okSrc(p.img) ? '<img class="pimg" src="' + esc(res(p.img)) + '" alt="' + esc(p.title) + ' preview" loading="lazy">' : '<div class="pimg none">' + ic('code') + '</div>') +
        '<div class="pbody"><h3>' + esc(p.title) + '</h3>' + (p.desc ? '<p>' + esc(p.desc) + '</p>' : '') +
        ((p.stack || []).length ? '<div class="chips">' + p.stack.map(function (s) { return '<span class="chip sm">' + esc(s) + '</span>'; }).join('') + '</div>' : '') +
        (url ? '<a class="plink" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">View project ' + ic('arrow') + '</a>' : '') +
        E('<div class="etools"><button type="button" class="ebtn" data-act="edit-project" data-i="' + i + '">' + ic('pencil') + ' Edit</button><button type="button" class="ebtn danger" data-act="rm-project" data-i="' + i + '">Remove</button></div>') +
        '</div></article>';
    }).join('');
    var mock = '<div class="mock" aria-hidden="true"><div class="mock-bar"><i></i><i></i><i></i></div><div class="mock-body"><em></em><em></em><em></em><em></em></div><p class="mock-foot">coming soon</p></div>';
    var empty = (!st.projects.length && !editing) ? mock + mock : '';
    return '<section id="work" class="tight"><div class="wrap">' +
      head('Projects', 'Selected work.', st.projects.length ? 'A few things I have built.' : 'New projects are being polished and will land here soon.') +
      '<div class="proj">' + cards + empty + E('<button type="button" class="addtile" data-act="add-project">' + ic('plus') + ' Add project</button>') + '</div></div></section>';
  }

  function contact(st) {
    var c = st.contact, rows = '';
    if (c.email) rows += '<div class="chan-item"><span class="icon-tile">' + ic('mail') + '</span><div><small>Email</small><a class="v" id="v-email" href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></div><button type="button" class="copy" data-act="copy" data-copy="' + esc(c.email) + '" data-target="v-email">Copy</button></div>';
    if (c.phone) rows += '<div class="chan-item"><span class="icon-tile">' + ic('phone') + '</span><div><small>Mobile</small><span class="v" id="v-phone">' + esc(c.phone) + '</span></div><button type="button" class="copy" data-act="copy" data-copy="' + esc(c.phone) + '" data-target="v-phone">Copy</button></div>';
    if (c.location) rows += '<div class="chan-item"><span class="icon-tile">' + ic('pin') + '</span><div><small>Location</small><span class="v" id="v-loc">' + esc(c.location) + '</span><br><a class="maplink" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.location) + '" target="_blank" rel="noopener noreferrer">Open in maps</a></div><button type="button" class="copy" data-act="copy" data-copy="' + esc(c.location) + '" data-target="v-loc">Copy</button></div>';
    return '<section id="contact" class="contact"><div class="wrap"><div class="sec-head" style="margin-bottom:0"><p class="eyebrow">Contact</p><h2>Have an idea? Let’s build it.</h2><p class="sub">Reach out for internships, collaborations or just to say hello.</p></div>' +
      '<div class="chan">' + rows + '</div>' +
      E('<div class="etools"><button type="button" class="ebtn" data-act="edit-contact">' + ic('pencil') + ' Edit contact and location</button></div>') + '</div></section>';
  }

  function footer(st) {
    return '<footer><div class="wrap"><span><span data-secret="1">©</span> ' + new Date().getFullYear() + ' ' + esc(st.profile.name) + '</span><span class="mono">Build Beyond Boundaries. \u00b7 <button type="button" class="flink" data-act="admin">Admin login</button></span></div></footer>';
  }

  function canPublish() { return !!(session && session.token); }
  function editbar() {
    return '<div class="editbar" role="region" aria-label="Editor"><p class="es" id="es" aria-live="polite">' + DEFAULT_STATUS + '</p>' +
      '<button type="button" class="btn sm quiet" data-act="connect">GitHub connection</button>' +
      '<button type="button" class="btn sm quiet" data-act="cancel">Close editor</button>' +
      '<button type="button" class="btn sm" data-act="save" id="saveBtn">' + (canPublish() ? 'Publish to GitHub' : 'Download content.json') + '</button></div>';
  }

  function render() {
    var y = window.scrollY || 0, st = cur();
    document.body.classList.toggle('editing', editing);
    app.innerHTML = SYMBOLS + header(st) + '<main id="top">' + hero(st) + ticker(st) + about(st) + education(st) + publications(st) + skills(st) + certs(st) + more(st) + work(st) + contact(st) + '</main>' + footer(st) + (editing ? editbar() : '');
    if (y) window.scrollTo({ top: y, behavior: 'instant' });
    onScroll();
  }
  function commit() { dirty = true; render(); }
  function setStatus(html) { var el = document.getElementById('es'); if (el) el.innerHTML = html; }

  /* ---------------- scroll: progress bar + scrollspy ---------------- */
  var tick = false;
  function onScroll() {
    var y = window.scrollY || 0, h = document.documentElement.scrollHeight - window.innerHeight;
    var pill = document.getElementById('pill');
    if (pill) { pill.style.setProperty('--prog', (h > 0 ? Math.min(1, Math.max(0, y / h)) : 0).toFixed(3)); pill.classList.toggle('scrolled', y > 20); }
    var act = '';
    for (var i = NAV.length - 1; i >= 0; i--) { var el = document.getElementById(NAV[i][0]); if (el && el.getBoundingClientRect().top <= 160) { act = NAV[i][0]; break; } }
    if (act !== activeId || !app.querySelector('[data-nav].on') && act) { activeId = act; markActive(); }
  }
  function markActive() {
    var links = app.querySelectorAll('[data-nav]');
    for (var i = 0; i < links.length; i++) links[i].classList.toggle('on', links[i].getAttribute('data-nav') === activeId);
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; onScroll(); }); } }, { passive: true });

  /* ---------------- theme ---------------- */
  try { var savedTheme = localStorage.getItem('sj-theme'); if (savedTheme === 'dark' || savedTheme === 'light') document.documentElement.setAttribute('data-theme', savedTheme); } catch (e) {}
  function toggleTheme() {
    var r = document.documentElement, now = r.getAttribute('data-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = now === 'dark' ? 'light' : 'dark';
    r.setAttribute('data-theme', next);
    try { localStorage.setItem('sj-theme', next); } catch (e) {}
  }

  /* ---------------- crypto (login check + token protection) ---------------- */
  var enc = new TextEncoder(), dec = new TextDecoder();
  function b64(buf) { var b = new Uint8Array(buf), s = ''; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s); }
  function unb64(s) { var r = atob(s), u = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); return u; }
  function rand(n) { return crypto.getRandomValues(new Uint8Array(n)); }
  function needCrypto() { if (!window.crypto || !crypto.subtle) throw new Error('Secure login needs HTTPS. Open the GitHub Pages address, not a local file.'); }
  async function pbkdf2(pass, salt, bits) {
    var k = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']);
    return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: salt, iterations: 150000, hash: 'SHA-256' }, k, bits);
  }
  async function loginHash(user, pin, saltB64) { needCrypto(); return b64(await pbkdf2(user.toLowerCase() + ':' + pin, unb64(saltB64), 256)); }
  async function tokenKey(pin, salt) {
    var raw = await pbkdf2('token:' + pin, salt, 256);
    return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
  }
  async function storeConn(s) {
    var salt = rand(16), iv = rand(12), key = await tokenKey(s.pin, salt);
    var ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, enc.encode(s.token));
    try { localStorage.setItem('sj-gh', JSON.stringify({ owner: s.owner, repo: s.repo, branch: s.branch, salt: b64(salt), iv: b64(iv), ct: b64(ct) })); } catch (e) {}
  }
  async function loadConn(pin) {
    try {
      var o = JSON.parse(localStorage.getItem('sj-gh') || 'null'); if (!o) return null;
      var key = await tokenKey(pin, unb64(o.salt));
      var pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(o.iv) }, key, unb64(o.ct));
      return { pin: pin, token: dec.decode(pt), owner: o.owner, repo: o.repo, branch: o.branch };
    } catch (e) { return null; }
  }
  function lockLeft() { try { var f = JSON.parse(localStorage.getItem('sj-fail') || '{}'); return f.until > Date.now() ? Math.ceil((f.until - Date.now()) / 1000) : 0; } catch (e) { return 0; } }
  function noteFail() { try { var f = JSON.parse(localStorage.getItem('sj-fail') || '{}'); f.n = (f.n || 0) + 1; if (f.n >= 5) f.until = Date.now() + 30000 * Math.min(f.n - 4, 10); localStorage.setItem('sj-fail', JSON.stringify(f)); } catch (e) {} }
  function clearFail() { try { localStorage.removeItem('sj-fail'); } catch (e) {} }

  /* ---------------- GitHub API ---------------- */
  function utf8b64(s) { var b = enc.encode(s), r = ''; for (var i = 0; i < b.length; i += 8192) r += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(r); }
  function defaultRepo() {
    var h = location.hostname, m = h.match(/^([^.]+)\.github\.io$/i);
    if (!m) return '';
    var seg = location.pathname.split('/')[1];
    return m[1] + '/' + (seg && !/\.\w+$/.test(seg) ? seg : m[1] + '.github.io');
  }
  async function gh(s, method, path, body) {
    var url = 'https://api.github.com/repos/' + s.owner + '/' + s.repo + (path ? '/contents/' + path : '');
    if (method === 'GET' && path) url += '?ref=' + encodeURIComponent(s.branch);
    var r = await fetch(url, { method: method, headers: { Authorization: 'Bearer ' + s.token, Accept: 'application/vnd.github+json' }, body: body ? JSON.stringify(body) : undefined });
    var j = null; try { j = await r.json(); } catch (e) {}
    if (!r.ok) { var er = new Error((j && j.message) || 'GitHub error'); er.status = r.status; throw er; }
    return j;
  }
  function ghMsg(e) {
    var c = e && e.status;
    if (c === 401) return 'GitHub rejected the token. Open GitHub connection and paste a new one.';
    if (c === 403) return 'The token is not allowed to write to this repository. It needs Contents: read and write.';
    if (c === 404) return 'Repository or branch not found. Check the repository name and branch.';
    if (c === 409 || c === 422) return 'GitHub reports a conflict. Reload the page and try again.';
    return (e && e.message) || 'Could not reach GitHub. Check your connection.';
  }
  async function ghPut(s, path, b64content, message) {
    var sha; try { var cur0 = await gh(s, 'GET', path); sha = cur0.sha; } catch (e) { if (e.status !== 404) throw e; }
    var body = { message: message, content: b64content, branch: s.branch }; if (sha) body.sha = sha;
    return gh(s, 'PUT', path, body);
  }
  async function verifyRepo(s) {
    var j = await gh(s, 'GET', '');
    if (j.permissions && !j.permissions.push) { var e = new Error('This token can read the repository but not write to it.'); throw e; }
    return j;
  }
  function parseRepo(v) {
    var m = String(v || '').trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/\/+$/, '').match(/^([\w.-]+)\/([\w.-]+)$/);
    if (!m) throw new Error('Enter the repository as owner/name, for example sandhiya/portfolio.');
    return { owner: m[1], repo: m[2] };
  }

  /* ---------------- file prep and upload ---------------- */
  function readDataUrl(b) { return new Promise(function (res2, rej) { var r = new FileReader(); r.onload = function () { res2(r.result); }; r.onerror = rej; r.readAsDataURL(b); }); }
  async function prepImage(file, maxDim) {
    var bm = await createImageBitmap(file), sc = Math.min(1, maxDim / Math.max(bm.width, bm.height));
    var cv = document.createElement('canvas'); cv.width = Math.round(bm.width * sc); cv.height = Math.round(bm.height * sc);
    cv.getContext('2d').drawImage(bm, 0, 0, cv.width, cv.height); if (bm.close) bm.close();
    var type = file.type === 'image/png' && file.size < 600 * 1024 ? 'image/png' : 'image/jpeg';
    var b = await new Promise(function (r) { cv.toBlob(r, type, 0.86); });
    return { blob: b, ext: type === 'image/png' ? 'png' : 'jpg' };
  }
  async function addImage(file, maxDim) {
    if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type || '')) throw new Error('Please choose a JPG, PNG, WebP or GIF image.');
    var p = await prepImage(file, maxDim || 1600);
    var url = await readDataUrl(p.blob);
    if (!canPublish()) return url;
    var path = 'images/' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + '.' + p.ext;
    pending[path] = url.split(',')[1]; preview[path] = url;
    return path;
  }
  async function addPdf(file) {
    if (!canPublish()) throw new Error('Uploading a PDF needs the GitHub connection. Connect GitHub first, or paste a link to the paper instead.');
    if (file.type !== 'application/pdf') throw new Error('Please choose a PDF file.');
    if (file.size > 20 * 1024 * 1024) throw new Error('That PDF is larger than 20 MB.');
    var url = await readDataUrl(file);
    var base = file.name.replace(/\.pdf$/i, '').replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'paper';
    var path = 'papers/' + base + '-' + Date.now().toString(36) + '.pdf';
    pending[path] = url.split(',')[1]; preview[path] = URL.createObjectURL(file);
    return path;
  }

  /* ---------------- modal forms ---------------- */
  function closeModal() { if (modalEl) { modalEl.remove(); modalEl = null; document.body.style.overflow = ''; } }
  function modal(cfg) {
    closeModal();
    var files = {}, up = 0, fields = cfg.fields || [];
    var h = '<form class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(cfg.title) + '" novalidate autocomplete="off"><h3>' + esc(cfg.title) + '</h3>';
    if (cfg.note) h += '<p class="fnote">' + esc(cfg.note) + '</p>';
    fields.forEach(function (f) {
      var id = 'f-' + f.k, half = f.half ? ' half' : '';
      if (f.type === 'checkbox') h += '<label class="fcheck"><input type="checkbox" name="' + f.k + '"' + (f.value ? ' checked' : '') + '><span>' + esc(f.label) + '</span></label>';
      else if (f.type === 'image' || f.type === 'pdf' || f.type === 'doc') { files[f.k] = f.value || ''; h += '<div class="field"><span class="fl">' + esc(f.label) + '</span><div class="imgf" data-k="' + f.k + '" data-t="' + f.type + '"><span class="prev"></span><button type="button" class="ebtn" data-m="pick">' + (f.type === 'pdf' ? 'Choose PDF' : f.type === 'doc' ? 'Upload image or PDF' : 'Choose photo') + '</button><button type="button" class="ebtn danger" data-m="clear">Remove</button><input type="file" accept="' + (f.type === 'pdf' ? 'application/pdf' : f.type === 'doc' ? 'image/*,application/pdf' : 'image/*') + '" hidden></div></div>'; }
      else if (f.type === 'textarea') h += '<label class="field' + half + '" for="' + id + '"><span class="fl">' + esc(f.label) + '</span><textarea id="' + id + '" name="' + f.k + '" rows="' + (f.rows || 4) + '" placeholder="' + esc(f.ph || '') + '">' + esc(f.value || '') + '</textarea></label>';
      else h += '<label class="field' + half + '" for="' + id + '"><span class="fl">' + esc(f.label) + '</span><input id="' + id + '" name="' + f.k + '" type="' + (f.pw ? 'password' : 'text') + '"' + (f.num ? ' inputmode="numeric" maxlength="5" pattern="[0-9]*"' : '') + ' value="' + esc(f.value || '') + '" placeholder="' + esc(f.ph || '') + '" autocomplete="' + (f.pw ? 'new-password' : 'off') + '" spellcheck="false"></label>';
    });
    h += '<p class="ferr" role="alert" hidden></p><div class="sheet-actions"><button type="button" class="btn sm quiet" data-m="cancel">Cancel</button><button type="submit" class="btn sm" data-m="ok">' + esc(cfg.ok || 'Save') + '</button></div></form>';
    var ov = document.createElement('div'); ov.className = 'modal'; ov.innerHTML = h;
    document.body.appendChild(ov); document.body.style.overflow = 'hidden'; modalEl = ov;
    var form = ov.querySelector('form'), err = ov.querySelector('.ferr'), ok = ov.querySelector('[data-m="ok"]');
    function showErr(m) { err.textContent = m || ''; err.hidden = !m; }
    function setPrev(k) {
      var box = ov.querySelector('.imgf[data-k="' + k + '"]'), pv = box.querySelector('.prev'), t = box.getAttribute('data-t'), v = files[k];
      if (t === 'image' || (t === 'doc' && okSrc(v) && !/^papers\//.test(v))) pv.innerHTML = okSrc(v) ? '<img src="' + esc(res(v)) + '" alt="">' : 'No photo';
      else if (t === 'doc') pv.textContent = v ? 'PDF added' : 'No file';
      else pv.textContent = v ? 'PDF added' : 'No PDF';
    }
    Object.keys(files).forEach(setPrev);
    ov.addEventListener('click', function (e) {
      if (e.target === ov) { closeModal(); return; }
      var t = e.target.closest('[data-m]'); if (!t) return;
      var m = t.getAttribute('data-m');
      if (m === 'cancel') closeModal();
      else if (m === 'pick') t.parentNode.querySelector('input[type=file]').click();
      else if (m === 'clear') { var k = t.parentNode.getAttribute('data-k'); files[k] = ''; setPrev(k); }
    });
    ov.addEventListener('change', async function (e) {
      var inp = e.target; if (!inp.matches('input[type=file]')) return;
      var box = inp.parentNode, k = box.getAttribute('data-k'), t = box.getAttribute('data-t'), f = inp.files && inp.files[0]; inp.value = ''; if (!f) return;
      up++; ok.disabled = true; showErr(''); box.querySelector('.prev').textContent = 'Working…';
      try { files[k] = (t === 'pdf' || (t === 'doc' && f.type === 'application/pdf')) ? await addPdf(f) : await addImage(f, cfg.maxDim); } catch (x) { showErr(x.message || 'That file could not be added.'); }
      up--; if (!up) ok.disabled = false; setPrev(k);
    });
    form.addEventListener('submit', async function (ev) {
      ev.preventDefault();
      if (up) { showErr('Please wait for the file to finish.'); return; }
      var v = {};
      for (var i = 0; i < fields.length; i++) {
        var f = fields[i], el = form.elements[f.k];
        if (f.type === 'checkbox') v[f.k] = !!el.checked;
        else if (f.type === 'image' || f.type === 'pdf' || f.type === 'doc') v[f.k] = files[f.k] || '';
        else v[f.k] = (el.value || '').trim();
        if (f.required && !v[f.k]) { showErr(f.label + ' is required.'); if (el && el.focus) el.focus(); return; }
      }
      ok.disabled = true; showErr('');
      try { var r = await cfg.onSubmit(v); if (r !== false) closeModal(); }
      catch (x) { showErr(x && x.message ? x.message : 'Something went wrong.'); }
      ok.disabled = false;
    });
    var first = form.querySelector('input:not([type=file]):not([type=checkbox]), textarea'); if (first) first.focus();
  }

  /* ---------------- lightbox ---------------- */
  function closeLight() { if (lightEl) { lightEl.remove(); lightEl = null; document.body.style.overflow = ''; } }
  var lightSet = [];
  function openLight(bi, pi) {
    if (bi !== undefined) {
      var item = cur().beyond[bi]; if (!item) return;
      lightSet = item.photos.filter(function (p) { return okSrc(p.src); });
      var real = 0; for (var k = 0; k < pi; k++) if (okSrc(item.photos[k].src)) real++;
      pi = real;
    }
    if (!lightSet.length) return;
    lightIdx = (pi + lightSet.length) % lightSet.length;
    var p = lightSet[lightIdx];
    if (!lightEl) {
      lightEl = document.createElement('div'); lightEl.className = 'light'; lightEl.setAttribute('role', 'dialog'); lightEl.setAttribute('aria-modal', 'true'); lightEl.setAttribute('aria-label', 'Photo viewer');
      lightEl.innerHTML = '<button type="button" class="lbtn close" data-l="close" aria-label="Close">×</button><button type="button" class="lbtn prev" data-l="prev" aria-label="Previous photo">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lbtn next" data-l="next" aria-label="Next photo">›</button>';
      lightEl.addEventListener('click', function (e) {
        var t = e.target.closest('[data-l]'), a = t && t.getAttribute('data-l');
        if (a === 'prev') openLight(undefined, lightIdx - 1); else if (a === 'next') openLight(undefined, lightIdx + 1); else if (a === 'close' || e.target === lightEl) closeLight();
      });
      document.body.appendChild(lightEl); document.body.style.overflow = 'hidden';
    }
    lightEl.querySelector('img').src = res(p.src); lightEl.querySelector('img').alt = p.cap || 'Photo';
    lightEl.querySelector('figcaption').textContent = p.cap || '';
    var multi = lightSet.length > 1; lightEl.querySelector('.prev').hidden = !multi; lightEl.querySelector('.next').hidden = !multi;
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (modalEl) closeModal(); else if (lightEl) closeLight(); else if (menuOpen) { menuOpen = false; render(); } }
    else if (lightEl && e.key === 'ArrowLeft') openLight(undefined, lightIdx - 1);
    else if (lightEl && e.key === 'ArrowRight') openLight(undefined, lightIdx + 1);
  });

  /* ---------------- edit forms ---------------- */
  function eduForm(i) {
    var e = i >= 0 ? D.edu[i] : { degree: '', short: '', school: '', from: '', to: '', cgpa: '', note: '', now: false };
    modal({
      title: i >= 0 ? 'Edit education' : 'Add education',
      fields: [
        { k: 'degree', label: 'Qualification', value: e.degree, required: 1, ph: 'Master of Computer Applications (MCA)' },
        { k: 'short', label: 'Short name', value: e.short, ph: 'MCA' },
        { k: 'school', label: 'Institution', value: e.school, required: 1 },
        { k: 'from', label: 'From (year)', value: e.from, required: 1, half: 1, ph: '2025' },
        { k: 'to', label: 'To (year)', value: e.to, required: 1, half: 1, ph: '2027' },
        { k: 'cgpa', label: 'CGPA (out of 10)', value: e.cgpa, half: 1, ph: '8.3' },
        { k: 'note', label: 'Note under CGPA', value: e.note, half: 1, ph: 'up to 2nd semester' },
        { k: 'now', label: 'I am currently studying this', type: 'checkbox', value: !!e.now }
      ],
      onSubmit: function (v) {
        if (i >= 0) D.edu[i] = v; else D.edu.push(v);
        D.edu.sort(function (a, b) { return (parseInt(b.to, 10) || 0) - (parseInt(a.to, 10) || 0); });
        commit();
      }
    });
  }
  function pubForm(i) {
    var p = i >= 0 ? D.publications[i] : { title: '', authors: '', venue: '', year: '', summary: '', link: '', pdf: '' };
    modal({
      title: i >= 0 ? 'Edit publication' : 'Add publication',
      fields: [
        { k: 'title', label: 'Paper title', value: p.title, required: 1 },
        { k: 'authors', label: 'Authors', value: p.authors, ph: 'Sandhiya J, A. Author' },
        { k: 'venue', label: 'Journal or conference', value: p.venue, required: 1, half: 1 },
        { k: 'year', label: 'Year', value: p.year, half: 1, ph: '2025' },
        { k: 'summary', label: 'Short summary (optional)', type: 'textarea', value: p.summary, ph: 'One or two sentences about what the paper covers' },
        { k: 'link', label: 'Link to the paper (DOI or journal page)', value: p.link, ph: 'https://doi.org/...' },
        { k: 'pdf', label: 'PDF copy (optional)', type: 'pdf', value: p.pdf }
      ],
      onSubmit: function (v) {
        var link = v.link ? safeUrl(v.link) : '';
        if (v.link && !link) throw new Error('Enter a valid web address, like https://doi.org/10.1000/xyz.');
        v.link = link;
        if (i >= 0) D.publications[i] = v; else D.publications.unshift(v);
        commit();
      }
    });
  }
  function groupForm(i) {
    var g = i >= 0 ? D.skills[i] : { title: '', desc: '', badge: '' };
    modal({
      title: i >= 0 ? 'Edit skill group' : 'Add skill group',
      fields: [
        { k: 'title', label: 'Group name', value: g.title, required: 1, ph: 'Back end' },
        { k: 'desc', label: 'Short description', value: g.desc, ph: 'What this group covers' },
        { k: 'badge', label: 'Badge (optional)', value: g.badge, ph: 'Basics' }
      ],
      onSubmit: function (v) {
        if (i >= 0) { D.skills[i].title = v.title; D.skills[i].desc = v.desc; D.skills[i].badge = v.badge; }
        else D.skills.push({ title: v.title, desc: v.desc, badge: v.badge, icon: 'layers', chips: [] });
        commit();
      }
    });
  }
  function chipForm(gi) {
    modal({
      title: 'Add skills to ' + D.skills[gi].title, note: 'Separate several skills with commas.',
      fields: [{ k: 'names', label: 'Skills', required: 1, ph: 'Python, Java' }], ok: 'Add',
      onSubmit: function (v) { D.skills[gi].chips = (D.skills[gi].chips || []).concat(list(v.names)); commit(); }
    });
  }
  function certForm(i) {
    var c = i >= 0 ? D.certs[i] : { org: '', title: '', link: '', file: '' };
    modal({
      title: i >= 0 ? 'Edit certification' : 'Add certification', maxDim: 1800,
      fields: [
        { k: 'org', label: 'Issued by', value: c.org, required: 1, ph: 'NPTEL' },
        { k: 'title', label: 'Certification name', value: c.title, required: 1 },
        { k: 'file', label: 'Certificate file (image or PDF)', type: 'doc', value: c.file },
        { k: 'link', label: 'Or a link to the certificate (used if no file is uploaded)', value: c.link, ph: 'https://...' }
      ],
      onSubmit: function (v) {
        var link = v.link ? safeUrl(v.link) : '';
        if (v.link && !link) throw new Error('Enter a valid web address, like https://nptel.ac.in/noc/...');
        v.link = link;
        if (i >= 0) D.certs[i] = v; else D.certs.push(v);
        commit();
      }
    });
  }
  function beyondForm(i) {
    var b = i >= 0 ? D.beyond[i] : { title: '', text: '', photos: [] };
    modal({
      title: i >= 0 ? 'Edit activity' : 'Add an activity or achievement',
      note: i >= 0 ? '' : 'Save it first, then use Add photos on the card to upload pictures.',
      fields: [{ k: 'title', label: 'Heading', value: b.title, required: 1, ph: 'External examiner, SUITS exam' }, { k: 'text', label: 'Description', type: 'textarea', value: b.text }],
      onSubmit: function (v) { if (i >= 0) { b.title = v.title; b.text = v.text; } else D.beyond.push({ title: v.title, text: v.text, photos: [] }); commit(); }
    });
  }
  function captionForm(bi, pi) {
    var p = D.beyond[bi].photos[pi];
    modal({
      title: 'Photo caption',
      fields: [{ k: 'cap', label: 'Caption (optional)', value: p.cap || '', ph: 'Evaluating practical exams at the university' }],
      onSubmit: function (v) { p.cap = v.cap; commit(); }
    });
  }
  function langForm() {
    modal({ title: 'Add language', fields: [{ k: 'name', label: 'Language', required: 1, ph: 'Hindi' }], ok: 'Add', onSubmit: function (v) { D.langs.push(v.name); commit(); } });
  }
  function projectForm(i) {
    var p = i >= 0 ? D.projects[i] : { title: '', desc: '', stack: [], link: '', img: '' };
    modal({
      title: i >= 0 ? 'Edit project' : 'Add project',
      fields: [
        { k: 'title', label: 'Project name', value: p.title, required: 1 },
        { k: 'desc', label: 'What it does', type: 'textarea', value: p.desc, ph: 'A short description of the project and your role' },
        { k: 'stack', label: 'Technologies (comma separated)', value: (p.stack || []).join(', '), ph: 'HTML, CSS, JS, MySQL' },
        { k: 'link', label: 'Link (live site or GitHub)', value: p.link, ph: 'https://github.com/you/project' },
        { k: 'img', label: 'Screenshot', type: 'image', value: p.img }
      ],
      onSubmit: function (v) {
        var link = v.link ? safeUrl(v.link) : '';
        if (v.link && !link) throw new Error('Enter a valid web address, like https://github.com/you/project.');
        var o = { title: v.title, desc: v.desc, stack: list(v.stack), link: link, img: v.img };
        if (i >= 0) D.projects[i] = o; else D.projects.unshift(o);
        commit();
      }
    });
  }
  function contactForm() {
    var c = D.contact;
    modal({
      title: 'Edit contact and location',
      fields: [{ k: 'email', label: 'Email', value: c.email }, { k: 'phone', label: 'Mobile', value: c.phone }, { k: 'location', label: 'Location', value: c.location, ph: 'City, State, Country' }],
      onSubmit: function (v) { D.contact = v; commit(); }
    });
  }
  function profileForm() {
    var p = D.profile;
    modal({
      title: 'Edit photo and about', maxDim: 1200,
      fields: [
        { k: 'photo', label: 'Your photo', type: 'image', value: p.photo },
        { k: 'name', label: 'Name', value: p.name, required: 1 },
        { k: 'role', label: 'Line under your name', value: p.role },
        { k: 'short', label: 'Role (code card and nav)', value: p.short, half: 1 },
        { k: 'college', label: 'College (code card)', value: p.college, half: 1 },
        { k: 'about', label: 'About me (blank line starts a new paragraph)', type: 'textarea', rows: 8, value: p.about }
      ],
      onSubmit: function (v) { D.profile = v; commit(); }
    });
  }
  function confirmBox(msg, yes, fn) { modal({ title: 'Are you sure?', note: msg, fields: [], ok: yes, onSubmit: function () { fn(); } }); }

  /* ---------------- secret access: setup, login, connect ---------------- */
  function enterEdit() { closeModal(); D = clone(S); editing = true; dirty = false; pending = {}; render(); }
  function exitEdit() { editing = false; D = null; dirty = false; pending = {}; render(); }

  async function fetchAuth() {
    try { var r = await fetch('auth.json', { cache: 'no-cache' }); if (!r.ok) return {}; return await r.json(); } catch (e) { return {}; }
  }
  async function openAccess() {
    if (editing || modalEl) return;
    var a = await fetchAuth();
    if (a && a.hash && a.salt && a.user) loginForm(a); else setupForm();
  }
  function connectFields(s) {
    var guess = s ? s.owner + '/' + s.repo : defaultRepo();
    return [
      { k: 'repo', label: 'GitHub repository', value: guess, required: 1, half: 1, ph: 'owner/name' },
      { k: 'branch', label: 'Branch', value: s ? s.branch : 'main', required: 1, half: 1 },
      { k: 'token', label: 'GitHub token (fine-grained, Contents: read and write)', pw: 1, required: 1 }
    ];
  }
  async function buildSession(v, pin) {
    var r = parseRepo(v.repo), s = { pin: pin, token: v.token, owner: r.owner, repo: r.repo, branch: v.branch || 'main' };
    await verifyRepo(s);
    return s;
  }
  function setupForm() {
    modal({
      title: 'Set up your editor',
      note: 'First time only. Choose a username and a 5-digit password, then connect your GitHub repository so changes can be published.',
      fields: [
        { k: 'user', label: 'Username', required: 1, half: 1 },
        { k: 'pin', label: '5-digit password', pw: 1, num: 1, required: 1, half: 1 },
        { k: 'pin2', label: 'Repeat password', pw: 1, num: 1, required: 1 }
      ].concat(connectFields(null)),
      ok: 'Create and sign in',
      onSubmit: async function (v) {
        needCrypto();
        if (!/^[A-Za-z0-9._-]{2,30}$/.test(v.user)) throw new Error('The username can use letters, digits, dot, dash and underscore (2 to 30 characters).');
        if (!/^\d{5}$/.test(v.pin)) throw new Error('The password must be exactly 5 digits.');
        if (v.pin !== v.pin2) throw new Error('The two passwords do not match.');
        var s;
        try { s = await buildSession(v, v.pin); } catch (e) { throw new Error(e.status ? ghMsg(e) : e.message); }
        var salt = b64(rand(16));
        var auth = { v: 1, user: v.user.toLowerCase(), salt: salt, hash: await loginHash(v.user, v.pin, salt) };
        try { await ghPut(s, 'auth.json', utf8b64(JSON.stringify(auth, null, 2) + '\n'), 'Set up portfolio editor login'); } catch (e) { throw new Error(ghMsg(e)); }
        await storeConn(s); session = s; clearFail(); enterEdit();
      }
    });
  }
  function loginForm(auth) {
    var wait = lockLeft();
    modal({
      title: 'Editor login',
      note: wait ? 'Too many attempts. Try again in ' + wait + ' seconds.' : 'Enter your username and 5-digit password.',
      fields: [
        { k: 'user', label: 'Username', required: 1 },
        { k: 'pin', label: 'Password (5 digits)', pw: 1, num: 1, required: 1 }
      ],
      ok: 'Log in',
      onSubmit: async function (v) {
        var left = lockLeft(); if (left) throw new Error('Too many attempts. Try again in ' + left + ' seconds.');
        var h = await loginHash(v.user, v.pin, auth.salt);
        if (v.user.toLowerCase() !== auth.user || h !== auth.hash) { noteFail(); throw new Error('Wrong username or password.'); }
        clearFail();
        session = await loadConn(v.pin);
        if (session) { enterEdit(); return; }
        session = { pin: v.pin, token: '', owner: '', repo: '', branch: 'main' };
        enterEdit(); setTimeout(connectForm, 50);
      }
    });
  }
  function connectForm() {
    if (!session) return;
    modal({
      title: 'Connect GitHub', note: 'The token is stored only in this browser, encrypted with your password. Without it you can still edit and download content.json.',
      fields: connectFields(session.owner ? session : null), ok: 'Connect',
      onSubmit: async function (v) {
        var s; try { s = await buildSession(v, session.pin); } catch (e) { throw new Error(e.status ? ghMsg(e) : e.message); }
        await storeConn(s); session = s; render(); setStatus('<b>GitHub connected.</b> You can publish your changes now.');
      }
    });
  }

  /* ---------------- save ---------------- */
  function downloadFile(name, text) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }
  async function save() {
    var btn = document.getElementById('saveBtn');
    if (busy) { setStatus('Please wait for the uploads to finish.'); return; }
    var json = JSON.stringify(D, null, 2) + '\n';
    if (!canPublish()) { downloadFile('content.json', json); setStatus('Downloaded <b>content.json</b>. Replace that file in your GitHub repository to publish.'); return; }
    btn.disabled = true;
    try {
      var paths = Object.keys(pending).filter(function (p) { return json.indexOf(p) > -1; });
      for (var i = 0; i < paths.length; i++) { setStatus('Uploading file ' + (i + 1) + ' of ' + paths.length + '…'); await ghPut(session, paths[i], pending[paths[i]], 'Add ' + paths[i]); }
      setStatus('Publishing your changes…');
      await ghPut(session, 'content.json', utf8b64(json), 'Update portfolio content');
      pending = {}; S = clone(D); dirty = false;
      setStatus('<b>Published.</b> GitHub Pages takes about a minute to update the live site.');
    } catch (e) { setStatus(esc(ghMsg(e))); }
    btn.disabled = false;
  }

  /* ---------------- events ---------------- */
  var taps = [];
  app.addEventListener('click', function (e) {
    if (e.target.closest('[data-secret]')) {
      var now = Date.now(); taps = taps.filter(function (t) { return now - t < 4000; }); taps.push(now);
      if (taps.length >= 5) { taps = []; openAccess(); }
      return;
    }
    var a = e.target.closest('a[data-nav]');
    if (a && menuOpen) { menuOpen = false; var mn = document.getElementById('menu'); if (mn) mn.classList.remove('open'); var mb = app.querySelector('.menu-btn'); if (mb) mb.setAttribute('aria-expanded', 'false'); }
    var t = e.target.closest('[data-act]'); if (!t) return;
    var act = t.getAttribute('data-act'), i = parseInt(t.getAttribute('data-i'), 10), g = parseInt(t.getAttribute('data-g'), 10), c = parseInt(t.getAttribute('data-c'), 10), pj = parseInt(t.getAttribute('data-p'), 10);
    switch (act) {
      case 'theme': toggleTheme(); break;
      case 'menu': menuOpen = !menuOpen; document.getElementById('menu').classList.toggle('open', menuOpen); t.setAttribute('aria-expanded', String(menuOpen)); break;
      case 'copy': {
        var val = t.getAttribute('data-copy'), target = document.getElementById(t.getAttribute('data-target')), label = t.getAttribute('data-label') || t.textContent;
        t.setAttribute('data-label', label);
        Promise.resolve().then(function () { return navigator.clipboard.writeText(val); }).then(function () { t.textContent = 'Copied'; })
          .catch(function () { if (target) { var r = document.createRange(); r.selectNodeContents(target); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); } t.textContent = 'Selected'; })
          .then(function () { setTimeout(function () { t.textContent = label; }, 1600); });
        break;
      }
      case 'lightbox': openLight(i, pj); break;
      case 'admin': openAccess(); break;
      case 'cert-view': { var cc = cur().certs[i]; if (cc && okSrc(cc.file)) { lightSet = [{ src: cc.file, cap: cc.title }]; openLight(undefined, 0); } break; }
      case 'cancel': if (dirty) confirmBox('Your unsaved changes will be discarded.', 'Discard changes', exitEdit); else exitEdit(); break;
      case 'connect': connectForm(); break;
      case 'save': save(); break;
      case 'edit-profile': profileForm(); break;
      case 'add-edu': eduForm(-1); break;
      case 'edit-edu': eduForm(i); break;
      case 'rm-edu': D.edu.splice(i, 1); commit(); break;
      case 'add-pub': pubForm(-1); break;
      case 'edit-pub': pubForm(i); break;
      case 'rm-pub': D.publications.splice(i, 1); commit(); break;
      case 'add-group': groupForm(-1); break;
      case 'edit-group': groupForm(g); break;
      case 'rm-group': D.skills.splice(g, 1); commit(); break;
      case 'add-chip': chipForm(g); break;
      case 'rm-chip': D.skills[g].chips.splice(c, 1); commit(); break;
      case 'add-cert': certForm(-1); break;
      case 'edit-cert': certForm(i); break;
      case 'rm-cert': D.certs.splice(i, 1); commit(); break;
      case 'add-beyond': beyondForm(-1); break;
      case 'edit-beyond': beyondForm(i); break;
      case 'rm-beyond': D.beyond.splice(i, 1); commit(); break;
      case 'add-photos': photoTarget = i; photoIn.click(); break;
      case 'cap-photo': captionForm(i, pj); break;
      case 'rm-photo': D.beyond[i].photos.splice(pj, 1); commit(); break;
      case 'add-lang': langForm(); break;
      case 'rm-lang': D.langs.splice(i, 1); commit(); break;
      case 'add-project': projectForm(-1); break;
      case 'edit-project': projectForm(i); break;
      case 'rm-project': D.projects.splice(i, 1); commit(); break;
      case 'edit-contact': contactForm(); break;
    }
  });
  photoIn.addEventListener('change', async function () {
    var files = Array.prototype.slice.call(photoIn.files || []); photoIn.value = '';
    var item = D && D.beyond[photoTarget];
    if (!files.length || !editing || !item) return;
    busy++; var okN = 0, bad = '';
    for (var i = 0; i < files.length; i++) {
      setStatus('Adding photo ' + (i + 1) + ' of ' + files.length + '…');
      try { var src = await addImage(files[i], 1600); item.photos.push({ src: src, cap: '' }); okN++; } catch (e) { bad = e.message; }
    }
    busy--;
    if (okN) { dirty = true; render(); }
    setStatus(bad ? esc(bad) : '<b>' + okN + ' photo' + (okN > 1 ? 's' : '') + ' added.</b> Publish when you are ready.');
  });

  /* ---------------- start ---------------- */
  fetch('content.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('missing'); return r.json(); })
    .then(function (j) { S = normalize(j); render(); if (location.hash === '#admin') openAccess(); })
    .catch(function () { app.innerHTML = '<div class="fail"><h2>Content could not load</h2><p>Open this site through its web address (GitHub Pages or a local web server) so content.json can be read.</p></div>'; });
})();

window.addEventListener('hashchange', function () { if (location.hash === '#admin' && S) openAccess(); });
