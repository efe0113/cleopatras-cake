/* Randevu verisi ve saat hesabı. Deneme sürümünde kayıt yalnız bu tarayıcıda durur. */
(()=>{const R=window.RANDEVU,AN='randevu:'+R.anahtar,GN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'],AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
let bellek=null;const bos0=()=>({k:[],kapasite:R.kapasite,once:R.once||0,kapali:{},dolu:{}});
const V={GN,AY,AN,
 oku(){let d=bellek;try{d=JSON.parse(localStorage.getItem(AN))||bellek}catch{}return Object.assign(bos0(),d)},
 yaz(d){bellek=d;try{localStorage.setItem(AN,JSON.stringify(d))}catch{try{const e=JSON.parse(JSON.stringify(d));e.k.slice(0,-1).forEach(r=>delete r.gorsel);localStorage.setItem(AN,JSON.stringify(e))}catch{}}dispatchEvent(new Event('randevu:degisti'))},
 iso:d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),
 gun:s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)},
 ekle:(s,n)=>{const d=V.gun(s);d.setDate(d.getDate()+n);return V.iso(d)},bugun:()=>V.iso(new Date),
 sa:m=>String(Math.floor(m/60)).padStart(2,'0')+'.'+String(m%60).padStart(2,'0'),
 ad:(s,yil)=>{const d=V.gun(s);return d.getDate()+' '+AY[d.getMonth()]+(yil?' '+d.getFullYear():'')+' '+GN[d.getDay()]},
 saatler(s){const h=R.saat[V.gun(s).getDay()];if(!h)return[];const L=[];for(let m=h[0];m+R.sure<=h[1];m+=R.sure)L.push(m);return L},
 say:(d,s,m,haric)=>d.k.filter(r=>r.gun===s&&r.saat===m&&r.durum!=='iptal'&&r.id!==haric).length,
 bosMu(d,s,m,haric){if(d.kapali[s])return false;const n=new Date,b=V.iso(n);if(s<V.ekle(b,d.once))return false;if(s===b&&m<n.getHours()*60+n.getMinutes()+45)return false;return V.say(d,s,m,haric)<d.kapasite},
 durum(d,s,haric){const L=V.saatler(s);if(s<V.ekle(V.bugun(),d.once)||s>V.ekle(V.bugun(),R.ufuk||90))return'gecmis';if(!L.length||d.kapali[s])return'kapali';return L.some(m=>V.bosMu(d,s,m,haric))?'bos':s===V.bugun()?'gecmis':'dolu'},
 kod:()=>R.kod+'-'+String(1000+Math.floor(Math.random()*9000)),
 telDuz:t=>{let n=t.replace(/\D/g,'');if(n.startsWith('90')&&n.length===12)n=n.slice(2);if(n.startsWith('0'))n=n.slice(1);return/^[2-5]\d{9}$/.test(n)?'0'+n.slice(0,3)+' '+n.slice(3,6)+' '+n.slice(6,8)+' '+n.slice(8):''},
 async kopyala(m,b){try{await navigator.clipboard.writeText(m)}catch{const t=document.createElement('textarea');t.value=m;document.body.append(t);t.select();document.execCommand('copy');t.remove()}if(b){const e=b.textContent;b.textContent='Kopyalandı';setTimeout(()=>b.textContent=e,1700)}},
 el:(t,c,m)=>{const e=document.createElement(t);if(c)e.className=c;if(m!=null)e.textContent=m;return e}};
window.RV=V;addEventListener('storage',e=>{if(e.key===AN)dispatchEvent(new Event('randevu:degisti'))})})();
