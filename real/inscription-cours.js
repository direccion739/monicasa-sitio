(function(){
var form=document.getElementById('enr'); if(!form) return;
var lang=(document.documentElement.lang||'fr').slice(0,2);
var WA='14388126767';
var FORM_URL='https://script.google.com/a/macros/monicasa.ca/s/AKfycbyGUZUxr-B3WiyGAnqgVT52P6IqD4fRGuC8J0cWTVsqHFl9YNJiW94o7tZdFNAcM4BI/exec';
var FMT={'indecis':'unsure','groupe-ligne':'group','groupe-presentiel':'group','prive-ligne':'private','prive-domicile':'home'};
var M={
fr:{noName:"Indique ton nom.",noContact:"Indique un courriel ou un téléphone pour que nous puissions te répondre.",badMail:"Ce courriel ne semble pas valide.",noOk:"Accepte le traitement de tes renseignements.",
sending:"Envoi en cours…",ok:"Merci\u00a0! Ta demande est reçue. Nous te confirmons ta place par courriel ou par téléphone.",
fail:"Pour confirmer ta demande, envoie-nous le message déjà préparé par WhatsApp\u00a0: ",here:"ouvrir WhatsApp",
hello:"Bonjour Monicasa\u00a0! Je souhaite réserver ma place dans un cours.",lg:"Langue\u00a0: ",nv:"Niveau\u00a0: ",fm:"Format\u00a0: ",gp:"Groupe ou date\u00a0: ",mail:"Courriel\u00a0: ",tel:"Téléphone\u00a0: "},
en:{noName:"Please enter your name.",noContact:"Please enter an email or a phone number so we can reply.",badMail:"This email doesn’t look valid.",noOk:"Please accept the processing of your information.",
sending:"Sending…",ok:"Thank you! Your request has been received. We’ll confirm your place by email or phone.",
fail:"To confirm your request, send us the message we’ve prepared on WhatsApp: ",here:"open WhatsApp",
hello:"Hello Monicasa! I’d like to book my place in a class.",lg:"Language: ",nv:"Level: ",fm:"Format: ",gp:"Group or date: ",mail:"Email: ",tel:"Phone: "},
es:{noName:"Escribe tu nombre.",noContact:"Escribe un correo o un teléfono para poder responderte.",badMail:"Este correo no parece válido.",noOk:"Por favor acepta el tratamiento de tus datos.",
sending:"Enviando…",ok:"¡Gracias! Recibimos tu solicitud. Te confirmamos tu lugar por correo o por teléfono.",
fail:"Para confirmar tu solicitud, envíanos por WhatsApp el mensaje ya preparado: ",here:"abrir WhatsApp",
hello:"¡Hola, Monicasa! Quiero reservar mi lugar en un curso.",lg:"Idioma: ",nv:"Nivel: ",fm:"Modalidad: ",gp:"Grupo o fecha: ",mail:"Correo: ",tel:"Teléfono: "}
}[lang]||{};
var $=function(id){return document.getElementById(id);};
var msg=$('cmsg');
function say(t){msg.hidden=false;msg.textContent=t;}
function opt(sel){return sel.options[sel.selectedIndex];}
// Prellenado desde la prueba de nivel: ?langue=es&niveau=I2
try{
var q=new URLSearchParams(location.search), l=q.get('langue')||({espagnol:'es',spanish:'es',espanol:'es',anglais:'en',english:'en',ingles:'en',francais:'fr',french:'fr',frances:'fr'})[(q.get('cours')||'').toLowerCase()], n=q.get('niveau');
if(l){var sl=$('c-langue'); for(var i=0;i<sl.options.length;i++){if(sl.options[i].value===l){sl.selectedIndex=i;break;}}}
if(n){var sn=$('c-niveau'); for(var j=0;j<sn.options.length;j++){if(sn.options[j].value===n){sn.selectedIndex=j;break;}}}
}catch(e){}
// Formación ELE: sin nivel ni modalidad (es presencial y tiene fecha fija)
var isEle=function(){return $('c-langue').value==='ele';};
function eleView(){
$('ele-info').hidden=!isEle();
['c-niveau','c-format','c-grp'].forEach(function(id){var w=$(id).closest('label')||$(id).parentNode;w.style.display=isEle()?'none':'';});
}
$('c-langue').addEventListener('change',eleView);
form.addEventListener('reset',function(){setTimeout(eleView,0);});
eleView();
form.addEventListener('submit',function(e){
e.preventDefault();
var nom=$('c-nom').value.trim(), mail=$('c-mail').value.trim(), tel=$('c-tel').value.trim();
if(!nom){say(M.noName);$('c-nom').focus();return;}
if(!mail&&!tel){say(M.noContact);$('c-mail').focus();return;}
if(mail&&!/^\S+@\S+\.\S+$/.test(mail)){say(M.badMail);$('c-mail').focus();return;}
if(!$('c-ok').checked){say(M.noOk);return;}
say(M.sending);
var btn=form.querySelector('button[type=submit]'); if(btn) btn.disabled=true;
function lines(){
if(isEle())return [M.lg+opt($('c-langue')).text];
var L=[M.lg+opt($('c-langue')).text,M.nv+opt($('c-niveau')).text,M.fm+opt($('c-format')).text];
if($('c-grp').value.trim())L.push(M.gp+$('c-grp').value.trim());
return L;
}
function fallback(){
var L=[M.hello,nom].concat(lines());
if(mail)L.push(M.mail+mail); if(tel)L.push(M.tel+tel);
if($('c-msg').value.trim())L.push('',$('c-msg').value.trim());
msg.hidden=false;msg.textContent=M.fail;
var a=document.createElement('a');a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n'));a.target='_blank';a.rel='noopener';a.textContent=M.here;msg.appendChild(a);
if(btn)btn.disabled=false;
}
// Sin correo válido el formulario no puede enviarse: se prepara el mensaje de WhatsApp.
if(!mail||!FORM_URL){fallback();return;}
var d=new URLSearchParams();
d.append('name',nom);d.append('email',mail);d.append('phone',tel);
d.append('course',$('c-langue').value);
d.append('format',isEle()?'group':(FMT[$('c-format').value]||'unsure'));
d.append('experience','unsure');
d.append('lang',lang);
d.append('website','');
var m=['(Inscripción · página: '+location.pathname+')'].concat(lines());
if($('c-msg').value.trim())m.push('',$('c-msg').value.trim());
d.append('message',m.join('\n').slice(0,2000));
var ctl=window.AbortController?new AbortController():null,timer=setTimeout(function(){if(ctl)ctl.abort();},30000);
fetch(FORM_URL,{method:'POST',body:d,signal:ctl?ctl.signal:undefined})
.then(function(r){return r.json();})
.then(function(r){
clearTimeout(timer);
if(!r||!r.ok)throw new Error('refused');
try{if(window.gtag)gtag('event','generate_lead',{method:'enrollment_form',language:lang});}catch(x){}
form.reset();if(btn)btn.disabled=false;say(M.ok);
})
.catch(function(){clearTimeout(timer);fallback();});
});
})();
