// Match 3D en direct (même moteur que l’appli sur Claude) : caméra télé qui suit le ballon, course et geste de tir réalistes, remises en jeu, bouton 😤 Chambrer
(function(){
  const st=document.createElement('style');st.textContent='/* Match jouable en temps réel */\n.cgw{padding:10px 16px 16px}\n.cgsb{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;background:#0f172a;color:#fff;border-radius:14px 14px 0 0;padding:8px 12px;gap:8px}\n.cgsb>div{display:flex;flex-direction:column;align-items:center;line-height:1.1;text-align:center}\n.cgsb>div>b{font-size:13px;opacity:.85;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}\n.cgsb>div>span{font:800 30px/1 "Barlow Condensed",Barlow,sans-serif}\n.cgsb .cgc>span{font:600 12px/1.3 Barlow,sans-serif;opacity:.8}\n.cgsb .cgc>b{font:800 24px/1 "Barlow Condensed",Barlow,sans-serif;opacity:1;color:#facc15}\n#cgv{display:block;border-radius:0 0 14px 14px;touch-action:none;margin:0 auto}\n.cgctl{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:12px;user-select:none;-webkit-user-select:none;touch-action:none}\n.cgjoy{width:124px;height:124px;border-radius:50%;background:radial-gradient(circle,var(--card) 0,var(--line) 100%);border:2px solid var(--line);position:relative;flex:none;touch-action:none;cursor:grab}\n.cgjoy i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:var(--ink);opacity:.82;pointer-events:none}\n.cgbt{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:1;max-width:230px}\n.cgbt button{min-height:58px;border-radius:16px;font-weight:800;font-size:15px;touch-action:none;user-select:none;-webkit-user-select:none}\n.cgb1{background:#1d4ed8;color:#fff}.cgb2{background:var(--or);color:#1a0d04}\n.cgbt .cgb3{background:var(--card);border:1px solid var(--line);min-height:44px;font-size:14px}\n.cgsb>div>span{display:inline-block}.cgfl{animation:cgfl .9s ease-out}@keyframes cgfl{0%{transform:scale(1.7);color:#facc15}100%{transform:scale(1)}}\n';document.head.append(st);

// Match jouable en temps réel (demi-terrain, 5 contre 5) : joystick / clavier / manette
  function courtGame(cfg){
  const S=cfg.root,esc=cfg.esc,T=cfg.t||((k,v)=>''),speak=cfg.speak||(()=>{});
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),rnd=(a,b)=>a+Math.random()*(b-a),hyp=Math.hypot;
  const sn=s=>String(s).split(' ').slice(-1)[0];
  const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
  const QN=4,QLEN=cfg.qlen||100,OTLEN=50;
  const CW=15,CH=14,BX=7.5,BY=1.6,R3=6.75;
  const myC=/^#[0-9a-f]{6}$/i.test(cfg.color||'')?cfg.color:'#f26b1d',opC=cfg.oppColor||'#2f4a7a';
  const mk=(team,i,name,o,id,p)=>({team,i,name,o,id,p:p||0,x:7.5,y:9,face:-Math.PI/2,jump:0,tx:7.5,ty:8,retarget:0});
  const A=cfg.F.slice(0,5).map((x,i)=>mk(0,i,x.n,x.o,x.id,x.p));
  const OPN=(cfg.opp.players||[]).slice(0,5);while(OPN.length<5)OPN.push(['Meneur','Arrière','Ailier','Ailier fort','Pivot'][OPN.length]+' adverse');
  const B=OPN.map((n,i)=>mk(1,i,n,clamp(Math.round(cfg.opp.o+rnd(-4,3)),45,99)));
  const ALL=A.concat(B),TEAM=[A,B],me=cfg.me,oppO=cfg.opp.o;
  const spd=p=>4.3*(0.86+(p.o-60)/220);
  // spots offensifs : meneur, aile droite, aile gauche, coin, poste bas
  const SPOT=[[7.5,8.3],[12.3,6.3],[2.7,6.3],[13.9,1.3],[5.3,2.7]],ALT=[[[6,7.2],[9,7.2]],[[13.9,1.4],[11,4.2]],[[1.1,1.4],[4,4.2]],[[12.3,6.3],[9.5,2.6]],[[9.7,2.7],[7.5,5.2]]];
  let sa=0,sb=0,q=1,clock=QLEN,shotc=24,poss=0,ctrl=null,state='intro',tmr=1.8,pause=false,over=false,raf=0,last=0,stealCd=0,aiT=1.5,driveT=0;
  const qa=[0,0,0,0,0,0,0,0],qb=[0,0,0,0,0,0,0,0],box={},log=[],pops=[];A.forEach(p=>box[p.id]=0);
  const ball={h:null,x:BX,y:7,z:0,fl:null,t:0};
  let meter=-1,shooting=null;
  window.CSGAME=true;
  // ---------- interface
  S.innerHTML=`<div class="shh dth" style="padding-bottom:10px"><button class="x" id="shx" aria-label="Fermer">×</button><h2 id="shT">🎮 ${esc(cfg.me.name)} – ${esc(cfg.opp.name)}</h2><p style="font-size:13px">Tu contrôles le joueur entouré en jaune.</p></div>
  <div class="cgw"><div class="cgsb"><div><b>${esc(cfg.me.name)}</b><span id="cga">0</span></div><div class="cgc"><span id="cgq">1er QT</span><b id="cgt">1:40</b><span id="cgs">⏱ 24</span></div><div><b>${esc(cfg.opp.name)}</b><span id="cgb">0</span></div></div>
  <canvas id="cgv" role="img" aria-label="Terrain de basket : match en direct"></canvas>
  <div class="cgctl"><div class="cgjoy" id="cgj" aria-label="Joystick : déplacer le joueur"><i id="cgk"></i></div>
   <div class="cgbt"><button id="cgP" class="cgb1">Passe</button><button id="cgS" class="cgb2">Tir</button><button id="cgW" class="cgb3">Feinte</button><button id="cgZ" class="cgb3">⏸</button><button id="cgF" class="cgb3" style="min-height:38px" aria-label="Chambrer : duel de regard">😤 Chambrer</button><button id="cgC" class="cgb3" style="min-height:38px" aria-label="Changer de caméra">🎥 Caméra proche</button></div></div>
  <p class="jnote" id="cgh" style="padding:6px 2px 0"><b>Attaque :</b> Passe · Tir (maintiens pour charger la puissance, relâche dans le vert) · Feinte = crossover (ou step‑back si tu recules). Tirer en reculant = fadeaway. <b>Défense :</b> Interception · Contre (saute) · Changer de défenseur.<br>😤 <b>Chambrer</b> : duel de regard. Touche dans le vert = +100 pts et tes tirs plus précis pendant 12 s ; raté = faute technique (−50 pts, lancer franc adverse, expulsion à la 2ᵉ).<br>Clavier : flèches/ZQSD, J passe, K/Espace tir, L ou U feinte/changer, B chambrer, P pause. Manette : stick gauche, Croix/A passe, Carré/X ou R2 tir, Rond/B ou Triangle/Y feinte/changer.</p>
  <div class="lbl" style="padding:8px 2px 0">Le match</div><div id="cglog" class="llog" aria-live="polite"></div></div>`;
  const cv=S.querySelector('#cgv'),ctx=cv.getContext('2d');
  let W=0,H=0,sc=1;
  const size=()=>{const w=Math.max(240,Math.min(720,(S.querySelector('.cgw').clientWidth||392)-32,Math.round((innerHeight||800)*.62/.86)));const dpr=Math.min(2,window.devicePixelRatio||1);W=w;H=Math.round(w*.86);sc=W/CW;cv.style.width=W+'px';cv.style.height=H+'px';cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);try{fit()}catch(e){}};size();
  const ro=window.ResizeObserver?new ResizeObserver(size):null;if(ro)ro.observe(S.querySelector('.cgw'));
  const say=(t,c)=>{if(!t)return;speak(t);log.unshift(t);const L=S.querySelector('#cglog');if(L)L.innerHTML=log.slice(0,8).map(x=>`<div class="mini" style="min-height:0;padding:6px 10px;font-size:13px">${esc(x)}</div>`).join('')};
  const banner=(t,d)=>{msgTxt=t;msgT=d||1.4};let msgTxt='',msgT=0;
  const pop=(x,y,t,c)=>pops.push({x,y,t,c,a:1.3});
  // ---------- ambiance : sons de salle (générés, sans fichier) et effets
  let netT=0,rimT=0,shake=0,flash=0,nextPoss=0,dunker=null,AC=null,AMB=null;
  const snd=()=>cfg.sound?cfg.sound():true;
  const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();if(snd()){const a=AC,n=a.createBuffer(1,a.sampleRate*2,a.sampleRate),dd=n.getChannelData(0);for(let i=0;i<dd.length;i++)dd[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=n;s.loop=true;const fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=420;const g=a.createGain();g.gain.value=.028;s.connect(fl).connect(g).connect(a.destination);s.start();AMB=s}}catch(e){AC=null}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});return AC};
  const noise=(dur,f,type,qv,vol,att)=>{const a=AC;if(!a||!snd())return;try{const n=a.createBuffer(1,Math.floor(a.sampleRate*dur),a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=n;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=qv;const g=a.createGain(),t=a.currentTime;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl).connect(g).connect(a.destination);s.start(t);s.stop(t+dur)}catch(e){}};
  const tone=(fr,dur,type,vol)=>{const a=AC;if(!a||!snd())return;try{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type;o.frequency.value=fr;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur)}catch(e){}};
  const SFX={swish:()=>noise(.3,4200,'bandpass',.8,.35,.02),clang:()=>{tone(540,.35,'triangle',.18);tone(830,.25,'sine',.1)},roar:v=>noise(2.4,650,'lowpass',.5,v,.3),bounce:()=>tone(110,.09,'sine',.3),buzz:()=>tone(196,.8,'square',.07),whistle:()=>{tone(2900,.12,'sine',.12);setTimeout(()=>tone(2900,.35,'sine',.12,2700),150)},boo:()=>{tone(150,1.4,'sawtooth',.05,110);noise(1.4,420,'lowpass',.5,.22,.2)}};
  // ---------- entrées
  const keys={};let joy={x:0,y:0},padPrev={},btn={pass:false,shoot:false,sw:false};
  const KM={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',z:'u',w:'u',s:'d',q:'l',a:'l',d:'r'};
  const onKey=down=>e=>{if(over||$('sheet').hidden)return;const k=e.key.length===1?e.key.toLowerCase():e.key;let used=true;
    if(KM[k])keys[KM[k]]=down;else if(k==='j'||k==='x'){if(down&&!e.repeat)press('pass')}else if(k==='k'||k===' '){if(down&&!e.repeat)shootDown();if(!down)shootUp()}else if(k==='l'||k==='c'||k==='u'){if(down&&!e.repeat)press('sw')}else if(k==='p'){if(down&&!e.repeat)togglePause()}else if(k==='b'){if(down&&!e.repeat)altPress()}else if(k==='Escape'){if(down){quit()}}else used=false;
    if(used){e.preventDefault();e.stopPropagation()}};
  const kd=onKey(true),ku=onKey(false);window.addEventListener('keydown',kd,true);window.addEventListener('keyup',ku,true);
  const jz=S.querySelector('#cgj'),jk=S.querySelector('#cgk');let jid=null;
  const jmove=e=>{const r=jz.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,R=r.width/2;let dx=(e.clientX-cx)/R,dy=(e.clientY-cy)/R;const m=hyp(dx,dy);if(m>1){dx/=m;dy/=m}joy={x:dx,y:dy};jk.style.transform=`translate(${dx*R*.55}px,${dy*R*.55}px)`};
  jz.addEventListener('pointerdown',e=>{ac();jid=e.pointerId;jz.setPointerCapture(jid);jmove(e);e.preventDefault()});
  jz.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});
  const jend=e=>{if(e.pointerId!==jid)return;jid=null;joy={x:0,y:0};jk.style.transform=''};jz.addEventListener('pointerup',jend);jz.addEventListener('pointercancel',jend);
  const bP=S.querySelector('#cgP'),bS=S.querySelector('#cgS'),bW=S.querySelector('#cgW'),bZ=S.querySelector('#cgZ');
  bP.addEventListener('pointerdown',e=>{e.preventDefault();press('pass')});
  bS.addEventListener('pointerdown',e=>{e.preventDefault();bS.setPointerCapture(e.pointerId);shootDown()});
  bS.addEventListener('pointerup',shootUp);bS.addEventListener('pointercancel',shootUp);
  bW.addEventListener('pointerdown',e=>{e.preventDefault();press('sw')});
  bZ.addEventListener('click',togglePause);
  S.querySelector('#shx').onclick=quit;
  function togglePause(){if(over)return;pause=!pause;bZ.textContent=pause?'▶':'⏸';if(pause)banner('Pause',999);else msgT=0}
  const visH=()=>{if(document.hidden&&!pause&&!over)togglePause()};document.addEventListener('visibilitychange',visH);
  function cleanup(){over=true;try{AMB&&AMB.stop();AC&&AC.close()}catch(e){}cancelAnimationFrame(raf);window.CSGAME=false;window.removeEventListener('keydown',kd,true);window.removeEventListener('keyup',ku,true);document.removeEventListener('visibilitychange',visH);if(ro)ro.disconnect()}
  function quit(){cleanup();cfg.close()}
  function pollPad(){let p=null;try{p=[...(navigator.getGamepads?navigator.getGamepads():[])].find(Boolean)}catch(e){}if(!p)return null;
    const b=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5)),ax=p.axes||[];let x=Math.abs(ax[0])>.2?ax[0]:0,y=Math.abs(ax[1])>.2?ax[1]:0;
    if(b(14))x=-1;if(b(15))x=1;if(b(12))y=-1;if(b(13))y=1;
    const st={pass:b(0),shoot:b(2)||b(7),sw:b(1)||b(3),pause:b(9)};
    if(st.pass&&!padPrev.pass)press('pass');if(st.sw&&!padPrev.sw)press('sw');if(st.pause&&!padPrev.pause)togglePause();
    if(st.shoot&&!padPrev.shoot)shootDown();if(!st.shoot&&padPrev.shoot)shootUp();padPrev=st;return{x,y}}
  function inputDir(){let x=joy.x,y=joy.y;if(keys.l)x-=1;if(keys.r)x+=1;if(keys.u)y-=1;if(keys.d)y+=1;const g=pollPad();if(g&&(g.x||g.y)){x+=g.x;y+=g.y}const m=hyp(x,y);if(m>1){x/=m;y/=m}return{x,y}}
  // ---------- outils
  const dB=p=>hyp(p.x-BX,p.y-BY);
  const isThree=(x,y)=>(y<3.0?Math.abs(x-BX)>6.6:hyp(x-BX,y-BY)>R3);
  const nearest=(L,x,y,ex)=>{let b=null,bd=1e9;L.forEach(p=>{if(p===ex)return;const d=hyp(p.x-x,p.y-y);if(d<bd){bd=d;b=p}});return[b,bd]};
  const segDist=(px,py,ax,ay,bx,by)=>{const vx=bx-ax,vy=by-ay,l=vx*vx+vy*vy||1;const t=clamp(((px-ax)*vx+(py-ay)*vy)/l,0,1);return hyp(px-(ax+t*vx),py-(ay+t*vy))};
  const off=()=>TEAM[poss],def=()=>TEAM[1-poss];
  let inb=null;
  function setup(p,holder){poss=p;shotc=24;meter=-1;shooting=null;ball.fl=null;stealCd=0;aiT=rnd(1.4,2.4);driveT=0;
    const O=off(),Dd=def();O.forEach((pl,i)=>{const s=SPOT[i];pl.x=clamp(s[0]+rnd(-.6,.6),.6,CW-.6);pl.y=clamp(s[1]+1.2+rnd(-.4,.6),.6,CH-.5);pl.tx=s[0];pl.ty=s[1];pl.retarget=rnd(2,4);pl.jump=0});
    let h=holder||O[0];inb=null;if(!holder){const ib=O[1],rc=O[0];ib.x=CW+.4;ib.y=12.4;ib.tx=ib.x;ib.ty=ib.y;ib.face=Math.PI;rc.x=11;rc.y=11.3;rc.tx=rc.x;rc.ty=rc.y;h=ib;inb={ib,rc,t:.55}}
    Dd.forEach((pl,i)=>{const m=O[i];const k=(m===h?.9:1.6)/Math.max(.1,dB(m));pl.x=m.x+(BX-m.x)*k;pl.y=m.y+(BY-m.y)*k;pl.jump=0});
    ball.h=h;ctrl=p===0?h:Dd[O.indexOf(h)];state='intro';tmr=1.3;banner(p===0?'🏀 À toi d’attaquer':'🛡️ Défense !',1.3);
    bP.textContent=p===0?'Passe':'Interception';bS.textContent=p===0?'Tir':'Contre';bW.textContent=p===0?'Feinte':'Changer';ALL.forEach(q=>{q.mv=0;q.frz=0;q.boost=0;q.sbk=0;q.hang=0;q.fade=0;q.ox=q.x;q.oy=q.y})}
  function change(p,holder,why){if(why)say(why);setup(p,holder)}
  function score(team,pts,shooter){if(team===0){sa+=pts;qa[q-1]+=pts;if(shooter&&shooter.id)box[shooter.id]+=pts}else{sb+=pts;qb[q-1]+=pts}
    pop(BX,BY+1.2,'+'+pts,team===0?'#ffe08a':'#cbd5e1');updSB()}
  // ---------- actions
  function press(a){ac();if(over||pause||state!=='play')return;
    if(a==='pass'){if(poss===0){if(ball.h!==ctrl||shooting)return;passTo(ctrl,pickTarget())}else trySteal()}
    if(a==='sw'&&poss===0)return dribbleMove();
    if(a==='sw'&&poss===1){const [n]=nearest(A,ball.x,ball.y,ctrl);if(n){ctrl=n;vib(8)}}}
  function dribbleMove(){if(ball.h!==ctrl||shooting||meter>=0||(ctrl.mvCd||0)>0)return;ctrl.mvCd=1.1;const d=inputDir(),back=d.y>.45,[cd,cdist]=nearest(B,ctrl.x,ctrl.y);
    ctrl.hand=-(ctrl.hand||1);SFX.bounce();vib(8);
    if(back){ctrl.sbk=.3;pop(ctrl.x,ctrl.y,'Step-back','#e0f2fe')}else{ctrl.boost=.6;ctrl.bdx=d.x?Math.sign(d.x):ctrl.hand;pop(ctrl.x,ctrl.y,'Crossover','#e0f2fe')}
    if(cd&&cdist<1.8&&Math.random()<clamp(.36+(ctrl.o-cd.o)*.015,.12,.7)){cd.frz=back?.55:.9;if(!back&&Math.random()<.35){pop(cd.x,cd.y,'Chevilles cassées !','#fde68a');say('😵 '+sn(ctrl.name)+' fait tomber '+sn(cd.name)+' sur un crossover !','ok');SFX.roar(.2)}}}
  function pickTarget(){const d=inputDir(),O=A.filter(p=>p!==ctrl);let best=null,bs=-1e9;O.forEach(p=>{const dx=p.x-ctrl.x,dy=p.y-ctrl.y,l=hyp(dx,dy)||1;let s=-l*.15;if(d.x||d.y)s+=((dx*d.x+dy*d.y)/l)*3;else{const [,dd]=nearest(B,p.x,p.y);s+=dd}if(s>bs){bs=s;best=p}});return best}
  function passTo(from,to){if(!to)return;const dist=hyp(to.x-from.x,to.y-from.y);
    let thief=null;def().forEach(d=>{const sd=segDist(d.x,d.y,from.x,from.y,to.x,to.y);if(sd<.75&&hyp(d.x-from.x,d.y-from.y)>.6){const pr=clamp(.22+(d.o-from.o)*.006+(dist>7?.12:0),.08,.5)*(d===ctrl&&poss===1?1.5:1);if(!thief&&Math.random()<pr)thief=d}});
    ball.h=null;ball.fl={k:'pass',fx:from.x,fy:from.y,to,thief,t:0,dur:clamp(dist/14,.18,.7)};from.face=Math.atan2(to.y-from.y,to.x-from.x);if(poss===0)vib(6)}
  function shootDown(){ac();if(inb&&state==='play'&&poss===0)return;if(!over&&!pause&&state==='ft'){if(ft&&ft.ph==='ready'&&ft.sh===ctrl&&poss===0&&meter<0)meter=0;return}if(over||pause||state!=='play')return;if(poss===0){if(ball.h===ctrl&&!shooting&&meter<0){meter=0;ctrl.jump=.01}}else{if(ctrl.jump<=0){ctrl.jump=.55;vib(10)}}}
  function shootUp(){if(state==='ft'){if(ft&&meter>=0){const m=meter;meter=-1;ftShoot(ctrl,m)}return}if(poss===0&&meter>=0&&ball.h===ctrl&&!shooting){release(ctrl,meter);meter=-1}}
  function trySteal(){if(stealCd>0)return;stealCd=.9;const h=ball.h;if(!h){return}const d=hyp(ctrl.x-h.x,ctrl.y-h.y);ctrl.face=Math.atan2(h.y-ctrl.y,h.x-ctrl.x);
    if(d<1.15&&Math.random()<clamp(.16+(ctrl.o-h.o)*.01,.06,.38)){vib([20,40,20]);say(T('stl2',{p:sn(ctrl.name)})||('🧤 Interception de '+sn(ctrl.name)+' !'));change(0,ctrl)}
    else if(d<1.15&&Math.random()<.2){/* faute : lancers francs */say('🟨 Faute de '+sn(ctrl.name)+' : deux lancers francs.');freeThrows(1,h)}}
  // ---------- lancers francs : vraie séquence (placement, arbitre, dribbles, jauge, rebond si le dernier est raté)
  let ft=null,pendFT=null;
  const ftPct=p=>clamp(.74+(p.o-75)*.008,.55,.93);
  function freeThrows(team,sh,n){n=n||2;poss=team;meter=-1;shooting=null;ball.fl=null;stealCd=0;dunker=null;
    ft={team,sh,n,i:0,made:0,ph:'walk',t:1.5,d:0};state='ft';ball.h=sh;sh.tx=BX;sh.ty=BY+4.2;
    const lane=[[BX-2.55,BY+1.3],[BX+2.55,BY+1.3],[BX-2.55,BY+2.4],[BX+2.55,BY+2.4],[BX-2.55,BY+3.4],[BX+2.55,BY+3.4]],back=[[BX-5.4,BY+7.2],[BX+5.4,BY+7.2],[BX-1.9,BY+8.7],[BX+1.9,BY+8.7]];
    const Dd=TEAM[1-team].slice().sort((a,b)=>b.i-a.i),O=TEAM[team].filter(p=>p!==sh).sort((a,b)=>b.i-a.i);
    const sp=[[Dd[0],lane[0]],[Dd[1],lane[1]],[O[0],lane[2]],[O[1],lane[3]],[Dd[2],lane[4]]];[Dd[3],Dd[4],O[2],O[3]].forEach((q,k)=>sp.push([q,back[k]]));
    sp.forEach(([q,s])=>{if(!q)return;q.tx=s[0]+rnd(-.08,.08);q.ty=s[1];q.frz=0;q.boost=0;q.sbk=0;q.fade=0;q.hang=0;q.jump=0});sh.frz=0;sh.boost=0;sh.sbk=0;sh.fade=0;sh.hang=0;sh.jump=0;
    ctrl=team===0?sh:A[4];bS.textContent=team===0?'Lancer':'—';bP.textContent='—';bW.textContent='—';
    ft.pr=ftPct(sh);ft.clutch=q>=QN&&clock<60&&Math.abs(sa-sb)<=6;if(ft.clutch)ft.pr*=.94;
    say(team===0?`🤫 ${sn(sh.name)} sur la ligne (${Math.round(ftPct(sh)*100)} % cette saison). Silence dans la salle…`:`📣 ${sn(sh.name)} sur la ligne. Le public siffle pour le déconcentrer !`);
    if(team===1)SFX.roar(.22)}
  function stepFT(dt){const f=ft,sh=f.sh;
    ALL.forEach(p=>{if(p===sh)return;moveTo(p,dt,.75);if(hyp(p.tx-p.x,p.ty-p.y)<.12)p.face=Math.atan2(BY-p.y,BX-p.x)});sep();
    if(meter>=0){meter+=dt/1.05;if(meter>=1.12){ftShoot(sh,meter);meter=-1}}
    if(f.ph==='walk'){moveTo(sh,dt,.6);f.t-=dt;if(f.t<=0){sh.x=BX;sh.y=BY+4.2;sh.face=-Math.PI/2;f.ph='ref';f.t=.8;banner(`🎯 LANCER FRANC ${f.i+1}/${f.n}`,1.3)}return}
    sh.x=BX;sh.y=BY+4.2;sh.face=-Math.PI/2;
    if(f.ph==='ref'){f.t-=dt;if(f.t<=0){f.ph='drib';f.t=.42;f.d=0;SFX.bounce()}return}
    if(f.ph==='drib'){f.t-=dt;if(f.t<=0){f.d++;if(f.d>=(sh.o>=85?2:3)){f.ph='ready';f.t=sh.team===0?10:rnd(.6,1.2);if(sh.team===0)banner('Maintiens Tir, relâche dans le vert',1.4)}else{f.t=.42;SFX.bounce()}}return}
    if(f.ph==='ready'){f.t-=dt;if(f.t<=0){if(sh.team===0){meter=-1;say('⏱️ Plus de 10 secondes : lancer franc perdu !','ko');ftNext(false,null)}else ftShoot(sh,null)}}}
  function ftShoot(sh,m){const f=ft;if(!f||f.ph!=='ready')return;f.ph='fly';let qf=1,err=0;
    if(m!=null){const e=Math.min(m,1.12)-need(sh),tl=tolOf(sh)*1.2;qf=Math.abs(e)<=tl?1.07:clamp(1-(Math.abs(e)-tl)*5,.08,1);if(Math.abs(e)>tl)err=e;
      pop(sh.x,sh.y-1.1,qf>1?'Parfait !':e<0?'Trop court…':'Trop fort…',qf>1?'#86efac':'#fca5a5')}
    const make=Math.random()<clamp(f.pr*qf,.03,.98);sh.jump=.22;ball.h=null;
    shooting={sh,ft:true,make,err,green:qf>1&&m!=null,three:false,lay:false,blocked:false,dunk:false,foul:false};
    ball.fl={k:'shot',fx:sh.x,fy:sh.y,t:0,dur:.95}}
  function ftLanded(s){const sh=s.sh,t=sh.team;
    if(s.make){score(t,1,sh);ft.made++;SFX.roar(t===0?.2:.05);if(t===0)vib(12)}else{SFX.roar(t===0?.04:.22);if(t===0)vib([30])}
    ftNext(s.make,s)}
  function ftNext(make,s){const f=ft,sh=f.sh,t=sh.team;f.i++;
    if(f.i<f.n){say(`${make?'✅':'❌'} ${sn(sh.name)} ${make?'réussit':'rate'} le ${f.i===1?'1er':f.i+'e'} lancer.`,t===0?(make?'ok':'ko'):(make?'ko':'ok'));ball.fl=null;ball.h=sh;f.ph='ref';f.t=1;banner(`🎯 LANCER FRANC ${f.i+1}/${f.n}`,1.2);return}
    say(`🎯 ${sn(sh.name)} : ${f.made}/${f.n} aux lancers francs.`+(f.clutch?' (sous pression)':''),t===0?(f.made===f.n?'ok':'ko'):(f.made===f.n?'ko':'ok'));
    ft=null;state='play';if(make||!s){change(1-t)}else{say('Le dernier est raté : rebond !');bP.textContent='Passe';bS.textContent='Tir';bW.textContent='Feinte';rebound(false,s.rx,s.ry);if(state==='play'){bP.textContent=poss===0?'Passe':'Interception';bS.textContent=poss===0?'Tir':'Contre';bW.textContent=poss===0?'Feinte':'Changer'}}}
  function shotProb(sh,meterQ,defs){const d=dB(sh),three=isThree(sh.x,sh.y);let base=d<1.7?.66:d<4.2?.48:!three?.42:clamp(.37-(d-R3)*.09,.05,.37);
    const [cd,cdist]=nearest(defs,sh.x,sh.y);let cf=cdist<.8?.45:cdist<1.4?.66:cdist<2.3?.88:1.06;if(cd&&cd.jump>0&&cdist<1.6)cf*=.75;
    const rate=(sh.o-75)*.006-((sh.team===0?oppO:me.o)-75)*.003;return{p:clamp(base*meterQ*cf+rate,.03,.94),three,d,cd,cdist}}
  // Jauge de puissance : plus le tireur est loin du panier, plus il faut de puissance
  const need=p=>clamp(.26+dB(p)*.078,.3,.95),tolOf=p=>clamp(.07+(p.o-75)*.0018,.045,.11)*(mom>0&&p.team===0?1.25:1);
  function release(sh,m,aiQ){let qf,err=0;if(aiQ!=null)qf=aiQ;else{const e=Math.min(m,1.12)-need(sh),tl=tolOf(sh);qf=Math.abs(e)<=tl?1.06:clamp(1-(Math.abs(e)-tl)*4.5,.12,1);if(Math.abs(e)>tl)err=e;
      if(sh.team===0)pop(sh.x,sh.y-1.1,qf>1?'Puissance parfaite !':e<0?'Trop court…':'Trop fort…',qf>1?'#86efac':'#fca5a5')}
    const r=shotProb(sh,qf,def());let blocked=false;if(r.cd&&r.cdist<.95&&Math.random()<clamp(.14+(r.cd.o-sh.o)*.006+(r.cd.jump>0?.12:0),.05,.4))blocked=true;
    const fade=sh===ctrl&&poss===0&&inputDir().y>.4&&r.d>2;if(fade){r.p=clamp(r.p*.94+(r.cdist<1.5?.07:0),.03,.9);sh.fade=.55;pop(sh.x,sh.y,'Fadeaway','#e0f2fe')}
    const foul=!blocked&&r.cd&&r.cdist<.8&&Math.random()<.2;
    const make=!blocked&&Math.random()<r.p*(foul?.7:1),dunk=make&&r.d<1.9&&(sh.o>=78||Math.random()<.5);
    sh.jump=dunk?.9:.6;ball.h=null;shooting={sh,three:r.three,make,blocked,blocker:r.cd,lay:r.d<1.9,green:qf>1,err,dunk,foul,fouler:r.cd};dunker=dunk?sh:null;
    ball.fl={k:'shot',fx:sh.x,fy:sh.y,t:0,dur:blocked?.25:dunk?.42:clamp(.55+r.d*.06,.55,1.15)};
    }
  function shotLanded(){const s=shooting;shooting=null;if(s&&s.ft)return ftLanded(s);const sh=s.sh,t=sh.team;
    if(s.blocked){say((T('blk',{p:sn(sh.name)})||'✋ Contre !')+(s.blocker?' ('+sn(s.blocker.name)+')':''),t===1?'ok':'ko');vib([20,40,20]);return rebound(true)}
    if(s.make){const pts=s.three?3:2;score(t,pts,sh);
      if(t===0)say(T(s.three?'m3':s.lay?'ml':'m2',{p:sn(sh.name)}),'ok');else say(T(s.three?'they3':'they2',{w:'',p:sn(sh.name),t:cfg.opp.name}),'ko');
      if(s.foul){say(`🟨 Panier + la faute (${sn(s.fouler.name)}) ! And one : un lancer franc à tirer.`);pendFT={team:t,sh,n:1}}
      vib(t===0?[15,30,15]:[40]);celebrate(t,s);return}
    if(s.foul){say(`🟨 Faute de ${sn(s.fouler.name)} sur le tir de ${sn(sh.name)} !`);return freeThrows(t,sh,s.three?3:2)}
    if(t===0)say(T('miss',{p:sn(sh.name)}),'ko');else say(T('dmiss',{p:sn(sh.name)}),'ok');rebound(false,s.rx,s.ry)}
  function celebrate(t,s){const big=s.dunk?'💥 DUNK !':s.three?(s.green?'🎯 SPLASH ! 3 POINTS':'🎯 3 POINTS !'):s.green&&!s.lay?'🏀 SWISH !':s.lay?'💨 LAY-UP !':'🏀 PANIER !';
    banner(big,1.6);flash=1;shake=Math.max(shake,s.three||s.dunk?.35:.15);SFX.roar(t===0?(s.three||s.dunk?.55:.32):.1);
    const el=S.querySelector(t===0?'#cga':'#cgb');if(el){el.classList.remove('cgfl');void el.offsetWidth;el.classList.add('cgfl')}
    state='cele';tmr=1.7;nextPoss=1-t;dunker=null;TEAM[t].forEach(p=>p.cel=rnd(0,.5));TEAM[1-t].forEach(p=>p.cel=99)}
  function rebound(blk,rx0,ry0){const rx=rx0!=null?rx0:BX+rnd(-2.2,2.2),ry=ry0!=null?ry0:BY+rnd(.8,3);const cand=ALL.map(p=>{const d=hyp(p.x-rx,p.y-ry);return{p,w:(1/(.6+d))*(p.team===poss?.55:1)*(p.i===4?1.5:p.i===3?1.2:1)}});
    let tot=cand.reduce((s,c)=>s+c.w,0),r=Math.random()*tot,g=cand[0].p;for(const c of cand){r-=c.w;if(r<=0){g=c.p;break}}
    if(clock<=0)return endPeriod();
    if(g.team===poss){ball.h=g;g.x=clamp(rx,.5,CW-.5);g.y=clamp(ry,.5,CH-.5);shotc=Math.min(24,Math.max(shotc,14));if(poss===0)ctrl=g;pop(g.x,g.y-1,'Rebond off.','#fde68a');say('💪 Rebond offensif de '+sn(g.name)+' !')}
    else{say('Rebond de '+sn(g.name)+'.');change(g.team,null)}}
  // ---------- IA
  function aiOffense(dt){const O=off(),Dd=def();
    O.forEach((p,i)=>{if(p===ctrl&&poss===0)return;if(p===ball.h&&poss===1&&driveT>0)return;p.retarget-=dt;if(p.retarget<=0){p.retarget=rnd(2.5,4.5);const r=Math.random();const s=r<.55?SPOT[i]:ALT[i][r<.78?0:1];p.tx=s[0]+rnd(-.5,.5);p.ty=s[1]+rnd(-.4,.4)}});
    if(poss===1&&ball.h&&!shooting){const h=ball.h;aiT-=dt;driveT-=dt;
      const [cd,cdist]=nearest(Dd,h.x,h.y);const d=dB(h);
      if(driveT>0){h.tx=BX+rnd(-.3,.3);h.ty=BY+.9}
      if(aiT<=0){aiT=rnd(1.1,2.3);const r=shotProb(h,1,Dd);
        const open=cdist>1.7;if((open&&r.p>.38)||shotc<3.5||(d<1.8&&Math.random()<.7)){release(h,0,rnd(.82,1.06));return}
        if(cdist>1.2&&d<6.5&&Math.random()<.35){driveT=1.2;return}
        const tg=O.filter(p=>p!==h);let best=tg[0],bs=-1;tg.forEach(p=>{const [,dd]=nearest(Dd,p.x,p.y);const s=dd+Math.random()*.8;if(s>bs){bs=s;best=p}});passTo(h,best)}}}
  function aiDefense(dt){const O=off(),Dd=def();Dd.forEach((p,i)=>{if(p===ctrl&&poss===1)return;const m=O[i];const onBall=m===ball.h;const gap=onBall?.95:clamp(dB(m)*.28,1,2.2);const l=Math.max(.1,dB(m));
      let tx=m.x+(BX-m.x)*gap/l,ty=m.y+(BY-m.y)*gap/l;if(!onBall&&ball.h){tx+=(ball.h.x-tx)*.18;ty+=(ball.h.y-ty)*.12}p.tx=tx;p.ty=ty});
    if(poss===0&&ball.h&&ball.h===ctrl&&!shooting){const [cd,cdist]=nearest(Dd,ctrl.x,ctrl.y);if(cd&&cdist<.7&&Math.random()<dt*clamp(.1+(cd.o-ctrl.o)*.006,.03,.22)){vib([40]);say('🧤 Ballon perdu ! '+sn(cd.name)+' intercepte.','ko');change(1,cd)}}}
  function moveTo(p,dt,f){const dx=p.tx-p.x,dy=p.ty-p.y,l=hyp(dx,dy);if(l<.05)return;const v=Math.min(l,spd(p)*(f||1)*dt);p.x+=dx/l*v;p.y+=dy/l*v;p.face=Math.atan2(dy,dx)}
  function sep(){for(let i=0;i<ALL.length;i++)for(let j=i+1;j<ALL.length;j++){const a=ALL[i],b=ALL[j],dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy);if(d<.62&&d>0){const k=(.62-d)/2;a.x-=dx/d*k;a.y-=dy/d*k;b.x+=dx/d*k;b.y+=dy/d*k}}ALL.forEach(p=>{p.x=clamp(p.x,.35,CW-.35);p.y=clamp(p.y,.35,CH-.3)})}
  // ---------- horloge
  function updSB(){const g=id=>S.querySelector(id);if(!g('#cga'))return;g('#cga').textContent=sa;g('#cgb').textContent=sb;
    g('#cgq').textContent=q>QN?'Prol.':q+(q===1?'er':'e')+' QT';const c=Math.max(0,Math.ceil(clock));g('#cgt').textContent=Math.floor(c/60)+':'+String(c%60).padStart(2,'0');g('#cgs').textContent='⏱ '+Math.max(0,Math.ceil(shotc))}
  function endPeriod(){SFX.buzz();if(q>=QN&&sa!==sb)return finish();q++;clock=q>QN?OTLEN:QLEN;
    say(q>QN?'⏱️ Égalité : prolongation !':T('q',{q}));vib([30]);setup(q%2===1?0:1)}
  function finish(){if(over)return;state='end';cleanup();updSB();cfg.onEnd({sa,sb,box,qa:qa.slice(0,Math.max(4,q)),qb:qb.slice(0,Math.max(4,q)),say,panel:h=>{const c=S.querySelector('.cgctl');if(c)c.outerHTML='<div id="cgend"></div>';const e=S.querySelector('#cgend');if(e)e.innerHTML=h;const hh=S.querySelector('#cgh');if(hh)hh.remove()}})}
  // ---------- boucle
  function step(dt){if(msgT>0)msgT-=dt;pops.forEach(p=>{p.a-=dt;p.y-=dt*.8});for(let i=pops.length-1;i>=0;i--)if(pops[i].a<=0)pops.splice(i,1);
    ALL.forEach(p=>{if(p.jump>0){p.jump-=dt;if(p.jump<0)p.jump=0}});netT=Math.max(0,netT-dt*1.4);rimT=Math.max(0,rimT-dt*2.5);shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt*1.2);
    if(state==='intro'){tmr-=dt;if(tmr<=0)state='play';return}
    if(state==='cele'){tmr-=dt;ALL.forEach(p=>{p.cel-=dt;if(p.cel<=0){p.jump=.32;p.cel=rnd(.45,.8)}});if(tmr<=0){if(pendFT){const pf=pendFT;pendFT=null;return freeThrows(pf.team,pf.sh,pf.n)}if(clock<=0)return endPeriod();setup(nextPoss)}return}
    if(state==='alt'){stepAlt(dt);return}
    altCd=Math.max(0,altCd-dt);mom=Math.max(0,mom-dt);
    if(state!=='play'&&state!=='ft')return;
    if(state==='ft')stepFT(dt);else{
    if(inb){inb.t-=dt;if(inb.ib.x>CW-.2){inb.ib.x=CW+.4;inb.ib.y=12.4}if(inb.t<=0){const I=inb;inb=null;if(ball.h===I.ib&&!ball.fl){say(`📥 Remise en jeu de ${sn(I.ib.name)} pour ${sn(I.rc.name)}.`);passTo(I.ib,I.rc);I.ib.tx=SPOT[1][0];I.ib.ty=SPOT[1][1]}}}
    const flying=!!ball.fl;clock-=dt;if(!flying&&!inb)shotc-=dt;stealCd=Math.max(0,stealCd-dt);
    if(clock<=0&&!flying){clock=0;updSB();return endPeriod()}
    if(shotc<=0&&!flying){say('⏱️ Violation des 24 secondes !',poss===0?'ko':'ok');vib([40]);return change(1-poss)}
    // contrôle joueur
    ALL.forEach(p=>{p.mvCd=Math.max(0,(p.mvCd||0)-dt);p.boost=Math.max(0,(p.boost||0)-dt);p.hang=Math.max(0,(p.hang||0)-dt);if(p.sbk>0){p.sbk-=dt;p.y=Math.min(CH-.4,p.y+3.6*dt)}if(p.fade>0){p.fade-=dt;p.y=Math.min(CH-.4,p.y+1.3*dt)}});
    const d=inputDir();if(ctrl&&ctrl.boost>0&&!d.x&&!d.y){ctrl.x=clamp(ctrl.x+ctrl.bdx*spd(ctrl)*1.2*dt,.4,CW-.4)}
    if(ctrl&&!(poss===0&&meter>=0)&&!(ctrl.sbk>0)){const f=(poss===0&&ball.h===ctrl?.9:1)*(ctrl.jump>0?.3:1)*(ctrl.boost>0?1.6:1);ctrl.tx=ctrl.x+d.x;ctrl.ty=ctrl.y+d.y;if(d.x||d.y){const v=spd(ctrl)*f*dt;ctrl.x+=d.x*v;ctrl.y+=d.y*v;ctrl.face=Math.atan2(d.y,d.x)}}
    if(meter>=0){meter+=dt/1.05;if(meter>=1.12){release(ctrl,meter);meter=-1}}
    aiOffense(dt);aiDefense(dt);
    ALL.forEach(p=>{if(p===ctrl||p.hang>0)return;if(p.frz>0){p.frz-=dt;return}moveTo(p,dt,p.team===poss?(p===ball.h?.8:.85):.95)});
    sep()}ALL.forEach(p=>{const dd=hyp(p.x-(p.ox??p.x),p.y-(p.oy??p.y));p.ldx=(p.ldx||0)*.75+(dt>0?(p.x-(p.ox??p.x))/dt:0)*.25;p.run=(p.run||0)+dd*4.4;p.mv=p.mv*.6+(dt>0?dd/dt:0)*.4;p.ox=p.x;p.oy=p.y});
    // ballon
    if(ball.fl){const f=ball.fl;f.t+=dt;const k=clamp(f.t/f.dur,0,1);
      if(f.k==='pass'){const tx=f.to.x,ty=f.to.y;let x=f.fx+(tx-f.fx)*k,y=f.fy+(ty-f.fy)*k;if(f.thief&&k>.5){f.thief.tx=x;f.thief.ty=y}
        ball.x=x;ball.y=y;ball.z=Math.sin(k*Math.PI)*.4;
        if(k>=1||(f.thief&&k>.55)){ball.fl=null;if(f.thief){const th=f.thief;vib(th.team===0?[20,40,20]:[40]);say(th.team===0?'🧤 Passe interceptée par '+sn(th.name)+' !':'🧤 Passe interceptée par '+sn(th.name)+'.',th.team===0?'ok':'ko');return change(th.team,th)}
          ball.h=f.to;if(poss===0)ctrl=f.to;else{const i=B.indexOf(f.to);if(i>=0&&ctrl!==A[i]&&hyp(ctrl.x-f.to.x,ctrl.y-f.to.y)>1.6)ctrl=A[i]}}}
      else if(f.k==='shot'){const s=shooting,oy=s&&!s.make&&!s.blocked?(s.err<0?.9:s.err>0?-.55:0):0;ball.x=f.fx+(BX-f.fx)*k;ball.y=f.fy+(BY+oy-f.fy)*k;ball.z=(s&&s.blocked)?k*.8:s&&s.dunk?1.1+k*.3:Math.sin(k*Math.PI)*(1.4+hyp(f.fx-BX,f.fy-BY)*.18)+k*1.0;
        if(dunker){const a=Math.min(1,dt*9);dunker.x+=(BX-dunker.x)*a;dunker.y+=(BY+.5-dunker.y)*a;dunker.jump=Math.max(dunker.jump,.3)}
        if(k>=1){if(!s||s.blocked){ball.fl=null;shotLanded()}
          else if(s.make){ball.fl={k:'drop',t:0,dur:(s.ft&&!s.green&&Math.random()<.4?.8:.45)+.6};if(ball.fl.dur>1.1){SFX.clang();pop(BX,BY+.8,'Ça tourne… dedans !','#fde68a')}netT=1;SFX.swish();if(s.dunk){rimT=1;shake=.5;SFX.clang();s.sh.hang=.75;s.sh.x=BX;s.sh.y=BY+.45}}
          else{s.rx=s.ft?BX+rnd(-2,2):clamp(BX+rnd(-2.4,2.4)+(ball.x-BX)*.5,.6,CW-.6);s.ry=s.ft?BY+rnd(.7,2.4):BY+rnd(.9,3.2);ball.fl={k:'out',fx:ball.x,fy:ball.y,t:0,dur:.55};rimT=1;SFX.clang()}}}
      else if(f.k==='drop'){const r0=f.dur-1.05;if(!f.b1&&f.t>r0+.7){f.b1=1;SFX.bounce()}if(!f.b2&&f.t>r0+.92){f.b2=1;SFX.bounce()}const b=ballPos();ball.x=b.x;ball.y=b.y;ball.z=b.z;if(k>=1){ball.fl=null;shotLanded()}}
      else if(f.k==='out'){const s=shooting;ball.x=f.fx+(s.rx-f.fx)*k;ball.y=f.fy+(s.ry-f.fy)*k;ball.z=Math.abs(Math.sin(k*Math.PI*1.5))*(1-k)*1.5+.05;if(k>=1){ball.fl=null;SFX.bounce();shotLanded()}}}
    else if(ball.h){ball.x=ball.h.x+Math.cos(ball.h.face)*.32;ball.y=ball.h.y+Math.sin(ball.h.face)*.32;ball.z=ball.h.jump>0?1.1:Math.abs(Math.sin(performance.now()/120))*.35}
    updSB()}
  // ---------- dessin : vue télé en 3D (caméra en hauteur derrière la ligne médiane)
  const X=v=>v*sc,Y=v=>v*sc;
  // Caméra « proche » (par défaut) : plus basse et plus près, elle suit le ballon comme à la télé. Bouton 🎥 : vue large de tout le demi-terrain.
  let camMode=(()=>{try{return localStorage.getItem('cs-cam')||'near'}catch(e){return'near'}})(),camF=null;
  const CAM={x:7.5,y:16.2,z:6.3},LOOK={x:7.5,y:3.6,z:1.4};let FV=[0,1],UV=[1,0];
  const setDir=()=>{const a=LOOK.y-CAM.y,b=LOOK.z-CAM.z,l=Math.hypot(a,b);FV=[a/l,b/l];UV=[FV[1],-FV[0]]};setDir();
  let FOC=1,OX=0,OY=0;
  const raw=(x,y,z)=>{const vy=Math.min(y,CAM.y-.9)-CAM.y,vz=z-CAM.z,zc=vy*FV[0]+vz*FV[1],yc=vy*UV[0]+vz*UV[1];return{x:(x-CAM.x)/zc,y:-yc/zc,d:zc}};
  const proj=(x,y,z)=>{const r=raw(x,y,z||0);return{sx:OX+FOC*r.x,sy:OY+FOC*r.y,k:FOC/r.d,d:r.d}};
  function fit(){if(camMode==='near'){camStep(1);return}CAM.x=7.5;CAM.y=16.2;CAM.z=6.3;LOOK.x=7.5;LOOK.y=3.6;LOOK.z=1.4;setDir();
    const wl=raw(0,4.5,0),wr=raw(15,4.5,0),top=raw(7.5,1.2,4.3),bot=raw(7.5,12.6,0);
    FOC=Math.min((W+20)/(wr.x-wl.x),(H-34-44)/(bot.y-top.y));OX=W/2-FOC*(wl.x+wr.x)/2;OY=34-FOC*top.y}
  function camStep(dt){if(camMode!=='near')return;let b;try{b=ballPos()}catch(e){b={x:ball.x,y:ball.y}}
    const fx=clamp(b.x*.6+BX*.4,3.2,11.8),fy=clamp(b.y*.6+BY*.4+.5,2.4,9.6);
    if(!camF)camF={x:fx,y:fy};const k=Math.min(1,dt*2.2);camF.x+=(fx-camF.x)*k;camF.y+=(fy-camF.y)*k;
    CAM.x=camF.x;CAM.y=camF.y+7.8;CAM.z=4.4;LOOK.x=camF.x;LOOK.y=camF.y-1;LOOK.z=1.1;setDir();
    const d=Math.hypot(LOOK.y-CAM.y,LOOK.z-CAM.z),lc=raw(LOOK.x,LOOK.y,LOOK.z);FOC=(W/2)*d/4.9;OX=W/2-FOC*lc.x;OY=H*.5-FOC*lc.y}
  {const bF=S.querySelector('#cgF');if(bF)bF.addEventListener('pointerdown',e=>{e.preventDefault();altPress()})}
  {const bC=S.querySelector('#cgC');const lab=()=>{bC.textContent=camMode==='near'?'🎥 Caméra : proche':'🎥 Caméra : vue large'};lab();bC.addEventListener('click',()=>{camMode=camMode==='near'?'wide':'near';camF=null;try{localStorage.setItem('cs-cam',camMode)}catch(e){}fit();lab();banner(camMode==='near'?'Caméra proche':'Vue large',1)})}
  const SKIN=['#8d5524','#c68642','#e0ac69','#f1c27d','#5c3a1e','#a0673a'],HAIR=['#1b1b1b','#2b1a10','#3b2412','#111'];
  const hsh=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
  const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.round(r*f);g=Math.round(g*f);b=Math.round(b*f);return`rgb(${Math.min(255,r)},${Math.min(255,g)},${Math.min(255,b)})`};
  const FANS=Array.from({length:340},(_,i)=>({u:Math.random(),v:Math.random(),c:['#f8fafc','#f97316','#1d4ed8','#e11d48','#facc15','#94a3b8','#22c55e','#a855f7'][i%8],ph:Math.random()*6}));
  const path=(pts,close)=>{ctx.beginPath();pts.forEach((p,i)=>{const q=proj(p[0],p[1],p[2]||0);i?ctx.lineTo(q.sx,q.sy):ctx.moveTo(q.sx,q.sy)});if(close)ctx.closePath()};
  const arcP=(cx,cy,r,a0,a1,n,z)=>{const o=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([cx+r*Math.cos(a),cy+r*Math.sin(a),z||0])}return o};
  function arena(){const base=proj(7.5,-.8,0).sy,g=ctx.createLinearGradient(0,0,0,base);g.addColorStop(0,'#0b1020');g.addColorStop(1,'#1e293b');ctx.fillStyle=g;ctx.fillRect(0,0,W,base+2);
    const cheer=state==='cele'?1:flash;const t=performance.now()/1000;
    FANS.forEach(f=>{const y=base-10-f.v*(base-18),x=f.u*W,r=1.6+f.v*0+(1-f.v)*1.6;const j=cheer?Math.abs(Math.sin(t*9+f.ph))*3*cheer:0;ctx.fillStyle=f.c;ctx.globalAlpha=.35+.5*(1-f.v);ctx.beginPath();ctx.arc(x,y-j,r,0,7);ctx.fill()});ctx.globalAlpha=1;
    // panneau LED derrière la ligne de fond
    path([[-2,-.9,0],[17,-.9,0],[17,-.9,.75],[-2,-.9,.75]],true);const lg=ctx.createLinearGradient(0,proj(7.5,-.9,.75).sy,0,proj(7.5,-.9,0).sy);lg.addColorStop(0,'#111827');lg.addColorStop(1,'#020617');ctx.fillStyle=lg;ctx.fill();
    const c=proj(7.5,-.9,.38);ctx.fillStyle=myC;ctx.font=`800 ${Math.max(9,Math.round(c.k*.42))}px Barlow Condensed,Barlow,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('COURTSIDE  •  '+String(cfg.me.name).toUpperCase()+'  •  COURTSIDE',c.sx,c.sy)}
  function floor(){path([[-3,-1,0],[18,-1,0],[18,17,0],[-3,17,0]],true);ctx.fillStyle='#3b2a1d';ctx.fill();
    path([[0,0,0],[15,0,0],[15,14,0],[0,14,0]],true);const a=proj(7.5,0,0),b=proj(7.5,14,0),g=ctx.createLinearGradient(0,a.sy,0,b.sy);g.addColorStop(0,'#c99560');g.addColorStop(1,'#e3b27a');ctx.fillStyle=g;ctx.fill();
    ctx.strokeStyle='rgba(110,60,20,.13)';ctx.lineWidth=1;for(let x=.6;x<15;x+=.6){path([[x,0],[x,14]]);ctx.stroke()}
    // reflets des projecteurs
    const sp=proj(7.5,6,0),rg=ctx.createRadialGradient(sp.sx,sp.sy,4,sp.sx,sp.sy,W*.55);rg.addColorStop(0,'rgba(255,255,255,.16)');rg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=rg;path([[0,0,0],[15,0,0],[15,14,0],[0,14,0]],true);ctx.fill();
    path([[BX-2.45,0],[BX+2.45,0],[BX+2.45,5.8],[BX-2.45,5.8]],true);ctx.fillStyle=myC+'66';ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=2;
    path([[0,0],[15,0],[15,14],[0,14]],true);ctx.stroke();path([[BX-2.45,0],[BX-2.45,5.8],[BX+2.45,5.8],[BX+2.45,0]]);ctx.stroke();
    path(arcP(BX,5.8,1.8,0,Math.PI,24));ctx.stroke();ctx.setLineDash([5,5]);path(arcP(BX,5.8,1.8,Math.PI,2*Math.PI,24));ctx.stroke();ctx.setLineDash([]);
    const a0=Math.acos(6.6/R3);path([[BX-6.6,0]].concat(arcP(BX,BY,R3,Math.PI-a0,a0,48)).concat([[BX+6.6,0]]));ctx.stroke();
    path(arcP(BX,BY,1.25,0,Math.PI,18));ctx.stroke();path(arcP(BX,14,1.8,Math.PI,2*Math.PI,24));ctx.stroke();
    if(flash>0){const r=proj(BX,BY,0),g2=ctx.createRadialGradient(r.sx,r.sy,2,r.sx,r.sy,r.k*4);g2.addColorStop(0,`rgba(253,224,71,${.5*flash})`);g2.addColorStop(1,'rgba(253,224,71,0)');ctx.fillStyle=g2;ctx.fillRect(0,0,W,H)}}
  function hoopBack(){// poteau, bras et panneau
    ctx.strokeStyle='#1f2937';ctx.lineCap='round';let p1=proj(BX,-1.3,0),p2=proj(BX,-1.3,3.25),k=p1.k;ctx.lineWidth=Math.max(3,k*.22);ctx.beginPath();ctx.moveTo(p1.sx,p1.sy);ctx.lineTo(p2.sx,p2.sy);ctx.stroke();
    const p3=proj(BX,1.15,3.25);ctx.lineWidth=Math.max(2,k*.12);ctx.beginPath();ctx.moveTo(p2.sx,p2.sy);ctx.lineTo(p3.sx,p3.sy);ctx.stroke();
    const pad=proj(BX,-1.3,.9);ctx.fillStyle=myC;ctx.fillRect(pad.sx-k*.35,pad.sy,k*.7,p1.sy-pad.sy);
    path([[6.6,1.2,2.9],[8.4,1.2,2.9],[8.4,1.2,3.95],[6.6,1.2,3.95]],true);ctx.fillStyle='rgba(226,232,240,.38)';ctx.fill();ctx.strokeStyle='#f8fafc';ctx.lineWidth=2.5;ctx.stroke();
    path([[7.2,1.2,3.0],[7.8,1.2,3.0],[7.8,1.2,3.45],[7.2,1.2,3.45]],true);ctx.lineWidth=1.8;ctx.stroke();ctx.lineCap='butt'}
  function hoopFront(){const rs=rimT>0?Math.sin(performance.now()/18)*rimT*.05:0,cx=BX+rs;
    // filet
    const L=.42+netT*.32,sw=netT*Math.sin(performance.now()/45)*.05,N=12;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=1;
    for(let i=0;i<N;i++){const a=i/N*2*Math.PI,t=proj(cx+.23*Math.cos(a),BY+.23*Math.sin(a),3.05),b=proj(cx+.14*Math.cos(a)+sw,BY+.14*Math.sin(a),3.05-L);ctx.beginPath();ctx.moveTo(t.sx,t.sy);ctx.lineTo(b.sx,b.sy);ctx.stroke()}
    for(let j=1;j<=3;j++){const r=.23-.09*j/3;path(arcP(cx+sw*j/3,BY,r,0,2*Math.PI,20,3.05-L*j/3));ctx.stroke()}
    path([[cx,BY-.23,3.05],[cx,1.2,3.05]]);ctx.strokeStyle='#f97316';ctx.lineWidth=2;ctx.stroke();
    path(arcP(cx,BY,.23,0,2*Math.PI,28,3.05),true);ctx.strokeStyle=rimT>.4?'#fdba74':'#f97316';ctx.lineWidth=3;ctx.stroke()}
  const liftOf=p=>p.hang>0?1.05:p.jump>0?(p.jump>.62?.15:(p===ctrl&&poss===1?.55:.48)*Math.sin(clamp(p.jump/.6,0,1)*Math.PI)):0;
  function shadow(x,y,rw){const q=proj(x,y,0);ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(q.sx,q.sy,rw*q.k,rw*q.k*.32,0,0,7);ctx.fill()}
  function limb(ax,ay,bx,by,cx,cy,w,col){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.lineTo(cx,cy);ctx.stroke()}
  function figure(p){const mv0=clamp((p.mv||0)/3.5,0,1),chg=p===ctrl&&meter>=0&&poss===0,mC=chg?Math.min(1,meter):0,dip=chg?.17*Math.max(0,1-mC*1.8):0,lift=liftOf(p)+(p.jump>0?0:Math.abs(Math.sin(p.run||0))*.07*mv0),q=proj(p.x,p.y,lift),k=q.k,x=q.sx,y=q.sy,tall=[1.9,1.95,2.0,2.06,2.12][p.i]||2,M=v=>v*k*tall/2;
    const h=hsh(p.name),skin=SKIN[h%SKIN.length],hair=HAIR[h%HAIR.length],jc=p.team===0?myC:opC,jd=shade(jc,.72),trim=p.team===0?'#1a0d04':'#f8fafc';
    const back=Math.sin(p.face)<-.2,mv=clamp((p.mv||0)/3.5,0,1),ph=p.run||0;
    const sh=shooting&&shooting.sh===p&&ball.fl&&ball.fl.k==='shot';
    const shootP=(p===ctrl&&meter>=0&&poss===0)||sh||p.hang>0;
    const celeP=state==='cele'&&p.team!==nextPoss&&p.jump>0;
    const blockP=p.team!==poss&&p.jump>0&&state==='play';
    const defP=p.team!==poss&&state==='play'&&!blockP;
    const drib=ball.h===p&&!shootP;
    if(p===ctrl){ctx.strokeStyle='#facc15';ctx.lineWidth=3;path(arcP(p.x,p.y,.62,0,2*Math.PI,28,0),true);ctx.stroke();const a=proj(p.x,p.y,0);ctx.fillStyle='rgba(250,204,21,.18)';ctx.fill()}
    const lean=shootP?0:clamp((p.ldx||0)*.04,-.17,.17);ctx.save();ctx.translate(x,y);ctx.rotate(lean);ctx.translate(-x,-y);
    // jambes
    const hipY=y-M(.98-dip),sp=defP?.2:chg?.14:.09,sw=Math.sin(ph)*.34*mv,kn=defP?.1:chg?.06+dip*.6:.03;
    [-1,1].forEach(s=>{const st=s<0?sw:-sw,up=Math.max(0,s<0?Math.sin(ph):-Math.sin(ph))*.24*mv+(p.jump>0?.12:0),fx=x+M(s*sp+st*.6),fy=y-M(up),hx=x+M(s*.09),kx=(hx+fx)/2+M(s*kn),ky=(hipY+fy)/2-M(defP?.06:0)+M(up*.2);
      limb(hx,hipY,kx,ky,fx,fy-M(.05),Math.max(2,M(.13)),skin);ctx.fillStyle=p.team===0?'#f8fafc':'#111827';ctx.beginPath();ctx.ellipse(fx+M(s*.02),fy-M(.03),M(.1),M(.05),0,0,7);ctx.fill()});
    // short
    ctx.fillStyle=jd;ctx.beginPath();ctx.moveTo(x-M(.25),hipY-M(.08));ctx.lineTo(x+M(.25),hipY-M(.08));ctx.lineTo(x+M(.27),hipY+M(.3));ctx.lineTo(x+M(.03),hipY+M(.3));ctx.lineTo(x,hipY+M(.18));ctx.lineTo(x-M(.03),hipY+M(.3));ctx.lineTo(x-M(.27),hipY+M(.3));ctx.closePath();ctx.fill();
    // bras (selon le geste)
    const shY=y-M(1.45-dip),lx=x-M(.24),rx=x+M(.24),hand=p.hand||1;let LH,RH,LE,RE;
    if(chg){const hz=1.3+.85*mC-dip;LH=[x-M(.15),y-M(hz)];RH=[x+M(.1),y-M(hz+.05)];LE=[x-M(.34),y-M(hz-.32)];RE=[x+M(.2),y-M(hz-.42)]}
    else if(shootP||celeP){LH=[x-M(.12),y-M(2.2)];RH=[x+M(.06),y-M(2.4)];LE=[x-M(.26),y-M(1.84)];RE=[x+M(.14),y-M(1.92)]}
    else if(blockP){LH=[x-M(.3),y-M(2.35)];RH=[x+M(.3),y-M(2.35)];LE=[x-M(.32),y-M(1.9)];RE=[x+M(.32),y-M(1.9)]}
    else if(defP){LH=[x-M(.62),y-M(1.18)];RH=[x+M(.62),y-M(1.18)];LE=[x-M(.45),y-M(1.32)];RE=[x+M(.45),y-M(1.32)]}
    else{const a=Math.sin(ph)*.32*mv;LH=[x-M(.3+a*.3),y-M(.95-a)];RH=[x+M(.3-a*.3),y-M(.95+a)];LE=[x-M(.33),y-M(1.17)];RE=[x+M(.33),y-M(1.17)];
      if(drib){const bz=ball.dz||.5;if(hand>0){RH=[x+M(.42),y-M(Math.max(.75,bz+.12))];RE=[x+M(.38),y-M(1.15)]}else{LH=[x-M(.42),y-M(Math.max(.75,bz+.12))];LE=[x-M(.38),y-M(1.15)]}}}
    const aw=Math.max(2,M(.11));if(!back){limb(lx,shY,LE[0],LE[1],LH[0],LH[1],aw,skin);limb(rx,shY,RE[0],RE[1],RH[0],RH[1],aw,skin)}
    // maillot
    ctx.fillStyle=jc;ctx.beginPath();ctx.moveTo(x-M(.27),shY);ctx.quadraticCurveTo(x,shY-M(.06),x+M(.27),shY);ctx.lineTo(x+M(.23),hipY);ctx.lineTo(x-M(.23),hipY);ctx.closePath();ctx.fill();
    ctx.strokeStyle=trim;ctx.lineWidth=Math.max(1,M(.025));ctx.beginPath();ctx.moveTo(x-M(.1),shY-M(.02));ctx.quadraticCurveTo(x,shY+M(.1),x+M(.1),shY-M(.02));ctx.stroke();
    if(k>18){ctx.fillStyle=trim;ctx.font=`800 ${Math.round(M(.24))}px Barlow Condensed,Barlow,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(p.o),x,y-M(1.2));
      if(back&&k>30){ctx.font=`700 ${Math.round(M(.09))}px Barlow,sans-serif`;ctx.fillText(sn(p.name).toUpperCase().slice(0,10),x,y-M(1.37))}}
    if(back){limb(lx,shY,LE[0],LE[1],LH[0],LH[1],aw,skin);limb(rx,shY,RE[0],RE[1],RH[0],RH[1],aw,skin)}
    // tête
    ctx.fillStyle=skin;ctx.fillRect(x-M(.05),shY-M(.12),M(.1),M(.12));const hy=y-M(1.7-dip);ctx.beginPath();ctx.arc(x,hy,M(.13),0,7);ctx.fill();
    ctx.fillStyle=hair;ctx.beginPath();if(back)ctx.arc(x,hy,M(.135),0,7);else ctx.arc(x,hy-M(.03),M(.13),Math.PI*1.05,Math.PI*1.95);ctx.fill();
    if(!back&&k>34){ctx.fillStyle='#111';ctx.fillRect(x-M(.05),hy-M(.01),M(.025),M(.025));ctx.fillRect(x+M(.025),hy-M(.01),M(.025),M(.025))}
    // poignet cassé après le tir
    if(shootP&&!chg&&!celeP){ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(RH[0]+M(.03),RH[1]+M(.06),M(.045),M(.07),.5,0,7);ctx.fill()}
    ctx.restore();
    if(p===ctrl||p===ball.h){ctx.font=`700 ${Math.max(10,Math.round(Math.min(14,k*.3)))}px Barlow,system-ui,sans-serif`;const t=sn(p.name),w=ctx.measureText(t).width+10,ty=y-M(shootP||blockP?2.55:2.05);ctx.fillStyle=p===ctrl?'rgba(250,204,21,.95)':'rgba(15,23,42,.8)';ctx.fillRect(x-w/2,ty-15,w,15);ctx.fillStyle=p===ctrl?'#1a0d04':'#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,ty-7)}}
  function ballPos(){let x=ball.x,y=ball.y,z=.5;const f=ball.fl;
    if(f){const k=clamp(f.t/f.dur,0,1);if(f.k==='pass')z=1.1+Math.sin(k*Math.PI)*.55;else if(f.k==='shot'){const s=shooting;if(s&&s.dunk)z=2.4+k*.9;else if(s&&s.blocked)z=2.4+k*.4;else z=2.35+(3.15-2.35)*k+Math.sin(k*Math.PI)*(1.1+hyp(f.fx-BX,f.fy-BY)*.22)}
      else if(f.k==='drop'){const r0=f.dur-1.05,T=f.t;if(T<r0){x=BX+Math.cos(T*15)*.19;y=BY+Math.sin(T*15)*.19;z=3.13}else{const tt=T-r0;if(tt<.45){const e=tt/.45;x=BX;y=BY;z=3.05-.75*e*e}else{const u=Math.min(.6,tt-.45);x=BX;y=BY+u*.9;z=u<.25?2.3-2.18*(u/.25)*(u/.25):u<.47?.12+.55*4*((u-.25)/.22)*(1-(u-.25)/.22):.12+.18*4*((u-.47)/.13)*(1-(u-.47)/.13)}}}else if(f.k==='out')z=.12+ball.z*1.7}
    else if(ball.h&&state==='ft'&&ft&&ft.sh===ball.h&&!(meter>=0)){const h=ball.h,f=ft;if(f.ph==='ref'){const k=clamp(1-f.t/.8,0,1),fx=BX+3.4,fy=BY+5.4;x=fx+(h.x-fx)*k;y=fy+(h.y-.2-fy)*k;z=k<.5?1.3-k*2.3:.15+(k-.5)*2}else if(f.ph==='drib'){x=h.x+.12;y=h.y-.35;z=.13+Math.abs(Math.cos((1-f.t/.42)*Math.PI))*.9}else if(f.ph==='walk'){x=h.x+.4;y=h.y;z=1}else{x=h.x;y=h.y-.2;z=1.2}}
    else if(ball.h){const h=ball.h,hd=h.hand||1;if(h.hang>0){x=BX;y=BY;z=2.9}else if(h===ctrl&&meter>=0&&poss===0){const mC=Math.min(1,meter),dp=.17*Math.max(0,1-mC*1.8);x=h.x+.03;y=h.y-.06;z=1.32+.9*mC-dp+liftOf(h)}else if(shooting&&shooting.sh===h){x=h.x;y=h.y-.05;z=2.3+liftOf(h)}else{x=h.x+hd*.42;y=h.y+.08;const t=performance.now()/1000*(1.6+(h.mv||0)*.35);z=.13+Math.abs(Math.cos(t*Math.PI))*.82}}
    else if(state==='cele'){x=BX+.3;y=BY+.6;z=.12}
    ball.dz=z;return{x,y,z}}
  function drawBall(b){const q=proj(b.x,b.y,b.z),r=Math.max(3,.12*q.k);ctx.fillStyle='#e8620f';ctx.beginPath();ctx.arc(q.sx,q.sy,r,0,7);ctx.fill();
    const g=ctx.createRadialGradient(q.sx-r*.35,q.sy-r*.4,r*.1,q.sx,q.sy,r);g.addColorStop(0,'rgba(255,220,180,.7)');g.addColorStop(1,'rgba(0,0,0,.15)');ctx.fillStyle=g;ctx.fill();
    ctx.strokeStyle='#2a1203';ctx.lineWidth=Math.max(1,r*.14);ctx.beginPath();ctx.moveTo(q.sx-r,q.sy);ctx.lineTo(q.sx+r,q.sy);ctx.moveTo(q.sx,q.sy-r);ctx.quadraticCurveTo(q.sx+r*.6,q.sy,q.sx,q.sy+r);ctx.stroke()}

  // ---------- 😤 Chambrer : duel de regard (comme en NBA : pas de coups, l'arbitre sépare et peut siffler une faute technique)
  let alt=null,altCd=0,mom=0;const tech={};
  function altPress(){if(over||pause)return;if(state==='alt'){if(alt&&alt.ph==='duel'&&!alt.res)altLock();return}
    if(state!=='play'||shooting||ball.fl||!ctrl)return;if(altCd>0){banner('Attends encore '+Math.ceil(altCd)+' s',.9);return}
    const opp=TEAM[1].slice().sort((a,b)=>hyp(a.x-ctrl.x,a.y-ctrl.y)-hyp(b.x-ctrl.x,b.y-ctrl.y))[0];if(!opp)return;
    meter=-1;alt={a:ctrl,b:opp,ph:'face',t:0,m:0,res:null,mx:(ctrl.x+opp.x)/2,my:(ctrl.y+opp.y)/2,keepPoss:poss};state='alt';
    banner('😤 Ça chauffe !',1.1);say(`😤 ${sn(ctrl.name)} chambre ${sn(opp.name)}… ça chauffe !`);try{SFX.roar(.35)}catch(e){}vib([20,40,20])}
  function altLock(){const m=alt.m,ok=Math.abs(m-.5)<=.1;alt.res=ok?'win':'tech';alt.ph='res';alt.t=0;
    if(ok){mom=12;banner('😎 Duel gagné !',1.6);say(`😎 ${sn(alt.a.name)} gagne le duel de regard. Le public est à fond derrière ton équipe !`);let g=0;try{if(window.CSW&&CSW.earn){CSW.earn(100);g=100}}catch(e){}pop(alt.a.x,alt.a.y,g?'+100 💰':'😎 Duel gagné','#4ade80');try{SFX.roar(.6)}catch(e){}vib([15,30,15])}
    else{try{SFX.whistle();SFX.boo()}catch(e){}const id=alt.a.id||alt.a.name;tech[id]=(tech[id]||0)+1;let lost=0;try{if(window.CSW&&CSW.bal&&CSW.bal()>=50&&CSW.spend){CSW.spend(50);lost=50}}catch(e){}
      if(tech[id]>=2){alt.a.o=Math.max(40,alt.a.o-20);banner('🟥 Expulsé !',1.8);say(`🟥 2ᵉ faute technique : ${sn(alt.a.name)} est expulsé ! Un remplaçant moins fort prend sa place.`);alt.a.name='Remplaçant de '+sn(alt.a.name)}
      else{banner('🟨 Faute technique !',1.6);say(`🟨 Faute technique pour ${sn(alt.a.name)}. L’adversaire tire un lancer franc.`)}
      pop(alt.a.x,alt.a.y,lost?'−50 💰':'🟨 Technique','#f87171');vib([40,40,40])}}
  function stepAlt(dt){const a=alt,A1=a.a,B1=a.b;a.t+=dt;
    // les deux joueurs se font face, les coéquipiers arrivent, l'arbitre s'interpose
    A1.tx=a.mx-.42;A1.ty=a.my;B1.tx=a.mx+.42;B1.ty=a.my;moveTo(A1,dt,.9);moveTo(B1,dt,.9);A1.face=Math.atan2(B1.y-A1.y,B1.x-A1.x);B1.face=Math.atan2(A1.y-B1.y,A1.x-B1.x);
    ALL.forEach(p=>{if(p===A1||p===B1)return;const sd=p.team===0?-1:1;p.tx=a.mx+sd*(1+p.i*.25);p.ty=a.my+(p.i-2)*.55;moveTo(p,dt,.55)});
    if(a.ph==='face'){if(a.t>.9){a.ph='duel';a.t=0}return}
    if(a.ph==='duel'){a.m=Math.abs(((a.t*1.25)%2)-1);if(a.t>3.2&&!a.res){a.m=0;altLock()}return}
    if(a.ph==='res'){A1.tx=a.mx-1.1;B1.tx=a.mx+1.1;if(a.t>1.6){const r=a.res;altCd=20;alt=null;state='play';
      if(r==='tech'){const sh=TEAM[1].slice().sort((x,y)=>y.o-x.o)[0];return freeThrows(1,sh,1)}setup(a.keepPoss)}}}
  function drawAlt(){if(!alt)return;const a=alt;
    // arbitre (maillot rayé) entre les deux joueurs
    const rq=proj(a.mx,a.my+.35,0),k=rq.k;if(a.ph!=='face'||a.t>.4){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(rq.sx,rq.sy,k*.3,k*.1,0,0,7);ctx.fill();
      const h=k*1.8,w=k*.42,x=rq.sx,y=rq.sy;ctx.fillStyle='#111';ctx.fillRect(x-w*.35,y-h*.48,w*.25,h*.48);ctx.fillRect(x+w*.1,y-h*.48,w*.25,h*.48);
      for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#111':'#f8fafc';ctx.fillRect(x-w/2+i*w/5,y-h*.85,w/5,h*.4)}
      ctx.fillStyle='#c68642';ctx.beginPath();ctx.arc(x,y-h*.94,k*.13,0,7);ctx.fill();ctx.strokeStyle='#c68642';ctx.lineWidth=Math.max(2,k*.08);ctx.beginPath();ctx.moveTo(x-w/2,y-h*.8);ctx.lineTo(x-w*1.2,y-h*.95);ctx.moveTo(x+w/2,y-h*.8);ctx.lineTo(x+w*1.2,y-h*.95);ctx.stroke()}
    if(a.ph==='duel'||a.ph==='res'){const bw=Math.min(W-40,300),bx=(W-bw)/2,by=52;ctx.fillStyle='rgba(15,23,42,.88)';ctx.fillRect(bx-8,by-24,bw+16,52);
      ctx.fillStyle='#fff';ctx.font='800 13px Barlow,system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText(a.res?(a.res==='win'?'😎 Tu as gardé ton calme !':'🟨 Trop énervé…'):'Garde ton calme : touche 😤 (ou B) dans le vert',W/2,by-8);
      ctx.fillStyle='#334155';ctx.fillRect(bx,by,bw,14);ctx.fillStyle='#22c55e';ctx.fillRect(bx+bw*.4,by,bw*.2,14);ctx.fillStyle=a.res==='tech'?'#f87171':'#fff';ctx.fillRect(bx+bw*a.m-2,by-4,4,22)}}
  function drawMeter(){if(!ctrl||poss!==0||ball.h!==ctrl)return;const nd=need(ctrl),tl=tolOf(ctrl),act=meter>=0,m=act?Math.min(1,meter):0;
    const bx=16,bw=W-32,bh=16,by=H-bh-12;ctx.globalAlpha=act?1:.6;ctx.fillStyle='rgba(15,23,42,.85)';ctx.fillRect(bx-6,by-18,bw+12,bh+24);
    ctx.fillStyle='#fff';ctx.font='700 11px Barlow,system-ui,sans-serif';ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillText('PUISSANCE'+(act?'':' · maintiens Tir'),bx,by-5);
    ctx.textAlign='right';ctx.fillText(state==='ft'&&ft?('Lancer franc '+(ft.i+1)+'/'+ft.n+(ft.ph==='ready'?' · '+Math.ceil(ft.t)+' s':'')):isThree(ctrl.x,ctrl.y)?'Tir à 3 pts':dB(ctrl)<1.9?'Lay-up / dunk':'Tir à 2 pts',bx+bw,by-5);
    ctx.fillStyle='#334155';ctx.fillRect(bx,by,bw,bh);ctx.fillStyle='#22c55e';ctx.fillRect(bx+bw*Math.max(0,nd-tl),by,bw*tl*2,bh);
    if(act){const g=ctx.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,'#fde047');g.addColorStop(.6,'#f97316');g.addColorStop(1,'#dc2626');ctx.fillStyle=g;ctx.globalAlpha=.85;ctx.fillRect(bx,by+4,bw*m,bh-8);ctx.globalAlpha=1;
      ctx.fillStyle=Math.abs(m-nd)<=tl?'#bbf7d0':'#fff';ctx.fillRect(bx+bw*m-2,by-3,4,bh+6)}
    ctx.globalAlpha=1;
    if(act){const q=proj(ctrl.x,ctrl.y,2.2),x=q.sx+q.k*.55,y=q.sy-q.k*.5,h=Math.max(30,q.k*1.1),w=8;ctx.fillStyle='rgba(15,23,42,.85)';ctx.fillRect(x,y,w,h);ctx.fillStyle='#22c55e';ctx.fillRect(x,y+h*(1-nd-tl),w,h*tl*2);ctx.fillStyle=Math.abs(m-nd)<=tl?'#bbf7d0':'#fbbf24';ctx.fillRect(x+1,y+h*(1-m)-1,w-2,3)}}
  function draw(){ctx.fillStyle='#0b1020';ctx.fillRect(0,0,W,H);ctx.save();if(shake>0)ctx.translate(rnd(-1,1)*shake*12,rnd(-1,1)*shake*9);
    arena();floor();
    const b=ballPos();ALL.forEach(p=>shadow(p.x,p.y,.38));shadow(b.x,b.y,.13*(1+b.z*.08));
    const rimD=proj(BX,BY+.23,3.05).d,L=[{d:proj(BX,1.2,3).d,f:hoopBack},{d:rimD,f:hoopFront}];
    ALL.forEach(p=>{const d=proj(p.x,p.y,0).d;if(d>1.4)L.push({d,f:()=>figure(p)})});
    const bd=ball.fl&&ball.fl.k==='drop'&&b.z>2.2?rimD+.02:proj(b.x,b.y,0).d-(ball.h?.05:0);L.push({d:bd,f:()=>drawBall(b)});
    L.sort((a,c)=>c.d-a.d).forEach(o=>o.f());if(state==='alt')drawAlt();ctx.restore();drawMeter();
    pops.forEach(p=>{const q=proj(p.x,p.y,2.5);ctx.globalAlpha=clamp(p.a,0,1);ctx.font=`800 ${Math.round(Math.max(16,q.k*.55))}px Barlow Condensed,Barlow,sans-serif`;ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='rgba(15,23,42,.85)';ctx.strokeText(p.t,q.sx,q.sy);ctx.fillStyle=p.c;ctx.fillText(p.t,q.sx,q.sy);ctx.globalAlpha=1});
    if(msgT>0&&msgTxt){ctx.fillStyle='rgba(15,23,42,.72)';ctx.fillRect(0,H*.42-24,W,48);ctx.fillStyle='#fff';ctx.font=`800 ${Math.round(Math.max(20,W*.065))}px Barlow Condensed,Barlow,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(msgTxt,W/2,H*.42)}}
  fit();
  function loop(t){if(over)return;if(!S.isConnected||!cv.isConnected||$('sheet').hidden){cleanup();return}
    const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!pause)step(dt*(cfg.speed||1));else pollPad();if(!over){camStep(dt);draw()}raf=requestAnimationFrame(loop)}
  say(T('start',{n:cfg.me.name}));setup(0);updSB();last=performance.now();raf=requestAnimationFrame(loop);
  return{quit}}

  window.CSCG=courtGame;
})();
