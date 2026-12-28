// Neowise site assistant ("Neo").
// Answers questions about the studio from a built-in knowledge base, so it works with no API key.
// Optional: before this file, set window.NEOWISE_CHAT = { endpoint: "https://your-proxy/chat" }
//   and open-ended questions are POSTed as { message } to that endpoint; it should reply { reply }.
//   Without it the assistant stays fully offline. Never put a secret API key in this file.
(function(){
  var EP=(window.NEOWISE_CHAT||{}).endpoint||'';
  var PAGE=location.pathname.split('/').pop()||'index.html';

  // ---- knowledge base: keywords -> answer ----
  var KB=[
    ['service|services|what do you do|what you do|what do you make|offer|provide|options|capabilities|about neowise|about you|about the studio|company|studio|agency|what is this',
     "We're a studio that designs and builds websites, web apps and interface design &mdash; and shoots short films, videography and photography. See everything on the <a href=\"services.html\">Services</a> page."],
    ['website|websites|web site|site|landing page|homepage|url',
     "Yes &mdash; we build fast, responsive websites for businesses, launches and portfolios. More on the <a href=\"services.html\">Services</a> page."],
    ['app|apps|web app|web apps|software|dashboard|booking|ordering|platform|saas',
     "We build web apps &mdash; ordering, booking, chat and dashboard products &mdash; from first screen to launch."],
    ['design|ui|ux|interface|mockup|prototype|figma|brand|visual|style',
     "Interface design is core to us: flows, mockups and visual systems that make a product feel like one thing."],
    ['film|films|short film|movie|video|videography|photography|photo|photos|shoot|shooting|edit|editing|reel|showreel|camera|cinema',
     "Yes &mdash; we create short films, videography and photography, from idea and shoot through to the final cut."],
    ['blink|blink chat|blinkchat|video chat|video call|chat product',
     "Blink Chat is our video chat product. See it, and the latest posts from @Blinkchatfree, on the <a href=\"blink.html\">Blink Chat</a> page."],
    ['twitter|social|handle|blinkchatfree|follow|posts|tweet|x post',
     "You'll find us on X as <b>@Blinkchatfree</b>. Our newest posts are embedded on the <a href=\"blink.html\">Blink Chat</a> page."],
    ['team|founder|who works|people|staff|ceo|owner|siddhant|members|who are you',
     "Neowise is led by founder Siddhant Anand. Meet the people on the <a href=\"team.html\">Team</a> page."],
    ['job|jobs|hiring|career|careers|vacancy|opening|openings|apply|intern|internship|role|roles|recruit|vacancies',
     "We post every open role with its date and an Apply now button on the <a href=\"jobs.html\">Jobs</a> page. If nothing fits, there's a general contact option there too."],
    ['contact|email|mail|reach|talk|call|get in touch|enquiry|inquiry|message you|speak',
     "Easiest is the <a href=\"contact.html\">Contact</a> page, or email <b>hello@neowise.example</b>. Tell us what you're building and we'll reply."],
    ['price|pricing|cost|budget|rate|rates|how much|charge|fee|fees|expensive|estimate',
     "Every project is scoped individually, so it depends on what you need. Send a short brief on the <a href=\"contact.html\">Contact</a> page and we'll come back with a plan and a quote."],
    ['name|neowise|why neowise|mean|meaning|nasa|comet|infrared|lens|wise mission',
     "\"Neowise\" nods to the NEOWISE mission, and there's a fun infrared lens to play with on our <a href=\"name.html\">name</a> page. We're not affiliated with NASA."],
    ['sleep|asleep|hours|open|opening hours|maintenance|midnight|timing|closing|closed',
     "The site naps for a short maintenance window, 11:59&nbsp;PM to 1:00&nbsp;AM IST, and is back within hours."],
    ['dark|dark mode|theme|light mode|night mode|toggle',
     "Use the round toggle at the top right of the nav to switch between light and dark. Your choice is remembered for next time."],
    ['process|how do you work|steps|timeline|phases|workflow|discover|method',
     "Our process is <b>Discover, Design, Build, Orbit</b> &mdash; we learn the goal, show you screens before code, ship in small pieces, then keep improving after launch."],
    ['where|location|located|based|remote|office|city|country|india|onsite',
     "We work remotely and are based in India, collaborating with clients anywhere."],
    ['visitor|counter|live|online now|how many people|traffic',
     "That little pill above the footer shows live visitors. It runs on Firebase once configured, and falls back to your own visit otherwise."],
    ['hi|hello|hey|namaste|yo|good morning|good afternoon|good evening|hlo',
     "Hi! I'm Neo, Neowise's assistant. Ask me about our services, Blink Chat, jobs, or how to get in touch."],
    ['thank|thanks|thank you|thankyou|cheers|great|awesome|cool|nice|perfect',
     "Anytime. Anything else you'd like to know?"],
    ['bye|goodbye|see you|later|cya|good night',
     "Bye for now &mdash; reach us anytime from the <a href=\"contact.html\">Contact</a> page."]
  ];

  var FALLBACK="I'm Neowise's assistant, so I know this site best: what we make, Blink Chat, our team, jobs and how to reach us. Try a suggestion below, or email <b>hello@neowise.example</b> and a human will reply.";
  var CHIPS=["What do you do?","Tell me about Blink Chat","Are you hiring?","How much does it cost?","How do I contact you?","What does Neowise mean?"];

  function nrm(s){return (' '+String(s).toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()+' ')}
  function match(q){
    var n=nrm(q),best=-1,bs=0;
    for(var i=0;i<KB.length;i++){
      var keys=KB[i][0].split('|'),s=0;
      for(var j=0;j<keys.length;j++){
        var k=keys[j];
        if(k.indexOf(' ')>-1?n.indexOf(' '+k+' ')>=0:n.indexOf(' '+k+' ')>=0)s+=10+k.length;
      }
      if(s>bs){bs=s;best=i}
    }
    return bs>0?best:-1;
  }

  // ---- build the widget ----
  var fab=document.createElement('button');
  fab.className='chat-fab';fab.type='button';fab.id='chatFab';
  fab.setAttribute('aria-label','Open chat with the Neowise assistant');
  fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-6.2A8 8 0 1 1 21 12z" fill="currentColor"/><circle cx="9" cy="12" r="1.3" fill="var(--dust)"/><circle cx="13" cy="12" r="1.3" fill="var(--dust)"/><circle cx="17" cy="12" r="1.3" fill="var(--dust)"/></svg>';

  var box=document.createElement('section');
  box.className='chat';box.id='chat';box.hidden=true;
  box.setAttribute('role','dialog');box.setAttribute('aria-label','Neowise assistant');
  box.innerHTML='<div class="chat-head"><span class="chat-ava"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-6.2A8 8 0 1 1 21 12z" fill="currentColor"/><circle cx="9.5" cy="12" r="1.2" fill="var(--dust)"/><circle cx="14.5" cy="12" r="1.2" fill="var(--dust)"/></svg></span>'
    +'<div><b>Neo &middot; Neowise Assistant</b><small>Ask about the studio</small></div>'
    +'<button class="chat-x" type="button" id="chatClose" aria-label="Close chat">&times;</button></div>'
    +'<div class="chat-log" id="chatLog" aria-live="polite"></div>'
    +'<div class="chat-chips" id="chatChips"></div>'
    +'<form class="chat-form" id="chatForm"><input id="chatInput" type="text" placeholder="Type your question&hellip;" autocomplete="off" aria-label="Your message"><button type="submit" aria-label="Send message">&#10148;</button></form>';

  document.body.appendChild(fab);
  document.body.appendChild(box);

  var log=box.querySelector('#chatLog'),chipsEl=box.querySelector('#chatChips'),input=box.querySelector('#chatInput');
  var started=false,typingEl=null;

  function bubble(html,who){
    var d=document.createElement('div');d.className='msg '+who;d.innerHTML=html;log.appendChild(d);
    while(log.children.length>60)log.removeChild(log.firstChild);
    log.scrollTop=log.scrollHeight;return d;
  }
  function renderChips(){
    chipsEl.innerHTML='';
    CHIPS.forEach(function(c){
      var b=document.createElement('button');b.type='button';b.textContent=c;
      b.onclick=function(){send(c)};
      chipsEl.appendChild(b);
    });
  }
  function typing(){
    var d=bubble('<span class="typing"><i></i><i></i><i></i></span>','bot');return d;
  }
  function reply(el,html,delay){
    setTimeout(function(){el.innerHTML=html;log.scrollTop=log.scrollHeight},delay);
  }
  function open(){
    box.hidden=false;fab.setAttribute('aria-expanded','true');
    if(!started){
      started=true;
      bubble("Hi! I'm <b>Neo</b>, Neowise's assistant. Ask me anything about the studio.","bot");
      renderChips();
    }
    setTimeout(function(){input.focus()},30);
  }
  function close(){box.hidden=true;fab.setAttribute('aria-expanded','false')}

  function answer(el,q){
    if(EP){
      try{
        fetch(EP,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q,page:PAGE})})
          .then(function(r){return r.json()})
          .then(function(d){el.innerHTML=(d&&(d.reply||d.answer))||local(q)})
          .catch(function(){reply(el,local(q),0)});
      }catch(e){reply(el,local(q),0)}
      return;
    }
    reply(el,local(q),420+Math.random()*380);
  }
  function local(q){var i=match(q);return i<0?FALLBACK:KB[i][1]}

  function send(text){
    text=String(text).trim();if(!text)return;
    if(box.hidden)open();
    bubble(text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),'me');
    input.value='';
    var t=typing();
    answer(t,text);
  }

  fab.onclick=function(){box.hidden?open():close()};
  box.querySelector('#chatClose').onclick=close;
  box.querySelector('#chatForm').onsubmit=function(e){e.preventDefault();send(input.value)};
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)close()});

  // expose for quick manual testing from the console
  window.neowiseChat={send:send,open:open,close:close,answer:local};
})();
