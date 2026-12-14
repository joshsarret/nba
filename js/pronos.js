// Pronos à points : bon prono = des points, mauvais prono = −10 pts (−20 avec joker), jamais en dessous de 0. 100 points = 1 franc fictif (pas d'argent réel)
(function(){
  const KP='cs-pronos',KB='cs-bank',ld=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return{}}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  let P=ld(KP),BK=ld(KB);
  const nP=x=>x==null?null:(x>1?x/100:x);
  const gain=(g,side)=>{const p=nP(side==='h'?g.hp:g.ap);return p==null?30:Math.max(10,Math.min(90,Math.round(100*(1-p))))};
  const LOSS=10,settle=()=>{let ch=false,left=window.CSW?CSW.bal():0;G.forEach(g=>{const pk=P[g.k];if(pk&&g.fin&&!BK[g.k]){const won=(g.hs>g.as?'h':'a')===pk.s,lo=won?0:Math.min(LOSS*(pk.j?2:1),Math.max(0,left));left+=won?pk.g*(pk.j?2:1):-lo;BK[g.k]={ok:won,g:won?pk.g*(pk.j?2:1):-lo,t:pk.t,o:pk.o,sc:`${g.as}–${g.hs}`,d:g.d.toISOString()};ch=true}});if(ch)sv(KB,BK)};
  const pts=()=>Object.values(BK).reduce((x,b)=>x+b.g,0)+(window.CSW?CSW.bonus():0);
  const LV=[[0,'Rookie'],[100,'Titulaire'],[300,'Sixième homme'],[600,'All‑Star'],[1000,'MVP'],[2000,'Légende']];
  const lvl=p=>{let r=LV[0];LV.forEach(l=>{if(p>=l[0])r=l});return r[1]};
  const fr=p=>(p/100).toFixed(2).replace('.',',');
  const card=document.createElement('button');card.className='prc';card.type='button';
  const games=$('games');if(!games)return;games.parentNode.insertBefore(card,games);
  const drawCard=()=>{const p=pts(),todo=G.filter(g=>!g.fin&&g.d>new Date()&&!P[g.k]).length;card.innerHTML=`<span class="em">🔮</span><span><b>Mes pronos · ${p} pts</b><small>${fr(window.CSW?CSW.bal():p)} fr. fictifs à dépenser · ${todo} match${todo>1?'s':''} à pronostiquer</small></span><span class="go2">›</span>`};
  const nm=a=>TM[a]?TM[a].nick:a;
  function open(){lastFocus=document.activeElement;settle();draw();$('sheet').hidden=false;$('shx').focus()}
  function draw(){const p=pts(),nx=LV.find(l=>l[0]>p),bs=Object.entries(BK).sort((a,b)=>b[1].d.localeCompare(a[1].d)),ok=bs.filter(b=>b[1].ok).length;
    const now=new Date(),up=G.filter(g=>!g.fin);
    const pg=g=>{const pk=P[g.k],lock=g.d<=now;const b=s=>{const t=s==='h'?g.h:g.a,pr=nP(s==='h'?g.hp:g.ap);return `<button data-k="${g.k}" data-s="${s}" aria-pressed="${pk&&pk.s===s}" ${lock?'disabled':''}>${bdg(t)}<span>${esc(nm(t))}</span><small>${pr!=null?Math.round(pr*100)+' % de chances':'&nbsp;'}</small><span class="gn">+${gain(g,s)} pts</span></button>`};
      return `<div class="pg"><div class="hd"><span>${esc(g.d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}))} · ${fT(g.d)}</span><span>${lock?(pk&&pk.j?'🔒 Joker x2':'🔒 Commencé'):pk?(pk.j?'🃏 Joker x2 !':'✅ Prono fait'+(window.CSW&&CSW.jokers()>0?`<button class="jk" data-jk="${g.k}">🃏 Joker</button>`:'')):'Qui va gagner ?'}</span></div><div class="bt">${b('a')}${b('h')}</div></div>`};
    $('shb').innerHTML=`<div class="shh" style="background:linear-gradient(135deg,#3b1d8f,#7a2fd0 60%,#f26b1d)"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">🔮 Mes pronos</h2><p>Choisis le gagnant des matchs NBA. Bon prono = des points. Mauvais prono = −10 pts (−20 avec un joker). Tu ne descends jamais en dessous de 0.</p></div>
      <div class="wal"><div class="p">${p} pts</div><div class="f">💰 ${fr(window.CSW?CSW.bal():p)} fr. fictifs à dépenser</div><span class="lvl">Niveau : ${lvl(p)}</span> <button class="lvl" id="toshop" style="color:#fff">🛍️ Boutique ›</button>
        <div class="bar"><i style="width:${p%100}%"></i></div><small>${100-p%100} pts avant le prochain franc fictif${nx?` · ${nx[0]-p} pts avant le niveau ${nx[1]}`:''} · ${ok} bon${ok>1?'s':''} prono${ok>1?'s':''} sur ${bs.length}</small></div>
      <div class="list"><div class="lbl">À pronostiquer · plus l’équipe a peu de chances, plus tu gagnes</div>${up.length?up.map(pg).join(''):'<div class="empty">Pas de match à venir dans l’appli pour l’instant : reviens demain, les matchs sont mis à jour chaque matin.</div>'}
        <div class="lbl">Mes résultats</div>${bs.length?bs.slice(0,30).map(([k,b])=>`<div class="pres"><span class="res" style="background:${b.ok?'#1f9d55':'#9ca3af'}">${b.ok?'✓':'✗'}</span>${esc(nm(b.t))} <small style="color:var(--mut)">contre ${esc(nm(b.o))} · ${esc(b.sc)}</small><span class="s" style="color:${b.ok?'#1f9d55':b.g<0?'#c53030':'var(--mut)'}">${b.ok?'+'+b.g:b.g<0?b.g:'0'} pts</span></div>`).join(''):'<div class="empty">Tes résultats apparaîtront ici après les matchs.</div>'}
        <p class="note" style="padding:0">Les francs sont fictifs : c’est un jeu, aucun argent réel n’est gagné ni payé. 100 points = 1 franc fictif. Les points sont gardés sur cet appareil.</p></div>`;
    $('shx').onclick=closeTeam;
    $('shb').querySelectorAll('.pg [data-k]').forEach(b=>b.onclick=()=>{const g=G.find(x=>x.k===b.dataset.k);if(!g||g.d<=new Date())return;const s=b.dataset.s;P[g.k]={s,t:s==='h'?g.h:g.a,o:s==='h'?g.a:g.h,g:gain(g,s),j:P[g.k]&&P[g.k].j};sv(KP,P);window.CSEVT&&CSEVT('prono',1,g.k);try{navigator.vibrate&&navigator.vibrate(10)}catch(e){}const y=$('shb').scrollTop;draw();$('shb').scrollTop=y;drawCard()});$('shb').querySelectorAll('[data-jk]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.jk;if(P[k]&&!P[k].j&&window.CSW&&CSW.useJoker()){P[k].j=1;sv(KP,P);const y=$('shb').scrollTop;draw();$('shb').scrollTop=y;drawCard()}});if($('toshop'))$('toshop').onclick=()=>CSW.open()}
  card.onclick=open;settle();drawCard();
})();
