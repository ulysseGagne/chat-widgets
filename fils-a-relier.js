// An association question for the chat's Visualizer: two lists joined by coloured, elastic wires.
// Usage: under <div id="widget"></div>, load this script, then call fils(V, {"T":…,"Q":[…],"L":[…],"R":[…],"UNIQUE":…}).
// No closing script tag in these comments: the script must still work pasted inline.
(function(){
var CSS='#w{position:relative;display:grid;grid-template-columns:minmax(0,1.6fr) 110px minmax(0,1fr);padding:.5rem 0;user-select:none}'
+'.col{display:flex;flex-direction:column;gap:8px;position:relative;z-index:1;align-self:center}'
+'.it{font-size:13px;line-height:1.35;padding:8px 10px;border:1.5px solid var(--border-strong);border-radius:var(--radius);background:var(--surface-2);cursor:pointer;min-height:40px;display:flex;align-items:center;color:var(--text-primary);transition:border-color .15s,background .15s}'
+'#cv{position:absolute;left:0;top:0;pointer-events:none;z-index:2}'
+'#v,#q{font-size:14px;line-height:1.55;color:var(--text-primary)}#q{margin:0 0 .75rem}#v{margin:0 0 .9rem;padding-bottom:.6rem;border-bottom:0.5px solid var(--border-strong)}#v:empty{display:none}#q .h{font-weight:500;margin-bottom:.4rem}'
+'#v p,#q p{margin:.3rem 0}#v ul,#q ul{margin:.2rem 0 .4rem;padding-left:1.3rem}#v b,#q b{font-weight:500}#v pre,#q pre{font-family:var(--font-mono);font-size:13px;line-height:1.45;background:var(--bg-neutral);padding:8px 10px;border-radius:var(--radius);overflow-x:auto;margin:.4rem 0}';
function e(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function md(A){var h='',u=false,c=false;A.forEach(function(l){if(l==='```'){if(u){h+='</ul>';u=false}h+=c?'</pre>':'<pre>';c=!c;return}if(c){h+=(h.slice(-5)==='<pre>'?'':'\n')+e(l);return}
var li=l.indexOf('- ')===0,t=e(li?l.slice(2):l).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');if(li&&!u){h+='<ul>';u=true}if(!li&&u){h+='</ul>';u=false}h+=li?'<li>'+t+'</li>':'<p>'+t+'</p>'});
if(u)h+='</ul>';if(c)h+='</pre>';return h}
window.fils=function(V,o){
if(typeof V==='string')V=[V];V=V||[];o=o||{};
var T=o.T||'',Q=o.Q||[],L=o.L||[],R=o.R||[],UNIQUE=!!o.UNIQUE;
var box=document.getElementById('widget')||document.body;
box.innerHTML='<h2 class="sr-only">Association : relier chaque énoncé à un choix avec des fils de couleur.</h2><style>'+CSS+'</style>'
+'<div id="v"></div><div id="q"></div>'
+'<div id="w"><canvas id="cv"></canvas><div class="col" id="L"></div><div></div><div class="col" id="R"></div></div>'
+'<div style="display:flex;gap:8px;align-items:center;margin-top:12px;flex-wrap:wrap">'
+'<span id="out" style="font-size:14px;font-family:var(--font-mono);color:var(--text-secondary)">—</span>'
+'<span style="flex:1"></span><button id="clr">Tout effacer</button><button id="send">Envoyer ↗</button></div>'
+'<div id="err" style="font-size:13px;color:var(--text-danger);min-height:18px;margin-top:4px"></div>';
document.getElementById('v').innerHTML=md(V);
document.getElementById('q').innerHTML='<div class="h">'+e(T)+'</div>'+md(Q);
var COL=["#7F77DD","#1D9E75","#D85A30","#D4537E","#378ADD","#639922","#BA7517","#E24B4A"];
var ab="abcdefghijklmnopqrstuvwxyz",links={},lcol={},ltime={},ropes={},tmp=null,pick=null,clock=0;
var m={x:-999,y:-999,px:-999,py:-999,in:false};
var Le=document.getElementById('L'),Re=document.getElementById('R'),w=document.getElementById('w'),cv=document.getElementById('cv'),ctx=cv.getContext('2d');
var N=24,K=0.012,C=0.42,D=0.055,RAD=70,GAIN=0.07,MAXD=26,MAXV=2.2;
function freeCol(){var n={};COL.forEach(function(c){n[c]=0});for(var k in lcol)n[lcol[k]]++;var best=COL[0];COL.forEach(function(c){if(n[c]<n[best])best=c});return best}
function spring(){var r={dx:[],dy:[],vx:[],vy:[]};for(var i=0;i<N;i++){r.dx.push(0);r.dy.push(0);r.vx.push(0);r.vy.push(0)}return r}
function verlet(a,b){var p=[];for(var i=0;i<N;i++){var t=i/(N-1),x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;p.push({x:x,y:y,ox:x,oy:y})}return p}
function rel(el){var b=w.getBoundingClientRect(),r=el.getBoundingClientRect();return{l:r.left-b.left,r:r.right-b.left,y:r.top-b.top+r.height/2}}
function lp(i){var q=rel(Le.children[i]);return{x:q.r,y:q.y}}
function rp(j){var q=rel(Re.children[j]);return{x:q.l,y:q.y}}
function anchor(){return pick.s==='L'?lp(pick.i):rp(pick.i)}
function unlinkL(i){delete links[i];delete ropes[i];delete lcol[i];delete ltime[i]}
function unlinkR(j){for(var k in links)if(links[k]===j)unlinkL(k)}
function connect(i,j){var c=pick.c;unlinkL(i);if(UNIQUE)unlinkR(j);links[i]=j;lcol[i]=c;ltime[i]=++clock;var a=lp(i),b=rp(j),r=spring();
if(tmp){var src=pick.s==='L'?tmp:tmp.slice().reverse();for(var n=1;n<N-1;n++){var t=n/(N-1);r.dx[n]=src[n].x-(a.x+(b.x-a.x)*t);r.dy[n]=src[n].y-(a.y+(b.y-a.y)*t);r.vx[n]=(src[n].x-src[n].ox)*.5;r.vy[n]=(src[n].y-src[n].oy)*.5}}
ropes[i]=r;tmp=null;pick=null}
function start(s,i){pick={s:s,i:i,c:freeCol()};var a=anchor();tmp=verlet(a,m.in?{x:m.x,y:m.y}:a)}
function clickL(i){if(pick&&pick.s==='R'){connect(i,pick.i)}else if(pick&&pick.s==='L'&&pick.i===i){pick=null;tmp=null}else{unlinkL(i);start('L',i)}paint()}
function clickR(j){if(pick&&pick.s==='L'){connect(pick.i,j)}else if(pick&&pick.s==='R'&&pick.i===j){pick=null;tmp=null}else{if(UNIQUE)unlinkR(j);start('R',j)}paint()}
L.forEach(function(t,i){var d=document.createElement('div');d.className='it';d.textContent=(i+1)+'. '+t;d.onclick=function(){clickL(i)};Le.appendChild(d)});
R.forEach(function(t,j){var d=document.createElement('div');d.className='it';d.textContent=ab[j]+'. '+t;d.onclick=function(){clickR(j)};Re.appendChild(d)});
function style(d,c,on){d.style.borderColor=c||'';d.style.background=c?c+'26':'';d.style.boxShadow=on?'0 0 0 2px '+c:''}
function paint(){
var lastR={};for(var k in links){var j=links[k];if(lastR[j]===undefined||ltime[k]>ltime[lastR[j]])lastR[j]=k}
[].forEach.call(Le.children,function(d,i){var on=pick&&pick.s==='L'&&pick.i===i;style(d,on?pick.c:lcol[i],on)});
[].forEach.call(Re.children,function(d,j){var on=pick&&pick.s==='R'&&pick.i===j,k=lastR[j];style(d,on?pick.c:(k!==undefined?lcol[k]:null),on)});
var o=[];for(var i=0;i<L.length;i++)o.push((i+1)+(links[i]!==undefined?ab[links[i]]:'?'));
document.getElementById('out').textContent=o.join(' ');document.getElementById('err').textContent=''}
w.addEventListener('mousemove',function(ev){var b=w.getBoundingClientRect();m.x=ev.clientX-b.left;m.y=ev.clientY-b.top;if(!m.in){m.px=m.x;m.py=m.y}m.in=true});
w.addEventListener('mouseleave',function(){m.in=false});
function size(){var b=w.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=b.width*d;cv.height=b.height*d;cv.style.width=b.width+'px';cv.style.height=b.height+'px';ctx.setTransform(d,0,0,d,0,0)}
function stepSpring(r,a,b,mvx,mvy,poke){
for(var i=1;i<N-1;i++){
r.vx[i]+=-K*r.dx[i]+C*(r.dx[i-1]+r.dx[i+1]-2*r.dx[i])-D*r.vx[i];
r.vy[i]+=-K*r.dy[i]+C*(r.dy[i-1]+r.dy[i+1]-2*r.dy[i])-D*r.vy[i];
if(poke){var t=i/(N-1),px=a.x+(b.x-a.x)*t+r.dx[i],py=a.y+(b.y-a.y)*t+r.dy[i],d=Math.hypot(px-m.x,py-m.y);
if(d<RAD){var f=Math.exp(-(d*d)/(2*(RAD/2.5)*(RAD/2.5)))*GAIN;r.vx[i]+=mvx*f;r.vy[i]+=mvy*f}}
var s=Math.hypot(r.vx[i],r.vy[i]);if(s>MAXV){r.vx[i]*=MAXV/s;r.vy[i]*=MAXV/s}}
for(var i=1;i<N-1;i++){r.dx[i]+=r.vx[i];r.dy[i]+=r.vy[i];var q=Math.hypot(r.dx[i],r.dy[i]);if(q>MAXD){r.dx[i]*=MAXD/q;r.dy[i]*=MAXD/q}}}
function stepVerlet(p,a,b){var seg=Math.hypot(b.x-a.x,b.y-a.y)/(N-1)*1.12;
for(var i=1;i<N-1;i++){var q=p[i],vx=(q.x-q.ox)*.965,vy=(q.y-q.oy)*.965;q.ox=q.x;q.oy=q.y;q.x+=vx;q.y+=vy+.18}
p[0].x=a.x;p[0].y=a.y;p[N-1].x=b.x;p[N-1].y=b.y;
for(var it=0;it<10;it++){for(var i=0;i<N-1;i++){var u=p[i],v=p[i+1],dx=v.x-u.x,dy=v.y-u.y,d=Math.hypot(dx,dy)||.01,df=(d-seg)/d*.5;
if(i>0){u.x+=dx*df;u.y+=dy*df}if(i+1<N-1){v.x-=dx*df;v.y-=dy*df}}}}
function drawPts(P,c){ctx.strokeStyle=c;ctx.lineWidth=2.6;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(P[0].x,P[0].y);
for(var i=1;i<N-1;i++){ctx.quadraticCurveTo(P[i].x,P[i].y,(P[i].x+P[i+1].x)/2,(P[i].y+P[i+1].y)/2)}ctx.lineTo(P[N-1].x,P[N-1].y);ctx.stroke();
ctx.fillStyle=c;[P[0],P[N-1]].forEach(function(q){ctx.beginPath();ctx.arc(q.x,q.y,3.5,0,7);ctx.fill()})}
function springPts(r,a,b){var P=[];for(var i=0;i<N;i++){var t=i/(N-1);P.push({x:a.x+(b.x-a.x)*t+r.dx[i],y:a.y+(b.y-a.y)*t+r.dy[i]})}return P}
function loop(){var b=w.getBoundingClientRect(),dp=window.devicePixelRatio||1;if(Math.abs(cv.width/dp-b.width)>1||Math.abs(cv.height/dp-b.height)>1)size();
var mvx=m.in?m.x-m.px:0,mvy=m.in?m.y-m.py:0;m.px=m.x;m.py=m.y;var poke=m.in&&(mvx||mvy);
ctx.clearRect(0,0,b.width,b.height);
for(var k in links){var a=lp(k),q=rp(links[k]);stepSpring(ropes[k],a,q,mvx,mvy,poke);drawPts(springPts(ropes[k],a,q),lcol[k])}
if(pick&&tmp){var a=anchor(),q=m.in?{x:m.x,y:m.y}:a;stepVerlet(tmp,a,q);drawPts(tmp,pick.c)}
requestAnimationFrame(loop)}
document.getElementById('clr').onclick=function(){links={};lcol={};ltime={};ropes={};pick=null;tmp=null;paint()};
document.getElementById('send').onclick=function(){if(Object.keys(links).length<L.length){document.getElementById('err').textContent='Relie chaque énoncé d’abord.';return}if(typeof sendPrompt==='function')sendPrompt(document.getElementById('out').textContent)};
size();paint();loop();
};
})();
