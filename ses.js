/* Ortak ses — window.Ses.cal('ad'), Ses.acik(), Ses.ayarla(bool), Ses.dugme() -> 🔊/🔇
   Dosya yok: sesler tarayıcıda sentezlenir (hafif, internetsiz). Ayar: localStorage 'salon_ses' ('1' açık / '0' kapalı). */
(function(){
let AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}if(AC.state==='suspended')AC.resume();return AC}
function acik(){try{return localStorage.getItem('salon_ses')!=='0'}catch(e){return true}}
function ayarla(v){try{localStorage.setItem('salon_ses',v?'1':'0')}catch(e){}document.querySelectorAll('[data-ses-dugme]').forEach(b=>b.textContent=v?'🔊':'🔇');if(v)cal('tik')}
let ANA=null;
function cikis(){const a=ac();if(!a)return null;if(!ANA){const c=a.createDynamicsCompressor();c.threshold.value=-24;c.ratio.value=3;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3800;const g=a.createGain();g.gain.value=.55;
  /* hafif yankı: yumuşak, oda hissi */const d=a.createDelay();d.delayTime.value=.11;const fb=a.createGain();fb.gain.value=.18;const dl=a.createBiquadFilter();dl.type='lowpass';dl.frequency.value=1800;
  lp.connect(c);c.connect(g);g.connect(a.destination);lp.connect(d);d.connect(dl);dl.connect(fb);fb.connect(d);dl.connect(g);ANA=lp}return ANA}
/* yumuşak marimba/çan sesi: temel + çok kısık üst harmonik, hızlı ama yumuşak atak */
function nota(f,d,v,gec,tip){const a=ac(),o0=cikis();if(!a||!o0)return;const t=a.currentTime+(gec||0);
  [[1,1],[2.01,.18],[3.98,.05]].forEach(([k,m])=>{const o=a.createOscillator(),g=a.createGain();o.type=k===1?(tip||'sine'):'sine';o.frequency.setValueAtTime(f*k,t);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime((v||.12)*m,t+.015);g.gain.exponentialRampToValueAtTime(0.0001,t+d*(k===1?1:.55));o.connect(g);g.connect(o0);o.start(t);o.stop(t+d+.05)})}
/* kayan ton (miyav/kuş cıvıltısı gibi), titreşimli, yumuşak */
function kay(f1,f2,d,v,gec){const a=ac(),o0=cikis();if(!a||!o0)return;const t=a.currentTime+(gec||0),o=a.createOscillator(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();
  o.type='sine';o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d*.45);o.frequency.exponentialRampToValueAtTime(f1*.92,t+d);
  l.frequency.value=7;lg.gain.value=f1*.012;l.connect(lg);lg.connect(o.frequency);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v||.07,t+.06);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(o0);o.start(t);l.start(t);o.stop(t+d+.05);l.stop(t+d+.05)}
/* yumuşak tık (ahşap/taş): kısa, alçak geçiren filtreli */
function tik(f,v,gec){const a=ac(),o0=cikis();if(!a||!o0)return;const t=a.currentTime+(gec||0),n=Math.floor(a.sampleRate*.035),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
  const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=b;fl.type='lowpass';fl.frequency.value=f||1400;g.gain.value=v||.18;s.connect(fl);fl.connect(g);g.connect(o0);s.start(t)}
const S={
  tik:()=>nota(1046,.12,.05),
  koy:()=>{tik(900,.16);nota(392,.18,.08)},
  tas:()=>{tik(1100,.22);nota(784,.08,.025)},
  cek:()=>{tik(800,.12);tik(1000,.1,.05)},
  temiz:()=>[523,659,784].forEach((f,i)=>nota(f,.45,.09,i*.07)),
  kombo:()=>[523,659,784,1046].forEach((f,i)=>nota(f,.55,.09,i*.07)),
  para:()=>{nota(1318,.35,.06);nota(1760,.5,.05,.08)},
  kazan:()=>[523,659,784,1046,1318].forEach((f,i)=>nota(f,.7,.08,i*.11)),
  kaybet:()=>[440,392,330].forEach((f,i)=>nota(f,.6,.06,i*.18)),
  hata:()=>nota(220,.25,.06),
  harf:()=>nota(880,.1,.04),
  kelime:()=>[659,784,988].forEach((f,i)=>nota(f,.4,.07,i*.08)),
  miyav:()=>kay(620,880,.42,.045),
  hav:()=>{kay(260,330,.14,.06);kay(250,320,.14,.05,.2)},
  mama:()=>{for(let i=0;i<5;i++)tik(1600+i*120,.06,i*.06);nota(784,.3,.04,.3)},
  tara:()=>{for(let i=0;i<4;i++)tik(2400,.035,i*.07)},
  mirr:()=>{const a=ac(),o0=cikis();if(!a||!o0)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();o.type='sine';o.frequency.value=90;l.frequency.value=24;lg.gain.value=.03;l.connect(lg);lg.connect(g.gain);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(.035,t+.2);g.gain.exponentialRampToValueAtTime(0.0001,t+1.2);o.connect(g);g.connect(o0);o.start(t);l.start(t);o.stop(t+1.3);l.stop(t+1.3)}
};
function cal(n){if(!acik())return;try{S[n]&&S[n]()}catch(e){}}
function dugme(st){return '<button data-ses-dugme aria-label="Ses" style="'+(st||'')+'">'+(acik()?'🔊':'🔇')+'</button>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ses-dugme]');if(!b)return;e.preventDefault();e.stopPropagation();ayarla(!acik())},true);
/* iOS: ilk dokunuşta ses motorunu uyandır */
const uyan=()=>{if(acik())ac();removeEventListener('pointerdown',uyan,true)};addEventListener('pointerdown',uyan,true);
window.Ses={cal,acik,ayarla,dugme};
})();
/* Yan güvenli alan (iPhone Duo'daki yan durum çubuğu, yatay çentik): içerik ve pencereler altında kalmasın. Kenar boşluğu 0 olan telefonlarda hiçbir şey değişmez. */
(function(){
function kur(){
  if(document.getElementById('saStil'))return;
  const s=document.createElement('style');s.id='saStil';
  s.textContent='.perde,#perde,.evc,.ilk{left:env(safe-area-inset-left,0px)!important;right:env(safe-area-inset-right,0px)!important}'+
   'html.sa-k body{padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px)}'+
   '@media (orientation:portrait){html.sa-f body{left:env(safe-area-inset-left,0px)!important;right:env(safe-area-inset-right,0px)!important}'+
   'html.sa-f #ybBant{margin-left:calc((env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px))/2);max-width:calc(100vw - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px) - 24px)}}';
  document.head.appendChild(s);
  const yol=location.pathname;
  if(getComputedStyle(document.body).position==='fixed'){if(!/\/(bulmaca|gazete)\//.test(yol)){document.documentElement.classList.add('sa-f');const bs=getComputedStyle(document.body);if(!document.documentElement.style.background)document.documentElement.style.background=bs.backgroundImage!=='none'?bs.backgroundColor+' '+bs.backgroundImage:bs.backgroundColor}}
  else document.documentElement.classList.add('sa-k');
}
if(document.body)kur();else document.addEventListener('DOMContentLoaded',kur);
})();
