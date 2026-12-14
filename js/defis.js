// Cadeau du jour (série de jours) et défis du jour : des raisons de revenir jouer chaque jour
(function(){
  const K='cs-daily';
  const ld=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')}catch(e){return{}}};
  const sv=()=>{try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}};
  const day=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return day(d)};
  const GIFT=[100,150,200,300,400,500,1000];
  // Défis possibles ; 3 sont tirés chaque jour (les mêmes pour tout le monde ce jour-là)
  const POOL=[
    {id:'ft_made',ic:'🎯',t:'Marque 10 lancers francs',n:10,r:300,go:'ft'},
    {id:'ft_perfect',ic:'⭐',t:'Réussis 3 tirs PARFAIT aux lancers francs',n:3,r:300,go:'ft'},
    {id:'ft_streak',ic:'🔥',t:'Enchaîne 5 lancers francs de suite',n:5,r:400,go:'ft',max:1},
    {id:'dt_win',ic:'🏆',t:'Gagne 2 matchs avec ta Dream Team',n:2,r:300,go:'dt'},
    {id:'dt_pack',ic:'🎁',t:'Ouvre un pack de joueurs',n:1,r:150,go:'pack'},
    {id:'prono',ic:'🔮',t:'Fais 3 pronos',n:3,r:200,go:'prono',uniq:1},
    {id:'quiz_ok',ic:'🧠',t:'Donne 5 bonnes réponses au quiz',n:5,r:200,go:'quiz'},
    {id:'duel',ic:'🏀',t:'Lance un match de rêve',n:1,r:100,go:'duel'}];
  let D=ld();
  const pickToday=d=>{let h=[...d].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);const L=POOL.slice(),out=[];
    while(out.length<3){const i=h%L.length;out.push(L.splice(i,1)[0].id);h=Math.floor(h/7)+13*out.length}return out};
  const fresh=()=>{const t=day();if(D.d!==t){D={d:t,streak:D.streak||0,last:D.last||'',gift:false,ids:pickToday(t),p:{},seen:{},claimed:{}};sv()}};
  fresh();
  const M=()=>D.ids.map(id=>POOL.find(m=>m.id===id)).filter(Boolean);
  const done=m=>(D.p[m.id]||0)>=m.n;
  const ready=()=>M().filter(m=>done(m)&&!D.claimed[m.id]).length+(D.gift?0:1);
  const nextStreak=()=>D.last===day()?D.streak:D.last===yesterday()?D.streak+1:1;
  const toast=t=>{document.querySelectorAll('.toast.dft').forEach(x=>x.remove());const d=document.createElement('div');d.classList.add('dft');d.classList.add('toast');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2600)};
  const earn=n=>{if(window.CSW&&CSW.earn)CSW.earn(n)};

  // Les jeux signalent ce qui se passe : CSEVT('ft_made'), CSEVT('prono',1,idDuMatch)…
  window.CSEVT=(id,n=1,key)=>{fresh();const m=POOL.find(x=>x.id===id);if(!m||!D.ids.includes(id))return;
    const was=done(m);
    if(m.uniq&&key){D.seen[id]=D.seen[id]||[];if(D.seen[id].includes(key))return;D.seen[id].push(key);D.p[id]=D.seen[id].length}
    else if(m.max)D.p[id]=Math.max(D.p[id]||0,n);else D.p[id]=(D.p[id]||0)+n;
    sv();if(!was&&done(m)){toast(`✅ Défi réussi : ${m.t} ! Va chercher tes ${m.r} pts 🎁`);try{navigator.vibrate&&navigator.vibrate([20,50,20])}catch(e){}}
    drawCard()};

  // Carte sur l'onglet Matchs
  const card=document.createElement('button');card.className='dfc';card.type='button';
  const anchor=document.querySelector('.prc')||$('games');if(anchor)anchor.parentNode.insertBefore(card,anchor);
  function drawCard(){fresh();const ok=M().filter(done).length,r=ready();
    card.innerHTML=`<span class="em">${r?'🎁':'🎯'}</span><span><b>Défis du jour · ${ok}/3</b><small>${!D.gift?`Cadeau du jour à récupérer · jour ${nextStreak()} 🔥`:r?`${r} récompense${r>1?'s':''} à récupérer !`:D.streak>1?`Série : ${D.streak} jours de suite 🔥 · reviens demain`:'Réussis les défis pour gagner des points'}</small></span>${r?`<span class="dfdot">${r}</span>`:'<span class="go2">›</span>'}`;
    card.classList.toggle('hot',!!r)}

  function go(where){if(where==='ft'||where==='quiz'||where==='duel'){const j=document.querySelector('.jbtn');if(j){j.click();setTimeout(()=>{const map={ft:'#j2',quiz:'#j3',duel:'#j1'};const b=document.querySelector(map[where]);if(b)b.click()},80)}}
    else if(where==='dt'||where==='pack'){if(window.DT){DT.open();if(where==='pack')setTimeout(()=>{const b=document.querySelector('#shb [data-v="packs"]');if(b)b.click()},80)}}
    else if(where==='prono'){closeTeam();const c=document.querySelector('.prc');if(c)c.click()}}

  function open(){lastFocus=document.activeElement;draw();$('sheet').hidden=false;$('shx').focus()}
  function draw(){fresh();const ns=nextStreak(),S=$('shb');
    S.innerHTML=`<div class="shh" style="background:linear-gradient(135deg,#7c2d12,#ea580c 55%,#facc15)"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">🎯 Défis du jour</h2><p>Reviens chaque jour : cadeau qui grossit avec ta série, et 3 nouveaux défis.</p></div>
      <div class="list">
        <div class="lbl">🎁 Cadeau du jour</div>
        <div class="dfgift">${GIFT.map((g,i)=>{const dn=i+1,cur=Math.min(ns,7);const st=D.gift?(dn<=Math.min(D.streak,7)?'got':''):(dn<cur?'got':dn===cur?'now':'');return `<div class="${st}"><small>Jour ${dn}</small><b>${g>=1000?'1k':g}</b></div>`}).join('')}</div>
        ${D.gift?`<div class="mini" style="justify-content:center">✅ Cadeau récupéré · série de ${D.streak} jour${D.streak>1?'s':''} 🔥 · reviens demain !</div>`:`<button class="jgo" id="dfgift">🎁 Récupérer ${GIFT[Math.min(ns,7)-1]} pts (jour ${ns})</button>`}
        <div class="lbl">🎯 Défis</div>
        ${M().map(m=>{const v=Math.min(D.p[m.id]||0,m.n),ok=done(m),cl=D.claimed[m.id];return `<div class="dfm${ok?' ok':''}${cl?' cl':''}"><span class="ic">${cl?'✅':m.ic}</span><span class="tx"><b>${esc(m.t)}</b><span class="xpb"><i style="width:${v/m.n*100}%"></i></span><small>${v} / ${m.n} · 💰 ${m.r} pts</small></span>${cl?'<span class="dfok">Fait</span>':ok?`<button class="jgo dfcl" data-cl="${m.id}">Récupérer</button>`:`<button class="chip" data-go="${m.go}">Jouer ›</button>`}</div>`}).join('')}
        <p class="note" style="padding:0">Bonus de <b>+500 pts</b> si tu réussis les 3 défis du jour. Les défis changent chaque jour à minuit. Si tu rates un jour, ta série de cadeaux repart au jour 1.</p>
      </div>`;
    $('shx').onclick=closeTeam;
    if($('dfgift'))$('dfgift').onclick=()=>{const n=nextStreak(),g=GIFT[Math.min(n,7)-1];D.streak=n;D.last=day();D.gift=true;sv();earn(g);burst();toast(`🎁 +${g} pts ! Série : ${n} jour${n>1?'s':''} 🔥`);draw();drawCard()};
    S.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>{const m=POOL.find(x=>x.id===b.dataset.cl);if(!m||!done(m)||D.claimed[m.id])return;D.claimed[m.id]=1;sv();earn(m.r);burst();toast(`💰 +${m.r} pts !`);
      if(M().every(x=>D.claimed[x.id])&&!D.allBonus){D.allBonus=1;sv();earn(500);setTimeout(()=>toast('🏆 Tous les défis réussis : bonus +500 pts !'),1200)}draw();drawCard()});
    S.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go))}
  function burst(){try{navigator.vibrate&&navigator.vibrate([15,40,15,40,40])}catch(e){}}

  card.onclick=open;drawCard();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)drawCard()});
  window.CSDEFIS={open,refresh:drawCard};
})();
