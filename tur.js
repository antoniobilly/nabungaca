// Tutorial singkat: menyorot bagian layar yang asli satu per satu. Sekali saja, bisa diulang dari Pengaturan.
self.Tur=(()=>{
let el=null,n=0,l=[],usai=null;const $=q=>document.querySelector(q);
const taruh=()=>{if(!el)return;const s=l[n],t=$(s.q);if(!t)return lanjut();const v=innerHeight,w=innerWidth,p=s.p??8;
 let r=t.getBoundingClientRect();if(!s.tetap&&(r.top<70||r.bottom>v-150)){scrollBy(0,r.top-Math.max(80,(v-r.height)/2-60));r=t.getBoundingClientRect()}
 const x=Math.max(6,r.left-p),y=Math.max(4,r.top-p),z=Math.min(w-6,r.right+p),b=Math.min(v-4,r.bottom+p),k=el.querySelector('.tur-l'),c=el.querySelector('.tur-k');
 k.style.cssText=`left:${x}px;top:${y}px;width:${z-x}px;height:${b-y}px;border-radius:${s.bulat?'50%':(s.r||24)+'px'}`;
 const h=c.offsetHeight,cw=c.offsetWidth,cx=Math.min(w-cw-14,Math.max(14,(x+z)/2-cw/2)),bawah=v-b>h+30;let cy=bawah?b+16:y-h-16;if(cy<10)cy=Math.max(10,v-h-24);
 c.style.left=cx+'px';c.style.top=cy+'px'};
const isi=()=>{const s=l[n],a=n===l.length-1,c=el.querySelector('.tur-k');c.innerHTML=`<b></b><p></p><div class="row sp"><span class="tur-t">${l.map((_,i)=>`<i${i===n?' class="on"':''}></i>`).join('')}</span><span class="row" style="gap:6px">${a?'':`<button class="txt" data-tur="0"></button>`}<button class="btn" data-tur="1"></button></span></div>`;
 c.querySelector('b').textContent=s.j;c.querySelector('p').textContent=s.t;if(!a)c.querySelector('[data-tur="0"]').textContent=l.lewati;c.querySelector('[data-tur="1"]').textContent=a?l.akhir:l.lanjut;
 c.classList.remove('ganti');void c.offsetWidth;c.classList.add('ganti');taruh();c.querySelector('[data-tur="1"]').focus({preventScroll:true})};
const tutup=beres=>{if(!el)return;const e=el;el=null;removeEventListener('resize',taruh);removeEventListener('keydown',tombol,true);document.documentElement.classList.remove('turan');e.classList.add('pergi');setTimeout(()=>e.remove(),320);const f=usai;usai=null;f&&f(beres)};
const lanjut=()=>{if(n>=l.length-1)return tutup(true);n++;isi()};
const tombol=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();tutup(false)}};
return{get jalan(){return!!el},tutup:()=>tutup(false),mulai(langkah,selesai){if(el)return;l=langkah.filter(s=>$(s.q));Object.assign(l,{lewati:langkah.lewati,lanjut:langkah.lanjut,akhir:langkah.akhir});if(!l.length)return selesai?.(false);n=0;usai=selesai;scrollTo(0,0);
 el=document.createElement('div');el.className='tur';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',langkah.judul||'Tutorial');el.innerHTML='<div class="tur-l"></div><div class="tur-k" aria-live="polite"></div>';document.body.append(el);document.documentElement.classList.add('turan');
 el.addEventListener('click',e=>{const b=e.target.closest('[data-tur]');e.stopPropagation();if(b&&b.dataset.tur==='0')tutup(false);else lanjut()});addEventListener('resize',taruh);addEventListener('keydown',tombol,true);isi()}}})();
