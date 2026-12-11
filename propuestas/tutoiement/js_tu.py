import sys
R=[
("Indiquez votre nom pour qu'on sache","Indique ton nom pour qu'on sache"),
("Indiquez un courriel complet pour qu'on puisse vous répondre.","Indique un courriel complet pour qu'on puisse te répondre."),
("Cochez la case de consentement pour envoyer votre demande.","Coche la case de consentement pour envoyer ta demande."),
("Indiquez votre expérience dans la langue.","Indique ton expérience dans la langue."),
("Cochez au moins une disponibilité.","Coche au moins une disponibilité."),
("Nous avons bien reçu votre message et vous répondrons par courriel.","Nous avons bien reçu ton message et nous te répondrons par courriel."),
("viennent de vous être envoyés ; vérifiez aussi vos courriels indésirables.","viennent de t'être envoyés ; vérifie aussi tes courriels indésirables."),
("Écrivez-nous à info@monicasa.ca ou ","Écris-nous à info@monicasa.ca ou "),
("envoyez votre message par WhatsApp","envoie ton message par WhatsApp"),
("Nous avons rempli vos coordonnées avec votre demande précédente.","Nous avons rempli tes coordonnées avec ta demande précédente."),
("Parlons de votre projet","Parlons de ton projet"),
("Nous avons bien reçu votre demande et vous répondrons par courriel.","Nous avons bien reçu ta demande et nous te répondrons par courriel."),
("Indiquez un courriel complet pour qu’on puisse vous répondre.","Indique un courriel complet pour qu’on puisse te répondre."),
("Indiquez votre nom.","Indique ton nom."),
("Cochez la case pour continuer.","Coche la case pour continuer."),
("Écrivez-nous à info@monicasa.ca ou ","Écris-nous à info@monicasa.ca ou "),
]
for p in sys.argv[1:]:
    s=open(p).read()
    for a,b in R: s=s.replace(a,b)
    open(p,'w').write(s)
