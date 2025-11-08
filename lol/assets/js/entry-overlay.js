(function() {
  'use strict';

  // Array di frasi casuali per il pulsante
const randomPhrases = [
  "owo"
];




  function hideOverlay() {
    var overlay = document.getElementById('entry-overlay');
    if (!overlay) return;
    overlay.classList.add('hidden');
    overlay.setAttribute('aria-hidden', 'true');

    var video = document.getElementById('bg-video');
    if (video) {
      try {
        video.muted = false;
        video.volume = 0.6;
        var playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.catch(function(err) { console.warn('Background video play failed:', err); });
        }
      } catch (e) {
        console.warn('Video play error:', e);
      }
    }
  }

  function animateLetters(element, text) {
    // Pulisci il contenuto del pulsante
    element.innerHTML = '';
    
    // Dividi il testo in lettere
    const letters = text.split('');
    
    // Crea un span per ogni lettera
    letters.forEach((letter, index) => {
      const span = document.createElement('span');
      span.textContent = letter === ' ' ? '\u00A0' : letter; // Usa spazio non-breaking per gli spazi
      span.classList.add('letter');
      
      // Aggiungi un ritardo per ogni lettera
      span.style.animationDelay = `${index * 0.1}s`;
      
      element.appendChild(span);
    });
  }

  function initOverlay() {
    var overlay = document.getElementById('entry-overlay');
    if (!overlay) return;

    var btn = document.getElementById('enter-btn');
    
    // Imposta una frase casuale al caricamento della pagina con animazione lettera per lettera
    if (btn) {
      const randomIndex = Math.floor(Math.random() * randomPhrases.length);
      const selectedPhrase = randomPhrases[randomIndex];
      
      // Anima le lettere una per volta
      animateLetters(btn, selectedPhrase);
    }

    // Click anywhere or on the button to enter
    overlay.addEventListener('click', hideOverlay);
    if (btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        hideOverlay();
      });
      btn.focus();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOverlay);
  } else {
    initOverlay();
  }
})();