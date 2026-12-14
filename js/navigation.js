// Glisser entre les onglets, finitions de l'interface et police de secours
// Glisser à gauche / à droite (doigt ou souris) et flèches du clavier pour changer d'onglet
(function(){
  const ORD=['matchs','classement','joueurs','paris','equipes'],M=document.querySelector('main');
  let sx=null,sy=0,moved=false,block=false;
  const scrollX=el=>{for(;el&&el!==document.body;el=el.parentElement){const o=getComputedStyle(el).overflowX;if((o==='auto'||o==='scroll')&&el.scrollWidth>el.clientWidth+2)return true}return false};
  const sub=d=>{const v=location.hash.slice(1),box=v==='equipes'?(document.body.classList.contains('arch-on')?null:$('tlg')):v==='paris'?$('lgs'):null;if(!box)return false;
    const bs=[...box.querySelectorAll('button')],i=bs.findIndex(b=>b.getAttribute('aria-pressed')==='true'),nb=bs[i+d];if(i<0||!nb)return false;
    M.style.transition='none';M.style.transform=`translateX(${d*40}px)`;M.style.opacity='.4';nb.click();nb.blur();
    const nb2=box.querySelector('[aria-pressed="true"]');if(nb2)nb2.scrollIntoView({inline:'center',block:'nearest'});
    requestAnimationFrame(()=>requestAnimationFrame(()=>{M.style.transition='transform .22s ease-out,opacity .22s';M.style.transform='';M.style.opacity=''}));return true};
  const go=d=>{if(sub(d))return true;const cur=Math.max(0,ORD.indexOf(location.hash.slice(1))),n=cur+d;if(n<0||n>=ORD.length)return false;
    M.style.transition='none';M.style.transform=`translateX(${d*40}px)`;M.style.opacity='.4';location.hash=ORD[n];
    requestAnimationFrame(()=>requestAnimationFrame(()=>{M.style.transition='transform .22s ease-out,opacity .22s';M.style.transform='';M.style.opacity=''}));return true};
  const start=(x,y,t)=>{if(!$('sheet').hidden||t.closest('input,select,textarea,nav.tabs')||scrollX(t)){sx=null;return}sx=x;sy=y;moved=false};
  const move=(x,y)=>{if(sx==null)return;const dx=x-sx,dy=y-sy;
    if(!moved&&Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){sx=null;return}
    if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)){moved=true;document.body.style.userSelect='none';M.style.transition='none';M.style.transform=`translateX(${dx*.35}px)`;M.style.opacity=String(1-Math.min(Math.abs(dx)/700,.35))}};
  const end=(x,y)=>{if(sx==null)return;const dx=x-sx,dy=y-sy;sx=null;document.body.style.userSelect='';
    const ok=moved&&Math.abs(dx)>60&&Math.abs(dx)>1.5*Math.abs(dy)&&go(dx<0?1:-1);
    if(moved){block=true;setTimeout(()=>block=false,80)}
    if(!ok){M.style.transition='transform .2s,opacity .2s';M.style.transform='';M.style.opacity=''}};
  document.addEventListener('touchstart',e=>{if(e.touches.length===1)start(e.touches[0].clientX,e.touches[0].clientY,e.target);else sx=null},{passive:true});
  document.addEventListener('touchmove',e=>move(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
  document.addEventListener('touchend',e=>end(e.changedTouches[0].clientX,e.changedTouches[0].clientY));
  document.addEventListener('touchcancel',()=>{sx=null;M.style.transform='';M.style.opacity=''});
  document.addEventListener('mousedown',e=>{if(e.button===0)start(e.clientX,e.clientY,e.target)});
  document.addEventListener('mousemove',e=>{if(sx!=null&&e.buttons&1){move(e.clientX,e.clientY);if(moved)e.preventDefault()}});
  document.addEventListener('mouseup',e=>end(e.clientX,e.clientY));
  document.addEventListener('click',e=>{if(block){e.preventDefault();e.stopPropagation();block=false}},true);
  document.addEventListener('dragstart',e=>{if(sx!=null)e.preventDefault()});
  document.addEventListener('keydown',e=>{if(!$('sheet').hidden||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,textarea'))return;
    if(e.key==='ArrowRight'&&go(1))e.preventDefault();else if(e.key==='ArrowLeft'&&go(-1))e.preventDefault()});
})();
// Finitions : indicateur d'onglet, points de position, animation d'entrée, vibration légère, astuce de glissement
(function(){
  const nav=document.querySelector('nav.tabs'),ORD=['matchs','classement','joueurs','paris','equipes'];
  const ind=document.createElement('span');ind.className='ind';ind.setAttribute('aria-hidden','true');nav.prepend(ind);
  const dots=document.createElement('div');dots.className='dots';dots.setAttribute('aria-hidden','true');dots.innerHTML=ORD.map(()=>'<i></i>').join('');document.body.append(dots);
  let t0=null,first=true;
  const cur=()=>Math.max(0,ORD.indexOf(location.hash.slice(1)));
  const upd=()=>{const i=cur();ind.style.transform=`translateX(${i*100}%)`;[...dots.children].forEach((d,j)=>d.classList.toggle('a',j===i));
    if(!first){dots.classList.add('on');clearTimeout(t0);t0=setTimeout(()=>dots.classList.remove('on'),1100);try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}
    const v=document.getElementById('v-'+ORD[i]);if(v){v.classList.remove('in');void v.offsetWidth;v.classList.add('in')}first=false};
  window.addEventListener('hashchange',()=>setTimeout(upd,0));upd();
  ['tlg','lgs'].forEach(id=>{const b=document.getElementById(id);if(b)b.addEventListener('click',e=>{if(e.target.closest('button')){const v=b.closest('section');if(v){v.classList.remove('in');void v.offsetWidth;v.classList.add('in')}}})});
  const hd=document.querySelector('header');addEventListener('scroll',()=>hd.classList.toggle('up',scrollY>8),{passive:true});
  let seen=false;try{seen=localStorage.getItem('cs-hint')==='1'}catch(e){}
  if(!seen){const h=document.createElement('div');h.className='hint';h.setAttribute('role','status');h.innerHTML='<span>👉</span> Glisse pour changer d’onglet';
    setTimeout(()=>document.body.append(h),700);const off=()=>{h.remove();try{localStorage.setItem('cs-hint','1')}catch(e){}removeEventListener('hashchange',off)};
    addEventListener('hashchange',off);setTimeout(off,6000)}
})();
// Si la police Barlow ne se charge pas, on la remplace par une police système proche (évite le texte en police à empattements)
(function(){const fix=()=>{const ok=[...document.fonts].some(f=>f.family.replace(/["']/g,'')==='Barlow Condensed'&&f.status==='loaded');if(ok)return;
  const s=document.createElement('style');s.textContent='@font-face{font-family:"Barlow Condensed";font-weight:100 900;src:local("Roboto Condensed Bold"),local("RobotoCondensed-Bold"),local("Arial Narrow Bold"),local("HelveticaNeue-CondensedBold"),local("Arial Bold"),local("Arial")}@font-face{font-family:"Barlow";font-weight:100 900;src:local("Roboto"),local("Segoe UI"),local("Helvetica Neue"),local("Arial")}';document.head.append(s)};
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(fix,400))})();
