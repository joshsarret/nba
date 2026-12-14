// Installation sur l'écran d'accueil (Android et iPhone) + service worker pour l'utilisation hors ligne
(function(){
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
    addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
  }
  const ua=navigator.userAgent||'';
  const IOS=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const ANDROID=/Android/i.test(ua);
  const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const K='cs-inst',DAYS=14;
  const snoozed=()=>{try{const t=+localStorage.getItem(K)||0;return Date.now()-t<DAYS*864e5}catch(e){return false}};
  const snooze=()=>{try{localStorage.setItem(K,String(Date.now()))}catch(e){}};
  let deferred=null,bar=null;

  const shareIcon='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-3px"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  const dotsIcon='<b style="font-size:18px;line-height:1">⋮</b>';

  function open(){
    lastFocus=document.activeElement;
    const S=$('shb');
    const steps=IOS?[
      `Ouvre ce site dans <b>Safari</b> (ou Chrome sur iPhone).`,
      `Touche le bouton <b>Partager</b> ${shareIcon} (en bas de l’écran dans Safari, en haut à droite dans Chrome).`,
      `Fais défiler et choisis <b>« Sur l’écran d’accueil »</b>.`,
      `Touche <b>Ajouter</b> en haut à droite. L’icône Courtside apparaît avec tes autres applis.`
    ]:[
      `Ouvre ce site dans <b>Chrome</b> (ou Samsung Internet, Edge…).`,
      deferred?`Touche simplement le bouton <b>Installer</b> ci‑dessous.`:`Touche le menu ${dotsIcon} en haut à droite.`,
      deferred?`Confirme avec <b>Installer</b>.`:`Choisis <b>« Installer l’appli »</b> ou <b>« Ajouter à l’écran d’accueil »</b>.`,
      `L’icône Courtside apparaît sur ton écran d’accueil et s’ouvre en plein écran, comme une vraie appli.`
    ];
    S.innerHTML=`<div class="shh" style="background:linear-gradient(135deg,#f26b1d,#c94f0b)"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">📲 Installer l’appli</h2><p>${standalone()?'L’appli est déjà installée sur cet appareil 🎉':IOS?'Sur iPhone et iPad':ANDROID?'Sur Android':'Sur téléphone ou ordinateur'}</p></div>
      <div class="list">
        ${deferred?`<button class="jgo" id="idoit" style="margin:4px 0">📲 Installer maintenant</button>`:''}
        <ol class="inst">${steps.map(s=>`<li>${s}</li>`).join('')}</ol>
        ${!IOS&&!ANDROID?`<p class="note" style="padding:0">Sur ordinateur, avec Chrome ou Edge : clique sur l’icône d’installation à droite de la barre d’adresse.</p>`:''}
        <p class="note" style="padding:0">Une fois installée, l’appli s’ouvre en plein écran et marche même sans connexion (avec les dernières données chargées). Tes points et ta Dream Team restent sur cet appareil.</p>
      </div>`;
    $('shx').onclick=closeTeam;
    if($('idoit'))$('idoit').onclick=install;
    $('sheet').hidden=false;$('shx').focus();
  }

  async function install(){
    if(!deferred){open();return}
    deferred.prompt();
    try{await deferred.userChoice}catch(e){}
    deferred=null;hide();if(!$('sheet').hidden&&$('shT')&&/Installer l’appli/.test($('shT').textContent))closeTeam();
  }

  function show(){
    if(bar||standalone()||snoozed())return;
    bar=document.createElement('div');bar.className='instb';bar.setAttribute('role','region');bar.setAttribute('aria-label','Installer l’appli');
    bar.innerHTML=`<img src="icons/icon-192.png" alt="" width="36" height="36"><span><b>Installe Courtside</b><small>${IOS?'Ajoute‑la à ton écran d’accueil':'Comme une vraie appli, en plein écran'}</small></span><button class="go" type="button">${deferred?'Installer':'Comment ?'}</button><button class="no" type="button" aria-label="Plus tard">×</button>`;
    bar.querySelector('.go').onclick=()=>deferred?install():open();
    bar.querySelector('.no').onclick=()=>{snooze();hide()};
    document.body.append(bar);
  }
  function hide(){if(bar){bar.remove();bar=null}}

  const t0=Date.now();
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;if(bar){bar.querySelector('.go').textContent='Installer'}else setTimeout(show,Math.max(0,9000-(Date.now()-t0)))});
  addEventListener('appinstalled',()=>{deferred=null;hide();snooze()});
  if(IOS||ANDROID)setTimeout(show,9000);

  window.CSINST={open,install,standalone};
})();
