// A « réponse courte » question for the chat's Visualizer: fields to fill, each inline in its line of a figure (an exchange or a table).
// Usage: under <div id="widget"></div>, load this script, then call champs(V, {"T":…,"Q":[…],"F":[…],"N":[…]}).
// No closing script tag in these comments: the script must still work pasted inline.
// F, one line each: « > text » a segment sent to the right, « < text » to the left (drawn between two vertical lines, named by N),
// « | a | b » a table row (a table's first row is its header), anything else a caption. In a line, (7) is field 7,
// unless a letter or digit comes right before it, as in D(2); \(7) stays text. « Envoyer » sends « (1) … (2) … ».
(function(){
var CSS='#v,#q{font-size:14px;line-height:1.55;color:var(--text-primary)}#q{margin:0 0 .75rem}#v{margin:0 0 .9rem;padding-bottom:.6rem;border-bottom:0.5px solid var(--border-strong)}#v:empty{display:none}#q .h{font-weight:500;margin-bottom:.4rem}'
+'#v p,#q p{margin:.3rem 0}#v ul,#q ul{margin:.2rem 0 .4rem;padding-left:1.3rem}#v b,#q b{font-weight:500}#v pre,#q pre{font-family:var(--font-mono);font-size:13px;line-height:1.45;background:var(--bg-neutral);padding:8px 10px;border-radius:var(--radius);overflow-x:auto;margin:.4rem 0}'
+'#f{overflow-x:auto;margin:.9rem 0 0;color:var(--text-primary)}#f .in{display:inline-block;min-width:100%;vertical-align:top}#f b{font-weight:500}'
+'#f .nm{display:flex;justify-content:space-between;gap:16px;font-size:13px;font-weight:500;padding:0 0 4px}'
+'#f .dg{border-left:2px solid var(--text-primary);border-right:2px solid var(--text-primary);padding:6px 0}'
+'#f .lb{text-align:center;white-space:nowrap;font-family:var(--font-mono);font-size:14px;line-height:30px;padding:0 10px}'
+'#f .ar{display:flex;align-items:center;color:var(--text-secondary);margin:0 0 10px}#f .ar .ln{flex:1;border-top:1.5px solid currentColor}#f .ar svg{flex:none}'
+'#f .cap{font-size:13px;color:var(--text-secondary);white-space:nowrap;padding:4px 0 6px}#f .dg .cap{text-align:center;padding:4px 10px 8px}'
+'#f table{border-collapse:collapse;margin:4px 0 8px;font-family:var(--font-mono);font-size:14px}#f .dg table{margin:4px auto 8px}'
+'#f th,#f td{border:0.5px solid var(--border-strong);padding:2px 8px;line-height:30px;white-space:nowrap;text-align:center;font-weight:400}#f th{font-weight:500;background:var(--bg-neutral)}#f th:first-child,#f td:first-child{text-align:left}'
+'#f input.f{display:inline-block!important;height:26px!important;padding:0 6px!important;margin:0 2px!important;font-family:var(--font-mono)!important;font-size:14px!important;line-height:normal!important;vertical-align:middle!important;box-sizing:border-box!important;flex:none!important}';
var AR='<svg width="9" height="10" viewBox="0 0 9 10" aria-hidden="true"><path d="M0 0 L9 5 L0 10 Z" fill="currentColor"/></svg>',
AL='<svg width="9" height="10" viewBox="0 0 9 10" aria-hidden="true"><path d="M9 0 L0 5 L9 10 Z" fill="currentColor"/></svg>';
function e(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function md(A){var h='',u=false,c=false;A.forEach(function(l){if(l==='```'){if(u){h+='</ul>';u=false}h+=c?'</pre>':'<pre>';c=!c;return}if(c){h+=(h.slice(-5)==='<pre>'?'':'\n')+e(l);return}
var li=l.indexOf('- ')===0,t=e(li?l.slice(2):l).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');if(li&&!u){h+='<ul>';u=true}if(!li&&u){h+='</ul>';u=false}h+=li?'<li>'+t+'</li>':'<p>'+t+'</p>'});
if(u)h+='</ul>';if(c)h+='</pre>';return h}
function txt(s){return e(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}
function line(s){var h='',k=0,m,re=/\\\((\d+)\)|\((\d+)\)/g;s=String(s);
while((m=re.exec(s))){if(m[2]&&/[0-9A-Za-zÀ-ÿ]/.test(s.charAt(m.index-1)))continue;
h+=txt(s.slice(k,m.index))+(m[1]?e('('+m[1]+')'):'<input class="f" data-n="'+m[2]+'" placeholder="('+m[2]+')" aria-label="Champ '+m[2]+'" autocomplete="off" spellcheck="false">');k=re.lastIndex}
return h+txt(s.slice(k))}
function fig(F,N){var h='',tb=null,ex=F.some(function(l){return /^[<>] /.test(l)});
function end(){if(tb){h+='<table>'+tb.join('')+'</table>';tb=null}}
F.forEach(function(l){l=String(l);
if(l.charAt(0)==='|'){var t=tb?'td':'th',c=l.replace(/^\|\s*/,'').replace(/\s*\|\s*$/,'').split(/\s*\|\s*/);tb=tb||[];
tb.push('<tr>'+c.map(function(x){return '<'+t+'>'+line(x)+'</'+t+'>'}).join('')+'</tr>');return}
end();var d=l.slice(0,2);
if(d==='> '||d==='< ')h+='<div class="lb">'+line(l.slice(2))+'</div><div class="ar">'+(d==='> '?'<div class="ln"></div>'+AR:AL+'<div class="ln"></div>')+'</div>';
else h+='<div class="cap">'+line(l)+'</div>'});
end();if(ex)h=(N.length?'<div class="nm"><span>'+txt(N[0]||'')+'</span><span>'+txt(N[1]||'')+'</span></div>':'')+'<div class="dg">'+h+'</div>';
return '<div class="in">'+h+'</div>'}
window.champs=function(V,o){
if(typeof V==='string')V=[V];V=V||[];o=o||{};
var T=o.T||'',Q=o.Q||[],F=o.F||[],N=o.N||[];
var box=document.getElementById('widget')||document.body;
box.innerHTML='<h2 class="sr-only">Réponse courte : remplir chaque champ de la figure, puis envoyer.</h2><style>'+CSS+'</style>'
+'<div id="v"></div><div id="q"></div><div id="f"></div>'
+'<div style="display:flex;gap:8px;align-items:center;margin-top:12px;flex-wrap:wrap">'
+'<span style="flex:1"></span><button id="send">Envoyer ↗</button></div>'
+'<div id="err" style="font-size:13px;color:var(--text-danger);min-height:18px;margin-top:4px"></div>';
document.getElementById('v').innerHTML=md(V);
document.getElementById('q').innerHTML='<div class="h">'+e(T)+'</div>'+md(Q);
document.getElementById('f').innerHTML=fig(F,N);
var err=document.getElementById('err'),send=document.getElementById('send');
var ins=[].slice.call(box.querySelectorAll('#f input.f')).sort(function(a,b){return a.dataset.n-b.dataset.n});
function fit(i){var w='calc('+Math.max(5.5,i.value.length)+'ch + 18px)';['width','min-width','max-width'].forEach(function(p){i.style.setProperty(p,w,'important')})}
ins.forEach(function(i,k){fit(i);
i.addEventListener('input',function(){fit(i);err.textContent=''});
i.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();if(k+1<ins.length)ins[k+1].focus();else send.click()}})});
send.onclick=function(){var m=ins.filter(function(i){return !i.value.trim()});
if(m.length){err.textContent='Remplis chaque champ d’abord : '+m.map(function(i){return '('+i.dataset.n+')'}).join(' ');return}
if(typeof sendPrompt==='function')sendPrompt(ins.map(function(i){return '('+i.dataset.n+') '+i.value.trim()}).join(' '))};
};
})();
