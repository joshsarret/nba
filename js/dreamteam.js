// Dream Team : collectionne joueurs et entraîneurs (NBA, Europe, France, Suisse), compose ton équipe, ouvre des packs, matchs d'entraînement et en ligne
(function(){
  const K='cs-dt',ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  let D=ld(K,{five:[null,null,null,null,null],bench:[null,null,null],coach:null,coaches:{},rec:{w:0,l:0},on:{w:0,l:0},day:'',rw:0});
  const save=()=>sv(K,D);
  // Entraîneurs (sources : basketball-reference pour la NBA, Eurohoops et RFJ / Keystone-ATS pour l'Europe et la Suisse)
  const NBAC={ATL:'Quin Snyder',BOS:'Joe Mazzulla',BKN:'Jordi Fernandez',CHI:'Tiago Splitter',CHA:'Charles Lee',CLE:'Kenny Atkinson',DAL:'Dusty May',DEN:'David Adelman',DET:'J.B. Bickerstaff',GSW:'Steve Kerr',HOU:'Ime Udoka',IND:'Rick Carlisle',LAC:'Tyronn Lue',LAL:'JJ Redick',MEM:'Tuomas Iisalo',MIA:'Erik Spoelstra',MIL:'Taylor Jenkins',MIN:'Chris Finch',NOP:'Jamahl Mosley',NYK:'Mike Brown',OKC:'Mark Daigneault',ORL:'Sean Sweeney',PHI:'Nick Nurse',PHX:'Jordan Ott',POR:'Micah Nori',SAC:'Doug Christie',SAS:'Mitch Johnson',TOR:'Darko Rajakovic',UTA:'Will Hardy',WAS:'Brian Keefe'};
  const EUC=[['el','Real Madrid','Pedro Martinez'],['el','Valence','Xavi Albert'],['el','Bayern Munich','Anton Gavel'],['el','Paris Basketball','Max Lefevre'],['el','Baskonia','Paolo Galbiati'],['sb','Massagno','Robbi Gubitosa'],['ch','BC Boncourt','Nemanja Calasan']];
  const LGN={nba:'NBA',el:'EuroLigue',be:'Betclic Élite',sb:'SB League',ch:'LNB suisse',ote:'💎 Carte spéciale · OTE 2025‑26',base:'Entraîneur de base'},LF={nba:1,el:.9,be:.8,sb:.7,ch:.62};
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const ovrOf=(lg,p,r,a)=>{const raw=p+.7*r+a;return Math.round(clamp(lg==='nba'?55+raw:lg==='el'?50+raw*1.15:lg==='be'?48+raw*1.1:45+raw,40,99))};
  const tier=o=>o>=85?'g':o>=75?'s':'b';
  const POOL=(()=>{const L=[];try{Object.keys(SEA).forEach(a=>SEA[a].r.forEach(r=>{if(r[1]>=3)L.push({id:'n|'+r[0],n:r[0],club:TM[a]?TM[a].nick:a,tid:'nba|'+a,lg:'nba',p:r[2],rb:r[3],as:r[4],o:ovrOf('nba',r[2],r[3],r[4])})}))}catch(e){}
    try{Object.keys(ESEA).forEach(k=>{const[lg,club]=k.split('|');ESEA[k].r.forEach(r=>{if(r[1]>=3)L.push({id:lg+'|'+r[0],n:r[0],club,tid:lg+'|'+club,lg,p:r[2],rb:r[3],as:r[4],o:ovrOf(lg,r[2],r[3],r[4])})})})}catch(e){}
    try{const R=!ESEA['ch|BC Boncourt']&&LG.ch&&LG.ch.roster;if(R&&R.rows)R.rows.forEach(r=>{if(r[1]>=1)L.push({id:'chr|'+r[0],n:r[0],club:'BC Boncourt',tid:'ch|BC Boncourt',lg:'ch',p:r[2],rb:r[3],as:r[4],o:ovrOf('ch',r[2],r[3],r[4])})})}catch(e){}
    // Carte spéciale : Diamant Blazi (stats Overtime Elite 2025‑26 : 13 matchs, 71 pts, 72 reb, 9 pd, source overtimeelite.com)
    L.push({id:'sp|Diamant Blazi',n:'Diamant Blazi',club:'Overtime Elite',tid:'ote|Overtime Elite',lg:'ote',p:5.5,rb:5.5,as:0.7,o:ovrOf('ote',5.5,5.5,0.7),sp:1});
    const s={};return L.filter(x=>s[x.id]?false:(s[x.id]=1))})();
  const XP=id=>(D.xp&&D.xp[id])||0,lvl=id=>Math.min(10,Math.floor(XP(id)/100)),up=x=>x&&Object.assign({},x,{o:Math.min(99,x.o+lvl(x.id)),base:x.o,lv:lvl(x.id)});
  const P=id=>up(POOL.find(x=>x.id===id));
  // Blessures réelles (NBA) : liste ESPN, mise à jour chaque matin par la tâche planifiée. O = absent (ne peut pas jouer), D = incertain (peut jouer)
  const INJ={as:'2026-12-13',src:'ESPN',l:{"jalenjohnson":["O","12-14"],"mouhamedgueye":["O","01-07"],"luguentzdort":["O","12-17"],"asanewell":["O","03-17"],"cjmccollum":["O","12-19"],"henriveesaar":["O","07-01"],"paulgeorge":["D","12-13"],"neemiasqueta":["D","12-13"],"grantnelson":["O","12-14"],"moritzwagner":["O","12-18"],"nolantraore":["O","01-27"],"konknueppel":["O","12-18"],"leonardmiller":["D","12-13"],"normanpowell":["O","12-14"],"calebwilson":["O","12-21"],"norchadomier":["O","01-13"],"naeqwantomlin":["O","12-15"],"kyrieirving":["D","12-14"],"derecklively":["O","12-22"],"tarikbiberovic":["O","12-19"],"sergiodelarrea":["O","12-14"],"spencerjones":["O","12-17"],"paulreed":["O","12-14"],"javontegreen":["O","12-14"],"jalenduren":["O","12-13"],"cadecunningham":["O","12-27"],"taureanprince":["O","12-27"],"draymondgreen":["O","12-14"],"mosesmoody":["O","01-15"],"jimmybutler":["O","01-15"],"kristapsporzingis":["O","01-02"],"tyresehaliburton":["D","12-13"],"quentonjackson":["O","03-02"],"bensheppard":["O","01-02"],"yanickonanniederhauser":["O","12-13"],"bradleybeal":["O","12-31"],"jordanmiller":["O","03-02"],"lukadoncic":["D","12-14"],"tyjerome":["O","01-03"],"cameronboozer":["O","12-21"],"ggjackson":["O","01-18"],"richiesaunders":["O","01-18"],"pellelarsson":["O","12-14"],"garytrent":["O","12-14"],"kylekuzma":["O","12-14"],"mylesturner":["O","01-12"],"joanberinger":["O","12-14"],"jaylenclark":["O","12-14"],"terrenceshannon":["O","12-14"],"lameloball":["O","12-14"],"dontedivincenzo":["O","01-03"],"anthonyedwards":["O","12-21"],"karlomatkovic":["O","12-13"],"bennedictmathurin":["O","12-13"],"milesmcbride":["O","12-14"],"jordanclarkson":["O","12-14"],"jalenwilliams":["O","03-02"],"thomassorber":["O","01-31"],"casonwallace":["O","03-02"],"chetholmgren":["O","01-02"],"franzwagner":["O","12-14"],"alexmorales":["O","12-14"],"izaiyahnelson":["O","01-01"],"noahpenda":["O","12-14"],"jonathanisaac":["O","12-14"],"paolobanchero":["O","12-14"],"deanwade":["O","12-14"],"jaylenbrown":["O","12-14"],"arielhukporti":["O","10-01"],"lukekennard":["O","12-14"],"markwilliams":["O","02-03"],"damianlillard":["O","12-15"],"jrueholiday":["O","12-15"],"vitkrejci":["O","01-12"],"shaedonsharpe":["O","03-02"],"keeganmurray":["D","12-13"],"bensimmons":["O","10-01"],"deaaronfox":["O","12-15"],"dylanharper":["D","12-13"],"victorwembanyama":["D","12-13"],"tobiasharris":["O","12-13"],"keldonjohnson":["O","01-01"],"jaydenquaintance":["O","12-15"],"collinmurrayboyles":["D","12-13"],"kawhileonard":["O","12-22"],"traycejacksondavis":["O","12-22"],"jarenjackson":["O","12-23"],"joshgreen":["O","12-16"],"tristanvukcevic":["O","12-14"],"justinchampagnie":["O","02-25"],"jamirwatkins":["O","04-02"]}};
  const nmz=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\b(jr|sr|ii|iii|iv)\b\.?/g,'').replace(/[^a-z]/g,'');
  const injOf=x=>x&&x.lg==='nba'&&INJ.l[nmz(x.n)]||null,hurt=id=>{const i=injOf(POOL.find(y=>y.id===id));return i&&i[0]==='O'?i:null};
  const MO=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'],injTxt=x=>{const i=injOf(x);if(!i)return'';const[m,d]=i[1].split('-');return i[0]==='O'?`🚑 Blessé · retour ~${+d} ${MO[+m-1]}`:'⚠️ Incertain'};
  const gainXP=w=>{D.xp=D.xp||{};const out=[];const add=(id,n)=>{if(!id)return;const b=lvl(id);D.xp[id]=(D.xp[id]||0)+n;if(lvl(id)>b)out.push(id)};D.five.forEach(id=>!hurt(id)&&add(id,w?30:20));D.bench.forEach(id=>!hurt(id)&&add(id,10));save();return out};
  let dmsg='';
  const CFG={pk:{p:100,fr:120,or:300,c:150,bl:150},tw:15,tl:3,ow:25,ol:3,cap:8,free:3,dc:20,ban:[]};let ADM=false;
  (async()=>{try{const db=await Promise.race([claude.use('db'),new Promise(r=>setTimeout(()=>r(null),10000))]);if(db){const s=await db.doc('config/settings').get();if(s.exists){const d=s.data()||{};['tw','tl','ow','ol','cap','free','dc'].forEach(k=>{if(Number.isFinite(+d[k])&&+d[k]>=0)CFG[k]=+d[k]});if(d.pk)['p','fr','or','c'].forEach(k=>{if(Number.isFinite(+d.pk[k])&&+d.pk[k]>=0)CFG.pk[k]=+d.pk[k]});if(Array.isArray(d.ban))CFG.ban=d.ban.map(String);if(d.keys&&window.CSK)CSK.setMap(d.keys)}}const u=await claude.use('user');ADM=!!(u&&await u.isOwner());if(ADM)adminTab()}catch(e){}})();
  function adminTab(){const nav=document.querySelector('nav.tabs');if(!nav||$('t-admin'))return;const a=document.createElement('a');a.href='#';a.id='t-admin';a.setAttribute('role','button');
    a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>Admin';
    a.onclick=e=>{e.preventDefault();lastFocus=a;view='admin';slot=null;last=null;draw();$('sheet').hidden=false;$('shx').focus()};nav.append(a);nav.classList.add('adm')}
  const COACH=(()=>{const L=[];Object.keys(NBAC).forEach(a=>{const t=TM[a];if(!t)return;const pc=t.w/((t.w+t.l)||1);L.push({id:'c|'+NBAC[a],n:NBAC[a],club:t.nick,tid:'nba|'+a,lg:'nba',o:Math.round(clamp(62+35*pc*LF.nba,55,95))})});
    EUC.forEach(([lg,club,n])=>{const tb=LG[lg]&&LG[lg].tab.find(r=>r[0]===club);const pc=tb?tb[1]/((tb[1]+tb[2])||1):.5;L.push({id:'c|'+n,n,club,tid:lg+'|'+club,lg,o:Math.round(clamp(62+35*pc*LF[lg],55,95))})});return L})();
  // Entraîneur de base (personnage inventé) : chaque joueur commence avec lui, pour avoir un coach dès le début
  const BASEC={id:'c|Coach Courtside',n:'Coach Courtside',club:'Courtside',tid:'base|Courtside',lg:'base',o:60,base:1};COACH.push(BASEC);
  D.coaches=D.coaches||{};if(!D.coaches[BASEC.id]||!D.coach){D.coaches[BASEC.id]=D.coaches[BASEC.id]||1;if(!D.coach)D.coach=BASEC.id;save()}
  const C=id=>COACH.find(x=>x.id===id);
  const owned=()=>{const c=window.CSW&&CSW.cards?CSW.cards():{};return POOL.filter(x=>c[x.id]).map(up)};
  // Valeur de l'équipe
  const teamOvr=()=>{const f=D.five.map(P).filter(x=>x&&!hurt(x.id)),b=D.bench.map(P).filter(x=>x&&!hurt(x.id)),c=D.coach&&C(D.coach);if(!f.length)return{o:0,ch:0};
    const avg=a=>a.reduce((x,y)=>x+y.o,0)/a.length;let o=avg(f)*(f.length/5)*.8+(b.length?(avg(b)*b.length+55*(3-b.length))/3:55)*.12+(c?c.o:55)*.08;
    let ch=0;const by={};f.forEach(x=>by[x.tid]=(by[x.tid]||0)+1);Object.values(by).forEach(n=>{if(n>1)ch+=n-1});if(c&&f.some(x=>x.tid===c.tid))ch+=2;ch=Math.min(ch,6);
    return{o:Math.round(o+ch),ch}};
  // Récompenses (plafond par jour)
  const today=()=>new Date().toISOString().slice(0,10);
  // Défaite : on perd des points (jamais en dessous de 0)
  const lose=n=>{const b=window.CSW?CSW.bal():0,k=Math.max(0,Math.min(n,b));if(k&&window.CSW)CSW.spend(k);return k};
  const gotRow=(got,win)=>got<0?`<div class="mini" style="color:#c53030">💸 Défaite<span class="s">${got} pts</span></div>`:win?`<div class="mini">💰 Récompense<span class="s">${got?'+'+got+' pts':'plafond du jour atteint'}</span></div>`:`<div class="mini">💸 Défaite<span class="s">0 pt (cagnotte vide)</span></div>`;
  const reward=n=>{window.CSEVT&&CSEVT('dt_win',1);if(D.day!==today()){D.day=today();D.rw=0}if(D.rw>=CFG.cap)return 0;D.rw++;save();if(window.CSW&&CSW.earn)CSW.earn(n);return n};
  const S=$('shb');let view='team',slot=null,last=null;
  const LGS={nba:'NBA',el:'EuroLigue',be:'Betclic',sb:'SBL',ch:'LNB',ote:'OTE',base:'de base'};
  const fc=x=>{const a=x.tid&&x.tid.startsWith('nba|')?x.tid.slice(4):null,c=a&&TM[a]?TM[a].c:ecol(x.club||x.n);return `<span class="fc${x.sp?' dia':''}" style="background:${c}" aria-hidden="true">${esc(ini(x.n))}</span>`};
  const card=(x)=>`<span class="o ${x.id.startsWith('c|')?'k':tier(x.o)}${x.sp?' dia':''}">${x.o}</span>`;
  const shell=(body)=>{const t=teamOvr(),b=window.CSW?CSW.bal():0;S.innerHTML=`<div class="shh dth"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">⭐ Ma Dream Team</h2><p>Joueurs et entraîneurs de la NBA, d’Europe, de France et de Suisse. Notes calculées avec leurs vraies stats de la saison.</p></div>
    <div class="ovr"><span class="n">${t.o||'–'}</span><span style="flex:1"><b>Note de l’équipe</b><small>${t.ch?`Chimie +${t.ch} · `:''}Bilan entraînement ${D.rec.w}‑${D.rec.l} · en ligne ${D.on.w}‑${D.on.l}</small><small>💰 ${b} pts à dépenser</small></span></div>
    <div class="stabs">${[['team','🏀 Mon équipe'],['drill','💪 Séances'],['packs','🎁 Packs'],['train','🏋️ Entraînement'],['online','🌍 En ligne'],...(ADM?[['admin','🛡️ Admin']]:[])].map(([k,l])=>`<button class="chip" data-v="${k}" aria-pressed="${k===view}">${l}</button>`).join('')}</div>${body}`;
    $('shx').onclick=closeTeam;S.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{view=b.dataset.v;slot=null;draw()})};
  const slt=(id,lab,isC)=>{const x=id&&(isC?C(id):P(id));return x?`<button class="slt f ${isC?'k':tier(x.o)}${!isC&&hurt(id)?' hurt':''}" data-slot="${lab}">${!isC&&hurt(id)?'<span class="inj">🚑</span>':''}<span class="o">${x.o}</span>${fc(x)}<span class="snm">${esc(x.n.split(' ').length>1?x.n[0]+'. '+x.n.split(' ').slice(1).join(' '):x.n)}</span><span class="ps">${x.lv?'⬆ +'+x.lv+' · ':''}${esc(x.club)} · ${LGS[x.lg]||''}</span></button>`:`<button class="slt" data-slot="${lab}"><span style="font-size:22px">＋</span>${isC?'Coach':lab.startsWith('b')?'Banc':'Titulaire'}</button>`};
  // Équipes réelles pour l'entraînement (et adversaires de l'IA)
  const trainTeams=()=>{const teams={};POOL.forEach(x=>{(teams[x.tid]=teams[x.tid]||[]).push(x)});return Object.entries(teams).filter(([k,a])=>a.length>=5).map(([k,a])=>{a.sort((x,y)=>y.o-x.o);const f=a.slice(0,5),b=a.slice(5,8),c=COACH.find(c=>c.tid===k);const avg=z=>z.reduce((s,y)=>s+y.o,0)/z.length;return{k,n:k.startsWith('nba|')?TM[k.slice(4)].city+' '+TM[k.slice(4)].nick:k.split('|')[1],lg:k.split('|')[0],o:Math.round(avg(f)*.82+(b.length?avg(b):60)*.1+(c?c.o:65)*.08),f}}).sort((a,b)=>b.o-a.o);};
  // Bouton « JOUER UN MATCH » : cherche un adversaire en ligne ; s'il n'y a personne, match contre l'IA
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  async function quickMatch(){
    const hx=D.five.filter(id=>id&&hurt(id));if(D.five.filter(Boolean).length<5||hx.length)return play('',0,()=>0);
    const me=teamOvr(),nick=((window.CSW&&CSW.nick&&CSW.nick())||'Ma Dream Team').slice(0,16),t0=Date.now();
    shell(`<div class="qm"><div class="qmr"><span>🏀</span></div><h3 id="qmt">Recherche d’un adversaire…</h3><p id="qms">Connexion au mode en ligne</p></div>`);
    let opp=null;
    try{DB=DB||await Promise.race([claude.use('db'),wait(6000).then(()=>null)]);const U=DB&&await claude.use('user');UID=UID||(U&&await U.id());
      if(DB&&UID){if($('qms'))$('qms').textContent='Je regarde qui est en ligne…';await pubMe();
        const snap=await Promise.race([DB.collection('teams').limit(50).get(),wait(6000).then(()=>null)]);
        const others=snap?snap.docs.map(d=>({id:d.id,...d.data()})).filter(r=>r.id!==UID&&Array.isArray(r.five)&&r.five.length>=5&&!CFG.ban.includes(r.id)):[];
        if(others.length){others.sort((a,b)=>Math.abs((+a.ovr||60)-me.o)-Math.abs((+b.ovr||60)-me.o));opp=others[Math.floor(Math.random()*Math.min(3,others.length))]}}}catch(e){}
    await wait(Math.max(0,1800-(Date.now()-t0)));if(!$('qmt'))return;
    const vs=(icon,title,sub,name,o,tag)=>{S.querySelector('.qm').outerHTML=`<div class="qm found"><div class="qmtag">${tag}</div><h3>${title}</h3><div class="qmvs"><div><b>${esc(nick)}</b><span>${me.o}</span></div><i>VS</i><div><b>${icon} ${esc(name)}</b><span>${o}</span></div></div><p>${sub}</p></div>`};
    if(opp){const name=String(opp.nick||'Joueur').slice(0,16),o=Math.max(40,Math.min(99,+opp.ovr||60));
      vs('🌍','Adversaire trouvé !',`Victoire +${CFG.ow} pts · défaite −${CFG.ol} pts`,name,o,'🟢 EN LIGNE');try{window.CSSFX&&CSSFX.perfect()}catch(e){}
      await wait(1600);if(!S.querySelector('.qm.found'))return;
      play(name,o,w=>{D.on[w?'w':'l']++;save();pubMe();return w?reward(CFG.ow):-lose(CFG.ol)},(opp.five||[]).map(p=>String(p&&p[0])).slice(0,5))}
    else{const L=trainTeams();L.sort((a,b)=>Math.abs(a.o-me.o)-Math.abs(b.o-me.o));const t=L[Math.floor(Math.random()*Math.min(4,L.length))];
      vs('🤖','Personne en ligne : match contre l’IA !',`L’IA joue avec ${esc(t.n)} · victoire +${CFG.tw} pts · défaite −${CFG.tl} pts`,'IA '+t.n,t.o,'🤖 CONTRE L’IA');
      await wait(1700);if(!S.querySelector('.qm.found'))return;
      play('IA · '+t.n,t.o,w=>{D.rec[w?'w':'l']++;save();return w?reward(CFG.tw):-lose(CFG.tl)},t.f.map(x=>x.n))}}
  function draw(){
    if(!D.coach||!C(D.coach)){D.coach=BASEC.id;D.coaches[BASEC.id]=D.coaches[BASEC.id]||1;save()}
    if(view==='team'&&slot){const isC=slot==='c',used=[...D.five,...D.bench].filter(Boolean);
      const L=isC?COACH.filter(c=>D.coaches[c.id]).sort((a,b)=>b.o-a.o):owned().sort((a,b)=>b.o-a.o);
      shell(`<div style="padding:6px 10px 0"><button class="jback" id="bk">‹ Retour à l’équipe</button></div><div class="lbl" style="padding:4px 16px 0">${isC?'Choisis ton entraîneur':'Choisis un joueur'} · ${L.length} dans ta collection</div>
        <div class="plist">${L.length?L.map(x=>`<button class="pl" data-pick="${esc(x.id)}" ${!isC&&(used.includes(x.id)||hurt(x.id))?'disabled':''}>${card(x)}${fc(x)}<span><b>${esc(x.n)}</b><small>${esc(x.club)} · ${LGN[x.lg]}${!isC&&injOf(x)?' · <b style="color:'+(hurt(x.id)?'#c53030':'#b7791f')+'">'+injTxt(x)+'</b>':''}</small></span><span class="r">${isC?'Coach':`${String(x.p).replace('.',',')} pts · ${String(x.rb).replace('.',',')} reb · ${String(x.as).replace('.',',')} pd`}</span></button>`).join('')+`<button class="pl" data-pick=""><span class="o" style="background:#9ca3af">–</span><b>Laisser la place vide</b></button>`:`<div class="empty">Tu n’as pas encore ${isC?'d’entraîneur':'de joueur'} : ouvre des packs !</div>`}</div>`);
      $('bk').onclick=()=>{slot=null;draw()};
      S.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{const v=b.dataset.pick||null;if(isC)D.coach=v;else if(slot[0]==='f')D.five[+slot[1]]=v;else D.bench[+slot[1]]=v;save();slot=null;draw()});return}
    if(view==='team'){shell(`<button class="qmbtn" id="qmgo" type="button"><span class="qi">🌍</span><span class="qx"><b>JOUER UN MATCH</b><small>En ligne contre un ami · contre l’IA si personne n’est là</small></span><span class="qa">›</span></button><div class="court"><div class="crow">${[0,1].map(i=>slt(D.five[i],'f'+i)).join('')}</div><div class="crow">${[2,3,4].map(i=>slt(D.five[i],'f'+i)).join('')}</div></div>
      <div class="lbl" style="padding:2px 16px 0">Banc et entraîneur</div><div class="bench">${[0,1,2].map(i=>slt(D.bench[i],'b'+i)).join('')}${slt(D.coach,'c',true)}</div>
      <p class="jnote">Touche une place pour choisir. Chimie : bonus quand plusieurs titulaires jouent dans le même club, et quand ton entraîneur entraîne l’un d’eux. Collection : ${owned().length} joueurs · ${Object.keys(D.coaches).length} entraîneurs.<br>🚑 Un joueur NBA blessé en vrai ne peut pas jouer : il ne compte pas dans la note et tu dois le remplacer (liste ${INJ.src} du ${+INJ.as.slice(8)} ${MO[+INJ.as.slice(5,7)-1]}).${D.five.concat(D.bench).filter(id=>id&&hurt(id)).length?`<br><b style="color:#c53030">Blessés dans ton équipe : ${D.five.concat(D.bench).filter(id=>id&&hurt(id)).map(id=>esc(P(id).n)+' ('+injTxt(P(id)).replace('🚑 Blessé · ','')+')').join(', ')}</b>`:''}</p>`);
      S.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{slot=b.dataset.slot;draw()});$('qmgo').onclick=quickMatch;return}
    if(view==='packs'){const b=window.CSW?CSW.bal():0;
      const PK=[['p','🏀','Paquet Joueurs','3 joueurs de toutes les ligues',CFG.pk.p,'linear-gradient(135deg,#1e3a8a,#3b82f6)'],['fr','🇫🇷🇨🇭','Paquet France‑Suisse','3 joueurs Betclic Élite, SB League, LNB',CFG.pk.fr,'linear-gradient(135deg,#1d4ed8,#c8102e)'],['or','✨','Paquet Or','5 joueurs dont 1 Or (85+) garanti',CFG.pk.or,'linear-gradient(135deg,#f59e0b,#92400e)'],['bl','💎','Paquet Diamant Blazi','3 joueurs dont la carte spéciale Diamant Blazi garantie',CFG.pk.bl,'linear-gradient(135deg,#0891b2,#7c3aed 55%,#db2777)'],['c','📋','Paquet Coach','1 entraîneur NBA, Europe ou Suisse',CFG.pk.c,'linear-gradient(135deg,#0b1d3a,#475569)']];
      shell(`<div class="pks">${PK.map(p=>`<button class="pkx" data-pk="${p[0]}" style="background:${p[5]}" ${b<p[4]?'disabled':''}><span>${p[1]}</span>${p[2]}<small>${p[3]}</small><i>${p[4]} pts</i></button>`).join('')}</div>
        ${last?`<div class="lbl" style="padding:6px 16px 0">Tu as eu :</div><div class="reveal">${last.map(x=>`<div class="rc ${x.id.startsWith('c|')?'k':tier(x.o)}${x.sp?' dia':''}"><span class="o">${x.o}</span>${fc(x)}${esc(x.n)}<small style="opacity:.85;font-weight:600">${esc(x.club)}<br>${LGN[x.lg]}</small></div>`).join('')}</div>`:''}
        <p class="jnote">Or = note 85+, Argent = 75 à 84, Bronze = moins de 75. Les doubles comptent dans ta collection.</p>`);
      S.querySelectorAll('[data-pk]').forEach(btn=>btn.onclick=()=>{const k=btn.dataset.pk,price=CFG.pk[k];if(!window.CSW||!CSW.spend(price))return;
        const pick=a=>a[Math.floor(Math.random()*a.length)],got=[];
        if(k==='c'){const x=pick(COACH.filter(c=>!c.base));D.coaches[x.id]=(D.coaches[x.id]||0)+1;got.push(x)}
        else{const src=k==='fr'?POOL.filter(x=>['be','sb','ch'].includes(x.lg)):POOL,n=k==='or'?5:3;
          for(let i=0;i<n;i++){let L;if(k==='bl'&&i===0)L=src.filter(x=>x.sp);else if(k==='or'&&i===0)L=src.filter(x=>x.o>=85);else{const r=Math.random(),t=r<.08?'g':r<.35?'s':'b';L=src.filter(x=>tier(x.o)===t)}if(!L.length)L=src;const x=pick(L);got.push(x);CSW.addCard(x.id)}}
        save();last=got;window.CSEVT&&CSEVT('dt_pack',1);try{window.CSSFX&&CSSFX.pack(got.some(x=>!x.id.startsWith('c|')&&x.o>=85||x.sp))}catch(e){}try{navigator.vibrate&&navigator.vibrate([15,40,15,40,30])}catch(e){}draw()});return}
    if(view==='train'){const L=trainTeams();
      shell(`<p class="jnote" style="padding-top:8px">Joue contre une vraie équipe (ses 5 meilleurs joueurs de la saison). Victoire +${CFG.tw} pts, défaite −${CFG.tl} pts (${CFG.cap} victoires récompensées par jour).</p><div class="plist">${L.map(t=>`<button class="opp" data-opp="${esc(t.k)}"><span><b>${esc(t.n)}</b><small>${LGN[t.lg]} · ${t.f.slice(0,2).map(x=>esc(x.n)).join(', ')}…</small></span><span class="o">${t.o}</span></button>`).join('')}</div>`);
      S.querySelectorAll('[data-opp]').forEach(b=>b.onclick=()=>{const t=L.find(x=>x.k===b.dataset.opp);play(t.n,t.o,(w)=>{D.rec[w?'w':'l']++;save();return w?reward(CFG.tw):-lose(CFG.tl)},t.f.map(x=>x.n))});return}
    if(view==='drill'){if(D.dd!==today()){D.dd=today();D.dn=0;save()}const free=Math.max(0,CFG.free-D.dn),L=owned().sort((a,b)=>b.o-a.o);
      shell(`${dmsg?`<div class="mini win" style="margin:10px 16px 0;background:#1f9d55;color:#fff;border:0">${dmsg}</div>`:''}<p class="jnote" style="padding-top:8px">Une séance donne +40 XP au joueur. 100 XP = +1 de note (jusqu’à +10). Les matchs d’entraînement et en ligne donnent aussi de l’XP à tes titulaires (+20, ou +30 si tu gagnes) et à ton banc (+10).<br><b>${free?`Séances gratuites aujourd’hui : ${free}`:`Séances gratuites finies pour aujourd’hui : ${CFG.dc} pts la séance.`}</b></p><div class="plist">${L.length?L.map(x=>{const mx=x.lv>=10,xp=XP(x.id)%100;return `<button class="pl" data-dr="${esc(x.id)}" ${mx||hurt(x.id)?'disabled':''}>${card(x)}${fc(x)}<span style="flex:1"><b>${esc(x.n)}${x.lv?` <small style="color:#1f9d55;font-weight:800">+${x.lv}</small>`:''}</b><span class="xpb"><i style="width:${mx?100:xp}%"></i></span></span><span class="r">${hurt(x.id)?'🚑 Blessé':mx?'Max':xp+' / 100 XP'}</span></button>`}).join(''):'<div class="empty">Ouvre des packs pour avoir des joueurs à entraîner.</div>'}</div>`);dmsg='';
      S.querySelectorAll('[data-dr]').forEach(b=>b.onclick=()=>{const id=b.dataset.dr;if(D.dn>=CFG.free&&!(window.CSW&&CSW.spend(CFG.dc)))return;D.dn++;const bl=lvl(id);D.xp=D.xp||{};D.xp[id]=(D.xp[id]||0)+40;save();const x=P(id);if(lvl(id)>bl)dmsg=`⬆️ ${esc(x.n)} progresse : note ${x.o} !`;try{navigator.vibrate&&navigator.vibrate(lvl(id)>bl?[20,40,20]:10)}catch(e){}const y=S.scrollTop;draw();S.scrollTop=y});return}
    if(view==='admin')return admin();
    if(view==='online')return online();
  }
  function play(oppName,oppO,done,opp){const hx=D.five.filter(id=>id&&hurt(id));if(D.five.filter(Boolean).length<5||hx.length){view='team';draw();const n=document.createElement('p');n.className='jnote';n.style.color='#c53030';n.textContent=hx.length?'🚑 '+hx.map(id=>P(id).n).join(', ')+(hx.length>1?' sont blessés en vrai : remplace-les':' est blessé en vrai : remplace-le')+' avant de jouer.':'Mets 5 titulaires dans ton équipe avant de jouer.';const ct=S.querySelector('.court');if(ct)ct.before(n);return}
    const me=teamOvr(),nick=(window.CSW&&CSW.nick&&CSW.nick())||'Ma Dream Team';
    S.innerHTML=`<div class="shh dth"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">⭐ Match</h2><p>${esc(nick)} (${me.o}) contre ${esc(oppName)} (${oppO})</p></div>
      <div class="jg"><button class="jc" id="mPlay" style="background:linear-gradient(135deg,#0b1d3a,#1d4ed8 60%,#f59e0b);color:#fff;border:0"><span class="ic" style="background:rgba(255,255,255,.15)">🎮</span><span><b>Jouer le match</b><small style="color:rgba(255,255,255,.85)">C’est toi qui joues : choisis le tireur et le tir, vise la zone verte, défends au bon moment. 4 quart-temps.</small></span></button>
      <button class="jc" id="mSim"><span class="ic" style="background:#fff1e6">⚡</span><span><b>Simulation rapide</b><small>Le match se joue tout seul en quelques secondes.</small></span></button></div>`;
    $('shx').onclick=closeTeam;$('mSim').onclick=()=>quickSim(oppName,oppO,done);$('mPlay').onclick=()=>liveGame(oppName,oppO,done,opp)}
  function liveGame(oppName,oppO,done,opp){
    const me=teamOvr(),F=D.five.map(P).filter(Boolean),OP=(opp&&opp.length?opp:['Le meneur adverse','L’arrière adverse','L’ailier adverse','L’ailier fort adverse','Le pivot adverse']).slice(0,5);
    const nick=(window.CSW&&CSW.nick&&CSW.nick())||'Ma Dream Team',QN=4,PER=5,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
    let q=1,k=0,sa=0,sb=0,shooter=null,phase='att',lock=false,raf2=0,pos=0,dir=1,last=performance.now(),zs=.4,zw=.2,act=null,bonus=0;
    const qa=[0,0,0,0],qb=[0,0,0,0],log=[],box={};F.forEach(x=>box[x.id]=0);
    const sn=s=>s.split(' ').slice(-1)[0];
    const stop2=()=>{cancelAnimationFrame(raf2);raf2=0};
    S.innerHTML=`<div class="shh dth" style="padding-bottom:12px"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">🎮 ${esc(nick)} – ${esc(oppName)}</h2></div>
      <div class="board" style="margin-top:10px"><div class="sc"><div class="nm">${esc(nick)}<br><small style="opacity:.7">${me.o}</small></div><div><span class="pts" id="la">0</span><span class="pts" style="color:#fff;opacity:.5"> – </span><span class="pts" id="lb">0</span></div><div class="nm">${esc(oppName)}<br><small style="opacity:.7">${oppO}</small></div></div><div class="bst" id="lq"></div></div>
      <div class="lcourt" id="lc"><div class="lmsg" id="lm"></div></div><div id="lui"></div><div class="list" style="padding-top:0"><div class="lbl">Le match</div><div id="llog" class="llog"></div></div>`;
    $('shx').onclick=()=>{stop2();closeTeam()};
    const upd=()=>{$('la').textContent=sa;$('lb').textContent=sb;$('lq').textContent=q<=QN?`${q}${q===1?'er':'e'} quart-temps · action ${Math.min(k+1,PER)}/${PER}`:'Fin du match'};
    const say=(t,c)=>{const m=$('lm');if(!m)return;if(window.CSC)CSC.speak(t);m.textContent=t;m.className='lmsg pop '+(c||'');log.unshift(t);$('llog').innerHTML=log.slice(0,12).map(x=>`<div class="mini" style="min-height:0;padding:6px 10px;font-size:13px">${esc(x)}</div>`).join('')};
    const ui=h=>{const u=$('lui');if(u)u.innerHTML=h};
    const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
    const bar=(label,cb)=>{ui(`<div class="ftz" id="lz"><div class="gz" id="lg"></div><div class="cur" id="lcur"></div></div><button class="jgo" id="lgo">${label}</button><p class="jnote" style="padding-bottom:6px">Touche quand le curseur est dans la zone verte (ou la barre d’espace).</p>`);
      const g=$('lg'),c=$('lcur');g.style.left=zs*100+'%';g.style.width=zw*100+'%';pos=Math.random();dir=1;lock=false;last=performance.now();const sp=.75+q*.12;
      const loop=n=>{if($('sheet').hidden||!$('lcur')){stop2();return}const dt=Math.min(.05,(n-last)/1000);last=n;if(!lock){pos+=dir*sp*dt;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}c.style.left=pos*100+'%'}raf2=requestAnimationFrame(loop)};raf2=requestAnimationFrame(loop);
      const hit=()=>{if(lock)return;lock=true;stop2();const ok=pos>=zs&&pos<=zs+zw;g.style.background=ok?'':'#c53030';setTimeout(()=>cb(ok),450)};
      $('lgo').onclick=hit;$('lz').onclick=hit;S.onkeydown=e=>{if(e.key===' '&&$('lgo')){e.preventDefault();hit()}}};
    function next(){upd();if(k>=PER){k=0;q++;if(q>QN)return end();say(CSC.t('q',{q}))}upd();attack()}
    function attack(){phase='att';ui(`<div class="lbl" style="padding:4px 16px 0">🏀 Attaque : qui prend le ballon ?</div><div class="lpl">${F.map(x=>`<button data-sh="${esc(x.id)}"><b>${x.o}</b>${esc(sn(x.n))}<small>${String(x.p).replace('.',',')} pts</small></button>`).join('')}</div>`);
      S.querySelectorAll('[data-sh]').forEach(b=>b.onclick=()=>{shooter=F.find(x=>x.id===b.dataset.sh);chooseShot()})}
    function chooseShot(){ui(`<div class="lbl" style="padding:4px 16px 0">${esc(shooter.n)} a le ballon. Quel tir ?</div><div class="lact"><button data-a="3">🎯<b>Tir à 3 points</b><small>Difficile · 3 pts</small></button><button data-a="2">🏀<b>Mi-distance</b><small>Moyen · 2 pts</small></button><button data-a="L">💨<b>Pénétration</b><small>Facile · 2 pts</small></button><button data-a="P">🤝<b>Passe</b><small>Le prochain tir est plus facile</small></button></div>`);
      S.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{act=b.dataset.a;if(act==='P'){bonus=Math.min(.08,bonus+.05);const o=F.filter(x=>x!==shooter);shooter=o[Math.floor(Math.random()*o.length)];say(CSC.t('pass',{p:sn(shooter.n)}));vib(8);return chooseShot()}
        const base=act==='3'?.13:act==='2'?.18:.24;zw=clamp(base+(shooter.o-75)*.004-(oppO-75)*.003+bonus,.06,.42);zs=rnd(.05,.95-zw);bonus=0;
        $('lc').className='lcourt '+(act==='3'?'s3':act==='2'?'s2':'sl');bar('Tirer !',ok=>{const pts=act==='3'?3:2;if(ok){sa+=pts;qa[q-1]+=pts;box[shooter.id]+=pts;say(CSC.t(act==='3'?'m3':act==='L'?'ml':'m2',{p:sn(shooter.n)}),'ok');vib([15,30,15])}else{say(CSC.t('miss',{p:sn(shooter.n)}),'ko');vib(30)}upd();setTimeout(defend,900)})})}
    function defend(){phase='def';const who=OP[Math.floor(Math.random()*OP.length)];ui(`<div class="lbl" style="padding:4px 16px 0">🛡️ Défense : ${esc(who)} attaque. Que fais-tu ?</div><div class="lact"><button data-d="c">✋<b>Contrer</b><small>Vise juste pour bloquer</small></button><button data-d="i">🧤<b>Interception</b><small>Risqué · contre-attaque +2</small></button><button data-d="z">🧱<b>Zone</b><small>Pas de jeu, défense solide</small></button></div>`);
      const pBase=clamp(.48+(oppO-me.o)*.012,.22,.75),three=Math.random()<.3,pts=three?3:2;
      const theyScore=(p,why)=>{if(Math.random()<p){sb+=pts;qb[q-1]+=pts;say(CSC.t(pts===3?'they3':'they2',{w:why||'',p:who,t:oppName}),'ko')}else say(CSC.t('dmiss',{p:who}),'ok');upd();k++;setTimeout(next,900)};
      S.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=b.dataset.d;$('lc').className='lcourt def';
        if(d==='z'){theyScore(pBase*.92,'');return}
        zw=d==='c'?clamp(.2+(me.o-oppO)*.004,.08,.32):clamp(.1+(me.o-oppO)*.003,.05,.2);zs=rnd(.05,.95-zw);
        bar(d==='c'?'Contrer !':'Intercepter !',ok=>{if(d==='c'){if(ok){say(CSC.t('blk',{p:who}),'ok');vib([20,40,20]);upd();k++;setTimeout(next,900)}else theyScore(Math.min(.9,pBase+.08),CSC.t('bf'))}
          else{if(ok){const s=F[Math.floor(Math.random()*F.length)];sa+=2;qa[q-1]+=2;box[s.id]+=2;say(CSC.t('stl',{p:sn(s.n)}),'ok');vib([20,40,20]);upd();k++;setTimeout(next,900)}else theyScore(.85,CSC.t('sf'))}})})}
    function end(){stop2();upd();if(sa===sb){const s=F[Math.floor(Math.random()*F.length)];sa+=2;box[s.id]+=2;say(CSC.t('ot',{p:sn(s.n)}),'ok');upd()}
      const win=sa>sb,got=done(win),ups=gainXP(win),top=F.slice().sort((a,b)=>box[b.id]-box[a.id])[0];vib(win?[30,60,30,60,60]:[60]);
      ui(`<div class="list"><div class="mini win" style="background:${win?'#1f9d55':'#6b7280'};color:#fff;border:0"><span style="font-size:22px">${win?'🏆':'💪'}</span><b>${win?'Victoire':'Défaite'} ${sa}–${sb}</b></div>
        <div class="mini">⭐ Meilleur marqueur<span class="s">${esc(top.n)} · ${box[top.id]} pts</span></div>${gotRow(got,win)}
        <div class="mini">📈 XP : titulaires +${win?30:20}, banc +10<span class="s">${ups.length?'⬆️ '+ups.map(id=>{const x=P(id);return esc(sn(x.n))+' '+x.o}).join(', '):''}</span></div>
        <div class="mini">Quart-temps<span class="s">${qa.map((v,i)=>v+'‑'+qb[i]).join(' · ')}</span></div><button class="jgo" id="again" style="margin:4px 0">Continuer</button></div>`);$('again').onclick=()=>draw()}
    say(CSC.t('start',{n:nick}));next()}
  function quickSim(oppName,oppO,done){const me=teamOvr(),hx=D.five.filter(id=>id&&hurt(id));if(D.five.filter(Boolean).length<5||hx.length){view='team';draw();const n=document.createElement('p');n.className='jnote';n.style.color='#c53030';n.textContent=hx.length?'🚑 '+hx.map(id=>P(id).n).join(', ')+(hx.length>1?' sont blessés en vrai : remplace-les':' est blessé en vrai : remplace-le')+' avant de jouer.':'Mets 5 titulaires dans ton équipe avant de jouer.';const ct=S.querySelector('.court');if(ct)ct.before(n);return}
    const pA=1/(1+Math.exp(-(me.o-oppO)/4)),win=Math.random()<pA,rnd=(a,b)=>a+Math.random()*(b-a),lose=Math.round(rnd(88,102)),mg=1+Math.round(Math.abs(rnd(-1,1)+rnd(-1,1))*8),sMe=win?lose+mg:lose,sOp=win?lose:lose+mg;
    const split=s=>{const w=[0,0,0,0].map(()=>rnd(.21,.29)),t=w.reduce((x,y)=>x+y),q=w.map(x=>Math.floor(s*x/t));q[3]+=s-q.reduce((x,y)=>x+y);return q},qa=split(sMe),qb=split(sOp);
    const F=D.five.map(P).filter(Boolean).sort((a,b)=>b.o-a.o),star=F[Math.floor(Math.random()*Math.min(3,F.length))],stp=Math.max(10,Math.round(star.p*rnd(.9,1.6)+rnd(0,6)));
    const nick=(window.CSW&&CSW.nick&&CSW.nick())||'Ma Dream Team';
    S.innerHTML=`<div class="shh dth"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">⭐ Match</h2><p>${esc(nick)} (${me.o}) contre ${esc(oppName)} (${oppO}) · match imaginaire</p></div>
      <div class="board"><div class="sc"><div class="nm">${esc(nick)}</div><div><span class="pts" id="pa">0</span><span class="pts" style="color:#fff;opacity:.5"> – </span><span class="pts" id="pb">0</span></div><div class="nm">${esc(oppName)}</div></div><div class="bst" id="jst">Entre-deux…</div></div><div id="dres"></div>`;
    $('shx').onclick=closeTeam;let a=0,b=0;
    [0,1,2,3].forEach(i=>setTimeout(()=>{if(!$('pa'))return;a+=qa[i];b+=qb[i];$('pa').textContent=a;$('pb').textContent=b;$('jst').textContent=['1er quart-temps','Mi-temps','3e quart-temps','Fin du match'][i];try{navigator.vibrate&&navigator.vibrate(6)}catch(e){}
      if(i===3)setTimeout(()=>{if(!$('dres'))return;const got=done(win),ups=gainXP(win);$('dres').innerHTML=`<div class="list"><div class="mini win" style="background:${win?'#1f9d55':'#6b7280'};color:#fff;border:0"><span style="font-size:22px">${win?'🏆':'💪'}</span><b>${win?'Victoire':'Défaite'} ${sMe}–${sOp}</b></div>
        <div class="mini">⭐ ${esc(star.n)}<span class="s">${stp} pts</span></div>${gotRow(got,win)}<div class="mini">📈 XP : titulaires +${win?30:20}, banc +10<span class="s">${ups.length?'⬆️ '+ups.map(id=>{const x=P(id);return esc(x.n.split(' ').slice(-1)[0])+' '+x.o}).join(', '):''}</span></div>
        <p class="note" style="padding:0">Chances de victoire avant le match : ${Math.round(pA*100)} %.</p><button class="jgo" id="again" style="margin:4px 0">Continuer</button></div>`;$('again').onclick=()=>draw()},500)},600+i*900))}
  // En ligne : équipes partagées entre les personnes qui ont accès à l'appli
  let DB=null,UID=null;
  async function online(){shell(`<div class="empty" id="onl">Connexion…</div>`);const box=()=>$('onl');
    try{DB=DB||await Promise.race([claude.use('db'),new Promise(r=>setTimeout(()=>r(null),10000))]);const U=await claude.use('user');UID=UID||(U&&await U.id())}catch(e){DB=null}
    if(!box())return;
    if(!DB||!UID){box().textContent=window.CSBACKEND?'Connexion au serveur impossible pour l’instant. Vérifie ta connexion Internet et réessaie.':'Le mode en ligne n’est pas encore branché sur cette version de l’appli.';return}
    const me=teamOvr(),F=D.five.map(P).filter(Boolean),nick=((window.CSW&&CSW.nick&&CSW.nick())||'Joueur').slice(0,16);
    let snap;try{snap=await DB.collection('teams').limit(50).get()}catch(e){if(box())box().textContent='Impossible de lire les équipes en ligne pour l’instant.';return}
    if(!box())return;
    const rows=snap.docs.map(d=>({id:d.id,...d.data()})),mine=rows.find(r=>r.id===UID),others=rows.filter(r=>r.id!==UID&&Array.isArray(r.five)&&!CFG.ban.includes(r.id));
    const top=[...rows].filter(r=>!CFG.ban.includes(r.id)).sort((a,b)=>(+b.w||0)-(+a.w||0)).slice(0,10);
    S.querySelector('#onl').outerHTML=`<div class="list"><button class="qmbtn" id="qmgo2" type="button"><span class="qi">🌍</span><span class="qx"><b>JOUER UN MATCH</b><small>En ligne contre un ami · contre l’IA si personne n’est là</small></span><span class="qa">›</span></button><button class="jgo" id="pub" style="margin:0" ${F.length<5?'disabled':''}>${mine?'Mettre à jour mon équipe en ligne':'Publier mon équipe en ligne'} (${me.o})</button>
      <p class="note" style="padding:0">Ton pseudo (${esc(nick)}), ta note, tes 5 titulaires et ton bilan en ligne sont visibles par les personnes qui ont accès à l’appli. Choisis ton pseudo dans la Boutique.</p>
      <div class="lbl">Adversaires en ligne · victoire +${CFG.ow} pts, défaite −${CFG.ol} pts</div>${others.length?others.map(r=>`<button class="opp" data-on="${esc(r.id)}"><span><b></b><small></small></span><span class="o">${+r.ovr||0}</span></button>`).join(''):'<div class="empty">Personne d’autre n’a encore publié d’équipe. Partage l’appli avec tes amis pour jouer contre eux !</div>'}
      <div class="lbl">Classement en ligne</div>${top.length?top.map((r,i)=>`<div class="mini" data-top="${esc(r.id)}"><span class="res" style="background:#1d4ed8">${i+1}</span><b></b><span class="s"></span></div>`).join(''):'<div class="empty">Pas encore de classement.</div>'}</div>`;
    S.querySelectorAll('[data-on]').forEach(b=>{const r=others.find(x=>x.id===b.dataset.on);b.querySelector('b').textContent=String(r.nick||'Joueur').slice(0,16);b.querySelector('small').textContent=(r.five||[]).slice(0,3).map(p=>String(p&&p[0])).join(', ')+' · '+(+r.w||0)+'‑'+(+r.l||0);
      b.onclick=()=>play(String(r.nick||'Joueur').slice(0,16),Math.max(40,Math.min(99,+r.ovr||60)),w=>{D.on[w?'w':'l']++;save();pubMe();return w?reward(CFG.ow):-lose(CFG.ol)},(r.five||[]).map(p=>String(p&&p[0])).slice(0,5))});
    S.querySelectorAll('[data-top]').forEach(d=>{const r=rows.find(x=>x.id===d.dataset.top);d.querySelector('b').textContent=String(r.nick||'Joueur').slice(0,16)+(r.id===UID?' (toi)':'');d.querySelector('.s').textContent=(+r.w||0)+' V · '+(+r.ovr||0)});
    $('pub').onclick=async()=>{$('pub').disabled=true;await pubMe();online()};$('qmgo2').onclick=quickMatch}
  async function admin(){if(!ADM){view='team';return draw()}shell(`<div class="empty" id="adm">Chargement…</div>`);
    let db=null;try{db=await Promise.race([claude.use('db'),new Promise(r=>setTimeout(()=>r(null),10000))])}catch(e){}
    const box=$('adm');if(!box)return;
    let rows=[];if(db){try{const s=await db.collection('teams').limit(200).get();rows=s.docs.map(d=>({id:d.id,...d.data()}))}catch(e){}}
    if(!$('adm'))return;
    const byLg={};POOL.forEach(x=>byLg[x.lg]=(byLg[x.lg]||0)+1);
    const games=rows.reduce((s,r)=>s+(+r.w||0)+(+r.l||0),0),avg=rows.length?Math.round(rows.reduce((s,r)=>s+(+r.ovr||0),0)/rows.length):0,best=[...rows].sort((a,b)=>(+b.w||0)-(+a.w||0))[0];
    const num=(k,lab,v)=>`<label class="adr"><span>${lab}</span><input type="number" min="0" max="5000" step="1" data-cfg="${k}" value="${v}"></label>`;
    $('adm').outerHTML=`<div class="list">
      <div class="mini" style="background:#0b1d3a;color:#fff;border:0">🛡️ <span>Espace réservé au propriétaire de l’appli. Les autres ne voient pas cet onglet, et la base de données refuse leurs changements de réglages.</span></div>
      <div id="spot"></div>
      <div class="lbl">📊 Stats</div>
      <div class="kp" style="padding:0"><div><b>${rows.length}</b><span>Équipes en ligne</span></div><div><b>${games}</b><span>Matchs en ligne</span></div><div><b>${avg||'–'}</b><span>Note moyenne</span></div></div>
      <div class="mini">🏆 Meilleur bilan en ligne<span class="s" id="abest">–</span></div>
      <div class="mini">🃏 Joueurs<span class="s">${POOL.length} · NBA ${byLg.nba||0} · EL ${byLg.el||0} · FR ${byLg.be||0} · SBL ${byLg.sb||0} · LNB ${byLg.ch||0}</span></div>
      <div class="mini">📋 Entraîneurs<span class="s">${COACH.length}</span></div>
      <div class="lbl">⚙️ Réglages du jeu (pour tous les joueurs)</div>
      ${num('pk.p','Prix Paquet Joueurs',CFG.pk.p)}${num('pk.fr','Prix Paquet France‑Suisse',CFG.pk.fr)}${num('pk.or','Prix Paquet Or',CFG.pk.or)}${num('pk.c','Prix Paquet Coach',CFG.pk.c)}
      ${num('tw','Victoire entraînement (pts)',CFG.tw)}${num('tl','Défaite entraînement (pts perdus)',CFG.tl)}${num('ow','Victoire en ligne (pts)',CFG.ow)}${num('ol','Défaite en ligne (pts perdus)',CFG.ol)}
      ${num('cap','Matchs récompensés par jour',CFG.cap)}${num('free','Séances gratuites par jour',CFG.free)}${num('dc','Prix d’une séance (pts)',CFG.dc)}
      <button class="jgo" id="asave" style="margin:4px 0" ${db?'':'disabled'}>Enregistrer les réglages</button><p class="note" style="padding:0" id="amsg">${db?'':'Base de données indisponible ici : les réglages ne peuvent pas être enregistrés.'}</p>
      <div id="keys" style="display:grid;gap:8px"></div>
      <div class="lbl">🌍 Équipes en ligne · ${rows.length}</div>
      ${rows.length?rows.map(r=>`<div class="pl" data-ar="${esc(r.id)}" style="flex-wrap:wrap"><span style="flex:1;min-width:150px"><b></b><small></small></span><button class="chip" data-act="reset">Remettre à 0</button><button class="chip" data-act="ban"></button><button class="chip" data-act="del" style="color:#c53030">Supprimer</button></div>`).join(''):'<div class="empty">Aucune équipe publiée pour l’instant.</div>'}
    </div>`;
    spot();if(window.CSK)CSK.editor($('keys'),db?()=>saveCfg(db):null);
    if(best)$('abest').textContent=String(best.nick||'Joueur').slice(0,16)+' · '+(+best.w||0)+' V';
    S.querySelectorAll('[data-ar]').forEach(el=>{const r=rows.find(x=>x.id===el.dataset.ar),bn=CFG.ban.includes(r.id);el.querySelector('b').textContent=String(r.nick||'Joueur').slice(0,16)+(r.id===UID?' (toi)':'')+(bn?' · bloqué':'');el.querySelector('small').textContent='Note '+(+r.ovr||0)+' · '+(+r.w||0)+'‑'+(+r.l||0)+(r.t?' · '+new Date(+r.t).toLocaleDateString('fr-FR'):'');
      el.querySelector('[data-act=ban]').textContent=bn?'Débloquer':'Bloquer';
      el.querySelectorAll('[data-act]').forEach(b=>b.onclick=async()=>{const a=b.dataset.act;
        if(a==='del'&&b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Sûr ? Touche encore';return}
        b.disabled=true;try{if(a==='del')await db.doc('teams/'+r.id).delete();if(a==='reset')await db.doc('teams/'+r.id).update({w:0,l:0});if(a==='ban'){CFG.ban=bn?CFG.ban.filter(x=>x!==r.id):[...CFG.ban,r.id];await saveCfg(db)}}catch(e){b.textContent='Refusé';return}admin()})});
    const sb=$('asave');if(sb)sb.onclick=async()=>{S.querySelectorAll('[data-cfg]').forEach(i=>{const v=Math.max(0,Math.min(5000,Math.round(+i.value||0))),k=i.dataset.cfg;if(k.startsWith('pk.'))CFG.pk[k.slice(3)]=v;else CFG[k]=v});sb.disabled=true;try{await saveCfg(db);$('amsg').textContent='✅ Réglages enregistrés pour tous les joueurs.'}catch(e){$('amsg').textContent='❌ Refusé : seul le propriétaire peut changer les réglages.'}sb.disabled=false}}
  async function spot(){const el=$('spot');if(!el)return;if(window.CSBACKEND){el.remove();return}let m=null;try{m=await Promise.race([claude.use('mcp'),new Promise(r=>setTimeout(()=>r(null),10000))])}catch(e){}
    if(!$('spot'))return;
    el.innerHTML=`<div class="lbl">🎵 Musique · Spotify</div><div class="spc" id="spnow">Connexion à Spotify…</div><div style="display:flex;gap:8px;margin-top:8px"><input id="spq" class="spi" type="search" placeholder="Chercher une chanson" aria-label="Chercher une chanson"><button class="chip" id="spgo">Chercher</button></div><div id="spres" class="plist" style="padding:8px 0 0"></div><p class="note" style="padding:0">Réservé au propriétaire, avec ton compte Spotify. La musique se joue dans l’appli Spotify.</p>`;
    const now=$('spnow');
    const nc='Spotify n’est pas encore connecté. Connecte-le à ton compte Claude (Paramètres → Connecteurs → Spotify), puis rouvre l’appli.';
    if(!m){now.textContent=nc;$('spgo').disabled=true;return}
    const err=e=>{const c=String(e&&(e.code||e.name)||''),t=String(e&&e.message||'');return /not.?connected|auth|denied|consent/i.test(c+' '+t)?nc:'Spotify ne répond pas pour l’instant. Réessaie plus tard.'};
    const items=(x,out=[],d=0)=>{if(!x||d>7||out.length>=12)return out;if(Array.isArray(x)){x.forEach(y=>items(y,out,d+1));return out}if(typeof x==='object'){if(typeof x.name==='string'&&(x.id||x.uri)&&(x.artists||x.album||x.type==='track'))out.push(x);else Object.values(x).forEach(y=>items(y,out,d+1))}return out};
    const parse=p=>{if(typeof p==='string'){try{return JSON.parse(p)}catch(e){return p}}if(p&&Array.isArray(p.content)){const t=p.content.map(c=>c&&c.text||'').join('');try{return JSON.parse(t)}catch(e){return t}}return p};
    const label=t=>{const ar=(Array.isArray(t.artists)?t.artists:[]).map(a=>a&&a.name).filter(Boolean).join(', ');const ex=t.external_urls&&t.external_urls.spotify;return{n:String(t.name),a:ar,u:typeof ex==='string'&&ex.startsWith('https://')?ex:(t.id?'https://open.spotify.com/track/'+encodeURIComponent(t.id):null),id:t.id,uri:t.uri}};
    const call=async(tool,input)=>{const r=await m.callTool('Spotify',tool,input);return parse(r&&('payload' in r)?r.payload:r)};
    const argsFor=async(tool,val,kind)=>{let props={};try{const d=await m.describeTool('Spotify',tool);const s=d&&(d.inputSchema||d.input_schema||d.schema)||{};props=s.properties||{}}catch(e){}const ks=Object.keys(props),o={};
      if(kind==='q'){const k=ks.find(k=>/^(query|q|search|term|text)$/i.test(k))||ks.find(k=>props[k]&&props[k].type==='string')||'query';o[k]=val;const tk=ks.find(k=>/^types?$/i.test(k));if(tk)o[tk]=props[tk]&&props[tk].type==='array'?['track']:'track';const lk=ks.find(k=>/^limit$/i.test(k));if(lk)o[lk]=8}
      else{const k=ks.find(k=>/uris?$/i.test(k))||ks.find(k=>/ids?$/i.test(k))||'ids';const v=/uri/i.test(k)?(val.uri||'spotify:track:'+val.id):val.id;o[k]=props[k]&&props[k].type==='string'?v:[v];const tk=ks.find(k=>/^types?$/i.test(k));if(tk)o[tk]=props[tk]&&props[tk].type==='array'?['track']:'track'}
      return o};
    try{const p=await call('get_currently_playing',{});const t=items(p)[0];if(!$('spnow'))return;if(t){const L=label(t);now.innerHTML='<span style="font-size:24px">🎧</span><span style="flex:1"><small>En ce moment</small><b></b><small></small></span>';const sm=now.querySelectorAll('small');now.querySelector('b').textContent=L.n;sm[1].textContent=L.a;if(L.u){const a=document.createElement('a');a.className='chip';a.textContent='Ouvrir ▶';a.href=L.u;a.target='_blank';a.rel='noopener';now.append(a)}}else now.textContent='🎧 Rien en cours de lecture sur Spotify.'}catch(e){if($('spnow'))now.textContent=err(e)}
    const go=async()=>{const q=$('spq').value.trim().slice(0,80);if(!q)return;const R=$('spres');R.textContent='Recherche…';try{const p=await call('search',await argsFor('search',q,'q'));const L=items(p).map(label);R.innerHTML='';if(!L.length){R.textContent='Aucune chanson trouvée.';return}
      L.forEach(t=>{const row=document.createElement('div');row.className='pl';row.style.flexWrap='wrap';row.innerHTML='<span style="font-size:20px">🎵</span><span style="flex:1;min-width:140px"><b></b><small></small></span>';row.querySelector('b').textContent=t.n;row.querySelector('small').textContent=t.a;
        if(t.u){const a=document.createElement('a');a.className='chip';a.textContent='▶ Écouter';a.href=t.u;a.target='_blank';a.rel='noopener';a.style.display='inline-flex';a.style.alignItems='center';a.style.textDecoration='none';row.append(a)}
        if(t.id||t.uri){const b=document.createElement('button');b.className='chip';b.textContent='＋ Ma bibliothèque';b.onclick=async()=>{b.disabled=true;try{await call('add_to_library',await argsFor('add_to_library',t,'ids'));b.textContent='✓ Ajouté'}catch(e){b.textContent='Refusé';b.disabled=false}};row.append(b)}R.append(row)})}catch(e){R.textContent=err(e)}};
    $('spgo').onclick=go;$('spq').onkeydown=e=>{if(e.key==='Enter')go()}}
  async function saveCfg(db){await db.doc('config/settings').set({pk:CFG.pk,tw:CFG.tw,tl:CFG.tl,ow:CFG.ow,ol:CFG.ol,cap:CFG.cap,free:CFG.free,dc:CFG.dc,ban:CFG.ban,keys:window.CSK?CSK.map():null})}
  async function pubMe(){if(!DB||!UID)return;const me=teamOvr(),F=D.five.map(P).filter(Boolean);if(F.length<5||D.five.some(id=>id&&hurt(id)))return;const c=D.coach&&C(D.coach);
    try{await DB.doc('teams/'+UID).set({nick:((window.CSW&&CSW.nick&&CSW.nick())||'Joueur').slice(0,16),ovr:me.o,five:F.map(x=>[x.n,x.o]),coach:c?[c.n,c.o]:null,w:D.on.w,l:D.on.l,t:Date.now()})}catch(e){}}
  function open(){lastFocus=document.activeElement;view='team';slot=null;last=null;draw();$('sheet').hidden=false;$('shx').focus()}
  window.DT={open};
})();
