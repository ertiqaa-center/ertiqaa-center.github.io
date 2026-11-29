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
  var label = btn ? btn.textContent : 'إرسال البيانات';

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); return; }
    if (btn) { btn.disabled = true; btn.textContent = 'جارٍ الإرسال...'; }
    var g = function (n) { var el = f.elements[n]; return el ? (el.value || '').trim() : ''; };
    var text = 'السلام عليكم، أريد التسجيل في مركز ارتقاء للدراسات القرآنية والعربية.\n' +
      'الاسم: ' + g('name') + '\n' +
      'رقم الواتساب: ' + g('whatsapp') + '\n' +
      'الدولة: ' + g('country') + '\n' +
      'البرنامج: ' + g('program') + '\n' +
      'الوقت المناسب: ' + g('time') + '\n' +
      (g('notes') ? 'ملاحظات: ' + g('notes') + '\n' : '');
    var url = 'https://wa.me/201107084818?text=' + encodeURIComponent(text);
    f.hidden = true;
    msg.className = 'form-msg ok';
    msg.innerHTML = '<strong>جاهز! اضغط الزر لإرسال بياناتك على واتساب.</strong><br><a class="btn btn-gold" href="' + url + '" target="_blank" rel="noopener">إرسال على واتساب</a>';
    msg.hidden = false;
    try { window.open(url, '_blank', 'noopener'); } catch (err) {}
    if (btn) { btn.disabled = false; btn.textContent = label; }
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
