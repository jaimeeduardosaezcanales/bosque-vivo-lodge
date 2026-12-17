/**
 * Script inline anti-FOUC para modo oscuro/claro (Onyx Lux).
 * Respeta prefers-color-scheme hasta que el visitante use el interruptor.
 */
export const THEME_STORAGE_KEY = "onyx-theme";

export const THEME_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=localStorage.getItem(k);var l=s==='light'||(!s&&window.matchMedia('(prefers-color-scheme: light)').matches);if(l)document.documentElement.setAttribute('data-theme','light');}catch(e){}})();`;
