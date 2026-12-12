// A « cases à cocher » question for the chat's Visualizer: the choices as boxes to tick.
// Usage: under <div id="widget"></div>, load this script, then call cases(V, {"T":…,"Q":[…],"R":[…]}).
// No closing script tag in these comments: the script must still work pasted inline.
(function(){
var CSS='#v,#q{font-size:14px;line-height:1.55;color:var(--text-primary)}#q{margin:0 0 .75rem}#v{margin:0 0 .9rem;padding-bottom:.6rem;border-bottom:0.5px solid var(--border-strong)}#v:empty{display:none}#q .h{font-weight:500;margin-bottom:.4rem}'
+'#v p,#q p{margin:.3rem 0}#v ul,#q ul{margin:.2rem 0 .4rem;padding-left:1.3rem}#v b,#q b{font-weight:500}#v pre,#q pre{font-family:var(--font-mono);font-size:13px;line-height:1.45;background:var(--bg-neutral);padding:8px 10px;border-radius:var(--radius);overflow-x:auto;margin:.4rem 0}'
+'#C{display:flex;flex-direction:column;gap:8px;padding:.25rem 0;user-select:none}'
+'.it{font-size:13px;line-height:1.35;padding:8px 10px;border:1.5px solid var(--border-strong);border-radius:var(--radius);background:var(--surface-2);cursor:pointer;min-height:40px;display:flex;align-items:center;gap:10px;color:var(--text-primary);transition:border-color .15s,background .15s,transform .1s}'
+'.it:hover{border-color:var(--border-stronger)}.it:active{transform:scale(.99)}'
+'.bx{flex:none;width:18px;height:18px;border:1.5px solid var(--border-stronger);border-radius:5px;display:flex;align-items:center;justify-content:center;transition:background .15s,border-color .15s}'
+'.bx i{font-size:14px;color:#fff;transform:scale(0);transition:transform .35s cubic-bezier(.34,1.56,.64,1)}'
+'.it.on{border-color:#7F77DD;background:#7F77DD26}.on .bx{background:#7F77DD;border-color:#7F77DD}.on .bx i{transform:scale(1)}';
function e(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function md(A){var h='',u=false,c=false;A.forEach(function(l){if(l==='```'){if(u){h+='</ul>';u=false}h+=c?'</pre>':'<pre>';c=!c;return}if(c){h+=(h.slice(-5)==='<pre>'?'':'\n')+e(l);return}
var li=l.indexOf('- ')===0,t=e(li?l.slice(2):l).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');if(li&&!u){h+='<ul>';u=true}if(!li&&u){h+='</ul>';u=false}h+=li?'<li>'+t+'</li>':'<p>'+t+'</p>'});
if(u)h+='</ul>';if(c)h+='</pre>';return h}
window.cases=function(V,o){
if(typeof V==='string')V=[V];V=V||[];o=o||{};
var T=o.T||'',Q=o.Q||[],R=o.R||[],LETTRES=o.LETTRES||"ABCDEFGHIJKLMNOPQRSTUVWXYZ",on={};
var box=document.getElementById('widget')||document.body;
box.innerHTML='<h2 class="sr-only">Cases à cocher : cocher les choix, puis envoyer leurs lettres.</h2><style>'+CSS+'</style>'
+'<div id="v"></div><div id="q"></div><div id="C"></div>'
+'<div style="display:flex;gap:8px;align-items:center;margin-top:12px;flex-wrap:wrap">'
+'<span id="out" style="font-size:14px;font-family:var(--font-mono);color:var(--text-secondary)">—</span>'
+'<span style="flex:1"></span><button id="clr">Tout effacer</button><button id="send">Envoyer ↗</button></div>'
+'<div id="err" style="font-size:13px;color:var(--text-danger);min-height:18px;margin-top:4px"></div>';
document.getElementById('v').innerHTML=md(V);
document.getElementById('q').innerHTML='<div class="h">'+e(T)+'</div>'+md(Q);
var Ce=document.getElementById('C');
R.forEach(function(t,j){var d=document.createElement('div');d.className='it';d.tabIndex=0;d.setAttribute('role','checkbox');
d.innerHTML='<span class="bx"><i class="ti ti-check" aria-hidden="true"></i></span><span></span>';d.lastChild.textContent=LETTRES[j]+'. '+t;
d.onclick=function(){on[j]=!on[j];paint()};d.onkeydown=function(ev){if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();d.onclick()}};Ce.appendChild(d)});
function sel(){var s=[];R.forEach(function(_,j){if(on[j])s.push(LETTRES[j])});return s}
function paint(){[].forEach.call(Ce.children,function(d,j){d.classList.toggle('on',!!on[j]);d.setAttribute('aria-checked',on[j]?'true':'false')});
var s=sel();document.getElementById('out').textContent=s.length?s.join(' '):'—';document.getElementById('err').textContent=''}
document.getElementById('clr').onclick=function(){on={};paint()};
document.getElementById('send').onclick=function(){var s=sel();if(!s.length){document.getElementById('err').textContent='Coche au moins une case d’abord.';return}if(typeof sendPrompt==='function')sendPrompt(s.join(' '))};
paint();
};
})();
