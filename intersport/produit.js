document.addEventListener('DOMContentLoaded', () => {
  const id = new URLSearchParams(location.search).get('id');
  const p = PRODUITS.find(x => x.id === id) || PRODUITS[0];
  const chaussure = /Chaussures/.test(p.nom);
  const tailles = chaussure ? ['39', '40', '41', '42', '43', '44', '45', '46']
    : /Vélo de/.test(p.nom) ? ['S', 'M', 'L', 'XL']
    : p.sport === 'ski' ? ['156', '163', '170', '177'] : ['XS', 'S', 'M', 'L', 'XL'];
  let taille = null;
  document.title = p.nom + ', maquette Intersport (projet étudiant)';
  $('#cr-nom').textContent = p.nom;
  $('#cr-sport').textContent = { running: 'Running', velo: 'Vélo', ski: 'Ski', foot: 'Football' }[p.sport];
  $('#p-marque').textContent = p.marque;
  $('#p-nom').textContent = p.nom;
  $('#p-note').innerHTML = `<b>${'★★★★★'.slice(0, Math.round(p.note))}</b> ${String(p.note).replace('.', ',')} sur 5 (${p.avis} avis)`;
  $('#p-prix').innerHTML = `<b>${eur(p.prix)}</b>${p.avant ? `<s>${eur(p.avant)}</s><span class="tag" style="position:static">-${Math.round((1 - p.prix / p.avant) * 100)} %</span>` : ''}`;
  $('#gal').innerHTML = `<img src="${U(p.img, 1300)}" alt="${p.nom}"><img src="${U(p.img, 700)}&h=700&crop=left" alt=""><img src="${U(p.img, 700)}&h=700&crop=right" alt="">`;
  $('#p-desc').textContent = `${p.nom}, de la marque ${p.marque}. Pensé pour une pratique régulière, avec un bon équilibre entre confort, maintien et solidité. Venez l'essayer dans votre magasin : nos vendeurs vous aident à trouver la bonne taille et le bon réglage. (Texte d'exemple pour la maquette.)`;
  $('#tailles').innerHTML = tailles.map((t, i) => `<button class="${(i + p.avis) % 5 === 0 ? 'out' : ''}" data-t="${t}">${t}</button>`).join('');
  $('#tailles').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('out')) return toast('Taille épuisée : une alerte retour en stock est possible');
    taille = b.dataset.t; $$('#tailles button').forEach(x => x.classList.toggle('on', x === b));
  });
  $('#lien-guide').addEventListener('click', () => { $('#guide').open = true; });
  const st = () => { $('#p-stock').innerHTML = stockLabel(p); };
  st(); document.addEventListener('magasin', st);
  $('#p-add').addEventListener('click', () => (taille ? ajouter(p.id, taille) : toast('Choisissez votre taille')));
  const fav = $('#p-fav');
  fav.textContent = favoris.includes(p.id) ? '♥' : '♡';
  fav.addEventListener('click', () => {
    favoris = favoris.includes(p.id) ? favoris.filter(x => x !== p.id) : [...favoris, p.id];
    put('is-fav', favoris); fav.textContent = favoris.includes(p.id) ? '♥' : '♡';
    toast(favoris.includes(p.id) ? 'Ajouté à vos envies' : 'Retiré de vos envies');
  });
  $('#reco').innerHTML = PRODUITS.filter(x => x.id !== p.id).slice(0, 4).map(x => `<a class="card" href="produit.html?id=${x.id}"><div class="ph"><img src="${U(x.img, 600)}" alt="${x.nom}" loading="lazy"></div><div class="bd"><span class="brand">${x.marque}</span><h3>${x.nom}</h3><div class="price"><b>${eur(x.prix)}</b></div>${stockLabel(x)}</div></a>`).join('');
});
