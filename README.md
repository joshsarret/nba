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
js/backend.js           Connexion au serveur Supabase : comptes, base de données, matchs en ligne
js/sync.js              Sauvegarde de la progression dans la base (multi-appareil) + copie de secours hors ligne
js/dreamteam.js         Dream Team : packs, équipe, séances, matchs joués, blessures réelles
js/pronos.js            Pronos à points
js/defis.js             Cadeau du jour (série de jours) et 3 défis du jour
js/manette.js           Manettes (PS4, PS5, Xbox, Switch) et clavier
js/parametres.js        Paramètres : commentateur, voix, manette, touches, vibrations
js/musique.js           Musique pendant les jeux (créée par l'appli) ou « Mon Spotify » (l'appli se met en silence)
js/compte.js            Écran « Mon compte » : connexion, création de compte, déconnexion
js/installation.js      Bouton et aide pour installer l'appli sur l'écran d'accueil
js/start.js             Démarrage (toujours chargé en dernier)
icons/                  Icônes de l'appli
supabase/setup.sql      Script qui crée toute la base (équipes en ligne, progression, admin, sécurité)
```

Les scripts sont chargés dans cet ordre depuis `index.html` : d'abord les données, puis le cœur (`app.js`), puis les modules, et enfin `start.js`.

## Mettre à jour

- Les **données** se modifient dans `data/nba.js` et `data/europe.js`.
- Après une grosse mise à jour, changer `VERSION` dans `sw.js` (par exemple `courtside-v2`) pour que les téléphones rechargent tout.

## Comptes et sauvegarde (Supabase)

- **Invité** : sans compte, on joue tout de suite ; la progression est sauvegardée en base pour cet appareil.
- **Compte (e-mail + mot de passe)** : Paramètres → Mon compte. En créant un compte, la progression de l'invité est gardée. En se connectant sur un autre appareil, on retrouve tout.
- **Base** (`supabase/setup.sql`) : `progress` (progression de chaque joueur, visible par lui seul), `teams` (équipes publiées pour les matchs en ligne), `config` (réglages de l'appli, modifiables par l'admin), `admins` (liste des administrateurs, modifiable seulement dans Supabase).
- **En local**, il ne reste que la session de connexion, une copie de secours de la progression (pour jouer hors connexion) et deux petits réglages d'affichage.
- Pour devenir admin : dans Supabase → SQL Editor :
  `insert into public.admins (user_id) select id from auth.users where email = 'ton@email.ch';`

Les points sont calculés dans le navigateur : un joueur ne peut modifier que ses propres données, jamais celles des autres.

## Limites de la version GitHub

Spotify ne fonctionne que dans Claude ; le reste de l'appli fonctionne entièrement.

Francs fictifs uniquement : aucun argent réel. Application non officielle, sans lien avec la NBA ni les clubs cités.
