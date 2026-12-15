// Démarrage : affiche l'onglet demandé une fois tous les modules chargés
window.addEventListener('hashchange',route);
drawDays();drawAll();route();
// Finition premium (verre dépoli, ombres, animations)
{const l=document.createElement('link');l.rel='stylesheet';l.href='css/finition.css';document.head.append(l)}
// Nouveautés du 15 décembre, chargées après le démarrage : origines et biographies des joueurs, page « Tous les joueurs », équipes de toutes les ligues, lancers francs en 3D, match 3D
window.CSVER="28 · finition premium";
['data/joueurs.js','js/nouveautes.js','js/lancers3d.js','js/match3d%20(1).js'].forEach(f=>{const s=document.createElement('script');s.src=f;s.async=false;document.body.append(s)});
