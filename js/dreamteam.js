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
      <div class="jg"><button class="jc" id="mPlay" style="background:linear-gradient(135deg,#0b1d3a,#1d4ed8 60%,#f59e0b);color:#fff;border:0"><span class="ic" style="background:rgba(255,255,255,.15)">🎮</span><span><b>Jouer le match</b><small style="color:rgba(255,255,255,.85)">Tu diriges tes joueurs en direct : 5 contre 5 pendant 3 minutes, prolongation en 3 contre 3 si égalité, arbitres très sévères.</small></span></button>
      <button class="jc" id="mSim"><span class="ic" style="background:#fff1e6">⚡</span><span><b>Simulation rapide</b><small>Le match se joue tout seul en quelques secondes.</small></span></button></div>`;
    $('shx').onclick=closeTeam;$('mSim').onclick=()=>quickSim(oppName,oppO,done);$('mPlay').onclick=()=>liveGame(oppName,oppO,done,opp)}
  // MATCH EN DIRECT : on dirige ses joueurs sur un vrai terrain.
  // 5 contre 5 pendant 3 minutes ; en cas d'égalité, prolongation d'1 minute en 3 contre 3 (jusqu'à 3 fois, puis panier en or).
  // Chrono des tirs 24 s, rebonds, interceptions, contres ; arbitres très sévères : faute = 30 s de pénalité, grosse faute = 2 min.
  // Commandes : joystick (doigt), flèches/ZQSD, ou manette (stick gauche). Tir : maintenir puis relâcher dans le vert.
  function liveGame(oppName,oppO,done,opp){
    const me=teamOvr(),ALL=D.five.map(P).filter(Boolean),nick=(window.CSW&&CSW.nick&&CSW.nick())||'Ma Dream Team';
    const DEFN=['Le meneur adverse','L’arrière adverse','L’ailier adverse','L’ailier fort adverse','Le pivot adverse'];
    const OPN=(opp&&opp.length?opp:DEFN).slice(0,5).map(String);while(OPN.length<5)OPN.push(DEFN[OPN.length]);
    const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),pick=a=>a[Math.floor(Math.random()*a.length)],dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
    const sn=s=>String(s).split(' ').slice(-1)[0];
    const mmss=t=>Math.floor(Math.max(0,t)/60)+':'+String(Math.floor(Math.max(0,t))%60).padStart(2,'0');
    const myCol=(getComputedStyle(document.documentElement).getPropertyValue('--or').trim())||'#f26b1d';
    const oppCol=(()=>{const x=POOL.find(y=>y.n===OPN[0]);const c=x&&x.tid.startsWith('nba|')&&TM[x.tid.slice(4)]?TM[x.tid.slice(4)].c:(x?ecol(x.club):'#0f172a');return c&&c.toLowerCase()!==myCol.toLowerCase()?c:'#0f172a'})();
    const SKIN=['#7a4a2a','#a86b45','#5b3a26','#e0b18f','#8d5a3b'];
    // Terrain (unités du dessin) : nous attaquons le panier de droite, l'adversaire celui de gauche
    const W=600,H=340,CX0=30,CX1=570,CY0=28,CY1=312,HOOP={a:{x:545,y:170},b:{x:55,y:170}},R3=136;
    const mk=(team,i,x,n,o,p,rb,as)=>({team,i,x,y:70+i*50,vx:0,vy:0,n,o,p:p||10,rb:rb||4,as:as||2,pen:0,out:false,big:false});
    const A=ALL.map((x,i)=>Object.assign(mk('a',i,200,x.n,x.o,x.p,x.rb,x.as),{id:x.id}));
    // Banc : peut entrer en jeu avec REMPLACER (pas les blessés)
    D.bench.map(P).filter(x=>x&&!hurt(x.id)).forEach((x,k)=>A.push(Object.assign(mk('a',5+k,40,x.n,x.o,x.p,x.rb,x.as),{id:x.id,bench:true,out:true})));
    const B=OPN.map((n,i)=>{const x=POOL.find(y=>y.n===n);return mk('b',i,400,n,x?x.o:oppO,x?x.p:10,x?x.rb:4,x?x.as:2)});
    const ALLP=[...A,...B],box={},reb={};A.forEach(p=>{box[p.id]=0;reb[p.id]=0});
    let sprint=false,stam=1,lastIx=0,lastIy=0,clock=180,ot=0,sc=24,sa=0,sb=0,fa=0,fb=0,over=false,paused=false,raf=0,lastT=0,msgT=0,msg='',msgC='',ctrl=A[0],poss='a',shoot=null,talkOpen=false,stopEnd=null;
    const ball={o:null,x:300,y:170,z:0,st:'held',from:null,to:null,t:0,dur:0,sx:0,sy:0,ex:0,ey:0,make:false,pts:2,shooter:null,blockable:0};
    const K={},joy={x:0,y:0,on:false};
    window.CSLIVE=true;
    S.innerHTML=`<div class="shh dth" style="padding-bottom:10px"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">🎮 ${esc(nick)} – ${esc(oppName)}</h2><p>5 contre 5 · 3 minutes · prolongation en 3 contre 3 · arbitres très sévères</p></div>
      <div class="lv"><canvas id="lvc" width="${W}" height="${H}" aria-label="Terrain du match en direct"></canvas>
        <div class="lvctl"><div class="lvjoy" id="lvj"><i id="lvk"></i></div>
          <div class="lvbtn"><button id="lvb1" type="button">🏀<b>TIRER</b><small>maintenir · relâcher</small></button><button id="lvb2" type="button">🤝<b>PASSE</b><small>au plus libre</small></button><button id="lvb5" type="button" class="sm">⚡<b>SPRINT</b></button><button id="lvb3" type="button" class="sm">🔁<b>CHANGER</b></button><button id="lvb4" type="button" class="sm">💬<b>PARLER</b></button><button id="lvb7" type="button" class="sm">🔄<b>REMPLACER</b></button><button id="lvb6" type="button" class="sm">⛶<b>PLEIN ÉCRAN</b></button></div></div><div id="lvsub"></div>
        <div class="lvmeter" id="lvm" hidden><i id="lvmf"></i><span></span></div>
        <div id="lvtalk"></div>
        <p class="jnote" style="padding:6px 16px"><b>CHANGER</b> = contrôler un autre joueur (en attaque aussi : TIRER ou PASSE pour appeler le ballon). <b>REMPLACER</b> = faire entrer un joueur du banc. Déplace ton joueur (cercle jaune) avec le joystick, les flèches/ZQSD ou la manette. <b>SPRINT</b> (Maj, R2) pour accélérer : attention à l’énergie. Près du panier, TIRER = <b>DUNK</b>. La passe part dans la direction du joystick. <b>Attaque</b> : TIRER (maintiens puis relâche dans le vert) ou PASSE. <b>Défense</b> : TIRER = contrer, PASSE = intercepter, CHANGER = prendre le défenseur le plus proche du ballon. Clavier : espace = tirer/contrer, E = passe/intercepter, R = changer. Manette : A/Croix, X/Carré, B/Rond.</p>
        <div id="lvlog" class="llog" style="padding:0 16px 10px"></div></div>`;
    const cv=$('lvc'),ctx=cv.getContext('2d');const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;ctx.scale(dpr,dpr);
    const logs=[];const say=(t,c)=>{msg=t;msgC=c||'';msgT=1.7;logs.unshift(t);const l=$('lvlog');if(l)l.innerHTML=logs.slice(0,8).map(x=>`<div class="mini" style="min-height:0;padding:5px 10px;font-size:13px">${esc(x)}</div>`).join('');try{if(window.CSC)CSC.speak(t)}catch(e){}};
    const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
    const whistle=()=>{if(window.CSAUDIO&&CSAUDIO.mine())return;try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=2900;g.gain.setValueAtTime(.05,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.45);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.45)}catch(e){}};
    const quit=()=>{over=true;cancelAnimationFrame(raf);window.CSLIVE=false;removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true)};
    $('shx').onclick=()=>{quit();closeTeam()};
    // Vue 3D de biais (caméra dans les tribunes) : projection du terrain en perspective
    const PJ=(x,y,z)=>{const t=(y-CY0)/(CY1-CY0),s=1/(1+(1-t)*.667);return{x:300+(x-300)*s,y:-220+550*s-(z||0)*s,s}};
    const bg=document.createElement('canvas');bg.width=W*dpr;bg.height=H*dpr;{const g=bg.getContext('2d');g.scale(dpr,dpr);
      const poly=(pts,fill,stroke,lw)=>{g.beginPath();pts.forEach((p,i)=>{const q=PJ(p[0],p[1]);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y)});g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}};
      const line=(pts,c,lw)=>{g.beginPath();pts.forEach((p,i)=>{const q=PJ(p[0],p[1]);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y)});g.strokeStyle=c||'#fff';g.lineWidth=lw||2;g.stroke()};
      const arc=(cx,cy,r,a0,a1,n=40)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
      // salle : fond sombre, projecteurs
      const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#0b0d1a');sky.addColorStop(.35,'#1e1b3a');sky.addColorStop(1,'#120f1f');g.fillStyle=sky;g.fillRect(0,0,W,H);
      for(let k=0;k<5;k++){const lx=60+k*120,gr=g.createRadialGradient(lx,0,2,lx,0,90);gr.addColorStop(0,'rgba(255,248,220,.45)');gr.addColorStop(1,'rgba(255,248,220,0)');g.fillStyle=gr;g.fillRect(lx-90,0,180,90)}
      // tribunes derrière la ligne de touche du fond (rangées de spectateurs)
      for(let r=0;r<7;r++){const yy=96-r*12,sc=.55-r*.04;g.fillStyle=r%2?'#2a2440':'#231e38';g.fillRect(0,yy-8,W,12);
        for(let k=0;k<70;k++){const x=(k*9.3+r*4.7)%W;g.fillStyle=['#e5e7eb','#f87171','#60a5fa','#fbbf24','#34d399','#a78bfa','#fb923c','#f472b6'][(k*7+r*3)%8];g.beginPath();g.arc(x,yy-3,3.4*sc+1.2,0,7);g.fill();g.fillStyle='#d6a77a';g.beginPath();g.arc(x,yy-8*sc-3,2.2*sc+1,0,7);g.fill()}}
      // panneau publicitaire et hors-terrain violet
      poly([[CX0-20,CY0-16],[CX1+20,CY0-16],[CX1+20,CY1+14],[CX0-20,CY1+14]],'#5b21b6');
      const a=PJ(CX0-20,CY0-16),b=PJ(CX1+20,CY0-16);g.fillStyle='#111827';g.fillRect(a.x,a.y-12,b.x-a.x,12);g.fillStyle='#facc15';g.font='800 9px Barlow Condensed,system-ui';g.textAlign='center';g.fillText('COURTSIDE · DREAM TEAM · COURTSIDE · DREAM TEAM',300,a.y-3);
      // parquet : lattes dans la longueur
      for(let y=CY0;y<CY1;y+=7){poly([[CX0,y],[CX1,y],[CX1,y+7],[CX0,y+7]],((y-CY0)/7)%2?'#d9a066':'#cf955a')}
      for(let x=CX0;x<CX1;x+=48)for(let y=CY0;y<CY1;y+=14)line([[x+((y/7)%3)*16,y],[x+((y/7)%3)*16,y+7]],'rgba(120,70,30,.18)',.6);
      // reflet des projecteurs sur le parquet
      const sh=g.createLinearGradient(0,PJ(0,CY0).y,0,PJ(0,CY1).y);sh.addColorStop(0,'rgba(255,255,255,.18)');sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(0,0,0,.12)');poly([[CX0,CY0],[CX1,CY0],[CX1,CY1],[CX0,CY1]],sh);
      // lignes
      poly([[CX0,CY0],[CX1,CY0],[CX1,CY1],[CX0,CY1]],null,'#fff',2.4);line([[300,CY0],[300,CY1]]);line(arc(300,170,34,0,Math.PI*2,48));
      g.fillStyle='rgba(255,255,255,.2)';g.font='800 26px Barlow Condensed,system-ui';g.textAlign='center';const mid=PJ(300,170);g.save();g.translate(mid.x,mid.y);g.scale(1,.62);g.fillText('COURTSIDE',0,9);g.restore();
      [[HOOP.b,1],[HOOP.a,-1]].forEach(([h,s])=>{const bx=s>0?CX0:CX1;
        poly([[bx,140],[bx+s*110,140],[bx+s*110,200],[bx,200]],'rgba(124,58,237,.6)','#fff',2);
        line(arc(bx+s*110,170,30,-Math.PI/2,Math.PI/2).map(p=>[bx+s*110+(p[0]-(bx+s*110))*s,p[1]]));
        line([[bx,40],[bx+s*45,40]].concat(arc(h.x,170,R3,s>0?-1.13:Math.PI+1.13,s>0?1.13:Math.PI-1.13)).concat([[bx+s*45,300],[bx,300]]));
        line(arc(h.x,170,18,-Math.PI/2,Math.PI/2).map(p=>[h.x+(p[0]-h.x)*s,p[1]]),'rgba(255,255,255,.7)',1.5)});
      // paniers en hauteur : poteau, planche, cercle, filet
      [[HOOP.b,1],[HOOP.a,-1]].forEach(([h,s])=>{const base=PJ(h.x-s*28,h.y),top=PJ(h.x-s*28,h.y,64),bb=PJ(h.x-s*12,h.y,62),rim=PJ(h.x,h.y,52);
        g.fillStyle='#334155';g.fillRect(base.x-3,top.y,6,base.y-top.y);g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(base.x,base.y,10,3,0,0,7);g.fill();
        g.fillStyle='rgba(241,245,249,.92)';g.strokeStyle='#64748b';g.lineWidth=1.5;g.fillRect(bb.x-2.5,bb.y-16*bb.s,5,30*bb.s);g.strokeRect(bb.x-2.5,bb.y-16*bb.s,5,30*bb.s);
        g.strokeStyle='#f97316';g.lineWidth=2.6;g.beginPath();g.ellipse(rim.x,rim.y,9*rim.s,3.4*rim.s,0,0,7);g.stroke();
        g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(rim.x+k*4*rim.s,rim.y+2);g.lineTo(rim.x+k*2.4*rim.s,rim.y+13*rim.s);g.stroke()}
        g.beginPath();g.moveTo(rim.x-6*rim.s,rim.y+7*rim.s);g.lineTo(rim.x+6*rim.s,rim.y+7*rim.s);g.stroke()})}
    // Positions de jeu (relatives au panier attaqué)
    const SPOT5=[[-240,0],[-170,-95],[-170,95],[-60,-120],[-60,120]],SPOT3=[[-200,0],[-120,-100],[-120,100]];
    const att=t=>t==='a'?HOOP.a:HOOP.b,sgn=t=>t==='a'?1:-1;
    const onc=t=>(t==='a'?A:B).filter(p=>!p.out&&!p.pen);
    const spotOf=p=>{const L=ot?SPOT3:SPOT5,k=onc(p.team).indexOf(p),s=L[(k<0?0:k)%L.length],h=att(p.team);return{x:h.x+s[0]*sgn(p.team)*-1*-1,y:h.y+s[1]}};
    // spotOf : pour l'équipe A (attaque à droite) on place les joueurs à gauche du panier droit
    const spot=p=>{const L=ot?SPOT3:SPOT5,on=onc(p.team),k=Math.max(0,on.indexOf(p)),s=L[k%L.length],h=att(p.team),sg=sgn(p.team);return{x:h.x+s[0]*sg,y:h.y+s[1]}};
    const setPeriod=()=>{// 3 contre 3 en prolongation : on garde les 3 meilleurs joueurs présents sur le terrain
      ALLP.forEach(p=>p.out=!!p.bench);if(ot){['a','b'].forEach(t=>{const L=(t==='a'?A:B).filter(p=>!p.bench).sort((x,y)=>y.o-x.o);L.forEach((p,i)=>{if(i>=3)p.out=true})})}};
    const resetPos=startTeam=>{ALLP.forEach(p=>{const s=spot(p);p.x=s.x+(p.team===startTeam?-sgn(p.team)*160:-sgn(p.team)*60);p.y=s.y;p.vx=p.vy=0;if(p.team!==startTeam){p.x=300+sgn(startTeam)*-20+rnd(-20,20);}});
      const h=onc(startTeam)[0];giveBall(h);poss=startTeam;sc=24;if(startTeam==='a')ctrl=h;else ctrl=nearest(onc('a'),h)};
    const nearest=(L,q)=>L.slice().sort((a,b)=>dist(a,q)-dist(b,q))[0];
    const giveBall=p=>{ball.o=p;ball.st='held';ball.z=0;if(p){ball.x=p.x;ball.y=p.y;poss=p.team;if(p.team==='a')ctrl=p;else{const n=nearest(onc('a'),p);if(n)ctrl=n}}};
    const turnover=(t,txt)=>{// ballon à l'équipe t, remis en jeu depuis sa ligne de fond
      if(txt)say(txt,t==='a'?'ok':'ko');const L=onc(t);const h=L[0];if(!h)return;const back=att(t==='a'?'b':'a');h.x=back.x+sgn(t)*25;h.y=170+rnd(-30,30);giveBall(h);sc=24;if(t==='b'&&ctrl.team==='a'){}else if(t==='b')ctrl=nearest(onc('a'),h)};
    // Faute : pénalité 30 s (grosse faute : 2 min) ; si l'équipe est déjà réduite, lancer franc direct
    const foul=(p,why)=>{if(p.team==='a'&&refGrace>0&&!/technique/.test(why)){refGrace=0;say('🤝 L’arbitre te laisse une chance cette fois-ci !','ok');return}whistle();vib([40,30,40]);const big=Math.random()<.25;const team=p.team,other=team==='a'?'b':'a';
      if(onc(team).length<=(ot?2:3)){if(other==='a')sa++;else sb++;say(`🟥 Encore une faute de ${team==='a'?nick:oppName} : lancer franc direct, +1 pour ${other==='a'?nick:oppName} !`,other==='a'?'ok':'ko');turnover(other);return}
      p.pen=big?120:30;p.big=big;if(team==='a')fa++;else fb++;
      say(`${big?'🟥 GROSSE FAUTE':'🟨 FAUTE'} ${why} ${sn(p.n)} sort ${big?'2 minutes':'30 secondes'} !`,team==='a'?'ko':'ok');
      if(Math.random()<.7){if(other==='a')sa++;else sb++;say(`🎯 Lancer franc réussi : +1 pour ${other==='a'?nick:oppName}.`,other==='a'?'ok':'ko')}
      if(ctrl===p)ctrl=onc('a')[0]||ctrl;turnover(other)};
    // Tir : probabilité selon la distance, la note et les vrais points du joueur, le défenseur le plus proche et la qualité du tir
    const shotProb=(p,q)=>{const h=att(p.team),d=Math.hypot(p.x-h.x,p.y-h.y),three=d>R3,def=nearest(onc(p.team==='a'?'b':'a'),p),dd=def?dist(def,p):99;
      let pr=d<45?.62:d<95?.48:three?.36:.42;pr+=(p.o-75)*.006+((p.p||10)-12)*.005-(p.team==='a'?(oppO-75)*.003:(me.o-75)*.003);if(p.team==='a'&&boost>0)pr+=.06;if(p.team==='b'&&defBoost>0)pr-=.07;if(dd<22)pr-=.2;else if(dd<45)pr-=.09;if(d>R3+90)pr-=.2;pr+=q||0;return{pr:clamp(pr,.03,.92),three}};
    const release=(p,q)=>{if(ball.o!==p)return;const h=att(p.team);
      if(Math.hypot(p.x-h.x,p.y-h.y)<40){ball.o=null;ball.st='shot';ball.sx=p.x;ball.sy=p.y;ball.ex=h.x;ball.ey=h.y;ball.t=0;ball.dur=.28;ball.make=Math.random()<clamp(.8+(p.o-75)*.008-(nearest(onc(p.team==='a'?'b':'a'),p)&&dist(nearest(onc(p.team==='a'?'b':'a'),p),p)<16?.2:0),.4,.95);ball.pts=2;ball.shooter=p;ball.blockable=.15;ball.dunk=true;return}
      ball.dunk=false;const {pr,three}=shotProb(p,q);ball.o=null;ball.st='shot';ball.sx=p.x;ball.sy=p.y;ball.ex=h.x;ball.ey=h.y;ball.t=0;ball.dur=.55+Math.hypot(p.x-h.x,p.y-h.y)/700;ball.make=Math.random()<pr;ball.pts=three?3:2;ball.shooter=p;ball.blockable=.3;
      if(p.team==='a'&&q<=-.2)say(`😬 Tir mal déclenché de ${sn(p.n)}…`)};
    const pass=(p,to)=>{if(!to||ball.o!==p)return;ball.o=null;ball.st='pass';ball.sx=p.x;ball.sy=p.y;ball.to=to;ball.t=0;ball.dur=Math.max(.18,dist(p,to)/520);ball.from=p};
    const openMate=p=>{const L=onc(p.team).filter(x=>x!==p);if(!L.length)return null;const D2=onc(p.team==='a'?'b':'a');return L.map(x=>({x,s:Math.min(...D2.map(d=>dist(d,x)),200)-dist(x,att(p.team))*.25})).sort((a,b)=>b.s-a.s)[0].x};
    // ----- Commandes -----
    const meter={on:false,v:0,dir:1};
    const callBall=()=>{if(ball.o&&ball.o.team==='a'&&ball.o!==ctrl&&ball.st==='held'){say(`📣 ${sn(ctrl.n)} appelle le ballon !`);pass(ball.o,ctrl);return true}return false};
    const shootDown=()=>{if(over||paused)return;if(ball.o===ctrl&&poss==='a'){meter.on=true;meter.v=0;meter.dir=1;$('lvm').hidden=false}else if(poss==='a'){callBall()}else defendBlock()};
    const shootUp=()=>{if(!meter.on)return;meter.on=false;$('lvm').hidden=true;const v=meter.v,q=v>=.78&&v<=.92?.12:v>=.6&&v<=1?0:-.25;if(q>0)say(`✨ Tir parfait de ${sn(ctrl.n)} !`,'ok');release(ctrl,q)};
    const dirMate=p=>{const m=Math.hypot(lastIx,lastIy);if(m<.3)return openMate(p);const L=onc('a').filter(x=>x!==p);let best=null,bs=-9;L.forEach(x=>{const dx=x.x-p.x,dy=x.y-p.y,d=Math.hypot(dx,dy)||1,c=(dx*lastIx+dy*lastIy)/(d*m)-d/900;if(c>bs){bs=c;best=x}});return best||openMate(p)};
    const passBtn=()=>{if(over||paused)return;if(ball.o===ctrl&&poss==='a'){pass(ctrl,dirMate(ctrl))}else if(poss==='a'){callBall()}else defendSteal()};
    const switchBtn=()=>{const L=onc('a');if(!L.length)return;
      if(poss==='b'){const n=nearest(L,ball.o||ball);ctrl=n!==ctrl?n:L[(L.indexOf(ctrl)+1)%L.length]}
      else ctrl=L[(L.indexOf(ctrl)+1)%L.length];
      say(`🎮 Tu contrôles ${sn(ctrl.n)}${poss==='a'&&ball.o!==ctrl?' (TIRER ou PASSE = appeler le ballon)':''}`)};
    const defendBlock=()=>{if(ball.st==='shot'&&ball.shooter&&ball.shooter.team==='b'&&ball.blockable>0&&dist(ctrl,ball.shooter)<34){if(Math.random()<.4+(ctrl.o-75)*.01){ball.st='loose';ball.t=0;ball.dur=.5;ball.sx=ball.x;ball.sy=ball.y;ball.ex=ball.x-sgn('b')*rnd(40,80);ball.ey=ball.y+rnd(-50,50);say(`✋ CONTRE de ${sn(ctrl.n)} !`,'ok');vib([20,40,20])}else if(Math.random()<.3)foul(ctrl,'sur le contre :')}
      else if(ball.o&&ball.o.team==='b'&&dist(ctrl,ball.o)<26&&Math.random()<.35)foul(ctrl,'(contact) :')};
    const defendSteal=()=>{const h=ball.o;if(!h||h.team!=='b')return;if(dist(ctrl,h)>30){say('Trop loin pour intercepter : rapproche-toi !');return}
      const r=Math.random();if(r<.28+(ctrl.o-h.o)*.01){giveBall(ctrl);say(`🧤 Interception de ${sn(ctrl.n)} !`,'ok');vib([20,40,20])}else if(r<.62)foul(ctrl,'en voulant intercepter :');else say(`${sn(h.n)} protège bien son ballon.`)};
    const kd=e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright','z','q','s','d','w','a',' ','e','r'].includes(k)){e.preventDefault();e.stopPropagation()}
      if(k==='shift')sprint=true;if(k===' '&&!K[' ']){shootDown()}if(k==='e'&&!K.e)passBtn();if(k==='r'&&!K.r)switchBtn();K[k]=true};
    const ku=e=>{const k=e.key.toLowerCase();K[k]=false;if(k==='shift')sprint=false;if(k===' ')shootUp()};
    addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
    const b1=$('lvb1');b1.onpointerdown=e=>{e.preventDefault();shootDown()};b1.onpointerup=b1.onpointerleave=e=>{shootUp()};
    $('lvb2').onclick=passBtn;$('lvb3').onclick=switchBtn;
    // Remplacements : le jeu se met en pause pendant que tu choisis
    let subOut=null;
    const drawSub=()=>{const el=$('lvsub');if(!el)return;if(!paused||!el.dataset.on){el.innerHTML='';return}
      const court=A.filter(p=>!p.bench&&!p.out),bench=A.filter(p=>p.bench);
      el.innerHTML=`<div class="lvtk"><b>🔄 Remplacement · jeu en pause</b>${!bench.length?'<p class="note" style="padding:0">Ton banc est vide : mets des joueurs sur le banc de ta Dream Team pour pouvoir faire des changements.</p>':`<small style="color:var(--mut)">${subOut?'Qui entre à la place de '+esc(sn(subOut.n))+' ?':'1. Qui sort ?'}</small>
        <div class="lvsubl">${(subOut?bench:court).map(p=>`<button data-sb="${A.indexOf(p)}" ${!subOut&&p.pen?'disabled':''}><b>${p.o}</b>${esc(sn(p.n))}<small>${p.pen?'⏱ pénalité':String(p.p).replace('.',',')+' pts'}</small></button>`).join('')}</div>`}
        <button class="jgo" id="lvsubx" style="margin:4px 0 0">▶ Reprendre le match</button></div>`;
      el.querySelectorAll('[data-sb]').forEach(b=>b.onclick=()=>{const p=A[+b.dataset.sb];if(!subOut){subOut=p;return drawSub()}
        const o=subOut,inn=p;inn.bench=false;inn.out=false;inn.x=o.x;inn.y=o.y;inn.vx=inn.vy=0;inn.i=o.i;o.bench=true;o.out=true;o.i=5;
        if(!(inn.id in box)){box[inn.id]=0;reb[inn.id]=0}
        if(ball.o===o)giveBall(inn);if(ctrl===o)ctrl=inn;say(`🔄 Changement : ${sn(inn.n)} entre, ${sn(o.n)} sort.`,'ok');subOut=null;drawSub()});
      $('lvsubx').onclick=()=>{el.dataset.on='';subOut=null;paused=false;drawSub()}};
    $('lvb7').onclick=()=>{if(over)return;const el=$('lvsub');if(paused&&el.dataset.on){el.dataset.on='';paused=false;subOut=null;drawSub();return}paused=true;el.dataset.on='1';subOut=null;drawSub();setTimeout(()=>el.scrollIntoView({block:'nearest',behavior:'smooth'}),50)};
    const b5=$('lvb5');b5.onpointerdown=e=>{e.preventDefault();sprint=true};b5.onpointerup=b5.onpointerleave=b5.onpointercancel=()=>{sprint=false};
    $('lvb6').onclick=async()=>{const lv=S.querySelector('.lv');try{if(document.fullscreenElement){await document.exitFullscreen()}else{await lv.requestFullscreen();try{await screen.orientation.lock('landscape')}catch(e){}}}catch(e){lv.classList.toggle('fs')}};
    document.addEventListener('fullscreenchange',()=>{const lv=S.querySelector('.lv');if(lv)lv.classList.toggle('fs',!!document.fullscreenElement)});$('lvb4').onclick=()=>{talkOpen=!talkOpen;talkCat=null;drawTalk();if(talkOpen)setTimeout(()=>{const t=$('lvtalk');if(t)t.scrollIntoView({block:'nearest',behavior:'smooth'})},50)};
    const jz=$('lvj'),jk=$('lvk');const jmove=e=>{const r=jz.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),m=Math.hypot(dx,dy),R=r.width/2;const f=Math.min(1,m/R);joy.x=m?dx/m*f:0;joy.y=m?dy/m*f:0;jk.style.transform=`translate(${joy.x*R*.6}px,${joy.y*R*.6}px)`};
    jz.onpointerdown=e=>{joy.on=true;jz.setPointerCapture(e.pointerId);jmove(e)};jz.onpointermove=e=>{if(joy.on)jmove(e)};jz.onpointerup=jz.onpointercancel=()=>{joy.on=false;joy.x=joy.y=0;jk.style.transform=''};
    let gpPrev={};
    // Parler aux joueurs (arbitres très sévères : chambrer ou râler peut coûter une faute technique)
    // Parler : tu choisis exactement ce que dit ton joueur. Chaque phrase a son risque (arbitres très sévères).
    const TALK={
      ref:{t:'🙄 À l’arbitre',L:[
        ['Respect, monsieur l’arbitre 👍',0,'grace'],
        ['Vous pouvez revoir l’action, s’il vous plaît ?',.25],
        ['Il me tient le maillot depuis le début !',.35,'opp'],
        ['Monsieur l’arbitre, il y avait faute !',.45],
        ['C’est pas possible, ça !',.6],
        ['Ouvrez les yeux, arbitre !',.85]]},
      ch:{t:'😏 À l’adversaire',L:[
        ['Bien joué, mais le prochain est pour moi.',0,'small'],
        ['Tu ne m’arrêteras pas ce soir !',.3,'boost'],
        ['Regarde bien, je vais marquer.',.35,'boost'],
        ['C’est tout ce que tu as ?',.45,'boost'],
        ['Va falloir courir plus vite !',.5,'boost']]},
      go:{t:'📣 À ton équipe',L:[
        ['Allez, on lâche rien !',0,'boost'],
        ['On défend ensemble !',0,'def'],
        ['Donnez-moi le ballon !',0,'call'],
        ['Celui-là, on le met !',0,'boost']]}};
    let talkCat=null,refGrace=0,defBoost=0;
    function drawTalk(){const t=$('lvtalk');if(!t)return;if(!talkOpen){t.innerHTML='';talkCat=null;return}
      if(!talkCat){t.innerHTML=`<div class="lvtk"><b>💬 À qui tu parles ?</b><div class="lact" style="padding:6px 0 0">${Object.entries(TALK).map(([k,v])=>`<button data-tc="${k}">${v.t.split(' ')[0]}<b>${v.t.slice(v.t.indexOf(' ')+1)}</b></button>`).join('')}</div></div>`;
        t.querySelectorAll('[data-tc]').forEach(b=>b.onclick=()=>{talkCat=b.dataset.tc;drawTalk()});return}
      const C2=TALK[talkCat];
      t.innerHTML=`<div class="lvtk"><b>${C2.t} : choisis ta phrase</b>${C2.L.map((x,i)=>`<button class="lvph" data-ph="${i}"><span>« ${esc(x[0])} »</span><small class="${x[1]>=.6?'hi':x[1]>=.3?'mid':'lo'}">${x[1]?'Risque de faute technique : '+Math.round(x[1]*100)+' %':'Sans risque'}</small></button>`).join('')}<button class="chip" id="lvtkb" style="justify-self:start">‹ Retour</button></div>`;
      $('lvtkb').onclick=()=>{talkCat=null;drawTalk()};
      t.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>{const x=C2.L[+b.dataset.ph],cat=talkCat,sp=ball.o&&ball.o.team==='a'?ball.o:ctrl;talkOpen=false;drawTalk();if(!sp)return;
        say(`💬 ${sn(sp.n)} : « ${x[0]} »`);
        setTimeout(()=>{if(over)return;
          if(Math.random()<x[1]){foul(sp,cat==='ref'?'technique pour contestation :':'technique pour provocation :');return}
          const fx=x[2];
          if(fx==='grace'){refGrace=1;say('🤝 L’arbitre apprécie : il te laissera une chance à la prochaine faute.','ok')}
          else if(fx==='opp'){if(Math.random()<.35){const d=nearest(onc('b'),sp);if(d){say('👀 L’arbitre a vu : il surveille l’adversaire…');setTimeout(()=>{if(!over&&!d.pen)foul(d,'pour avoir tenu le maillot :')},900)}}else say('🤷 L’arbitre n’a rien vu.')}
          else if(fx==='boost'){boost=6;say(cat==='ch'?'😬 L’adversaire est déstabilisé !':'🔥 Ton équipe est motivée !','ok')}
          else if(fx==='def'){defBoost=8;say('🧱 Ton équipe serre la défense !','ok')}
          else if(fx==='call'){const L=onc('a').filter(p=>p!==sp&&ball.o===p);if(L.length&&ball.o&&ball.o.team==='a'){pass(ball.o,sp);say(`🤝 Passe pour ${sn(sp.n)} !`)}else say('👍 Ton équipe a compris.')}
          else if(fx==='small'){boost=3;say('😄 Joli fair-play !','ok')}
          else if(cat==='ref')say('🙄 L’arbitre fait semblant de ne pas entendre…')},700)})}
    let boost=0,shake=0;
    // ----- IA et physique -----
    const SPD=95;
    const moveTo=(p,tx,ty,sp,dt)=>{const dx=tx-p.x,dy=ty-p.y,m=Math.hypot(dx,dy);if(m<3){p.vx*=.6;p.vy*=.6}else{const v=Math.min(sp,m*4);p.vx+=(dx/m*v-p.vx)*Math.min(1,dt*8);p.vy+=(dy/m*v-p.vy)*Math.min(1,dt*8)}};
    let aiDecide=0;
    function update(dt){
      // pénalités
      ALLP.forEach(p=>{if(p.pen>0){p.pen-=dt;if(p.pen<=0){p.pen=0;say(`🔁 ${sn(p.n)} revient sur le terrain.`);const s=spot(p);p.x=s.x;p.y=CY1-5}}});
      if(ctrl.pen||ctrl.out)ctrl=onc('a')[0]||ctrl;
      clock-=dt;sc-=ball.st==='held'||ball.st==='pass'?dt:0;if(boost>0)boost-=dt;if(defBoost>0)defBoost-=dt;
      if(sc<=0&&ball.o){whistle();turnover(poss==='a'?'b':'a','⏱️ Violation des 24 secondes !');}
      {const L1=poss==='a'?(ball.o===ctrl?'TIRER':'APPELER'):'CONTRER',L2=poss==='a'?(ball.o===ctrl?'PASSE':'APPELER'):'INTERCEPTER',b1=$('lvb1'),b2=$('lvb2');
        const IC={TIRER:['🏀','maintenir · relâcher'],APPELER:['📣','demander le ballon'],CONTRER:['✋','saute quand il tire'],PASSE:['🤝','direction du joystick'],INTERCEPTER:['🧤','près du porteur']};
        if(b1&&b1.dataset.l!==L1){b1.dataset.l=L1;b1.innerHTML=`${IC[L1][0]}<b>${L1}</b><small>${IC[L1][1]}</small>`;b1.classList.toggle('def',L1==='CONTRER')}
        if(b2&&b2.dataset.l!==L2){b2.dataset.l=L2;b2.innerHTML=`${IC[L2][0]}<b>${L2}</b><small>${IC[L2][1]}</small>`;b2.classList.toggle('def',L2==='INTERCEPTER')}}
      if(meter.on){meter.v+=meter.dir*dt*1.25;if(meter.v>1){meter.v=1;meter.dir=-1}if(meter.v<0){meter.v=0;meter.dir=1}$('lvmf').style.width=meter.v*100+'%'}
      // manette
      let gx=0,gy=0;try{const pads=[...(navigator.getGamepads?navigator.getGamepads():[])].filter(Boolean);pads.forEach(p=>{const ax=p.axes||[];if(Math.abs(ax[0])>.2)gx=ax[0];if(Math.abs(ax[1])>.2)gy=ax[1];const bt=p.buttons||[];
        if(bt[12]&&bt[12].pressed)gy=-1;if(bt[13]&&bt[13].pressed)gy=1;if(bt[14]&&bt[14].pressed)gx=-1;if(bt[15]&&bt[15].pressed)gx=1;
        const sb2=!!((bt[7]&&(bt[7].pressed||bt[7].value>.3))||(bt[5]&&bt[5].pressed));if(sb2||gpPrev.spr){sprint=sb2;gpPrev.spr=sb2}
        [0,2,1].forEach(i=>{const d=!!(bt[i]&&bt[i].pressed),k=p.index+':'+i;if(d&&!gpPrev[k]){if(i===0)shootDown();if(i===2)passBtn();if(i===1)switchBtn()}if(!d&&gpPrev[k]&&i===0)shootUp();gpPrev[k]=d})})}catch(e){}
      const kx=(K.arrowright||K.d?1:0)-(K.arrowleft||K.q||K.a?1:0),ky=(K.arrowdown||K.s?1:0)-(K.arrowup||K.z||K.w?1:0);
      let ix=joy.x+kx+gx,iy=joy.y+ky+gy;const im=Math.hypot(ix,iy);if(im>1){ix/=im;iy/=im}if(im>.2){lastIx=ix;lastIy=iy}
      const spr=sprint&&stam>.05&&im>.2;stam=clamp(stam+(spr?-.32:.16)*dt,0,1);
      const sp=SPD*(0.85+(ctrl.o-70)*.008)*(spr?1.4:1);ctrl.vx+=(ix*sp-ctrl.vx)*Math.min(1,dt*10);ctrl.vy+=(iy*sp-ctrl.vy)*Math.min(1,dt*10);
      const hd=ball.o;aiDecide-=dt;
      ALLP.forEach(p=>{if(p===ctrl||p.out||p.pen)return;const team=p.team,attacking=poss===team,psp=SPD*(.78+(p.o-70)*.007);
        if(attacking){if(hd===p){// porteur IA : avance vers le panier, passe ou tire
            const h=att(team),d=Math.hypot(p.x-h.x,p.y-h.y),def=nearest(onc(team==='a'?'b':'a'),p),open=!def||dist(def,p)>40;
            moveTo(p,h.x-sgn(team)*(d>R3+20?R3-10:40),h.y+(p.y<170?-30:30)*(d>120?1:.2),psp*.9,dt);
            if(aiDecide<=0||d<38){aiDecide=rnd(.45,.9);if(d<38||(open&&d<R3+15&&Math.random()<.55)||(d<55&&Math.random()<.7)||sc<4)release(p,team==='a'?.02*(boost>0):0);else if(Math.random()<.45+p.as*.02)pass(p,openMate(p))}}
          else{const s=spot(p);moveTo(p,s.x+Math.sin(clock*1.3+p.i)*12,s.y+Math.cos(clock*1.1+p.i)*10,psp*.8,dt)}}
        else{// défense individuelle : entre son attaquant et le panier
          const L=onc(team),O=onc(team==='a'?'b':'a'),k=L.indexOf(p),m=O[k%Math.max(1,O.length)]||hd;if(!m)return;const h=att(team==='a'?'b':'a');
          const f=hd===m?.3:.4;moveTo(p,m.x+(h.x-m.x)*f*.35,m.y+(h.y-m.y)*f*.35,psp,dt);
          // l'IA adverse tente des interceptions (et commet des fautes : arbitres très sévères)
          if(team==='b'&&hd===m&&dist(p,m)<24&&Math.random()<dt*.35){if(Math.random()<.3+(p.o-m.o)*.01){giveBall(p);say(`🧤 Interception de ${sn(p.n)}…`,'ko')}else if(Math.random()<.45)foul(p,'(contact) :')}}});
      ALLP.forEach(p=>{if(p.out||p.pen)return;p.x=clamp(p.x+p.vx*dt,CX0+8,CX1-8);p.y=clamp(p.y+p.vy*dt,CY0+8,CY1-8)});
      for(let i=0;i<ALLP.length;i++)for(let j=i+1;j<ALLP.length;j++){const a=ALLP[i],b=ALLP[j];if(a.out||b.out||a.pen||b.pen)continue;const d=dist(a,b);if(d>0&&d<18){const k=(18-d)/2/d;a.x-=(b.x-a.x)*k;a.y-=(b.y-a.y)*k;b.x+=(b.x-a.x)*k;b.y+=(b.y-a.y)*k}}
      // ballon
      if(ball.st==='held'&&ball.o){ball.x=ball.o.x+sgn(ball.o.team)*7;ball.y=ball.o.y+4;ball.z=4+Math.abs(Math.sin(performance.now()/120))*6}
      else if(ball.st==='pass'){ball.t+=dt;const k=Math.min(1,ball.t/ball.dur),to=ball.to;ball.x=ball.sx+(to.x-ball.sx)*k;ball.y=ball.sy+(to.y-ball.sy)*k;ball.z=8;
        const thief=onc(ball.from.team==='a'?'b':'a').find(d=>Math.hypot(d.x-ball.x,d.y-ball.y)<12);if(thief&&Math.random()<.08){giveBall(thief);say(`🧤 Passe interceptée par ${sn(thief.n)} !`,thief.team==='a'?'ok':'ko');return}
        if(k>=1){if(to.out||to.pen){turnover(ball.from.team==='a'?'b':'a','Passe perdue !')}else giveBall(to)}}
      else if(ball.st==='shot'){ball.t+=dt;ball.blockable-=dt;const k=Math.min(1,ball.t/ball.dur);ball.x=ball.sx+(ball.ex-ball.sx)*k;ball.y=ball.sy+(ball.ey-ball.sy)*k;ball.z=ball.dunk?k*22:Math.sin(k*Math.PI)*(40+ball.dur*30)+k*12;
        // contre de l'IA adverse
        if(ball.shooter.team==='a'&&ball.blockable>0&&ball.t<.12){const d=nearest(onc('b'),ball.shooter);if(d&&dist(d,ball.shooter)<20&&Math.random()<.12){ball.st='loose';ball.t=0;ball.dur=.5;ball.sx=ball.x;ball.sy=ball.y;ball.ex=ball.x-rnd(40,80);ball.ey=ball.y+rnd(-50,50);say(`✋ Contré par ${sn(d.n)} !`,'ko');return}}
        if(k>=1){const s=ball.shooter,t=s.team;if(ball.make){if(t==='a'){sa+=ball.pts;box[s.id]=(box[s.id]||0)+ball.pts;say(`${ball.dunk?'💥 DUNK':ball.pts===3?'🎯 TROIS POINTS':'🏀 Panier'} de ${sn(s.n)} ! +${ball.pts}`,'ok');vib(ball.dunk?[30,40,60]:[15,30,15]);try{window.CSSFX&&CSSFX.crowd(ball.pts===3||ball.dunk?.22:.13)}catch(e){};shake=ball.dunk?.35:0}else{sb+=ball.pts;say(`${ball.dunk?'💥 Dunk':''}${ball.dunk?' de ':''}${ball.dunk?sn(s.n):sn(s.n)+' marque'} ${ball.dunk?'':ball.pts===3?'à 3 points ':'2 points '}pour ${oppName}.`,'ko')}
            try{window.CSSFX&&CSSFX.swish()}catch(e){}turnover(t==='a'?'b':'a')}
          else{try{window.CSSFX&&CSSFX.clank()}catch(e){}ball.st='loose';ball.t=0;ball.dur=.55;ball.sx=ball.x;ball.sy=ball.y;ball.ex=ball.x-sgn(t)*rnd(20,70);ball.ey=ball.y+rnd(-60,60)}}}
      else if(ball.st==='loose'){ball.t+=dt;const k=Math.min(1,ball.t/ball.dur);ball.x=ball.sx+(ball.ex-ball.sx)*k;ball.y=ball.sy+(ball.ey-ball.sy)*k;ball.z=Math.sin(k*Math.PI)*22;
        // tout le monde va au rebond ; le plus proche (et le meilleur rebondeur) le prend
        ALLP.forEach(p=>{if(p.out||p.pen||p===ctrl&&(joy.on||Math.hypot(ix,iy)>.1))return;moveTo(p,ball.ex,ball.ey,SPD,dt)});
        if(k>=1){const c=ALLP.filter(p=>!p.out&&!p.pen).map(p=>({p,s:dist(p,ball)-p.rb*2.2+rnd(0,8)})).sort((a,b)=>a.s-b.s)[0];if(c&&c.s<45){const r=c.p;if(r.team==='a'&&r.id)reb[r.id]=(reb[r.id]||0)+1;say(`${r.team==='a'?'💪':'😤'} Rebond de ${sn(r.n)} !`,r.team==='a'?'ok':'ko');giveBall(r);sc=24}else{ball.sx=ball.x;ball.sy=ball.y;ball.ex=ball.x+rnd(-20,20);ball.ey=ball.y+rnd(-20,20);ball.t=0;ball.dur=.3}}}
      if(poss==='b'&&ball.o&&ctrl.team==='a'&&dist(ctrl,ball.o)>160&&!(joy.on||Math.hypot(ix,iy)>.1)){moveTo(ctrl,ball.o.x,ball.o.y,SPD,dt)}
      if(msgT>0)msgT-=dt;
      if(clock<=0)return periodEnd()}
    function periodEnd(){whistle();try{if(!(window.CSAUDIO&&CSAUDIO.mine())){const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.type='sawtooth';o.frequency.value=180;g.gain.setValueAtTime(.08,a.currentTime);g.gain.linearRampToValueAtTime(0,a.currentTime+1.1);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+1.1)}}catch(e){}clock=0;
      if(sa===sb){ot++;if(ot>3){const p=clamp(.5+(me.o-oppO)*.02,.25,.75);if(Math.random()<p){sa+=2;say('🏅 PANIER EN OR pour ton équipe !','ok')}else{sb+=2;say(`🏅 Panier en or pour ${oppName}…`,'ko')}return end()}
        paused=true;say(`⏱️ ${sa}–${sb} ! PROLONGATION d’1 minute en 3 CONTRE 3 !`);setTimeout(()=>{if(over)return;clock=60;setPeriod();resetPos(Math.random()<.5?'a':'b');paused=false},1800);return}
      end()}
    function end(){if(over)return;quit();const win=sa>sb,got=done(win),ups=gainXP(win),FA=A.filter(p=>p.id),top=FA.slice().sort((a,b)=>(box[b.id]||0)-(box[a.id]||0))[0],tr=FA.slice().sort((a,b)=>(reb[b.id]||0)-(reb[a.id]||0))[0];vib(win?[30,60,30,60,60]:[60]);
      setTimeout(()=>{const lv=S.querySelector('.lv');if(!lv)return;lv.insertAdjacentHTML('afterbegin',`<div class="list"><div class="mini win" style="background:${win?'#1f9d55':'#6b7280'};color:#fff;border:0"><span style="font-size:22px">${win?'🏆':'💪'}</span><b>${win?'Victoire':'Défaite'} ${sa}–${sb}${ot?` après ${ot>1?ot+' prolongations':'prolongation'} (3 contre 3)`:''}</b></div>
        <div class="mini">⭐ Meilleur marqueur<span class="s">${esc(top.n)} · ${box[top.id]||0} pts</span></div><div class="mini">💪 Meilleur rebondeur<span class="s">${esc(tr.n)} · ${reb[tr.id]||0} reb</span></div>${gotRow(got,win)}
        <div class="mini">🟨 Fautes<span class="s">${esc(nick)} ${fa} · ${esc(oppName)} ${fb}</span></div>
        <div class="mini">📈 XP : titulaires +${win?30:20}, banc +10<span class="s">${ups.length?'⬆️ '+ups.map(id=>{const x=P(id);return esc(sn(x.n))+' '+x.o}).join(', '):''}</span></div><button class="jgo" id="again" style="margin:4px 0">Continuer</button></div>`);
        const c=lv.querySelector('.lvctl');if(c)c.remove();$('again').onclick=()=>draw();S.scrollTop=0},300)}
    // ----- Dessin (vue 3D) -----
    function render(){ctx.save();if(shake>0){shake-=.016;ctx.translate(rnd(-3,3)*shake*3,rnd(-3,3)*shake*3)}ctx.drawImage(bg,0,0,W,H);
      // arbitres qui suivent le jeu le long des lignes
      [[clamp(ball.x*.7+90,CX0+20,CX1-20),CY0-8],[ball.x>300?CX1+8:CX0-8,clamp(ball.y+40,120,250)]].forEach(([x,y],k)=>drawRef(x,y,k));
      const now=performance.now()/1000,L=ALLP.filter(p=>!p.out&&!p.pen).sort((a,b)=>a.y-b.y);
      const items=L.map(p=>({y:p.y,f:()=>drawPlayer(p,now)}));items.push({y:ball.y+.5,f:drawBall});items.sort((a,b)=>a.y-b.y).forEach(it=>it.f());
      // tableau d'affichage
      ctx.fillStyle='rgba(15,23,42,.9)';ctx.beginPath();ctx.roundRect?ctx.roundRect(120,2,360,22,8):ctx.rect(120,2,360,22);ctx.fill();
      ctx.fillStyle=myCol;ctx.fillRect(124,6,6,14);ctx.fillStyle=oppCol;ctx.fillRect(470,6,6,14);
      ctx.font='700 10px system-ui';ctx.fillStyle='#e2e8f0';ctx.textAlign='left';ctx.fillText(String(nick).slice(0,14),134,17);ctx.textAlign='right';ctx.fillText(String(oppName).slice(0,14),466,17);
      ctx.font='800 15px Barlow Condensed,system-ui';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(String(sa),238,19);ctx.fillText(String(sb),362,19);
      ctx.fillStyle=clock<=20?'#fca5a5':'#fff';ctx.fillText(mmss(clock)+(ot?'  PROL. 3c3':''),300,19);
      ctx.font='800 11px Barlow Condensed,system-ui';ctx.fillStyle=sc<=5?'#ef4444':'#facc15';ctx.textAlign='right';ctx.fillText('⏱ '+Math.max(0,Math.ceil(sc)),474,36);ctx.textAlign='center';
      const pens=ALLP.filter(p=>p.pen>0);if(pens.length){ctx.font='700 10px system-ui';ctx.textAlign='left';pens.forEach((p,i)=>{ctx.fillStyle=p.team==='a'?'#fecaca':'#bbf7d0';ctx.fillText(`⏱ ${sn(p.n)} ${mmss(p.pen)}`,6+(p.team==='a'?0:470),42+i*12)})}
      if(msgT>0&&msg){const a=Math.min(1,msgT*2.5),t=msg.length>58?msg.slice(0,56)+'…':msg;ctx.globalAlpha=a;ctx.font='700 11px system-ui';const w=Math.min(420,ctx.measureText(t).width+22),y=44;
        ctx.fillStyle=msgC==='ok'?'rgba(22,163,74,.88)':msgC==='ko'?'rgba(197,48,48,.88)':'rgba(30,41,59,.62)';ctx.beginPath();ctx.roundRect?ctx.roundRect(300-w/2,y,w,19,10):ctx.rect(300-w/2,y,w,19);ctx.fill();
        ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(t,300,y+13.5);ctx.globalAlpha=1}
      ctx.restore()}
    // Joueur debout, vu de biais : chaussures, jambes, short, maillot numéroté, bras, tête ; plus grand quand il est proche
    function drawPlayer(p,now){const q=PJ(p.x,p.y),s=q.s*1.15,v=Math.hypot(p.vx,p.vy),run=v>8,ph=now*13+p.i*1.7,st=run?Math.sin(ph):0,face=p.vx>4?1:p.vx<-4?-1:(p.team==='a'?1:-1);
      const jc=p.team==='a'?myCol:oppCol,light=(c=>{const m=/^#?([0-9a-f]{6})$/i.exec(c||'');if(!m)return false;const n=parseInt(m[1],16);return((n>>16&255)*299+(n>>8&255)*587+(n&255)*114)/1000>150})(jc),sk=SKIN[(p.i+(p.team==='a'?1:3))%5],x=q.x,y=q.y,num=(p.i*7+4)%40;
      const hasBall=ball.o===p,jump=ball.st==='shot'&&ball.shooter===p&&ball.t<.35?Math.sin(Math.min(1,ball.t/.35)*Math.PI)*10*s:0;
      ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y,9*s,3.2*s,0,0,7);ctx.fill();
      if(p===ctrl){ctx.strokeStyle='#facc15';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,y,13*s,4.8*s,0,0,7);ctx.stroke()}
      ctx.save();ctx.translate(x,y-jump);ctx.scale(s,s);ctx.lineCap='round';
      // jambes et chaussures
      ctx.strokeStyle=sk;ctx.lineWidth=3.6;ctx.beginPath();ctx.moveTo(-2.5,-15);ctx.lineTo(-2.5+st*3.5*face,-1);ctx.moveTo(2.5,-15);ctx.lineTo(2.5-st*3.5*face,-1);ctx.stroke();
      ctx.fillStyle='#f8fafc';ctx.fillRect(-5+st*3.5*face,-2,5,2.5);ctx.fillRect(.5-st*3.5*face,-2,5,2.5);
      // short et maillot
      ctx.fillStyle=jc;ctx.beginPath();ctx.moveTo(-6.5,-22);ctx.lineTo(6.5,-22);ctx.lineTo(6,-13);ctx.lineTo(-6,-13);ctx.closePath();ctx.fill();
      ctx.beginPath();ctx.moveTo(-6.5,-36);ctx.lineTo(6.5,-36);ctx.lineTo(6,-21);ctx.lineTo(-6,-21);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.8;ctx.stroke();
      ctx.fillStyle=light?'#111':'#fff';ctx.font='800 7.5px Barlow Condensed,system-ui';ctx.textAlign='center';ctx.fillText(String(num),0,-25.5);
      // bras (levés pour tirer ou contrer, ballon en dribble sinon)
      ctx.strokeStyle=sk;ctx.lineWidth=2.8;const shooting=ball.st==='shot'&&ball.shooter===p&&ball.t<.3,blocking=p.team!==poss&&ball.st==='shot'&&dist(p,ball.shooter||p)<30;
      if(shooting||blocking){ctx.beginPath();ctx.moveTo(-5.5,-34);ctx.lineTo(-3,-47);ctx.moveTo(5.5,-34);ctx.lineTo(3,-47);ctx.stroke()}
      else{ctx.beginPath();ctx.moveTo(-6,-34);ctx.lineTo(-7.5-st*1.5,-22);ctx.moveTo(6,-34);ctx.lineTo(hasBall?8*face+2:7.5+st*1.5,hasBall?-19:-22);ctx.stroke()}
      // tête
      ctx.fillStyle=sk;ctx.beginPath();ctx.arc(0,-40.5,4.3,0,7);ctx.fill();ctx.fillStyle='#1a120c';ctx.beginPath();ctx.arc(0,-41.8,4.4,Math.PI,0);ctx.fill();
      ctx.restore();
      ctx.font=`800 ${Math.round(8.5*q.s+1)}px Barlow Condensed,system-ui`;ctx.textAlign='center';ctx.lineWidth=2.5;ctx.strokeStyle='rgba(0,0,0,.6)';const nm=sn(p.n).slice(0,9).toUpperCase(),ny=y-52*s-jump;ctx.strokeText(nm,x,ny);ctx.fillStyle=p===ctrl?'#fde047':'#fff';ctx.fillText(nm,x,ny);
      if(p===ctrl&&stam<.99){ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(x-12,y+5,24,3);ctx.fillStyle=stam>.3?'#22c55e':'#ef4444';ctx.fillRect(x-12,y+5,24*stam,3)}}
    function drawBall(){const gq=PJ(ball.x,ball.y),hand=ball.st==='held'&&ball.o?(14+Math.abs(Math.sin(performance.now()/110))*-12):0,z=ball.st==='held'?Math.max(2,hand):ball.z*1.3+(ball.st==='shot'?8:4),q=PJ(ball.x,ball.y,z);
      ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(gq.x,gq.y,4*gq.s,1.6*gq.s,0,0,7);ctx.fill();
      const r=4.2*q.s;const gr=ctx.createRadialGradient(q.x-r*.35,q.y-r*.35,r*.2,q.x,q.y,r);gr.addColorStop(0,'#ffb26b');gr.addColorStop(1,'#c2410c');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(q.x,q.y,r,0,7);ctx.fill();ctx.strokeStyle='#3b1d07';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(q.x-r,q.y);ctx.lineTo(q.x+r,q.y);ctx.moveTo(q.x,q.y-r);ctx.lineTo(q.x,q.y+r);ctx.stroke()}
    function drawRef(x,y,k){const q=PJ(x,y),s=q.s*1.05;ctx.save();ctx.translate(q.x,q.y);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,0,8,3,0,0,7);ctx.fill();
      ctx.strokeStyle='#111';ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(-2.5,-15);ctx.lineTo(-2.5,-1);ctx.moveTo(2.5,-15);ctx.lineTo(2.5,-1);ctx.stroke();
      ctx.fillStyle='#111';ctx.fillRect(-6,-22,12,8);for(let i=0;i<4;i++){ctx.fillStyle=i%2?'#111':'#e5e7eb';ctx.fillRect(-6.5+i*3.25,-36,3.25,15)}
      ctx.fillStyle=SKIN[(k+3)%5];ctx.beginPath();ctx.arc(0,-40.5,4.2,0,7);ctx.fill();ctx.restore()}
    function loop(t){if(over)return;if(!$('lvc')){quit();return}const dt=Math.min(.05,lastT?(t-lastT)/1000:0);lastT=t;if(!paused&&!$('sheet').hidden)update(dt);render();raf=requestAnimationFrame(loop)}
    window.CSLIVEDBG={setClock:v=>{clock=v},score:()=>[sa,sb,ot,clock,poss],setScore:(a,b)=>{sa=a;sb=b}};
    setPeriod();resetPos('a');say(`Entre-deux ! 5 contre 5 : ${nick} contre ${oppName}. 3 minutes, arbitres très sévères !`);raf=requestAnimationFrame(loop)}
  function quickSim(oppName,oppO,done){const me=teamOvr(),hx=D.five.filter(id=>id&&hurt(id));if(D.five.filter(Boolean).length<5||hx.length){view='team';draw();const n=document.createElement('p');n.className='jnote';n.style.color='#c53030';n.textContent=hx.length?'🚑 '+hx.map(id=>P(id).n).join(', ')+(hx.length>1?' sont blessés en vrai : remplace-les':' est blessé en vrai : remplace-le')+' avant de jouer.':'Mets 5 titulaires dans ton équipe avant de jouer.';const ct=S.querySelector('.court');if(ct)ct.before(n);return}
    const pA=1/(1+Math.exp(-(me.o-oppO)/4)),win=Math.random()<pA,rnd=(a,b)=>a+Math.random()*(b-a),lose=Math.round(rnd(6,12)),mg=1+Math.round(Math.abs(rnd(-1,1)+rnd(-1,1))*2),otq=mg===1&&Math.random()<.4,sMe=win?lose+mg:lose,sOp=win?lose:lose+mg;
    const split=s=>{const w=[0,0,0,0].map(()=>rnd(.21,.29)),t=w.reduce((x,y)=>x+y),q=w.map(x=>Math.floor(s*x/t));q[3]+=s-q.reduce((x,y)=>x+y);return q},qa=split(sMe),qb=split(sOp);
    const F=D.five.map(P).filter(Boolean).sort((a,b)=>b.o-a.o),star=F[Math.floor(Math.random()*Math.min(3,F.length))],stp=Math.max(3,Math.round(sMe*rnd(.35,.6)));
    const nick=(window.CSW&&CSW.nick&&CSW.nick())||'Ma Dream Team';
    S.innerHTML=`<div class="shh dth"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">⭐ Match</h2><p>${esc(nick)} (${me.o}) contre ${esc(oppName)} (${oppO}) · 5 contre 5 · 3 minutes · match imaginaire</p></div>
      <div class="board"><div class="sc"><div class="nm">${esc(nick)}</div><div><span class="pts" id="pa">0</span><span class="pts" style="color:#fff;opacity:.5"> – </span><span class="pts" id="pb">0</span></div><div class="nm">${esc(oppName)}</div></div><div class="bst" id="jst">Entre-deux…</div></div><div id="dres"></div>`;
    $('shx').onclick=closeTeam;let a=0,b=0;
    [0,1,2,3].forEach(i=>setTimeout(()=>{if(!$('pa'))return;a+=qa[i];b+=qb[i];$('pa').textContent=a;$('pb').textContent=b;$('jst').textContent=['1re minute','2e minute','3e minute',otq?'Fin après prolongation (3 contre 3)':'Fin du match (3:00)'][i];try{navigator.vibrate&&navigator.vibrate(6)}catch(e){}
      if(i===3)setTimeout(()=>{if(!$('dres'))return;const got=done(win),ups=gainXP(win);$('dres').innerHTML=`<div class="list"><div class="mini win" style="background:${win?'#1f9d55':'#6b7280'};color:#fff;border:0"><span style="font-size:22px">${win?'🏆':'💪'}</span><b>${win?'Victoire':'Défaite'} ${sMe}–${sOp}${otq?' après prolongation (3 contre 3)':''}</b></div>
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
