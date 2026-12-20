(function(){
  /* ===== Réglages ===== */
  var GA_ID = 'G-2MLFJKM7WW';            // ID de mesure Google Analytics 4 (à remplacer)
  var WA_NUMBER = '14388126767';         // numéro WhatsApp, format international sans +
  var FORM_URL = 'https://script.google.com/a/macros/monicasa.ca/s/AKfycbyGUZUxr-B3WiyGAnqgVT52P6IqD4fRGuC8J0cWTVsqHFl9YNJiW94o7tZdFNAcM4BI/exec';  // application Web (Google Apps Script) qui reçoit le formulaire
  var CONSENT_KEY = 'monicasa-consent';
  var CONSENT_MAX_AGE = 1000*60*60*24*365; // on redemande après 12 mois

  var LG=(document.documentElement.lang||'fr').toLowerCase().slice(0,2);
  var EN=LG==='en';
  var ES_T={menu:'Menú',close:'Cerrar',copied:'Copiado',copy:'Copiar',noName:"Escribe tu nombre para saber a quién responder.",badMail:"Escribe un correo completo para poder responderte.",noOk:"Marca la casilla de consentimiento para enviar tu solicitud.",hello:"¡Hola, Monicasa! Me llamo ",lang:"Idioma: ",fmt:"Modalidad: ",mail:"Correo: ",tel:"Teléfono: ",noExp:"Elige tu experiencia con el idioma.",noDays:"Marca al menos un horario disponible.",exp:"Experiencia: ",days:"Horarios: ",sending:"Enviando…",sent:"¡Gracias! Recibimos tu mensaje y te responderemos por correo.",sentAuto:"Te acabamos de enviar la información de los cursos; revisa también tu carpeta de correo no deseado.",failed:"No se pudo enviar. Escríbenos a info@monicasa.ca o ",viaWa:"envía tu mensaje por WhatsApp"};
  var T=LG==='es'?ES_T:EN?{menu:'Menu',close:'Close',copied:'Copied',copy:'Copy',noName:"Please enter your name so we know who to answer.",badMail:"Please enter a complete email address so we can reply.",noOk:"Please tick the consent box to send your request.",hello:"Hello Monicasa! My name is ",lang:"Language: ",fmt:"Format: ",mail:"Email: ",tel:"Phone: ",noExp:"Please tell us about your experience with the language.",noDays:"Please tick at least one availability.",exp:"Experience: ",days:"Availability: ",sending:"Sending…",sent:"Thank you! We received your message and will reply by email.",sentAuto:"We have just emailed you the class information; please check your junk folder too.",failed:"Your message could not be sent. Write to us at info@monicasa.ca or ",viaWa:"send it by WhatsApp"}
          :{menu:'Menu',close:'Fermer',copied:'Copié',copy:'Copier',noName:"Indique ton nom pour qu’on sache à qui répondre.",badMail:"Indique un courriel complet pour qu’on puisse te répondre.",noOk:"Coche la case de consentement pour envoyer ta demande.",hello:"Bonjour Monicasa\u00a0! Je m’appelle ",lang:"Langue\u00a0: ",fmt:"Format\u00a0: ",mail:"Courriel\u00a0: ",tel:"Téléphone\u00a0: ",noExp:"Indique ton expérience dans la langue.",noDays:"Coche au moins une disponibilité.",exp:"Expérience\u00a0: ",days:"Disponibilités\u00a0: ",sending:"Envoi en cours…",sent:"Merci\u00a0! Nous avons bien reçu ton message et nous te répondrons par courriel.",sentAuto:"Les renseignements sur les cours viennent de t’être envoyés\u00a0; vérifie aussi tes courriels indésirables.",failed:"L’envoi n’a pas fonctionné. Écris-nous à info@monicasa.ca ou ",viaWa:"envoie ton message par WhatsApp"};

  /* ===== Menu mobile ===== */
  var btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
  var dd=document.querySelector('.nav-dd');
  if(dd){var db=dd.querySelector('.nav-dd-btn');
    var setDd=function(o){dd.classList.toggle('open',o);db.setAttribute('aria-expanded',String(o));};
    db.addEventListener('click',function(e){e.stopPropagation();setDd(!dd.classList.contains('open'));});
    document.addEventListener('click',function(e){if(!dd.contains(e.target))setDd(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){setDd(false);}});
  }
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(o));btn.setAttribute('aria-label',o?T.close:T.menu);btn.classList.toggle('on',o);});}

  /* ===== Consentement (Loi 25 : désactivé par défaut) ===== */
  function readConsent(){
    try{var c=JSON.parse(localStorage.getItem(CONSENT_KEY)||'null');
      if(c&&(c.v==='granted'||c.v==='denied')&&(Date.now()-c.t)<CONSENT_MAX_AGE)return c.v;}catch(e){}
    return null;
  }
  function saveConsent(v){try{localStorage.setItem(CONSENT_KEY,JSON.stringify({v:v,t:Date.now()}));}catch(e){}}
  function gaReady(){return /^G-[A-Z0-9]{6,}$/.test(GA_ID)&&GA_ID!=='G-XXXXXXXXXX';}
  var gaLoaded=false;
  function loadGA(){
    if(gaLoaded||!gaReady())return;
    gaLoaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    window.gtag('config',GA_ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    var sc=document.createElement('script');sc.async=true;sc.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA_ID);
    document.head.appendChild(sc);
  }
  function clearGACookies(){
    var host=location.hostname,parts=host.split('.'),domains=['',host,'.'+host];
    if(parts.length>2)domains.push('.'+parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(function(c){
      var name=c.split('=')[0].trim();
      if(/^_ga/.test(name)||/^_gid$/.test(name)){
        domains.forEach(function(d){document.cookie=name+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(d?'; domain='+d:'');});
      }
    });
  }
  function track(name,params){
    if(readConsent()==='granted'&&typeof window.gtag==='function'){window.gtag('event',name,params||{});}
  }
  var banner=document.getElementById('cookie');
  function showBanner(){if(banner){banner.hidden=false;document.body.classList.add('cookie-open');}}
  function hideBanner(){if(banner){banner.hidden=true;document.body.classList.remove('cookie-open');}}
  function setConsent(v){
    saveConsent(v);hideBanner();
    if(v==='granted'){loadGA();}
    else{
      if(typeof window.gtag==='function'){window.gtag('consent','update',{analytics_storage:'denied'});}
      clearGACookies();
    }
  }
  if(banner){
    banner.addEventListener('click',function(e){var b=e.target.closest('[data-consent]');if(b)setConsent(b.getAttribute('data-consent'));});
  }
  var manage=document.getElementById('manage-cookies');
  if(manage){manage.addEventListener('click',showBanner);}
  var current=readConsent();
  if(current==='granted'){loadGA();}
  else if(current===null){showBanner();}

  /* ===== Suivi des contacts (seulement si accepté) ===== */
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(a.classList.contains('js-wa')||h.indexOf('wa.me/')>-1){track('contact_whatsapp',{link_location:location.pathname});}
    else if(h.indexOf('tel:')===0){track('contact_phone',{link_location:location.pathname});}
    else if(h.indexOf('mailto:')===0){track('contact_email',{link_location:location.pathname});}
  });

  /* ===== Copier ===== */
  document.querySelectorAll('button.copy[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var el=document.getElementById(b.getAttribute('data-copy'));if(!el)return;
      var t=el.textContent;
      var done=function(){b.textContent=T.copied;setTimeout(function(){b.textContent=T.copy;},1600);};
      var fb=function(){var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r);};
      try{navigator.clipboard.writeText(t).then(done,fb);}catch(err){fb();}
    });
  });

  /* ===== Pestañas de categorías de cursos ===== */
  document.querySelectorAll('.tab-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var tabName=btn.getAttribute('data-tab');
      if(!tabName)return;

      // Desactivar todos los botones y ocultar todos los paneles
      document.querySelectorAll('.tab-btn').forEach(function(b){
        b.classList.remove('active');
        b.setAttribute('aria-selected','false');
      });
      document.querySelectorAll('[role="tabpanel"]').forEach(function(panel){
        panel.classList.add('hidden');
      });

      // Activar el botón y mostrar el panel correspondiente
      btn.classList.add('active');
      btn.setAttribute('aria-selected','true');
      var panel=document.getElementById('tab-'+tabName);
      if(panel){panel.classList.remove('hidden');}
    });
  });

  /* ===== Données de contact mémorisées sur l'appareil (pour préremplir l'inscription) ===== */
  var MEM_KEY='monicasa-contact';
  var MEM_T={fr:{used:'Nous avons rempli tes coordonnées avec ta demande précédente. ',clear:'Effacer'},en:{used:'We filled in your details from your earlier request. ',clear:'Clear'},es:{used:'Rellenamos tus datos con tu solicitud anterior. ',clear:'Borrar'}}[LG]||{used:'',clear:'Effacer'};
  function remember(n,m,t){try{localStorage.setItem(MEM_KEY,JSON.stringify({n:n,m:m,t:t}));}catch(e){}}
  (function(){
    var map=[['c-nom','n'],['c-mail','m'],['c-tel','t'],['i-nom','n'],['i-mail','m'],['i-tel','t']],mem=null;
    try{mem=JSON.parse(localStorage.getItem(MEM_KEY)||'null');}catch(e){}
    if(!mem)return;
    var done=false,last=null;
    map.forEach(function(p){var f=document.getElementById(p[0]);if(f&&!f.value&&mem[p[1]]){f.value=mem[p[1]];done=true;last=f;}});
    if(!done)return;
    var note=document.createElement('p');note.className='muted';note.style.cssText='font-size:.82rem;margin-top:8px';
    note.appendChild(document.createTextNode(MEM_T.used));
    var b=document.createElement('button');b.type='button';b.className='linkbtn';b.textContent=MEM_T.clear;
    b.addEventListener('click',function(){
      try{localStorage.removeItem(MEM_KEY);}catch(e){}
      map.forEach(function(p){var f=document.getElementById(p[0]);if(f&&mem[p[1]]&&f.value===mem[p[1]])f.value='';});
      note.parentNode.removeChild(note);
    });
    note.appendChild(b);
    var host=last.closest('label')||last;host.parentNode.insertBefore(note,host.nextSibling);
  })();

  /* ===== Formulaire de contact → courriel ===== */
  var form=document.getElementById('cf');
  if(form){
    var msg=document.getElementById('cfmsg'),send=form.querySelector('button[type="submit"]');
    var el=function(id){return document.getElementById(id);};
    var val=function(id){var x=el(id);return x?x.value.trim():'';};
    var chosen=function(id){var x=el(id);return x&&x.value?x.options[x.selectedIndex].text:'';};
    var say=function(text){msg.hidden=false;msg.textContent=text;};
    var stop=function(text,field){say(text);if(field)field.focus();};
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var nom=val('f-nom'),mail=val('f-mail'),days=[].slice.call(form.querySelectorAll('input[name="availability"]:checked'));
      if(!nom)return stop(T.noName,el('f-nom'));
      if(!/^\S+@\S+\.\S{2,}$/.test(mail))return stop(T.badMail,el('f-mail'));
      if(!val('f-exp'))return stop(T.noExp,el('f-exp'));
      if(!days.length)return stop(T.noDays,form.querySelector('input[name="availability"]'));
      if(!el('f-ok').checked)return stop(T.noOk,el('f-ok'));
      var data=new URLSearchParams(new FormData(form));
      data.append('lang',LG);
      var fail=function(){
        send.disabled=false;
        var lines=[T.hello+nom+".",T.lang+chosen('f-langue'),T.fmt+chosen('f-format'),T.exp+chosen('f-exp'),
          T.days+days.map(function(d){return d.parentNode.textContent;}).join('; '),T.mail+mail];
        if(val('f-tel'))lines.push(T.tel+val('f-tel'));
        if(val('f-msg'))lines.push("",val('f-msg'));
        say(T.failed);
        var a=document.createElement('a');a.href='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(lines.join('\n'));
        a.target='_blank';a.rel='noopener';a.className='js-wa';a.textContent=T.viaWa;msg.appendChild(a);
        msg.appendChild(document.createTextNode('.'));
      };
      if(!FORM_URL){fail();return;}
      send.disabled=true;say(T.sending);
      var ctl=window.AbortController?new AbortController():null,timer=setTimeout(function(){if(ctl)ctl.abort();},30000);
      fetch(FORM_URL,{method:'POST',body:data,signal:ctl?ctl.signal:undefined})
        .then(function(r){return r.json();})
        .then(function(r){
          clearTimeout(timer);
          if(!r||!r.ok)throw new Error('refused');
          track('generate_lead',{method:'contact_form',language:val('f-langue')});
          remember(nom,mail,val('f-tel'));
          form.reset();send.disabled=false;
          say(T.sent+(r.auto?' '+T.sentAuto:''));
        })
        .catch(function(){clearTimeout(timer);fail();});
    });
  }
})();
(function(){try{var c=document.currentScript;if(!c||!c.src)return;var s=document.createElement('script');s.src=c.src.replace(/site\.js(\?.*)?$/,'extras.js');s.defer=true;document.head.appendChild(s);}catch(e){}})();
(function(){document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.orig-btn');if(!b)return;var d=document.createElement('dialog');d.className='orig-dlg';d.setAttribute('aria-label',b.dataset.alt||'');var x=document.createElement('button');x.type='button';x.className='x';x.setAttribute('aria-label',b.dataset.close||'Close');x.textContent='×';var i=document.createElement('img');i.src=b.dataset.orig;i.alt=b.dataset.alt||'';x.onclick=function(){d.close()};d.addEventListener('close',function(){d.remove()});d.addEventListener('click',function(ev){if(ev.target===d)d.close()});d.appendChild(x);d.appendChild(i);document.body.appendChild(d);if(d.showModal)d.showModal();else d.setAttribute('open','')})})();
