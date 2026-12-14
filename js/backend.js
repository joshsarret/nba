// Serveur en ligne (Supabase) pour la version GitHub : comptes, sauvegarde de la progression, matchs en ligne.
// Quand l'appli est ouverte dans Claude, c'est la base de Claude qui sert ; ailleurs (GitHub), c'est Supabase.
// Ces deux valeurs peuvent être publiques : la sécurité est assurée par les règles (RLS) de la base.
// NE JAMAIS mettre ici la clé « secret » ou « service_role ».
const SUPABASE = {
  url: 'https://cyvytmlkjcpmchguirvf.supabase.co',
  key: 'sb_publishable_pleNaPf6Lhk9Rnoaq0FpAQ_h5aPLLJN'
};

(function(){
  if(window.claude||!SUPABASE.url||!SUPABASE.key)return;
  const LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  let clientP=null,uidP=null,adminP=null;
  const listeners=[];
  const client=()=>clientP||(clientP=new Promise((ok,ko)=>{
    const make=()=>{const sb=window.supabase.createClient(SUPABASE.url,SUPABASE.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
      sb.auth.onAuthStateChange((ev,session)=>{if(ev==='SIGNED_OUT'||ev==='SIGNED_IN'||ev==='USER_UPDATED'){uidP=null;adminP=null}listeners.forEach(f=>{try{f(ev,session)}catch(e){}})});return sb};
    if(window.supabase&&window.supabase.createClient)return ok(make());
    const s=document.createElement('script');s.src=LIB;s.async=true;
    s.onload=()=>window.supabase&&window.supabase.createClient?ok(make()):ko(new Error('Supabase indisponible'));
    s.onerror=()=>ko(new Error('Supabase indisponible'));document.head.append(s);
  }).catch(e=>{clientP=null;throw e}));

  // Session actuelle ; sans compte, on crée un joueur invité (anonyme) pour pouvoir sauvegarder quand même
  const session=async()=>{const sb=await client();const{data:{session:s}}=await sb.auth.getSession();return s};
  const uid=()=>uidP||(uidP=(async()=>{const sb=await client();let s=await session();
    if(!s){const r=await sb.auth.signInAnonymously();if(r.error)throw r.error;s=r.data.session}return s.user.id})().catch(e=>{uidP=null;throw e}));
  const account=async()=>{const s=await session();if(!s)return null;const u=s.user;return{id:u.id,email:u.email||null,guest:!!u.is_anonymous||!u.email}};
  const isAdmin=()=>adminP||(adminP=(async()=>{const sb=await client();const id=await uid();const{data,error}=await sb.from('admins').select('user_id').eq('user_id',id).maybeSingle();return !error&&!!data})().catch(()=>false));

  // Connexion / inscription / déconnexion par e-mail et mot de passe
  const msg=e=>{const m=String(e&&e.message||e||'');
    if(/invalid login credentials/i.test(m))return 'E-mail ou mot de passe incorrect.';
    if(/already registered|already exists/i.test(m))return 'Un compte existe déjà avec cet e-mail : connecte-toi.';
    if(/password.*(6|short|least)/i.test(m))return 'Mot de passe trop court (6 caractères minimum).';
    if(/email.*not.*confirmed/i.test(m))return 'Confirme d’abord ton e-mail (regarde ta boîte mail).';
    if(/rate limit|too many/i.test(m))return 'Trop d’essais. Réessaie dans quelques minutes.';
    if(/invalid.*email|email.*invalid/i.test(m))return 'Adresse e-mail invalide.';
    if(/fetch|network|indisponible/i.test(m))return 'Pas de connexion au serveur. Vérifie Internet.';
    return m||'Une erreur est survenue.'};
  const dropGuestTeam=async()=>{try{const a=await account();if(a&&a.guest){const sb=await client();await sb.from('teams').delete().eq('id',a.id)}}catch(e){}};
  const signIn=async(email,password)=>{const sb=await client();await dropGuestTeam();const{data,error}=await sb.auth.signInWithPassword({email,password});if(error)throw new Error(msg(error));uidP=null;adminP=null;return data};
  const signUp=async(email,password)=>{const sb=await client();await dropGuestTeam();
    const{data,error}=await sb.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw new Error(msg(error));uidP=null;adminP=null;
    return{needsConfirm:!data.session,data}};
  const signOut=async()=>{const sb=await client();await sb.auth.signOut();uidP=null;adminP=null};
  const resetPassword=async email=>{const sb=await client();const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});if(error)throw new Error(msg(error))};
  const setPassword=async password=>{const sb=await client();const{error}=await sb.auth.updateUser({password});if(error)throw new Error(msg(error))};

  // Même façon d'écrire que la base de Claude : db.doc('teams/<id>').get()/set()/update()/delete(), db.collection('teams').limit(n).get()
  const TABLES=['teams','config'];
  const part=p=>{const[t,id]=String(p).split('/');if(!TABLES.includes(t))throw new Error('Table inconnue : '+t);return[t,id]};
  const snap=(id,data)=>({id,exists:data!=null,data:()=>data});
  const doc=p=>{const[t,id]=part(p);return{
    async get(){const sb=await client();await uid();const{data,error}=await sb.from(t).select('data').eq('id',id).maybeSingle();if(error)throw error;return snap(id,data?data.data:null)},
    async set(v){const sb=await client();await uid();const{error}=await sb.from(t).upsert({id,data:v,updated_at:new Date().toISOString()});if(error)throw error},
    async update(v){const cur=await this.get();await this.set(Object.assign({},cur.data()||{},v))},
    async delete(){const sb=await client();await uid();const{error}=await sb.from(t).delete().eq('id',id);if(error)throw error}
  }};
  const collection=t=>{part(t+'/x');let n=100;const q={
    limit(k){n=Math.max(1,Math.min(500,+k||100));return q},
    async get(){const sb=await client();await uid();const{data,error}=await sb.from(t).select('id,data').order('updated_at',{ascending:false}).limit(n);if(error)throw error;
      const docs=(data||[]).map(r=>snap(r.id,r.data));return{docs,size:docs.length,empty:!docs.length,forEach:f=>docs.forEach(f)}}
  };return q};
  const db={doc,collection};
  const user={id:()=>uid(),isOwner:()=>isAdmin()};
  window.claude={use:async k=>{if(k==='db'){await uid();return db}if(k==='user'){await uid();return user}return null}};
  window.CSBACKEND={provider:'supabase',client,uid,session,account,isAdmin,signIn,signUp,signOut,resetPassword,setPassword,msg,onAuth:f=>listeners.push(f)};
})();
