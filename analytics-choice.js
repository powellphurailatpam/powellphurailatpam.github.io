(() => {
  const key = 'portfolio-analytics-v1';
  const id = 'G-HSYN2S5FVR';
  const settings = document.getElementById('analytics-settings');
  if (!settings) return;
  let choice, loaded = false;
  try { choice = localStorage.getItem(key); } catch {}
  const box = document.createElement('aside');
  box.setAttribute('aria-label', 'Analytics preferences');
  box.style.cssText = 'position:fixed;z-index:99;right:14px;bottom:14px;max-width:min(390px,calc(100% - 28px));max-height:75vh;overflow:auto;padding:18px;border:1px solid #b9bbb1;border-radius:12px;background:#faf9f4;color:#21221f;box-shadow:0 5px 28px #21221f20;font-size:15px';
  box.innerHTML = '<strong>Allow analytics cookies?</strong><p style="margin:6px 0 14px">With your permission, Google Analytics uses cookies to measure visits and clicks on this portfolio. You can change your choice in the footer. <a class="text" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">How Google uses data</a></p><div style="display:flex;flex-wrap:wrap;gap:10px"><button type="button" class="btn">Decline</button><button type="button" class="btn">Allow</button></div>';
  document.body.append(box);
  const [no, yes] = box.querySelectorAll('button');
  function start() {
    if (loaded || location.hostname !== 'powellphurailatpam.github.io') return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js', new Date());
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none'});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function choose(value) {
    choice = value;
    try { localStorage.setItem(key,value); } catch {}
    box.hidden = true;
    window['ga-disable-' + id] = value !== 'yes';
    if (value === 'yes') start();
    else {
      for (const name of ['_ga','_ga_'+id.slice(2)]) document.cookie = name+'=; Max-Age=0; Path=/; Secure';
      if (loaded) location.reload();
    }
  }
  no.onclick = () => choose('no');
  yes.onclick = () => choose('yes');
  settings.onclick = () => {box.hidden = false; (choice === 'yes' ? yes : no).focus();};
  box.hidden = choice === 'yes' || choice === 'no';
  if (choice === 'yes') start();
})();