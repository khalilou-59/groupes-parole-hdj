// Base de données de la Bibliothèque de Groupes de Parole — HDJ Santé Mentale
// Zéro donnée patient. Thèmes transdiagnostiques + conducteurs d'animation (45 ou 60 min).
// Temps 1 standardisé et détaillé (1A Accueil · 1B Cadre · 1C Météo intérieure · 1D Météo des pensées).

window.GROUPES_PAROLE_CADRE = {
  "titre": "Cadre sécurisant du Groupe de Parole (à rappeler en 2 min)",
  "regles": [
    "Confidentialité : ce qui se dit dans la salle reste dans la salle (on peut parler de ce qu'on a ressenti, jamais de l'histoire d'un autre participant).",
    "Droit au silence (« joker ») : personne n'est obligé de parler ; écouter est déjà une participation active.",
    "Parole en « je » et non-jugement : chacun parle de son propre vécu, sans étiquette ni critique envers autrui.",
    "Pas de conseils médicaux entre pairs : les questions de traitement ou de diagnostic relèvent du médecin prescripteur.",
    "Droit de faire une pause : chacun peut sortir souffler 2 minutes si une émotion devient trop forte (le co-animateur peut accompagner)."
  ],
  "sasCloture": "Toujours garder 5 à 10 minutes d'atterrissage en fin de séance (tour de table en 1 mot, ancrage respiratoire ou disponibilité 3–5 min à la sortie) pour ne jamais laisser repartir un participant à vif."
};

window.GROUPES_PAROLE_CATALOGUE = [
  {
    "id": "01_tenir_rythme_energie",
    "numero": "01",
    "titre": "Tenir le rythme quand l'énergie manque",
    "sousTitre": "Sortir de la culpabilité face à la fatigue psychique et repérer des micro-pas réalistes",
    "axe": "Corps, rythme & quotidien",
    "exposition": "Doux (porte d'entrée)",
    "expositionNiveau": "ok",
    "vigilance": "Faible",
    "vigilanceNiveau": "ok",
    "publicIdeal": "Groupe ouvert ou fermé · Idéal démarrage, phase dépressive ou fatigue cognitive",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Fatigue",
      "Quotidien",
      "Rythme",
      "Culpabilité",
      "Micro-pas"
    ],
    "resume": "Un thème très accessible pour déculpabiliser la baisse d'élan (aboulie, fatigue psychique), distinguer fatigue et paresse, et partager des routines minimales qui aident à passer les journées difficiles.",
    "chaineCausale": "Fatigue psychique / ralentissement ➔ report des tâches et impression d'échec ➔ culpabilité qui augmente l'épuisement ➔ partage de « micro-pas » réalistes qui restaurent le sentiment de capacité.",
    "pontHdj": null,
    "phraseOuverture": "« On traverse tous des journées où la batterie semble bloquée à 10 %, où les gestes les plus simples deviennent une montagne. Aujourd'hui, on ne cherche pas à devenir “performants” : on partage comment chacun compose avec les jours sans énergie. »",
    "briseGlace": "« Si votre niveau d'énergie de ce matin était une jauge de batterie (de 0 à 100 %) ou une météo, où se situerait-il ? »",
    "checklist": [
      "Disposer les chaises en cercle avec une table basse (ou espace dégagé) et de l'eau.",
      "Préparer le paperboard / tableau avec 2 colonnes : « Ce qui vide ma batterie » | « Mes micro-pas à 10 % ».",
      "Prévoir des post-its ou cartons si certains participants préfèrent écrire un mot avant de parler."
    ],
    "varianteMediation": "Distribuer 2 cartons par personne : 1 tâche qui pèse le plus les jours sans jus + 1 tout petit geste faisable même très fatigué ; mettre en commun anonymement au centre.",
    "objectifsTherapeutiques": [
      "Normaliser et déstigmatiser la fatigue psychique (la distinguer d'un manque de volonté).",
      "Identifier les pièges du « tout ou rien » (attendre d'être en pleine forme pour agir).",
      "Construire collectivement une liste réaliste de « routines plancher » pour les jours bas."
    ],
    "postureAnimateur": [
      "Valider que la fatigue psychique est une réalité corporelle et cognitive, pas de la paresse.",
      "Éviter les conseils injonctifs (« il suffit de se forcer », « fais du sport ») ; reformuler en « qu'est-ce qui a été possible pour vous à ce moment-là ? ».",
      "Valoriser les réussites minuscules (prendre une douche, ouvrir les volets, venir à l'HDJ)."
    ],
    "vigilances": [
      "Sentiment de honte ou de comparaison sociale entre participants (« moi je n'arrive même pas à faire ça ») ➔ rappeler que chacun part de son propre niveau d'énergie du jour.",
      "Si un patient évoque une fatigue extrême avec idées noires ou perte totale d'élan ➔ accueillir sans dramatiser en groupe et proposer un point individuel en fin de séance.",
      "Attention aux causes somatiques ou iatrogènes de la fatigue (sédation médicamenteuse, apnées, carence) ➔ renvoyer vers le médecin sans trancher en groupe."
    ],
    "planB": "Si le groupe reste silencieux : proposer 2 exemples concrets au tableau (« ouvrir les volets 2 min », « manger un repas simple sans cuisiner ») et demander qui s'y reconnaît d'un simple signe de tête.",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Installer la sécurité psychologique et normaliser la fatigue dès les premières minutes.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. On traverse tous des journées où la batterie semble bloquée à 10 %, où les gestes les plus simples deviennent une montagne. Aujourd'hui, on ne cherche pas à devenir “performants” : on partage comment chacun compose avec les jours sans énergie. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et dans la tête ce matin : est-ce que les pensées sont plutôt lentes/embrumées, agitées, ou plutôt posées ? … » « Et pour ouvrir notre échange en douceur : Si votre niveau d'énergie de ce matin était une jauge de batterie (de 0 à 100 %) ou une météo, où se situerait-il ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Exploration du vécu : ce qui coûte cher les jours bas",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Mettre des mots sur le poids invisible de la fatigue psychique et de la culpabilité.",
        "axes": [
          {
            "titre": "Axe A — Fatigue physique vs fatigue psychique",
            "tableau": "Ce qui vide la batterie : charge mentale, bruit, démarches, regard des autres, culpabilité",
            "questions": [
              "« Qu'est-ce qui est le plus difficile à faire comprendre à l'entourage quand on manque d'énergie ? »",
              "« Quelles tâches du quotidien deviennent les plus lourdes quand le moral ou la tête sont fatigués ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : sortir du « tout ou rien »",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Identifier les micro-pas concrets et les points d'appui qui aident à garder un fil conducteur.",
        "axes": [
          {
            "titre": "Axe B — Le piège de la culpabilité",
            "tableau": "Rien faire ➔ Culpabilité ➔ Encore moins d'énergie (cercle vicieux)",
            "questions": [
              "« Est-ce que se gronder ou se forcer marche longtemps chez vous… ou est-ce que ça vide encore plus les batteries ? »",
              "« Comment se parle-t-on à soi-même un jour où l'on n'a presque rien coché de sa liste ? »"
            ]
          },
          {
            "titre": "Axe C — Ma « routine plancher » à 10 %",
            "tableau": "1 micro-geste corps + 1 micro-geste lieu + 1 micro-lien (même 2 minutes)",
            "questions": [
              "« Quelle est la toute petite chose qui reste faisable même un très mauvais jour ? »",
              "« Qu'est-ce qui vous aide à couper une grande tâche en tout petits morceaux ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Repartir sur une note réaliste, déculpabilisante et concrète.",
        "actions": [
          "Synthétiser 3 idées issues du groupe (ex : la fatigue psychique est réelle ; un micro-pas vaut mieux que le tout-ou-rien ; venir ici aujourd'hui compte déjà).",
          "Tour de table de sortie (droit au silence respecté) : « Quel petit geste réaliste ou quelle idée gardez-vous pour cette semaine ? »",
          "Rester disponible 3–5 min à la fin si un participant souhaite échanger en individuel."
        ]
      }
    ]
  },
  {
    "id": "02_corps_dit_avant_tete",
    "numero": "02",
    "titre": "Ce que mon corps dit avant ma tête",
    "sousTitre": "Repérer les signaux somatiques précoces du stress et des émotions comme un tableau de bord",
    "axe": "Corps, rythme & quotidien",
    "exposition": "Doux (porte d'entrée)",
    "expositionNiveau": "ok",
    "vigilance": "Faible",
    "vigilanceNiveau": "ok",
    "publicIdeal": "Tous publics · Très adapté aux patients qui ont du mal à nommer leurs émotions (alexithymie)",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Corps",
      "Somatisation",
      "Stress",
      "Ancrage",
      "Signaux précoces"
    ],
    "resume": "Une porte d'entrée concrète et holistique reliant corps et psychisme : apprendre à lire les tensions, la boule au ventre ou la respiration courte non comme des ennemis, mais comme des signaux précoces utiles.",
    "chaineCausale": "Charge émotionnelle non perçue mentalement ➔ activation physiologique (tensions, ventre, souffle, maux de tête) ➔ sur-interprétation anxieuse ou épuisement ➔ lecture des signaux corporels pour agir plus tôt.",
    "pontHdj": null,
    "phraseOuverture": "« Souvent, on dit “ça va” avec la tête alors que la mâchoire est serrée, les épaules sont montées aux oreilles ou l'estomac est noué. Aujourd'hui, on explore comment notre corps nous envoie des messages avant même qu'on mette des mots dessus. »",
    "briseGlace": "« Sans rien forcer, là tout de suite, si vous scannez vos épaules, votre mâchoire ou votre ventre : est-ce plutôt relâché, neutre ou un peu tendu ? »",
    "checklist": [
      "Dessiner une silhouette humaine simple au paperboard (tête, gorge, poitrine, ventre, dos, jambes).",
      "Prévoir des feutres de couleur (ou gommettes) si les participants souhaitent placer leurs zones de tension.",
      "Vérifier une température confortable et un environnement calme dans la salle."
    ],
    "varianteMediation": "Silhouette collective au tableau : chacun peut nommer une sensation corporelle liée au stress ou à la fatigue, et l'animateur l'inscrit sur la silhouette sans attribuer de nom.",
    "objectifsTherapeutiques": [
      "Faire le lien concret entre vécu psychique et manifestations physiques (sans nier la réalité du symptôme).",
      "Distinguer signal d'alerte utile et danger médical immédiat.",
      "Partager des gestes simples de régulation corporelle (souffle, mouvement, eau fraîche, posture)."
    ],
    "postureAnimateur": [
      "Ne jamais dire « c'est dans la tête » : valider que la douleur ou la tension somatique est 100 % réelle physiologiquement.",
      "Rappeler que tout symptôme physique nouveau ou inhabituel mérite toujours un avis médical (ne pas tout psychiser).",
      "Rester concret et descriptif (serrement, chaleur, lourdeur) pour aider les personnes en difficulté avec le vocabulaire émotionnel."
    ],
    "vigilances": [
      "Anxiété de santé / hypocondrie ou attaques de panique : éviter de focaliser longuement sur les palpitations ou l'étouffement ; recentrer vite vers des gestes d'apaisement corporel.",
      "Vécu traumatique corporel ou troubles du comportement alimentaire : ne jamais imposer de scan corporel prolongé yeux fermés ; laisser les yeux ouverts et proposer d'observer un point neutre (pieds au sol, mains sur la table)."
    ],
    "planB": "Si le lien corps-émotion paraît abstrait : partir d'un exemple universel (le trac avant un rendez-vous important : mains moites, cœur rapide, ventre noué) puis élargir au quotidien.",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Installer le cadre et amener doucement l'attention vers le ressenti corporel sans inconfort.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Souvent, on dit “ça va” avec la tête alors que la mâchoire est serrée, les épaules sont montées aux oreilles ou l'estomac est noué. Aujourd'hui, on explore comment notre corps nous envoie des messages avant même qu'on mette des mots dessus. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Préciser aussi qu'on reste les yeux ouverts et sans aucun exercice corporel imposé : chacun observe seulement ce qui est confortable pour lui."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté de la tête aujourd'hui : est-ce que vos pensées sont plutôt calmes, chargées, ou en pilote automatique ? … » « Et pour ouvrir notre échange en douceur : Sans rien forcer, là tout de suite, si vous scannez vos épaules, votre mâchoire ou votre ventre : est-ce plutôt relâché, neutre ou un peu tendu ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Cartographie collective : les « voyants » du corps",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Visualiser au tableau la diversité et la normalité des signaux somatiques.",
        "axes": [
          {
            "titre": "Axe A — Où la pression s'installe-t-elle en premier ?",
            "tableau": "Silhouette au tableau : mâchoire, nuque, souffle, estomac, sommeil, fatigue soudaine",
            "questions": [
              "« À quel endroit de votre corps remarquez-vous en premier que la pression monte ou que la fatigue arrive ? »",
              "« Vous est-il déjà arrivé de réaliser après coup : “en fait j'étais tendu depuis 3 jours et mon corps essayait de me le dire” ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : passer du corps subi au corps allié",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Explorer comment répondre aux signaux précoces avant le débordement.",
        "axes": [
          {
            "titre": "Axe B — Écouter sans paniquer",
            "tableau": "Signal corporel = voyant de tableau de bord (alerte utile ≠ panne définitive)",
            "questions": [
              "« Quand une tension ou une boule au ventre apparaît, quelle est votre première réaction : l'ignorer, lutter contre, ou vous inquiéter ? »",
              "« Qu'est-ce qui change quand on voit ce signal comme une information plutôt que comme un ennemi ? »"
            ]
          },
          {
            "titre": "Axe C — Gestes simples qui parlent au corps",
            "tableau": "Expier longuement | Boire de l'eau fraîche | Changer de pièce | Marcher 5 min | S'étirer",
            "questions": [
              "« Quel geste physique tout simple vous aide à faire redescendre la pression d'un cran ? »",
              "« Comment se rappeler d'écouter son corps avant d'arriver dans le rouge ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Clôture corporelle douce & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Terminer par une expérience concrète de relâchement simple et sécurisante.",
        "actions": [
          "Proposer (optionnel, yeux ouverts) 3 cycles de relâchement des épaules sur une expiration longue.",
          "Tour de table de sortie : « Quel signal de votre corps ou quel petit geste retenez-vous aujourd'hui ? »",
          "Rappeler que tout symptôme physique nouveau se vérifie toujours avec un médecin."
        ]
      }
    ]
  },
  {
    "id": "03_sommeil_pensees_nuit",
    "numero": "03",
    "titre": "Sommeil, soirées et pensées qui tournent en boucle",
    "sousTitre": "Partager le vécu des nuits difficiles et des rituels qui aident le cerveau à décrocher",
    "axe": "Corps, rythme & quotidien",
    "exposition": "Doux (porte d'entrée)",
    "expositionNiveau": "ok",
    "vigilance": "Faible",
    "vigilanceNiveau": "ok",
    "publicIdeal": "Tous publics · Très fédérateur en HDJ",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Sommeil",
      "Ruminations",
      "Soirée",
      "Écrans",
      "Quotidien"
    ],
    "resume": "Un espace de parole sur le vécu subjectif des soirées et des insomnies (solitude nocturne, peur de ne pas dormir, écrans refuge), distinct d'un cours magistral d'hygiène du sommeil.",
    "chaineCausale": "Ruminations ou hypervigilance le soir ➔ lutte active pour s'endormir et écrans tardifs ➔ nuit fragmentée et appréhension du coucher ➔ échange de rituels réalistes de « sas de décompression ».",
    "pontHdj": {
      "label": "🛡️ Pont ETP : Atelier Sommeil & Rythme circadien",
      "url": "https://khalilou-59.github.io/etp-hdj/"
    },
    "phraseOuverture": "« On connaît souvent la théorie sur le sommeil — “pas d'écran, heure fixe” — mais dans la vraie vie, quand il est 2 h du matin et que la tête ne s'arrête pas, c'est beaucoup moins simple. Aujourd'hui on parle de ce qui se passe vraiment le soir et la nuit pour vous. »",
    "briseGlace": "« Pour vous, le moment du coucher évoque plutôt un soulagement, une appréhension, ou un moment neutre ? »",
    "checklist": [
      "Tableau avec 3 repères : « Avant le coucher (sas) » | « Au milieu de la nuit » | « Le lendemain matin ».",
      "Avoir en tête la frontière entre groupe de parole (vécu) et atelier ETP / avis médical (hypnotiques, posologies)."
    ],
    "varianteMediation": "Demander à chacun (s'il le souhaite) ce qui aide le plus à « poser la journée » le soir — noter les idées sur le paperboard pour créer un mur d'astuces non culpabilisantes.",
    "objectifsTherapeutiques": [
      "Dédramatiser la solitude nocturne et la pression de « devoir dormir absolument ».",
      "Repérer les fonctions cachées des écrans la nuit (éviter le silence ou les pensées angoissantes).",
      "Co-construire des sas de transition réalistes adaptés à la vie réelle de chacun."
    ],
    "postureAnimateur": [
      "Éviter le ton moralisateur sur les écrans ou les horaires : explorer d'abord à quoi ils servent (apaiser l'angoisse du silence, distraire les pensées).",
      "Recadrer systématiquement toute comparaison de somnifères (« moi je prends tel comprimé, ça marche super ») vers le prescripteur ou l'atelier ETP Sommeil."
    ],
    "vigilances": [
      "Glissement vers des échanges de posologies ou d'automédication (somnifères, alcool, cannabis pour dormir) ➔ recadrer calmement : « On garde les questions de médicaments pour le médecin ou l'atelier ETP dédié. »",
      "Cauchemars traumatiques récurrents ou angoisses nocturnes massives ➔ ne pas faire détailler le contenu traumatique en groupe ; accueillir la pénibilité et proposer un relais individuel."
    ],
    "planB": "Si la conversation dérive trop vers les conseils médicaux : recentrer par « Qu'est-ce qui est le plus difficile émotionnellement dans le fait de rester éveillé quand tout le monde dort ? »",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Dédramatiser d'emblée le sujet en quittant le registre des injonctions.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. On connaît souvent la théorie sur le sommeil — “pas d'écran, heure fixe” — mais dans la vraie vie, quand il est 2 h du matin et que la tête ne s'arrête pas, c'est beaucoup moins simple. Aujourd'hui on parle de ce qui se passe vraiment le soir et la nuit pour vous. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Insister sur la règle 4 : on parle de notre vécu des nuits et des rituels, mais jamais de conseils de somnifères ou de doses entre nous (ça reste avec le médecin ou l'atelier ETP Sommeil)."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées aujourd'hui — surtout si la nuit a été courte : est-ce plutôt calme, flou/fatigué, ou déjà en train de tourner vite ? … » « Et pour ouvrir notre échange en douceur : Pour vous, le moment du coucher évoque plutôt un soulagement, une appréhension, ou un moment neutre ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Vécu des soirées et des réveils nocturnes",
        "temps60": "10 – 26 min (16 min)",
        "temps45": "07 – 19 min (12 min)",
        "objectif": "Explorer pourquoi la nuit amplifie souvent les soucis et l'anxiété.",
        "axes": [
          {
            "titre": "Axe A — Pourquoi les pensées prennent plus de place la nuit",
            "tableau": "Silence + absence de distractions ➔ les soucis paraissent 3 fois plus gros à 3 h du matin",
            "questions": [
              "« Pourquoi, selon vous, les problèmes semblent-ils souvent plus graves la nuit qu'à midi ? »",
              "« Quand le sommeil ne vient pas, quel rôle jouent le téléphone, la télé ou la radio chez vous ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : créer son sas de décompression",
        "temps60": "26 – 48 min (22 min)",
        "temps45": "19 – 37 min (18 min)",
        "objectif": "Identifier des rituels réalistes avant le lit et face aux réveils nocturnes.",
        "axes": [
          {
            "titre": "Axe B — Lâcher la lutte contre l'insomnie",
            "tableau": "Plus on se force à dormir ➔ plus le cerveau s'alerte | Repos calme ≠ échec",
            "questions": [
              "« Qu'est-ce qui se passe quand on regarde l'heure toutes les 10 minutes en calculant ce qu'il reste à dormir ? »",
              "« Avez-vous déjà testé de juste vous reposer sans vous obliger à dormir ? »"
            ]
          },
          {
            "titre": "Axe C — Petits rituels qui apaisent vraiment",
            "tableau": "Écrire sa liste du lendemain | Podcast / bruit calme | Lumière douce | Boisson chaude | Respiration",
            "questions": [
              "« Qu'est-ce qui aide votre cerveau à comprendre que la journée est finie ? »",
              "« Et après une mauvaise nuit, comment vous parlez-vous le matin pour traverser la journée ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Clore avec bienveillance et orienter vers l'atelier ETP si besoin d'outils techniques.",
        "actions": [
          "Rappeler 3 repères : la nuit amplifie les pensées ; se reposer compte déjà ; les rituels s'adaptent à chacun.",
          "Mentionner l'existence de l'atelier ETP Sommeil pour ceux qui souhaitent approfondir le versant physiologique/médicamenteux.",
          "Tour de table de sortie : « Une petite idée douce que vous auriez envie d'essayer un soir cette semaine ? »"
        ]
      }
    ]
  },
  {
    "id": "04_repit_petits_plaisirs",
    "numero": "04",
    "titre": "S'autoriser du répit sans culpabiliser",
    "sousTitre": "Réhabiliter le repos et les micro-plaisirs quand l'anhédonie ou l'hyper-exigence prennent toute la place",
    "axe": "Corps, rythme & quotidien",
    "exposition": "Doux (porte d'entrée)",
    "expositionNiveau": "ok",
    "vigilance": "Faible",
    "vigilanceNiveau": "ok",
    "publicIdeal": "Tous publics · Très utile en burn-out, dépression, perfectionnisme ou période chargée",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Repos",
      "Plaisir",
      "Culpabilité",
      "Anhédonie",
      "Ressources"
    ],
    "resume": "Réfléchir ensemble à ce qui nous empêche de souffler, distinguer le vrai répit de l'évitement épuisant, et réapprendre à repérer des micro-moments agréables même sans grand enthousiasme.",
    "chaineCausale": "Croyance « je dois mériter mon repos » ou perte de plaisir (anhédonie) ➔ suppression des temps ressourçants ➔ épuisement chronique ➔ autorisation de micro-répits accessibles sans pression de performance.",
    "pontHdj": null,
    "phraseOuverture": "« On entend souvent “prends soin de toi”, mais quand on ne va pas bien, soit on culpabilise de ne rien faire, soit rien ne fait vraiment plaisir. Aujourd'hui on parle du répit réaliste : comment souffler un peu, même imparfaitement. »",
    "briseGlace": "« Un moment de vrai répit pour vous, c'est plutôt du calme seul, de la nature, de la musique, ou être avec quelqu'un ? »",
    "checklist": [
      "Préparer 2 colonnes au tableau : « Ce qui m'empêche de souffler » | « Mes petits répits réalistes (5 à 20 min) ».",
      "Prévoir des cartes ou une feuille blanche pour ceux qui souhaitent noter 2 idées à emporter."
    ],
    "varianteMediation": "Proposer un « menu de répits à 0 € et moins de 15 minutes » construit collectivement sur le tableau (chacun pioche ou propose une idée).",
    "objectifsTherapeutiques": [
      "Questionner la croyance que le repos doit être « mérité » par la productivité.",
      "Normaliser l'anhédonie (ne pas ressentir de joie intense ne signifie pas que le repos est inutile).",
      "Distinguer repos ressourçant et temps d'écran/rumination qui laisse encore plus fatigué."
    ],
    "postureAnimateur": [
      "Éviter l'injonction au bonheur (« il faut positiver ! ») qui met en échec les personnes déprimées.",
      "Parler de « soulagement », « calme » ou « moins désagréable » plutôt que d'exiger du « plaisir » ou de la « joie »."
    ],
    "vigilances": [
      "Anhédonie sévère : un participant peut dire « rien ne me fait plaisir ». Valider pleinement ce vécu (« c'est un symptôme fréquent et épuisant ») et déplacer la question vers « qu'est-ce qui est un peu moins lourd ou un peu plus apaisant ? ».",
      "Vigilance sur les « faux répits » addictifs (alcool, achats compulsifs, jeux) : accueillir sans morale et distinguer soulagement immédiat vs coût après coup."
    ],
    "planB": "Si le mot « plaisir » bloque le groupe : le remplacer explicitement au tableau par « moment de pause » ou « respiration dans la journée ».",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Installer un climat chaleureux, sans pression de performance positive.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. On entend souvent “prends soin de toi”, mais quand on ne va pas bien, soit on culpabilise de ne rien faire, soit rien ne fait vraiment plaisir. Aujourd'hui on parle du répit réaliste : comment souffler un peu, même imparfaitement. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et dans la tête en ce moment : est-ce que ça arrive à se poser un peu, ou est-ce que la liste de choses à faire tourne déjà ? … » « Et pour ouvrir notre échange en douceur : Un moment de vrai répit pour vous, c'est plutôt du calme seul, de la nature, de la musique, ou être avec quelqu'un ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Pourquoi c'est si dur de s'autoriser à souffler ?",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Débusquer les freins internes et externes au repos.",
        "axes": [
          {
            "titre": "Axe A — Les voleurs de répit",
            "tableau": "Culpabilité (« je devrais... ») | Regard des autres | Penser aux tâches en retard | Ne plus rien ressentir",
            "questions": [
              "« Quand vous prenez une pause, y a-t-il une petite voix qui vient gâcher le moment ? Que dit-elle ? »",
              "« Avez-vous l'impression qu'il faut “mériter” son repos ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : vrai répit vs faux répit",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Construire un répertoire réaliste de micro-pauses accessibles.",
        "axes": [
          {
            "titre": "Axe B — Ce qui recharge vraiment vs ce qui anesthésie",
            "tableau": "Après la pause : est-ce que je me sens un peu plus posé… ou encore plus vidé ?",
            "questions": [
              "« Quelle différence faites-vous entre un moment qui vous repose vraiment et un moment où vous vous occupez juste pour ne pas penser ? »",
              "« Quand le plaisir n'est pas au rendez-vous, comment savoir qu'une pause fait quand même du bien ? »"
            ]
          },
          {
            "titre": "Axe C — Notre boîte à micro-répits (5 à 15 min)",
            "tableau": "Sens (thé, musique, air frais) | Mains occupées | Humour | Silence choisi",
            "questions": [
              "« Quel petit moment de 5 ou 10 minutes arrive parfois à vous faire souffler dans la semaine ? »",
              "« Qu'est-ce qui pourrait vous aider à protéger ce moment comme un vrai rendez-vous ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Repartir avec une autorisation concrète et bienveillante.",
        "actions": [
          "Rappeler : le repos fait partie du soin, il n'est pas une récompense ; viser le « un peu plus calme » suffit.",
          "Tour de table de sortie : « Quel petit répit de 5 minutes aimeriez-vous vous autoriser aujourd'hui ou demain ? »"
        ]
      }
    ]
  },
  {
    "id": "05_emotions_inconfortables",
    "numero": "05",
    "titre": "Colère, tristesse, peur : apprivoiser les émotions inconfortables",
    "sousTitre": "Comprendre à quoi servent les émotions jugées « négatives » plutôt que de lutter contre elles",
    "axe": "Émotions, pensées & charge mentale",
    "exposition": "Modéré",
    "expositionNiveau": "warn",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Groupe ouvert ou fermé · Socle de régulation émotionnelle",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Émotions",
      "Colère",
      "Tristesse",
      "Peur",
      "Régulation"
    ],
    "resume": "Déconstruire l'idée de « bonnes » et « mauvaises » émotions : explorer le message utile derrière la peur, la colère ou la tristesse, et comment éviter qu'une émotion réprimée ne déborde en cocotte-minute.",
    "chaineCausale": "Jugement ou censure d'une émotion (« je ne devrais pas être en colère/triste ») ➔ lutte interne et accumulation ➔ explosion ou coupure affective ➔ accueil du signal émotionnel et réponse choisie.",
    "pontHdj": null,
    "phraseOuverture": "« On nous apprend souvent à cacher la colère, à retenir la tristesse ou à avoir honte d'avoir peur. Pourtant, une émotion n'est ni bonne ni mauvaise : c'est un messager. Aujourd'hui on parle de la place qu'on laisse — ou non — à ces émotions inconfortables. »",
    "briseGlace": "« Parmi la peur, la colère et la tristesse, laquelle a le moins bonne réputation dans notre société selon vous ? »",
    "checklist": [
      "Tracer au tableau 3 colonnes : « Peur (protéger) » | « Colère (poser une limite) » | « Tristesse (besoin de soutien/deuil) ».",
      "Prévoir des mouchoirs sur la table (normalise la possibilité d'être ému sans gêne)."
    ],
    "varianteMediation": "Cartes-émotions étalées au centre de la table : chacun choisit (1) une émotion qu'il tolère assez bien et (2) une émotion qu'il a tendance à repousser.",
    "objectifsTherapeutiques": [
      "Remplacer le duo « émotions positives / négatives » par « agréables / inconfortables mais utiles ».",
      "Distinguer l'émotion (légitime, involontaire) du comportement (sur lequel on peut agir).",
      "Normaliser le vécu de « trop-plein » ou au contraire d'anesthésie émotionnelle."
    ],
    "postureAnimateur": [
      "Rappeler la nuance clé : « Ressentir de la colère est toujours légitime ; ce qu'on en fait ensuite se choisit. »",
      "Accueillir les larmes calmement, sans précipitation ni sur-consolation intrusive."
    ],
    "vigilances": [
      "Risque de débordement émotionnel (pleurs intenses ou colère vive) ➔ respecter le rythme, proposer un verre d'eau ou une courte pause avec le co-animateur si besoin.",
      "Passages à l'acte agressifs ou auto-agressifs évoqués : recadrer le détail factuel et ramener sur « ce qui se passe juste avant que la cocotte-minute déborde ».",
      "Ne pas culpabiliser les patients qui se sentent « vides » ou coupés de leurs émotions (fréquent dans la dépression ou sous certains traitements)."
    ],
    "planB": "Si le vécu personnel est trop sensible aujourd'hui : passer par une formulation indirecte (« Qu'est-ce qu'on dit souvent aux enfants à propos de la colère ou des pleurs ? »).",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Créer un espace sûr où aucune émotion n'est jugée.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. On nous apprend souvent à cacher la colère, à retenir la tristesse ou à avoir honte d'avoir peur. Pourtant, une émotion n'est ni bonne ni mauvaise : c'est un messager. Aujourd'hui on parle de la place qu'on laisse — ou non — à ces émotions inconfortables. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées là tout de suite : plutôt claires, encombrées, ou un peu bousculées par une émotion ? … » « Et pour ouvrir notre échange en douceur : Parmi la peur, la colère et la tristesse, laquelle a le moins bonne réputation dans notre société selon vous ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Nos émotions interdites & l'effet cocotte-minute",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Repérer quelles émotions chacun a appris à cacher et ce que ça coûte.",
        "axes": [
          {
            "titre": "Axe A — Ce qu'on a appris à retenir",
            "tableau": "Émotion censurée ➔ Tension interne (cocotte-minute) ➔ Débordement ou coupure",
            "questions": [
              "« Y a-t-il une émotion que vous avez plus de mal à vous autoriser à ressentir ou à montrer ? »",
              "« Que se passe-t-il quand on met le couvercle sur une émotion pendant des jours ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : écouter le message sans se laisser submerger",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Relier chaque émotion à un besoin et partager des stratégies d'apaisement.",
        "axes": [
          {
            "titre": "Axe B — À quoi sert chaque émotion ?",
            "tableau": "Peur ➔ besoin de sécurité | Colère ➔ besoin de respect/limite | Tristesse ➔ besoin de réconfort/sens",
            "questions": [
              "« Voir la colère comme un signal qu'une limite a été franchie, est-ce que ça change votre regard dessus ? »",
              "« Quelle différence faites-vous entre ressentir une émotion et agir sous son coup ? »"
            ]
          },
          {
            "titre": "Axe C — Laisser passer la vague",
            "tableau": "Nommer (« je sens de la... ») | Faire baisser la température | En parler ou écrire",
            "questions": [
              "« Quand une émotion monte très fort, qu'est-ce qui vous aide à ne pas être emporté par la vague ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & sas d'atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Refermer les émotions mobilisées et repartir apaisé.",
        "actions": [
          "Synthèse : toutes les émotions ont un sens ; on ne choisit pas ce qu'on ressent, on peut apprivoiser comment y répondre.",
          "Courte respiration calme collective (30 sec, optionnelle).",
          "Tour de table de sortie : « Avec quel mot ou quelle sensation repartez-vous maintenant ? »"
        ]
      }
    ]
  },
  {
    "id": "06_juge_interieur_culpabilite",
    "numero": "06",
    "titre": "Le juge intérieur : perfectionnisme, honte et culpabilité",
    "sousTitre": "Prendre du recul face à l'auto-critique sévère et explorer une voix intérieure plus juste",
    "axe": "Émotions, pensées & charge mentale",
    "exposition": "Modéré",
    "expositionNiveau": "warn",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Groupe ouvert ou fermé · Dépression, anxiété, burn-out, faible estime de soi",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Estime de soi",
      "Culpabilité",
      "Perfectionnisme",
      "Honte",
      "Autocompassion"
    ],
    "resume": "Mettre en lumière cette petite voix intérieure qui commente tout sévèrement, distinguer culpabilité (« j'ai fait une erreur ») et honte (« je suis nul »), et tester un ton plus juste envers soi-même.",
    "chaineCausale": "Discours auto-critique rigide ➔ honte et peur de l'échec ➔ évitement ou sur-compensation épuisante ➔ mise à distance par l'effet miroir du groupe et voix intérieure plus réaliste.",
    "pontHdj": null,
    "phraseOuverture": "« Beaucoup d'entre nous vivent avec un commentateur intérieur très sévère, qui ne laisse passer aucune erreur et minimise tout ce qu'on réussit. Aujourd'hui, on observe comment fonctionne ce “juge intérieur” — et comment lui retirer un peu le micro. »",
    "briseGlace": "« Si votre critique intérieur était un personnage (un prof sévère, un arbitre, un perroquet…), à quoi ressemblerait-il ? »",
    "checklist": [
      "Écrire au tableau : « Culpabilité = j'ai fait une erreur (réparable) » vs « Honte = je suis défaillant (paralysant) ».",
      "Préparer 2 exemples neutres de phrases auto-critiques pour amorcer si besoin."
    ],
    "varianteMediation": "Exercice « Le double standard » au tableau : à gauche ce qu'on se dit à soi après une erreur ; à droite ce qu'on dirait à un ami proche dans la exacte même situation.",
    "objectifsTherapeutiques": [
      "Externaliser l'auto-critique (ce sont des pensées habituelles, pas des vérités absolues).",
      "Différencier perfectionnisme paralysant et exigence saine.",
      "Découvrir que la bienveillance envers soi n'est pas du laxisme, mais un soutien plus efficace."
    ],
    "postureAnimateur": [
      "Utiliser un peu d'humour léger sur le personnage du « juge intérieur » sans jamais ridiculiser la souffrance.",
      "Préciser qu'« autocompassion » ne veut pas dire « se trouver génial », mais simplement « se parler avec le même respect qu'à quelqu'un qu'on apprécie »."
    ],
    "vigilances": [
      "Idées d'indignité mélancoliques ou auto-dévalorisation massive : éviter d'argumenter frontalement (« mais non vous avez plein de qualités ! ») qui renforce l'incompréhension ; valider la dureté de cette voix et rester sur le constat partagé.",
      "Vigilance sur le mot « voix intérieure » si des patients présentent des hallucinations acoustico-verbales actives ➔ préférer « pensées critiques automatiques » ou « juge intérieur »."
    ],
    "planB": "Si la comparaison à un ami est difficile (« je n'ai pas d'ami »), proposer : « Que diriez-vous à un collègue apprécié ou à un enfant qui fait la même erreur ? »",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Créer de la distance dès l'entrée en observant les pensées critiques comme un mécanisme commun.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Beaucoup d'entre nous vivent avec un commentateur intérieur très sévère, qui ne laisse passer aucune erreur et minimise tout ce qu'on réussit. Aujourd'hui, on observe comment fonctionne ce “juge intérieur” — et comment lui retirer un peu le micro. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées aujourd'hui : est-ce plutôt calme dans la tête, ou est-ce que le commentateur critique a déjà beaucoup parlé ce matin ? … » « Et pour ouvrir notre échange en douceur : Si votre critique intérieur était un personnage (un prof sévère, un arbitre, un perroquet…), à quoi ressemblerait-il ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Comment parle le juge intérieur — et à quoi croit-il servir ?",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Comprendre que l'auto-critique cherche souvent à nous protéger (éviter le rejet ou l'erreur) mais blesse.",
        "axes": [
          {
            "titre": "Axe A — Ses phrases préférées",
            "tableau": "« Pas assez bien » | « Toujours / Jamais » | « C'est de ma faute » | Minimiser ses efforts",
            "questions": [
              "« Dans quelles situations vos pensées critiques s'allument-elles le plus vite ? »",
              "« Est-ce que se critiquer durement vous aide vraiment à avancer, ou est-ce que ça finit par vous couper les jambes ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : passer du juge à un allié réaliste",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Tester le double standard et distinguer culpabilité utile et honte paralysante.",
        "axes": [
          {
            "titre": "Axe B — Le double standard (moi vs un proche)",
            "tableau": "Pour un proche : tolérance + soutien | Pour moi : tribunal sans avocat",
            "questions": [
              "« Pourquoi sommes-nous souvent beaucoup plus indulgents avec les autres qu'avec nous-mêmes ? »",
              "« Quelle différence sentez-vous entre “j'ai fait une erreur” et “je suis nul” ? »"
            ]
          },
          {
            "titre": "Axe C — Baisser le volume du juge",
            "tableau": "« Merci le juge, j'ai entendu » | Chercher le « assez bien » | Reconnaître 1 fait concret",
            "questions": [
              "« Quelle phrase réaliste — pas forcément ultra positive, juste honnête — pourrait répondre à ce juge ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Clore sur un regard plus juste et apaisé envers soi.",
        "actions": [
          "Rappeler : une pensée critique n'est pas un fait ; viser le « suffisamment bien » protège mieux que la perfection.",
          "Tour de table de sortie : « Une phrase plus juste que vous aimeriez garder en poche cette semaine ? »"
        ]
      }
    ]
  },
  {
    "id": "07_ruminations_pause",
    "numero": "07",
    "titre": "Ruminations et scénarios catastrophes : appuyer sur pause",
    "sousTitre": "Comprendre le « vélo dans la tête » et partager des freins concrets pour revenir au présent",
    "axe": "Émotions, pensées & charge mentale",
    "exposition": "Modéré",
    "expositionNiveau": "warn",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Tous publics · Troubles anxieux, dépression, hypervigilance mentale",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Ruminations",
      "Anxiété",
      "Pensées",
      "Ancrage",
      "Charge mentale"
    ],
    "resume": "Distinguer la réflexion utile (qui mène à une action) de la rumination stérile (qui tourne en rond), et mutualiser les techniques concrètes qui aident à décrocher du film catastrophe.",
    "chaineCausale": "Question sans réponse immédiate (« et si... ? », « pourquoi j'ai dit ça ? ») ➔ boucle mentale répétitive ➔ épuisement attentionnel et montée d'angoisse ➔ repérage du « mode boucle » + bascule vers le sensoriel ou l'action simple.",
    "pontHdj": null,
    "phraseOuverture": "« On appelle souvent ça le “petit vélo dans la tête” : on refait la conversation d'hier ou on imagine le pire scénario pour demain, dix fois de suite, sans avancer d'un millimètre. Aujourd'hui on échange sur ce qui lance ces boucles et ce qui arrive parfois à appuyer sur pause. »",
    "briseGlace": "« Vos pensées qui tournent en boucle regardent plutôt vers le passé (“j'aurais dû…”) ou vers le futur (“et si…”) ? »",
    "checklist": [
      "Tracer au tableau 2 boucles : « Réfléchir (problème ➔ piste ➔ arrêt) » vs « Ruminer (problème ➔ même question ➔ fatigue) ».",
      "Préparer un exemple simple d'ancrage 5-4-3-2-1 au cas où le groupe souhaite le tester."
    ],
    "varianteMediation": "Sur le tableau, lister en vrac les « déclencheurs de boucle » (douche, lit, transport, attente d'un message) puis entourer en vert les « coupe-circuits » proposés par le groupe.",
    "objectifsTherapeutiques": [
      "Identifier le moment où la pensée cesse de résoudre un problème pour devenir une rumination.",
      "Comprendre l'effet rebond (« ne pense pas à un ours blanc » : chasser une pensée la renforce).",
      "Partager des coupe-circuits sensoriels, manuels ou relationnels concrets."
    ],
    "postureAnimateur": [
      "Ne pas chercher à « prouver » que le scénario catastrophe est faux (la réassurance prolongée alimente parfois la boucle) ; travailler plutôt sur la relation à la pensée.",
      "Rester concret : privilégier ce qui engage les mains, le corps ou les sens pour sortir de la tête."
    ],
    "vigilances": [
      "TOC / obsessions envahissantes : éviter de demander le détail de pensées intrusives taboues (phobies d'impulsion) qui peuvent créer honte ou confusion ; rester sur le mécanisme de la boucle.",
      "Anxiété aiguë pendant la séance : proposer un exercice d'ancrage concret yeux ouverts (3 objets bleus dans la pièce, contact des pieds au sol)."
    ],
    "planB": "Faire l'expérience rapide de 15 secondes de l'« ours blanc » (« essayez de ne surtout pas imaginer un éléphant rose ») : détend immédiatement l'atmosphère et illustre pourquoi la lutte frontale échoue.",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Normaliser les ruminations et distinguer passé vs futur.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. On appelle souvent ça le “petit vélo dans la tête” : on refait la conversation d'hier ou on imagine le pire scénario pour demain, dix fois de suite, sans avancer d'un millimètre. Aujourd'hui on échange sur ce qui lance ces boucles et ce qui arrive parfois à appuyer sur pause. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées en arrivant ici : plutôt calme plat, quelques pensées de fond, ou le petit vélo qui tourne déjà à plein régime ? … » « Et pour ouvrir notre échange en douceur : Vos pensées qui tournent en boucle regardent plutôt vers le passé (“j'aurais dû…”) ou vers le futur (“et si…”) ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Réfléchir utilement vs ruminer dans le vide",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Repérer les signaux qui montrent qu'on est passé en mode boucle.",
        "axes": [
          {
            "titre": "Axe A — Reconnaître le mode « disque rayé »",
            "tableau": "Même pensée en boucle + zéro nouvelle solution + tension qui monte = rumination",
            "questions": [
              "« À quel moment de la journée le petit vélo démarre-t-il le plus facilement chez vous ? »",
              "« Comment remarquez-vous que vous n'êtes plus en train de chercher une solution, mais juste de tourner en rond ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : les coupe-circuits qui fonctionnent",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Mutualiser des leviers réalistes (sans lutter de force contre la pensée).",
        "axes": [
          {
            "titre": "Axe B — Pourquoi « ne plus y penser » ne marche pas",
            "tableau": "Lutter contre une pensée ➔ la ramène au centre | Déplacer son attention ➔ la laisse en fond sonore",
            "questions": [
              "« Qu'est-ce qui se passe quand on s'ordonne “arrête d'y penser !” ? »",
              "« Est-ce qu'écrire ses pensées sur papier ou les dire à voix haute change quelque chose pour vous ? »"
            ]
          },
          {
            "titre": "Axe C — Revenir dans le réel et les mains",
            "tableau": "Activité manuelle | Ancrage 5 sens | Appel court | Changer de pièce | Rendez-vous « 10 min de souci »",
            "questions": [
              "« Quelle activité concrète arrive parfois à vous faire décrocher d'un scénario catastrophe ? »",
              "« Avez-vous une astuce personnelle pour remettre un souci “à demain 10 h” ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Micro-ancrage & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Expérimenter 1 minute de retour au présent concret.",
        "actions": [
          "Test optionnel de 30 secondes : repérer silencieusement 3 détails visuels + 2 sons dans la pièce + le contact des pieds au sol.",
          "Tour de table de sortie : « Quel coupe-circuit avez-vous envie de garder en tête ? »"
        ]
      }
    ]
  },
  {
    "id": "08_incertitude_imprevu",
    "numero": "08",
    "titre": "Vivre avec l'incertitude et les imprévus",
    "sousTitre": "Apprivoiser le besoin de tout anticiper et trouver des points fixes quand l'avenir est flou",
    "axe": "Émotions, pensées & charge mentale",
    "exposition": "Modéré",
    "expositionNiveau": "warn",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Groupe ouvert ou fermé · Anxiété généralisée, transitions de vie, reprise de projet",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Incertitude",
      "Contrôle",
      "Imprévu",
      "Anxiété",
      "Repères"
    ],
    "resume": "Explorer pourquoi le flou est si inconfortable pour le cerveau, repérer ce que coûte la recherche de certitude absolue, et distinguer ce qui dépend de nous de ce qui ne dépend pas de nous.",
    "chaineCausale": "Intolérance à l'incertitude ➔ sur-contrôle, vérifications ou évitement paralysant ➔ épuisement et frustration au moindre imprévu ➔ recentrage sur les repères stables et les marges d'action réelles.",
    "pontHdj": null,
    "phraseOuverture": "« Notre cerveau déteste le flou : quand il ne sait pas ce qui va arriver, il préfère parfois imaginer le pire plutôt que de rester dans le doute. Aujourd'hui on parle de notre rapport à l'imprévu et à l'incertitude. »",
    "briseGlace": "« Face à un imprévu banal (un train annulé, un rendez-vous décalé), vous êtes plutôt “plan B immédiat”, “blocage/panique” ou “on verra bien” ? »",
    "checklist": [
      "Dessiner deux cercles concentriques au tableau : « Ce qui dépend de moi (mes actions, mes choix) » et « Ce qui ne dépend pas de moi (météo, réactions des autres, imprévus) ».",
      "Prévoir des exemples quotidiens simples (attente d'une réponse administrative, changement d'horaire)."
    ],
    "varianteMediation": "Placer collectivement des situations du quotidien dans le cercle « dépend de moi », « influence partielle » ou « hors de mon contrôle ».",
    "objectifsTherapeutiques": [
      "Normaliser le malaise face au doute (mécanisme humain de sécurité).",
      "Repérer le coût énergétique du besoin de tout maîtriser à 100 %.",
      "Identifier des « ancres de stabilité » personnelles quand le contexte extérieur est incertain."
    ],
    "postureAnimateur": [
      "Valider que certaines incertitudes de vie (logement, emploi, santé, démarches MDPH/CPAM) sont objectivement stressantes — ne pas les minimiser en simple « problème de mental ».",
      "Rester pragmatique : qu'est-ce qui reste sous mon contrôle aujourd'hui malgré ce flou ?"
    ],
    "vigilances": [
      "Situations de précarité sociale ou d'attente administrative/médicale lourde : ne pas répondre par du lâcher-prise abstrait ; valider le poids réel et orienter vers l'assistante sociale ou l'équipe si besoin.",
      "Troubles du spectre autistique ou rigidité anxieuse forte : respecter que le besoin de prévisibilité est parfois un vrai besoin de sécurité sensorielle/cognitive, pas un défaut."
    ],
    "planB": "Partir d'un imprévu que quelqu'un a déjà réussi à traverser par le passé : « Comment avez-vous fait, au final, pour gérer ce changement inattendu ? »",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Entrer dans le thème de manière légère et concrète.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Notre cerveau déteste le flou : quand il ne sait pas ce qui va arriver, il préfère parfois imaginer le pire plutôt que de rester dans le doute. Aujourd'hui on parle de notre rapport à l'imprévu et à l'incertitude. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et dans la tête en ce moment : est-ce plutôt tranquille, préoccupé par ce qui va arriver, ou en train d'anticiper plusieurs scénarios ? … » « Et pour ouvrir notre échange en douceur : Face à un imprévu banal (un train annulé, un rendez-vous décalé), vous êtes plutôt “plan B immédiat”, “blocage/panique” ou “on verra bien” ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Pourquoi le doute pèse si lourd",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Explorer le lien entre incertitude, angoisse et conduites de contrôle.",
        "axes": [
          {
            "titre": "Axe A — Quand tout contrôler épuise",
            "tableau": "Flou ➔ besoin de certitude ➔ vérifications / réassurance / paralysie ➔ fatigue",
            "questions": [
              "« Dans quels domaines de votre vie l'incertitude est-elle la plus difficile à supporter ? »",
              "« Qu'est-ce qu'on fait parfois pour essayer de se rassurer… mais qui finit par fatiguer encore plus ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : trouver ses appuis dans le brouillard",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Clarifier sa zone d'action et identifier ses repères stables.",
        "axes": [
          {
            "titre": "Axe B — Les deux cercles de contrôle",
            "tableau": "Cercle intérieur : mes choix du jour | Cercle extérieur : ce que je ne maîtrise pas",
            "questions": [
              "« Dans une situation floue, qu'est-ce qui reste malgré tout entre vos mains aujourd'hui ? »",
              "« Avez-vous un souvenir d'un imprévu qui vous faisait très peur et que vous avez finalement traversé ? »"
            ]
          },
          {
            "titre": "Axe C — Mes points fixes personnels",
            "tableau": "Horaires repères | Lieux rassurants | Personnes ressources | Plan B simple",
            "questions": [
              "« Quand l'avenir est incertain, quels petits repères quotidiens vous aident à garder les pieds sur terre ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Clore en valorisant les capacités d'adaptation déjà existantes.",
        "actions": [
          "Rappeler : tolérer un peu d'incertitude ne veut pas dire tout subir, mais garder son énergie pour ce qui dépend de soi.",
          "Tour de table de sortie : « Quel point fixe vous aide le plus en ce moment ? »"
        ]
      }
    ]
  },
  {
    "id": "09_dire_non_poser_limites",
    "numero": "09",
    "titre": "Dire non et poser ses limites sans s'épuiser",
    "sousTitre": "Sortir de la sur-adaptation, oser refuser calmement et respecter sa propre jauge",
    "axe": "Relations, limites & regard des autres",
    "exposition": "Modéré",
    "expositionNiveau": "warn",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Groupe ouvert ou fermé · Très porteur en HDJ (relations familiales, amicales, travail)",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Limites",
      "Affirmation de soi",
      "Relations",
      "Culpabilité",
      "Communication"
    ],
    "resume": "Explorer pourquoi dire « non » déclenche tant de culpabilité ou de peur du conflit, voir comment dire « oui » à contrecœur abîme le lien, et partager des formulations simples et calmes.",
    "chaineCausale": "Peur de décevoir ou d'être rejeté ➔ dire oui contre ses propres besoins ➔ accumulation de fatigue et de ressentiment ➔ rupture ou explosion ➔ limite posée tôt, calmement et clairement.",
    "pontHdj": {
      "label": "🎬 Pont Docu-Débat #02 : Affirmation de soi (PsyKonaissance)",
      "url": "https://khalilou-59.github.io/docu-debats-hdj/"
    },
    "phraseOuverture": "« Dire oui quand on pense non, c'est souvent pour préserver la paix ou faire plaisir… mais à la fin, on se retrouve épuisé ou en colère. Aujourd'hui on parle de ce qui rend les limites si difficiles à poser — et comment les dire plus simplement. »",
    "briseGlace": "« Pour vous, dire non est plus difficile avec la famille, les amis, les collègues, ou des inconnus ? »",
    "checklist": [
      "Noter au tableau : « Dire non à une demande ≠ rejeter la personne ».",
      "Préparer 3 phrases-outils simples (ex : « J'ai besoin d'y réfléchir », « Aujourd'hui je ne peux pas, mais… », « Merci de penser à moi, je vais passer mon tour »)."
    ],
    "varianteMediation": "Proposer 2 ou 3 petites situations du quotidien (invitation quand on est épuisé, service demandé à la dernière minute) et chercher ensemble des formulations courtes sans justification interminable.",
    "objectifsTherapeutiques": [
      "Déconstruire le mythe que poser une limite = être égoïste ou agressif.",
      "Repérer les signes internes qu'on est en train de dépasser sa limite.",
      "Expérimenter l'idée du « non simple » (sans se justifier 10 minutes) et du « délai de réponse »."
    ],
    "postureAnimateur": [
      "Valoriser le « droit au délai » (« je te réponds demain »), souvent beaucoup plus accessible qu'un « non » immédiat.",
      "Rester attentif aux contextes réels de vulnérabilité (relation d'emprise ou asymétrie hiérarchique) où dire non n'est pas si simple."
    ],
    "vigilances": [
      "Contextes de violences conjugales, d'emprise familiale ou de harcèlement : ne jamais culpabiliser une personne qui n'arrive pas à dire non (« il suffisait de poser tes limites ») ; reconnaître que dans une relation toxique, la sécurité prime.",
      "Conflit actif entre deux participants ou avec un membre de l'équipe : ramener sur le principe général sans instruire un procès en groupe."
    ],
    "planB": "Si le groupe dit « moi je ne sais pas dire non » : explorer d'abord « comment réagissez-vous quand quelqu'un vous dit non calmement ? » — on réalise vite qu'on ne déteste pas l'autre pour autant.",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Entrer concrètement dans la diversité des contextes où l'on s'affirme plus ou moins.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Dire oui quand on pense non, c'est souvent pour préserver la paix ou faire plaisir… mais à la fin, on se retrouve épuisé ou en colère. Aujourd'hui on parle de ce qui rend les limites si difficiles à poser — et comment les dire plus simplement. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées aujourd'hui : plutôt disponible et posé, ou la tête un peu chargée par ce qu'on attend de vous ? … » « Et pour ouvrir notre échange en douceur : Pour vous, dire non est plus difficile avec la famille, les amis, les collègues, ou des inconnus ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Pourquoi on dit « oui » alors qu'on pense « non »",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Identifier les freins émotionnels (culpabilité, peur du rejet, peur du conflit).",
        "axes": [
          {
            "titre": "Axe A — Les coûts du « oui » forcé",
            "tableau": "Oui forcé ➔ fatigue + ressentiment ➔ retrait ou explosion (le lien s'abîme quand même)",
            "questions": [
              "« Qu'est-ce qu'on craint qu'il arrive si on dit non ? »",
              "« Que ressent-on après avoir accepté quelque chose alors qu'on n'avait plus d'énergie ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : poser une limite calme et claire",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Explorer des formulations réalistes et progressives.",
        "axes": [
          {
            "titre": "Axe B — Le délai de réponse et le « non » sans roman",
            "tableau": "« Je vérifie et je te redis » | « Je ne peux pas cette fois-ci » | Pas besoin de 10 excuses",
            "questions": [
              "« Est-ce plus facile pour vous de demander un temps de réflexion avant de répondre ? »",
              "« Quand quelqu'un vous dit non poliment, lui en voulez-vous vraiment ? Qu'est-ce qui rend un non acceptable ? »"
            ]
          },
          {
            "titre": "Axe C — Respecter ses propres limites aussi",
            "tableau": "Repérer sa jauge ➔ dire tôt plutôt que trop tard",
            "questions": [
              "« Quelle petite limite avez-vous déjà réussi à poser et dont vous avez été plutôt content après coup ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Clore sur le droit au respect mutuel et orienter vers le Docu-Débat #02 si intérêt.",
        "actions": [
          "Rappeler : dire non à une demande, c'est souvent dire oui à sa santé — et ça protège aussi la sincérité du lien.",
          "Tour de table de sortie : « Une formulation courte que vous aimeriez garder sous la main ? »"
        ]
      }
    ]
  },
  {
    "id": "10_parler_sante_mentale_autres",
    "numero": "10",
    "titre": "Parler (ou ne pas parler) de sa santé mentale aux autres",
    "sousTitre": "Naviguer entre secret pesant, peur du jugement et choix gradué de ce qu'on partage",
    "axe": "Relations, limites & regard des autres",
    "exposition": "Engageant",
    "expositionNiveau": "alert",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Groupe stabilisé · Très riche pour réduire l'autostigmatisation",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Stigmatisation",
      "Secret",
      "Entourage",
      "Travail",
      "Peur du rejet"
    ],
    "resume": "Aborder ouvertement le dilemme du dévoilement : que dire à la famille, aux amis, aux collègues ou aux voisins ? Réaffirmer le droit à la vie privée et construire des niveaux de réponse choisis.",
    "chaineCausale": "Peur du jugement / stigmatisation ➔ secret total isolant ou dévoilement brusque regretté ➔ vulnérabilité relationnelle ➔ construction d'un « curseur de partage » adapté à chaque interlocuteur.",
    "pontHdj": {
      "label": "🎬 Pont Docu-Débat #01 : La peur du rejet (PsykoCouac)",
      "url": "https://khalilou-59.github.io/docu-debats-hdj/"
    },
    "phraseOuverture": "« Quand on a une jambe cassée, tout le monde comprend sans qu'on ait besoin d'expliquer. Pour la santé mentale, c'est souvent plus délicat : on ne sait pas toujours quoi dire, à qui, ni jusqu'où. Aujourd'hui on partage nos expériences — sans aucune obligation de tout dire à tout le monde. »",
    "briseGlace": "« Face à la question banale “tu fais quoi de tes journées en ce moment ?”, qu'est-ce que ça vous fait à l'intérieur ? »",
    "checklist": [
      "Dessiner 3 cercles concentriques de confiance au tableau : « Cercle 1 : Connaissances / Travail » | « Cercle 2 : Amis / Famille élargie » | « Cercle 3 : Proches de confiance ».",
      "Rappeler explicitement en santé au travail qu'un employeur n'a jamais à connaître un diagnostic médical (secret médical)."
    ],
    "varianteMediation": "Atelier « 3 niveaux de phrase » au tableau : inventer collectivement 3 réponses toutes prêtes à « Comment ça va / tu fais quoi en ce moment ? » (niveau neutre, niveau sobre, niveau confiant).",
    "objectifsTherapeutiques": [
      "Légitimer le droit de ne PAS parler de sa santé mentale (ce n'est pas mentir, c'est protéger son intimité).",
      "Réduire la charge émotionnelle des questions sociales banales grâce à des phrases prêtes.",
      "Partager aussi les expériences positives de soutien inattendu."
    ],
    "postureAnimateur": [
      "Ne jamais pousser au dévoilement (« il faut assumer ») : le choix appartient à chaque personne selon la sécurité du contexte.",
      "Rappeler les repères juridiques simples au travail : arrêt maladie sans motif médical visible pour l'employeur ; médecine du travail soumise au secret médical."
    ],
    "vigilances": [
      "Blessures récentes de rejet familial ou professionnel : accueillir la douleur sans laisser le groupe s'enfermer dans « personne ne peut nous comprendre ».",
      "Idées de persécution / méfiance aiguë : éviter d'alimenter le registre « les autres nous espionnent/jugent tous » ; rester sur des choix pratiques de communication."
    ],
    "planB": "Si le sujet est trop vif sur le vécu personnel : passer par l'angle pratique des « phrases-boucliers » pour les repas de famille ou les rencontres dans la rue.",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Entrer par une situation que presque tout le monde a déjà vécue.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Quand on a une jambe cassée, tout le monde comprend sans qu'on ait besoin d'expliquer. Pour la santé mentale, c'est souvent plus délicat : on ne sait pas toujours quoi dire, à qui, ni jusqu'où. Aujourd'hui on partage nos expériences — sans aucune obligation de tout dire à tout le monde. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Insister sur la confidentialité absolue et le droit de ne partager que ce qu'on souhaite : ici non plus, personne n'est obligé de se dévoiler."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées en arrivant ici : plutôt serein, curieux, ou un peu sur la réserve ? … » « Et pour ouvrir notre échange en douceur : Face à la question banale “tu fais quoi de tes journées en ce moment ?”, qu'est-ce que ça vous fait à l'intérieur ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Entre poids du secret et peur du jugement",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Nommer le dilemme sans culpabiliser ni le silence ni le besoin de dire.",
        "axes": [
          {
            "titre": "Axe A — Tout taire vs trop en dire",
            "tableau": "Secret total ➔ isolement, fatigue du masque | Dévoilement trop rapide ➔ vulnérabilité",
            "questions": [
              "« Qu'est-ce qui est le plus fatigant : garder le silence ou expliquer ? »",
              "« Avez-vous déjà eu une bonne surprise en en parlant à quelqu'un — ou au contraire une déception ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : choisir son curseur selon les cercles",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Construire des réponses graduées et reprendre le contrôle de son récit.",
        "axes": [
          {
            "titre": "Axe B — Les 3 cercles de confiance",
            "tableau": "Cercle 1 (neutre) | Cercle 2 (sobre : « je prends soin de ma santé ») | Cercle 3 (partage choisi)",
            "questions": [
              "« Quelles phrases courtes et neutres vous mettent à l'aise avec des connaissances ou des collègues ? »",
              "« À quels signes sentez-vous qu'une personne est suffisamment fiable pour en savoir un peu plus ? »"
            ]
          },
          {
            "titre": "Axe C — Protéger son intimité sans culpabiliser",
            "tableau": "Vie privée ≠ mensonge | Secret médical au travail",
            "questions": [
              "« Est-ce que se dire “je n'ai pas à tout raconter à tout le monde” enlève un peu de pression ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Repartir avec des phrases prêtes et un sentiment de maîtrise.",
        "actions": [
          "Synthèse : chacun choisit le curseur, le moment et les mots ; ne pas tout dire est un droit.",
          "Tour de table de sortie : « Une phrase-bouclier ou une idée que vous gardez pour la prochaine fois ? »"
        ]
      }
    ]
  },
  {
    "id": "11_solitude_subie_choisie",
    "numero": "11",
    "titre": "Solitude subie vs solitude choisie",
    "sousTitre": "Comprendre le cercle de l'isolement et réapprendre à doser le lien social à son rythme",
    "axe": "Relations, limites & regard des autres",
    "exposition": "Modéré",
    "expositionNiveau": "warn",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Groupe ouvert ou fermé · Très pertinent en réhabilitation psychosociale / HDJ",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Solitude",
      "Isolement",
      "Lien social",
      "Rythme",
      "Appartenance"
    ],
    "resume": "Différencier la solitude choisie (qui recharge) de l'isolement subi (qui pèse), comprendre comment le retrait protecteur peut devenir un piège, et imaginer des contacts sociaux « basse pression ».",
    "chaineCausale": "Fatigue ou peur du regard ➔ retrait temporaire protecteur ➔ désentraînement social et perte de confiance ➔ isolement subi qui renforce la tristesse ➔ réintroduction de micro-liens dosés.",
    "pontHdj": null,
    "phraseOuverture": "« Être seul ne veut pas toujours dire se sentir seul — et on peut aussi se sentir très seul au milieu d'une foule. Aujourd'hui on explore la frontière entre le calme qui ressource et la solitude qui pèse. »",
    "briseGlace": "« Sur une échelle imaginaire entre “besoin de bulle seul” et “besoin de compagnie”, où vous sentez-vous le plus souvent ces temps-ci ? »",
    "checklist": [
      "Tracer au tableau : « Solitude choisie (bulle) » vs « Solitude subie (isolement) ».",
      "Avoir en tête des ressources locales de lien sans pression (GEM, médiathèque, activités HDJ, associations de quartier)."
    ],
    "varianteMediation": "Lister collectivement des « liens basse pression » (où l'on peut côtoyer des gens sans devoir tenir une grande conversation : boulangerie, bibliothèque, promenade, atelier, café court).",
    "objectifsTherapeutiques": [
      "Réhabiliter le besoin légitime d'être seul pour se recharger (notamment en cas d'hypersensibilité ou de fatigabilité).",
      "Repérer le point de bascule où le repli commence à isoler et à nourrir l'angoisse.",
      "Imaginer des formats de contact progressifs et réalistes."
    ],
    "postureAnimateur": [
      "Reconnaître que le groupe de parole lui-même est déjà une forme concrète de lien sécurisé.",
      "Éviter les conseils simplistes (« inscris-toi dans un club ! ») qui paraissent infranchissables en cas d'anxiété sociale."
    ],
    "vigilances": [
      "Grand isolement social ou deuil récent : accueillir l'émotion sans minimiser ; repérer les risques d'isolement extrême le week-end pour un relais d'équipe (infirmier référent, assistante sociale, GEM).",
      "Comparaison douloureuse entre participants entourés et participants très isolés ➔ rappeler qu'on peut se sentir seul même entouré, et centrer sur le vécu interne."
    ],
    "planB": "Demander : « Qu'est-ce qui fait qu'un contact avec quelqu'un vous épuise, alors qu'un autre contact vous laisse plutôt bien ? » (déplace la discussion de la quantité vers la qualité du lien).",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Nuancer dès le début le mot « solitude ».",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Être seul ne veut pas toujours dire se sentir seul — et on peut aussi se sentir très seul au milieu d'une foule. Aujourd'hui on explore la frontière entre le calme qui ressource et la solitude qui pèse. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées aujourd'hui : plutôt calme, tourné vers l'intérieur, ou avec envie d'échanger un peu ? … » « Et pour ouvrir notre échange en douceur : Sur une échelle imaginaire entre “besoin de bulle seul” et “besoin de compagnie”, où vous sentez-vous le plus souvent ces temps-ci ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. La bulle qui protège vs le mur qui isole",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Identifier le point de bascule personnel entre repos seul et isolement pesant.",
        "axes": [
          {
            "titre": "Axe A — Reconnaître la bascule",
            "tableau": "1 jour seul = recharge | 1 semaine sans parler à personne = plus dur de ressortir",
            "questions": [
              "« À quel signe remarquez-vous qu'être seul ne vous repose plus, mais commence à vous peser ? »",
              "« Pourquoi est-il souvent plus difficile de reprendre contact après s'être isolé un moment ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : doser le lien à sa taille",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Trouver des façons douces et réalistes de rester relié sans s'épuiser.",
        "axes": [
          {
            "titre": "Axe B — Les « liens basse pression »",
            "tableau": "Un SMS court | Dire bonjour au commerçant | Café de 30 min avec heure de fin | Lieux tiers (médiathèque, GEM)",
            "questions": [
              "« Quel type de contact demande peu d'énergie mais vous fait quand même sentir relié au monde ? »",
              "« Est-ce que fixer une durée à l'avance (“je passe 30 minutes”) rend une sortie plus facile ? »"
            ]
          },
          {
            "titre": "Axe C — Préserver aussi sa bulle",
            "tableau": "Se ressourcer seul sans culpabiliser ➔ revenir plus disponible vers les autres",
            "questions": [
              "« Comment expliquer simplement à un proche qu'on a besoin de calme sans qu'il le prenne comme un rejet ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Clore sur le sentiment de lien vécu ici et maintenant.",
        "actions": [
          "Rappeler : la solitude choisie est une ressource ; contre la solitude subie, les petits liens basse pression sont de vrais tremplins.",
          "Tour de table de sortie : « Quel petit contact simple ou quel temps de bulle vous ferait du bien cette semaine ? »"
        ]
      }
    ]
  },
  {
    "id": "12_proches_veulent_aider",
    "numero": "12",
    "titre": "Quand les proches veulent aider… mais ne savent pas comment faire",
    "sousTitre": "Décoder les maladresses de l'entourage et formuler un besoin simple et concret",
    "axe": "Relations, limites & regard des autres",
    "exposition": "Modéré",
    "expositionNiveau": "warn",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Groupe ouvert ou fermé · Relations familiales, conjugales et amicales",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Proches",
      "Famille",
      "Communication",
      "Maladresses",
      "Besoin d'aide"
    ],
    "resume": "Mettre des mots sur les phrases maladroites qui blessent (« secoue-toi », « tu as tout pour être heureux »), comprendre parfois l'impuissance derrière elles, et s'entraîner à dire clairement ce qui aide vraiment.",
    "chaineCausale": "Incompréhension ou impuissance des proches ➔ conseils maladroits ou surprotection ➔ sentiment de ne pas être entendu et repli ➔ formulation d'un « mode d'emploi » simple de ce qui aide.",
    "pontHdj": null,
    "phraseOuverture": "« Quand on ne va pas bien, nos proches veulent parfois tellement nous aider qu'ils nous lancent des phrases qui font mal — ou alors ils n'osent plus rien dire du tout. Aujourd'hui on parle de ce qui nous agace, mais surtout de ce qui nous aide vraiment de la part de notre entourage. »",
    "briseGlace": "« Quelle est la phrase “bien intentionnée” mais maladroite que vous avez déjà entendue trop souvent ? »",
    "checklist": [
      "Tableau en 2 colonnes : « Ce qui n'aide pas (même partant d'une bonne intention) » | « Ce qui aide vraiment (mon mode d'emploi) ».",
      "Veiller à équilibrer le temps entre « ce qui agace » et « ce dont j'ai besoin »."
    ],
    "varianteMediation": "Construire un « petit guide à l'usage de nos proches » en 5 points concrets sur le paperboard (ex : écouter sans chercher tout de suite une solution, proposer sans insister).",
    "objectifsTherapeutiques": [
      "Décharger la frustration face aux incompréhensions dans un espace bienveillant.",
      "Distinguer parfois la maladresse (liée à la peur ou à l'impuissance du proche) de la malveillance.",
      "Apprendre à préciser si on a besoin d'écoute, de distraction ou d'aide pratique."
    ],
    "postureAnimateur": [
      "Ne pas transformer la séance en procès unilatéral des familles, ni excuser systématiquement des comportements réellement blessants.",
      "Proposer la distinction très pratique des 3 demandes : « Là j'ai besoin que tu m'écoutes / qu'on se change les idées / que tu m'aides à trouver une solution. »"
    ],
    "vigilances": [
      "Conflits familiaux graves, rupture familiale ou maltraitance : rappeler que tout le monde n'a pas de proches bienveillants et valider que certains liens demandent d'abord de se protéger.",
      "Garde-fou contre la généralisation (« les autres sont tous égoïstes ») : ouvrir sur « y a-t-il déjà eu un geste simple de quelqu'un qui vous a fait du bien ? »."
    ],
    "planB": "Si plusieurs participants n'ont pas de famille présente : élargir explicitement le mot « proches » aux amis, voisins, pairs ou soignants.",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Libérer la parole avec un peu de complicité et de reconnaissance mutuelle.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Quand on ne va pas bien, nos proches veulent parfois tellement nous aider qu'ils nous lancent des phrases qui font mal — ou alors ils n'osent plus rien dire du tout. Aujourd'hui on parle de ce qui nous agace, mais surtout de ce qui nous aide vraiment de la part de notre entourage. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et dans la tête en arrivant ici : plutôt apaisé, fatigué, ou occupé par des échanges récents avec l'entourage ? … » « Et pour ouvrir notre échange en douceur : Quelle est la phrase “bien intentionnée” mais maladroite que vous avez déjà entendue trop souvent ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Pourquoi c'est si dur de se comprendre ?",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Explorer le décalage entre ce qu'on vit à l'intérieur et ce que l'entourage imagine.",
        "axes": [
          {
            "titre": "Axe A — Entre minimisation et surprotection",
            "tableau": "« Secoue-toi » (minimise) ↔ « Ne fais rien, repose-toi » (infantilise)",
            "questions": [
              "« Entre ceux qui minimisent (“ça va passer”) et ceux qui s'inquiètent trop, qu'est-ce qui est le plus difficile à vivre pour vous ? »",
              "« Qu'est-ce qui se cache parfois derrière les conseils rapides d'un proche ? (peur, impuissance, envie de bien faire ?) »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : écrire son petit mode d'emploi",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Passer du constat frustrant à des demandes simples et actionnables.",
        "axes": [
          {
            "titre": "Axe B — Écoute, distraction ou solution ?",
            "tableau": "Préciser son besoin : « J'ai juste besoin que tu m'écoutes » / « Change-moi les idées » / « Aide-moi à faire... »",
            "questions": [
              "« Quand vous allez mal, qu'est-ce qui vous aide le plus : qu'on vous écoute sans conseiller, qu'on parle d'autre chose, ou qu'on vous donne un coup de main concret ? »",
              "« Comment dire gentiment à quelqu'un : “merci, mais là je n'ai pas besoin de conseil, juste de ta présence” ? »"
            ]
          },
          {
            "titre": "Axe C — Les petits gestes qui font mouche",
            "tableau": "Un message « je pense à toi, pas besoin de répondre » | Une balade | Un plat partagé",
            "questions": [
              "« Quel geste tout simple d'un proche (ou d'un pair) vous a déjà vraiment aidé dans un moment difficile ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Clore sur le pouvoir d'exprimer clairement un besoin simple.",
        "actions": [
          "Relire le « petit guide des gestes qui aident » écrit au tableau.",
          "Tour de table de sortie : « Quel besoin simple auriez-vous envie d'oser formuler la prochaine fois ? »"
        ]
      }
    ]
  },
  {
    "id": "13_travail_arret_reprise",
    "numero": "13",
    "titre": "Arrêt de travail, reprise ou reconversion : retrouver sa place",
    "sousTitre": "Mettre des mots sur le rapport au travail, la perte de rôle social et les étapes de reprise",
    "axe": "Travail, identité & rétablissement",
    "exposition": "Engageant",
    "expositionNiveau": "alert",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Groupe adulte en âge de travailler · Arrêt maladie, burn-out, invalidité, projet pro",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Travail",
      "Arrêt maladie",
      "Reprise",
      "Identité",
      "Santé au travail"
    ],
    "resume": "Aborder un sujet central et souvent tabou : comment vit-on l'arrêt de travail, la peur de reprendre ou de rechuter, la question de sa valeur personnelle hors emploi, et les étapes réalistes possibles.",
    "chaineCausale": "Rupture professionnelle / arrêt prolongé ➔ atteinte de l'identité sociale et peur du regard/rechute ➔ évitement ou précipitation à reprendre trop vite ➔ partage des vécus et repérage des dispositifs d'appui gradués.",
    "pontHdj": null,
    "phraseOuverture": "« Dans notre société, la première question qu'on pose à quelqu'un c'est “qu'est-ce que tu fais dans la vie ?”. Quand on est en arrêt, en reconversion ou sans emploi pour raisons de santé, cette question touche vite l'identité. Aujourd'hui on en parle librement, sans pression. »",
    "briseGlace": "« Aujourd'hui, le mot “travail” évoque plutôt chez vous de l'envie, de l'appréhension, du soulagement d'en être loin, ou un mélange des trois ? »",
    "checklist": [
      "Connaître les repères factuels de base en santé au travail (visite de pré-reprise avec le médecin du travail, temps partiel thérapeutique, RQTH, Cap Emploi, assistante sociale) sans transformer le groupe en guichet administratif.",
      "Tableau avec 2 axes : « Ce que le travail m'apporte / m'a coûté » et « Mes repères pour la suite »."
    ],
    "varianteMediation": "Proposer de lister au tableau toutes les façons d'avoir « une place utile ou du sens » dans la semaine, avec ou sans emploi salarié (bénévolat, création, entraide, soin de soi).",
    "objectifsTherapeutiques": [
      "Dissocier sa valeur d'être humain de son statut professionnel actuel.",
      "Exprimer les ambivalences face à la reprise (envie de retrouver un rythme vs peur de rechuter ou du regard des collègues).",
      "Informer sobrement qu'une reprise ne se fait pas forcément « du jour au lendemain à 100 % »."
    ],
    "postureAnimateur": [
      "Rester strictement dans le soutien clinique : ne jamais donner de conseil juridique prud'homal ni trancher sur l'aptitude médicale ; orienter vers le médecin du travail ou l'assistante sociale.",
      "Inclure explicitement les personnes en invalidité, au chômage longue durée ou sans projet d'emploi immédiat pour éviter tout sentiment d'exclusion."
    ],
    "vigilances": [
      "Vécu de harcèlement moral, burn-out sévère ou licenciement traumatique : contenir le récit détaillé des conflits d'entreprise pour éviter la montée de colère/détresse collective ; recentrer sur « comment protéger sa santé aujourd'hui ».",
      "Pression financière réelle : valider que l'inquiétude matérielle est légitime et orienter vers le service social si besoin."
    ],
    "planB": "Si certains participants ne travaillent pas depuis longtemps : élargir la question à « Qu'est-ce qui donne du rythme, une place et du sens à vos semaines aujourd'hui ? ».",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Accueillir toutes les situations (arrêt, reprise, reconversion, invalidité, recherche) à égalité.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Dans notre société, la première question qu'on pose à quelqu'un c'est “qu'est-ce que tu fais dans la vie ?”. Quand on est en arrêt, en reconversion ou sans emploi pour raisons de santé, cette question touche vite l'identité. Aujourd'hui on en parle librement, sans pression. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées aujourd'hui : plutôt tranquille, ou avec pas mal de questions en tête sur la suite ? … » « Et pour ouvrir notre échange en douceur : Aujourd'hui, le mot “travail” évoque plutôt chez vous de l'envie, de l'appréhension, du soulagement d'en être loin, ou un mélange des trois ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Identité et arrêt : qui suis-je sans mon poste ?",
        "temps60": "10 – 26 min (16 min)",
        "temps45": "07 – 19 min (12 min)",
        "objectif": "Mettre des mots sur le vide, la culpabilité ou le soulagement liés à l'arrêt.",
        "axes": [
          {
            "titre": "Axe A — Plus grand que son métier",
            "tableau": "Mon métier = 1 casquette parmi d'autres (pas toute ma valeur)",
            "questions": [
              "« Comment vivez-vous le fait de ne pas travailler en ce moment (ou d'avoir dû ralentir) ? »",
              "« Qu'est-ce qui vous manque le plus dans le travail… et qu'est-ce qui ne vous manque pas du tout ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : préparer la suite à son rythme",
        "temps60": "26 – 48 min (22 min)",
        "temps45": "19 – 37 min (18 min)",
        "objectif": "Identifier ses conditions de sécurité et les étapes progressives possibles.",
        "axes": [
          {
            "titre": "Axe B — Peur de reprendre trop vite ou de ne jamais reprendre",
            "tableau": "Reprise brutale ➔ risque d'épuisement | Étapes graduées (pré-reprise, mi-temps thérapeutique, aménagements)",
            "questions": [
              "« Quelles seraient vos conditions indispensables pour qu'une activité ou une reprise reste compatible avec votre santé ? »",
              "« Qu'est-ce qui vous inquiète le plus face au regard des collègues ou d'un futur employeur ? »"
            ]
          },
          {
            "titre": "Axe C — Trouver sa place dès aujourd'hui",
            "tableau": "Rythme + utilité + lien (soins, entraide, projets personnels, bénévolat, formation)",
            "questions": [
              "« Sans attendre d'être “à 100 %”, qu'est-ce qui vous donne déjà le sentiment d'avoir une place utile aujourd'hui ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Repartir avec des repères réalistes et les bons relais si besoin.",
        "actions": [
          "Rappeler les relais concrets existants (médecin du travail en visite de pré-reprise, assistante sociale, référent parcours) sans pousser.",
          "Tour de table de sortie : « Quel petit pas réaliste ou quelle idée rassurante gardez-vous ? »"
        ]
      }
    ]
  },
  {
    "id": "14_se_retablir_sens",
    "numero": "14",
    "titre": "Se rétablir, ça veut dire quoi pour moi ?",
    "sousTitre": "Passer de l'attente d'une « guérison parfaite » à une vie choisie, avec ses valeurs et son rythme",
    "axe": "Travail, identité & rétablissement",
    "exposition": "Engageant",
    "expositionNiveau": "alert",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Groupe ouvert ou fermé · Philosophie du rétablissement et réhabilitation psychosociale",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Rétablissement",
      "Espoir",
      "Valeurs",
      "Identité",
      "Sens"
    ],
    "resume": "Explorer ensemble la notion de rétablissement personnel : avancer ne veut pas forcément dire effacer toute vulnérabilité ni redevenir « exactement comme avant », mais reprendre les commandes de ce qui compte pour soi.",
    "chaineCausale": "Attente binaire « soit je suis guéri à 100 % comme avant, soit j'ai échoué » ➔ découragement au moindre coup de mou ➔ redéfinition personnelle du rétablissement (trajectoire non linéaire, valeurs, pouvoir d'agir).",
    "pontHdj": null,
    "phraseOuverture": "« On parle souvent de “guérison” comme d'un retour à l'identique, comme si rien ne s'était passé. En santé mentale, on parle aussi de “rétablissement” : construire une vie qui a du sens pour soi, même avec des fragilités ou des hauts et des bas. Pour vous, ça ressemble à quoi, aller mieux ? »",
    "briseGlace": "« Si le rétablissement était un chemin, ressemblerait-il plutôt à une ligne droite, une route de montagne avec des virages, ou un sentier à inventer ? »",
    "checklist": [
      "Dessiner au tableau une ligne qui monte en zigzags (hauts, paliers, creux, reprises) pour déculpabiliser les fluctuations.",
      "Préparer quelques mots-valeurs si le groupe a besoin de supports (liberté, calme, lien, créativité, autonomie, humour, nature)."
    ],
    "varianteMediation": "Photolangage ou choix d'un mot-valeur : « Quelle boussole aimeriez-vous suivre dans les 6 prochains mois, même à tout petits pas ? »",
    "objectifsTherapeutiques": [
      "Déculpabiliser les fluctuations (un coup de mou n'efface pas tout le chemin parcouru).",
      "Différencier rétablissement clinique (symptômes) et rétablissement personnel (sens, espoir, autonomie).",
      "Aider chacun à définir ses propres critères de progrès plutôt que ceux des autres."
    ],
    "postureAnimateur": [
      "Adopter une posture authentiquement horizontale : chaque patient est l'expert de ce qui donne du sens à sa vie.",
      "Accueillir le scepticisme (« moi je n'y crois plus ») sans forcer l'optimisme ; laisser les pairs témoigner de leurs propres petites avancées."
    ],
    "vigilances": [
      "Désespoir profond ou perte de sens majeure : ne jamais répondre par des slogans optimistes ; accueillir le découragement et évaluer en individuel si idées suicidaires sous-jacentes.",
      "Deuil de la vie « d'avant » : reconnaître que renoncer à l'idée de redevenir exactement comme avant peut être triste avant d'être libérateur."
    ],
    "planB": "Si la question « quel est le sens de ma vie » paraît trop vaste ou vertigineuse : la ramener à une échelle très concrète : « À quel petit signe concret remarquez-vous qu'une semaine a été un peu meilleure qu'une autre ? »",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Sortir dès le départ de l'illusion de la progression en ligne droite.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. On parle souvent de “guérison” comme d'un retour à l'identique, comme si rien ne s'était passé. En santé mentale, on parle aussi de “rétablissement” : construire une vie qui a du sens pour soi, même avec des fragilités ou des hauts et des bas. Pour vous, ça ressemble à quoi, aller mieux ? »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et dans la tête en ce moment : plutôt curieux, un peu sceptique, fatigué ou plein de questions ? … » « Et pour ouvrir notre échange en douceur : Si le rétablissement était un chemin, ressemblerait-il plutôt à une ligne droite, une route de montagne avec des virages, ou un sentier à inventer ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Redevenir « comme avant » ou avancer autrement ?",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Mettre des mots sur le rapport au passé et aux attentes parfois trop exigeantes.",
        "axes": [
          {
            "titre": "Axe A — Les pièges du « comme avant »",
            "tableau": "Attendre 0 symptôme pour vivre ➔ vie mise sur pause | Vivre avec des appuis ➔ mouvement possible",
            "questions": [
              "« Est-ce que vouloir redevenir exactement “comme avant” vous aide, ou est-ce que ça vous met parfois la pression ? »",
              "« Quand il y a un coup de mou après une bonne période, comment éviter de croire qu'on est “revenu à zéro” ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : mes critères à moi",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Identifier des signes concrets de mieux-être et des valeurs boussoles.",
        "axes": [
          {
            "titre": "Axe B — À quoi je vois que j'avance ?",
            "tableau": "Récupérer plus vite après un creux | Oser demander de l'aide | Retrouver un petit goût pour quelque chose",
            "questions": [
              "« À quel petit signe très concret remarquez-vous que vous allez un peu mieux, même si tout n'est pas réglé ? »",
              "« Qu'est-ce qui compte vraiment pour vous aujourd'hui (calme, lien, créativité, autonomie, nature...) ? »"
            ]
          },
          {
            "titre": "Axe C — Ce qui nourrit l'espoir",
            "tableau": "Pairs | Petites victoires | Lieux ressources | Projets à petite échelle",
            "questions": [
              "« Qu'est-ce qui vous aide à garder une petite étincelle d'espoir dans les périodes grises ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Clore sur une perspective réaliste, digne et porteuse.",
        "actions": [
          "Rappeler : un palier ou un creux fait partie du chemin, il n'efface rien de ce qui a été construit.",
          "Tour de table de sortie : « Un mot qui représente, pour vous aujourd'hui, “avancer à mon rythme” ? »"
        ]
      }
    ]
  },
  {
    "id": "15_voyants_orange_secours",
    "numero": "15",
    "titre": "Mes voyants orange et ma boîte à outils de secours",
    "sousTitre": "Repérer ses signaux d'alerte précoces et préparer ses appuis avant que la crise n'arrive",
    "axe": "Travail, identité & rétablissement",
    "exposition": "Engageant",
    "expositionNiveau": "alert",
    "vigilance": "Modéré",
    "vigilanceNiveau": "warn",
    "publicIdeal": "Groupe stabilisé · Prévention de la rechute, plan de crise conjoint / plan de sécurité",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Signaux précoces",
      "Crise",
      "Prévention",
      "Ressources",
      "Autonomie"
    ],
    "resume": "Travailler à froid — quand on a les idées claires — sur les « voyants orange » propres à chacun (sommeil, irritabilité, isolement, dépenses, pensées qui s'accélèrent) et sur les appuis concrets à activer tôt.",
    "chaineCausale": "Ignorance ou banalisation des prodromes ➔ arrivée brutale en « voyant rouge » (crise aiguë) ➔ perte de marge de manœuvre ➔ repérage en amont des voyants orange + plan d'action prêt à l'avance.",
    "pontHdj": null,
    "phraseOuverture": "« On ne lit pas la notice de l'extincteur quand la cuisine est déjà en feu. Aujourd'hui, tranquillement et à froid, on échange sur nos “voyants orange” — ces petits signes qui montrent que ça commence à tanguer — et sur ce qui aide à réagir avant le voyant rouge. »",
    "briseGlace": "« Chez vous, qui remarque en premier que vous commencez à fatiguer ou à vous tendre : vous-même, votre sommeil, ou un proche ? »",
    "checklist": [
      "Dessiner un feu tricolore au tableau : 🟢 Zone stable | 🟠 Voyants orange (signes précoces) | 🔴 Zone de crise (qui appeler).",
      "Prévoir des fiches cartonnées format poche (optionnelles) pour que ceux qui le souhaitent puissent noter 3 voyants + 3 appuis + 2 numéros utiles (dont HDJ et 3114)."
    ],
    "varianteMediation": "Remplissage facultatif et strictement personnel (non ramassé) d'une petite carte « Ma boîte à outils orange » que chacun garde dans son portefeuille ou son téléphone.",
    "objectifsTherapeutiques": [
      "Passer d'une crise subie par surprise à un repérage actif de ses signaux personnels.",
      "Clarifier la différence entre ressources internes (seul) et ressources externes (qui contacter).",
      "Normaliser le fait de demander de l'aide tôt (c'est une compétence, pas un échec)."
    ],
    "postureAnimateur": [
      "Insister sur le fait qu'on travaille « à froid » pour se protéger, pas pour se surveiller avec angoisse.",
      "Avoir les numéros d'urgence locaux et le 3114 (numéro national de prévention du suicide, 24h/24) disponibles clairement sans dramatiser."
    ],
    "vigilances": [
      "Éviter absolument les récits détaillés de passages à l'acte suicidaires ou de crises violentes (risque de contagion / réactivation traumatique) ➔ recadrer vite sur « qu'est-ce qui avait précédé la crise, 2 ou 3 jours avant ? ».",
      "Si un participant signale qu'il est actuellement en « voyant rouge » ➔ accueillir calmement, ne pas le laisser seul à la sortie et assurer immédiatement une évaluation clinique individuelle."
    ],
    "planB": "Si la notion de « crise » fait peur : utiliser la métaphore météo (« brise ➔ vent fort ➔ tempête : que ferme-t-on quand le vent commence à se lever ? »).",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Cadrer le travail « à froid » et empêcher le récit cru des crises aiguës.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. On ne lit pas la notice de l'extincteur quand la cuisine est déjà en feu. Aujourd'hui, tranquillement et à froid, on échange sur nos “voyants orange” — ces petits signes qui montrent que ça commence à tanguer — et sur ce qui aide à réagir avant le voyant rouge. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ajouter une précision sécurisante : on travaille à froid sur les signes d'avant (voyants orange) et les appuis, sans entrer dans les détails crus de crises graves ou de passages à l'acte."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées aujourd'hui : est-ce plutôt clair et posé, un peu encombré, ou plutôt en zone orange ? … » « Et pour ouvrir notre échange en douceur : Chez vous, qui remarque en premier que vous commencez à fatiguer ou à vous tendre : vous-même, votre sommeil, ou un proche ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Identifier ses « voyants orange »",
        "temps60": "10 – 25 min (15 min)",
        "temps45": "07 – 18 min (11 min)",
        "objectif": "Explorer la grande variété des signes précoces (corps, sommeil, pensées, comportements).",
        "axes": [
          {
            "titre": "Axe A — Mes premiers signaux avant le rouge",
            "tableau": "Sommeil qui bouge | Moins de réponses aux messages | Irritabilité | Pensées plus rapides ou plus noires | Négliger les repas",
            "questions": [
              "« Quels sont les 2 ou 3 petits changements qui reviennent souvent chez vous quand une période difficile se prépare ? »",
              "« Est-ce que certains signaux sont plus faciles à voir par un proche ou un soignant que par soi-même ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : ma boîte à outils en 2 étages",
        "temps60": "25 – 48 min (23 min)",
        "temps45": "18 – 37 min (19 min)",
        "objectif": "Préparer des actions simples à activer dès l'orange, puis les relais en cas de rouge.",
        "axes": [
          {
            "titre": "Axe B — Étage 1 : ce que je peux activer seul dès l'orange",
            "tableau": "Alléger l'agenda | Protéger le sommeil | Limiter l'alcool/les écrans | Appliquer un geste d'ancrage",
            "questions": [
              "« Dès que vous repérez un voyant orange, quelle petite action arrive à freiner la pente ? »"
            ]
          },
          {
            "titre": "Axe C — Étage 2 : oser activer ses relais externes",
            "tableau": "Un proche prévenu à l'avance | HDJ / CMP / Médecin | 3114 / Urgences si besoin",
            "questions": [
              "« Qu'est-ce qui freine parfois le fait d'appeler à l'aide quand on est déjà dans l'orange ? »",
              "« Comment se faciliter la tâche à l'avance (numéros enregistrés, message pré-écrit, personne de confiance) ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Carte personnelle (optionnelle) & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Repartir muni de ressources concrètes et rassurantes.",
        "actions": [
          "Laisser 3 minutes calmes (optionnel) pour noter sur sa carte personnelle 2 voyants orange + 2 appuis.",
          "Rappeler les horaires de joignabilité de l'HDJ et le 3114.",
          "Tour de table de sortie : « Quel outil ou quel appui vous rassure le plus aujourd'hui ? »"
        ]
      }
    ]
  },
  {
    "id": "16_vecu_soins_traitements",
    "numero": "16",
    "titre": "Mon vécu des soins et des traitements : entre aide, contraintes et doutes",
    "sousTitre": "Offrir un espace libre et sans jugement pour parler de son rapport aux soins, sans conseil médical entre pairs",
    "axe": "Travail, identité & rétablissement",
    "exposition": "Engageant",
    "expositionNiveau": "alert",
    "vigilance": "Élevé",
    "vigilanceNiveau": "alert",
    "publicIdeal": "Patients suivis en HDJ / psychiatrie · Complémentaire à l'ETP Médicaments",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Soins",
      "Traitements",
      "Ambivalence",
      "Alliance",
      "Autonomie"
    ],
    "resume": "Parler ouvertement de l'ambivalence fréquente face aux soins et aux médicaments (soulagement, effets indésirables, peur de la dépendance, lassitude des rendez-vous) pour sortir du silence qui mène aux arrêts brutaux.",
    "chaineCausale": "Doutes ou effets gênants non exprimés par peur de décevoir le soignant ➔ isolement décisionnel et arrêt brutal/inobservance ➔ rebond symptomatique ou rechute ➔ parole libre déculpabilisée qui renforce le dialogue avec le prescripteur.",
    "pontHdj": {
      "label": "🛡️ Pont ETP : Atelier Médicaments psychotropes & Observance",
      "url": "https://khalilou-59.github.io/etp-hdj/"
    },
    "phraseOuverture": "« Prendre un traitement ou venir en soins régulièrement, ce n'est presque jamais tout blanc ou tout noir : ça peut aider, et en même temps agacer, fatiguer ou poser des questions. Ici, on ne donne aucun avis médical sur les ordonnances, mais on peut parler librement de ce qu'on ressent face à tout ça. »",
    "briseGlace": "« Si votre rapport actuel aux soins était une image (une béquille, une ceinture de sécurité, un sac à dos lourd, un parapluie…), laquelle vous parlerait le plus ? »",
    "checklist": [
      "Poser très clairement la règle : « On parle de son vécu, jamais de la dose ou du médicament qu'un autre devrait prendre ou arrêter. »",
      "Avoir sous la main l'info des ateliers ETP Médicaments pour orienter les questions techniques/pharmacologiques."
    ],
    "varianteMediation": "Deux colonnes au tableau : « Ce qui m'aide dans mon parcours de soins » | « Ce qui est contraignant ou me questionne » + une 3e colonne « Une question que j'aimerais oser poser à mon médecin ».",
    "objectifsTherapeutiques": [
      "Légitimer l'ambivalence envers les traitements et les soins (en parler évite les décisions solitaires à risque).",
      "Renforcer la posture de partenaire actif (préparer ses questions avant une consultation).",
      "Réduire la honte associée au fait de « prendre des médicaments pour le psychisme »."
    ],
    "postureAnimateur": [
      "Posture non défensive absolue : accueillir les critiques ou la lassitude envers les soins sans se justifier ni faire la morale.",
      "Couper court immédiatement — mais gentiment — à tout conseil de posologie ou d'arrêt entre participants."
    ],
    "vigilances": [
      "RISQUE ÉLEVÉ — Effet d'entraînement vers l'arrêt brutal d'un traitement : si un participant dit « moi j'ai tout arrêté d'un coup et ça va super », recadrer calmement que chaque corps et chaque molécule réagissent différemment et qu'un changement se discute toujours avec le prescripteur.",
      "Questions pharmacologiques précises (effets indésirables, interactions, grossesse, sevrage) ➔ ne pas improviser en groupe de parole ; noter la question pour le médecin ou l'atelier ETP dédié.",
      "Méfiance ou vécu douloureux d'hospitalisations sous contrainte passées ➔ accueillir l'émotion brièvement et recentrer sur « qu'est-ce qui vous aide aujourd'hui à vous sentir respecté dans vos soins ? »."
    ],
    "planB": "Si le groupe dérive trop sur les noms de médicaments et leurs effets : recentrer immédiatement sur le vécu relationnel (« Comment faites-vous pour oser dire à votre médecin qu'un traitement vous gêne ? »).",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Garantir la sécurité médicale et autoriser la sincérité sans tabou.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Prendre un traitement ou venir en soins régulièrement, ce n'est presque jamais tout blanc ou tout noir : ça peut aider, et en même temps agacer, fatiguer ou poser des questions. Ici, on ne donne aucun avis médical sur les ordonnances, mais on peut parler librement de ce qu'on ressent face à tout ça. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "INSISTER FERMEMENT sur la règle 4 : ici on peut exprimer librement ses doutes, ses contraintes ou ce qui aide, mais zéro conseil d'arrêt ou de changement de dose entre participants — tout ajustement se voit avec le prescripteur."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées en arrivant ici : plutôt ouvert, fatigué, ou avec des questions qui tournent autour du suivi ? … » « Et pour ouvrir notre échange en douceur : Si votre rapport actuel aux soins était une image (une béquille, une ceinture de sécurité, un sac à dos lourd, un parapluie…), laquelle vous parlerait le plus ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. L'ambivalence : entre soutien et contraintes",
        "temps60": "10 – 26 min (16 min)",
        "temps45": "07 – 19 min (12 min)",
        "objectif": "Permettre d'exprimer librement les deux faces du parcours de soins.",
        "axes": [
          {
            "titre": "Axe A — Ce qui aide et ce qui pèse",
            "tableau": "Aide (stabilité, écoute, rythme) ↔ Contraintes (fatigue, regard des autres, rendez-vous, lassitude)",
            "questions": [
              "« Qu'est-ce qui est le plus aidant dans votre suivi aujourd'hui — et qu'est-ce qui est le plus lourd ? »",
              "« Vous est-il déjà arrivé d'avoir des doutes sans oser les dire à un soignant ? Qu'est-ce qui vous retenait ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : devenir partenaire de ses soins",
        "temps60": "26 – 48 min (22 min)",
        "temps45": "19 – 37 min (18 min)",
        "objectif": "Explorer comment préparer un rendez-vous médical et exprimer ses besoins.",
        "axes": [
          {
            "titre": "Axe B — Oser poser ses questions au prescripteur",
            "tableau": "Noter 2 questions avant la consultation | Dire les effets gênants plutôt que tout stopper seul",
            "questions": [
              "« Qu'est-ce qui vous aide à vous sentir vraiment écouté et partenaire en consultation ? »",
              "« Si vous pouviez poser une question sans filtre à votre médecin (sur la durée, les effets, l'objectif), quelle serait-elle ? »"
            ]
          },
          {
            "titre": "Axe C — Au-delà du médicament : tous mes piliers de soin",
            "tableau": "Traitement + Parole + Sommeil + Activités + Liens = plusieurs appuis",
            "questions": [
              "« Qu'est-ce qui, en plus ou à côté des traitements, vous fait du bien dans votre parcours ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Clore dans l'alliance thérapeutique et orienter les questions techniques vers le bon espace.",
        "actions": [
          "Rappeler : douter est normal ; en parler au prescripteur protège mieux que de décider seul dans son coin.",
          "Orienter les questions techniques vers le médecin ou l'atelier ETP Médicaments psychotropes.",
          "Tour de table de sortie : « Une question ou un point que vous auriez envie d'aborder à votre prochain rendez-vous ? »"
        ]
      }
    ]
  },
  {
    "id": "17_meteo_photolangage",
    "numero": "17",
    "titre": "Météo intérieure & Photolangage",
    "sousTitre": "Passer par l'image et la métaphore quand les mots directs manquent ou bloquent",
    "axe": "Médiations & brise-glace",
    "exposition": "Doux (porte d'entrée)",
    "expositionNiveau": "ok",
    "vigilance": "Faible",
    "vigilanceNiveau": "ok",
    "publicIdeal": "Groupe nouveau, hétérogène, forte anxiété sociale, ralentissement ou inhibition verbale",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Photolangage",
      "Médiation",
      "Émotions",
      "Brise-glace",
      "Expression"
    ],
    "resume": "Un format médiatisé très contenant qui évite le face-à-face intimidant : chacun choisit une photo (ou une carte météo) évoquant son état du moment ou une ressource, ce qui facilite une parole progressive et authentique.",
    "chaineCausale": "Inhibition ou difficulté à mettre des mots directs sur son vécu ➔ silence anxieux en groupe ➔ appui sur un objet tiers (image/photo) ➔ distance sécurisante qui débloque l'expression et l'écoute.",
    "pontHdj": null,
    "phraseOuverture": "« Parfois, répondre à “comment allez-vous ?” est presque impossible tant il y a de choses mélangées — ou au contraire du flou. Aujourd'hui, on s'appuie sur des images : chacun choisit en silence une photo qui lui parle, sans chercher à bien faire. »",
    "briseGlace": "« Juste en regardant les images étalées, laissez votre regard se poser sur celle qui attire votre attention en premier — même sans savoir tout de suite pourquoi. »",
    "checklist": [
      "Étaler 30 à 40 images variées (paysages, objets, chemins, lumières, météos, scènes neutres — éviter les images violentes ou angoissantes) sur une grande table.",
      "Préciser que plusieurs personnes peuvent choisir mentalement la même image (ou la replacer au centre).",
      "Prévoir un temps silencieux de 3 minutes pour choisir sans se presser."
    ],
    "varianteMediation": "Sans jeu de photolangage imprimé : utiliser 12 cartes-mots simples (brouillard, éclaircie, pause, chemin, abri, vent, marée, ancre, graine, pont, montagne, souffle) posées au centre.",
    "objectifsTherapeutiques": [
      "Faciliter la prise de parole des participants habituellement silencieux ou anxieux.",
      "Stimuler la symbolisation et la nuance (une image permet de dire deux émotions à la fois).",
      "Créer de la cohésion et de la curiosité bienveillante au sein du groupe."
    ],
    "postureAnimateur": [
      "Ne jamais « interpréter » psychologiquement le choix d'image d'un patient (« ah, vous avez choisi la mer, c'est votre mère… ») : laisser le participant seul auteur du sens de son image.",
      "Rappeler qu'on peut présenter son image en une seule phrase, ou simplement la montrer sans parler."
    ],
    "vigilances": [
      "Tri préalable du jeu d'images indispensable : retirer toute image pouvant agir comme trigger direct (hôpital glauque, armes, alcool, solitude extrême sinistre).",
      "Temps de parole déséquilibré : poser un repère doux (« on prend environ 2–3 minutes chacun pour présenter son image, puis on ouvrira la discussion libre »)."
    ],
    "planB": "Proposer un second tour très court sur les ressources : « Maintenant, choisissez une 2e image qui représenterait ce dont vous auriez besoin pour la semaine à venir. »",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Rassurer tout le monde : il n'y a ni bonne ni mauvaise image.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Parfois, répondre à “comment allez-vous ?” est presque impossible tant il y a de choses mélangées — ou au contraire du flou. Aujourd'hui, on s'appuie sur des images : chacun choisit en silence une photo qui lui parle, sans chercher à bien faire. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Rassurer d'emblée : il n'y a ni bonne ni mauvaise photo, et chacun est libre de dire juste un mot ou simplement de montrer son image sans parler."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées aujourd'hui : plutôt calme, mélangé, flou ou chargé ? Pas besoin d'avoir les mots exacts, les images vont justement nous aider. » « Et pour ouvrir notre échange en douceur : Juste en regardant les images étalées, laissez votre regard se poser sur celle qui attire votre attention en premier — même sans savoir tout de suite pourquoi. »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Choix silencieux des images",
        "temps60": "10 – 15 min (5 min)",
        "temps45": "07 – 11 min (4 min)",
        "objectif": "Laisser à chacun le temps calme de parcourir la table sans pression.",
        "actions": [
          "Temps silencieux de 3–5 minutes autour de la table.",
          "L'animateur peut aussi choisir une image s'il souhaite modéliser une prise de parole sobre (sans se livrer sur sa vie privée)."
        ]
      },
      {
        "etape": "3. Partage & résonances en groupe",
        "temps60": "15 – 48 min (33 min)",
        "temps45": "11 – 37 min (26 min)",
        "objectif": "Permettre à chaque volontaire d'exprimer son ressenti et aux autres de réagir avec bienveillance.",
        "axes": [
          {
            "titre": "Axe A — Présentation des images (tour volontaire)",
            "tableau": "Ce qui m'a attiré dans cette image | Ce qu'elle dit de mon état du moment",
            "questions": [
              "« Qu'est-ce qui a attiré votre regard dans cette photo ? »",
              "« Si vous deviez lui donner un titre en un ou deux mots, lequel choisiriez-vous ? »"
            ]
          },
          {
            "titre": "Axe B — Échos & 2e regard (vers les besoins)",
            "tableau": "Points communs dans le groupe | De quoi aurais-je besoin pour la suite ?",
            "questions": [
              "« Y a-t-il une image choisie par quelqu'un d'autre qui a aussi résonné en vous ? »",
              "« Si vous pouviez ajouter un élément rassurant dans votre photo, que mettriez-vous ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Clôture & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Rassembler les images et repartir sur un mot d'ancrage.",
        "actions": [
          "Remercier le groupe pour la qualité d'écoute ; reposer ensemble les images sur la table (geste symbolique de clôture).",
          "Tour de table de sortie : « En un mot, comment vous sentez-vous après ce partage ? »"
        ]
      }
    ]
  },
  {
    "id": "18_idees_recues_sante_mentale",
    "numero": "18",
    "titre": "Idées reçues sur la santé mentale : ce qui m'agace et ce que je veux expliquer",
    "sousTitre": "Externaliser la stigmatisation, utiliser l'humour et reprendre le pouvoir sur le récit",
    "axe": "Médiations & brise-glace",
    "exposition": "Doux (porte d'entrée)",
    "expositionNiveau": "ok",
    "vigilance": "Faible",
    "vigilanceNiveau": "ok",
    "publicIdeal": "Groupe ouvert ou fermé · Dynamisant, fédérateur, idéal pour souder un groupe",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Stigmatisation",
      "Idées reçues",
      "Humour",
      "Pouvoir d'agir",
      "Médiation"
    ],
    "resume": "Un format dynamique autour de cartes « clichés / idées reçues » sur la santé mentale : on démonte ensemble les stéréotypes agaçants (films, médias, phrases toutes faites) pour passer d'une position subie à une position active d'experts du vécu.",
    "chaineCausale": "Exposition répétée aux clichés sociaux sur la psychiatrie/santé mentale ➔ intériorisation (autostigmatisation) et honte ➔ déconstruction collective et parfois humoristique ➔ reprise de dignité et de solidarité.",
    "pontHdj": null,
    "phraseOuverture": "« Entre les films, les séries et les discussions de comptoir, il circule beaucoup de clichés sur la santé mentale. Aujourd'hui, on inverse les rôles : c'est vous les experts du sujet, et on passe ces idées reçues au détecteur de vérité. »",
    "briseGlace": "« Quel cliché de film ou de série sur la psy ou la santé mentale vous fait lever les yeux au ciel ? »",
    "checklist": [
      "Préparer 6 à 8 petites cartes « Idée reçue » à piocher au centre de la table (ex : « La dépression c'est juste un coup de mou », « Quand on va à l'HDJ on est enfermé », « Il suffit d'avoir de la volonté », « Les troubles psychiques ça se voit sur le visage », « Prendre un traitement c'est de la faiblesse »).",
      "Tableau en 2 colonnes : « Le cliché » | « La réalité qu'on aimerait faire connaître »."
    ],
    "varianteMediation": "Pioche de cartes « Vrai / Faux / Plus compliqué que ça » : un volontaire tire une carte, la lit à voix haute et le groupe réagit ensemble.",
    "objectifsTherapeutiques": [
      "Repérer les clichés qu'on a parfois soi-même intériorisés sans s'en rendre compte.",
      "Stimuler la solidarité horizontale et la fierté d'un savoir expérientiel.",
      "Offrir une séance stimulante, parfois légère, sans lourdeur émotionnelle excessive."
    ],
    "postureAnimateur": [
      "Laisser de la place à l'humour et à l'esprit critique, tout en veillant à ne pas basculer dans l'amertume prolongée (« la société est nulle »).",
      "Valoriser la finesse des explications produites par le groupe."
    ],
    "vigilances": [
      "Éviter les clichés trop crus ou blessants sur la violence/dangerosité sans les encadrer (si le thème sort, rappeler calmement les faits : les personnes souffrant de troubles psychiques sont beaucoup plus souvent victimes qu'auteurs de violences).",
      "Veiller à ne pas opposer « nous les patients » contre « les autres qui ne comprennent rien » : ouvrir sur ce qui fait évoluer les mentalités."
    ],
    "planB": "Si le groupe manque d'inspiration au démarrage : tirer la 1re carte soi-même (« Il suffit de se secouer pour aller mieux ») — les réactions démarrent en général en 10 secondes.",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Mettre le groupe en posture d'experts critiques dans une ambiance détendue.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Entre les films, les séries et les discussions de comptoir, il circule beaucoup de clichés sur la santé mentale. Aujourd'hui, on inverse les rôles : c'est vous les experts du sujet, et on passe ces idées reçues au détecteur de vérité. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées en arrivant : plutôt détendu, curieux, ou un peu fatigué aujourd'hui ? … » « Et pour ouvrir notre échange en douceur : Quel cliché de film ou de série sur la psy ou la santé mentale vous fait lever les yeux au ciel ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Pioche des cartes « Idées reçues »",
        "temps60": "10 – 32 min (22 min)",
        "temps45": "07 – 24 min (17 min)",
        "objectif": "Déconstruire 3 à 4 clichés clés et observer ceux qu'on s'applique parfois à soi-même.",
        "axes": [
          {
            "titre": "Axe A — Passer les clichés au crible",
            "tableau": "Cliché pioché ➔ Pourquoi c'est faux ou réducteur ➔ Ce que c'est en réalité",
            "questions": [
              "« Qu'est-ce qui vous agace le plus dans cette idée reçue ? »",
              "« Vous est-il déjà arrivé d'y croire vous-même contre vous-même (par exemple “je manque juste de volonté”) ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : si on pouvait afficher 1 message en grand",
        "temps60": "32 – 48 min (16 min)",
        "temps45": "24 – 37 min (13 min)",
        "objectif": "Passer de la critique à une parole constructive et valorisante.",
        "axes": [
          {
            "titre": "Axe B — Notre campagne d'information idéale",
            "tableau": "1 phrase simple que tout le monde devrait savoir sur la santé mentale",
            "questions": [
              "« Si vous aviez une grande affiche en ville pour expliquer une seule chose vraie sur la santé mentale, qu'écririez-vous dessus ? »",
              "« Qu'est-ce qui, selon vous, fait vraiment changer le regard des gens ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Relire les phrases créées par le groupe et clore sur une énergie constructive.",
        "actions": [
          "Relire à voix haute les phrases « réalités » co-écrites au tableau.",
          "Tour de table de sortie : « Quel cliché avez-vous définitivement envie de jeter à la poubelle aujourd'hui ? »"
        ]
      }
    ]
  },
  {
    "id": "19_ressources_insoupconnees",
    "numero": "19",
    "titre": "Des ressources que je ne savais pas avoir",
    "sousTitre": "Reconnaître les forces discrètes mobilisées dans l'épreuve, sans positivité toxique",
    "axe": "Médiations & brise-glace",
    "exposition": "Doux (porte d'entrée)",
    "expositionNiveau": "ok",
    "vigilance": "Faible",
    "vigilanceNiveau": "ok",
    "publicIdeal": "Tous publics · Très adapté en fin de semaine, veille de vacances ou fin de cycle",
    "dureeSeance": "60 min (variante 45 min)",
    "tags": [
      "Ressources",
      "Forces",
      "Résilience",
      "Estime de soi",
      "Clôture"
    ],
    "resume": "Une séance orientée sur les ressources réelles — sans nier la difficulté — pour repérer les qualités discrètes déjà à l'œuvre (tenir bon, demander de l'aide, humour, sensibilité, endurance) souvent invisibles quand on ne regarde que ses symptômes.",
    "chaineCausale": "Focalisation exclusive sur les symptômes et manques ➔ impression d'impuissance et d'être réduit à sa maladie ➔ mise en lumière par les pairs des forces concrètes déjà mobilisées ➔ renforcement du sentiment de compétence.",
    "pontHdj": null,
    "phraseOuverture": "« Quand on traverse une période difficile, on voit très bien tout ce qui ne va pas… et presque plus tout ce qu'il faut déjà de courage juste pour tenir debout. Aujourd'hui, sans faire de “positivité forcée”, on regarde les ressources discrètes qu'on utilise souvent sans même les nommer. »",
    "briseGlace": "« Une petite qualité du quotidien (pas un super-pouvoir !) que vous appréciez chez les autres : patience, humour, écoute, franchise, débrouillardise… ? »",
    "checklist": [
      "Préparer une liste ou des cartes de « qualités discrètes » posées sur la table (endurance, sensibilité, humour, capacité à demander de l'aide, fidélité, curiosité, observation, lucidité, créativité, persévérance).",
      "Veiller à rester sobre et authentique (zéro slogan « tout arrive pour une raison »)."
    ],
    "varianteMediation": "Cartes-forces sur la table : chacun choisit 1 carte qui lui correspond un peu (même 10 %) ou qu'un proche reconnaîtrait chez lui ; possibilité d'offrir aussi un constat sincère à la fin.",
    "objectifsTherapeutiques": [
      "Rééquilibrer le regard sur soi en intégrant les compétences déjà mobilisées au quotidien.",
      "Réhabiliter le fait de demander de l'aide comme une force de lucidité et non une faiblesse.",
      "Clore une semaine ou un cycle sur une note solide et réaliste."
    ],
    "postureAnimateur": [
      "Fuir absolument la positivité toxique (« la maladie est une chance ! ») : préciser qu'on n'a pas besoin d'aimer l'épreuve pour reconnaître la force qu'on met à la traverser.",
      "Aider ceux qui disent « je n'ai aucune force » en pointant des faits concrets observables (être venu aujourd'hui, prendre soin d'un animal, avoir traversé des mois difficiles)."
    ],
    "vigilances": [
      "Faible estime de soi / dépression sévère : l'exercice des « qualités » peut parfois susciter un rejet (« moi je n'ai rien de tout ça »). Autoriser à choisir une qualité « toute petite », « passée » ou « en chantier ».",
      "Compliments artificiels entre participants : privilégier des observations concrètes et sobres plutôt que des flatteries générales."
    ],
    "planB": "Poser la question autrement : « Si vous deviez expliquer à quelqu'un qui traverse ce que vous avez vécu comment vous avez tenu jusqu'ici, quel conseil ou quelle astuce lui donneriez-vous ? » (fait apparaître les ressources indirectement).",
    "deroule": [
      {
        "etape": "1. Accueil, cadre, météo & pensées",
        "temps60": "00 – 10 min (10 min)",
        "temps45": "00 – 07 min (7 min)",
        "objectif": "Rassurer le groupe : on reste vrai, nuancé et concret.",
        "sousEtapes": [
          {
            "titre": "👋 1A. Accueil & présentation du thème",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Bonjour à toutes et à tous, bienvenue et merci d'être présents aujourd'hui. On se retrouve pour notre groupe de parole de [60 / 45] minutes — on terminera à [heure exacte]. Quand on traverse une période difficile, on voit très bien tout ce qui ne va pas… et presque plus tout ce qu'il faut déjà de courage juste pour tenir debout. Aujourd'hui, sans faire de “positivité forcée”, on regarde les ressources discrètes qu'on utilise souvent sans même les nommer. »",
            "repere": "Saluer chacun par son prénom (si groupe connu), donner l'heure précise de fin (sécurise l'anxiété) et annoncer le thème simplement."
          },
          {
            "titre": "🛡️ 1B. Rappel vivant du cadre sécurisant",
            "duree60": "~2 min",
            "duree45": "~1 min 30",
            "verbatim": "« Petit rappel rapide de nos 5 repères pour que l'espace reste sûr pour tout le monde : (1) confidentialité — ce qui se dit ici reste ici ; (2) droit au silence total — vous pouvez dire “joker” ou passer votre tour, écouter c'est déjà participer ; (3) on parle en “je”, sans juger ni étiqueter ce que vit l'autre ; (4) pas de conseils de médicaments entre nous, ça reste avec le médecin ; et (5) droit de sortir souffler 2 minutes si une émotion devient trop forte. »",
            "repere": "Ton chaleureux, non scolaire : le cadre sert à protéger la liberté de chacun, pas à imposer une discipline."
          },
          {
            "titre": "🌤️ 1C. Météo intérieure (corps & émotions)",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Avant d'entrer dans le sujet, je vous propose une météo intérieure rapide et volontaire : comment arrivez-vous là, maintenant, dans votre corps et votre humeur ? Plutôt grand soleil, éclaircies, nuages, brouillard, vent ou orage ? Un seul mot suffit, et le joker reste possible. »",
            "repere": "Prendre la température du groupe sans commenter longuement ; repérer discrètement une grande fatigue, une tension ou un retrait pour ajuster le rythme."
          },
          {
            "titre": "💭 1D. Météo des pensées & entrée dans le thème",
            "duree60": "~3 min",
            "duree45": "~2 min",
            "verbatim": "« Et du côté des pensées aujourd'hui : plutôt calme, encombré, ou curieux de voir ce qu'on va partager ? … » « Et pour ouvrir notre échange en douceur : Une petite qualité du quotidien (pas un super-pouvoir !) que vous appréciez chez les autres : patience, humour, écoute, franchise, débrouillardise… ? »",
            "repere": "Faire le lien naturel entre l'état mental du moment (pensées calmes, en boucle, chargées ou floues) et le brise-glace du thème, puis enchaîner sur le Temps 2."
          }
        ]
      },
      {
        "etape": "2. Les forces invisibles du quotidien",
        "temps60": "10 – 26 min (16 min)",
        "temps45": "07 – 19 min (12 min)",
        "objectif": "Aider à reconnaître des ressources souvent banalisées ou oubliées.",
        "axes": [
          {
            "titre": "Axe A — Ce qu'il faut déjà d'énergie pour traverser une mauvaise passe",
            "tableau": "Venir aux soins | Demander de l'aide | Tenir malgré la fatigue | Garder de l'humour ou de la sensibilité",
            "questions": [
              "« Parmi les cartes-forces sur la table, y en a-t-il une que vous utilisez parfois sans même vous en rendre compte ? »",
              "« Pourquoi minimise-t-on si facilement ce qu'on réussit déjà à traverser ? »"
            ]
          }
        ]
      },
      {
        "etape": "3. Cœur des échanges : les appuis qui m'ont déjà aidé",
        "temps60": "26 – 48 min (22 min)",
        "temps45": "19 – 37 min (18 min)",
        "objectif": "Identifier ses ressources internes ET externes pour les mobiliser plus consciemment.",
        "axes": [
          {
            "titre": "Axe B — Une ressource découverte en chemin",
            "tableau": "Ce que j'ai appris sur moi | Une limite que je connais mieux | Une capacité d'adaptation",
            "questions": [
              "« Y a-t-il quelque chose que vous savez faire ou comprendre aujourd'hui, que vous ne soupçonniez pas il y a quelques années ? »",
              "« Est-ce qu'oser demander de l'aide fait partie des forces selon vous ? »"
            ]
          },
          {
            "titre": "Axe C — Mes alliés extérieurs",
            "tableau": "Un lieu | Une musique | Un animal | Une personne | Une activité manuelle",
            "questions": [
              "« Quelle ressource extérieure (lieu, objet, personne, habitude) vous sert le plus d'appui en ce moment ? »"
            ]
          }
        ]
      },
      {
        "etape": "4. Synthèse & atterrissage",
        "temps60": "48 – 60 min (12 min)",
        "temps45": "37 – 45 min (8 min)",
        "objectif": "Repartir avec une trace concrète et sobre de ses ressources.",
        "actions": [
          "Synthèse : on n'est jamais réduit à ses difficultés ; les ressources discrètes comptent autant que les grandes victoires.",
          "Tour de table de sortie : « Une petite ressource (interne ou extérieure) que vous emportez avec vous aujourd'hui ? »"
        ]
      }
    ]
  }
];
