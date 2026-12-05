/* Ertiqaa result card -> PNG image, and share as image only */
function ertGrade(s,t){const p=Math.round(s/t*100);return p>=85?'ممتاز':p>=75?'جيد جدًا':p>=65?'جيد':p>=50?'مقبول':'يحتاج إلى مراجعة'}
function ertLoad(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
async function ertCardBlob(d){
 const W=1080,H=1400,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 const FF="'Segoe UI',Tahoma,Arial,sans-serif";
 const T=(txt,px,y,col,wt,dir)=>{x.direction=dir||'rtl';x.textAlign='center';x.fillStyle=col;x.font=(wt||'700')+' '+px+'px '+FF;x.fillText(txt,W/2,y)};
 const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 x.fillStyle='#f4f1e8';x.fillRect(0,0,W,H);
 const cx=50,cy=50,cw=W-100,ch=H-100;
 x.save();rr(cx,cy,cw,ch,36);x.clip();
 x.fillStyle='#fffdf8';x.fillRect(cx,cy,cw,ch);
 x.fillStyle='#1b2433';x.fillRect(cx,cy,cw,330);
 let logo=await ertLoad('assets/logo-full.png');if(!logo)logo=await ertLoad('assets/logo.png');
 if(logo){const h=150,w=logo.width/logo.height*h;x.drawImage(logo,W/2-w/2,cy+30,w,h)}
 T('مركز ارتقاء للدراسات القرآنية والعربية',42,cy+245,'#e6c878');
 T('نرتقي بك ومعك',28,cy+295,'#c9cede','400');
 T('بطاقة نتيجة امتحان «علوم الحديث وتخريجه»',32,cy+420,'#7a8497','400');
 let fs=64;x.font='800 '+fs+'px '+FF;while(x.measureText(d.n).width>cw-80&&fs>30){fs-=2;x.font='800 '+fs+'px '+FF}
 T(d.n,fs,cy+510,'#143a66','800');
 T('اسم الطالب',26,cy+555,'#7a8497','400');
 const pct=Math.round(d.s/d.t*100),ccx=W/2,ccy=cy+720;
 x.beginPath();x.arc(ccx,ccy,125,0,7);x.fillStyle='#fbfaf6';x.fill();x.lineWidth=12;x.strokeStyle='#c9a24b';x.stroke();
 T(pct+'%',80,ccy+10,'#143a66','800','ltr');T(d.s+' / '+d.t,30,ccy+60,'#7a8497','400','ltr');
 const g=d.g||ertGrade(d.s,d.t);x.font='800 40px '+FF;const gw=x.measureText(g).width+100;
 rr(W/2-gw/2,cy+880,gw,86,43);x.fillStyle='#c9a24b';x.fill();T(g,40,cy+938,'#2a1f00','800');
 let y=cy+1040;const row=(a,b,ltr)=>{x.strokeStyle='#e2dccb';x.setLineDash([8,8]);x.lineWidth=2;x.beginPath();x.moveTo(cx+50,y-45);x.lineTo(cx+cw-50,y-45);x.stroke();x.setLineDash([]);
  x.direction='rtl';x.textAlign='right';x.fillStyle='#7a8497';x.font='400 30px '+FF;x.fillText(a,cx+cw-60,y);
  x.direction=ltr?'ltr':'rtl';x.textAlign='left';x.fillStyle='#1b2433';x.font='700 30px '+FF;x.fillText(b,cx+60,y);y+=80};
 if(d.d)row('التاريخ',d.d);if(d.c)row('كود النتيجة',d.c,true);
 x.fillStyle='#fbfaf6';x.fillRect(cx,cy+ch-150,cw,150);x.fillStyle='#e6c878';x.fillRect(cx,cy+ch-150,cw,3);
 T('تحت إشراف الدكتور سند بهنسي',34,cy+ch-85,'#143a66');T('ertiqaa-center-site.pages.dev',26,cy+ch-35,'#7a8497','400','ltr');
 x.restore();rr(cx,cy,cw,ch,36);x.lineWidth=5;x.strokeStyle='#c9a24b';x.stroke();
 return new Promise(r=>cv.toBlob(r,'image/png'));
}
async function ertShare(blob,name){
 const f=new File([blob],'نتيجة-'+(name||'طالب')+'.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return 'shared'}catch(e){if(e.name==='AbortError')return 'cancel'}}
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();return 'downloaded';
}
