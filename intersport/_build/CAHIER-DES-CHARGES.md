# Cahier des charges de reproduction – Maquette du site Intersport

**Version du 11 décembre 2026.** Ce document décrit précisément la maquette publiée dans `matheoguz.github.io/intersport/`, pour qu'on puisse la reconstruire à l'identique.

## 0. Mode d'emploi

**À envoyer tel quel avec cette consigne :**

> Construis exactement le site décrit dans ce cahier des charges. Respecte à la lettre les adresses des pages, les textes, les couleurs, les polices, les données (produits, magasins, photos) et les comportements. Ne rajoute rien et n'enlève rien. Termine par les tests de la partie 11.

**Garantie d'un résultat identique.** Ce document décrit tout ce qui se voit et tout ce qui se passe sur le site. Pour un résultat identique au pixel près, la référence reste le code source, qu'on peut donner en plus : dépôt `matheoguz/matheoguz.github.io`, dossier `intersport/`, commit `0a4971e`. Les fichiers qui font foi sont `_build/data.mjs` (données), `_build/build.mjs` (pages), `assets/app.js` (comportements) et `assets/style.css` (style).

## 1. Le projet

| | |
|---|---|
| **Quoi** | Maquette de la refonte du site intersport.fr, réalisée pour un projet étudiant (BUT TC) |
| **Source** | Le cahier des charges du projet (version 3) |
| **Statut** | Site non officiel, sans lien avec Intersport. Produits, prix, stocks, magasins et avis fictifs |
| **Langue** | Français uniquement, tutoiement interdit, on vouvoie le visiteur |
| **Taille** | 86 pages |
| **Mise en ligne** | GitHub Pages, dossier `intersport/` du site `matheoguz.github.io` |
| **Référencement** | Volontairement bloqué (`noindex, nofollow` sur chaque page), car le site n'est pas officiel |

## 2. Technique

- **Site statique**, sans framework : HTML, CSS et JavaScript simples.
- **Un générateur Node.js** (`_build/build.mjs`, lancé avec `node intersport/_build/build.mjs`) fabrique les 86 pages à partir des données de `_build/data.mjs`. Il écrit aussi `assets/data.js` (les mêmes données pour le navigateur, dans `window.IS`).
- **Chaque page est un dossier avec un `index.html`**, pour avoir des adresses propres (`/homme/chaussures/running/`).
- **Tous les liens sont relatifs** (`../../`), calculés selon la profondeur de la page. Le site marche donc à n'importe quelle adresse, y compris dans un aperçu.
- **Fichiers communs :** `assets/style.css`, `assets/app.js` (comportements), `assets/data.js` (données). Les deux scripts sont chargés avec `defer`.
- **Données du visiteur :** uniquement dans le navigateur (`localStorage`), aucune donnée envoyée nulle part. Clés utilisées : `is-mag` (magasin choisi), `is-panier`, `is-fav` (envies), `is-cmd` (commandes), `is-user` (compte), `is-rdv` (rendez-vous), `is-alertes`, `is-cookies`.
- **Photos :** toutes sur Unsplash (licence gratuite), appelées par l'adresse `https://images.unsplash.com/<identifiant>?auto=format&fit=crop&w=<largeur>&q=80`. Les identifiants sont listés en partie 10.
- **Aucune vraie action :** pas de vrai paiement, pas d'e-mail ni de SMS envoyé, pas de vraie connexion. Tout est simulé et le dit.

## 3. Design (modèle Figma « MNTN »)

### 3.1 Couleurs

| Rôle | Valeur |
|---|---|
| Fond de tout le site | `#0B1D26` (bleu nuit) |
| Fond secondaire (blocs, cartes) | `#102634` et `#0f2430` |
| Texte | `#FFFFFF` |
| Texte secondaire | `#A9B7C0` |
| Accent unique (boutons, petits titres, liens, prix barrés exclus) | `#FBD784` (doré), texte posé dessus en `#0B1D26` |
| Lignes et bordures | blanc à 12 % d'opacité |
| Bandeau « maquette » et barre d'infos | `#06121A` |
| Stock disponible | vert `#7FD8A3` ; stock faible : doré ; indisponible : gris |

Le site est **uniquement en sombre** (pas de mode clair).

### 3.2 Polices (Google Fonts)

- **Titres :** Playfair Display, graisse 500, sans majuscules forcées.
- **Texte, boutons, menus :** Figtree (400 à 800).
- **Logo :** le mot « INTERSPORT » en Playfair Display 600, espacé de 0,06 em, blanc, 26 px (21 px sur mobile). Pas de symbole.

### 3.3 Éléments de style

| Élément | Règle |
|---|---|
| **Petit titre (« tagline »)** | Trait doré de 72 × 2 px, puis le texte en doré, Figtree 800, 13 px, majuscules, espacement 0,42 em. Sur mobile : trait de 40 px, 11 px |
| **Grand numéro de section** | « 01 », « 02 »… en Figtree 800, 240 px, blanc à 10 %, placé derrière le petit titre, en haut à gauche du texte (150 px sur tablette, 110 px sur mobile) |
| **Lien « En savoir plus »** | Doré, Figtree 700, 15 px, suivi d'une flèche → (24 × 16) qui glisse de 4 px au survol |
| **Boutons** | Coins arrondis de 4 px, hauteur 52 px. Principal : fond doré, texte bleu nuit. Secondaire : bordure blanche à 60 %, texte blanc |
| **Cartes produit** | Angles droits, fond `#0f2430`, bordure fine, image carrée en haut, puis marque (petites majuscules grises), nom, étoiles et note, prix, ligne de stock |
| **Étiquette de promo** | Fond doré, texte bleu nuit : « -20 % » |
| **Mises en page** | Largeur max 1240 px, marges de 20 px. Sections de 120 px de haut et bas (80 px sur tablette) |

## 4. Éléments présents sur toutes les pages

1. **Lien d'accès rapide** « Aller au contenu » (visible au clavier).
2. **Bandeau « maquette »** tout en haut : « Maquette réalisée pour un **projet étudiant (BUT TC)**. Site non officiel, sans lien avec Intersport. Produits, prix, stocks, magasins et avis fictifs. »
3. **Barre d'infos :** « Retrait gratuit en magasin en 1 h », « Livraison offerte dès 50 € », « Retours gratuits en magasin sous 30 jours » (seulement la première sur mobile).
4. **En-tête collant**, fond bleu nuit à 88 % flouté :
   - bouton menu (mobile et tablette seulement), logo ;
   - menu : Homme, Femme, Enfant, Sports, Marques (avec menus déroulants au survol), Services, Promos (en doré). Homme, Femme et Enfant affichent « Par type » (Chaussures, Vêtements, Matériel) et « Par sport » ;
   - barre de recherche « Chaussures de running, vélo, ski… » avec suggestions ;
   - bouton « Mon magasin » (affiche le nom du magasin choisi, sinon « Choisir »), icône compte, icône panier avec pastille dorée du nombre d'articles.
5. **Fil d'Ariane** sur toutes les pages sauf l'accueil.
6. **Pied de page :** logo ; slogan « Équipez-vous près de chez vous, et partez à la découverte de votre prochain terrain de jeu ! » ; moyens de paiement (CB, Visa, Mastercard, PayPal, Apple Pay, 3x 4x) ; liens Instagram, Facebook, TikTok (liens d'exemple) ; trois colonnes à titres dorés (Acheter, Services, Aide) ; ligne du bas avec Mentions légales, CGV, Confidentialité et cookies, « Gérer les cookies », et la phrase « Projet étudiant non officiel. Photos provisoires (Unsplash), à remplacer par la séance photo prévue au cahier des charges. »
7. **Menu mobile** qui s'ouvre à gauche : recherche, Homme, Femme, Enfant, Sports, Marques en accordéons, puis Services, Promotions, Magasins, Mon compte, Aide.
8. **Panier** qui s'ouvre à droite : lignes avec photo, marque, nom, taille, boutons − et +, prix ; sous-total ; bouton « Commander » vers `/panier/` ; « Sans création de compte obligatoire ».
9. **Bandeau cookies** en bas, à la première visite : texte sur Google Analytics, trois boutons de même taille « Tout refuser », « Personnaliser », « Tout accepter ». « Personnaliser » montre trois cases (Nécessaires, cochée et bloquée ; Mesure d'audience ; Publicité personnalisée) et « Enregistrer mes choix ».
10. **Aide en ligne :** bouton rond doré en bas à droite, fenêtre « Aide en ligne » (partie 8.9).
11. **Message éphémère** (« toast ») doré en bas de l'écran pour confirmer chaque action.

## 5. Les pages et leurs adresses (86 pages)

| Pages | Adresses | Nombre |
|---|---|---|
| Accueil | `/` | 1 |
| Univers | `/homme/`, `/femme/`, `/enfant/` | 3 |
| Univers par type | `/<univers>/chaussures/`, `/<univers>/textile/`, `/<univers>/materiel/` | 9 |
| Univers par type et sport | `/<univers>/<type>/<sport>/`, seulement si au moins un produit existe | 17 |
| Sports | `/sports/` + `/sports/<sport>/` (running, randonnee, velo, ski, football, fitness) | 7 |
| Marques | `/marques/` + `/marques/<marque>/` (6 marques) | 7 |
| Promotions | `/promotions/` (produits avec un ancien prix) | 1 |
| Recherche | `/recherche/?q=` | 1 |
| Fiches produits | `/p/<nom-du-produit>-<référence>/` | 18 |
| Magasins | `/magasins/` + `/magasins/<magasin>/` | 9 |
| Services | `/services/` + `/services/<service>/` | 5 |
| Clubs | `/clubs/` (demande de devis) | 1 |
| Commande | `/panier/` | 1 |
| Compte | `/compte/` | 1 |
| Aide | `/aide/` | 1 |
| Coopérative | `/a-propos/` | 1 |
| Pages légales | `/mentions-legales/`, `/cgv/`, `/confidentialite/` | 3 |

Le nom de dossier d'un produit = son nom sans accents, en minuscules, avec des tirets, suivi de sa référence (ex. `chaussures-de-running-pulse-3-homme-RN1001`).

## 6. La page d'accueil, de haut en bas

### 6.1 Haut de page plein écran

- Photo `hero` plein écran (au moins 100 % de la hauteur, 940 px max), avec un dégradé du bleu nuit à 55 % en haut, 25 % au milieu, puis vers le bleu nuit plein en bas.
- **À gauche**, à mi-hauteur : « Suivez-nous » écrit à la verticale, puis les icônes Instagram et Facebook.
- **À droite**, à mi-hauteur : la liste « Début, 01, 02, 03, 04, 05 » avec une barre verticale blanche ; l'élément de la section visible devient blanc avec un trait épais. Ces deux éléments sont cachés sur tablette et mobile.
- Petit titre : « Le guide du sport près de chez vous ».
- Titre : « Commandez à midi, » (retour à la ligne) « courez ce soir ! »
- Texte : « Plus de 40 000 articles de sport et le stock de votre magasin en direct : votre commande est prête en une heure, à deux pas de chez vous. »
- Boutons : « Voir les sports » (doré, vers `/sports/`) et « Trouver mon magasin » (secondaire, lance la géolocalisation).
- Encadré avec un point vert : « Choisissez votre magasin pour voir le stock près de chez vous. », remplacé par « Votre magasin : **<nom>**, ouvert aujourd'hui <horaires> » quand un magasin est choisi.
- Lien « Découvrir ↓ » vers la section 01.

### 6.2 Section 01 (texte à gauche, photo `retrait` à droite)

- Petit titre « Commencer », titre « Prêt en une heure dans votre magasin ».
- Texte : « Choisissez votre magasin, commandez et payez en ligne : si l'article est en stock, il est prêt en une heure et un SMS vous prévient. Vous l'essayez sur place, et si la taille ne va pas, on l'échange tout de suite. »
- Liste : Retrait gratuit, sans créer de compte ; Livraison en 48 h offerte dès 50 € ; Retours gratuits dans n'importe quel magasin ; Paiement en 3 ou 4 fois dès 100 €.
- Lien « Comment ça marche » vers `/aide/#retrait`.

### 6.3 Section 02 (photo `randonnee` à gauche, texte à droite)

- Petit titre « Bien s'équiper », titre « Trouvez le sport qui vous ressemble ».
- Texte : « Du premier footing à la saison de ski, nos vendeurs pratiquent ce qu'ils vous conseillent. Homme, femme, enfant : toute la famille s'équipe au même endroit, avec les grandes marques et nos marques maison. »
- Lien « Tous les sports ».
- En dessous : trois grandes tuiles photo Homme, Femme, Enfant (photos `homme`, `femme`, `enfant`, sous-titre « Chaussures, vêtements, matériel »), puis les 6 sports en boutons encadrés.

### 6.4 Nos produits

- Petit titre « Nos produits », titre « Les meilleures ventes du moment », texte « Stock mis à jour en direct pour **<votre magasin>**. »
- Grille de 4 colonnes : les 8 produits qui ont le plus d'avis, classés du plus grand nombre d'avis au plus petit.
- Lien « Voir les promotions ».

### 6.5 Section 03 (texte à gauche, photo `atelier` à droite)

- Petit titre « Nos ateliers », titre « Bien plus qu'un magasin ».
- Texte : « Révision de vélo, location et entretien de skis, flocage de maillots : nos ateliers préparent votre matériel, et vous réservez votre créneau en ligne. Pour les clubs, le magasin le plus proche prépare un devis sous 48 h. »
- Liste : chaque service avec son tarif, puis « Clubs et associations, devis sous 48 h ».
- Lien « Réserver un créneau » vers `/services/`.

### 6.6 Section 04 (photo `carte` à gauche, texte à droite)

- Petit titre « La carte club », titre « Une carte, tous vos avantages ».
- Texte : « Une seule carte pour vos achats en ligne et en magasin : 1 € dépensé = 1 point, 10 € offerts tous les 1 500 points, ventes privées 48 h avant tout le monde et -20 % sur les révisions à l'atelier. »
- « Vos points : **1 240** » (en doré ; les vrais points si connecté).
- Lien « Rejoindre le club gratuitement » vers `/compte/`.

### 6.7 Section 05 Magasins

- Grand numéro 05, petit titre « Nos magasins », titre « Votre magasin, à côté de chez vous », texte « Près de 950 magasins en France. Choisissez le vôtre pour voir le stock et les horaires. »
- Bloc recherche de magasin + carte de France (partie 8.4), puis lien « Tous les magasins ».

### 6.8 Avis et newsletter

- Petit titre « Ils nous font confiance », titre « Ce que nos clients en disent ». Trois blocs : la note « 4,5/5 » (« Note moyenne des avis vérifiés (exemple) ») ; un avis mis en avant (bordure dorée) « Commandé à midi, essayé et récupéré à 13 h en sortant du bureau. Le vendeur m'a même conseillé une demi-pointure en plus. » (Avis d'exemple, client running) ; « Réservation de l'atelier en deux minutes, vélo révisé le jour même. » (Avis d'exemple, client atelier vélo).
- Newsletter : « 10 € offerts sur votre première commande », « Nouveautés, conseils et ventes privées, une à deux fois par semaine. », champ e-mail, bouton « Je m'inscris », case obligatoire « J'accepte de recevoir la newsletter d'Intersport. Je peux me désinscrire à tout moment par le lien présent dans chaque e-mail. »

## 7. Les autres pages

- **Bandeau des pages intérieures :** photo à 35 % d'opacité si la page en a une (univers, sports, services, coopérative), dégradé vers le bleu nuit, petit titre « Intersport », grand titre, phrase d'introduction.
- **Listes de produits** (univers, types, sports, marques, promotions, recherche) : filtres à gauche (sur mobile, plein écran derrière un bouton « Filtrer »), nombre d'articles, tri, grille de 3 colonnes (partie 8.3).
- **Fiche produit :** grande photo + deux vues recadrées ; marque (lien), nom, étoiles « 4,6 sur 5 (312 avis vérifiés) », « Réf. RN1001 » ; prix, ancien prix barré, étiquette de remise ; « ou 3 fois … sans frais » dès 100 € ; tailles ; encadré « Retrait en 1 h, gratuit » avec le stock et « Changer de magasin », puis « Livraison à domicile en 48 h » (Colissimo, Chronopost ou point relais Mondial Relay, offerte dès 50 €) ; bouton « Ajouter au panier » + bouton envie ; « Retour gratuit en magasin sous 30 jours. Paiement sécurisé 3D Secure. » ; accordéons Description, Guide des tailles, Avis clients ; « Vous aimerez aussi » (4 produits, ceux du même sport d'abord).
- **Magasins :** page liste avec recherche et carte. Page de chaque magasin : nom, adresse, boutons « Choisir ce magasin », « Itinéraire » (Google Maps), téléphone ; horaires du lundi au samedi et « Dimanche : Fermé » ; services du magasin ; un avis d'exemple ; photo (`magasin1`, `magasin2`, `magasin3` en alternance) ; carte avec seulement ce magasin ; données structurées `SportingGoodsStore`.
- **Services :** page liste en tuiles (+ Clubs). Page de chaque service : photo, texte, tarif, délai, « -20 % pour les membres », formulaire de réservation (partie 8.5).
- **Clubs :** texte et liste d'avantages, formulaire de devis (partie 8.6).
- **Commande, compte, aide :** partie 8.
- **Coopérative :** « Une coopérative de commerçants », « Depuis 1968 », chiffres (environ 950 magasins, 1968, environ 15 000 personnes, 6 marques maison).
- **Pages légales :** avec la note « Maquette étudiante : textes d'exemple, à remplacer par les versions fournies et validées par le service juridique ». Mentions légales (éditeur Intersport France et ses coordonnées, directeur de la publication, hébergeur NBS System, mention de la maquette), CGV en 7 articles, confidentialité (données, finalités, durées, hébergement dans l'UE, droits, cookies avec bouton « Gérer mes cookies »).

## 8. Les comportements

### 8.1 Magasin choisi et stock

- Le magasin choisi est retenu (`is-mag`) et affiché partout (en-tête, accueil, panier, fiches).
- Ligne de stock d'un produit :
  - aucun magasin choisi : « Choisissez un magasin pour voir le stock » (lien vers `/magasins/`) ;
  - 0 en stock : « Indisponible à <magasin>, livraison en 48 h » (gris) ;
  - 1 ou 2 : « Plus que <n> à <magasin>, prêt en 1 h » (doré) ;
  - 3 ou plus : « En stock à <magasin>, prêt en 1 h » (vert).

### 8.2 Géolocalisation

Le bouton « Trouver mon magasin » / « Me localiser » demande la position, calcule la distance réelle (formule de haversine) avec chaque magasin et choisit le plus proche : « Magasin le plus proche : <nom> (<n> km) ». Si la position est refusée : « Position refusée : cherchez votre ville dans la liste ».

### 8.3 Recherche et filtres

- **Suggestions** dès 2 lettres : les sports dont le nom correspond, puis jusqu'à 5 produits (photo, nom, prix). La recherche ignore les accents et cherche chaque mot dans le nom, la marque, le sport, l'univers et le type.
- **Filtres :** « Dispo dans mon magasin » (interrupteur), puis Sport, Pour qui, Type et Marque (cases avec le nombre de produits, chaque groupe caché s'il est déjà fixé par la page ou s'il n'a qu'un choix), Taille (boutons), Prix maximum (curseur par pas de 5 €), « En promotion ». Bouton « Effacer ».
- **Tri :** Pertinence, Prix croissant, Prix décroissant, Mieux notés.

### 8.4 Carte des magasins

Carte de France simplifiée en SVG. Chaque magasin est un point doré avec le nom de la ville. Un clic (ou Entrée au clavier) le choisit. À côté, la liste filtrable par ville ou code postal, avec « Choisir » / « Mon magasin » et « Voir la page du magasin ».

### 8.5 Réservation (atelier, location, flocage)

Choix de la prestation et du magasin, 7 prochains jours (sans le dimanche), créneaux de 10:00 à 18:00 (10, 11, 12, 14, 15, 16, 17, 18 h), dont un sur trois est complet. Téléphone obligatoire. Confirmation : « Rendez-vous confirmé (démo) : <prestation>, <jour> à <heure>, <magasin>. SMS de rappel la veille. » Le rendez-vous apparaît dans le compte.

### 8.6 Devis clubs

Champs : nom du club, nom, téléphone, e-mail, sport, nombre de joueurs (15 par défaut), magasin, besoin, et case obligatoire d'accord pour transmettre les coordonnées au magasin. Si incomplet : « Merci de remplir tous les champs et d'accepter la transmission au magasin. » Sinon : « Demande envoyée (démo) par e-mail au magasin <nom>. Réponse sous 48 h. »

### 8.7 Fiche produit

- Il faut choisir une taille, sinon « Choisissez votre taille ». Les articles en taille unique sont présélectionnés.
- Une taille est épuisée si (position de la taille + nombre d'avis) est divisible par 5, sauf pour les tailles uniques. Elle apparaît barrée. Un clic dessus ouvre « Taille <x> épuisée. Recevez un message dès son retour en stock. » avec un champ e-mail et une case d'accord. L'alerte est enregistrée dans le compte.
- Le cœur ajoute ou retire l'article des envies (« Ajouté à vos envies » / « Retiré de vos envies »).

### 8.8 Commande (`/panier/`)

Quatre étapes numérotées (Panier, Retrait ou livraison, Coordonnées, Paiement) et un récapitulatif à droite :
1. **Panier** avec quantités modifiables.
2. **Retrait en magasin en 1 h** (gratuit ; « Tout est en stock à <magasin> : prêt en 1 h » ou « prêt sous 48 h ») ou **Livraison** (Colissimo 48 h ; Chronopost le lendemain +5 € ; Mondial Relay 3 à 5 jours), avec adresse obligatoire. Frais : 4,99 € sous 50 €, offerts au-dessus.
3. **Coordonnées** sans compte : prénom, nom, e-mail, téléphone mobile.
4. **Paiement :** carte bancaire, PayPal, Apple Pay, « 3 ou 4 fois sans frais » (visible seulement à partir de 100 €). Phrase : aucun paiement réel, redirection simulée vers la page sécurisée de la banque (3D Secure, PCI-DSS), aucune donnée de carte saisie. Case CGV obligatoire. Bouton « Payer <total> » qui affiche « Vérification 3D Secure… » pendant 1,4 s.
5. **Confirmation :** numéro « IS-<6 chiffres> », e-mail de confirmation, aperçu du SMS. Le panier est vidé, la commande est enregistrée, les points (1 par euro) sont ajoutés si l'on est connecté.

### 8.9 Compte

- Sans compte : prénom, e-mail, case facultative pour les offres, bouton « Recevoir mon lien de connexion » (connexion simulée, 1 240 points de départ).
- Connecté : « Bonjour <prénom> », carte club (points et « Encore <n> points avant votre prochain bon de 10 € »), magasin choisi, quatre onglets : Commandes et tickets (commandes en ligne + un ticket de caisse d'exemple), Mes envies, Rendez-vous (et alertes de stock), Mes données (« Télécharger mes données » en fichier JSON, « Supprimer mon compte » avec confirmation). « Se déconnecter ».

### 8.10 Aide

Sept questions en accordéon (retrait, livraison, retours, paiement, taille, fidélité, compte), formulaire « Suivre ma commande » (retrouve les commandes passées sur la maquette) et formulaire « Écrire au service client ».

### 8.11 Aide en ligne (chat)

Message d'accueil : « Bonjour ! Je réponds aux questions sur la commande, le retrait, les retours et les tailles. » Boutons rapides : Retrait en 1 h, Retours, Livraison, Parler à un conseiller. Réponses par mots-clés (retrait, livraison, retours, taille, paiement, horaires, atelier). « Conseiller » : mise en relation simulée, du lundi au samedi de 9 h à 19 h. Sinon : « Je n'ai pas la réponse. Tapez « conseiller » pour parler au service client. »

### 8.12 Cookies

Choix enregistré (`is-cookies`). Le bandeau ne revient plus, sauf avec « Gérer les cookies ».

## 9. Accessibilité et référencement

- `lang="fr"`, lien « Aller au contenu », contours dorés visibles au clavier, libellés sur tous les champs et boutons d'icône, textes alternatifs sur les photos, `aria-pressed` sur les boutons de taille et d'envie, animations respectant « mouvement réduit ».
- Chaque page a son titre (« <titre> | Intersport (maquette étudiante) ») et sa description.
- Données structurées : `WebSite` avec recherche (accueil), `BreadcrumbList` (fil d'Ariane), `Product` (fiches), `SportingGoodsStore` (magasins).
- `noindex, nofollow` partout (maquette non officielle).
- Mise en page sans débordement horizontal de 390 px à 1920 px.

## 10. Les données exactes

Grilles de tailles : chaussure 39 à 46 ; chaussure enfant 28, 30, 32, 34, 36, 38 ; textile XS à XXL ; textile enfant 6, 8, 10, 12, 14 ans ; vélo S à XL ; ski 156, 163, 170, 177 cm ; unique « Taille unique ».

### Photos (identifiants Unsplash)

| Clé | Identifiant |
|---|---|
| hero | photo-1760715651666-c3e408bfdda7 |
| homme | photo-1774719194893-a8e7f20363b1 |
| femme | photo-1706459418431-f68031d1b006 |
| enfant | photo-1502086223501-7ea6ecd79368 |
| running | photo-1760315972424-1637530daead |
| randonnee | photo-1551632811-561732d1e306 |
| velo | photo-1534787238916-9ba6764efd4f |
| ski | photo-1735749328571-a705c1de6cdd |
| football | photo-1431324155629-1a6deb1dec8d |
| fitness | photo-1517836357463-d25dfeac3438 |
| atelier | photo-1678094583761-acfed21a8ad7 |
| locationSki | photo-1754583340212-5bddfda09f7e |
| entretienSki | photo-1758631130768-f9f77f8a4def |
| flocage | photo-1783636748466-123b9c5b8f7f |
| clubs | photo-1752681304960-bd4e018a04bb |
| magasin1 | photo-1760302318631-a8d342cd4951 |
| magasin2 | photo-1768145488790-185e20abfd08 |
| magasin3 | photo-1762971812776-2d7c3911f876 |
| retrait | photo-1753161028463-62a316670f2d |
| carte | photo-1599050751795-6cdaafbc2319 |
| chaussures | photo-1562183241-b937e95585b6 |
| trail | photo-1760715651666-c3e408bfdda7 |
| rando | photo-1551632811-561732d1e306 |
| footEnfant | photo-1502086223501-7ea6ecd79368 |
| foot | photo-1431324155629-1a6deb1dec8d |
| ville | photo-1774719194893-a8e7f20363b1 |
| magasin | photo-1760302318631-a8d342cd4951 |

### Produits (18)

Ordre de stock : Lyon Part-Dieu, Paris La Défense, Bordeaux Mérignac, Lille Englos, Grenoble Échirolles, Marseille La Valentine, Nantes Atlantis, Strasbourg Vendenheim.

| Réf. | Nom | Marque | Pour | Type | Sport | Prix | Ancien prix | Note | Avis | Grille de tailles | Stock par magasin | Photo | Description |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| RN1001 | Chaussures de running Pulse 3 homme | Energetics | homme | chaussures | running | 79.99 | 99.99 | 4.6 | 312 | chaussure | 6 / 2 / 0 / 9 / 4 / 3 / 5 / 1 | photo-1562183241-b937e95585b6 | Amorti souple et semelle durable pour courir jusqu'à trois fois par semaine sur route. |
| RN1002 | Chaussures de running Pulse 3 femme | Energetics | femme | chaussures | running | 79.99 | 99.99 | 4.7 | 254 | chaussure | 4 / 0 / 3 / 5 / 2 / 6 / 1 / 0 | photo-1759476530394-4742b638be41 | La même chaussure que la version homme, avec une forme adaptée au pied féminin. |
| RN1003 | Chaussures de trail Ridge GTX femme | McKinley | femme | chaussures | running | 119.99 | - | 4.7 | 188 | chaussure | 3 / 0 / 5 / 1 / 7 / 2 / 0 / 4 | photo-1793415486840-34ffd80b1dd3 | Accroche sur terrain gras et membrane imperméable pour les sorties sous la pluie. |
| RN1004 | Veste de running coupe-vent Air femme | Energetics | femme | textile | running | 44.99 | - | 4.3 | 141 | textile | 0 / 5 / 3 / 2 / 0 / 4 / 2 / 1 | photo-1774791581006-82c995251341 | Légère et compacte, elle se range dans sa propre poche. Bandes réfléchissantes. |
| RN1005 | T-shirt de running respirant homme | Energetics | homme | textile | running | 14.99 | 19.99 | 4.4 | 402 | textile | 12 / 8 / 15 / 10 / 6 / 9 / 11 / 7 | photo-1787155609028-37588498f2ae | Tissu qui sèche vite, coutures plates pour éviter les frottements. |
| RD2001 | Chaussures de randonnée Trekker Mid homme | McKinley | homme | chaussures | randonnee | 89.99 | - | 4.5 | 221 | chaussure | 5 / 3 / 2 / 0 / 6 / 1 / 4 / 3 | photo-1788070637551-24858fcf50b5 | Tige montante pour bien tenir la cheville, semelle crantée pour les chemins de pierre. |
| RD2002 | Sac à dos de randonnée Trail 30 L | McKinley | homme | materiel | randonnee | 54.99 | 64.99 | 4.6 | 96 | unique | 3 / 4 / 2 / 1 / 5 / 0 / 2 / 3 | photo-1509762774605-f07235a08f1f | Dos ventilé, ceinture rembourrée et housse de pluie intégrée. |
| VL3001 | Vélo de route Carbon Sprint 105 | Nakamura | homme | materiel | velo | 1299 | - | 4.8 | 64 | velo | 1 / 2 / 0 / 0 / 3 / 1 / 0 / 2 | photo-1786916901401-338c6ce2e6de | Cadre carbone léger, transmission 22 vitesses. Réglage offert à l'atelier du magasin. |
| VL3002 | Casque vélo Urban MIPS adulte | Nakamura | femme | materiel | velo | 59.99 | - | 4.6 | 83 | textile | 5 / 3 / 1 / 4 / 0 / 2 / 3 / 1 | photo-1702693008936-112724759019 | Protection MIPS contre les chocs en rotation, éclairage arrière intégré. |
| VL3003 | VTT enfant Rockrider 24 pouces | Nakamura | enfant | materiel | velo | 279 | 329 | 4.5 | 58 | unique | 2 / 1 / 3 / 0 / 2 / 1 / 1 / 0 | photo-1773521478765-3bfd7d398456 | Pour les 8 à 12 ans : fourche suspendue, 8 vitesses, freins faciles à serrer. |
| SK4001 | Pack skis All Mountain 78 + fixations | Firefly | homme | materiel | ski | 349 | 429 | 4.5 | 97 | ski | 4 / 6 / 2 / 0 / 8 / 1 / 0 / 5 | photo-1759938049570-dd3f0c2f9c8d | Ski polyvalent pour progresser sur toutes les pistes. Fixations réglées en magasin. |
| SK4002 | Veste de ski Alpine imperméable femme | Firefly | femme | textile | ski | 129.99 | 159.99 | 4.6 | 134 | textile | 3 / 2 / 4 / 1 / 6 / 0 / 2 / 3 | photo-1614270262860-f20d4c6ab4f9 | Imperméable 10 000 mm, capuche compatible casque, poche forfait. |
| SK4003 | Combinaison de ski enfant Snowy | Firefly | enfant | textile | ski | 69.99 | - | 4.7 | 77 | textile-enfant | 5 / 3 / 0 / 4 / 7 / 2 / 3 / 1 | photo-1699516781997-21beee06a67f | Chaude et imperméable, avec guêtres anti-neige et bandes réfléchissantes. |
| FT5001 | Maillot de foot enfant Club 24 | Pro Touch | enfant | textile | football | 19.99 | - | 4.4 | 540 | textile-enfant | 24 / 12 / 30 / 8 / 15 / 10 / 18 / 9 | photo-1693683224122-0a8e206f248d | Maillot léger, flocage du nom et du numéro possible en magasin. |
| FT5002 | Chaussures de foot Strike FG junior | Pro Touch | enfant | chaussures | football | 34.99 | 39.99 | 4.5 | 267 | chaussure-enfant | 7 / 0 / 4 / 6 / 2 / 3 / 5 / 2 | photo-1791797248947-3a2d1ef86a12 | Crampons moulés pour terrain sec, fermeture à lacets renforcée. |
| FT5003 | Ballon de football Match taille 5 | Pro Touch | homme | materiel | football | 24.99 | - | 4.6 | 189 | unique | 20 / 14 / 9 / 11 / 16 / 8 / 12 / 10 | photo-1769356636430-e04718f78ee8 | Ballon cousu machine, rebond régulier sur herbe et synthétique. |
| FN6001 | Kit haltères réglables 20 kg | Tecnopro | homme | materiel | fitness | 49.99 | 59.99 | 4.4 | 156 | unique | 6 / 4 / 0 / 3 / 5 / 2 / 1 / 4 | photo-1703668984128-b506579acdd2 | Deux haltères avec disques de 1,25 à 2,5 kg et barre de liaison. |
| FN6002 | Legging de fitness gainant femme | Energetics | femme | textile | fitness | 24.99 | - | 4.5 | 298 | textile | 9 / 6 / 7 / 4 / 8 / 5 / 6 / 3 | photo-1762331660576-cbf66a7db84d | Taille haute, tissu opaque et extensible, poche pour le téléphone. |

### Magasins (8, fictifs)

| Adresse de page | Nom | Ville | CP | Adresse | Latitude | Longitude | Horaires (lun-sam) | Téléphone | Services |
|---|---|---|---|---|---|---|---|---|---|
| /magasins/lyon-part-dieu/ | Lyon Part-Dieu | Lyon | 69003 | Centre commercial de démonstration | 45.76 | 4.86 | 10:00 - 20:00 | 04 00 00 00 01 | atelier-velo, flocage |
| /magasins/paris-la-defense/ | Paris La Défense | Puteaux | 92800 | Centre commercial de démonstration | 48.89 | 2.24 | 10:00 - 20:30 | 01 00 00 00 02 | atelier-velo, flocage |
| /magasins/bordeaux-merignac/ | Bordeaux Mérignac | Mérignac | 33700 | Zone commerciale de démonstration | 44.84 | -0.65 | 09:30 - 20:00 | 05 00 00 00 03 | atelier-velo, location-ski, entretien-ski |
| /magasins/lille-englos/ | Lille Englos | Englos | 59320 | Zone commerciale de démonstration | 50.63 | 2.96 | 09:30 - 20:00 | 03 00 00 00 04 | atelier-velo, flocage |
| /magasins/grenoble-echirolles/ | Grenoble Échirolles | Échirolles | 38130 | Zone commerciale de démonstration | 45.15 | 5.72 | 09:30 - 19:30 | 04 00 00 00 05 | atelier-velo, location-ski, entretien-ski, flocage |
| /magasins/marseille-la-valentine/ | Marseille La Valentine | Marseille | 13011 | Centre commercial de démonstration | 43.29 | 5.48 | 10:00 - 20:00 | 04 00 00 00 06 | atelier-velo, flocage |
| /magasins/nantes-atlantis/ | Nantes Atlantis | Saint-Herblain | 44800 | Centre commercial de démonstration | 47.22 | -1.63 | 09:30 - 20:00 | 02 00 00 00 07 | atelier-velo, location-ski |
| /magasins/strasbourg-vendenheim/ | Strasbourg Vendenheim | Vendenheim | 67550 | Zone commerciale de démonstration | 48.67 | 7.71 | 09:30 - 19:30 | 03 00 00 00 08 | atelier-velo, location-ski, entretien-ski |

### Services

| Adresse de page | Nom | Photo | Tarif | Délai | Texte |
|---|---|---|---|---|---|
| /services/atelier-velo/ | Atelier vélo | atelier | Révision à partir de 39 € | Prêt le jour même si déposé avant 11 h | Révision complète, réglage des freins et des vitesses, changement de pneus et de chambres à air. Nos techniciens vérifient aussi la sécurité de votre vélo avant de vous le rendre. |
| /services/location-ski/ | Location de skis | locationSki | À partir de 12 € par jour | Matériel prêt au retrait | Skis, chaussures et bâtons réglés à votre poids et à votre niveau. Réservez en ligne, récupérez votre matériel en magasin et rendez-le à la fin du séjour. |
| /services/entretien-ski/ | Entretien des skis | entretienSki | Affûtage et fartage 29 € | Prêt en 48 h | Affûtage des carres, fartage à chaud et contrôle des fixations, pour une glisse sûre toute la saison. |
| /services/flocage/ | Flocage de maillots | flocage | Nom + numéro 9,99 € | Prêt en 48 h | Nom et numéro au dos de votre maillot, pour vous ou pour toute l'équipe. Pour les clubs, demandez un devis. |

### Sports

| Clé | Nom | Photo | Texte |
|---|---|---|---|
| running | Running | running | Chaussures, textile et accessoires pour courir sur route ou sur sentier. |
| randonnee | Randonnée | randonnee | Chaussures, sacs et vestes pour marcher en montagne comme en forêt. |
| velo | Vélo | velo | Vélos de route, VTT, casques et accessoires, entretenus dans nos ateliers. |
| ski | Ski | ski | Skis, chaussures et vêtements chauds, à acheter ou à louer. |
| football | Football | football | Chaussures, maillots et ballons pour les joueurs et les clubs. |
| fitness | Fitness | fitness | Matériel pour s'entraîner à la maison ou en salle. |

### Marques

- Energetics (/marques/energetics/)
- McKinley (/marques/mckinley/)
- Nakamura (/marques/nakamura/)
- Firefly (/marques/firefly/)
- Pro Touch (/marques/pro-touch/)
- Tecnopro (/marques/tecnopro/)


## 11. Tests de recette (le site est accepté si tout passe)

1. Les 86 pages s'ouvrent sans erreur dans la console et aucun lien interne n'est cassé.
2. À 390 px de large, aucune page ne dépasse sur le côté.
3. Parcours à réussir sur ordinateur (1440 px) et sur mobile (390 px) :
   - le bandeau cookies s'affiche, « Tout refuser » le ferme ;
   - avec une position près de Grenoble, la géolocalisation choisit « Grenoble Échirolles » ;
   - sur ordinateur, taper « pulse » affiche des suggestions, Entrée mène à 2 résultats ;
   - `/homme/chaussures/running/` affiche au moins 1 article ;
   - sur `/sports/running/`, le filtre Femme réduit la liste (5 vers 3), puis le filtre de taille M et la disponibilité en magasin s'appliquent ;
   - sur la fiche RN1001, « Ajouter au panier » sans taille est refusé, une taille épuisée ouvre l'alerte de retour en stock, une taille disponible ajoute au panier et ouvre le panier ;
   - la commande complète (retrait, coordonnées, CGV obligatoires, paiement simulé) affiche un numéro « IS-… » ;
   - la connexion au compte fonctionne et la commande y apparaît ;
   - un devis incomplet est refusé, un devis complet est confirmé ;
   - une réservation d'atelier est confirmée ;
   - l'aide en ligne répond « 30 jours » à « comment faire un retour » ;
   - sur mobile, le bouton menu ouvre le menu.
4. La maquette originale passe ces 41 contrôles (ordinateur et mobile).

## 12. Ce qu'il ne faut pas changer

- Le bandeau « projet étudiant, site non officiel » et le `noindex` : ils évitent que la maquette passe pour le vrai site.
- Aucun logo officiel d'Intersport : le logo reste le mot « INTERSPORT » en lettres.
- Toutes les données restent fictives et marquées comme telles.
