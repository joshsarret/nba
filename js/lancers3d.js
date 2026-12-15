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
    // couleurs du ballon choisi dans la boutique
    const BC=(window.CSW&&CSW.ballLook&&CSW.ballLook())||['#fdba74','#f97316','#9a3412'],BLUM=(()=>{const n=parseInt(BC[1].slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255})();
    const size=()=>{const r=cv.getBoundingClientRect();DPR=Math.min(2,window.devicePixelRatio||1);W=r.width||340;H=Math.round(W*.8);cv.style.height=H+'px';cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0);F=W*1.05;HZ=H*.36};size();
    const onR=()=>size();window.addEventListener('resize',onR);
    // monde (mètres) : x latéral, y profondeur depuis la caméra, z hauteur. Caméra télé basse, juste derrière l'épaule du tireur
    const CZ=2.6,SX=-.3,SY=3.4,HX=0,HY=7.8,HZr=3.05,RR=.229,BR=.12,BOARD=HY+.38,BASE=BOARD+1.22,G=9.81;
    // zoom de la caméra (pendant le vol du ballon, elle se rapproche du cercle)
    let ZM=1,ZX=0,ZY=0,RS=0;
    const pr0=(x,y,z)=>({x:W/2+F*x/y,y:HZ-F*(z-CZ)/y,k:F/y});
    const pr=(x,y,z)=>{const p=pr0(x,y,z);return{x:ZX+(p.x-ZX)*ZM,y:ZY+(p.y-ZY)*ZM,k:p.k*ZM}};
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
    const shadeC=(hex,f)=>{const n=parseInt(String(hex).slice(1),16);if(isNaN(n))return hex;return`rgb(${Math.min(255,Math.round((n>>16)*f))},${Math.min(255,Math.round((n>>8&255)*f))},${Math.min(255,Math.round((n&255)*f))})`};
    // sons générés : ambiance de salle en continu (elle se tait pendant le tir), rebonds, cercle, filet, public
    let AC=null,AMB=null;const snd=()=>!(window.CSET&&CSET.get&&CSET.get().voice===false);
    const ac=()=>{if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)();if(snd()){const n=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=n.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}const s=AC.createBufferSource();s.buffer=n;s.loop=true;const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=650;const g=AC.createGain();g.gain.value=0;s.connect(fl).connect(g).connect(AC.destination);s.start();AMB={s,g}}}catch(e){}};
    const amb=v=>{if(AMB&&AC)try{AMB.g.gain.setTargetAtTime(v,AC.currentTime,.25)}catch(e){}};
    const ambStop=()=>{if(AMB)try{AMB.s.stop()}catch(e){}AMB=null};
    const noise=(dur,f,type,q,vol,att)=>{if(!AC||!snd())return;try{const n=AC.createBuffer(1,Math.floor(AC.sampleRate*dur),AC.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource();s.buffer=n;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain(),t=AC.currentTime;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+(att||.01));g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl).connect(g).connect(AC.destination);s.start(t)}catch(e){}};
    const tone=(fr,dur,type,vol,to)=>{if(!AC||!snd())return;try{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type;o.frequency.setValueAtTime(fr,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+dur)}catch(e){}};
    const SFX={bounce:v=>tone(105,.1,'sine',.32*(v||1)),rim:v=>{tone(520,.4,'triangle',.16*v);tone(790,.3,'sine',.08*v)},board:v=>{tone(150,.16,'square',.07*v);noise(.12,900,'lowpass',.7,.12*v)},swish:()=>noise(.32,4300,'bandpass',.8,.34,.02),cheer:v=>noise(2.2,700,'lowpass',.5,v,.25),aww:()=>tone(240,1,'sawtooth',.035,150),ooh:()=>{tone(330,.9,'sawtooth',.03,210);tone(262,.9,'sawtooth',.025,175);noise(.9,600,'lowpass',.6,.14,.15)}};
    const vib=p=>{try{if(window.CSET&&CSET.get&&CSET.get().vib===false)return;navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
    // tireur : couleurs de l'équipe
    let h0=0;for(const c of who)h0=(h0*31+c.charCodeAt(0))|0;
    const SK=['#f1c7a3','#d9a77c','#b97a52','#8d5a3b','#6b4029'][Math.abs(h0)%5],HR=['#1c1917','#2b1a10','#111','#3b2412'][Math.abs(h0>>3)%4],JR=(window.CSW&&CSW.jerseyLook&&CSW.jerseyLook())||team.c||'#1d4ed8',NUM=String(Math.abs(h0)%45+1),LAST=(who.split(' ').pop()||'').toUpperCase().slice(0,10);
    // maillot clair : numéro foncé ; terrain et effet de panier choisis dans la boutique
    const JTXT=(()=>{const n=parseInt(String(JR).slice(1),16);return isNaN(n)||((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255<.72?'#fff':'#111827'})();
    const FL=(window.CSW&&CSW.courtLook&&CSW.courtLook())||['#b97a43','#d9a066'],FX=(window.CSW&&CSW.basketFx&&CSW.basketFx())||null,PT=[];
    const burst=()=>{if(!FX)return;const rp=pr(HX,HY,HZr+.3);for(let i=0;i<(FX.c?70:34);i++){const a=Math.random()*Math.PI*2,sp=(.25+Math.random()*.75)*W*(FX.slow?.35:.75);PT.push({x:rp.x,y:rp.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-(FX.up?W*.25:W*.45),g:FX.g?FX.g[i%FX.g.length]:null,c:FX.c?FX.c[i%FX.c.length]:null,s:FX.g?14+Math.random()*12:4+Math.random()*4,r:Math.random()*6,vr:(Math.random()-.5)*12,l:1.8+Math.random()*.6})}};
    const drawPT=dt=>{for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.l-=dt;if(p.l<=0){PT.splice(i,1);continue}p.vy+=(FX&&FX.up?-H*.5:FX&&FX.slow?H*.25:H*1.1)*dt;p.vx*=1-dt*.8;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;cx.globalAlpha=Math.min(1,p.l);
      if(p.g){cx.font=`${Math.round(p.s)}px system-ui,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(p.g,p.x,p.y)}else{cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s,p.s,p.s*2);cx.restore()}}cx.globalAlpha=1};
    // public (fixe, couleurs aléatoires)
    const CROWD=[];for(let r=0;r<7;r++)for(let i=0;i<46;i++)CROWD.push({x:-9+i*.4+(r%2)*.2+Math.random()*.1,y:BASE+1.6+r*.75,z:.9+r*.62,c:['#e11d48','#f59e0b','#3b82f6','#f8fafc','#22c55e','#a855f7',JR,JR,'#111827'][Math.floor(Math.random()*9)],ph:Math.random()*6});
    // état
    let shot=0,made=0,streak=0,ph='prep',pt=0,meter=-1,aimT=Math.random()*6,aim=0,netT=0,cheer=0,last=performance.now(),touch=0,board=0,isMade=false,shortFlag=false,result='',flash=0,jumpZ=0,arm=0,knee=0,overT=0,rimT=0;
    const ball={x:SX+.25,y:SY+.25,z:1,vx:0,vy:0,vz:0,live:false,rot:0,spin:0};
    const need=.62,tl=clamp(.058+bonus*1.4,.05,.12);
    const aimW=()=>clamp(1.15-ppg*.011,.72,1.15)*(1.35+streak*.16+shot*.05);
    const setMsg=(t,c)=>{msg.textContent=t;msg.style.color=c||''};
    const startShot=()=>{ph='prep';pt=0;meter=-1;arm=0;knee=0;jumpZ=0;ball.live=false;ball.spin=0;touch=0;board=0;isMade=false;shortFlag=false;result='';overT=0;
      setMsg(`Lancer ${shot+1} / 10${streak>=3?' · 🔥 série de '+streak:''}`)};
    startShot();
    const release=()=>{if(ph!=='charge')return;ph='fly';pt=0;arm=1;
      const m=Math.min(meter,1.12),e=m-need,inZone=Math.abs(e)<=tl;
      // erreurs : profondeur (puissance) et côté (viseur), un peu de hasard selon le joueur
      const sk=clamp(ppg/30,.15,1),wob=(1-sk)*.035;
      const ey=(inZone?e*.55:e*2.35)+(Math.random()-.5)*wob*2,ex=aim*.33+(Math.random()-.5)*wob*2;
      shortFlag=ey<-.35;good=inZone&&Math.abs(aim)<.25;
      const tx=HX+ex,ty=HY+ey-.02,tz=HZr+.01,T=1.14,sx=SX+.08,sy=SY+.32,sz=2.42;
      ball.x=sx;ball.y=sy;ball.z=sz;ball.vx=(tx-sx)/T;ball.vy=(ty-sy)/T;ball.vz=(tz-sz+.5*G*T*T)/T;ball.live=true;ball.spin=-(12+Math.random()*4);meter=-1;
      setMsg(inZone&&Math.abs(aim)<.25?'Bonne mécanique…':Math.abs(e)>tl?(e<0?'Trop court…':'Trop fort…'):Math.abs(aim)>=.25?(aim<0?'Parti à gauche…':'Parti à droite…'):'…',inZone&&Math.abs(aim)<.25?'#1f9d55':'#c53030')};
    const down=()=>{ac();if(ph==='aim'){ph='charge';meter=0}};
    const up=()=>{if(ph==='charge')release()};
    btn.addEventListener('pointerdown',e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);if(btn.dataset.end){ft(team,pl);return}down()});
    btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);
    cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);down()});cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    S.onkeydown=e=>{if(e.key===' '&&$('ftc')){e.preventDefault();if(!e.repeat)down()}};S.onkeyup=e=>{if(e.key===' '&&$('ftc')){e.preventDefault();up()}};
    // physique du ballon : gravité, rotation (effet rétro), cercle (anneau), panneau, filet, sol
    const rimHit=()=>{const dx=ball.x-HX,dy=ball.y-HY,r=hyp(dx,dy)||1e-6,px=HX+dx/r*RR,py=HY+dy/r*RR,nx=ball.x-px,ny=ball.y-py,nz=ball.z-HZr,d=hyp(nx,ny,nz);
      if(d<BR&&d>0){const ux=nx/d,uy=ny/d,uz=nz/d,vn=ball.vx*ux+ball.vy*uy+ball.vz*uz;ball.x+=ux*(BR-d);ball.y+=uy*(BR-d);ball.z+=uz*(BR-d);
        if(vn<0){const e=.52;ball.vx-=(1+e)*vn*ux;ball.vy-=(1+e)*vn*uy;ball.vz-=(1+e)*vn*uz;ball.vx*=.86;ball.vy*=.86;ball.vx+=(Math.random()-.5)*.25;ball.vy+=(Math.random()-.5)*.25;
          if(-vn>.35){touch++;rimT=Math.min(1,rimT+clamp(-vn/3,.3,1));ball.spin*=.45;SFX.rim(clamp(-vn/4,.25,1));vib(8)}}}};
    const phys=dt=>{const pz=ball.z;ball.vz-=G*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.z+=ball.vz*dt;ball.rot+=ball.spin*dt;
      rimHit();
      // panneau
      if(ball.y+BR>BOARD&&ball.y<BOARD+.2&&Math.abs(ball.x)<.92&&ball.z>2.9&&ball.z<3.97&&ball.vy>0){ball.y=BOARD-BR;ball.vy*=-.58;ball.vx*=.9;ball.spin*=-.5;if(!board)SFX.board(1);board++}
      // filet : le ballon passe dans le cercle
      const r=hyp(ball.x-HX,ball.y-HY);
      if(!isMade&&pz>=HZr&&ball.z<HZr&&r<RR-BR*.55){isMade=true;netT=1;SFX.swish();}
      if(isMade&&ball.z<HZr&&ball.z>HZr-.45){ball.vx*=.9;ball.vy*=.9;ball.vx+=(HX-ball.x)*.6;ball.vy+=(HY-ball.y)*.6;ball.spin*=.9;if(ball.vz<-3.2)ball.vz*=.96}
      // sol
      if(ball.z<BR){ball.z=BR;if(ball.vz<-1){SFX.bounce(clamp(-ball.vz/6,.2,1));ball.vz*=-.62}else ball.vz=0;ball.vx*=.85;ball.vy*=.85;ball.spin*=.6}};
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
    const poly=P=>{cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y))};
    const drawCrowd=t=>{const g=cx.createLinearGradient(0,0,0,HZ+H*.1);g.addColorStop(0,'#05070f');g.addColorStop(1,'#1e293b');cx.fillStyle=g;cx.fillRect(0,0,W,H);
      // projecteurs du plafond
      for(let i=0;i<4;i++){const lx=W*(.14+i*.24),lg=cx.createRadialGradient(lx,-10,2,lx,-10,W*.32);lg.addColorStop(0,'rgba(255,248,230,.22)');lg.addColorStop(1,'rgba(255,248,230,0)');cx.fillStyle=lg;cx.fillRect(lx-W*.32,0,W*.64,W*.32)}
      // panneau LED
      const a=pr(-6,BASE+1.1,1.1),b=pr(6,BASE+1.1,.35);cx.fillStyle='#0f172a';cx.fillRect(a.x,a.y,b.x-a.x,b.y-a.y);cx.fillStyle='#f59e0b';cx.font=`800 ${Math.max(9,(b.y-a.y)*.62)}px Barlow,system-ui,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(cheer>0?'★ PANIER ★   ★ PANIER ★':'COURTSIDE · LANCERS FRANCS · COURTSIDE',W/2,(a.y+b.y)/2);
      for(let i=CROWD.length-1;i>=0;i--){const c=CROWD[i],j=cheer>0?Math.abs(Math.sin(t*9+c.ph))*.25*cheer:Math.sin(t*1.5+c.ph)*.02,q=pr(c.x,c.y,c.z+j);if(q.x<-10||q.x>W+10)continue;const r=Math.max(1.5,.17*q.k);
        cx.fillStyle=c.c;cx.fillRect(q.x-r*1.1,q.y,r*2.2,r*2.6);cx.fillStyle='#c9a07a';cx.beginPath();cx.arc(q.x,q.y-r*.3,r*.8,0,7);cx.fill();
        // flashs d'appareils photo pendant la fête
        if(cheer>.3&&((i*7+Math.floor(t*12))%53===0)){cx.fillStyle='rgba(255,255,255,.95)';cx.beginPath();cx.arc(q.x,q.y-r*.3,r*1.1,0,7);cx.fill()}}
      // bâtons gonflables qui s'agitent derrière le panier (pour déconcentrer le tireur)
      if(ph==='aim'||ph==='charge'){for(let i=0;i<8;i++){const x=-1.6+i*.46,q=pr(x,BASE+1.7,1.6),s=Math.sin(t*7+i)*.5,len=.75*q.k;cx.strokeStyle=i%2?'#ef4444':'#fafafa';cx.lineWidth=Math.max(2,.1*q.k);cx.lineCap='round';cx.beginPath();cx.moveTo(q.x,q.y);cx.lineTo(q.x+Math.sin(s)*len,q.y-Math.cos(s)*len);cx.stroke()}}};
    const drawFloor=()=>{const P=[pr(-8,1.6,0),pr(8,1.6,0),pr(8,BASE+1.5,0),pr(-8,BASE+1.5,0)];const fg=cx.createLinearGradient(0,P[2].y,0,H);fg.addColorStop(0,FL[0]);fg.addColorStop(1,FL[1]);cx.fillStyle=fg;poly(P);cx.fill();
      for(let i=-16;i<=16;i++){const a=pr(i*.5,1.6,0),b=pr(i*.5,BASE,0);cx.strokeStyle=i%2?'rgba(120,70,30,.14)':'rgba(255,230,190,.09)';cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
      const L=[pr(-2.45,SY-.05,0),pr(2.45,SY-.05,0),pr(2.45,BASE,0),pr(-2.45,BASE,0)];cx.fillStyle=JR;cx.globalAlpha=.55;poly(L);cx.fill();cx.globalAlpha=1;
      cx.strokeStyle='#fff';cx.lineWidth=2;poly(L);cx.closePath();cx.stroke();
      const b1=pr(-8,BASE,0),b2=pr(8,BASE,0);cx.beginPath();cx.moveTo(b1.x,b1.y);cx.lineTo(b2.x,b2.y);cx.stroke();
      // demi-cercle de la ligne des lancers
      cx.beginPath();for(let a=0;a<=Math.PI;a+=.1){const p=pr(Math.cos(a)*1.8,SY-.05-Math.sin(a)*1.8,0);a?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y)}cx.stroke();
      // repères le long de la raquette
      [1.75,2.6,3.45].forEach(d=>[-1,1].forEach(s=>{const a=pr(s*2.45,BASE-d,0),b=pr(s*2.75,BASE-d,0);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}));
      // parquet verni : reflet des projecteurs
      const c0=pr(0,HY-1.2,0),rg=cx.createRadialGradient(c0.x,c0.y,4,c0.x,c0.y,W*.6);rg.addColorStop(0,'rgba(255,244,220,.22)');rg.addColorStop(1,'rgba(255,244,220,0)');cx.fillStyle=rg;poly(P);cx.fill()};
    const drawBoard=()=>{const s1=pr(0,BASE+.9,0),s2=pr(0,BASE+.9,3.3),s3=pr(0,BOARD+.06,3.3);cx.strokeStyle='#64748b';cx.lineWidth=Math.max(3,.18*s1.k);cx.beginPath();cx.moveTo(s1.x,s1.y);cx.lineTo(s2.x,s2.y);cx.lineTo(s3.x,s3.y);cx.stroke();
      const pd=pr(0,BASE+.9,1.1);cx.fillStyle=JR;cx.fillRect(pd.x-.22*pd.k,pd.y,.44*pd.k,s1.y-pd.y);
      const a=pr(-.915,BOARD,3.95),b=pr(.915,BOARD,2.9);cx.fillStyle='rgba(226,232,240,.18)';cx.fillRect(a.x,a.y,b.x-a.x,b.y-a.y);
      const gl=cx.createLinearGradient(a.x,a.y,b.x,b.y);gl.addColorStop(0,'rgba(255,255,255,.18)');gl.addColorStop(.5,'rgba(255,255,255,0)');cx.fillStyle=gl;cx.fillRect(a.x,a.y,b.x-a.x,b.y-a.y);
      cx.strokeStyle='#f8fafc';cx.lineWidth=2.5;cx.strokeRect(a.x,a.y,b.x-a.x,b.y-a.y);
      const c=pr(-.295,BOARD,3.5),d=pr(.295,BOARD,3.05);cx.lineWidth=2;cx.strokeRect(c.x,c.y,d.x-c.x,d.y-c.y);
      // chrono des tirs au-dessus du panneau
      const sc=pr(0,BOARD,4.25);cx.fillStyle='#0b0f1a';cx.fillRect(sc.x-.3*sc.k,sc.y-.14*sc.k,.6*sc.k,.28*sc.k);cx.fillStyle='#ef4444';cx.font=`800 ${Math.max(8,.2*sc.k)}px "Barlow Condensed",Barlow,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(String(10-Math.min(shot,9)),sc.x,sc.y+1);
      if(flash>0){cx.fillStyle=`rgba(255,80,60,${flash*.5})`;cx.fillRect(a.x,a.y-4,b.x-a.x,3)}};
    const ringPts=(z,r)=>{const L=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI*2;L.push(pr(HX+RS+Math.cos(a)*r,HY+Math.sin(a)*r,z))}return L};
    const drawRim=front=>{const P=ringPts(HZr,RR);cx.strokeStyle=rimT>.35?'#fb923c':'#ea580c';cx.lineWidth=Math.max(2.5,.035*P[0].k);cx.beginPath();
      // arrière = moitié éloignée (sin>0), avant = moitié proche
      let st=false;for(let i=0;i<=24;i++){const a=i/24*Math.PI*2,isF=Math.sin(a)<0;if(isF===front){const p=P[i];st?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y);st=true}else st=false}cx.stroke();
      if(!front){const a=pr(HX+RS,HY+RR,HZr),b=pr(HX,BOARD,HZr);cx.lineWidth=3;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}};
    // filet : mailles en losange qui s'étirent et se balancent quand le ballon passe
    const drawNet=t=>{const top=ringPts(HZr,RR),sw=netT*Math.sin(t*28)*.05,st=netT*.16,mid=[],bot=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI*2;mid.push(pr(HX+RS*.5+Math.cos(a)*(RR*.8)+sw,HY+Math.sin(a)*(RR*.8),HZr-.22-st*.6));bot.push(pr(HX+Math.cos(a)*(RR*.58)-sw,HY+Math.sin(a)*(RR*.58),HZr-.44-st))}
      cx.strokeStyle='rgba(248,250,252,.88)';cx.lineWidth=1;cx.beginPath();for(let i=0;i<24;i+=2){cx.moveTo(top[i].x,top[i].y);cx.lineTo(mid[i+1].x,mid[i+1].y);cx.lineTo(bot[i].x,bot[i].y);cx.moveTo(top[i+2].x,top[i+2].y);cx.lineTo(mid[i+1].x,mid[i+1].y);cx.lineTo(bot[i+2].x,bot[i+2].y)}cx.stroke();
      cx.beginPath();mid.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke();cx.beginPath();bot.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke()};
    // ballon : ombre, dégradé, coutures qui tournent (effet rétro), reflet sur le parquet
    const drawBall=refl=>{const q=pr(ball.x,ball.y,refl?-ball.z:ball.z),r=Math.max(3,BR*q.k);
      if(refl){if(ball.y>BASE)return;cx.globalAlpha=.14;cx.fillStyle=BC[1];cx.beginPath();cx.arc(q.x,q.y,r,0,7);cx.fill();cx.globalAlpha=1;return}
      const sh=pr(ball.x,ball.y,0),sf=1+ball.z*.15;cx.fillStyle=`rgba(0,0,0,${clamp(.32-ball.z*.06,.08,.32)})`;cx.beginPath();cx.ellipse(sh.x,sh.y,r*sf,r*.35*sf,0,0,7);cx.fill();
      const g=cx.createRadialGradient(q.x-r*.35,q.y-r*.35,r*.1,q.x,q.y,r);g.addColorStop(0,BC[0]);g.addColorStop(.45,BC[1]);g.addColorStop(1,BC[2]);cx.fillStyle=g;cx.beginPath();cx.arc(q.x,q.y,r,0,7);cx.fill();
      cx.save();cx.beginPath();cx.arc(q.x,q.y,r,0,7);cx.clip();cx.strokeStyle=BLUM<.3?'rgba(255,255,255,.55)':'rgba(40,15,5,.75)';cx.lineWidth=Math.max(1,r*.11);
      const c=Math.cos(ball.rot),s=Math.sin(ball.rot);
      cx.beginPath();cx.ellipse(q.x,q.y+r*s*.15,r,Math.max(.6,r*Math.abs(c)),0,0,7);cx.stroke();
      cx.beginPath();cx.moveTo(q.x,q.y-r);cx.lineTo(q.x,q.y+r);cx.stroke();
      cx.beginPath();cx.ellipse(q.x,q.y,r*.6,r,0,0,7);cx.stroke();cx.restore();
      cx.fillStyle='rgba(255,255,255,.25)';cx.beginPath();cx.ellipse(q.x-r*.38,q.y-r*.42,r*.28,r*.16,-.6,0,7);cx.fill()};
    // tireur vu de dos : jambes, short, maillot dégradé, épaules, bras en deux segments (coude), tête et cheveux
    const meterLift=()=>ph==='charge'?Math.min(meter,1)*.12:0;
    const dribHand=()=>ph==='prep'?Math.abs(Math.sin(pt*Math.PI/.42))*.18:0;
    const drawShooter=()=>{const f0=pr(SX,SY,0),u=f0.k,X=f0.x,Yb=f0.y,z=v=>Yb-v*u,kn=knee*.14,jz=jumpZ;
      cx.fillStyle='rgba(0,0,0,.32)';cx.beginPath();cx.ellipse(X,Yb,.42*u,.09*u,0,0,7);cx.fill();
      const hip=.98-kn+jz,top=1.58-kn+jz;cx.lineCap='round';cx.lineJoin='round';
      // jambes : cuisse + tibia (genoux pliés), chaussettes, chaussures
      [-1,1].forEach(s=>{const hx=X+s*.12*u,kx=X+s*(.15+knee*.06)*u,ky=z(.52-kn*.5+jz),fx=X+s*.15*u,fy=z(.08+jz);
        cx.strokeStyle=SK;cx.lineWidth=.14*u;cx.beginPath();cx.moveTo(hx,z(hip-.1));cx.lineTo(kx,ky);cx.lineTo(fx,fy);cx.stroke();
        cx.strokeStyle='#f8fafc';cx.lineWidth=.13*u;cx.beginPath();cx.moveTo(fx,z(.3+jz));cx.lineTo(fx,fy);cx.stroke();
        cx.fillStyle='#111827';rr(fx-.1*u,fy-.03*u,.2*u,.11*u,.04*u);cx.fill();cx.fillStyle=JR;cx.fillRect(fx-.1*u,fy+.045*u,.2*u,.025*u)});
      // short avec bandes sur les côtés
      const sg=cx.createLinearGradient(X-.3*u,0,X+.3*u,0);sg.addColorStop(0,shadeC(JR,.62));sg.addColorStop(.5,JR);sg.addColorStop(1,shadeC(JR,.62));
      cx.fillStyle=sg;cx.beginPath();cx.moveTo(X-.26*u,z(hip+.14));cx.lineTo(X+.26*u,z(hip+.14));cx.lineTo(X+.31*u,z(hip-.38));cx.lineTo(X+.03*u,z(hip-.32));cx.lineTo(X,z(hip-.2));cx.lineTo(X-.03*u,z(hip-.32));cx.lineTo(X-.31*u,z(hip-.38));cx.closePath();cx.fill();
      cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=.03*u;[-1,1].forEach(s=>{cx.beginPath();cx.moveTo(X+s*.265*u,z(hip+.12));cx.lineTo(X+s*.3*u,z(hip-.36));cx.stroke()});
      // maillot (dos) : emmanchures, dégradé pour le volume
      const jg=cx.createLinearGradient(X-.3*u,0,X+.3*u,0);jg.addColorStop(0,shadeC(JR,.6));jg.addColorStop(.45,JR);jg.addColorStop(1,shadeC(JR,.55));
      cx.fillStyle=jg;cx.beginPath();cx.moveTo(X-.17*u,z(top));cx.lineTo(X+.17*u,z(top));cx.quadraticCurveTo(X+.15*u,z(top-.2),X+.26*u,z(top-.32));cx.lineTo(X+.24*u,z(hip+.12));cx.lineTo(X-.24*u,z(hip+.12));cx.lineTo(X-.26*u,z(top-.32));cx.quadraticCurveTo(X-.15*u,z(top-.2),X-.17*u,z(top));cx.closePath();cx.fill();
      cx.fillStyle='rgba(255,255,255,.14)';cx.fillRect(X-.17*u,z(top),.34*u,.03*u);
      cx.fillStyle=JTXT;cx.textAlign='center';cx.textBaseline='middle';cx.font=`800 ${Math.max(7,.07*u)}px Barlow,system-ui,sans-serif`;cx.fillText(LAST,X,z(top-.12));cx.font=`800 ${Math.max(10,.22*u)}px "Barlow Condensed",Barlow,sans-serif`;cx.fillText(NUM,X,z(top-.33));
      // épaules
      const shY=top-.05,L={x:X-.25*u,y:z(shY)},R={x:X+.25*u,y:z(shY)};cx.fillStyle=SK;[L,R].forEach(p=>{cx.beginPath();cx.arc(p.x,p.y,.075*u,0,7);cx.fill()});
      // mains : dribble, ballon au front (prise de tir), bras tendus (suivi du geste, poignet cassé)
      const hold=ph==='charge'||ph==='aim',bq=pr(ball.x,ball.y,ball.z),br=BR*bq.k;
      let hl,hr,el,er;
      if(arm>0){hl={x:X-.1*u,y:z(shY+.62)};hr={x:X+.05*u,y:z(shY+.8)};el={x:X-.2*u,y:z(shY+.32)};er={x:X+.1*u,y:z(shY+.45)}}
      else if(hold){hl={x:bq.x-br*.95,y:bq.y+br*.1};hr={x:bq.x+br*.45,y:bq.y+br*.75};el={x:X-.3*u,y:z(shY+.12+meterLift())};er={x:X+.18*u,y:z(shY+.02+meterLift())}}
      else{hl={x:X-.3*u,y:z(shY-.6)};hr={x:X+.33*u,y:z(shY-.5+dribHand())};el={x:X-.31*u,y:z(shY-.3)};er={x:X+.32*u,y:z(shY-.27)}}
      cx.strokeStyle=SK;[[L,el,hl],[R,er,hr]].forEach(([a,e,h])=>{cx.lineWidth=.1*u;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(e.x,e.y);cx.stroke();cx.lineWidth=.085*u;cx.beginPath();cx.moveTo(e.x,e.y);cx.lineTo(h.x,h.y);cx.stroke()});
      // cou, tête, oreilles, cheveux
      cx.fillStyle=shadeC(SK,.85);cx.fillRect(X-.06*u,z(top+.08),.12*u,.1*u);
      cx.fillStyle=SK;cx.beginPath();cx.ellipse(X,z(top+.17),.105*u,.125*u,0,0,7);cx.fill();[-1,1].forEach(s=>{cx.beginPath();cx.ellipse(X+s*.105*u,z(top+.17),.025*u,.04*u,0,0,7);cx.fill()});
      cx.fillStyle=HR;cx.beginPath();cx.ellipse(X,z(top+.21),.108*u,.1*u,0,Math.PI,2*Math.PI);cx.fill();cx.beginPath();cx.ellipse(X,z(top+.17),.1*u,.11*u,0,Math.PI*1.12,Math.PI*1.88,true);cx.fill();
      // mains dessinées après le ballon (doigts sur le ballon)
      return()=>{cx.fillStyle=SK;if(arm>0){cx.beginPath();cx.ellipse(hr.x,hr.y+.03*u,.04*u,.06*u,.3,0,7);cx.fill();cx.beginPath();cx.ellipse(hl.x,hl.y,.035*u,.05*u,-.3,0,7);cx.fill()}
        else{[hl,hr].forEach(h=>{cx.beginPath();cx.arc(h.x,h.y,.045*u,0,7);cx.fill()})}}};
    // jauge de tir à côté de la tête du tireur (comme dans les jeux de basket sur console)
    const drawHUD=t=>{if(ph==='aim'||ph==='charge'){const q=pr(HX+aim*.33,HY,HZr+.02),r=Math.max(9,.2*q.k),good=Math.abs(aim)<.25;cx.strokeStyle=good?'#4ade80':'#fbbf24';cx.lineWidth=2.5;cx.beginPath();cx.arc(q.x,q.y,r,0,7);cx.moveTo(q.x-r*1.5,q.y);cx.lineTo(q.x-r*.5,q.y);cx.moveTo(q.x+r*.5,q.y);cx.lineTo(q.x+r*1.5,q.y);cx.stroke();
        const c=pr(HX,HY,HZr+.02);cx.fillStyle='rgba(74,222,128,.25)';cx.fillRect(c.x-.25*.33*c.k,c.y-2,.5*.33*c.k,4);
        const hd=pr(SX,SY,1.75),h=Math.min(H*.5,.95*hd.k),w=Math.max(12,.05*hd.k),x=Math.min(W-w-12,hd.x+.42*hd.k),y=clamp(hd.y-h*.75,40,H-h-30),m=ph==='charge'?Math.min(meter,1):0;
        cx.fillStyle='rgba(15,23,42,.85)';rr(x-3,y-3,w+6,h+6,6);cx.fill();cx.fillStyle='#334155';cx.fillRect(x,y,w,h);cx.fillStyle='#22c55e';cx.fillRect(x,y+h*(1-need-tl),w,h*tl*2);
        if(m>0){const g=cx.createLinearGradient(0,y+h,0,y);g.addColorStop(0,'#fde047');g.addColorStop(.6,'#f97316');g.addColorStop(1,'#dc2626');cx.fillStyle=g;cx.globalAlpha=.85;cx.fillRect(x+2,y+h*(1-m),w-4,h*m);cx.globalAlpha=1;cx.fillStyle=Math.abs(m-need)<=tl?'#bbf7d0':'#fff';cx.fillRect(x-4,y+h*(1-m)-2,w+8,4)}}
      // bandeau
      cx.fillStyle='rgba(15,23,42,.78)';rr(10,10,Math.min(W-20,230),30,10);cx.fill();cx.fillStyle='#fff';cx.font='800 14px Barlow,system-ui,sans-serif';cx.textAlign='left';cx.textBaseline='middle';
      cx.fillText(`LF ${Math.min(shot+1,10)}/10 · ${made} réussi${made>1?'s':''}${streak>=3?' · 🔥'+streak:''}`,20,25);
      if(ph==='aim'){cx.fillStyle='rgba(255,255,255,.9)';cx.font='700 13px Barlow,system-ui,sans-serif';cx.textAlign='center';cx.fillText('Maintiens pour plier les genoux…',W/2,H-16)}
      if(result){cx.font=`900 ${Math.round(W*.075)}px "Barlow Condensed",Barlow,sans-serif`;cx.textAlign='center';cx.fillStyle='rgba(0,0,0,.45)';cx.fillText(result,W/2+2,H*.5+2);cx.lineJoin='round';cx.lineWidth=7;cx.strokeStyle='rgba(15,23,42,.9)';cx.strokeText(result,W/2,H*.5);cx.fillStyle=isMade?'#fde047':'#f87171';cx.fillText(result,W/2,H*.5)}};
    const frame=t=>{drawCrowd(t);drawFloor();
      const inHands=!ball.live;
      if(inHands){if(ph==='prep'){ball.x=SX+.36;ball.y=SY+.32;ball.z=.12+Math.abs(Math.cos(pt*Math.PI/.42))*.82}else if(ph==='aim'||ph==='charge'){ball.x=SX+.04;ball.y=SY+.26;ball.z=2.02-knee*.14+meterLift()}}
      drawBall(true);drawBoard();
      const behind=ball.live&&ball.y>HY;drawRim(false);if(ball.live&&behind)drawBall();drawNet(t);
      const inRim=ball.live&&!behind&&ball.z<HZr&&hyp(ball.x-HX,ball.y-HY)<RR+.05;if(inRim)drawBall();
      drawRim(true);
      const early=ball.live&&ball.y<SY+.6;
      if(ball.live&&!behind&&!inRim&&!early)drawBall();
      if(early)drawBall();
      const hands=drawShooter();
      if(inHands)drawBall();
      hands();
      drawPT(Math.min(.05,frameDt));
      // vignette (bords plus sombres, comme à la télé)
      const vg=cx.createRadialGradient(W/2,H*.42,W*.32,W/2,H*.42,W*.86);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');cx.fillStyle=vg;cx.fillRect(0,0,W,H);
      drawHUD(t)};
    // boucle
    let frameDt=.016;
    const loop=n=>{if($('sheet').hidden||!document.body.contains(cv)){stop();ambStop();window.removeEventListener('resize',onR);return}
      const dt=Math.min(.05,(n-last)/1000);last=n;frameDt=dt;const t=n/1000;
      aimT+=dt*aimW();aim=Math.sin(aimT)*.92+Math.sin(aimT*2.7)*.12;
      netT=Math.max(0,netT-dt*1.6);cheer=Math.max(0,cheer-dt*.5);flash=Math.max(0,flash-dt*2);rimT=Math.max(0,rimT-dt*2.2);RS=Math.sin(t*70)*rimT*.014;
      // caméra : zoom sur le cercle pendant le vol, retour derrière le tireur ensuite ; le public se tait pendant le tir
      const zt=ph==='fly'?1.3:1;ZM+=(zt-ZM)*Math.min(1,dt*(zt>ZM?2.4:4));const rp=pr0(HX,HY,HZr);ZX=rp.x;ZY=rp.y;
      amb(ph==='charge'?.012:ph==='aim'?.025:cheer>0?.05+cheer*.14:.05);
      if(ph==='prep'){const p0=pt;pt+=dt;if(Math.floor(p0/.42)!==Math.floor(pt/.42))SFX.bounce(.8);if(pt>=1.26){ph='aim';pt=0}}
      else if(ph==='charge'){meter+=dt/1.05;knee=Math.min(1,meter*1.4);if(meter>=1.12)release()}
      else if(ph==='aim'){knee=Math.max(0,knee-dt*3)}
      else if(ph==='fly'){pt+=dt;knee=Math.max(0,knee-dt*4);jumpZ=pt<.35?Math.sin(pt/.35*Math.PI)*.12:0;if(pt>.9)arm=Math.max(0,arm-dt*.8);
        const sub=8;for(let i=0;i<sub;i++)phys(dt/sub);
        const r=hyp(ball.x-HX,ball.y-HY);
        if(!result&&(isMade&&ball.z<HZr-.5||(!isMade&&pt>.6&&(ball.z<2.4||ball.y>BASE||Math.abs(ball.x)>3)&&ball.vz<0&&r>RR))){const [tx,c]=outcomeText();result=isMade?'BRAVO, CONTINUE !':'DOMMAGE !';setMsg(tx,c);
          if(isMade){cheer=1;SFX.cheer(.35+streak*.05);burst()}else{if(touch)SFX.ooh();else SFX.aww();flash=1}overT=0}
        if(result){overT+=dt;if(overT>1.6)finishShot()}
        else if(pt>5){isMade=false;result='DOMMAGE !';setMsg('❌ Raté.','#c53030');overT=0}}
      try{frame(t)}catch(e){}
      raf=requestAnimationFrame(loop)};
    raf=requestAnimationFrame(loop)}


  // Le bouton « Lancers francs » du menu Jeux ouvre cette version
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#shb #j2');if(!b)return;e.preventDefault();e.stopImmediatePropagation();ft()},true);
  window.CSFT3D={open:()=>{lastFocus=document.activeElement;$('sheet').hidden=false;ft()}};
})();
