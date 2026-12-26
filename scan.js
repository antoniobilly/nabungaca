// Membaca foto struk langsung di HP. Gambar tidak dikirim ke mana pun.
(function(root){
const U=p=>new URL(p,document.baseURI).href;let siap,kerja,tutup;
const muat=()=>siap??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/tesseract.min.js';s.onload=ok;s.onerror=()=>{siap=null;no(Error('muat'))};document.head.append(s)});
async function buka(maju){await muat();return kerja??=Tesseract.createWorker('ind',1,{workerPath:U('lib/worker.min.js'),corePath:U('lib/core'),langPath:U('lib/lang'),workerBlobURL:false,logger:m=>{if(m.status==='recognizing text')root.Scan.maju?.(Math.round(m.progress*100))},errorHandler:()=>{}}).then(async w=>{await w.setParameters({tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'});return w}).catch(e=>{kerja=null;throw e})}
async function jernih(file){
 const url=URL.createObjectURL(file),im=new Image();try{im.src=url;await im.decode()}finally{setTimeout(()=>URL.revokeObjectURL(url),2000)}
 const k=Math.min(1.35,1200/im.naturalWidth,2600/im.naturalHeight),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);
 const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height),p=d.data,h=new Uint32Array(256);
 for(let i=0;i<p.length;i+=4){const g=(p[i]*77+p[i+1]*150+p[i+2]*29)>>8;p[i]=g;h[g]++}
 const n=p.length/4;let sum=0;for(let i=0;i<256;i++)sum+=i*h[i];const gelap=p=>{let a=0,s=0;while((s+=h[a])<n*p)a++;return a},cerah=p=>{let b=255,s=0;while((s+=h[b])<n*p)b--;return b};
 // tulisan yang sedikit di layar kosong (bukti transfer) kurang dari 2 persen gambar, jadi dicari lagi dengan batas lebih kecil
 let a=gelap(.02),b=cerah(.02);if(a>140)a=gelap(.0015);if(b<115)b=cerah(.0015);const inv=sum/n<105,r=255/Math.max(40,b-a);
 const W=c.width*4,q=new Uint8ClampedArray(p.length/4);for(let i=0;i<p.length;i+=4)q[i>>2]=(4*p[i]+2*((p[i-4]??p[i])+(p[i+4]??p[i])+(p[i-W]??p[i])+(p[i+W]??p[i]))+(p[i-W-4]??p[i])+(p[i-W+4]??p[i])+(p[i+W-4]??p[i])+(p[i+W+4]??p[i]))/16; // haluskan sedikit supaya angka 7 tidak terbaca 71
 for(let i=0;i<p.length;i+=4){let g=(q[i>>2]-a)*r;g=g<0?0:g>255?255:g;if(inv)g=255-g;p[i]=p[i+1]=p[i+2]=g}
 x.putImageData(d,0,0);return c}
root.Scan={async baca(file,kurang){const c=await jernih(file),w=await buka();clearTimeout(tutup);try{let t=(await w.recognize(c)).data.text;
 // Kalau nominalnya belum ketemu, baca sekali lagi dengan cara lain.
 if(kurang?.(t)){await w.setParameters({tessedit_pageseg_mode:'3'});try{const u=(await w.recognize(c)).data.text;if(!kurang(u))t=u}finally{await w.setParameters({tessedit_pageseg_mode:'6'})}}return t}finally{tutup=setTimeout(()=>{w.terminate();kerja=null},60000)}},
 async hangat(){const w=await buka();clearTimeout(tutup);tutup=setTimeout(()=>{w.terminate();kerja=null},1500)}};
})(self);
