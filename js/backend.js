// Serveur en ligne (Supabase) pour la version GitHub : matchs en ligne entre joueurs.
// Quand l'appli est ouverte dans Claude, c'est la base de Claude qui sert ; ailleurs (GitHub), c'est Supabase.
// Pour brancher le projet : mettre ici l'adresse du projet (Project URL) et la clé publique (publishable / anon).
// Ces deux valeurs peuvent être publiques : la sécurité est assurée par les règles (RLS) de la base.
// NE JAMAIS mettre ici la clé « secret » ou « service_role ».
const SUPABASE = {
  url: 'https://cyvytmlkjcpmchguirvf.supabase.co',
  key: 'sb_publishable_pleNaPf6Lhk9Rnoaq0FpAQ_h5aPLLJN'
};

(function(){
  if(window.claude||!SUPABASE.url||!SUPABASE.key)return;
  const LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  let clientP=null,uidP=null;
  const client=()=>clientP||(clientP=new Promise((ok,ko)=>{
    if(window.supabase&&window.supabase.createClient)return ok(window.supabase.createClient(SUPABASE.url,SUPABASE.key));
    const s=document.createElement('script');s.src=LIB;s.async=true;
    s.onload=()=>window.supabase&&window.supabase.createClient?ok(window.supabase.createClient(SUPABASE.url,SUPABASE.key)):ko(new Error('Supabase indisponible'));
    s.onerror=()=>ko(new Error('Supabase indisponible'));document.head.append(s);
  }).catch(e=>{clientP=null;throw e}));
  // Chaque joueur reçoit un identifiant anonyme, gardé sur son appareil (pas de compte à créer)
  const uid=()=>uidP||(uidP=(async()=>{const sb=await client();let {data:{session}}=await sb.auth.getSession();
    if(!session){const r=await sb.auth.signInAnonymously();if(r.error)throw r.error;session=r.data.session}return session.user.id})().catch(e=>{uidP=null;throw e}));
  const TABLES=['teams','config'];
  const part=p=>{const[t,id]=String(p).split('/');if(!TABLES.includes(t))throw new Error('Table inconnue : '+t);return[t,id]};
  const snap=(id,data)=>({id,exists:data!=null,data:()=>data});
  // Même façon d'écrire que la base de Claude : db.doc('teams/<id>').get()/set()/update()/delete(), db.collection('teams').limit(n).get()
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
  const user={id:()=>uid(),isOwner:async()=>false};
  window.claude={use:async k=>{if(k==='db'){await uid();return db}if(k==='user'){await uid();return user}return null}};
  window.CSBACKEND={provider:'supabase',uid};
})();
