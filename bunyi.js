// Bunyi layar pembuka, dibuat langsung di HP tanpa berkas suara. Satu tahap untuk tiap gerakan.
self.Bunyi=(c,keluar)=>{
const mulai=c.currentTime,A=c.createGain(),Z=c.createGain(),rem=c.createDynamicsCompressor(),gema=c.createConvolver(),kirim=c.createGain();
rem.threshold.value=-14;rem.ratio.value=3;const akhir=c.createGain();akhir.gain.value=1.5;A.connect(rem);Z.connect(rem);rem.connect(akhir);akhir.connect(keluar||c.destination);
let b=77;const acak=()=>(b=(b*1103515245+12345)%2147483648)/2147483648,sr=c.sampleRate;
const bising=c.createBuffer(1,sr*2,sr);{const d=bising.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=acak()*2-1}
{const n=sr*1.5|0,r=c.createBuffer(2,n,sr);for(let k=0;k<2;k++){const d=r.getChannelData(k);let l=0;for(let i=0;i<n;i++){l+=((acak()*2-1)-l)*.35;d[i]=l*Math.pow(1-i/n,3.2)}}gema.buffer=r;kirim.gain.value=.5;kirim.connect(gema);gema.connect(rem)}
const geser=p=>{if(!c.createStereoPanner)return c.createGain();const n=c.createStereoPanner();n.pan.value=p;return n};
// nada lembut seperti marimba
const nada=(f,w,v,lama,p=0,bus=A)=>{const k=geser(p);k.connect(bus);k.connect(kirim);[[1,1,1],[2,.16,.5],[3.98,.12,.16]].forEach(([x,m,u])=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f*x;g.gain.setValueAtTime(0,w);g.gain.linearRampToValueAtTime(v*m,w+.005);g.gain.exponentialRampToValueAtTime(1e-4,w+lama*u);o.connect(g);g.connect(k);o.start(w);o.stop(w+lama*u+.02)})};
// desir: bising disaring, warnanya mengikuti kurva
const desir=(w,lama,v,kurva,q,pan)=>{const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),p=geser(0),N=40;s.buffer=bising;s.loop=true;f.type='bandpass';f.Q.value=q;f.frequency.setValueCurveAtTime(Float32Array.from({length:N},(_,i)=>kurva(i/(N-1))),w,lama);g.gain.setValueCurveAtTime(Float32Array.from({length:N},(_,i)=>v*Math.pow(Math.sin(Math.PI*Math.pow(i/(N-1),.85)),1.4)),w,lama);if(pan&&p.pan)p.pan.setValueCurveAtTime(Float32Array.from({length:N},(_,i)=>pan(i/(N-1))),w,lama);const f2=c.createBiquadFilter();f2.type='lowpass';f2.Q.value=.4;f2.frequency.setValueCurveAtTime(Float32Array.from({length:N},(_,i)=>kurva(i/(N-1))*1.35),w,lama);s.connect(f);f.connect(f2);f2.connect(g);g.connect(p);p.connect(A);p.connect(kirim);s.start(w);s.stop(w+lama+.02)};
const TANGGA=[1174.7,1318.5,1480,1760,1975.5,2349.3];
return{
 tahap:[
  // partikel: denting kecil yang acak
  [.12,w=>{for(let i=0;i<15;i++)nada(TANGGA[acak()*6|0],w+Math.pow(acak(),1.2)*1.05,.022+acak()*.032,.22+acak()*.25,acak()*1.4-.7)}],
  // ular: desir halus yang ikut meliuk
  [.85,w=>{desir(w,1.65,.27,u=>520+620*u+190*Math.sin(u*15),1.6,u=>.55*Math.sin(u*12)*(1-u));const o=c.createOscillator(),g=c.createGain(),n=48;o.type='sine';o.frequency.setValueCurveAtTime(Float32Array.from({length:n},(_,i)=>{const u=i/(n-1);return 220*Math.pow(2,u*u*.75)+9*Math.sin(u*22)*(1-u)}),w,1.6);g.gain.setValueCurveAtTime(Float32Array.from({length:n},(_,i)=>.026*Math.sin(Math.PI*i/(n-1))),w,1.6);o.connect(g);g.connect(A);g.connect(kirim);o.start(w);o.stop(w+1.62)}],
  // kotak biru muncul: letup empuk
  [2.3,w=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(230,w);o.frequency.exponentialRampToValueAtTime(98,w+.14);g.gain.setValueAtTime(0,w);g.gain.linearRampToValueAtTime(.16,w+.012);g.gain.exponentialRampToValueAtTime(1e-4,w+.34);o.connect(g);g.connect(A);o.start(w);o.stop(w+.36);nada(587.3,w+.02,.05,.5)}],
  // air naik: gelembung, nadanya ikut naik
  [2.95,w=>{desir(w,1.55,.19,u=>330+760*u,3.2);for(let i=0;i<19;i++){const u=(i+acak()*.8)/19,x=w+.05+u*1.38,f=(270+520*u)*(.85+acak()*.4),o=c.createOscillator(),g=c.createGain(),p=geser(acak()*.7-.35),l=.05+acak()*.05;o.frequency.setValueAtTime(f,x);o.frequency.exponentialRampToValueAtTime(f*1.75,x+l);g.gain.setValueAtTime(0,x);g.gain.linearRampToValueAtTime(.1+acak()*.08,x+.008);g.gain.exponentialRampToValueAtTime(1e-4,x+l+.03);o.connect(g);g.connect(p);p.connect(A);p.connect(kirim);o.start(x);o.stop(x+l+.05)}}],
  // tulisan Nabung!, lalu tanda serunya
  [3.15,w=>desir(w,1.25,.12,u=>700+520*u+160*Math.sin(u*9),1.8,u=>.3*Math.sin(u*6))],
  [4.1,w=>{nada(587.3,w,.1,.6,-.2);nada(740,w+.13,.1,.6);nada(880,w+.26,.11,.7,.2)}],
  [4.72,w=>{nada(1174.7,w,.15,1.3,.1);nada(1480,w+.015,.05,1.1,-.1);nada(587.3,w,.06,1.1)}],
  // layar bergeser
  [5.7,w=>desir(w,1.4,.15,u=>1050-760*u,.9)]],
 // dilewati: yang sedang bunyi diredam, ditutup dengan dua nada
 lewati(){const w=c.currentTime;A.gain.setValueAtTime(1,w);A.gain.linearRampToValueAtTime(0,w+.12);nada(880,w+.03,.1,.5,0,Z);nada(1174.7,w+.14,.13,1.1,0,Z)}}};
