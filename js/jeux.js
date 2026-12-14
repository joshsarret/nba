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
    <button class="jc" id="j4" style="background:linear-gradient(135deg,#0b1d3a,#1d4ed8 60%,#f59e0b);color:#fff;border:0"><span class="ic" style="background:rgba(255,255,255,.15)">⭐</span><span><b>Ma Dream Team</b><small style="color:rgba(255,255,255,.85)">Collectionne joueurs et entraîneurs (NBA, Europe, France, Suisse), ouvre des packs, joue à l’entraînement et en ligne.</small><em class="jrw">🏆 +15 à +25 pts par victoire</em></span></button>
    <button class="jc" id="j1"><span class="ic" style="background:#fff1e6">🏀</span><span><b>Match de rêve</b><small>Choisis 2 équipes, même de ligues différentes, et lance le match.</small></span></button>
    <button class="jc" id="j2"><span class="ic" style="background:#e9f8ef">🎯</span><span><b>Lancers francs</b><small>Prends ton équipe et un joueur. Tire au bon moment : 10 tirs.</small><em class="jrw">💰 +200 pts par panier</em></span></button>
    <button class="jc" id="j3"><span class="ic" style="background:#eaf0ff">🧠</span><span><b>Qui fait mieux ?</b><small>Deux joueurs ou deux équipes : devine qui a les meilleurs chiffres.</small><em class="jrw">🎯 Compte pour les défis du jour</em></span></button></div>
    <button class="dfc" id="jdf" type="button" style="margin:4px 16px 0;width:calc(100% - 32px)"></button><p class="jnote">Les matchs de rêve sont imaginaires, pour le fun. Le quiz utilise les vraies stats de l’appli.</p>`);
    {const c=document.querySelector('main .dfc');if(c&&$('jdf')){$('jdf').innerHTML=c.innerHTML;$('jdf').className=c.className;$('jdf').onclick=()=>window.CSDEFIS&&CSDEFIS.open()}else if($('jdf'))$('jdf').remove()}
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
  function play(){window.CSEVT&&CSEVT('duel',1);const a=dA,b=dB,str=t=>LV[t.lg]*((t.w+2)/(t.w+t.l+4));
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

  // Terrain des lancers francs : vue d'en haut, raquette aux couleurs de l'équipe, joueurs alignés, arbitre, panier
  const BALLC={or:'#f5b301',feu:'#ff7a00',glace:'#7dd3fc',arc:'#a855f7',nba:'#ee6a1a',ch:'#da291c',fr:'#2563eb',neon:'#22c55e',lave:'#f97316',gal:'#7c3aed',dia:'#a5f3fc'};
  const ballCol=()=>{const k=[...document.body.classList].find(c=>c.startsWith('ball-'));return(k&&BALLC[k.slice(5)])||'#e8711c'};
  const light=c=>{const m=/^#?([0-9a-f]{6})$/i.exec(c||'');if(!m)return false;const n=parseInt(m[1],16);return((n>>16&255)*299+(n>>8&255)*587+(n&255)*114)/1000>150};
  const fig=(x,y,jc,num,o={})=>{const s=o.s||1,sk=o.sk||'#7a4a2a',nc=light(jc)?'#111':'#fff',cr=o.crouch?7:0,ref=o.ref;
    return `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="1" rx="11" ry="3" fill="rgba(0,0,0,.25)"/>
      <rect x="-6" y="${-26+cr}" width="5" height="${26-cr}" rx="2" fill="${ref?'#1f2937':sk}"/><rect x="1" y="${-26+cr}" width="5" height="${26-cr}" rx="2" fill="${ref?'#1f2937':sk}"/>
      <rect x="-8" y="-3" width="8" height="4" rx="2" fill="${o.shoe||'#f1f5f9'}"/><rect x="1" y="-3" width="8" height="4" rx="2" fill="${o.shoe||'#f1f5f9'}"/>
      ${ref?'':`<rect x="-8.5" y="${-39+cr}" width="17" height="15" rx="3" fill="${jc}"/>`}
      <rect x="-9" y="${-63+cr*1.6}" width="18" height="26" rx="4" fill="${ref?'#d1d5db':jc}" ${ref?'stroke="#111" stroke-width="1"':''}/>
      ${ref?'':`<text x="0" y="${-45+cr*1.6}" text-anchor="middle" font-size="10" font-weight="800" font-family="Barlow Condensed,system-ui,sans-serif" fill="${nc}">${num}</text>`}
      ${o.crouch?`<path d="M-9 ${-58+cr*1.6} L-12 ${-30+cr}" stroke="${sk}" stroke-width="3.5" stroke-linecap="round"/><path d="M9 ${-58+cr*1.6} L12 ${-30+cr}" stroke="${sk}" stroke-width="3.5" stroke-linecap="round"/>`
        :o.arms==='up'?`<path d="M-8 -60 L-14 -84 L-10 -95" stroke="${sk}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 -60 L2 -86 L-4 -96" stroke="${sk}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
        :`<path d="M-9 -60 L-12 -38" stroke="${sk}" stroke-width="3.5" stroke-linecap="round"/><path d="M9 -60 L12 -38" stroke="${sk}" stroke-width="3.5" stroke-linecap="round"/>`}
      <circle cx="0" cy="${-70+cr*1.6}" r="6.5" fill="${sk}"/>
      ${o.hair===1?`<path d="M-6.6 ${-71+cr*1.6} A6.6 6.6 0 0 1 6.6 ${-71+cr*1.6} Z" fill="#1a120c"/>`:o.hair===2?`<rect x="-6.8" y="${-74+cr*1.6}" width="13.6" height="3" rx="1.5" fill="${o.band||'#fff'}"/>`:o.hair===3?`<path d="M-7 ${-70+cr*1.6} A7 7.5 0 0 1 7 ${-70+cr*1.6} L7 ${-73+cr*1.6} A7 6 0 0 0 -7 ${-73+cr*1.6} Z" fill="#c8a165"/>`:''}
      ${o.sleeve?`<rect x="-15.5" y="-86" width="4" height="14" rx="2" transform="rotate(-14 -13 -79)" fill="${o.sleeve}"/>`:''}</g>`};
  function court(team,who){const col=team.c||'#f26b1d',opp=light(col)?'#1e3a8a':'#f8fafc',sk=['#7a4a2a','#a86b45','#5b3a26','#e0b18f'];
    const crowd=Array.from({length:70},(_,i)=>`<circle cx="${(i*5.9+((i*37)%7))%400}" cy="${6+((i*13)%3)*7}" r="3.2" fill="${['#2b2b38','#3b3346','#4a3b3b','#293a4a'][i%4]}"/>`).join('');
    const nm=String(who||'').split(' ').slice(-1)[0].toUpperCase();
    const h=Math.abs([...String(who||'x')].reduce((a,c)=>(a*31+c.charCodeAt(0))|0,7));
    return `<div class="ftcw" id="ftcourtw"><svg class="ftcourt" viewBox="0 0 400 250" role="img" aria-label="Terrain : ${esc(who)} au lancer franc">
      <defs><linearGradient id="ftw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3b67e"/><stop offset="1" stop-color="#c98f52"/></linearGradient>
        <pattern id="ftp" width="400" height="9" patternUnits="userSpaceOnUse"><rect width="400" height="9" fill="url(#ftw)"/><path d="M0 8.5H400" stroke="rgba(120,70,30,.18)"/></pattern>
        <radialGradient id="ftbg" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="250" fill="url(#ftp)"/>
      <rect width="400" height="26" fill="#1c1a24"/><g id="ftcrowd">${crowd}</g><rect y="26" width="400" height="4" fill="${col}"/>
      <path d="M0 236 H400" stroke="#fff" stroke-width="2" opacity=".8"/><path d="M22 30 V250" stroke="#fff" stroke-width="2.5" opacity=".9"/>
      <polygon points="22,112 246,120 246,206 22,218" fill="${col}" opacity=".92" stroke="#fff" stroke-width="2.5"/>
      <path d="M246 120 A34 43 0 0 1 246 206" fill="none" stroke="#fff" stroke-width="2.5"/>
      <path d="M246 120 A34 43 0 0 0 246 206" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="7 6" opacity=".85"/>
      ${[70,110,150,195].map(x=>`<path d="M${x} ${113+x*.036} v-6 M${x} ${217-x*.046} v6" stroke="#fff" stroke-width="3"/>`).join('')}
      <rect x="26" y="38" width="5" height="62" rx="2" fill="#94a3b8"/><rect x="31" y="44" width="5" height="42" rx="1" fill="#f8fafc" stroke="#cbd5e1"/>
      <path d="M36 84 H48" stroke="#64748b" stroke-width="2.5"/>
      <ellipse cx="62" cy="86" rx="15" ry="4.5" fill="none" stroke="#e8590c" stroke-width="2.4" stroke-dasharray="0 23.5 30 40" />
      ${fig(44,246,'#d1d5db','',{ref:1,s:.82,sk:sk[3],shoe:'#111'})}
      ${fig(112,118,opp,7,{s:.88,sk:sk[0]})}${fig(152,119,col,31,{s:.88,sk:sk[2]})}${fig(198,121,opp,22,{s:.88,sk:sk[1]})}
      ${fig(122,232,opp,50,{s:1.02,crouch:1,sk:sk[2]})}${fig(176,230,col,25,{s:1.02,crouch:1,sk:sk[0]})}
      <g id="ftsh">${fig(292,176,col,h%56,{s:.97+(h%6)*.03,arms:'up',sk:sk[h%4],hair:(h>>3)%4,band:(h>>5)%2?'#fff':col,shoe:['#f1f5f9','#111827','#ef4444','#facc15',col][(h>>7)%5],sleeve:(h>>9)%3===0?((h>>11)%2?'#111827':'#fff'):''})}</g>
      <text x="292" y="194" text-anchor="middle" font-size="11" font-weight="800" font-family="Barlow Condensed,system-ui,sans-serif" fill="#1a0d04" opacity=".75">${esc(nm)}</text>
      <g id="ftball" transform="translate(283,74)"><circle r="6.5" fill="${ballCol()}" stroke="#3b1d07" stroke-width="1"/><path d="M-6.5 0H6.5M0 -6.5V6.5M-4.5 -4.6Q0 0 -4.5 4.6M4.5 -4.6Q0 0 4.5 4.6" stroke="#3b1d07" stroke-width=".8" fill="none"/><circle r="6.5" fill="url(#ftbg)"/></g>
      <g id="ftnet"><path d="M47 86 L52 106 L72 106 L77 86 M52 86 L56 106 M62 86 V106 M72 86 L68 106 M49 94 H75 M51 101 H73" stroke="#f8fafc" stroke-width="1.1" fill="none" opacity=".95"/></g>
      <ellipse cx="62" cy="86" rx="15" ry="4.5" fill="none" stroke="#f76707" stroke-width="2.6" stroke-dasharray="25 100"/>
      <text id="ftmsg" x="200" y="70" text-anchor="middle" font-size="30" font-weight="800" font-family="Barlow Condensed,system-ui,sans-serif" fill="#fff" stroke="#1a0d04" stroke-width="1.2" opacity="0"></text>
    </svg></div>`}
  // Animation du tir : la balle part des mains du tireur, entre dans le panier (filet qui bouge) ou rebondit sur le cercle
  function throwBall(ok,o={}){const b=$('ftball'),net=$('ftnet'),msg=$('ftmsg'),svg=b&&b.ownerSVGElement;if(!b)return;
    const sh=$('ftsh');if(sh){sh.classList.remove('jump');void sh.getBBox();sh.classList.add('jump')}let fr=0;
    const trail=(x,y)=>{if(!o.fire||!svg||fr++%2)return;const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',5);c.setAttribute('class','fttrail');svg.insertBefore(c,b);setTimeout(()=>c.remove(),450)};
    const P0=[283,74],C=[172,-34],E=ok?[62,84]:[71,82],T=820,t0=performance.now();
    const put=(x,y,r)=>b.setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(0)})`);
    const show=(t,c)=>{msg.textContent=t;msg.setAttribute('fill',c);msg.style.transition='none';msg.setAttribute('opacity',1);msg.style.transform='scale(1)'};
    const fly=n=>{if(!$('ftball'))return;const t=Math.min(1,(n-t0)/T),u=1-t,x=u*u*P0[0]+2*u*t*C[0]+t*t*E[0],y=u*u*P0[1]+2*u*t*C[1]+t*t*E[1];put(x,y,-t*600);trail(x,y);if(t<1)return requestAnimationFrame(fly);
      const t1=performance.now();
      const cr=$('ftcrowd');if(cr){cr.classList.remove('cheer','sad');void cr.getBBox();cr.classList.add(ok?'cheer':'sad')}
      if(ok){SFX.swish();if(o.perfect)SFX.perfect();SFX.crowd(o.fire?.2:.12);show(o.perfect?'PARFAIT !':'PANIER !',o.perfect?'#fde047':'#fff');const drop=m=>{if(!$('ftball'))return;const k=Math.min(1,(m-t1)/260);put(62,84+k*32,-600-k*90);net.style.transform=`scaleY(${1+Math.sin(k*Math.PI)*.28})`;if(k<1)requestAnimationFrame(drop);else{net.style.transform='';b.style.opacity=0}};requestAnimationFrame(drop)}
      else{SFX.clank();show('RATÉ','#fecaca');const bo=m=>{if(!$('ftball'))return;const k=Math.min(1,(m-t1)/480),u2=1-k;put(u2*u2*71+2*u2*k*118+k*k*150,u2*u2*82+2*u2*k*30+k*k*150,-600+k*300);if(k<1)requestAnimationFrame(bo);else b.style.opacity=0};requestAnimationFrame(bo)}};
    b.style.opacity=1;requestAnimationFrame(fly)}
  function resetBall(){const b=$('ftball'),msg=$('ftmsg');if(b){b.setAttribute('transform','translate(283,74)');b.style.opacity=1}if(msg)msg.setAttribute('opacity',0)}
  function ft(team,pl){if(!team)return picker('🎯 Ton équipe',t=>ft(t),home);
    const P=team.p.filter(r=>r[1]>=1).slice(0,10);
    if(pl===undefined&&P.length)return shell('🎯 Choisis ton tireur',esc(team.n),`<div class="pk"><div class="pkl">${P.map((r,i)=>`<button data-i="${i}">${B(team)}${esc(r[0])}<small>${String(r[2]).replace('.',',')} pts</small></button>`).join('')}<button data-i="-1">${B(team)}Un joueur de l’équipe</button></div></div>`,true),S.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>ft(team,+b.dataset.i>=0?P[+b.dataset.i][0]:null));
    const who=pl||'Ton joueur',key='cs-ft',best=store(key)||{};
    let shot=0,made=0,pts=0,streak=0,bestStreak=0,perfects=0,zone=.24+(window.CSW?CSW.ballBonus():0),pos=0,dir=1,speed=.9,lock=false,last=performance.now(),zs=.5-zone/2;
    const prev=best[team.id];let earned=0,lost=0;
    // Tir raté : −50 pts (jamais en dessous de 0)
    const penal=n=>{const k=Math.max(0,Math.min(n,window.CSW?CSW.bal():0));if(k&&window.CSW)CSW.spend(k);lost+=k;return k};
    // Points gagnés pour acheter des joueurs : 200 par panier, 250 si PARFAIT, bonus en fin de partie ; plafond de 3000 par jour
    const CAP=3000,today=new Date().toISOString().slice(0,10);
    const bank=n=>{const d=best.__day&&best.__day.d===today?best.__day:{d:today,n:0};const g=Math.max(0,Math.min(n,CAP-d.n));if(!g)return 0;d.n+=g;best.__day=d;store(key,best);earned+=g;if(window.CSW&&CSW.earn)CSW.earn(g);return g};
    shell('🎯 Lancers francs',`${esc(who)} · ${esc(team.n)}`,`<div class="fthud"><div><small>Points</small><b id="fpts">0</b></div><div class="ftmid"><div class="shots" id="fsh">${'<i></i>'.repeat(10)}</div><span id="fstreak" class="ftstreak"></span></div><div><small>Record</small><b id="fbest">${prev!=null?prev+'/10':'–'}</b></div><button class="ftsnd" id="fsnd" type="button" aria-label="Son">${SFX.on()?'🔊':'🔇'}</button></div>
      <div class="ftwalw"><span class="ftwal" id="fwal" title="Ta cagnotte pour acheter des joueurs">💰 <b id="fwalv">${window.CSW?CSW.bal():0}</b> pts</span></div>
      ${court(team,who)}
      <div class="ftz" id="fz"><div class="gz" id="fg"></div><div class="cur" id="fc"></div></div><button class="jgo ftgo" id="fgo">Tirer !</button>
      <p class="jnote">Tire quand le ballon est dans la zone verte. <b>Au centre = PARFAIT</b>. <b>3 paniers de suite = 🔥 EN FEU</b> : score ×2.<br>💰 Chaque panier te rapporte <b>200 pts</b> (250 si PARFAIT), chaque tir raté te coûte <b>50 pts</b> pour acheter des joueurs dans les packs de la Dream Team.</p>`,true);
    const fg=$('fg'),fc=$('fc');const setZ=()=>{zs=rnd(.08,.92-zone);fg.style.left=zs*100+'%';fg.style.width=zone*100+'%'};setZ();
    $('fsnd').onclick=e=>{e.stopPropagation();SFX.toggle();$('fsnd').textContent=SFX.on()?'🔊':'🔇'};
    const loop=n=>{if($('sheet').hidden){stop();return}const dt=Math.min(.05,(n-last)/1000);last=n;if(!lock){pos+=dir*speed*dt;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}fc.style.left=pos*100+'%'}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    // Petit compteur de la cagnotte : le nombre défile jusqu'au nouveau total
    const walTo=ok=>{const v=$('fwalv'),fw=$('fwal');if(!v||!window.CSW)return;const from=+v.textContent||0,to=CSW.bal(),t0=performance.now();fw.classList.remove('up','down');void fw.offsetWidth;if(to!==from)fw.classList.add(to>from?'up':'down');
      const st=n=>{const k=Math.min(1,(n-t0)/600);v.textContent=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));if(k<1&&$('fwalv'))requestAnimationFrame(st)};requestAnimationFrame(st)};
    const pop=(t,cls)=>{const c=$('ftcourtw');if(!c)return;const d=document.createElement('div');d.className='ftpop '+(cls||'');d.textContent=t;c.append(d);setTimeout(()=>d.remove(),1100)};
    const shoot=()=>{if(lock||shot>=10)return;lock=true;const ok=pos>=zs&&pos<=zs+zone,perfect=ok&&Math.abs(pos-(zs+zone/2))<=zone*.17;
      if(ok){made++;streak++;bestStreak=Math.max(bestStreak,streak);if(perfect)perfects++;window.CSEVT&&CSEVT('ft_made',1);if(perfect)window.CSEVT&&CSEVT('ft_perfect',1);window.CSEVT&&CSEVT('ft_streak',streak);const fire=streak>=3,gain=(perfect?15:10)*(fire?2:1);pts+=gain;zone=Math.max(.07,zone-.025);speed+=.12;
        const coins=bank(perfect?250:200);
        later(()=>{pop('+'+gain,perfect?'gold':'');if(streak===3)pop('🔥 EN FEU !','fire');if(coins)pop('+'+coins+' 💰','coin')},760)}
      else{streak=0;const pl=penal(50);if(pl)later(()=>pop('−'+pl+' 💰','loss'),760)}
      const i=$('fsh').children[shot];i.className=ok?(perfect?'y p':'y'):'n';i.textContent=ok?(perfect?'★':'✓'):'✗';shot++;
      try{navigator.vibrate&&navigator.vibrate(ok?(perfect?[12,40,12]:12):[30,30,30])}catch(e){}
      fg.style.background=ok?'':'#c53030';SFX.shoot();throwBall(ok,{fire:streak>=3,perfect});
      later(()=>{$('fpts').textContent=pts;$('fpts').classList.remove('bump');void $('fpts').offsetWidth;$('fpts').classList.add('bump');
        const st=$('fstreak');st.textContent=streak>=3?`🔥 ×2 · ${streak} de suite`:streak>=2?`${streak} de suite`:'';st.className='ftstreak'+(streak>=3?' on':'');
        const w=$('ftcourtw');if(w)w.classList.toggle('fire',streak>=3);walTo(ok)},800);
      later(()=>{fg.style.background='';if(shot<10){resetBall();setZ();lock=false;return}finish()},1350)};
    function finish(){const rec=prev==null||made>prev;if(rec){best[team.id]=made}
      store(key,best);const bonus=bank((made===10?500:0)+(rec&&prev!=null?200:0));const full=(best.__day&&best.__day.d===today?best.__day.n:0)>=CAP;
      const stars=made>=9?3:made>=7?2:made>=5?1:0;
      const msg=made===10?'Sans faute ! Incroyable 🤯':stars===3?'Énorme série !':stars===2?'Très solide !':stars===1?'Pas mal, tu peux faire mieux !':'Ça arrive aux meilleurs… rejoue !';
      $('fz').style.display='none';$('fgo').remove();
      const w=$('ftcourtw');w.classList.remove('fire');
      w.insertAdjacentHTML('afterend',`<div class="ftend"><div class="ftstars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}" style="animation-delay:${k*.18}s">★</span>`).join('')}</div>
        <h3>${msg}</h3>${rec?`<div class="win" style="display:inline-block;margin:4px 0">🏆 Nouveau record avec ${esc(team.n)} !</div>`:''}
        <div class="ftsum"><div><b>${made}/10</b><small>paniers</small></div><div><b>${pts}</b><small>points</small></div><div><b>${perfects}</b><small>parfaits</small></div><div><b>${bestStreak}</b><small>meilleure série</small></div></div>
        <div class="ftcoin">💰 <b>+${earned} pts</b> gagnés${bonus?` (dont ${bonus} de bonus)`:''}${lost?` · <b style="color:#b91c1c">−${lost} pts</b> perdus`:''} · tu as <b>${window.CSW?CSW.bal():0} pts</b>${full?'<br><small>Cagnotte du jour pleine (3000 pts) : reviens demain pour en gagner plus !</small>':''}</div>
        <button class="jgo" id="fagain">🔁 Rejouer</button><button class="jgo ftbuy" id="fbuy">🎁 Acheter des joueurs (packs)</button><div class="ftalt"><button class="chip" id="fplayer">Autre joueur</button><button class="chip" id="fteam">Autre équipe</button></div></div>`);
      $('fagain').onclick=()=>ft(team,pl);$('fbuy').onclick=()=>{stop();if(window.DT){DT.open();setTimeout(()=>{const b=document.querySelector('#shb [data-v="packs"]');if(b)b.click()},60)}};$('fplayer').onclick=()=>ft(team);$('fteam').onclick=()=>ft();
      $('fbest').textContent=best[team.id]+'/10';
      if(stars>=2||rec){SFX.cheer();confetti()}else SFX.end();
      try{navigator.vibrate&&navigator.vibrate(stars>=2?[20,60,20,60,40]:30)}catch(e){}}
    $('fgo').onclick=shoot;$('fz').onclick=shoot;
    S.onkeydown=e=>{if(e.key===' '&&$('fgo')&&$('fgo').textContent==='Tirer !'){e.preventDefault();shoot()}}}
  // Confettis de fin de partie
  function confetti(){const c=$('ftcourtw');if(!c)return;const cols=['#f26b1d','#facc15','#22c55e','#3b82f6','#ec4899','#fff'];
    for(let k=0;k<40;k++){const d=document.createElement('i');d.className='ftconf';d.style.left=Math.random()*100+'%';d.style.background=cols[k%cols.length];d.style.animationDelay=Math.random()*.4+'s';d.style.setProperty('--dx',(Math.random()*120-60)+'px');d.style.setProperty('--r',(Math.random()*720-360)+'deg');c.append(d);setTimeout(()=>d.remove(),2200)}}
  // Petits sons de match (générés par le navigateur, aucun fichier) : tir, filet, cercle, public. Coupables avec 🔊.
  const SFX=(()=>{let ac=null;const K='cs-sfx';
    const on=()=>{if(window.CSAUDIO&&CSAUDIO.mine())return false;try{return localStorage.getItem(K)!=='0'}catch(e){return true}};
    const ctx=()=>{if(!on())return null;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}};
    const noise=(a,dur,f,q,vol,att=.01)=>{const b=a.createBuffer(1,a.sampleRate*dur,a.sampleRate),d=b.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1;
      const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=b;fl.type='bandpass';fl.frequency.value=f;fl.Q.value=q;const t=a.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl).connect(g).connect(a.destination);s.start()};
    const tone=(a,f,dur,vol,type='sine',when=0)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+when;o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur)};
    return{on,toggle(){try{localStorage.setItem(K,on()?'0':'1')}catch(e){}},
      shoot(){const a=ctx();if(a)noise(a,.12,900,1.2,.12)},
      swish(){const a=ctx();if(a)noise(a,.35,3200,.8,.28,.02)},
      clank(){const a=ctx();if(a){tone(a,520,.35,.18,'triangle');tone(a,1190,.25,.08,'square')}},
      perfect(){const a=ctx();if(a){tone(a,880,.18,.12);tone(a,1320,.3,.1,'sine',.09)}},
      crowd(vol){const a=ctx();if(a)noise(a,1.3,1100,.5,vol||.12,.25)},
      cheer(){const a=ctx();if(a){noise(a,2.2,1000,.4,.2,.3);[523,659,784,1047].forEach((f,k)=>tone(a,f,.3,.08,'triangle',k*.12))}},
      end(){const a=ctx();if(a){tone(a,440,.25,.08,'triangle');tone(a,330,.35,.08,'triangle',.2)}},
      pack(gold){const a=ctx();if(!a)return;noise(a,.5,2400,.7,.12,.05);[392,523,659].forEach((f,k)=>tone(a,f,.25,.07,'triangle',.25+k*.1));if(gold){[784,988,1175,1568].forEach((f,k)=>tone(a,f,.4,.09,'sine',.6+k*.09));noise(a,1.6,1000,.4,.14,.3)}}}})();
  window.CSSFX=SFX;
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
        if(ok){streak++;window.CSEVT&&CSEVT('quiz_ok',1);if(streak>best){best=streak;store(key,best)}$('qs').textContent=`✅ Bien joué ! Série : ${streak} · Record : ${best}`;later(round,1100)}
        else{$('qs').textContent=`❌ Raté ! Série finie à ${streak} · Record : ${best}`;$('qn').innerHTML='<button class="jgo" id="qr">Rejouer</button>';$('qr').onclick=()=>quiz(team)}})};
    round()}
  // Bouton « Jeux » dans l'en-tête
  const top=document.querySelector('header .top');if(top){const b=document.createElement('button');b.className='jbtn';b.type='button';b.setAttribute('aria-label','Jeux');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r="1" fill="currentColor"/><circle cx="18" cy="13.5" r="1" fill="currentColor"/></svg>Jeux';b.onclick=open;top.append(b)}
})();
