(function () {
  var tabs = document.querySelectorAll('#for .tab');
  if (!tabs.length) return;
  function show(t) {
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i] === t;
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
      var p = document.getElementById(tabs[i].getAttribute('aria-controls'));
      if (p) { if (on) p.removeAttribute('hidden'); else p.setAttribute('hidden', ''); }
    }
  }
  for (var i = 0; i < tabs.length; i++) tabs[i].addEventListener('click', function () { show(this); });
})();
(function () {
  var b = document.getElementById('burger'), m = document.getElementById('menu');
  if (b && m) {
    b.addEventListener('click', function () {
      var willOpen = m.hasAttribute('hidden');
      if (willOpen) { m.removeAttribute('hidden'); } else { m.setAttribute('hidden', ''); }
      b.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
    m.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { m.setAttribute('hidden', ''); b.setAttribute('aria-expanded', 'false'); }
    });
  }

  var f = document.getElementById('reg-form'), msg = document.getElementById('form-msg');
  if (!f || !msg) return;
  var WA = 'https://wa.me/201107084818?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C+%D8%A3%D8%B1%D9%8A%D8%AF+%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8A%D9%84+%D9%81%D9%8A+%D9%85%D8%B1%D9%83%D8%B2+%D8%A7%D8%B1%D8%AA%D9%82%D8%A7%D8%A1+%D9%84%D9%84%D8%AF%D8%B1%D8%A7%D8%B3%D8%A7%D8%AA+%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86%D9%8A%D8%A9+%D9%88%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9.+%D8%A7%D8%B3%D9%85%D9%8A%3A+%0A%D9%88%D8%A7%D9%84%D8%A8%D8%B1%D9%86%D8%A7%D9%85%D8%AC+%D8%A7%D9%84%D8%B0%D9%8A+%D8%A3%D8%B1%D9%8A%D8%AF%D9%87%3A+';
  var btn = f.querySelector('button[type="submit"]');
  var isEn = function () { return window.__lang === 'en'; };
  var label = function () { return isEn() ? 'Send details' : 'إرسال البيانات'; };

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); return; }
    var hp = f.elements['bot-field'];
    if (hp && hp.value) { return; }
    if (btn) { btn.disabled = true; btn.textContent = isEn() ? 'Sending...' : 'جارٍ الإرسال...'; }
    var g = function (n) { var el = f.elements[n]; return el ? (el.value || '').trim() : ''; };
    var data = {
      access_key: '648847bc-a5b4-407a-876a-f122e14d949d',
      subject: 'تسجيل جديد من الموقع: ' + g('name'),
      from_name: 'موقع مركز ارتقاء',
      'الاسم': g('name'),
      'رقم الواتساب': g('whatsapp') || 'لم يكتب رقمًا',
      'الدولة': g('country'),
      'البرنامج': g('program'),
      'الوقت المناسب': g('time'),
      'ملاحظات': g('notes')
    };
    data.email = g('email');
    var fail = function () {
      var text = 'السلام عليكم، أريد التسجيل في مركز ارتقاء.\nالاسم: ' + data['الاسم'] + '\nرقم الواتساب: ' + data['رقم الواتساب'] + '\nالبريد: ' + g('email') + '\nالدولة: ' + data['الدولة'] + '\nالبرنامج: ' + data['البرنامج'] + '\nالوقت المناسب: ' + data['الوقت المناسب'];
      var url = 'https://wa.me/201107084818?text=' + encodeURIComponent(text);
      msg.className = 'form-msg err';
      msg.innerHTML = isEn() ? '<strong>Sending failed right now.</strong> Tap the button to send your details on WhatsApp.<br><a class="btn btn-gold" href="' + url + '" target="_blank" rel="noopener">Send on WhatsApp</a>' : '<strong>تعذّر الإرسال الآن.</strong> اضغط الزر لإرسال بياناتك على واتساب.<br><a class="btn btn-gold" href="' + url + '" target="_blank" rel="noopener">إرسال على واتساب</a>';
      msg.hidden = false;
      if (btn) { btn.disabled = false; btn.textContent = label(); }
    };
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.success) {
        f.hidden = true;
        msg.className = 'form-msg ok';
        msg.innerHTML = isEn() ? '<strong>Your details were sent successfully.</strong> We will contact you soon, God willing, by the email you entered.' : '<strong>تم إرسال بياناتك بنجاح.</strong> سنتواصل معك قريبًا بإذن الله عبر البريد الإلكتروني الذي كتبته.';
        msg.hidden = false;
        try { f.reset(); } catch (err) {}
        if (btn) { btn.disabled = false; btn.textContent = label(); }
      } else { fail(); }
    }).catch(fail);
  });
})();

/* certificates lightbox */
(function(){
  var lb=document.getElementById('lb');
  if(!lb) return;
  var img=document.getElementById('lb-img'), cap=document.getElementById('lb-cap'), btn=document.getElementById('lb-close'), last=null;
  function open(a){
    last=a;
    var full=a.getAttribute('data-full'), webp=a.getAttribute('data-webp');
    img.onerror=function(){ img.onerror=null; if(full) img.src=full; };
    img.src=webp||full;
    img.alt=a.getAttribute('data-cap')||'';
    cap.textContent=a.getAttribute('data-cap')||'';
    lb.hidden=false;
    document.body.classList.add('lb-open');
    btn.focus();
  }
  function close(){
    lb.hidden=true;
    document.body.classList.remove('lb-open');
    img.removeAttribute('src');
    if(last) last.focus();
  }
  var links=document.querySelectorAll('a.cert');
  for(var i=0;i<links.length;i++){
    links[i].addEventListener('click',function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.button) return;
      e.preventDefault(); open(this);
    });
  }
  btn.addEventListener('click',close);
  lb.addEventListener('click',function(e){ if(e.target===lb) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!lb.hidden) close(); });
})();

/* preselect the registration program from a card or track button (data-prog) */
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var a=t.closest('[data-prog]');if(!a)return;var v=a.getAttribute('data-prog');var s=document.getElementById('r-program');if(s&&v){for(var i=0;i<s.options.length;i++){if(s.options[i].value===v){s.value=v;break}}}});

/* فتح استمارة التسجيل مع اختيار البرنامج من رابط الصفحات: /?prog=تحفيظ#register */
(function(){try{var m=location.search.match(/[?&]prog=([^&]*)/);if(!m)return;var v=decodeURIComponent(m[1].replace(/\+/g,' '));var s=document.getElementById('r-program');if(!s)return;for(var i=0;i<s.options.length;i++){if(s.options[i].value===v){s.value=v;break;}}}catch(e){}})();
