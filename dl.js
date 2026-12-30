(function(){
// Purana count yahan jod sakte ho:
var OLD={"bvs3d.apk":0,"owcd.apk":0};
var API="https://abacus.jasoncameron.dev/",NS="/sdxgames.github.io/";
[].slice.call(document.querySelectorAll("[data-apk]")).forEach(function(el){
var apk=el.getAttribute("data-apk"),key=apk.replace(".apk","");
function show(v){if(el.hasAttribute&&el.hasAttribute("data-num")){el.textContent=(v+(OLD[apk]||0)).toLocaleString("en-IN");return;}el.textContent=" • "+(v+(OLD[apk]||0)).toLocaleString("en-IN")+" downloads";el.style.display="inline";}
function call(op){return fetch(API+op+NS+key,{keepalive:true,cache:"no-store"}).then(function(r){if(r.status===404)return{value:0};if(!r.ok)throw 0;return r.json();}).then(function(d){show(d.value);}).catch(function(){});}
call("get");
var btn=document.getElementById("dl");
if(btn)btn.addEventListener("click",function(){var f="sdxclick-"+key;try{if(localStorage.getItem(f))return;localStorage.setItem(f,"1");}catch(e){}call("hit");});
});
})();
