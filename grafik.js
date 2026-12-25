// Gambar grafik. Semua teks sudah berupa tulisan jadi dari app.js, di sini hanya bentuknya.
(function(){
const tenang=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const f=n=>n.toFixed(1),es=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// garis halus yang tidak pernah melewati nilai aslinya
function halus(p){const n=p.length,d=[],m=[];if(n<3)return p.map((q,i)=>`${i?'L':'M'}${f(q[0])} ${f(q[1])}`).join('');
 for(let i=0;i<n-1;i++)d[i]=(p[i+1][1]-p[i][1])/(p[i+1][0]-p[i][0]);m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
 let s=`M${f(p[0][0])} ${f(p[0][1])}`;for(let i=0;i<n-1;i++){const h=(p[i+1][0]-p[i][0])/3;s+=`C${f(p[i][0]+h)} ${f(p[i][1]+m[i]*h)} ${f(p[i+1][0]-h)} ${f(p[i+1][1]-m[i+1]*h)} ${f(p[i+1][0])} ${f(p[i+1][1])}`}return s}
// bentuk garis dilunakkan sedikit, angka yang ditampilkan tetap nilai aslinya
const lembut=y=>{const n=y.length,w=[1,.62,.15];return y.map((q,i)=>{if(i===0||i===n-1)return q;let a=0,b=0;for(let k=-2;k<=2;k++){const j=i+k;if(j<0||j>=n)continue;a+=y[j]*w[Math.abs(k)];b+=w[Math.abs(k)]}return a/b})};
const langkah=r=>{const k=10**Math.floor(Math.log10(r||1)),x=r/k;return(x<=1?1:x<=2?2:x<=2.5?2.5:x<=5?5:10)*k};
// v nilai, t tanggal, n tulisan nilai, e tulisan kejadian, j jenis kejadian, sb tulisan sumbu
function area(o){const W=340,H=196,L=42,R=332,A=16,B=168,v=o.v,lo=Math.min(0,...v),hi=Math.max(1,...v),st=langkah((hi-lo)/3),z=Math.floor(lo/st)*st,a=Math.ceil(hi/st)*st,X=i=>L+i/(v.length-1)*(R-L),Y=n=>B-(n-z)/(a-z)*(B-A),p=lembut(v.map(Y)).map((y,i)=>[X(i),y]),g=halus(p),u=p[p.length-1],ty=[];for(let n=z;n<=a+st/2;n+=st)ty.push(n);
 const tt=[0,Math.round((v.length-1)/2),v.length-1];
 return`<div class="gx" tabindex="0" role="img" aria-label="${es(o.label)}" data-b="${f(Y(Math.max(z,0)))}" data-g="${es(JSON.stringify(p.map((q,i)=>[+f(q[0]),+f(q[1]),o.t[i],o.n[i],o.e[i]||''])))}"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="gx-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".26"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></linearGradient></defs>
 ${ty.map(n=>`<path class="kis${n===0&&z<0?' nol':''}" d="M${L} ${f(Y(n))}H${R}"/><text x="${L-7}" y="${f(Y(n)+3.6)}" text-anchor="end">${es(o.sb(n))}</text>`).join('')}
 ${tt.map((i,k)=>`<text x="${f(X(i))}" y="${H-8}" text-anchor="${['start','middle','end'][k]}">${es(o.t[i])}</text>`).join('')}
 <path class="isi-a" d="${g}L${R} ${f(Y(Math.max(z,0)))}L${L} ${f(Y(Math.max(z,0)))}Z" fill="url(#gx-a)"/><path class="hal" d="${g}"/><path class="gar" pathLength="1" d="${g}"/>
 ${p.map((q,i)=>o.j[i]?`<circle data-i="${i}" class="tnd ${o.j[i]}" cx="${f(q[0])}" cy="${f(q[1])}" r="4"/>`:'').join('')}
 <path class="tunj" d="M0 ${A-6}V${B}" transform="translate(${f(u[0])} 0)"/><circle class="aura" cx="${f(u[0])}" cy="${f(u[1])}" r="10"/><circle class="ujung" cx="${f(u[0])}" cy="${f(u[1])}" r="5"/></svg><div class="gel" hidden></div></div>`}
// donat: tiap potongan diberi ikon kategorinya
function donat(o){const T=o.d.reduce((a,x)=>a+x.v,0)||1,r=75,w=30,C=100,cel=o.d.length>1?3.2:0;let s=-90;const P=(q,g)=>[f(C+q*Math.cos(g*Math.PI/180)),f(C+q*Math.sin(g*Math.PI/180))].join(' ');
 const R=r+w/2,Q=r-w/2,rad=Math.PI/180,sek=(a,b)=>{const h=(b-a)/2*rad;let c=8;while(c>1&&(Math.asin(c/(R-c))>h*.96||Math.asin(c/(Q+c))>h*.96))c-=.5;const ao=Math.asin(c/(R-c))/rad,ai=Math.asin(c/(Q+c))/rad,co=(R-c)*Math.cos(ao*rad),ci=(Q+c)*Math.cos(ai*rad),B=b-a>180?1:0,k=`A${c} ${c} 0 0 1 `;return`M${P(R,a+ao)}A${R} ${R} 0 ${b-a-2*ao>180?1:0} 1 ${P(R,b-ao)}${k}${P(co,b)}L${P(ci,b)}${k}${P(Q,b-ai)}A${Q} ${Q} 0 ${b-a-2*ai>180?1:0} 0 ${P(Q,a+ai)}${k}${P(ci,a)}L${P(co,a)}${k}${P(R,a+ao)}Z`};
 const ps=o.d.map((x,i)=>{const l=x.v/T*360,a=s+cel/2,b=Math.max(a+2.2,s+l-cel/2),m=s+l/2;s+=l;const jl=o.d.length===1?`M${P(R,-90)}A${R} ${R} 0 1 1 ${P(R,90)}A${R} ${R} 0 1 1 ${P(R,-90)}ZM${P(Q,-90)}A${Q} ${Q} 0 1 0 ${P(Q,90)}A${Q} ${Q} 0 1 0 ${P(Q,-90)}Z`:sek(a,b);const[ix,iy]=P(r,m).split(' ');
 return`<g class="iris" data-a="iris" data-v="${i}" tabindex="0" role="button" aria-label="${es(x.n)}, ${es(x.t)}, ${es(x.p)}" style="--k:${x.k};--d:${i*60}ms"><path d="${jl}"/>${l>=24&&x.ic?`<path class="ik" d="${x.ic}" transform="translate(${ix-8.4} ${iy-8.4}) scale(.7)"/>`:''}</g>`}).join('');
 return`<div class="donat"><svg viewBox="0 0 200 200"><circle class="alur" cx="100" cy="100" r="54"/><g>${ps}</g></svg><div class="tgh" aria-live="polite"><small>${es(o.j)}</small><b>${es(o.t)}</b><span></span></div></div>`}
// bola cair: isi menunjukkan sisa budget, airnya berayun saat disentuh
const ombak=(y,a,f1,m=0,W=300)=>{let d='';for(let x=0;x<=W;x+=12){const q=y+m*(x-W/2)+a*Math.sin(x/W*6.6+f1)+a*.45*Math.sin(x/W*11-f1*1.4);d+=`${x?'L':'M'}${x} ${f(q)}`}return d+`L${W} ${W+60}L0 ${W+60}Z`};
let isi=null;const tinggi=p=>p<=0?292:270-Math.min(1,p)*236;
const orb=o=>{const u=o.b.length<=9?47:o.b.length<=11?41:o.b.length<=13?35:29,y=tinggi(o.p),dy=y>90&&y<150?y+14-104:y>=150&&y<210?y-14-196:0,t=c=>`<g class="${c}" transform="translate(0 ${f(dy)})"><text x="150" y="118">${es(o.a)}</text><text class="b" x="150" y="${150+u*.36}" style="font-size:${u}px">${es(o.b)}</text><text x="150" y="${174+u*.42}">${es(o.c)}</text></g>`,y0=isi?isi.y:292;
 return`<svg class="orb${o.lw?' lw':''}" data-y="${f(y)}" viewBox="0 0 300 300" aria-hidden="true"><defs><linearGradient id="ob-g" x1=".1" y1="0" x2=".7" y2="1"><stop offset="0"/><stop offset=".5"/><stop offset="1"/></linearGradient><clipPath id="ob-l"><circle cx="150" cy="150" r="137"/></clipPath><clipPath id="ob-w"><path d="${ombak(y0,4,0)}"/></clipPath></defs><circle class="kc" cx="150" cy="150" r="146"/><g clip-path="url(#ob-l)"><path class="o2" d="${ombak(y0-6,6,2)}"/><path class="o1" d="${ombak(y0,4,0)}"/></g><ellipse class="kl" cx="108" cy="58" rx="50" ry="21" transform="rotate(-28 108 58)"/>${t('gt')}<g clip-path="url(#ob-l)"><g clip-path="url(#ob-w)">${t('tr')}</g></g><circle class="rim" cx="150" cy="150" r="143"/></svg>`};
function cair(kick=0,arah=0){const e=document.querySelector('.orb');if(!e)return;const y=+e.dataset.y;if(!isi)isi={y:tenang()?y:292,v:0,a:3,m:0,mv:0,f:0};isi.t=y;isi.a=Math.min(17,isi.a+kick);isi.mv+=arah;isi.s=performance.now();if(tenang()){isi.y=y;isi.a=3;isi.m=0;return lukis(e)}if(isi.on)return;isi.on=true;let w0=performance.now();
 const g=w=>{const e=document.querySelector('.orb');if(!e){isi.on=false;return}const dt=Math.min(.032,(w-w0)/1000);w0=w;isi.v+=(-34*(isi.y-isi.t)-6.2*isi.v)*dt;isi.y+=isi.v*dt;isi.mv+=(-46*isi.m-2.4*isi.mv)*dt;isi.m+=isi.mv*dt;isi.a+=(3.2-isi.a)*dt*.9;isi.f+=dt*(1.5+isi.a*.12);lukis(e);if(w-isi.s<6500||Math.abs(isi.v)>.6||Math.abs(isi.mv)>.01)requestAnimationFrame(g);else isi.on=false};requestAnimationFrame(g)}
const lukis=e=>{const d=ombak(isi.y,isi.a,isi.f,isi.m);e.querySelector('.o1').setAttribute('d',d);e.querySelector('#ob-w path').setAttribute('d',d);e.querySelector('.o2').setAttribute('d',ombak(isi.y-5,isi.a*1.3,-isi.f*.8+2,-isi.m*.7))};
addEventListener('pointerdown',e=>{const o=e.target.closest?.('.orbt');if(o){const r=o.getBoundingClientRect();cair(9,(e.clientX-r.left-r.width/2)/r.width*3.4)}});
const mini=(p,lw)=>`<svg class="orbm${lw?' lw':''}" viewBox="0 0 300 300" aria-hidden="true"><defs><clipPath id="om-c"><circle cx="150" cy="150" r="136"/></clipPath></defs><circle class="kc" cx="150" cy="150" r="148"/><g clip-path="url(#om-c)"><path class="o1" d="${ombak(0,8,1.2)}" style="transform:translateY(${lw?238:f(tinggi(p))}px)"/></g></svg>`;
const cincin=p=>{const q=Math.max(0,Math.min(100,p));return`<span class="cincin"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25"/>${q?`<circle class="n" cx="30" cy="30" r="25" pathLength="100" stroke-dasharray="${q} 100" transform="rotate(-90 30 30)"/>`:''}</svg><b>${p}%</b></span>`};
// ---------- garis yang bergerak seperti gel ----------
const pegas=(t,z,w)=>{if(t<=0)return 0;const d=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(d*t)+z*w/d*Math.sin(d*t))};
const siap=g=>{if(g._d)return g;g._d=JSON.parse(g.dataset.g);g._b=+g.dataset.b;g._q=c=>g.querySelector(c);g._t=[...g.querySelectorAll('.tnd')];g._c=null;g._r=[];return g};
const taruh=(g,ys)=>{const d=g._d,p=d.map((q,i)=>[q[0],ys[i]]),h=halus(p);g._q('.gar').setAttribute('d',h);g._q('.hal').setAttribute('d',h);g._q('.isi-a').setAttribute('d',`${h}L${d[d.length-1][0]} ${g._b}L${d[0][0]} ${g._b}Z`);g._t.forEach(c=>c.setAttribute('cy',f(ys[+c.dataset.i])));g._ys=ys};
const diY=(g,x)=>{const d=g._d,y=g._ys||d.map(q=>q[1]);let i=0;while(i<d.length-2&&d[i+1][0]<x)i++;const k=Math.max(0,Math.min(1,(x-d[i][0])/(d[i+1][0]-d[i][0])));return y[i]+(y[i+1]-y[i])*k};
function putar(g){if(g._on)return;g._on=true;let w0=performance.now();const f1=w=>{if(!g.isConnected){g._on=false;return}const dt=Math.min(.032,(w-w0)/1000);w0=w;let hidup=false;const d=g._d;
  // riak dari sentuhan dan gelombang saat dibuka
  g._r=g._r.filter(r=>w-r.t<1500);let ys=d.map(q=>q[1]);if(g._buka){const t=(w-g._buka)/1000;if(t<2.1){hidup=true;ys=ys.map((y,i)=>g._b+(y-g._b)*pegas(t-i*.018,.36,9))}else g._buka=0}
  if(g._r.length){hidup=true;ys=ys.map((y,i)=>y+g._r.reduce((a,r)=>{const t=(w-r.t)/1000,k=Math.abs(i-r.i);return a+r.a*Math.exp(-((k/3.2)**2))*Math.exp(-4.2*t)*Math.sin(15*t)},0))}
  taruh(g,ys);
  // titik mengejar jari dengan pegas
  const c=g._c;if(c){for(let i=0;i<2;i++){c.v+=(-230*(c.x-c.t)-19*c.v)*dt/2;c.x+=c.v*dt/2}if(Math.abs(c.x-c.t)>.05||Math.abs(c.v)>.5)hidup=true;else c.x=c.t;letak(g,c.x,c.v)}else{const q=d[d.length-1];letak(g,q[0],0)}
  if(hidup||tahan===g)requestAnimationFrame(f1);else g._on=false};requestAnimationFrame(f1)}
const letak=(g,x,v)=>{const y=diY(g,x),r=g.clientWidth/340,q=Math.min(.3,Math.abs(v)*.0009);g._q('.tunj').setAttribute('transform',`translate(${f(x)} 0)`);for(const c of['.ujung','.aura']){const e=g._q(c);e.setAttribute('cx',0);e.setAttribute('cy',0);e.setAttribute('transform',`translate(${f(x)} ${f(y)}) scale(${(1+q).toFixed(3)} ${(1-q*.7).toFixed(3)})`)}
 const e=g._q('.gel');if(e.hidden)return;const w=e.offsetWidth,h=e.offsetHeight,a=y*r-h-18;e.style.transform=`translate(${Math.max(0,Math.min(g.clientWidth-w,x*r-w/2)).toFixed(1)}px,${(a<-46?y*r+18:a).toFixed(1)}px) skewX(${Math.max(-12,Math.min(12,-v*.03)).toFixed(1)}deg)`};
// sentuh atau geser di grafik untuk melihat nilai per hari
let tahan=null;const pilih=(g,cx)=>{const r=g.getBoundingClientRect(),d=siap(g)._d,x=(cx-r.left)/r.width*340;tunjuk(g,d.reduce((a,q,i)=>Math.abs(q[0]-x)<Math.abs(d[a][0]-x)?i:a,0))};
function tunjuk(g,i){const d=siap(g)._d,q=d[i=Math.max(0,Math.min(d.length-1,i))],e=g._q('.gel'),ubah=g._i!==i;g._i=i;g.classList.add('aktif');if(!ubah&&!e.hidden)return;e.innerHTML=`<small>${es(q[2])}</small><b>${es(q[3])}</b>${q[4]?`<small>${es(q[4])}</small>`:''}`;const awal=e.hidden;e.hidden=false;g._c??={x:d[d.length-1][0],v:0};g._c.t=q[0];if(awal&&!g._buka)g._c.x=q[0];if(tenang()){g._c.x=q[0];g._c.v=0;letak(g,q[0],0);return}if(awal||g._r.length<3)g._r.push({i,a:awal?-9:-2.5,t:performance.now()});putar(g)}
const lepas=g=>{const d=siap(g)._d;g.classList.remove('aktif');g._q('.gel').hidden=true;g._i=-1;g._c??={x:0,v:0};g._c.t=d[d.length-1][0];tenang()?letak(g,g._c.x=g._c.t,0):putar(g)};
const hidupkan=()=>{if(tenang())return;document.querySelectorAll('.gx').forEach(g=>{siap(g);g._buka=performance.now()+120;taruh(g,g._d.map(()=>g._b));putar(g)})};
addEventListener('pointerdown',e=>{const g=e.target.closest?.('.gx');document.querySelectorAll('.gx.aktif').forEach(x=>{if(x!==g)lepas(x)});if(g){tahan=g;pilih(g,e.clientX)}});
addEventListener('pointermove',e=>{const g=tahan||(e.pointerType==='mouse'&&e.target.closest?.('.gx'));if(g)pilih(g,e.clientX)});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{tahan=null});
addEventListener('keydown',e=>{const g=e.target.closest?.('.gx'),m={ArrowLeft:-1,ArrowRight:1}[e.key];if(g&&m){e.preventDefault();siap(g);tunjuk(g,(g._i>=0?g._i:g._d.length-1)+m)}const k=e.target.closest?.('.iris');if(k&&(e.key==='Enter'||e.key===' ')){e.preventDefault();k.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
self.Grafik={orb,mini,cair,area,donat,cincin,hidupkan};
})();
