/* Çengel arayüz çevirisi (bulmaca kelimeleri Türkçe kalır) */
(function(){
const L=(()=>{try{return localStorage.getItem('salon_dil')||('tr')}catch(e){return 'tr'}})();
if(L!=='en')return;
document.documentElement.lang='en';
const D={'Düello':'Duel','Sıra sende':'Your turn','Bitti':'Finished','Tek başına':'Solo','Sen':'You','Pas':'Pass','Değiştir':'Swap','İpucu':'Hint','Kelime':'Word','Taşları yenile':'New tiles',
'Bulmaca hazırlanıyor…':'Preparing puzzle…','Yeni oyun':'New game','Rakibin':'Your opponent','Senin karakterin':'Your character','Izgara':'Grid','Normal 7×8':'Normal 7×8','Büyük 8×9':'Large 8×9','Başlat':'Start',
'İki kişi':'Two players','Aynı telefonda':'Same phone','Kolay':'Easy','Orta':'Medium','Zor':'Hard','İkinci oyuncu':'Second player',
'📶 Yakındaki arkadaşla · internetsiz':'📶 With a nearby friend · offline','📶 Yakındaki arkadaşla':'📶 With a nearby friend',
'İnternet gerekmez. İki telefon birbirini Bluetooth / Wi-Fi ile bulur, herkes kendi harflerini kendi telefonunda görür.':'No internet needed. The phones find each other over Bluetooth / Wi-Fi, and everyone sees their own letters on their own phone.',
'Tarayıcıda deneme modu: aynı cihazdaki iki sekme.':'Browser test mode: two tabs on the same device.','🪑 Masa aç':'🪑 Open a table','🔎 Masaya katıl':'🔎 Join a table','🪑 Masan açık':'🪑 Your table is open',
'▶ Başlat':'▶ Start','Masayı kapat':'Close table','Yakındaki masalar aranıyor…':'Looking for nearby tables…','Vazgeç':'Cancel','🪑 Bağlanıyor…':'🪑 Connecting…',
'Masa sahibi oyunu başlatınca harflerin burada görünecek.':'Your letters will appear here when the host starts the game.','Bağlantı koptu':'Connection lost',
'Oyuna bu telefonda “İki kişi · aynı telefonda” olarak devam edebilirsin.':'You can keep playing on this phone as “Two players · same phone”.','Masa kapandı':'Table closed','Masa dolu':'Table is full','Tamam':'OK',
'Henüz masa yok. Arkadaşın “Masa aç” desin.':'No tables yet. Ask your friend to tap “Open a table”.','Yeni oyunu masa sahibi başlatır':'The host starts the new game',
'Yakın bağlantı kapandı · oyun bu telefonda devam ediyor':'Nearby connection closed · game continues on this phone','Yakındakilerle oyun ebeveynin tarafından kapalı':'Nearby play is turned off by a parent',
'Oyun başladı · ilk sıra sende':'Game started · you go first','Oyun başladı':'Game started','Hazırım':"I'm ready",'Baştan başlayalım mı?':'Start over?','Bu bulmaca bırakılır, yenisi gelir.':'This puzzle is dropped and a new one comes.',
'Evet, yeni bulmaca':'Yes, new puzzle','Nasıl oynanır':'How to play','Tanım karesindeki ok kelimenin yönünü gösterir. Resimli tanımlar resmin adıdır.':'The arrow in a clue square shows the word direction. Picture clues are the name of the picture (in Turkish).',
'Taşı parmağınla sürükleyip kareye bırak. Bir karede taşı tekrar sürükleyip yerini değiştirebilir, dokunup rafa geri alabilirsin.':'Drag a tile onto a square. You can drag a placed tile again to move it, or tap it to send it back to your rack.',
'Hazır olunca':'When ready, tap','Onayla':'Confirm','. Doğru harfler +1 puan; bir kelimeyi tamamlarsan kelime uzunluğu kadar bonus. Yanlış harfler −1 puan alır ve rafına geri döner.':'. Correct letters +1 point; finishing a word gives a bonus equal to its length. Wrong letters cost −1 and go back to your rack.',
'Onayladıktan sonra sıra rakibe geçer. Pas ve Değiştir de sıranı harcar.':'After you confirm, it is your opponent’s turn. Pass and Swap also use your turn.','Kelime düğmesi bir kelimeyi puansız açar (3 hak).':'The Word button reveals a word without points (3 uses).',
'Hangi taşlar değişsin?':'Which tiles should be swapped?','Değiştirmek istediklerine dokun. Sıran rakibe geçer.':'Tap the tiles you want to swap. Your turn passes.','Hepsi':'All','Hiçbiri':'None','Taş seç':'Pick tiles',
'Bulmaca bitti!':'Puzzle finished!','Kazandın!':'You won!','Berabere':'Draw','Yeni taşlar':'New tiles','İpucu için tekrar dokun':'Tap again for a hint','Taşı sürükleyip kareye bırak.':'Drag a tile onto a square.',
'Emin misin?':'Are you sure?','Hmm…':'Hmm…','Dur bir düşüneyim':'Let me think','Bu zor bir tane':"That's a tough one",'Şuna bakayım…':'Let me see…','Buldum!':'Got it!','İşte bu!':'That’s it!','Hah!':'Ha!','Kolaymış':'Easy one',
'Eyvah, yanlış!':'Oops, wrong!','Hay aksi!':'Oh no!','Olmadı…':'Nope…','Kelime benim!':'That word is mine!','Tamamladım!':'Done!','🔥 Seri başladı!':'🔥 Streak started!',
'Ayarlar ve yeni oyun':'Settings and new game','Baştan başla':'Start over','Oyun Salonu':'Game salon','Ses':'Sound','Adı (ör. Ceren)':'Name (e.g. Ceren)'};
const R=[[/^%(\d+) tamam$/,'$1% done'],[/^(.+) oynuyor$/,'$1 is playing'],[/^Onayla \((\d+)\)$/,'Confirm ($1)'],[/^(\d+) taşı değiştir$/,'Swap $1 tiles'],[/^(\d+) taş değişti$/,'$1 tiles swapped'],
[/^Sıra (.+)'[dt][ae]$/,'$1’s turn'],[/^Telefonu (.+)'[ae] ver\. Harfler sadece hazır olunca görünür\.$/,'Hand the phone to $1. Letters show only when they are ready.'],
[/^Oyun başladı · ilk sıra (.+)'[dt][ae]$/,'Game started · $1 goes first'],[/^(.+) masaya oturdu\. Hazırsanız başlayın\.$/,'$1 joined the table. Start when you are ready.'],
[/^Arkadaşın kendi telefonunda Çengel › Yeni oyun ›$/,'On your friend’s phone: Çengel › New game ›'],[/^Yakındaki arkadaşla › Masaya katıl$/,'With a nearby friend › Join a table'],[/^ desin\.$/,'.'],
[/^(.+) kazandı!?$/,'$1 won!'],[/^Harika! \+(\d+)$/,'Great! +$1'],[/^(\d+) doğru \+(\d+) · (\d+) yanlış −(\d+)$/,'$1 correct +$2 · $3 wrong −$4'],[/^(\d+) yanlış harf · −(\d+)$/,'$1 wrong letters · −$2'],
[/^(.+) yanlış harf koydu$/,'$1 placed a wrong letter'],[/^Açıldı: (.+)$/,'Revealed: $1'],[/^Sen (\d+)(.*)$/,(m,a,b)=>'You '+a+b.replace(/ dk /,' min ').replace(/ sn$/,' s')],[/^🔥 (\d+) günlük seri!$/,'🔥 $1-day streak!']];
const HARIC='#izg,#tanim,#raf,#buyut,#sAd,#rAd,script,style';
function tr1(t){const k=t.trim();if(!k)return null;if(D[k]!=null)return t.replace(k,D[k]);for(const [re,to] of R){if(re.test(k))return t.replace(k,k.replace(re,to))}return null}
function gez(n){if(n.nodeType===3){const p=n.parentElement;if(!p)return;if(p.closest('#tanim,#buyut')){const m=/^(\d+) harf$/.exec(n.nodeValue.trim());if(m)n.nodeValue=m[1]+' letters';return}if(p.id==='sAd'){if(n.nodeValue==='Sen')n.nodeValue='You';return}if(p.closest(HARIC))return;const y=tr1(n.nodeValue);if(y!=null&&y!==n.nodeValue)n.nodeValue=y;return}
  if(n.nodeType!==1||n.matches(HARIC))return;for(const a of ['placeholder','aria-label','title']){const v=n.getAttribute&&n.getAttribute(a);if(v&&D[v])n.setAttribute(a,D[v])}for(const c of n.childNodes)gez(c)}
const go=()=>{gez(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')gez(m.target);else m.addedNodes.forEach(gez)}}).observe(document.body,{childList:true,subtree:true,characterData:true})};
if(document.body)go();else addEventListener('DOMContentLoaded',go);
document.title='Çengel Duel';
})();
