(function(){
var body=document.body,cur=null;
function pnlOf(el){return el&&el.closest?el.closest('.pnl'):null}
function show(p){if(cur&&cur!==p)cur.classList.remove('open');p.classList.add('open');cur=p;body.classList.add('pnl-open');p.scrollTop=0;var c=p.querySelector('.pclose');if(c)c.focus({preventScroll:true})}
function hide(){if(!cur)return;cur.classList.remove('open');cur=null;body.classList.remove('pnl-open');var hb=document.getElementById('hub');if(hb){var r=hb.getBoundingClientRect();if(r.top<0||r.bottom>window.innerHeight){try{hb.scrollIntoView({block:'center'})}catch(e){}}}}
function openPanel(p,id){show(p);try{history.pushState({p:p.id},'','#'+(id||p.id))}catch(e){}}
function closeUI(){if(history.state&&history.state.p){history.back()}else{hide();try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}}
function fromHash(){var id=decodeURIComponent((location.hash||'').slice(1));var el=id&&document.getElementById(id);var p=el&&pnlOf(el);if(p){show(p);if(el!==p){setTimeout(function(){try{el.scrollIntoView({block:'start'})}catch(e){}},60)}}else{hide()}}
document.addEventListener('click',function(e){
 var t=e.target;if(!t.closest)return;
 var h=t.closest('.hub[data-p]');if(h){var p=document.getElementById(h.getAttribute('data-p'));if(p)openPanel(p);return}
 if(t.closest('.pclose')){closeUI();return}
 var a=t.closest('a[href^="#"]');if(!a||a.classList.contains('trk'))return;
 var id=a.getAttribute('href').slice(1);if(!id)return;var el=document.getElementById(id);if(!el)return;
 var p=pnlOf(el);if(!p)return;
 e.preventDefault();
 if(p!==cur||el!==p){openPanel(p,id)}
 if(el!==p){setTimeout(function(){try{el.scrollIntoView({block:'start'})}catch(x){}},60)}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&cur)closeUI()});
window.addEventListener('popstate',fromHash);
fromHash();
})();
