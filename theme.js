(function(){
var KEY="sdxtheme",root=document.documentElement,mq=window.matchMedia("(prefers-color-scheme: light)");
function saved(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
var mode=saved()||(mq.matches?"light":"dark");
var MAP={"#ffc400":"#0ea5e9","#ff9100":"#0284c7","#080d18":"#f4f9fd","#111827":"#ffffff","#151e2e":"#ffffff","#111c30":"#e0f2fe","#202d40":"#e6f1f8","#283448":"#d3e0ea","#344056":"#c5d5e2","#8fa0b8":"#556579"};
var TXT={"#fff":"#17202e","#ffffff":"#17202e","white":"#17202e","#eee":"#222b38","#ddd":"#333d4b","#ccc":"#465264","#bbb":"#4b5768","#aaa":"#5b6778"};
function light(c){
c=c.replace(/(^|[;{\s"])color\s*:\s*(#[0-9a-f]{3,6}|white)\b/gi,function(m,p,v){return p+"color:"+(TXT[v.toLowerCase()]||v);});
return c.replace(/#[0-9a-f]{6}\b/gi,function(v){return MAP[v.toLowerCase()]||v;});}
function paint(){
[].forEach.call(document.querySelectorAll("style"),function(s){if(s.orig===undefined)s.orig=s.textContent;s.textContent=mode==="light"?light(s.orig):s.orig;});
[].forEach.call(document.querySelectorAll("[style]"),function(e){if(e.closest("#lb")||e.closest("#sdxmenu"))return;var o=e.getAttribute("data-o");
if(mode==="light"){if(o===null){o=e.getAttribute("style");e.setAttribute("data-o",o);e.setAttribute("style",light(o));}}
else if(o!==null){e.setAttribute("style",o);e.removeAttribute("data-o");}});
root.setAttribute("data-theme",mode);root.style.colorScheme=mode;
var b=document.getElementById("sdxmode");if(b)b.textContent=mode==="light"?"🌙":"☀️";}
function ui(){
var h=document.querySelector("header");if(!h)return paint();
var css=document.createElement("style");
css.textContent="header{display:flex;align-items:center;gap:12px}.sdxb{background:none;border:0;font-size:24px;cursor:pointer;color:#ffc400;line-height:1}#sdxmode{margin-left:auto}footer{display:none}"
+"#sdxshade{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:998;display:none}#sdxmenu{position:fixed;top:0;bottom:0;left:0;width:250px;max-width:80%;overflow:auto;background:#111827;z-index:999;padding:18px;display:none;text-align:left}"
+"#sdxmenu a{display:block;padding:14px 4px;border-bottom:1px solid #283448;color:#fff;text-decoration:none;font-size:15px}#sdxmenu p{color:#8fa0b8;font-size:12px;margin-top:18px}";
document.head.appendChild(css);
function btn(t,l){var b=document.createElement("button");b.className="sdxb";b.textContent=t;b.setAttribute("aria-label",l);return b;}
var m=btn("☰","Menu"),t=btn("","Change theme"),shade=document.createElement("div"),nav=document.createElement("nav");
t.id="sdxmode";shade.id="sdxshade";nav.id="sdxmenu";
nav.innerHTML=[["./","Home"],["./#guides","Guides"],["about.html","About"],["contact.html","Contact"],["privacy-policy.html","Privacy Policy"],["disclaimer.html","Disclaimer"],["https://www.instagram.com/official5911gaming/","Instagram"]].map(function(x){return '<a href="'+x[0]+'">'+x[1]+'</a>';}).join("")+"<p>© 2026 SDX GAMES. All Rights Reserved.</p>";
function open(v){nav.style.display=shade.style.display=v?"block":"none";}
m.onclick=function(){open(true);};shade.onclick=function(){open(false);};nav.onclick=function(e){if(e.target.tagName==="A")open(false);};
t.onclick=function(){mode=mode==="light"?"dark":"light";try{localStorage.setItem(KEY,mode);}catch(e){}paint();};
h.insertBefore(m,h.firstChild);h.appendChild(t);document.body.appendChild(shade);document.body.appendChild(nav);paint();}
paint();document.addEventListener("DOMContentLoaded",ui);
if(mq.addEventListener)mq.addEventListener("change",function(){if(!saved()){mode=mq.matches?"light":"dark";paint();}});
})();
