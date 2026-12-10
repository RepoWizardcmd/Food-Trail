/* ===== PLACES PATCH =====
   Paste this whole block at the END of src/app.js, just ABOVE the last line:  render();
   Delete nothing. It cleans and places your Malad / Kandivali / Borivali data and adds:
   - tidy names, place type tags (Stall / Eatery / Food lane) and a link to the listing
   - dish matching, so the dish circles in the Feed also filter the new places
   - a short "New on the trail" list (6 places + Show all) with type filters
   - pins laid out in clear columns (West / East), not hidden under the header
   - a grouped place list in the Post form, and a fix for the zone chips on the map
   It does NOT show hours, price bands or veg flags (they came from Gemini and are unverified). */
(function placesPatch() {
  const ZONES = ['malad', 'kandivali', 'borivali'];
  const TY = { stall: 'Stall', food_lane: 'Food lane', eatery: 'Eatery' };
  const TYPES = [['', 'All'], ['stall', 'Stalls'], ['eatery', 'Eateries'], ['food_lane', 'Food lanes']];
  // the 8 hand-written sample places: their type and what they are known for
  const SAMPLE = {
    m1: ['food_lane', ['chaat', 'rolls', 'chinese', 'desserts']], m2: ['eatery', ['non-veg snacks']],
    k1: ['food_lane', []], k2: ['eatery', ['mickey mouse dosa']], k3: ['eatery', ['fresh juices']],
    b1: ['food_lane', ['traditional street food', 'modern fast food']],
    b2: ['food_lane', ['pizza sev puri', 'loaded sandwiches']], b3: ['eatery', ['vada pav', 'samosa pav']],
  };
  const DISH = [['vp', /vada ?pav|vadapav/i], ['pb', /pav ?bhaji|^bhaji pav$/i], ['ms', /misal/i], ['pp', /pani ?puri/i],
    ['bm', /bun maska/i], ['dosa', /dosa/i], ['momo', /momo/i], ['chaat', /bhel|sev puri|dahi puri|dahi papdi|ragda|masala puri|chaat/i]];
  const title = s => s.toLowerCase().replace(/(^|[\s(\/-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  const cleanName = (n, loc) => {
    let s = String(n || '').replace(/\s*\([^)]*\)/g, '').replace(/\s+:\s.*$/, '').replace(/\s*-\s+[A-Z].*$/, '').replace(/\s+/g, ' ').trim();
    const letters = s.replace(/[^A-Za-z]/g, '');
    if (letters.length > 3 && letters === letters.toUpperCase()) s = title(s);
    if (/^khau gall?i$/i.test(s)) { const p = String(loc || '').split(',').map(x => x.trim()); s = (p[p.length - 2] || 'Local') + ' Khau Galli'; }
    return s.replace(/'/g, '\u2019');
  };

  /* 1. clean every place in the three areas, merge duplicates */
  const seen = new Map(), out = [];
  for (const l of PL) {
    const z = l.z || l.area;
    if (!ZONES.includes(z)) { out.push(l); continue; }
    l.z = z; l.ar = l.ar || l.locality || ''; l.sourceUrl = l.sourceUrl || l.src;
    const sm = SAMPLE[l.id];
    l.n = cleanName(l.n || l.name, l.ar);
    l.t = (sm && sm[0]) || l.type || l.t || 'stall';
    const kn = (sm ? sm[1] : (Array.isArray(l.knownFor) ? l.knownFor : [])).filter(Boolean);
    l.d = [...new Set(kn.flatMap(x => DISH.filter(r => r[1].test(x)).map(r => r[0])))];
    l.k = kn.slice(0, 5).join(', ').replace(/^./, c => c.toUpperCase());
    const key = z + '|' + l.n.toLowerCase().replace(/[^a-z0-9]/g, ''), prev = seen.get(key);
    if (prev) { if (!prev.sourceUrl && l.sourceUrl) { out[out.indexOf(prev)] = l; seen.set(key, l); } continue; }
    seen.set(key, l); out.push(l);
  }
  PL.length = 0; PL.push(...out);

  /* 2. pin positions: West of the railway on the sea side, East on the right, in columns below the header */
  for (const z of ZONES) for (const side of ['west', 'east']) {
    const g = PL.filter(l => l.z == z && (/\beast\b/i.test(l.ar) ? 'east' : 'west') == side);
    if (!g.length) continue;
    const nc = Math.min(side == 'west' ? 3 : 2, Math.ceil(g.length / 9));
    const xs = (side == 'west' ? { 1: [50], 2: [42, 58], 3: [38, 51, 64] } : { 1: [84], 2: [78, 90] })[nc];
    const rows = Math.ceil(g.length / nc), step = Math.min(11, 58 / rows);
    g.forEach((l, i) => { const c = i % nc, r = Math.floor(i / nc); l.x = xs[c]; l.y = Math.round((36 + r * step + (c % 2 ? step / 2 : 0)) * 10) / 10; });
  }

  /* 3. feed: short "New on the trail" list with type filters */
  S.ty = ''; S.all = false;
  A.ty = v => { S.ty = v; S.all = false; feedView(); };
  A.all = () => { S.all = true; feedView(); };
  const zone0 = A.zone; A.zone = v => { S.ty = ''; S.all = false; zone0(v); };
  discover = function () {
    const base = PL.filter(l => zn(l) == S.z && !ps(l.id).length && (!S.d || (l.d || []).includes(S.d)));
    if (!base.length) return '';
    const n = base.filter(l => !S.ty || l.t == S.ty), sh = S.all ? n : n.slice(0, 6);
    return '<div class="pad" style="padding-top:0"><h2>New on the trail</h2><div class="sub">From public listings and food guides. Check before you go. Be the first to post.</div><div class="chips" style="margin-top:10px">' +
      TYPES.map(t => '<button class="chip" data-a="ty" data-v="' + t[0] + '" aria-pressed="' + (S.ty == t[0]) + '">' + t[1] + ' ' + (t[0] ? base.filter(l => l.t == t[0]).length : base.length) + '</button>').join('') + '</div>' +
      sh.map(l => '<div class="row" style="align-items:center"><div class="b"><b>' + esc(l.n) + '</b> <span class="tag">' + (TY[l.t] || 'Place') + '</span><div class="sub">' + esc(l.ar) + '</div><div>' + esc(l.k || '') + '</div></div><button class="ghost" data-a="postat" data-v="' + l.id + '">Post here</button></div>').join('') +
      (n.length > sh.length ? '<button class="ghost" data-a="all" style="margin-top:10px">Show all ' + n.length + '</button>' : '') +
      (n.length ? '' : '<p class="empty">None of this type yet.</p>') + '</div>';
  };
  feedView = function () {
    const dsc = discover(), L = [...P].filter(p => zn(pl(p.p)) == S.z && (!S.d || p.d == S.d)).sort((a, b) => (U[b.u].f ? 1 : 0) - (U[a.u].f ? 1 : 0) || b.id - a.id);
    $('#main').innerHTML = '<div class="pad"><h1>Feed</h1><div class="sub">Friends first, then the most helpful posts</div>' + zoneChips() + dishRow() + '</div>' + dsc +
      (L.length ? L.map(p => { const l = pl(p.p); return '<article class="card"><div class="hd">' + av(p.u) + '<div><b>' + U[p.u].n + '</b><div class="sub">at ' + esc(l.n) + ' \u00b7 ' + p.t + '</div></div></div><div class="pw">' + photo(p, '') + '<span class="ov wt">' + p.w + '</span><span class="ov pr">\u20b9' + p.price + ' for one</span></div><div class="bd"><div class="nm"><b>' + DD[p.d].n + '</b>' + badge(p.s) + '</div><div class="sub">' + esc(l.n) + ' \u00b7 ' + esc(l.ar) + '</div><p class="tip">' + esc(p.tip) + '</p>' + helpBtn(p) + '</div></article>'; }).join('')
        : (dsc ? '' : '<p class="empty" style="padding:14px 16px">No posts for this selection yet.</p>'));
  };

  /* 4. map: zone chips stay highlighted, sheet shows the type tag and the listing link */
  applyF = function () {
    const ok = new Set(shown().map(l => l.id));
    document.querySelectorAll('.chip[data-a=f]').forEach(c => c.setAttribute('aria-pressed', c.dataset.v == S.f));
    document.querySelectorAll('.pin').forEach(p => p.style.display = ok.has(p.dataset.v) ? '' : 'none');
    const n = $('#none'); if (n) n.style.display = ok.size ? 'none' : '';
  };
  const sheet0 = sheet;
  sheet = function () {
    sheet0();
    const el = $('#sheet'); if (!S.sel || !el) return;
    const l = pl(S.sel), m = el.querySelector('.meta'); if (!l || !m) return;
    if (l.t) m.insertAdjacentHTML('afterbegin', '<span class="tag">' + (TY[l.t] || 'Place') + '</span>');
    const u = l.sourceUrl || l.src;
    if (/^https?:\/\//.test(u || '')) m.insertAdjacentHTML('afterend', '<a class="lnk" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + (/google\.[a-z.]+\/maps/.test(u) ? 'View on Google Maps' : 'See source') + '</a>');
  };

  /* 5. post form: places grouped by area */
  const post0 = postView;
  postView = function () {
    post0();
    const s = document.querySelector('select[data-k=p]'); if (!s) return;
    const cur = S.dr.p;
    s.innerHTML = '<option value="">Choose a stall</option>' + ZN.map(z => '<optgroup label="' + z[1].replace('&amp;', '&') + '">' +
      PL.filter(l => zn(l) == z[0]).sort((a, b) => a.n.localeCompare(b.n)).map(l => '<option value="' + l.id + '"' + (cur == l.id ? ' selected' : '') + '>' + esc(l.n) + ' \u00b7 ' + esc(l.ar) + '</option>').join('') + '</optgroup>').join('');
  };

  document.head.insertAdjacentHTML('beforeend', '<style>.lnk{display:inline-block;margin:4px 0 2px;font-weight:700;color:var(--ink);text-decoration:underline}</style>');
})();