// Mengubah kalimat ("makan 10k") dan teks struk menjadi catatan keuangan.
(function (root) {
const SAT={nol:0,satu:1,dua:2,tiga:3,empat:4,lima:5,enam:6,tujuh:7,delapan:8,sembilan:9,sepuluh:10,sebelas:11,seratus:100};
const SLANG={goceng:'5 ribu',ceban:'10 ribu',noban:'20 ribu',goban:'50 ribu',gocap:'50 ribu',seceng:'1 ribu',seribu:'1 ribu',sejuta:'1 juta'};
const KATA={
 lain:'materai meterai ongkir denda admin',
 makan:'makan makanan maem mam sarapan brunch lunch dinner breakfast meal food nasi nasgor popcorn ayam bebek ikan lele bakso baso mie mi soto sate pecel rawon rendang gudeg pentol gado ketoprak lontong lontongan bubur martabak seblak warteg warung warkop padang geprek penyet seafood resto restoran restaurant rm sushi ramen udon burger pizza steak kebab shabu suki dimsum bento katering catering prasmanan lauk sayur sup capcay kwetiau bihun pempek batagor siomay telur tahu tempe gofood grabfood shopeefood mcd mcdonald kfc hokben hokaben solaria gacoan richeese wingstop marugame yoshinoya rice chicken noodle potluck bukber takjil sahur',
 kopi:'kopi coffee cafe kafe ngafe ngopi nongkrong nongki hangout jajan jajanan snack snacks camilan cemilan ngemil boba bubble teh tea thai es dessert pudding roti bread kue cake cookies donat croissant gorengan pisang cilok cireng cimol coklat cokelat susu matcha latte americano cappuccino espresso jus juice smoothie starbucks sbux kenangan janji jiwa fore tomoro excelso chatime mixue koi haus dumdum tuku kopken gelato eskrim icecream keripik permen minum minuman aqua',
 bensin:'bensin bbm pertamax pertalite solar shell spbu pertamina fuel gasoline petrol dexlite',
 travel:'pesawat flight garuda lion citilink airasia batik sriwijaya kapal ferry travel hotel villa airbnb traveloka agoda staycation liburan holiday vacation wisata pantai kebun museum wahana dufan bagasi visa paspor oleholeh koper',
 jalan:'ojek ojol gojek goride gocar grab grabbike grabcar maxim indrive parkir parking tol toll etoll emoney busway bus damri angkot becak bajaj kereta train krl kai mrt lrt tiket ticket taksi taxi bluebird transport transportasi ongkos servis service bengkel oli ban motor mobil transjakarta rental ride stnk',
 fashion:'baju kaos kemeja celana rok dress jaket hoodie jilbab hijab kerudung sepatu shoes sandal tas dompet jam aksesoris gelang kalung cincin uniqlo hnm zara miniso clothes kacamata softlens topi sweater blazer kaus outfit fashion mukena sarung koko peci gamis kebaya',
 hadiah:'kado hadiah gift angpao angpau parsel hampers bouquet buket traktir',
 infaq:'infaq infak sedekah shodaqoh sodakoh zakat donasi donation amal wakaf qurban kurban kolekte persembahan perpuluhan sumbangan kitabisa charity fidyah',
 listrik:'listrik pln electricity',
 internet:'internet wifi indihome biznet pulsa kuota data telkomsel xl axis tri indosat smartfren byu firstmedia myrepublic roaming',
 langganan:'netflix spotify disney vidio viu wetv iqiyi youtube prime langganan subscription icloud canva chatgpt claude zoom hbo joox notion adobe',
 bioskop:'nonton movie film bioskop cinema cgv xxi cinepolis',
 rawat:'skincare makeup kosmetik lipstik lipstick cushion bedak sunscreen serum toner moisturizer facewash masker parfum perfume deodorant shampoo sampo pembalut salon barber barbershop cukur potong rambut haircut creambath smoothing nail kuku facial spa pijat massage watsons guardian sociolla obat medicine apotek apotik kimia farma dokter doctor klinik clinic hospital rs puskesmas vitamin suplemen gigi behel yoga pilates lab vaksin halodoc gym fitness bpjs',
 rumah:'osave kos kost kosan kontrakan sewa rent rumah air pdam galon gas elpiji lpg by.u laundry loundry cuci setrika iuran ipl kebersihan sampah asuransi pajak pbb perabot sapu ember lampu kasur bantal sprei water bill gas elpiji sembako beras minyak gula sabun deterjen tisu tissue groceries pasar superindo hypermart transmart carrefour lottemart indomaret indomart alfamart alfa alfamidi minimarket swalayan supermarket mart ikea ace azko household furniture piring gelas panci kompor',
 belanja:'belanja shopping shopee tokopedia tokped lazada tiktok blibli zalora olshop online ranch kkv informa paket cod mall charger casing headset earphone',
 hibur:'game games gaming steam mobile legend mlbb diamond valorant genshin roblox playstation ps konser concert festival karaoke main billiard bowling badminton futsal padel tenis renang novel komik hobi photobooth',
 keluarga:'ortu orangtua keluarga ponakan keponakan',
 cicilan:'cicilan cicil nyicil angsuran paylater spaylater gopaylater kredivo akulaku spinjam pinjol kpr leasing',
 kuliah:'kuliah kampus kampus college sekolah spp ukt buku book books print ngeprint fotokopi fotocopy fc scan jilid laminating skripsi proposal modul kursus course kelas class les bimbel seminar webinar workshop sertifikat sertifikasi toefl ielts ujian wisuda toga atk pulpen pensil spidol kertas binder gramedia laptop flashdisk mouse keyboard kerja kantor kas organisasi himpunan'};
// Kategori pengganti kalau kategori aslinya tidak ada di daftar pengguna.
const GANTI={kopi:['makan'],bensin:['jalan'],travel:['jalan'],listrik:['rumah'],internet:['rumah'],bioskop:['hibur'],langganan:['hibur'],hadiah:['belanja'],fashion:['belanja']};
const SANAK='(?:ibu|ibuk|mama|mamah|mamak|emak|umi|bunda|bapak|papa|papah|ayah|abah|ortu|orang ?tua|nenek|kakek|adik|adek|kakak|abang|anak|istri|suami|bini|keluarga|ponakan|keponakan|mertua)';
const FRASA=[[/\bphone (?:credit|data|plan)\b|\bmobile data\b/,'internet'],[/\bfuel\b/,'bensin'],[/\b(pampers?|popok|diapers|susu (formula|bayi)|kresek)\b/,'rumah'],[new RegExp('\\b(?:spp|les|sekolah|mainan|jajan|seragam|belanja|imunisasi)\\s+(?:anak|adik|adek|istri|suami)\\b'),'keluarga'],[/\b(tolak angin|antangin|imunisasi)\b/,'rawat'],[/\bbelanja (di )?(indomaret|indomart|alfamart|alfamidi|superindo|hypermart|minimarket|supermarket)\b/,'rumah'],[/\bgoogle (one|drive)\b/,'langganan'],[/\bfirst media\b/,'internet'],[/\bbunga (wisuda|ultah|nikahan|papan)\b|\b(thr|angpao|angpau) (ponakan|keponakan|art|satpam)\b|\bbagi(in)? thr\b/,'hadiah'],[/\b(cicilan|cicil|angsuran|kredit motor|paylater|spaylater|kpr)\b/,'cicilan'],[new RegExp('\\b(?:kirim|kirimin|ngirim|transfer|tf|trf|kasih|ngasih|jatah|bulanan|uang)\\s+(?:(?:uang|jajan|saku|bulanan|ke|buat|untuk)\\s+)*'+SANAK+'\\b'),'keluarga'],[/\b(ayam|daging|ikan|telur|telor|beras|cabai|cabe|bawang|sayur|sayuran|tahu|tempe|udang|bumbu)\b.*\b(sekilo|setengah kilo|\d* ?(kg|kilo)|seperempat|ikat)\b|\bbelanja (sayur|dapur|pasar|mingguan)\b|\bindomie \d+ (bungkus|dus)\b/,'rumah'],[/\b(go|grab|shopee) ?food\b/,'makan'],[/\b(top ?up|voucher|beli) (game|diamond|steam|ml)\b|\bmobile legends?\b/,'hibur'],[/\btoken listrik\b|\b(bayar|token) (listrik|pln)\b/,'listrik'],[/\bpaket (data|internet|kuota)\b/,'internet'],[/\bair (pdam|galon)\b|\bbayar (air|gas)\b|\bgas (elpiji|lpg|melon)\b|\bobat nyamuk\b/,'rumah'],[/\btiket (masuk )?(pesawat|travel|kapal|wisata|dufan|ancol|pantai|kebun|museum)\b/,'travel'],[/\btiket (kereta|bus|krl|mrt|lrt)\b/,'jalan'],[/\b(tiket|ticket) (bioskop|nonton|film|xxi|cgv|cinepolis|movie)\b/,'bioskop'],[/\b(tiket|ticket) (konser|masuk)\b/,'hibur'],[/\bpotong (rambut|poni)\b|\bcek (gigi|kesehatan|darah)\b/,'rawat'],[/\b(cuci|servis|service|ganti|tambal) (motor|mobil|oli|ban|helm)\b/,'jalan'],[/\bservis (ac|laptop|hp)\b/,'rumah'],[/\b(sewa|bayar) (kos|kost|kontrakan|rumah|kamar)\b|\bbelanja bulanan\b/,'rumah'],[/\bsewa (buku|toga)\b/,'kuliah'],[/\b(roti|kopi|teh|jus|es) [a-z]+/,'kopi'],[/\b(nasi|mie?|ayam|sate|soto) [a-z]+/,'makan'],[/\bmakan(an)? (kucing|anjing|hewan)\b|\b(pasir|litter) kucing\b/,'belanja'],[/\bpizza hut\b/,'makan'],[/\bjam tangan\b|\btas (laptop|kuliah)\b/,'fashion'],[/\buang (sumbangan|duka|kondangan)\b|\bkondangan\b/,'hadiah']];
// Pemasukan
const MASUK={lain:'refund cashback bunga balikan kembalian pengembalian dividen pencairan nemu arisan reimburse reimbursement',gaji:'gaji gajian salary payroll upah honor honorarium thr bonus tunjangan magang intern lembur shift',usaha:'usaha bisnis business jualan penjualan dagang dagangan profit laba untung omzet orderan order freelance proyek project komisi endorse endorsement jasa klien client fee ngajar les narik ngojek ngojol tip tips pelunasan invoice termin jual laku royalti desain website pendapatan penghasilan pemasukan warung toko setoran cuan closing panen bayaran',hadiah:'hadiah kado gift angpao angpau dikasih pemberian menang undian lomba',kiriman:'kiriman kirimin saku uangsaku beasiswa nafkah'};
const IN=/\b(penjualan|omzet|profit|laba|komisi|hasil jualan|hasil usaha|dibayar klien|gaji|gajian|terima|dapat|dapet|bonus|kiriman|dikasih|dikirim|dikirimin|cair|refund|cashback|thr|beasiswa|pemasukan|uang masuk|fee masuk|honor|salary|payroll|received|income|allowance|insentif|dividen|reimburse|reimbursement|dibayar|ditransfer|lembur|orderan|narik|ngojek|ngojol|pelunasan|termin|royalti|pendapatan|penghasilan|upah|tunjangan|pencairan|cuan|nafkah|nemu|menang|laku(?=\s*$)|balikan|kembalian|pengembalian|pesangon|closing|closingan)\b|^\s*(jual|jualin|jualan|hasil|shift|tips?|fee|invoice|bayaran|transferan|angpao|angpau|laku)\b|\bsetoran (warung|toko|outlet|jualan|kios|reseller|penjualan)\b|\bbunga (bank|deposito|tabungan|rekening|obligasi)\b|\bhadiah (undian|lomba|juara|doorprize|giveaway)\b|\bdp (klien|client|project|proyek|desain|design|logo|website|web|jasa|foto|video|konten)\b|\b(uang|jatah) (saku|jajan|bulanan)\b/;
// kata yang mirip pemasukan tetapi sebenarnya uang keluar
const GAJIORANG='\\b(?:gaji|gajian|upah|tunjangan|bonus|lembur|honor) (?:buat |untuk )?(?:art|pembantu|supir|sopir|tukang|kuli|karyawan|karyawati|pegawai|satpam|babysitter|suster|nanny|pengasuh|anak buah)\\b';
const BUKANIN=new RegExp('\\b(?:kasih|ngasih|kirim|ngirim|bayar|beli|buat|untuk)\\b(?!\\s*$)|\\b(?:tip|tips) (?:driver|abang|supir|sopir|kurir|gojek|grab|ojol|waiter|mbak|mas)\\b|\\b(?:uang|jatah) (?:saku|jajan|bulanan) (?:buat |untuk |ke )?'+SANAK+'\\b|\\b(?:orderan|hasil) (?:shopee|tokopedia|tokped|tiktok|lazada|gofood|grabfood|shopeefood|lab|tes)\\b|\\bpelunasan (?:kos|kost|kontrakan|motor|mobil|rumah|kpr|cicilan|hp|utang|villa|hotel)\\b|\\bfee (?:admin|transfer|bank)\\b|\\bbayaran (?:sekolah|spp|kos|kost|kontrakan|les|kuliah|ukt|arisan|listrik|air|wifi)\\b|\\b(?:thr|angpao|angpau|angpaw) (?:'+SANAK+'|art|satpam|karyawan|pegawai|tukang|supir|sopir|pembantu)\\b|\\bbagi(?:in|-bagi| bagi)? (?:thr|angpao|angpau)\\b|\\btransferan ke\\b|\\bmodal\\b|^\\s*(?:admin|biaya|ongkir|servis|service|parkir)\\b|'+GAJIORANG+'');
// "mama transfer 2jt" dan "dari mama 400rb" adalah uang masuk; "transfer mama 500rb" uang keluar
const DARISANAK=new RegExp('^\\s*(?:dari|from)\\s+(?:si\\s+)?([a-z]{2,})\\s*$|^\\s*([a-z]{2,})\\s+(?:transfer|tf|trf|kirim|kirimin|ngirim|ngirimin|kasih|ngasih|nransfer|transferin)(?:\\s+uang)?\\s*$'),KSANAK=new RegExp('^'+SANAK+'$');
const DARI=new RegExp('\\bdari\\s+(?:si\\s+)?(?:'+SANAK+'|oma|opa|eyang|tante|om|paman|bibi|budhe|pakde|bude|pacar|suamiku|istriku)\\s*$|\\b(?:dikasih|dikirim|dikirimin|ditransfer|transferan|nafkah)\\s+(?:dari\\s+)?'+SANAK+'\\b');
const TRANSUM=/\b(flazz|brizzi|tap ?cash|e-?money|jakcard|jaklingko|kmt|e-?toll|mega ?cash)\b/;
const SAVE=/\b(nabung|menabung|tabung|sisihkan|sisihin|menyisihkan|save|saving|savings)\b/;
const TOPUP=/\b(top ?up|topap|isi saldo|ngisi|isi|tambah saldo)\b/,TARIK=/\b(tarik|narik|ambil) (tunai|cash|atm|uang)\b/,SETOR=/\bsetor (tunai|cash|uang)\b/,MOVE=/\b(pindah|pindahin|pindahkan|mindahin|top ?up|topap|isi|ngisi|tambah saldo|transfer|tf|trf|(?:tarik|narik|ambil) (?:tunai|cash|atm|uang)|setor (?:tunai|cash|uang))\b/;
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
const PETA=Object.create(null),PETAM=Object.create(null);for(const id in KATA)for(const w of KATA[id].split(' '))PETA[w]??=id;for(const id in MASUK)for(const w of MASUK[id].split(' '))PETAM[w]??=id;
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
const LAIN={'e-money':['emoney','e money','etoll','e-toll'],'gopay':['go pay','gopey'],'shopeepay':['shopee pay','spay'],'linkaja':['link aja'],'tapcash':['tap cash'],'spaylater':['shopee paylater','shopee pay later','spay later','spaylatter'],'gopay later':['gopaylater','gopay paylater'],'bank jago':['jago'],'seabank':['sea bank']};
const lain=(a,ctx)=>{const l=[...(LAIN[low(a.inst)]||[])];if(a.kind==='cc'){const b=low(a.inst).replace(/^kartu kredit\s*/,'');if(b&&/^kartu kredit/.test(low(a.inst)))l.push('cc '+b,'kartu kredit '+b,'credit card '+b,b+' cc');if(ctx.accts.find(x=>x.kind==='cc')===a)l.push('cc','kartu kredit','credit card','paylater')}return l};
function rekening(s,ctx){
 const l=[];for(const a of ctx.accts){const nm=new Set([low(a.inst),low(a.name),...lain(a,ctx)].filter(x=>x&&x.length>1));if(a.kind==='cash')['cash','tunai','kes'].forEach(x=>nm.add(x));
  for(const n of nm){const m=s.match(new RegExp('(?:\\b(?:pakai|pake|via|dari|dr|lewat|ke|di|with|using|from|to)\\s+)?(?<![a-z0-9])'+rx(n)+'(?![a-z0-9])'));if(m)l.push({a,i:m.index,t:m[0],ke:/^(ke|to)\s/.test(m[0]),n})}}
 l.sort((x,y)=>x.i-y.i||y.t.length-x.t.length);const seen=new Set();return l.filter(x=>!seen.has(x.a.id)&&!l.some(y=>y!==x&&y.n.length>x.n.length&&y.n.includes(x.n))&&seen.add(x.a.id))}

// siapa menalangi siapa: "bayarin billy makan 50k", "billy bayarin makan 50k", "makan 50k dibayarin billy"
const BY='(?:bayarin|talangin|nalangin|talangi|nalangi)',AKU=/^(aku|saya|gue|gw|i|me|my|punyaku|dulu|dong|ya)$/;
// nama panggilan yang umum, supaya "bayarin andi parkir" langsung dikenali walau Andi belum pernah dicatat
const NAMA=new Set('adi aditya agung agus ahmad ainun aji akbar alfi alif alya amalia amel amelia amir ana anas andi andika andini andre andri andrian angga anggi anggun anisa anita anto antok anton ardi ari arief ariel arif arya asep astrid aulia ayu bagas bagus bambang bayu beni benny billy bima bobby boby budi caca cahya candra chandra cindy citra clara dadang danang dani daniel danu david dea dedi dedy deni denny desi devi dewa dewi dhea dian diana dicky dika diki dimas dina dinda dini dita dito dodi doni donny dwi edi edo eka elsa emma erik erna erwin eva evan fadil fadli fahmi fahri faisal fajar fani farah farhan fatimah febri feri ferry fikri fina firman fitri gilang gita grace guntur hadi hana hani hanif haris hasan hendra hendri heri herman hesti ian icha ida ika ikhsan ilham imam iman indra irfan irma irwan ivan iwan jihad jihan joko jono julia kadek karin karina kevin kiki kirana komang laila lala leni lestari lia lidya lina linda lisa lukman lulu made maya melisa michael mila mira muhammad nabila nadia nadya nana nanang nanda naufal nia nico niken nina nisa nita nopal nova novi nur nurul oki okta olivia panji prabowo pras putra putri putu rafi rahma rahmat raka rama rani rara ratna rendi reni reno reza rian riana ricky rifki riko rina rini rio risa riska rizal rizka rizki rizky robi roby romi roni rosa rudi rully salma salsa sandi sandy santi sari sasa satria septi shinta sinta siska siti slamet sofia sri steven suci sulis surya susi syifa tania tari tasya taufik teguh tia tika tina titin tomi tommy toni tono tri tyas udin umar uni vania vera vina vino wahyu wati wawan widi widya wira wisnu wulan yani yanti yanto yoga yogi yuda yudha yudi yuli yulia yuni yusuf zahra zaki'.split(' '));
function talang(s,ctx,r){
 const kenal=(ctx.orang||[]).map(low),adaKenal=w=>kenal.some(n=>n===w||n.split(' ')[0]===w),nm=w=>!!w&&w.length>1&&!/\d/.test(w)&&!AKU.test(w)&&!r.some(x=>x.n.split(' ').includes(w))&&(adaKenal(w)||NAMA.has(w)||new RegExp('^'+SANAK+'$').test(w)||(!DIAM.has(w)&&!kategori(w,ctx,'out',true)));
 const lengkap=(w,ekor)=>{const n=(ctx.orang||[]).find(x=>low(x)===w||(low(x).split(' ')[0]===w&&low(ekor).startsWith(low(x).slice(w.length))));return n?{n,p:n.length}:{n:kapital(w),p:w.length}};
 let m=s.match(/\b(?:di(?:bayarin|talangin|talangi|bayari))\s+(?:dulu\s+)?(?:(?:sama|ama|oleh|dari|dan|si|by)\s+)*([a-z]+)?/);
 if(m){const w=m[1];if(w&&nm(w)){const a=m.index+m[0].length-w.length,x=lengkap(w,s.slice(a+w.length));return{tl:'aku',who:x.n,s:s.slice(0,m.index)+' '+s.slice(a+x.p)}}return{tl:'aku',who:'',s:s.replace(/\bdi(?:bayarin|talangin|talangi|bayari)\b/,' ')}}
 m=s.match(/\b(?:bagi (?:dua|2)|patungan(?: berdua)?|split)\s+(?:(?:sama|ama|dengan|with|dan|si)\s+)*([a-z]+)/);
 if(m&&nm(m[1])&&(adaKenal(m[1])||!PETA[m[1]])){const a=m.index+m[0].length-m[1].length,x=lengkap(m[1],s.slice(a+m[1].length));return{tl:'dia',tbm:1,who:x.n,s:s.slice(0,m.index)+' '+s.slice(a+x.p)}}
 m=s.match(new RegExp('\\b'+BY+'\\b'));if(!m)return null;
 const dpn=s.slice(0,m.index),blk=s.slice(m.index+m[0].length),kb=blk.match(/^\s+(?:(?:dulu|si|buat|punya|makannya)\s+)*([a-z]+)/),wb=kb&&kb[1],kd=dpn.match(/([a-z]+)\s*$/),wd=kd&&kd[1];
 const selesai=(w,a,x)=>{const t=s.slice(0,m.index).replace(/\b(aku|saya|gue|gw|i)\s*$/,' ')+' ',e=s.slice(a+x.p);const j=jumlah(e);if(j&&/^\s*(?:rp\s*)?$/.test(e.slice(0,j.a)))return{tl:'dia',who:x.n,tb:j.v,s:t+e.slice(j.z)};return{tl:'dia',tbm:2,who:x.n,s:t+e}};
 if(wb&&nm(wb)){const a=m.index+m[0].length+kb[0].length-wb.length;return selesai(wb,a,lengkap(wb,s.slice(a+wb.length)))}
 const awal=wd&&dpn.trim().split(' ').length===1;
 if(wd&&nm(wd)&&(awal||adaKenal(wd))){const x=lengkap(wd,'');return{tl:'aku',who:x.n,s:dpn.replace(/([a-z]+)\s*$/,' ')+blk.replace(/^\s+(aku|saya|gue|gw)\b/,' ')}}
 // "bayarin makan billy 50k": nama ada setelah barangnya
 if(wb&&!AKU.test(wb)){const k=blk.trim().split(' ').filter(Boolean),i=k.findIndex((w,i)=>i>0&&adaKenal(w));if(i>0)return{tl:'dia',tbm:2,who:lengkap(k[i],'').n,s:dpn+' '+k.filter((_,j)=>j!==i).join(' ')}}
 return{tl:'dia',tbm:2,who:'',s:dpn.replace(/\b(aku|saya|gue|gw|i)\s*$/,' ')+' '+blk}}

// "bca ke gopay" padahal BCA belum ada di Dompet
function antar(t,r,ctx){const x=low(t).replace(/\b(dari|dr|ke|saldo|uang|duit|bank|transfer|tf|trf|pindah|pindahin|pindahkan|mindahin|top ?up|topap|isi|ngisi|via|pakai|pake)\b/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();if(!x||!/\b(ke|dari|dr|via|pakai|pake)\b/.test(low(t)+' '+low(r.t)))return null;const n=(ctx.inst||[]).find(i=>low(i)===x||low(i).replace(/^bank /,'')===x||(x==='shopee'&&i==='ShopeePay'));if(!n)return null;const ke=/^\s*ke\b/.test(r.t)||(!/^\s*(dari|dr|via|pakai|pake)\b/.test(r.t)&&/\b(dari|dr|via|pakai|pake)\b/.test(low(t)));return{n,ke}}
const TRAKTIR=/\bditraktir(?:in)?\b|\b(?:dapet|dapat|dikasih|kena)\s+traktiran\b|\btreated by\b/;
function satu(raw,ctx){
 let s=' '+raw+' ',o={type:'out',acc:null,cat:null,note:'',ago:0};
 s=s.replace(/\b(\d+) hari (yang )?lalu\b/,(_,n)=>{o.ago=Math.min(365,+n);return' '}).replace(/\bkemarin lusa\b/,()=>{o.ago=2;return' '}).replace(/\b(kemarin|kmrn|semalam|semalem|yesterday)\b/,()=>{o.ago=1;return' '}).replace(/\b(tadi|barusan|hari ini)\b/,' ');
 // cicilan kartu: "cicil 12x", "12x"
 s=s.replace(/\b(?:di)?(?:cicil(?:an)?|nyicil|tenor)\s+(\d{1,2})\s*(?:x|kali|bulan|bln)\b|\b(\d{1,2})x\b/,(m,a,b)=>{const n=+(a||b);if(n<2||n>36)return m;o.cicil=n;return' '});
 // biaya admin yang ditulis bersama nominal utama
 {const m=s.match(/\b(?:biaya(?: admin| transfer| adm)?|admin|adm)\s+(?:rp\s*)?(\d[\d.,]*)\s*(k|rb|ribu)?(?![a-z0-9])/);if(m){const v=nilai(m[1].replace(/[.,]$/,''))*(KALI[m[2]]||1),r=s.replace(m[0],' ');if(v>=100&&v<=1e5&&jumlah(r)){o.fee=v;s=r}}}
 const j=jumlah(s);if(!j)return null;o.amt=Math.min(999999999,j.v);s=s.slice(0,j.a)+' '+s.slice(j.z);
 const r=rekening(s,ctx),polos=()=>{let t=s;r.forEach(x=>{t=t.replace(x.t,' ')});return t},H=ctx.hutang||{dia:[],aku:[]},siapaH=(d,w)=>w&&H[d].find(n=>low(n)===w||low(n).split(' ')[0]===w);
 // orang membayar utangnya, atau aku membayar utangku
 {const t=polos().trim().replace(/\s+/g,' '),a=t.match(/^(?:si )?([a-z]+)(?: [a-z]+)? (?:udah |sudah )?(?:bayar|byr|nyicil|cicil|balikin|kembaliin|lunasin|lunas|transfer|tf|ganti|gantiin)(?: utang(?:nya)?)?$/),b=t.match(/^(?:bayar|byr|balikin|kembaliin|lunasin|nyicil|cicil|transfer|tf|ganti)(?: utang)?(?: ke| sama)?(?: si)? ([a-z]+)(?: [a-z]+)?$/),x=a&&siapaH('dia',a[1]),y=b&&siapaH('aku',b[1]),z=!x&&b&&siapaH('dia',b[1])&&/utang/.test(t)?null:null;
  if(x||y){o.type='lpay';o.who=x||y;o.dir=x?'dia':'aku';if(r[0])o.acc=r[0].a.id;return o}}
 {const m=polos().trim().replace(/\s+/g,' ').match(/^(?:si )?([a-z]+) (?:udah |sudah )?(?:balikin|kembaliin|bayar utang|bayar hutang|lunasin utang)(?: (?:uang|duit|utang|hutang)(?:nya|ku)?)?$/);if(m&&!AKU.test(m[1])&&(NAMA.has(m[1])||(ctx.orang||[]).some(n=>low(n).split(' ')[0]===m[1])||new RegExp('^'+SANAK+'$').test(m[1]))){o.type='in';o.note=kapital(m[1])+' balikin uang';o.cat='lain';if(r[0])o.acc=r[0].a.id;return o}}
 // aku utang ke Andi lalu "beliin andi makan 30rb": itu bayar utang, bukan hadiah
 s=s.replace(/\b(?:beliin|jajanin)\s+(?:si\s+)?([a-z]+)/,(m,w)=>siapaH('aku',w)?'bayarin '+w:m).replace(/^\s*(?:si\s+)?([a-z]+)\s+(?:beliin|jajanin)\b/,(m,w)=>(ctx.orang||[]).some(n=>low(n).split(' ')[0]===w)?w+' bayarin':m);
 // "isi pertalite 30rb pake ovo" itu beli bensin, bukan isi saldo
 s=s.replace(/\b(?:ngisi|isi)\s+(?:ulang\s+)?(?=(?:bensin|bbm|pertalite|pertamax|solar|dexlite|galon|gas|angin|token|pulsa|kuota|paket|tinta|toner|oli|freon)\b)/,'beli ');
 const cc=r.find(x=>x.a.kind==='cc'),kartu=r.find(x=>x.a.sekali);
 // bayar tagihan kartu kredit atau paylater: uangnya pindah, bukan belanja lagi
 if(/\b(bayar|byr|lunasin|pelunasan|tagihan|pay)\b/.test(s)){const t=polos().replace(/\b(bayar|byr|lunasin|pelunasan|tagihan|pay|bulan|ini|untuk|buat|ke|dari|kartu|kredit)\b/g,' ').trim();
  if(!t&&cc){const d=r.find(x=>x.a!==cc.a);o.type='move';o.to=cc.a.id;o.acc=d?d.a.id:null;return o}}
 // kartu transum yang dihitung saat top up
 if(TOPUP.test(s)&&(kartu||(TRANSUM.test(s)&&!r.some(x=>TRANSUM.test(x.n))))){const n=kartu?kartu.a.name:(s.match(TRANSUM)||[''])[0],d=r.find(x=>x!==kartu);o.note=kapital('top up '+n);o.kartu=kartu?kartu.a.id:'';o.acc=d?d.a.id:null;o.besar=1;o.cat=kategori('transjakarta',{...ctx,tx:[],ingat:{}},'out');return o}
 s=s.replace(/\bdipinj[ae]m(?:in|i|kan)?\s+(?:uang\s+|duit\s+)?(?:sama\s+|oleh\s+|dari\s+)?(?=[a-z]{2,})/,'pinjam dari ').replace(/^\s*kasbon\b(?:\s+(?:di\s+|ke\s+)?(?:kantor|bos|toko))?/,'pinjam dari kantor').replace(/\bpinj[ae]m\s+(?:uang|duit)\s+(?!ke\b|sama\b|dari\b|buat\b|untuk\b)(?=[a-z]{3,}\s*$)/,'pinjam dari ').replace(new RegExp('^\\s*pinj[ae]m\\s+(?='+SANAK+'\\s*$)'),'pinjam dari ').replace(/^\s*ngutang\s+(?:di\s+|ke\s+)?(warung|toko|kantin|warteg)\s*$/,'belanja $1 dibayarin $1');
 const pj=s.match(/\b(?:pinjamin|pinjemin|pinjamkan|minjemin|minjamin|utangin|ngutangin|lent|lend)\s+(?:uang\s+)?(?:ke\s+|to\s+|si\s+)*([a-z]{2,})/)||s.match(/\b(?!aku|saya|gue|gw|bayar|bayarin|punya|i\b)([a-z]{2,})\s+(?:utang|ngutang|hutang|pinjam|pinjem|minjem|minjam|borrowed)\b/),pa=s.match(/\b(?:utang|ngutang|hutang|pinjam|pinjem|minjem|minjam|borrowed|borrow)\s+(?:(?:uang|duit)\s+)?(?:ke|sama|dari|dan|from)\s+(?:si\s+)?([a-z]{2,})/);
 const tl=talang(s,ctx,r),pasang=r.length>1&&r[1].ke&&!polos().replace(MOVE,' ').replace(/\b(dari|dr|ke|saldo|uang|duit)\b/g,' ').trim();
 if(tl){o.tl=tl.tl;o.who=tl.who;o.tbm=tl.tbm;o.tb=tl.tb||0;if(tl.amt)o.amt=tl.amt;s=tl.s}
 else if(TRAKTIR.test(s)){o.gratis=1;o.who=(m=>m&&(NAMA.has(m[1])||(ctx.orang||[]).some(n=>low(n).split(' ')[0]===m[1])||new RegExp('^(?:'+SANAK+'|bos|kantor)$').test(m[1]))?kapital(m[1]):'')(s.match(/\b(?:ditraktir(?:in)?|treated by|traktiran)\s+(?:(?:sama|ama|oleh|dari|si|dan)\s+)*([a-z]+)/))}
 else if((pj||pa)&&!/\bbayar utang\b/.test(s)){const m=pa&&!(pj&&pj.index<pa.index&&!/utangin|pinj/.test(pj[0].split(' ')[0]))?pa:pj;o.type='loan';o.dir=m===pa?'aku':'dia';o.who=kapital(m[1]);s=s.replace(m[0],' ').replace(/\b(aku|saya|gue)\b/g,' ')}
 else if(SAVE.test(s)){o.type='save';s=s.replace(SAVE,' ')}
 else if(TARIK.test(s)||SETOR.test(s)){const st=SETOR.test(s),k=(ctx.accts.find(a=>a.kind==='cash')||{}).id,d=r.find(x=>x.a.kind!=='cash');o.type='move';o.acc=st?k:d?d.a.id:null;o.to=st?(d?d.a.id:ctx.bank||null):k;s=''}
 else if(r.length===1&&antar(polos(),r[0],ctx)){const x=antar(polos(),r[0],ctx);o.type='move';o[x.ke?'to':'acc']=r[0].a.id;o.butuh='akun:'+x.n;s=''}
 else if(pasang||(MOVE.test(s)&&(r.length>1||(r.length===1&&(r[0].ke||TOPUP.test(s)))))){
  o.type='move';const asal=x=>/^(dari|dr|pakai|pake|via|lewat|from|using|with)\s/.test(x.t),ke=r.find(x=>x.ke)||(r.length>1&&TOPUP.test(s)?r.find(x=>!asal(x)):null)||(r.length>1?r[1]:r[0]);
  const dr=r.find(x=>x.a!==ke.a);o.to=ke.a.id;o.acc=dr?dr.a.id:null;s=''}
 else{const t=polos(),m=t.match(DARISANAK),w=m&&(m[1]||m[2]),n=low(t).replace(/\s+/g,' ').trim(),g=ctx.ingat||{},kt=n.split(/[^a-z0-9]+/).filter(x=>x.length>2),dulu=(ctx.tx||[]).slice().reverse().find(x=>(x.type==='in'||x.type==='out')&&!x.adj&&!x.bill&&x.note&&low(x.note)===n);
  const orang=w&&(KSANAK.test(w)||(ctx.orang||[]).some(x=>low(x)===w||low(x).split(' ')[0]===w)),bl=kt.some(x=>(g.in||{})[x]&&!(g.out||{})[x]&&!PETA[x]);
  if(dulu)o.type=dulu.type;else if(orang||(DARI.test(t.trim())&&!BUKANIN.test(t.replace(/\b(uang|jatah) (saku|jajan|bulanan|belanja) (?=dari)/,' ')))){o.type='in';o.sanak=1}else if(!BUKANIN.test(t)&&(IN.test(t)||/(?<!tiket )\bmasuk\s*$/.test(t)||bl))o.type='in';else if(IN.test(t)&&!new RegExp(GAJIORANG).test(t)&&/\b(dibayar|cair|cashback|refund|gaji|gajian)\b/.test(t)&&!/^\s*(bayar|kasih|beli|kirim)\b/.test(t))o.type='in';
  if(o.type==='in')s=s.replace(/\bmasuk\s*$/,' ')}
 if(o.type!=='move'&&r[0]){o.acc=(o.type==='out'&&cc||r[0]).a.id;s=s.replace((o.type==='out'&&cc||r[0]).t,' ')}
 if(o.type==='out'&&!cc&&/\b(kartu kredit|credit card|cc|paylater)\b/.test(s)&&!/\bbayar\b.*\b(kartu kredit|cc|paylater)\b/.test(s))o.butuh='cc';
 s=s.replace(/\b(beli|bayar|buat|untuk|for|bought|paid|habis|abis|seharga|sebesar|rp|rupiah|pakai|pake|via)\b/g,' ');if(o.butuh)s=s.replace(/\b(kartu kredit|credit card|cc)\b/,' ');
 o.note=kapital(pangkas(s)).slice(0,60);if(o.type==='out'||o.type==='in')o.cat=kategori(o.note,ctx,o.type)||(o.sanak&&ctx.icats.some(c=>c.id==='kiriman')?'kiriman':null);return o}

// "kopi 1 5rb gorengan 3 6rb": beberapa barang dalam satu kalimat
function pecah(x){
 if(/\b(bagi|patungan|split|(?:di)?(?:bayarin|talangin)|utang|pinjam|pinjem|pinjemin|minjem|transfer|tf|pindah|top ?up|topup|isi|ditraktir|admin|biaya|diskon|dp|sisa|kembali|kembalian|total|jadi|cashback|promo|cicil)\b/.test(x))return[x];
 const l=[...x.matchAll(/(?:rp\.?\s*)?\d+(?:[.,]\d+)*\s*(?:ribu|rbu|rb|juta|jt|k)(?![a-z0-9])/g)];if(l.length<2)return[x];const o=[];let a=0;
 for(const m of l){const t=x.slice(a,m.index);if(!/[a-z]{2,}/.test(t))return[x];o.push(t.replace(/\s+\d{1,2}\s*$/,' ')+m[0]);a=m.index+m[0].length}
 if(/[a-z]{2,}/.test(x.slice(a)))o[o.length-1]+=x.slice(a);return o.map(t=>t.trim())}

const INGGRIS=[[/\b(?:withdraw|withdrew|take out|took out)(?: (?:some )?cash)?\b/g,'tarik tunai'],[/\b([a-z]+) (?:paid|pays|gave|sent) (?:me )?back\b/g,'$1 balikin'],[/\b(?:pay|paid) back ([a-z]+)\b/g,'bayar utang $1'],[/\bgas\b/g,'fuel'],[/\b(freelance|client|project|invoice) (?:payment|paid)\b/g,'fee $1']];
function parseText(str,ctx){
 str=String(str??'').replace(/(\d+(?:[.,]\d+)?)\s?(?:m|mio|million|milyar|miliar|mil)(?![a-z0-9²])/gi,(z,n,i,t)=>{if(/^\d+(?:[.,]\d+)?\s?m$/i.test(z)&&/\d/.test(t.slice(0,i)+t.slice(i+z.length)))return z;const k=/^(\d+(?:[.,]\d+)?)\s?(.*)$/i.exec(z)[2].toLowerCase(),j=ctx.en||/^(mio|million|mil)$/.test(k)?1:1000;const v=Number(n.replace(',','.'))*j;return v>=1e5?z:String(v).replace('.',',')+'jt'});
 if(ctx.en)for(const[a,b]of INGGRIS)str=str.replace(new RegExp(a.source,'gi'),b);
 let s=angka(low(str).replace(/!+\s*$/,'').replace(/\u00a0/g,' ').replace(/\bpaid for\b/g,'bayarin').replace(/\bpaid by\b/g,'dibayarin').replace(/\b(?:(?:aku|saya|gue|gw)\s+)?(?:dibeliin|dibelikan|dijajanin)\b/g,'dibayarin').replace(/\bnitip\s+(?!uang\b|duit\b)([a-z]+)\s+(?:beliin|beli)\b/g,'dibayarin $1').replace(/\b(dibayarin|bayarin)\s+(?:(?:sama|ama|oleh)\s+)?(?:temen|teman|tmn|tmen)(?:ku|\s+(?:saya|aku|gue|gw))?(?=\s|$)/g,'$1').replace(/\s*,?\s*\b(?:(?:buat|biar|sekalian|itung2|itung-itung)\s+)?(?:di)?(?:potong|motong|kurangin|ngurangin)\s+(?:p?i?utang|hutang)(?:nya|ku)?\b/g,' ').replace(/\b(?:(?:aku|saya|gue|gw)\s+)?nitip\s+(?:(?:ke|sama|ama)\s+)(?!(?:uang|duit)\b)([a-z]+)\s+(?:beliin\s+|beli\s+)?/g,'dibayarin $1 ').replace(/\b(?:(?:aku|saya|gue|gw)\s+)?nitip\s+(?!uang\b|duit\b|salam\b)(?:beliin\s+|beli\s+)?([a-z0-9 .,]+?)\s+(?:ke|sama|ama)\s+([a-z]+)\b/g,'$1 dibayarin $2').replace(/(^|[,;\n+]\s*)(?!aku\b|saya\b|gue\b|gw\b)([a-z]{2,})\s+nitip\s+(?!uang\b|duit\b|salam\b)(?:(?:di)?beliin\s+|beli\s+)?/g,'$1bayarin $2 ').replace(/\b(dibayarin|ditalangin|ditalangi|dibayari|bagi (?:dua|2)|patungan(?: berdua)?|split)\s+(?:dulu\s+)?(?:sama|ama|dan|dengan|oleh|with)\s+/g,'$1 '));
 s=s.replace(/\b(bagi (?:dua|2)|patungan|split)\s+((?!sama\b|dan\b)[a-z][a-z ]{1,28}?)\s+(?:sama|ama|bareng|dengan|dan|with)\s+([a-z]+)\b/g,(m,a,b,w)=>NAMA.has(w)||(ctx.orang||[]).some(n=>low(n).split(' ')[0]===w)?`${a} ${w} ${b}`:m);
 const p=s.split(/\s*(?:[;\n+]|,(?!\d)|\.(?=\s)|\bterus\b|\blalu\b|\bdan\b|\bsama\b|\band\b)\s*/).map(x=>x.trim()).filter(Boolean).flatMap(pecah),out=[];let sisa=[];
 for(const x of p){if(!jumlah(x)){sisa.push(x);continue}const o=satu([...sisa,x].join(' dan '),ctx);sisa=[];if(o)out.push(o)}
 // yang ditraktir tidak mengurangi uang. Kalau ada barang lain di kalimat yang sama, cukup itu yang dicatat
 const bayar=out.filter(o=>!o.gratis);return bayar.length?bayar:out.slice(0,1)}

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
 else if((m=T.match(/\b(\d{1,2})[\/\-](\d{1,2})\s+\d{1,2}[:.]\d{2}\b/))){[d,b]=[+m[1],+m[2]];const n=new Date();y=n.getFullYear();if(new Date(y,b-1,d)>n)y--}
 if(y){if(y<100)y+=2000;if(b>=1&&b<=12&&d>=1&&d<=31)o.date=`${y}-${String(b).padStart(2,'0')}-${String(d).padStart(2,'0')}`}
 const bersih=s=>pangkas(s.replace(/[^\p{L}\p{N}&'.,\- ]/gu,' ').replace(/\b\d{5,}\b/g,' '));
 const HD=/^(?:(?:nama|rekening|akun)\s+)?(penerima|penyedia jasa|pemilik rekening|dikirim ke|ditransfer ke|pembayaran ke|kepada|merchant|dibayar ke|bayar ke|transfer ke|tujuan|ke|nama merchant|nama tujuan|recipient|to|paid to)\b[\s:]*/i,layak=s=>/[a-z]{3}/i.test(s)&&!TOMBOL.test(s),tk=TOKO.find(([re])=>re.test(T));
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
// ---------- bukti transaksi yang dibagikan dari aplikasi bank ----------
const SUMBER=[[/jago/,'Jago'],[/bcadigital|\bblu\b/,'blu'],[/com\.bca|mybca|m-bca|klikbca|bca mobile/,'BCA'],[/bmri|bankmandiri|\blivin/,'Mandiri'],[/gopay|gojek/,'GoPay'],[/\bovo\b/,'OVO'],[/id\.dana/,'DANA'],[/shopee/,'ShopeePay'],[/bankbke|seabank/,'SeaBank'],[/\bbni\b|wondr/,'BNI'],[/brimo|co\.bri\b/,'BRI'],[/jenius/,'Jenius'],[/bsi\.|byond|bankbsi|syariahmandiri/,'BSI'],[/linkaja/,'LinkAja']];
const DOMPET=[[/go-?\s?pay/i,'GoPay'],[/\bovo\b/i,'OVO'],[/\bdana\b/i,'DANA'],[/shopee\s?pay/i,'ShopeePay'],[/link\s?aja/i,'LinkAja'],[/astra\s?pay/i,'AstraPay'],[/\bflazz\b/i,'Flazz'],[/e-?money/i,'e-money'],[/\bbrizzi\b/i,'Brizzi'],[/tap\s?cash/i,'TapCash'],[/jak\s?card/i,'JakCard']];
const sumber=t=>SUMBER.find(([re])=>re.test(low(t)))?.[1]||'';
function bukti(text,dari,ctx){
 const o=parseReceipt(text,ctx),T=String(text||''),L=T.split('\n').map(x=>x.replace(/[|_~*]+/g,' ').trim()).filter(Boolean),nil=re=>{for(let i=0;i<L.length;i++){if(!re.test(L[i]))continue;let u=uang(L[i].replace(re,' '));if(!u.length&&L[i+1]&&!/[a-z]{4,}/i.test(L[i+1]))u=uang(L[i+1]);if(u.length)return u[u.length-1].v}return 0};
 const cari=sumber;o.dari=cari(dari)||cari(T.replace(/^.*\b(ke|penerima|tujuan)\b.*$/gim,' '));
 // nominal pokok dan biaya admin: "Nominal 25.000, Biaya 2.500, Total 27.500"
 const pokok=nil(/^(?:nominal|jumlah|amount)(?:\s+(?:transfer|top\s?up|transaksi|pembayaran|uang))?/i),biaya=nil(/^(?:biaya|admin|fee)(?:\s+(?:admin(?:istrasi)?|transaksi|transfer|layanan))?/i),total=nil(/^(?:grand\s+)?total(?:\s+(?:transaksi|transfer|bayar|pembayaran|debit))?/i);
 o.fee=pokok&&biaya&&biaya<=2e4&&biaya<pokok?biaya:total&&pokok&&total>pokok&&total-pokok<=2e4?total-pokok:0;o.pokok=pokok||(total&&o.fee?total-o.fee:0)||o.amt;if(o.fee)o.amt=o.pokok+o.fee;
 const naikan=/\b(top\s?-?up|isi\s?(?:ulang|saldo))\b/i.test(T);o.topup=naikan?DOMPET.find(([re])=>re.test(T))?.[1]||'':'';
 o.qris=/\b(?:qr|[qo]r[i1l]s)\b/i.test(T);const bayar=o.qris||naikan||/virtual account|\bmerchant\b|pembayaran|payment|pembelian/i.test(T);o.tf=!bayar&&/transfer|kirim uang|bi-?fast/i.test(T);
 // bank tujuan, dibaca di sekitar nama penerima
 const i=o.note?L.findIndex(x=>low(x).includes(low(o.note).slice(0,12))):-1,dk=i<0?'':L.slice(Math.max(0,i-1),i+3).join(' ');o.bankKe=o.tf?(ctx.inst||[]).find(n=>new RegExp('\\b'+low(n).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b').test(low(dk).replace(low(o.note),' ')))||'':'';return o}
const api={sumber,bukti,samar,parseText,parseReceipt,parseItems,kategori,kataIngat};if(typeof module!=='undefined')module.exports=api;root.Parse=api;
})(typeof self!=='undefined'?self:this);
