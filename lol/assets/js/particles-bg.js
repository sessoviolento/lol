(function() {
  'use strict';

  let particlesInitialized = false;
  let particlesContainer;

  function initializeParticles() {
    if (typeof particlesJS !== 'undefined') {
      if (!document.getElementById('particles-js')) {
        particlesContainer = document.createElement('div');
        particlesContainer.id = 'particles-js';
        particlesContainer.style.position = 'fixed';
        particlesContainer.style.top = '0';
        particlesContainer.style.left = '0';
        particlesContainer.style.width = '100%';
        particlesContainer.style.height = '100%';
        particlesContainer.style.pointerEvents = 'none';
        particlesContainer.style.zIndex = '1';
        particlesContainer.style.filter = 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.2))';
        document.body.appendChild(particlesContainer);
      }

      particlesJS('particles-js', {
        particles: {
          number: { value: 70, density: { enable: true, value_area: 900 } },
          color: { value: ['#FFFFFF'] },
          shape: { type: 'circle', stroke: { width: 0, color: '#000000' }, polygon: { nb_sides: 5 } },
          opacity: { value: 0.85, random: true, anim: { enable: true, speed: 0.8, opacity_min: 0.45, sync: false } },
          size: { value: 3.2, random: true, anim: { enable: true, speed: 0.6, size_min: 1.6, sync: false } },
          line_linked: { enable: true, distance: 180, color: '#FFFFFF', opacity: 0.18, width: 1.2 },
          move: { enable: true, speed: 1.1, direction: 'none', random: true, straight: false, out_mode: 'out', bounce: false, attract: { enable: false, rotateX: 600, rotateY: 1200 } }
        },
        interactivity: {
          detect_on: 'canvas',
          events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' }, resize: true },
          modes: {
            grab: { distance: 400, line_linked: { opacity: 1 } },
            bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 },
            repulse: { distance: 200, duration: 0.4 },
            push: { particles_nb: 4 },
            remove: { particles_nb: 2 }
          }
        },
        retina_detect: true
      });

      particlesInitialized = true;
    } else {
      setTimeout(initializeParticles, 100);
    }
  }

  function toggleParticles() {
    if (particlesContainer) {
      particlesContainer.style.display = particlesContainer.style.display === 'none' ? 'block' : 'none';
    }
  }

  function removeParticles() {
    if (particlesContainer) {
      particlesContainer.remove();
      particlesContainer = null;
    }
    particlesInitialized = false;
  }

  window.snowEffect = { init: initializeParticles, toggle: toggleParticles, remove: removeParticles };
  window.particlesEffect = { init: initializeParticles, toggle: toggleParticles, remove: removeParticles };

  function loadParticlesLibrary() {
    if (typeof particlesJS === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js';
      script.onload = function() { initializeParticles(); };
      document.head.appendChild(script);
    } else {
      initializeParticles();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadParticlesLibrary);
  } else {
    loadParticlesLibrary();
  }
})();