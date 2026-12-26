// Layar pembuka: partikel berkumpul jadi ular, ular meliuk jadi huruf N, isinya naik pelan, lalu layarnya bergeser ke atas.
(function(){
const d=document.getElementById('buka'),antre=[];let usai=false,bisu=false;
self.Buka={lalu:f=>usai?f():antre.push(f)};if(!d)return usai=true;
// dibuka lewat Bagikan dari aplikasi bank: langsung ke formulirnya
try{if(self.NabungHP?.adaBagi?.()||self.NabungHP?.adaWidget?.()){d.remove();return usai=true}}catch(e){}
try{localStorage.removeItem('nabungaca-buka');const o=JSON.parse(localStorage.getItem('nabungaca1'))||{},l=o.look;bisu=o.bunyi==='mati';if(o.lang==='en')d.querySelector('.bk-p').dataset.en=1;if(l)document.documentElement.dataset.look=l}catch(e){}
{const p=d.querySelector('.bk-p');p.textContent=p.dataset.en?'Your entries stay on this phone only':'Catatanmu hanya disimpan di HP ini'}
const tenang=matchMedia('(prefers-reduced-motion:reduce)').matches,c=d.querySelector('canvas'),x=c.getContext('2d'),k=document.createElement('canvas'),q=k.getContext('2d'),tempat=d.querySelector('.bk-t');
const jepit=v=>v<0?0:v>1?1:v,hal=v=>(v=jepit(v),v*v*(3-2*v)),sin2=v=>(1-Math.cos(Math.PI*jepit(v)))/2,antara=(t,a,b)=>jepit((t-a)/(b-a)),campur=(a,b,p)=>a+(b-a)*p;
// ---------- jalur: liukan dari bawah, lalu huruf N ----------
const P=[],D=1420;for(let i=0;i<=280;i++){const j=D*(1-i/280),w=hal(j/460);P.push([142+w*(118+215*Math.sin(j/96)),372+j])}
const kub=(a,b,e,f)=>{for(let i=1;i<=50;i++){const t=i/50,u=1-t;P.push([0,1].map(n=>u*u*u*a[n]+3*u*u*t*b[n]+3*u*t*t*e[n]+t*t*t*f[n]))}},lurus=(a,b)=>kub(a,[campur(a[0],b[0],1/3),campur(a[1],b[1],1/3)],[campur(a[0],b[0],2/3),campur(a[1],b[1],2/3)],b);
lurus([142,372],[142,206]);kub([142,206],[142,118],[236,118],[256,202]);lurus([256,202],[264,236]);kub([264,236],[286,322],[378,318],[378,232]);lurus([378,232],[378,150]);
const J=[0];for(let i=1;i<P.length;i++)J.push(J[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const AWAL=J[280],AKHIR=J[J.length-1],PN=AKHIR-AWAL;
const di=s=>{if(s<=0)return P[0];if(s>=AKHIR)return P[P.length-1];let a=0,b=J.length-1;while(b-a>1){const m=a+b>>1;J[m]<=s?a=m:b=m}const p=(s-J[a])/(J[b]-J[a]);return[campur(P[a][0],P[b][0],p),campur(P[a][1],P[b][1],p)]};
const NN=new Path2D('M142 372V206C142 118 236 118 256 202L264 236C286 322 378 318 378 232V150');
// ---------- partikel ----------
let b=20261225;const acak=()=>(b=(b*1103515245+12345)%2147483648)/2147483648;
const RUAS=72,B=[];for(let i=0;i<RUAS+46;i++){const debu=i>=RUAS,a=i*2.39996+acak()*.9,r=.22+.78*Math.sqrt(acak());B.push({debu,u:debu?acak():i/(RUAS-1),a,r,z:debu?1+acak()*1.8:1.6+acak()*acak()*5,f:acak()*6.28,g:.5+acak()*.8,s:acak(),l:(acak()-.5)*2})}
const W1=[111,155,255],W2=[59,91,236],W3=[124,86,238],KRE=[255,248,232],warna=(u,p)=>{const m=u<.5?W1.map((v,i)=>campur(v,W2[i],u*2)):W2.map((v,i)=>campur(v,W3[i],u*2-1));return`rgb(${m.map((v,i)=>campur(v,KRE[i],p)|0)})`};
let L=0,T=0,S=0,cx=0,cy=0,dp=1,kecil=false;
const ukur=()=>{const r=tempat.getBoundingClientRect(),o=d.getBoundingClientRect();dp=Math.min(2.5,devicePixelRatio||1);L=d.clientWidth;T=d.clientHeight;S=r.width;cx=r.left-o.left+S/2;cy=r.top-o.top+S/2;c.style.cssText=kecil?`left:${cx-S/2}px;top:${cy-S/2}px;width:${S}px;height:${S}px`:'';if(kecil){L=T=S;cx=cy=S/2}c.width=L*dp;c.height=T*dp;k.width=k.height=Math.ceil(S*dp)};
function gambar(t){if(!S)return;if(kecil!==t>3){kecil=t>3;ukur()}
 const f=S/512,X=v=>cx+(v-256)*f,Y=v=>cy+(v-256)*f;x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,L,T);
 // kotak biru tumbuh di belakang huruf
 const kt=antara(t,2.25,2.85);if(kt>0){const p=1-Math.pow(1-kt,3),z=S*campur(.74,1,p),g=x.createRadialGradient(cx-S*.22,cy-S*.34,0,cx-S*.22,cy-S*.34,S*1.1);g.addColorStop(0,'#6f9bff');g.addColorStop(.42,'#3b5bec');g.addColorStop(1,'#5a22b8');x.globalAlpha=hal(kt*1.6);x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(cx-z/2,cy-z/2,z,z,z*.293):x.rect(cx-z/2,cy-z/2,z,z);x.fill();x.globalAlpha=1}
 // ular: kepala jalan duluan, badan mengikuti jalur yang sama
 const padat=antara(t,2.85,2.95);if(padat<1){const maju=sin2(antara(t,.55,2.45)),kep=campur(PN,AKHIR,maju),lancip=1-hal(antara(t,1.75,2.4)),kr=antara(t,2.25,2.75);
  for(let i=B.length-1;i>=0;i--){const o=B[i],mu=o.debu?.25+o.s*.8:.2+o.u*.42+o.s*.1,g=antara(t,mu,mu+(o.debu?.9:.85)),p=sin2(g),h=di(kep-o.u*PN),tx=X(h[0]),ty=Y(h[1]);
   const rx=Math.min(L*.46,230)*o.r,ry=Math.min(T*.4,330)*o.r,ax=cx+Math.cos(o.a+t*.1*o.g)*rx+Math.sin(t*1.1*o.g+o.f)*7,ay=cy+Math.sin(o.a+t*.1*o.g)*ry+Math.cos(t*.9*o.g+o.f)*9,bl=Math.sin(Math.PI*p)*46*o.l,dx=tx-ax,dy=ty-ay,n=Math.hypot(dx,dy)||1;
   const px=campur(ax,tx,p)-dy/n*bl,py=campur(ay,ty,p)+dx/n*bl,ma=hal(antara(t,o.s*.2,o.s*.2+.35));if(!ma)continue;
   let r=o.z;if(!o.debu){const tebal=39*f*(1-lancip*(.12+.62*Math.pow(o.u,1.8)));r=campur(o.z,tebal,hal(antara(t,mu+.6,mu+1.05)))}
   const al=o.debu?ma*(1-hal(antara(g,.8,1)))*.75:ma*campur(.55+.45*o.s,1,p);if(al<=0)continue;x.globalAlpha=al;x.fillStyle=warna(o.u,o.debu?0:hal(kr*1.5-o.u*.5));x.beginPath();x.arc(px,py,Math.max(.1,r),0,6.2832);x.fill()}
  x.globalAlpha=1}
 // huruf utuh dengan isi yang naik pelan
 if(t>2.85){const e=S*dp/512;q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,k.width,k.height);q.setTransform(e,0,0,e,0,0);let g=q.createLinearGradient(0,110,0,260);g.addColorStop(0,'#fffdf6');g.addColorStop(1,'#fdeecb');q.strokeStyle=g;q.lineWidth=78;q.lineCap='round';q.stroke(NN);
  const ik=antara(t,2.95,4.55),nk=ik*.55+sin2(ik)*.45,tg=campur(424,236,nk),am=campur(5,13,nk),fa=t*1.7;if(nk>0){g=q.createLinearGradient(0,200,0,410);g.addColorStop(0,'#ffd24d');g.addColorStop(1,'#f39a0c');q.globalCompositeOperation='source-atop';q.fillStyle=g;q.beginPath();q.moveTo(60,520);for(let v=60;v<=460;v+=10)q.lineTo(v,tg+Math.sin(v/57.3-fa)*am+(v-256)*.035*Math.sin(t*1.5));q.lineTo(460,520);q.fill()}
  x.globalAlpha=hal(padat);x.drawImage(k,cx-S/2,cy-S/2,S,S);x.globalAlpha=1}
}
// ---------- bunyi: ikut jam animasi; kalau browser belum mengizinkan, diam saja ----------
let ac=null,bu=null,sisa=[];if(!bisu&&!tenang&&self.Bunyi)try{const S=navigator.audioSession;if(S)S.type='ambient';ac=new(self.AudioContext||self.webkitAudioContext)();ac.resume?.().catch(()=>{});bu=Bunyi(ac);sisa=bu.tahap.slice()}catch(e){ac=null}
const bunyikan=t=>{while(sisa.length&&t>=sisa[0][0]){if(ac.state!=='running'){if(t-sisa[0][0]<.4)return;sisa.shift();continue}sisa.shift()[1](ac.currentTime+.01)}};
const tutupBunyi=()=>{if(ac){const a=ac;ac=null;setTimeout(()=>a.close().catch(()=>{}),3000)}};
const lewati=()=>{if(usai)return;pergi(true);if(!ac)return tutupBunyi();sisa=[];const a=ac,n=bu,f=()=>a.resume().then(()=>n.lewati()).catch(()=>{});if(a.state==='running')n.lewati();else for(const e of['pointerup','touchend'])addEventListener(e,()=>{if(bu){f();bu=null}},{once:true});tutupBunyi()};
const kini=new Date().toDateString();let pendek=false;try{pendek=localStorage.getItem('nabungaca-pembuka')===kini;localStorage.setItem('nabungaca-pembuka',kini)}catch(e){}
const TAMAT=pendek?5:5.7;let t=pendek?4:0,lalu=0,raf=0,kata=false;
const pergi=cepat=>{const lama=cepat===true?620:1450;if(usai)return;usai=true;tampak();d.style.pointerEvents='none';const h=()=>{cancelAnimationFrame(raf);d.remove()};if(tenang)h();else{d.animate([{transform:'none'},{transform:'translateY(calc(-100% - 150px))'}],{duration:lama,easing:'cubic-bezier(.45,0,.35,1)',fill:'forwards'}).onfinish=h;setTimeout(h,lama+400)}setTimeout(()=>antre.splice(0).forEach(f=>f()),tenang?0:lama+(cepat===true?0:350))};
// halaman di belakang baru digambar menjelang selesai, supaya animasinya ringan di HP lama
const R=document.documentElement,tampak=()=>R.classList.remove('bk');if(!tenang)R.classList.add('bk');
const tulis=()=>{if(!kata){kata=true;d.classList.add('kata')}};
const jalan=w=>{t+=Math.min(.05,lalu?(w-lalu)/1000:0);lalu=w;gambar(t);if(ac)bunyikan(t);if(t>3.15)tulis();if(t>5.35)tampak();if(t>TAMAT&&!usai){pergi(pendek);tutupBunyi()}raf=requestAnimationFrame(jalan)};
if(pendek){sisa=sisa.filter(x=>x[0]>=t);d.classList.add('kata','diam');kata=true}ukur();addEventListener('resize',ukur);d.addEventListener('pointerdown',lewati);
self.Buka.ke=s=>{cancelAnimationFrame(raf);t=s;ukur();gambar(s)};
if(tenang){d.classList.add('kata','diam');gambar(9);setTimeout(()=>pergi(),500)}else{raf=requestAnimationFrame(jalan);setTimeout(()=>{pergi();tutupBunyi()},9600)}
})();
