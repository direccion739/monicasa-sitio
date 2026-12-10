/* Monicasa : bouton flottant « Demander des informations » + effets au survol */
(function(){
  'use strict';
  var FORM_URL='https://script.google.com/a/macros/monicasa.ca/s/AKfycbyGUZUxr-B3WiyGAnqgVT52P6IqD4fRGuC8J0cWTVsqHFl9YNJiW94o7tZdFNAcM4BI/exec';
  var path=location.pathname.toLowerCase();
  var LG=/\/en(\/|$)/.test(path)?'en':/\/es(\/|$)/.test(path)?'es':'fr';
  var root=document.documentElement;
  if(root.lang&&/^(en|es|fr)/.test(root.lang))LG=root.lang.slice(0,2);

  var css='@media (hover:hover) and (prefers-reduced-motion:no-preference){'+
  '.act-img,.past-ph figure,.rest-img,.gal-slide{overflow:hidden}'+
  '.act-img img,.past-ph img,.rest-img img,.gal-slide img{transition:transform .6s cubic-bezier(.2,.7,.2,1)}'+
  '.act:hover .act-img img,.past-ph figure:hover img,.rest-img:hover img,.gal-slide:hover img{transform:scale(1.05)}'+
  '.post-card,.fcard,.event.light{transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}'+
  '.post-card:hover,.fcard:hover,.event.light:hover{transform:translateY(-4px)}'+
  '.team>*{transition:transform .25s ease}.team>*:hover{transform:translateY(-3px)}}';

  /* le bouton n'apparaît que sur les pages de cours */
  var skip=!/(cours-espagnol|cours-anglais|cours-francais|cours-langues-enfants|spanish-classes|english-classes|french-classes|kids-language-classes|clases-espanol|clases-ingles|clases-frances|clases-idiomas-ninos)/.test(path);
  var T={
    fr:{open:'Demander des infos',title:'Parlons de votre projet',sub:'Réponse par courriel, généralement en 24 h.',name:'Prénom et nom',mail:'Courriel',tel:'Téléphone (facultatif)',course:'Je suis intéressé(e) par',
      courses:['Espagnol','Anglais','Français','Cours pour enfants','Formation ELE'],lvl:'Mon niveau',lvls:['Je débute','Quelques notions','Je peux converser','Je ne sais pas'],
      ok:'J’accepte que ces renseignements soient transmis à Monicasa par courriel pour répondre à ma demande, conformément à sa <a href="POL">politique de confidentialité</a>.',send:'Envoyer',close:'Fermer',
      sending:'Envoi en cours…',sent:'Merci ! Nous avons bien reçu votre demande et vous répondrons par courriel.',badMail:'Indiquez un courriel complet pour qu’on puisse vous répondre.',noName:'Indiquez votre nom.',noOk:'Cochez la case pour continuer.',
      fail:'L’envoi n’a pas fonctionné. Écrivez-nous à info@monicasa.ca ou ',wa:'par WhatsApp',pol:'politique-de-confidentialite.html',wam:'Bonjour Monicasa ! J’aimerais avoir des informations sur vos cours.'},
    en:{open:'Ask for info',title:'Let’s talk about your goals',sub:'We reply by email, usually within 24 hours.',name:'First and last name',mail:'Email',tel:'Phone (optional)',course:'I’m interested in',
      courses:['Spanish','English','French','Classes for kids','ELE teacher training'],lvl:'My level',lvls:['I’m a beginner','Some basics','I can hold a conversation','I’m not sure'],
      ok:'I agree that this information will be sent to Monicasa by email to answer my request, in accordance with its <a href="POL">privacy policy</a>.',send:'Send',close:'Close',
      sending:'Sending…',sent:'Thank you! We received your request and will reply by email.',badMail:'Please enter a complete email address so we can reply.',noName:'Please enter your name.',noOk:'Please tick the box to continue.',
      fail:'Your message could not be sent. Write to us at info@monicasa.ca or ',wa:'on WhatsApp',pol:'privacy-policy.html',wam:'Hello Monicasa! I would like some information about your classes.'},
    es:{open:'Pedir informes',title:'Hablemos de lo que buscas',sub:'Te respondemos por correo, normalmente en 24 h.',name:'Nombre y apellido',mail:'Correo',tel:'Teléfono (opcional)',course:'Me interesa',
      courses:['Español','Inglés','Francés','Clases para niños','Formación ELE'],lvl:'Mi nivel',lvls:['Empiezo desde cero','Algunas nociones','Puedo conversar','No sé'],
      ok:'Acepto que estos datos se envíen a Monicasa por correo para responder a mi solicitud, conforme a su <a href="POL">política de privacidad</a>.',send:'Enviar',close:'Cerrar',
      sending:'Enviando…',sent:'¡Gracias! Recibimos tu solicitud y te responderemos por correo.',badMail:'Escribe un correo completo para poder responderte.',noName:'Escribe tu nombre.',noOk:'Marca la casilla para continuar.',
      fail:'No se pudo enviar. Escríbenos a info@monicasa.ca o ',wa:'por WhatsApp',pol:'politica-de-privacidad.html',wam:'¡Hola Monicasa! Me gustaría recibir información sobre sus cursos.'}
  }[LG];

  var style=document.createElement('style');
  style.textContent=css+(skip?'':
  '.mf-btn{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:45;display:inline-flex;align-items:center;gap:9px;background:#00BAE1;color:#24282B;border:0;font:600 .95rem/1 Poppins,system-ui,sans-serif;padding:15px 22px;border-radius:999px 999px 4px 999px;box-shadow:0 10px 28px rgba(36,40,43,.28);cursor:pointer}'+
  '.mf-btn:hover{background:#00A8CC}.mf-btn:focus-visible,.mf-x:focus-visible{outline:3px solid #24282B;outline-offset:3px}'+
  '.mf-btn svg{width:18px;height:18px}'+
  'body.cookie-open .mf-btn{display:none}'+
  '.wa-float{display:none!important}'+
  '.mf-box{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:50;width:min(340px,92vw);max-height:92vh;overflow:auto;background:#fff;color:#24282B;border:1px solid #D3D5D6;border-right:0;border-radius:24px 0 0 24px;box-shadow:-10px 12px 40px rgba(36,40,43,.28);padding:22px 20px 18px;font-family:Poppins,system-ui,sans-serif}'+
  '.mf-box[hidden],.mf-btn[hidden]{display:none}'+
  '.mf-box h2{font-size:1.1rem;margin:0 28px 4px 0;line-height:1.25}.mf-box p.mf-sub{margin:0 0 12px;font-size:.85rem;color:#5b6165}'+
  '.mf-x{position:absolute;top:10px;right:10px;width:36px;height:36px;border:0;background:transparent;border-radius:50%;font-size:1.4rem;line-height:1;cursor:pointer;color:#24282B}.mf-x:hover{background:#F3F4F4}'+
  '.mf-box label{display:block;font-size:.8rem;font-weight:500;margin:0 0 9px}'+
  '.mf-box input[type=text],.mf-box input[type=email],.mf-box input[type=tel],.mf-box select{display:block;width:100%;margin-top:4px;padding:10px 12px;border:1px solid #AEB1B3;border-radius:10px;font:400 .92rem Poppins,system-ui,sans-serif;background:#fff;color:#24282B;box-sizing:border-box}'+
  '.mf-box input:focus,.mf-box select:focus{outline:2px solid #00BAE1;outline-offset:1px}'+
  '.mf-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media (max-width:380px){.mf-row{grid-template-columns:1fr}}'+
  '.mf-box .mf-ok{display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:.74rem;line-height:1.4;color:#5b6165}.mf-ok input{margin-top:2px;flex:none;width:16px;height:16px;accent-color:#24282B}.mf-ok a{color:inherit}'+
  '.mf-send{width:100%;margin-top:8px;padding:13px;border:0;border-radius:999px 999px 4px 999px;background:#24282B;color:#fff;font:600 .95rem Poppins,system-ui,sans-serif;cursor:pointer}.mf-send:hover{background:#3a3f43}.mf-send:disabled{opacity:.6;cursor:wait}'+
  '.mf-msg{margin:10px 0 0;font-size:.84rem;line-height:1.45}.mf-msg a{color:#24282B;font-weight:600}.mf-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}'+
  '@media (max-width:600px){.mf-btn{padding:14px 18px}}'+
  '@media (prefers-reduced-motion:no-preference){.mf-box{animation:mfin .25s ease}@keyframes mfin{from{opacity:0;transform:translate(40px,-50%)}to{opacity:1;transform:translateY(-50%)}}}'
  );
  document.head.appendChild(style);
  if(skip)return;

  function guess(){
    if(/kids|enfants|ninos|niños|minis/.test(path))return 'kids';
    if(/formation|ele|formacion/.test(path))return 'ele';
    if(/espagnol|spanish|espanol/.test(path))return 'es';
    if(/anglais|english|ingles/.test(path))return 'en';
    if(/francais|french|frances/.test(path))return 'fr';
    return 'es';
  }
  var cv=['es','en','fr','kids','ele'],lv=['none','some','conversation','unsure'];
  function opts(a,v,sel){return a.map(function(t,i){return '<option value="'+v[i]+'"'+(v[i]===sel?' selected':'')+'>'+t+'</option>';}).join('');}

  var btn=document.createElement('button');btn.type='button';btn.className='mf-btn';btn.setAttribute('aria-haspopup','dialog');
  btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg><span>'+T.open+'</span>';
  var box=document.createElement('div');box.className='mf-box';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-labelledby','mf-t');
  box.innerHTML='<button type="button" class="mf-x" aria-label="'+T.close+'">×</button><h2 id="mf-t">'+T.title+'</h2><p class="mf-sub">'+T.sub+'</p>'+
   '<form novalidate><label>'+T.name+'<input type="text" name="name" autocomplete="name" maxlength="80"></label>'+
   '<label>'+T.mail+'<input type="email" name="email" autocomplete="email" maxlength="120"></label>'+
   '<label>'+T.tel+'<input type="tel" name="phone" autocomplete="tel" maxlength="40"></label>'+
   '<div class="mf-row"><label>'+T.course+'<select name="course">'+opts(T.courses,cv,guess())+'</select></label>'+
   '<label>'+T.lvl+'<select name="experience">'+opts(T.lvls,lv,'unsure')+'</select></label></div>'+
   '<div class="mf-hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>'+
   '<label class="mf-ok"><input type="checkbox" name="ok"><span>'+T.ok.replace('POL',T.pol)+'</span></label>'+
   '<button class="mf-send" type="submit">'+T.send+'</button><p class="mf-msg" role="status" hidden></p></form>';
  document.body.appendChild(btn);document.body.appendChild(box);

  function open(){box.hidden=false;btn.hidden=true;var f=box.querySelector('input[name=name]');if(f)f.focus();}
  function close(){box.hidden=true;btn.hidden=false;btn.focus();}
  btn.addEventListener('click',open);
  box.querySelector('.mf-x').addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)close();});

  var form=box.querySelector('form'),msg=box.querySelector('.mf-msg'),send=box.querySelector('.mf-send');
  function say(t,html){msg.hidden=false;if(html)msg.innerHTML=t;else msg.textContent=t;}
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var f=form.elements,name=f.name.value.trim(),mail=f.email.value.trim();
    if(!name){say(T.noName);f.name.focus();return;}
    if(!/^\S+@\S+\.\S{2,}$/.test(mail)){say(T.badMail);f.email.focus();return;}
    if(!f.ok.checked){say(T.noOk);f.ok.focus();return;}
    var d=new URLSearchParams();
    ['name','email','phone','course','experience','website'].forEach(function(k){d.append(k,f[k].value.trim());});
    d.append('format','unsure');d.append('lang',LG);d.append('message','(Formulario flotante · página: '+location.pathname+')');
    var failed=function(){send.disabled=false;
      var wa='https://wa.me/14388126767?text='+encodeURIComponent(T.wam);
      say(T.fail+'<a href="'+wa+'" target="_blank" rel="noopener">'+T.wa+'</a>.',true);};
    send.disabled=true;say(T.sending);
    var ctl=window.AbortController?new AbortController():null,timer=setTimeout(function(){if(ctl)ctl.abort();},30000);
    fetch(FORM_URL,{method:'POST',body:d,signal:ctl?ctl.signal:undefined})
      .then(function(r){return r.json();})
      .then(function(r){clearTimeout(timer);if(!r||!r.ok)throw new Error('refused');
        try{if(window.gtag)window.gtag('event','generate_lead',{method:'floating_form',language:f.course.value});}catch(x){}
        form.reset();send.disabled=false;say(T.sent);})
      .catch(function(){clearTimeout(timer);failed();});
  });
})();
