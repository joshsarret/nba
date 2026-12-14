// Sauvegarde de la progression dans la base (Supabase) pour la retrouver sur tous ses appareils.
// La base est la référence ; le navigateur garde seulement une copie de secours pour jouer hors connexion.
// Règle en cas de différence : ce qui a changé en base depuis la dernière synchro de cet appareil l'emporte ;
// sinon les changements faits sur cet appareil sont envoyés.
(function(){
  const B=window.CSBACKEND;if(!B)return;
  const KEYS=['nba-fav','cs-shop','cs-extra','cs-bank','cs-pronos','cs-dt','cs-ft','cs-quiz','cs-set','cs-keys','cs-daily'];
  const META='cs-sync',LS=window.localStorage,SP=Storage.prototype;
  const rawSet=SP.setItem,rawGet=SP.getItem,rawDel=SP.removeItem;
  const fresh=()=>({seen:{},dirty:{},ok:0});
  let M=(()=>{try{return Object.assign(fresh(),JSON.parse(rawGet.call(LS,META)||'{}'))}catch(e){return fresh()}})();
  const saveMeta=()=>{try{rawSet.call(LS,META,JSON.stringify(M))}catch(e){}};
  let timer=null,state='idle',err='',busy=null;
  const subs=[];const info=()=>({state,lastOk:M.ok||0,pending:Object.keys(M.dirty).length,err});
  const emit=()=>subs.forEach(f=>{try{f(info())}catch(e){}});

  // Chaque écriture des données suivies est notée, puis envoyée à la base peu après
  const mark=k=>{M.dirty[k]=1;saveMeta();schedule()};
  SP.setItem=function(k,v){const was=this===LS&&KEYS.includes(k)?rawGet.call(this,k):undefined;rawSet.call(this,k,v);if(was!==undefined&&was!==String(v))mark(k)};
  SP.removeItem=function(k){const was=this===LS&&KEYS.includes(k)?rawGet.call(this,k):null;rawDel.call(this,k);if(was!=null)mark(k)};
  const schedule=(ms=1200)=>{clearTimeout(timer);timer=setTimeout(push,ms)};
  const pack=raw=>{if(raw==null)return null;try{return{v:JSON.parse(raw)}}catch(e){return{raw}}};
  const unpack=d=>d==null?null:('raw' in d?d.raw:JSON.stringify(d.v));

  async function push(){
    const keys=Object.keys(M.dirty);if(!keys.length)return true;
    try{state='push';emit();const sb=await B.client(),id=await B.uid(),now=new Date().toISOString();
      const rows=keys.map(k=>({user_id:id,key:k,data:pack(rawGet.call(LS,k)),updated_at:now}));
      const{error}=await sb.from('progress').upsert(rows);if(error)throw error;
      keys.forEach(k=>{delete M.dirty[k];M.seen[k]=now});M.ok=Date.now();state='ok';err='';saveMeta();emit();return true
    }catch(e){state='error';err=B.msg(e);emit();schedule(20000);return false}
  }

  async function pull(mode){
    if(busy)return busy;
    return busy=(async()=>{try{state='pull';emit();const sb=await B.client(),id=await B.uid();
      if(mode==='login'){KEYS.forEach(k=>rawDel.call(LS,k));M=fresh();saveMeta()}
      if(mode==='signup'){M.seen={};KEYS.forEach(k=>{if(rawGet.call(LS,k)!=null)M.dirty[k]=1});saveMeta();await push();return false}
      const{data,error}=await sb.from('progress').select('key,data,updated_at').eq('user_id',id);if(error)throw error;
      const R={};(data||[]).forEach(r=>{R[r.key]=r});let changed=false;
      KEYS.forEach(k=>{const r=R[k];
        if(r&&r.updated_at!==M.seen[k]){const v=unpack(r.data);if(v==null)rawDel.call(LS,k);else rawSet.call(LS,k,v);M.seen[k]=r.updated_at;delete M.dirty[k];changed=true}
        else if(!r&&rawGet.call(LS,k)!=null)M.dirty[k]=1});
      M.ok=Date.now();state='ok';err='';saveMeta();emit();
      if(Object.keys(M.dirty).length)await push();
      return changed}
    catch(e){state='error';err=B.msg(e);emit();return false}
    finally{busy=null}})();
  }

  // Recharger la page quand la base a apporté des changements (jamais au milieu d'une fenêtre ouverte)
  let pendingReload=false;
  const canReload=()=>{const s=document.getElementById('sheet');return !s||s.hidden};
  const reload=force=>{try{const t=+sessionStorage.getItem('cs-reload')||0;if(!force&&Date.now()-t<15000)return;sessionStorage.setItem('cs-reload',String(Date.now()))}catch(e){}location.reload()};
  async function refresh(mode){const ch=await pull(mode);if(ch){if(canReload())reload();else pendingReload=true}return ch}
  setInterval(()=>{if(pendingReload&&canReload()){pendingReload=false;reload()}},2000);

  addEventListener('load',()=>setTimeout(()=>refresh('start'),300));
  let lastPull=Date.now();
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){if(Object.keys(M.dirty).length)push();return}
    if(Date.now()-lastPull>20000){lastPull=Date.now();refresh('focus')}});
  addEventListener('online',()=>{if(Object.keys(M.dirty).length)push();else refresh('focus')});

  window.CSSYNC={KEYS,info,push,refresh,onChange:f=>subs.push(f),
    // Connexion à un compte existant : la progression du compte remplace celle de l'invité sur cet appareil
    async afterLogin(){await pull('login');reload(true)},
    // Nouveau compte : la progression actuelle (invité) part dans le nouveau compte
    async afterSignup(){await pull('signup');reload(true)},
    // Déconnexion : on efface la copie locale pour que la personne suivante ne voie pas ta progression
    afterLogout(){KEYS.forEach(k=>rawDel.call(LS,k));M=fresh();saveMeta();reload(true)}};
})();
