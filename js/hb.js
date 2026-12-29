/* © EuDDDDD @shuk3.3 — Riverbell Academy Handbook · main script */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var D = window.HB_DATA;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobile = function () { return innerWidth <= 760; };

  /* ---------- state ---------- */
  var L, S = { name: '', dept: -1, car: {}, mate: 0, region: 0 }, cur = 0, flipping = false, phase = 'env';
  try { L = localStorage.getItem('hb_lang'); } catch (e) {}
  if (!/^(zh|en)$/.test(L || '')) L = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
  var qp = /[?&]lang=(zh|en)/.exec(location.search); if (qp) L = qp[1];
  var t = function (p) { return p ? p[L === 'zh' ? 0 : 1] : ''; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var LK = D.links;

  /* ---------- assets ---------- */
  EUPK.pack('h0'); EUPK.pack('hf'); EUPK.pack('h1');
  EUPK.apply(document);
  EUPK.get('font').then(function (u) {
    var f = new FontFace('HuiwenHB', 'url(' + u + ')');
    return f.load().then(function () { document.fonts.add(f); });
  }).catch(function () {});

  /* ---------- small builders ---------- */
  var RULE = '<div class="rule"></div>';
  function H(title, sub, ic) {
    return '<h2>' + (ic ? '<img class="ic" data-eu="' + ic + '" alt="">' : '') + '<span>' + t(title) + (sub && L === 'zh' ? '<small>' + sub + '</small>' : '') + '</span></h2>';
  }
  function P(p, cls) { return '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + t(p) + '</p>'; }
  function rows(list) { return '<dl class="tbl">' + list.map(function (r) { return '<div><dt>' + (L === 'zh' ? r[0] : r[1]) + '</dt><dd>' + (L === 'zh' ? r[2] : r[3]) + '</dd></div>'; }).join('') + '</dl>'; }
  var ANC = '<svg class="anc" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><path d="M12 6.5V21M8 10h8M4 13c0 4.5 4 8 8 8s8-3.5 8-8M4 13l-1.5 2M4 13l2.2 1.2M20 13l1.5 2M20 13l-2.2 1.2"/></svg>';
  var BUB = '<svg class="bub" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17.5H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5z"/><path class="dots" d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"/></svg>';
  var DL = '<svg class="chev dl" viewBox="0 0 14 16" aria-hidden="true"><path d="M7 2v9M3 7.5 7 11.5 11 7.5M2.5 14.5h9"/></svg>';
  var CHV = '<svg class="chev" viewBox="0 0 10 16" aria-hidden="true"><path d="M3 2.5 8.5 8 3 13.5"/></svg>';
  var PLAYI = '<svg class="pli" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13L18.5 12z"/></svg>';
  var CHVL = '<svg class="chev" viewBox="0 0 10 16" aria-hidden="true"><path d="M7 2.5 1.5 8 7 13.5"/></svg>';
  function link(url, label, cls) { return '<a class="' + (cls || 'btn') + '" href="' + url + '" target="_blank" rel="noopener">' + label + '</a>'; }
  /* carousel: slides are html strings */
  function car(id, slides, cls) {
    return '<div class="car ' + (cls || '') + '" data-car="' + id + '"><div class="car-view"><div class="car-trk">' +
      slides.map(function (s) { return '<div class="car-sl">' + s + '</div>'; }).join('') + '</div>' +
      '<button class="car-ar p" aria-label="' + t(D.ui.prev) + '">' + CHVL + '</button><button class="car-ar n" aria-label="' + t(D.ui.next) + '">' + CHV + '</button></div>' +
      '<div class="car-dots">' + slides.map(function (_, i) { return '<i data-i="' + i + '"></i>'; }).join('') + '</div></div>';
  }

  /* ---------- chapters ---------- */
  var W = D.welcome, ID = D.idcard, CO = D.courses, RO = D.roster, CI = D.city, CH = D.chat, MO = D.more;
  var CHAPTERS = [
    { id: 'welcome', tab: ['入學通知', 'Welcome'], color: '#7a2f26',
      L: function () { return H(['入學通知', 'Letter of Admission'], 'Letter of Admission', 'ic_letter') + RULE + '<button type="button" class="pvcover' + (PV.ready() ? '' : ' soon') + '" data-act="pv"' + (PV.ready() ? '' : ' disabled') + ' aria-label="' + t(W.pv) + '"><img class="big strip" data-eu="wl_pv" alt=""><span class="pvplay" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8.5 5.8v12.4L18.6 12z"/></svg></span><span class="pvcap"><b>' + t(W.pv) + '</b><small>' + t(PV.ready() ? W.pvSub : W.pvSoon) + '</small></span></button><div class="poem">' + W.poem.map(function (p) { return '<p>' + t(p) + '</p>'; }).join('') + '</div>'; },
      R: function () {
        return H(['致 河鐘學院新生', 'To Our New Student'], 'To Our New Student', 'ic_pen') + RULE + W.letter.map(function (p) { return P(p); }).join('') + '<div class="sig">' + t(W.sign) + '</div>' +
          '<div class="callout"><img data-eu="emblem" alt=""><div><p>' + t(W.more) + '</p>' + link(LK.site, t(W.moreBtn) + ' ' + CHV) + '</div></div>';
      } },
    { id: 'id', tab: ['學生證', 'Student ID'], color: '#2f4a5a',
      L: function () {
        var lb = ID.labels;
        return H(['學生證', 'Student Card'], 'Student Card', 'ic_id') + RULE + P(ID.intro) +
          '<div class="idform"><label class="lbl">' + t(lb.name) + '</label><input data-act="name" maxlength="24" placeholder="' + esc(t(lb.namePh)) + '" value="' + esc(S.name) + '">' +
          '<label class="lbl">' + t(lb.dept) + '</label><div class="chips">' + ID.depts.map(function (d, i) { return '<button class="' + (i === S.dept ? 'on' : '') + '" data-act="dept" data-v="' + i + '">' + t(d) + '</button>'; }).join('') + '</div></div>' +
          idCard() +
          '<a class="persona" href="' + LK.persona + '" target="_blank" rel="noopener"><span class="pi"><img data-eu="crest_medal" alt=""></span><span class="pt"><b>' + t(ID.persona) + '</b><small>' + t(ID.personaSub) + '</small></span><i>' + CHV + '</i></a>';
      },
      R: function () {
        var head = '<div class="wk-h corner"></div>' + ID.days.map(function (d) { return '<div class="wk-h">' + t(d) + '</div>'; }).join('');
        var body = ID.rows.map(function (r) {
          return '<div class="wk-t"><b>' + r[0] + '</b>' + (r[1] ? '<span>' + r[1] + '</span>' : '') + '</div>' +
            r[2].map(function (c) { return '<div class="wk-c ' + c[0] + '" style="grid-column:span ' + c[3] + '">' + (L === 'zh' ? c[1] : c[2]) + '</div>'; }).join('');
        }).join('');
        return H(ID.weekTitle, 'Weekly Schedule', 'ic_watch') + RULE + '<div class="week">' + head + body + '</div>';
      } },
    { id: 'calendar', tab: ['行事曆', 'Calendar'], color: '#5a4a23',
      L: function () {
        var av = function (m) { return m ? '<div class="mem">' + m.map(function (id) { var p = RO.people.filter(function (x) { return x.id === id; })[0]; return '<span><img data-eu="rel_' + id + '" alt="">' + t(p.n) + '</span>'; }).join('') + '</div>' : ''; };
        var cards = CO.groups.map(function (g, k) {
          return '<div class="card c' + k + '"><div class="card-top"><span class="card-k">' + t(CO.tabCourses) + '</span><h4>' + t(g.t) + '</h4>' + (L === 'zh' ? '<em>' + g.t[1] + '</em>' : '') + '<span class="card-at">' + ANC + t(g.at) + '</span></div>' +
            '<ol class="clist">' + g.items.map(function (x) { return '<li>' + t(x) + '</li>'; }).join('') + '</ol>' +
            (g.m ? '<div class="card-foot"><small>' + t(CO.whoLbl) + '</small>' + av(g.m) + '</div>' : '') + '</div>';
        }).concat(CO.clubs.map(function (c) {
          return '<div class="card club"><div class="card-top"><span class="card-k">' + t(CO.tabClubs) + '</span><h4>' + t(c.t) + '</h4>' + (L === 'zh' ? '<em>' + c.t[1] + '</em>' : '') + (c.at ? '<span class="card-at">' + ANC + t(c.at) + '</span>' : '') + '</div>' +
            '<div class="cbody"><p class="cdesc">' + t(c.d) + '</p>' + (c.m ? av(c.m) : '') + (c.tip ? '<p class="ctip">' + t(c.tip) + '</p>' : '') + '</div></div>';
        }));
        var i = S.car.cards || 0, ng = CO.groups.length;
        return H(['課程與社團', 'Courses & Clubs'], 'Courses & Clubs', 'ic_bag') + RULE + P(CO.intro, 'small') +
          '<div class="seg" data-seg="cards" data-split="' + ng + '"><button class="' + (i < ng ? 'on' : '') + '" data-act="goto" data-car="cards" data-v="0">' + t(CO.tabCourses) + '</button><button class="' + (i >= ng ? 'on' : '') + '" data-act="goto" data-car="cards" data-v="' + ng + '">' + t(CO.tabClubs) + '</button></div>' +
          car('cards', cards, 'cards');
      },
      R: function () {
        var i = S.car.cal || 0;
        return H(CO.calTitle, 'Academic Calendar', 'ic_calendar') + RULE +
          car('cal', CO.months.map(function (m) {
            return '<div class="mfig"><img data-eu="' + m[3] + '" alt=""><div class="mtag">' + t(m[1]) + '</div><div class="mcap"><p>' + t(m[2]) + '</p>' +
              (m[4] ? '<div class="fest"><b>' + t(m[4]) + '</b><p>' + t(m[5]) + '</p></div>' : '') + '</div></div>';
          }), 'cal') +
          '<div class="tl" data-sync="cal">' + CO.months.map(function (m, k) { return '<button class="' + (k === i ? 'on' : '') + '" data-act="goto" data-car="cal" data-v="' + k + '"><i></i><span>' + t(m[0]) + '</span></button>'; }).join('') + '</div>';
      } },
    { id: 'roster', tab: ['同學名冊', 'Roster'], color: '#6b3d52',
      L: function () {
        return H(['同學名冊', 'Class Roster'], 'Class Roster', 'ic_roster') + RULE +
          '<div class="rwrap"><div class="names" data-sync="roster">' + RO.people.map(function (p, k) { return '<button class="' + (k === (S.car.roster || 0) ? 'on' : '') + '" data-act="goto" data-car="roster" data-v="' + k + '">' + t(p.n) + '</button>'; }).join('') + '</div>' +
          car('roster', RO.people.map(function (p) { return '<img class="por" data-eu="' + p.img + '" alt="">'; }), 'roster') + '</div>';
      },
      R: function () {
        var p = RO.people[S.car.roster || 0];
        var rel = '<a class="rel" href="' + LK.site + '/#relationships" target="_blank" rel="noopener" >' + t(RO.relSub) + ' ' + CHV + '</a>';
        var relM = '<div class="rel-m">' + rel + '</div>'; // phone: the button sits under the table
        var top = '<div class="who"><div class="whead"><h2><span>' + t(p.full) + (L === 'zh' && p.full[1] !== p.full[0] ? '<small>' + p.full[1] + '</small>' : '') + '</span></h2>' + rel + '</div>' + (p.folk ? '<div class="role">' + t(p.role) + '</div>' : '') + '</div>';
        if (p.folk) {
          return top + RULE + '<div class="folk">' + p.folk.map(function (f) {
            return '<div class="fk"><i data-eu-bg="' + f.img + '"></i><b>' + t(f.n) + '</b><span>' + t(f.role) + '</span>' + rows(f.t) + '</div>';
          }).join('') + '</div>' + relM;
        }
        return top + RULE + rows(p.t) + relM;
      } },
    { id: 'city', tab: ['城市導覽', 'City Guide'], color: '#2f5a4f', center: true,
      L: function () {
        return H(['維倫導覽', 'A Guide to Verlen'], 'A Guide to Verlen', 'ic_map') + RULE + P(CI.intro) +
          '<div class="regions">' + CI.regions.map(function (r, k) {
            return '<button class="reg' + (k === S.region ? ' on' : '') + '" data-act="region" data-v="' + k + '"><i data-eu-bg="' + r.s[0][0] + '"></i><b>' + t(r.n) + '</b></button>';
          }).join('') + '</div>';
      },
      R: function () {
        var r = CI.regions[S.region];
        return '<h2><span>' + t(r.full) + (L === 'zh' ? '<small>' + r.full[1] + '</small>' : '') + '</span></h2>' + RULE + P(r.d, 'small') +
          car('city-' + r.id, r.s.map(function (s) { return '<div class="cfig"><img class="big" data-eu="' + s[0] + '" alt=""><div class="cap"><b>' + t(s[1]) + (L === 'zh' ? '<small>' + s[1][1] + '</small>' : '') + '</b><p>' + t(s[2]) + '</p></div></div>'; }), 'city');
      } },
    { id: 'chat', tab: ['聊天指南', 'Chat Guide'], color: '#3d3d5a',
      L: function () {
        var body = CH.op[L === 'zh' ? 0 : 1];
        return '<div class="hrow">' + H(CH.opTitle, '', 'ic_chat') + '<div class="hbtns"><button class="mini" data-act="opskip">' + t(CH.skip) + '</button></div></div>' + RULE +
          '<div class="op" id="op">' + body.map(function (b) {
            return b[0] === 's' ? '<p class="ln s"><b>' + b[1] + '</b>' + b[2] + '</p>' : '<p class="ln">' + b[1] + '</p>';
          }).join('') + '</div><button class="replay" data-act="replay">↻ ' + t(D.ui.replay) + '</button>';
      },
      R: function () {
        return '<div class="hrow cmdrow">' + H(CH.cmdTitle, 'Commands', 'ic_bell') + link(LK.chat, BUB + t(CH.go) + ' ' + CHV, 'gbtn chatgo') + '</div>' + RULE + '<div class="cmds">' + CH.cmds.map(function (c, k) {
          return '<div class="cmd k' + k + '"><span class="cmd-ic"><img data-eu="em_' + k + '" alt="' + c[0] + '"></span><div class="cmd-b"><div class="cmd-h"><b>' + t(c[2]) + '</b><span class="codes">' + c[1].map(function (x) { return '<code>' + x + '</code>'; }).join('') + '</span></div><p>' + t(c[3]) + '</p>' +
            (c[4] ? c[4].map(function (x) { return '<em>' + t(x) + '</em>'; }).join('') : '') + '</div></div>';
        }).join('') + '</div>';
      } },
    { id: 'more', tab: ['周邊網站', 'More'], color: '#4f3b2a', fill: true,
      L: function () { return H(MO.leftTitle, 'More of Verlen', 'ic_compass') + RULE + xcards(MO.here); },
      R: function () { return H(MO.rightTitle, 'Related Sites', 'ic_scope') + RULE + xcards(MO.sites); } }
  ];

  /* link cards: a button whose link is still empty shows as "coming soon" */
  function xbtn(b) {
    var ic = b.ic === 'dl' ? DL : b.ic === 'play' ? PLAYI : CHV;
    if (b.act) return PV.ready(b.act) ? '<button type="button" class="gbtn" data-act="' + b.act + '">' + t(b.t) + ' ' + ic + '</button>' : '';
    return LK[b.url] ? link(LK[b.url], t(b.t) + ' ' + ic, 'gbtn') : '<span class="gbtn soon">' + t(MO.soon) + '</span>';
  }
  function xcards(list) {
    return '<div class="xs">' + list.map(function (s) {
      return '<div class="xc">' + thumb(s.img) + '<div class="xt"><b>' + t(s.t) + '</b><p>' + t(s.d) + '</p><div class="xb">' + s.b.map(xbtn).join('') + '</div></div></div>';
    }).join('') + '</div>';
  }
  function thumb(id) { return '<div class="thumb"><i data-eu-bg="' + id + '"></i><img data-eu="' + id + '" alt=""></div>'; }
  function idCard() {
    var lb = ID.labels;
    var ink = '<svg class="ink" viewBox="0 0 100 22" preserveAspectRatio="none"><path d="M2 2.5 8 2 14 3.5 20 1.7 26 3.1 32 2.6 38 1.7 44 3 50 1.6 56 2.8 62 1.7 68 1.8 74 2.8 80 4 86 1.9 92 2.2 98 3.4 98 20.3 92 19.2 86 18.7 80 20.4 74 17.6 68 20.1 62 18.4 56 17.9 50 17.9 44 18.4 38 19.9 32 18 26 19.2 20 19.4 14 18.6 8 19.1 2 17.7Z" fill="#3b2516" opacity=".85"/></svg>';
    return '<div class="idcard" data-eu-bg="idcard">' +
      '<div class="fl" style="top:29.5%"><b>' + t(lb.name) + '</b><span class="hb-idn"></span></div>' +
      '<div class="fl" style="top:42%"><b>' + t(lb.year) + '</b>' + t(lb.yearV) + '</div>' +
      '<div class="fl" style="top:54.2%"><b>' + t(lb.dept) + '</b><span class="hb-idd"></span></div>' +
      '<div class="fl" style="top:66.5%"><b>' + t(lb.no) + '</b>' + ink + '</div></div>';
  }
  function fillId() {
    $$('.hb-idn').forEach(function (e) { e.textContent = S.name || '——'; });
    $$('.hb-idd').forEach(function (e) { e.textContent = S.dept < 0 ? '——' : t(ID.depts[S.dept]); });
  }

  /* ---------- carousels: arrows, dots, drag / swipe ---------- */
  function initCars(root) {
    $$('.car', root).forEach(function (c) {
      if (c.__ok) return; c.__ok = true;
      var id = c.dataset.car, trk = $('.car-trk', c), n = trk.children.length, view = $('.car-view', c);
      function set(i, quiet) {
        i = (i + n) % n; S.car[id] = i;
        trk.style.transform = 'translateX(' + (-100 * i) + '%)';
        $$('.car-dots i', c).forEach(function (d, k) { d.classList.toggle('on', k === i); });
        $$('[data-sync="' + id + '"] button').forEach(function (b, k) { b.classList.toggle('on', k === i); });
        $$('[data-seg="' + id + '"]').forEach(function (g) { var sp = +g.dataset.split; g.children[0].classList.toggle('on', i < sp); g.children[1].classList.toggle('on', i >= sp); });
        if (!quiet && onCar[id]) onCar[id](i);
      }
      c.__set = set;
      trk.style.transition = 'none'; set(S.car[id] || 0, true);
      requestAnimationFrame(function () { trk.style.transition = ''; });
      $('.car-ar.p', c).onclick = function () { set((S.car[id] || 0) - 1); };
      $('.car-ar.n', c).onclick = function () { set((S.car[id] || 0) + 1); };
      $$('.car-dots i', c).forEach(function (d) { d.onclick = function () { set(+d.dataset.i); }; });
      var x0 = null, dx = 0, w = 1;
      view.addEventListener('pointerdown', function (e) {
        if (e.target.closest('.car-ar')) return;
        x0 = e.clientX; dx = 0; w = view.clientWidth; trk.style.transition = 'none'; view.setPointerCapture(e.pointerId); view.classList.add('drag');
      });
      view.addEventListener('pointermove', function (e) {
        if (x0 === null) return; dx = e.clientX - x0;
        trk.style.transform = 'translateX(calc(' + (-100 * (S.car[id] || 0)) + '% + ' + dx + 'px))';
      });
      function end() {
        if (x0 === null) return; x0 = null; trk.style.transition = ''; view.classList.remove('drag');
        if (Math.abs(dx) > w * 0.15) set((S.car[id] || 0) + (dx < 0 ? 1 : -1)); else set(S.car[id] || 0, true);
      }
      view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end);
    });
  }
  var onCar = {
    roster: function () { renderSide('r'); }
  };

  /* ---------- opening-1 line-by-line playback ---------- */
  var opTimer = null;
  function playOp() {
    clearTimeout(opTimer);
    var box = $('.side-l #op') || $('#op'); if (!box) return;
    var lines = $$('.ln', box), i = 0, sc = box.closest('.in');
    lines.forEach(function (l) { l.classList.remove('show'); });
    if (RM) { lines.forEach(function (l) { l.classList.add('show'); }); return; }
    (function step() {
      if (i >= lines.length || !document.body.contains(box)) return;
      var l = lines[i++]; l.classList.add('show');
      if (sc && !mobile()) {
        var lb = l.offsetTop + l.offsetHeight, view = sc.scrollTop + sc.clientHeight - 30;
        if (lb > view) sc.scrollTo({ top: lb - sc.clientHeight + 60, behavior: 'smooth' });
      }
      opTimer = setTimeout(step, Math.min(2600, 650 + l.textContent.length * (L === 'zh' ? 28 : 9)));
    })();
  }

  /* ---------- language ---------- */
  function setLang(l, rerender) {
    L = l; try { localStorage.setItem('hb_lang', l); } catch (e) {}
    document.documentElement.lang = l === 'zh' ? 'zh-Hant' : 'en';
    document.title = t(D.ui.title);
    $('#hintEnv').textContent = t(D.ui.tapEnv);
    $('#hintCover').textContent = t(D.ui.tapCover);
    $('#skip').innerHTML = t(D.ui.skip) + ' ' + CHV;
    $('#lang').textContent = t(D.ui.lang);
    if (window.__bgmUi) window.__bgmUi();
    $$('#pick button').forEach(function (b) { b.classList.toggle('on', b.dataset.l === l); });
    buildTabs();
    if (rerender && phase === 'book') go(cur, true);
  }
  function buildTabs() {
    var nav = $('#tabs'); nav.innerHTML = '';
    CHAPTERS.forEach(function (c, i) {
      var b = document.createElement('button');
      b.textContent = t(c.tab); b.style.background = c.color; b.dataset.i = i;
      if (i === cur) b.classList.add('on');
      nav.appendChild(b);
    });
  }

  /* ---------- scenes ---------- */
  function show(id) {
    ['opening', 'cover', 'book'].forEach(function (s) { $('#' + s).classList.toggle('off', s !== id); });
    phase = id === 'opening' ? 'env' : id;
    $('#lang').hidden = id === 'opening';
    document.body.classList.toggle('in-book', id === 'book');
    if (id !== 'opening') ['h2', 'h3', 'h7', 'h8'].forEach(function (p, k) { setTimeout(function () { EUPK.pack(p); }, 300 * k); });
  }

  /* ---------- 1 → 2: open the envelope ---------- */
  var anims = [], skipping = false, flyer = null;
  function A(el, kf, o) { var a = el.animate(kf, Object.assign({ fill: 'forwards', easing: 'ease-in-out' }, o)); anims.push(a); return a; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function openEnvelope() {
    var env = $('#env');
    if (env.classList.contains('busy')) return;
    env.classList.add('busy');
    EUPK.ready(['env', 'seal', 'cover', 'open_back', 'open_flap', 'open_front']).then(function () {
      if (RM) return toCover();
      $('#skip').hidden = false;
      A($('#pick'), [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
      A($('#hintEnv'), [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
      var r = env.getBoundingClientRect(), need = 20 + r.height * 0.74 - r.top;
      if (need > 0) A(env, [{ transform: 'none' }, { transform: 'translateY(' + need + 'px)' }], { duration: 900 });
      // the whole seal is peeled off: it lifts, then comes away in one piece
      A($('.env-seal'), [
        { transform: 'none', opacity: 1, filter: 'drop-shadow(0 0 0 rgba(0,0,0,0))', offset: 0 },
        { transform: 'translate(-2%,-5%) rotate(-4deg) scale(1.05)', opacity: 1, filter: 'drop-shadow(0 8px 8px rgba(0,0,0,.45))', offset: .3 },
        { transform: 'translate(55%,-95%) rotate(-28deg) scale(1.12)', opacity: 0, filter: 'drop-shadow(0 16px 14px rgba(0,0,0,.3))', offset: 1 }
      ], { duration: 720, easing: 'ease-in' });
      // the handbook stays hidden until the opened front is in place, so it never peeks under the lifting flap
      A($('.env-slot'), [{ opacity: 0 }, { opacity: 0, offset: .99 }, { opacity: 1 }], { duration: 620 });
      // closed flap lifts to edge-on, then the opened-envelope art takes over and its flap stands up
      A($('.op-back'), [{ opacity: 0 }, { opacity: 1 }], { duration: 120, delay: 480 });
      A($('.env-flap .leaf3'), [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(90deg)' }], { duration: 300, delay: 480, easing: 'ease-in' });
      A($('.op-front'), [{ opacity: 0 }, { opacity: 1 }], { duration: 140, delay: 440 }); // swap fronts while the flap still covers the opening
      A($('.op-flap'), [{ opacity: 0 }, { opacity: 1 }], { duration: 40, delay: 780 });
      A($('.env-front'), [{ opacity: 1 }, { opacity: 0 }], { duration: 140, delay: 480 });
      A($('.env-flap'), [{ opacity: 1 }, { opacity: 0 }], { duration: 10, delay: 780 });
      A($('.op-flap img'), [{ transform: 'rotateX(-90deg)' }, { transform: 'rotateX(0deg)' }], { duration: 340, delay: 780, easing: 'ease-out' });
      // handbook slides out
      A($('.env-slot img'), [{ top: '51%' }, { top: '-72%' }], { duration: 760, delay: 1080, easing: 'cubic-bezier(.45,0,.25,1)' });
      return wait(1800).then(function () { if (!skipping) flyToCover(); });
    });
  }
  function flyToCover() {
    var env = $('#env'), book = $('.env-slot img'), r = book.getBoundingClientRect();
    flyer = book.cloneNode(); flyer.className = 'flyer';
    Object.assign(flyer.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.appendChild(flyer); book.style.visibility = 'hidden';
    var ci = $('#coverImg'); ci.style.opacity = 0;
    $('#cover').style.transition = 'none'; $('#cover').classList.remove('off'); $('#hintCover').classList.add('wait');
    var tr = ci.getBoundingClientRect();
    var cs = getComputedStyle(env).transform; cs = cs === 'none' ? '' : cs;
    A(env, [{ transform: cs || 'none', opacity: 1 }, { transform: (cs + ' translateY(45%)').trim(), opacity: 0 }], { duration: 650, easing: 'ease-in' });
    var f = A(flyer, [
      { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' },
      { left: tr.left + 'px', top: tr.top + 'px', width: tr.width + 'px', height: tr.height + 'px' }
    ], { duration: 780, delay: 80, easing: 'cubic-bezier(.4,0,.2,1)' });
    f.finished.then(function () { if (!skipping) toCover(); }).catch(function () {});
  }
  function toCover() {
    anims.forEach(function (a) { try { a.cancel(); } catch (e) {} }); anims = [];
    if (flyer) { flyer.remove(); flyer = null; }
    $('#skip').hidden = true;
    $('#coverImg').style.opacity = ''; $('#hintCover').classList.remove('wait');
    show('cover');
    $('#cover').style.transition = '';
    $('#env').classList.remove('busy'); $('.env-slot img').style.visibility = '';
  }

  /* ---------- 2 → 3: open the handbook ---------- */
  function openBook(i) {
    var cw = $('#coverWrap');
    if ($('#cover').classList.contains('busy')) return;
    $('#cover').classList.add('busy');
    if (RM) { show('book'); go(i || 0, true); $('#cover').classList.remove('busy'); return; }
    cw.animate([{ transform: 'rotateY(0)', opacity: 1 }, { transform: 'rotateY(-105deg)', opacity: 0 }], { duration: 700, easing: 'ease-in', fill: 'forwards' });
    $('#hintCover').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
    setTimeout(function () {
      show('book'); go(i || 0, true);
      $('#spread').animate([{ transform: 'scale(.95)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, easing: 'ease-out' });
      setTimeout(function () {
        cw.getAnimations().forEach(function (a) { a.cancel(); });
        $('#hintCover').getAnimations().forEach(function (a) { a.cancel(); });
        $('#cover').classList.remove('busy');
      }, 700);
    }, 380);
  }

  /* ---------- 3: chapters & page turning ---------- */
  function sides(i) {
    var c = CHAPTERS[i], k = ' ch-' + c.id, l = '<div class="side-l' + k + '">' + c.L() + '</div>', r = '<div class="side-r' + k + '">' + c.R() + '</div>';
    return mobile() ? { l: '', r: l + RULE + r } : { l: l, r: r };
  }
  function fillPage(el, html, no) {
    $('.in', el).innerHTML = html; $('.in', el).scrollTop = 0;
    $('.no', el).textContent = no;
    EUPK.apply(el); initCars(el); fillId();
  }
  function renderSide(which) {
    var box = $('#spread > .page .side-' + which); if (!box) return;
    var c = CHAPTERS[cur];
    box.innerHTML = which === 'l' ? c.L() : c.R();
    EUPK.apply(box); initCars(box); fillId();
    if (!RM) box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' });
  }
  function after() { if (CHAPTERS[cur].id === 'chat') playOp(); }
  function go(i, still) {
    if (i < 0 || i >= CHAPTERS.length || flipping) return;
    clearTimeout(opTimer);
    var old = cur; cur = i;
    $$('#tabs button').forEach(function (b, k) { b.classList.toggle('on', k === i); if (k === i && mobile()) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: still ? 'auto' : 'smooth' }); });
    try { history.replaceState(null, '', '#' + CHAPTERS[i].id); } catch (e) {}
    var p = sides(i), pl = $('#pl'), pr = $('#pr');
    if (still || RM || i === old || phase !== 'book') { fillPage(pl, p.l, i * 2 + 1); fillPage(pr, p.r, mobile() ? i + 1 : i * 2 + 2); after(); return; }
    if (mobile()) {
      fillPage(pr, p.r, i + 1);
      $('.in', pr).animate([{ opacity: 0, transform: 'translateX(' + (i > old ? 24 : -24) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' });
      after(); return;
    }
    flipping = true;
    var fwd = i > old, leaf = document.createElement('div');
    leaf.className = 'leaf ' + (fwd ? 'fwd' : 'bwd');
    var src = fwd ? pr : pl, dstOld = fwd ? pl : pr;
    /* the turning leaf is built from fresh pages: the front carries the very page being turned (moved, not copied,
       so its pictures stay drawn), the back the new page. Copies of pictures would lose their short-lived address
       and blink while they are shown again. */
    function shell(side) {
      var d = document.createElement('div');
      d.className = 'page ' + side;
      d.innerHTML = '<img class="wm" data-eu="crest_laurel" alt=""><div class="in"></div><div class="no"></div>';
      EUPK.apply(d); return d;
    }
    var front = shell(fwd ? 'r' : 'l');
    var back = shell(fwd ? 'l' : 'r'); back.classList.add('flip');
    $('.in', back).innerHTML = fwd ? p.l : p.r; $('.no', back).textContent = fwd ? i * 2 + 1 : i * 2 + 2; EUPK.apply(back);
    var shade = document.createElement('div'); shade.className = 'shade';
    front.appendChild(shade);
    leaf.appendChild(front); leaf.appendChild(back);
    var dur = 720;
    imgsReady([front, back], 400).then(function () {
      var cur_in = $('.in', src), keep = cur_in.scrollTop;
      front.replaceChild(cur_in, $('.in', front)); cur_in.scrollTop = keep;
      $('.no', front).textContent = $('.no', src).textContent;
      var fresh = document.createElement('div'); fresh.className = 'in';
      src.insertBefore(fresh, $('.no', src));
      $('#spread').appendChild(leaf);
      if (fwd) fillPage(pr, p.r, i * 2 + 2); else fillPage(pl, p.l, i * 2 + 1);
      /* the page under the leaf loads while hidden; turn once it is drawn (or after a short wait) */
      return imgsReady([src], 300);
    }).then(function () {
      shade.animate([{ opacity: 0 }, { opacity: .7 }], { duration: dur / 2, fill: 'forwards' });
      return leaf.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(' + (fwd ? -180 : 180) + 'deg)' }], { duration: dur, easing: 'cubic-bezier(.45,.05,.3,1)' }).finished;
    }).then(function () {
      /* the turned leaf's back already shows the finished page: move it in as is instead of drawing it again (no flash) */
      var dst = dstOld, inner = $('.in', back);
      back.classList.remove('flip');
      dst.replaceChild(inner, $('.in', dst)); inner.scrollTop = 0;
      $('.no', dst).textContent = fwd ? i * 2 + 1 : i * 2 + 2;
      initCars(dst); fillId();
      leaf.remove(); flipping = false; after();
    });
  }
  function imgsReady(roots, max) {
    var imgs = [];
    roots.forEach(function (r) { imgs = imgs.concat($$('img[data-eu]', r)); });
    var wait = Promise.all(imgs.map(function (im) {
      return new Promise(function (res) {
        (function check(n) {
          if (im.complete && im.naturalWidth && im.src) return (im.decode ? im.decode().catch(function () {}) : Promise.resolve()).then(res);
          if (n > 60) return res();
          setTimeout(function () { check(n + 1); }, 16);
        })(0);
      });
    }));
    return Promise.race([wait, new Promise(function (res) { setTimeout(res, max); })]);
  }
  function idxOf(id) { var k = -1; CHAPTERS.forEach(function (c, i) { if (c.id === id) k = i; }); return k; }

  /* ---------- background music ----------
     starts with the first tap (browsers block sound before that), fades in and loops;
     pauses while the tab or window is in the background and picks up again on return;
     a tap on the button turns it off and that choice is remembered. */
  var BGM = (function () {
    var btn = $('#bgm'), au = null, want = true, started = false, away = false, hold = false, fadeT = null, VOL = 0.35;
    try { want = localStorage.getItem('hb_bgm2') !== 'off'; } catch (e) {}
    function ui() {
      var on = !!(au && !au.paused && want && !away && !hold);
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', want ? 'true' : 'false');
      btn.title = t(want ? ['關閉音樂', 'Music off'] : ['播放音樂', 'Music on']);
    }
    function fade(to, ms, done) {
      clearInterval(fadeT);
      var from = au.volume, n = Math.max(1, Math.round(ms / 40)), k = 0;
      fadeT = setInterval(function () {
        k++; au.volume = Math.max(0, Math.min(1, from + (to - from) * k / n));
        if (k >= n) { clearInterval(fadeT); if (done) done(); }
      }, 40);
    }
    function play() {
      if (!au || !want || away || hold) return ui();
      if (!au.paused) return fade(VOL, 600, ui);
      au.volume = 0;
      var p = au.play();
      if (p && p.then) p.then(function () { fade(VOL, 1500); ui(); }).catch(function () { started = false; ui(); });
      else { fade(VOL, 1500); ui(); }
    }
    function stop(cb) {
      if (!au || au.paused) { ui(); if (cb) cb(); return; }
      fade(0, 500, function () { au.pause(); ui(); if (cb) cb(); });
    }
    function load() {
      if (au) return Promise.resolve();
      btn.classList.add('wait');
      return EUPK.get('bgm').then(function (u) {
        if (!au) { au = new Audio(u); au.loop = true; au.preload = 'auto'; au.addEventListener('play', ui); au.addEventListener('pause', ui); }
        btn.classList.remove('wait');
      });
    }
    /* any tap or key: keep trying until it really plays (phones only allow sound once the finger lifts,
       and the music file may still be downloading on the first tap) */
    function kick(e) {
      if (!want || hold || (au && !au.paused) || (e && e.target && btn.contains(e.target))) return;
      started = true; if (!document.hidden) away = false;
      if (au) play(); else load().then(play);
    }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      want = !(want && au && !au.paused); // silent -> on, playing -> off
      if (!document.hidden) away = false;
      try { localStorage.setItem('hb_bgm2', want ? 'on' : 'off'); } catch (er) {}
      if (want) { started = true; if (au) play(); else load().then(play); } else stop();
      ui();
    });
    ['pointerup', 'touchend', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, kick, { capture: true, passive: true }); });
    function setAway(v) { if (away === v) return; away = v; if (v) stop(); else if (started) play(); }
    document.addEventListener('visibilitychange', function () { setAway(document.hidden); });
    var touch = window.matchMedia && matchMedia('(pointer: coarse)').matches; // in-app browsers on phones may report no focus
    window.addEventListener('blur', function () { if (!touch) setAway(true); });
    window.addEventListener('focus', function () { setAway(document.hidden); });
    window.addEventListener('pagehide', function () { setAway(true); });
    setTimeout(load, 600); // fetch in the background after the first screen
    ui();
    window.__bgmUi = ui;
    /* the PV player: music steps aside while it is open, and comes back after (unless the visitor turned it off) */
    function setHold(v) {
      hold = v;
      if (v) stop();
      else { away = document.hidden; if (started) play(); else ui(); }
    }
    return { ui: ui, hold: setHold };
  })();

  /* ---------- PV player (Vimeo) ----------
     the link lives in D.links.pv; the player is only built when the button is pressed */
  var PV = (function () {
    var box = null, last = null;
    function src(kind) {
      if (kind === 'song') {
        var y = String(LK.song || '').match(/(?:youtu\.be\/|[?&]v=|\/embed\/)([\w-]{11})/);
        return y ? 'https://www.youtube-nocookie.com/embed/' + y[1] + '?autoplay=1&rel=0&playsinline=1' : '';
      }
      var m = String(LK.pv || '').match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?(?:.*[?&]h=([0-9a-f]+))?/i);
      if (!m) return '';
      var h = m[2] || m[3];
      return 'https://player.vimeo.com/video/' + m[1] + '?' + (h ? 'h=' + h + '&' : '') + 'autoplay=1&title=0&byline=0&portrait=0&dnt=1&color=c9a46a';
    }
    function open(kind) {
      var u = src(kind);
      if (!u || box) return;
      last = document.activeElement;
      box = document.createElement('div');
      box.className = 'pvbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
      box.innerHTML = '<div class="pvfr"><iframe src="' + u + '" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="' + (kind === 'song' ? 'Theme Song' : 'PV') + '"></iframe>' +
        '<button type="button" class="pvx" aria-label="' + t(W.pvClose) + '" title="' + t(W.pvClose) + '"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg></button></div>';
      box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.pvx')) close(); });
      document.body.appendChild(box);
      BGM.hold(true);
      requestAnimationFrame(function () { box.classList.add('on'); box.querySelector('.pvx').focus({ preventScroll: true }); });
    }
    function close() {
      if (!box) return;
      var b = box; box = null;
      b.classList.remove('on');
      setTimeout(function () { b.remove(); }, RM ? 0 : 300);
      try { window.focus(); } catch (e) {}
      if (last && last.focus) last.focus({ preventScroll: true });
      BGM.hold(false);
    }
    return { open: open, close: close, isOpen: function () { return !!box; }, ready: function (k) { return !!src(k || 'pv'); } };
  })();

  try { if (matchMedia('(hover: none)').matches) document.documentElement.classList.add('tch'); } catch (e) {}
  /* big screens: the book (and its cover) grow with the window, about 110% on a 1080p screen */
  /* Browser zoom from devicePixelRatio: screens run at 100/125/150/175/200…% scaling, and whatever is above that
     is the page zoom (Brave and some others report a fake outerWidth, so it can't be trusted) */
  function browserZoom() {
    var d = window.devicePixelRatio || 1, base = 1, S = [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 3, 3.5, 4];
    for (var i = 0; i < S.length; i++) if (S[i] <= d + 0.01) base = S[i];
    var z = d / base;
    if (d < 1) z = d;
    return Math.min(3, Math.max(0.5, Math.round(z * 20) / 20));
  }
  function fitZoom() {
    /* bz = the browser's own zoom (Ctrl +/-): the size is worked out as at 100%, so zooming in still makes it bigger,
       as long as it fits the window */
    var bz = browserZoom();
    var z0 = Math.min(innerHeight * bz * 0.84 / 700, innerWidth * bz * 0.82 / 1100, 1.3);
    var z = Math.min(z0, innerHeight * 0.95 / 700, innerWidth * 0.9 / 1100);
    document.documentElement.style.setProperty('--z', (innerWidth > 760 && z > 1.01) ? z.toFixed(3) : 1);
  }
  fitZoom(); window.addEventListener('resize', fitZoom);
  /* ---------- events ---------- */
  $('#env').addEventListener('click', openEnvelope);
  $('#env').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); } });
  $$('#pick button').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); setLang(b.dataset.l); }); });
  $('#skip').addEventListener('click', function () { skipping = true; toCover(); skipping = false; });
  $('#coverWrap').addEventListener('click', function () { openBook(0); });
  $('#lang').addEventListener('click', function () { setLang(L === 'zh' ? 'en' : 'zh', true); });
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) go(+b.dataset.i); });
  var spread = $('#spread');
  spread.addEventListener('input', function (e) {
    if (e.target.dataset.act === 'name') { S.name = e.target.value.trim(); fillId(); }
  });
  spread.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    var a = el.dataset.act;
    if (a === 'dept') {
      S.dept = +el.dataset.v;
      $$('[data-act=dept]').forEach(function (b) { b.classList.toggle('on', +b.dataset.v === S.dept); });
      fillId();
    } else if (a === 'goto') {
      var c = $('#spread > .page .car[data-car="' + el.dataset.car + '"]');
      if (c && c.__set) c.__set(+el.dataset.v);
    } else if (a === 'region') {
      S.region = +el.dataset.v;
      $$('[data-act=region]').forEach(function (b) { b.classList.toggle('on', +b.dataset.v === S.region); });
      renderSide('r');
    } else if (a === 'pv') PV.open('pv');
    else if (a === 'song') PV.open('song');
    else if (a === 'replay') playOp();
    else if (a === 'opskip') {
      clearTimeout(opTimer); $$('#op .ln').forEach(function (l) { l.classList.add('show'); });
      // phone: one long page, so Skip also jumps down to the commands
      if (matchMedia('(max-width:760px)').matches) { var cr = $('#spread .cmdrow'); if (cr) cr.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }
    }
  });
  document.addEventListener('keydown', function (e) {
    if (PV.isOpen()) { if (e.key === 'Escape') PV.close(); return; }
    if (e.key === 'Escape' && !$('#skip').hidden) { skipping = true; toCover(); skipping = false; }
    if (phase !== 'book' || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') go(cur + 1);
    if (e.key === 'ArrowLeft') go(cur - 1);
  });
  document.addEventListener('contextmenu', function (e) { if (!/INPUT|TEXTAREA/.test(e.target.tagName)) e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { e.preventDefault(); });
  var lastMobile = mobile();
  addEventListener('resize', function () { if (mobile() !== lastMobile) { lastMobile = mobile(); if (phase === 'book') go(cur, true); } });

  /* ---------- start ---------- */
  setLang(L);
  var start = idxOf(location.hash.slice(1));
  if (start >= 0) { cur = start; buildTabs(); show('book'); go(start, true); }
  else show('opening');
})();
