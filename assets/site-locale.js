/* Samiyah Digital shared language controller — SD-I18N-V1.
 * This does not create localized HTML or guarantee a third-party translation.
 * Keep selected language across navigation; render source English if translator fails.
 */
(function(){
'use strict';
const KEY='sd-selected-language';
const LANG={
 'en':'en','en-sg':'en','id':'id','ms':'ms','ms-bn':'ms','ms-sg':'ms',
 'th':'th','vi':'vi','fil':'tl','zh-sg':'zh-CN','ta-sg':'ta','ta-lk':'ta',
 'my':'my','km':'km','lo':'lo','pt-tl':'pt','tet':'tet',
 'bn':'bn','ur':'ur','ne':'ne','si':'si','dz':'dz','dv':'dv','fa-af':'fa','ps':'ps'
};
function get(){try{return localStorage.getItem(KEY)||'en'}catch(_){return 'en'}}
function normalize(code){return Object.prototype.hasOwnProperty.call(LANG,code)?code:'en'}
function notice(message){
 let el=document.getElementById('localeNotice');
 if(!el){el=document.createElement('div');el.id='localeNotice';el.setAttribute('role','status');el.setAttribute('aria-live','polite');el.style.cssText='position:fixed;right:16px;bottom:16px;background:#0B1023;color:#FFFFFF;border:1px solid #4967F5;border-radius:10px;padding:12px 18px;font-size:12px;max-width:320px;z-index:90';document.body.appendChild(el)}
 el.textContent=message;el.hidden=false;
}
function reflect(code){
 const language=LANG[code]||'en';
 document.querySelectorAll('.locale-current').forEach(el=>el.textContent=language==='zh-CN'?'ZH':language.toUpperCase());
 document.querySelectorAll('.locale-option').forEach(el=>el.setAttribute('aria-selected',el.dataset.code===code?'true':'false'));
 const blogButton=document.querySelector('.language-picker .lang');
 if(blogButton)blogButton.textContent='◎ '+(language==='zh-CN'?'ZH':language.toUpperCase())+' ⌄';
}
function translate(lang){
 if(lang==='en'){
  if(document.cookie.includes('googtrans=')){
   document.cookie='googtrans=; path=/; max-age=0';
   document.cookie='googtrans=; path=/; domain='+location.hostname+'; max-age=0';
   location.reload();
  }
  return true;
 }
 try{
  if(typeof window.doGTranslate==='function'){
   window.doGTranslate('en|'+lang);return true;
  }
  const sel=document.querySelector('.gtranslate_wrapper select');
  if(sel){
   const opt=Array.from(sel.options).find(x=>x.value===lang||x.value.endsWith('|'+lang));
   if(opt){sel.value=opt.value;sel.dispatchEvent(new Event('change',{bubbles:true}));return true}
  }
 }catch(e){return false}
 return false;
}
function apply(code,interactive){
 code=normalize(code);reflect(code);
 const lang=LANG[code];
 if(translate(lang))return;
 if(interactive)notice('Language saved. Translation provider is unavailable; English text remains visible.');
}
function chooseCode(code){
 code=normalize(code);
 try{localStorage.setItem(KEY,code)}catch(_){}
 document.querySelectorAll('.locale-panel,.language-panel').forEach(p=>p.hidden=true);
 document.querySelectorAll('.locale-toggle,.lang').forEach(t=>t.setAttribute('aria-expanded','false'));
 apply(code,true);
}
function choose(button){if(button?.dataset?.code)chooseCode(button.dataset.code)}
function start(){
 const code=normalize(get());reflect(code);
 if(LANG[code]==='en')return;
 let tries=0;
 function check(){
  if(translate(LANG[code]))return;
  if(++tries<10)setTimeout(check,450);
 }
 check();
}
window.SDLocale={get,choose,chooseCode,apply,reflect,languages:LANG};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

// Digital site analytics, independent of locale selection.
(function(){
  'use strict';
  if(location.hostname!=='digital.samiyahgroup.com'||window.sdMetricsReady)return;
  window.sdMetricsReady=true;
  const id='G-5TJDHNT6KJ', key='sd-analytics-v1';
  function enable(){
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
    const tag=document.createElement('script');
    tag.async=true;
    tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:location.hostname,page_location:location.origin+location.pathname});
    document.head.appendChild(tag);
    document.addEventListener('click',function(e){
      const a=e.target.closest('a[href^="https://wa.me/"]');
      if(a)gtag('event','whatsapp_click',{send_to:id,page_path:location.pathname,placement:a.closest('footer')?'footer':a.closest('header,nav')?'navigation':'content'});
    },true);
  }
  function mount(){
    if(navigator.globalPrivacyControl)return;
    let choice;
    try{choice=localStorage.getItem(key)}catch{}
    const panel=document.createElement('aside');
    panel.setAttribute('aria-label','Analytics preferences');
    panel.style.cssText='position:fixed;bottom:14px;left:14px;width:min(380px,calc(100vw - 28px));background:#fff;color:#102149;border:1px solid #d3dbee;border-radius:12px;box-shadow:0 8px 34px #14204724;padding:16px;font:14px/1.5 Arial;z-index:99999';
    panel.textContent='May we use Google Analytics cookies to measure page visits and WhatsApp button clicks? You can change this in the footer.';
    const buttons=document.createElement('div');
    panel.appendChild(buttons);
    for(const value of ['Allow','Decline']){
      const b=document.createElement('button');
      b.type='button';b.textContent=value;
      b.style.cssText='cursor:pointer;border:1px solid #3454c4;color:#2646b5;background:white;border-radius:6px;padding:7px 15px;margin:10px 10px 0 0;font:600 14px Arial';
      b.onclick=function(){
        try{localStorage.setItem(key,value)}catch{}
        panel.hidden=true;
        if(value==='Allow'&&choice!=='Allow')enable();
        if(value==='Decline'&&choice==='Allow'){
          window['ga-disable-'+id]=true;
          for(const name of ['_ga','_ga_'+id.slice(2)])document.cookie=name+'=; Max-Age=0; Path=/; Domain='+location.hostname;
          location.reload();
        }
        choice=value;
      };
      buttons.appendChild(b);
    }
    panel.hidden=!!choice;
    document.body.appendChild(panel);
    const pref=document.createElement('button');
    pref.type='button';pref.textContent='Analytics preferences';
    pref.style.cssText='cursor:pointer;margin-left:12px;font:inherit;color:inherit;background:none;border:0;text-decoration:underline';
    pref.onclick=function(){panel.hidden=false;buttons.firstChild.focus()};
    (document.querySelector('footer .copyright')||document.querySelector('footer')||document.body).appendChild(pref);
    if(choice==='Allow')enable();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
