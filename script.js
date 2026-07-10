const cursor=document.getElementById('cursor'),follower=document.getElementById('cursorFollower');
  let mX=0,mY=0,fX=0,fY=0;
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  if(isTouchDevice){ cursor.style.display='none'; follower.style.display='none'; document.body.style.cursor='auto'; }
  document.addEventListener('mousemove',e=>{if(isTouchDevice)return; mX=e.clientX;mY=e.clientY;cursor.style.transform=`translate(${mX-6}px,${mY-6}px)`;});
  (function anim(){fX+=(mX-fX)*0.1;fY+=(mY-fY)*0.1;follower.style.transform=`translate(${fX-18}px,${fY-18}px)`;requestAnimationFrame(anim);})();

  const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');}),{threshold:0.1});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

  window.addEventListener('load', () => {
    const RED='#D93B2A', GREEN='#4A7C3F';
    Chart.defaults.color='rgba(255,255,255,0.5)';
    Chart.defaults.borderColor='rgba(255,255,255,0.06)';
    Chart.defaults.font.family="'IranSans', sans-serif";

    new Chart(document.getElementById('chartAntioxidant'), {
      type:'bar',
      data:{
        labels:['فلاونوئیدها','اسیدهای فنولیک','استیلبن‌ها','آنتوسیانین‌ها','کاروتنوئیدها'],
        datasets:[
          {label:'ارگانیک',data:[69,51,28,50,34],backgroundColor:GREEN,borderRadius:2},
          {label:'معمولی',data:[40,34,20,30,25],backgroundColor:'rgba(255,255,255,0.1)',borderRadius:2}
        ]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top'}},scales:{y:{beginAtZero:true,ticks:{callback:v=>v+'٪'}}}}
    });

    new Chart(document.getElementById('chartMarket'), {
      type:'line',
      data:{
        labels:['۲۰۱۸','۲۰۱۹','۲۰۲۰','۲۰۲۱','۲۰۲۲','۲۰۲۳','۲۰۲۴'],
        datasets:[{label:'حجم بازار (میلیارد دلار)',data:[97,106,120,141,162,190,220],borderColor:RED,backgroundColor:'rgba(217,59,42,0.15)',borderWidth:2.5,pointBackgroundColor:RED,pointRadius:4,fill:true,tension:0.4}]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top'}},scales:{y:{beginAtZero:false,ticks:{callback:v=>'$'+v+'B'}}}}
    });

    new Chart(document.getElementById('chartBenefits'), {
      type:'doughnut',
      data:{
        labels:['انرژی بیشتر','بهبود گوارش','تقویت ایمنی','خواب بهتر','کنترل وزن'],
        datasets:[{data:[72,68,61,45,39],backgroundColor:[GREEN,RED,'#2d6e24','#8b0f0f','rgba(255,255,255,0.15)'],borderWidth:0}]
      },
      options:{responsive:true,maintainAspectRatio:false,cutout:'60%',plugins:{legend:{position:'right',labels:{boxWidth:12,font:{size:11}}}}}
    });

    new Chart(document.getElementById('chartPesticide'), {
      type:'line',
      data:{
        labels:['هفته ۰','هفته ۱','هفته ۲','هفته ۴','هفته ۸','هفته ۱۲'],
        datasets:[{label:'سطح متابولیت آفت‌کش (ng/mL)',data:[100,58,42,35,28,22],borderColor:GREEN,backgroundColor:'rgba(74,124,63,0.15)',borderWidth:2.5,pointBackgroundColor:GREEN,pointRadius:4,fill:true,tension:0.4}]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top'}},scales:{y:{beginAtZero:true}}}
    });
  });