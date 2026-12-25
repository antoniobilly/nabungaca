// Gerakan antarmuka. Semua fungsi di sini hanya tampilan, tidak menyentuh data.
(function(){
const $=(s,r=document)=>r.querySelector(s),tenang=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,KURVA0='cubic-bezier(.32,.72,0,1)',bisa=self.CSS?.supports?.('transition-timing-function','linear(0,1)');
const pegas=(z,n)=>{if(!bisa)return'';const w=2*Math.PI*n,d=w*Math.sqrt(1-z*z),o=[];for(let i=0;i<=48;i++){const t=i/48;o.push(i===48?1:+(1-Math.exp(-z*w*t)*(Math.cos(d*t)+z*w/d*Math.sin(d*t))).toFixed(4))}return`linear(${o.join(',')})`};
// gel: memantul beberapa kali. lembut: hampir tidak memantul
const GEL=pegas(.3,3.1)||'cubic-bezier(.3,1.6,.5,1)',KURVA=pegas(.62,1.75)||KURVA0;if(bisa){const e=document.documentElement.style;e.setProperty('--gel',GEL);e.setProperty('--lembut',KURVA)}
function gel(e,k=1){if(!e||tenang())return;const s=(a,b)=>({transform:`scale(${1+a*k},${1+b*k})`});e.animate([s(0,0),{...s(.07,-.09),offset:.16},{...s(-.045,.06),offset:.36},{...s(.025,-.03),offset:.56},{...s(-.012,.014),offset:.76},s(0,0)],{duration:680,easing:'ease-in-out'})}
const posisi=new Map;let kAkhir='';
// ---------- panel bawah ----------
function buka(d,k){if(!d.open){posisi.clear();kAkhir=k}else if(k!==kAkhir){kAkhir=k;const i=$('.in',d);if(i&&!tenang())i.animate([{opacity:0,transform:'translateX(18px)'},{opacity:1,transform:'none'}],{duration:260,easing:KURVA})}}
function tutup(d){if(!d.open||tenang())return;const r=d.getBoundingClientRect(),h=d.cloneNode(true),t=document.createElement('div');
 h.removeAttribute('id');h.removeAttribute('autofocus');h.querySelectorAll('[name]').forEach(e=>e.removeAttribute('name'));const a=d.querySelectorAll('input:not([type=file]),select,textarea');h.querySelectorAll('input:not([type=file]),select,textarea').forEach((e,i)=>{if(a[i])e.value=a[i].value});
 h.className='hantu';h.inert=true;h.setAttribute('aria-hidden','true');h.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;t.className='tirai';document.body.append(t,h);h.scrollTop=d.scrollTop;d.style.transform='';
 h.animate([{transform:'none'},{transform:`translateY(${innerHeight-r.top+20}px)`}],{duration:300,easing:'cubic-bezier(.4,0,.7,.3)',fill:'forwards'});t.animate([{opacity:1},{opacity:0}],{duration:280,fill:'forwards'});setTimeout(()=>{h.remove();t.remove()},310)}
// tarik ke bawah untuk menutup
const s=$('#sheet');let g=null;
s.addEventListener('touchstart',e=>{const t=e.target;g=null;if(e.touches.length>1||s.scrollTop>0||t.closest('input,select,textarea,.spek,.pick.baris,.chips'))return;g={x:e.touches[0].clientX,y:e.touches[0].clientY,w:e.timeStamp,d:0,on:false}},{passive:true});
s.addEventListener('touchmove',e=>{if(!g)return;const x=e.touches[0].clientX-g.x,y=e.touches[0].clientY-g.y;if(!g.on){if(Math.abs(x)<8&&Math.abs(y)<8)return;if(y<=0||Math.abs(x)>y||s.scrollTop>0){g=null;return}g.on=true;g.y+=8}e.preventDefault();g.d=Math.max(0,y);s.style.transform=`translateY(${g.d}px)`},{passive:false});
const lepas=e=>{if(!g?.on){g=null;return}const cepat=g.d/Math.max(1,e.timeStamp-g.w),d=g.d;g=null;if(e.type==='touchend'&&(d>120||(d>40&&cepat>.5))){const x=$('[aria-label=Tutup],[aria-label=Close]',s);if(x){x.click();s.style.transform='';return}}s.style.transform='';if(!tenang())s.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:320,easing:KURVA})};
s.addEventListener('touchend',lepas);s.addEventListener('touchcancel',lepas);
// ---------- pindah halaman ----------
const URUT=['lalu','home','nanti'],ke=t=>{const i=URUT.indexOf(t);return i<0?t==='aset'?9:10:i};let dulu='',usai=0;const kini=()=>$('.waktu [aria-selected=true]')?.dataset.v||'home';
// judul waktu digeser supaya yang aktif selalu di tengah
let geserW=null;function judul(){const w=$('.waktu');if(!w)return;const b=[...w.children],a=b.find(x=>x.getAttribute('aria-selected')==='true');if(!a)return;const x=w.clientWidth/2-(a.offsetLeft+a.offsetWidth/2),l=geserW;geserW=x;b.forEach(e=>{e.style.transform=`translateX(${x}px)`;if(l!==null&&l!==x&&!tenang())e.animate([{transform:`translateX(${l}px)`},{transform:`translateX(${x}px)`}],{duration:620,easing:KURVA})})}
addEventListener('resize',judul);document.fonts?.ready.then(judul);
const muncul=()=>{const a=$('#app');a.classList.add('baru');clearTimeout(usai);usai=setTimeout(()=>a.classList.remove('baru'),1700);self.Grafik?.hidupkan()};
function halaman(t){const m=$('#app main'),l=dulu||'home';dulu=t;posisi.clear();judul();if(t==='home')self.Grafik?.cair(l&&l!==t?8:5,l==='lalu'?1.1:l==='nanti'?-1.1:.5);if(!m||tenang())return;const a=$('#app');a.classList.add('baru');clearTimeout(usai);usai=setTimeout(()=>a.classList.remove('baru'),1700);self.Grafik?.hidupkan();setTimeout(()=>koin($('#app .mrk')),180);if(!l||l===t)return;
 const dalam=ke(t)>=9||ke(l)>=9,x=(ke(t)>=ke(l)?1:-1)*(dalam?56:110);m.animate([{opacity:0,transform:`translateX(${x}px)`},{opacity:1,transform:'none'}],{duration:dalam?620:560,easing:KURVA});$('#app h1')?.animate([{opacity:0},{opacity:1}],{duration:220})}
// geser dari tepi kiri untuk kembali, hanya saat dibuka dari ikon supaya tidak bentrok dengan Safari
let k=null;const ikon=()=>navigator.standalone||matchMedia('(display-mode:standalone)').matches;
addEventListener('touchstart',e=>{k=null;if(e.touches[0].clientX<26&&ikon()&&!s.open&&$('.kb'))k={x:e.touches[0].clientX,y:e.touches[0].clientY,d:0,on:false}},{passive:true});
addEventListener('touchmove',e=>{if(!k)return;const x=e.touches[0].clientX-k.x,y=e.touches[0].clientY-k.y;if(!k.on){if(Math.abs(x)<8&&Math.abs(y)<8)return;if(x<=0||Math.abs(y)>x){k=null;return}k.on=true}if(e.cancelable)e.preventDefault();k.d=Math.max(0,x);const m=$('#app main');if(m){m.style.transform=`translateX(${k.d}px)`;m.style.opacity=1-k.d/innerWidth*.6}},{passive:false});
const usaiGeser=e=>{if(!k?.on){k=null;return}const d=k.d,m=$('#app main');k=null;if(e.type==='touchend'&&d>90)return $('.kb')?.click();if(m){m.style.transform=m.style.opacity='';if(!tenang())m.animate([{transform:`translateX(${d}px)`},{transform:'none'}],{duration:260,easing:KURVA})}};
addEventListener('touchend',usaiGeser);addEventListener('touchcancel',usaiGeser);
// ---------- angka besar berjalan ke nilai baru ----------
const ANGKA='#app .saldo .num,#app .besar',baca=e=>/^-?Rp[\d.]+$/.test(e.textContent.trim())?Number(e.textContent.replace(/[^\d-]/g,'')):null;let jalan=0;
const catat=()=>[...document.querySelectorAll(ANGKA)].map(e=>e.dataset.n!==undefined?Number(e.dataset.n):baca(e));
function angka(l){if(tenang())return;cancelAnimationFrame(jalan);const x=[...document.querySelectorAll(ANGKA)].map((e,i)=>({e,a:l[i],z:baca(e),t:e.textContent})).filter(o=>o.a!=null&&o.z!=null&&o.a!==o.z);if(!x.length)return;x.forEach(o=>{o.e.dataset.n=o.z});const m=performance.now(),D=520;
 const f=w=>{const p=Math.min(1,Math.max(0,(w-m)/D)),q=1-(1-p)**3;x.forEach(o=>{const v=Math.round(o.a+(o.z-o.a)*q);o.e.textContent=p<1?`${v<0?'-':''}Rp${Math.abs(v).toLocaleString('id-ID')}`:o.t;if(p===1)delete o.e.dataset.n});if(p<1)jalan=requestAnimationFrame(f)};f(m)}
// ---------- tombol pilihan dengan latar yang bergeser ----------
function geserSeg(e){const b=[...e.children],i=b.findIndex(x=>x.getAttribute('aria-pressed')==='true');if(i<0||!b.length)return e.classList.remove('g');const n=b.map(x=>(x.dataset.a||'')+(x.dataset.v||'')).join(),l=posisi.get(n);posisi.set(n,i);e.style.setProperty('--n',b.length);
 if(l!==undefined&&l!==i&&!tenang()){e.style.setProperty('--i',l);e.classList.add('g');void getComputedStyle(e,'::before').transform}e.style.setProperty('--i',i);e.classList.add('g')}
new MutationObserver(l=>{const x=new Set;for(const m of l){const t=m.target;if(t.nodeType!==1)continue;if(t.classList.contains('seg'))x.add(t);m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.classList.contains('seg'))x.add(n);n.querySelectorAll('.seg').forEach(y=>x.add(y))})}x.forEach(e=>{if(e.isConnected&&!e.closest('.hantu'))geserSeg(e)})}).observe(document.body,{childList:true,subtree:true});
// iPhone baru menampilkan efek tekan kalau ada pendengar sentuhan
document.addEventListener('touchstart',()=>{},{passive:true});
// tombol bergoyang seperti gel saat ditekan
const EMPUK='.gelm button,.bolehb,.dmp,.btn,.kecil,.chips button,.pick button,.petak button,.kartu,.saldo,.gol,button.blok,nav .add,.pad button,.ib,label.file';
addEventListener('pointerup',e=>{const b=e.target.closest?.(EMPUK);if(b&&!b.disabled&&Math.abs(e.clientX-(turun?.x??0))<10&&Math.abs(e.clientY-(turun?.y??0))<10)gel(b,b.offsetWidth>200?.35:b.offsetWidth>110?.7:1.25)});let turun=null;addEventListener('pointerdown',e=>{turun={x:e.clientX,y:e.clientY}});
// isi emas di logo naik dari bawah, berombak, lalu tenang
function koin(h){const k=h?.querySelector('.kn'),m=h?.querySelector('.lgm');if(!k||tenang())return;const y=(x,a,o)=>({transform:`translate(${x}px,${a}px)`,offset:o});k.animate([y(0,0,0),y(-60,190,.22),y(-300,-34,.56),y(-120,14,.74),y(40,-6,.88),y(0,0,1)],{duration:1300,easing:'ease-in-out'});m.animate([{transform:'none',offset:0},{transform:'none',offset:.4},{transform:'scale(1.07,.92)',offset:.55},{transform:'scale(.96,1.05)',offset:.7},{transform:'scale(1.02,.985)',offset:.85},{transform:'none',offset:1}],{duration:1300,easing:'ease-in-out'});h.querySelector('em')?.animate([{transform:'none',offset:0},{transform:'rotate(-9deg) scale(1,.92)',offset:.14},{transform:'translateX(.05em) rotate(20deg) scale(1.25)',offset:.44},{transform:'rotate(-7deg) scale(.96,1.03)',offset:.7},{transform:'rotate(3deg)',offset:.87},{transform:'none',offset:1}],{duration:720,delay:520,easing:'ease-in-out'})}
// geser kiri kanan untuk pindah Kemarin, Hari ini, Nanti
let q=null;const DIAM='.chips,.cards,.gx,.plot,.spek,input,select,.seg,.pick.baris';
addEventListener('touchstart',e=>{q=null;if(e.touches.length>1||s.open||!$('.waktu')||e.target.closest?.(DIAM)||!e.target.closest?.('main'))return;q={x:e.touches[0].clientX,y:e.touches[0].clientY,d:0,on:false,w:e.timeStamp}},{passive:true});
addEventListener('touchmove',e=>{if(!q)return;const x=e.touches[0].clientX-q.x,y=e.touches[0].clientY-q.y;if(!q.on){if(Math.abs(x)<9&&Math.abs(y)<9)return;if(Math.abs(y)>Math.abs(x)*.9){q=null;return}q.on=true}if(e.cancelable)e.preventDefault();const i=URUT.indexOf(kini()),u=(i===0&&x>0)||(i===2&&x<0);q.d=u?x*.25:x;const m=$('#app main');m.style.transform=`translateX(${q.d}px)`;m.style.opacity=1-Math.min(.6,Math.abs(q.d)/innerWidth*.9)},{passive:false});
const usaiQ=e=>{if(!q?.on){q=null;return}const d=q.d,c=Math.abs(d)/Math.max(1,e.timeStamp-q.w),m=$('#app main'),i=URUT.indexOf(kini());q=null;const n=URUT[i+(d<0?1:-1)];if(e.type==='touchend'&&n&&(Math.abs(d)>70||(Math.abs(d)>26&&c>.45)))return $(`.waktu [data-v=${n}]`)?.click();m.style.transform=m.style.opacity='';if(!tenang())m.animate([{transform:`translateX(${d}px)`},{transform:'none'}],{duration:520,easing:KURVA})};
addEventListener('touchend',usaiQ);addEventListener('touchcancel',usaiQ);
// tetesan air dari tombol ke judul halaman: sisa hari ini mengalir ke Nanti
function tetes(dari,ke){const a=dari?.getBoundingClientRect(),e=$(ke),b=e?.getBoundingClientRect();if(!a||!b||tenang())return;const x0=a.left+a.width/2,y0=a.top+a.height/2,x1=b.left+b.width/2,y1=b.top+b.height/2;for(let i=0;i<7;i++){const t=document.createElement('i'),z=13-i;t.className='ttes';t.style.cssText=`width:${z}px;height:${z}px;left:${-z/2}px;top:${-z/2}px`;document.body.append(t);const m=(x0+x1)/2+(i%2?34:-20),n=Math.min(y0,y1)-40;t.animate([{transform:`translate(${x0}px,${y0}px) scale(.4)`},{transform:`translate(${m}px,${(y0+n)/2}px) scale(1.15)`,offset:.45},{transform:`translate(${x1}px,${y1}px) scale(.5)`}],{duration:720,delay:i*55,easing:'cubic-bezier(.45,0,.35,1)',fill:'both'}).onfinish=()=>t.remove()}setTimeout(()=>gel($(ke),1.3),900)}
self.Gerak={gel,tetes,koin,judul,muncul,buka,tutup,halaman,catat,angka};
})();
