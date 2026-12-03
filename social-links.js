(function(){var p=window.SITE_CONFIG||{},l=p.facebookUrl;if(!l)return;var u='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" style="flex-shrink:0;fill:currentColor"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>';function c(t){var e=document.createElement("a");return e.href=l,e.target="_blank",e.rel="noopener noreferrer",e.textContent=t,e}function b(){document.querySelectorAll("footer").forEach(function(t){if(!t.querySelector("[data-facebook-follow]")){var e=t.querySelector(".wrap")||t,o=document.createElement("p");o.setAttribute("data-facebook-follow",""),o.style.margin="16px 0";var a=c("Follow us on Facebook");a.style.display="inline-flex",a.style.alignItems="center",a.style.gap="8px",a.style.color="inherit",a.insertAdjacentHTML("afterbegin",u),o.appendChild(a);var r=e.querySelector(".footer-bottom");r?e.insertBefore(o,r):e.appendChild(o)}})}function h(){if(!/^\/blog\/.+/.test(location.pathname)||/\/blog\/(index\.html)?$/.test(location.pathname))return!1;for(var t=document.querySelectorAll('script[type="application/ld+json"]'),e=0;e<t.length;e++)if(/"@type"\s*:\s*"(Article|BlogPosting)"/.test(t[e].textContent))return!0;return!1}function m(){if(!(!h()||document.querySelector("[data-facebook-post-line]"))){var t=document.createElement("p");t.setAttribute("data-facebook-post-line",""),t.appendChild(c("See more copier moves on our Facebook page"));var e=document.querySelector("section.cta-band");if(e&&e.previousElementSibling){var o=e.previousElementSibling,a=o.querySelectorAll("h2"),r=a.length?a[a.length-1].parentNode:o;r.appendChild(t);return}var n=document.querySelector("article");if(n){var d=n.querySelectorAll("h2"),i=d[d.length-1];i?i.parentNode.insertBefore(t,i):(n.querySelector(":scope > div")||n).appendChild(t)}}}var v=".fb-float{position:fixed;left:24px;bottom:24px;z-index:90;display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;}.fb-float-circle{position:relative;width:60px;height:60px;border-radius:50%;background:#1877F2;color:#fff;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 6px 18px rgba(0,0,0,.28);transition:transform .2s ease;}.fb-float-circle::before{content:'';position:absolute;inset:-2px;border-radius:50%;background:#1877F2;z-index:-1;animation:fb-float-pulse 2.4s ease-out infinite;}.fb-float-circle svg{width:30px;height:30px;fill:currentColor;display:block;}.fb-float-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}.fb-float-label{background:#1877F2;color:#fff;font-size:12px;font-weight:700;line-height:1;padding:5px 10px;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.2);white-space:nowrap;}.fb-float:hover .fb-float-circle,.fb-float:focus-visible .fb-float-circle{transform:scale(1.06);}.fb-float:focus-visible{outline:3px solid #1877F2;outline-offset:4px;border-radius:12px;}@keyframes fb-float-pulse{0%{transform:scale(1);opacity:.55;}80%,100%{transform:scale(1.6);opacity:0;}}@media (max-width:860px){.fb-float{left:16px;bottom:80px;}}@media (prefers-reduced-motion:reduce){.fb-float-circle::before{animation:none;opacity:0;}.fb-float-circle{transition:none;}}";function f(t){var e=document.querySelectorAll(".mobile-bar"),o=0;e.forEach(function(a){var r=getComputedStyle(a);r.display==="none"||r.position!=="fixed"||(o=Math.max(o,a.getBoundingClientRect().height))}),t.style.bottom=o?Math.max(80,o+24)+"px":""}function g(){if(!document.querySelector("[data-facebook-float]")){var t=document.createElement("style");t.textContent=v,document.head.appendChild(t);var e=document.createElement("a");e.className="fb-float",e.setAttribute("data-facebook-float",""),e.href=l,e.target="_blank",e.rel="noopener noreferrer",e.setAttribute("aria-label","USA Copier Movers on Facebook"),e.innerHTML='<span class="fb-float-circle" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.03.28-1.73 1.76-1.73z"/></svg></span><span class="fb-float-label" aria-hidden="true">Follow us</span><span class="fb-float-sr">USA Copier Movers on Facebook</span>',document.body.appendChild(e),f(e),window.addEventListener("resize",function(){f(e)})}}function s(){b(),m(),g()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",s):s()})();

(function(){
var URL="https://www.google.com/preferences/source?q=usacopiermovers.com";
var TEXT="Add USA Copier Movers as a preferred source on Google";
var G='<svg viewBox="0 0 48 48" width="16" height="16" aria-hidden="true" focusable="false" style="flex-shrink:0"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
function pill(){
var p=document.createElement("p");
p.setAttribute("data-google-preferred-source","");
p.style.cssText="margin:16px 0;text-align:center";
var a=document.createElement("a");
a.href=URL;a.target="_blank";a.rel="noopener";
a.style.cssText="display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid currentColor;border-radius:999px;font-size:.85rem;line-height:1.3;text-decoration:none;color:inherit;background:rgba(255,255,255,.08)";
a.insertAdjacentHTML("afterbegin",G);
a.appendChild(document.createTextNode(TEXT));
p.appendChild(a);
return p;
}
function inFooters(){
document.querySelectorAll("footer").forEach(function(f){
if(f.querySelector("[data-google-preferred-source]"))return;
var w=f.querySelector(".wrap")||f,b=w.querySelector(".footer-bottom"),p=pill();
b?w.insertBefore(p,b):w.appendChild(p);
});
}
function isPost(){
if(!/^\/blog\/.+/.test(location.pathname)||/\/blog\/(index\.html)?$/.test(location.pathname))return false;
var s=document.querySelectorAll('script[type="application/ld+json"]');
for(var i=0;i<s.length;i++)if(/"@type"\s*:\s*"(Article|BlogPosting)"/.test(s[i].textContent))return true;
return false;
}
function inPost(){
if(!isPost())return;
var p=pill();
p.setAttribute("data-google-preferred-source-post","");
p.style.color="#0a3161";
p.firstChild.style.background="#fff";
var art=document.querySelector("article");
if(art){(art.querySelector(":scope > div")||art).appendChild(p);return;}
var c=document.querySelector("section.cta-band");
if(c&&c.parentNode)c.parentNode.insertBefore(p,c);
}
function run(){inFooters();inPost();}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run();
})();
