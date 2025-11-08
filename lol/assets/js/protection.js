// Protezione contro ispeziona elemento e selezione testo

// Disabilita menu contestuale (click destro)
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    return false;
});

// Disabilita selezione testo con mouse
document.addEventListener('selectstart', function(e) {
    e.preventDefault();
    return false;
});

// Disabilita drag
document.addEventListener('dragstart', function(e) {
    e.preventDefault();
    return false;
});

// Disabilita tasti di scelta rapida per developer tools
document.addEventListener('keydown', function(e) {
    // F12
    if (e.keyCode === 123) {
        e.preventDefault();
        return false;
    }
    
    // Ctrl+Shift+I
    if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
        e.preventDefault();
        return false;
    }
    
    // Ctrl+Shift+C
    if (e.ctrlKey && e.shiftKey && e.keyCode === 67) {
        e.preventDefault();
        return false;
    }
    
    // Ctrl+Shift+J
    if (e.ctrlKey && e.shiftKey && e.keyCode === 74) {
        e.preventDefault();
        return false;
    }
    
    // Ctrl+U (view source)
    if (e.ctrlKey && e.keyCode === 85) {
        e.preventDefault();
        return false;
    }
    
    // Ctrl+S (save page)
    if (e.ctrlKey && e.keyCode === 83) {
        e.preventDefault();
        return false;
    }
    
    // Ctrl+A (select all)
    if (e.ctrlKey && e.keyCode === 65) {
        e.preventDefault();
        return false;
    }
    
    // Ctrl+P (print)
    if (e.ctrlKey && e.keyCode === 80) {
        e.preventDefault();
        return false;
    }
});

// Rileva se developer tools sono aperti
let devtools = {
    open: false,
    orientation: null
};

const threshold = 160;

setInterval(() => {
    if (window.outerHeight - window.innerHeight > threshold || 
        window.outerWidth - window.innerWidth > threshold) {
        if (!devtools.open) {
            devtools.open = true;
            // Reindirizza o chiudi la pagina se dev tools sono aperti
            document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;color:#fff;font-size:24px;">Accesso negato</div>';
        }
    } else {
        devtools.open = false;
    }
}, 500);

// Disabilita console
console.log = function() {};
console.warn = function() {};
console.error = function() {};
console.info = function() {};
console.debug = function() {};
console.clear = function() {};

// Protezione aggiuntiva
(function() {
    'use strict';
    
    // Blocca debugger
    function detectDebugger() {
        const start = new Date();
        debugger;
        const end = new Date();
        if (end - start > 100) {
            document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;color:#fff;font-size:24px;">Accesso negato</div>';
        }
    }
    
    setInterval(detectDebugger, 1000);
})();