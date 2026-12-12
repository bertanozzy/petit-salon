/* Ebeveyn kontrolü (oyun tarafı) — window.Ebeveyn
   Ebeveyn, ev uygulamasındaki "Ebeveyn kontrolü" sayfasından kural koyar; çocuk burada 6 haneli kodla bağlanır.
   Kurallar: günlük süre, saat aralığı, açık oyunlar, mağaza, yakındakilerle oyun, görevler (ceza/ödül). */
(function(){
const U='https://script.google.com/macros/s/AKfycbywdIsoV4g096VtI6a61ffaanK0dTkppj7zf9_eu9eW3pTZISjxWVFn-INJ1rbzjIkL/exec';
const L=()=>{try{const d=localStorage.getItem('salon_dil');if(d)return d==='en'?'en':'tr';return 'tr'}catch(e){return 'tr'}};
const al=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},yaz=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const J=(k,d)=>{try{return JSON.parse(al(k,'null'))||d}catch(e){return d}};
const gun=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const api=(fn,a)=>fetch(U,{method:'POST',body:JSON.stringify({fn,a})}).then(r=>r.json()).then(j=>j&&j.sonuc);
function kod(){return al('salon_eb_kod','')}
function veri(){return J('salon_eb',null)}
function bagli(){return !!kod()}
function kullanim(){return +al('salon_eb_dk_'+gun(),0)}
function acikMi(){return Date.now()<+al('salon_eb_acik',0)} /* PIN ile geçici açık */
function kurallar(){const v=veri();return (v&&v.kurallar)||{}}
function limit(){const v=veri();if(!v)return null;const b=v.bugun||{};return b.tarih===gun()?b.sure:(v.kurallar&&v.kurallar.sure!=null?v.kurallar.sure:null)}
function kalan(){const l=limit();if(l==null)return null;if(l>=600)return Infinity;return Math.max(0,Math.round(l-kullanim()))}
function saatUygun(){const k=kurallar();if(!k.bas||!k.bit)return true;const d=new Date(),s=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');return k.bas<=k.bit?(s>=k.bas&&s<k.bit):(s>=k.bas||s<k.bit)}
function oyunAcik(o){const k=kurallar();return !(k.oyunlar&&k.oyunlar[o]===false)}
function magaza(){return !bagli()||kurallar().magaza!==false||acikMi()}
function yakin(){return !bagli()||kurallar().yakin!==false||acikMi()}
function altinKapali(){const v=veri();return bagli()&&!acikMi()&&!!(v&&v.bugun&&v.bugun.tarih===gun()&&v.bugun.altinKapali)}
function yenile(){if(!bagli())return Promise.resolve(null);return api('oyunKural',[kod()]).then(r=>{if(r&&r.ok){r.t=Date.now();yaz('salon_eb',JSON.stringify(r));odulVer(r);document.dispatchEvent(new Event('ebeveyn'))}return r}).catch(()=>null)}
function odulVer(r){const v=J('salon_eb_odul',{});const b=r.bugun||{};let ek=0;(b.gorevler||[]).forEach(g=>{const key=b.tarih+'|'+g.id;if(g.durum==='onay'&&g.odul&&g.odul.tur==='altin'&&!v[key]){v[key]=1;ek+=+g.odul.altin||0}});
  if(ek){yaz('salon_eb_odul',JSON.stringify(v));const a=+al('salon_altin',120);_set.call(localStorage,'salon_altin',String(a+ek));setTimeout(()=>tost((L()==='tr'?'Görev ödülü: +':'Task reward: +')+ek+' 🪙'),600)}}
function bagla(k){k=String(k||'').toLowerCase().replace(/[^a-z0-9]/g,'');if(k.length!==6)return Promise.reject(new Error(L()==='tr'?'Kod 6 karakter olmalı':'Code must be 6 characters'));
  return api('oyunKural',[k]).then(r=>{if(!r||!r.ok)throw new Error(L()==='tr'?'Kod bulunamadı':'Code not found');yaz('salon_eb_kod',k);r.t=Date.now();yaz('salon_eb',JSON.stringify(r));document.dispatchEvent(new Event('ebeveyn'));return r})}
function pinDene(p){return api('oyunPin',[kod(),p]).then(r=>!!(r&&r.ok))}
function kaldir(p){return pinDene(p).then(ok=>{if(!ok)throw new Error(L()==='tr'?'PIN yanlış':'Wrong PIN');['salon_eb_kod','salon_eb','salon_eb_acik'].forEach(x=>{try{localStorage.removeItem(x)}catch(e){}});document.dispatchEvent(new Event('ebeveyn'));return true})}
function gorevYap(id){return api('oyunGorevYap',[kod(),id]).then(r=>{if(r&&r.ok){r.t=Date.now();yaz('salon_eb',JSON.stringify(r));document.dispatchEvent(new Event('ebeveyn'))}return r})}
/* altın kapalıysa artışları engelle (oyunlar altını doğrudan yazıyor) */
const _set=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){if(this===localStorage&&k==='salon_altin'&&altinKapali()){const eski=+(this.getItem('salon_altin')||120);if(+v>eski){tost(L()==='tr'?'Bugün altın kazanamıyorsun (görev yapılmadı)':'No coins today (task not done)');return}}return _set.call(this,k,v)};
/* süre sayacı: sadece oyun sayfalarında ve sayfa görünürken */
let oyun=null,rz=0;
function say(){if(!oyun||document.hidden||!bagli())return;const k='salon_eb_dk_'+gun();const v=+al(k,0)+0.25;yaz(k,String(v));if(Date.now()-rz>120000){rz=Date.now();api('oyunRapor',[kod(),Math.round(v)]).catch(()=>{})}kontrol()}
function tost(m){let t=document.getElementById('ebTost');if(!t){t=document.createElement('div');t.id='ebTost';t.style.cssText='position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 90px);transform:translateX(-50%);background:#1d2433;color:#fff;font:700 14px Rubik,system-ui,sans-serif;padding:10px 16px;border-radius:14px;z-index:9999;opacity:0;transition:opacity .25s;max-width:86vw;text-align:center';document.body.appendChild(t)}t.textContent=m;t.style.opacity='1';clearTimeout(t._z);t._z=setTimeout(()=>t.style.opacity='0',2600)}
function perde(baslik,yazi,ikon){let p=document.getElementById('ebPerde');if(!p){p=document.createElement('div');p.id='ebPerde';p.style.cssText='position:fixed;inset:0;z-index:9998;background:linear-gradient(160deg,#2a1f6e,#5b4bd6);display:grid;place-items:center;padding:24px;font-family:Rubik,system-ui,sans-serif';document.body.appendChild(p)}
  p.innerHTML='<div style="background:#fff;color:#1d2433;border-radius:26px;padding:26px 22px;max-width:360px;width:100%;text-align:center;box-shadow:0 30px 60px -20px rgba(0,0,0,.5)"><div style="font-size:54px;line-height:1">'+ikon+'</div><h2 style="margin:10px 0 6px;font-size:22px">'+baslik+'</h2><p style="margin:0 0 16px;color:#5b6470;font-size:15px;line-height:1.4">'+yazi+'</p>'+
    '<a href="'+(location.pathname.split('/').filter(Boolean).length>1?'../':'./')+'" style="display:block;background:#5b4bd6;color:#fff;border-radius:14px;padding:13px;font-weight:800;text-decoration:none;margin-bottom:10px">'+(L()==='tr'?'Salona dön':'Back to the salon')+'</a>'+
    '<details style="text-align:left;font-size:13px;color:#5b6470"><summary style="cursor:pointer">'+(L()==='tr'?'Ebeveyn: PIN ile aç':'Parent: unlock with PIN')+'</summary><div style="display:flex;gap:8px;margin-top:8px"><input id="ebPin" type="password" inputmode="numeric" maxlength="4" placeholder="••••" style="flex:1;height:44px;border-radius:12px;border:1px solid #ddd;padding:0 12px;font-size:18px;letter-spacing:.3em"><button id="ebPinB" style="border:0;border-radius:12px;background:#1d2433;color:#fff;font-weight:700;padding:0 14px">'+(L()==='tr'?'Aç (30 dk)':'Unlock (30 min)')+'</button></div><div id="ebPinH" style="color:#d33;margin-top:6px"></div></details></div>';
  p.querySelector('#ebPinB').onclick=()=>{const v=p.querySelector('#ebPin').value;pinDene(v).then(ok=>{if(ok){yaz('salon_eb_acik',String(Date.now()+30*60000));p.remove()}else p.querySelector('#ebPinH').textContent=L()==='tr'?'PIN yanlış':'Wrong PIN'})}}
function kontrol(){if(!oyun||!bagli()||acikMi()){const p=document.getElementById('ebPerde');if(p&&acikMi())p.remove();return}
  const tr=L()==='tr';
  if(!oyunAcik(oyun)){perde(tr?'Bu oyun şu an kapalı':'This game is turned off',tr?'Ebeveynin bu oyunu kapattı. Salondaki diğer oyunlara bakabilirsin.':'A parent turned this game off. Try another game in the salon.','🔒');return}
  if(!saatUygun()){const k=kurallar();perde(tr?'Şu an oyun saati değil':'Not game time right now',(tr?'Oyun saatleri: ':'Game hours: ')+k.bas+'–'+k.bit,'🌙');return}
  const kl=kalan();if(kl!=null&&kl<=0){perde(tr?'Bugünlük oyun süren doldu':'Your game time is up for today',tr?'Yarın yine oynayabilirsin. Görevlerini yaparsan ekstra süre kazanabilirsin!':'You can play again tomorrow. Finish tasks to earn extra time!','⏰');return}
  if(kl!=null&&kl!==Infinity&&kl<=5&&!kontrol._u){kontrol._u=1;tost(tr?'Oyun süren bitmek üzere: '+kl+' dk':'Game time almost up: '+kl+' min')}
  const p=document.getElementById('ebPerde');if(p)p.remove()}
function koru(o){oyun=o;if(!bagli())return;kontrol();yenile().then(kontrol);setInterval(say,15000);setInterval(()=>yenile().then(kontrol),180000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)kontrol()})}
window.Ebeveyn={bagli,bagla,kaldir,yenile,veri,kurallar,kalan,limit,kullanim,magaza,yakin,altinKapali,oyunAcik,saatUygun,gorevYap,koru,tost,kod};
})();
