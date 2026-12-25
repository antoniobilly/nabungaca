// Mengubah kalimat ("makan 10k") dan teks struk menjadi catatan keuangan.
(function (root) {
const SAT={nol:0,satu:1,dua:2,tiga:3,empat:4,lima:5,enam:6,tujuh:7,delapan:8,sembilan:9,sepuluh:10,sebelas:11,seratus:100};
const SLANG={goceng:'5 ribu',ceban:'10 ribu',noban:'20 ribu',goban:'50 ribu',gocap:'50 ribu',seceng:'1 ribu',seribu:'1 ribu',sejuta:'1 juta'};
const KATA={
 makan:'makan makanan maem mam sarapan brunch lunch dinner breakfast meal food nasi nasgor ayam bebek ikan lele bakso baso mie mi soto sate pecel rawon rendang gudeg gado ketoprak lontong lontongan bubur martabak seblak warteg warung warkop padang geprek penyet seafood resto restoran restaurant rm sushi ramen udon burger pizza steak kebab shabu suki dimsum bento katering catering prasmanan lauk sayur sup capcay kwetiau bihun pempek batagor siomay telur tahu tempe gofood grabfood shopeefood mcd mcdonald kfc hokben hokaben solaria gacoan richeese wingstop marugame yoshinoya rice chicken noodle potluck bukber',
 kopi:'kopi coffee cafe kafe ngafe ngopi nongkrong nongki hangout jajan jajanan snack snacks camilan cemilan ngemil boba bubble teh tea thai es dessert pudding roti bread kue cake cookies donat croissant gorengan pisang cilok cireng cimol coklat cokelat susu matcha latte americano cappuccino espresso jus juice smoothie starbucks sbux kenangan janji jiwa fore tomoro excelso chatime mixue koi haus dumdum tuku kopken gelato eskrim icecream keripik permen minum minuman',
 bensin:'bensin bbm pertamax pertalite solar shell spbu pertamina fuel gasoline petrol dexlite',
 travel:'pesawat flight garuda lion citilink airasia batik sriwijaya kapal ferry travel hotel villa airbnb traveloka agoda staycation liburan holiday vacation wisata pantai kebun museum wahana dufan bagasi visa paspor oleholeh koper',
 jalan:'ojek ojol gojek goride gocar grab grabbike grabcar maxim indrive parkir parking tol toll etoll emoney busway bus damri angkot becak bajaj kereta train krl kai mrt lrt tiket ticket taksi taxi bluebird transport transportasi ongkos servis service bengkel oli ban motor mobil transjakarta rental ride',
 fashion:'baju kaos kemeja celana rok dress jaket hoodie jilbab hijab kerudung sepatu shoes sandal tas dompet jam aksesoris gelang kalung cincin uniqlo hnm zara miniso clothes kacamata softlens topi sweater blazer kaus outfit fashion',
 hadiah:'kado hadiah gift angpao angpau parsel hampers bouquet buket traktir',
 infaq:'infaq infak sedekah shodaqoh sodakoh zakat donasi donation amal wakaf qurban kurban kolekte persembahan perpuluhan sumbangan kitabisa charity',
 listrik:'listrik pln electricity',
 internet:'internet wifi indihome biznet pulsa kuota data telkomsel xl axis tri indosat smartfren byu firstmedia myrepublic roaming',
 langganan:'netflix spotify disney vidio viu wetv iqiyi youtube prime langganan subscription icloud canva chatgpt claude zoom gym fitness hbo joox notion',
 bioskop:'nonton movie film bioskop cinema cgv xxi cinepolis popcorn',
 rawat:'skincare makeup kosmetik lipstik lipstick cushion bedak sunscreen serum toner moisturizer facewash masker parfum perfume deodorant shampoo sampo pembalut salon barber barbershop cukur potong rambut haircut creambath smoothing nail kuku facial spa pijat massage watsons guardian sociolla obat medicine apotek apotik kimia farma dokter doctor klinik clinic hospital rs puskesmas vitamin suplemen gigi behel yoga pilates lab vaksin halodoc',
 rumah:'osave kos kost kosan kontrakan sewa rent rumah air pdam galon gas elpiji lpg by.u laundry loundry cuci setrika iuran ipl kebersihan sampah bpjs asuransi pajak pbb perabot sapu ember lampu kasur bantal sprei water bill gas elpiji sembako beras minyak gula sabun deterjen tisu tissue groceries pasar superindo hypermart transmart carrefour lottemart indomaret indomart alfamart alfa alfamidi minimarket swalayan supermarket mart ikea ace azko household furniture piring gelas panci kompor',
 belanja:'belanja shopping shopee tokopedia tokped lazada tiktok blibli zalora olshop online ranch kkv informa paket cod mall charger casing headset earphone',
 hibur:'game games gaming steam mobile legend mlbb diamond valorant genshin roblox playstation ps konser concert festival karaoke main billiard bowling badminton futsal padel tenis renang novel komik hobi photobooth',
 kuliah:'kuliah kampus kampus college sekolah spp ukt buku book books print ngeprint fotokopi fotocopy fc scan jilid laminating skripsi proposal modul kursus course kelas class les bimbel seminar webinar workshop sertifikat sertifikasi toefl ielts ujian wisuda toga atk pulpen pensil spidol kertas binder gramedia laptop flashdisk mouse keyboard kerja kantor kas organisasi himpunan'};
// Kategori pengganti kalau kategori aslinya tidak ada di daftar pengguna.
const GANTI={kopi:['makan'],bensin:['jalan'],travel:['jalan'],listrik:['rumah'],internet:['rumah'],bioskop:['hibur'],langganan:['hibur'],hadiah:['belanja'],fashion:['belanja']};
const FRASA=[[/\b(go|grab|shopee) ?food\b/,'makan'],[/\b(top ?up|voucher|beli) (game|diamond|steam|ml)\b|\bmobile legends?\b/,'hibur'],[/\btoken listrik\b|\b(bayar|token) (listrik|pln)\b/,'listrik'],[/\bpaket (data|internet|kuota)\b/,'internet'],[/\bair (pdam|galon)\b|\bbayar (air|gas)\b|\bgas (elpiji|lpg|melon)\b|\bobat nyamuk\b/,'rumah'],[/\btiket (pesawat|travel|kapal|wisata|dufan)\b/,'travel'],[/\btiket (kereta|bus|krl|mrt|lrt)\b/,'jalan'],[/\b(tiket|ticket) (bioskop|nonton|film)\b/,'bioskop'],[/\b(tiket|ticket) (konser|masuk)\b/,'hibur'],[/\bpotong (rambut|poni)\b|\bcek (gigi|kesehatan|darah)\b/,'rawat'],[/\b(cuci|servis|service|ganti|tambal) (motor|mobil|oli|ban|helm)\b/,'jalan'],[/\bservis (ac|laptop|hp)\b/,'rumah'],[/\b(sewa|bayar) (kos|kost|kontrakan|rumah|kamar)\b|\bbelanja bulanan\b/,'rumah'],[/\bsewa (buku|toga)\b/,'kuliah'],[/\b(roti|kopi|teh|jus|es) [a-z]+/,'kopi'],[/\b(nasi|mie?|ayam|sate|soto) [a-z]+/,'makan'],[/\bmakan(an)? (kucing|anjing|hewan)\b|\b(pasir|litter) kucing\b/,'belanja'],[/\bpizza hut\b/,'makan'],[/\bjam tangan\b|\btas (laptop|kuliah)\b/,'fashion'],[/\buang (sumbangan|duka|kondangan)\b|\bkondangan\b/,'hadiah']];
// Pemasukan
const MASUK={gaji:'gaji gajian salary payroll upah honor honorarium thr bonus tunjangan magang intern lembur',usaha:'usaha bisnis business jualan penjualan dagang dagangan profit laba untung omzet orderan order freelance proyek project komisi endorse endorsement jasa klien client fee ngajar les',hadiah:'hadiah kado gift angpao angpau dikasih pemberian'};
const IN=/\b(penjualan|omzet|profit|laba|komisi|hasil jualan|hasil usaha|dibayar klien|gaji|gajian|terima|dapat|dapet|bonus|kiriman|dikasih|dikirim|dikirimin|cair|refund|cashback|thr|beasiswa|pemasukan|uang masuk|fee masuk|honor|salary|received|income|allowance)\b/;
const SAVE=/\b(nabung|menabung|tabung|sisihkan|sisihin|menyisihkan|save|saving|savings)\b/;
const MOVE=/\b(pindah|pindahin|pindahkan|top ?up|isi saldo|tarik tunai|setor tunai|transfer|tf|trf)\b/;
const low=s=>String(s||'').toLowerCase();
const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

// "dua puluh lima ribu" menjadi "25 ribu"
function angka(s){
 s=s.replace(/\b(goceng|ceban|noban|goban|gocap|seceng|seribu|sejuta)\b/g,m=>SLANG[m]).replace(/\bsetengah juta\b/g,'500 ribu');
 const w=s.split(/(\s+)/),out=[];let n=null,buf='',any=false;
 const push=()=>{if(n!==null){out.push(String(n));out.push(buf);n=null;buf='';any=false}};
 for(const t of w){
  if(/^\s+$/.test(t)){if(n!==null)buf+=t;else out.push(t);continue}
  const m=t.match(/^([a-z]+)([,.;]*)$/),k=m&&m[1];
  if(k in SAT){if(n===null)n=0;n+=SAT[k];any=true;buf=m[2]}
  else if(n!==null&&any&&(k==='belas'||k==='puluh'||k==='ratus')){const u=n%10,b=n-u;n=k==='belas'?b+10+u:k==='puluh'?b+u*10:b+u*100;buf=m[2]}
  else{push();out.push(t)}
 }
 push();return out.join('')}

const nilai=x=>/^\d{1,3}([.,]\d{3})+$/.test(x)?Number(x.replace(/[.,]/g,'')):Number(x.replace(',','.'));
const KALI={k:1e3,rb:1e3,rbu:1e3,ribu:1e3,ratus:1e2,jt:1e6,juta:1e6};
function jumlah(s){
 const re=/(rp\.?\s*)?(\d{1,3}(?:[.,]\d{3})+|\d+(?:[.,]\d+)?)\s*(ribu|rbu|rb|juta|jt|k)?(?![a-z0-9])/g;let m,l=[];
 while((m=re.exec(s))){let v=nilai(m[2])*(KALI[m[3]]||1);l.push({v,a:m.index,z:re.lastIndex,kuat:!!(m[1]||m[3]||/[.,]\d{3}/.test(m[2])||v>=1000),u:m[3]})}
 for(let i=0;i<l.length-1;i++)if(/^(jt|juta)$/.test(l[i].u||'')&&/^(ribu|rb|k)$/.test(l[i+1].u||'')&&!s.slice(l[i].z,l[i+1].a).trim()){l[i].v+=l[i+1].v;l[i].z=l[i+1].z;l.splice(i+1,1)}
 if(!l.length)return null;const k=l.filter(x=>x.kuat);const p=k.length?k.reduce((a,b)=>b.v>a.v?b:a):l[l.length-1];
 if(!p.kuat)p.v*=1000;p.v=Math.round(p.v);return p.v>0?p:null}

const pangkas=s=>s.replace(/^(\s|-|:|,|\.)+|(\s|-|:|,|\.)+$/g,'').replace(/\s+/g,' ');
const kapital=s=>s?s[0].toUpperCase()+s.slice(1):s;
const PETA={},PETAM={};for(const id in KATA)for(const w of KATA[id].split(' '))PETA[w]??=id;for(const id in MASUK)for(const w of MASUK[id].split(' '))PETAM[w]??=id;
const DIAM=new Set('beli bayar buat untuk dan di ke dari sama yang aku saya si nya dong ya temen teman pacar mama papa ibu bapak baru lagi hari ini tadi pagi siang sore malam porsi bungkus gelas botol biji pcs kg liter bulan minggu'.split(' '));
// jarak ketik 1: satu huruf salah, kurang, lebih, atau tertukar
function mirip(a,b){if(Math.abs(a.length-b.length)>1||a[0]!==b[0])return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length===b.length&&a[i]===b[j+1]&&a[i+1]===b[j]){i+=2;j+=2}else if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1}
function cariKata(w,PETA,persis){if(PETA[w])return PETA[w];if(persis)return null;const d=w.replace(/^(nge?|nya)(?=[a-z]{4,})/,'').replace(/(nya|an)$/,'');if(d.length>2&&PETA[d])return PETA[d];const p=w.replace(/(.)\1+/g,'$1');if(PETA[p])return PETA[p];if(w.length>=4)for(const k in PETA)if(Math.max(k.length,w.length)>=5&&k.length>=4&&mirip(w,k))return PETA[k];return null}
function kategori(note,ctx,arah='out',persis){
 const n=low(note).trim();if(!n)return null;const daftar=(arah==='in'?ctx.icats:ctx.cats)||[],P=arah==='in'?PETAM:PETA,ada=id=>daftar.some(c=>c.id===id),cocok=id=>[id,...(arah==='in'?[]:GANTI[id]||[])].find(ada)||null,kata=n.split(/[^a-z0-9]+/).filter(w=>w.length>1&&!/^\d+$/.test(w));
 // 1. kata kunci buatan sendiri
 for(const c of daftar)for(const k of low(c.kw).split(',').map(x=>x.trim()).filter(Boolean))if(k.includes(' ')?(' '+n+' ').includes(' '+k+' '):kata.includes(k))return c.id;
 // 2. pernah dicatat persis sama
 const riw=(ctx.tx||[]).filter(t=>t.type===arah&&t.cat&&t.note&&!t.bill&&!t.adj&&ada(t.cat)),h=riw.slice().reverse().find(t=>low(t.note)===n);if(h)return h.cat;
 // 3. kata yang pernah dipilihkan kategorinya
 const ing=(ctx.ingat||{})[arah]||{};{const v={};kata.forEach(k=>{if(Object.prototype.hasOwnProperty.call(ing,k)&&ada(ing[k]))v[ing[k]]=(v[ing[k]]||0)+1});const b=Object.entries(v).sort((x,y)=>y[1]-x[1])[0];if(b)return b[0]}
 // 3b. nama kategori
 for(const c of daftar){const nm=low(c.name).split(/[^a-z0-9]+/).filter(x=>x.length>2&&!/^(dan|and|lainnya|other|others|diri|tangga|hasil)$/.test(x));if(kata.some(k=>nm.includes(k)))return c.id}
 // 4. belajar dari pilihan sebelumnya untuk kata yang belum dikenal
 for(const k of kata){if(DIAM.has(k)||P[k])continue;const v={};riw.forEach(t=>{if(low(t.note).split(/[^a-z0-9]+/).includes(k))v[t.cat]=(v[t.cat]||0)+1});const b=Object.entries(v).sort((x,y)=>y[1]-x[1])[0];if(b)return b[0]}
 // 5. gabungan kata, lalu kata satuan
 if(arah==='out')for(const[re,id]of FRASA)if(re.test(n))return cocok(id);
 for(const k of kata){if(DIAM.has(k))continue;const id=cariKata(k,P,persis);if(id)return cocok(id)}
 return null}
function rekening(s,ctx){
 const l=[];for(const a of ctx.accts){const nm=new Set([low(a.inst),low(a.name)].filter(x=>x&&x.length>1));if(a.kind==='cash')['cash','tunai','kes'].forEach(x=>nm.add(x));
  for(const n of nm){const m=s.match(new RegExp('(?:\\b(?:pakai|pake|via|dari|dr|lewat|ke|di|with|using|from|to)\\s+)?(?<![a-z0-9])'+rx(n)+'(?![a-z0-9])'));if(m)l.push({a,i:m.index,t:m[0],ke:/^(ke|to)\s/.test(m[0]),n})}}
 l.sort((x,y)=>x.i-y.i||y.t.length-x.t.length);const seen=new Set();return l.filter(x=>!seen.has(x.a.id)&&!l.some(y=>y!==x&&y.n.length>x.n.length&&y.n.includes(x.n))&&seen.add(x.a.id))}

// siapa menalangi siapa: "bayarin billy makan 50k", "billy bayarin makan 50k", "makan 50k dibayarin billy"
const BY='(?:bayarin|talangin|nalangin|talangi|nalangi)',AKU=/^(aku|saya|gue|gw|i|me|my|punyaku|dulu|dong|ya)$/;
function talang(s,ctx,r){
 const kenal=(ctx.orang||[]).map(low),adaKenal=w=>kenal.some(n=>n===w||n.split(' ')[0]===w),nm=w=>!!w&&w.length>1&&!/\d/.test(w)&&!AKU.test(w)&&!r.some(x=>x.n.split(' ').includes(w))&&(adaKenal(w)||(!DIAM.has(w)&&!kategori(w,ctx,'out',true)));
 const lengkap=(w,ekor)=>{const n=(ctx.orang||[]).find(x=>low(x)===w||(low(x).split(' ')[0]===w&&low(ekor).startsWith(low(x).slice(w.length))));return n?{n,p:n.length}:{n:kapital(w),p:w.length}};
 let m=s.match(/\b(?:di(?:bayarin|talangin|talangi|bayari))\s+(?:dulu\s+)?(?:(?:sama|ama|oleh|dari|dan|si|by)\s+)*([a-z]+)?/);
 if(m){const w=m[1];if(w&&nm(w)){const a=m.index+m[0].length-w.length,x=lengkap(w,s.slice(a+w.length));return{tl:'aku',who:x.n,s:s.slice(0,m.index)+' '+s.slice(a+x.p)}}return{tl:'aku',who:'',s:s.replace(/\bdi(?:bayarin|talangin|talangi|bayari)\b/,' ')}}
 m=s.match(/\b(?:bagi (?:dua|2)|patungan(?: berdua)?|split)\s+(?:(?:sama|ama|dengan|with|dan|si)\s+)*([a-z]+)/);
 if(m&&nm(m[1])){const a=m.index+m[0].length-m[1].length,x=lengkap(m[1],s.slice(a+m[1].length));return{tl:'dia',tbm:1,who:x.n,s:s.slice(0,m.index)+' '+s.slice(a+x.p)}}
 m=s.match(new RegExp('\\b'+BY+'\\b'));if(!m)return null;
 const dpn=s.slice(0,m.index),blk=s.slice(m.index+m[0].length),kb=blk.match(/^\s+(?:(?:dulu|si|buat|punya|makannya)\s+)*([a-z]+)/),wb=kb&&kb[1],kd=dpn.match(/([a-z]+)\s*$/),wd=kd&&kd[1];
 const selesai=(w,a,x)=>{const t=s.slice(0,m.index).replace(/\b(aku|saya|gue|gw|i)\s*$/,' ')+' ',e=s.slice(a+x.p);const j=jumlah(e);if(j&&/^\s*(?:rp\s*)?$/.test(e.slice(0,j.a)))return{tl:'dia',who:x.n,tb:j.v,s:t+e.slice(j.z)};return{tl:'dia',tbm:2,who:x.n,s:t+e}};
 if(wb&&nm(wb)){const a=m.index+m[0].length+kb[0].length-wb.length;return selesai(wb,a,lengkap(wb,s.slice(a+wb.length)))}
 const awal=wd&&dpn.trim().split(' ').length===1;
 if(wd&&nm(wd)&&(awal||adaKenal(wd))){const x=lengkap(wd,'');return{tl:'aku',who:x.n,s:dpn.replace(/([a-z]+)\s*$/,' ')+blk.replace(/^\s+(aku|saya|gue|gw)\b/,' ')}}
 // "bayarin makan billy 50k": nama ada setelah barangnya
 if(wb&&!AKU.test(wb)){const k=blk.trim().split(' ').filter(Boolean),i=k.findIndex((w,i)=>i>0&&adaKenal(w));if(i>0)return{tl:'dia',tbm:2,who:lengkap(k[i],'').n,s:dpn+' '+k.filter((_,j)=>j!==i).join(' ')}}
 return{tl:'dia',tbm:2,who:'',s:dpn.replace(/\b(aku|saya|gue|gw|i)\s*$/,' ')+' '+blk}}

function satu(raw,ctx){
 let s=' '+raw+' ',o={type:'out',acc:null,cat:null,note:'',ago:0};
 s=s.replace(/\b(\d+) hari (yang )?lalu\b/,(_,n)=>{o.ago=Math.min(365,+n);return' '}).replace(/\bkemarin lusa\b/,()=>{o.ago=2;return' '}).replace(/\b(kemarin|kmrn|semalam|semalem|yesterday)\b/,()=>{o.ago=1;return' '}).replace(/\b(tadi|barusan|hari ini)\b/,' ');
 const j=jumlah(s);if(!j)return null;o.amt=Math.min(999999999,j.v);s=s.slice(0,j.a)+' '+s.slice(j.z);
 const r=rekening(s,ctx);
 const pj=s.match(/\b(?:pinjamin|pinjemin|pinjamkan|minjemin|utangin|ngutangin|lent|lend)\s+(?:uang\s+)?(?:ke\s+|to\s+|si\s+)*([a-z]{2,})/)||s.match(/\b(?!aku|saya|gue|gw|bayar|bayarin|punya|i\b)([a-z]{2,})\s+(?:utang|ngutang|hutang|pinjam|pinjem|minjem|minjam|borrowed)\b/),pa=s.match(/\b(?:utang|ngutang|hutang|pinjam|pinjem|minjem|minjam|borrowed|borrow)\s+(?:uang\s+)?(?:ke|sama|dari|dan|from)\s+(?:si\s+)?([a-z]{2,})/);
 const tl=talang(s,ctx,r);
 if(tl){o.tl=tl.tl;o.who=tl.who;o.tbm=tl.tbm;o.tb=tl.tb||0;if(tl.amt)o.amt=tl.amt;s=tl.s}
 else if((pj||pa)&&!/\bbayar utang\b/.test(s)){const m=pa&&!(pj&&pj.index<pa.index&&!/utangin|pinj/.test(pj[0].split(' ')[0]))?pa:pj;o.type='loan';o.dir=m===pa?'aku':'dia';o.who=kapital(m[1]);s=s.replace(m[0],' ').replace(/\b(aku|saya|gue)\b/g,' ')}
 else if(SAVE.test(s)){o.type='save';s=s.replace(SAVE,' ')}
 else if(MOVE.test(s)&&(r.length>1||(r.length===1&&(r[0].ke||/top ?up|isi saldo|tarik|setor/.test(s))))){
  o.type='move';const ke=r.find(x=>x.ke)||(/tarik tunai/.test(s)?{a:ctx.accts.find(a=>a.kind==='cash')}:/setor tunai/.test(s)?r[0]:r.length>1?r[1]:r[0]);
  const dr=r.find(x=>x.a!==ke.a);o.to=ke.a&&ke.a.id;o.acc=dr?dr.a.id:/setor tunai/.test(s)?(ctx.accts.find(a=>a.kind==='cash')||{}).id:null;if(o.to===o.acc)o.acc=null;s=''}
 else if(IN.test(s)||/(?<!tiket )\bmasuk\s*$/.test(s)){o.type='in';s=s.replace(/\bmasuk\s*$/,' ')}
 if(o.type!=='move'&&r[0]){o.acc=r[0].a.id;s=s.replace(r[0].t,' ')}
 s=s.replace(/\b(beli|bayar|buat|untuk|for|bought|paid|habis|abis|seharga|sebesar|rp|rupiah|pakai|pake|via)\b/g,' ');
 o.note=kapital(pangkas(s)).slice(0,60);if(o.type==='out'||o.type==='in')o.cat=kategori(o.note,ctx,o.type);return o}

function parseText(str,ctx){
 let s=angka(low(str).replace(/\u00a0/g,' ').replace(/\bpaid for\b/g,'bayarin').replace(/\bpaid by\b/g,'dibayarin').replace(/\b(dibayarin|ditalangin|ditalangi|dibayari|bagi (?:dua|2)|patungan(?: berdua)?|split)\s+(?:dulu\s+)?(?:sama|ama|dan|dengan|oleh|with)\s+/g,'$1 '));
 const p=s.split(/\s*(?:[;\n+]|,(?!\d)|\.(?=\s)|\bterus\b|\blalu\b|\bdan\b|\bsama\b|\band\b)\s*/).map(x=>x.trim()).filter(Boolean),out=[];let sisa=[];
 for(const x of p){if(!jumlah(x)){sisa.push(x);continue}const o=satu([...sisa,x].join(' dan '),ctx);sisa=[];if(o)out.push(o)}
 return out}

// ---------- struk dan bukti transfer ----------
// Nama yang sering muncul sebagai logo atau di badan teks
const TOKO=[[/\btoken listrik\b|\bpln prabayar\b/i,'Token listrik','listrik'],[/\bpln\b/i,'Listrik PLN','listrik'],[/(^|[^a-z])[o0][!l1i|]\s?save\b/i,'O!Save','rumah'],[/\bindomaret\b/i,'Indomaret','rumah'],[/\balfamart\b/i,'Alfamart','rumah'],[/\balfamidi\b/i,'Alfamidi','rumah'],[/\bsuper ?indo\b/i,'Superindo','rumah'],[/\bhypermart\b/i,'Hypermart','rumah'],[/\btransmart\b/i,'Transmart','rumah'],[/\bfamily ?mart\b/i,'FamilyMart','makan'],[/\blawson\b/i,'Lawson','makan'],[/\bspbu\b|\bpertamina\b/i,'SPBU','bensin'],[/\bguardian\b/i,'Guardian','rawat'],[/\bwatsons\b/i,'Watsons','rawat']];
const KIRIM=/transfer|sending money|kirim uang|(transaksi|pembayaran|transaction|payment)\s+(berhasil|sukses|success)|bi-?fast/i,TOMBOL=/^(transaksi|transaction|simpan|bagikan|bukti|tujuan|share|see|detail|lihat|selesai|done|kembali|struk|receipt|unduh|download)\b/i;
const samar=t=>!/(rp|idr)\s?\d/i.test(t)&&KIRIM.test(t);
const BL={jan:1,feb:2,mar:3,apr:4,mei:5,may:5,jun:6,jul:7,agu:8,ags:8,agt:8,aug:8,sep:9,okt:10,oct:10,nov:11,des:12,dec:12};
const uang=line=>{const l=[],re=/(rp|idr)?[\s.:]*((?:\d{1,3}(?:\s?[.,]\s?\d{3})+|\d{3,7})(?:[.,]\d{2})?)(?!\d)/gi;let m;
 while((m=re.exec(line))){let t=m[2].replace(/\s/g,'').replace(/[.,]\d{2}$/,'');const g=/[.,]/.test(t);const v=Number(t.replace(/[.,]/g,''));const aw=m.index+m[0].indexOf(m[2]);if(aw&&/[\d]/.test(line[aw-1])&&!m[1])continue;if(v>=100&&v<1e9)l.push({v,rp:!!m[1],g})}return l};
const BUKAN=/kembali|kembalian|change|diskon|discount|hemat|voucher|ppn|pajak|\btax\b|sub ?total|admin|saldo|poin|point|no\.? ?(rek|ref|hp|trx|kartu)|rekening|referensi|npwp|telp|qty|item|biaya/i;
const JUDUL=[/(grand ?total|total ?(bayar|belanja|pembayaran|tagihan|transaksi|transfer|harga|due|debit)|jumlah ?(bayar|transfer|pembayaran|transaksi|uang))/i,/\btota[l1i]\b/i,/(nominal|jumlah|amount)/i];
function parseReceipt(text,ctx){
 const L=String(text||'').split('\n').map(x=>x.replace(/[|_~*]+/g,' ').replace(/(?<=[\d.,])[oO](?=[\d.,oO]|\b)/g,'0').trim()).filter(Boolean),o={type:'out',amt:0,note:'',cat:null,date:null,acc:null};
 cari:for(const re of JUDUL)for(let i=L.length-1;i>=0;i--){const b=L[i].match(re);if(!b||(BUKAN.test(L[i])&&!/total ?(bayar|transaksi|pembayaran)/i.test(L[i])))continue;
  let u=uang(L[i].slice(b.index));if(!u.length&&L[i+1]&&!BUKAN.test(L[i+1])&&!/[a-z]{4,}/i.test(L[i+1].replace(/idr/i,'')))u=uang(L[i+1]);if(u.length){o.amt=u[u.length-1].v;break cari}}
 // cek silang: tunai dikurangi kembalian harus sama dengan total
 const brs=re=>{const l=L.find(x=>re.test(x)),u=l?uang(l):[];return u.length?u[u.length-1].v:0},tn=brs(/^\W*(tunai|cash|bayar)\b/i),kb=brs(/^\W*(kembali|kembalian|change)\b/i);
 if(tn&&kb&&tn>kb&&tn-kb!==o.amt)o.amt=tn-kb;else if(tn&&!kb&&o.amt>tn)o.amt=tn;
 if(!o.amt){const c=L.filter(l=>!BUKAN.test(l)).flatMap(uang),k=c.filter(x=>x.rp).length?c.filter(x=>x.rp):c.filter(x=>x.g);if(k.length)o.amt=Math.max(...k.map(x=>x.v))}
 const T=L.join('\n').replace(/\b[oO](?=\d)/g,'0').replace(/(?<=\d)[oO]\b/g,'0'),krm=KIRIM.test(T);let m,y,b,d;
 if((m=T.match(/\b(\d{1,2})[\s\-\/.]*(jan|feb|mar|apr|mei|may|jun|jul|agu|ags|agt|aug|sep|okt|oct|nov|des|dec)[a-z]*[\s\-\/.,]*(\d{4}|\d{2})\b/i)))[d,b,y]=[+m[1],BL[m[2].toLowerCase()],+m[3]];
 else if((m=T.match(/\b(20\d\d)[\-\/.](\d{1,2})[\-\/.](\d{1,2})\b/)))[y,b,d]=[+m[1],+m[2],+m[3]];
 else if((m=T.match(/\b(\d{1,2})[\-\/.](\d{1,2})[\-\/.](20\d\d|\d\d)\b/)))[d,b,y]=[+m[1],+m[2],+m[3]];
 if(y){if(y<100)y+=2000;if(b>=1&&b<=12&&d>=1&&d<=31)o.date=`${y}-${String(b).padStart(2,'0')}-${String(d).padStart(2,'0')}`}
 const bersih=s=>pangkas(s.replace(/[^\p{L}\p{N}&'.,\- ]/gu,' ').replace(/\b\d{5,}\b/g,' '));
 const HD=/^(nama )?(penerima|kepada|merchant|dibayar ke|bayar ke|transfer ke|tujuan|ke|nama merchant|nama tujuan|recipient|to|paid to)\b[\s:]*/i,layak=s=>/[a-z]{3}/i.test(s)&&!TOMBOL.test(s),tk=TOKO.find(([re])=>re.test(T));
 if(tk)o.note=tk[1];
 for(let i=0;i<L.length&&!o.note;i++)if(HD.test(L[i])){let s=bersih(L[i].replace(HD,''));if(!layak(s)&&L[i+1]&&!/[a-z]{3}/i.test(s))s=bersih(L[i+1]);if(layak(s))o.note=s}
 // nama penerima biasanya tepat di atas nomor rekening
 if(!o.note&&krm)for(let i=0;i<L.length-1;i++)if(/\d[\d ]{7,}\d/.test(L[i+1])&&!/ref|id|token/i.test(L[i+1])&&/^[A-Z][A-Z .'\-]{4,}$/.test(L[i].replace(/\s+[^\s]{1,2}$/,''))){o.note=bersih(L[i].replace(/\s+[^\s]{1,2}$/,''));break}
 if(!o.note){const s=L.slice(0,6).filter(x=>!/^\d{1,2}[.:]\d{2}\b/.test(x)).map(bersih).find(x=>(x.match(/[a-z]/gi)||[]).length>=4&&/[a-z]{4}/i.test(x)&&!TOMBOL.test(x)&&!/berhasil|sukses|success|sending|transaksi|transfer|struk|receipt|tanggal|total|^j[l1i]\b|jalan|qris|pembayaran|selamat|telp|npwp/i.test(x));if(s)o.note=s}
 o.note=o.note.replace(/\s+(rp|idr)?\s*[\d.,]+$/i,'').slice(0,40);if(o.note===o.note.toUpperCase())o.note=o.note.toLowerCase().replace(/(^|[\s.])\p{L}/gu,x=>x.toUpperCase());
 const ada=id=>[id,...(GANTI[id]||[])].find(x=>ctx.cats.some(c=>c.id===x))||null;
 o.cat=kategori(o.note,ctx,'out',krm)||(tk?ada(tk[2]):null);
 if(!o.cat){const v={},boleh=krm?['listrik','internet','langganan','infaq','bensin']:null;for(const w of low(T).split(/[^a-z0-9]+/)){const id=w.length>2&&!/^(data|prime|total|item)$/.test(w)&&PETA[w];if(id&&(!boleh||boleh.includes(id)))v[id]=(v[id]||0)+1}
  const k=Object.entries(v).sort((a,b)=>b[1]-a[1])[0];if(!krm&&parseItems(text,o.amt).length>=8&&!/\bmeja\b|\btable\b|servi[cs]e|\bpb ?1\b|dine|waiter/i.test(T))o.cat=ada('rumah');else if(k)o.cat=ada(k[0])}
 o.krm=krm;return o}
// Daftar menu/barang di struk: nama, jumlah, harga
function parseItems(text,total){
 const L=String(text||'').split('\n').map(x=>x.replace(/[|_~*]+/g,' ').replace(/(?<=[\d.,])[oO](?=[\d.,oO]|\b)/g,'0').trim()).filter(Boolean),out=[];let nm='';
 let pend=null;const TUTUP=/sub ?total|\btota[l1i]\b|harga jual|grand|^jumlah|amount due|\btagihan\b/i,LEWAT=/diskon|discount|hemat|voucher|promo|ppn|pajak|\btax\b|\bpb ?1\b|servi[cs]e? ?(charge)?|layanan|admin|saldo|tunai|\bcash\b|kembali|qris|debit|npwp|telp|\bhp\b|kasir|cashier|\bmeja\b|\btable\b|\border\b|\bno\b[.: ]|struk|receipt|tanggal|\btgl\b|\bjl\b|jalan /i;
 for(const l of L){
  if(TUTUP.test(l)&&out.length)break;
  if(LEWAT.test(l)||/\b\d{1,2}[:.]\d{2}\b(?![.,]?\d)/.test(l)&&/\b\d{1,2}[\-\/.]\d{1,2}[\-\/.]\d{2,4}\b/.test(l)||/\b\d{1,2}[\-\/]\d{1,2}[\-\/]\d{2,4}\b/.test(l)){nm='';continue}
  let u=uang(l).filter(x=>x.v>=500);const k=l.match(/(\d{1,4})\s?k\s*$/i);if(!u.length&&k)u=[{v:+k[1]*1000}];
  const huruf=x=>(x.match(/[a-z]/gi)||[]).length;
  // baris "x70   900" sebelum nama barang
  const px=!nm&&l.match(/^[x×]?\s*(\d{1,3})\s*[x×]?\s+@?(?:rp)?\s*(\d{1,3}(?:[.,]\d{3})*)$/i);if(px&&/[x×]/i.test(l)){pend={q:+px[1],u:nilai(px[2])};continue}
  if(!u.length){nm=huruf(l)>=3?l:'';continue}
  const v=u[u.length-1].v,ps=[...l.matchAll(/\d{1,3}(?:\s?[.,]\s?\d{3})+|\d{3,7}/g)].filter(x=>nilai(x[0].replace(/\s/g,''))===v).pop(),l2=ps&&!k?l.slice(0,ps.index)+' ':l;let t=l2.replace(/(rp|idr)\s*(?=\d)/gi,' ').replace(/@/g,' ').replace(/\d{1,3}(?:\s?[.,]\s?\d{3})+(?:[.,]\d{2})?|\b\d{4,}\b/g,' ').replace(/(\d{1,4})\s?k\s*$/i,' '),q=1,m;
  if((m=t.match(/^\s*(\d{1,2})\s*[x×]?\s+(?=[a-z])/i))||(m=t.match(/\b(\d{1,2})\s*[x×](?![a-z])/i))||(m=t.match(/(?:^|\s)[x×]\s*(\d{1,2})\b/i))||(m=t.match(/\s(\d{1,2})\s*(?:pcs|pc|porsi)\s*$/i))||(m=t.match(/\s{3,}(\d{1,2})\s*$/))&&/\s{3,}\d{1,2}\s{2,}[\d]/.test(l)){q=+m[1]||1;t=t.replace(m[0],' ')}
  t=pangkas(t.replace(/[^\p{L}\p{N}&'.,\-\/ ]/gu,' '));if(huruf(t)<3){t=pangkas(nm.replace(/^\d{1,2}\s*[x×]?\s+/,''))}
  nm='';t=t.replace(/\b(\d{2,3})9r\b/g,'$1gr').replace(/\s+\d{4,}$/,'').replace(/\s+(rp|idr)$/i,'');if(pend){if(Math.abs(pend.q*pend.u-v)<=1)q=pend.q;pend=null}if(huruf(t)<3||(total&&v>total*1.5))continue;
  if(t===t.toUpperCase())t=t.toLowerCase().replace(/(^|\s)\p{L}/gu,x=>x.toUpperCase());out.push({n:t.slice(0,32),q:Math.min(999,q),amt:v})}
 const g=[];for(const x of out){const y=g.find(z=>z.n.toLowerCase()===x.n.toLowerCase()&&z.amt/z.q===x.amt/x.q);if(y){y.q+=x.q;y.amt+=x.amt}else g.push({...x})}
 return g.slice(0,40)}
// Kata mana dari catatan ini yang pantas diingat. Kata asing didahulukan.
function kataIngat(note,arah='out'){const P=arah==='in'?PETAM:PETA,k=low(note).split(/[^a-z0-9]+/).filter(w=>w.length>2&&!/^\d/.test(w)&&!DIAM.has(w)),asing=k.filter(w=>!cariKata(w,P));return asing.length?asing:k}
const api={samar,parseText,parseReceipt,parseItems,kategori,kataIngat};if(typeof module!=='undefined')module.exports=api;root.Parse=api;
})(typeof self!=='undefined'?self:this);
