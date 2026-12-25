// Salinan otomatis di dalam HP (IndexedDB), satu per hari, tujuh hari terakhir. Untuk berjaga kalau penyimpanan utama terhapus.
(function(root){
const buka=()=>new Promise((ok,no)=>{const r=indexedDB.open('nabung-salinan',1);r.onupgradeneeded=()=>r.result.createObjectStore('hari');r.onsuccess=()=>ok(r.result);r.onerror=no});
const pakai=async(m,f)=>{const d=await buka();try{return await new Promise((ok,no)=>{const t=d.transaction('hari',m),q=f(t.objectStore('hari'));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=no})}finally{d.close()}};
const hari=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};let tunda=0,isi=null;
const tulis=async()=>{clearTimeout(tunda);tunda=0;const s=isi;isi=null;if(!s||s.demo)return;try{const j=JSON.stringify(s);await pakai('readwrite',o=>o.put(j,hari()));const k=(await pakai('readonly',o=>o.getAllKeys())).sort();for(const x of k.slice(0,-7))await pakai('readwrite',o=>o.delete(x))}catch{}};
addEventListener('pagehide',()=>{if(isi)tulis()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&isi)tulis()});
root.Simpanan={titip(s){isi=s;if(!tunda)tunda=setTimeout(tulis,1500)},async daftar(){try{return(await pakai('readonly',o=>o.getAllKeys())).sort().reverse()}catch{return[]}},async ambil(k){try{return JSON.parse(await pakai('readonly',o=>o.get(k)))}catch{return null}},async terakhir(){const l=await this.daftar();return l[0]?this.ambil(l[0]):null}};
})(self);
