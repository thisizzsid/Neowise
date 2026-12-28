// Live visitors + "Powered by TRAE AI and Firebase" attribution.
// Uses Firebase Realtime Database presence when configured; otherwise a local fallback.
(function(){
  var cfg=window.NEOWISE_FIREBASE||{};
  var configured=!!(cfg.apiKey&&cfg.databaseURL&&cfg.projectId)
    && String(cfg.apiKey).indexOf('PASTE')!==0
    && String(cfg.databaseURL).indexOf('PASTE')===-1;

  var onEl,vwEl;

  // ---- attribution + counter band, injected above the footer on every page ----
  (function(){
    var footer=document.querySelector('footer');if(!footer)return;
    var band=document.createElement('section');
    band.className='foot-band';
    band.innerHTML='<div class="foot-card">'
      +'<span class="live" aria-live="polite"><span class="dot" aria-hidden="true"></span><b id="online">&mdash;</b><small>online now</small><span class="sep" aria-hidden="true">&middot;</span><b id="views">&mdash;</b><small>total visits</small></span>'
      +'<span class="powered">Powered by <b>TRAE&nbsp;AI</b> and <b>Firebase</b></span>'
      +'</div>';
    footer.parentNode.insertBefore(band,footer);
    onEl=document.getElementById('online');
    vwEl=document.getElementById('views');
  })();

  function fmt(n){return (n||0).toLocaleString()}
  function animate(el,to){
    if(!el)return;to=to||0;
    var from=el._v||0;
    if(from===to){el.textContent=fmt(to);return}
    var t0=performance.now(),dur=520;
    (function step(now){
      var k=Math.min(1,(now-t0)/dur);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      el.textContent=fmt(Math.round(from+(to-from)*k));
      if(k<1)requestAnimationFrame(step);else el._v=to;
    })(t0);
  }
  function seen(key){
    try{if(sessionStorage.getItem(key))return true;sessionStorage.setItem(key,'1')}catch(e){}
    return false;
  }

  // ---- local fallback: this browser is the only presence we can see ----
  function local(){
    animate(onEl,1);
    var v=0;
    try{v=parseInt(localStorage.getItem('nw_views')||'0',10)||0}catch(e){}
    if(!seen('nw_counted')){v+=1;try{localStorage.setItem('nw_views',v)}catch(e){}}
    animate(vwEl,v||1);
  }

  // ---- real presence via Firebase Realtime Database ----
  function remote(){
    loadScript('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js',function(){
      loadScript('https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js',function(){
        try{
          firebase.initializeApp(cfg);
          var db=firebase.database();

          var views=db.ref('stats/views');
          if(!seen('nw_counted'))views.transaction(function(n){return (n||0)+1});
          views.on('value',function(s){animate(vwEl,s.val()||0)});

          var uid='u'+Math.random().toString(36).slice(2)+Date.now().toString(36);
          var me=db.ref('presence/'+uid);
          db.ref('.info/connected').on('value',function(s){
            if(s.val()===false)return;
            me.onDisconnect().remove();
            me.set({t:firebase.database.ServerValue.TIMESTAMP});
          });
          db.ref('presence').on('value',function(s){animate(onEl,s.numChildren())});
        }catch(e){local()}
      });
    });
  }

  function loadScript(src,cb){
    var s=document.createElement('script');s.src=src;s.async=true;
    s.onload=cb;s.onerror=function(){local()};
    document.head.appendChild(s);
  }

  (configured?remote:local)();
})();
