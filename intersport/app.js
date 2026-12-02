// Maquette étudiante : données fictives (produits, magasins, stocks, prix).
const U = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const PH = {
  ville: 'photo-1758506971986-b0d0edebd8d5',
  chaussures: 'photo-1571008887538-b36bb32f4571',
  trail: 'photo-1718248028293-934f04a578db',
  velo: 'photo-1744706908540-c7450689a30a',
  ski: 'photo-1551698618-1dfe5d97d256',
  foot: 'photo-1598880513655-d1c6d4b2dfbf',
};

const PRODUITS = [
  { id: 'run-1', nom: 'Chaussures de running Pulse 3 homme', marque: 'Energetics', sport: 'running', prix: 79.99, avant: 99.99, note: 4.6, avis: 312, img: PH.chaussures, stock: [6, 2, 0, 9, 4] },
  { id: 'trail-1', nom: 'Chaussures de trail Ridge GTX femme', marque: 'McKinley', sport: 'running', prix: 119.99, note: 4.7, avis: 188, img: PH.trail, stock: [3, 0, 5, 1, 7] },
  { id: 'velo-1', nom: 'Vélo de route Carbon Sprint 105', marque: 'Nakamura', sport: 'velo', prix: 1299, note: 4.8, avis: 64, img: PH.velo, stock: [1, 2, 0, 0, 3] },
  { id: 'ski-1', nom: 'Pack skis All Mountain 78 + fixations', marque: 'Firefly', sport: 'ski', prix: 349, avant: 429, note: 4.5, avis: 97, img: PH.ski, stock: [4, 6, 2, 0, 8] },
  { id: 'foot-1', nom: 'Maillot de foot enfant Club 24', marque: 'Pro Touch', sport: 'foot', prix: 19.99, note: 4.4, avis: 540, img: PH.foot, stock: [24, 12, 30, 8, 15] },
  { id: 'run-2', nom: 'Veste de running coupe-vent Air femme', marque: 'Energetics', sport: 'running', prix: 44.99, note: 4.3, avis: 141, img: PH.ville, stock: [0, 5, 3, 2, 0] },
  { id: 'foot-2', nom: 'Chaussures de foot Strike FG junior', marque: 'Pro Touch', sport: 'foot', prix: 34.99, avant: 39.99, note: 4.5, avis: 267, img: PH.chaussures, stock: [7, 0, 4, 6, 2] },
  { id: 'velo-2', nom: 'Casque vélo Urban MIPS adulte', marque: 'Nakamura', sport: 'velo', prix: 59.99, note: 4.6, avis: 83, img: PH.velo, stock: [5, 3, 1, 4, 0] },
];

const MAGASINS = [
  { nom: 'Lyon Part-Dieu', ville: 'Lyon', adr: 'Centre commercial, 69003 Lyon', h: '10 h - 20 h', x: 370, y: 300 },
  { nom: 'Paris La Défense', ville: 'Paris', adr: 'Centre commercial, 92800 Puteaux', h: '10 h - 20 h 30', x: 285, y: 140 },
  { nom: 'Bordeaux Mérignac', ville: 'Bordeaux', adr: 'Zone commerciale, 33700 Mérignac', h: '9 h 30 - 20 h', x: 170, y: 350 },
  { nom: 'Lille Englos', ville: 'Lille', adr: 'Zone commerciale, 59320 Englos', h: '9 h 30 - 20 h', x: 300, y: 55 },
  { nom: 'Grenoble Échirolles', ville: 'Grenoble', adr: 'Zone commerciale, 38130 Échirolles', h: '9 h 30 - 19 h 30', x: 400, y: 330 },
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const eur = n => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let magasin = get('is-mag', 0);
let panier = get('is-panier', []);
let favoris = get('is-fav', []);
let mode = 'retrait';

function toast(t) {
  const el = $('#toast'); el.textContent = t; el.classList.add('on');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2600);
}

function stockLabel(p) {
  const n = p.stock[magasin];
  if (n === 0) return '<span class="stock no"><i></i>Indisponible dans votre magasin, livraison en 48 h</span>';
  if (n <= 2) return `<span class="stock low"><i></i>Plus que ${n} à ${MAGASINS[magasin].ville}, prêt en 1 h</span>`;
  return `<span class="stock ok"><i></i>En stock à ${MAGASINS[magasin].ville}, prêt en 1 h</span>`;
}

function majMagasin() {
  const m = MAGASINS[magasin];
  $$('[data-mag]').forEach(e => (e.textContent = m.nom));
  $$('[data-mag-h]').forEach(e => (e.textContent = m.h));
  $$('[data-mag-ville]').forEach(e => (e.textContent = m.ville));
  put('is-mag', magasin);
  document.dispatchEvent(new Event('magasin'));
}

function choisirMagasin(i) { magasin = i; majMagasin(); toast(`Magasin choisi : ${MAGASINS[i].nom}`); }

/* Panier */
function ajouter(id, taille) {
  const l = panier.find(x => x.id === id && x.taille === taille);
  l ? l.q++ : panier.push({ id, taille, q: 1 });
  put('is-panier', panier); rendPanier(); ouvrir('drawer');
}
function rendPanier() {
  const n = panier.reduce((s, l) => s + l.q, 0);
  $$('[data-count]').forEach(b => { b.textContent = n; b.style.display = n ? 'grid' : 'none'; });
  const bd = $('#dr-bd'); if (!bd) return;
  if (!panier.length) { bd.innerHTML = '<p class="empty">Votre panier est vide.<br>Tout ce qui est en stock dans votre magasin est prêt en 1 h.</p>'; }
  else bd.innerHTML = panier.map((l, i) => {
    const p = PRODUITS.find(x => x.id === l.id);
    return `<div class="li"><img src="${U(p.img, 200)}" alt=""><div style="flex:1"><div class="brand">${p.marque}</div><div style="font-weight:600;font-size:14.5px">${p.nom}</div>${l.taille ? `<div class="who">Taille ${l.taille}</div>` : ''}<div class="q"><button data-q="${i}" data-d="-1" aria-label="Retirer un">-</button>${l.q}<button data-q="${i}" data-d="1" aria-label="Ajouter un">+</button></div></div><b>${eur(p.prix * l.q)}</b></div>`;
  }).join('');
  const tot = panier.reduce((s, l) => s + PRODUITS.find(x => x.id === l.id).prix * l.q, 0);
  $('#tot').textContent = eur(tot + (mode === 'livraison' && tot < 50 && tot > 0 ? 4.99 : 0));
}
document.addEventListener('click', e => {
  const q = e.target.closest('[data-q]');
  if (q) { const l = panier[+q.dataset.q]; l.q += +q.dataset.d; if (l.q < 1) panier.splice(+q.dataset.q, 1); put('is-panier', panier); rendPanier(); }
  const m = e.target.closest('[data-mode]');
  if (m) { mode = m.dataset.mode; $$('[data-mode]').forEach(b => b.classList.toggle('on', b === m)); rendPanier(); }
  const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); ouvrir(o.dataset.open); }
  if (e.target.closest('[data-close]') || e.target.id === 'ov') fermer();
  const f = e.target.closest('[data-fav]');
  if (f) { e.preventDefault(); const id = f.dataset.fav; favoris = favoris.includes(id) ? favoris.filter(x => x !== id) : [...favoris, id]; put('is-fav', favoris); f.classList.toggle('on'); toast(favoris.includes(id) ? 'Ajouté à vos envies' : 'Retiré de vos envies'); }
  const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); ajouter(a.dataset.add, null); }
  if (e.target.closest('#commander')) {
    if (!panier.length) return toast('Votre panier est vide');
    fermer(); panier = []; put('is-panier', panier); rendPanier();
    toast(mode === 'retrait' ? `Commande de démonstration : prête dans 1 h à ${MAGASINS[magasin].nom}` : 'Commande de démonstration : livrée sous 48 h');
  }
});
function ouvrir(id) { $('#ov').classList.add('on'); $('#' + id).classList.add('on'); }
function fermer() { $$('.drawer,.modal,#ov').forEach(x => x.classList.remove('on')); }
document.addEventListener('keydown', e => e.key === 'Escape' && fermer());

/* Réservation atelier */
function initResa() {
  const d = $('#days'), s = $('#slots'); if (!d) return;
  const j = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
  const now = new Date(); let html = '';
  for (let i = 1; i <= 7; i++) { const x = new Date(now); x.setDate(now.getDate() + i); html += `<button data-day="${i}" class="${i === 1 ? 'on' : ''}">${j[x.getDay()]}<b>${x.getDate()}</b></button>`; }
  d.innerHTML = html;
  const rend = k => { s.innerHTML = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map((h, i) => `<button ${((i + k) % 3 === 0) ? 'disabled' : ''} data-slot="${h}">${h}</button>`).join(''); };
  rend(1);
  d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', d).forEach(x => x.classList.toggle('on', x === b)); rend(+b.dataset.day); });
  s.addEventListener('click', e => { const b = e.target.closest('button:not([disabled])'); if (!b) return; $$('button', s).forEach(x => x.classList.toggle('on', x === b)); });
  $('#resa-ok').addEventListener('click', () => {
    const sl = $('.on', s); if (!sl) return toast('Choisissez un créneau');
    fermer(); toast(`Réservation de démonstration : ${$('#svc-type').value} à ${sl.dataset.slot}, ${MAGASINS[magasin].nom}`);
  });
}

document.addEventListener('DOMContentLoaded', () => { majMagasin(); rendPanier(); initResa(); });
