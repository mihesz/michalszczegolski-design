/* language switch: EN is the page as written; PL swaps the texts from assets/i18n-pl.js */
(function(){
var L=window.__lang||'en',D=window.__PL||null,doc=document;
function setLang(l){if(l===L||window.__xNoSwitch)return;var ok=1;try{localStorage.setItem('ms-lang',l)}catch(e){ok=0}var u=new URL(location.href);if(ok)u.searchParams.delete('lang');else u.searchParams.set('lang',l);if(u.href===location.href)location.reload();else{location.replace(u.href);if(u.pathname+u.search===location.pathname+location.search)location.reload()}}
var SEL='.xlang,.ae-lang,.ae-mlang,.xnl';
function code(e){var s=(e.textContent||'').trim().toLowerCase();return s==='pl'||s==='en'?s:null}
function pickEl(t){if(!t||!t.closest)return null;var x=t.closest(SEL);if(!x)return null;var e=t;while(e&&e!==x){if(e.parentNode===x)return code(e)?e:null;e=e.parentNode}return null}
doc.addEventListener('click',function(ev){var e=pickEl(ev.target);if(!e)return;ev.preventDefault();ev.stopPropagation();setLang(code(e))},true);
doc.addEventListener('keydown',function(ev){if(ev.key!=='Enter'&&ev.key!==' ')return;var e=pickEl(ev.target);if(!e)return;ev.preventDefault();ev.stopPropagation();setLang(code(e))},true);
var st=doc.createElement('style');st.textContent='/*xi18n*/.xlang>*,.xnl>*{cursor:pointer}'+(L==='pl'?'html[lang=pl] .xly-tip::after{content:"Dotknij, aby odwr\\F3 ci\\107 " !important}html[lang=pl] body .he-nth .ly-card .nx-st.nx-oncard p:first-child>span:first-child::after{content:"Polska" !important}':'');
(doc.head||doc.documentElement).appendChild(st);
function wire(){var xs=doc.querySelectorAll(SEL);for(var i=0;i<xs.length;i++){var x=xs[i],it=[],j;for(j=0;j<x.children.length;j++)if(code(x.children[j]))it.push(x.children[j]);if(it.length<2)continue;
 var cols=null;if(L==='pl'&&!x.__w&&it[0].tagName!=='BUTTON'){var c0=getComputedStyle(it[0]),c1=getComputedStyle(it[1]);cols=[[c0.color,c0.fontWeight,c0.opacity],[c1.color,c1.fontWeight,c1.opacity]]}
 for(j=0;j<it.length;j++){var e=it[j],c=code(e),on=c===L;if(e.tagName==='BUTTON'){if(e.classList.contains('is-on')!==on)e.classList.toggle('is-on',on)}else{if(!e.__w){e.setAttribute('role','button');e.tabIndex=0}if(cols){var q=on?cols[0]:cols[1];e.style.setProperty('color',q[0],'important');e.style.setProperty('font-weight',q[1],'important');e.style.setProperty('opacity',q[2],'important')}}
  if(e.getAttribute('aria-pressed')!==(on?'true':'false'))e.setAttribute('aria-pressed',on?'true':'false');if(!e.__w){e.__w=1;e.setAttribute('lang',c)}}x.__w=1}}
var wq=0;function wireSoon(){if(wq)return;wq=1;(window.requestAnimationFrame||setTimeout)(function(){wq=0;wire()})}
var M={Jan:'sty',Feb:'lut',Mar:'mar',Apr:'kwi',May:'maj',Jun:'cze',Jul:'lip',Aug:'sie',Sep:'wrz',Oct:'pa\u017a',Nov:'lis',Dec:'gru'};
var SC=[['.xg-f','Industrial','Wzornictwo'],['.xg-f','design','przemys\u0142owe']];
function tr(s,p){var k=s.replace(/\s+/g,' ').trim();if(!k)return null;var v=Object.prototype.hasOwnProperty.call(D,k)?D[k]:null;
 if(v==null){var m=/^\/\/Project (\d+) \u2014 (.*)$/.exec(k);if(m)v='//Projekt '+m[1]+' \u2014 '+m[2].replace('Own concept','Koncept w\u0142asny');
  else if((m=/^(.*) \u00b7 No\. (\d+)$/.exec(k))&&Object.prototype.hasOwnProperty.call(D,m[1]))v=D[m[1]]+' \u00b7 nr '+m[2];else if(p&&p.closest){if(M[k]&&/nx-mo/.test(p.className||''))v=M[k];else for(var i=0;i<SC.length;i++)if(k===SC[i][1]&&p.closest(SC[i][0])){v=SC[i][2];break}}}
 if(v==null||v===k)return null;return /^\s*/.exec(s)[0]+v+/\s*$/.exec(s)[0]}
var AT=['aria-label','title','placeholder','alt'];
function el(e){for(var i=0;i<AT.length;i++){var a=AT[i],v=e.getAttribute&&e.getAttribute(a);if(v){var k='@'+a+'='+v.replace(/\s+/g,' ').trim();if(Object.prototype.hasOwnProperty.call(D,k)&&D[k]!==v)e.setAttribute(a,D[k])}}}
function txt(n){var p=n.parentNode;if(!p)return;var tg=p.nodeName;if(tg==='SCRIPT'||tg==='STYLE'||tg==='NOSCRIPT')return;var v=tr(n.data,p.nodeType===1?p:null);if(v!=null&&v!==n.data)n.data=v}
function walk(r){if(!r)return;if(r.nodeType===3){txt(r);return}if(r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)return;if(r.nodeType===1)el(r);var w=doc.createTreeWalker(r,5),n;while(n=w.nextNode()){if(n.nodeType===3)txt(n);else{el(n);if(n.shadowRoot)walk(n.shadowRoot)}}}
function watch(r){var go=L==='pl'&&D;new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='childList'){for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];if(go)walk(n);if(n.nodeType===1)wireSoon()}}else if(m.type==='attributes'&&m.attributeName==='class'){var tp=m.target.parentNode;if(m.target.tagName==='BUTTON'&&tp&&tp.matches&&tp.matches(SEL))wireSoon()}else if(go){if(m.type==='characterData')txt(m.target);else el(m.target)}}}).observe(r,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT.concat(['class'])})}
if(L==='pl'&&D){var as=Element.prototype.attachShadow;Element.prototype.attachShadow=function(o){var r=as.call(this,o);try{watch(r)}catch(e){}return r}}
watch(doc);var boot=function(){if(L==='pl'&&D)walk(doc);wire()};boot();doc.addEventListener('DOMContentLoaded',boot);
window.__setLang=setLang;
})();
