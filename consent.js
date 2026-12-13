/* Africonsul : mesure d'audience Google Analytics, chargée seulement après accord du visiteur. */
(function () {
  var KEY = 'africonsul-consent';
  var en = (document.documentElement.lang || 'fr').slice(0, 2) === 'en';
  var T = en
    ? { text: 'Africonsul would like to use Google Analytics to count visits. It sets cookies only if you accept.', yes: 'Accept', no: 'Decline', link: 'Cookies' }
    : { text: 'Africonsul souhaite utiliser Google Analytics pour compter les visites. Des cookies ne sont déposés que si vous acceptez.', yes: 'Accepter', no: 'Refuser', link: 'Cookies' };

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var loaded = false;
  function loadAnalytics() {
    if (loaded) return; loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-WLGZQP9T';
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
  }

  function banner() {
    if (document.getElementById('consent')) return;
    var b = document.createElement('div');
    b.id = 'consent';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', T.link);
    b.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:50;background:#111;color:#fff;padding:16px 20px;display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:center;font:14px/1.45 Inter,system-ui,sans-serif';
    var p = document.createElement('span');
    p.textContent = T.text;
    p.style.cssText = 'flex:1 1 280px;max-width:640px';
    function btn(label, primary, value) {
      var x = document.createElement('button');
      x.type = 'button';
      x.textContent = label;
      x.style.cssText = 'font:600 14px Inter,system-ui,sans-serif;padding:10px 18px;min-height:44px;cursor:pointer;border:2px solid #fff;' + (primary ? 'background:#E3A21A;border-color:#E3A21A;color:#111' : 'background:transparent;color:#fff');
      x.onclick = function () { write(value); b.remove(); if (value === 'yes') loadAnalytics(); };
      return x;
    }
    var g = document.createElement('span');
    g.style.cssText = 'display:flex;gap:10px';
    g.appendChild(btn(T.no, false, 'no'));
    g.appendChild(btn(T.yes, true, 'yes'));
    b.appendChild(p); b.appendChild(g);
    document.body.appendChild(b);
  }

  function footerLink() {
    var f = document.querySelector('footer');
    if (!f) return;
    var a = document.createElement('a');
    a.href = '#';
    a.textContent = T.link;
    a.onclick = function (e) { e.preventDefault(); banner(); };
    var s = document.createElement('span');
    s.appendChild(a);
    f.appendChild(s);
  }

  function start() {
    footerLink();
    var c = read();
    if (c === 'yes') loadAnalytics();
    else if (c !== 'no') banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
