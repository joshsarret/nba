// Lancers francs en 3D : vue télé derrière le tireur, jauge de puissance + viseur, vraie physique du ballon (cercle, panneau, filet)
// Remplace le jeu « Lancers francs » du menu Jeux (même cagnotte : +200 par panier, +250 si parfait, −50 par tir raté, 3000 max par jour).
(function(){
  const LN={nba:'NBA',el:'EuroLigue',be:'Betclic Élite',sb:'SB League',ch:'LNB'};
  const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
  let raf=0;const stop=()=>{cancelAnimationFrame(raf)};
  const S=$('shb');
  let POOL=null;
  const pool=()=>{if(POOL)return POOL;const a=[];try{T.forEach(t=>{const m=TM[t[0]];a.push({id:'nba|'+m.a,lg:'nba',n:m.city+' '+m.nick,s:m.a,c:m.c,w:m.w,l:m.l,p:(typeof SEA!=='undefined'&&SEA[m.a]?SEA[m.a].r:[])})})}catch(e){}
    try{Object.keys(LG).forEach(k=>LG[k].tab.forEach(t=>{const n=t[0],E=typeof ESEA!=='undefined'?ESEA[k+'|'+n]:null;const p=E?E.r:(LG[k].roster&&LG[k].fav.includes(n)&&LG[k].roster.rows||[]);a.push({id:k+'|'+n,lg:k,n,s:ini(n),c:ecol(n),w:t[1],l:t[2],p})}))}catch(e){}return POOL=a};
  const byId=id=>pool().find(t=>t.id===id);
  const B=t=>`<span class="bdg" style="background:${t.c}">${esc(t.s)}</span>`;
  const home=()=>{stop();const j=document.querySelector('header .jbtn');if(j)j.click();else closeTeam()};
  const shell=(title,sub,body,back)=>{stop();S.innerHTML=`<div class="shh jh"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">${title}</h2><p>${sub}</p></div>${back?'<div style="padding:6px 10px 0"><button class="jback" id="jbk">‹ Tous les jeux</button></div>':''}${body}`;
    $('shx').onclick=()=>{stop();closeTeam()};if(back)$('jbk').onclick=home;S.scrollTop=0};
  function picker(title,cb,back){let lg='nba',q='';shell(title,'Touche une équipe pour la choisir.',`<div class="pk"><div class="chips" id="pkc"></div><input id="pkq" type="search" placeholder="Chercher une équipe" aria-label="Chercher une équipe"><div class="pkl" id="pkl"></div></div>`,false);
    S.querySelector('.shh').insertAdjacentHTML('afterend','<div style="padding:6px 10px 0"><button class="jback" id="pkb">‹ Retour</button></div>');$('pkb').onclick=back;
    const draw=()=>{$('pkc').innerHTML=Object.keys(LN).map(k=>`<button class="chip" data-k="${k}" aria-pressed="${k===lg}">${LN[k]}</button>`).join('');
      const L=pool().filter(t=>(q?true:t.lg===lg)&&t.n.toLowerCase().includes(q));
      $('pkl').innerHTML=L.map(t=>`<button data-id="${esc(t.id)}">${B(t)}${esc(t.n)}<small>${q?LN[t.lg]+' · ':''}${t.w}‑${t.l}</small></button>`).join('')||'<div class="empty">Aucune équipe.</div>'};
    draw();$('pkc').onclick=e=>{const b=e.target.closest('[data-k]');if(b){lg=b.dataset.k;draw()}};$('pkq').oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};
    $('pkl').onclick=e=>{const b=e.target.closest('[data-id]');if(b)cb(byId(b.dataset.id))}}
  function ft(team,pl){if(!team)return picker('🎯 Ton équipe',t=>ft(t),home);
    const P=team.p.filter(r=>r[1]>=1).slice(0,10);
    if(pl===undefined&&P.length)return shell('🎯 Choisis ton tireur',esc(team.n),`<div class="pk"><div class="pkl">${P.map((r,i)=>`<button data-i="${i}">${B(team)}${esc(r[0])}<small>${String(r[2]).replace('.',',')} pts</small></button>`).join('')}<button data-i="-1">${B(team)}Un joueur de l’équipe</button></div></div>`,true),S.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>ft(team,+b.dataset.i>=0?P[+b.dataset.i][0]:null));
    const who=pl||'Ton joueur',key='cs-ft',best=store(key)||{},row=P.find(r=>r[0]===pl),ppg=row?+row[2]||8:8;
    const bonus=window.CSW?CSW.ballBonus():0;
    const prev=best[team.id];let pts=0,perfects=0,bestStreak=0,earned=0,lost=0,good=false;
    const CAP=3000,today=new Date().toISOString().slice(0,10);
    const bank=n=>{const d=best.__day&&best.__day.d===today?best.__day:{d:today,n:0};const g=Math.max(0,Math.min(n,CAP-d.n));if(!g)return 0;d.n+=g;best.__day=d;store(key,best);earned+=g;if(window.CSW&&CSW.earn)CSW.earn(g);return g};
    const penal=n=>{const k=Math.max(0,Math.min(n,window.CSW?CSW.bal():0));if(k&&window.CSW)CSW.spend(k);lost+=k;return k};
    const wal=()=>{const v=$('fwalv');if(v&&window.CSW)v.textContent=CSW.bal()};
    shell('🎯 Lancers francs',`${esc(who)} · ${esc(team.n)}`,`<div class="big" id="fsc">0 / 10</div><div style="text-align:center;font-weight:700;padding:2px 16px 4px">Points <b id="fpts">0</b> · 💰 <b id="fwalv">${window.CSW?CSW.bal():0}</b> pts · Record <b id="fbest">${best[team.id]!=null?best[team.id]+'/10':'–'}</b></div><div class="shots" id="fsh">${'<i></i>'.repeat(10)}</div>
      <div style="margin:10px 16px 0;border-radius:16px;overflow:hidden;background:#0b1020;touch-action:none"><canvas id="ftc" style="display:block;width:100%;touch-action:none" aria-label="Lancer franc : vue derrière le tireur"></canvas></div>
      <div id="ftm" style="text-align:center;font-weight:800;min-height:24px;padding:8px 16px 0" aria-live="polite"></div>
      <button class="jgo" id="fgo" style="touch-action:none">Maintiens pour tirer</button>
      <p class="jnote"><b>Comment tirer :</b> maintiens le bouton (ou la barre d’espace, ou le terrain) : le tireur plie les genoux et la jauge monte. Relâche quand la jauge est dans le <b>vert</b> et que le viseur est <b>au centre du cercle</b>. Trop peu = court, trop = long, viseur décalé = à gauche ou à droite. Le reste, c’est la physique : cercle, panneau, filet.<br><br>💰 Chaque panier rapporte <b>200 pts</b> (250 si <b>PARFAIT</b> : jauge verte, viseur au centre et que du filet), chaque tir raté coûte <b>50 pts</b>. <b>3 paniers de suite = 🔥 EN FEU</b> : score ×2.</p>`,true);
    const cv=$('ftc'),cx=cv.getContext('2d'),msg=$('ftm'),btn=$('fgo');
    let W=0,H=0,F=0,HZ=0,DPR=1;
    const size=()=>{const r=cv.getBoundingClientRect();DPR=Math.min(2,window.devicePixelRatio||1);W=r.width||340;H=Math.round(W*.8);cv.style.height=H+'px';cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0);F=W*1.22;HZ=H*.3};size();
    const onR=()=>size();window.addEventListener('resize',onR);
    // monde (mètres) : x latéral, y profondeur depuis la caméra, z hauteur
    const CZ=3.05,SX=-.32,SY=4.2,HX=0,HY=8.6,HZr=3.05,RR=.229,BR=.12,BOARD=HY+.38,BASE=BOARD+1.22,G=9.81;
    const pr=(x,y,z)=>({x:W/2+F*x/y,y:HZ-F*(z-CZ)/y,k:F/y});
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
    // sons générés
    let AC=null;const snd=()=>!(window.CSET&&CSET.get&&CSET.get().voice===false);
    const ac=()=>{if(!AC)try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}};
    const noise=(dur,f,type,q,vol,att)=>{if(!AC||!snd())return;try{const n=AC.createBuffer(1,Math.floor(AC.sampleRate*dur),AC.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource();s.buffer=n;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain(),t=AC.currentTime;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+(att||.01));g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl).connect(g).connect(AC.destination);s.start(t)}catch(e){}};
    const tone=(fr,dur,type,vol,to)=>{if(!AC||!snd())return;try{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type;o.frequency.setValueAtTime(fr,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+dur)}catch(e){}};
    const SFX={bounce:v=>tone(105,.1,'sine',.32*(v||1)),rim:v=>{tone(520,.4,'triangle',.16*v);tone(790,.3,'sine',.08*v)},board:v=>{tone(150,.16,'square',.07*v);noise(.12,900,'lowpass',.7,.12*v)},swish:()=>noise(.32,4300,'bandpass',.8,.34,.02),cheer:v=>noise(2.2,700,'lowpass',.5,v,.25),aww:()=>tone(240,1,'sawtooth',.035,150)};
    const vib=p=>{try{if(window.CSET&&CSET.get&&CSET.get().vib===false)return;navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
    // tireur : couleurs de l'équipe
    let h0=0;for(const c of who)h0=(h0*31+c.charCodeAt(0))|0;
    const SK=['#f1c7a3','#d9a77c','#b97a52','#8d5a3b','#6b4029'][Math.abs(h0)%5],JR=team.c||'#1d4ed8',NUM=String(Math.abs(h0)%45+1),LAST=(who.split(' ').pop()||'').toUpperCase().slice(0,10);
    // public (fixe, couleurs aléatoires)
    const CROWD=[];for(let r=0;r<7;r++)for(let i=0;i<46;i++)CROWD.push({x:-9+i*.4+(r%2)*.2+Math.random()*.1,y:BASE+1.6+r*.75,z:.9+r*.62,c:['#e11d48','#f59e0b','#3b82f6','#f8fafc','#22c55e','#a855f7',JR,JR,'#111827'][Math.floor(Math.random()*9)],ph:Math.random()*6});
    // état
    let shot=0,made=0,streak=0,ph='prep',pt=0,meter=-1,aimT=Math.random()*6,aim=0,netT=0,cheer=0,last=performance.now(),touch=0,board=0,isMade=false,shortFlag=false,result='',flash=0,jumpZ=0,arm=0,knee=0,overT=0;
    const ball={x:SX+.25,y:SY+.25,z:1,vx:0,vy:0,vz:0,live:false};
    const need=.62,tl=clamp(.058+bonus*1.4,.05,.12);
    const aimW=()=>clamp(1.15-ppg*.011,.72,1.15)*(1.35+streak*.16+shot*.05);
    const setMsg=(t,c)=>{msg.textContent=t;msg.style.color=c||''};
    const startShot=()=>{ph='prep';pt=0;meter=-1;arm=0;knee=0;jumpZ=0;ball.live=false;touch=0;board=0;isMade=false;shortFlag=false;result='';overT=0;
      setMsg(`Lancer ${shot+1} / 10${streak>=3?' · 🔥 série de '+streak:''}`)};
    startShot();
    const release=()=>{if(ph!=='charge')return;ph='fly';pt=0;arm=1;
      const m=Math.min(meter,1.12),e=m-need,inZone=Math.abs(e)<=tl;
      // erreurs : profondeur (puissance) et côté (viseur), un peu de hasard selon le joueur
      const sk=clamp(ppg/30,.15,1),wob=(1-sk)*.035;
      const ey=(inZone?e*.55:e*2.35)+(Math.random()-.5)*wob*2,ex=aim*.33+(Math.random()-.5)*wob*2;
      shortFlag=ey<-.35;good=inZone&&Math.abs(aim)<.25;
      const tx=HX+ex,ty=HY+ey-.02,tz=HZr+.01,T=1.14,sx=SX+.08,sy=SY+.32,sz=2.42;
      ball.x=sx;ball.y=sy;ball.z=sz;ball.vx=(tx-sx)/T;ball.vy=(ty-sy)/T;ball.vz=(tz-sz+.5*G*T*T)/T;ball.live=true;meter=-1;
      setMsg(inZone&&Math.abs(aim)<.25?'Bonne mécanique…':Math.abs(e)>tl?(e<0?'Trop court…':'Trop fort…'):Math.abs(aim)>=.25?(aim<0?'Parti à gauche…':'Parti à droite…'):'…',inZone&&Math.abs(aim)<.25?'#1f9d55':'#c53030')};
    const down=()=>{ac();if(ph==='aim'){ph='charge';meter=0}};
    const up=()=>{if(ph==='charge')release()};
    btn.addEventListener('pointerdown',e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);if(btn.dataset.end){ft(team,pl);return}down()});
    btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);
    cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);down()});cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    S.onkeydown=e=>{if(e.key===' '&&$('ftc')){e.preventDefault();if(!e.repeat)down()}};S.onkeyup=e=>{if(e.key===' '&&$('ftc')){e.preventDefault();up()}};
    // physique du ballon : gravité, cercle (anneau), panneau, filet, sol
    const rimHit=()=>{const dx=ball.x-HX,dy=ball.y-HY,r=hyp(dx,dy)||1e-6,px=HX+dx/r*RR,py=HY+dy/r*RR,nx=ball.x-px,ny=ball.y-py,nz=ball.z-HZr,d=hyp(nx,ny,nz);
      if(d<BR&&d>0){const ux=nx/d,uy=ny/d,uz=nz/d,vn=ball.vx*ux+ball.vy*uy+ball.vz*uz;ball.x+=ux*(BR-d);ball.y+=uy*(BR-d);ball.z+=uz*(BR-d);
        if(vn<0){const e=.52;ball.vx-=(1+e)*vn*ux;ball.vy-=(1+e)*vn*uy;ball.vz-=(1+e)*vn*uz;ball.vx*=.86;ball.vy*=.86;ball.vx+=(Math.random()-.5)*.25;ball.vy+=(Math.random()-.5)*.25;
          if(-vn>.35){touch++;SFX.rim(clamp(-vn/4,.25,1));vib(8)}}}};
    const phys=dt=>{const pz=ball.z;ball.vz-=G*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.z+=ball.vz*dt;
      rimHit();
      // panneau
      if(ball.y+BR>BOARD&&ball.y<BOARD+.2&&Math.abs(ball.x)<.92&&ball.z>2.9&&ball.z<3.97&&ball.vy>0){ball.y=BOARD-BR;ball.vy*=-.58;ball.vx*=.9;if(!board)SFX.board(1);board++}
      // filet : le ballon passe dans le cercle
      const r=hyp(ball.x-HX,ball.y-HY);
      if(!isMade&&pz>=HZr&&ball.z<HZr&&r<RR-BR*.55){isMade=true;netT=1;SFX.swish();}
      if(isMade&&ball.z<HZr&&ball.z>HZr-.45){ball.vx*=.9;ball.vy*=.9;ball.vx+=(HX-ball.x)*.6;ball.vy+=(HY-ball.y)*.6;if(ball.vz<-3.2)ball.vz*=.96}
      // sol
      if(ball.z<BR){ball.z=BR;if(ball.vz<-1){SFX.bounce(clamp(-ball.vz/6,.2,1));ball.vz*=-.62}else ball.vz=0;ball.vx*=.85;ball.vy*=.85}};
    const finishShot=()=>{const ok=isMade;shot++;if(ok){made++;streak++}else streak=0;
      const perfect=ok&&good&&!touch&&!board;bestStreak=Math.max(bestStreak,streak);
      if(ok){if(perfect)perfects++;const ev=window.CSEVT;if(ev){ev('ft_made',1);if(perfect)ev('ft_perfect',1);ev('ft_streak',streak)}pts+=(perfect?15:10)*(streak>=3?2:1);const c=bank(perfect?250:200);setMsg((perfect?'⭐ PARFAIT ! ':'')+(streak===3?'🔥 EN FEU ! ':'')+(c?'+'+c+' 💰':''),'#1f9d55')}
      else{const l=penal(50);if(l)setMsg('−'+l+' 💰','#c53030')}
      $('fpts').textContent=pts;wal();
      const i=$('fsh').children[shot-1];i.className=ok?'y':'n';i.textContent=ok?'✓':'✗';$('fsc').textContent=made+' / '+shot;
      if(shot>=10){ph='end';const rec=prev==null||made>prev;if(rec)best[team.id]=made;store(key,best);
        const bon=bank((made===10?500:0)+(rec&&prev!=null?200:0));wal();
        $('fsc').innerHTML=`${made} / 10 ${rec?'<span class="win" style="display:inline-block">🏆 Record !</span>':''}`;$('fbest').textContent=best[team.id]+'/10';
        setMsg(made===10?'Sans faute ! Incroyable 🤯':made>=9?'🔥 Un vrai shooteur !':made>=7?'👏 Très bon pourcentage !':made>=5?'Pas mal, continue à t’entraîner.':'Dur… la mécanique viendra !');btn.textContent='🔁 Rejouer';btn.dataset.end='1';
        btn.insertAdjacentHTML('afterend',`<div class="list"><div class="mini" style="min-height:0;display:block">🏀 <b>${made}/10</b> paniers · <b>${pts}</b> points · <b>${perfects}</b> parfaits · meilleure série <b>${bestStreak}</b><br>💰 <b>+${earned} pts</b> gagnés${bon?` (dont ${bon} de bonus)`:''}${lost?` · <b style="color:#b91c1c">−${lost} pts</b> perdus`:''} · tu as <b>${window.CSW?CSW.bal():0} pts</b></div></div><button class="jgo" id="fbuy" style="background:linear-gradient(135deg,#7c3aed,#f59e0b);color:#fff">🎁 Acheter des joueurs (packs)</button><div class="chips" style="justify-content:center"><button class="chip" id="fplayer">Autre joueur</button><button class="chip" id="fteam">Autre équipe</button></div>`);
        $('fbuy').onclick=()=>{stop();if(window.DT){DT.open();setTimeout(()=>{const b=document.querySelector('#shb [data-v="packs"]');if(b)b.click()},60)}};$('fplayer').onclick=()=>ft(team);$('fteam').onclick=()=>ft();
        try{const X=window.CSSFX;if(X)made>=7||rec?X.cheer():X.end()}catch(e){}
        return}
      startShot()};
    const outcomeText=()=>{if(isMade){vib([12,30,12]);if(board)return['🪵 Panneau… et dedans !','#1f9d55'];if(!touch)return['💦 SWISH ! Que du filet','#1f9d55'];if(touch>=3)return['🌀 Ça tourne… et ça rentre !','#1f9d55'];return['✅ Touche le cercle… dedans !','#1f9d55']}
      vib([30,30,30]);if(!touch&&!board)return[shortFlag?'😬 Airball ! Trop court':'😬 Airball !','#c53030'];if(board&&!touch)return['Le panneau, puis dehors.','#c53030'];if(touch>=3)return['🌀 Il tourne… et ressort !','#c53030'];return['❌ Sur le cercle… dehors.','#c53030']};
    // dessin
    const rr=(x,y,w,h,r)=>{cx.beginPath();cx.roundRect?cx.roundRect(x,y,w,h,r):cx.rect(x,y,w,h)};
    const drawCrowd=t=>{const g=cx.createLinearGradient(0,0,0,HZ+H*.1);g.addColorStop(0,'#070b16');g.addColorStop(1,'#1e293b');cx.fillStyle=g;cx.fillRect(0,0,W,H);
      // panneau LED
      const a=pr(-6,BASE+1.1,1.1),b=pr(6,BASE+1.1,.35);cx.fillStyle='#0f172a';cx.fillRect(a.x,a.y,b.x-a.x,b.y-a.y);cx.fillStyle='#f59e0b';cx.font=`800 ${Math.max(9,(b.y-a.y)*.62)}px Barlow,system-ui,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(cheer>0?'★ PANIER ★   ★ PANIER ★':'COURTSIDE · LANCERS FRANCS · COURTSIDE',W/2,(a.y+b.y)/2);
      for(let i=CROWD.length-1;i>=0;i--){const c=CROWD[i],j=cheer>0?Math.abs(Math.sin(t*9+c.ph))*.25*cheer:Math.sin(t*1.5+c.ph)*.02,q=pr(c.x,c.y,c.z+j);if(q.x<-10||q.x>W+10)continue;const r=Math.max(1.5,.17*q.k);
        cx.fillStyle=c.c;cx.fillRect(q.x-r*1.1,q.y,r*2.2,r*2.6);cx.fillStyle='#c9a07a';cx.beginPath();cx.arc(q.x,q.y-r*.3,r*.8,0,7);cx.fill()}
      // bâtons gonflables qui s'agitent derrière le panier (pour déconcentrer le tireur)
      if(ph==='aim'||ph==='charge'){for(let i=0;i<8;i++){const x=-1.6+i*.46,q=pr(x,BASE+1.7,1.6),s=Math.sin(t*7+i)*.5,len=.75*q.k;cx.strokeStyle=i%2?'#ef4444':'#fafafa';cx.lineWidth=Math.max(2,.1*q.k);cx.lineCap='round';cx.beginPath();cx.moveTo(q.x,q.y);cx.lineTo(q.x+Math.sin(s)*len,q.y-Math.cos(s)*len);cx.stroke()}}};
    const drawFloor=()=>{const P=[pr(-8,2.2,0),pr(8,2.2,0),pr(8,BASE+1.5,0),pr(-8,BASE+1.5,0)];cx.fillStyle='#c98b4f';cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.fill();
      for(let i=-16;i<=16;i++){const a=pr(i*.5,2.2,0),b=pr(i*.5,BASE,0);cx.strokeStyle=i%2?'rgba(120,70,30,.12)':'rgba(255,230,190,.08)';cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
      const L=[pr(-2.45,SY-.05,0),pr(2.45,SY-.05,0),pr(2.45,BASE,0),pr(-2.45,BASE,0)];cx.fillStyle=JR;cx.globalAlpha=.55;cx.beginPath();L.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.fill();cx.globalAlpha=1;
      cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();L.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.closePath();cx.stroke();
      const b1=pr(-8,BASE,0),b2=pr(8,BASE,0);cx.beginPath();cx.moveTo(b1.x,b1.y);cx.lineTo(b2.x,b2.y);cx.stroke();
      // demi-cercle de la ligne des lancers
      cx.beginPath();for(let a=0;a<=Math.PI;a+=.1){const p=pr(Math.cos(a)*1.8,SY-.05-Math.sin(a)*1.8,0);a?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y)}cx.stroke();
      // repères le long de la raquette
      [1.75,2.6,3.45].forEach(d=>[-1,1].forEach(s=>{const a=pr(s*2.45,BASE-d,0),b=pr(s*2.75,BASE-d,0);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}))};
    const drawBoard=()=>{const s1=pr(0,BASE+.9,0),s2=pr(0,BASE+.9,3.3),s3=pr(0,BOARD+.06,3.3);cx.strokeStyle='#64748b';cx.lineWidth=Math.max(3,.18*s1.k);cx.beginPath();cx.moveTo(s1.x,s1.y);cx.lineTo(s2.x,s2.y);cx.lineTo(s3.x,s3.y);cx.stroke();
      const a=pr(-.915,BOARD,3.95),b=pr(.915,BOARD,2.9);cx.fillStyle='rgba(226,232,240,.18)';cx.fillRect(a.x,a.y,b.x-a.x,b.y-a.y);cx.strokeStyle='#f8fafc';cx.lineWidth=2.5;cx.strokeRect(a.x,a.y,b.x-a.x,b.y-a.y);
      const c=pr(-.295,BOARD,3.5),d=pr(.295,BOARD,3.05);cx.lineWidth=2;cx.strokeRect(c.x,c.y,d.x-c.x,d.y-c.y);
      if(flash>0){cx.fillStyle=`rgba(255,80,60,${flash*.5})`;cx.fillRect(a.x,a.y-4,b.x-a.x,3)}};
    const ringPts=(z,r)=>{const L=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI*2;L.push(pr(HX+Math.cos(a)*r,HY+Math.sin(a)*r,z))}return L};
    const drawRim=front=>{const P=ringPts(HZr,RR);cx.strokeStyle='#ea580c';cx.lineWidth=Math.max(2.5,.035*P[0].k);cx.beginPath();
      // arrière = moitié éloignée (sin>0), avant = moitié proche
      let st=false;for(let i=0;i<=24;i++){const a=i/24*Math.PI*2,isF=Math.sin(a)<0;if(isF===front){const p=P[i];st?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y);st=true}else st=false}cx.stroke();
      if(!front){const a=pr(HX,HY+RR,HZr),b=pr(HX,BOARD,HZr);cx.lineWidth=3;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}};
    const drawNet=t=>{const top=ringPts(HZr,RR),sw=netT*Math.sin(t*28)*.05,mid=[],bot=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI*2;mid.push(pr(HX+Math.cos(a)*(RR*.8)+sw,HY+Math.sin(a)*(RR*.8),HZr-.22-netT*.1));bot.push(pr(HX+Math.cos(a)*(RR*.58)-sw,HY+Math.sin(a)*(RR*.58),HZr-.44+netT*.06))}
      cx.strokeStyle='rgba(248,250,252,.85)';cx.lineWidth=1;cx.beginPath();for(let i=0;i<24;i+=2){cx.moveTo(top[i].x,top[i].y);cx.lineTo(mid[i+1].x,mid[i+1].y);cx.lineTo(bot[i].x,bot[i].y);cx.moveTo(top[i+2].x,top[i+2].y);cx.lineTo(mid[i+1].x,mid[i+1].y);cx.lineTo(bot[i+2].x,bot[i+2].y)}cx.stroke();
      cx.beginPath();mid.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke();cx.beginPath();bot.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke()};
    const drawBall=()=>{const q=pr(ball.x,ball.y,ball.z),r=Math.max(3,BR*q.k),sh=pr(ball.x,ball.y,0);
      cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(sh.x,sh.y,r,r*.35,0,0,7);cx.fill();
      const g=cx.createRadialGradient(q.x-r*.35,q.y-r*.35,r*.1,q.x,q.y,r);g.addColorStop(0,'#fb923c');g.addColorStop(1,'#c2410c');cx.fillStyle=g;cx.beginPath();cx.arc(q.x,q.y,r,0,7);cx.fill();
      cx.strokeStyle='rgba(40,15,5,.7)';cx.lineWidth=Math.max(1,r*.12);cx.beginPath();cx.arc(q.x,q.y,r,0,7);cx.moveTo(q.x-r,q.y);cx.lineTo(q.x+r,q.y);cx.moveTo(q.x,q.y-r);cx.lineTo(q.x,q.y+r);cx.stroke()};
    const drawShooter=()=>{const ft0=pr(SX,SY,0),u=ft0.k,X=ft0.x,Yb=ft0.y,z=v=>Yb-v*u,kn=knee*.12,jz=jumpZ;
      cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(X,Yb,.45*u,.1*u,0,0,7);cx.fill();
      // jambes
      cx.fillStyle=SK;[-1,1].forEach(s=>{cx.fillRect(X+s*.13*u-.07*u,z(.95-kn+jz),.14*u,(.95-kn)*u-.1*u)});cx.fillStyle='#f8fafc';[-1,1].forEach(s=>rr(X+s*.13*u-.09*u,z(.12+jz),.18*u,.12*u,3)||cx.fill());
      // short
      cx.fillStyle=JR;rr(X-.27*u,z(1.12-kn+jz),.54*u,.38*u,4);cx.fill();
      // maillot (dos)
      const top=1.62-kn+jz;cx.fillStyle=JR;rr(X-.26*u,z(top),.52*u,(top-1.02+kn-jz)*u+.02*u,6);cx.fill();cx.fillStyle='rgba(255,255,255,.12)';cx.fillRect(X-.26*u,z(top),.52*u,.04*u);
      cx.fillStyle='#fff';cx.textAlign='center';cx.textBaseline='middle';cx.font=`800 ${Math.max(7,.07*u)}px Barlow,system-ui,sans-serif`;cx.fillText(LAST,X,z(top-.09));cx.font=`800 ${Math.max(10,.2*u)}px "Barlow Condensed",Barlow,sans-serif`;cx.fillText(NUM,X,z(top-.28));
      // bras : repos → au front → bras tendus (suivi du geste)
      const shY=top-.05,hold=ph==='charge'||ph==='aim',L={x:X-.25*u,y:z(shY)},R={x:X+.25*u,y:z(shY)};
      let hl,hr;if(arm>0){hl={x:X-.04*u,y:z(shY+.75)};hr={x:X+.06*u,y:z(shY+.8)}}else if(hold){hl={x:X-.08*u,y:z(shY+.32+meterLift())};hr={x:X+.1*u,y:z(shY+.28+meterLift())}}else{hl={x:X-.33*u,y:z(shY-.55)};hr={x:X+.33*u,y:z(shY-.45+dribHand())}}
      cx.strokeStyle=SK;cx.lineCap='round';cx.lineWidth=.1*u;[[L,hl],[R,hr]].forEach(([a,b])=>{const m={x:(a.x+b.x)/2+(b.x<a.x?-1:1)*.06*u,y:(a.y+b.y)/2+.04*u};cx.beginPath();cx.moveTo(a.x,a.y);cx.quadraticCurveTo(m.x,m.y,b.x,b.y);cx.stroke()});
      // tête
      cx.fillStyle=SK;cx.beginPath();cx.arc(X,z(top+.16),.115*u,0,7);cx.fill();cx.fillStyle='#1c1917';cx.beginPath();cx.arc(X,z(top+.19),.115*u,Math.PI*1.05,Math.PI*1.95);cx.fill();cx.fillRect(X-.1*u,z(top+.24),.2*u,.07*u);
      return{hl,hr,u}};
    const meterLift=()=>ph==='charge'?Math.min(meter,1)*.12:0;
    const dribHand=()=>ph==='prep'?Math.abs(Math.sin(pt*Math.PI/.42))*.18:0;
    const drawHUD=t=>{// viseur au-dessus du cercle
      if(ph==='aim'||ph==='charge'){const q=pr(HX+aim*.33,HY,HZr+.02),r=Math.max(9,.2*q.k),good=Math.abs(aim)<.25;cx.strokeStyle=good?'#4ade80':'#fbbf24';cx.lineWidth=2.5;cx.beginPath();cx.arc(q.x,q.y,r,0,7);cx.moveTo(q.x-r*1.5,q.y);cx.lineTo(q.x-r*.5,q.y);cx.moveTo(q.x+r*.5,q.y);cx.lineTo(q.x+r*1.5,q.y);cx.stroke();
        const c=pr(HX,HY,HZr+.02);cx.fillStyle='rgba(74,222,128,.25)';cx.fillRect(c.x-.25*.33*c.k,c.y-2,.5*.33*c.k,4)}
      // jauge de puissance verticale à côté du tireur
      if(ph==='aim'||ph==='charge'){const h=H*.56,y=H*.22,w=14,x=W-w-16,m=ph==='charge'?Math.min(meter,1):0;
        cx.fillStyle='rgba(15,23,42,.85)';rr(x-3,y-3,w+6,h+6,6);cx.fill();cx.fillStyle='#334155';cx.fillRect(x,y,w,h);cx.fillStyle='#22c55e';cx.fillRect(x,y+h*(1-need-tl),w,h*tl*2);
        if(m>0){const g=cx.createLinearGradient(0,y+h,0,y);g.addColorStop(0,'#fde047');g.addColorStop(.6,'#f97316');g.addColorStop(1,'#dc2626');cx.fillStyle=g;cx.globalAlpha=.85;cx.fillRect(x+2,y+h*(1-m),w-4,h*m);cx.globalAlpha=1;cx.fillStyle=Math.abs(m-need)<=tl?'#bbf7d0':'#fff';cx.fillRect(x-4,y+h*(1-m)-2,w+8,4)}}
      // bandeau
      cx.fillStyle='rgba(15,23,42,.78)';rr(10,10,Math.min(W-20,230),30,10);cx.fill();cx.fillStyle='#fff';cx.font='800 14px Barlow,system-ui,sans-serif';cx.textAlign='left';cx.textBaseline='middle';
      cx.fillText(`LF ${Math.min(shot+1,10)}/10 · ${made} réussi${made>1?'s':''}${streak>=3?' · 🔥'+streak:''}`,20,25);
      if(ph==='aim'){cx.fillStyle='rgba(255,255,255,.85)';cx.font='700 13px Barlow,system-ui,sans-serif';cx.textAlign='center';cx.fillText('Maintiens pour plier les genoux…',W/2,H-16)}
      if(result){cx.font=`900 ${Math.round(W*.075)}px "Barlow Condensed",Barlow,sans-serif`;cx.textAlign='center';cx.fillStyle='rgba(0,0,0,.45)';cx.fillText(result,W/2+2,H*.5+2);cx.fillStyle=isMade?'#fde047':'#f87171';cx.fillText(result,W/2,H*.5)}};
    const frame=t=>{drawCrowd(t);drawFloor();drawBoard();
      const behind=ball.live&&ball.y>HY;drawRim(false);if(ball.live&&behind)drawBall();drawNet(t);
      if(ball.live&&!behind&&ball.z<HZr&&hyp(ball.x-HX,ball.y-HY)<RR+.05)drawBall();
      drawRim(true);
      const inHands=!ball.live,early=ball.live&&ball.y<SY+.6;
      if(ball.live&&!behind&&!(ball.z<HZr&&hyp(ball.x-HX,ball.y-HY)<RR+.05)&&!early)drawBall();
      if(early)drawBall();
      const s=drawShooter();
      if(inHands){// ballon dans les mains : dribble, ou tenu au front
        if(ph==='prep'){const bz=.12+Math.abs(Math.cos(pt*Math.PI/.42))*.82;ball.x=SX+.33;ball.y=SY+.3;ball.z=bz}else if(ph==='aim'||ph==='charge'){ball.x=SX+.03;ball.y=SY+.22;ball.z=1.9-knee*.12+meterLift()}
        if(ph==='prep'){drawBall()}else{const q=pr(ball.x,ball.y,ball.z);const r=Math.max(3,BR*q.k);cx.fillStyle='#ea580c';cx.beginPath();cx.arc(q.x,q.y,r,0,7);cx.fill();cx.strokeStyle='rgba(40,15,5,.7)';cx.lineWidth=1.2;cx.beginPath();cx.arc(q.x,q.y,r,0,7);cx.stroke();
          cx.strokeStyle=SK;cx.lineWidth=.1*s.u;cx.beginPath();cx.moveTo(s.hl.x,s.hl.y);cx.lineTo(q.x-r*.8,q.y);cx.moveTo(s.hr.x,s.hr.y);cx.lineTo(q.x+r*.6,q.y+r*.4);cx.stroke()}}
      drawHUD(t)};
    // boucle
    const loop=n=>{if($('sheet').hidden||!document.body.contains(cv)){stop();window.removeEventListener('resize',onR);return}
      const dt=Math.min(.05,(n-last)/1000);last=n;const t=n/1000;
      aimT+=dt*aimW();aim=Math.sin(aimT)*.92+Math.sin(aimT*2.7)*.12;
      netT=Math.max(0,netT-dt*1.6);cheer=Math.max(0,cheer-dt*.5);flash=Math.max(0,flash-dt*2);
      if(ph==='prep'){const p0=pt;pt+=dt;if(Math.floor(p0/.42)!==Math.floor(pt/.42))SFX.bounce(.8);if(pt>=1.26){ph='aim';pt=0}}
      else if(ph==='charge'){meter+=dt/1.05;knee=Math.min(1,meter*1.4);if(meter>=1.12)release()}
      else if(ph==='aim'){knee=Math.max(0,knee-dt*3)}
      else if(ph==='fly'){pt+=dt;knee=Math.max(0,knee-dt*4);jumpZ=pt<.35?Math.sin(pt/.35*Math.PI)*.12:0;if(pt>.9)arm=Math.max(0,arm-dt*.8);
        const sub=8;for(let i=0;i<sub;i++)phys(dt/sub);
        const r=hyp(ball.x-HX,ball.y-HY);
        if(!result&&(isMade&&ball.z<HZr-.5||(!isMade&&pt>.6&&(ball.z<2.4||ball.y>BASE||Math.abs(ball.x)>3)&&ball.vz<0&&r>RR))){const [tx,c]=outcomeText();result=tx.replace(/^[^A-Za-zÀ-ÿ]+/,'').split('!')[0].split('…')[0].toUpperCase().slice(0,22)||'RATÉ';setMsg(tx,c);
          if(isMade){cheer=1;SFX.cheer(.35+streak*.05)}else{SFX.aww();flash=1}overT=0}
        if(result){overT+=dt;if(overT>1.6)finishShot()}
        else if(pt>5){isMade=false;result='RATÉ';setMsg('❌ Raté.','#c53030');overT=0}}
      try{frame(t)}catch(e){}
      raf=requestAnimationFrame(loop)};
    raf=requestAnimationFrame(loop)}


  // Le bouton « Lancers francs » du menu Jeux ouvre cette version
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#shb #j2');if(!b)return;e.preventDefault();e.stopImmediatePropagation();ft()},true);
  window.CSFT3D={open:()=>{lastFocus=document.activeElement;$('sheet').hidden=false;ft()}};
})();
