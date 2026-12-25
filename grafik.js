// Gambar grafik. Semua teks sudah berupa tulisan jadi dari app.js, di sini hanya bentuknya.
(function(){
const f=n=>n.toFixed(1),es=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// garis halus yang tidak pernah melewati nilai aslinya
function halus(p){const n=p.length,d=[],m=[];if(n<3)return p.map((q,i)=>`${i?'L':'M'}${f(q[0])} ${f(q[1])}`).join('');
 for(let i=0;i<n-1;i++)d[i]=(p[i+1][1]-p[i][1])/(p[i+1][0]-p[i][0]);m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
 let s=`M${f(p[0][0])} ${f(p[0][1])}`;for(let i=0;i<n-1;i++){const h=(p[i+1][0]-p[i][0])/3;s+=`C${f(p[i][0]+h)} ${f(p[i][1]+m[i]*h)} ${f(p[i+1][0]-h)} ${f(p[i+1][1]-m[i+1]*h)} ${f(p[i+1][0])} ${f(p[i+1][1])}`}return s}
const langkah=r=>{const k=10**Math.floor(Math.log10(r||1)),x=r/k;return(x<=1?1:x<=2?2:x<=2.5?2.5:x<=5?5:10)*k};
// v nilai, t tanggal, n tulisan nilai, e tulisan kejadian, j jenis kejadian, sb tulisan sumbu
function area(o){const W=340,H=196,L=42,R=332,A=16,B=168,v=o.v,lo=Math.min(0,...v),hi=Math.max(1,...v),st=langkah((hi-lo)/3),z=Math.floor(lo/st)*st,a=Math.ceil(hi/st)*st,X=i=>L+i/(v.length-1)*(R-L),Y=n=>B-(n-z)/(a-z)*(B-A),p=v.map((n,i)=>[X(i),Y(n)]),g=halus(p),u=p[p.length-1],ty=[];for(let n=z;n<=a+st/2;n+=st)ty.push(n);
 const tt=[0,Math.round((v.length-1)/2),v.length-1];
 return`<div class="gx" tabindex="0" role="img" aria-label="${es(o.label)}" data-g="${es(JSON.stringify(p.map((q,i)=>[+f(q[0]),+f(q[1]),o.t[i],o.n[i],o.e[i]||''])))}"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="gx-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".26"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></linearGradient></defs>
 ${ty.map(n=>`<path class="kis${n===0&&z<0?' nol':''}" d="M${L} ${f(Y(n))}H${R}"/><text x="${L-7}" y="${f(Y(n)+3.6)}" text-anchor="end">${es(o.sb(n))}</text>`).join('')}
 ${tt.map((i,k)=>`<text x="${f(X(i))}" y="${H-8}" text-anchor="${['start','middle','end'][k]}">${es(o.t[i])}</text>`).join('')}
 <path class="isi-a" d="${g}L${R} ${f(Y(Math.max(z,0)))}L${L} ${f(Y(Math.max(z,0)))}Z" fill="url(#gx-a)"/><path class="hal" d="${g}"/><path class="gar" pathLength="1" d="${g}"/>
 ${p.map((q,i)=>o.j[i]?`<circle class="tnd ${o.j[i]}" cx="${f(q[0])}" cy="${f(q[1])}" r="4"/>`:'').join('')}
 <path class="tunj" d="M0 ${A-6}V${B}" transform="translate(${f(u[0])} 0)"/><circle class="aura" cx="${f(u[0])}" cy="${f(u[1])}" r="10"/><circle class="ujung" cx="${f(u[0])}" cy="${f(u[1])}" r="5"/></svg><div class="gel" hidden></div></div>`}
// donat: tiap potongan diberi ikon kategorinya
function donat(o){const T=o.d.reduce((a,x)=>a+x.v,0)||1,r=76,w=28,C=100,cel=o.d.length>1?1.7:0;let s=-90;const P=(q,g)=>[f(C+q*Math.cos(g*Math.PI/180)),f(C+q*Math.sin(g*Math.PI/180))].join(' ');
 const ps=o.d.map((x,i)=>{const l=x.v/T*360,a=s+cel/2,b=Math.max(a+.8,s+l-cel/2),m=s+l/2;s+=l;const jl=o.d.length===1?`M${P(r,-90)}A${r} ${r} 0 1 1 ${P(r,90)}A${r} ${r} 0 1 1 ${P(r,-90)}`:`M${P(r,a)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${P(r,b)}`;const[ix,iy]=P(r,m).split(' ');
 return`<g class="iris" data-a="iris" data-v="${i}" tabindex="0" role="button" aria-label="${es(x.n)}, ${es(x.t)}, ${es(x.p)}" style="--k:${x.k}"><path d="${jl}" stroke-width="${w}"/>${l>=24&&x.ic?`<path class="ik" d="${x.ic}" transform="translate(${ix-8.4} ${iy-8.4}) scale(.7)"/>`:''}</g>`}).join('');
 return`<div class="donat"><svg viewBox="0 0 200 200"><defs><mask id="dn-m"><circle cx="100" cy="100" r="${r}" fill="none" stroke="#fff" stroke-width="48" pathLength="1" class="sapu" transform="rotate(-90 100 100)"/></mask></defs><circle class="alur" cx="100" cy="100" r="54"/><g mask="url(#dn-m)">${ps}</g></svg><div class="tgh" aria-live="polite"><small>${es(o.j)}</small><b>${es(o.t)}</b><span></span></div></div>`}
const cincin=p=>{const q=Math.max(0,Math.min(100,p));return`<span class="cincin"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25"/>${q?`<circle class="n" cx="30" cy="30" r="25" pathLength="100" stroke-dasharray="${q} 100" transform="rotate(-90 30 30)"/>`:''}</svg><b>${p}%</b></span>`};
// sentuh atau geser di grafik untuk melihat nilai per hari
let tahan=null;const pilih=(g,cx)=>{const r=g.getBoundingClientRect(),d=g._d??=JSON.parse(g.dataset.g),x=(cx-r.left)/r.width*340;tunjuk(g,d.reduce((a,q,i)=>Math.abs(q[0]-x)<Math.abs(d[a][0]-x)?i:a,0))};
function tunjuk(g,i){const d=g._d??=JSON.parse(g.dataset.g),q=d[g._i=Math.max(0,Math.min(d.length-1,i))],r=g.clientWidth/340,s=c=>g.querySelector(c),e=s('.gel');s('.tunj').setAttribute('transform',`translate(${q[0]} 0)`);g.classList.add('aktif');for(const c of['.ujung','.aura']){s(c).setAttribute('cx',q[0]);s(c).setAttribute('cy',q[1])}
 e.innerHTML=`<small>${es(q[2])}</small><b>${es(q[3])}</b>${q[4]?`<small>${es(q[4])}</small>`:''}`;e.hidden=false;const w=e.offsetWidth,h=e.offsetHeight,x=q[0]*r,y=q[1]*r;e.style.left=Math.max(0,Math.min(g.clientWidth-w,x-w/2))+'px';e.style.top=(y-h-16<-46?y+16:y-h-16)+'px'}
const lepas=g=>{const d=g._d,q=d?.[d.length-1];if(!q)return;tunjuk(g,d.length-1);g.classList.remove('aktif');g.querySelector('.gel').hidden=true};
addEventListener('pointerdown',e=>{const g=e.target.closest?.('.gx');document.querySelectorAll('.gx.aktif').forEach(x=>{if(x!==g)lepas(x)});if(g){tahan=g;pilih(g,e.clientX)}});
addEventListener('pointermove',e=>{const g=tahan||(e.pointerType==='mouse'&&e.target.closest?.('.gx'));if(g)pilih(g,e.clientX)});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{tahan=null});
addEventListener('keydown',e=>{const g=e.target.closest?.('.gx'),m={ArrowLeft:-1,ArrowRight:1}[e.key];if(g&&m){e.preventDefault();g._d??=JSON.parse(g.dataset.g);tunjuk(g,(g._i??g._d.length-1)+m)}const k=e.target.closest?.('.iris');if(k&&(e.key==='Enter'||e.key===' ')){e.preventDefault();k.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
self.Grafik={area,donat,cincin};
})();
