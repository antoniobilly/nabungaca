// Mengisi lib/template.xlsx dengan data, langsung di HP. Angka hasil rumus ikut ditulis supaya pratinjau di HP langsung terisi.
(function(root){
const x=s=>String(s??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const seri=s=>{const[a,b,c]=s.split('-').map(Number);return Math.round(Date.UTC(a,b-1,c)/864e5)+25569};
const isi=(r,s,v,f)=>f?typeof v==='number'?`<c r="${r}" s="${s}"><f>${f}</f><v>${v}</v></c>`:`<c r="${r}" s="${s}" t="str"><f>${f}</f><v>${x(v)}</v></c>`:v===null||v===undefined||v===''?`<c r="${r}" s="${s}"/>`:typeof v==='number'?`<c r="${r}" s="${s}"><v>${v}</v></c>`:`<c r="${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${x(v)}</t></is></c>`;
// isi banyak sel sekaligus; rumus yang sudah ada dipertahankan, hasilnya ditulis di sebelahnya
const setel=(xml,m)=>xml.replace(/<c r="([A-Z]+\d+)"([^>]*?)(?:\/>|>(.*?)<\/c>)/g,(p,r,a,b)=>{if(!(r in m))return p;const s=(a.match(/s="(\d+)"/)||[])[1]||0,f=(b||'').match(/<f>(.*?)<\/f>/);return isi(r,s,m[r],f&&f[1])});
const baris=(xml,rows,rumus)=>xml.replace(/<row r="5"([^>]*)>.*?<\/row>/,(p,at)=>{const s=[...p.matchAll(/<c r="([A-Z]+)5"(?: s="(\d+)")?/g)];return rows.map((w,i)=>`<row r="${i+5}"${at}>${s.map(([,c,k=0],j)=>rumus&&rumus[c]?isi(c+(i+5),k,w[j],rumus[c](i+5)):isi(c+(i+5),k,w[j])).join('')}</row>`).join('')}).replace(/<dimension[^>]*\/>/,'');
const muat=()=>root.fflate?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/fflate.js';s.onload=ok;s.onerror=no;document.head.append(s)});
const cache=(xml,ref,vals,fmt,str)=>xml.replace(new RegExp(`<(num|str)Ref><f>'Hitungan'!\\$${ref[0]}\\$${ref[1]}:\\$${ref[0]}\\$${ref[2]}</f></\\1Ref>`,'g'),()=>{const e=ref[1]+vals.length-1,t=str?'str':'num';return`<${t}Ref><f>'Hitungan'!$${ref[0]}$${ref[1]}:$${ref[0]}$${e}</f><${t}Cache>${str?'':`<formatCode>${x(fmt||'General')}</formatCode>`}<ptCount val="${vals.length}"/>${vals.map((v,i)=>`<pt idx="${i}"><v>${x(v)}</v></pt>`).join('')}</${t}Cache></${t}Ref>`});
root.Excel={async buat(D){
 await muat();const r=await fetch('lib/template.xlsx');if(!r.ok)throw Error('template');const z=fflate.unzipSync(new Uint8Array(await r.arrayBuffer())),g=n=>fflate.strFromU8(z[n]),t=(n,s)=>{z[n]=fflate.strToU8(s)},P=n=>`xl/worksheets/sheet${n}.xml`,A=seri(D.a),Z=seri(D.z),rib=n=>Math.round(n).toLocaleString('id-ID');
 // catatan
 const tx=D.tx.slice(0,5000),I=(w,i)=>w[2]==='Pengeluaran'?w[6]+(i+5)/1e6:0;
 t(P(2),setel(baris(g(P(2)),tx.length?tx.map((w,i)=>[seri(w[0]),w[1],w[2],w[3],w[4],w[5]||null,w[6]||null,w[7]||null,I(w,i)]):[[]],{I:n=>`IF(AND(C${n}="Pengeluaran",A${n}&gt;=Ringkasan!$N$3,A${n}&lt;=Ringkasan!$P$3),G${n}+ROW()/1000000,0)`}).replace(/<autoFilter ref="[^"]*"/,`<autoFilter ref="A4:H${Math.max(5,tx.length+4)}"`),{A2:D.info}));
 t(P(3),setel(baris(g(P(3)),D.aset.length?D.aset.slice(0,200):[[]]),{A2:`Per ${D.kini}`}));
 // hitungan
 const m={B1:A,B2:Z,B3:D.satuan},H=D.ember;for(let i=0;i<31;i++){const e=H[i],r=5+i;if(e){m['A'+r]=seri(e.a);m['B'+r]=seri(e.b);m['C'+r]=e.m;m['D'+r]=e.k}else{const k=D.satuan==='bulan'?(()=>{const d=new Date(Date.UTC(+D.a.slice(0,4),+D.a.slice(5,7)-1+i,1));return Math.round(d/864e5)+25569})():A+i*(D.satuan==='minggu'?7:1);m['A'+r]=k;m['B'+r]=Z+1;m['C'+r]=0;m['D'+r]=0}}
 const kt=D.kat.slice(0,40),top=kt.slice(0,6),lain=kt.slice(6).reduce((a,k)=>a+k[1],0);for(let i=0;i<40;i++){m['F'+(5+i)]=kt[i]?.[0]??null;m['G'+(5+i)]=kt[i]?kt[i][1]+(5+i)/1e4:0}
 for(let i=0;i<6;i++){m['I'+(5+i)]=top[i]?.[0]??'';m['J'+(5+i)]=top[i]?.[1]??0}m.I11=lain>=1?'Kategori lain':'';m.J11=lain;
 const bs=tx.map((w,i)=>({w,i,v:I(w,i)})).filter(o=>o.v>=1).sort((a,b)=>b.v-a.v).slice(0,5);for(let i=0;i<5;i++)m['L'+(5+i)]=bs[i]?bs[i].i+1:0;
 t(P(4),setel(g(P(4)),m));
 // ringkasan
 const M=D.masuk,K=D.keluar,N=D.nabung,hr=Z-A+1,q={B3:`Laporan${D.nama?' '+D.nama:''}, ${D.rentang}`,B4:D.info,N3:A,P3:Z,B8:M,F8:K,J8:M-K,N8:N,B9:`${tx.filter(w=>w[2]==='Pemasukan').length} kali masuk`,F9:`Rp${rib(K/hr)} per hari`,J9:M-K<0?'Lebih banyak yang keluar':'Lebih banyak yang masuk',N9:M>0?`${Math.round(N/M*100)}% dari uang masuk`:'Disisihkan untuk target',
  B11:(M<=0?'Belum ada uang masuk di rentang ini.':K<=M?`Dari setiap Rp100.000 yang masuk, Rp${rib(Math.round(K/M*1e3)*100)} dipakai.`:`Yang keluar Rp${rib(K-M)} lebih banyak daripada yang masuk.`)+(top[0]?` Paling banyak untuk ${top[0][0]}.`:''),B49:D.kaki};
 for(let i=0;i<7;i++){const n=m['I'+(5+i)],v=m['J'+(5+i)],r=32+i;q['B'+r]=n;q['F'+r]=n?v:'';q['H'+r]=n&&K>0?v/K:'';if(i<5){const b=bs[i];q['J'+r]=b?seri(b.w[0]):'';q['K'+r]=b?b.w[1]:'';q['O'+r]=b?b.w[6]:''}const s=D.saldo[i],T=D.target[i],k=41+i;q['B'+k]=s?s[0]:null;q['F'+k]=s?s[1]:null;q['J'+k]=T?T[0]:null;q['N'+k]=T?T[1]:null;q['P'+k]=T?T[2]:null}
 // baris daftar yang kosong di kedua sisi disembunyikan
 const kosong=r=>r<40?!m['I'+(r-27)]&&!(r<37&&bs[r-32]):!D.saldo[r-41]&&!D.target[r-41];
 t(P(1),setel(g(P(1)),q).replace(/<row r="(\d+)"/g,(p,r)=>(r=+r,(r>32&&r<39||r>41&&r<48)&&kosong(r)?p+' hidden="1"':p)));
 // grafik: rentangnya mengikuti jumlah batang, angkanya ikut disimpan
 const fm=D.satuan==='bulan'?'mmm yy':'d mmm';const lompat=Math.max(1,Math.ceil(H.length/8));let c=g('xl/charts/chart1.xml').replace(/<lblOffset val="100"\s*\/>/,`<lblOffset val="100"/><tickLblSkip val="${lompat}"/>`).split('<a:r><a:t></a:t></a:r>').join('').replace('formatCode="d mmm"',`formatCode="${fm}"`);c=cache(c,['A',5,35],H.map(e=>seri(e.a)),fm);c=cache(c,['C',5,35],H.map(e=>e.m));c=cache(c,['D',5,35],H.map(e=>e.k));
 for(const[k,n]of[['C','Uang masuk'],['D','Uang keluar']])c=c.replace(`<tx><strRef><f>'Hitungan'!${k}4</f></strRef></tx>`,`<tx><v>${n}</v></tx>`);t('xl/charts/chart1.xml',c);
 let o=g('xl/charts/chart2.xml').split('<a:r><a:t></a:t></a:r>').join('');const nm=[...top.map(k=>k[0]),...(lain>=1?['Kategori lain']:[])],nv=[...top.map(k=>k[1]),...(lain>=1?[lain]:[])];
 o=o.replace(/<cat><numRef>(<f>'Hitungan'!\$I\$5:\$I\$11<\/f>)<\/numRef><\/cat>/,'<cat><strRef>$1</strRef></cat>');if(nm.length){o=cache(o,['I',5,11],nm,'',true);o=cache(o,['J',5,11],nv)}t('xl/charts/chart2.xml',o);
 return fflate.zipSync(z,{level:6})}};
})(self);
