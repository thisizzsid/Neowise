(function(){
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches;

  // year in footer
  var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();

  // copy the email address
  var cp=document.getElementById('copy');
  if(cp)cp.onclick=function(){navigator.clipboard.writeText(document.getElementById('mail').textContent).then(function(){cp.textContent='Copied'},function(){cp.textContent='Select the address to copy'})};

  // infrared lens (name page)
  var lens=document.getElementById('lens');
  if(lens){var move=function(e){var r=lens.getBoundingClientRect();lens.style.setProperty('--x',e.clientX-r.left+'px');lens.style.setProperty('--y',e.clientY-r.top+'px')};lens.onpointermove=lens.onpointerdown=move}

  // project brief form (contact page)
  var brief=document.getElementById('brief');
  if(brief)brief.onsubmit=function(e){e.preventDefault();var b=e.target.querySelector('button'),v=function(i){return document.getElementById(i).value};navigator.clipboard.writeText('Name: '+v('bn')+'\nProject: '+v('bt')+'\n\n'+v('bd')).then(function(){b.textContent='Copied. Now email it to us'},function(){b.textContent='Copy failed, please copy by hand'})};

  // hero galaxy (home page)
  var c=document.getElementById('sky');
  if(c){
    var g=c.getContext('2d'),W,H,stars=[],mx=0,my=0,sky=document.createElement('canvas'),P=30;
    var bell=function(){return (Math.random()+Math.random()+Math.random()+Math.random()-2)/2};
    var draw=function(t){var T=t/1000;g.clearRect(0,0,W,H);g.globalAlpha=1;
      g.drawImage(sky,-P+Math.sin(T*.08)*10+mx*18,-P+Math.cos(T*.06)*8+my*14,W+P*2,H+P*2);
      g.fillStyle='#d9660c';for(var i=0;i<stars.length;i++){var s=stars[i];g.globalAlpha=.3+.3*Math.sin(T*1.6+s[3]);g.beginPath();g.arc(s[0]+mx*s[2]*8,s[1]+my*s[2]*8,s[2]*.7,0,7);g.fill()}
      g.globalAlpha=1};
    var size=function(){var d=Math.min(devicePixelRatio,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
      sky.width=(W+P*2)*d;sky.height=(H+P*2)*d;var k=sky.getContext('2d');k.setTransform(d,0,0,d,0,0);
      var wide=W>760,cx=W*(wide?.72:.6)+P,cy=H*(wide?.48:.8)+P,len=Math.hypot(W,H)*1.3,th=Math.min(W,H)*(wide?.2:.16);
      k.translate(cx,cy);k.rotate(wide?-.95:-.6);
      var wave=function(x){return Math.sin(x/len*14)*th*.22+Math.sin(x/len*37)*th*.1};
      var cloud=function(x,y,r,rgb,a){var q=k.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+rgb+','+a+')');q.addColorStop(1,'rgba('+rgb+',0)');k.fillStyle=q;k.fillRect(x-r,y-r,r*2,r*2)};
      var tints=['255,170,90','250,140,80','255,195,110','240,150,120'];
      for(var i=0;i<420;i++){var x=bell()*len*.8,core=Math.exp(-Math.pow(x/len*4,2));cloud(x,wave(x)+bell()*th*(1.2+core),th*(.2+Math.random()*.55),tints[i%4],.07)}
      for(var j=0;j<110;j++){var x2=bell()*len*.35;cloud(x2,wave(x2)+bell()*th*.8,th*(.15+Math.random()*.4),j%3?'255,140,40':'255,180,60',.11)}
      for(var m=0;m<340;m++){var x3=bell()*len*.75;cloud(x3,wave(x3*1.6)+bell()*th*.35,th*(.04+Math.random()*.13),'130,60,20',.085)}
      for(var n=0,N=Math.min(9000,W*H/110);n<N;n++){var x4=(Math.random()-.5)*len,y=wave(x4)+bell()*th*(Math.random()<.8?1.6:4);k.fillStyle=['#8a3d0c','#c2500a','#e8780f','#f5a623'][n%9?n%3:3];k.globalAlpha=.2+Math.random()*.55;var r=Math.pow(Math.random(),4)*1.7+.35;k.fillRect(x4,y,r,r)}
      k.globalAlpha=1;
      var count=Math.round(W*H/9000);stars=[];for(var s=0;s<count;s++)stars.push([Math.random()*W,Math.random()*H,Math.pow(Math.random(),3)*2+.7,Math.random()*6]);draw(0)};
    addEventListener('resize',size);size();
    addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
    var seen=true;new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(c);
    if(!still)(function loop(t){if(seen)draw(t);requestAnimationFrame(loop)})(0);
  }

  // scroll reveal
  if(!still){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})});
    var els=document.querySelectorAll('.card,h2,.shot,.steps li');
    for(var i=0;i<els.length;i++){els[i].classList.add('rv');io.observe(els[i])}}

  // theme toggle (light / dark), remembered across visits
  (function(){
    var root=document.documentElement,key='theme';
    function now(){return root.getAttribute('data-theme')==='dark'?'dark':'light'}
    var nav=document.querySelector('nav');
    var b=document.createElement('button');
    b.id='theme';b.type='button';b.className='theme';
    b.innerHTML='<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
      +'<svg class="sun" viewBox="0 0 24 24" aria-hidden="true" fill="none"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/></g></svg>';
    function sync(){var d=now()==='dark';b.setAttribute('aria-pressed',d?'true':'false');b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
    if(nav)nav.appendChild(b);
    sync();
    b.onclick=function(){var next=now()==='dark'?'light':'dark';root.setAttribute('data-theme',next);try{localStorage.setItem(key,next)}catch(e){}sync()};
  })();

  // sleep mode: the site naps from 11:59 PM to 1:00 AM Indian time (IST, UTC+5:30)
  (function(){
    var IST=330*60000;
    function asleep(){
      if(/[?&]sleep=1/.test(location.search))return true;   // preview override
      if(/[?&]sleep=0/.test(location.search))return false;
      var d=new Date(Date.now()+IST),m=d.getUTCHours()*60+d.getUTCMinutes();return m>=23*60+59||m<60}

    var overlay=document.createElement('div');
    overlay.id='sleep';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-label','Neowise Studios is asleep for a short maintenance window');
    overlay.innerHTML='<div class="sleep-owl"><img class="mascot" src="neo.svg" width="620" height="660" alt="Neo, the Neowise Studios owl mascot, asleep"><div class="zzz" aria-hidden="true"><span>Z</span><span>Z</span><span>Z</span></div></div>'
      +'<h2>Shh&hellip; the studio is asleep</h2>'
      +'<p class="sub">Maintenance time, 11:59&nbsp;PM to 1:00&nbsp;AM IST. We&rsquo;ll be back soon &mdash; within hours.</p>';
    document.body.appendChild(overlay);

    var fm=document.querySelector('footer .mascot');
    if(fm){var wrap=document.createElement('span');wrap.className='mascot-wrap';fm.parentNode.insertBefore(wrap,fm);wrap.appendChild(fm);
      var z=document.createElement('span');z.className='zzz zzz-sm';z.setAttribute('aria-hidden','true');z.innerHTML='<span>Z</span><span>Z</span><span>Z</span>';wrap.appendChild(z)}

    function update(){document.body.classList.toggle('sleep',asleep())}
    update();setInterval(update,30000);
  })();
})();

