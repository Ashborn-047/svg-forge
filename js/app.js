/* ====================================================
   SVG FORGE — CORE APP MODULE
   Handles: Loader, Command Palette, Router, Home Rendering,
   Helpers, and App Boot.
   ==================================================== */

/* ====================================================
   UTILITIES
   ==================================================== */
function getAllAnims(){return CATEGORIES.flatMap(c=>c.animations.map(a=>({...a,catLabel:c.label,catColor:c.color})));}
function escHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function copyCode(btn,b64){
  const code=decodeURIComponent(atob(b64));
  navigator.clipboard.writeText(code).then(()=>{btn.textContent='✓ copied';btn.classList.add('copied');setTimeout(()=>{btn.textContent='copy';btn.classList.remove('copied');},2000);});
}

/* ====================================================
   LOADER
   ==================================================== */
const LOADER_MSGS=['Initializing engine...','Loading animation data...','Compiling SVG patterns...','Building the lab...','Almost ready...'];
let loaderPct=0;
const loaderBar=document.getElementById('loaderBar');
const loaderStatus=document.getElementById('loaderStatus');
function tickLoader(){
  loaderPct+=Math.random()*18+8;
  if(loaderPct>100)loaderPct=100;
  loaderBar.style.width=loaderPct+'%';
  loaderStatus.textContent=LOADER_MSGS[Math.min(Math.floor(loaderPct/22),LOADER_MSGS.length-1)];
  if(loaderPct<100)setTimeout(tickLoader,220+Math.random()*180);
  else setTimeout(()=>document.getElementById('appLoader').classList.add('hidden'),600);
}
setTimeout(tickLoader,400);

/* ====================================================
   COMMAND PALETTE
   ==================================================== */
let cmdIdx=-1;
function openCmd(){document.getElementById('cmdOverlay').classList.add('open');document.getElementById('cmdInput').value='';renderCmdResults('');document.getElementById('cmdInput').focus();}
function closeCmd(){document.getElementById('cmdOverlay').classList.remove('open');cmdIdx=-1;}
function closeCmdIfOverlay(e){if(e.target===document.getElementById('cmdOverlay'))closeCmd();}
document.addEventListener('keydown',e=>{
  const overlay=document.getElementById('cmdOverlay');
  if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();overlay.classList.contains('open')?closeCmd():openCmd();return;}
  if(!overlay.classList.contains('open'))return;
  const res=document.querySelectorAll('.cmd-result');
  if(e.key==='Escape')closeCmd();
  else if(e.key==='ArrowDown'){e.preventDefault();cmdIdx=Math.min(cmdIdx+1,res.length-1);res.forEach((r,i)=>r.classList.toggle('selected',i===cmdIdx));}
  else if(e.key==='ArrowUp'){e.preventDefault();cmdIdx=Math.max(cmdIdx-1,0);res.forEach((r,i)=>r.classList.toggle('selected',i===cmdIdx));}
  else if(e.key==='Enter'){if(cmdIdx>=0&&res[cmdIdx])res[cmdIdx].click();}
});
document.getElementById('cmdInput').addEventListener('input',e=>renderCmdResults(e.target.value.toLowerCase()));
function renderCmdResults(q){
  const all=getAllAnims();
  const filtered=q?all.filter(a=>a.title.toLowerCase().includes(q)||a.tag.toLowerCase().includes(q)||a.desc.toLowerCase().includes(q)):all;
  document.getElementById('cmdResults').innerHTML=filtered.slice(0,8).map(a=>`
    <div class="cmd-result" onclick="closeCmd();goDetail('${a.id}')">
      <div class="cmd-result-preview">${a.preview}</div>
      <div class="cmd-result-info">
        <div class="cmd-result-title">${q?a.title.replace(new RegExp(q,'gi'),m=>`<mark>${m}</mark>`):a.title}</div>
        <div class="cmd-result-sub">${a.catLabel} · ${a.difficulty}</div>
      </div>
      <div class="cmd-tag">${a.tag}</div>
    </div>`).join('')||'<div style="padding:1.5rem;text-align:center;color:var(--text3);font-family:var(--font-mono);font-size:.8rem">No results found</div>';
  cmdIdx=-1;
}

/* ====================================================
   ROUTER
   ==================================================== */
function goHome(){
  document.getElementById('homePage').classList.add('active');
  document.getElementById('detailPage').classList.remove('active');
  document.getElementById('navBack').style.display='none';
  window.scrollTo(0,0);
}
function goDetail(id){
  let anim=null,cat=null;
  for(const c of CATEGORIES){const f=c.animations.find(a=>a.id===id);if(f){anim=f;cat=c;break;}}
  if(!anim)return;
  document.getElementById('homePage').classList.remove('active');
  document.getElementById('detailPage').classList.add('active');
  document.getElementById('navBack').style.display='flex';
  renderDetail(anim,cat);
  window.scrollTo(0,0);
}

/* ====================================================
   HOME RENDER
   ==================================================== */
let activeCat='all';
function renderHome(){
  const total=CATEGORIES.reduce((n,c)=>n+c.animations.length,0);
  document.getElementById('techCount').textContent=total+'+';
  document.getElementById('catCount').textContent=CATEGORIES.length;
  renderCatFilter();
  renderCards();
  renderHeroBg();
}
function renderCatFilter(){
  const f=document.getElementById('catFilter');
  const pills=[{id:'all',label:'All Animations',color:'#3b82f6'},...CATEGORIES.map(c=>({id:c.id,label:c.label,color:c.color}))];
  f.innerHTML=pills.map(p=>`<div class="cat-pill${p.id===activeCat?' active':''}" onclick="filterCat('${p.id}')" style="${p.id===activeCat?`background:${p.color};border-color:${p.color}`:''}"><div class="dot" style="background:${p.color}"></div>${p.label}</div>`).join('');
}
function filterCat(id){activeCat=id;renderCatFilter();renderCards();}
function renderCards(){
  const root=document.getElementById('cardsRoot');root.innerHTML='';
  const cats=activeCat==='all'?CATEGORIES:CATEGORIES.filter(c=>c.id===activeCat);
  for(const cat of cats){
    const sec=document.createElement('div');
    const label=document.createElement('div');
    label.className='section-label';
    label.innerHTML=`${cat.label} <span class="count" style="color:var(--text3)">(${cat.animations.length})</span>`;
    sec.appendChild(label);
    const grid=document.createElement('div');
    grid.className='cards-grid';
    for(const anim of cat.animations)grid.appendChild(makeCard(anim,cat));
    sec.appendChild(grid);
    root.appendChild(sec);
  }
}
function makeCard(anim,cat){
  const card=document.createElement('div');
  card.className='card';
  card.innerHTML=`
    <div class="card-preview">${anim.preview}</div>
    <div class="card-body">
      <div class="card-top">
        <div class="card-tag" style="color:${cat.color}">${anim.tag}</div>
        <div class="card-arrow">→</div>
      </div>
      <div class="card-title">${anim.title}</div>
      <div class="card-desc">${anim.desc}</div>
      <div class="card-footer">
        <span class="diff-badge diff-${anim.difficulty}">${anim.difficulty}</span>
        <span class="card-lab">◈ Live Lab</span>
      </div>
    </div>`;
  card.addEventListener('click',()=>goDetail(anim.id));
  return card;
}
function renderHeroBg(){
  document.getElementById('heroBgSvg').innerHTML=`<svg style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id="hg1" cx="25%" cy="65%"><stop offset="0%" stop-color="#3b82f6" stop-opacity=".2"/><stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/></radialGradient>
      <radialGradient id="hg2" cx="75%" cy="30%"><stop offset="0%" stop-color="#8b5cf6" stop-opacity=".15"/><stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient>
      <radialGradient id="hg3" cx="50%" cy="80%"><stop offset="0%" stop-color="#06b6d4" stop-opacity=".1"/><stop offset="100%" stop-color="#06b6d4" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="900" height="600" fill="url(#hg1)"/>
    <rect width="900" height="600" fill="url(#hg2)"/>
    <rect width="900" height="600" fill="url(#hg3)"/>
    ${Array.from({length:6},(_,i)=>`<circle cx="450" cy="300" r="${(i+1)*55}" fill="none" stroke="#1e2535" stroke-width="0.5" opacity="${0.6-i*0.08}"/>`).join('')}
  </svg>`;
}

/* ====================================================
   BOOT
   ==================================================== */
renderHome();
setTimeout(()=>{
  const all=getAllAnims();
  all.forEach(a=>{if(a.id==='text-scramble'||a.id==='icon-morph')initInteractives(a.id);});
},600);
