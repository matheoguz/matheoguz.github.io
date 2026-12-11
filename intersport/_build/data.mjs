// Données de la maquette : TOUT est fictif (produits, prix, stocks, magasins, avis).
export const PHOTOS = {
  // Photos Unsplash (licence gratuite), trouvées et vérifiées une par une
  hero: 'photo-1760715651666-c3e408bfdda7',       // randonneur en montagne (Grand Teton)
  homme: 'photo-1774719194893-a8e7f20363b1',      // homme qui court
  femme: 'photo-1706459418431-f68031d1b006',      // femme qui court en ville
  enfant: 'photo-1502086223501-7ea6ecd79368',     // enfants qui jouent au ballon
  running: 'photo-1760315972424-1637530daead',    // coureurs en course
  randonnee: 'photo-1551632811-561732d1e306',     // randonneurs en Patagonie
  velo: 'photo-1534787238916-9ba6764efd4f',       // cycliste sur route en forêt
  ski: 'photo-1735749328571-a705c1de6cdd',        // skieur sur piste
  football: 'photo-1431324155629-1a6deb1dec8d',   // match de football
  fitness: 'photo-1517836357463-d25dfeac3438',    // salle de sport
  atelier: 'photo-1678094583761-acfed21a8ad7',    // réparation de vélo en atelier
  locationSki: 'photo-1754583340212-5bddfda09f7e',// matériel de ski au mur
  entretienSki: 'photo-1758631130768-f9f77f8a4def',// fartage de ski
  flocage: 'photo-1783636748466-123b9c5b8f7f',    // maillots suspendus
  clubs: 'photo-1752681304960-bd4e018a04bb',      // équipe de foot
  magasin1: 'photo-1760302318631-a8d342cd4951',   // rayon chaussures
  magasin2: 'photo-1768145488790-185e20abfd08',   // rayon vêtements
  magasin3: 'photo-1762971812776-2d7c3911f876',   // présentoir en magasin
  retrait: 'photo-1753161028463-62a316670f2d',    // remise d'un sac au client
  carte: 'photo-1599050751795-6cdaafbc2319',      // paiement avec le téléphone
  chaussures: 'photo-1562183241-b937e95585b6',    // chaussures de running
  trail: 'photo-1760715651666-c3e408bfdda7',
  rando: 'photo-1551632811-561732d1e306',
  footEnfant: 'photo-1502086223501-7ea6ecd79368',
  foot: 'photo-1431324155629-1a6deb1dec8d',
  ville: 'photo-1774719194893-a8e7f20363b1',
  magasin: 'photo-1760302318631-a8d342cd4951',
};

export const SPORTS = {
  running: { nom: 'Running', photo: 'running', texte: 'Chaussures, textile et accessoires pour courir sur route ou sur sentier.' },
  randonnee: { nom: 'Randonnée', photo: 'randonnee', texte: 'Chaussures, sacs et vestes pour marcher en montagne comme en forêt.' },
  velo: { nom: 'Vélo', photo: 'velo', texte: 'Vélos de route, VTT, casques et accessoires, entretenus dans nos ateliers.' },
  ski: { nom: 'Ski', photo: 'ski', texte: 'Skis, chaussures et vêtements chauds, à acheter ou à louer.' },
  football: { nom: 'Football', photo: 'football', texte: 'Chaussures, maillots et ballons pour les joueurs et les clubs.' },
  fitness: { nom: 'Fitness', photo: 'fitness', texte: 'Matériel pour s\'entraîner à la maison ou en salle.' },
};

export const GENRES = { homme: 'Homme', femme: 'Femme', enfant: 'Enfant' };
export const CATS = { chaussures: 'Chaussures', textile: 'Vêtements', materiel: 'Matériel' };

export const MARQUES = {
  energetics: 'Energetics', mckinley: 'McKinley', nakamura: 'Nakamura',
  firefly: 'Firefly', 'pro-touch': 'Pro Touch', tecnopro: 'Tecnopro',
};

// tailles : type de grille (chaussure, chaussure-enfant, textile, textile-enfant, velo, ski, unique)
const P = (id, nom, marque, genre, cat, sport, prix, avant, note, avis, photo, tailles, stock, desc) =>
  ({ id, slug: `${slugify(nom)}-${id}`, nom, marque, genre, cat, sport, prix, avant, note, avis, photo, tailles, stock, desc });

export const PRODUITS = [
  P('RN1001', 'Chaussures de running Pulse 3 homme', 'energetics', 'homme', 'chaussures', 'running', 79.99, 99.99, 4.6, 312, 'photo-1562183241-b937e95585b6', 'chaussure', [6, 2, 0, 9, 4, 3, 5, 1], 'Amorti souple et semelle durable pour courir jusqu\'à trois fois par semaine sur route.'),
  P('RN1002', 'Chaussures de running Pulse 3 femme', 'energetics', 'femme', 'chaussures', 'running', 79.99, 99.99, 4.7, 254, 'photo-1759476530394-4742b638be41', 'chaussure', [4, 0, 3, 5, 2, 6, 1, 0], 'La même chaussure que la version homme, avec une forme adaptée au pied féminin.'),
  P('RN1003', 'Chaussures de trail Ridge GTX femme', 'mckinley', 'femme', 'chaussures', 'running', 119.99, null, 4.7, 188, 'photo-1793415486840-34ffd80b1dd3', 'chaussure', [3, 0, 5, 1, 7, 2, 0, 4], 'Accroche sur terrain gras et membrane imperméable pour les sorties sous la pluie.'),
  P('RN1004', 'Veste de running coupe-vent Air femme', 'energetics', 'femme', 'textile', 'running', 44.99, null, 4.3, 141, 'photo-1774791581006-82c995251341', 'textile', [0, 5, 3, 2, 0, 4, 2, 1], 'Légère et compacte, elle se range dans sa propre poche. Bandes réfléchissantes.'),
  P('RN1005', 'T-shirt de running respirant homme', 'energetics', 'homme', 'textile', 'running', 14.99, 19.99, 4.4, 402, 'photo-1787155609028-37588498f2ae', 'textile', [12, 8, 15, 10, 6, 9, 11, 7], 'Tissu qui sèche vite, coutures plates pour éviter les frottements.'),
  P('RD2001', 'Chaussures de randonnée Trekker Mid homme', 'mckinley', 'homme', 'chaussures', 'randonnee', 89.99, null, 4.5, 221, 'photo-1788070637551-24858fcf50b5', 'chaussure', [5, 3, 2, 0, 6, 1, 4, 3], 'Tige montante pour bien tenir la cheville, semelle crantée pour les chemins de pierre.'),
  P('RD2002', 'Sac à dos de randonnée Trail 30 L', 'mckinley', 'homme', 'materiel', 'randonnee', 54.99, 64.99, 4.6, 96, 'photo-1509762774605-f07235a08f1f', 'unique', [3, 4, 2, 1, 5, 0, 2, 3], 'Dos ventilé, ceinture rembourrée et housse de pluie intégrée.'),
  P('VL3001', 'Vélo de route Carbon Sprint 105', 'nakamura', 'homme', 'materiel', 'velo', 1299, null, 4.8, 64, 'photo-1786916901401-338c6ce2e6de', 'velo', [1, 2, 0, 0, 3, 1, 0, 2], 'Cadre carbone léger, transmission 22 vitesses. Réglage offert à l\'atelier du magasin.'),
  P('VL3002', 'Casque vélo Urban MIPS adulte', 'nakamura', 'femme', 'materiel', 'velo', 59.99, null, 4.6, 83, 'photo-1702693008936-112724759019', 'textile', [5, 3, 1, 4, 0, 2, 3, 1], 'Protection MIPS contre les chocs en rotation, éclairage arrière intégré.'),
  P('VL3003', 'VTT enfant Rockrider 24 pouces', 'nakamura', 'enfant', 'materiel', 'velo', 279, 329, 4.5, 58, 'photo-1773521478765-3bfd7d398456', 'unique', [2, 1, 3, 0, 2, 1, 1, 0], 'Pour les 8 à 12 ans : fourche suspendue, 8 vitesses, freins faciles à serrer.'),
  P('SK4001', 'Pack skis All Mountain 78 + fixations', 'firefly', 'homme', 'materiel', 'ski', 349, 429, 4.5, 97, 'photo-1759938049570-dd3f0c2f9c8d', 'ski', [4, 6, 2, 0, 8, 1, 0, 5], 'Ski polyvalent pour progresser sur toutes les pistes. Fixations réglées en magasin.'),
  P('SK4002', 'Veste de ski Alpine imperméable femme', 'firefly', 'femme', 'textile', 'ski', 129.99, 159.99, 4.6, 134, 'photo-1614270262860-f20d4c6ab4f9', 'textile', [3, 2, 4, 1, 6, 0, 2, 3], 'Imperméable 10 000 mm, capuche compatible casque, poche forfait.'),
  P('SK4003', 'Combinaison de ski enfant Snowy', 'firefly', 'enfant', 'textile', 'ski', 69.99, null, 4.7, 77, 'photo-1699516781997-21beee06a67f', 'textile-enfant', [5, 3, 0, 4, 7, 2, 3, 1], 'Chaude et imperméable, avec guêtres anti-neige et bandes réfléchissantes.'),
  P('FT5001', 'Maillot de foot enfant Club 24', 'pro-touch', 'enfant', 'textile', 'football', 19.99, null, 4.4, 540, 'photo-1693683224122-0a8e206f248d', 'textile-enfant', [24, 12, 30, 8, 15, 10, 18, 9], 'Maillot léger, flocage du nom et du numéro possible en magasin.'),
  P('FT5002', 'Chaussures de foot Strike FG junior', 'pro-touch', 'enfant', 'chaussures', 'football', 34.99, 39.99, 4.5, 267, 'photo-1791797248947-3a2d1ef86a12', 'chaussure-enfant', [7, 0, 4, 6, 2, 3, 5, 2], 'Crampons moulés pour terrain sec, fermeture à lacets renforcée.'),
  P('FT5003', 'Ballon de football Match taille 5', 'pro-touch', 'homme', 'materiel', 'football', 24.99, null, 4.6, 189, 'photo-1769356636430-e04718f78ee8', 'unique', [20, 14, 9, 11, 16, 8, 12, 10], 'Ballon cousu machine, rebond régulier sur herbe et synthétique.'),
  P('FN6001', 'Kit haltères réglables 20 kg', 'tecnopro', 'homme', 'materiel', 'fitness', 49.99, 59.99, 4.4, 156, 'photo-1703668984128-b506579acdd2', 'unique', [6, 4, 0, 3, 5, 2, 1, 4], 'Deux haltères avec disques de 1,25 à 2,5 kg et barre de liaison.'),
  P('FN6002', 'Legging de fitness gainant femme', 'energetics', 'femme', 'textile', 'fitness', 24.99, null, 4.5, 298, 'photo-1762331660576-cbf66a7db84d', 'textile', [9, 6, 7, 4, 8, 5, 6, 3], 'Taille haute, tissu opaque et extensible, poche pour le téléphone.'),
];

// Magasins de démonstration (noms et adresses fictifs, coordonnées approximatives de la ville)
export const MAGASINS = [
  { slug: 'lyon-part-dieu', nom: 'Lyon Part-Dieu', ville: 'Lyon', cp: '69003', adr: 'Centre commercial de démonstration', lat: 45.76, lon: 4.86, h: ['10:00', '20:00'], tel: '04 00 00 00 01', services: ['atelier-velo', 'flocage'] },
  { slug: 'paris-la-defense', nom: 'Paris La Défense', ville: 'Puteaux', cp: '92800', adr: 'Centre commercial de démonstration', lat: 48.89, lon: 2.24, h: ['10:00', '20:30'], tel: '01 00 00 00 02', services: ['atelier-velo', 'flocage'] },
  { slug: 'bordeaux-merignac', nom: 'Bordeaux Mérignac', ville: 'Mérignac', cp: '33700', adr: 'Zone commerciale de démonstration', lat: 44.84, lon: -0.65, h: ['09:30', '20:00'], tel: '05 00 00 00 03', services: ['atelier-velo', 'location-ski', 'entretien-ski'] },
  { slug: 'lille-englos', nom: 'Lille Englos', ville: 'Englos', cp: '59320', adr: 'Zone commerciale de démonstration', lat: 50.63, lon: 2.96, h: ['09:30', '20:00'], tel: '03 00 00 00 04', services: ['atelier-velo', 'flocage'] },
  { slug: 'grenoble-echirolles', nom: 'Grenoble Échirolles', ville: 'Échirolles', cp: '38130', adr: 'Zone commerciale de démonstration', lat: 45.15, lon: 5.72, h: ['09:30', '19:30'], tel: '04 00 00 00 05', services: ['atelier-velo', 'location-ski', 'entretien-ski', 'flocage'] },
  { slug: 'marseille-la-valentine', nom: 'Marseille La Valentine', ville: 'Marseille', cp: '13011', adr: 'Centre commercial de démonstration', lat: 43.29, lon: 5.48, h: ['10:00', '20:00'], tel: '04 00 00 00 06', services: ['atelier-velo', 'flocage'] },
  { slug: 'nantes-atlantis', nom: 'Nantes Atlantis', ville: 'Saint-Herblain', cp: '44800', adr: 'Centre commercial de démonstration', lat: 47.22, lon: -1.63, h: ['09:30', '20:00'], tel: '02 00 00 00 07', services: ['atelier-velo', 'location-ski'] },
  { slug: 'strasbourg-vendenheim', nom: 'Strasbourg Vendenheim', ville: 'Vendenheim', cp: '67550', adr: 'Zone commerciale de démonstration', lat: 48.67, lon: 7.71, h: ['09:30', '19:30'], tel: '03 00 00 00 08', services: ['atelier-velo', 'location-ski', 'entretien-ski'] },
];

export const SERVICES = {
  'atelier-velo': { nom: 'Atelier vélo', photo: 'atelier', prix: 'Révision à partir de 39 €', duree: 'Prêt le jour même si déposé avant 11 h', texte: 'Révision complète, réglage des freins et des vitesses, changement de pneus et de chambres à air. Nos techniciens vérifient aussi la sécurité de votre vélo avant de vous le rendre.', type: 'Révision vélo' },
  'location-ski': { nom: 'Location de skis', photo: 'locationSki', prix: 'À partir de 12 € par jour', duree: 'Matériel prêt au retrait', texte: 'Skis, chaussures et bâtons réglés à votre poids et à votre niveau. Réservez en ligne, récupérez votre matériel en magasin et rendez-le à la fin du séjour.', type: 'Location de skis' },
  'entretien-ski': { nom: 'Entretien des skis', photo: 'entretienSki', prix: 'Affûtage et fartage 29 €', duree: 'Prêt en 48 h', texte: 'Affûtage des carres, fartage à chaud et contrôle des fixations, pour une glisse sûre toute la saison.', type: 'Entretien des skis' },
  flocage: { nom: 'Flocage de maillots', photo: 'flocage', prix: 'Nom + numéro 9,99 €', duree: 'Prêt en 48 h', texte: 'Nom et numéro au dos de votre maillot, pour vous ou pour toute l\'équipe. Pour les clubs, demandez un devis.', type: 'Flocage de maillot' },
};

export function slugify(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\+/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
