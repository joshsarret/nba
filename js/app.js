// Cœur de l'appli : outils, matchs, classement, équipes, joueurs, fiches et navigation entre onglets
// tous les joueurs à plat
const PL=[];for(const k in BX){const g=G.find(x=>x.k===k);if(!g)continue;for(const side of ['h','a']){const t=side==='h'?g.h:g.a,o=side==='h'?g.a:g.h;BX[k][side].forEach(p=>PL.push({p,t,o,k,home:side==='h'}))}}

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dk=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const fT=d=>d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const fD=d=>d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
const bdg=a=>`<span class="bdg" style="background:${TM[a].c}">${a}</span>`;
const rec=t=>t.w+'‑'+t.l;

let fav=[];try{fav=JSON.parse(localStorage.getItem('nba-fav')||'[]')}catch(e){}
const saveFav=()=>{try{localStorage.setItem('nba-fav',JSON.stringify(fav))}catch(e){}};
const isFav=a=>fav.includes(a);

/* ---- Héro : Coupe NBA ---- */
$('hero').innerHTML=`<svg viewBox="0 0 400 170" aria-hidden="true"><rect width="400" height="170" fill="#0f3d24"/><g fill="none" stroke="#2f7a4d" stroke-width="3"><rect x="-10" y="20" width="420" height="130"/><line x1="200" y1="20" x2="200" y2="150"/><circle cx="200" cy="85" r="26"/><rect x="-10" y="55" width="80" height="60"/><path d="M70 55a30 30 0 0 1 0 60"/><rect x="330" y="55" width="80" height="60"/><path d="M330 55a30 30 0 0 0 0 60"/><path d="M-10 32h40a70 70 0 0 1 0 106h-40M410 32h-40a70 70 0 0 0 0 106h40"/></g><g transform="translate(316 26)"><path d="M10 0h44v14c0 16-10 26-22 26S10 30 10 14z" fill="#e7c25a"/><path d="M10 6H2c0 12 6 18 12 18M54 6h8c0 12-6 18-12 18" fill="none" stroke="#e7c25a" stroke-width="4"/><rect x="26" y="40" width="12" height="10" fill="#e7c25a"/><rect x="16" y="50" width="32" height="8" rx="2" fill="#e7c25a"/></g></svg>
<div class="tx"><div><div class="k">Coupe NBA · finale du 11 décembre</div><h2>Boston remporte la Coupe</h2></div><div class="sc">94 – 84 <span>contre San Antonio, à Indianapolis</span></div></div>`;

/* ---- Matchs ---- */
const days=[...new Set(G.map(g=>dk(g.d)))];
const today=dk(new Date());
let day=days.includes(today)?today:(new Date()<G[0].d?days[0]:days[days.length-1]);
let onlyFav=false;
function drawDays(){
  $('days').innerHTML=days.map(k=>{const d=G.find(g=>dk(g.d)===k).d;
    return `<button class="day" data-k="${k}" aria-pressed="${k===day}">${k===today?'Auj.':d.toLocaleDateString('fr-FR',{weekday:'short'}).replace('.','')}<b>${d.getDate()}</b></button>`}).join('');
  const cur=$('days').querySelector('[aria-pressed=true]');if(cur)cur.scrollIntoView({inline:'center',block:'nearest'});
}
function gameCard(g){
  const aw=g.fin&&g.as>g.hs,hw=g.fin&&g.hs>g.as;
  const row=(a,s,w,home)=>`<button class="row${w?' w':''}${isFav(a)?' fav':''}" data-t="${a}">${bdg(a)}<span class="nm">${esc(TM[a].city+' '+TM[a].nick)}<small>${rec(TM[a])}${home?' · domicile':''}</small></span><span class="pt">${s??''}</span></button>`;
  let foot='';
  if(!g.fin&&g.ap!=null) foot=`<div class="prob" aria-label="Probabilité de victoire"><i style="width:${g.ap}%;background:${TM[g.a].c}"></i><i style="width:${g.hp}%;background:${TM[g.h].c}"></i></div><div class="pl"><span>${g.a} ${g.ap} %</span><span>Chances de victoire</span><span>${g.hp} % ${g.h}</span></div>`;
  if(g.fin){const q=`${TM[g.a].nick} vs ${TM[g.h].nick} highlights ${g.d.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}`;foot+=`<a class="vid" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="M10 9v6l5-3z" fill="var(--card)"/></svg>Voir les résumés vidéo<span>YouTube ↗</span></a>`}
  if(BX[g.k]){const all=[...BX[g.k].h,...BX[g.k].a].sort((x,y)=>y[2]-x[2])[0];foot+=`<button class="bxb" data-box="${g.k}"><span>Meilleur marqueur : <b>${esc(all[0])}</b>, ${all[2]} pts</span><span class="go">Stats des joueurs ›</span></button>`}
  return `<article class="g"><div class="meta"><span>${g.note?esc(g.note):(g.fin?'Terminé':fT(g.d))}</span><span class="${g.fin?'':'live'}">${g.fin?fT(g.d):'À venir'}</span></div>${row(g.a,g.as,aw)}${row(g.h,g.hs,hw,1)}${foot}</article>`;
}
function drawGames(){
  let L=G.filter(g=>dk(g.d)===day);
  if(onlyFav)L=L.filter(g=>isFav(g.a)||isFav(g.h));
  const d=G.find(g=>dk(g.d)===day).d;
  $('games').innerHTML=`<div class="lbl">${esc(fD(d))} · ${L.length} match${L.length>1?'s':''}</div>`+
    (L.length?L.map(gameCard).join(''):`<div class="empty">${onlyFav?(fav.length?'Aucune de tes équipes ne joue ce jour‑là.':'Ajoute des équipes en favori dans l’onglet Équipes.'):'Aucun match.'}</div>`);
}
$('days').addEventListener('click',e=>{const b=e.target.closest('.day');if(!b)return;day=b.dataset.k;drawDays();drawGames()});
$('f-all').onclick=()=>{onlyFav=false;$('f-all').setAttribute('aria-pressed',true);$('f-fav').setAttribute('aria-pressed',false);drawGames()};
$('f-fav').onclick=()=>{onlyFav=true;$('f-fav').setAttribute('aria-pressed',true);$('f-all').setAttribute('aria-pressed',false);drawGames()};

/* ---- Classement ---- */
let conf='W';
function drawTable(){
  const L=T.map(t=>TM[t[0]]).filter(t=>t.conf===conf).sort((a,b)=>a.rk-b.rk);
  const top=L[0];
  let h=`<div class="sr h"><span>#</span><span class="t">Équipe</span><span class="n">V</span><span class="n">D</span><span class="n">%</span><span class="n">Écart</span></div>`;
  L.forEach(t=>{
    if(t.rk===7)h+=`<div class="cut">Play‑in</div>`;
    if(t.rk===11)h+=`<div class="cut" style="color:var(--mut);background:none">Hors course</div>`;
    const gb=((top.w-t.w)+(t.l-top.l))/2;
    const col=t.rk<=6?'var(--or)':t.rk<=10?'var(--bl)':'transparent';
    h+=`<button class="sr${isFav(t.a)?' fav':''}" data-t="${t.a}" style="box-shadow:inset 4px 0 ${col}"><span class="r">${t.rk}</span>${bdg(t.a)}<span class="t">${esc(t.nick)}${isFav(t.a)?' <span style="color:var(--or2)">★</span>':''}</span><span class="n">${t.w}</span><span class="n">${t.l}</span><span class="n pc">${(t.w/(t.w+t.l)).toFixed(3).replace(/^0/,'')}</span><span class="n">${gb?gb.toFixed(1).replace('.',','):'–'}</span></button>`;
  });
  $('table').innerHTML=h;
}
$('c-W').onclick=()=>{conf='W';$('c-W').setAttribute('aria-pressed',true);$('c-E').setAttribute('aria-pressed',false);drawTable()};
$('c-E').onclick=()=>{conf='E';$('c-E').setAttribute('aria-pressed',true);$('c-W').setAttribute('aria-pressed',false);drawTable()};

/* ---- Équipes ---- */
let tl='nba';
const TLG=[['nba','NBA'],['el','EuroLigue'],['be','Betclic Élite'],['sb','SB League'],['ch','LNB · Boncourt']];
const ELINK={el:'https://basketball.realgm.com/international/league/1/Euroleague/stats',be:'https://www.proballers.com/fr/basketball/ligue/1/france-betclic-elite/leaders',sb:'https://www.proballers.com/fr/basketball/ligue/201/switzerland-sbl/classements',ch:'https://www.proballers.com/fr/basketball/ligue/383/switzerland-nlb/classements'};
const ini=n=>n.replace(/^(BC|BBC|FC|SAV)\s+/,'').split(/[\s‑-]+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const ecol=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return `hsl(${h} 45% 34%)`};
function drawTeams(){
  $('tlg').innerHTML=TLG.map(([k,l])=>`<button class="chip" data-tl="${k}" aria-pressed="${k===tl}" style="flex:none">${l}</button>`).join('');
  const q=$('q').value.trim().toLowerCase();
  if(tl==='nba'){
    const L=T.map(t=>TM[t[0]]).filter(t=>!q||(t.city+' '+t.nick+' '+t.a).toLowerCase().includes(q))
      .sort((a,b)=>(isFav(b.a)-isFav(a.a))||(a.city+a.nick).localeCompare(b.city+b.nick,'fr'));
    $('favlbl').textContent=fav.length?`${fav.length} équipe${fav.length>1?'s':''} en favori`:'Touche une équipe puis ★ pour la suivre';
    $('teams').innerHTML=L.map(t=>`<button class="tc" data-t="${t.a}">${bdg(t.a)}<span class="nm">${esc(t.nick)}<small>${esc(t.city)} · ${rec(t)}</small></span>${isFav(t.a)?'<span class="st2">★</span>':''}</button>`).join('')||'<div class="empty" style="grid-column:1/-1">Aucune équipe trouvée.</div>';
    return;
  }
  const Lg=LG[tl];
  const L=Lg.tab.map((t,i)=>({n:t[0],r:i+1,w:t[1],l:t[2]})).filter(t=>!q||t.n.toLowerCase().includes(q));
  $('favlbl').textContent=`${Lg.tab.length} équipes · ${Lg.n} · touche une équipe pour sa fiche`;
  $('teams').innerHTML=L.map(t=>`<button class="tc" data-et="${tl}" data-en="${esc(t.n)}"><span class="bdg" style="background:${ecol(t.n)}">${esc(ini(t.n))}</span><span class="nm">${esc(t.n)}<small>${t.r}<sup>e</sup> · ${t.w} V – ${t.l} D</small></span>${Lg.fav.includes(t.n)?'<span class="st2">★</span>':''}</button>`).join('')||'<div class="empty" style="grid-column:1/-1">Aucune équipe trouvée.</div>';
}
$('tlg').addEventListener('click',e=>{const b=e.target.closest('[data-tl]');if(!b)return;tl=b.dataset.tl;$('q').value='';drawTeams()});
function rfjBlock(){
  const fd=d=>new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
  const P={};RFJ.forEach(m=>m[5].forEach(([p,st])=>{const x=/(\d+) pts/.exec(st);if(x){(P[p]=P[p]||[]).push(+x[1])}}));
  const top=Object.entries(P).sort((a,b)=>b[1].length-a[1].length||Math.max(...b[1])-Math.max(...a[1]));
  return `<div class="lbl">Selon RFJ · match par match</div>
  <div class="scroll bxs"><table class="bx rs"><thead><tr><th class="pn">Joueur</th><th>Matchs cités</th><th>Pts cités</th><th>Record</th></tr></thead><tbody>${top.map(([p,a])=>`<tr><td class="pn">${esc(p)}</td><td>${a.length}</td><td>${a.join(', ')}</td><td class="b">${Math.max(...a)}</td></tr>`).join('')}</tbody></table></div>
  ${RFJ.map(m=>{const w=m[3]>m[4];return `<a class="mini" style="display:block;text-decoration:none;color:inherit" href="https://www.rfj.ch/rfj/Sport/Basketball/${m[6]}.html" target="_blank" rel="noopener"><span class="res" style="background:${w?'#1f9d55':'#c53030'}">${w?'V':'D'}</span>${m[2]?'vs':'@'} ${esc(m[1])}<span class="s">${m[3]}–${m[4]} <small style="color:var(--mut);font-weight:500">${fd(m[0])}</small></span><div style="font-size:12.5px;color:var(--mut);margin:3px 0 0 30px">${m[5].map(([p,st])=>esc(p)+' : '+esc(st)).join(' · ')}</div></a>`}).join('')}
  <p class="note" style="padding:0">RFJ ne publie pas de feuille de match complète : seuls les joueurs cités dans ses comptes rendus apparaissent, ce ne sont donc pas des moyennes. Le match de la 2e journée n’a pas de compte rendu. Touchez un match pour lire l’article.</p>`;
}
function openEuroTeam(k,n){
  const Lg=LG[k],i=Lg.tab.findIndex(t=>t[0]===n);if(i<0)return;const t=Lg.tab[i];lastFocus=document.activeElement;
  const all=[...Lg.res,...(Lg.res2?Lg.res2.r:[])].filter(m=>m[1]===n||m[2]===n).sort((a,b)=>b[0].localeCompare(a[0]));
  const nx=Lg.next.filter(m=>m[2]===n||m[3]===n);
  const fd=d=>new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});
  const res=all.map(m=>{const home=m[1]===n,my=home?m[3]:m[4],ot=home?m[4]:m[3],w=my>ot;return `<div class="mini"><span class="res" style="background:${w?'#1f9d55':'#c53030'}">${w?'V':'D'}</span>${home?'vs':'@'} ${esc(home?m[2]:m[1])}<span class="s">${my}–${ot} <small style="color:var(--mut);font-weight:500">${fd(m[0])}</small></span></div>`}).join('');
  const nxt=nx.map(m=>{const home=m[2]===n;return `<div class="mini">${home?'vs':'@'} ${esc(home?m[3]:m[2])}<span class="s" style="font-weight:600;color:var(--mut)">${fd(m[0])}${m[1]?' · '+m[1]:''}</span></div>`}).join('');
  const lead=Lg.lead?['pts','reb','ast'].flatMap(c=>(Lg.lead[c]||[]).filter(r=>r[1]===n).map(r=>`<div class="mini">${esc(r[0])}<span class="s">${r[2].toFixed(1).replace('.',',')} ${c==='pts'?'pts':c==='reb'?'reb':'pd'}</span></div>`)).join(''):'';
  const E=ESEA[k+'|'+n];
  const R=E?{rows:E.r,n:`Moyennes par match au ${E.d} (${E.src}).`}:(Lg.roster&&Lg.fav.includes(n)?Lg.roster:null);
  $('shb').innerHTML=`<div class="shh" style="background:${ecol(n)}"><button class="x" id="shx" aria-label="Fermer">×</button><span class="bdg" style="background:rgba(255,255,255,.2);width:52px;height:52px;font-size:17px">${esc(ini(n))}</span><h2 id="shT">${esc(n)}</h2><p>${esc(Lg.n)} · saison 2026‑27</p></div>
  <div class="kp"><div><b>${i+1}<sup style="font-size:14px">e</sup></b><span>au classement</span></div><div><b>${t[1]}‑${t[2]}</b><span>Victoires‑défaites</span></div><div><b>${t[3]==null?t[4]:(t[3]>0?'+':'')+t[3]}</b><span>${t[3]==null?'Matchs joués':'Écart de points'}</span></div></div>
  <div class="list">
  ${R?`<div class="lbl">Stats des joueurs sur la saison</div><div class="scroll bxs"><table class="bx rs"><thead><tr><th class="pn">Joueur</th><th>MJ</th><th>PTS</th><th>REB</th><th>PD</th></tr></thead><tbody>${R.rows.map(r=>`<tr><td class="pn">${esc(r[0])}</td><td>${r[1]}</td><td class="b">${r[2].toFixed(1).replace('.',',')}</td><td>${r[3].toFixed(1).replace('.',',')}</td><td>${r[4].toFixed(1).replace('.',',')}</td></tr>`).join('')}</tbody></table></div><p class="note" style="padding:0">${esc(R.n)}</p>`:''}
  ${n==='BC Boncourt'?rfjBlock():''}
  ${lead?`<div class="lbl">Dans le top 5 de la ligue</div>${lead}`:''}
  <div class="lbl">Derniers résultats connus</div>${res||'<div class="empty">Pas de résultat récent dans les données de l’appli.</div>'}
  <div class="lbl">Prochains matchs</div>${nxt||'<div class="empty">Programme non disponible dans les données de l’appli.</div>'}
  ${R?'':`<div class="lbl">Stats des joueurs sur la saison</div><div class="empty" style="padding:10px">Pas encore dans l’appli pour cette équipe : elles sont ajoutées petit à petit chaque matin. En attendant, le lien ci‑dessous ouvre la page complète.</div>`}
  <a class="lk" href="${ELINK[k]}" target="_blank" rel="noopener"><span><b>Toutes les stats de la ligue</b><small>Joueurs et équipes, page complète</small></span><span class="go">Ouvrir ↗</span></a>
  </div>`;
  $('sheet').hidden=false;$('shx').focus();$('shx').onclick=closeTeam;
}
$('q').addEventListener('input',drawTeams);

/* ---- Fiche équipe ---- */
let lastFocus=null;
function seasonStats(a){
  const S=SEA[a];if(!S)return '';
  const f=x=>x.toFixed(1).replace('.',',');
  const L=S.r.slice().sort((x,y)=>y[2]-x[2]);
  return `<div class="list"><div class="lbl">Stats de la saison <small style="font-weight:500">· moyennes par match, au ${esc(S.d.replace(/^Dec (\d+).*$/,'$1 déc.').replace(/^2026-12-(\d+)$/,'$1 déc.'))}</small></div>
  <div class="scroll bxs"><table class="bx rs"><thead><tr><th class="pn">Joueur</th><th>MJ</th><th>PTS</th><th>REB</th><th>PD</th></tr></thead><tbody>${L.map(r=>`<tr><td class="pn">${esc(r[0])}</td><td>${r[1]}</td><td class="b">${f(r[2])}</td><td>${f(r[3])}</td><td>${f(r[4])}</td></tr>`).join('')}</tbody></table></div>
  <p class="note" style="padding:0">Source : basketball-reference.com. Tous les joueurs passés par l’équipe cette saison, y compris ceux transférés depuis.</p></div>`;
}
function teamStats(a){
  const P={};let n=0;
  for(const k in BX){const g=G.find(x=>x.k===k);if(!g)continue;const sd=g.h===a?'h':g.a===a?'a':null;if(!sd)continue;n++;
    BX[k][sd].forEach(p=>{const o=P[p[0]]||(P[p[0]]={n:p[0],pos:p[1],g:0,v:Array(12).fill(0)});o.g++;for(let i=2;i<14;i++)o.v[i-2]+=p[i]})}
  if(!n)return `<div class="list"><div class="lbl">Stats des joueurs</div><div class="empty">Pas de feuille de match disponible pour cette équipe sur la période.</div></div>`;
  const L=Object.values(P).sort((x,y)=>y.v[0]/y.g-x.v[0]/x.g);
  const f=x=>x.toFixed(1).replace('.',','),pc=(m,t)=>t?Math.round(m/t*100)+' %':'–';
  return `<div class="list"><div class="lbl">Feuilles de match récentes <small style="font-weight:500">· moyennes sur ${n} match${n>1?'s':''} (11‑14 déc.)</small></div>
  <div class="scroll bxs"><table class="bx" style="min-width:560px"><thead><tr><th class="pn">Joueur</th><th>MJ</th><th>PTS</th><th>REB</th><th>PD</th><th>INT</th><th>CTR</th><th>Tirs</th><th>3 pts</th><th>LF</th></tr></thead><tbody>${L.map(o=>{const v=o.v;return `<tr><td class="pn">${esc(o.n)}<small>${esc(o.pos)}</small></td><td>${o.g}</td><td class="b">${f(v[0]/o.g)}</td><td>${f(v[1]/o.g)}</td><td>${f(v[2]/o.g)}</td><td>${f(v[3]/o.g)}</td><td>${f(v[4]/o.g)}</td><td>${pc(v[5],v[6])}</td><td>${pc(v[7],v[8])}</td><td>${pc(v[9],v[10])}</td></tr>`}).join('')}</tbody></table></div>
  <p class="note" style="padding:0">Calculé à partir des feuilles de match disponibles (flux Sportradar), pas sur toute la saison.</p></div>`;
}
function openTeam(a){
  const t=TM[a];lastFocus=document.activeElement;
  const mine=G.filter(g=>g.a===a||g.h===a);
  const past=mine.filter(g=>g.fin).reverse(),next=mine.filter(g=>!g.fin);
  const mini=g=>{const home=g.h===a,opp=home?g.a:g.h;
    if(g.fin){const my=home?g.hs:g.as,ot=home?g.as:g.hs,w=my>ot;
      const bx=BX[g.k]?` data-box="${g.k}" data-side="${home?'h':'a'}"`:'';
      return `<${bx?'button':'div'} class="mini${bx?' mb':''}"${bx}><span class="res" style="background:${w?'#1f9d55':'#c53030'}">${w?'V':'D'}</span>${home?'vs':'@'} ${esc(TM[opp].nick)}<span class="s">${my}–${ot}${bx?' <span class="go">›</span>':''}</span></${bx?'button':'div'}>`}
    return `<div class="mini">${bdg(opp)}${home?'vs':'@'} ${esc(TM[opp].nick)}<span class="s" style="font-weight:600;color:var(--mut)">${esc(g.d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric'}))} · ${fT(g.d)}</span></div>`};
  $('shb').innerHTML=`<div class="shh" style="background:${t.c}"><button class="x" id="shx" aria-label="Fermer">×</button>${bdg(a).replace('class="bdg"','class="bdg" style="background:rgba(255,255,255,.2);width:52px;height:52px;font-size:17px"')}<h2 id="shT">${esc(t.city+' '+t.nick)}</h2><p>Conférence ${t.conf==='W'?'Ouest':'Est'} · division ${esc(t.div)}</p></div>
  <div class="kp"><div><b>${rec(t)}</b><span>Bilan</span></div><div><b>${t.rk}<sup style="font-size:14px">e</sup></b><span>${t.conf==='W'?'à l’Ouest':'à l’Est'}</span></div><div><b>${Math.round(t.w/(t.w+t.l)*100)} %</b><span>Victoires</span></div></div>
  <button class="favb" id="favb" aria-pressed="${isFav(a)}">${isFav(a)?'★ Équipe suivie':'☆ Suivre cette équipe'}</button>
  ${seasonStats(a)}
  ${teamStats(a)}
  <div class="list"><div class="lbl">Derniers résultats <small style="font-weight:500">· touche un match pour sa feuille de match</small></div>${past.length?past.map(mini).join(''):'<div class="empty">Aucun résultat cette semaine.</div>'}
  <div class="lbl">Prochains matchs</div>${next.length?next.map(mini).join(''):'<div class="empty">Pas de match programmé d’ici au 17 décembre.</div>'}</div>`;
  $('sheet').hidden=false;$('shx').focus();
  $('shx').onclick=closeTeam;
  $('favb').onclick=()=>{fav=isFav(a)?fav.filter(x=>x!==a):[...fav,a];saveFav();const b=$('favb');b.setAttribute('aria-pressed',isFav(a));b.textContent=isFav(a)?'★ Équipe suivie':'☆ Suivre cette équipe';drawAll()};
}
function closeTeam(){$('sheet').hidden=true;if(lastFocus)lastFocus.focus()}
$('sheet').addEventListener('click',e=>{if(e.target.id==='sheet'){closeTeam();return}const x=e.target.closest('#shb [data-box]');if(x)openBox(x.dataset.box,x.dataset.side)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('sheet').hidden)closeTeam()});
document.querySelector('main').addEventListener('click',e=>{const et=e.target.closest('[data-et]');if(et){openEuroTeam(et.dataset.et,et.dataset.en);return}const x=e.target.closest('[data-box]');if(x){openBox(x.dataset.box,x.dataset.side);return}const b=e.target.closest('[data-t]');if(b)openTeam(b.dataset.t)});

/* ---- Feuille de match ---- */
const pct=(m,a)=>a?Math.round(m/a*100)+' %':'–';
function boxTable(L){
  const r=L.slice().sort((x,y)=>y[2]-x[2]||y[3]-x[3]);
  return `<div class="scroll bxs"><table class="bx"><thead><tr><th class="pn">Joueur</th><th>PTS</th><th>REB</th><th>PD</th><th>INT</th><th>CTR</th><th>Tirs</th><th>3 pts</th><th>LF</th><th>BP</th><th>+/-</th></tr></thead><tbody>${r.map(p=>`<tr><td class="pn">${esc(p[0])}<small>${esc(p[1])}</small></td><td class="b">${p[2]}</td><td>${p[3]}</td><td>${p[4]}</td><td>${p[5]}</td><td>${p[6]}</td><td>${p[7]}/${p[8]}</td><td>${p[9]}/${p[10]}</td><td>${p[11]}/${p[12]}</td><td>${p[13]}</td><td class="${p[14]>0?'pos':p[14]<0?'neg':''}">${p[14]>0?'+':''}${p[14]}</td></tr>`).join('')}</tbody>
  <tfoot><tr><td class="pn">Équipe</td>${[2,3,4,5,6].map(i=>`<td class="b">${r.reduce((s,p)=>s+p[i],0)}</td>`).join('')}${[[7,8],[9,10],[11,12]].map(([m,a])=>{const M=r.reduce((s,p)=>s+p[m],0),A=r.reduce((s,p)=>s+p[a],0);return `<td>${M}/${A}<small>${pct(M,A)}</small></td>`}).join('')}<td>${r.reduce((s,p)=>s+p[13],0)}</td><td></td></tr></tfoot></table></div>`;
}
function openBox(k,side){
  const g=G.find(x=>x.k===k),B=BX[k];if(!g||!B)return;lastFocus=document.activeElement;
  let sd=side==='h'?'h':'a';
  const A=TM[g.a],H=TM[g.h],ot=B.q[0].length>4;
  const qh=`<div class="scroll"><table class="qt"><thead><tr><th></th>${B.q[0].map((_,i)=>`<th>${i<4?'Q'+(i+1):'Prol.'}</th>`).join('')}<th>Total</th></tr></thead><tbody><tr><td>${g.a}</td>${B.q[1].map(v=>`<td>${v}</td>`).join('')}<td class="b">${g.as}</td></tr><tr><td>${g.h}</td>${B.q[0].map(v=>`<td>${v}</td>`).join('')}<td class="b">${g.hs}</td></tr></tbody></table></div>`;
  const draw=()=>{
    $('shb').innerHTML=`<div class="shh" style="background:linear-gradient(90deg,${A.c} 50%,${H.c} 50%)"><button class="x" id="shx" aria-label="Fermer">×</button><p style="margin:0">${esc(fD(g.d))}${ot?' · après prolongation':''}</p><h2 id="shT" class="bxh"><span>${g.a} ${g.as}</span><span>${g.hs} ${g.h}</span></h2><p>${esc(A.nick)} @ ${esc(H.nick)}</p></div>
    <div class="list">${qh}<div class="seg" style="margin:4px 0 0"><button id="sa" aria-pressed="${sd==='a'}">${esc(A.nick)}</button><button id="sh" aria-pressed="${sd==='h'}">${esc(H.nick)}</button></div>${boxTable(B[sd])}
    <p class="note" style="padding:0">PTS points · REB rebonds · PD passes décisives · INT interceptions · CTR contres · LF lancers francs · BP balles perdues · +/- écart au score quand le joueur était sur le terrain. Le temps de jeu n'est pas fourni.</p></div>`;
    $('shx').onclick=closeTeam;$('sa').onclick=()=>{sd='a';draw();$('sa').focus()};$('sh').onclick=()=>{sd='h';draw();$('sh').focus()};
  };
  draw();$('sheet').hidden=false;$('shx').focus();
}

/* ---- Joueurs ---- */
const STATS=[['pts','Points',2],['reb','Rebonds',3],['ast','Passes',4],['stl','Interceptions',5],['blk','Contres',6],['tp','3 points',9]];
let stat='pts';
$('pchips').innerHTML=STATS.map(([k,l])=>`<button class="chip" data-s="${k}" aria-pressed="${k===stat}">${l}</button>`).join('');
$('pchips').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;stat=b.dataset.s;$('pchips').querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));drawPlayers()});
$('pq').addEventListener('input',drawPlayers);
function drawPlayers(){
  const i=STATS.find(s=>s[0]===stat)[2],q=$('pq').value.trim().toLowerCase();
  const L=PL.filter(x=>!q||(x.p[0]+' '+TM[x.t].nick+' '+x.t).toLowerCase().includes(q)).sort((x,y)=>y.p[i]-x.p[i]||y.p[2]-x.p[2]);
  const max=Math.max(1,...L.map(x=>x.p[i]));
  $('plist').innerHTML=L.length?L.map((x,n)=>{const p=x.p;return `<button class="pr" data-box="${x.k}" data-side="${x.home?'h':'a'}"><span class="rk">${n+1}</span>${bdg(x.t)}<span class="pi"><b>${esc(p[0])}</b><small>${x.home?'vs':'@'} ${esc(TM[x.o].nick)} · ${esc(G.find(g=>g.k===x.k).d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'}))} · ${p[2]} pts, ${p[3]} reb, ${p[4]} pd</small><i style="width:${Math.round(p[i]/max*100)}%;background:${TM[x.t].c}"></i></span><span class="big">${p[i]}</span></button>`}).join(''):'<div class="empty">Aucun joueur trouvé.</div>';
  $('pcount').textContent=`${PL.length} joueurs · ${Object.keys(BX).length} matchs du 11 au 14 décembre`;
}
drawPlayers();

/* ---- Navigation ---- */

const V={matchs:'Matchs',classement:'Classement',joueurs:'Joueurs',paris:'Europe',equipes:'Équipes'};
function route(){
  const v=V[location.hash.slice(1)]?location.hash.slice(1):'matchs';
  for(const k in V){$('v-'+k).hidden=k!==v;const t=$('t-'+k);if(k===v)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')}
  $('sub').textContent=v==='classement'?'Classement des conférences':v==='equipes'?'Toutes les équipes : NBA, Europe, France, Suisse':v==='joueurs'?'Stats des joueurs':v==='paris'?'EuroLigue, Betclic Élite, SB League et LNB suisse':'Résultats et programme';
  window.scrollTo(0,0);
}
function drawAll(){drawGames();drawTable();drawTeams()}
