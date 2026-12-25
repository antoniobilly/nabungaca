// Mengisi lib/template.xlsx dengan data, langsung di HP.
(function(root){
const x=s=>String(s??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const seri=s=>{const[a,b,c]=s.split('-').map(Number);return Math.round(Date.UTC(a,b-1,c)/864e5)+25569};
const isi=(r,s,v)=>v===null||v===undefined||v===''?`<c r="${r}" s="${s}"/>`:typeof v==='number'?`<c r="${r}" s="${s}"><v>${v}</v></c>`:`<c r="${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${x(v)}</t></is></c>`;
const set=(xml,ref,v)=>xml.replace(new RegExp(`<c r="${ref}"([^>]*?)(?:/>|>(.*?)</c>)`),(_,a,b)=>{const s=(a.match(/s="(\d+)"/)||[])[1]||0,f=(b||'').match(/<f>.*?<\/f>/);return f?`<c r="${ref}" s="${s}">${f[0]}<v>${v}</v></c>`:isi(ref,s,v)});
const baris=(xml,rows)=>xml.replace(/<row r="5".*?<\/row>/,p=>{const s=[...p.matchAll(/<c r="([A-Z]+)5" s="(\d+)"/g)];return rows.map((w,i)=>`<row r="${i+5}">${s.map(([,c,k],j)=>isi(c+(i+5),k,w[j])).join('')}</row>`).join('')}).replace(/<dimension[^>]*\/>/,'');
const muat=()=>root.fflate?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/fflate.js';s.onload=ok;s.onerror=no;document.head.append(s)});
root.Excel={async buat({tahun,info,tx,aset,target}){
 await muat();const r=await fetch('lib/template.xlsx');if(!r.ok)throw Error('template');const z=fflate.unzipSync(new Uint8Array(await r.arrayBuffer())),P=n=>`xl/worksheets/sheet${n}.xml`,g=n=>fflate.strFromU8(z[P(n)]),t=(n,s)=>{z[P(n)]=fflate.strToU8(s)};
 let d=g(1);const J=(f)=>tx.reduce((a,w)=>a+(f(w)?w[5]:0),0),Y=w=>w[0].slice(0,4)===String(tahun);
 d=set(d,'A2',info);d=set(d,'C3',tahun);let T=[0,0,0];
 for(let i=1;i<=12;i++){const b=w=>Y(w)&&Number(w[0].slice(5,7))===i,m=J(w=>b(w)&&w[1]==='Masuk'),k=J(w=>b(w)&&w[1]==='Keluar'),s=J(w=>b(w)&&w[1]==='Nabung')-J(w=>b(w)&&w[1]==='Ambil tabungan'),q=i+12;T=[T[0]+m,T[1]+k,T[2]+s];d=set(set(set(set(d,'B'+q,m),'C'+q,k),'D'+q,s),'E'+q,m-k)}
 d=set(set(set(set(d,'B25',T[0]),'C25',T[1]),'D25',T[2]),'E25',T[0]-T[1]);d=set(set(set(d,'C6',T[0]),'E6',T[1]),'G6',T[2]);
 const by={};tx.forEach(w=>{if(w[1]==='Keluar')by[w[2]]=(by[w[2]]||0)+(Y(w)?w[5]:0)});const kt=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,20);
 for(let i=0;i<20;i++)d=set(set(d,'G'+(13+i),kt[i]?.[0]??null),'H'+(13+i),kt[i]?.[1]??0);
 ['Bank','E-wallet','Tunai','Emas','Reksa dana','Lainnya','Kripto','Mata uang asing','Piutang','Utang'].forEach((k,i)=>{d=set(d,'K'+(13+i),aset.reduce((a,w)=>a+(w[0]===k?w[5]:0),0))});d=set(d,'A6',aset.reduce((a,w)=>a+w[5],0));t(1,d);
 const S=(n,rows)=>t(n,set(baris(g(n),rows.length?rows:[[]]),'A2',info));
 S(2,tx.slice(0,5000).map(w=>[seri(w[0]),...w.slice(1)]));S(3,aset.slice(0,200));S(4,target.map(w=>[...w.slice(0,5),seri(w[5]),w[6]]));
 return fflate.zipSync(z,{level:6})}};
})(self);
