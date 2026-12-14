// Musique pendant qu'on joue : ambiance créée par l'appli (aucun fichier, aucun droit d'auteur),
// ou « ma propre musique » : l'appli coupe tous ses sons pour ne pas gêner Spotify, Apple Music, etc.
(function(){
  const K='cs-music';
  const S=(()=>{try{return Object.assign({on:false,style:'hiphop',vol:.45,mine:false},JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){return{on:false,style:'hiphop',vol:.45,mine:false}}})();
  const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
  const STY={
    hiphop:{n:'Hip-hop',ic:'🎤',bpm:88,kick:[0,3,8,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],open:[7,15],bass:[0,3,8,11],wave:'sawtooth'},
    arena:{n:'Arena',ic:'🏟️',bpm:124,kick:[0,4,8,12],snare:[4,12],hat:[2,6,10,14],open:[],bass:[0,2,4,6,8,10,12,14],wave:'square'},
    chill:{n:'Chill',ic:'🌙',bpm:76,kick:[0,9],snare:[4,12],hat:[0,4,6,8,12,14],open:[],bass:[0,6,10],wave:'triangle'}};
  // Suite d'accords : la mineur – fa – do – sol
  const PROG=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],ROOT=[45,41,48,43];
  const mtof=m=>440*Math.pow(2,(m-69)/12);
  let ac=null,master=null,timer=null,step=0,next=0,noiseBuf=null;
  const init=()=>{if(ac)return ac;try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();const comp=ac.createDynamicsCompressor();master.connect(comp).connect(ac.destination);master.gain.value=S.vol*.5;
    noiseBuf=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){ac=null}return ac};
  const env=(g,t,a,v,r)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+a+r)};
  const kick=t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.18);env(g,t,.003,.9,.28);o.connect(g).connect(master);o.start(t);o.stop(t+.35)};
  const noise=(t,f,type,v,r)=>{const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;fl.type=type;fl.frequency.value=f;env(g,t,.002,v,r);s.connect(fl).connect(g).connect(master);s.start(t);s.stop(t+r+.05)};
  const snare=t=>{noise(t,1800,'bandpass',.45,.16);const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=190;env(g,t,.002,.25,.08);o.connect(g).connect(master);o.start(t);o.stop(t+.12)};
  const tone=(t,f,type,v,a,r,cut)=>{const o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter();o.type=type;o.frequency.value=f;fl.type='lowpass';fl.frequency.value=cut||1200;env(g,t,a,v,r);o.connect(fl).connect(g).connect(master);o.start(t);o.stop(t+a+r+.05)};
  const play=(i,t)=>{const st=STY[S.style]||STY.hiphop,bar=Math.floor(i/16)%4,s=i%16,b16=60/st.bpm/4;
    if(st.kick.includes(s))kick(t);if(st.snare.includes(s))snare(t);
    if(st.hat.includes(s))noise(t,8000,'highpass',.12,.04);if(st.open.includes(s))noise(t,7000,'highpass',.1,.18);
    if(st.bass.includes(s))tone(t,mtof(ROOT[bar]+(s===st.bass[st.bass.length-1]&&S.style!=='arena'?7:0)),st.wave,.28,.005,b16*1.6,S.style==='arena'?900:600);
    if(s===0)PROG[bar].forEach(m=>tone(t,mtof(m),'triangle',.07,.08,b16*14,1800));
    if(S.style==='chill'&&(s===6||s===14))tone(t,mtof(PROG[bar][(s/2)%3|0]+12),'sine',.06,.01,b16*3,3000);
    if(S.style==='arena'&&s%4===2)tone(t,mtof(PROG[bar][(i>>2)%3]+12),'square',.035,.005,b16*.8,2500)};
  const sched=()=>{const st=STY[S.style]||STY.hiphop,b16=60/st.bpm/4;while(next<ac.currentTime+.12){play(step,next);next+=b16;step++}};
  function start(){if(S.mine||!init())return;if(ac.state==='suspended')ac.resume();master.gain.value=S.vol*.5;if(timer)return;step=0;next=ac.currentTime+.05;timer=setInterval(sched,25);draw()}
  function stop(){if(timer){clearInterval(timer);timer=null}draw()}
  const toggle=()=>{if(S.mine){S.mine=false}S.on=!(S.on&&timer);save();S.on?start():stop()};
  // Petit bouton 🎵 toujours accessible (au-dessus de la barre d'onglets)
  const btn=document.createElement('button');btn.className='musb';btn.type='button';btn.setAttribute('aria-label','Musique');document.body.append(btn);
  function draw(){const on=!!timer;btn.classList.toggle('on',on);btn.innerHTML=S.mine?'🎧':on?'<i></i><i></i><i></i><i></i>':'🎵';btn.title=S.mine?'Ta propre musique (sons de l’appli coupés)':on?'Musique : '+(STY[S.style]||STY.hiphop).n+' (toucher pour arrêter)':'Lancer la musique'}
  // Le bouton 🎵 ouvre un petit menu : musique de l'appli, Mon Spotify, ou couper
  const menu=document.createElement('div');menu.className='musm';menu.hidden=true;document.body.append(menu);
  const openSpotify=()=>{S.mine=true;S.on=false;stop();save();draw();menu.hidden=true;
    const mob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    if(mob){const t=Date.now();location.href='spotify:';setTimeout(()=>{if(Date.now()-t<1600&&!document.hidden)window.open('https://open.spotify.com/','_blank')},1200)}else window.open('https://open.spotify.com/','_blank')};
  function drawMenu(){const a=!!timer;menu.innerHTML=`<b>🎵 Musique pendant les jeux</b>
      <button type="button" data-m="spot" class="sp">🟢 Mon Spotify<small>Ouvre Spotify : lance ta musique puis reviens jouer</small></button>
      ${Object.entries(STY).map(([k,v])=>`<button type="button" data-m="${k}" aria-pressed="${a&&S.style===k&&!S.mine}">${v.ic} Musique ${v.n}<small>Créée par l’appli</small></button>`).join('')}
      <button type="button" data-m="off" aria-pressed="${!a&&!S.mine}">🔇 Pas de musique</button>
      ${S.mine?'<p>🎧 Mode « ma musique » : l’appli ne fait aucun son pour ne pas couper ton Spotify.</p>':''}`;
    menu.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(m==='spot')return openSpotify();if(m==='off'){S.mine=false;S.on=false;save();stop();menu.hidden=true;return}
      S.mine=false;S.style=m;S.on=true;save();if(timer){stop()}start();menu.hidden=true})}
  btn.onclick=e=>{e.stopPropagation();if(menu.hidden){drawMenu();menu.hidden=false}else menu.hidden=true};
  document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==btn)menu.hidden=true});
  document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend&&ac.suspend();else if(timer)ac.resume&&ac.resume()});
  // Réglages (utilisés par la fenêtre Paramètres)
  window.CSAUDIO={mine:()=>!!S.mine,state:()=>({...S,playing:!!timer}),styles:()=>Object.entries(STY).map(([k,v])=>({k,n:v.n,ic:v.ic})),
    setStyle(k){if(!STY[k])return;S.style=k;S.mine=false;save();if(!timer){S.on=true;save();start()}draw()},
    setVol(v){S.vol=Math.max(0,Math.min(1,+v||0));save();if(master)master.gain.value=S.vol*.5},
    setMine(v){S.mine=!!v;if(S.mine){S.on=false;stop()}save();draw()},spotify:()=>openSpotify(),toggle,start,stop};
  draw();
})();
