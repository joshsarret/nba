// Onglet Europe : résultats, programme, classements et meilleurs joueurs des ligues européennes
{
  let lg='el';
  const pd=s=>new Date(s+'T12:00:00');
  const fdate=s=>pd(s).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});
  const vid=(h,a,d)=>{const q=`${h} ${a} ${d.slice(0,4)} highlights`;return `<a class="vid" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="M10 9v6l5-3z" fill="var(--card)"/></svg>Voir les résumés vidéo<span>YouTube ↗</span></a>`};
  const ln=(n,s,me,win)=>`<div class="ln${me?' me':''}${win?' w':''}"><span class="n">${esc(n)}${me?' <span style="color:var(--or2)">★</span>':''}</span><span class="s">${s??''}</span></div>`;
  const res=(m,L)=>{const fh=L.fav.includes(m[1]),fa=L.fav.includes(m[2]);let tag='';if(fh||fa){const w=fh?m[3]>m[4]:m[4]>m[3];tag=' · '+(w?'<span class="res">V</span>':'<span class="res" style="background:#c53030">D</span>')}
    return `<article class="pbg"><div class="meta"><span>${fdate(m[0])}</span><span>Terminé${tag}</span></div>${ln(m[1],m[3],fh,m[3]>m[4])}${ln(m[2],m[4],fa,m[4]>m[3])}${vid(m[1],m[2],m[0])}</article>`};
  const nx=(m,L)=>`<article class="pbg"><div class="meta"><span>${fdate(m[0])}</span><span>${m[1]||'Horaire non communiqué'}</span></div>${ln(m[2],null,L.fav.includes(m[2]))}${ln(m[3],null,L.fav.includes(m[3]))}${m[4]?`<div class="tm">${esc(m[4])}</div>`:''}</article>`;
  function draw(){
    const L=LG[lg];
    $('lgs').innerHTML=Object.keys(LG).map(k=>`<button data-l="${k}" aria-pressed="${k===lg}">${LG[k].n}</button>`).join('');
    $('lgh').innerHTML=`<div class="k">${L.n} · saison 2026‑27</div><h2>${esc(L.h)}</h2><div class="pbk">${L.k.map(x=>`<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>`;
    $('lgnl').textContent='À venir · '+L.nl;
    $('lgnext').innerHTML=L.next.map(m=>nx(m,L)).join('');
    $('lgrl').textContent='Derniers résultats · '+L.rl;
    $('lgres').innerHTML=L.res.map(m=>res(m,L)).join('')+(L.res2?`<div class="lbl" style="padding:8px 2px 0">${esc(L.res2.l)}</div>`+L.res2.r.map(m=>res(m,L)).join(''):'');
    let h=`<div class="sr h"><span>#</span><span class="t" style="grid-column:auto">Club</span><span class="n">V</span><span class="n">D</span><span class="n">%</span><span class="n">${L.tab[0][3]==null?'MJ':'Diff.'}</span></div>`;
    L.tab.forEach((t,i)=>{const r=i+1;
      let col='transparent';for(const z of L.z){if(r<=z[0]){col=z[1];break}}
      L.z.forEach((z,j)=>{if(r===(j?L.z[j-1][0]+1:1))h+=`<div class="cut">${esc(z[2])}</div>`});
      if(L.z.length&&r===L.z[L.z.length-1][0]+1)h+='<div class="cut" style="color:var(--mut);background:none">Hors qualification à ce stade</div>';
      const last=t[3]==null?t[4]:(t[3]>0?'+':'')+t[3];
      h+=`<div class="sr${L.fav.includes(t[0])?' me':''}" style="box-shadow:inset 4px 0 ${col}"><span class="r">${r}</span><span class="t">${esc(t[0])}</span><span class="n">${t[1]}</span><span class="n">${t[2]}</span><span class="n pc">${(t[1]/(t[1]+t[2])).toFixed(3).replace(/^0/,'')}</span><span class="n">${last}</span></div>`});
    $('lgtab').innerHTML=h;$('lgnote').textContent=L.note;
    drawLead();
    if(L.roster){const R=L.roster;$('rst').textContent=R.t;$('rst').hidden=false;$('rsb').hidden=false;
      $('rsb').innerHTML=`<table class="bx rs"><thead><tr><th class="pn">Joueur</th><th>MJ</th><th>PTS</th><th>REB</th><th>PD</th></tr></thead><tbody>${R.rows.map(r=>`<tr><td class="pn">${esc(r[0])}</td><td>${r[1]}</td><td class="b">${r[2].toFixed(1).replace('.',',')}</td><td>${r[3].toFixed(1).replace('.',',')}</td><td>${r[4].toFixed(1).replace('.',',')}</td></tr>`).join('')}</tbody></table>`;$('rsn').textContent=R.n}
    else{$('rst').hidden=true;$('rsb').hidden=true;$('rsb').innerHTML='';$('rsn').textContent=''}
  }
  let cat='pts';
  const CATS=[['pts','Points'],['reb','Rebonds'],['ast','Passes']];
  function drawLead(){
    const L=LG[lg];
    if(!L.lead){$('ldc').innerHTML='';$('ldl').innerHTML=`<div class="empty">${esc(L.leadMsg||'Pas de données.')}</div>`;$('ldn').textContent='';return}
    const av=CATS.filter(c=>L.lead[c[0]]);if(!L.lead[cat])cat=av[0][0];
    $('ldc').innerHTML=av.map(c=>`<button class="chip" data-c="${c[0]}" aria-pressed="${c[0]===cat}">${c[1]}</button>`).join('');
    const rows=L.lead[cat],max=Math.max(...rows.map(r=>r[2]));
    $('ldl').innerHTML=rows.map((r,i)=>`<div class="ld${L.fav.includes(r[1])?' me':''}"><span class="rk">${i+1}</span><span class="pi"><b>${esc(r[0])}</b><small>${esc(r[1])}${r[3]?' · '+r[3]+' matchs':''}</small><i style="width:${Math.round(r[2]/max*100)}%"></i></span><span class="big">${r[2].toFixed(1).replace('.',',')}</span></div>`).join('');
    $('ldn').textContent=L.lead.lab;
  }
  $('ldc').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;drawLead()});
  $('lgs').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;lg=b.dataset.l;draw();$('lgs').querySelector(`[data-l="${lg}"]`).focus()});
  draw();
}
