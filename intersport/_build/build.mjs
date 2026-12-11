// Génère la maquette statique : node intersport/_build/build.mjs
// Chaque page est un dossier avec index.html, pour avoir les adresses du cahier des charges (Q27).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHOTOS, SPORTS, GENRES, CATS, MARQUES, PRODUITS, MAGASINS, SERVICES, slugify } from './data.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const img = (k, w = 900, extra = '') => `https://images.unsplash.com/${PHOTOS[k] || k}?auto=format&fit=crop&w=${w}&q=80${extra}`;
const eur = n => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SITE = 'https://matheoguz.github.io/intersport/';
let pagesFaites = 0;

/* ---------- Icônes ---------- */
const I = {
  search: '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  pin: '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  user: '<svg width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  bag: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-1.2 12.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  heart: '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  menu: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  clock: '<svg width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  truck: '<svg width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
  back: '<svg width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  card: '<svg width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></svg>',
  chat: '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"/></svg>',
  geo: '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7"/></svg>',
};

/* ---------- Carte de France (projection simple) ---------- */
const PX = lon => Math.round((lon + 5.5) * 42);
const PY = lat => Math.round((51.5 - lat) * 58);
const CONTOUR = [[2.37, 51.03], [4.2, 50.1], [6.1, 49.5], [8.2, 48.9], [7.6, 47.6], [6.1, 46.2], [7.0, 45.9], [7.5, 43.8], [5.3, 43.2], [3.1, 43.1], [3.0, 42.4], [1.7, 42.5], [-1.8, 43.4], [-1.3, 44.6], [-1.2, 46.2], [-2.2, 47.1], [-4.7, 48.0], [-4.8, 48.4], [-3.0, 48.8], [-1.6, 48.6], [-1.9, 49.7], [-1.2, 49.4], [0.2, 49.4], [1.6, 50.2], [1.6, 50.9]];
const carteFrance = (id = 'carte') => `<svg viewBox="0 0 560 540" preserveAspectRatio="xMidYMid meet" id="${id}" role="img" aria-label="Carte des magasins de démonstration"><path d="M${CONTOUR.map(([a, b]) => PX(a) + ' ' + PY(b)).join(' L')}Z" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><g class="pins"></g></svg>`;
MAGASINS.forEach(m => { m.x = PX(m.lon); m.y = PY(m.lat); });

/* ---------- Gabarit ---------- */
function page({ chemin, titre, desc, corps, fil = [], jsonld = [], classe = '' }) {
  const prof = chemin ? chemin.split('/').filter(Boolean).length : 0;
  const R = prof ? '../'.repeat(prof) : './';
  const lien = p => R + p;
  const filHtml = fil.length ? `<nav class="crumbs wrap" aria-label="Fil d'Ariane"><a href="${R}">Accueil</a>${fil.map(([t, u]) => u ? ` / <a href="${lien(u)}">${esc(t)}</a>` : ` / <span aria-current="page">${esc(t)}</span>`).join('')}</nav>` : '';
  const ldFil = fil.length ? [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Accueil', ''], ...fil].map(([t, u], i) => ({ '@type': 'ListItem', position: i + 1, name: t, ...(u !== undefined && u !== null ? { item: SITE + (u || '') } : {}) })) }] : [];
  const genreMenu = g => `<div class="dd"><a href="${lien(g + '/')}" class="dd-t">${GENRES[g]}</a><div class="dd-p"><div><b>Par type</b>${Object.entries(CATS).map(([c, n]) => `<a href="${lien(`${g}/${c}/`)}">${n}</a>`).join('')}</div><div><b>Par sport</b>${Object.entries(SPORTS).filter(([s]) => PRODUITS.some(p => p.genre === g && p.sport === s)).map(([s, v]) => `<a href="${lien(`sports/${s}/`)}">${v.nom}</a>`).join('')}</div></div></div>`;
  const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)} | Intersport (maquette étudiante)</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0b1d3a">
<link rel="canonical" href="${SITE}${chemin}">
<link rel="stylesheet" href="${R}assets/style.css">
<script src="${R}assets/data.js" defer></script>
<script src="${R}assets/app.js" defer></script>
${[...ldFil, ...jsonld].map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>
<body data-root="${R}" class="${classe}">
<a class="skip" href="#contenu">Aller au contenu</a>
<div class="demo" role="note">Maquette réalisée pour un <b>projet étudiant (BUT TC)</b>. Site non officiel, sans lien avec Intersport. Produits, prix, stocks, magasins et avis fictifs.</div>
<div class="topbar"><div class="wrap"><span>Retrait gratuit en magasin en 1 h</span><span>Livraison offerte dès 50 €</span><span>Retours gratuits en magasin sous 30 jours</span></div></div>
<header class="site"><div class="wrap hd">
  <button class="ic burger" data-open="menu" aria-label="Ouvrir le menu">${I.menu}</button>
  <a href="${R}" class="logo" aria-label="Intersport, accueil"><i aria-hidden="true"></i>INTERSPORT</a>
  <nav class="main" aria-label="Rubriques">
    ${['homme', 'femme', 'enfant'].map(genreMenu).join('')}
    <div class="dd"><a href="${lien('sports/')}" class="dd-t">Sports</a><div class="dd-p"><div><b>Tous les sports</b>${Object.entries(SPORTS).map(([s, v]) => `<a href="${lien(`sports/${s}/`)}">${v.nom}</a>`).join('')}</div></div></div>
    <div class="dd"><a href="${lien('marques/')}" class="dd-t">Marques</a><div class="dd-p"><div><b>Nos marques</b>${Object.entries(MARQUES).map(([s, n]) => `<a href="${lien(`marques/${s}/`)}">${n}</a>`).join('')}</div></div></div>
    <a href="${lien('services/')}" class="dd-t">Services</a>
    <a href="${lien('promotions/')}" class="dd-t promo">Promos</a>
  </nav>
  <form class="search" action="${lien('recherche/')}" method="get" role="search">${I.search}<input type="search" name="q" placeholder="Chaussures de running, vélo, ski…" aria-label="Rechercher un produit" autocomplete="off"><div class="sugg" hidden></div></form>
  <div class="icons">
    <a href="${lien('magasins/')}" class="ic store-btn" aria-label="Mon magasin">${I.pin}<span class="lbl"><small>Mon magasin</small><span data-mag>Choisir</span></span></a>
    <a href="${lien('compte/')}" class="ic" aria-label="Mon compte">${I.user}</a>
    <button class="ic" data-open="drawer" aria-label="Ouvrir le panier">${I.bag}<span class="badge" data-count>0</span></button>
  </div>
</div></header>
${filHtml}
<main id="contenu">
${corps}
</main>
<footer><div class="wrap">
  <div class="ft">
    <div><a class="logo" href="${R}" style="color:#fff"><i aria-hidden="true"></i>INTERSPORT</a><span class="devise">Ici · Maintenant · Toujours</span><p style="margin-top:14px;max-width:320px">Le sport près de chez vous : près de 950 magasins tenus par des commerçants indépendants, et un site qui fait le lien avec eux.</p>
      <p class="pay" aria-label="Moyens de paiement"><span>CB</span><span>Visa</span><span>Mastercard</span><span>PayPal</span><span>Apple Pay</span><span>3x 4x</span></p>
      <p class="soc"><a href="#" aria-label="Instagram (lien d'exemple)">Instagram</a> · <a href="#" aria-label="Facebook (lien d'exemple)">Facebook</a> · <a href="#" aria-label="TikTok (lien d'exemple)">TikTok</a></p></div>
    <div><h2 class="fh">Acheter</h2><ul><li><a href="${lien('homme/')}">Homme</a></li><li><a href="${lien('femme/')}">Femme</a></li><li><a href="${lien('enfant/')}">Enfant</a></li><li><a href="${lien('sports/')}">Sports</a></li><li><a href="${lien('marques/')}">Marques</a></li><li><a href="${lien('promotions/')}">Promotions</a></li></ul></div>
    <div><h2 class="fh">Services</h2><ul>${Object.entries(SERVICES).map(([s, v]) => `<li><a href="${lien(`services/${s}/`)}">${v.nom}</a></li>`).join('')}<li><a href="${lien('clubs/')}">Clubs et associations</a></li><li><a href="${lien('compte/')}">Carte club</a></li></ul></div>
    <div><h2 class="fh">Aide</h2><ul><li><a href="${lien('magasins/')}">Trouver un magasin</a></li><li><a href="${lien('aide/')}#suivi">Suivre ma commande</a></li><li><a href="${lien('aide/')}#retours">Retours et échanges</a></li><li><a href="${lien('aide/')}">Questions fréquentes</a></li><li><a href="${lien('a-propos/')}">La coopérative</a></li></ul></div>
  </div>
  <div class="legal"><span><a href="${lien('mentions-legales/')}">Mentions légales</a> · <a href="${lien('cgv/')}">CGV</a> · <a href="${lien('confidentialite/')}">Confidentialité et cookies</a> · <button class="lnk" data-cookies>Gérer les cookies</button></span><span>Projet étudiant non officiel. Photos provisoires (Unsplash), à remplacer par la séance photo prévue au cahier des charges.</span></div>
</div></footer>

<div class="ov" id="ov"></div>
<aside class="drawer left" id="menu" aria-label="Menu">
  <div class="dr-hd"><a href="${R}" class="logo"><i aria-hidden="true"></i>INTERSPORT</a><button class="x" data-close aria-label="Fermer le menu">✕</button></div>
  <div class="dr-bd mnav">
    <form action="${lien('recherche/')}" method="get" role="search"><input type="search" name="q" placeholder="Rechercher" aria-label="Rechercher" class="inp"></form>
    ${['homme', 'femme', 'enfant'].map(g => `<details><summary>${GENRES[g]}</summary><a href="${lien(g + '/')}">Tout ${GENRES[g].toLowerCase()}</a>${Object.entries(CATS).map(([c, n]) => `<a href="${lien(`${g}/${c}/`)}">${n}</a>`).join('')}</details>`).join('')}
    <details><summary>Sports</summary>${Object.entries(SPORTS).map(([s, v]) => `<a href="${lien(`sports/${s}/`)}">${v.nom}</a>`).join('')}</details>
    <details><summary>Marques</summary>${Object.entries(MARQUES).map(([s, n]) => `<a href="${lien(`marques/${s}/`)}">${n}</a>`).join('')}</details>
    <a class="top" href="${lien('services/')}">Services</a><a class="top" href="${lien('promotions/')}" style="color:var(--red)">Promotions</a><a class="top" href="${lien('magasins/')}">Magasins</a><a class="top" href="${lien('compte/')}">Mon compte</a><a class="top" href="${lien('aide/')}">Aide</a>
  </div>
</aside>
<aside class="drawer" id="drawer" aria-label="Panier">
  <div class="dr-hd"><h2 class="cond">Mon panier</h2><button class="x" data-close aria-label="Fermer le panier">✕</button></div>
  <div class="dr-bd" id="dr-bd"></div>
  <div class="dr-ft"><div class="tot"><span>Sous-total</span><span id="tot">0 €</span></div><a class="btn btn-red full" href="${lien('panier/')}">Commander</a><p class="who" style="margin-top:10px;text-align:center">Sans création de compte obligatoire</p></div>
</aside>
<div class="cookie" id="cookie" role="region" aria-label="Cookies" hidden>
  <p><b>Cookies.</b> Nous utilisons des cookies de mesure d'audience (Google Analytics) seulement si vous l'acceptez. Les cookies nécessaires au panier fonctionnent sans votre accord. <a href="${lien('confidentialite/')}#cookies">En savoir plus</a></p>
  <div class="cookie-b"><button class="btn btn-line sm" data-ck="refuse">Tout refuser</button><button class="btn btn-line sm" data-ck="perso">Personnaliser</button><button class="btn btn-dark sm" data-ck="accepte">Tout accepter</button></div>
  <div class="cookie-p" hidden><label><input type="checkbox" checked disabled> Nécessaires (panier, magasin choisi)</label><label><input type="checkbox" id="ck-audience"> Mesure d'audience</label><label><input type="checkbox" id="ck-pub"> Publicité personnalisée</label><button class="btn btn-dark sm" data-ck="save">Enregistrer mes choix</button></div>
</div>
<div class="chat">
  <div class="chat-p" id="chat" hidden role="dialog" aria-label="Aide en ligne">
    <div class="chat-h"><b>Aide en ligne</b><button class="x sm" data-chat aria-label="Fermer l'aide">✕</button></div>
    <div class="chat-m" id="chat-m" aria-live="polite"></div>
    <div class="chat-q" id="chat-q"></div>
    <form class="chat-f" id="chat-f"><input class="inp" placeholder="Posez votre question" aria-label="Votre question"><button class="btn btn-red sm">Envoyer</button></form>
  </div>
  <button class="chat-b" data-chat aria-label="Ouvrir l'aide en ligne">${I.chat}</button>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
</body>
</html>
`;
  const dossier = path.join(ROOT, chemin);
  fs.mkdirSync(dossier, { recursive: true });
  fs.writeFileSync(path.join(dossier, 'index.html'), html);
  pagesFaites++;
}


/* ---------- Motifs du modèle (vagues, piste, badge rond) ---------- */
const LANES = (cls = '') => `<svg class="lanes ${cls}" viewBox="0 0 320 150" aria-hidden="true">${[0, 1, 2, 3].map(i => `<rect x="${8 + i * 16}" y="${8 + i * 16}" width="${400 - i * 16}" height="${134 - i * 32}" rx="${67 - i * 16}" fill="none" stroke="currentColor" stroke-width="2.2"/>`).join('')}</svg>`;
const BADGE = (texte, cls = '') => `<svg class="badge-rond ${cls}" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="cercle-${cls || 'b'}" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text font-size="17" font-weight="700" letter-spacing="5" fill="currentColor"><textPath href="#cercle-${cls || 'b'}">${texte}</textPath></text><circle cx="100" cy="100" r="56" fill="var(--blue)"/><path d="M72 120c18-2 26-14 34-28s18-24 32-22c-4 14-14 24-26 32s-24 16-40 18z" fill="#fff"/><circle cx="84" cy="84" r="11" fill="#fff"/></svg>`;
const FAUX_QR = () => { let s = ''; let x = 7; for (let r = 0; r < 21; r++) for (let c = 0; c < 21; c++) { x = (x * 1103515245 + 12345) & 0x7fffffff; const fr = r < 7 ? r : r > 13 ? r - 14 : -1, fc = c < 7 ? c : c > 13 ? c - 14 : -1; const coin = fr >= 0 && fc >= 0 && !(r > 13 && c > 13); const sep = !coin && ((r === 7 && (c < 8 || c > 12)) || (c === 7 && (r < 8 || r > 12)) || (r === 13 && c < 8) || (c === 13 && r < 8)); const plein = coin ? (fr === 0 || fr === 6 || fc === 0 || fc === 6 || (fr >= 2 && fr <= 4 && fc >= 2 && fc <= 4)) : sep ? 0 : (x >> 8) % 2; if (plein) s += `<rect x="${c}" y="${r}" width="1" height="1"/>`; } return `<svg class="qr" viewBox="-1 -1 23 23" aria-label="QR code d'exemple" role="img"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/><g fill="#0d1530">${s}</g></svg>`; };

/* ---------- Morceaux réutilisés ---------- */
const listing = (attrs, titre, intro, photo) => `
<section class="lhero${photo ? '' : ' plain'}">${photo ? `<img src="${img(photo, 1800)}" alt="">` : ''}${LANES('lh')}<div class="wrap"><span class="devise">Ici · Maintenant · Toujours</span><h1>${esc(titre)}</h1><p>${esc(intro)}</p></div></section>
<section class="wrap plp" ${Object.entries(attrs).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ')}>
  <aside class="filt" id="filt" aria-label="Filtres"></aside>
  <div><div class="plp-hd"><button class="btn btn-line sm show-f" data-togglef>Filtrer</button><span id="nb" aria-live="polite"></span><label class="sort">Trier par <select id="tri"><option value="pert">Pertinence</option><option value="prix-asc">Prix croissant</option><option value="prix-desc">Prix décroissant</option><option value="note">Mieux notés</option></select></label></div>
  <div class="grid g3" id="grille"></div></div>
</section>`;

const formResa = (type = '') => `
<form class="resa" data-resa>
  <label class="lab">Prestation<select name="type" class="inp">${Object.values(SERVICES).map(s => `<option ${s.type === type ? 'selected' : ''}>${s.type}</option>`).join('')}</select></label>
  <label class="lab">Magasin<select name="mag" class="inp" data-select-mag>${MAGASINS.map((m, i) => `<option value="${i}">${m.nom}</option>`).join('')}</select></label>
  <div class="lab">Jour<div class="days" data-days></div></div>
  <div class="lab">Heure<div class="slots" data-slots></div></div>
  <label class="lab">Téléphone pour le SMS de rappel<input class="inp" name="tel" type="tel" placeholder="06 00 00 00 00" required></label>
  <button class="btn btn-red full">Confirmer le rendez-vous</button>
  <p class="who">Rendez-vous gratuit et annulable jusqu'à la veille. Vous recevez un SMS de rappel.</p>
</form>`;

const avisExemples = `<div class="reviews">
  <div class="rv"><div class="score">4,5<span>/5</span></div><p class="who">Note moyenne des avis vérifiés (exemple)</p></div>
  <div class="rv hl"><b class="st5">★★★★★</b><q>Commandé à midi, essayé et récupéré à 13 h en sortant du bureau. Le vendeur m'a même conseillé une demi-pointure en plus.</q><div class="who">Avis d'exemple, client running</div></div>
  <div class="rv"><b class="st5">★★★★★</b><q>Réservation de l'atelier en deux minutes, vélo révisé le jour même.</q><div class="who">Avis d'exemple, client atelier vélo</div></div>
</div>`;

const newsletter = `<section style="padding-top:0"><div class="wrap"><div class="news">
  <div><h2>10 € offerts sur votre première commande</h2><p>Nouveautés, conseils et ventes privées, une à deux fois par semaine.</p></div>
  <form data-news><div class="row"><input type="email" required placeholder="Votre adresse e-mail" aria-label="Adresse e-mail" class="inp"><button class="btn btn-dark">Je m'inscris</button></div>
  <label class="chk"><input type="checkbox" required> J'accepte de recevoir la newsletter d'Intersport. Je peux me désinscrire à tout moment par le lien présent dans chaque e-mail.</label></form>
</div></div></section>`;

/* ---------- Accueil ---------- */
page({
  chemin: '', titre: 'Magasin de sport près de chez vous, retrait en 1 h', desc: 'Chaussures de running, vélos, ski, football : commandez en ligne et retirez gratuitement dans votre magasin en 1 h. Maquette étudiante.',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Intersport (maquette)', url: SITE, potentialAction: { '@type': 'SearchAction', target: SITE + 'recherche/?q={q}', 'query-input': 'required name=q' } }],
  corps: `
<section class="hero2">
  <div class="h2-bg"><img src="${img('ville', 2000)}" alt="" fetchpriority="high"></div>
  <svg class="h2-wave" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V40C1180 60 1060 210 900 420C760 610 610 760 0 760Z" fill="var(--bg)"/></svg>
  ${LANES('h2-lanes')}
  <div class="wrap h2-in">
    ${BADGE('RETRAIT EN 1 H · INTERSPORT · 1968 ·', 'h2-badge')}
    <div class="h2-card">
      <div class="h2-photo"><img src="${img('femme', 1100)}" alt="Coureuse à l'entraînement"><span class="ghost" aria-hidden="true">ICI<br>MAINTENANT<br>TOUJOURS</span></div>
      <div class="h2-red">
        <h1>Commandez à midi, courez ce soir.</h1>
        <p>Plus de 40 000 articles de sport et le stock de votre magasin en direct : votre commande est prête en une heure, à deux pas de chez vous.</p>
        <div class="ctas"><a href="sports/" class="btn btn-light">Voir les sports</a><button class="btn btn-line" data-geo>${I.geo} Trouver mon magasin</button></div>
        <div class="hero-store"><span class="dot"></span><span data-hero-store>Choisissez votre magasin pour voir le stock près de chez vous.</span></div>
        <span class="mark">INTERSPORT</span>
      </div>
    </div>
  </div>
</section>
<div class="promises"><div class="wrap">
  <div class="pr">${I.clock}<div><b>Prêt en 1 h</b><span>en magasin, gratuitement</span></div></div>
  <div class="pr">${I.truck}<div><b>Livraison 48 h</b><span>offerte dès 50 € d'achat</span></div></div>
  <div class="pr">${I.back}<div><b>Retours gratuits</b><span>dans n'importe quel magasin</span></div></div>
  <div class="pr">${I.card}<div><b>Payez en 3 ou 4 fois</b><span>sans frais dès 100 €</span></div></div>
</div></div>
<section class="hello"><div class="hello-red" aria-hidden="true"><svg viewBox="0 0 700 520" preserveAspectRatio="none"><path d="M0 70C120 70 330 30 470 120C560 180 560 300 470 380C380 460 220 520 0 520Z" fill="var(--red)"/></svg></div>
  <div class="wrap hello-in"><div class="hello-big">BONJOUR !</div>
    <div class="hello-txt"><h2>Là où la passion rencontre la performance</h2>
      <p>Bienvenue chez Intersport, une communauté où l'envie de bouger rencontre l'exigence de bien faire. Que vous prépariez votre premier footing ou votre prochain marathon, nous sommes là pour vous équiper et vous conseiller.</p>
      <h3>Plus qu'un magasin, un partenaire</h3>
      <p>Chaque magasin est tenu par un commerçant indépendant qui connaît sa ville et ses clients. Nos vendeurs pratiquent ce qu'ils vous conseillent, nos ateliers entretiennent votre matériel, et le site vous relie à eux en un clic.</p>
      <p class="sign"><b>L'équipe Intersport</b><span class="mark red">INTERSPORT</span></p></div>
  </div></section>
<section class="banner-blue"><div class="wrap bb-in">
  <div class="bb-txt"><span class="bb-pill"></span><h2>Toute la famille s'équipe au même endroit</h2><span class="devise">Ici · Maintenant · Toujours</span></div>
  <div class="bb-photo"><img src="${img('footEnfant', 900)}" alt="Enfants qui jouent au football" loading="lazy"></div>
  ${BADGE('POUR QUI ? · HOMME · FEMME · ENFANT ·', 'bb-badge')}
</div></section>
<section style="padding-top:40px"><div class="wrap">
  <div class="genres">${[['homme', 'ville', 'Homme'], ['femme', 'femme', 'Femme'], ['enfant', 'footEnfant', 'Enfant']].map(([g, p, n]) => `<a class="tile" href="${g}/"><img src="${img(p, 900)}" alt="" loading="lazy"><div><h3>${n}</h3><span>Chaussures, vêtements, matériel</span></div></a>`).join('')}</div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  <div class="sec-hd"><div><h2>Trouvez votre sport</h2><p class="lead">Du premier footing à la saison de ski, nos vendeurs pratiquent ce qu'ils vous conseillent.</p></div><a href="sports/" class="link">Tous les sports</a></div>
  <div class="univ">
    <a href="sports/running/" class="tile big"><img src="${img('trail', 1000)}" alt="" loading="lazy"><div><h3>Running et trail</h3><span>Chaussures, textile, montres</span></div></a>
    <a href="sports/ski/" class="tile"><img src="${img('ski', 800)}" alt="" loading="lazy"><div><h3>Ski</h3><span>Achat et location</span></div></a>
    <a href="sports/velo/" class="tile"><img src="${img('velo', 800)}" alt="" loading="lazy"><div><h3>Vélo</h3><span>Vélos, casques, atelier</span></div></a>
    <a href="sports/football/" class="tile wide"><img src="${img('foot', 1200)}" alt="" loading="lazy"><div><h3>Football</h3><span>Équipez tout le club, maillots floqués en magasin</span></div></a>
  </div>
</div></section>
<section class="products"><div class="wrap">
  <div class="sec-hd"><div><h2>Nos produits</h2><p class="lead">Les meilleures ventes, avec le stock en direct de <b data-mag>votre magasin</b>.</p></div><a href="promotions/" class="link">Voir les promotions</a></div>
  <div class="grid" data-best></div>
  <span class="devise dark">Ici · Maintenant · Toujours</span>
</div></section>
<section class="pill-sec"><div class="wrap"><div class="pill blue">
  <div class="pill-photo"><img src="${img('chaussures', 800)}" alt="Chaussures de running" loading="lazy"></div>
  <div class="pill-txt"><span class="kicker">1 H</span><h2>Retrait en magasin en une heure</h2>
    <ol class="pill-steps"><li><b>Choisissez votre magasin</b> : le stock réel s'affiche sur chaque article.</li><li><b>Commandez et payez en ligne</b> : carte, PayPal, Apple Pay ou en plusieurs fois.</li><li><b>Récupérez sous une heure</b> : un SMS vous prévient dès que c'est prêt.</li></ol>
    <a href="aide/#retrait" class="btn btn-light sm">Comment ça marche</a></div>
  <div class="pill-ring">${BADGE('PRÊT EN 1 H · GRATUIT · SANS COMPTE ·', 'ring1')}</div>
  <span class="devise">Ici<br>Maintenant<br>Toujours</span>
</div></div></section>
<section style="padding-top:0"><div class="wrap">
  <div class="sec-hd"><div><h2>Bien plus qu'un magasin</h2><p class="lead">Nos ateliers entretiennent, réparent et préparent votre matériel. Réservez votre créneau en ligne.</p></div><a class="link" href="services/">Tous les services</a></div>
  <div class="services">
    <div class="svc-main"><img src="${img('velo', 1200)}" alt="" loading="lazy"><h3>Atelier vélo</h3><p>${SERVICES['atelier-velo'].texte}</p><div><a class="btn btn-light" href="services/atelier-velo/">Réserver un créneau</a></div></div>
    <div class="svc-list">${['location-ski', 'entretien-ski', 'flocage'].map(s => `<a class="svc" href="services/${s}/"><span class="ico">${I.clock}</span><span><b>${SERVICES[s].nom}</b><span>${SERVICES[s].prix}</span></span><span class="go">Réserver</span></a>`).join('')}
      <a class="svc" href="clubs/"><span class="ico">${I.user}</span><span><b>Clubs et associations</b><span>Équipement en quantité, devis sous 48 h</span></span><span class="go">Demander un devis</span></a></div>
  </div>
</div></section>
<section class="pill-sec" style="padding-top:0"><div class="wrap"><div class="pill red">
  <div class="pill-photo"><img src="${img('femme', 800)}" alt="Coureuse" loading="lazy"></div>
  <div class="pill-txt"><span class="kicker">CLUB</span><h2>Scannez votre carte, cumulez partout</h2>
    <p>Une seule carte pour vos achats en ligne et en magasin : 1 € dépensé = 1 point, 10 € offerts tous les 1 500 points, ventes privées et -20 % à l'atelier.</p>
    <p class="who-l">Vos points : <b data-pts>1 240</b></p>
    <a class="btn btn-light sm" href="compte/">Rejoindre le club gratuitement</a></div>
  <div class="pill-qr">${FAUX_QR()}<span>QR code d'exemple</span></div>
  <span class="devise">Ici<br>Maintenant<br>Toujours</span>
</div></div></section>
<section class="why"><div class="wrap why-in">
  <div class="why-txt"><h2>Pourquoi nous ?</h2>
    <hr><p>Intersport propose un large choix d'équipements, de vêtements et d'accessoires pour tous les sports : football, basket, running, randonnée, ski. Nos vendeurs pratiquent et vous aident à trouver le produit adapté à votre niveau.</p>
    <hr><p>Nous choisissons des produits solides et sûrs, auprès de grandes marques et avec nos marques maison. Et avec près de 950 magasins reliés au site, vous êtes toujours à deux pas d'un conseil, d'un échange ou d'une réparation.</p>
    <span class="devise dark">Ici · Maintenant · Toujours</span></div>
  <div class="why-vis"><svg class="why-red" viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true"><path d="M90 40C40 40 20 80 20 130V260C20 300 60 320 120 330C260 350 330 420 380 600H600V40Z" fill="var(--red)"/></svg><img src="${img('trail', 900)}" alt="Coureur en plein effort sur un sentier" loading="lazy"><span class="mark">INTERSPORT</span></div>
</div></section>
<section><div class="wrap">
  <div class="sec-hd"><div><h2>Votre magasin, à côté de chez vous</h2><p class="lead">Près de 950 magasins en France. Choisissez le vôtre pour voir le stock et les horaires.</p></div><a class="link" href="magasins/">Tous les magasins</a></div>
  <div class="stores" data-storefinder><div class="st-side"><div class="row"><input class="inp" data-st-q type="search" placeholder="Ville ou code postal" aria-label="Rechercher un magasin"><button class="btn btn-dark sm" data-geo>${I.geo}<span class="sr">Me localiser</span></button></div><div class="st-list" data-st-list></div></div><div class="map">${carteFrance()}</div></div>
</div></section>
<section style="padding-top:0"><div class="wrap"><div class="sec-hd"><h2>Ce que nos clients en disent</h2></div>${avisExemples}</div></section>
${newsletter}`,
});

/* ---------- Listes de produits ---------- */
for (const [g, n] of Object.entries(GENRES)) {
  const ph = { homme: 'ville', femme: 'femme', enfant: 'footEnfant' }[g];
  page({ chemin: `${g}/`, titre: `Articles de sport ${n.toLowerCase()}`, desc: `Chaussures, vêtements et matériel de sport ${n.toLowerCase()}, disponibles dans votre magasin.`, fil: [[n, null]], corps: listing({ genre: g }, `Sport ${n.toLowerCase()}`, `Chaussures, vêtements et matériel ${n === 'Enfant' ? 'pour les enfants' : n.toLowerCase()}, avec le stock de votre magasin.`, ph) });
  for (const [c, cn] of Object.entries(CATS)) {
    page({ chemin: `${g}/${c}/`, titre: `${cn} de sport ${n.toLowerCase()}`, desc: `${cn} de sport ${n.toLowerCase()} : running, randonnée, ski, football…`, fil: [[n, `${g}/`], [cn, null]], corps: listing({ genre: g, cat: c }, `${cn} ${n.toLowerCase()}`, `Toutes nos ${cn.toLowerCase()} ${n.toLowerCase()}, à filtrer par sport, taille, marque et prix.`, null) });
    for (const [s, sv] of Object.entries(SPORTS)) {
      if (!PRODUITS.some(p => p.genre === g && p.cat === c && p.sport === s)) continue;
      page({ chemin: `${g}/${c}/${s}/`, titre: `${cn} de ${sv.nom.toLowerCase()} ${n.toLowerCase()}`, desc: `${cn} de ${sv.nom.toLowerCase()} ${n.toLowerCase()}, en stock dans votre magasin, retrait en 1 h.`, fil: [[n, `${g}/`], [cn, `${g}/${c}/`], [sv.nom, null]], corps: listing({ genre: g, cat: c, sport: s }, `${cn} de ${sv.nom.toLowerCase()} ${n.toLowerCase()}`, sv.texte, null) });
    }
  }
}
page({ chemin: 'sports/', titre: 'Tous les sports', desc: 'Running, randonnée, vélo, ski, football, fitness : tout le matériel de sport près de chez vous.', fil: [['Sports', null]], corps: `
<section class="lhero plain"><div class="wrap"><h1>Tous les sports</h1><p>Choisissez votre pratique : nous avons l'équipement et les conseils qui vont avec.</p></div></section>
<section style="padding-top:0"><div class="wrap genres">${Object.entries(SPORTS).map(([s, v]) => `<a class="tile" href="${s}/"><img src="${img(v.photo, 900)}" alt="" loading="lazy"><div><h3>${v.nom}</h3><span>${v.texte}</span></div></a>`).join('')}</div></section>` });
for (const [s, v] of Object.entries(SPORTS)) page({ chemin: `sports/${s}/`, titre: `Équipement de ${v.nom.toLowerCase()}`, desc: `${v.texte} Retrait gratuit en magasin en 1 h.`, fil: [['Sports', 'sports/'], [v.nom, null]], corps: listing({ sport: s }, v.nom, v.texte, v.photo) });
page({ chemin: 'marques/', titre: 'Nos marques', desc: 'Les grandes marques de sport et nos marques maison, au meilleur prix.', fil: [['Marques', null]], corps: `
<section class="lhero plain"><div class="wrap"><h1>Nos marques</h1><p>Les grandes marques du sport et nos marques maison, pensées pour bien faire à prix juste.</p></div></section>
<section style="padding-top:0"><div class="wrap brands">${Object.entries(MARQUES).map(([s, n]) => `<a class="brand-t" href="${s}/"><b>${n}</b><span>${PRODUITS.filter(p => p.marque === s).length} articles</span></a>`).join('')}</div></section>` });
for (const [s, n] of Object.entries(MARQUES)) page({ chemin: `marques/${s}/`, titre: `${n} : articles de sport`, desc: `Tous les articles ${n} disponibles dans votre magasin.`, fil: [['Marques', 'marques/'], [n, null]], corps: listing({ marque: s }, n, `Tous les articles ${n}, avec le stock de votre magasin.`, null) });
page({ chemin: 'promotions/', titre: 'Soldes et promotions sport', desc: 'Toutes les promotions sport du moment : running, ski, vélo, football.', fil: [['Promotions', null]], corps: listing({ promo: '1' }, 'Promotions', 'Les bonnes affaires du moment, dans la limite des stocks de votre magasin.', null) });
page({ chemin: 'recherche/', titre: 'Recherche', desc: 'Résultats de recherche.', fil: [['Recherche', null]], corps: listing({ search: '1' }, 'Recherche', 'Résultats pour votre recherche.', null) });

/* ---------- Fiches produits ---------- */
const GRILLES = {
  chaussure: ['39', '40', '41', '42', '43', '44', '45', '46'], 'chaussure-enfant': ['28', '30', '32', '34', '36', '38'],
  textile: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], 'textile-enfant': ['6 ans', '8 ans', '10 ans', '12 ans', '14 ans'],
  velo: ['S', 'M', 'L', 'XL'], ski: ['156 cm', '163 cm', '170 cm', '177 cm'], unique: ['Taille unique'],
};
const GUIDES = {
  chaussure: '<table><tr><th>Taille</th><th>39</th><th>40</th><th>41</th><th>42</th><th>43</th><th>44</th><th>45</th><th>46</th></tr><tr><td>Pied (cm)</td><td>24,5</td><td>25,2</td><td>25,9</td><td>26,6</td><td>27,3</td><td>28</td><td>28,7</td><td>29,4</td></tr></table>',
  'chaussure-enfant': '<table><tr><th>Taille</th><th>28</th><th>30</th><th>32</th><th>34</th><th>36</th><th>38</th></tr><tr><td>Pied (cm)</td><td>17,5</td><td>18,8</td><td>20,1</td><td>21,4</td><td>22,7</td><td>24</td></tr></table>',
  textile: '<table><tr><th>Taille</th><th>XS</th><th>S</th><th>M</th><th>L</th><th>XL</th><th>XXL</th></tr><tr><td>Tour de poitrine (cm)</td><td>80-86</td><td>87-93</td><td>94-100</td><td>101-107</td><td>108-114</td><td>115-121</td></tr></table>',
  'textile-enfant': '<table><tr><th>Âge</th><th>6 ans</th><th>8 ans</th><th>10 ans</th><th>12 ans</th><th>14 ans</th></tr><tr><td>Taille de l\'enfant (cm)</td><td>114-120</td><td>126-132</td><td>138-144</td><td>150-156</td><td>162-168</td></tr></table>',
  velo: '<table><tr><th>Taille du cadre</th><th>S</th><th>M</th><th>L</th><th>XL</th></tr><tr><td>Taille du cycliste (cm)</td><td>155-167</td><td>167-177</td><td>177-187</td><td>187-197</td></tr></table>',
  ski: '<table><tr><th>Longueur</th><th>156 cm</th><th>163 cm</th><th>170 cm</th><th>177 cm</th></tr><tr><td>Taille du skieur (cm)</td><td>155-165</td><td>163-172</td><td>170-180</td><td>178-190</td></tr></table>',
  unique: '<p>Article en taille unique.</p>',
};
const COUPE = { energetics: 'Energetics taille normalement.', mckinley: 'McKinley taille un peu petit : prenez une demi-pointure de plus.', nakamura: 'Nakamura : suivez le tableau selon votre taille.', firefly: 'Firefly taille normalement, coupe ample pour porter une sous-couche.', 'pro-touch': 'Pro Touch taille normalement.', tecnopro: 'Tecnopro : taille unique.' };
for (const p of PRODUITS) {
  const sv = SPORTS[p.sport];
  const tailles = GRILLES[p.tailles];
  page({
    chemin: `p/${p.slug}/`, titre: `${p.nom} ${MARQUES[p.marque]}`, desc: `${p.nom} ${MARQUES[p.marque]} à ${eur(p.prix)}. ${p.desc} Retrait gratuit en 1 h en magasin.`,
    fil: [[GENRES[p.genre], `${p.genre}/`], [CATS[p.cat], `${p.genre}/${p.cat}/`], [sv.nom, PRODUITS.some(x => x.genre === p.genre && x.cat === p.cat && x.sport === p.sport) ? `${p.genre}/${p.cat}/${p.sport}/` : null], [p.nom, null]],
    jsonld: [{ '@context': 'https://schema.org', '@type': 'Product', name: p.nom, sku: p.id, brand: { '@type': 'Brand', name: MARQUES[p.marque] }, image: img(p.photo, 1200), description: p.desc, aggregateRating: { '@type': 'AggregateRating', ratingValue: p.note, reviewCount: p.avis }, offers: { '@type': 'Offer', priceCurrency: 'EUR', price: p.prix, availability: 'https://schema.org/InStock', url: `${SITE}p/${p.slug}/` } }],
    corps: `
<div class="wrap pdp" data-pdp="${p.id}">
  <div class="gallery"><img src="${img(p.photo, 1300)}" alt="${esc(p.nom)}"><img src="${img(p.photo, 700, '&h=700&crop=left')}" alt="${esc(p.nom)}, détail" loading="lazy"><img src="${img(p.photo, 700, '&h=700&crop=right')}" alt="${esc(p.nom)}, autre vue" loading="lazy"></div>
  <div class="buy">
    <div><a class="brand" href="../../marques/${p.marque}/">${MARQUES[p.marque]}</a><h1>${esc(p.nom)}</h1><a href="#avis" class="stars"><b>${'★★★★★'.slice(0, Math.round(p.note))}</b> ${String(p.note).replace('.', ',')} sur 5 (${p.avis} avis vérifiés)</a><div class="who">Réf. ${p.id}</div></div>
    <div class="price"><b>${eur(p.prix)}</b>${p.avant ? `<s>${eur(p.avant)}</s><span class="tag st">-${Math.round((1 - p.prix / p.avant) * 100)} %</span>` : ''}</div>
    ${p.prix >= 100 ? `<div class="who">ou 3 fois ${eur(Math.round(p.prix / 3 * 100) / 100)} sans frais</div>` : ''}
    <fieldset class="tl"><legend><b>Choisissez votre taille</b><a href="#guide" class="link sm" data-openguide>Guide des tailles</a></legend><div class="sizes">${tailles.map((t, i) => `<button type="button" class="${tailles.length > 1 && (i + p.avis) % 5 === 0 ? 'out' : ''}" data-t="${t}" aria-pressed="false">${t}</button>`).join('')}</div></fieldset>
    <form class="alerte" data-alerte hidden><p><b>Taille <span data-alerte-t></span> épuisée.</b> Recevez un message dès son retour en stock.</p><div class="row"><input class="inp" type="email" required placeholder="Votre e-mail" aria-label="Votre e-mail"><button class="btn btn-dark sm">M'alerter</button></div><label class="chk"><input type="checkbox" required> J'accepte d'être prévenu(e) par e-mail pour cet article uniquement.</label></form>
    <div class="box">
      <div class="opt"><span class="dot"></span><div><b>Retrait en 1 h, gratuit</b><div data-stock></div><a href="../../magasins/" class="who">Changer de magasin</a></div></div>
      <div class="opt">${I.truck}<div><b>Livraison à domicile en 48 h</b><div class="who">Colissimo, Chronopost ou point relais Mondial Relay. Offerte dès 50 €.</div></div></div>
    </div>
    <div class="row"><button class="btn btn-red grow" data-p-add>Ajouter au panier</button><button class="btn btn-line" data-fav="${p.id}" aria-label="Ajouter à mes envies">${I.heart}</button></div>
    <div class="who">Retour gratuit en magasin sous 30 jours. Paiement sécurisé 3D Secure.</div>
    <div class="acc">
      <details open><summary>Description</summary><p>${esc(p.desc)} Venez l'essayer en magasin : nos vendeurs vous aident à trouver la bonne taille et le bon réglage.</p></details>
      <details id="guide"><summary>Guide des tailles</summary>${GUIDES[p.tailles]}<p>${COUPE[p.marque]}</p></details>
      <details id="avis"><summary>Avis clients (${p.avis})</summary><p><b class="st5">★★★★★</b> « Très bon rapport qualité-prix, conforme à la description. » <span class="who">Avis d'exemple</span></p><p><b class="st5">★★★★☆</b> « Bien, mais je conseille d'essayer en magasin pour la taille. » <span class="who">Avis d'exemple</span></p></details>
    </div>
  </div>
</div>
<section class="wrap" style="padding-top:20px"><h2 style="margin-bottom:28px">Vous aimerez aussi</h2><div class="grid" data-reco="${p.sport}"></div></section>`,
  });
}

/* ---------- Magasins ---------- */
page({ chemin: 'magasins/', titre: 'Trouver un magasin de sport près de chez vous', desc: 'Trouvez le magasin le plus proche : horaires, services, stock et retrait en 1 h.', fil: [['Magasins', null]], corps: `
<section class="lhero plain"><div class="wrap"><h1>Nos magasins</h1><p>Près de 950 magasins en France. Ici, 8 magasins de démonstration pour la maquette.</p></div></section>
<section style="padding-top:0"><div class="wrap"><div class="stores" data-storefinder data-full><div class="st-side"><div class="row"><input class="inp" data-st-q type="search" placeholder="Ville ou code postal" aria-label="Rechercher un magasin"><button class="btn btn-dark sm" data-geo>${I.geo}<span class="sr">Me localiser</span></button></div><div class="st-list" data-st-list></div></div><div class="map">${carteFrance()}</div></div></div></section>` });
for (const [i, m] of MAGASINS.entries()) {
  page({
    chemin: `magasins/${m.slug}/`, titre: `Magasin de sport ${m.ville} : ${m.nom}`, desc: `Magasin ${m.nom} à ${m.ville} : horaires, services (${m.services.map(s => SERVICES[s].nom.toLowerCase()).join(', ')}), retrait en 1 h.`,
    fil: [['Magasins', 'magasins/'], [m.nom, null]],
    jsonld: [{ '@context': 'https://schema.org', '@type': 'SportingGoodsStore', name: `Intersport ${m.nom} (démonstration)`, address: { '@type': 'PostalAddress', streetAddress: m.adr, postalCode: m.cp, addressLocality: m.ville, addressCountry: 'FR' }, geo: { '@type': 'GeoCoordinates', latitude: m.lat, longitude: m.lon }, telephone: m.tel, openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: m.h[0], closes: m.h[1] }] }],
    corps: `
<section class="wrap shop" data-mag-page="${i}">
  <div><h1>${m.nom}</h1><p class="lead">${m.adr}, ${m.cp} ${m.ville}</p>
    <div class="row" style="margin:22px 0"><button class="btn btn-red" data-choose="${i}">Choisir ce magasin</button><a class="btn btn-line" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.ville + ' ' + m.cp)}" target="_blank" rel="noopener">Itinéraire</a><a class="btn btn-line" href="tel:${m.tel.replace(/ /g, '')}">${m.tel}</a></div>
    <div class="cols2"><div class="box"><b>Horaires</b><table class="hrs">${['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'].map(d => `<tr><td>${d}</td><td>${m.h[0].replace(':', ' h ')} - ${m.h[1].replace(':', ' h ')}</td></tr>`).join('')}<tr><td>Dimanche</td><td>Fermé</td></tr></table></div>
    <div class="box"><b>Services du magasin</b><ul class="ul">${m.services.map(s => `<li><a href="../../services/${s}/">${SERVICES[s].nom}</a></li>`).join('')}<li>Retrait en 1 h et retours gratuits</li><li><a href="../../clubs/">Devis clubs et associations</a></li></ul></div></div>
    <h2 style="margin:40px 0 20px;font-size:34px">Les avis sur ce magasin</h2>
    <div class="box"><b class="st5">★★★★★</b> « Équipe très à l'écoute, j'ai trouvé mes chaussures en dix minutes. » <span class="who">Avis d'exemple</span></div>
  </div>
  <div><img class="shop-img" src="${img('magasin', 1000)}" alt="Intérieur d'un magasin de sport (photo provisoire)" loading="lazy"><div class="map small">${carteFrance('carte-' + i)}</div></div>
</section>`,
  });
}

/* ---------- Services ---------- */
page({ chemin: 'services/', titre: 'Services en magasin : atelier vélo, location de ski, flocage', desc: 'Réservez en ligne l\'atelier vélo, la location et l\'entretien de vos skis ou le flocage de vos maillots.', fil: [['Services', null]], corps: `
<section class="lhero"><img src="${img('velo', 1800)}" alt=""><div class="wrap"><h1>Nos services</h1><p>Entretien, location, personnalisation : réservez votre créneau en ligne, nous nous occupons du reste.</p></div></section>
<section><div class="wrap genres">${Object.entries(SERVICES).map(([s, v]) => `<a class="tile" href="${s}/"><img src="${img(v.photo, 900)}" alt="" loading="lazy"><div><h3>${v.nom}</h3><span>${v.prix}</span></div></a>`).join('')}<a class="tile" href="../clubs/"><img src="${img('foot', 900)}" alt="" loading="lazy"><div><h3>Clubs</h3><span>Devis sous 48 h</span></div></a></div></section>` });
for (const [s, v] of Object.entries(SERVICES)) page({
  chemin: `services/${s}/`, titre: `${v.nom} : réservation en ligne`, desc: `${v.nom} dans votre magasin. ${v.prix}. Réservez votre créneau en ligne.`, fil: [['Services', 'services/'], [v.nom, null]], corps: `
<section class="wrap svc-page"><div><img src="${img(v.photo, 1100)}" alt="" class="shop-img"><h1>${v.nom}</h1><p class="lead">${v.texte}</p><div class="cols2" style="margin-top:24px"><div class="box"><b>Tarif</b><p>${v.prix}</p></div><div class="box"><b>Délai</b><p>${v.duree}</p></div></div><p class="who" style="margin-top:14px">Membres de la carte club : -20 % sur les révisions vélo et ski.</p></div>
<div class="box resa-box"><h2 class="cond" style="font-size:34px">Réserver un créneau</h2>${formResa(v.type)}</div></section>`,
});

/* ---------- Clubs (devis) ---------- */
page({ chemin: 'clubs/', titre: 'Équipement pour clubs et associations : demande de devis', desc: 'Maillots floqués, ballons, chaussures en quantité : demandez un devis à votre magasin, réponse sous 48 h.', fil: [['Clubs et associations', null]], corps: `
<section class="wrap svc-page"><div><img src="${img('foot', 1100)}" alt="" class="shop-img"><h1>Clubs et associations</h1><p class="lead">Équipez toute l'équipe en une fois : maillots floqués, ballons, sacs, chaussures. Le magasin le plus proche de votre club prépare un devis et vous répond sous 48 h.</p>
<ul class="ul" style="margin-top:18px"><li>Tarifs dégressifs selon la quantité</li><li>Flocage des noms, numéros et du logo du club</li><li>Livraison au club ou retrait en magasin</li></ul></div>
<form class="box resa-box" data-devis novalidate><h2 class="cond" style="font-size:34px">Demande de devis</h2>
  <label class="lab">Nom du club ou de l'association<input class="inp" name="club" required></label>
  <div class="cols2"><label class="lab">Votre nom<input class="inp" name="nom" required autocomplete="name"></label><label class="lab">Téléphone<input class="inp" name="tel" type="tel" required autocomplete="tel"></label></div>
  <label class="lab">E-mail<input class="inp" name="email" type="email" required autocomplete="email"></label>
  <div class="cols2"><label class="lab">Sport<select class="inp" name="sport">${Object.values(SPORTS).map(v => `<option>${v.nom}</option>`).join('')}<option>Autre</option></select></label><label class="lab">Nombre de joueurs<input class="inp" name="qte" type="number" min="1" value="15"></label></div>
  <label class="lab">Magasin le plus proche du club<select class="inp" name="mag" data-select-mag>${MAGASINS.map((m, i) => `<option value="${i}">${m.nom}</option>`).join('')}</select></label>
  <label class="lab">Votre besoin<textarea class="inp" name="besoin" rows="4" required placeholder="Ex. 15 maillots domicile floqués, 15 shorts, 5 ballons taille 5"></textarea></label>
  <label class="chk"><input type="checkbox" required> J'accepte que mes coordonnées soient transmises au magasin choisi pour traiter ma demande (voir la <a href="../confidentialite/">politique de confidentialité</a>).</label>
  <button class="btn btn-red full">Envoyer ma demande</button><p class="form-msg" aria-live="polite"></p>
</form></section>` });

/* ---------- Panier et commande ---------- */
page({ chemin: 'panier/', titre: 'Mon panier et ma commande', desc: 'Finalisez votre commande : retrait en 1 h ou livraison.', fil: [['Panier', null]], classe: 'checkout', corps: `
<section class="wrap co" data-checkout>
  <div>
    <ol class="co-steps" aria-label="Étapes"><li data-s="1" class="on">Panier</li><li data-s="2">Retrait ou livraison</li><li data-s="3">Coordonnées</li><li data-s="4">Paiement</li></ol>
    <div class="co-p" data-p="1"><h1 class="cond">Mon panier</h1><div data-co-lines></div><button class="btn btn-red" data-next="2">Continuer</button></div>
    <div class="co-p" data-p="2" hidden><h1 class="cond">Retrait ou livraison</h1>
      <div class="mode big"><label><input type="radio" name="mode" value="retrait" checked><span><b>Retrait en magasin en 1 h</b>Gratuit. Prêt en 1 h si tout est en stock, sinon sous 48 h.</span></label><label><input type="radio" name="mode" value="livraison"><span><b>Livraison</b>Offerte dès 50 €, sinon 4,99 €.</span></label></div>
      <div data-m="retrait"><label class="lab">Magasin de retrait<select class="inp" data-select-mag>${MAGASINS.map((m, i) => `<option value="${i}">${m.nom}</option>`).join('')}</select></label><div data-co-stock class="who"></div></div>
      <div data-m="livraison" hidden><fieldset class="lab"><legend>Transporteur</legend><label class="chk"><input type="radio" name="tr" value="Colissimo" checked> Colissimo, à domicile en 48 h</label><label class="chk"><input type="radio" name="tr" value="Chronopost"> Chronopost, à domicile le lendemain (+5 €)</label><label class="chk"><input type="radio" name="tr" value="Mondial Relay"> Mondial Relay, en point relais en 3 à 5 jours</label></fieldset>
        <label class="lab">Adresse<input class="inp" name="adr" autocomplete="street-address"></label><div class="cols2"><label class="lab">Code postal<input class="inp" name="cp" autocomplete="postal-code"></label><label class="lab">Ville<input class="inp" name="ville" autocomplete="address-level2"></label></div></div>
      <div class="row"><button class="btn btn-line" data-next="1">Retour</button><button class="btn btn-red" data-next="3">Continuer</button></div></div>
    <form class="co-p" data-p="3" hidden data-coords><h1 class="cond">Vos coordonnées</h1><p class="who">Pas besoin de créer un compte. <a href="../compte/">Se connecter</a> pour cumuler vos points.</p>
      <div class="cols2"><label class="lab">Prénom<input class="inp" required autocomplete="given-name" name="prenom"></label><label class="lab">Nom<input class="inp" required autocomplete="family-name" name="nom"></label></div>
      <label class="lab">E-mail<input class="inp" type="email" required autocomplete="email" name="email"></label>
      <label class="lab">Téléphone mobile (SMS quand c'est prêt)<input class="inp" type="tel" required autocomplete="tel" name="tel"></label>
      <div class="row"><button type="button" class="btn btn-line" data-next="2">Retour</button><button class="btn btn-red">Continuer</button></div></form>
    <div class="co-p" data-p="4" hidden><h1 class="cond">Paiement</h1>
      <div class="mode big pay-m"><label><input type="radio" name="pay" value="Carte bancaire" checked><span><b>Carte bancaire</b>CB, Visa, Mastercard</span></label><label><input type="radio" name="pay" value="PayPal"><span><b>PayPal</b></span></label><label><input type="radio" name="pay" value="Apple Pay"><span><b>Apple Pay</b></span></label><label data-3x><input type="radio" name="pay" value="3 fois sans frais"><span><b>3 ou 4 fois sans frais</b>Dès 100 € d'achat</span></label></div>
      <p class="who">Maquette : aucun paiement réel. Sur le vrai site, vous seriez redirigé vers la page sécurisée de la banque (3D Secure, norme PCI-DSS) : aucune donnée de carte n'est saisie ici.</p>
      <label class="chk"><input type="checkbox" data-cgv> J'ai lu et j'accepte les <a href="../cgv/" target="_blank">conditions générales de vente</a>.</label>
      <div class="row"><button class="btn btn-line" data-next="3">Retour</button><button class="btn btn-red" data-pay>Payer <span data-co-total></span></button></div></div>
    <div class="co-p" data-p="5" hidden><h1 class="cond">Merci, c'est commandé</h1><div data-co-done></div><a class="btn btn-red" href="../">Retour à l'accueil</a></div>
  </div>
  <aside class="box co-sum"><b>Récapitulatif</b><div data-co-sum></div></aside>
</section>` });

/* ---------- Compte ---------- */
page({ chemin: 'compte/', titre: 'Mon compte et ma carte club', desc: 'Votre carte club, vos commandes web et magasin, vos envies et vos alertes.', fil: [['Mon compte', null]], corps: `
<section class="wrap acct" data-account>
  <div data-out><h1>Mon compte</h1><p class="lead">Une seule carte pour vos achats en ligne et en magasin. Pas de mot de passe : on vous envoie un lien de connexion par e-mail.</p>
    <form class="box resa-box" data-login style="margin-top:24px;max-width:520px"><label class="lab">Prénom<input class="inp" name="prenom" required autocomplete="given-name"></label><label class="lab">E-mail<input class="inp" type="email" name="email" required autocomplete="email"></label><label class="chk"><input type="checkbox" name="news"> Je souhaite recevoir les offres par e-mail (facultatif)</label><button class="btn btn-red full">Recevoir mon lien de connexion</button><p class="who">Maquette : la connexion est simulée, aucune donnée ne quitte votre navigateur.</p></form></div>
  <div data-in hidden>
    <div class="acct-hd"><h1>Bonjour <span data-prenom></span></h1><button class="btn btn-line sm" data-logout>Se déconnecter</button></div>
    <div class="acct-g">
      <div class="cardvis flat"><div class="top"><span>INTERSPORT</span><span>CLUB</span></div><div class="pts"><div class="o">Vos points</div><b data-pts>0</b><div class="o" data-pts-next></div></div></div>
      <div class="box"><b>Mon magasin</b><p data-mag-full></p><a class="link sm" href="../magasins/">Changer</a></div>
    </div>
    <div class="tabs" role="tablist"><button role="tab" class="on" data-tab="cmd">Commandes et tickets</button><button role="tab" data-tab="env">Mes envies</button><button role="tab" data-tab="rdv">Rendez-vous</button><button role="tab" data-tab="don">Mes données</button></div>
    <div data-tp="cmd"></div><div data-tp="env" hidden class="grid g3"></div><div data-tp="rdv" hidden></div>
    <div data-tp="don" hidden class="box"><p>Conformément au RGPD, vous pouvez télécharger ou supprimer vos données à tout moment.</p><div class="row" style="margin-top:14px"><button class="btn btn-line sm" data-export>Télécharger mes données</button><button class="btn btn-line sm" data-delete>Supprimer mon compte</button></div></div>
  </div>
</section>` });

/* ---------- Aide ---------- */
const faq = [
  ['retrait', 'Comment fonctionne le retrait en 1 h ?', 'Choisissez votre magasin, commandez et payez en ligne. Si tous les articles sont en stock dans ce magasin, la commande est prête en 1 h pendant les heures d\'ouverture et vous recevez un SMS. Sinon, elle est prête sous 48 h.'],
  ['livraison', 'Quels sont les délais et frais de livraison ?', 'Livraison en 48 h avec Colissimo, le lendemain avec Chronopost, ou en 3 à 5 jours en point relais Mondial Relay. Offerte dès 50 € d\'achat, sinon 4,99 €.'],
  ['retours', 'Comment retourner ou échanger un article ?', 'Vous avez 30 jours. Le plus simple : rapportez l\'article dans n\'importe quel magasin, c\'est gratuit et immédiat. Vous pouvez aussi faire un retour par La Poste depuis votre compte.'],
  ['paiement', 'Quels moyens de paiement acceptez-vous ?', 'Carte bancaire, PayPal, Apple Pay, et paiement en 3 ou 4 fois sans frais dès 100 €. Les paiements sont sécurisés (3D Secure).'],
  ['taille', 'Comment choisir ma taille ?', 'Chaque fiche produit a un guide des tailles par marque et par type d\'article. En cas de doute, faites-vous conseiller en magasin.'],
  ['fidelite', 'Comment fonctionne la carte club ?', '1 € dépensé = 1 point, en ligne comme en magasin. Tous les 1 500 points, vous recevez un bon de 10 €. La carte est gratuite.'],
  ['compte', 'Dois-je créer un compte pour commander ?', 'Non. Le compte sert seulement à cumuler vos points et à retrouver vos commandes.'],
];
page({ chemin: 'aide/', titre: 'Aide et questions fréquentes', desc: 'Retrait en 1 h, livraison, retours, paiement, tailles : toutes les réponses.', fil: [['Aide', null]], corps: `
<section class="lhero plain"><div class="wrap"><h1>Comment pouvons-nous vous aider ?</h1><p>Les réponses aux questions les plus fréquentes, le suivi de commande et le contact du service client.</p></div></section>
<section class="wrap help" style="padding-top:0">
  <div class="acc faq">${faq.map(([id, q, r]) => `<details id="${id}"><summary>${q}</summary><p>${r}</p></details>`).join('')}</div>
  <div>
    <form class="box resa-box" id="suivi" data-suivi><h2 class="cond" style="font-size:30px">Suivre ma commande</h2><label class="lab">Numéro de commande<input class="inp" name="num" placeholder="IS-123456" required></label><button class="btn btn-dark full">Voir le suivi</button><p class="form-msg" aria-live="polite"></p></form>
    <form class="box resa-box" style="margin-top:18px" data-contact><h2 class="cond" style="font-size:30px">Écrire au service client</h2><label class="lab">E-mail<input class="inp" type="email" required></label><label class="lab">Message<textarea class="inp" rows="4" required></textarea></label><button class="btn btn-dark full">Envoyer</button><p class="who">Réponse sous 24 h ouvrées. Ou utilisez l'aide en ligne en bas à droite.</p><p class="form-msg" aria-live="polite"></p></form>
  </div>
</section>` });

/* ---------- À propos ---------- */
page({ chemin: 'a-propos/', titre: 'La coopérative Intersport', desc: 'Intersport est une coopérative de commerçants indépendants présente en France depuis 1968.', fil: [['La coopérative', null]], corps: `
<section class="lhero"><img src="${img('magasin', 1800)}" alt=""><div class="wrap"><h1>Une coopérative de commerçants</h1><p>Chaque magasin appartient à un commerçant indépendant qui connaît sa ville et ses clients.</p></div></section>
<section><div class="wrap about">
  <div><h2>Depuis 1968</h2><p class="lead" style="margin-top:14px">Intersport est présent en France depuis 1968. Nos associés tiennent leur magasin, choisissent leur équipe et décident ensemble des grandes orientations de l'enseigne.</p><p class="lead" style="margin-top:14px">Nous proposons les grandes marques du sport et nos marques maison (Energetics, McKinley, Nakamura, Firefly, Pro Touch, Tecnopro), avec un vrai service : conseil, atelier, location.</p></div>
  <div class="kpis"><div><b>environ 950</b><span>magasins en France</span></div><div><b>1968</b><span>arrivée en France</span></div><div><b>environ 15 000</b><span>personnes dans le réseau</span></div><div><b>6</b><span>marques maison</span></div></div>
</div></section>` });

/* ---------- Pages légales ---------- */
const legal = (chemin, titre, corps) => page({ chemin, titre, desc: titre, fil: [[titre, null]], corps: `<section class="wrap prose"><h1>${titre}</h1><p class="note">Maquette étudiante : textes d'exemple, à remplacer par les versions fournies et validées par le service juridique (cahier des charges, question 24).</p>${corps}</section>` });
legal('mentions-legales/', 'Mentions légales', `
<h2>Éditeur du site</h2><p>INTERSPORT FRANCE, société anonyme coopérative de commerçants détaillants à capital variable, au capital de 9 500 000 €. 2 rue Victor Hugo, BP 500, 91164 Longjumeau. SIRET 964 201 123 00020.</p>
<h2>Directeur de la publication</h2><p>Philippe Muhr.</p>
<h2>Hébergeur</h2><p>NBS System, hébergeur du site intersport.fr.</p>
<h2>Cette maquette</h2><p>Cette page fait partie d'une maquette réalisée dans le cadre d'un projet étudiant (BUT Techniques de commercialisation). Elle n'est ni éditée ni validée par Intersport France. Photos : Unsplash (licence libre).</p>`);
legal('cgv/', 'Conditions générales de vente', `
<h2>1. Objet</h2><p>Les présentes conditions s'appliquent aux commandes passées sur le site, en livraison ou en retrait en magasin.</p>
<h2>2. Prix</h2><p>Les prix sont indiqués en euros toutes taxes comprises, hors frais de livraison éventuels indiqués avant le paiement.</p>
<h2>3. Commande et paiement</h2><p>La commande est confirmée après paiement par carte bancaire, PayPal, Apple Pay ou paiement en plusieurs fois. Les paiements sont sécurisés par 3D Secure.</p>
<h2>4. Retrait et livraison</h2><p>Retrait gratuit en magasin, en 1 h si les articles sont en stock. Livraison en 48 h, offerte dès 50 €.</p>
<h2>5. Droit de rétractation et retours</h2><p>Vous disposez de 14 jours légaux, portés à 30 jours, pour retourner un article. Le retour en magasin est gratuit.</p>
<h2>6. Garanties</h2><p>Les articles bénéficient de la garantie légale de conformité et de la garantie des vices cachés.</p>
<h2>7. Médiation</h2><p>En cas de litige, vous pouvez recourir gratuitement à un médiateur de la consommation.</p>`);
legal('confidentialite/', 'Politique de confidentialité', `
<h2>Données collectées</h2><p>Coordonnées (nom, e-mail, téléphone, adresse) pour traiter les commandes, les rendez-vous, les demandes de devis et la carte club. Historique d'achat pour la carte club.</p>
<h2>Finalités et bases légales</h2><p>Exécution de la commande (contrat), carte club (contrat), newsletter (consentement), mesure d'audience (consentement), demandes de devis (mesures précontractuelles).</p>
<h2>Durée de conservation</h2><p>Données clients : 3 ans après le dernier achat. Données de prospection : 3 ans après le dernier contact. Factures : 10 ans.</p>
<h2>Hébergement</h2><p>Les données sont stockées dans l'Union européenne.</p>
<h2>Vos droits</h2><p>Accès, rectification, effacement, portabilité, opposition : depuis votre compte (rubrique « Mes données ») ou par e-mail. Vous pouvez saisir la CNIL.</p>
<h2 id="cookies">Cookies</h2><p>Cookies nécessaires (panier, magasin choisi) : sans consentement. Mesure d'audience (Google Analytics) et publicité : seulement après votre accord, que vous pouvez retirer à tout moment avec le lien « Gérer les cookies » en bas de page. Refuser est aussi simple qu'accepter.</p>
<p><button class="btn btn-line sm" data-cookies>Gérer mes cookies</button></p>`);

/* ---------- Données pour le navigateur ---------- */
fs.mkdirSync(path.join(ROOT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'assets', 'data.js'), `// Généré par _build/build.mjs : données fictives de la maquette.\nwindow.IS = ${JSON.stringify({ PHOTOS, SPORTS, GENRES, CATS, MARQUES, PRODUITS, MAGASINS: MAGASINS.map(({ slug, nom, ville, cp, adr, lat, lon, h, tel, x, y, services }) => ({ slug, nom, ville, cp, adr, lat, lon, h, tel, x, y, services })), SERVICES, GRILLES })};\n`);
console.log(`${pagesFaites} pages générées`);
