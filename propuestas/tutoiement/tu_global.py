import re,sys
FEM=set("passion compétence formation mesure fois pratique méthode étape façon durée destination demande place inscription formule classe langue journée semaine réponse facture carte ville séance disponibilité expérience adresse situation équipe maison famille région vie voix prononciation grammaire conversation progression présence réservation période session heure activité profession carrière entreprise".split())
FEM_VOWEL=set("expérience adresse activité heure inscription équipe entreprise école année idée occasion équipe".split())
def pos(m):
    word=m.group(1).lower(); nxt=m.group(2); low=nxt.lower()
    if word=='vos': out='tes'
    else:
        if low in FEM and low not in FEM_VOWEL: out='ta'
        else: out='ton'
    if m.group(1)[0].isupper(): out=out.capitalize()
    return out+' '+nxt
KEEP=["Offrez-vous","Proposez-vous","offrez-vous","proposez-vous","Avez-vous","avez-vous","Pouvez-vous","pouvez-vous","Faites-vous","Êtes-vous","êtes-vous","Donnez-vous","Organisez-vous","Acceptez-vous","Prenez-vous","Peut-on"]
PH=[
# phrases first (order matters)
("Écrivez-nous","Écris-nous"),("écrivez-nous","écris-nous"),("Dites-nous","Dis-nous"),("dites-nous","dis-nous"),
("Parlez-nous-en","Parle-nous-en"),("Contactez-nous","Contacte-nous"),("contactez-nous","contacte-nous"),("Appelez-nous","Appelle-nous"),
("Inscrivez-vous","Inscris-toi"),("inscrivez-vous","inscris-toi"),("Réservez votre place","Réserve ta place"),
("Choisissez","Choisis"),("choisissez","choisis"),("Découvrez","Découvre"),("découvrez","découvre"),
("Venez","Viens"),("venez","viens"),("Parlez","Parle"),("parlez","parle"),("Faites","Fais"),("faites","fais"),
("Rejoignez","Rejoins"),("rejoignez","rejoins"),("Consultez","Consulte"),("consultez","consulte"),
("Prenez","Prends"),("prenez","prends"),("Commencez","Commence"),("commencez","commence"),("Essayez","Essaie"),
("Posez","Pose"),("posez","pose"),("Regardez","Regarde"),("regardez","regarde"),("Lisez","Lis"),("lisez","lis"),
("Voyez","Vois"),("Apprenez","Apprends"),("apprenez","apprends"),("Pratiquez","Pratique"),("pratiquez","pratique"),
("Cochez","Coche"),("Indiquez","Indique"),("Vérifiez","Vérifie"),("vérifiez","vérifie"),("Remplissez","Remplis"),("remplissez","remplis"),
("Téléchargez","Télécharge"),("Ajoutez","Ajoute"),("Accédez","Accède"),("Passez","Passe"),("passez","passe"),
("Vous apprenez","Tu apprends"),("vous apprenez","tu apprends"),("vous parlez","tu parles"),("Vous parlez","Tu parles"),
("vous vivez","tu vis"),("vous habitez","tu habites"),("vous voulez","tu veux"),("Vous voulez","Tu veux"),("vous souhaitez","tu souhaites"),("Vous souhaitez","Tu souhaites"),
("vous pouvez","tu peux"),("Vous pouvez","Tu peux"),("vous devez","tu dois"),("vous avez","tu as"),("Vous avez","Tu as"),("vous êtes","tu es"),("Vous êtes","Tu es"),
("vous cherchez","tu cherches"),("Vous cherchez","Tu cherches"),("vous allez","tu vas"),("vous aimez","tu aimes"),("vous préférez","tu préfères"),("vous hésitez","tu hésites"),
("vous débutez","tu débutes"),("vous commencez","tu commences"),("vous progressez","tu progresses"),("vous annulez","tu annules"),("vous inscrivez","tu t'inscris"),
("vous convient","te convient"),("vous conseille","te conseille"),("vous confirme","te confirme"),("vous rembourse","te rembourse"),
("vous placer","te placer"),("vous répondre","te répondre"),("vous répond","te répond"),("vous répondons","te répondons"),("vous sont","te sont"),
("vous attend","t'attend"),("vous accompagne","t'accompagne"),("vous accompagnent","t'accompagnent"),("vous aide","t'aide"),("vous aidons","t'aidons"),
("vous propose","te propose"),("vous proposons","te proposons"),("vous envoy","t'envoy"),("vous donne","te donne"),("vous présent","te présent"),
("vous permet","te permet"),("vous permettent","te permettent"),("vous offre","t'offre"),("vous offrons","t'offrons"),("vous intéress","t'intéress"),
("chez vous","chez toi"),("avec vous","avec toi"),("pour vous","pour toi"),("comme vous","comme toi"),("sans vous","sans toi"),("à vous","à toi"),("de vous","de toi"),("par vous","par toi"),
("Chez vous","Chez toi"),("Pour vous","Pour toi"),("Avec vous","Avec toi"),
("Vous ","Tu "),("vous ","tu "),
]
def conv(s):
    for i,k in enumerate(KEEP): s=s.replace(k,"\x02%d\x02"%i)
    VOUS=[x for x in PH if x[0].lower().startswith(('vous','chez vous','avec vous','pour vous','comme vous','sans vous','à vous','de vous','par vous'))]
    IMP=[x for x in PH if x not in VOUS]
    for a,b in VOUS+IMP:
        if a[0].isalpha() and a.isalpha(): s=re.sub(r'(?<![\wÀ-ÿ-])'+re.escape(a)+r'(?![\wÀ-ÿ])',b,s)
        else: s=s.replace(a,b)
    s=re.sub(r"\b(votre|vos|Votre|Vos)\s+([A-Za-zÀ-ÿ'’]+)",pos,s)
    for i,k in enumerate(KEEP): s=s.replace("\x02%d\x02"%i,k)
    return s
if __name__=='__main__':
    for p in sys.argv[1:]:
        s=open(p).read(); n=conv(s); open(p,'w').write(n)
