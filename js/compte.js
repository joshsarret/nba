// Mon compte : connexion par e-mail et mot de passe, création de compte, mode invité, synchronisation
(function(){
  const B=window.CSBACKEND;if(!B)return;
  const S=()=>$('shb');
  const ago=t=>{if(!t)return 'jamais';const s=Math.round((Date.now()-t)/1000);return s<60?'à l’instant':s<3600?`il y a ${Math.round(s/60)} min`:`il y a ${Math.round(s/3600)} h`};
  const syncLine=()=>{const i=window.CSSYNC?CSSYNC.info():null;if(!i)return '';
    if(i.state==='error')return `⚠️ Pas synchronisé : ${esc(i.err)} Tes changements restent sur cet appareil et partiront dès que possible.`;
    if(i.pending||i.state==='push'||i.state==='pull')return '⏳ Synchronisation…';
    return `✅ Sauvegardé dans la base · ${ago(i.lastOk)}`};
  let tab='login',note='',noteOk=false,recovery=false;

  async function open(){lastFocus=document.activeElement;await draw();$('sheet').hidden=false;const f=$('acx');if(f)f.focus()}
  async function draw(){
    let a=null,adm=false;try{a=await B.account();adm=a&&!a.guest?await B.isAdmin():false}catch(e){}
    const head=`<div class="shh" style="background:linear-gradient(135deg,#0f766e,#134e4a)"><button class="x" id="acx" aria-label="Fermer">×</button><h2 id="shT">👤 Mon compte</h2><p>${a&&!a.guest?'Ta progression est sauvegardée en ligne et suit ton compte sur tous tes appareils.':'Crée un compte pour retrouver tes points, ta Dream Team et tes pronos sur tous tes appareils.'}</p></div>`;
    const msg=note?`<div class="mini" role="status" style="background:${noteOk?'#1f9d55':'#c53030'};color:#fff;border:0">${esc(note)}</div>`:'';
    let body;
    if(recovery){
      body=`<div class="lbl">🔑 Nouveau mot de passe</div>${msg}
        <form id="acf" class="accf"><label>Nouveau mot de passe<input id="acp" type="password" autocomplete="new-password" minlength="6" required></label>
        <button class="jgo" type="submit">Enregistrer le mot de passe</button></form>`;
    }else if(a&&!a.guest){
      body=`<div class="mini" style="align-items:flex-start"><span style="font-size:26px">👤</span><span style="flex:1"><b>${esc(a.email)}</b>${adm?' <span class="accb">Admin</span>':''}<small style="display:block;color:var(--mut)" id="acs">${syncLine()}</small></span></div>${msg}
        <button class="jgo" id="acsync" type="button">🔄 Synchroniser maintenant</button>
        <details class="accd"><summary>🔑 Changer de mot de passe</summary><form id="acf" class="accf"><label>Nouveau mot de passe<input id="acp" type="password" autocomplete="new-password" minlength="6" required></label><button class="chip" type="submit">Enregistrer</button></form></details>
        <button class="chip" id="acout" type="button" style="justify-self:start">Se déconnecter</button>
        <p class="note" style="padding:0">En te déconnectant, ta progression reste dans ton compte ; elle est seulement effacée de cet appareil.</p>`;
    }else{
      body=`<div class="mini" style="align-items:flex-start"><span style="font-size:26px">🕶️</span><span style="flex:1"><b>Tu joues en invité</b><small style="display:block;color:var(--mut)">Ta progression est sauvegardée, mais seulement pour cet appareil.</small></span></div>
        <div class="stabs" style="padding:0"><button class="chip" data-at="login" aria-pressed="${tab==='login'}">Se connecter</button><button class="chip" data-at="signup" aria-pressed="${tab==='signup'}">Créer un compte</button></div>${msg}
        <form id="acf" class="accf">
          <label>E-mail<input id="ace" type="email" autocomplete="email" required inputmode="email"></label>
          <label>Mot de passe<input id="acp" type="password" autocomplete="${tab==='login'?'current-password':'new-password'}" minlength="6" required></label>
          <button class="jgo" type="submit">${tab==='login'?'Se connecter':'Créer mon compte'}</button>
        </form>
        ${tab==='login'?'<button class="chip" id="acfg" type="button" style="justify-self:start">Mot de passe oublié ?</button><p class="note" style="padding:0">Si tu te connectes, la progression de ton compte remplace celle de l’invité sur cet appareil.</p>':'<p class="note" style="padding:0">Ta progression actuelle (points, Dream Team, pronos…) sera gardée dans ton nouveau compte. 6 caractères minimum pour le mot de passe.</p>'}`;
    }
    S().innerHTML=head+`<div class="list">${body}</div>`;
    $('acx').onclick=()=>{note='';closeTeam()};
    S().querySelectorAll('[data-at]').forEach(b=>b.onclick=()=>{tab=b.dataset.at;note='';draw()});
    const f=$('acf');
    if(f)f.onsubmit=async e=>{e.preventDefault();const btn=f.querySelector('button[type=submit]'),email=$('ace')?$('ace').value.trim():'',pw=$('acp').value;btn.disabled=true;btn.textContent='Un instant…';
      try{
        if(recovery||(a&&!a.guest)){await B.setPassword(pw);recovery=false;note='Mot de passe enregistré.';noteOk=true;draw();return}
        if(tab==='login'){await B.signIn(email,pw);note='';await CSSYNC.afterLogin();return}
        const r=await B.signUp(email,pw);
        if(r.needsConfirm){note='Compte créé ! Ouvre l’e-mail de confirmation que tu as reçu, puis reviens te connecter ici.';noteOk=true;tab='login';draw();return}
        note='';await CSSYNC.afterSignup();
      }catch(err){note=err.message||String(err);noteOk=false;draw()}};
    if($('acfg'))$('acfg').onclick=async()=>{const email=$('ace').value.trim();if(!email){note='Écris d’abord ton e-mail, puis touche « Mot de passe oublié ? ».';noteOk=false;return draw()}
      try{await B.resetPassword(email);note='E-mail envoyé ! Ouvre le lien reçu pour choisir un nouveau mot de passe.';noteOk=true}catch(err){note=err.message;noteOk=false}draw()};
    if($('acsync'))$('acsync').onclick=async()=>{$('acs').textContent='⏳ Synchronisation…';const ch=await CSSYNC.refresh('focus');if(!ch){const el=$('acs');if(el)el.textContent=syncLine().replace(/<[^>]+>/g,'')}};
    if($('acout'))$('acout').onclick=async()=>{const b=$('acout');b.disabled=true;b.textContent='Déconnexion…';try{await CSSYNC.push();await B.signOut()}catch(e){}CSSYNC.afterLogout()};
  }
  if(window.CSSYNC)CSSYNC.onChange(()=>{const el=$('acs');if(el)el.innerHTML=syncLine()});
  // Retour depuis l'e-mail « mot de passe oublié » : on propose directement d'en choisir un nouveau
  B.onAuth(ev=>{if(ev==='PASSWORD_RECOVERY'){recovery=true;note='';open()}});
  // Le lien de l'e-mail contient la session dans l'adresse : on démarre le client pour la lire
  if(/access_token|type=recovery|error_description/.test(location.hash+location.search))B.client().catch(()=>{});
  const label=async()=>{try{const a=await B.account();return a&&!a.guest?'✅ '+a.email:'Invité · se connecter ou créer un compte'}catch(e){return 'Se connecter ou créer un compte'}};
  window.CSACC={open,label};
})();
