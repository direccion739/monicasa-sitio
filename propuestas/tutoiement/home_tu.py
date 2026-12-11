import sys
R=[
("Vous comprenez, mais vous bloquez quand vient le temps de parler ?","Tu comprends, mais tu bloques quand vient le temps de parler ?"),
("Ici, vous parlez tout de suite","Ici, tu parles tout de suite"),
("Vous hésitez sur votre niveau ?","Tu hésites sur ton niveau ?"),
("Vous parlez dès le premier cours","Tu parles dès le premier cours"),
("qui apprennent comme vous.","qui apprennent comme toi."),
("Un horaire à votre mesure","Un horaire à ta mesure"),
("s'adapte entièrement à vos disponibilités","s'adapte entièrement à tes disponibilités"),
("si vous annulez avant le premier cours, on vous rembourse au complet.","si tu annules avant le premier cours, on te rembourse au complet."),
("Si vous annulez avant le premier cours, on vous rembourse au complet.","Si tu annules avant le premier cours, on te rembourse au complet."),
("Choisissez votre cours","Choisis ton cours"),
("Inscrivez-vous directement en ligne","Inscris-toi directement en ligne"),
("<b>Inscrivez-vous</b>","<b>Inscris-toi</b>"),
("En ligne, ou écrivez-nous","En ligne, ou écris-nous"),
("Réglez votre place","Règle ta place"),
("Venez parler","Viens parler"),
("Dites-nous ce que vous cherchez, l'équipe Monicasa vous répond rapidement.","Dis-nous ce que tu cherches, l'équipe Monicasa te répond rapidement."),
("Votre expérience dans cette langue","Ton expérience dans cette langue"),
("Choisissez une réponse","Choisis une réponse"),
("Format qui vous intéresse","Format qui t'intéresse"),
("Vos disponibilités","Tes disponibilités"),
("Vous êtes prêt(e)?","Tu es prêt(e) ?"),
("faites le test de niveau","fais le test de niveau"),
("et vous parlez dès le premier cours","et tu parles dès le premier cours"),
("En ligne, chez vous ou","En ligne, chez toi ou"),
("Écrivez-moi","Écris-moi"),
("Avec votre accord","Avec ton accord"),
("tant que vous n'avez pas accepté","tant que tu n'as pas accepté"),
]
for p in sys.argv[1:]:
    s=open(p).read()
    for a,b in R:
        if a in s: s=s.replace(a,b)
        else: print('absent',p[-30:],a[:40])
    open(p,'w').write(s)
