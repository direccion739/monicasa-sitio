import re,sys
IRR={'avez':'as','savez':'sais','êtes':'es','pouvez':'peux','voulez':'veux','devez':'dois','faites':'fais','dites':'dis','allez':'vas','connaissez':'connais','comprenez':'comprends','apprenez':'apprends','entendez':'entends','prenez':'prends','attendez':'attends','répondez':'réponds','sentez':'sens','venez':'viens','revenez':'reviens','voyez':'vois','suivez':'suis','vivez':'vis','lisez':'lis','écrivez':'écris','choisissez':'choisis','inscrivez':'inscris','finissez':'finis','réussissez':'réussis','partez':'pars','sortez':'sors','dormez':'dors','mettez':'mets','perdez':'perds','tenez':'tiens','obtenez':'obtiens','recevez':'reçois','décidez':'décides','envoyez':'envoie','payez':'paies','essayez':'essaies','appelez':'appelles','épelez':'épelles','rejoignez':'rejoins','remplissez':'remplis','établissez':'établis','vérifiez':'vérifies','utilisez':'utilises','rencontrez':'rencontres','confirmez':'confirmes','oubliez':'oublies','créez':'crées','gagnez':'gagnes','signez':'signes','donnez':'donnes','inquiétez':'inquiètes','consacrez':'consacres'}
def conj(v,imp=False):
    v=v.lower()
    if v.endswith('rez') and v not in IRR: return v[:-2]+'as'
    if v in IRR:
        r=IRR[v]
    elif v.endswith('ez'): r=v[:-2]+'es'
    else: r=v
    if imp and r.endswith('es') and v not in ('avez','savez','êtes','faites','dites','pouvez','voulez','devez','allez'): r=r[:-1]  # impératif -er: parle
    return r
def fix(s):
    s=s.replace('rendez-tu','rendez-vous').replace('Rendez-tu','Rendez-vous').replace('rendez-vous','\x03rv').replace('Rendez-vous','\x03Rv')
    s=re.sub(r'\b([Ii])nscrivez-tu\b',lambda m:m.group(1)+'nscris-toi',s).replace('Êtes-vous','Es-tu').replace('êtes-vous','es-tu')
    s=re.sub(r"\bne tu inquiétez pas",r"ne t'inquiète pas",s)
    s=re.sub(r"\bqui tu plaît",r"qui te plaît",s); s=s.replace("Nous tu confirmons","Nous te confirmons").replace("c'est tu qui donnez","c'est toi qui donnes")
    s=re.sub(r"\btu n'avez\b","tu n'as",s); s=re.sub(r"\bTu n'avez\b","Tu n'as",s)
    s=re.sub(r"\b(Tu|tu) ne (\w+ez)\b",lambda m:m.group(1)+' ne '+conj(m.group(2)),s)
    s=re.sub(r"\b(Tu|tu) (\w+ez)\b",lambda m:m.group(1)+' '+conj(m.group(2)),s)
    s=re.sub(r"\b(Tu|tu) (\w+)(ez)\b(?!-)",lambda m:m.group(0),s)
    # inversions -ez-vous / -ez-tu → -s-tu
    def inv(m):
        v=m.group(1); r=conj(v)
        if r.endswith('e') and v.lower() not in IRR: pass
        return r+'-tu'
    s=re.sub(r"\b(\w+ez|êtes|faites|dites)-(?:vous|tu)\b(?<!Offrez-vous)",lambda m: inv(m) if m.group(0) not in ('Offrez-vous','Proposez-vous','Pouvez-vous','Avez-vous') else m.group(0),s)
    # impératif + -moi / -nous / -le : Écrivez-moi
    s=re.sub(r"\b(Écrivez|Envoyez|Revenez|Confirmez|Utilisez|Rencontrez|Consultez|Contactez|Appelez|Rejoignez|Regardez|Lisez|Venez|Parlez|Choisissez|Pratiquez)(-moi|-nous|-le|-la|-en)\b",lambda m: ({'Écrivez':'Écris','Envoyez':'Envoie','Revenez':'Reviens','Confirmez':'Confirme','Utilisez':'Utilise','Rencontrez':'Rencontre','Consultez':'Consulte','Contactez':'Contacte','Appelez':'Appelle','Rejoignez':'Rejoins','Regardez':'Regarde','Lisez':'Lis','Venez':'Viens','Parlez':'Parle','Choisissez':'Choisis','Pratiquez':'Pratique'}[m.group(1)])+m.group(2),s)
    s=re.sub(r"\b(confirmez|utilisez|rencontrez|revenez|réservez)(-le)?\b",lambda m:{'confirmez':'confirme','utilisez':'utilise','rencontrez':'rencontre','revenez':'reviens','réservez':'réserve'}[m.group(1)]+(m.group(2) or ''),s)
    s=s.replace('Revenez','Reviens').replace('Utilisez','Utilise').replace('Rencontrez','Rencontre')
    s=s.replace('on tu indique','on t\'indique').replace('on tu ','on te ')
    s=re.sub(r'\bte ([aeiouyéèêàhâîôû])',lambda m:"t'"+m.group(1),s)
    s=s.replace('estimez ton','estime ton').replace('te répond, tu encourage','te répond, t\'encourage').replace('tu encourage','t\'encourage')
    s=re.sub(r"(?<!-)\b(tu) ([a-zéèêàâîôû]+(?:er|ir|re))\b",lambda m:('t\'' if m.group(2)[0] in 'aeiouyéèêhâîô' else 'te ')+m.group(2),s)
    s=s.replace('tu fait parler','te fait parler').replace('tu servira','te servira').replace("tu l'explique","te l'explique")
    s=re.sub(r"-t'(?=[aeiouyéèh])",'-tu ',s); s=s.replace('vas-te ','vas-tu ')
    s=s.replace('Tes cours sont-ils','Vos cours sont-ils')
    s=s.replace('\x03rv','rendez-vous').replace('\x03Rv','Rendez-vous')
    return s
if __name__=='__main__':
    for p in sys.argv[1:]:
        s=open(p).read(); open(p,'w').write(fix(s))
