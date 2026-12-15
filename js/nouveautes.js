// Nouveautés du 15 décembre : onglet Équipes avec toutes les ligues, ligue « LNB », page « Tous les joueurs » (origine, matchs, points, biographies)
(function(){
  // ---------- Ligue suisse : simplement « LNB »
  try{TLG.forEach(x=>{if(x[0]==='ch')x[1]='LNB'});if(LG.ch)LG.ch.n='LNB'}catch(e){}

  // ---------- Onglet Équipes : « Toutes » par défaut, toutes les ligues sur la même page
  try{
    if(!TLG.some(x=>x[0]==='all'))TLG.unshift(['all','Toutes']);
    tl='all';
    const old=drawTeams;
    drawTeams=function(){
      if(tl!=='all')return old();
      $('tlg').innerHTML=TLG.map(([k,l])=>`<button class="chip" data-tl="${k}" aria-pressed="${k===tl}" style="flex:none">${l}</button>`).join('');
      const q=$('q').value.trim().toLowerCase();
      const nba=T.map(t=>TM[t[0]]).filter(t=>!q||(t.city+' '+t.nick+' '+t.a).toLowerCase().includes(q))
        .sort((a,b)=>(isFav(b.a)-isFav(a.a))||(a.city+a.nick).localeCompare(b.city+b.nick,'fr'))
        .map(t=>`<button class="tc" data-t="${t.a}">${bdg(t.a)}<span class="nm">${esc(t.nick)}<small>${esc(t.city)} · ${rec(t)}</small></span>${isFav(t.a)?'<span class="st2">★</span>':''}</button>`);
      const eu=k=>{const Lg=LG[k];return Lg.tab.map((t,i)=>({n:t[0],r:i+1,w:t[1],l:t[2]})).filter(t=>!q||t.n.toLowerCase().includes(q))
        .map(t=>`<button class="tc" data-et="${k}" data-en="${esc(t.n)}"><span class="bdg" style="background:${ecol(t.n)}">${esc(ini(t.n))}</span><span class="nm">${esc(t.n)}<small>${t.r}<sup>e</sup> · ${t.w} V – ${t.l} D</small></span>${Lg.fav.includes(t.n)?'<span class="st2">★</span>':''}</button>`)};
      let n=0,h='';
      TLG.filter(x=>x[0]!=='all').forEach(([k,l])=>{const c=k==='nba'?nba:(LG[k]?eu(k):[]);n+=c.length;if(c.length)h+=`<div class="lbl" style="grid-column:1/-1;padding:12px 4px 2px">${esc(l)} · ${c.length} équipe${c.length>1?'s':''}</div>`+c.join('')});
      $('favlbl').textContent=`${n} équipes de toutes les ligues · touche une équipe pour sa fiche`;
      $('teams').innerHTML=h||'<div class="empty" style="grid-column:1/-1">Aucune équipe trouvée.</div>';
    };
    drawTeams();
  }catch(e){}

  // ---------- Page « Tous les joueurs »
  const J=window.CSJ||{o:{},fr:{},bio:{}};
  const ORIG={};Object.entries(J.o).forEach(([c,s])=>s.split(';').forEach(n=>{if(n)ORIG[n]=c.split('/')}));
  const ORS={nba:'pays de naissance, d’après basketball-reference.com',el:'nationalité, d’après RealGM',be:'nationalité, d’après RealGM',sb:'nationalité, d’après eurobasket.com et RealGM',ch:'nationalité, d’après eurobasket.com et RealGM'};
  const flag=c=>c==='GB-ENG'?'🏴\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}':String.fromCodePoint(...[...c.slice(0,2)].map(ch=>0x1F1E6+ch.charCodeAt(0)-65));
  const DIRL={nba:'NBA',el:'EuroLigue',be:'Betclic Élite',sb:'SB League',ch:'LNB'};
  const BKNF={Saraf:'Ben Saraf',Powell:'Drake Powell',Wagner:'Moritz Wagner','Traoré':'Nolan Traoré',Mann:'Terance Mann',Jefferson:'Joshua Jefferson',Nelson:'Grant Nelson'};
  const MO={Sep:'sept.',Oct:'oct.',Nov:'nov.',Dec:'déc.',Jan:'janv.',Feb:'févr.',Mar:'mars',Apr:'avr.',May:'mai',Jun:'juin'};
  const dFr=s=>{s=String(s||'');let m=/^([A-Z][a-z]{2}) (\d+)$/.exec(s);if(m)return (+m[2])+' '+(MO[m[1]]||m[1]);m=/^\d{4}-(\d\d)-(\d\d)$/.exec(s);if(m)return (+m[2])+' '+['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'][+m[1]-1];return s};
  const clubC=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return['#b91c1c','#1d4ed8','#047857','#7c3aed','#b45309','#0e7490','#be185d','#334155','#4d7c0f','#9a3412'][Math.abs(h)%10]};
  const ini2=n=>String(n).split(/\s+/).filter(Boolean).map(w=>w[0]).filter(c=>/\p{L}/u.test(c)).slice(0,2).join('').toUpperCase()||'?';
  const nmz=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  const DIR=(()=>{const L=[];
    try{Object.keys(SEA).forEach(a=>{const t=TM[a];if(!t)return;SEA[a].r.forEach(r=>L.push({n:r[0],lg:'nba',club:t.city+' '+t.nick,ab:a,c:t.c,g:r[1],p:r[2],rb:r[3],as:r[4],d:dFr(SEA[a].d),src:'basketball-reference.com'}))})}catch(e){}
    try{Object.keys(ESEA).forEach(k=>{const i=k.indexOf('|'),lg=k.slice(0,i),club=k.slice(i+1),e=ESEA[k];if(!DIRL[lg])return;(e.r||[]).forEach(r=>L.push({n:r[0],lg,club,c:clubC(club),g:r[1],p:r[2],rb:r[3],as:r[4],d:e.d,src:e.src||''}))})}catch(e){}
    // Effectifs de LNB envoyés par l'utilisateur (joueurs sans stats dans l'appli pour l'instant)
    try{const kn=n=>String(n).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[‐‑-]/g,' ').split(/\s+/).filter(Boolean).sort().join(' ');const ROSTX={"Union Lavaux Riviera":["Jérémie Darbellay","Issa Chesaux","André Palmisano","Omar Ahamed","Fadi Makumbi","Noé Urbaniak","Hoang Pham","Étienne Meyer","Jayson Roy","Ramadan Abiolla"],"Bären Kleinbasel":["Florian DeMuynck","Aaron Blind","Serge Renold","Neo Fankhauser","Numa Gut","Pablo Häckell","Marius Vaszary","Ivan Donati","Pavle Danilovic","Jack Shannon","Tomas Abrham","Kilian Althoff"],"Meyrin Basket":["Adam Chabouh","Rayan Bentafat","Myke Ningata","Hamidou Sidibé","Franck Vabé","Mouhamadou Niang","Achille Adelantado","Nolan Ortiz","Mohamed Souaé"],"Bernex Basket":["Florian Steinmann","Jérémy Jaunin","Allan Paraiso","Nour Maiga","Enis Dokaj","Aaron Roberto","Loris Ablaye Monteil","Alioune Deme","Alessio Mazzarolo","Sam Adom"],"GC Zurich U23":["Marko Vunturisevic","Mitchell Aganigbo","Sergio Masegosa","Taner Ozturk","Kenneth Dang","Oliver Balai","Raphael Stark","Enes Nurkovic","Noé Perino","Marko Luburic"],"Alte Kanti Aarau":["Rinor Ahmeti","Mahugnon Eude Akpalo"],"Lions de Genève U23":["Nil Aït-Ghezala","Antoine Alberti","Kamtochukwu Anaedu","Elias Azamoum"],"Académie Fribourg U23":["Deondrey Akono"],"Morges‑Saint‑Prex":["Simon Alcaraz","Joao Ascenso Grosso","Corich Ayubu"],"Goldcoast Wallabies":["Kyle Alcy"],"Lugano Tigers U23":["Aaron Alijaj"]};const have=new Set(L.map(x=>kn(x.n)));Object.entries(ROSTX).forEach(([club,ns])=>ns.forEach(n=>{const k=kn(n);if(have.has(k))return;have.add(k);L.push({n,lg:'ch',club,c:clubC(club),g:0,p:0,rb:0,as:0,d:'',src:'',ns:1})}))}catch(e){}
    L.forEach((x,i)=>{x.i=i;x.tot=Math.round(x.g*x.p);const hy=x.n.replace(/‑/g,'-'),c=ORIG[(x.lg==='nba'?x.ab:x.club)+'@'+x.n]||ORIG[x.n]||ORIG[hy];x.or=c?c.map(k=>({f:flag(k),n:J.fr[k]||k})):null;x.ors=x.or?x.or.map(c=>c.n).join(' '):'';if(x.ab==='BKN'&&BKNF[x.n])x.n=BKNF[x.n]});
    return L})();
  // Photos : fichier data/photos.js chargé une seule fois, à la première ouverture de « Tous les joueurs »
  let phReq=false,redraw=null;
  const loadPh=()=>{if(phReq||window.CSPH)return;phReq=true;const s=document.createElement('script');s.src='data/photos.js';s.onerror=()=>{phReq=false};document.body.append(s)};
  window.addEventListener('csph',()=>{try{if(redraw&&!$('sheet').hidden)redraw()}catch(e){}});
  const phOf=x=>window.CSPH&&(CSPH[x.n]||CSPH[x.n.replace(/‑/g,'-')]);
  const av=(x,big)=>{const s=big?64:40,p=phOf(x);if(p&&/^data:image\/jpeg;base64,/.test(p))return `<img src="${p}" alt="" style="flex:none;width:${s}px;height:${s}px;border-radius:50%;object-fit:cover;background:#fff;box-shadow:0 0 0 2px ${x.c}">`;return `<svg aria-hidden="true" viewBox="0 0 64 64" width="${s}" height="${s}" style="flex:none;border-radius:50%;box-shadow:0 0 0 2px ${x.c}"><rect width="64" height="64" fill="#cbd5e1"/><circle cx="32" cy="25" r="11.5" fill="#475569"/><path d="M8 66c1-15 10-23 24-23s23 8 24 23z" fill="${x.c}"/><path d="M24 44q8 9 16 0" fill="none" stroke="#fff" stroke-width="2.2"/><text x="32" y="60" text-anchor="middle" font-family="Barlow Condensed,Barlow,sans-serif" font-weight="800" font-size="12" fill="#fff">${esc(ini2(x.n))}</text></svg>`};
  const games=x=>{const out=[],key=nmz(x.n).replace(/[‐‑-]/g,' ');
    if(x.lg==='nba')Object.keys(BX).forEach(k=>{const g=G.find(y=>y.k===k);if(!g)return;['h','a'].forEach(sd=>{const r=BX[k][sd].find(p=>nmz(p[0])===nmz(x.n));if(!r)return;const me=sd==='h'?g.h:g.a,op=sd==='h'?g.a:g.h,ms=sd==='h'?g.hs:g.as,os=sd==='h'?g.as:g.hs;out.push({d:g.d,t:`${sd==='h'?'vs':'@'} ${TM[op]?TM[op].nick:op}`,res:`${ms>os?'V':'D'} ${ms}‑${os}`,s:`${r[2]} pts · ${r[3]} reb · ${r[4]} pd`,k,sd})})});
    if(x.lg==='ch'&&x.club==='BC Boncourt'&&typeof RFJ!=='undefined'){const kt=key.split(/\s+/);RFJ.forEach(m=>{const st=(m[5]||[]).filter(s=>{const t=nmz(s[0]).split(/\s+/);return t.length>1&&t.every(w=>kt.includes(w))});if(!st.length)return;out.push({d:new Date(m[0]+'T12:00'),t:`${m[2]?'vs':'@'} ${m[1]}`,res:`${m[3]>m[4]?'V':'D'} ${m[3]}‑${m[4]}`,s:st.map(s=>s[1]).join(' · ')+' (RFJ)'})})}
    return out.sort((a,b)=>b.d-a.d)};
  const DS={q:'',lg:'all',club:'',sort:'p',n:60};
  const sel='flex:1;min-height:40px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 14px Barlow,sans-serif;padding:0 8px';
  function openDir(){lastFocus=document.activeElement;loadPh();drawDir();$('sheet').hidden=false}
  function drawDir(){const S=$('shb');redraw=drawDir;
    const clubs=DS.lg==='all'?[]:[...new Set(DIR.filter(x=>x.lg===DS.lg).map(x=>x.club))].sort((a,b)=>a.localeCompare(b,'fr'));
    S.innerHTML=`<div class="shh" style="background:linear-gradient(135deg,#0f172a,#1d4ed8)"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">👥 Tous les joueurs</h2><p>${DIR.length} joueurs · NBA, EuroLigue, Betclic Élite, SB League et LNB</p></div>
    <div class="srch" style="margin-top:12px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="dq" type="search" style="font:500 16px Barlow,sans-serif" placeholder="Joueur, club ou pays (ex. Suisse)" aria-label="Chercher un joueur, un club ou un pays" value="${esc(DS.q)}"></div>
    <div class="chips" style="overflow-x:auto;flex-wrap:nowrap;scrollbar-width:none" role="toolbar" aria-label="Ligue">${[['all','Toutes']].concat(Object.entries(DIRL)).map(([k,l])=>`<button class="chip" style="flex:none" data-dl="${k}" aria-pressed="${DS.lg===k}">${l}</button>`).join('')}</div>
    <div style="display:flex;gap:8px;padding:6px 16px 0">${clubs.length?`<select id="dclub" aria-label="Club" style="${sel}"><option value="">Tous les clubs</option>${clubs.map(c=>`<option ${c===DS.club?'selected':''}>${esc(c)}</option>`).join('')}</select>`:''}
     <select id="dsort" aria-label="Classer par" style="${sel}">${[['p','Points par match'],['tot','Points au total'],['g','Matchs joués'],['rb','Rebonds'],['as','Passes'],['n','Nom (A‑Z)']].map(([k,l])=>`<option value="${k}" ${DS.sort===k?'selected':''}>${l}</option>`).join('')}</select></div>
    <div class="lbl" style="padding:8px 18px 0" id="dcnt"></div><div class="list" id="dlist"></div>
    <p class="note">Origine : pays de naissance pour la NBA (basketball-reference.com), nationalité pour les autres ligues (RealGM, eurobasket.com) ; deux nationalités sont toutes les deux affichées. « Points au total » = matchs × moyenne, arrondi. Stats de saison d’après basketball-reference.com, RealGM, proballers.com et teamkeys.net, à la date indiquée sur chaque fiche.</p>`;
    const list=()=>{const q=nmz(DS.q.trim());let L=DIR.filter(x=>(DS.lg==='all'||x.lg===DS.lg)&&(!DS.club||x.club===DS.club)&&(!q||nmz(x.n).includes(q)||nmz(x.club).includes(q)||nmz(x.ors).includes(q)));
      L.sort(DS.sort==='n'?(a,b)=>a.n.localeCompare(b.n,'fr'):(a,b)=>b[DS.sort]-a[DS.sort]||b.p-a.p);
      $('dcnt').textContent=`${L.length} joueur${L.length>1?'s':''}`;
      const f=v=>String(v).replace('.',',');
      const val=x=>DS.sort==='tot'?[x.tot,'pts au total']:DS.sort==='g'?[x.g,'matchs']:DS.sort==='rb'?[f(x.rb.toFixed(1)),'reb/m']:DS.sort==='as'?[f(x.as.toFixed(1)),'pd/m']:[f(x.p.toFixed(1)),'pts/m'];
      $('dlist').innerHTML=L.slice(0,DS.n).map(x=>{const v=val(x);return `<button class="pr" data-di="${x.i}">${av(x)}<span class="pi"><b>${esc(x.n)}</b><small>${x.or?x.or.map(c=>c.f+' '+esc(c.n)).join(' · '):'Origine non trouvée'}</small><small>${esc(x.club)} · ${DIRL[x.lg]}</small><small>${x.ns?'Stats pas encore dans l’appli':`${x.g} match${x.g>1?'s':''} · ${f(x.p)} pts/m · ≈ ${x.tot} pts au total`}</small></span><span style="text-align:end"><span class="big" style="display:block">${v[0]}</span><small style="color:var(--mut);font-size:12px">${v[1]}</small></span></button>`}).join('')+(L.length>DS.n?`<button class="chip" id="dmore" style="justify-self:center">Voir plus (${L.length-DS.n} de plus)</button>`:'')+(L.length?'':'<p class="empty">Aucun joueur trouvé.</p>');
      const m=$('dmore');if(m)m.onclick=()=>{DS.n+=80;list()};
      $('dlist').querySelectorAll('[data-di]').forEach(b=>b.onclick=()=>player(DIR[+b.dataset.di]))};
    list();
    $('shx').onclick=closeTeam;
    $('dq').oninput=e=>{DS.q=e.target.value;DS.n=60;list()};
    S.querySelectorAll('[data-dl]').forEach(b=>b.onclick=()=>{DS.lg=b.dataset.dl;DS.club='';DS.n=60;drawDir()});
    if($('dclub'))$('dclub').onchange=e=>{DS.club=e.target.value;DS.n=60;list()};
    $('dsort').onchange=e=>{DS.sort=e.target.value;DS.n=60;list()}}
  function player(x){redraw=()=>player(x);const S=$('shb'),gm=games(x),f=v=>String(v).replace('.',','),B=J.bio[x.n]||J.bio[x.n.replace(/‑/g,'-')];
    const bio=B?`<div class="lbl" style="padding:4px 18px 0">📖 Biographie</div><div class="list">${B.f.map(([a,b])=>`<div class="mini" style="min-height:0"><span style="color:var(--mut);min-width:96px">${esc(a)}</span><b style="flex:1">${esc(b)}</b></div>`).join('')}</div>${B.t.map(p=>`<p style="margin:0;padding:6px 18px;line-height:1.5">${esc(p)}</p>`).join('')}<div class="lbl" style="padding:8px 18px 0">🏆 Palmarès</div><div class="list">${B.p.map(p=>`<div class="mini" style="min-height:0">🏅 <b>${esc(p)}</b></div>`).join('')}</div><p class="note">Sources : ${B.s.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener" style="color:var(--or2)">${esc(n)}</a>`).join(' · ')}</p>`:'';
    S.innerHTML=`<div class="shh" style="background:linear-gradient(135deg,${x.c},#0f172a)"><button class="x" id="shx" aria-label="Fermer">×</button><div style="display:flex;gap:14px;align-items:center;margin-top:6px">${av(x,true)}<div><h2 id="shT" style="margin:0">${esc(x.n)}</h2><p>${esc(x.club)} · ${DIRL[x.lg]}</p><p style="margin:4px 0 0;font-weight:700">${x.or?x.or.map(c=>c.f+' '+esc(c.n)).join(' · '):'Origine non trouvée'}</p></div></div></div>
    <div class="list" style="padding-top:12px"><button class="jback" id="dback">‹ Tous les joueurs</button></div>
    ${bio}
    <div class="lbl" style="padding:4px 18px 0">Saison 2026‑27</div>
    ${x.ns?'<p class="note">Effectif de '+esc(x.club)+' : ses stats de la saison ne sont pas encore dans l’appli.</p>':''}<div class="kp"${x.ns?' style="display:none"':''}><div><b>${x.g}</b><span>Matchs joués</span></div><div><b>${f(x.p)}</b><span>Points par match</span></div><div><b>≈ ${x.tot}</b><span>Points au total</span></div><div><b>${f(x.rb)}</b><span>Rebonds par match</span></div><div><b>${f(x.as)}</b><span>Passes par match</span></div><div><b style="font-size:26px">${x.or?x.or.map(c=>c.f).join(' '):'?'}</b><span>${x.or?esc(x.or.map(c=>c.n).join(' / ')):'Origine non trouvée'}</span></div></div>
    <p class="note"${x.ns?' style="display:none"':''}>Stats au ${esc(x.d)}${x.src?' · source : '+esc(x.src):''}. Le total de points est calculé (matchs × moyenne).${x.or?' Origine : '+ORS[x.lg]+'.':''}</p>
    <div class="lbl" style="padding:4px 18px 0">Ses matchs dans l’appli</div>
    <div class="list">${gm.length?gm.map((m,i)=>`<${m.k?'button':'div'} class="mini${m.k?' mb':''}" ${m.k?`data-gk="${i}"`:''}><span class="res" style="background:${m.res[0]==='V'?'#1f9d55':'#c53030'}">${m.res[0]}</span><span style="flex:1"><b>${esc(m.d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'}))} · ${esc(m.t)}</b><small style="display:block;color:var(--mut)">${esc(m.res)} · ${esc(m.s)}</small></span>${m.k?'<span class="go">›</span>':''}</${m.k?'button':'div'}>`).join(''):`<p class="note" style="padding:0">${x.lg==='nba'?'Pas de feuille de match récente pour ce joueur dans l’appli (seulement les derniers jours sont gardés).':'Le détail match par match n’est pas disponible pour cette ligue dans l’appli : seulement le total de la saison ci‑dessus.'}</p>`}</div>
    ${x.lg==='nba'?`<div class="list"><a class="lk" href="https://www.basketball-reference.com/search/search.fcgi?search=${encodeURIComponent(x.n)}" target="_blank" rel="noopener"><span><b>Tous ses matchs de la saison</b><small>Fiche complète match par match</small></span><span class="go">basketball‑reference ↗</span></a></div>`:''}`;
    S.scrollTop=0;$('shx').onclick=closeTeam;$('dback').onclick=drawDir;
    S.querySelectorAll('[data-gk]').forEach(b=>b.onclick=e=>{e.stopPropagation();const m=gm[+b.dataset.gk];openBox(m.k,m.sd)})}
  try{const sec=$('v-joueurs');if(sec&&!$('dirbtn')){sec.insertAdjacentHTML('afterbegin',`<div class="list" style="padding-top:12px"><button class="lk" id="dirbtn" style="width:100%;text-align:start;cursor:pointer;background:linear-gradient(135deg,#0f172a,#1d4ed8);color:#fff;border:0"><span><b style="font-size:18px">👥 Tous les joueurs</b><small style="color:#dbeafe">${DIR.length} joueurs · origine, club, matchs et points de la saison</small></span><span class="go" style="color:#fff">Ouvrir ›</span></button></div>`);$('dirbtn').onclick=openDir}}catch(e){}
  window.CSDIR={open:openDir,list:DIR};
})();
