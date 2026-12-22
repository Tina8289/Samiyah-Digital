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