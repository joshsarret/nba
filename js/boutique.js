// Boutique : dépenser les francs fictifs (thèmes, avatar, ballons, cartes de joueurs, jokers) + vitrine de badges
(function(){
  const K='cs-shop',ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  let S=ld(K,{spent:0,own:{},sel:{},nick:'',jok:0,cards:{}});S.own=S.own||{};S.sel=S.sel||{};S.cards=S.cards||{};
  const save=()=>sv(K,S);
  // Tout le monde commence avec 2000 pts
  const BONUS=2000;
  const earned=()=>Object.values(ld('cs-bank',{})).reduce((x,b)=>x+(b.g||0),0)+BONUS+(+(ld('cs-extra',0))||0);
  const bal=()=>earned()-S.spent;
  const fr=p=>(p/100).toFixed(2).replace('.',',');
  const toast=t=>{const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),1800)};
  const buy=(id,price)=>{if(S.own[id])return true;if(bal()<price){toast(`Il te manque ${price-bal()} pts`);return false}S.spent+=price;S.own[id]=1;save();toast('Acheté ! 🎉');try{navigator.vibrate&&navigator.vibrate([10,30,10])}catch(e){}return true};
  // Thèmes
  const TH={def:['Orange Courtside',0,null],lak:['Lakers',150,['#552583','#FDB927','#fff','#b58cf0']],cel:['Celtics',150,['#007A33','#0b4d27','#fff','#4ade80']],bcb:['Boncourt',150,['#c8102e','#111','#fff','#ff6b81']],par:['Parquet',200,['#c98b4a','#7a4a1f','#1a0d04','#e0a86a']],nui:['Nuit étoilée',200,['#1e3a8a','#0b1023','#fff','#7aa2ff']]};
  // 50 thèmes d'ambiance, de couleurs, de basket et de pays
  Object.assign(TH,{xsun:['Coucher de soleil',120,['#f97316','#9d174d','#fff','#fcb27f']],xoce:['Océan',150,['#0284c7','#0c4a6e','#fff','#74bbe0']],xfor:['Forêt',180,['#15803d','#14291c','#fff','#7eb994']],xlav:['Lave',200,['#dc2626','#431407','#fff','#ec8888']],xgla:['Glace',120,['#38bdf8','#1e3a5f','#fff','#92dbfb']],xneo:['Néon rose',150,['#ec4899','#2e1065','#fff','#f59ac7']],xgal:['Galaxie',180,['#7c3aed','#0f0a2e','#fff','#b793f5']],xor:['Or',200,['#ca8a04','#3f2a04','#fff','#e2bf75']],xarg:['Argent',120,['#64748b','#0f172a','#fff','#aab3bf']],xbon:['Bonbon',150,['#f472b6','#7c3aed','#fff','#f9b1d7']],xmen:['Menthe',180,['#10b981','#064e3b','#fff','#7cd8ba']],xlv2:['Lavande',200,['#a78bfa','#4c1d95','#fff','#cfbffc']],xr90:['Rétro 90',120,['#14b8a6','#7e22ce','#fff','#7ed8ce']],xchi:['Chicago 98',150,['#ce1141','#000000','#fff','#e47c96']],xmia:['Miami Vice',180,['#f472b6','#06b6d4','#fff','#f9b1d7']],xjun:['Jungle',200,['#65a30d','#1a2e05','#fff','#aacc7a']],xdes:['Désert',120,['#d97706','#78350f','#fff','#eab476']],xaur:['Aurore boréale',150,['#22d3ee','#4c1d95','#fff','#85e7f6']],xcer:['Cerise',180,['#be123c','#4c0519','#fff','#db7d94']],xcha:['Charbon',200,['#374151','#030712','#fff','#91969f']],xtur:['Turquoise',120,['#0d9488','#134e4a','#fff','#7ac4be']],xpec:['Pêche',150,['#fb923c','#be185d','#fff','#fdc394']],xcit:['Citron',180,['#ca8a04','#365314','#fff','#e2bf75']],xcor:['Corail',200,['#f43f5e','#9a3412','#fff','#f995a6']],xroy:['Bleu royal',120,['#1d4ed8','#172554','#fff','#839eea']],xbor:['Bordeaux',150,['#881337','#1c0a10','#fff','#be7d91']],xkak:['Kaki',180,['#65733c','#1f2410','#fff','#aab294']],xvol:['Volcan',200,['#ea580c','#1c1917','#fff','#f3a379']],xsak:['Sakura',120,['#f9a8d4','#9d174d','#fff','#fccfe7']],xtok:['Tokyo la nuit',150,['#e11d48','#1e1b4b','#fff','#ee839a']],xsah:['Sahara',180,['#eab308','#9a3412','#fff','#f3d577']],xarc:['Arctique',200,['#7dd3fc','#0f172a','#fff','#b8e7fd']],xcuz:['Cuivre',120,['#b45309','#292524','#fff','#d6a078']],xemr:['Émeraude',150,['#059669','#022c22','#fff','#76c5ac']],xrub:['Rubis',180,['#e11d48','#3b0764','#fff','#ee839a']],xsap:['Saphir',200,['#2563eb','#1e1b4b','#fff','#87a9f4']],xame:['Améthyste',120,['#9333ea','#1e1b4b','#fff','#c48ff3']],xjur:['Jura',150,['#c8102e','#7f1d1d','#fff','#e17c8c']],xsui:['Suisse',180,['#dc2626','#450a0a','#fff','#ec8888']],xfra:['France',200,['#1d4ed8','#b91c1c','#fff','#839eea']],xusa:['USA',120,['#1e3a8a','#b91c1c','#fff','#8393bf']],xpla:['Playground',150,['#f59e0b','#1f2937','#fff','#faca79']],xrue:['Street',180,['#475569','#ea580c','#fff','#9aa2ac']],xret:['Arcade',200,['#22c55e','#111827','#fff','#85dfa6']],xvap:['Vaporwave',120,['#f0abfc','#0891b2','#fff','#f7d1fd']],xnba:['Logo NBA',150,['#1d428a','#c8102e','#fff','#8397bf']],xfin:['Finales',180,['#d4a017','#111111','#fff','#e7cb7f']],xasg:['All-Star',200,['#2563eb','#dc2626','#fff','#87a9f4']],xmvp:['MVP',120,['#facc15','#1e293b','#fff','#fce37e']],xnoe:['Noël',150,['#b91c1c','#14532d','#fff','#d88282']]});
  // Un thème aux couleurs de chaque équipe NBA
  try{const mixC=(h,t,a)=>{const n=parseInt(h.slice(1),16),m=t==='w'?255:0;return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(m-v)*a).toString(16).padStart(2,'0')).join('')};T.forEach(t=>{const m=TM[t[0]];if(!m||t[0]==='LAL'||t[0]==='BOS'||!/^#[0-9a-f]{6}$/i.test(m.c))return;TH['n'+t[0]]=[m.nick,120,[m.c,mixC(m.c,'b',.55),'#fff',mixC(m.c,'w',.45)]]})}catch(e){}
  const applyTheme=()=>{let st=$('thst');if(!st){st=document.createElement('style');st.id='thst';document.body.append(st)}const t=TH[S.sel.th]||TH.def,c=t[2];
    st.textContent=c?`:root{--or:${c[0]};--or2:light-dark(${c[0]},${c[3]})}header{background:radial-gradient(120% 140% at 100% 0,${c[1]} 0,transparent 60%),linear-gradient(160deg,${c[0]},${c[1]})!important;color:${c[2]}}header h1,header #sub,header .top small{color:${c[2]}}.chip[aria-pressed=true]{background:${c[0]};border-color:${c[0]};color:${c[2]}}.jgo{background:${c[0]};color:${c[2]}}`:'';
    const m=document.querySelector('meta[name=theme-color]');if(m)m.content=c?c[0]:'#f26b1d'};
  // Avatars
  const AV=[['🏀',0],['😎',50],['🦁',50],['🐺',50],['🔥',80],['👑',120],['🤖',80],['🦅',80],['🐐',150],['🥷',100],['🦊',60],['🐼',60],['🐻',60],['🤩',60],['🐯',80],['🦈',80],['🥶',80],['🐍',80],['👽',100],['🧙',100],['🦸',120],['🐉',120],['🦄',120],['⚡',150],['🚀',150],['🏆',200],['💎',250]];
  // Ballons (lancers francs)
  const BL={cla:['Classique',0,'🏀',0],or:['Doré',150,'🟡',.02],glace:['Glace',150,'🧊',.02],feu:['En feu',200,'🔥',.03],arc:['Arc‑en‑ciel',250,'🌈',.04],nba:['Cuir orange',100,'🟠',.01],ch:['Suisse',150,'🇨🇭',.02],fr:['Bleu‑blanc‑rouge',150,'🇫🇷',.02],neon:['Néon',200,'💚',.03],lave:['Lave',200,'🌋',.03],gal:['Galaxie',250,'🌌',.04],dia:['Diamant',300,'💎',.04]};
  const applyBall=()=>{Object.keys(BL).forEach(k=>document.body.classList.toggle('ball-'+k,S.sel.ball===k&&k!=='cla'))};
  // Cartes de joueurs
  const PLAYERS=(()=>{const L=[];try{Object.keys(SEA).forEach(a=>SEA[a].r.forEach(r=>{if(r[1]>=3)L.push({id:'n|'+r[0],n:r[0],t:TM[a]?TM[a].city+' '+TM[a].nick:a,lg:'NBA',p:r[2],rb:r[3],as:r[4]})}))}catch(e){}
    try{Object.keys(ESEA).forEach(k=>{const[lg,club]=k.split('|');ESEA[k].r.forEach(r=>{if(r[1]>=3)L.push({id:lg+'|'+r[0],n:r[0],t:club,lg:{el:'EuroLigue',be:'Betclic Élite',sb:'SB League',ch:'LNB'}[lg],p:r[2],rb:r[3],as:r[4]})})})}catch(e){}
    L.push({id:'sp|Diamant Blazi',n:'Diamant Blazi',t:'Overtime Elite',lg:'OTE 2025‑26',p:5.5,rb:5.5,as:0.7});
    const seen={};return L.filter(x=>seen[x.id]?false:(seen[x.id]=1))})();
  const rar=x=>x.lg==='NBA'?(x.p>=24?'l':x.p>=15?'r':'c'):(x.p>=15?'l':x.p>=10?'r':'c');
  const RN={c:'Commune',r:'Rare',l:'Légendaire'};
  const pc=(x,n,nw)=>`<div class="pc ${rar(x)}${nw?' new':''}">${n>1?`<span class="x2">×${n}</span>`:''}<span class="prk">${RN[rar(x)]}</span><span class="pnm">${esc(x.n)}</span><span class="pst">${String(x.p.toFixed(1)).replace('.',',')}<small style="font-size:11px"> pts</small></span><span class="ptm">${esc(x.t)}<br>${x.lg}</span></div>`;
  const openPack=()=>{if(bal()<100){toast(`Il te manque ${100-bal()} pts`);return null}S.spent+=100;const got=[];
    for(let i=0;i<3;i++){const r=Math.random(),want=r<.06?'l':r<.32?'r':'c';let L=PLAYERS.filter(x=>rar(x)===want);if(!L.length)L=PLAYERS;const x=L[Math.floor(Math.random()*L.length)];got.push(x);S.cards[x.id]=(S.cards[x.id]||0)+1}
    save();try{navigator.vibrate&&navigator.vibrate([15,40,15,40,30])}catch(e){}return got};
  // Badges
  const badges=()=>{const B=Object.values(ld('cs-bank',{})).sort((a,b)=>a.d.localeCompare(b.d)),ok=B.filter(b=>b.ok);let st=0,mx=0;B.forEach(b=>{st=b.ok?st+1:0;mx=Math.max(mx,st)});
    const ft=ld('cs-ft',{}),qz=+(ld('cs-quiz',0))||0,nc=Object.keys(S.cards).length,leg=Object.keys(S.cards).some(id=>{const x=PLAYERS.find(p=>p.id===id);return x&&rar(x)==='l'});
    return[['🔮','Premier prono','Faire un prono',Object.keys(ld('cs-pronos',{})).length>0],['✅','Bon début','3 bons pronos',ok.length>=3],['🎯','Expert','10 bons pronos',ok.length>=10],['🔥','En série','5 bons pronos de suite',mx>=5],['🐶','Outsider','Gagner un prono à +60 pts',ok.some(b=>b.g>=60)],
      ['🏀','Sniper','10/10 aux lancers francs',Object.values(ft).some(v=>v>=10)],['🧠','Cerveau','Série de 10 au quiz',qz>=10],['🃏','Collectionneur','10 cartes différentes',nc>=10],['⭐','Légende en poche','Une carte légendaire',leg],['🎨','Styliste','Acheter un thème',Object.keys(TH).some(k=>k!=='def'&&S.own['th_'+k])],['💰','Riche','Gagner 10 fr. fictifs',earned()>=1000]]};
  // Bouton avatar dans l'en-tête
  const top=document.querySelector('header .top'),avb=document.createElement('button');avb.className='avb';avb.type='button';avb.setAttribute('aria-label','Boutique et profil');
  const kfmt=n=>n<1000?String(n):(n<10000?(n/1000).toFixed(1).replace('.0','').replace('.',','):Math.floor(n/1000))+'k';
  let shown=null;
  // Cagnotte dans l'en-tête : « +200 » ou « −50 » s'envole à chaque gain ou perte, où que ce soit dans l'appli
  const drawAv=()=>{const b=bal();avb.innerHTML=`${S.sel.av||'🏀'}<i>💰${kfmt(b)}</i>`;avb.setAttribute('aria-label',`Boutique et profil · ${b} pts`);
    if(shown!=null&&b!==shown){const d=b-shown,f=document.createElement('span');f.className='avfly '+(d>0?'up':'dn');f.textContent=(d>0?'+':'−')+Math.abs(d);avb.append(f);setTimeout(()=>f.remove(),1300);avb.classList.remove('bump');void avb.offsetWidth;avb.classList.add('bump')}shown=b};
  setInterval(()=>{if(shown!==bal())drawAv()},800);
  if(top){const j=top.querySelector('.jbtn');top.insertBefore(avb,j||null)}
  let tab='th';
  function open(t){if(t)tab=t;lastFocus=document.activeElement;draw();$('sheet').hidden=false;$('shx').focus()}
  function draw(newCards){const b=bal();const T=[['th','🎨 Thèmes'],['av','🧑 Avatar'],['ba','🏀 Ballons'],['ca','🃏 Cartes'],['jo','🔮 Jokers'],['bd','⭐ Badges']];
    let body='';
    if(tab==='th')body=`<p class="jnote" style="padding-top:8px">${Object.keys(TH).length} thèmes : les 30 équipes NBA, des ambiances, des couleurs et des pays.</p><div class="sg">${Object.entries(TH).map(([k,t])=>{const own=k==='def'||S.own['th_'+k],c=t[2];return `<button class="it${own?'':' lock'}" data-th="${k}" aria-pressed="${(S.sel.th||'def')===k}"><span class="vis" style="background:${c?`linear-gradient(135deg,${c[0]},${c[1]})`:'linear-gradient(135deg,#f7802f,#e85c0d)'}"></span>${esc(t[0])}${own?'<small>'+((S.sel.th||'def')===k?'Utilisé':'Touche pour utiliser')+'</small>':`<span class="prx">${t[1]} pts</span>`}</button>`}).join('')}</div>`;
    if(tab==='av')body=`<div class="sg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${AV.map(([e,p])=>{const own=p===0||S.own['av_'+e];return `<button class="it${own?'':' lock'}" data-av="${e}" aria-pressed="${(S.sel.av||'🏀')===e}"><span class="vis" style="background:light-dark(#fff1e6,#33211a)">${e}</span>${own?'<small>'+((S.sel.av||'🏀')===e?'Utilisé':'Choisir')+'</small>':`<span class="prx">${p} pts</span>`}</button>`}).join('')}</div>`;
    if(tab==='ba')body=`<p class="jnote" style="padding-top:8px">Ton ballon pour le jeu des lancers francs. Les ballons spéciaux agrandissent un peu la zone verte.</p><div class="sg">${Object.entries(BL).map(([k,x])=>{const own=k==='cla'||S.own['ba_'+k];return `<button class="it${own?'':' lock'}" data-ba="${k}" aria-pressed="${(S.sel.ball||'cla')===k}"><span class="vis" style="background:light-dark(#f1f5f9,#1f2937)">${x[2]}</span>${esc(x[0])}<small>${x[3]?'Zone verte +'+Math.round(x[3]*100)+' %':'Normal'}</small>${own?'<small>'+((S.sel.ball||'cla')===k?'Utilisé':'Choisir')+'</small>':`<span class="prx">${x[1]} pts</span>`}</button>`}).join('')}</div>`;
    if(tab==='ca'){const ids=Object.keys(S.cards),mine=PLAYERS.filter(x=>S.cards[x.id]).sort((a,b)=>({l:0,r:1,c:2}[rar(a)]-{l:0,r:1,c:2}[rar(b)])||b.p-a.p);
      body=`<div class="pk2"><b>🃏 Paquet de 3 cartes</b><div>Des vrais joueurs NBA et européens avec leurs stats de la saison · 6 % de chances d’une légendaire</div><button id="opk" ${b<100?'disabled':''}>Ouvrir un paquet · 100 pts</button></div>
        ${newCards?`<div class="lbl" style="padding:6px 16px 0">Tu as eu :</div><div class="cards">${newCards.map(x=>pc(x,1,true)).join('')}</div>`:''}
        <div class="lbl" style="padding:6px 16px 0">Ma collection · ${ids.length} / ${PLAYERS.length} joueurs</div>${mine.length?`<div class="cards">${mine.map(x=>pc(x,S.cards[x.id])).join('')}</div>`:'<div class="empty">Ouvre ton premier paquet !</div>'}`}
    if(tab==='jo')body=`<div class="pk2" style="background:linear-gradient(135deg,#3b1d8f,#7a2fd0 60%,#f26b1d)"><b>🔮 Joker x2</b><div>Mets un joker sur un de tes pronos : s’il est bon, il rapporte le double de points.</div><div style="margin-top:6px;font-weight:800">Tu as ${S.jok||0} joker${(S.jok||0)>1?'s':''}</div><button id="bjk" ${b<80?'disabled':''}>Acheter un joker · 80 pts</button></div><p class="jnote">Pour l’utiliser : ouvre « Mes pronos », fais ton prono, puis touche 🃏 Joker sur ce match.</p>`;
    if(tab==='bd'){const L=badges(),n=L.filter(x=>x[3]).length;body=`<div class="lbl" style="padding:6px 16px 0">Ma vitrine · ${n} / ${L.length} badges</div><div class="bdgx">${L.map(x=>`<div class="${x[3]?'':'off'}"><span>${x[0]}</span>${esc(x[1])}<small>${esc(x[2])}</small></div>`).join('')}</div>`}
    $('shb').innerHTML=`<div class="shh sbh"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">🛍️ Boutique</h2><p>Dépense tes francs fictifs. 100 pts = 1 franc fictif. Ce n’est pas de l’argent réel.</p></div>
      <div class="sbal"><span class="av">${S.sel.av||'🏀'}</span><span style="flex:1"><b>${b} pts</b><small>💰 ${fr(b)} fr. fictifs à dépenser · ${BONUS} pts de bienvenue offerts</small><input id="nick" maxlength="16" placeholder="Ton pseudo" value="${esc(S.nick||'')}" aria-label="Ton pseudo"></span></div>
      <div class="stabs">${T.map(([k,l])=>`<button class="chip" data-tab="${k}" aria-pressed="${k===tab}">${l}</button>`).join('')}</div>${body}`;
    $('shx').onclick=closeTeam;
    $('nick').oninput=e=>{S.nick=e.target.value.slice(0,16);save()};
    $('shb').querySelectorAll('[data-tab]').forEach(x=>x.onclick=()=>{tab=x.dataset.tab;draw()});
    $('shb').querySelectorAll('[data-th]').forEach(x=>x.onclick=()=>{const k=x.dataset.th;if(k==='def'||buy('th_'+k,TH[k][1])){S.sel.th=k;save();applyTheme();draw()}});
    $('shb').querySelectorAll('[data-av]').forEach(x=>x.onclick=()=>{const e=x.dataset.av,p=AV.find(a=>a[0]===e)[1];if(p===0||buy('av_'+e,p)){S.sel.av=e;save();drawAv();draw()}});
    $('shb').querySelectorAll('[data-ba]').forEach(x=>x.onclick=()=>{const k=x.dataset.ba;if(k==='cla'||buy('ba_'+k,BL[k][1])){S.sel.ball=k;save();applyBall();draw()}});
    if($('opk'))$('opk').onclick=()=>{const g=openPack();if(g){draw(g);drawAv()}};
    if($('bjk'))$('bjk').onclick=()=>{if(bal()<80)return toast(`Il te manque ${80-bal()} pts`);S.spent+=80;S.jok=(S.jok||0)+1;save();toast('Joker acheté ! 🔮');draw()};
    drawAv()}
  avb.onclick=()=>open();
  window.CSW={open,bonus:()=>BONUS+(+(ld('cs-extra',0))||0),bal,earn:n=>{sv('cs-extra',(+(ld('cs-extra',0))||0)+n);drawAv()},spend:n=>{if(bal()<n){toast(`Il te manque ${n-bal()} pts`);return false}S.spent+=n;save();drawAv();return true},cards:()=>S.cards,addCard:id=>{S.cards[id]=(S.cards[id]||0)+1;save()},nick:()=>S.nick||'',jokers:()=>S.jok||0,useJoker:()=>{if((S.jok||0)<1)return false;S.jok--;save();drawAv();return true},ballBonus:()=>BL[S.sel.ball]?BL[S.sel.ball][3]:0,refresh:drawAv};
  applyTheme();applyBall();drawAv();
})();
