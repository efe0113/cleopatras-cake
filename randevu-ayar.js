window.RANDEVU={anahtar:'cleopatra',kod:'CC',ad:'Cleopatra’s Cake',adres:'Varlık Mahallesi, 175. Sokak No: 8, Muratpaşa, Antalya',
baslik:'Pastan ne zaman hazır olsun?',alt:'Günü ve saati seç. Süslediğin pastanın resmi siparişle birlikte gider.',fiil:'Pastayı iste',birim:'sipariş',birimI:'siparişiniz',
saat:{0:[600,1260],2:[600,1260],3:[600,1260],4:[600,1260],5:[600,1260],6:[600,1260]},sure:60,kapasite:3,once:2,ufuk:90,
konuAd:'Nasıl ulaşsın?',konu:['Adrese gelsin','Gelip alırım'],kisi:{ad:'Kaç kişilik?',min:4,max:100,bas:12},gizle:1,kisiEk:' kişilik',
konuAl:()=>document.querySelector('#nasil input:checked').nextSibling.textContent,kisiAl:()=>+document.getElementById('kisi').textContent,
ozet:()=>document.getElementById('cumle').textContent,
gorsel:()=>{const e=document.createElement('canvas');e.width=e.height=420;e.getContext('2d').drawImage(document.getElementById('kucuk'),0,0,420,420);return e.toDataURL('image/webp',.82)},
renk:{ana:'#3b1a12',anay:'#fffaf0',yazitipi:'"Nunito Sans"'}};
