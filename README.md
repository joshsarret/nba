# NBA Courtside

Appli web en français : résultats et classements NBA, stats des joueurs, ligues européennes (EuroLigue, Betclic Élite, SB League, LNB suisse avec le BC Boncourt), archives, jeux, pronos, boutique et Dream Team.

**Site :** https://joshsarret.github.io/nba/

## Installer sur son téléphone

- **iPhone / iPad** : ouvrir le site dans Safari → bouton Partager → « Sur l'écran d'accueil » → Ajouter.
- **Android** : ouvrir le site dans Chrome → menu ⋮ → « Installer l'appli » (ou le bouton « Installer » proposé par l'appli).

L'appli s'ouvre alors en plein écran et fonctionne aussi hors connexion, avec les dernières données chargées.

## Organisation des fichiers

```
index.html              Page principale (structure HTML et chargement des fichiers)
manifest.webmanifest    Nom, icônes et couleurs de l'appli installée
sw.js                   Service worker : installation et mode hors ligne
css/style.css           Tout le style de l'appli
data/nba.js             Données NBA : équipes, matchs, feuilles de match, moyennes de saison, archives
data/europe.js          Données Europe : stats des clubs, matchs du BC Boncourt (RFJ), ligues européennes
js/app.js               Cœur : outils communs, matchs, classement, équipes, joueurs, onglets
js/europe.js            Onglet Europe
js/navigation.js        Glisser entre les onglets, finitions de l'interface
js/jeux.js              Jeux : match de rêve, lancers francs, quiz
js/archives.js          Archives NBA par saison
js/boutique.js          Boutique (francs fictifs) : thèmes, avatars, ballons, cartes, jokers
js/backend.js           Connexion au serveur Supabase (matchs en ligne)
js/dreamteam.js         Dream Team : packs, équipe, séances, matchs joués, blessures réelles
js/pronos.js            Pronos à points
js/manette.js           Manettes (PS4, PS5, Xbox, Switch) et clavier
js/parametres.js        Paramètres : commentateur, voix, manette, touches, vibrations
js/installation.js      Bouton et aide pour installer l'appli sur l'écran d'accueil
js/start.js             Démarrage (toujours chargé en dernier)
icons/                  Icônes de l'appli
supabase/setup.sql      Script qui crée la base de données des matchs en ligne
```

Les scripts sont chargés dans cet ordre depuis `index.html` : d'abord les données, puis le cœur (`app.js`), puis les modules, et enfin `start.js`.

## Mettre à jour

- Les **données** se modifient dans `data/nba.js` et `data/europe.js`.
- Après une grosse mise à jour, changer `VERSION` dans `sw.js` (par exemple `courtside-v2`) pour que les téléphones rechargent tout.

## Matchs en ligne (Supabase)

Les matchs en ligne passent par Supabase. Pour les activer : créer le projet, lancer `supabase/setup.sql` dans le SQL Editor, activer les connexions anonymes, puis mettre l'adresse du projet et la clé publique dans `js/backend.js`. Chaque joueur reçoit un identifiant anonyme et ne peut modifier que sa propre équipe (règles RLS).

## Limites de la version GitHub

L'espace Admin et Spotify ne fonctionnent que dans Claude ; le reste de l'appli fonctionne entièrement. Les points, la Dream Team et les achats sont enregistrés dans le navigateur de chaque appareil.

Francs fictifs uniquement : aucun argent réel. Application non officielle, sans lien avec la NBA ni les clubs cités.
