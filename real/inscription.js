(function(){
  var form=document.getElementById('insc'); if(!form) return;
  var lang=(document.documentElement.lang||'fr').slice(0,2);
  var WA='14388126767';
  var FORM_URL='https://script.google.com/a/macros/monicasa.ca/s/AKfycbyGUZUxr-B3WiyGAnqgVT52P6IqD4fRGuC8J0cWTVsqHFl9YNJiW94o7tZdFNAcM4BI/exec';
  var M={
   fr:{noName:"Indique ton nom.",noContact:"Indique ton courriel pour que nous puissions te répondre.",badMail:"Ce courriel ne semble pas valide.",noOk:"Accepte le traitement de tes renseignements.",
       sending:"Envoi en cours…",ok:"Merci\u00a0! Ton inscription est reçue. Nous te confirmons ta place par courriel ou par téléphone.",
       fail:"Pour confirmer ta demande, envoie-nous le message déjà préparé par WhatsApp\u00a0: ",here:"ouvrir WhatsApp",
       hello:"Bonjour Monicasa\u00a0! Je souhaite m’inscrire à\u00a0: ",stu:"Élève de Monicasa\u00a0: ",n:"Personnes\u00a0: ",mail:"Courriel\u00a0: ",tel:"Téléphone\u00a0: "},
   en:{noName:"Please enter your name.",noContact:"Please enter your email so we can reply.",badMail:"This email doesn’t look valid.",noOk:"Please accept the processing of your information.",
       sending:"Sending…",ok:"Thank you! Your registration has been received. We’ll confirm your spot by email or phone.",
       fail:"To confirm your request, send us the message we’ve prepared on WhatsApp: ",here:"open WhatsApp",
       hello:"Hello Monicasa! I’d like to sign up for: ",stu:"Monicasa student: ",n:"People: ",mail:"Email: ",tel:"Phone: "},
   es:{noName:"Escribe tu nombre.",noContact:"Escribe tu correo para poder responderte.",badMail:"Este correo no parece válido.",noOk:"Por favor acepta el tratamiento de tus datos.",
       sending:"Enviando…",ok:"¡Gracias! Recibimos tu inscripción. Te confirmamos tu lugar por correo o por teléfono.",
       fail:"Para confirmar tu solicitud, envíanos por WhatsApp el mensaje ya preparado: ",here:"abrir WhatsApp",
       hello:"¡Hola, Monicasa! Quiero inscribirme a: ",stu:"Alumno de Monicasa: ",n:"Personas: ",mail:"Correo: ",tel:"Teléfono: "}
  }[lang]||{};
  var $=function(id){return document.getElementById(id);};
  var msg=$('imsg'), act=$('i-act');
  function say(t){msg.hidden=false;msg.textContent=t;}
  function pick(){var a=this.getAttribute('data-act'); if(a&&act){act.value=a;}}
  Array.prototype.forEach.call(document.querySelectorAll('[data-act]'),function(a){a.addEventListener('click',pick);});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var nom=$('i-nom').value.trim(), mail=$('i-mail').value.trim(), tel=$('i-tel').value.trim();
    if(!nom){say(M.noName);$('i-nom').focus();return;}
    if(!mail){say(M.noContact);$('i-mail').focus();return;}
    if(mail&&!/^\S+@\S+\.\S+$/.test(mail)){say(M.badMail);$('i-mail').focus();return;}
    if(!$('i-ok').checked){say(M.noOk);return;}
    say(M.sending);
    var btn=form.querySelector('button[type=submit]'); if(btn) btn.disabled=true;
    function fallback(){
      var lines=[M.hello+act.options[act.selectedIndex].text,nom,M.stu+$('i-stu').options[$('i-stu').selectedIndex].text,M.n+$('i-n').value];
      if(mail)lines.push(M.mail+mail); if(tel)lines.push(M.tel+tel);
      if($('i-msg').value.trim())lines.push('',$('i-msg').value.trim());
      msg.hidden=false;msg.textContent=M.fail;
      var a=document.createElement('a');a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));a.target='_blank';a.rel='noopener';a.textContent=M.here;msg.appendChild(a);
      if(btn)btn.disabled=false;
    }
    var d=new URLSearchParams();
    d.append('name',nom);d.append('email',mail);d.append('phone',tel);
    d.append('lang',lang);d.append('website','');
    var m=['(Actividad · página: '+location.pathname+')','Actividad: '+act.options[act.selectedIndex].text,
      'Alumno de Monicasa: '+$('i-stu').options[$('i-stu').selectedIndex].text,'Personas: '+$('i-n').value];
    if($('i-msg').value.trim())m.push('',$('i-msg').value.trim());
    d.append('message',m.join('\n').slice(0,2000));
    var ctl=window.AbortController?new AbortController():null,timer=setTimeout(function(){if(ctl)ctl.abort();},30000);
    fetch(FORM_URL,{method:'POST',body:d,signal:ctl?ctl.signal:undefined})
    .then(function(r){return r.json();})
    .then(function(r){
      clearTimeout(timer);
      if(!r||!r.ok)throw new Error('refused');
      form.reset();if(btn)btn.disabled=false;say(M.ok);
    })
    .catch(function(){clearTimeout(timer);fallback();});
    /* WhatsApp : seulement si l’envoi échoue */
  });
})();
