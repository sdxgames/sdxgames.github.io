(function(){
var els=[].slice.call(document.querySelectorAll("[data-apk]"));if(!els.length)return;
var KEY="sdxdl";
function show(t){els.forEach(function(e){var n=t[e.getAttribute("data-apk")];if(n!==undefined){e.textContent=" • ⬇ "+n.toLocaleString("en-IN")+" downloads";e.style.display="inline";}});}
var old=null;try{old=JSON.parse(localStorage.getItem(KEY));}catch(e){}
if(old){show(old.t);if(Date.now()-old.at<600000)return;}
fetch("https://api.github.com/repos/sdxgames/sdxgames.github.io/releases?per_page=100").then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(rel){
var t={};rel.forEach(function(x){if(!x.draft)x.assets.forEach(function(a){t[a.name]=(t[a.name]||0)+a.download_count;});});
show(t);try{localStorage.setItem(KEY,JSON.stringify({at:Date.now(),t:t}));}catch(e){}}).catch(function(){});
})();
