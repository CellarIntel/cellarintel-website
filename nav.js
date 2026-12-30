(()=>{const d=document.querySelector('details.am');if(!d)return;
document.addEventListener('click',e=>{if(d.open&&!d.contains(e.target))d.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&d.open){d.open=false;d.querySelector('summary').focus()}});
/*SX*/if(innerWidth<=640){const p=d.querySelector('.amp');d.addEventListener('toggle',()=>{if(d.open){const r=d.querySelector('summary').getBoundingClientRect();p.style.top=(r.bottom+8)+'px'}})}})();

(()=>{const btn=document.querySelector('.sx-btn');if(!btn)return;let D=null,ld=null,sel=0,hits=[];
const fold=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim();
const ov=document.createElement('div');ov.className='sx';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Search all atlases');
ov.innerHTML='<div class="sx-box"><div class="sx-in">'+btn.querySelector('svg').outerHTML+'<input type="search" placeholder="Search vineyards, appellations, atlases" aria-label="Search vineyards, appellations and atlases" autocomplete="off" spellcheck="false"><button type="button">Close</button></div><ul class="sx-res" role="listbox"></ul></div>';
document.body.appendChild(ov);const inp=ov.querySelector('input'),res=ov.querySelector('.sx-res');
function load(){if(ld)return ld;res.innerHTML='<li class="sx-msg">Loading…</li>';ld=fetch('/search.json').then(r=>r.json()).then(j=>{D=j;D.F=j.U.map(u=>fold(u[0]));D.AF=j.A.map(a=>fold(a[2]));D.RF=j.R.map(r=>fold(r[1]));run()}).catch(()=>{res.innerHTML='<li class="sx-msg">Search could not load. Try again.</li>';ld=null});return ld}
function open(){ov.classList.add('open');inp.value='';res.innerHTML='';inp.focus();load()}
function close(){ov.classList.remove('open');btn.focus()}
btn.onclick=open;ov.querySelector('.sx-in button').onclick=close;ov.onclick=e=>{if(e.target===ov)close()};
document.addEventListener('keydown',e=>{if((e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))||(e.key==='k'&&(e.metaKey||e.ctrlKey))){e.preventDefault();open()}});
function score(f,q,ws){if(f===q)return 0;if(f.startsWith(q))return 1;if((' '+f).includes(' '+q))return 2;return ws.every(w=>f.includes(w))?3:9}
function run(){if(!D)return;const q=fold(inp.value);if(!q){res.innerHTML='';hits=[];return}const ws=q.split(' ');const out=[];
 D.RF.forEach((f,i)=>{const s=score(f,q,ws);if(s<9)out.push([s-0.5,f.length,'/'+D.R[i][0]+'/',D.R[i][1],'Atlas'])});
 D.AF.forEach((f,i)=>{const s=score(f,q,ws);if(s<9){const a=D.A[i],r=D.R[a[0]];out.push([s-0.2,f.length,'/'+r[0]+'/#'+a[1],a[2],r[1]+' atlas'])}});
 if(q.length>1)for(let i=0;i<D.F.length;i++){const f=D.F[i];if(!f.includes(ws[0]))continue;const s=score(f,q,ws);if(s<9){const u=D.U[i],a=D.A[u[1]],r=D.R[a[0]];out.push([s-(u[3]?0.1:0),f.length,u[3]?'/'+r[0]+'/'+a[1]+'/'+u[3]+'/':'/'+r[0]+'/#'+a[1]+'/'+u[2],u[0],a[2]===r[1]?r[1]:a[2]+', '+r[1]])}if(out.length>4000)break}
 out.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);hits=out.slice(0,20);sel=0;
 res.innerHTML=hits.length?hits.map((h,i)=>'<li><a role="option" href="'+h[2]+'"'+(i===0?' class="on"':'')+'><b></b><small></small></a></li>').join(''):'<li class="sx-msg">Nothing found.</li>';
 res.querySelectorAll('a').forEach((a,i)=>{a.querySelector('b').textContent=hits[i][3];a.querySelector('small').textContent=hits[i][4];a.onclick=()=>{if(a.pathname===location.pathname){setTimeout(()=>location.reload(),0)}}})}
inp.addEventListener('input',run);
inp.addEventListener('keydown',e=>{const L=res.querySelectorAll('a');if(e.key==='Escape'){close();return}if(!L.length)return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();L[sel].classList.remove('on');sel=(sel+(e.key==='ArrowDown'?1:L.length-1))%L.length;L[sel].classList.add('on');L[sel].scrollIntoView({block:'nearest'})}
 if(e.key==='Enter'){e.preventDefault();L[sel].click();location.href=L[sel].href}})})();

