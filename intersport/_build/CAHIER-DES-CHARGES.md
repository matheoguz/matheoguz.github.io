# Cahier des charges de reproduction – Maquette du site Intersport

**Version 2 du 16 décembre 2026.** Ce document décrit précisément la maquette publiée dans `matheoguz.github.io/intersport/`, pour qu'on puisse la reconstruire à l'identique.

## 0. Mode d'emploi

**À envoyer tel quel avec cette consigne :**

> Construis exactement le site décrit dans ce cahier des charges. Respecte à la lettre les adresses des pages, les textes, les couleurs, les polices, les données (produits, magasins, photos) et les comportements. Ne rajoute rien et n'enlève rien. Termine par les tests de la partie 12.

**Garantie d'un résultat identique.** Ce document décrit tout ce qui se voit et tout ce qui se passe sur le site. Pour un résultat identique au pixel près, la référence reste le code source, qu'on peut donner en plus : dépôt `matheoguz/matheoguz.github.io`, dossier `intersport/`, commit `0a4971e`. Les fichiers qui font foi sont `_build/data.mjs` (données), `_build/build.mjs` (pages), `assets/app.js` (comportements) et `assets/style.css` (style).

**Contenu du document**

| Partie | Contenu |
|---|---|
| 0 à 2 | Mode d'emploi, projet, technique |
| 3 | Charte graphique complète (couleurs, polices, grille, composants, images) |
| 4 à 8 | Éléments communs, liste des 86 pages, accueil mot pour mot, autres pages, comportements |
| 9 | Les 38 photos avec leur adresse exacte, leur auteur et leur emplacement |
| 10 à 13 | Accessibilité, données exactes (produits, magasins, services), tests de recette, interdits |
| Annexe A | Mesures exactes de 73 éléments, relevées dans le navigateur (ordinateur et mobile) |
| Annexe B | Tous les textes des autres pages, mot pour mot |
| Annexe C | Icônes (code SVG), carte de France, messages, réponses du chat |
| Annexe D | Code source complet (document séparé) |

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
- **Photos :** toutes sur Unsplash (licence gratuite), appelées par l'adresse `https://images.unsplash.com/<identifiant>?auto=format&fit=crop&w=<largeur>&q=80`. Les adresses exactes sont dans la partie 9.
- **Aucune vraie action :** pas de vrai paiement, pas d'e-mail ni de SMS envoyé, pas de vraie connexion. Tout est simulé et le dit.

## 3. Charte graphique complète

Le style reprend le modèle Figma « MNTN – Landing Page (Community) » : fond bleu nuit, un seul accent doré, grands titres à empattements, sections numérotées en zigzag. L'annexe A donne la mesure exacte de chaque élément.

### 3.1 Palette de couleurs

| Nom | Code | Usage |
|---|---|---|
| Bleu nuit (fond) | **#0B1D26** | Fond de toutes les pages, de l'en-tête (à 88 %), du panier, des fenêtres. Texte posé sur le doré |
| Bleu nuit clair | **#102634** | Blocs secondaires : newsletter, avis mis en avant, étapes de commande, alerte de stock, bulles du chat |
| Bleu des cartes | **#0F2430** | Cartes produit, encadrés, carte des magasins, menus déroulants, bandeau cookies, fenêtre du chat |
| Bleu de la carte de France | **#123042** | Remplissage du contour de la France |
| Noir bleuté | **#06121A** | Bandeau « maquette » et barre d'infos tout en haut |
| Doré (accent unique) | **#FBD784** | Boutons principaux, petits titres, liens « En savoir plus », lien Promos, étiquettes de promo, étoiles, points de la carte, pastille du panier, bouton du chat, messages éphémères, focus clavier |
| Doré clair (survol) | **#FFE3A6** | Bouton principal au survol |
| Blanc | **#FFFFFF** | Texte principal, titres, bouton « clair » |
| Gris clair | **#E6ECEF** | Paragraphes des sections numérotées |
| Gris bleu | **#CFD8DE** | Texte du pied de page, texte du bandeau maquette |
| Gris secondaire | **#A9B7C0** | Textes secondaires (marques, notes, intros) |
| Gris discret | **#8EA0AA** | Prix barrés, textes indicatifs des champs, ligne légale |
| Vert stock | **#7FD8A3** | « En stock… prêt en 1 h », messages de confirmation des formulaires |
| Lignes | **blanc à 12 %** (`rgba(255,255,255,.12)`) | Toutes les bordures et séparations |
| Numéros géants | **blanc à 10 %** | « 01 » à « 05 » en filigrane |

Le site n'a **qu'un thème sombre** (`color-scheme: dark`).

### 3.2 Typographies

Chargement : `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=Figtree:wght@400;500;600;700;800&display=swap`

| Usage | Police | Graisse | Taille ordinateur | Taille mobile | Autres réglages |
|---|---|---|---|---|---|
| Titre du haut de l'accueil | Playfair Display | 500 | clamp(44 px, 6,6 vw, 88 px) | 44 px | Interligne 1,08, sur 2 lignes |
| Titres de section (h2) | Playfair Display | 500 | clamp(38 px, 4,2 vw, 64 px) | 38 px | Interligne 1,12 |
| Titres des pages intérieures | Playfair Display | 500 | clamp(44 px, 6 vw, 80 px) | 44 px | |
| Nom du produit (fiche) | Playfair Display | 500 | 46 px | | |
| Titres de tuiles | Playfair Display | 500 | 30 px | | |
| Logo « INTERSPORT » | Playfair Display | 600 | 26 px | 21 px | Espacement 0,06 em |
| Petit titre (« tagline ») | Figtree | 800 | 13 px | 11 px | MAJUSCULES, espacement 0,42 em (0,3 em mobile), doré |
| Grand numéro | Figtree | 800 | 240 px | 110 px | Blanc à 10 % |
| Texte courant | Figtree | 400 | 16 px | 16 px | Interligne 1,55 |
| Paragraphe de section | Figtree | 500 | 18 px | 16 px | Interligne 1,7 |
| Boutons | Figtree | 700 | 15 px | | |
| Menu | Figtree | 600 | 15 px | | |

### 3.3 Grille et mise en page

- **Conteneur :** largeur maximale 1240 px, centré, marges latérales 20 px.
- **Points de rupture :** 1180 px (menu resserré, recherche réduite), 1060 px (passage tablette : menu en tiroir, colonnes empilées, repères latéraux du haut cachés), 720 px (passage mobile).
- **Sections de l'accueil :** 120 px d'espace en haut et en bas (80 px sous 1060 px). Texte et photo côte à côte, 90 px d'écart, l'un sous l'autre sous 1060 px.
- **Grilles de produits :** 4 colonnes sur l'accueil, 3 sur les pages de liste, 2 sous 1060 px et sous 720 px. Écart de 20 px (12 px sur mobile).
- **Tuiles Homme/Femme/Enfant et sports :** 3 colonnes, 2 sous 1060 px, 1 sous 720 px. Hauteur 360 px sur l'accueil.
- **Photos des sections :** format 566 × 720 (portrait), 4/3 sous 1060 px.
- **Angles :** droits partout (cartes, tuiles, photos), sauf les boutons (4 px), les champs (12 px), les puces et étapes (arrondis complets).

### 3.4 Composants

| Composant | Règles |
|---|---|
| Bouton principal | Fond doré #FBD784, texte #0B1D26 Figtree 700 15 px, hauteur 52 px, marges 0 26 px, arrondi 4 px. Survol : fond #FFE3A6 et remonte de 1 px |
| Bouton secondaire | Transparent, bordure 1,5 px blanche à 60 %, texte blanc |
| Bouton clair | Fond blanc, texte bleu nuit |
| Petit titre (« tagline ») | Trait doré 72 × 2 px, 22 px d'écart, puis le texte (voir 3.2). 22 px sous le petit titre |
| Lien « En savoir plus » | Doré, Figtree 700 15 px, flèche → (24 × 16) à 14 px, qui glisse de 4 px au survol |
| Carte produit | Fond #0F2430, bordure 1 px blanc à 12 %, angles droits, photo carrée, contenu avec 16 px de marge. Survol : remonte de 3 px |
| Étiquette de promo | Fond doré, texte bleu nuit 12 px gras, en haut à gauche de la photo |
| Bouton envie | Rond 38 px, fond bleu nuit à 80 %, cœur blanc ; rempli de doré quand l'article est dans les envies |
| Champ de formulaire | Hauteur 46 px, fond blanc à 6 %, bordure blanc à 12 %, arrondi 12 px, texte blanc |
| Interrupteur | 42 × 24 px, fond blanc à 20 %, doré quand activé |
| Focus clavier | Contour doré de 3 px, décalé de 2 px |
| Panier et menu mobile | Tiroirs de 440 px max, qui glissent en 0,3 s, fond bleu nuit, voile sombre derrière |
| Message éphémère | En bas au centre, fond doré, texte bleu nuit 14,5 px gras, arrondi 12 px, 3,2 s |

### 3.5 Images

- Toutes les photos sont recadrées avec `object-fit: cover`, sans filtre, sauf :
  - le **haut de l'accueil** : dégradé vertical bleu nuit (55 % en haut, 25 % au tiers, 60 % aux trois quarts, plein en bas) ;
  - les **bandeaux des pages intérieures** : photo à 35 % d'opacité, dégradé de 120 px vers le bleu nuit en bas.
- Toutes les photos sous le haut de page sont chargées en différé (`loading="lazy"`).
- Les adresses exactes sont dans la partie 9.

### 3.6 Logo et éléments interdits

- Logo : le mot « INTERSPORT » seul, en lettres (pas de symbole, pas le vrai logo d'Intersport).
- Ne jamais ajouter de logo officiel, de photo d'un vrai magasin Intersport, ni retirer le bandeau « maquette ».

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

## 9. Les photos : adresses exactes

Toutes les photos viennent d'Unsplash, sous la licence Unsplash (gratuite, usage commercial autorisé, attribution non obligatoire). Chaque photo a été choisie par des agents puis vérifiée une par une sur sa page Unsplash.

**Règle de construction d'une adresse :** `https://images.unsplash.com/<identifiant>?auto=format&fit=crop&w=<largeur>&q=80`. La largeur dépend de l'endroit (colonne « Largeur »). Les photos sont recadrées avec `object-fit: cover`.

### 9.1 Photos d'ambiance, de sports, de services et de magasins

| Clé | Ce que montre la photo | Auteur | Page Unsplash | Où elle est utilisée | Largeur | Adresse exacte |
|---|---|---|---|---|---|---|
| hero | Randonneur avec sac à dos sur un sentier de montagne (Grand Teton) | Alex Moliski | https://unsplash.com/photos/aN30srK3lVY | Accueil, haut de page plein écran | 2200 | https://images.unsplash.com/photo-1760715651666-c3e408bfdda7?auto=format&fit=crop&w=2200&q=80 |
| homme | Homme qui court la nuit, effet de mouvement | Venti Views | https://unsplash.com/photos/DDoyi1dxAgg | Accueil, tuile Homme | 900 | https://images.unsplash.com/photo-1774719194893-a8e7f20363b1?auto=format&fit=crop&w=900&q=80 |
| | | | | Bandeau de /homme/ | 1800 | https://images.unsplash.com/photo-1774719194893-a8e7f20363b1?auto=format&fit=crop&w=1800&q=80 |
| femme | Femme qui court dans une rue la nuit | Venti Views | https://unsplash.com/photos/Ayd1dEmSSjU | Accueil, tuile Femme | 900 | https://images.unsplash.com/photo-1706459418431-f68031d1b006?auto=format&fit=crop&w=900&q=80 |
| | | | | Bandeau de /femme/ | 1800 | https://images.unsplash.com/photo-1706459418431-f68031d1b006?auto=format&fit=crop&w=1800&q=80 |
| enfant | Quatre garçons qui jouent au ballon sur l'herbe | Robert Collins | https://unsplash.com/photos/tvc5imO5pXk | Accueil, tuile Enfant | 900 | https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=900&q=80 |
| | | | | Bandeau de /enfant/ | 1800 | https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1800&q=80 |
| running | Coureurs pendant un marathon | Mike Cox | https://unsplash.com/photos/laxDhpYqZZc | Tuile Running de /sports/ | 900 | https://images.unsplash.com/photo-1760315972424-1637530daead?auto=format&fit=crop&w=900&q=80 |
| | | | | Bandeau de /sports/running/ | 1800 | https://images.unsplash.com/photo-1760315972424-1637530daead?auto=format&fit=crop&w=1800&q=80 |
| randonnee | Randonneurs vers des sommets (Patagonie) | Toomas Tartes | https://unsplash.com/photos/Yizrl9N_eDA | Accueil, section 02 | 900 | https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80 |
| | | | | Tuile Randonnée de /sports/ | 900 | https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80 |
| | | | | Bandeau de /sports/randonnee/ | 1800 | https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1800&q=80 |
| velo | Cycliste sur une route en forêt | Viktor Bystrov | https://unsplash.com/photos/Gi0OMNguFaw | Tuile Vélo de /sports/ | 900 | https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?auto=format&fit=crop&w=900&q=80 |
| | | | | Bandeau de /sports/velo/ | 1800 | https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?auto=format&fit=crop&w=1800&q=80 |
| ski | Skieur sur une piste (Pirin, Bulgarie) | Angel Balashev | https://unsplash.com/photos/JumFXziY9xs | Tuile Ski de /sports/ | 900 | https://images.unsplash.com/photo-1735749328571-a705c1de6cdd?auto=format&fit=crop&w=900&q=80 |
| | | | | Bandeau de /sports/ski/ | 1800 | https://images.unsplash.com/photo-1735749328571-a705c1de6cdd?auto=format&fit=crop&w=1800&q=80 |
| football | Match de football de nuit | Abigail Keenan | https://unsplash.com/photos/8-s5QuUBtyM | Tuile Football de /sports/ | 900 | https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=900&q=80 |
| | | | | Bandeau de /sports/football/ | 1800 | https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1800&q=80 |
| fitness | Personne prête à soulever une barre en salle | Victor Freitas | https://unsplash.com/photos/WvDYdXDzkhs | Tuile Fitness de /sports/ | 900 | https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80 |
| | | | | Bandeau de /sports/fitness/ | 1800 | https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1800&q=80 |
| atelier | Homme qui répare un vélo en atelier | Anton Savinov | https://unsplash.com/photos/oMpzHtd5qB0 | Accueil, section 03 | 900 | https://images.unsplash.com/photo-1678094583761-acfed21a8ad7?auto=format&fit=crop&w=900&q=80 |
| | | | | Bandeau de /services/ | 1800 | https://images.unsplash.com/photo-1678094583761-acfed21a8ad7?auto=format&fit=crop&w=1800&q=80 |
| | | | | Tuile Atelier vélo de /services/ | 900 | https://images.unsplash.com/photo-1678094583761-acfed21a8ad7?auto=format&fit=crop&w=900&q=80 |
| | | | | Page /services/atelier-velo/ | 1100 | https://images.unsplash.com/photo-1678094583761-acfed21a8ad7?auto=format&fit=crop&w=1100&q=80 |
| locationSki | Chaussures et matériel de ski rangés au mur | Clay Banks | https://unsplash.com/photos/4fMr2hAC78U | Tuile Location de skis | 900 | https://images.unsplash.com/photo-1754583340212-5bddfda09f7e?auto=format&fit=crop&w=900&q=80 |
| | | | | Page /services/location-ski/ | 1100 | https://images.unsplash.com/photo-1754583340212-5bddfda09f7e?auto=format&fit=crop&w=1100&q=80 |
| entretienSki | Fartage d'un ski au fer | Ostbacher Stern | https://unsplash.com/photos/8_NVqfbXVWA | Tuile Entretien des skis | 900 | https://images.unsplash.com/photo-1758631130768-f9f77f8a4def?auto=format&fit=crop&w=900&q=80 |
| | | | | Page /services/entretien-ski/ | 1100 | https://images.unsplash.com/photo-1758631130768-f9f77f8a4def?auto=format&fit=crop&w=1100&q=80 |
| flocage | Maillots rouges et bleus suspendus dans un vestiaire | Meg Boulden | https://unsplash.com/photos/aaOztqCeEYo | Tuile Flocage | 900 | https://images.unsplash.com/photo-1783636748466-123b9c5b8f7f?auto=format&fit=crop&w=900&q=80 |
| | | | | Page /services/flocage/ | 1100 | https://images.unsplash.com/photo-1783636748466-123b9c5b8f7f?auto=format&fit=crop&w=1100&q=80 |
| clubs | Équipe de football réunie sur le terrain | Maximilian Müller | https://unsplash.com/photos/TdjvE-SnB34 | Tuile Clubs de /services/ | 900 | https://images.unsplash.com/photo-1752681304960-bd4e018a04bb?auto=format&fit=crop&w=900&q=80 |
| | | | | Page /clubs/ | 1100 | https://images.unsplash.com/photo-1752681304960-bd4e018a04bb?auto=format&fit=crop&w=1100&q=80 |
| magasin1 | Rangées de baskets en rayon | Danny Greenberg | https://unsplash.com/photos/YtKrSQOLubY | Pages des magasins 1, 4 et 7 (Lyon, Lille, Nantes) | 1000 | https://images.unsplash.com/photo-1760302318631-a8d342cd4951?auto=format&fit=crop&w=1000&q=80 |
| magasin2 | Magasin avec portants de vêtements colorés | Jimmy Funkhouser | https://unsplash.com/photos/leHAI-QNWhU | Pages des magasins 2, 5 et 8 (Paris, Grenoble, Strasbourg) | 1000 | https://images.unsplash.com/photo-1768145488790-185e20abfd08?auto=format&fit=crop&w=1000&q=80 |
| | | | | Bandeau de /a-propos/ | 1800 | https://images.unsplash.com/photo-1768145488790-185e20abfd08?auto=format&fit=crop&w=1800&q=80 |
| magasin3 | Présentoir de crosses en magasin | Anil Baki Durmus | https://unsplash.com/photos/aWhbb-8pERs | Pages des magasins 3 et 6 (Bordeaux, Marseille) | 1000 | https://images.unsplash.com/photo-1762971812776-2d7c3911f876?auto=format&fit=crop&w=1000&q=80 |
| retrait | Une vendeuse remet un sac à un client | Vitaly Gariev | https://unsplash.com/photos/ku3ywiHnkIU | Accueil, section 01 | 900 | https://images.unsplash.com/photo-1753161028463-62a316670f2d?auto=format&fit=crop&w=900&q=80 |
| carte | Paiement sans contact avec un téléphone | CardMapr.nl | https://unsplash.com/photos/XH2JFgT4Abc | Accueil, section 04 | 900 | https://images.unsplash.com/photo-1599050751795-6cdaafbc2319?auto=format&fit=crop&w=900&q=80 |

### 9.2 Photos des produits

Chaque produit utilise la même photo à 5 tailles : carte produit 600, fiche produit grande vue 1300, deux vues recadrées 700 × 700 (`&h=700&crop=left` et `&h=700&crop=right`), ligne de panier 200, suggestion de recherche 80.

| Réf. | Ce que montre la photo | Auteur | Page Unsplash | Adresse de la carte (600) | Adresse de la fiche (1300) | Vue recadrée gauche | Vue recadrée droite |
|---|---|---|---|---|---|---|---|
| RN1001 | Paire de chaussures de running grises | Martin Katler | https://unsplash.com/photos/Y4fKN-RlMV4 | https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| RN1002 | Jeune femme qui lace ses chaussures | Gabriel Martin | https://unsplash.com/photos/U-vsVAcFA7I | https://images.unsplash.com/photo-1759476530394-4742b638be41?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1759476530394-4742b638be41?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1759476530394-4742b638be41?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1759476530394-4742b638be41?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| RN1003 | Chaussures de trail boueuses sur un rocher | Lydia Verbeke | https://unsplash.com/photos/3ixBaoXmm_8 | https://images.unsplash.com/photo-1793415486840-34ffd80b1dd3?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1793415486840-34ffd80b1dd3?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1793415486840-34ffd80b1dd3?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1793415486840-34ffd80b1dd3?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| RN1004 | Femme en tenue de sport en extérieur | Olek Buzunov | https://unsplash.com/photos/Z5ap29phcRE | https://images.unsplash.com/photo-1774791581006-82c995251341?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1774791581006-82c995251341?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1774791581006-82c995251341?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1774791581006-82c995251341?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| RN1005 | Homme en t-shirt gris qui court en ville | nobleseed | https://unsplash.com/photos/ndNCLUSZTFQ | https://images.unsplash.com/photo-1787155609028-37588498f2ae?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1787155609028-37588498f2ae?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1787155609028-37588498f2ae?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1787155609028-37588498f2ae?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| RD2001 | Chaussures de randonnée en cuir sur un sentier | Hanna Lazar | https://unsplash.com/photos/d2h7GKSLP2E | https://images.unsplash.com/photo-1788070637551-24858fcf50b5?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1788070637551-24858fcf50b5?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1788070637551-24858fcf50b5?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1788070637551-24858fcf50b5?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| RD2002 | Sac à dos de randonnée sur un rocher | Josiah Weiss | https://unsplash.com/photos/8sjBzL1IyMo | https://images.unsplash.com/photo-1509762774605-f07235a08f1f?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1509762774605-f07235a08f1f?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1509762774605-f07235a08f1f?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1509762774605-f07235a08f1f?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| VL3001 | Vélo de route blanc | Olegs Jonins | https://unsplash.com/photos/hEVbhs1EI7A | https://images.unsplash.com/photo-1786916901401-338c6ce2e6de?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1786916901401-338c6ce2e6de?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1786916901401-338c6ce2e6de?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1786916901401-338c6ce2e6de?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| VL3002 | Casque de vélo sur un muret | Danilo Lessa Bernardineli | https://unsplash.com/photos/AV9c8hWk_8Y | https://images.unsplash.com/photo-1702693008936-112724759019?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1702693008936-112724759019?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1702693008936-112724759019?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1702693008936-112724759019?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| VL3003 | Enfant à vélo sur un chemin en forêt | Sven Eisenschmidt | https://unsplash.com/photos/EgyX7h-CO3s | https://images.unsplash.com/photo-1773521478765-3bfd7d398456?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1773521478765-3bfd7d398456?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1773521478765-3bfd7d398456?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1773521478765-3bfd7d398456?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| SK4001 | Skis plantés dans la neige | Darien Attridge | https://unsplash.com/photos/OKa6B9tbt2o | https://images.unsplash.com/photo-1759938049570-dd3f0c2f9c8d?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1759938049570-dd3f0c2f9c8d?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1759938049570-dd3f0c2f9c8d?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1759938049570-dd3f0c2f9c8d?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| SK4002 | Femme en veste verte dans la neige | Karsten Winegeart | https://unsplash.com/photos/CA0xocGZSFM | https://images.unsplash.com/photo-1614270262860-f20d4c6ab4f9?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1614270262860-f20d4c6ab4f9?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1614270262860-f20d4c6ab4f9?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1614270262860-f20d4c6ab4f9?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| SK4003 | Petit enfant en combinaison jaune dans la neige | Fredrik Solli Wandem | https://unsplash.com/photos/cadA51KmfIw | https://images.unsplash.com/photo-1699516781997-21beee06a67f?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1699516781997-21beee06a67f?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1699516781997-21beee06a67f?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1699516781997-21beee06a67f?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| FT5001 | Gros plan d'un maillot de football numéro 16 | Vladislav Igumnov | https://unsplash.com/photos/nU2xyrpa0tg | https://images.unsplash.com/photo-1693683224122-0a8e206f248d?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1693683224122-0a8e206f248d?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1693683224122-0a8e206f248d?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1693683224122-0a8e206f248d?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| FT5002 | Chaussures de football noires à crampons verts | Yui Amari | https://unsplash.com/photos/pYNNRgoMzZc | https://images.unsplash.com/photo-1791797248947-3a2d1ef86a12?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1791797248947-3a2d1ef86a12?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1791797248947-3a2d1ef86a12?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1791797248947-3a2d1ef86a12?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| FT5003 | Ballon de football classique sur l'herbe | Noa Genoud | https://unsplash.com/photos/dHZAiGK0KYg | https://images.unsplash.com/photo-1769356636430-e04718f78ee8?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1769356636430-e04718f78ee8?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1769356636430-e04718f78ee8?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1769356636430-e04718f78ee8?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| FN6001 | Paire d'haltères sur une table | Blend Archive | https://unsplash.com/photos/vDkKAbY__v4 | https://images.unsplash.com/photo-1703668984128-b506579acdd2?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1703668984128-b506579acdd2?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1703668984128-b506579acdd2?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1703668984128-b506579acdd2?auto=format&fit=crop&w=700&q=80&h=700&crop=right |
| FN6002 | Femme en legging noir avec une montre connectée | Zulfugar Karimov | https://unsplash.com/photos/wqriCjktJmY | https://images.unsplash.com/photo-1762331660576-cbf66a7db84d?auto=format&fit=crop&w=600&q=80 | https://images.unsplash.com/photo-1762331660576-cbf66a7db84d?auto=format&fit=crop&w=1300&q=80 | https://images.unsplash.com/photo-1762331660576-cbf66a7db84d?auto=format&fit=crop&w=700&q=80&h=700&crop=left | https://images.unsplash.com/photo-1762331660576-cbf66a7db84d?auto=format&fit=crop&w=700&q=80&h=700&crop=right |

**Photos les moins fidèles au produit** (à remplacer si on trouve mieux) : FN6001 (haltères classiques, pas réglables), RN1004 (veste peu visible), SK4002 (portrait plutôt que photo produit), FT5001 (maillot sans indication de taille enfant).

## 10. Accessibilité et référencement

- `lang="fr"`, lien « Aller au contenu », contours dorés visibles au clavier, libellés sur tous les champs et boutons d'icône, textes alternatifs sur les photos, `aria-pressed` sur les boutons de taille et d'envie, animations respectant « mouvement réduit ».
- Chaque page a son titre (« <titre> | Intersport (maquette étudiante) ») et sa description.
- Données structurées : `WebSite` avec recherche (accueil), `BreadcrumbList` (fil d'Ariane), `Product` (fiches), `SportingGoodsStore` (magasins).
- `noindex, nofollow` partout (maquette non officielle).
- Mise en page sans débordement horizontal de 390 px à 1920 px.

## 11. Les données exactes

Grilles de tailles : chaussure 39 à 46 ; chaussure enfant 28, 30, 32, 34, 36, 38 ; textile XS à XXL ; textile enfant 6, 8, 10, 12, 14 ans ; vélo S à XL ; ski 156, 163, 170, 177 cm ; unique « Taille unique ».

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


## 12. Tests de recette (le site est accepté si tout passe)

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

## 13. Ce qu'il ne faut pas changer

- Le bandeau « projet étudiant, site non officiel » et le `noindex` : ils évitent que la maquette passe pour le vrai site.
- Aucun logo officiel d'Intersport : le logo reste le mot « INTERSPORT » en lettres.
- Toutes les données restent fictives et marquées comme telles.

## Annexe A. Mesures exactes de chaque élément

Valeurs relevées automatiquement dans le navigateur sur la maquette publiée, à 1440 px (ordinateur) et à 390 px (mobile). Couleurs en hexadécimal, tailles en pixels. Sur mobile, seules les valeurs qui changent sont indiquées.

### Page (fond, texte)

Sélecteur CSS : `body` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #0B1D26 | identique |
| Taille affichée | 1440 × 9600 px | 390 × 12268 px |

### Bandeau maquette

Sélecteur CSS : `.demo` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 12.5px | identique |
| Graisse | 400 | identique |
| Interligne | 19.375px | identique |
| Couleur du texte | #CFD8DE | identique |
| Fond | #06121A | identique |
| Marge intérieure (padding) | 7px 16px | identique |
| Taille affichée | 1440 × 33 px | 390 × 72 px |

### Barre d'infos

Sélecteur CSS : `.topbar` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 13px | identique |
| Graisse | 400 | identique |
| Interligne | 20.15px | identique |
| Couleur du texte | #A9B7C0 | identique |
| Fond | #06121A | identique |
| Taille affichée | 1440 × 38 px | 390 × 38 px |

### En-tête

Sélecteur CSS : `header.site` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #0B1D26 à 88 % | identique |
| Taille affichée | 1440 × 73 px | 390 × 65 px |

### Logo

Sélecteur CSS : `.logo` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Playfair Display | identique |
| Taille | 26px | 21px |
| Graisse | 600 | identique |
| Interligne | 40.3px | 32.55px |
| Espacement des lettres | 1.56px | 1.26px |
| Couleur du texte | #FFFFFF | identique |
| Espace entre éléments (gap) | 8px | 6px |
| Taille affichée | 184 × 40 px | 148 × 33 px |

### Lien du menu

Sélecteur CSS : `nav.main .dd-t` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15px | 14.5px |
| Graisse | 600 | identique |
| Interligne | 23.25px | 22.475px |
| Couleur du texte | #FFFFFF | identique |
| Marge intérieure (padding) | 10px 11px | 10px 7px |
| Arrondi | 8px | identique |
| Taille affichée | 78 × 43 px | 0 × 0 px |

### Lien Promos

Sélecteur CSS : `.dd-t.promo` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15px | 14.5px |
| Graisse | 600 | identique |
| Interligne | 23.25px | 22.475px |
| Couleur du texte | #FBD784 | identique |
| Marge intérieure (padding) | 10px 11px | 10px 7px |
| Arrondi | 8px | identique |
| Taille affichée | 77 × 43 px | 0 × 0 px |

### Champ de recherche

Sélecteur CSS : `.search input` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14px | identique |
| Graisse | 400 | identique |
| Interligne | 21.7px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #FFFFFF à 6 % | identique |
| Marge intérieure (padding) | 0px 18px 0px 44px | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Arrondi | 99px | identique |
| Taille affichée | 162 × 44 px | 0 × 0 px |

### Bouton Mon magasin

Sélecteur CSS : `.store-btn` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 13.5px | identique |
| Graisse | 600 | identique |
| Interligne | 20.925px | identique |
| Couleur du texte | #FFFFFF | identique |
| Marge intérieure (padding) | 0px 14px | 0px 6px |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Arrondi | 99px | identique |
| Espace entre éléments (gap) | 8px | identique |
| Taille affichée | 130 × 44 px | 40 × 44 px |

### Pastille du panier

Sélecteur CSS : `.badge` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 11px | identique |
| Graisse | 700 | identique |
| Interligne | 17.05px | identique |
| Couleur du texte | #0B1D26 | identique |
| Fond | #FBD784 | identique |
| Arrondi | 99px | identique |
| Taille affichée | 0 × 0 px | identique |

### Haut de page (hero)

Sélecteur CSS : `.mn-hero` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Hauteur min | 900px | identique |
| Taille affichée | 1440 × 900 px | 390 × 900 px |

### Petit titre du hero

Sélecteur CSS : `.mn-hero .tagline` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 13px | 11px |
| Graisse | 800 | identique |
| Interligne | 20.15px | 17.05px |
| Espacement des lettres | 5.46px | 3.3px |
| Casse | MAJUSCULES | identique |
| Couleur du texte | #FBD784 | identique |
| Espace entre éléments (gap) | 22px | 14px |
| Taille affichée | 711 × 20 px | 358 × 34 px |

### Titre du hero

Sélecteur CSS : `.mn-hero h1` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Playfair Display | identique |
| Taille | 88px | 44px |
| Graisse | 500 | identique |
| Interligne | 95.04px | 47.52px |
| Couleur du texte | #FFFFFF | identique |
| Largeur max | 950px | identique |
| Taille affichée | 711 × 190 px | 358 × 95 px |

### Texte du hero

Sélecteur CSS : `.mn-lead` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 18px | identique |
| Graisse | 400 | identique |
| Interligne | 27.9px | identique |
| Couleur du texte | #E2E8EC | identique |
| Largeur max | 560px | identique |
| Taille affichée | 560 × 84 px | 358 × 112 px |

### Bouton principal

Sélecteur CSS : `.mn-hero .btn-red` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15px | identique |
| Graisse | 700 | identique |
| Interligne | 23.25px | identique |
| Couleur du texte | #0B1D26 | identique |
| Fond | #FBD784 | identique |
| Marge intérieure (padding) | 0px 26px | identique |
| Arrondi | 4px | identique |
| Espace entre éléments (gap) | 10px | identique |
| Taille affichée | 157 × 52 px | identique |

### Bouton secondaire

Sélecteur CSS : `.mn-hero .btn-line` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15px | identique |
| Graisse | 700 | identique |
| Interligne | 23.25px | identique |
| Couleur du texte | #FFFFFF | identique |
| Marge intérieure (padding) | 0px 26px | identique |
| Bordure | 1px solid #FFFFFF à 60 % | identique |
| Arrondi | 4px | identique |
| Espace entre éléments (gap) | 10px | identique |
| Taille affichée | 241 × 52 px | identique |

### Encadré magasin du hero

Sélecteur CSS : `.mn-hero .hero-store` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14px | identique |
| Graisse | 400 | identique |
| Interligne | 21.7px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #0B1D26 à 45 % | identique |
| Marge intérieure (padding) | 12px 18px | identique |
| Bordure | 1px solid #FFFFFF à 20 % | identique |
| Arrondi | 14px | identique |
| Espace entre éléments (gap) | 14px | identique |
| Taille affichée | 478 × 48 px | 358 × 69 px |

### Lien Découvrir

Sélecteur CSS : `.mn-down` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 700 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Espace entre éléments (gap) | 12px | identique |
| Taille affichée | 105 × 25 px | identique |

### Texte Suivez-nous

Sélecteur CSS : `.mn-social span` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15px | identique |
| Graisse | 700 | identique |
| Interligne | 23.25px | identique |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 23 × 92 px | 0 × 0 px |

### Repère de sections

Sélecteur CSS : `.mn-slider` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Marge intérieure (padding) | 0px 26px 0px 0px | identique |
| Espace entre éléments (gap) | 26px | identique |
| Taille affichée | 73 × 270 px | 0 × 0 px |

### Lien du repère

Sélecteur CSS : `.mn-slider a` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15px | identique |
| Graisse | 700 | identique |
| Interligne | 23.25px | identique |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 44 × 23 px | 0 × 0 px |

### Section numérotée

Sélecteur CSS : `.mn-sec` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Marge intérieure (padding) | 120px 0px | 80px 0px |
| Taille affichée | 1440 × 946 px | 390 × 976 px |

### Grand numéro

Sélecteur CSS : `.mn-num` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 240px | 110px |
| Graisse | 800 | identique |
| Interligne | 240px | 110px |
| Couleur du texte | #FFFFFF à 10 % | identique |
| Taille affichée | 267 × 240 px | 122 × 110 px |

### Petit titre de section

Sélecteur CSS : `.mn-txt .tagline` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 13px | 11px |
| Graisse | 800 | identique |
| Interligne | 20.15px | 17.05px |
| Espacement des lettres | 5.46px | 3.3px |
| Casse | MAJUSCULES | identique |
| Couleur du texte | #FBD784 | identique |
| Espace entre éléments (gap) | 22px | 14px |
| Taille affichée | 479 × 20 px | 350 × 17 px |

### Titre de section

Sélecteur CSS : `.mn-txt h2` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Playfair Display | identique |
| Taille | 60.48px | 38px |
| Graisse | 500 | identique |
| Interligne | 67.7376px | 42.56px |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 479 × 135 px | 350 × 85 px |

### Paragraphe de section

Sélecteur CSS : `.mn-txt p` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 18px | 16px |
| Graisse | 500 | identique |
| Interligne | 30.6px | 27.2px |
| Couleur du texte | #E6ECEF | identique |
| Taille affichée | 479 × 122 px | 350 × 136 px |

### Liste de section

Sélecteur CSS : `.mn-list` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #E6ECEF | identique |
| Espace entre éléments (gap) | 8px | identique |
| Taille affichée | 461 × 123 px | 332 × 148 px |

### Lien En savoir plus

Sélecteur CSS : `.mn-more` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15px | identique |
| Graisse | 700 | identique |
| Interligne | 23.25px | identique |
| Couleur du texte | #FBD784 | identique |
| Espace entre éléments (gap) | 14px | identique |
| Taille affichée | 189 × 23 px | identique |

### Photo de section

Sélecteur CSS : `.mn-img img` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #102634 | identique |
| Largeur max | 100% | identique |
| Taille affichée | 555 × 706 px | 350 × 263 px |

### Tuile Homme/Femme/Enfant

Sélecteur CSS : `.genres .tile` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Marge intérieure (padding) | 24px | identique |
| Hauteur min | 360px | identique |
| Taille affichée | 389 × 360 px | 350 × 360 px |

### Titre de tuile

Sélecteur CSS : `.tile h3` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Playfair Display | identique |
| Taille | 30px | identique |
| Graisse | 700 | identique |
| Interligne | 30.6px | identique |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 216 × 31 px | identique |

### Bouton de sport

Sélecteur CSS : `.mn-sports a` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 600 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Marge intérieure (padding) | 10px 18px | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Taille affichée | 102 × 47 px | identique |

### Carte produit

Sélecteur CSS : `.card` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #0F2430 | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Taille affichée | 285 × 500 px | 169 × 412 px |

### Marque (carte)

Sélecteur CSS : `.card .brand` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 12.5px | identique |
| Graisse | 700 | identique |
| Interligne | 19.375px | identique |
| Espacement des lettres | 0.6px | identique |
| Casse | MAJUSCULES | identique |
| Couleur du texte | #A9B7C0 | identique |
| Taille affichée | 251 × 19 px | 143 × 19 px |

### Nom du produit (carte)

Sélecteur CSS : `.card h3` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15.5px | 14px |
| Graisse | 600 | identique |
| Interligne | 20.925px | 18.9px |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 251 × 21 px | 143 × 38 px |

### Étoiles et note

Sélecteur CSS : `.stars` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 13px | identique |
| Graisse | 400 | identique |
| Interligne | 20.15px | identique |
| Couleur du texte | #A9B7C0 | identique |
| Taille affichée | 251 × 20 px | 143 × 40 px |

### Prix

Sélecteur CSS : `.price b` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 20px | identique |
| Graisse | 700 | identique |
| Interligne | 31px | identique |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 72 × 31 px | identique |

### Ancien prix

Sélecteur CSS : `.price s` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14px | identique |
| Graisse | 400 | identique |
| Interligne | 21.7px | identique |
| Couleur du texte | #8EA0AA | identique |
| Taille affichée | 49 × 22 px | identique |

### Étiquette de promo

Sélecteur CSS : `.tag` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 12px | identique |
| Graisse | 700 | identique |
| Interligne | 18.6px | identique |
| Couleur du texte | #0B1D26 | identique |
| Fond | #FBD784 | identique |
| Marge intérieure (padding) | 4px 10px | identique |
| Arrondi | 6px | identique |
| Taille affichée | 56 × 27 px | identique |

### Ligne de stock

Sélecteur CSS : `.stock` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 13px | identique |
| Graisse | 600 | identique |
| Interligne | 20.15px | identique |
| Couleur du texte | #A9B7C0 | identique |
| Espace entre éléments (gap) | 7px | identique |
| Taille affichée | 251 × 40 px | 143 × 60 px |

### Bouton envie

Sélecteur CSS : `.fav` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #0B1D26 à 80 % | identique |
| Arrondi | 50% | identique |
| Taille affichée | 38 × 38 px | identique |

### Bloc magasins

Sélecteur CSS : `.stores` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Arrondi | 20px | identique |
| Hauteur min | 480px | identique |
| Taille affichée | 1200 × 778 px | 350 × 798 px |

### Carte magasin (liste)

Sélecteur CSS : `.st` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14px | identique |
| Graisse | 400 | identique |
| Interligne | 21.7px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #0F2430 | identique |
| Marge intérieure (padding) | 14px | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Arrondi | 12px | identique |
| Taille affichée | 347 × 161 px | 295 × 161 px |

### Bloc avis

Sélecteur CSS : `.rv` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #0F2430 | identique |
| Marge intérieure (padding) | 28px | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Arrondi | 14px | identique |
| Taille affichée | 341 × 213 px | 350 × 151 px |

### Avis mis en avant

Sélecteur CSS : `.rv.hl` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #102634 | identique |
| Marge intérieure (padding) | 28px | identique |
| Bordure | 1px solid #FBD784 | identique |
| Arrondi | 14px | identique |
| Taille affichée | 478 × 213 px | 350 × 266 px |

### Note 4,5

Sélecteur CSS : `.score` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Playfair Display | identique |
| Taille | 72px | identique |
| Graisse | 500 | identique |
| Interligne | 72px | identique |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 283 × 72 px | 292 × 72 px |

### Bloc newsletter

Sélecteur CSS : `.news` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #102634 | identique |
| Marge intérieure (padding) | 56px | 36px 24px |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Espace entre éléments (gap) | 30px | identique |
| Taille affichée | 1200 × 398 px | 350 × 437 px |

### Titre newsletter

Sélecteur CSS : `.news h2` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Playfair Display | identique |
| Taille | 48px | 30px |
| Graisse | 500 | identique |
| Interligne | 48.96px | 30.6px |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 807 × 49 px | 300 × 61 px |

### Pied de page

Sélecteur CSS : `footer` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14px | identique |
| Graisse | 400 | identique |
| Interligne | 21.7px | identique |
| Couleur du texte | #CFD8DE | identique |
| Fond | #0B1D26 | identique |
| Marge intérieure (padding) | 64px 0px 26px | identique |
| Taille affichée | 1440 × 390 px | 390 × 1186 px |

### Titre de colonne (pied)

Sélecteur CSS : `.fh` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 18px | identique |
| Graisse | 700 | identique |
| Interligne | 18.36px | identique |
| Couleur du texte | #FBD784 | identique |
| Taille affichée | 252 × 18 px | 350 × 18 px |

### Slogan (pied)

Sélecteur CSS : `.ft-slogan` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14px | identique |
| Graisse | 600 | identique |
| Interligne | 22.4px | identique |
| Couleur du texte | #FFFFFF | identique |
| Largeur max | 320px | identique |
| Taille affichée | 320 × 45 px | identique |

### Ligne légale

Sélecteur CSS : `.legal` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 12.5px | identique |
| Graisse | 400 | identique |
| Interligne | 19.375px | identique |
| Couleur du texte | #8EA0AA | identique |
| Marge intérieure (padding) | 22px 0px 0px | identique |
| Espace entre éléments (gap) | 20px | identique |
| Taille affichée | 1200 × 42 px | 350 × 140 px |

### Bouton aide en ligne

Sélecteur CSS : `.chat-b` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #0B1D26 | identique |
| Fond | #FBD784 | identique |
| Arrondi | 50% | identique |
| Taille affichée | 58 × 58 px | 52 × 52 px |

### Bandeau cookies

Sélecteur CSS : `.cookie` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14px | identique |
| Graisse | 400 | identique |
| Interligne | 21.7px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #0F2430 | identique |
| Marge intérieure (padding) | 18px 20px | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Arrondi | 16px | identique |
| Largeur max | 760px | identique |
| Taille affichée | 760 × 135 px | 358 × 300 px |

### Message éphémère

Sélecteur CSS : `.toast` (page : accueil)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14.5px | identique |
| Graisse | 600 | identique |
| Interligne | 22.475px | identique |
| Couleur du texte | #0B1D26 | identique |
| Fond | #FBD784 | identique |
| Marge intérieure (padding) | 14px 22px | identique |
| Arrondi | 12px | identique |
| Opacité | 0 | identique |
| Taille affichée | 104 × 50 px | identique |

### Bandeau de page intérieure

Sélecteur CSS : `.lhero` (page : sports/running/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #0B1D26 | identique |
| Marge intérieure (padding) | 110px 0px 70px | identique |
| Taille affichée | 1440 × 340 px | 390 × 327 px |

### Titre de page intérieure

Sélecteur CSS : `.lhero h1` (page : sports/running/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Playfair Display | identique |
| Taille | 80px | 44px |
| Graisse | 500 | identique |
| Interligne | 81.6px | 44.88px |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 1200 × 82 px | 350 × 45 px |

### Intro de page intérieure

Sélecteur CSS : `.lhero p` (page : sports/running/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 17px | identique |
| Graisse | 400 | identique |
| Interligne | 26.35px | identique |
| Couleur du texte | #D5DDE2 | identique |
| Largeur max | 620px | identique |
| Taille affichée | 620 × 26 px | 350 × 53 px |

### Fil d'Ariane

Sélecteur CSS : `.crumbs` (page : sports/running/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 13.5px | identique |
| Graisse | 400 | identique |
| Interligne | 20.925px | identique |
| Couleur du texte | #A9B7C0 | identique |
| Marge intérieure (padding) | 18px 20px | identique |
| Largeur max | 1240px | identique |
| Taille affichée | 1240 × 57 px | 390 × 57 px |

### Titre de filtre

Sélecteur CSS : `.filt legend` (page : sports/running/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15px | identique |
| Graisse | 700 | identique |
| Interligne | 23.25px | identique |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 61 × 23 px | 0 × 0 px |

### Case à cocher (libellé)

Sélecteur CSS : `.chk` (page : sports/running/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14px | identique |
| Graisse | 500 | identique |
| Interligne | 19.6px | identique |
| Couleur du texte | #FFFFFF | identique |
| Espace entre éléments (gap) | 10px | identique |
| Taille affichée | 254 × 20 px | 0 × 0 px |

### Menu de tri

Sélecteur CSS : `.sort select` (page : sports/running/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14px | identique |
| Graisse | 400 | identique |
| Interligne | normal | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #FFFFFF à 6 % | identique |
| Marge intérieure (padding) | 0px 10px | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Arrondi | 10px | identique |
| Taille affichée | 149 × 40 px | identique |

### Grille de produits

Sélecteur CSS : `.grid.g3` (page : sports/running/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 400 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Espace entre éléments (gap) | 20px | 12px |
| Taille affichée | 908 × 1028 px | 350 × 1278 px |

### Nom du produit (fiche)

Sélecteur CSS : `.buy h1` (page : p/chaussures-de-running-pulse-3-homme-RN1001/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Playfair Display | identique |
| Taille | 46px | identique |
| Graisse | 500 | identique |
| Interligne | 46.92px | identique |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 508 × 94 px | 350 × 141 px |

### Prix (fiche)

Sélecteur CSS : `.buy .price b` (page : p/chaussures-de-running-pulse-3-homme-RN1001/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 30px | identique |
| Graisse | 700 | identique |
| Interligne | 46.5px | identique |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 112 × 47 px | identique |

### Bouton de taille

Sélecteur CSS : `.sizes button` (page : p/chaussures-de-running-pulse-3-homme-RN1001/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 600 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Arrondi | 10px | identique |
| Taille affichée | 121 × 48 px | 82 × 48 px |

### Encadré retrait / livraison

Sélecteur CSS : `.box` (page : p/chaussures-de-running-pulse-3-homme-RN1001/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14.5px | identique |
| Graisse | 400 | identique |
| Interligne | 22.475px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #0F2430 | identique |
| Marge intérieure (padding) | 18px | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Arrondi | 14px | identique |
| Taille affichée | 508 × 206 px | 350 × 206 px |

### Bouton Ajouter au panier

Sélecteur CSS : `.btn-red` (page : p/chaussures-de-running-pulse-3-homme-RN1001/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15px | identique |
| Graisse | 700 | identique |
| Interligne | 23.25px | identique |
| Couleur du texte | #0B1D26 | identique |
| Fond | #FBD784 | identique |
| Marge intérieure (padding) | 0px 26px | identique |
| Arrondi | 4px | identique |
| Espace entre éléments (gap) | 10px | identique |
| Taille affichée | 426 × 52 px | 268 × 52 px |

### Titre d'accordéon

Sélecteur CSS : `.acc summary` (page : p/chaussures-de-running-pulse-3-homme-RN1001/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 16px | identique |
| Graisse | 700 | identique |
| Interligne | 24.8px | identique |
| Couleur du texte | #FFFFFF | identique |
| Taille affichée | 508 × 31 px | 350 × 31 px |

### Étape de commande

Sélecteur CSS : `.co-steps li` (page : panier/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 13.5px | identique |
| Graisse | 600 | identique |
| Interligne | 20.925px | identique |
| Couleur du texte | #0B1D26 | identique |
| Fond | #FBD784 | identique |
| Marge intérieure (padding) | 8px 14px | identique |
| Arrondi | 99px | identique |
| Taille affichée | 83 × 37 px | identique |

### Étape active

Sélecteur CSS : `.co-steps li.on` (page : panier/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 13.5px | identique |
| Graisse | 600 | identique |
| Interligne | 20.925px | identique |
| Couleur du texte | #0B1D26 | identique |
| Fond | #FBD784 | identique |
| Marge intérieure (padding) | 8px 14px | identique |
| Arrondi | 99px | identique |
| Taille affichée | 83 × 37 px | identique |

### Champ de formulaire

Sélecteur CSS : `.inp` (page : panier/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 15px | identique |
| Graisse | 600 | identique |
| Interligne | normal | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #FFFFFF à 6 % | identique |
| Marge intérieure (padding) | 0px 14px | identique |
| Bordure | 1px solid #FFFFFF à 12 % | identique |
| Arrondi | 12px | identique |
| Taille affichée | 0 × 0 px | identique |

### Choix retrait / livraison

Sélecteur CSS : `.mode.big label` (page : panier/)

| Propriété | Ordinateur (1440 px) | Mobile (390 px) |
|---|---|---|
| Police | Figtree | identique |
| Taille | 14px | identique |
| Graisse | 400 | identique |
| Interligne | 21.7px | identique |
| Couleur du texte | #FFFFFF | identique |
| Fond | #FBD784 à 8 % | identique |
| Marge intérieure (padding) | 16px | identique |
| Bordure | 1px solid #FBD784 | identique |
| Arrondi | 14px | identique |
| Espace entre éléments (gap) | 12px | identique |
| Taille affichée | 0 × 0 px | identique |

## Annexe B. Tous les textes des autres pages

Texte exact affiché dans la zone principale de chaque type de page (sans l'en-tête ni le pied de page). Les éléments cachés au départ (étapes suivantes de la commande, espace connecté) sont inclus.

### La coopérative (/a-propos/)

```text
Une coopérative de commerçants

Chaque magasin appartient à un commerçant indépendant qui connaît sa ville et ses clients.

Depuis 1968

Intersport est présent en France depuis 1968. Nos associés tiennent leur magasin, choisissent leur équipe et décident ensemble des grandes orientations de l'enseigne.

Nous proposons les grandes marques du sport et nos marques maison (Energetics, McKinley, Nakamura, Firefly, Pro Touch, Tecnopro), avec un vrai service : conseil, atelier, location.

environ 950
magasins en France
1968
arrivée en France
environ 15 000
personnes dans le réseau
6
marques maison
```

### Aide (/aide/)

```text
Comment pouvons-nous vous aider ?

Les réponses aux questions les plus fréquentes, le suivi de commande et le contact du service client.

Comment fonctionne le retrait en 1 h ?

Choisissez votre magasin, commandez et payez en ligne. Si tous les articles sont en stock dans ce magasin, la commande est prête en 1 h pendant les heures d'ouverture et vous recevez un SMS. Sinon, elle est prête sous 48 h.

Quels sont les délais et frais de livraison ?

Livraison en 48 h avec Colissimo, le lendemain avec Chronopost, ou en 3 à 5 jours en point relais Mondial Relay. Offerte dès 50 € d'achat, sinon 4,99 €.

Comment retourner ou échanger un article ?

Vous avez 30 jours. Le plus simple : rapportez l'article dans n'importe quel magasin, c'est gratuit et immédiat. Vous pouvez aussi faire un retour par La Poste depuis votre compte.

Quels moyens de paiement acceptez-vous ?

Carte bancaire, PayPal, Apple Pay, et paiement en 3 ou 4 fois sans frais dès 100 €. Les paiements sont sécurisés (3D Secure).

Comment choisir ma taille ?

Chaque fiche produit a un guide des tailles par marque et par type d'article. En cas de doute, faites-vous conseiller en magasin.

Comment fonctionne la carte club ?

1 € dépensé = 1 point, en ligne comme en magasin. Tous les 1 500 points, vous recevez un bon de 10 €. La carte est gratuite.

Dois-je créer un compte pour commander ?

Non. Le compte sert seulement à cumuler vos points et à retrouver vos commandes.

Suivre ma commande
Numéro de commande
Voir le suivi

Écrire au service client
E-mail
Message
Envoyer

Réponse sous 24 h ouvrées. Ou utilisez l'aide en ligne en bas à droite.
```

### Clubs et associations (/clubs/)

```text
Clubs et associations

Équipez toute l'équipe en une fois : maillots floqués, ballons, sacs, chaussures. Le magasin le plus proche de votre club prépare un devis et vous répond sous 48 h.

Tarifs dégressifs selon la quantité
Flocage des noms, numéros et du logo du club
Livraison au club ou retrait en magasin
Demande de devis
Nom du club ou de l'association
Votre nom
Téléphone
E-mail
Sport
Running
Randonnée
Vélo
Ski
Football
Fitness
Autre
Nombre de joueurs
Magasin le plus proche du club
Lyon Part-Dieu
Paris La Défense
Bordeaux Mérignac
Lille Englos
Grenoble Échirolles
Marseille La Valentine
Nantes Atlantis
Strasbourg Vendenheim
Votre besoin
J'accepte que mes coordonnées soient transmises au magasin choisi pour traiter ma demande (voir la
politique de confidentialité
).
Envoyer ma demande
```

### Page service (exemple : atelier vélo) (/services/atelier-velo/)

```text
Atelier vélo

Révision complète, réglage des freins et des vitesses, changement de pneus et de chambres à air. Nos techniciens vérifient aussi la sécurité de votre vélo avant de vous le rendre.

Tarif

Révision à partir de 39 €

Délai

Prêt le jour même si déposé avant 11 h

Membres de la carte club : -20 % sur les révisions vélo et ski.

Réserver un créneau
Prestation
Révision vélo
Location de skis
Entretien des skis
Flocage de maillot
Magasin
Lyon Part-Dieu
Paris La Défense
Bordeaux Mérignac
Lille Englos
Grenoble Échirolles
Marseille La Valentine
Nantes Atlantis
Strasbourg Vendenheim
Jour
jeu.
17
ven.
18
sam.
19
lun.
21
mar.
22
mer.
23
Heure
10:00
11:00
12:00
14:00
15:00
16:00
17:00
18:00
Téléphone pour le SMS de rappel
Confirmer le rendez-vous

Rendez-vous gratuit et annulable jusqu'à la veille. Vous recevez un SMS de rappel.
```

### Page magasin (exemple : Lyon Part-Dieu) (/magasins/lyon-part-dieu/)

```text
Lyon Part-Dieu

Centre commercial de démonstration, 69003 Lyon

Choisir ce magasin
Itinéraire
04 00 00 00 01
Horaires
Lundi	10 h 00 - 20 h 00
Mardi	10 h 00 - 20 h 00
Mercredi	10 h 00 - 20 h 00
Jeudi	10 h 00 - 20 h 00
Vendredi	10 h 00 - 20 h 00
Samedi	10 h 00 - 20 h 00
Dimanche	Fermé
Services du magasin
Atelier vélo
Flocage de maillots
Retrait en 1 h et retours gratuits
Devis clubs et associations
Les avis sur ce magasin
★★★★★ « Équipe très à l'écoute, j'ai trouvé mes chaussures en dix minutes. » Avis d'exemple
Lyon
```

### Mon compte (avant connexion) (/compte/)

```text
Mon compte

Une seule carte pour vos achats en ligne et en magasin. Pas de mot de passe : on vous envoie un lien de connexion par e-mail.

Prénom
E-mail
Je souhaite recevoir les offres par e-mail (facultatif)
Recevoir mon lien de connexion

Maquette : la connexion est simulée, aucune donnée ne quitte votre navigateur.

Bonjour
Se déconnecter
INTERSPORT
CLUB
Vos points
0
Mon magasin

Aucun magasin choisi

Changer
Commandes et tickets
Mes envies
Rendez-vous
Mes données

Conformément au RGPD, vous pouvez télécharger ou supprimer vos données à tout moment.

Télécharger mes données
Supprimer mon compte
```

### Commande (/panier/)

```text
Panier
Retrait ou livraison
Coordonnées
Paiement
Mon panier

Votre panier est vide. Continuer mes achats

Continuer
Retrait ou livraison
Retrait en magasin en 1 h
Gratuit. Prêt en 1 h si tout est en stock, sinon sous 48 h.
Livraison
Offerte dès 50 €, sinon 4,99 €.
Magasin de retrait
Lyon Part-Dieu
Paris La Défense
Bordeaux Mérignac
Lille Englos
Grenoble Échirolles
Marseille La Valentine
Nantes Atlantis
Strasbourg Vendenheim
Choisissez un magasin.
Transporteur
Colissimo, à domicile en 48 h
Chronopost, à domicile le lendemain (+5 €)
Mondial Relay, en point relais en 3 à 5 jours
Adresse
Code postal
Ville
Retour
Continuer
Vos coordonnées

Pas besoin de créer un compte. Se connecter pour cumuler vos points.

Prénom
Nom
E-mail
Téléphone mobile (SMS quand c'est prêt)
Retour
Continuer
Paiement
Carte bancaire
CB, Visa, Mastercard
PayPal
Apple Pay
3 ou 4 fois sans frais
Dès 100 € d'achat

Maquette : aucun paiement réel. Sur le vrai site, vous seriez redirigé vers la page sécurisée de la banque (3D Secure, norme PCI-DSS) : aucune donnée de carte n'est saisie ici.

J'ai lu et j'accepte les
conditions générales de vente
.
Retour
Payer
0,00 €
Merci, c'est commandé
Retour à l'accueil
Récapitulatif
Sous-total
0,00 €
Retrait en magasin
Offert
Total
0,00 €

Vous gagnez 0 points club.
```

### Fiche produit (exemple : RN1001) (/p/chaussures-de-running-pulse-3-homme-RN1001/)

```text
ENERGETICS
Chaussures de running Pulse 3 homme
★★★★★ 4,6 sur 5 (312 avis vérifiés)
Réf. RN1001
79,99 €
99,99 €
-20 %
Choisissez votre taille
Guide des tailles
39
40
41
42
43
44
45
46

Taille épuisée. Recevez un message dès son retour en stock.

M'alerter
J'accepte d'être prévenu(e) par e-mail pour cet article uniquement.
Retrait en 1 h, gratuit
Choisissez un magasin pour voir le stock
Changer de magasin
Livraison à domicile en 48 h
Colissimo, Chronopost ou point relais Mondial Relay. Offerte dès 50 €.
Ajouter au panier
Retour gratuit en magasin sous 30 jours. Paiement sécurisé 3D Secure.
Description

Amorti souple et semelle durable pour courir jusqu'à trois fois par semaine sur route. Venez l'essayer en magasin : nos vendeurs vous aident à trouver la bonne taille et le bon réglage.

Guide des tailles
Taille	39	40	41	42	43	44	45	46
Pied (cm)	24,5	25,2	25,9	26,6	27,3	28	28,7	29,4

Energetics taille normalement.

Avis clients (312)

★★★★★ « Très bon rapport qualité-prix, conforme à la description. » Avis d'exemple

★★★★☆ « Bien, mais je conseille d'essayer en magasin pour la taille. » Avis d'exemple

Vous aimerez aussi
-20 %
ENERGETICS
Chaussures de running Pulse 3 femme
★★★★★ 4,7 (254 avis)
79,99 €
99,99 €
Choisissez un magasin pour voir le stock
MCKINLEY
Chaussures de trail Ridge GTX femme
★★★★★ 4,7 (188 avis)
119,99 €
Choisissez un magasin pour voir le stock
ENERGETICS
Veste de running coupe-vent Air femme
★★★★ 4,3 (141 avis)
44,99 €
Choisissez un magasin pour voir le stock
-25 %
ENERGETICS
T-shirt de running respirant homme
★★★★ 4,4 (402 avis)
14,99 €
19,99 €
Choisissez un magasin pour voir le stock
```

### Mentions légales (/mentions-legales/)

```text
Mentions légales

Maquette étudiante : textes d'exemple, à remplacer par les versions fournies et validées par le service juridique (cahier des charges, question 24).

Éditeur du site

INTERSPORT FRANCE, société anonyme coopérative de commerçants détaillants à capital variable, au capital de 9 500 000 €. 2 rue Victor Hugo, BP 500, 91164 Longjumeau. SIRET 964 201 123 00020.

Directeur de la publication

Philippe Muhr.

Hébergeur

NBS System, hébergeur du site intersport.fr.

Cette maquette

Cette page fait partie d'une maquette réalisée dans le cadre d'un projet étudiant (BUT Techniques de commercialisation). Elle n'est ni éditée ni validée par Intersport France. Photos : Unsplash (licence libre).
```

### CGV (/cgv/)

```text
Conditions générales de vente

Maquette étudiante : textes d'exemple, à remplacer par les versions fournies et validées par le service juridique (cahier des charges, question 24).

1. Objet

Les présentes conditions s'appliquent aux commandes passées sur le site, en livraison ou en retrait en magasin.

2. Prix

Les prix sont indiqués en euros toutes taxes comprises, hors frais de livraison éventuels indiqués avant le paiement.

3. Commande et paiement

La commande est confirmée après paiement par carte bancaire, PayPal, Apple Pay ou paiement en plusieurs fois. Les paiements sont sécurisés par 3D Secure.

4. Retrait et livraison

Retrait gratuit en magasin, en 1 h si les articles sont en stock. Livraison en 48 h, offerte dès 50 €.

5. Droit de rétractation et retours

Vous disposez de 14 jours légaux, portés à 30 jours, pour retourner un article. Le retour en magasin est gratuit.

6. Garanties

Les articles bénéficient de la garantie légale de conformité et de la garantie des vices cachés.

7. Médiation

En cas de litige, vous pouvez recourir gratuitement à un médiateur de la consommation.
```

### Confidentialité et cookies (/confidentialite/)

```text
Politique de confidentialité

Maquette étudiante : textes d'exemple, à remplacer par les versions fournies et validées par le service juridique (cahier des charges, question 24).

Données collectées

Coordonnées (nom, e-mail, téléphone, adresse) pour traiter les commandes, les rendez-vous, les demandes de devis et la carte club. Historique d'achat pour la carte club.

Finalités et bases légales

Exécution de la commande (contrat), carte club (contrat), newsletter (consentement), mesure d'audience (consentement), demandes de devis (mesures précontractuelles).

Durée de conservation

Données clients : 3 ans après le dernier achat. Données de prospection : 3 ans après le dernier contact. Factures : 10 ans.

Hébergement

Les données sont stockées dans l'Union européenne.

Vos droits

Accès, rectification, effacement, portabilité, opposition : depuis votre compte (rubrique « Mes données ») ou par e-mail. Vous pouvez saisir la CNIL.

Cookies

Cookies nécessaires (panier, magasin choisi) : sans consentement. Mesure d'audience (Google Analytics) et publicité : seulement après votre accord, que vous pouvez retirer à tout moment avec le lien « Gérer les cookies » en bas de page. Refuser est aussi simple qu'accepter.

Gérer mes cookies
```

### Pied de page (toutes les pages)

```text
INTERSPORT

Équipez-vous près de chez vous, et partez à la découverte de votre prochain terrain de jeu !

CB
Visa
Mastercard
PayPal
Apple Pay
3x 4x

Instagram · Facebook · TikTok

Acheter
Homme
Femme
Enfant
Sports
Marques
Promotions
Services
Atelier vélo
Location de skis
Entretien des skis
Flocage de maillots
Clubs et associations
Carte club
Aide
Trouver un magasin
Suivre ma commande
Retours et échanges
Questions fréquentes
La coopérative
Mentions légales · CGV · Confidentialité et cookies · Gérer les cookies
Projet étudiant non officiel. Photos provisoires (Unsplash), à remplacer par la séance photo prévue au cahier des charges.
```

### Bandeau cookies

```text
Cookies. Nous utilisons des cookies de mesure d'audience (Google Analytics) seulement si vous l'acceptez. Les cookies nécessaires au panier fonctionnent sans votre accord. En savoir plus

Tout refuser
Personnaliser
Tout accepter
Nécessaires (panier, magasin choisi)
Mesure d'audience
Publicité personnalisée
Enregistrer mes choix
```

## Annexe C. Icônes, carte de France et messages

### C.1 Icônes (SVG, trait de 2 px, couleur du texte)

Les icônes sont dessinées en SVG directement dans la page. Code exact :

```js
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
```

### C.2 Carte de France

Carte en SVG (viewBox 0 0 560 540). Projection : x = arrondi((longitude + 5,5) × 42) et y = arrondi((51,5 − latitude) × 58). Contour (longitude, latitude), relié dans cet ordre puis fermé, rempli avec la couleur des blocs et bordé d'un trait de 2 px :

```js
const CONTOUR = [[2.37, 51.03], [4.2, 50.1], [6.1, 49.5], [8.2, 48.9], [7.6, 47.6], [6.1, 46.2], [7.0, 45.9], [7.5, 43.8], [5.3, 43.2], [3.1, 43.1], [3.0, 42.4], [1.7, 42.5], [-1.8, 43.4], [-1.3, 44.6], [-1.2, 46.2], [-2.2, 47.1], [-4.7, 48.0], [-4.8, 48.4], [-3.0, 48.8], [-1.6, 48.6], [-1.9, 49.7], [-1.2, 49.4], [0.2, 49.4], [1.6, 50.2], [1.6, 50.9]];
```

Chaque magasin est un cercle de rayon 9 (13 pour le magasin choisi), doré, bordé de bleu nuit 3 px, avec le nom de la ville en 14 px gras, 18 px au-dessus.

### C.3 Messages éphémères (toast) affichés par le site

Affichés 3,2 secondes en bas au centre, fond doré, texte bleu nuit. `${…}` est remplacé par la valeur réelle.

- Alerte enregistrée : vous serez prévenu(e) du retour en stock
- Choisissez d\
- Choisissez une heure
- Choisissez votre magasin de retrait
- Choisissez votre taille
- Complétez votre adresse de livraison
- Compte et données supprimés
- Inscription enregistrée (démo). Code de bienvenue : BIENVENUE10
- La géolocalisation n\
- Lien de connexion envoyé (démo) : vous êtes connecté(e)
- Magasin choisi : ${MAGASINS[i].nom}
- Magasin le plus proche : ${MAGASINS[tri[0].i].nom} (${Math.round(tri[0].d)} km)
- Merci d\
- Position refusée : cherchez votre ville dans la liste
- Recherche de votre position…
- Rendez-vous confirmé (démo) : ${rdv.type}, ${rdv.jour} à ${rdv.heure}, ${rdv.mag}. SMS de rappel la veille.
- Vos choix de cookies sont enregistrés
- Votre panier est vide

### C.4 Réponses de l'aide en ligne

Chaque ligne : mots-clés reconnus (sans accents), puis réponse.

```js
const REP = [
  [/retrait|1 ?h|click/, 'Le retrait est gratuit : si l\'article est en stock dans votre magasin, il est prêt en 1 h et vous recevez un SMS.'],
  [/livr|colis|delai/, 'Livraison en 48 h (Colissimo), le lendemain (Chronopost) ou en point relais. Offerte dès 50 €.'],
  [/retour|echang|rembours/, 'Vous avez 30 jours pour retourner un article, gratuitement dans n\'importe quel magasin.'],
  [/taille|pointure/, 'Chaque fiche produit a un guide des tailles. En cas de doute, essayez en magasin avant de partir.'],
  [/paie|payer|fois|carte/, 'Carte, PayPal, Apple Pay, et 3 ou 4 fois sans frais dès 100 €.'],
  [/horaire|magasin|ouvert/, 'Les horaires de chaque magasin sont sur sa page, rubrique Magasins.'],
  [/velo|atelier|ski|location|flocage/, 'Vous pouvez réserver l\'atelier, la location de skis ou le flocage en ligne, rubrique Services.'],
];
```


## Annexe D. Code source complet

Le code source complet (les 4 fichiers qui fabriquent le site : `data.mjs`, `build.mjs`, `app.js`, `style.css`) est fourni dans un document séparé, « Cahier des charges Intersport : annexe D, code source ». Avec ce code, `node _build/build.mjs` régénère les 86 pages à l'identique.
