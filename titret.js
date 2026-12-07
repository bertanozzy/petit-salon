/* Titreşim: iOS uygulamasında yerel (Taptic), tarayıcıda navigator.vibrate */
(function(){window.Titret=function(tur){try{const h=window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.titret;
  if(h){h.postMessage(tur||'hafif');return}
  if(navigator.vibrate)navigator.vibrate(tur==='bitis'?[25,70,35]:tur==='kayip'?[60]:10)}catch(e){}}})();
