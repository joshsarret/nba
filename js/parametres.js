// Paramètres (commentateur multilingue + voix, manette, vibrations) et touches personnalisables (choisies dans Admin)
(function(){
  const ld=(k,d)=>{try{return Object.assign({},d,JSON.parse(localStorage.getItem(k)||'{}'))}catch(e){return Object.assign({},d)}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const SET=ld('cs-set',{lang:'fr',voice:true,rate:1,pad:true,vib:true,v:2});const saveSet=()=>sv('cs-set',SET);if(SET.v!==2){SET.v=2;SET.lang='fr';SET.voice=true;saveSet()}try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}catch(e){}
  // Vibrations
  const nv=navigator.vibrate?navigator.vibrate.bind(navigator):null;try{navigator.vibrate=p=>SET.vib&&nv?nv(p):false}catch(e){}
  // Commentateur
  const LG={fr:['Français','fr-FR'],en:['English','en-US'],de:['Deutsch','de-DE'],it:['Italiano','it-IT'],es:['Español','es-ES']};
  const TX={
    start:{fr:'Entre-deux ! {n} a le ballon.',en:'Tip-off! {n} has the ball.',de:'Sprungball! {n} hat den Ball.',it:'Palla a due! {n} ha il pallone.',es:'¡Salto inicial! {n} tiene el balón.'},
    q:{fr:'— Début du {q}e quart-temps —',en:'— Start of quarter {q} —',de:'— Beginn des {q}. Viertels —',it:'— Inizio del {q}° quarto —',es:'— Comienza el cuarto {q} —'},
    pass:{fr:'Passe pour {p} !',en:'Pass to {p}!',de:'Pass zu {p}!',it:'Passaggio per {p}!',es:'¡Pase para {p}!'},
    m3:{fr:'🎯 TROIS POINTS de {p} ! +3',en:'🎯 THREE from {p}! +3',de:'🎯 DREIER von {p}! +3',it:'🎯 TRIPLA di {p}! +3',es:'🎯 ¡TRIPLE de {p}! +3'},
    m2:{fr:'🏀 Panier de {p} ! +2',en:'🏀 Bucket by {p}! +2',de:'🏀 Korb von {p}! +2',it:'🏀 Canestro di {p}! +2',es:'🏀 ¡Canasta de {p}! +2'},
    ml:{fr:'💨 Lay-up de {p} ! +2',en:'💨 Layup by {p}! +2',de:'💨 Korbleger von {p}! +2',it:'💨 Terzo tempo di {p}! +2',es:'💨 ¡Bandeja de {p}! +2'},
    miss:{fr:'❌ {p} rate son tir.',en:'❌ {p} misses the shot.',de:'❌ {p} vergibt den Wurf.',it:'❌ {p} sbaglia il tiro.',es:'❌ {p} falla el tiro.'},
    they2:{fr:'{w}{p} marque 2 points pour {t}.',en:'{w}{p} scores 2 for {t}.',de:'{w}{p} trifft für {t}, 2 Punkte.',it:'{w}{p} segna 2 punti per {t}.',es:'{w}{p} anota 2 puntos para {t}.'},
    they3:{fr:'{w}{p} marque à 3 points pour {t} !',en:'{w}{p} hits a three for {t}!',de:'{w}{p} trifft einen Dreier für {t}!',it:'{w}{p} segna da tre per {t}!',es:'{w}¡{p} anota un triple para {t}!'},
    bf:{fr:'Contre raté… ',en:'Block missed… ',de:'Block verpasst… ',it:'Stoppata mancata… ',es:'Tapón fallido… '},
    sf:{fr:'Interception ratée, panier facile : ',en:'Steal missed, easy bucket: ',de:'Steal verpasst, leichter Korb: ',it:'Rubata mancata, canestro facile: ',es:'Robo fallido, canasta fácil: '},
    dmiss:{fr:'🛡️ {p} rate ! Bonne défense.',en:'🛡️ {p} misses! Great defense.',de:'🛡️ {p} verfehlt! Starke Verteidigung.',it:'🛡️ {p} sbaglia! Ottima difesa.',es:'🛡️ ¡{p} falla! Gran defensa.'},
    blk:{fr:'✋ CONTRE ! {p} est bloqué.',en:'✋ BLOCKED! {p} gets stuffed.',de:'✋ BLOCK! {p} wird geblockt.',it:'✋ STOPPATA! {p} viene fermato.',es:'✋ ¡TAPÓN! {p} es bloqueado.'},
    stl:{fr:'🧤 Interception ! Contre-attaque et dunk de {p} ! +2',en:'🧤 Steal! Fast-break dunk by {p}! +2',de:'🧤 Ballgewinn! Fastbreak-Dunk von {p}! +2',it:'🧤 Rubata! Contropiede e schiacciata di {p}! +2',es:'🧤 ¡Robo! Contraataque y mate de {p}! +2'},
    ot:{fr:'⏱️ Prolongation : {p} marque le panier de la victoire ! +2',en:'⏱️ Overtime: {p} hits the game-winner! +2',de:'⏱️ Verlängerung: {p} trifft zum Sieg! +2',it:'⏱️ Supplementare: {p} segna il canestro della vittoria! +2',es:'⏱️ Prórroga: ¡{p} anota la canasta ganadora! +2'},
    test:{fr:'Bienvenue dans Courtside ! Que le match commence !',en:'Welcome to Courtside! Let the game begin!',de:'Willkommen bei Courtside! Das Spiel beginnt!',it:'Benvenuti a Courtside! Che la partita abbia inizio!',es:'¡Bienvenidos a Courtside! ¡Que empiece el partido!'}};
  const t=(k,v={})=>{let s=(TX[k]&&(TX[k][SET.lang]||TX[k].fr))||'';if(Array.isArray(s))s=s[Math.floor(Math.random()*s.length)];return s.replace(/\{(\w)\}/g,(_,x)=>v[x]!=null?v[x]:'')};
  const speak=s=>{if(window.CSAUDIO&&CSAUDIO.mine())return;if(!SET.voice||!('speechSynthesis' in window))return;try{const u=new SpeechSynthesisUtterance(String(s).replace(/[\u{1F300}-\u{1FAFF}☀-➿️]/gu,'').replace(/—/g,'').trim());u.lang=LG[SET.lang][1];u.rate=SET.rate;const L=LG[SET.lang][1].toLowerCase(),nl=v=>String(v.lang||'').toLowerCase().replace('_','-'),sc=v=>(nl(v)===L?4:0)+(/google|thomas|am[eé]lie|audrey|natural|premium|enhanced/i.test(v.name)?2:0)+(v.localService?0:1);const vs=speechSynthesis.getVoices().filter(v=>nl(v).startsWith(SET.lang)).sort((a,b)=>sc(b)-sc(a));if(vs.length)u.voice=vs[0];speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
  TX.m3.fr=['🎯 TROIS POINTS de {p} ! +3','🎯 Bang ! {p} plante le tir à trois points ! +3','🎯 Ficelle ! {p} allume de loin ! +3'];
  TX.m2.fr=['🏀 Panier de {p} ! +2','🏀 {p} enchaîne et marque ! +2','🏀 Joli shoot à mi-distance de {p} ! +2'];
  TX.ml.fr=['💨 Lay-up de {p} ! +2','💨 {p} file au cercle et dépose ! +2','💨 Quelle pénétration de {p} ! +2'];
  TX.miss.fr=['❌ {p} rate son tir.','❌ Ça ressort ! {p} manque la cible.','❌ Tir de {p} sur l’arceau, raté.'];
  TX.blk.fr=['✋ CONTRE ! {p} est bloqué.','✋ Énorme contre ! {p} est renvoyé à l’envoyeur !','✋ Pas chez nous ! Contre sur {p} !'];
  TX.dmiss.fr=['🛡️ {p} rate ! Bonne défense.','🛡️ Superbe défense, {p} manque son tir !','🛡️ {p} est gêné et rate !'];
  window.CSC={t,speak};
  // Touches : manette (numéro de bouton standard) et clavier
  const ACT=[['ok','Valider / Tirer'],['back','Retour'],['a3','Tir à 3 points'],['a2','Mi-distance'],['aL','Pénétration'],['aP','Passe'],['dc','Contrer'],['di','Interception'],['dz','Défense de zone']];
  const DEF={ok:[0,' '],back:[1,'Escape'],a3:[3,'q'],a2:[6,'w'],aL:[7,'e'],aP:[2,'r'],dc:[3,'a'],di:[2,'s'],dz:[6,'d']};
  let MAP=Object.assign({},DEF,(()=>{try{return JSON.parse(localStorage.getItem('cs-keys')||'{}')}catch(e){return{}}})());
  const BN=['Croix / A','Rond / B','Carré / X','Triangle / Y','L1 / LB','R1 / RB','L2 / LT','R2 / RT','Share / Select','Options / Start','L3','R3','Haut','Bas','Gauche','Droite','PS / Home'];
  const kn=k=>k===' '?'Espace':k==='Escape'?'Échap':k&&k.length===1?k.toUpperCase():k||'–';
  const vis=el=>el&&el.getBoundingClientRect().width>0;
  const clickIf=sel=>{const b=document.querySelector('#shb '+sel);if(b&&vis(b)&&!$('sheet').hidden){b.click();return true}return false};
  const fire=a=>{if($('sheet').hidden)return false;
    if(a==='ok'){const g=$('lgo')||($('fgo')&&$('fgo').textContent==='Tirer !'?$('fgo'):null);if(g&&vis(g)){g.click();return true}if(window.CSPAD){CSPAD.A();return true}return false}
    if(a==='back'){if(window.CSPAD){CSPAD.back();return true}return false}
    const sel={a3:'[data-a="3"]',a2:'[data-a="2"]',aL:'[data-a="L"]',aP:'[data-a="P"]',dc:'[data-d="c"]',di:'[data-d="i"]',dz:'[data-d="z"]'}[a];return sel?clickIf(sel):false};
  const pad=i=>{if(!SET.pad)return true;for(const [a] of ACT){if(MAP[a]&&MAP[a][0]===i&&a!=='ok'&&a!=='back'&&fire(a))return true}if(MAP.ok[0]===i&&i!==0)return fire('ok');if(MAP.back[0]===i&&i!==1)return fire('back');return false};
  let capture=null;
  document.addEventListener('keydown',e=>{if(window.CSLIVE)return;if(capture){e.preventDefault();e.stopPropagation();capture('k',e.key);return}if($('sheet').hidden||e.target.closest&&e.target.closest('input,select,textarea'))return;
    for(const [a] of ACT){if(MAP[a]&&MAP[a][1]&&MAP[a][1].toLowerCase()===String(e.key).toLowerCase()){if(fire(a)){e.preventDefault();e.stopPropagation();return}}}},true);
  window.CSK={pad,map:()=>MAP,setMap:m=>{if(m&&typeof m==='object'){Object.keys(DEF).forEach(k=>{if(Array.isArray(m[k])&&m[k].length===2&&Number.isInteger(+m[k][0])&&+m[k][0]>=0&&+m[k][0]<20)MAP[k]=[+m[k][0],String(m[k][1]).slice(0,12)]})}},
    capturePad:i=>{if(capture){capture('p',i);return true}return false},
    editor:(el,saver)=>{if(!el)return;const draw=msg=>{el.innerHTML=`<div class="lbl">🎮 Touches du jeu (manette et clavier)</div>${msg?`<div class="mini" style="background:#1f9d55;color:#fff;border:0">${msg}</div>`:''}
        ${ACT.map(([a,l])=>`<div class="adr"><span>${l}</span><span style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><button class="chip" data-kp="${a}">🎮 ${esc(BN[MAP[a][0]]||'Bouton '+MAP[a][0])}</button><button class="chip" data-kk="${a}">⌨️ ${esc(kn(MAP[a][1]))}</button></span></div>`).join('')}
        <div style="display:flex;gap:8px"><button class="jgo" id="ksave" style="margin:4px 0;flex:1">Enregistrer les touches</button><button class="chip" id="kreset">Par défaut</button></div><p class="note" style="padding:0">Touche un bouton, puis appuie sur la touche du clavier ou le bouton de la manette que tu veux. Les touches s’appliquent à tous les joueurs de l’appli.</p>`;
      el.querySelectorAll('[data-kp],[data-kk]').forEach(b=>b.onclick=()=>{const a=b.dataset.kp||b.dataset.kk,isP=!!b.dataset.kp;b.textContent=isP?'🎮 Appuie sur un bouton…':'⌨️ Appuie sur une touche…';
        capture=(kind,v)=>{if((kind==='p')!==isP)return;capture=null;if(isP)MAP[a]=[v,MAP[a][1]];else MAP[a]=[MAP[a][0],v];draw()};setTimeout(()=>{if(capture){capture=null;draw()}},8000)});
      $('ksave').onclick=async()=>{sv('cs-keys',MAP);try{if(saver)await saver();draw('✅ Touches enregistrées pour tous les joueurs.')}catch(e){draw('✅ Touches enregistrées sur cet appareil.')}};
      $('kreset').onclick=()=>{MAP=Object.assign({},DEF);draw()}};draw()}};
  // Fenêtre Paramètres
  function pads(){let L=[];try{L=[...(navigator.getGamepads?navigator.getGamepads():[])||[]].filter(Boolean)}catch(e){}return L}
  const pn=id=>/054c|dualsense/i.test(id)?'PS5 DualSense':/dualshock|playstation|wireless controller/i.test(id)?'PS4 DualShock':/057e|pro controller|switch/i.test(id)?'Switch Pro':/joy-?con/i.test(id)?'Joy‑Con':/045e|xbox|xinput/i.test(id)?'Xbox':'Manette PC';
  function open(){lastFocus=document.activeElement;draw();$('sheet').hidden=false;$('shx').focus()}
  function draw(){const P=pads(),S=$('shb');
    S.innerHTML=`<div class="shh" style="background:linear-gradient(135deg,#334155,#0f172a)"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">⚙️ Paramètres</h2><p>Langue du commentateur, voix, manette et vibrations.</p></div>
      <div class="list">
      ${window.CSACC?'<div class="lbl">👤 Mon compte</div><button class="mini" id="sacc" type="button" style="text-align:start;width:100%"><span style="flex:1" id="saccl">Mon compte</span><span>›</span></button>':''}
      ${window.CSAUDIO?(()=>{const a=CSAUDIO.state();return `<div class="lbl">🎵 Musique pendant les jeux</div>
      <div class="stabs" style="padding:0">${CSAUDIO.styles().map(x=>`<button class="chip" data-mus="${x.k}" aria-pressed="${!a.mine&&a.playing&&a.style===x.k}">${x.ic} ${x.n}</button>`).join('')}<button class="chip" id="smspot" style="background:#1db954;color:#fff;border-color:#1db954">🟢 Mon Spotify</button><button class="chip" id="smoff" aria-pressed="${!a.mine&&!a.playing}">🔇 Pas de musique</button></div>
      <label class="adr"><span>Volume de la musique</span><input type="range" id="smvol" min="0" max="1" step="0.05" value="${a.vol}" style="width:130px"></label>
      <label class="adr"><span>🎧 J’écoute ma propre musique<small style="display:block;color:var(--mut);font-weight:500">Lance Spotify, Apple Music… avant de jouer : l’appli coupe tous ses sons pour ne pas l’arrêter.</small></span><input type="checkbox" id="smmine" ${a.mine?'checked':''} style="width:24px;min-height:24px"></label>`})():''}
      <div class="lbl">🎙️ Commentateur des matchs</div>
      <div class="stabs" style="padding:0">${Object.keys(LG).map(k=>`<button class="chip" data-lg="${k}" aria-pressed="${k===SET.lang}">${LG[k][0]}</button>`).join('')}</div>
      <label class="adr"><span>🔊 Voix du commentateur</span><input type="checkbox" id="svoice" ${SET.voice?'checked':''} style="width:24px;min-height:24px"></label>
      <label class="adr"><span>Vitesse de la voix</span><input type="range" id="srate" min="0.7" max="1.5" step="0.1" value="${SET.rate}" style="width:130px"></label>
      <button class="chip" id="stest" style="justify-self:start">▶ Tester le commentateur</button>
      <div class="lbl">🎮 Manette</div>
      <label class="adr"><span>Jouer avec une manette</span><input type="checkbox" id="spad" ${SET.pad?'checked':''} style="width:24px;min-height:24px"></label>
      <div class="mini" style="align-items:flex-start"><span style="font-size:22px">${P.length?'🟢':'⚪'}</span><span style="flex:1"><b>${P.length?P.length+' manette'+(P.length>1?'s':'')+' connectée'+(P.length>1?'s':''):'Aucune manette détectée'}</b><small style="display:block;color:var(--mut)" id="spl"></small></span><button class="chip" id="sref">Actualiser</button></div>
      <p class="note" style="padding:0">Compatible : PS5 (DualSense), PS4 (DualShock 4), Switch Pro, Joy‑Con, Xbox et manettes PC, en Bluetooth ou par câble. Connecte la manette à ton téléphone ou ordinateur, puis appuie sur un bouton. <b>Pas de manette ? Aucun problème :</b> tu peux jouer au doigt, à la souris ou au clavier.</p>
      <div class="mini">Touches actuelles<span class="s" style="font-weight:600;font-size:12px;text-align:end">${ACT.slice(0,6).map(([a,l])=>esc(l)+' : '+esc((BN[MAP[a][0]]||'').split(' / ')[0])+' · '+esc(kn(MAP[a][1]))).join('<br>')}</span></div>
      <div class="lbl">📲 Installer l’appli</div>
      <button class="chip" id="sinst" style="justify-self:start">${window.CSINST&&CSINST.standalone()?'✅ Déjà installée sur cet appareil':'Ajouter à l’écran d’accueil'}</button>
      <div class="lbl">📳 Vibrations</div>
      <label class="adr"><span>Vibrer pendant les jeux</span><input type="checkbox" id="svib" ${SET.vib?'checked':''} style="width:24px;min-height:24px"></label>
      <p class="note" style="padding:0;text-align:center">Version de l’appli : <b>${window.CSVER||'?'}</b></p>
      </div>`;
    $('spl').textContent=P.map(p=>pn(p.id)).join(', ')||'Appuie sur un bouton de la manette pour qu’elle apparaisse.';
    $('shx').onclick=()=>{try{speechSynthesis.cancel()}catch(e){}closeTeam()};
    S.querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{SET.lang=b.dataset.lg;saveSet();draw();speak(t('test'))});
    $('svoice').onchange=e=>{SET.voice=e.target.checked;saveSet();if(SET.voice)speak(t('test'))};
    $('srate').onchange=e=>{SET.rate=+e.target.value||1;saveSet()};
    $('stest').onclick=()=>{const was=SET.voice;SET.voice=true;speak(t('test'));SET.voice=was};
    $('spad').onchange=e=>{SET.pad=e.target.checked;saveSet()};$('svib').onchange=e=>{SET.vib=e.target.checked;saveSet()};$('sref').onclick=draw;if($('sinst'))$('sinst').onclick=()=>window.CSINST&&CSINST.open();S.querySelectorAll('[data-mus]').forEach(b=>b.onclick=()=>{CSAUDIO.setStyle(b.dataset.mus);draw()});if($('smspot'))$('smspot').onclick=()=>{CSAUDIO.spotify();draw()};if($('smoff'))$('smoff').onclick=()=>{CSAUDIO.stop();draw()};if($('smvol'))$('smvol').oninput=e=>CSAUDIO.setVol(e.target.value);if($('smmine'))$('smmine').onchange=e=>{CSAUDIO.setMine(e.target.checked);draw()};if($('sacc')){$('sacc').onclick=()=>CSACC.open();CSACC.label().then(t=>{const l=$('saccl');if(l)l.textContent=t})}}
  window.CSET={open,get:()=>SET};
  addEventListener('gamepadconnected',()=>{if(!$('sheet').hidden&&$('spl'))draw()});
  const top=document.querySelector('header .top');if(top){const b=document.createElement('button');b.className='gear';b.type='button';b.setAttribute('aria-label','Paramètres');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';b.onclick=open;const av=top.querySelector('.avb');top.insertBefore(b,av||top.querySelector('.jbtn'))}
})();
