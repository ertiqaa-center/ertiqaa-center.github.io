(function(){
var C={USD:{r:1,ar:'دولار أمريكي',en:'US dollars',d:0},SAR:{r:3.75,ar:'ريال سعودي',en:'Saudi riyals',d:0},AED:{r:3.67,ar:'درهم إماراتي',en:'UAE dirhams',d:0},QAR:{r:3.64,ar:'ريال قطري',en:'Qatari riyals',d:0},KWD:{r:0.307,ar:'دينار كويتي',en:'Kuwaiti dinars',d:1},BHD:{r:0.376,ar:'دينار بحريني',en:'Bahraini dinars',d:1},OMR:{r:0.385,ar:'ريال عماني',en:'Omani rials',d:1},EUR:{r:0.92,ar:'يورو',en:'euros',d:0},GBP:{r:0.79,ar:'جنيه إسترليني',en:'pounds sterling',d:0},CAD:{r:1.38,ar:'دولار كندي',en:'Canadian dollars',d:0},AUD:{r:1.52,ar:'دولار أسترالي',en:'Australian dollars',d:0},TRY:{r:34,ar:'ليرة تركية',en:'Turkish lira',d:0},JOD:{r:0.71,ar:'دينار أردني',en:'Jordanian dinars',d:1},MAD:{r:10,ar:'درهم مغربي',en:'Moroccan dirhams',d:0},EGP:{r:53.9,ar:'جنيه مصري',en:'Egyptian pounds',d:0}};
var SARSET={25:95,30:110,35:130,200:750,280:1050};
var TZ={'Asia/Riyadh':'SAR','Asia/Dubai':'AED','Asia/Muscat':'OMR','Asia/Qatar':'QAR','Asia/Kuwait':'KWD','Asia/Bahrain':'BHD','Asia/Amman':'JOD','Africa/Casablanca':'MAD','Africa/Cairo':'EGP','Europe/London':'GBP','America/Toronto':'CAD','America/Vancouver':'CAD','Australia/Sydney':'AUD','Australia/Melbourne':'AUD','Europe/Istanbul':'TRY'};
var REG={SA:'SAR',AE:'AED',QA:'QAR',KW:'KWD',BH:'BHD',OM:'OMR',GB:'GBP',CA:'CAD',AU:'AUD',TR:'TRY',JO:'JOD',MA:'MAD',EG:'EGP',DE:'EUR',FR:'EUR',IT:'EUR',ES:'EUR',NL:'EUR',BE:'EUR',AT:'EUR',IE:'EUR',PT:'EUR',FI:'EUR',GR:'EUR'};
function detect(){var q=location.search.match(/[?&]cur=([A-Za-z]{3})/);if(q&&C[q[1].toUpperCase()])return q[1].toUpperCase();try{var s=localStorage.getItem('ertiqaa-cur');if(s&&C[s])return s}catch(e){}
var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
if(TZ[tz])return TZ[tz];if(/^Europe\//.test(tz)&&tz!=='Europe/Moscow')return 'EUR';
var l=(navigator.languages&&navigator.languages[0])||navigator.language||'';var m=l.match(/[-_]([A-Za-z]{2})$/);if(m&&REG[m[1].toUpperCase()])return REG[m[1].toUpperCase()];
return 'USD'}
var cur=detect(),rates={};
function en(){return document.documentElement.lang==='en'}
function fmt(n,d){return n.toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:d})}
function amount(usd,c){if(c==='USD')return usd;if(c==='SAR'&&SARSET[usd])return SARSET[usd];var r=(rates[c]||C[c].r)*usd,d=C[c].d;return d?Math.round(r*10)/10:Math.round(r)}
function render(){var E=en();document.querySelectorAll('#packages .price').forEach(function(p){
var u=p.querySelector('.usd b');if(!u)return;var usd=parseFloat(u.textContent);var sar=p.querySelector('.sar');if(sar)sar.style.display='none';
var o=p.querySelector('.loc');if(!o){o=document.createElement('span');o.className='loc';p.appendChild(o)}
if(cur==='USD'){o.style.display='none';return}o.style.display='';
var exact=(cur==='SAR'&&SARSET[usd]);var a=amount(usd,cur);
o.innerHTML='<b>'+fmt(a,C[cur].d)+'</b> '+(E?C[cur].en:C[cur].ar)+(exact?'':' <i>'+(E?'(approx.)':'(تقريبًا)')+'</i>')});
var sel=document.getElementById('cur-sel');if(sel){sel.value=cur;var lb=document.getElementById('cur-lb');if(lb)lb.textContent=E?'Currency:':'العملة:';var note=document.getElementById('cur-note');if(note)note.textContent=E?'Original price is in US dollars. Converted prices are approximate.':'السعر الأصلي بالدولار الأمريكي، والأسعار المحوّلة تقريبية.'}}
function ui(){var g=document.querySelector('#packages .grid');if(!g||document.getElementById('cur-sel'))return;
var d=document.createElement('div');d.className='cur-bar';d.innerHTML='<label for="cur-sel" id="cur-lb">العملة:</label><select id="cur-sel"></select><span id="cur-note"></span>';
g.parentNode.insertBefore(d,g);var s=d.querySelector('select');Object.keys(C).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=k+' - '+C[k].ar;s.appendChild(o)});
s.addEventListener('change',function(){cur=s.value;try{localStorage.setItem('ertiqaa-cur',cur)}catch(e){}render()})}
ui();render();
new MutationObserver(function(){render();var s=document.getElementById('cur-sel');if(s)Array.prototype.forEach.call(s.options,function(o){o.textContent=o.value+' - '+(en()?C[o.value].en:C[o.value].ar)})}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
try{fetch('https://open.er-api.com/v6/latest/USD').then(function(r){return r.json()}).then(function(j){if(j&&j.rates){Object.keys(C).forEach(function(k){if(j.rates[k]&&k!=='SAR')rates[k]=j.rates[k]});render()}}).catch(function(){})}catch(e){}
})();
