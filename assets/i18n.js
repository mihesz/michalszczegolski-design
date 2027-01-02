/* language switch: EN is the page as written; PL swaps the texts from assets/i18n-pl.js */
(function(){
var L=window.__lang||'en',D=window.__PL||null,doc=document;
var SRC=(doc.currentScript&&doc.currentScript.src)||'';var ROOTS=[doc];
function loadDict(cb){if(D){cb();return}if(window.__PL){D=window.__PL;cb();return}var s=doc.createElement('script');s.src=SRC.replace(/i18n\.js(\?.*)?$/,function(m,q){return 'i18n-pl.js'+(q||'')});s.onload=function(){D=window.__PL||null;if(D)cb()};(doc.head||doc.documentElement).appendChild(s)}
function setLang(l){if(l===L||window.__xNoSwitch)return;try{localStorage.setItem('ms-lang',l)}catch(e){}try{var u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(history.state,'',u.href)}}catch(e){}
 var go=function(){RDY=1;show();L=l;window.__lang=l;doc.documentElement.lang=l;if(l==='pl'){for(var i=0;i<ROOTS.length;i++)walk(ROOTS[i])}else restore();wire()};if(l==='pl')loadDict(go);else go()}
var SEL='.xlang,.ae-lang,.ae-mlang,.xnl';
function code(e){var s=(e.textContent||'').trim().toLowerCase();return s==='pl'||s==='en'?s:null}
function pickEl(t){if(!t||!t.closest)return null;var x=t.closest(SEL);if(!x)return null;var e=t;while(e&&e!==x){if(e.parentNode===x)return code(e)?e:null;e=e.parentNode}return null}
doc.addEventListener('click',function(ev){var e=pickEl(ev.target);if(!e)return;ev.preventDefault();ev.stopPropagation();setLang(code(e))},true);
doc.addEventListener('keydown',function(ev){if(ev.key!=='Enter'&&ev.key!==' ')return;var e=pickEl(ev.target);if(!e)return;ev.preventDefault();ev.stopPropagation();setLang(code(e))},true);
var st=doc.createElement('style');st.textContent='/*xi18n*/html,html *{-webkit-tap-highlight-color:rgba(0,0,0,0) !important}.xls{display:none !important}.xlang>*,.xnl>*,.ae-lang button,.ae-mlang button{color:var(--tx,#242424) !important;opacity:1 !important;font-weight:500 !important}.xlang>*,.xnl>*{cursor:pointer}'+('html[lang=pl] .xly-tip::after{content:"Dotknij karty" !important}html[lang=pl] body .he-nth .ly-card .nx-st.nx-oncard p:first-child>span:first-child::after{content:"Polska" !important}');
(doc.head||doc.documentElement).appendChild(st);
function xlh(cur){var gs=document.querySelectorAll(".xlang,.ae-lang,.ae-mlang,.xnl");for(var i=0;i<gs.length;i++){var g=gs[i],ns=[].slice.call(g.childNodes);for(var j=0;j<ns.length;j++){var n=ns[j];if(n.nodeType===3){if(n.data.trim()==="/"){var s=document.createElement("span");s.className="xls";s.textContent=n.data;g.replaceChild(s,n)}}else if(n.nodeType===1&&n.className!=="xls"){var c=(n.textContent||"").trim().toLowerCase();if(c==="pl"||c==="en"){var hide=c===cur;if((n.style.display==="none")!==hide)n.style.display=hide?"none":""}}}}}
function lnk(){for(var r=0;r<ROOTS.length;r++){var q=ROOTS[r].querySelectorAll('a[data-pl]');for(var i=0;i<q.length;i++){var e=q[i],p=L==='pl';if(!e.__en)e.__en=[e.getAttribute('href'),e.textContent];var h=p?e.getAttribute('data-pl'):e.__en[0],t=p&&e.getAttribute('data-plt')||e.__en[1];if(e.getAttribute('href')!==h)e.setAttribute('href',h);if(e.textContent!==t)e.textContent=t}}}
function wire(){xlh(L);lnk();var xs=doc.querySelectorAll(SEL);for(var i=0;i<xs.length;i++){var x=xs[i],it=[],j;for(j=0;j<x.children.length;j++)if(code(x.children[j]))it.push(x.children[j]);if(it.length<2)continue;
 var cols=null;if(L==='pl'&&!x.__w&&it[0].tagName!=='BUTTON'){var c0=getComputedStyle(it[0]),c1=getComputedStyle(it[1]);cols=[[c0.color,c0.fontWeight,c0.opacity],[c1.color,c1.fontWeight,c1.opacity]]}
 for(j=0;j<it.length;j++){var e=it[j],c=code(e),on=c===L;if(e.tagName==='BUTTON'){if(e.classList.contains('is-on')!==on)e.classList.toggle('is-on',on)}else{if(!e.__w){e.setAttribute('role','button');e.tabIndex=0}}
  if(e.getAttribute('aria-pressed')!==(on?'true':'false'))e.setAttribute('aria-pressed',on?'true':'false');if(!e.__w){e.__w=1;e.setAttribute('lang',c)}}x.__w=1}}
var wq=0;function wireSoon(){if(wq)return;wq=1;(window.requestAnimationFrame||setTimeout)(function(){wq=0;wire()})}
var M={Jan:'sty',Feb:'lut',Mar:'mar',Apr:'kwi',May:'maj',Jun:'cze',Jul:'lip',Aug:'sie',Sep:'wrz',Oct:'pa\u017a',Nov:'lis',Dec:'gru'};
var SC=[['.xg-f','Industrial','Wzornictwo'],['.xg-f','design','przemys\u0142owe']];
var CX=[['.ly-card','Industrial design','Wzornictwo']];
function tr(s,p){var k=s.replace(/\s+/g,' ').trim();if(!k)return null;var v=null;if(p&&p.closest)for(var ci=0;ci<CX.length;ci++)if(k===CX[ci][1]&&p.closest(CX[ci][0])){v=CX[ci][2];break}if(v==null)v=Object.prototype.hasOwnProperty.call(D,k)?D[k]:null;
 if(v==null){var m=/^\/\/Project (\d+) \u2014 (.*)$/.exec(k);if(m)v='//Projekt '+m[1]+' \u2014 '+m[2].replace('Own concept','Koncept w\u0142asny');
  else if(/^\/\/[^/].*, \d{4}$/.test(k)&&k.indexOf('Own concept')>=0)v=k.replace('Own concept','Koncept w\u0142asny');
  else if((m=/^(.*) \u00b7 No\. (\d+)$/.exec(k))&&Object.prototype.hasOwnProperty.call(D,m[1]))v=D[m[1]]+' \u00b7 nr '+m[2];else if(p&&p.closest){if(M[k]&&/nx-mo/.test(p.className||''))v=M[k];else for(var i=0;i<SC.length;i++)if(k===SC[i][1]&&p.closest(SC[i][0])){v=SC[i][2];break}}}
 if(v==null||v===k)return null;return /^\s*/.exec(s)[0]+v+/\s*$/.exec(s)[0]}
var AT=['aria-label','title','placeholder','alt'];
function el(e){for(var i=0;i<AT.length;i++){var a=AT[i],v=e.getAttribute&&e.getAttribute(a);if(v){var k='@'+a+'='+v.replace(/\s+/g,' ').trim();if(Object.prototype.hasOwnProperty.call(D,k)&&D[k]!==v){if(!e.__oa)e.__oa={},e.__ta={};e.__oa[a]=v;e.__ta[a]=D[k];DONE.add(e);e.setAttribute(a,D[k])}}}}
function txt(n){var p=n.parentNode;if(!p)return;var tg=p.nodeName;if(tg==='SCRIPT'||tg==='STYLE'||tg==='NOSCRIPT')return;var lk=tg==='A'||tg==='BUTTON',v=tr(n.data,p.nodeType===1?p:null);if(v!=null&&v!==n.data){if(lk)p.setAttribute('data-o',n.data.replace(/\s+/g,' ').trim());n.__o=n.data;n.__t=v;DONE.add(n);n.data=v}else if(lk&&!n.__o){var o=p.getAttribute('data-o'),k=n.data.replace(/\s+/g,' ').trim();if(o&&k&&o!==k&&Object.prototype.hasOwnProperty.call(D,o)&&String(D[o]).replace(/\s+/g,' ').trim()===k){/* a hard space in the translation counts as a space */n.__o=/^\s*/.exec(n.data)[0]+o+/\s*$/.exec(n.data)[0];n.__t=n.data;DONE.add(n)}}}
var DONE=new Set();function restore(){DONE.forEach(function(n){if(n.nodeType===3){if(n.data===n.__t)n.data=n.__o}else if(n.__oa){for(var a in n.__oa)if(n.getAttribute(a)===n.__ta[a])n.setAttribute(a,n.__oa[a])}});DONE.clear()}
function walk(r){if(!r)return;if(r.nodeType===3){txt(r);return}if(r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)return;if(r.nodeType===1)el(r);var w=doc.createTreeWalker(r,5),n;while(n=w.nextNode()){if(n.nodeType===3)txt(n);else{el(n);if(n.shadowRoot)walk(n.shadowRoot)}}}
function watch(r){if(r!==doc)ROOTS.push(r);new MutationObserver(function(ms){var go=RDY&&L==='pl'&&D;for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='childList'){for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];if(go)walk(n);if(n.nodeType===1)wireSoon()}}else if(m.type==='attributes'&&m.attributeName==='class'){var tp=m.target.parentNode;if(m.target.tagName==='BUTTON'&&tp&&tp.matches&&tp.matches(SEL))wireSoon()}else if(go){if(m.type==='characterData')txt(m.target);else el(m.target)}}}).observe(r,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT.concat(['class'])})}
{var as=Element.prototype.attachShadow;Element.prototype.attachShadow=function(o){var r=as.call(this,o);try{watch(r)}catch(e){}return r}}
var RDY=0;function hyd(){var m=doc.querySelector('main');if(!m)return false;for(var k in m)if(k.indexOf('__react')===0)return true;return false}
function show(){doc.documentElement.classList.remove('xi-w')}
function first(){if(RDY)return;RDY=1;if(L==='pl'&&D)for(var i=0;i<ROOTS.length;i++)walk(ROOTS[i]);wire();show()}
watch(doc);(function wait(n){if(RDY)return;if(L!=='pl'){first();return}if(hyd()||n>90){var G=window.__xiGate==null?2:window.__xiGate;(function fr(k){if(k<=0)first();else requestAnimationFrame(function(){fr(k-1)})})(G);return}requestAnimationFrame(function(){wait(n+1)})})(0);
doc.addEventListener('DOMContentLoaded',function(){wire()});setTimeout(first,2500);
window.__setLang=setLang;
})();
