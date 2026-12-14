// Manettes (PS4, PS5, Xbox, Switch Pro… via le navigateur) + flèches du clavier dans les fenêtres
(function(){
  const vis=el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight+2000};
  const items=()=>{const root=$('sheet').hidden?document:$('shb');return[...root.querySelectorAll('button:not([disabled]),a[href],input,select')].filter(vis)};
  let cur=null;
  const mark=el=>{if(cur)cur.classList.remove('gpf');cur=el;if(el){el.classList.add('gpf');try{el.focus({preventScroll:true})}catch(e){}el.scrollIntoView({block:'nearest',behavior:'smooth'})}};
  const move=d=>{const L=items();if(!L.length)return;if(!cur||!L.includes(cur))return mark(L[0]);
    const r=cur.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let best=null,bd=1e9;
    L.forEach(el=>{if(el===cur)return;const q=el.getBoundingClientRect(),dx=q.left+q.width/2-cx,dy=q.top+q.height/2-cy;
      const ok=d==='r'?dx>8&&Math.abs(dy)<Math.abs(dx)+30:d==='l'?dx<-8&&Math.abs(dy)<Math.abs(dx)+30:d==='d'?dy>8:dy<-8;if(!ok)return;
      const dist=(d==='l'||d==='r')?Math.abs(dx)+Math.abs(dy)*2:Math.abs(dy)+Math.abs(dx)*.6;if(dist<bd){bd=dist;best=el}});
    if(best)mark(best)};
  const key=k=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));
  const back=()=>{for(const id of ['jbk','bk','pkb']){const b=$(id);if(b&&vis(b)){b.click();cur=null;return}}const x=$('shx');if(x&&!$('sheet').hidden){x.click();cur=null}};
  const A=()=>{const g=$('lgo')||$('fgo');if(g&&vis(g)&&!$('sheet').hidden&&(g.id==='lgo'||g.textContent==='Tirer !')){g.click();return}if(cur&&document.contains(cur)&&vis(cur)){cur.click();setTimeout(()=>{if(!cur||!document.contains(cur))cur=null},50)}else move('d')};
  const act={0:A,1:back,4:()=>$('sheet').hidden?key('ArrowLeft'):null,5:()=>$('sheet').hidden?key('ArrowRight'):null,9:()=>{const j=document.querySelector('.jbtn');if(j)j.click();cur=null},3:()=>{const a=document.querySelector('.avb');if(a)a.click();cur=null},12:()=>move('u'),13:()=>move('d'),14:()=>move('l'),15:()=>move('r')};window.CSPAD={A,back,move};
  // Flèches du clavier dans les fenêtres (jeux, boutique, Dream Team)
  document.addEventListener('keydown',e=>{if(window.CSLIVE||$('sheet').hidden||e.target.closest&&e.target.closest('input,select,textarea'))return;const m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key];if(m){e.preventDefault();move(m)}else if(e.key==='Enter'&&cur&&document.contains(cur)&&document.activeElement!==cur){e.preventDefault();cur.click()}});
  if(!('getGamepads' in navigator))return;
  let raf=0,prev={},held={};
  const toast=t=>{const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2200)};
  const name=id=>/054c|dualsense|dualshock|playstation|wireless controller/i.test(id)?'PlayStation':/057e|nintendo|switch|pro controller|joy-?con/i.test(id)?'Switch':/045e|xbox|xinput/i.test(id)?'Xbox / PC':'';
  const loop=t=>{let pads=[];try{pads=[...(navigator.getGamepads()||[])].filter(Boolean)}catch(e){}if(!pads.length){raf=0;return}
    if(window.CSLIVE){raf=requestAnimationFrame(loop);return}pads.forEach(p=>{const st=p.buttons.map(b=>b&&(b.pressed||b.value>.5));const ax=p.axes||[];
      if(ax[1]<-.6)st[12]=true;if(ax[1]>.6)st[13]=true;if(ax[0]<-.6)st[14]=true;if(ax[0]>.6)st[15]=true;
      st.forEach((_,i)=>{const k=p.index+':'+i,down=!!st[i];if(down&&!prev[k]){held[k]=t+380;if(window.CSK&&CSK.capturePad(i)){}else if(!(window.CSK&&CSK.pad(i)))act[i]&&act[i]()}else if(down&&[12,13,14,15].includes(+i)&&t>held[k]){held[k]=t+130;act[i]()}prev[k]=down})});
    raf=requestAnimationFrame(loop)};
  addEventListener('gamepadconnected',e=>{const n=name(e.gamepad.id);toast(`🎮 Manette ${n?n+' ':''}connectée ! Croix/A = valider, Rond/B = retour, L1/R1 = onglets, Options = jeux`);if(!raf)raf=requestAnimationFrame(loop)});
  addEventListener('gamepaddisconnected',()=>toast('🎮 Manette déconnectée'));
  try{if([...(navigator.getGamepads()||[])].some(Boolean))raf=requestAnimationFrame(loop)}catch(e){}
})();
