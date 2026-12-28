(function(){
  var root=document.getElementById('lt'); if(!root) return;
  var UIL=(document.documentElement.lang||'fr').slice(0,2);
  var LINKS={}; try{LINKS=JSON.parse(root.getAttribute('data-links')||'{}');}catch(e){}
  var ENROLL=root.getAttribute('data-enroll')||'';
  var WA='14388126767';

  /* ---------- Banque de questions (3 par niveau, A1 à C1) ---------- */
  var Q={
    es:[
      {l:'A1',q:'Hola, ¿cómo ___ llamas?',o:['te','me','se','le'],a:0},
      {l:'A1',q:'Nosotros ___ de México.',o:['somos','estamos','son','es'],a:0},
      {l:'A1',q:'¿Dónde ___ el baño, por favor?',o:['está','es','hay','son'],a:0},
      {l:'A1',q:'Mi hermana ___ veinte años.',o:['tiene','es','está','hay'],a:0},
      {l:'A1',q:'Me ___ mucho el chocolate.',o:['gusta','gusto','gustan','gustas'],a:0},
      {l:'A2',q:'Ayer ___ al cine con mis amigos.',o:['fui','voy','iré','iba a'],a:0},
      {l:'A2',q:'Cuando era niño, ___ fútbol todos los días.',o:['jugaba','jugué','juego','jugaré'],a:0},
      {l:'A2',q:'Este regalo es ___ ti.',o:['para','por','a','de'],a:0},
      {l:'A2',q:'Ayer mis padres ___ una casa nueva.',o:['compraron','compran','comprarán','compraban'],a:0},
      {l:'A2',q:'¿Te gusta este libro? — Sí, ___ voy a comprar.',o:['lo','la','le','los'],a:0},
      {l:'B1',q:'Espero que tú ___ a la fiesta el sábado.',o:['vengas','vienes','vendrás','venir'],a:0},
      {l:'B1',q:'Si tengo tiempo, te ___ mañana.',o:['llamaré','llamaría','llamara','llamé'],a:0},
      {l:'B1',q:'Cuando llegaste, la película ya ___.',o:['había empezado','ha empezado','empieza','empiece'],a:0},
      {l:'B1',q:'Cuando ___ a Montreal, llámame.',o:['llegues','llegas','llegarás','llegabas'],a:0},
      {l:'B1',q:'Te lo digo para que lo ___.',o:['sepas','sabes','sabrás','saber'],a:0},
      {l:'B2',q:'Si ___ más dinero, viajaría por todo el mundo.',o:['tuviera','tengo','tendría','tenga'],a:0},
      {l:'B2',q:'Busco un departamento que ___ cerca del metro.',o:['esté','está','estaría','estuvo'],a:0},
      {l:'B2',q:'No creo que ellos ___ la verdad ayer.',o:['dijeran','dijeron','dicen','dirán'],a:0},
      {l:'B2',q:'Me habría gustado que ___ a mi fiesta.',o:['vinieras','vengas','vienes','vendrías'],a:0},
      {l:'B2',q:'Ojalá ___ más tiempo libre en este momento.',o:['tuviera','tengo','tendré','tenía'],a:0},
      {l:'C1',q:'Si me lo ___ antes, habría venido.',o:['hubieras dicho','dijeras','habrías dicho','has dicho'],a:0},
      {l:'C1',q:'De ___ sabido, no habría venido.',o:['haberlo','saberlo','lo haber','habiéndolo'],a:0},
      {l:'C1',q:'No es que no ___ ir, es que no puedo.',o:['quiera','quiero','querré','quería'],a:0},
      {l:'C1',q:'El libro, ___ autor es mexicano, ganó un premio.',o:['cuyo','cuya','que su','del cual'],a:0},
      {l:'C1',q:'«Me estás tomando el pelo» significa…',o:['Te estás burlando de mí','Me estás peinando','Me estás ayudando','Me estás ignorando'],a:0}
    ],
    en:[
      {l:'A1',q:'She ___ a teacher.',o:['is','are','am','be'],a:0},
      {l:'A1',q:'I ___ coffee every morning.',o:['drink','drinks','drinking','am drink'],a:0},
      {l:'A1',q:'There ___ two cats in the garden.',o:['are','is','be','has'],a:0},
      {l:'A1',q:'They ___ from Mexico.',o:['are','is','am','be'],a:0},
      {l:'A1',q:'___ you like pizza?',o:['Do','Does','Are','Is'],a:0},
      {l:'A2',q:'Last weekend we ___ to the mountains.',o:['went','go','have gone','were go'],a:0},
      {l:'A2',q:'This book is ___ than that one.',o:['more interesting','interestinger','most interesting','more interestinger'],a:0},
      {l:'A2',q:"I’m going ___ my friends tonight.",o:['to meet','meet','meeting','met'],a:0},
      {l:'A2',q:'She ___ TV when I called her.',o:['was watching','watches','is watching','has watched'],a:0},
      {l:'A2',q:'How ___ money do you need?',o:['much','many','lot','more'],a:0},
      {l:'B1',q:'I ___ in Montreal since 2020.',o:['have lived','live','am living','lived'],a:0},
      {l:'B1',q:'If it rains tomorrow, we ___ at home.',o:['will stay','would stay','stayed','had stayed'],a:0},
      {l:'B1',q:'The report ___ by the manager yesterday.',o:['was written','wrote','has written','is written'],a:0},
      {l:'B1',q:"I’m not used to ___ up so early.",o:['getting','get','got','gets'],a:0},
      {l:'B1',q:"You ___ smoke here. It’s forbidden.",o:["mustn't","don’t have to","needn't","shouldn't have"],a:0},
      {l:'B2',q:'If I ___ you, I would accept the offer.',o:['were','am','will be','have been'],a:0},
      {l:'B2',q:'She suggested ___ earlier to avoid traffic.',o:['leaving','to leave','leave','left'],a:0},
      {l:'B2',q:'By the time we arrived, the film ___.',o:['had already started','has already started','already starts','was already start'],a:0},
      {l:'B2',q:'I wish I ___ more time yesterday.',o:['had had','had','have','would have'],a:0},
      {l:'B2',q:'The man ___ car was stolen called the police.',o:['whose','who','which',"that's"],a:0},
      {l:'C1',q:'Hardly ___ when the phone rang.',o:['had I sat down','I had sat down','did I sat down','I sat down'],a:0},
      {l:'C1',q:"It’s high time we ___ a decision.",o:['made','make','will make','are making'],a:0},
      {l:'C1',q:'Not only ___ late, but he also forgot the tickets.',o:['was he','he was','he is','did he'],a:0},
      {l:'C1',q:'Little ___ that the house was being watched.',o:['did they know','they knew','knew they','they did know'],a:0},
      {l:'C1',q:'The meeting was called ___ because of the storm.',o:['off','out','up','over'],a:0}
    ],
    fr:[
      {l:'A1',q:'Je ___ étudiant.',o:['suis','es','est','ai'],a:0},
      {l:'A1',q:'Nous ___ à Montréal.',o:['habitons','habitez','habite','habitent'],a:0},
      {l:'A1',q:'Il y a ___ pommes sur la table.',o:['des','du','de la','un'],a:0},
      {l:'A1',q:'Elle ___ deux enfants.',o:['a','as','est','ont'],a:0},
      {l:'A1',q:'Tu aimes ___ café\u00a0?',o:['le','la','les','un'],a:0},
      {l:'A2',q:'Hier, je ___ au cinéma.',o:['suis allé','ai allé','vais','irai'],a:0},
      {l:'A2',q:'Quand j’étais petit, je ___ au parc tous les jours.',o:['jouais','ai joué','joue','jouerai'],a:0},
      {l:'A2',q:'Tu connais Marie\u00a0? — Oui, je ___ connais.',o:['la','le','lui','les'],a:0},
      {l:'A2',q:'Demain, nous ___ au restaurant.',o:['irons','sommes allés','allions','irions'],a:0},
      {l:'A2',q:'Je ___ lève à 7 heures tous les matins.',o:['me','te','se','le'],a:0},
      {l:'B1',q:'Il faut que tu ___ tes devoirs.',o:['fasses','fais','feras','faire'],a:0},
      {l:'B1',q:'Si j’ai le temps, je ___ demain.',o:['viendrai','viendrais','venais','vienne'],a:0},
      {l:'B1',q:'C’est le livre ___ je t’ai parlé.',o:['dont','que','qui','où'],a:0},
      {l:'B1',q:'Le film ___ nous avons vu hier était génial.',o:['que','qui','dont','où'],a:0},
      {l:'B1',q:'Il m’a dit qu’il ___ le lendemain.',o:['viendrait','vient','est venu','venir'],a:0},
      {l:'B2',q:'Si j’avais su, je ___ plus tôt.',o:['serais venu','viendrais','suis venu','venais'],a:0},
      {l:'B2',q:'Bien qu’il ___ tard, ils continuent de travailler.',o:['soit','est','sera','était'],a:0},
      {l:'B2',q:'Je doute qu’il ___ raison.',o:['ait','a','aura','avait'],a:0},
      {l:'B2',q:'Il faudrait que vous ___ plus tôt.',o:['partiez','partez','partirez','partiriez'],a:0},
      {l:'B2',q:'Pourvu qu’il ___ beau demain\u00a0!',o:['fasse','fait','fera','faisait'],a:0},
      {l:'C1',q:'___ fatigué qu’il soit, il ira travailler.',o:['Si','Tant','Très','Plus'],a:0},
      {l:'C1',q:'Il a fait ___ de ne pas me voir.',o:['semblant','l’air','sembler','paraître'],a:0},
      {l:'C1',q:'Quoi qu’il ___, je te soutiendrai.',o:['arrive','arrivera','arrivait','arrivé'],a:0},
      {l:'C1',q:'Il n’est pas sans ___ que la réunion est annulée.',o:['savoir','ignorer','connaître','penser'],a:0},
      {l:'C1',q:'Au Québec, «\u00a0il pleut à boire debout\u00a0» signifie…',o:['Il pleut très fort','Il pleut un peu','Il va bientôt pleuvoir','Il fait beau'],a:0}
    ]
  };
  var LEVELS=['A1','A2','B1','B2','C1'];

  /* ---------- Niveles propios de Monicasa (solo español) ----------
     Punto de partida conseguido a partir de los niveles aprobados (x = 0 a 5) y del
     puntaje en el nivel siguiente (q >= 2 de 5). ESTA TABLA ES UNA PROPUESTA: Mónica la ajusta. */
  var MS=['Intro','D1','D2','D3','I1','I2','I3','AV1','AV2','AV3'];
  var MS_MAP=[['Intro','D1'],['D2','D3'],['I1','I2'],['I2','I3'],['AV1','AV2'],['AV3','AV3']];
  var MS_TXT={
    fr:{Intro:'Intro',D:'Débutant',I:'Intermédiaire',AV:'Avancé',
        desc:{Intro:"Tu pars de zéro\u00a0: premiers mots, salutations et phrases simples pour te présenter.",D:'Tu construis les bases\u00a0: comprendre et utiliser les expressions du quotidien. Un cours de conversation (CV1 puis CV2) complète ce niveau.',I:'Tu te débrouilles dans la plupart des situations, tu racontes et tu donnes ton avis. Un cours de conversation (CV3) complète ce niveau.',AV:'Tu discutes avec aisance\u00a0; il reste à travailler les nuances, le registre et la précision. Un cours de conversation (CV4) complète ce niveau.'}},
    en:{Intro:'Intro',D:'Beginner',I:'Intermediate',AV:'Advanced',
        desc:{Intro:'You are starting from scratch: first words, greetings and simple sentences to introduce yourself.',D:'You are building the basics: understanding and using everyday expressions. Conversation classes (CV1 then CV2) complement this level.',I:'You handle most situations, tell stories and give your opinion. A conversation class (CV3) complements this level.',AV:'You discuss with ease; nuance, register and precision are what is left to work on. A conversation class (CV4) complements this level.'}},
    es:{Intro:'Intro',D:'Debutante',I:'Intermedio',AV:'Avanzado',
        desc:{Intro:'Empiezas desde cero: primeras palabras, saludos y frases sencillas para presentarte.',D:'Estás construyendo las bases: entender y usar expresiones de la vida diaria. Las clases de conversación (CV1 y luego CV2) complementan este nivel.',I:'Te defiendes en la mayoría de las situaciones, cuentas experiencias y das tu opinión. Una clase de conversación (CV3) complementa este nivel.',AV:'Conversas con soltura; falta trabajar los matices, el registro y la precisión. Una clase de conversación (CV4) complementa este nivel.'}}
  };
  function monicasaStage(list,answers,passed){
    var x=passed+1, q=0;
    if(x<LEVELS.length){var ok=0;list.forEach(function(it,idx){if(it.l===LEVELS[x]&&answers[idx])ok++;});q=ok>=2?1:0;}
    var code=MS_MAP[x][q], band=code.replace(/[0-9]/g,''), num=code.slice(-1);
    var tx=MS_TXT[UIL];
    return {code:code,band:band,label:(code==='Intro'?tx.Intro:tx[band]+' '+num+' ('+code+')'),desc:tx.desc[band]};
  }

  /* ---------- Banque adaptative (espagnol) : 5 questions par étape, 10 étapes Monicasa ---------- */
  var ESQ=[{s:0,q:"Para hablar con una persona que no conoces, preguntamos: «¿Cómo ___ usted?»",o:["te llamas", "se llama", "me llamo", "se llamas"],a:1},
    {s:0,q:"Laura y Carlos ___ mexicanos.",o:["son", "somos", "es", "eres"],a:0},
    {s:0,q:"En la mesa ___ una taza roja y dos libros.",o:["hay", "es", "tiene", "está"],a:0},
    {s:0,q:"Julie ___ en un hospital y vive en Laval.",o:["trabaja", "trabajo", "trabajas", "trabajan"],a:0},
    {s:0,q:"—¿Cuánto ___ las naranjas? —Veinte pesos el kilo.",o:["cuesta", "cuestan", "cuestas", "cuestamos"],a:1},
    {s:1,q:"Samuel y Amira ___ té y pan en el desayuno.",o:["beben", "bebe", "bebemos", "bebo"],a:0},
    {s:1,q:"—No tengo hermanos. —Yo ___.",o:["tampoco", "también", "tampoco no", "nunca"],a:0},
    {s:1,q:"3:45 se dice: «Son las cuatro ___ cuarto.»",o:["menos", "y", "en", "para"],a:0},
    {s:1,q:"En la plaza ___ una fuente grande y la farmacia ___ al lado del banco.",o:["hay / está", "está / hay", "hay / hay", "está / está"],a:0},
    {s:1,q:"Buenas noches. ___ una mesa para dos, por favor.",o:["Quisiera", "Quiere", "Quieres", "Quieren"],a:0},
    {s:2,q:"Mi hermano ___ muy simpático y ahora ___ en el trabajo.",o:["es / está", "está / es", "es / es", "está / está"],a:0},
    {s:2,q:"A mí me ___ las películas de terror.",o:["gustan", "gusta", "gusto", "gustamos"],a:0},
    {s:2,q:"Ellos ___ ocho horas todas las noches.",o:["duermen", "dormen", "duerme", "dormimos"],a:0},
    {s:2,q:"Mis papás ___ a la playa en coche.",o:["van", "va", "vamos", "voy"],a:0},
    {s:2,q:"Todos los días yo ___ a las siete.",o:["me levanto", "levantas", "se levanta", "nos levantamos"],a:0},
    {s:3,q:"Este fin de semana ___ visitar a mis abuelos.",o:["voy a", "fui a", "estoy", "soy"],a:0},
    {s:3,q:"Ahora no puedo hablar: ___ cocinando.",o:["estoy", "soy", "tengo", "voy"],a:0},
    {s:3,q:"Mi casa es ___ grande ___ la tuya.",o:["tan / como", "más / como", "tan / que", "tanto / como"],a:0},
    {s:3,q:"Ayer por la noche yo ___ la cena y después lavé los platos.",o:["preparo", "preparé", "preparar", "preparando"],a:1},
    {s:3,q:"El sábado pasado nosotros ___ al cine.",o:["fuimos", "vamos", "iremos", "vimos"],a:0},
    {s:4,q:"Cuando llegué a la estación, el tren ya ___.",o:["salió", "salía", "había salido", "ha salido"],a:2},
    {s:4,q:"Mientras ___ la tele, sonó el teléfono.",o:["veía", "vi", "veo", "ver"],a:0},
    {s:4,q:"Estudio español ___ trabajar en México el año próximo.",o:["por", "para", "de", "a"],a:1},
    {s:4,q:"Si tengo tiempo, ___ a visitarte.",o:["iré", "iría", "fuera", "haya ido"],a:0},
    {s:4,q:"Llevo tres años ___ español.",o:["estudiando", "estudié", "estudiaré", "estudio"],a:0},
    {s:5,q:"Quiero que tú ___ conmigo a la fiesta.",o:["vienes", "vengas", "vendrás", "venir"],a:1},
    {s:5,q:"—¿Le diste las llaves a Ana? —Sí, ___ di esta mañana.",o:["se las", "se los", "les las", "las le"],a:0},
    {s:5,q:"Si tuviera más tiempo, ___ un curso de pintura.",o:["haré", "hago", "haría", "hacía"],a:2},
    {s:5,q:"No creo que ___ a tiempo.",o:["llega", "llegue", "llegará", "llegó"],a:1},
    {s:5,q:"La casa ___ vivo es muy antigua.",o:["que", "donde", "quien", "cuyo"],a:1},
    {s:6,q:"Cuando ___ a Montreal, te llamaré.",o:["llego", "llegue", "llegaba", "llegué"],a:1},
    {s:6,q:"Si yo ___ rico, viajaría por todo el mundo.",o:["soy", "fuera", "seré", "sería"],a:1},
    {s:6,q:"En esta tienda ___ ropa de segunda mano.",o:["se vende", "se venden", "venden se", "vende"],a:0},
    {s:6,q:"Ana dijo: «Estoy cansada». → Ana dijo que ___ cansada.",o:["estoy", "estaba", "estuvo", "esté"],a:1},
    {s:6,q:"Me alegro de que ___ aprobado el examen.",o:["has", "hayas", "habrás", "hubieras"],a:1},
    {s:7,q:"Si hubiera sabido la verdad, no ___ ese contrato.",o:["firmaría", "firmé", "habría firmado", "firmara"],a:2},
    {s:7,q:"Me sorprendió que no ___ nadie en la reunión.",o:["vino", "viniera", "vendrá", "venía"],a:1},
    {s:7,q:"___ lo difícil que parecía, terminó el proyecto a tiempo.",o:["A pesar de", "Aunque", "Porque", "Sin embargo"],a:0},
    {s:7,q:"El libro ___ autor es mexicano ganó un premio.",o:["que", "cuyo", "del cual", "cuya"],a:1},
    {s:7,q:"Habló como si ___ todo.",o:["sabe", "supiera", "sabrá", "sepa"],a:1},
    {s:8,q:"De haberlo sabido, te ___.",o:["avisaré", "aviso", "habría avisado", "avisaba"],a:2},
    {s:8,q:"Tras el escándalo, el ministro ___ su dimisión.",o:["presentó", "hizo", "puso", "tomó"],a:0},
    {s:8,q:"Por mucho que ___, no conseguirás convencerlo.",o:["insistes", "insistas", "insistirás", "insistías"],a:1},
    {s:8,q:"Sea cual ___ tu decisión, la respetaremos.",o:["es", "sea", "sería", "fue"],a:1},
    {s:8,q:"Después de tantos años de esfuerzo, su trabajo por fin ___ sus frutos.",o:["dio", "hizo", "puso", "tuvo"],a:0},
    {s:9,q:"Habría preferido que me ___ antes.",o:["avisas", "avisaras", "avisaste", "avises"],a:1},
    {s:9,q:"Lo haré siempre y cuando ___ por escrito.",o:["está", "esté", "estará", "estuviera"],a:1},
    {s:9,q:"Su discurso fue tan ___ que nadie entendió qué quería decir.",o:["claro", "ambiguo", "conciso", "directo"],a:1},
    {s:9,q:"Tanto si ___ como si no, el resultado será el mismo.",o:["vienes", "vengas", "vendrás", "vinieras"],a:0},
    {s:9,q:"«Estoy listo» significa que ___.",o:["soy inteligente", "estoy preparado", "soy rápido", "estoy contento"],a:1}];
  /* Banques adaptatives français et anglais (mêmes 10 étapes que l’espagnol, 5 questions par étape). Brouillon à réviser par Mónica. */
  var FRQ=[{s:0,q:"Je ___ Marie. Et toi, comment tu t’appelles ?",o:["m’appelle", "t’appelle", "s’appelle", "appelle"],a:0},
    {s:0,q:"Nous ___ canadiens.",o:["sommes", "êtes", "sont", "est"],a:0},
    {s:0,q:"Il y a un livre sur ___ table.",o:["la", "le", "les", "un"],a:0},
    {s:0,q:"Tu ___ du café ?",o:["veux", "veut", "voulez", "voulons"],a:0},
    {s:0,q:"Elle ___ deux frères.",o:["a", "as", "est", "ont"],a:0},
    {s:1,q:"Mes amis ___ au restaurant le samedi.",o:["mangent", "mange", "mangeons", "manges"],a:0},
    {s:1,q:"Je ne parle ___ anglais.",o:["pas", "non", "jamais pas", "aucun"],a:0},
    {s:1,q:"—Tu as des frères ? —Non, je n’ai pas ___ frères.",o:["de", "des", "d’", "du"],a:0},
    {s:1,q:"Elle ___ à Montréal depuis deux ans.",o:["habite", "habites", "habitons", "habitent"],a:0},
    {s:1,q:"J’aime ___ musique classique.",o:["la", "le", "les", "l’"],a:0},
    {s:2,q:"Ce soir, nous ___ au cinéma.",o:["allons", "allez", "vont", "va"],a:0},
    {s:2,q:"Il est huit heures : je ___ réveille.",o:["me", "te", "se", "nous"],a:0},
    {s:2,q:"Voici Julie et ___ frère.",o:["son", "sa", "ses", "leur"],a:0},
    {s:2,q:"Pour aller à la gare, tu tournes ___ droite.",o:["à", "de", "en", "sur"],a:0},
    {s:2,q:"Il y a beaucoup ___ monde dans le métro.",o:["de", "du", "des", "le"],a:0},
    {s:3,q:"Demain, il ___ pleuvoir.",o:["va", "vas", "vont", "allons"],a:0},
    {s:3,q:"Hier, je ___ à la maison toute la journée.",o:["suis resté", "ai resté", "est resté", "reste"],a:0},
    {s:3,q:"Elle a acheté ___ pommes au marché.",o:["des", "de la", "du", "un"],a:0},
    {s:3,q:"Ce film est ___ intéressant que le livre.",o:["plus", "aussi que", "autant", "très"],a:0},
    {s:3,q:"Tu as vu Paul ? —Oui, je ___ ai vu ce matin.",o:["l’", "lui", "le", "y"],a:0},
    {s:4,q:"Quand je suis arrivé à la gare, le train ___ déjà parti.",o:["était", "a", "avait été", "est"],a:0},
    {s:4,q:"Pendant que je ___ la télé, le téléphone a sonné.",o:["regardais", "ai regardé", "regarde", "regarderai"],a:0},
    {s:4,q:"—Tu vas à la boulangerie ? —Oui, j’___ vais maintenant.",o:["y", "en", "le", "la"],a:0},
    {s:4,q:"Si tu ___ du temps, viens nous voir.",o:["as", "avais", "auras", "aurais"],a:0},
    {s:4,q:"La femme ___ habite à côté est médecin.",o:["qui", "que", "dont", "où"],a:0},
    {s:5,q:"Il faut que tu ___ plus tôt demain.",o:["viennes", "viens", "viendras", "venir"],a:0},
    {s:5,q:"—Tu as donné les clés à Paul ? —Oui, je les ___ ai données.",o:["lui", "leur", "y", "en"],a:0},
    {s:5,q:"Le film ___ je t’ai parlé passe ce soir.",o:["dont", "que", "qui", "où"],a:0},
    {s:5,q:"Je voudrais que vous ___ le dossier avant vendredi.",o:["envoyiez", "envoyez", "enverrez", "envoyer"],a:0},
    {s:5,q:"—Tu as encore du pain ? —Non, je n’___ ai plus.",o:["en", "y", "le", "lui"],a:0},
    {s:6,q:"Si j’___ riche, je voyagerais partout.",o:["étais", "suis", "serai", "serais"],a:0},
    {s:6,q:"Bien qu’il ___ malade, il est venu travailler.",o:["soit", "est", "était", "sera"],a:0},
    {s:6,q:"J’ai deux sœurs : ___ habite à Paris, l’autre à Lyon.",o:["l’une", "une", "un", "celle"],a:0},
    {s:6,q:"Je n’ai rien ___ dire.",o:["à", "de", "pour", "que"],a:0},
    {s:6,q:"Après ___ mangé, nous sommes sortis.",o:["avoir", "être", "avons", "avais"],a:0},
    {s:7,q:"Si j’avais su, je ne ___ pas venu.",o:["serais", "suis", "étais", "serai"],a:0},
    {s:7,q:"Je doute qu’il ___ la vérité.",o:["dise", "dit", "dira", "disait"],a:0},
    {s:7,q:"___ la pluie, nous sommes allés à la plage.",o:["Malgré", "Bien que", "Parce que", "Pendant que"],a:0},
    {s:7,q:"Le médecin m’a conseillé de ne plus ___ de café.",o:["boire", "bois", "buvant", "bu"],a:0},
    {s:7,q:"Ce sont les enfants ___ j’ai donné les bonbons.",o:["à qui", "que", "dont", "où"],a:0},
    {s:8,q:"S’il avait fait beau, nous ___ à la plage.",o:["serions allés", "irions", "allions", "sommes allés"],a:0},
    {s:8,q:"Il est possible qu’elle ___ en retard.",o:["soit", "est", "sera", "serait"],a:0},
    {s:8,q:"Tu aurais dû me le dire : j’___ aidé.",o:["aurais", "ai", "avais", "aurai"],a:0},
    {s:8,q:"Le projet, ___ nous avons discuté hier, a été accepté.",o:["dont", "que", "lequel", "où"],a:0},
    {s:8,q:"Il a réussi ___ passer son examen malgré le stress.",o:["à", "de", "pour", "en"],a:0},
    {s:9,q:"Je regrette qu’il ne ___ pas venu hier.",o:["soit", "est", "sera", "a"],a:0},
    {s:9,q:"Quoi que vous ___, nous vous soutiendrons.",o:["décidiez", "décidez", "déciderez", "décideriez"],a:0},
    {s:9,q:"À peine ___-il arrivé qu’il a dû repartir.",o:["était", "avait", "a", "soit"],a:0},
    {s:9,q:"Elle agit comme si rien ne ___ passé.",o:["s’était", "s’est", "se soit", "se serait"],a:0},
    {s:9,q:"Pourvu qu’il ne ___ pas trop tard !",o:["soit", "est", "sera", "serait"],a:0}];
  var ENQ=[{s:0,q:"Hello! My name ___ Anna.",o:["is", "are", "am", "be"],a:0},
    {s:0,q:"We ___ from Canada.",o:["are", "is", "am", "be"],a:0},
    {s:0,q:"There ___ a book on the table.",o:["is", "are", "am", "have"],a:0},
    {s:0,q:"She ___ two brothers.",o:["has", "have", "is", "does"],a:0},
    {s:0,q:"Do you ___ coffee?",o:["want", "wants", "wanting", "to want"],a:0},
    {s:1,q:"My friends ___ pizza on Fridays.",o:["eat", "eats", "eating", "are eat"],a:0},
    {s:1,q:"I ___ speak Japanese.",o:["don’t", "doesn’t", "not", "no"],a:0},
    {s:1,q:"He ___ in a bank.",o:["works", "work", "working", "is work"],a:0},
    {s:1,q:"How ___ apples do you want?",o:["many", "much", "more", "lot"],a:0},
    {s:1,q:"Anna lives ___ Montreal.",o:["in", "at", "on", "to"],a:0},
    {s:2,q:"Right now, I ___ for the bus.",o:["am waiting", "wait", "waits", "waited"],a:0},
    {s:2,q:"Yesterday we ___ a great movie.",o:["saw", "see", "seen", "have saw"],a:0},
    {s:2,q:"This is my sister. ___ name is Laura.",o:["Her", "She", "Hers", "Hers’"],a:0},
    {s:2,q:"There isn’t ___ milk in the fridge.",o:["any", "some", "a", "many"],a:0},
    {s:2,q:"My car is faster ___ yours.",o:["than", "that", "then", "as"],a:0},
    {s:3,q:"Tomorrow I ___ visit my grandparents.",o:["am going to", "go to", "did", "was"],a:0},
    {s:3,q:"When I called, she ___ dinner.",o:["was cooking", "cooks", "has cooked", "cook"],a:0},
    {s:3,q:"I have lived here ___ 2020.",o:["since", "for", "from", "during"],a:0},
    {s:3,q:"You ___ wear a seatbelt in the car; it’s the law.",o:["must", "can", "might", "would"],a:0},
    {s:3,q:"She is the tallest girl ___ the class.",o:["in", "of", "on", "at"],a:0},
    {s:4,q:"I ___ a lot of coffee since I started this job.",o:["have drunk", "drank", "drink", "was drinking"],a:0},
    {s:4,q:"If it rains tomorrow, we ___ at home.",o:["will stay", "would stay", "stayed", "have stayed"],a:0},
    {s:4,q:"The man ___ lives next door is a doctor.",o:["who", "which", "whose", "whom"],a:0},
    {s:4,q:"I ___ to the gym for three years before I stopped.",o:["had been going", "have been going", "was go", "go"],a:0},
    {s:4,q:"He is used to ___ up early.",o:["getting", "get", "got", "gets"],a:0},
    {s:5,q:"I wish I ___ more time to study.",o:["had", "have", "would have", "having"],a:0},
    {s:5,q:"She suggested ___ to the park.",o:["going", "to go", "go", "went"],a:0},
    {s:5,q:"By the time we arrived, the movie ___.",o:["had started", "started", "has started", "was starting"],a:0},
    {s:5,q:"The report ___ by the manager yesterday.",o:["was written", "wrote", "has wrote", "is writing"],a:0},
    {s:5,q:"I look forward to ___ you next week.",o:["seeing", "see", "saw", "seen"],a:0},
    {s:6,q:"If I ___ rich, I would travel everywhere.",o:["were", "am", "will be", "would be"],a:0},
    {s:6,q:"He denied ___ the window.",o:["breaking", "to break", "break", "broke"],a:0},
    {s:6,q:"I’d rather you ___ smoke here.",o:["didn’t", "don’t", "won’t", "not"],a:0},
    {s:6,q:"We’ve run ___ of milk; I’ll go buy some.",o:["out", "off", "away", "over"],a:0},
    {s:6,q:"Despite ___ tired, she kept working.",o:["being", "she was", "to be", "of being"],a:0},
    {s:7,q:"If I had known, I ___ you.",o:["would have told", "would tell", "told", "had told"],a:0},
    {s:7,q:"Hardly ___ the house when it started to rain.",o:["had we left", "we had left", "we left", "did we left"],a:0},
    {s:7,q:"The project, ___ was finished last week, was a success.",o:["which", "who", "whose", "what"],a:0},
    {s:7,q:"She ___ have forgotten; she never misses a meeting.",o:["can’t", "mustn’t", "needn’t", "shouldn’t"],a:0},
    {s:7,q:"He insisted ___ paying for dinner.",o:["on", "in", "to", "at"],a:0},
    {s:8,q:"Had I known about the traffic, I ___ earlier.",o:["would have left", "would leave", "had left", "left"],a:0},
    {s:8,q:"It’s high time you ___ a decision.",o:["made", "make", "will make", "would make"],a:0},
    {s:8,q:"She is said ___ the best lawyer in town.",o:["to be", "being", "that is", "to being"],a:0},
    {s:8,q:"No sooner ___ home than the phone rang.",o:["had he arrived", "he had arrived", "did he arrive", "he arrived"],a:0},
    {s:8,q:"The company went ___ last year after years of losses.",o:["bankrupt", "bankruptcy", "bankrupted", "broke down"],a:0},
    {s:9,q:"Were it not for your help, we ___ failed.",o:["would have", "would", "will have", "had"],a:0},
    {s:9,q:"She ___ have known better than to trust him.",o:["should", "must", "can", "need"],a:0},
    {s:9,q:"Seldom ___ such a beautiful sunset.",o:["have I seen", "I have seen", "did I saw", "I saw"],a:0},
    {s:9,q:"He was ___ to admit that he had made a mistake.",o:["reluctant", "reluctantly", "reluctance", "reluct"],a:0},
    {s:9,q:"I’d just as soon ___ at home as go out tonight.",o:["stay", "to stay", "staying", "stayed"],a:0}];
  var AQ={es:ESQ,fr:FRQ,en:ENQ};

  /* ---------- Textes de l'interface ---------- */
  var T={
    fr:{names:{es:'espagnol',en:'anglais',fr:'français'},start:'Commencer',idk:'Je ne sais pas',startQ:'Comment décrirais-tu ton espagnol\u00a0?',s0:'Je pars de zéro ou presque',s1:'Je me débrouille un peu',s2:'Je parle déjà assez bien',q:'Question',of:'sur',
        res:'Ton niveau estimé en ',beg:'Débutant (A1)',plus:'C1 ou plus',
        desc:{A0:'Tu peux commencer de zéro\u00a0: nos groupes débutants sont faits pour toi.',A1:'Tu comprends et utilises des expressions simples du quotidien.',A2:'Tu te débrouilles dans les situations courantes\u00a0: présentations, achats, sorties.',B1:'Tu peux raconter, donner ton avis et te débrouiller en voyage.',B2:'Tu discutes avec aisance et comprends l’essentiel de sujets complexes.',C1:'Tu t’exprimes avec nuance\u00a0; il reste à peaufiner le registre et la précision.'},
        score:'Bonnes réponses\u00a0: ',enroll:"M’inscrire à ce niveau",wa:'Recevoir mes conseils sur WhatsApp',course:'Voir les cours',again:'Refaire le test',
        note:'Résultat indicatif basé sur la grammaire et le vocabulaire écrits. Nous le confirmons avec toi lors d’une courte conversation.',full:'Tu veux une évaluation plus exacte, qui inclut la compréhension écrite et l’expression orale\u00a0? Contacte-nous.',fullBtn:'Demander une évaluation complète',fullMsg:function(n){return 'Bonjour Monicasa\u00a0! J’aimerais une évaluation complète de mon niveau en '+n+' (compréhension écrite et l’expression orale).';},
        waMsg:function(n,lv,s,tot){return 'Bonjour Monicasa\u00a0! J’ai fait le test de niveau en '+n+' : '+lv+' ('+s+'/'+tot+'). J’aimerais savoir quel cours me convient.';}},
    en:{names:{es:'Spanish',en:'English',fr:'French'},start:'Start',idk:'I don’t know',startQ:'How would you describe your Spanish?',s0:'Starting from zero or almost',s1:'I get by a little',s2:'I already speak fairly well',q:'Question',of:'of',
        res:'Your estimated level in ',beg:'Beginner (A1)',plus:'C1 or above',
        desc:{A0:'You can start from zero: our beginner groups are made for you.',A1:'You understand and use simple everyday expressions.',A2:'You can handle common situations: introductions, shopping, going out.',B1:'You can tell stories, give your opinion and get by when travelling.',B2:'You discuss with ease and understand the gist of complex topics.',C1:'You express yourself with nuance; register and precision are what’s left to polish.'},
        score:'Correct answers: ',enroll:'Sign up at this level',wa:'Get advice on WhatsApp',course:'See the classes',again:'Take the test again',
        note:'Indicative result based on written grammar and vocabulary. We confirm it with you in a short conversation.',full:'Want a more precise assessment that includes reading comprehension and speaking? Contact us.',fullBtn:'Request a full assessment',fullMsg:function(n){return 'Hello Monicasa! I would like a full assessment of my level in '+n+' (reading comprehension and speaking).';},
        waMsg:function(n,lv,s,tot){return 'Hello Monicasa! I took the '+n+' level test: '+lv+' ('+s+'/'+tot+'). I’d like to know which class suits me.';}},
    es:{names:{es:'español',en:'inglés',fr:'francés'},start:'Empezar',idk:'No lo sé',startQ:'¿Cómo describirías tu español?',s0:'Empiezo de cero o casi',s1:'Me defiendo un poco',s2:'Ya hablo bastante bien',q:'Pregunta',of:'de',
        res:'Tu nivel estimado de ',beg:'Principiante (A1)',plus:'C1 o más',
        desc:{A0:'Puedes empezar desde cero: nuestros grupos de principiantes son para ti.',A1:'Entiendes y usas expresiones sencillas de la vida diaria.',A2:'Te defiendes en situaciones comunes: presentarte, hacer compras, salir.',B1:'Puedes contar experiencias, dar tu opinión y defenderte de viaje.',B2:'Conversas con soltura y entiendes lo esencial de temas complejos.',C1:'Te expresas con matices; queda pulir el registro y la precisión.'},
        score:'Respuestas correctas: ',enroll:'Inscribirme a este nivel',wa:'Recibir consejos por WhatsApp',course:'Ver los cursos',again:'Repetir la prueba',
        note:'Resultado orientativo basado en gramática y vocabulario escritos. Lo confirmamos contigo en una breve conversación.',full:'¿Quieres una evaluación más exacta, que incluya comprensión de lectura y expresión oral? Contáctanos.',fullBtn:'Pedir una evaluación completa',fullMsg:function(n){return '¡Hola, Monicasa! Me gustaría una evaluación completa de mi nivel de '+n+' (comprensión de lectura y expresión oral).';},
        waMsg:function(n,lv,s,tot){return '¡Hola, Monicasa! Hice la prueba de nivel de '+n+': '+lv+' ('+s+'/'+tot+'). Me gustaría saber qué curso me conviene.';}}
  }[UIL]||null;
  if(!T) return;

  function track(n,p){try{if(typeof window.gtag==='function'&&localStorage.getItem('monicasa-consent')&&JSON.parse(localStorage.getItem('monicasa-consent')).v==='granted')window.gtag('event',n,p||{});}catch(e){}}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

  var stage=root.querySelector('.lt-stage'), picker=root.querySelector('.lt-pick');
  var lang=null, i=0, answers=[];

  root.querySelectorAll('[data-test]').forEach(function(b){
    b.addEventListener('click',function(){lang=b.getAttribute('data-test');i=0;answers=[];picker.hidden=true;track('level_test_start',{test_language:lang});startEs();});
  });

  (function(){var h=(location.hash||'').replace('#','');if(/^(es|en|fr)$/.test(h)){var b=root.querySelector('[data-test="'+h+'"]');if(b)b.click();}})();


  /* ---------- Test adaptatif (espagnol) ---------- */
  var ES={s:0,passed:-1,failedAt:99,blk:0,right:0,wrong:0,n:0,ok:0,ask:0};
  function startEs(){
    stage.innerHTML='';stage.hidden=false;
    stage.appendChild(el('p','lt-q',T.startQ.replace(T.names.es,T.names[lang])));
    var opts=el('div','lt-opts');
    [[T.s0,0],[T.s1,2],[T.s2,5]].forEach(function(o){
      var b=el('button','lt-opt',o[0]);b.type='button';
      b.addEventListener('click',function(){ES={s:o[1],passed:-1,failedAt:99,blk:0,right:0,wrong:0,n:0,ok:0,ask:0};renderEs();});
      opts.appendChild(b);
    });
    stage.appendChild(opts);
  }
  function blockItems(s){return AQ[lang].filter(function(x){return x.s===s;});}
  function renderEs(){
    var item=blockItems(ES.s)[ES.blk];
    stage.innerHTML='';stage.hidden=false;
    var top=el('div','lt-top');
    top.appendChild(el('span','lt-count',T.q+' '+(ES.ask+1)));
    stage.appendChild(top);
    var q=el('p','lt-q',item.q);q.setAttribute('lang',lang);stage.appendChild(q);
    var opts=el('div','lt-opts');
    shuffle(item.o.map(function(t,k){return {t:t,k:k};})).forEach(function(o){
      var b=el('button','lt-opt',o.t);b.type='button';b.setAttribute('lang',lang);
      b.addEventListener('click',function(){answerEs(o.k===item.a);});
      opts.appendChild(b);
    });
    var idk=el('button','lt-opt lt-idk',T.idk);idk.type='button';idk.addEventListener('click',function(){answerEs(false);});
    opts.appendChild(idk);
    stage.appendChild(opts);
    var first=opts.querySelector('button');if(ES.ask>0&&first)first.focus({preventScroll:true});
  }
  function answerEs(ok){
    ES.ask++;ES.blk++;if(ok){ES.right++;ES.ok++;}else ES.wrong++;
    if(ES.right>=3){ // etapa aprobada
      ES.passed=Math.max(ES.passed,ES.s);
      if(ES.s>=9||ES.failedAt===ES.s+1)return resultEs();
      ES.s++;
    }else if(ES.wrong>=3){ // etapa no aprobada
      ES.failedAt=Math.min(ES.failedAt,ES.s);
      if(ES.s<=0||ES.passed===ES.s-1)return resultEs();
      ES.s--;
    }else{renderEs();return;}
    ES.blk=0;ES.right=0;ES.wrong=0;renderEs();
  }
  function resultEs(){
    var code=MS[Math.min(ES.passed+1,9)], tx=MS_TXT[UIL];
    var band=code.replace(/[0-9]/g,''), num=code.slice(-1);
    var label=(code==='Intro'?tx.Intro:tx[band]+' '+num+' ('+code+')');
    showResult(label,code,tx.desc[band],ES.ok,ES.ask);
  }

  function renderQ(){
    var list=Q[lang], item=list[i];
    stage.innerHTML='';stage.hidden=false;
    var top=el('div','lt-top');
    top.appendChild(el('span','lt-count',T.q+' '+(i+1)+' '+T.of+' '+list.length));
    if(lang!=='es')top.appendChild(el('span','lt-lvl',item.l));
    stage.appendChild(top);
    var bar=el('div','lt-bar');var fill=el('i');fill.style.width=((i)/list.length*100)+'%';bar.appendChild(fill);stage.appendChild(bar);
    var q=el('p','lt-q',item.q);q.setAttribute('lang',lang);stage.appendChild(q);
    var opts=el('div','lt-opts');
    shuffle(item.o.map(function(t,k){return {t:t,k:k};})).forEach(function(o){
      var b=el('button','lt-opt',o.t);b.type='button';b.setAttribute('lang',lang);
      b.addEventListener('click',function(){answers.push(o.k===item.a);next();});
      opts.appendChild(b);
    });
    var idk=el('button','lt-opt lt-idk',T.idk);idk.type='button';idk.addEventListener('click',function(){answers.push(false);next();});
    opts.appendChild(idk);
    stage.appendChild(opts);
    var first=opts.querySelector('button');if(first&&i>0)first.focus({preventScroll:true});
  }
  function next(){i++; if(i<Q[lang].length)renderQ(); else result();}

  function result(){
    var list=Q[lang], reached=-1;
    for(var k=0;k<LEVELS.length;k++){
      var ok=0,n=0;list.forEach(function(it,idx){if(it.l===LEVELS[k]){n++;if(answers[idx])ok++;}});
      if(n&&ok>=Math.ceil(n*0.6))reached=k; else break;
    }
    var score=answers.filter(Boolean).length;
    var label, key;
    if(reached<0){label=T.beg;key='A0';}
    else if(reached===LEVELS.length-1){label=T.plus;key='C1';}
    else{label=LEVELS[reached];key=LEVELS[reached];}
    var descText=T.desc[key];
    showResult(label,key,descText,score,list.length);
  }
  function showResult(label,key,descText,score,total){
    track('level_test_complete',{test_language:lang,level:key,score:score});
    stage.innerHTML='';
    var box=el('div','lt-result');
    box.appendChild(el('p','lt-res-lab',T.res+T.names[lang]));
    box.appendChild(el('p','lt-res-lvl',label));
    box.appendChild(el('p','lt-res-desc',descText));
    box.appendChild(el('p','lt-res-score',T.score+score+'/'+total));
    var ctas=el('div','ctas');
    var wa=el('a','btn btn-ghost js-wa',T.wa);wa.href='https://wa.me/'+WA+'?text='+encodeURIComponent(T.waMsg(T.names[lang],label,score,total));wa.target='_blank';wa.rel='noopener';
    if(ENROLL){var en=el('a','btn btn-primary',T.enroll);en.href=ENROLL+'?langue='+encodeURIComponent(lang)+'&niveau='+encodeURIComponent(key);ctas.appendChild(en);}
    ctas.appendChild(wa);
    if(LINKS[lang]){var c=el('a','btn btn-ghost',T.course);c.href=LINKS[lang];ctas.appendChild(c);}
    box.appendChild(ctas);
    var again=el('button','linkbtn lt-again',T.again);again.type='button';again.addEventListener('click',function(){stage.hidden=true;picker.hidden=false;picker.querySelector('button').focus();});
    box.appendChild(again);
    var full=el('div','lt-full');full.appendChild(el('p',null,T.full));
    var fb=el('a','btn btn-dark js-wa',T.fullBtn);fb.href='https://wa.me/'+WA+'?text='+encodeURIComponent(T.fullMsg(T.names[lang]));fb.target='_blank';fb.rel='noopener';
    fb.addEventListener('click',function(){track('full_assessment_request',{test_language:lang});});
    full.appendChild(fb);box.appendChild(full);
    box.appendChild(el('p','lt-note',T.note));
    stage.appendChild(box);
    box.setAttribute('tabindex','-1');box.focus({preventScroll:false});
  }
})();
