// Maquette étudiante : comportements du site (toutes les données sont fictives et restent dans le navigateur).
const { PHOTOS, SPORTS, GENRES, CATS, MARQUES, PRODUITS, MAGASINS, SERVICES, GRILLES } = window.IS;
const R = document.body.dataset.root || './';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const img = (k, w = 600) => `https://images.unsplash.com/${PHOTOS[k] || k}?auto=format&fit=crop&w=${w}&q=80`;
const eur = n => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

let magasin = get('is-mag', null);
let panier = get('is-panier', []);
let favoris = get('is-fav', []);
const prod = id => PRODUITS.find(p => p.id === id);
const lienP = p => `${R}p/${p.slug}/`;

function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 3200); }

/* ---------- Magasin choisi ---------- */
function stockLabel(p) {
  if (magasin === null) return `<span class="stock no"><i></i><span><a href="${R}magasins/">Choisissez un magasin</a> pour voir le stock</span></span>`;
  const n = p.stock[magasin], v = MAGASINS[magasin].nom;
  if (n === 0) return `<span class="stock no"><i></i><span>Indisponible à ${esc(v)}, livraison en 48 h</span></span>`;
  if (n <= 2) return `<span class="stock low"><i></i><span>Plus que ${n} à ${esc(v)}, prêt en 1 h</span></span>`;
  return `<span class="stock ok"><i></i><span>En stock à ${esc(v)}, prêt en 1 h</span></span>`;
}
function majMagasin() {
  const m = magasin === null ? null : MAGASINS[magasin];
  $$('[data-mag]').forEach(e => { if (e.dataset.def === undefined) e.dataset.def = e.textContent; e.textContent = m ? m.nom : e.dataset.def; });
  $$('[data-mag-full]').forEach(e => (e.textContent = m ? `${m.nom}, ${m.cp} ${m.ville}` : 'Aucun magasin choisi'));
  $$('[data-hero-store]').forEach(e => (e.innerHTML = m ? `Votre magasin : <b>${esc(m.nom)}</b>, ouvert aujourd'hui ${m.h[0].replace(':', ' h ')} - ${m.h[1].replace(':', ' h ')}` : 'Choisissez votre magasin pour voir le stock près de chez vous.'));
  $$('[data-select-mag]').forEach(s => { if (m) s.value = magasin; });
  document.dispatchEvent(new Event('magasin'));
}
function choisirMagasin(i, msg = true) { magasin = i; put('is-mag', i); majMagasin(); if (msg) toast(`Magasin choisi : ${MAGASINS[i].nom}`); }

/* Géolocalisation (Q14) : magasin le plus proche */
function distance(a, b, c, d) { const r = x => x * Math.PI / 180, R0 = 6371; const h = Math.sin(r(c - a) / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(r(d - b) / 2) ** 2; return 2 * R0 * Math.asin(Math.sqrt(h)); }
function geolocaliser() {
  if (!navigator.geolocation) return toast('La géolocalisation n\'est pas disponible sur cet appareil');
  toast('Recherche de votre position…');
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude: la, longitude: lo } = pos.coords;
    const tri = MAGASINS.map((m, i) => ({ i, d: distance(la, lo, m.lat, m.lon) })).sort((a, b) => a.d - b.d);
    choisirMagasin(tri[0].i, false); toast(`Magasin le plus proche : ${MAGASINS[tri[0].i].nom} (${Math.round(tri[0].d)} km)`);
  }, () => toast('Position refusée : cherchez votre ville dans la liste'), { timeout: 8000 });
}

/* ---------- Cartes produit ---------- */
function carte(p) {
  return `<article class="card"><a href="${lienP(p)}" class="ph"><img src="${img(p.photo, 600)}" alt="${esc(p.nom)}" loading="lazy">${p.avant ? `<span class="tag">-${Math.round((1 - p.prix / p.avant) * 100)} %</span>` : ''}</a>
  <button class="fav ${favoris.includes(p.id) ? 'on' : ''}" data-fav="${p.id}" aria-label="Ajouter ${esc(p.nom)} à mes envies" aria-pressed="${favoris.includes(p.id)}"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
  <div class="bd"><span class="brand">${MARQUES[p.marque]}</span><h3><a href="${lienP(p)}">${esc(p.nom)}</a></h3><span class="stars"><b aria-hidden="true">${'★★★★★'.slice(0, Math.round(p.note))}</b> ${String(p.note).replace('.', ',')} (${p.avis} avis)</span>
  <div class="price"><b>${eur(p.prix)}</b>${p.avant ? `<s>${eur(p.avant)}</s>` : ''}</div>${stockLabel(p)}</div></article>`;
}

/* ---------- Panier ---------- */
const sousTotal = () => panier.reduce((s, l) => s + prod(l.id).prix * l.q, 0);
function ajouter(id, taille) {
  const l = panier.find(x => x.id === id && x.taille === taille);
  l ? l.q++ : panier.push({ id, taille, q: 1 });
  put('is-panier', panier); rendPanier(); ouvrir('drawer');
}
function lignes(edit = true) {
  return panier.map((l, i) => { const p = prod(l.id); return `<div class="li"><img src="${img(p.photo, 200)}" alt=""><div class="grow"><div class="brand">${MARQUES[p.marque]}</div><a href="${lienP(p)}" class="li-n">${esc(p.nom)}</a><div class="who">Taille ${esc(l.taille)}</div>${edit ? `<div class="q"><button data-q="${i}" data-d="-1" aria-label="Retirer un article">-</button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="Ajouter un article">+</button></div>` : `<div class="who">Quantité ${l.q}</div>`}</div><b>${eur(p.prix * l.q)}</b></div>`; }).join('');
}
function rendPanier() {
  const n = panier.reduce((s, l) => s + l.q, 0);
  $$('[data-count]').forEach(b => { b.textContent = n; b.style.display = n ? 'grid' : 'none'; });
  const bd = $('#dr-bd'); if (bd) bd.innerHTML = panier.length ? lignes() : '<p class="empty">Votre panier est vide.</p>';
  const t = $('#tot'); if (t) t.textContent = eur(sousTotal());
  document.dispatchEvent(new Event('panier'));
}
function ouvrir(id) { const el = $('#' + id); if (!el) return; $('#ov').classList.add('on'); el.classList.add('on'); const f = el.querySelector('button, a, input'); f && f.focus(); }
function fermer() { $$('.drawer.on,#ov.on').forEach(x => x.classList.remove('on')); }

document.addEventListener('click', e => {
  const t = e.target;
  const q = t.closest('[data-q]');
  if (q) { const l = panier[+q.dataset.q]; l.q += +q.dataset.d; if (l.q < 1) panier.splice(+q.dataset.q, 1); put('is-panier', panier); rendPanier(); }
  const o = t.closest('[data-open]'); if (o) { e.preventDefault(); ouvrir(o.dataset.open); }
  if (t.closest('[data-close]') || t.id === 'ov') fermer();
  const f = t.closest('[data-fav]');
  if (f) { e.preventDefault(); const id = f.dataset.fav; favoris = favoris.includes(id) ? favoris.filter(x => x !== id) : [...favoris, id]; put('is-fav', favoris); const on = favoris.includes(id); f.classList.toggle('on', on); f.setAttribute('aria-pressed', on); toast(on ? 'Ajouté à vos envies' : 'Retiré de vos envies'); }
  if (t.closest('[data-geo]')) { e.preventDefault(); geolocaliser(); }
  const ch = t.closest('[data-choose]'); if (ch) choisirMagasin(+ch.dataset.choose);
  const st = t.closest('[data-st]'); if (st) choisirMagasin(+st.dataset.st);
  if (t.closest('[data-chat]')) basculerChat();
  if (t.closest('[data-cookies]')) { $('#cookie').hidden = false; }
  if (t.closest('[data-togglef]')) $('#filt').classList.toggle('on');
  if (t.closest('[data-openguide]')) { const g = $('#guide'); if (g) g.open = true; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { fermer(); $('#chat').hidden = true; } });
$$('[data-select-mag]').forEach(s => s.addEventListener('change', () => choisirMagasin(+s.value, false)));

/* ---------- Recherche avec suggestions (Q16) ---------- */
function chercher(q) { const n = norm(q).split(/\s+/).filter(Boolean); return PRODUITS.filter(p => { const t = norm(`${p.nom} ${MARQUES[p.marque]} ${SPORTS[p.sport].nom} ${GENRES[p.genre]} ${CATS[p.cat]}`); return n.every(w => t.includes(w)); }); }
$$('form.search').forEach(f => {
  const inp = $('input', f), box = $('.sugg', f);
  inp.addEventListener('input', () => {
    const v = inp.value.trim(); if (v.length < 2) { box.hidden = true; return; }
    const r = chercher(v).slice(0, 5);
    const sp = Object.entries(SPORTS).filter(([, s]) => norm(s.nom).includes(norm(v))).slice(0, 2);
    box.innerHTML = [...sp.map(([k, s]) => `<a href="${R}sports/${k}/"><b>${s.nom}</b><span>Tout le sport</span></a>`), ...r.map(p => `<a href="${lienP(p)}"><img src="${img(p.photo, 80)}" alt=""><span>${esc(p.nom)}<br><b>${eur(p.prix)}</b></span></a>`)].join('') || '<p class="who" style="padding:10px">Aucun résultat</p>';
    box.hidden = false;
  });
  inp.addEventListener('blur', () => setTimeout(() => (box.hidden = true), 200));
});

/* ---------- Listes de produits avec filtres (Q16) ---------- */
function initListe() {
  const plp = $('.plp'); if (!plp) return;
  const d = plp.dataset, params = new URLSearchParams(location.search);
  const qRech = d.search ? (params.get('q') || '') : '';
  if (d.search) { const h = $('.lhero h1'); h.textContent = qRech ? `Résultats pour « ${qRech} »` : 'Recherche'; $$('form.search input').forEach(i => (i.value = qRech)); }
  let base = PRODUITS.filter(p => (!d.genre || p.genre === d.genre) && (!d.cat || p.cat === d.cat) && (!d.sport || p.sport === d.sport) && (!d.marque || p.marque === d.marque) && (!d.promo || p.avant));
  if (d.search) base = qRech ? chercher(qRech) : PRODUITS;
  const f = { sport: new Set(), genre: new Set(), cat: new Set(), marque: new Set(), taille: new Set(), max: Math.ceil(Math.max(...base.map(p => p.prix), 1)), promo: false, dispo: false };
  const tailles = [...new Set(base.flatMap(p => GRILLES[p.tailles]))];
  const grp = (k, titre, entries) => entries.length > 1 ? `<fieldset><legend>${titre}</legend>${entries.map(([v, n]) => `<label class="chk"><input type="checkbox" data-fk="${k}" value="${v}"> ${n} <span class="who">(${base.filter(p => p[k] === v).length})</span></label>`).join('')}</fieldset>` : '';
  const uniq = (k, dict) => [...new Set(base.map(p => p[k]))].map(v => [v, dict[v].nom || dict[v]]);
  $('#filt').innerHTML = `<div class="filt-hd"><b>Filtres</b><span class="row"><button class="lnk" data-reset>Effacer</button><button class="btn btn-dark xs show-f" data-togglef>Voir les articles</button></span></div>
    <label class="toggle"><input type="checkbox" data-dispo> <span class="sw" aria-hidden="true"></span> Dispo dans mon magasin</label>
    ${d.sport ? '' : grp('sport', 'Sport', uniq('sport', SPORTS))}${d.genre ? '' : grp('genre', 'Pour qui', uniq('genre', GENRES))}${d.cat ? '' : grp('cat', 'Type', uniq('cat', CATS))}${d.marque ? '' : grp('marque', 'Marque', uniq('marque', MARQUES))}
    ${tailles.length > 1 ? `<fieldset><legend>Taille</legend><div class="tchips">${tailles.map(t => `<button type="button" class="chip" data-taille="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join('')}</div></fieldset>` : ''}
    <fieldset><legend>Prix maximum : <span data-maxv>${eur(f.max)}</span></legend><input type="range" min="10" max="${f.max}" value="${f.max}" step="5" data-max aria-label="Prix maximum"></fieldset>
    ${d.promo ? '' : '<label class="chk"><input type="checkbox" data-promo> En promotion</label>'}`;
  const rend = () => {
    let l = base.filter(p => (!f.sport.size || f.sport.has(p.sport)) && (!f.genre.size || f.genre.has(p.genre)) && (!f.cat.size || f.cat.has(p.cat)) && (!f.marque.size || f.marque.has(p.marque)) && (!f.taille.size || GRILLES[p.tailles].some(t => f.taille.has(t))) && p.prix <= f.max && (!f.promo || p.avant) && (!f.dispo || (magasin !== null && p.stock[magasin] > 0)));
    const tri = $('#tri').value;
    if (tri === 'prix-asc') l.sort((a, b) => a.prix - b.prix); else if (tri === 'prix-desc') l.sort((a, b) => b.prix - a.prix); else if (tri === 'note') l.sort((a, b) => b.note - a.note);
    $('#nb').textContent = `${l.length} article${l.length > 1 ? 's' : ''}`;
    $('#grille').innerHTML = l.length ? l.map(carte).join('') : `<p class="lead">Aucun article ne correspond${f.dispo && magasin === null ? ' : choisissez d\'abord votre magasin' : ''}. <button class="lnk" data-reset>Effacer les filtres</button></p>`;
  };
  $('#filt').addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.fk) t.checked ? f[t.dataset.fk].add(t.value) : f[t.dataset.fk].delete(t.value);
    if ('dispo' in t.dataset) { f.dispo = t.checked; if (t.checked && magasin === null) toast('Choisissez d\'abord votre magasin'); }
    if ('promo' in t.dataset) f.promo = t.checked;
    rend();
  });
  $('#filt').addEventListener('input', e => { if ('max' in e.target.dataset) { f.max = +e.target.value; $('[data-maxv]').textContent = eur(f.max); rend(); } });
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-taille]'); if (c) { const v = c.dataset.taille; f.taille.has(v) ? f.taille.delete(v) : f.taille.add(v); c.classList.toggle('on'); c.setAttribute('aria-pressed', f.taille.has(v)); rend(); }
    if (e.target.closest('[data-reset]')) { ['sport', 'genre', 'cat', 'marque', 'taille'].forEach(k => f[k].clear()); f.promo = f.dispo = false; f.max = +$('[data-max]').max; $$('#filt input[type=checkbox]').forEach(i => (i.checked = false)); $$('#filt .chip').forEach(c => c.classList.remove('on')); $('[data-max]').value = f.max; $('[data-maxv]').textContent = eur(f.max); rend(); }
  });
  $('#tri').addEventListener('change', rend);
  document.addEventListener('magasin', rend);
  rend();
}

/* ---------- Fiche produit ---------- */
function initFiche() {
  const el = $('[data-pdp]'); if (!el) return;
  const p = prod(el.dataset.pdp); let taille = GRILLES[p.tailles].length === 1 ? GRILLES[p.tailles][0] : null;
  if (taille) { const b = $('.sizes button'); b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); }
  const st = () => { $('[data-stock]').innerHTML = stockLabel(p); }; st(); document.addEventListener('magasin', st);
  $('.sizes').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const al = $('[data-alerte]');
    if (b.classList.contains('out')) { al.hidden = false; $('[data-alerte-t]').textContent = b.dataset.t; taille = null; $$('.sizes button').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); }); return; }
    al.hidden = true; taille = b.dataset.t; $$('.sizes button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
  });
  $('[data-alerte]').addEventListener('submit', e => { e.preventDefault(); const a = get('is-alertes', []); a.push({ id: p.id, taille: $('[data-alerte-t]').textContent, date: new Date().toLocaleDateString('fr-FR') }); put('is-alertes', a); e.target.hidden = true; toast('Alerte enregistrée : vous serez prévenu(e) du retour en stock'); });
  $('[data-p-add]').addEventListener('click', () => (taille ? ajouter(p.id, taille) : toast('Choisissez votre taille')));
  const r = $('[data-reco]'); r.innerHTML = PRODUITS.filter(x => x.id !== p.id && x.sport === p.sport).concat(PRODUITS.filter(x => x.sport !== p.sport)).slice(0, 4).map(carte).join('');
  document.addEventListener('magasin', () => (r.innerHTML = PRODUITS.filter(x => x.id !== p.id && x.sport === p.sport).concat(PRODUITS.filter(x => x.sport !== p.sport)).slice(0, 4).map(carte).join('')));
}

/* ---------- Accueil : meilleures ventes ---------- */
function initAccueil() {
  const b = $('[data-best]'); if (!b) return;
  const r = () => (b.innerHTML = [...PRODUITS].sort((a, c) => c.avis - a.avis).slice(0, 8).map(carte).join(''));
  r(); document.addEventListener('magasin', r);
}

/* ---------- Recherche de magasin + carte ---------- */
function initMagasins() {
  $$('[data-storefinder]').forEach(box => {
    const list = $('[data-st-list]', box), q = $('[data-st-q]', box);
    const rend = () => {
      const t = norm(q.value.trim());
      list.innerHTML = MAGASINS.map((m, i) => ({ m, i })).filter(({ m }) => !t || norm(`${m.nom} ${m.ville} ${m.cp}`).includes(t)).map(({ m, i }) =>
        `<div class="st ${i === magasin ? 'on' : ''}"><b>${esc(m.nom)}</b><span>${esc(m.adr)}, ${m.cp} ${esc(m.ville)}<br>Aujourd'hui ${m.h[0].replace(':', ' h ')} - ${m.h[1].replace(':', ' h ')}</span><div class="row sm"><button class="btn btn-dark xs" data-st="${i}">${i === magasin ? 'Mon magasin' : 'Choisir'}</button><a class="lnk" href="${R}magasins/${m.slug}/">Voir la page du magasin</a></div></div>`).join('') || '<p class="who">Aucun magasin de démonstration pour cette recherche. Essayez « Lyon », « Nantes » ou « 38 ».</p>';
    };
    q.addEventListener('input', rend); rend(); document.addEventListener('magasin', rend);
  });
  $$('svg .pins').forEach(g => {
    const page = $('[data-mag-page]'); const seul = page ? +page.dataset.magPage : null;
    const r = () => (g.innerHTML = MAGASINS.map((m, i) => (seul !== null && i !== seul) ? '' : `<g class="pin" data-st="${i}" transform="translate(${m.x},${m.y})" tabindex="0" role="button" aria-label="Choisir ${esc(m.nom)}"><circle r="${i === magasin ? 13 : 9}" fill="${i === magasin ? 'var(--red)' : 'var(--navy)'}" stroke="#fff" stroke-width="3"/><text y="-18" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${esc(m.ville)}</text></g>`).join(''));
    r(); document.addEventListener('magasin', r);
  });
}

/* ---------- Réservation (atelier, location, flocage) ---------- */
function initResa() {
  $$('[data-resa]').forEach(form => {
    const d = $('[data-days]', form), s = $('[data-slots]', form);
    const j = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'], now = new Date(); let html = '', jour = null;
    for (let i = 1; i <= 7; i++) { const x = new Date(now); x.setDate(now.getDate() + i); if (x.getDay() === 0) continue; html += `<button type="button" data-day="${i}" data-label="${j[x.getDay()]} ${x.getDate()}">${j[x.getDay()]}<b>${x.getDate()}</b></button>`; }
    d.innerHTML = html;
    const rend = k => { s.innerHTML = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map((h, i) => `<button type="button" ${((i + k) % 3 === 0) ? 'disabled aria-label="' + h + ' complet"' : ''} data-slot="${h}">${h}</button>`).join(''); };
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; jour = b.dataset.label; $$('button', d).forEach(x => x.classList.toggle('on', x === b)); rend(+b.dataset.day); });
    s.addEventListener('click', e => { const b = e.target.closest('button:not([disabled])'); if (!b) return; $$('button', s).forEach(x => x.classList.toggle('on', x === b)); });
    $('button', d).click();
    form.addEventListener('submit', e => {
      e.preventDefault(); const sl = $('.on', s); if (!sl) return toast('Choisissez une heure');
      const rdv = { type: form.type.value, mag: MAGASINS[+form.mag.value].nom, jour, heure: sl.dataset.slot };
      const l = get('is-rdv', []); l.push(rdv); put('is-rdv', l);
      toast(`Rendez-vous confirmé (démo) : ${rdv.type}, ${rdv.jour} à ${rdv.heure}, ${rdv.mag}. SMS de rappel la veille.`); form.reset(); $('button', d).click();
    });
  });
}

/* ---------- Formulaires simples ---------- */
function initFormulaires() {
  $$('[data-news]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.reset(); toast('Inscription enregistrée (démo). Code de bienvenue : BIENVENUE10'); }));
  const dv = $('[data-devis]');
  if (dv) dv.addEventListener('submit', e => {
    e.preventDefault(); const msg = $('.form-msg', dv);
    if (!dv.checkValidity()) { msg.textContent = 'Merci de remplir tous les champs et d\'accepter la transmission au magasin.'; dv.reportValidity(); return; }
    msg.textContent = `Demande envoyée (démo) par e-mail au magasin ${MAGASINS[+dv.mag.value].nom}. Réponse sous 48 h.`; dv.reset();
  });
  const sv = $('[data-suivi]');
  if (sv) sv.addEventListener('submit', e => { e.preventDefault(); const n = sv.num.value.trim().toUpperCase(); const c = get('is-cmd', []).find(x => x.num === n); $('.form-msg', sv).textContent = c ? `Commande ${c.num} du ${c.date} : ${c.mode === 'retrait' ? `prête au retrait à ${c.lieu}` : `expédiée avec ${c.lieu}`}.` : 'Numéro inconnu dans cette démonstration (passez une commande pour en obtenir un).'; });
  const ct = $('[data-contact]');
  if (ct) ct.addEventListener('submit', e => { e.preventDefault(); ct.reset(); $('.form-msg', ct).textContent = 'Message envoyé (démo). Réponse sous 24 h ouvrées.'; });
}

/* ---------- Commande (Q14, Q16) ---------- */
function initCommande() {
  const co = $('[data-checkout]'); if (!co) return;
  let etape = 1, mode = 'retrait';
  const frais = () => (mode === 'livraison' ? (sousTotal() >= 50 ? 0 : 4.99) + ($('[name=tr]:checked')?.value === 'Chronopost' ? 5 : 0) : 0);
  const total = () => sousTotal() + frais();
  const aller = n => {
    if (n > 1 && n < 5 && !panier.length) return toast('Votre panier est vide');
    if (n === 3 && mode === 'retrait' && magasin === null) return toast('Choisissez votre magasin de retrait');
    if (n === 3 && mode === 'livraison' && !['adr', 'cp', 'ville'].every(k => $(`[name=${k}]`).value.trim())) return toast('Complétez votre adresse de livraison');
    etape = n; $$('.co-p', co).forEach(p => (p.hidden = +p.dataset.p !== n)); $$('.co-steps li').forEach(l => l.classList.toggle('on', +l.dataset.s <= n)); window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const rend = () => {
    $('[data-co-lines]').innerHTML = panier.length ? lignes() : `<p class="empty">Votre panier est vide. <a class="link" href="${R}">Continuer mes achats</a></p>`;
    $('[data-co-sum]').innerHTML = `${lignes(false)}<div class="tot sm"><span>Sous-total</span><span>${eur(sousTotal())}</span></div><div class="tot sm"><span>${mode === 'retrait' ? 'Retrait en magasin' : 'Livraison'}</span><span>${frais() ? eur(frais()) : 'Offert'}</span></div><div class="tot"><span>Total</span><span>${eur(total())}</span></div><p class="who">Vous gagnez ${Math.floor(total())} points club.</p>`;
    const ct = $('[data-co-total]'); if (ct) ct.textContent = eur(total());
    $('[data-3x]').hidden = total() < 100;
    const cs = $('[data-co-stock]'); if (cs) cs.innerHTML = magasin === null ? 'Choisissez un magasin.' : panier.every(l => prod(l.id).stock[magasin] > 0) ? `Tout est en stock à ${esc(MAGASINS[magasin].nom)} : <b>prêt en 1 h</b>.` : 'Certains articles ne sont pas en stock dans ce magasin : <b>prêt sous 48 h</b>.';
  };
  co.addEventListener('click', e => { const n = e.target.closest('[data-next]'); if (n) aller(+n.dataset.next); });
  co.addEventListener('change', e => { if (e.target.name === 'mode') { mode = e.target.value; $$('[data-m]').forEach(x => (x.hidden = x.dataset.m !== mode)); } rend(); });
  $('[data-coords]').addEventListener('submit', e => { e.preventDefault(); aller(4); });
  $('[data-pay]').addEventListener('click', () => {
    if (!$('[data-cgv]').checked) return toast('Merci d\'accepter les conditions générales de vente');
    const b = $('[data-pay]'); b.disabled = true; b.textContent = 'Vérification 3D Secure…';
    setTimeout(() => {
      const num = 'IS-' + String(Date.now()).slice(-6), c = $('[data-coords]');
      const cmd = { num, date: new Date().toLocaleDateString('fr-FR'), mode, lieu: mode === 'retrait' ? MAGASINS[magasin].nom : $('[name=tr]:checked').value, total: total(), articles: panier.map(l => ({ ...l, nom: prod(l.id).nom })), paiement: $('[name=pay]:checked').value };
      const l = get('is-cmd', []); l.unshift(cmd); put('is-cmd', l);
      const u = get('is-user', null); if (u) { u.pts = (u.pts || 0) + Math.floor(cmd.total); put('is-user', u); }
      $('[data-co-done]').innerHTML = `<p class="lead">Commande <b>${num}</b> confirmée (démonstration, aucun paiement réel). Un e-mail de confirmation est envoyé à ${esc(c.email.value)}.</p>
        <div class="phone static"><div class="t"><span>SMS au ${esc(c.tel.value)}</span><span>${mode === 'retrait' ? 'dans 1 h' : 'à l\'expédition'}</span></div><b>${mode === 'retrait' ? 'Votre commande est prête' : 'Votre colis est parti'}</b><div>${mode === 'retrait' ? `Rendez-vous au comptoir retrait de ${esc(MAGASINS[magasin].nom)} avec le numéro ${num}.` : `Suivi ${esc(cmd.lieu)} disponible dans votre compte.`}</div></div>`;
      panier = []; put('is-panier', panier); rendPanier(); aller(5);
    }, 1400);
  });
  document.addEventListener('panier', rend); document.addEventListener('magasin', rend); rend();
}

/* ---------- Compte (Q16, Q30) ---------- */
function initCompte() {
  const a = $('[data-account]'); if (!a) return;
  const rend = () => {
    const u = get('is-user', null);
    $('[data-out]').hidden = !!u; $('[data-in]').hidden = !u; if (!u) return;
    $('[data-prenom]').textContent = u.prenom;
    const pts = u.pts || 0; $$('[data-pts]').forEach(x => (x.textContent = pts.toLocaleString('fr-FR'))); $('[data-pts-next]').textContent = `Encore ${1500 - (pts % 1500)} points avant votre prochain bon de 10 €`;
    const cmds = get('is-cmd', []);
    $('[data-tp=cmd]').innerHTML = `<div class="box"><b>Commandes en ligne</b>${cmds.length ? cmds.map(c => `<p>${c.num}, le ${c.date} : ${eur(c.total)}, ${c.mode === 'retrait' ? 'retrait à ' + esc(c.lieu) : 'livraison ' + esc(c.lieu)}</p>`).join('') : '<p class="who">Aucune commande en ligne pour l\'instant.</p>'}</div><div class="box" style="margin-top:12px"><b>Tickets de caisse en magasin</b><p>Ticket d'exemple : Lyon Part-Dieu, 14/11 : 64,98 € (2 articles)</p></div>`;
    const env = favoris.map(prod).filter(Boolean); $('[data-tp=env]').innerHTML = env.length ? env.map(carte).join('') : '<p class="who">Aucune envie enregistrée. Cliquez sur le cœur d\'un article.</p>';
    const rdv = get('is-rdv', []), al = get('is-alertes', []);
    $('[data-tp=rdv]').innerHTML = `<div class="box"><b>Rendez-vous</b>${rdv.length ? rdv.map(r => `<p>${esc(r.type)} : ${esc(r.jour)} à ${esc(r.heure)}, ${esc(r.mag)}</p>`).join('') : '<p class="who">Aucun rendez-vous.</p>'}</div><div class="box" style="margin-top:12px"><b>Alertes retour en stock</b>${al.length ? al.map(x => `<p>${esc(prod(x.id)?.nom || x.id)}, taille ${esc(x.taille)}</p>`).join('') : '<p class="who">Aucune alerte.</p>'}</div>`;
  };
  $('[data-login]').addEventListener('submit', e => { e.preventDefault(); const f = e.target; put('is-user', { prenom: f.prenom.value.trim(), email: f.email.value.trim(), news: f.news.checked, pts: 1240 }); toast('Lien de connexion envoyé (démo) : vous êtes connecté(e)'); rend(); });
  $('[data-logout]').addEventListener('click', () => { localStorage.removeItem('is-user'); rend(); });
  $$('[data-tab]').forEach(b => b.addEventListener('click', () => { $$('[data-tab]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); $$('[data-tp]').forEach(p => (p.hidden = p.dataset.tp !== b.dataset.tab)); }));
  $('[data-export]').addEventListener('click', () => { const data = { compte: get('is-user', null), commandes: get('is-cmd', []), envies: favoris, rendezvous: get('is-rdv', []), alertes: get('is-alertes', []), magasin: magasin === null ? null : MAGASINS[magasin].nom }; const u = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })); const l = document.createElement('a'); l.href = u; l.download = 'mes-donnees-intersport-demo.json'; l.click(); URL.revokeObjectURL(u); });
  $('[data-delete]').addEventListener('click', () => { if (!confirm('Supprimer votre compte et toutes vos données de démonstration ?')) return; ['is-user', 'is-cmd', 'is-fav', 'is-rdv', 'is-alertes'].forEach(k => localStorage.removeItem(k)); favoris = []; toast('Compte et données supprimés'); rend(); });
  document.addEventListener('magasin', rend); rend();
}

/* ---------- Cookies (Q30) ---------- */
function initCookies() {
  const c = $('#cookie'); if (get('is-cookies', null) === null) c.hidden = false;
  c.addEventListener('click', e => {
    const b = e.target.closest('[data-ck]'); if (!b) return; const k = b.dataset.ck;
    if (k === 'perso') { $('.cookie-p', c).hidden = false; return; }
    const choix = k === 'accepte' ? { audience: true, pub: true } : k === 'refuse' ? { audience: false, pub: false } : { audience: $('#ck-audience').checked, pub: $('#ck-pub').checked };
    put('is-cookies', choix); c.hidden = true; $('.cookie-p', c).hidden = true; toast('Vos choix de cookies sont enregistrés');
  });
}

/* ---------- Aide en ligne (chat) ---------- */
const REP = [
  [/retrait|1 ?h|click/, 'Le retrait est gratuit : si l\'article est en stock dans votre magasin, il est prêt en 1 h et vous recevez un SMS.'],
  [/livr|colis|delai/, 'Livraison en 48 h (Colissimo), le lendemain (Chronopost) ou en point relais. Offerte dès 50 €.'],
  [/retour|echang|rembours/, 'Vous avez 30 jours pour retourner un article, gratuitement dans n\'importe quel magasin.'],
  [/taille|pointure/, 'Chaque fiche produit a un guide des tailles. En cas de doute, essayez en magasin avant de partir.'],
  [/paie|payer|fois|carte/, 'Carte, PayPal, Apple Pay, et 3 ou 4 fois sans frais dès 100 €.'],
  [/horaire|magasin|ouvert/, 'Les horaires de chaque magasin sont sur sa page, rubrique Magasins.'],
  [/velo|atelier|ski|location|flocage/, 'Vous pouvez réserver l\'atelier, la location de skis ou le flocage en ligne, rubrique Services.'],
];
function basculerChat() {
  const p = $('#chat'); p.hidden = !p.hidden; if (p.hidden) return;
  const m = $('#chat-m');
  if (!m.childElementCount) { dire('Bonjour ! Je réponds aux questions sur la commande, le retrait, les retours et les tailles.'); $('#chat-q').innerHTML = ['Retrait en 1 h', 'Retours', 'Livraison', 'Parler à un conseiller'].map(q => `<button class="chip">${q}</button>`).join(''); }
  $('input', $('#chat-f')).focus();
}
function dire(t, moi = false) { const d = document.createElement('p'); d.className = moi ? 'me' : 'bot'; d.textContent = t; const m = $('#chat-m'); m.append(d); m.scrollTop = m.scrollHeight; }
function repondre(q) {
  dire(q, true);
  const n = norm(q);
  setTimeout(() => dire(/conseiller|humain|personne/.test(n) ? 'Je vous mets en relation avec le service client (démo) : un conseiller vous répond du lundi au samedi, de 9 h à 19 h.' : (REP.find(([r]) => r.test(n)) || [, 'Je n\'ai pas la réponse. Tapez « conseiller » pour parler au service client.'])[1]), 400);
}
function initChat() {
  $('#chat-f').addEventListener('submit', e => { e.preventDefault(); const i = $('input', e.target); if (i.value.trim()) repondre(i.value.trim()); i.value = ''; });
  $('#chat-q').addEventListener('click', e => { const b = e.target.closest('button'); if (b) repondre(b.textContent); });
}

document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.pin')) { e.preventDefault(); choisirMagasin(+e.target.dataset.st); } });
function initSlider() {
  const nav = document.querySelector('.mn-slider'); if (!nav || !('IntersectionObserver' in window)) return;
  const liens = [...nav.querySelectorAll('a')], cibles = liens.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) liens.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  cibles.forEach(c => io.observe(c));
}
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  majMagasin(); rendPanier();
  initListe(); initFiche(); initAccueil(); initMagasins(); initResa(); initFormulaires(); initCommande(); initCompte(); initCookies(); initChat();
  const u = get('is-user', null); if (u) $$('[data-pts]').forEach(x => (x.textContent = (u.pts || 0).toLocaleString('fr-FR')));
});
