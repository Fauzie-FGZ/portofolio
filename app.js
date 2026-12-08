const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CATS=['Logo','Poster','Banner','Flyer','Business Card','Photo Manipulation','Social Media','Packaging'];
const SK=[['Adobe Photoshop',85],['CorelDRAW',85],['Adobe Illustrator',35],['Blender',35],['After Effects',35],['Premiere Pro',35]];
const TL=[['2019','Awal konten kreator','Membuat dan mengembangkan konten YouTube dengan kategori gaming, sekaligus mengenal proses pembuatan konten digital.'],['2021','Bergabung dengan SAE Digital Printing','Mulai mengenal dunia digital printing, desain grafis, dan proses produksi percetakan.'],['2022','Pengembangan Skill Design','Mulai mengembangkan kemampuan membuat desain dari nol menggunakan software desain grafis.'],['2023','Prepress & Persiapan Produksi','Mendalami proses pengolahan file, pengaturan ukuran, dan persiapan desain sebelum dicetak.'],['2024','Printing & Finishing','Memahami proses produksi, pengoperasian mesin, cutting sticker, dan finishing.'],['2025–2026','Pengalaman Profesional','Menggabungkan kemampuan desain dan produksi untuk menghasilkan artwork yang siap cetak.']];
// boot
{const k=$('#dsg').cloneNode(true);k.removeAttribute('id');$('#bootart').append(k)}
{let p=0;const t=setInterval(()=>{p=Math.min(100,p+Math.ceil(Math.random()*7));$('#pct').textContent=String(p).padStart(3,'0')+'%';$('#bar').style.width=p+'%';if(p>=100){clearInterval(t);setTimeout(()=>$('#boot').classList.add('off'),300);setTimeout(()=>$('#boot').remove(),990)}},100)}
// cursor
if(matchMedia('(hover:hover)').matches){document.body.classList.add('cc');const c=$('#cur');
addEventListener('mousemove',e=>{c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;c.classList.toggle('h',!!e.target.closest('a,button,summary,[data-cursor=hover],.card'))});
addEventListener('click',e=>{const r=document.createElement('i');r.className='rip';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.append(r);setTimeout(()=>r.remove(),600)})}
// nav + window controls
$('#mbtn').onclick=()=>$('#nav').classList.toggle('open');$('#nav').onclick=()=>$('#nav').classList.remove('open');
document.addEventListener('click',e=>{const w=e.target.closest('.win');if(!w)return;
if(e.target.matches('[data-min]'))w.classList.toggle('min');
if(e.target.matches('[data-x]')){if(w.closest('#md'))closeMd();else w.hidden=true}});
// content
$('#mq').innerHTML=('Logo · Poster · Branding · Packaging · Photo Manipulation · Social Media · Banner · Flyer<em>✦</em>').repeat(8).replace(/ · /g,' · ');
$('#sk').innerHTML=SK.map(([n,v])=>`<div class="sk"><div><span>${n}</span><span>${v}%</span></div><div class="bar"><i style="--w:${v}%"></i></div></div>`).join('');
new IntersectionObserver(es=>es.forEach(x=>x.target.classList.toggle('in',x.isIntersecting)),{threshold:.3}).observe($('#sk'));
$('#tl').innerHTML=TL.map(([y,t,d])=>`<div class="ti"><span class="yr">${y}</span><div class="card"><h3>${t}</h3><p>${d}</p></div></div>`).join('');
$('#fm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),t=`Halo Fauzie, saya ${f.get('n')} (${f.get('e')}).\nSubjek: ${f.get('s')}\n${f.get('m')}`;open('https://wa.me/6281574160750?text='+encodeURIComponent(t),'_blank')};
// portfolio
let P=[];const mk=p=>p.img?`<img src="${p.img}" alt="${p.title}">`:`<div class="ph" style="background:${(p.colors||['#f5534b'])[0]}">${p.title}</div>`;
function render(c){$$('#flt .tab').forEach(b=>b.classList.toggle('on',b.dataset.c===c));
$('#grid').innerHTML=P.map((p,i)=>({p,i})).filter(x=>c==='All'||x.p.cat===c).map(({p,i})=>`<div class="win card" data-i="${i}" tabindex="0"><div class="tb"><span class="dots"><i></i><i></i><i></i></span><span class="ttl">project.psd</span></div><div class="bd"><div class="mock">${mk(p)}</div><b>${p.title}</b><br>${p.year} · ${p.client}<br>${p.cat}</div></div>`).join('')||'<p>Belum ada proyek di kategori ini.</p>'}
$('#flt').innerHTML=['All',...CATS].map(c=>`<button class="tab" data-c="${c}" data-cursor="hover">${c}</button>`).join('');
$('#flt').onclick=e=>e.target.dataset.c&&render(e.target.dataset.c);
fetch('projects.json').then(r=>r.json()).then(d=>{P=d;render('All')}).catch(()=>{$('#grid').innerHTML='<p>projects.json belum bisa dimuat. Buka lewat GitHub Pages atau server lokal.</p>'});
// modal
let cur;const closeMd=()=>{$('#md').classList.remove('open');document.body.style.overflow=''};
$('#grid').onclick=e=>{const c=e.target.closest('.card');if(!c)return;cur=P[c.dataset.i];
$('#mdt').textContent=cur.title.toLowerCase().replace(/\s+/g,'-')+'.psd';
$('#mdb').innerHTML=`<div class="mock" data-cursor="hover" title="Klik untuk memperbesar">${mk(cur)}</div><h3>${cur.title}</h3><p>${cur.desc}</p><dl class="sum"><div><dt>Challenge</dt><dd>${cur.challenge}</dd></div><div><dt>Solution</dt><dd>${cur.solution}</dd></div><div><dt>Durasi</dt><dd>${cur.duration}</dd></div><div><dt>Software</dt><dd>${cur.software}</dd></div><div><dt>Font</dt><dd>${cur.fonts}</dd></div><div><dt>Warna</dt><dd class="sw">${(cur.colors||[]).map(c=>`<span style="background:${c}"></span>${c}`).join('')}</dd></div></dl>`;
$('#md').classList.add('open');document.body.style.overflow='hidden'};
// zoom viewer
let z=1,x=0,y=0,d=null;const S=$('#stage'),V=$('#zv');
const ap=()=>{S.style.transform=`translate(${x}px,${y}px) scale(${z})`;$('#zp').textContent=Math.round(z*100)+'%'},zm=k=>{z=Math.min(8,Math.max(.25,z*k));ap()},rs=()=>{z=1;x=y=0;ap()};
$('#mdb').onclick=e=>{if(e.target.closest('.mock')){S.innerHTML=mk(cur);rs();V.classList.add('open')}};
$('#zi').onclick=()=>zm(1.2);$('#zo').onclick=()=>zm(1/1.2);$('#zr').onclick=rs;$('#zx').onclick=()=>V.classList.remove('open');
V.addEventListener('wheel',e=>{e.preventDefault();zm(e.deltaY<0?1.15:.87)},{passive:false});
S.onpointerdown=e=>{d=[e.clientX-x,e.clientY-y];S.setPointerCapture(e.pointerId)};S.onpointermove=e=>{if(d){x=e.clientX-d[0];y=e.clientY-d[1];ap()}};S.onpointerup=()=>d=null;
addEventListener('keydown',e=>{if(V.classList.contains('open')){if(e.key==='Escape')V.classList.remove('open');else if(e.key==='+'||e.key==='=')zm(1.2);else if(e.key==='-')zm(1/1.2);else if(e.key==='0')rs()}else if(e.key==='Escape')closeMd()});
// animasi scroll & menu
document.documentElement.classList.add('js');
const ro=new IntersectionObserver(es=>es.forEach(x=>{x.target.classList.toggle('show',x.isIntersecting)}),{threshold:0,rootMargin:'0px 0px -12% 0px'});
const rv=()=>$$('.rv:not(.show)').forEach(e=>ro.observe(e));
$$('section h2,section:not(#home) .win,.pf,.ti').forEach(e=>e.classList.add('rv'));rv();
new MutationObserver(()=>{$$('#grid .card:not(.rv)').forEach((c,i)=>{c.classList.add('rv');c.style.transitionDelay=(i%4)*80+'ms'});rv()}).observe($('#grid'),{childList:true});
const so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)$$('nav a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+x.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('section[id]').forEach(s=>so.observe(s));
const sp=document.createElement('i');sp.id='sp';$('#top').append(sp);
let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{sp.style.transform='scaleX('+scrollY/(document.documentElement.scrollHeight-innerHeight)+')';tk=0})},{passive:true});
