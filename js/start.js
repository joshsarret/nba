// Démarrage : affiche l'onglet demandé une fois tous les modules chargés
window.addEventListener('hashchange',route);
drawDays();drawAll();route();
// Nouveautés du 15 décembre, chargées après le démarrage : origines et biographies des joueurs, page « Tous les joueurs », équipes de toutes les ligues, lancers francs en 3D
window.CSVER="24 · lancers francs réalistes, avatars et ballons";
['data/joueurs.js','js/nouveautes.js','js/lancers3d.js'].forEach(f=>{const s=document.createElement('script');s.src=f;s.async=false;document.body.append(s)});
