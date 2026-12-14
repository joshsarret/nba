// Archives : choisir n'importe quelle saison NBA (champion, trophées, classement, vidéos)
(function(){
  const V=$('v-equipes');if(!V||typeof HIST==='undefined')return;
  const CUR='2026-27',yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
  const tmOf=n=>Object.values(TM).find(t=>n.endsWith(' '+t.nick)||n===t.city+' '+t.nick);
  const bd=n=>{const t=tmOf(n);return t?`<span class="bdg" style="background:${t.c}">${t.a}</span>`:`<span class="bdg" style="background:#6b7280">${esc(n.split(' ').map(w=>w[0]).join('').slice(0,3))}</span>`};
  const nh=s=>s.replace('-','‑');
  const seasons=[CUR,...HIST.map(h=>h[0])];
  const bar=document.createElement('div');bar.className='ssbar';
  bar.innerHTML=`<button type="button" id="ssp" aria-label="Saison précédente">‹</button><label for="ssel">📅 Choisis une saison<select id="ssel">${seasons.map(s=>`<option value="${s}">${nh(s)}${s===CUR?' (en cours)':''}</option>`).join('')}</select></label><button type="button" id="ssn" aria-label="Saison suivante">›</button>`;
  const box=document.createElement('div');box.className='arch';box.hidden=true;
  V.prepend(box);V.prepend(bar);
  const rest=()=>[...V.children].filter(c=>c!==bar&&c!==box);
  const show=s=>{$('ssel').value=s;const i=seasons.indexOf(s);$('ssp').disabled=i>=seasons.length-1;$('ssn').disabled=i<=0;
    const on=s!==CUR;document.body.classList.toggle('arch-on',on);rest().forEach(c=>c.classList.toggle('ahide',on));box.hidden=!on;if(on)draw(s);
    V.classList.remove('in');void V.offsetWidth;V.classList.add('in')};
  function draw(s){const h=HIST.find(x=>x[0]===s);const [ , lg,champ,mvp,roy,pts,reb,ast]=h;const end=+s.slice(0,4)+1,lgN=lg==='BAA'?'BAA (ancêtre de la NBA)':'NBA';
    const t=tmOf(champ),col=t?t.c:'#6b7280';const ST=HST[String(end)];
    const awd=(lab,v,q)=>v?`<div><span>${lab}</span><b>${esc(v)}</b>${q?`<a href="${yt(q)}" target="_blank" rel="noopener">▶ Vidéos</a>`:''}</div>`:'';
    const nm=v=>v.replace(/ \(\d+\)$/,'');
    const conf=c=>ST.filter(r=>r[0]===c).map((r,i)=>`<a class="atm${r[1]===champ?' ch':''}" href="${yt(r[1]+' '+s+' season highlights')}" target="_blank" rel="noopener"><span class="r">${i+1}</span>${bd(r[1])}<b>${esc(r[1])}${r[1]===champ?' 🏆':''}</b><span class="s">${r[2]}‑${r[3]}</span><span class="play">▶</span></a>`).join('');
    box.innerHTML=`<div class="ach" style="background:linear-gradient(150deg,${col},#111 85%)"><small>Champion ${lgN} ${nh(s)}</small><h2>${esc(champ)}</h2><a href="${yt((lg==='BAA'?'BAA':'NBA')+' Finals '+end+' '+champ+' highlights')}" target="_blank" rel="noopener">▶ Voir la finale ${end}</a></div>
      <div class="aw">${awd('MVP',mvp,mvp&&nm(mvp)+' '+s+' MVP season highlights')}${awd('Rookie de l’année',roy,roy&&!roy.includes(',')&&roy+' rookie '+s+' highlights')}${awd('Meilleur marqueur',pts&&pts.replace(/\((\d+)\)/,'· $1 pts'),pts&&nm(pts)+' '+s+' highlights')}${awd('Meilleur rebondeur',reb&&reb.replace(/\((\d+)\)/,'· $1 reb'))}${awd('Meilleur passeur',ast&&ast.replace(/\((\d+)\)/,'· $1 passes'))}</div>
      <div class="list"><div class="lbl">Vidéos de la saison</div>
        <a class="yt" href="${yt((lg==='BAA'?'BAA':'NBA')+' Finals '+end+' highlights')}" target="_blank" rel="noopener"><i>▶</i>Résumé de la finale ${end}<small>YouTube ↗</small></a>
        <a class="yt" href="${yt('NBA '+s+' season best plays')}" target="_blank" rel="noopener"><i>▶</i>Meilleures actions ${nh(s)}<small>YouTube ↗</small></a>
        <a class="yt" href="${yt('NBA playoffs '+end+' highlights')}" target="_blank" rel="noopener"><i>▶</i>Playoffs ${end}<small>YouTube ↗</small></a>
      ${ST?`<div class="lbl">Classement Est · touche une équipe pour ses vidéos</div>${conf('E')}<div class="lbl">Classement Ouest</div>${conf('W')}`
        :`<div class="lbl">Équipes de la saison</div><div class="empty" style="padding:14px">Le classement de ${nh(s)} n’est pas encore dans l’appli : quelques saisons de plus sont ajoutées chaque matin.</div>`}
      <a class="lk" href="https://www.basketball-reference.com/leagues/${lg}_${end}.html" target="_blank" rel="noopener"><span>Toute la saison sur basketball-reference</span><span>↗</span></a>
      <p class="note" style="padding:0">Source : basketball-reference.com. Totaux de la saison régulière. Les vidéos ouvrent une recherche YouTube.</p></div>`}
  $('ssel').onchange=e=>show(e.target.value);
  $('ssp').onclick=()=>{const i=seasons.indexOf($('ssel').value);if(i<seasons.length-1)show(seasons[i+1])};
  $('ssn').onclick=()=>{const i=seasons.indexOf($('ssel').value);if(i>0)show(seasons[i-1])};
  show(CUR);
})();
