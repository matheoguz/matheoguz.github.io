# Livret d'accueil : l'offre et les prix

Version du 21/12/2026. **Prix validés par Matheo le 21/12/2026 : 29 € / 59 € / 99 €** (prix de lancement).

Le livret sert **sur place** : le QR est dans la maison, le voyageur le scanne en arrivant pour avoir le Wi-Fi, les règles, le mode d'emploi et la liste du départ. Il est déjà dans la maison, donc **pas de visite 360°** (retirée le 21/12).

## Ce qu'on vend
Pas un logiciel : un **service clé en main**. Le loueur remplit le formulaire (`livret/creer/`) ou nous envoie ses infos, et on lui livre :
- son livret en ligne (une page mobile, comme la démo `livret/demo/`), avec **la photo de son logement en fond**, **ses photos qui défilent toutes seules** (un appui pour les faire défiler soi-même) et **ses bons plans** (restaurants, plages, activités, courses) rangés dans un menu qui s'ouvre au toucher ;
- l'affiche A5 à imprimer, avec 2 QR : un qui connecte au Wi-Fi d'un geste, un qui ouvre le livret.

Ce qui nous distingue des applis : **on fait tout à sa place**, le design est soigné (pas un modèle), il n'y a **pas d'abonnement**, et le livret marche même sans internet.

## Ce qui existe en ligne (21/12/2026)
- Page de présentation : `livret/` (prix, démo, 5 styles, questions). C'est le lien à mettre dans l'annonce.
- Démo : `livret/demo/`, avec `?theme=mer` (ou `montagne`, `campagne`, `ville`) pour la voir dans un autre style.
- Formulaire : `livret/creer/`, le client y choisit aussi son style.
- La démo est fabriquée par le générateur du dépôt privé `livrets-clients` (fiche `exemples/villa-horizon/livret.json`) : ne pas éditer `livret/demo/` à la main.

## Le marché (relevé du 20/12/2026)
Applis à abonnement (le loueur remplit tout lui-même) :
- Livret Accueil Digital : 7 €/mois par logement, ou 4 €/mois en annuel ([source](https://www.lafabriquedunet.fr/logiciels/gestion/logiciel-location-saisonniere/livret-accueil-digital)).
- Idhôtes Xperience : 9 €/mois ou 99 €/an ([source](https://www.lafabriquedunet.fr/logiciel/idhotes-xperience)).
- StyQR (partenaire de Gîtes de France) : à partir de 49 € HT par livret et par an ([source](https://www.lafabriquedunet.fr/logiciel/styqr)).
- LivretAccueil : gratuit ([source](https://www.lafabriquedunet.fr/logiciel/livretaccueil)).

Freelances sur ComeUp (livret fait pour le loueur, souvent en PDF) :
- de 17 $ (2 pages, FR) à 196 $ (12 pages, FR/EN/ES), livré en PDF ou PNG ([source](https://comeup.com/fr/service/210385/creer-votre-magnifique-livret-daccueil-airbnb-de-votre-logement)) ;
- traduction anglais ou espagnol en option, environ 23 $ ([source](https://comeup.com/fr/service/505600/creer-le-livret-d-accueil-de-votre-logement-airbnb)).

À retenir : sur un an, une appli coûte au loueur environ 50 à 100 €, et il doit tout remplir lui-même. Les freelances livrent surtout des PDF, sans QR Wi-Fi, sans mode hors ligne et sans traduction automatique en 5 langues.

## Les 3 formules
| | Essentiel | Confort | Premium |
|---|---|---|---|
| Prix | **29 €** | **59 €** | **99 €** |
| Livret en ligne + affiche QR (Wi-Fi + livret) | ✅ | ✅ | ✅ |
| Langues | FR + EN | FR, EN, ES, DE, IT | FR, EN, ES, DE, IT |
| Marche sans internet | ✅ | ✅ | ✅ |
| Photos du logement qui défilent | — | ✅ | ✅ |
| Bons plans (menu déroulant) | — | ✅ | ✅ |
| Délai | 2 jours | 3 jours | 3 jours |
| Retouches | 1 série | 2 séries | Illimitées pendant 30 jours |

Pourquoi ces prix : on n'a encore aucun avis, donc un prix d'entrée bas (29 €) pour avoir les premières commandes. Le Confort (59 €, celui qu'on veut vendre) coûte moins qu'un an d'appli, en paiement unique et sans rien remplir soi-même. Après 5 à 10 avis, on pourra monter (idée : 39 / 79 / 129 €).

Repères : un an d'appli coûte au loueur environ 50 à 100 € (et il remplit tout lui-même) ; les livrets PDF des freelances ComeUp vont de 17 $ à 196 $. Le Premium se distingue maintenant par les retouches pendant 30 jours (changement de code, de Wi-Fi, bons plans de saison).

Options : logement en plus (même propriétaire) −30 % ; mise à jour après livraison (nouveau code, nouveau Wi-Fi) 10 €.

## À décider par Matheo
1. ~~Les prix~~ : validés le 21/12 (29 / 59 / 99 €).
2. ~~Où on héberge les livrets des clients~~ : décidé le 21/12. Dépôt **privé** `livrets-clients`, publié sur **Cloudflare Pages** (gratuit), un dossier au nom difficile à deviner par client, rien d'indexé par Google, **jamais de code de porte dans un livret** (envoyé par message par l'hôte).
3. Les bons plans dans l'Essentiel aussi, ou seulement à partir du Confort ?
