/* Sesión informativa ELE del 7 de enero de 2027: confirmación de asistencia */
(function(){
  var box=document.getElementById('sesion'),form=document.getElementById('ses-form');
  if(!box||!form)return;
  if(Date.now()>Date.parse('2027-01-07T19:00:00-05:00')){box.hidden=true;return;}
  var URL_F='https://script.google.com/macros/s/AKfycbwNcN-zqpN7XQiLKmoBUPY-cOuPeyto3lItktLfCITKUbDj8EpthNZvRIFDGXAELpLEDQ/exec';
  var lg=form.getAttribute('data-lang'),msg=form.querySelector('.msg'),btn=form.querySelector('button');
  var T={es:{name:'Escribe tu nombre.',mail:'Revisa tu correo.',tel:'Escribe tu número de teléfono.',ok:'Marca la casilla para continuar.',send:'Enviando…',done:'¡Listo! Tu asistencia quedó registrada. Te esperamos el 7 de enero a las 18 h. Te enviamos un correo de confirmación.',fail:'No se pudo enviar. Confírmanos por WhatsApp: +1 438 812-6767.'},
    fr:{name:'Écris ton nom.',mail:'Vérifie ton courriel.',tel:'Écris ton numéro de téléphone.',ok:'Coche la case pour continuer.',send:'Envoi…',done:'C’est fait ! Ta présence est notée. On t’attend le 7 janvier à 18 h. Un courriel de confirmation t’a été envoyé.',fail:'L’envoi a échoué. Confirme par WhatsApp : +1 438 812-6767.'},
    en:{name:'Please enter your name.',mail:'Please check your email.',tel:'Please enter your phone number.',ok:'Please tick the box to continue.',send:'Sending…',done:'Done! Your spot is noted. See you on January 7 at 6 p.m. We sent you a confirmation email.',fail:'It could not be sent. Please confirm on WhatsApp: +1 438 812-6767.'}}[lg];
  function say(t){msg.hidden=false;msg.textContent=t;}
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var f=form.elements,n=f.name.value.trim(),m=f.email.value.trim();
    if(!n)return say(T.name);
    if(!/^\S+@\S+\.\S{2,}$/.test(m))return say(T.mail);
    if(f.phone.value.replace(/\D/g,'').length<10)return say(T.tel);
    if(!f.ok.checked)return say(T.ok);
    var d=new URLSearchParams({name:n,email:m,phone:f.phone.value.trim(),website:f.website.value,lang:lg,
      message:''});
    btn.disabled=true;say(T.send);
    var c=window.AbortController?new AbortController():null,t=setTimeout(function(){if(c)c.abort();},30000);
    fetch(URL_F,{method:'POST',credentials:'omit',body:d,signal:c?c.signal:undefined}).then(function(r){return r.json();}).then(function(r){
      clearTimeout(t);if(!r||!r.ok)throw 0;form.reset();say(T.done);
    }).catch(function(){clearTimeout(t);btn.disabled=false;say(T.fail);});
  });
})();
