/* Site-specific Google Analytics, loaded only after the visitor accepts. */
(function () {
  'use strict';
  var id = 'G-RD6ZZECN3B', domain = 'fallbackguide.com', key = 'site-analytics-choice-v1';
  if (![domain, 'www.' + domain].includes(location.hostname) || /^\/(backoffice|admin|api)(\/|$)/.test(location.pathname) || window.__siteAnalyticsInitialized) return;
  window.__siteAnalyticsInitialized = true;
  // Existing application links still prefill on the server. Remove the legacy
  // email parameter from the address bar before the analytics script starts.
  if (location.pathname === '/apply') {
    const current = new URL(location.href);
    if (current.searchParams.has('email')) {
      current.searchParams.delete('email');
      try { history.replaceState(history.state, '', current.href); }
      catch (_) { return; }
    }
  }
  var choice = null, loaded = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  function publishChoice() {
    window.__mtsAnalyticsChoice = choice === 'yes' ? 'allow' : choice ? 'decline' : undefined;
    window.dispatchEvent(new Event('mts-choice'));
  }
  publishChoice();
  window.addEventListener('storage', function(event) {
    if(event.key === key){choice=event.newValue;publishChoice();}
  });
  function start() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, {page_location: location.origin + location.pathname, page_referrer: document.referrer.split(/[?#]/)[0], allow_google_signals: false, allow_ad_personalization_signals: false});
    var tag = document.createElement('script'); tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(tag);
    // The server has accepted the full application. No form fields or query data.
    document.addEventListener('application-received', function () {
      if (location.pathname !== '/apply' || choice !== 'yes' || window['ga-disable-' + id]) return;
      window.gtag('event', 'generate_lead', {send_to:id, method:'early_access', page_location:location.origin + location.pathname});
    }, {once:true});
  }
  function ui() {
    var spanish = document.documentElement.lang === 'es';
    var box = document.createElement('section'); box.setAttribute('aria-label', spanish ? 'Preferencias de analítica' : 'Analytics preferences');
    box.style.cssText = 'position:fixed;bottom:12px;left:12px;right:12px;max-width:540px;z-index:10000;background:#fff;color:#17213a;border:1px solid #9ba6b7;border-radius:10px;padding:16px;box-shadow:0 4px 24px #0002;font:14px/1.5 system-ui;text-align:left';
    var text = document.createElement('p'); text.style.margin = '0 0 12px';
    text.textContent = spanish ? 'Google Analytics requiere permiso. En EE. UU. contamos visitas sin cookies por defecto. Rechazar desactiva ambos.' : 'Allow Google Analytics cookies and a cookie-free count of public page views? In the US we count views by default. Decline turns off both.';
    box.appendChild(text);
    function button(label, fn) {var b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='padding:9px 12px;margin:0 8px 6px 0;border:1px solid #526079;border-radius:5px;background:#fff;color:#17213a;cursor:pointer;font:inherit';b.onclick=fn;return b;}
    function save(value) {choice=value;publishChoice();try{localStorage.setItem(key,value);}catch(_){}box.hidden=true;if(value==='yes')start();else{window['ga-disable-'+id]=true;if(loaded)location.reload();}}
    box.appendChild(button(spanish?'Aceptar':'Accept analytics',function(){save('yes');}));
    box.appendChild(button(spanish?'Rechazar':'Decline',function(){save('no');}));
    var link=document.createElement('a');link.href='https://policies.google.com/privacy';link.textContent=spanish?'Privacidad de Google':'Google privacy policy';link.style.cssText='color:#17213a;display:inline-block;margin:0 6px';box.appendChild(link);
    document.body.appendChild(box);box.hidden=choice==='yes'||choice==='no';
    var settings=button(spanish?'Preferencias de cookies':'Cookie preferences',function(){box.hidden=false;box.querySelector('button').focus();});settings.style.cssText+=';display:block;margin:12px auto';(document.querySelector('footer')||document.body).appendChild(settings);
  }
  if(choice==='yes')start();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ui,{once:true});else ui();
})();
