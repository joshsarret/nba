// Jeux : match de rêve, lancers francs, quiz « qui fait mieux ? » — avec toutes les équipes de l'appli
(function(){
  const LN={nba:'NBA',el:'EuroLigue',be:'Betclic Élite',sb:'SB League',ch:'LNB'},LV={nba:1,el:.8,be:.68,sb:.52,ch:.42},BASE={nba:114,el:82,be:84,sb:80,ch:72};
  const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
  let POOL=null;
  const pool=()=>{if(POOL)return POOL;const a=T.map(t=>{const m=TM[t[0]];return{id:'nba|'+m.a,lg:'nba',n:m.city+' '+m.nick,s:m.a,c:m.c,w:m.w,l:m.l,p:(typeof SEA!=='undefined'&&SEA[m.a]?SEA[m.a].r:[])}});
    Object.keys(LG).forEach(k=>LG[k].tab.forEach(t=>{const n=t[0],E=typeof ESEA!=='undefined'?ESEA[k+'|'+n]:null;const p=E?E.r:(LG[k].roster&&LG[k].fav.includes(n)&&LG[k].roster.rows||[]);a.push({id:k+'|'+n,lg:k,n,s:ini(n),c:ecol(n),w:t[1],l:t[2],p})}));return POOL=a};
  const byId=id=>pool().find(t=>t.id===id);
  const B=(t,big)=>`<span class="bdg" style="background:${t.c}${big?';width:52px;height:52px;font-size:16px':''}">${esc(t.s)}</span>`;
  const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
  let raf=0,timers=[];const stop=()=>{cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[]};
  const later=(f,ms)=>timers.push(setTimeout(f,ms));
  const S=$('shb');
  const shell=(title,sub,body,back)=>{stop();S.innerHTML=`<div class="shh jh"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">${title}</h2><p>${sub}</p></div>${back?'<div style="padding:6px 10px 0"><button class="jback" id="jbk">‹ Tous les jeux</button></div>':''}${body}`;
    $('shx').onclick=()=>{stop();closeTeam()};if(back)$('jbk').onclick=home;S.scrollTop=0};
  function open(){lastFocus=document.activeElement;home();$('sheet').hidden=false;$('shx').focus()}
  function home(){shell('🎮 Jeux','Prends n’importe quelle équipe de l’appli : NBA, EuroLigue, Betclic Élite, SB League, LNB.',`<div class="jg">
    <button class="jc" id="j4" style="background:linear-gradient(135deg,#0b1d3a,#1d4ed8 60%,#f59e0b);color:#fff;border:0"><span class="ic" style="background:rgba(255,255,255,.15)">⭐</span><span><b>Ma Dream Team</b><small style="color:rgba(255,255,255,.85)">Collectionne joueurs et entraîneurs (NBA, Europe, France, Suisse), ouvre des packs, joue à l’entraînement et en ligne.</small></span></button>
    <button class="jc" id="j1"><span class="ic" style="background:#fff1e6">🏀</span><span><b>Match de rêve</b><small>Choisis 2 équipes, même de ligues différentes, et lance le match.</small></span></button>
    <button class="jc" id="j2"><span class="ic" style="background:#e9f8ef">🎯</span><span><b>Lancers francs</b><small>Prends ton équipe et un joueur. Tire au bon moment : 10 tirs.</small></span></button>
    <button class="jc" id="j3"><span class="ic" style="background:#eaf0ff">🧠</span><span><b>Qui fait mieux ?</b><small>Deux joueurs ou deux équipes : devine qui a les meilleurs chiffres.</small></span></button></div>
    <p class="jnote">Les matchs de rêve sont imaginaires, pour le fun. Le quiz utilise les vraies stats de l’appli.</p>`);
    $('j4').onclick=()=>window.DT&&DT.open();$('j1').onclick=()=>duel();$('j2').onclick=()=>ft();$('j3').onclick=()=>quiz()}
  // Choix d'une équipe
  function picker(title,cb,back){let lg='nba',q='';shell(title,'Touche une équipe pour la choisir.',`<div class="pk"><div class="chips" id="pkc"></div><input id="pkq" type="search" placeholder="Chercher une équipe" aria-label="Chercher une équipe"><div class="pkl" id="pkl"></div></div>`,false);
    S.querySelector('.shh').insertAdjacentHTML('afterend','<div style="padding:6px 10px 0"><button class="jback" id="pkb">‹ Retour</button></div>');$('pkb').onclick=back;
    const draw=()=>{$('pkc').innerHTML=Object.keys(LN).map(k=>`<button class="chip" data-k="${k}" aria-pressed="${k===lg}">${LN[k]}</button>`).join('');
      const L=pool().filter(t=>(q?true:t.lg===lg)&&t.n.toLowerCase().includes(q));
      $('pkl').innerHTML=L.map(t=>`<button data-id="${esc(t.id)}">${B(t)}${esc(t.n)}<small>${q?LN[t.lg]+' · ':''}${t.w}‑${t.l}</small></button>`).join('')||'<div class="empty">Aucune équipe.</div>'};
    draw();$('pkc').onclick=e=>{const b=e.target.closest('[data-k]');if(b){lg=b.dataset.k;draw()}};$('pkq').oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};
    $('pkl').onclick=e=>{const b=e.target.closest('[data-id]');if(b)cb(byId(b.dataset.id))}}
  // 1. Match de rêve
  let dA=null,dB=null;
  function duel(){const slot=(t,k)=>t?`<button class="slot on" data-s="${k}" style="background:linear-gradient(160deg,${t.c},#111)">${B(t,1)}<span>${esc(t.n)}</span><small>${LN[t.lg]} · ${t.w}‑${t.l}</small></button>`:`<button class="slot" data-s="${k}"><span style="font-size:30px">＋</span>Choisir une équipe</button>`;
    shell('🏀 Match de rêve','Match imaginaire, calculé à partir du bilan et du niveau de chaque ligue.',`<div class="vs">${slot(dA,'a')}<i>VS</i>${slot(dB,'b')}</div><button class="jgo" id="jgo" ${dA&&dB&&dA.id!==dB.id?'':'disabled'}>Lancer le match</button><div id="jres"></div>`,true);
    S.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>picker(b.dataset.s==='a'?'Équipe 1':'Équipe 2',t=>{if(b.dataset.s==='a')dA=t;else dB=t;duel()},duel));
    $('jgo').onclick=play}
  function play(){const a=dA,b=dB,str=t=>LV[t.lg]*((t.w+2)/(t.w+t.l+4));
    const pA=1/(1+Math.exp(-(str(a)-str(b))*7)),aWin=Math.random()<pA;
    const b0=(BASE[a.lg]+BASE[b.lg])/2,lose=Math.round(b0-rnd(2,12)),mg=1+Math.round(Math.abs(rnd(-1,1)+rnd(-1,1))*7+Math.abs(pA-.5)*22),win=lose+mg;
    const sA=aWin?win:lose,sB=aWin?lose:win;
    const split=s=>{const w=[0,0,0,0].map(()=>rnd(.21,.29)),tot=w.reduce((x,y)=>x+y);const q=w.map(x=>Math.floor(s*x/tot));q[3]+=s-q.reduce((x,y)=>x+y);return q};
    const qA=split(sA),qB=split(sB);
    const star=(t,s)=>{const P=t.p.filter(r=>r[1]>=2).slice(0,9);if(!P.length)return null;const wsum=P.reduce((x,r)=>x+Math.pow(r[2]+1,1.6),0);let x=Math.random()*wsum,r=P[0];for(const p of P){x-=Math.pow(p[2]+1,1.6);if(x<=0){r=p;break}}return[r[0],Math.max(4,Math.min(Math.round(s*.45),Math.round(r[2]*rnd(.8,1.6))))]};
    const stA=star(a,sA),stB=star(b,sB);
    $('jgo').disabled=true;$('jgo').textContent='Match en cours…';
    $('jres').innerHTML=`<div class="board"><div class="sc"><div class="nm">${B(a)}<br>${esc(a.n)}</div><div><span class="pts" id="pa">0</span><span class="pts" style="color:#fff;opacity:.5"> – </span><span class="pts" id="pb">0</span></div><div class="nm">${B(b)}<br>${esc(b.n)}</div></div>
      <div class="q"><span></span><span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span><span style="text-align:start;padding-left:6px">${esc(a.s)}</span>${qA.map((_,i)=>`<span id="qa${i}">–</span>`).join('')}<span style="text-align:start;padding-left:6px">${esc(b.s)}</span>${qB.map((_,i)=>`<span id="qb${i}">–</span>`).join('')}</div><div class="bst" id="jst">Entre-deux…</div></div>`;
    let cA=0,cB=0;const count=(el,from,to)=>{const t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/650);el.textContent=Math.round(from+(to-from)*k);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
    const lab=['1er quart-temps','Mi-temps','3e quart-temps','Fin du match'];
    qA.forEach((_,i)=>later(()=>{const nA=cA+qA[i],nB=cB+qB[i];count($('pa'),cA,nA);count($('pb'),cB,nB);cA=nA;cB=nB;$('qa'+i).textContent=qA[i];$('qb'+i).textContent=qB[i];$('jst').textContent=lab[i];try{navigator.vibrate&&navigator.vibrate(6)}catch(e){}
      if(i===3)later(()=>{const W=aWin?a:b,Ls=aWin?b:a;$('jst').innerHTML='';
        $('jres').insertAdjacentHTML('beforeend',`<div class="list"><div class="mini win" style="background:${W.c};color:#fff;border:0"><span style="font-size:22px">🏆</span><b>${esc(W.n)}</b> gagne ${Math.max(sA,sB)}–${Math.min(sA,sB)}</div>
        ${stA||stB?`<div class="lbl">Meilleurs marqueurs du match</div>${[[a,stA],[b,stB]].filter(x=>x[1]).map(([t,s])=>`<div class="mini">${B(t)}${esc(s[0])}<span class="s">${s[1]} pts</span></div>`).join('')}`:''}
        <p class="note" style="padding:0">Probabilité de victoire avant le match : ${esc(a.n)} ${Math.round(pA*100)} %, ${esc(b.n)} ${100-Math.round(pA*100)} %. Résultat imaginaire.</p></div>`);
        $('jgo').disabled=false;$('jgo').textContent='Rejouer';try{navigator.vibrate&&navigator.vibrate([20,40,20])}catch(e){}},500)},700+i*1100))}
  // 2. Lancers francs
  function ft(team,pl){if(!team)return picker('🎯 Ton équipe',t=>ft(t),home);
    const P=team.p.filter(r=>r[1]>=1).slice(0,10);
    if(pl===undefined&&P.length)return shell('🎯 Choisis ton tireur',esc(team.n),`<div class="pk"><div class="pkl">${P.map((r,i)=>`<button data-i="${i}">${B(team)}${esc(r[0])}<small>${String(r[2]).replace('.',',')} pts</small></button>`).join('')}<button data-i="-1">${B(team)}Un joueur de l’équipe</button></div></div>`,true),S.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>ft(team,+b.dataset.i>=0?P[+b.dataset.i][0]:null));
    const who=pl||'Ton joueur',key='cs-ft',best=store(key)||{};
    let shot=0,made=0,res=[],zone=.24+(window.CSW?CSW.ballBonus():0),pos=0,dir=1,speed=.9,lock=false,last=performance.now(),zs=.5-zone/2;
    shell('🎯 Lancers francs',`${esc(who)} · ${esc(team.n)}`,`<div class="big" id="fsc">0 / 10</div><div class="shots" id="fsh">${'<i></i>'.repeat(10)}</div>
      <div class="ftz" id="fz"><div class="gz" id="fg"></div><div class="cur" id="fc"></div></div><button class="jgo" id="fgo">Tirer !</button>
      <p class="jnote">Appuie quand le curseur est dans la zone verte (ou touche la barre, ou la barre d’espace). La zone rétrécit à chaque panier.<br>Record ${esc(team.n)} : <b id="fbest">${best[team.id]!=null?best[team.id]+' / 10':'aucun'}</b></p>`,true);
    const fg=$('fg'),fc=$('fc');const setZ=()=>{zs=rnd(.08,.92-zone);fg.style.left=zs*100+'%';fg.style.width=zone*100+'%'};setZ();
    const loop=n=>{if($('sheet').hidden){stop();return}const dt=Math.min(.05,(n-last)/1000);last=n;if(!lock){pos+=dir*speed*dt;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}fc.style.left=pos*100+'%'}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    const shoot=()=>{if(lock||shot>=10)return;lock=true;const ok=pos>=zs&&pos<=zs+zone;res.push(ok);if(ok){made++;zone=Math.max(.07,zone-.025);speed+=.12}
      const i=$('fsh').children[shot];i.className=ok?'y':'n';i.textContent=ok?'✓':'✗';shot++;$('fsc').textContent=made+' / '+shot;try{navigator.vibrate&&navigator.vibrate(ok?12:[30,30,30])}catch(e){}
      fg.style.background=ok?'':'#c53030';
      later(()=>{fg.style.background='';if(shot>=10){const rec=best[team.id]==null||made>best[team.id];if(rec){best[team.id]=made;store(key,best)}
        $('fsc').innerHTML=`${made} / 10 ${rec?'<span class="win" style="display:inline-block">🏆 Record !</span>':''}`;$('fbest').textContent=best[team.id]+' / 10';$('fgo').textContent='Rejouer';$('fgo').onclick=()=>ft(team,pl);return}
        setZ();lock=false},550)};
    $('fgo').onclick=shoot;$('fz').onclick=shoot;
    S.onkeydown=e=>{if(e.key===' '&&$('fgo')&&$('fgo').textContent==='Tirer !'){e.preventDefault();shoot()}}}
  // 3. Qui fait mieux ?
  function quiz(team){const key='cs-quiz';let streak=0,best=store(key)||0;
    const players=()=>{const L=[];pool().forEach(t=>t.p.forEach(r=>{if(r[1]>=3)L.push({t,n:r[0],g:r[1],pts:r[2],reb:r[3],ast:r[4]})}));return L};
    const PL=players();
    const q=()=>{const type=Math.random()<.65&&PL.length>10?'p':'t';
      if(type==='p'){const st=pick([['pts','points'],['reb','rebonds'],['ast','passes']]);let a,b,n=0;
        do{a=team?pick(PL.filter(x=>x.t.id===team.id).length?PL.filter(x=>x.t.id===team.id):PL):pick(PL);b=pick(PL.filter(x=>x.t.lg===a.t.lg||Math.random()<.3));n++}while((a.n===b.n||a[st[0]]===b[st[0]])&&n<50);
        return{txt:`Qui a la meilleure moyenne de <b>${st[1]}</b> par match ?`,o:[a,b].map(x=>({h:`${B(x.t)}<span>${esc(x.n)}</span><small>${esc(x.t.n)}</small>`,v:x[st[0]],f:String(x[st[0]].toFixed(1)).replace('.',',')}))}}
      const lgs=team?[team.lg]:Object.keys(LN);const lg=pick(lgs);const L=pool().filter(t=>t.lg===lg);let a,b,n=0;
      do{a=team&&Math.random()<.7?team:pick(L);b=pick(L);n++}while((a.id===b.id||a.w/(a.w+a.l||1)===b.w/(b.w+b.l||1))&&n<50);
      const pc=t=>t.w/((t.w+t.l)||1);
      return{txt:`Quelle équipe a le meilleur <b>% de victoires</b> en ${LN[lg]} ?`,o:[a,b].map(x=>({h:`${B(x,1)}<span>${esc(x.n)}</span><small>${LN[x.lg]}</small>`,v:pc(x),f:`${x.w}‑${x.l}`}))}};
    const round=()=>{const Q=q();shell('🧠 Qui fait mieux ?',team?`Questions autour de ${esc(team.n)}`:'Toutes les équipes de l’appli',`<div class="big" style="font-size:22px;font-family:Barlow,sans-serif;font-weight:700">${Q.txt}</div>
      <div class="qz">${Q.o.map((o,i)=>`<button data-i="${i}">${o.h}<span class="val" id="qv${i}"></span></button>`).join('')}</div>
      <div class="big" id="qs" style="font-size:20px">Série : ${streak} · Record : ${best}</div><div id="qn"></div>
      <div style="padding:0 16px 16px"><button class="jback" id="qt">${team?'Changer d’équipe':'Choisir mon équipe pour les questions'}</button></div>`,true);
      $('qt').onclick=()=>picker('🧠 Ton équipe',t=>quiz(t),()=>quiz(team));
      let done=false;S.querySelectorAll('.qz [data-i]').forEach(b=>b.onclick=()=>{if(done)return;done=true;const i=+b.dataset.i,j=1-i,ok=Q.o[i].v>Q.o[j].v;
        Q.o.forEach((o,k)=>$('qv'+k).textContent=o.f);const bs=S.querySelectorAll('.qz [data-i]');bs[Q.o[0].v>Q.o[1].v?0:1].classList.add('ok');if(!ok)b.classList.add('ko');
        try{navigator.vibrate&&navigator.vibrate(ok?12:[30,30,30])}catch(e){}
        if(ok){streak++;if(streak>best){best=streak;store(key,best)}$('qs').textContent=`✅ Bien joué ! Série : ${streak} · Record : ${best}`;later(round,1100)}
        else{$('qs').textContent=`❌ Raté ! Série finie à ${streak} · Record : ${best}`;$('qn').innerHTML='<button class="jgo" id="qr">Rejouer</button>';$('qr').onclick=()=>quiz(team)}})};
    round()}
  // Bouton « Jeux » dans l'en-tête
  const top=document.querySelector('header .top');if(top){const b=document.createElement('button');b.className='jbtn';b.type='button';b.setAttribute('aria-label','Jeux');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r="1" fill="currentColor"/><circle cx="18" cy="13.5" r="1" fill="currentColor"/></svg>Jeux';b.onclick=open;top.append(b)}
})();
