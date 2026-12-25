// Harga langsung untuk kripto dan mata uang asing, dalam rupiah. Yang diminta hanya daftar harga umum; jumlah milik pengguna tidak pernah dikirim.
(function(root){
const KRIPTO=[['Bitcoin','BTC'],['Ethereum','ETH'],['Tether','USDT'],['USD Coin','USDC'],['BNB','BNB'],['Solana','SOL'],['XRP','XRP'],['Dogecoin','DOGE'],['Cardano','ADA'],['Avalanche','AVAX'],['Chainlink','LINK'],['Litecoin','LTC'],['Sui','SUI'],['Stellar','XLM'],['Polkadot','DOT'],['PAX Gold','PAXG'],['Shiba Inu','SHIB'],['Pepe','PEPE']];
const VALAS=[['Dolar AS','USD'],['Dolar Singapura','SGD'],['Ringgit Malaysia','MYR'],['Yen Jepang','JPY'],['Euro','EUR'],['Pound Inggris','GBP'],['Dolar Australia','AUD'],['Yuan Tiongkok','CNY'],['Won Korea','KRW'],['Baht Thailand','THB'],['Riyal Saudi','SAR'],['Dolar Hong Kong','HKD'],['Dolar Taiwan','TWD'],['Franc Swiss','CHF']];
const kode=l=>l.map(x=>x[1]),SEMUA=[...kode(KRIPTO),...kode(VALAS)],sah=v=>Number.isFinite(v)&&v>0;
// "1.500,25" "1.500" "0.0015" "0,0015" sama-sama terbaca. Satu titik dengan tiga angka di belakang dianggap ribuan, kecuali diawali nol.
const angka=v=>{let s=String(v??'').replace(/[^\d.,]/g,'');if(s.includes(',')&&s.includes('.'))s=s.lastIndexOf(',')>s.lastIndexOf('.')?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');else if(s.includes(','))s=s.replace(',','.');else if((s.match(/\./g)||[]).length>1||/^[1-9]\d{0,2}\.\d{3}$/.test(s))s=s.replace(/\./g,'');const n=parseFloat(s);return Number.isFinite(n)?Math.max(0,Math.min(1e13,n)):0};
const jumlah=(n,kripto)=>n.toLocaleString('id-ID',{maximumFractionDigits:kripto?8:2});
const harga=p=>'Rp'+(p>=100?Math.round(p):Number(p.toPrecision(p>=1?4:3))).toLocaleString('id-ID',{maximumFractionDigits:8});
const utama=async(ambil,lain=[])=>{const r=(await ambil('https://api.coinbase.com/v2/exchange-rates?currency=IDR')).data.rates,o={};for(const k of[...SEMUA,...lain]){const v=1/Number(r[k]);if(sah(v))o[k]=v}if(!(o.USD>5e3&&o.USD<1e5))throw 0;return o};
const cadangan=async(ambil,lain=[])=>{const o={},b=kode(KRIPTO).filter(k=>k!=='USDT');
 await Promise.all([ambil('https://open.er-api.com/v6/latest/USD').then(d=>{for(const k of[...kode(VALAS),...lain]){const v=d.rates.IDR/d.rates[k];if(sah(v))o[k]=v}}).catch(()=>{}),
 ambil('https://data-api.binance.vision/api/v3/ticker/price?symbols='+encodeURIComponent(JSON.stringify(['USDTIDR',...b.map(k=>k+'USDT')]))).then(l=>{const m=Object.fromEntries(l.map(x=>[x.symbol,Number(x.price)])),u=m.USDTIDR;if(!(u>5e3&&u<1e5))return;o.USDT=u;for(const k of b)if(sah(m[k+'USDT']))o[k]=m[k+'USDT']*u}).catch(()=>{})]);return o};
root.Pasar={KRIPTO,VALAS,SEMUA,angka,jumlah,harga,ambil:(f,lain)=>utama(f,lain).catch(()=>cadangan(f,lain))};
})(self);
