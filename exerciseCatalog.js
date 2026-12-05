// exerciseCatalog.js — Référentiel harmonisé V6.5 + Table de migration automatique
// Illustrations : Workout Guide par Bryl Lim / Everkinetic (CC BY-SA 4.0) stockées en local dans ./assets/machines/

const LOCAL_VISUALS_BASE = './assets/machines';

const EQUIPMENT_META = {
    all: { label: 'Tout' },
    machine: { label: 'Machine' },
    cable: { label: 'Poulie' },
    dumbbell: { label: 'Haltères' },
    barbell: { label: 'Barre' },
    smith: { label: 'Smith' },
    bodyweight: { label: 'Poids du corps' }
};

const EXERCISE_CATALOG = [
    // ==================== PECS ====================
    { name: 'Développé incliné · Haltères · 30°', muscle: 'pec', equipment: 'dumbbell', slug: 'incline-dumbbell-press', synonyms: ['incline', 'pecs haut', 'pecs up', 'haltere incline', 'incline dumbbell'] },
    { name: 'Développé incliné · Haltères · 15°', muscle: 'pec', equipment: 'dumbbell', slug: 'incline-dumbbell-press', synonyms: ['incline 15', 'pecs haut', 'haltere incline'] },
    { name: 'Développé incliné · Barre', muscle: 'pec', equipment: 'barbell', slug: 'incline-bench-press', synonyms: ['incline barre', 'pecs haut', 'incline bench'] },
    { name: 'Développé incliné · Smith', muscle: 'pec', equipment: 'smith', slug: 'smith-machine-bench-press', synonyms: ['smith incline', 'barre guidee', 'smith machine'] },
    { name: 'Développé couché · Haltères', muscle: 'pec', equipment: 'dumbbell', slug: 'dumbbell-bench-press', synonyms: ['dc halteres', 'bench halteres', 'couche 0'] },
    { name: 'Développé couché · Barre', muscle: 'pec', equipment: 'barbell', slug: 'bench-press', synonyms: ['dc', 'bench press', 'developpe couche'] },
    { name: 'Développé poitrine · Machine convergente', muscle: 'pec', equipment: 'machine', slug: 'machine-chest-press', synonyms: ['chest press', 'presse pecs', 'developpe machine', 'convergente'] },
    { name: 'Développé décliné · Machine', muscle: 'pec', equipment: 'machine', slug: 'decline-bench-press', synonyms: ['presse declinee', 'pecs bas', 'pecs low', 'decline'] },
    { name: 'Dips · Poids du corps · Lesté', muscle: 'pec', equipment: 'bodyweight', slug: 'weighted-dip', weightedBodyweight: true, synonyms: ['dips', 'dips lestes', 'barres paralleles', 'pecs bas'] },
    { name: 'Dips · Machine assistée', muscle: 'pec', equipment: 'machine', slug: 'assisted-dip', synonyms: ['dips assiste', 'machine dips'] },
    { name: 'Pec Deck (Écartés) · Machine', muscle: 'pec', equipment: 'machine', slug: 'pec-deck', synonyms: ['butterfly', 'pec fly', 'ecarte machine', 'pecs mid'] },
    { name: 'Écartés · Poulie · Vis-à-vis', muscle: 'pec', equipment: 'cable', slug: 'cable-fly', synonyms: ['cable fly', 'poulie vis a vis', 'ecartes poulie', 'pecs mid'] },
    { name: 'Écartés · Haltères', muscle: 'pec', equipment: 'dumbbell', slug: 'dumbbell-fly', synonyms: ['ecartes halteres', 'dumbbell fly'] },
    { name: 'Développé incliné · Poulie', muscle: 'pec', equipment: 'cable', slug: 'incline-cable-fly', synonyms: ['ecarte incline poulie', 'poulie basse pecs'] },
    { name: 'Pompes · Poids du corps', muscle: 'pec', equipment: 'bodyweight', slug: 'push-up', exoType: 'bodyweight', synonyms: ['push up', 'pompes normales', 'pompes classiques'] },
    { name: 'Pompes · Poids du corps · Déficit', muscle: 'pec', equipment: 'bodyweight', slug: 'decline-push-up', exoType: 'bodyweight', synonyms: ['pompes deficit', 'pompes declinees', 'pompes surelevees'] },

    // ==================== DOS ====================
    { name: 'Tractions · Poids du corps · Pronation lestée', muscle: 'dos', equipment: 'bodyweight', slug: 'weighted-pull-up', weightedBodyweight: true, synonyms: ['pull up', 'tractions pronation', 'tractions lestees'] },
    { name: 'Tractions · Poids du corps · Prise neutre lestée', muscle: 'dos', equipment: 'bodyweight', slug: 'neutral-grip-pull-up', weightedBodyweight: true, synonyms: ['tractions neutres', 'prise marteau', 'neutral pull up'] },
    { name: 'Tractions · Poids du corps · Supination', muscle: 'dos', equipment: 'bodyweight', slug: 'chin-up', weightedBodyweight: true, synonyms: ['chin up', 'tractions supination', 'tractions biceps'] },
    { name: 'Tirage vertical · Poulie · Prise large', muscle: 'dos', equipment: 'cable', slug: 'wide-grip-lat-pulldown', synonyms: ['lat pulldown', 'tirage poitrine', 'poulie haute dos'] },
    { name: 'Tirage vertical · Poulie · Prise serrée', muscle: 'dos', equipment: 'cable', slug: 'close-grip-lat-pulldown', synonyms: ['tirage neutre', 'poulie haute serree', 'close grip pulldown'] },
    { name: 'Tirage bras tendus · Poulie', muscle: 'dos', equipment: 'cable', slug: 'straight-arm-pulldown', synonyms: ['pullover poulie', 'bras tendus', 'grand dorsal'] },
    { name: 'Rowing unilatéral · Haltère · Bûcheron', muscle: 'dos', equipment: 'dumbbell', slug: 'one-arm-dumbbell-row', synonyms: ['bucheron', 'rowing haltere', 'one arm row'] },
    { name: 'Rowing · T-Bar', muscle: 'dos', equipment: 'machine', slug: 't-bar-row', synonyms: ['t bar', 'rowing t-bar', 'barre en t'] },
    { name: 'Rowing · Barre · Supination', muscle: 'dos', equipment: 'barbell', slug: 'barbell-row', synonyms: ['rowing barre', 'yates row', 'barbell row'] },
    { name: 'Rowing buste penché · Haltères', muscle: 'dos', equipment: 'dumbbell', slug: 'dumbbell-bent-over-row', synonyms: ['rowing deux halteres', 'bent over row'] },
    { name: 'Tirage horizontal · Poulie · Prise large', muscle: 'dos', equipment: 'cable', slug: 'seated-row', synonyms: ['seated cable row', 'tirage poulie basse', 'rowing poulie'] },
    { name: 'Tirage horizontal · Poulie · Prise serrée', muscle: 'dos', equipment: 'cable', slug: 'seated-row', synonyms: ['tirage serre', 'poulie basse prise neutre', 'rowing prise serree'] },
    { name: 'Rowing assis · Machine', muscle: 'dos', equipment: 'machine', slug: 'machine-row', synonyms: ['machine rowing', 'tirage horizontal machine'] },
    { name: 'Rowing assis · Machine · Prise large', muscle: 'dos', equipment: 'machine', slug: 'chest-supported-row', synonyms: ['prise large 2 bras', 'rowing convergent', 'haut du dos machine'] },
    { name: 'Rowing poitrine calée · Machine', muscle: 'dos', equipment: 'machine', slug: 'chest-supported-row', synonyms: ['chest supported row', 'rowing appui thoracique'] },
    { name: 'Extensions lombaires · Banc · Lesté', muscle: 'dos', equipment: 'bodyweight', slug: 'back-extension', synonyms: ['banc lombaires', 'hyperextension', 'bas du dos'] },
    { name: 'Good Morning · Barre', muscle: 'dos', equipment: 'barbell', slug: 'good-morning', synonyms: ['good morning', 'ischios lombaires'] },

    // ==================== ÉPAULES ====================
    { name: 'Développé militaire · Haltères · Assis', muscle: 'epa', equipment: 'dumbbell', slug: 'seated-dumbbell-press', synonyms: ['militaire halteres', 'epaules up', 'shoulder press', 'developpe epaules'] },
    { name: 'Développé militaire · Barre', muscle: 'epa', equipment: 'barbell', slug: 'overhead-press', synonyms: ['ohp', 'militaire barre', 'overhead press'] },
    { name: 'Développé épaules · Machine', muscle: 'epa', equipment: 'machine', slug: 'machine-shoulder-press', synonyms: ['shoulder press machine', 'militaire machine', 'presse epaules'] },
    { name: 'Arnold Press · Haltères', muscle: 'epa', equipment: 'dumbbell', slug: 'arnold-press', synonyms: ['arnold', 'developpe arnold'] },
    { name: 'Pike Push-ups · Poids du corps · Pieds surélevés', muscle: 'epa', equipment: 'bodyweight', slug: 'feet-elevated-pike-push-up', exoType: 'bodyweight', synonyms: ['pike', 'pompes epaules', 'calisthenie epaules'] },
    { name: 'Élévations latérales · Haltères', muscle: 'epa', equipment: 'dumbbell', slug: 'lateral-raise', synonyms: ['epaules lat', 'elevations halteres', 'deltoide lateral'] },
    { name: 'Élévations latérales · Poulie basse', muscle: 'epa', equipment: 'cable', slug: 'cable-lateral-raise', synonyms: ['elevations poulie', 'poulie basse epaules', 'cable lateral'] },
    { name: 'Élévations latérales · Machine', muscle: 'epa', equipment: 'machine', slug: 'machine-lateral-raise', synonyms: ['machine laterale', 'elevation machine'] },
    { name: 'Face-pull · Poulie · Corde', muscle: 'epa', equipment: 'cable', slug: 'face-pull', synonyms: ['face pull', 'arriere epaule', 'coiffe rotateurs'] },
    { name: 'Oiseau (Reverse Pec Deck) · Machine', muscle: 'epa', equipment: 'machine', slug: 'reverse-pec-deck', synonyms: ['reverse pec deck', 'oiseau machine', 'arriere epaule machine'] },
    { name: 'Oiseau buste penché · Haltères', muscle: 'epa', equipment: 'dumbbell', slug: 'rear-delt-fly', synonyms: ['oiseau halteres', 'rear delt'] },
    { name: 'Oiseau · Poulie', muscle: 'epa', equipment: 'cable', slug: 'cable-rear-delt-fly', synonyms: ['oiseau poulie', 'arriere epaule poulie'] },

    // ==================== BRAS ====================
    { name: 'Curl biceps · Barre EZ', muscle: 'bra', equipment: 'barbell', slug: 'ez-bar-curl', synonyms: ['barbell curl', 'curl ez', 'barre ez'] },
    { name: 'Curl incliné · Haltères', muscle: 'bra', equipment: 'dumbbell', slug: 'incline-dumbbell-curl', synonyms: ['curl banc incline', 'biceps incline'] },
    { name: 'Curl biceps · Poulie basse', muscle: 'bra', equipment: 'cable', slug: 'cable-curl', synonyms: ['curl poulie', 'poulie basse biceps'] },
    { name: 'Curl marteau · Haltères', muscle: 'bra', equipment: 'dumbbell', slug: 'hammer-curl', synonyms: ['hammer curl', 'prise neutre', 'brachial'] },
    { name: 'Curl pupitre · Machine', muscle: 'bra', equipment: 'machine', slug: 'preacher-curl', synonyms: ['larry scott', 'pupitre biceps', 'preacher'] },
    { name: 'Curl concentration · Haltères', muscle: 'bra', equipment: 'dumbbell', slug: 'concentration-curl', synonyms: ['curl concentre', 'biceps assis'] },
    { name: 'Curl biceps · Haltères', muscle: 'bra', equipment: 'dumbbell', slug: 'bicep-curl', synonyms: ['curl halteres', 'biceps debout'] },
    { name: 'Extensions triceps · Poulie haute', muscle: 'bra', equipment: 'cable', slug: 'tricep-pushdown', synonyms: ['pushdown', 'triceps barre', 'poulie haute triceps'] },
    { name: 'Extensions triceps · Poulie · Corde', muscle: 'bra', equipment: 'cable', slug: 'rope-tricep-pushdown', synonyms: ['pushdown corde', 'triceps corde'] },
    { name: 'Extensions triceps au-dessus de la tête · Poulie', muscle: 'bra', equipment: 'cable', slug: 'overhead-tricep-extension', synonyms: ['extension nuque', 'katana', 'overhead triceps'] },
    { name: 'Barre au front (Skull Crusher) · Barre EZ', muscle: 'bra', equipment: 'barbell', slug: 'skull-crusher', synonyms: ['barre au front', 'skull crusher', 'extensions couchees'] },

    // ==================== JAMBES ====================
    { name: 'Presse à cuisses · Machine · 45°', muscle: 'leg', equipment: 'machine', slug: 'leg-press', synonyms: ['leg press', 'presse inclinee', 'presse cuisses'] },
    { name: 'Presse à cuisses · Machine · Unilatérale', muscle: 'leg', equipment: 'machine', slug: 'leg-press', synonyms: ['presse une jambe', 'presse unilaterale'] },
    { name: 'Hack Squat · Machine', muscle: 'leg', equipment: 'machine', slug: 'hack-squat', synonyms: ['hack squat', 'squat machine'] },
    { name: 'Pendulum Squat · Machine', muscle: 'leg', equipment: 'machine', slug: 'hack-squat', synonyms: ['pendulum', 'squat pendulaire'] },
    { name: 'Squat · Barre', muscle: 'leg', equipment: 'barbell', slug: 'squat', synonyms: ['back squat', 'squat libre'] },
    { name: 'Front Squat · Barre', muscle: 'leg', equipment: 'barbell', slug: 'front-squat', synonyms: ['squat avant', 'squat clavicules'] },
    { name: 'Goblet Squat · Haltère', muscle: 'leg', equipment: 'dumbbell', slug: 'goblet-squat', synonyms: ['goblet', 'squat haltere'] },
    { name: 'Sissy Squat · Poids du corps', muscle: 'leg', equipment: 'bodyweight', slug: 'sissy-squat', exoType: 'bodyweight', synonyms: ['sissy squat', 'quadriceps pdc'] },
    { name: 'Soulevé de terre · Barre · Conventionnel', muscle: 'leg', equipment: 'barbell', slug: 'deadlift', synonyms: ['deadlift', 'sdt', 'souleve de terre'] },
    { name: 'Soulevé de terre roumain (RDL) · Barre', muscle: 'leg', equipment: 'barbell', slug: 'romanian-deadlift', synonyms: ['rdl', 'souleve roumain', 'ischios barre'] },
    { name: 'Soulevé de terre roumain (RDL) · Haltères', muscle: 'leg', equipment: 'dumbbell', slug: 'dumbbell-romanian-deadlift', synonyms: ['rdl halteres', 'souleve roumain halteres', 'ischios halteres'] },
    { name: 'Soulevé de terre roumain (RDL) · Haltère · Unilatéral', muscle: 'leg', equipment: 'dumbbell', slug: 'single-leg-romanian-deadlift', synonyms: ['rdl unilateral', 'rdl une jambe'] },
    { name: 'Hip Thrust · Barre', muscle: 'leg', equipment: 'barbell', slug: 'hip-thrust', synonyms: ['hip thrust', 'fessiers barre', 'relevé bassin'] },
    { name: 'Leg extension · Machine', muscle: 'leg', equipment: 'machine', slug: 'leg-extension', synonyms: ['leg ext', 'quadriceps machine', 'extension jambes'] },
    { name: 'Leg curl · Machine · Assis', muscle: 'leg', equipment: 'machine', slug: 'seated-leg-curl', synonyms: ['leg curl assis', 'ischios assis'] },
    { name: 'Leg curl · Machine · Allongé', muscle: 'leg', equipment: 'machine', slug: 'lying-leg-curl', synonyms: ['leg curl allonge', 'ischios couche'] },
    { name: 'Leg curl · Swiss Ball', muscle: 'leg', equipment: 'bodyweight', slug: 'stability-ball-hamstring-curl', exoType: 'bodyweight', synonyms: ['swiss ball', 'ballon ischios'] },
    { name: 'Fentes bulgares · Haltères', muscle: 'leg', equipment: 'dumbbell', slug: 'bulgarian-split-squat', synonyms: ['bulgarian split', 'fentes sur banc'] },
    { name: 'Fentes marchées · Haltères', muscle: 'leg', equipment: 'dumbbell', slug: 'walking-lunge', synonyms: ['fentes', 'lunges'] },
    { name: 'Cossack Squat · Poids du corps', muscle: 'leg', equipment: 'bodyweight', slug: 'cossack-squat', exoType: 'bodyweight', synonyms: ['cossack', 'squat lateral', 'mobilite hanches'] },
    { name: 'Adducteurs · Machine', muscle: 'leg', equipment: 'machine', slug: 'hip-adduction-machine', synonyms: ['adducteur', 'interieur cuisses'] },
    { name: 'Abducteurs · Machine', muscle: 'leg', equipment: 'machine', slug: 'hip-abduction-machine', synonyms: ['abducteur', 'moyen fessier'] },
    { name: 'Mollets · Machine · Debout', muscle: 'leg', equipment: 'machine', slug: 'standing-calf-raise', synonyms: ['mollets debout', 'calf raise'] },
    { name: 'Mollets · Machine · Assis', muscle: 'leg', equipment: 'machine', slug: 'seated-calf-raise', synonyms: ['mollets assis', 'soleaire'] },
    { name: 'Mollets · Presse', muscle: 'leg', equipment: 'machine', slug: 'leg-press-calf-raise', synonyms: ['mollets presse', 'mollets a la presse'] },

    // ==================== ABDOS ====================
    { name: 'Relevés de jambes · Barre · Suspendu', muscle: 'abs', equipment: 'bodyweight', slug: 'hanging-leg-raise', exoType: 'bodyweight', synonyms: ['hanging leg raise', 'abdos barre', 'releves suspendus'] },
    { name: 'Relevés de genoux · Chaise romaine', muscle: 'abs', equipment: 'machine', slug: 'captains-chair-knee-raise', exoType: 'bodyweight', synonyms: ['chaise romaine', 'abdos chaise'] },
    { name: 'Crunch · Poulie haute', muscle: 'abs', equipment: 'cable', slug: 'cable-crunch', synonyms: ['crunch corde', 'abdos poulie'] },
    { name: 'Crunch · Machine', muscle: 'abs', equipment: 'machine', slug: 'weighted-crunch', synonyms: ['abdos machine', 'machine abdos', 'obliques machine'] },
    { name: 'Crunch · Poids du corps', muscle: 'abs', equipment: 'bodyweight', slug: 'crunch', exoType: 'bodyweight', synonyms: ['crunch sol', 'abdos classiques'] },
    { name: 'Roue abdominale (Ab Wheel) · Poids du corps', muscle: 'abs', equipment: 'bodyweight', slug: 'ab-wheel', exoType: 'bodyweight', synonyms: ['ab wheel', 'roue abdos'] },
    { name: 'Pallof Press · Poulie', muscle: 'abs', equipment: 'cable', slug: 'pallof-press', synonyms: ['pallof', 'anti rotation', 'obliques'] },
    { name: 'L-Sit · Poids du corps · Sol', muscle: 'abs', equipment: 'bodyweight', slug: 'l-sit-hold', exoType: 'time', synonyms: ['lsit', 'l-sit', 'calisthenie abdos', 'gainage'] },
    { name: 'Hollow Body Hold · Poids du corps', muscle: 'abs', equipment: 'bodyweight', slug: 'hollow-body-hold', exoType: 'time', synonyms: ['hollow', 'banane', 'gainage abdos'] }
];

// Table de migration V6.5 couvrant les 61 clés historiques de backup.json
// variants : nouvelles variantes de remplacement sur l'exercice
// logTargets : où copier/migrer l'historique existant (pour les supersets, dupliqué vers les 2 machines)
// splitExercises : si défini, sépare une carte Superset en 2 cartes d'exercices distinctes
const LEGACY_MIGRATION_MAP = {
    // Pecs
    developpe_incline_30_halteres: { variants: ['Développé incliné · Haltères · 30°'], logTargets: ['Développé incliné · Haltères · 30°'] },
    developpe_incline_halteres_15: { variants: ['Développé incliné · Haltères · 15°'], logTargets: ['Développé incliné · Haltères · 15°'] },
    incline_barre_smith_machine: { variants: ['Développé incliné · Barre', 'Développé incliné · Smith'], logTargets: ['Développé incliné · Barre'] },
    developpe_couche_0_halteres: { variants: ['Développé couché · Haltères'], logTargets: ['Développé couché · Haltères'] },
    developpe_barre_machine_convergente: { variants: ['Développé couché · Barre', 'Développé poitrine · Machine convergente'], logTargets: ['Développé poitrine · Machine convergente'] },
    developpe_machine: { variants: ['Développé poitrine · Machine convergente'], logTargets: ['Développé poitrine · Machine convergente'] },
    dips_lestes: { variants: ['Dips · Poids du corps · Lesté'], logTargets: ['Dips · Poids du corps · Lesté'] },
    presse_a_pecs_declinee_pompes_deficit: { variants: ['Développé décliné · Machine', 'Pompes · Poids du corps · Déficit'], logTargets: ['Développé décliné · Machine'] },
    ecartes_poulie_hauteur_d_epaule: { variants: ['Écartés · Poulie · Vis-à-vis'], logTargets: ['Écartés · Poulie · Vis-à-vis'] },
    pec_deck_machine: { variants: ['Pec Deck (Écartés) · Machine'], logTargets: ['Pec Deck (Écartés) · Machine'] },
    pompes_normales: { variants: ['Pompes · Poids du corps'], logTargets: ['Pompes · Poids du corps'] },

    // Dos
    tractions_pronation_lestees: { variants: ['Tractions · Poids du corps · Pronation lestée'], logTargets: ['Tractions · Poids du corps · Pronation lestée'] },
    tractions_prise_neutre_lestees: { variants: ['Tractions · Poids du corps · Prise neutre lestée'], logTargets: ['Tractions · Poids du corps · Prise neutre lestée'] },
    tirage_vertical_poitrine_prise_large: { variants: ['Tirage vertical · Poulie · Prise large'], logTargets: ['Tirage vertical · Poulie · Prise large'] },
    tirage_vertical_prise_serree: { variants: ['Tirage vertical · Poulie · Prise serrée'], logTargets: ['Tirage vertical · Poulie · Prise serrée'] },
    rowing_haltere_bucheron: { variants: ['Rowing unilatéral · Haltère · Bûcheron'], logTargets: ['Rowing unilatéral · Haltère · Bûcheron'] },
    rowing_barre_supination_t_bar: { variants: ['Rowing · T-Bar', 'Rowing · Barre · Supination'], logTargets: ['Rowing · T-Bar'] },
    tirage_horizontal_poulie_prise_large: { variants: ['Tirage horizontal · Poulie · Prise large'], logTargets: ['Tirage horizontal · Poulie · Prise large'] },
    tirage_horizontal_seree: { variants: ['Tirage horizontal · Poulie · Prise serrée'], logTargets: ['Tirage horizontal · Poulie · Prise serrée'] },
    prise_large_2_bras: { variants: ['Rowing assis · Machine · Prise large'], logTargets: ['Rowing assis · Machine · Prise large'] },
    machine_rowing_assis: { variants: ['Rowing assis · Machine'], logTargets: ['Rowing assis · Machine'] },
    banc_a_lombaires_leste: { variants: ['Extensions lombaires · Banc · Lesté'], logTargets: ['Extensions lombaires · Banc · Lesté'] },
    good_morning_leger: { variants: ['Good Morning · Barre'], logTargets: ['Good Morning · Barre'] },

    // Épaules
    developpe_militaire_halteres: { variants: ['Développé militaire · Haltères · Assis'], logTargets: ['Développé militaire · Haltères · Assis'] },
    machine_shoulder_press: { variants: ['Développé épaules · Machine'], logTargets: ['Développé épaules · Machine'] },
    developpe_militaire_machine: { variants: ['Développé épaules · Machine'], logTargets: ['Développé épaules · Machine'] },
    pike_push_ups_pieds_sureleves: { variants: ['Pike Push-ups · Poids du corps · Pieds surélevés'], logTargets: ['Pike Push-ups · Poids du corps · Pieds surélevés'] },
    elevations_laterales_halteres: { variants: ['Élévations latérales · Haltères'], logTargets: ['Élévations latérales · Haltères'] },
    elevations_laterales_poulie_basse: { variants: ['Élévations latérales · Poulie basse'], logTargets: ['Élévations latérales · Poulie basse'] },
    halteres_machine_laterale: { variants: ['Élévations latérales · Haltères', 'Élévations latérales · Machine'], logTargets: ['Élévations latérales · Machine'] },
    poulie_basse_machine: { variants: ['Élévations latérales · Poulie basse', 'Élévations latérales · Machine'], logTargets: ['Élévations latérales · Poulie basse'] },
    face_pull_poulie: { variants: ['Face-pull · Poulie · Corde'], logTargets: ['Face-pull · Poulie · Corde'] },
    oiseau_machine_halteres: { variants: ['Oiseau (Reverse Pec Deck) · Machine', 'Oiseau buste penché · Haltères'], logTargets: ['Oiseau (Reverse Pec Deck) · Machine'] },

    // Bras
    barbell_curl_barre_ez: { variants: ['Curl biceps · Barre EZ'], logTargets: ['Curl biceps · Barre EZ'] },
    biceps_halteres: { variants: ['Curl biceps · Haltères'], logTargets: ['Curl biceps · Haltères'] },
    curl_incline_halteres: { variants: ['Curl incliné · Haltères'], logTargets: ['Curl incliné · Haltères'] },
    curl_poulie_basse_barre: { variants: ['Curl biceps · Poulie basse'], logTargets: ['Curl biceps · Poulie basse'] },
    extensions_triceps_poulie_haute: { variants: ['Extensions triceps · Poulie haute'], logTargets: ['Extensions triceps · Poulie haute'] },
    triceps_poulie_basse: { variants: ['Extensions triceps au-dessus de la tête · Poulie'], logTargets: ['Extensions triceps au-dessus de la tête · Poulie'] },
    barre_au_front_ez: { variants: ['Barre au front (Skull Crusher) · Barre EZ'], logTargets: ['Barre au front (Skull Crusher) · Barre EZ'] },
    curl_poulie_barre_v: {
        variants: ['Curl biceps · Poulie basse', 'Extensions triceps · Poulie haute'],
        logTargets: ['Curl biceps · Poulie basse', 'Extensions triceps · Poulie haute']
    },
    superset_curl_incline_pushdown_corde: {
        splitExercises: [
            { title: 'Curl incliné', variants: ['Curl incliné · Haltères', 'Curl biceps · Poulie basse'] },
            { title: 'Extensions triceps corde', variants: ['Extensions triceps · Poulie · Corde', 'Extensions triceps · Poulie haute'] }
        ],
        variants: ['Curl incliné · Haltères'],
        logTargets: ['Curl incliné · Haltères', 'Extensions triceps · Poulie · Corde']
    },
    superset_bras_ez_dips: {
        splitExercises: [
            { title: 'Curl barre EZ', variants: ['Curl biceps · Barre EZ'] },
            { title: 'Dips lestés', variants: ['Dips · Poids du corps · Lesté'] }
        ],
        variants: ['Curl biceps · Barre EZ'],
        logTargets: ['Curl biceps · Barre EZ', 'Dips · Poids du corps · Lesté']
    },

    // Jambes
    presse_a_cuisses_45: { variants: ['Presse à cuisses · Machine · 45°'], logTargets: ['Presse à cuisses · Machine · 45°'] },
    presse_unilaterale: { variants: ['Presse à cuisses · Machine · Unilatérale'], logTargets: ['Presse à cuisses · Machine · Unilatérale'] },
    hack_squat_pendulum_squat: { variants: ['Hack Squat · Machine', 'Pendulum Squat · Machine'], logTargets: ['Hack Squat · Machine'] },
    souleve_de_terre_conventionnel: { variants: ['Soulevé de terre · Barre · Conventionnel'], logTargets: ['Soulevé de terre · Barre · Conventionnel'] },
    souleve_de_terre_roumain_rdl: { variants: ['Soulevé de terre roumain (RDL) · Barre'], logTargets: ['Soulevé de terre roumain (RDL) · Barre'] },
    rdl_halteres: { variants: ['Soulevé de terre roumain (RDL) · Haltères'], logTargets: ['Soulevé de terre roumain (RDL) · Haltères'] },
    rdl_unilateral_haltere: { variants: ['Soulevé de terre roumain (RDL) · Haltère · Unilatéral'], logTargets: ['Soulevé de terre roumain (RDL) · Haltère · Unilatéral'] },
    hip_thrust_lourd: { variants: ['Hip Thrust · Barre'], logTargets: ['Hip Thrust · Barre'] },
    leg_extension_machine: { variants: ['Leg extension · Machine'], logTargets: ['Leg extension · Machine'] },
    sissy_squat_goblet_squat: { variants: ['Goblet Squat · Haltère', 'Sissy Squat · Poids du corps'], logTargets: ['Goblet Squat · Haltère'] },
    leg_curl_assis_ou_allonge: { variants: ['Leg curl · Machine · Assis', 'Leg curl · Machine · Allongé'], logTargets: ['Leg curl · Machine · Assis'] },
    swiss_ball_curl: { variants: ['Leg curl · Swiss Ball'], logTargets: ['Leg curl · Swiss Ball'] },
    fentes_bulgares_halteres: { variants: ['Fentes bulgares · Haltères'], logTargets: ['Fentes bulgares · Haltères'] },
    cossack_squat: { variants: ['Cossack Squat · Poids du corps'], logTargets: ['Cossack Squat · Poids du corps'] },
    superset_adducteurs_abducteurs: {
        splitExercises: [
            { title: 'Adducteurs', variants: ['Adducteurs · Machine', 'Cossack Squat · Poids du corps'] },
            { title: 'Abducteurs', variants: ['Abducteurs · Machine'] }
        ],
        variants: ['Adducteurs · Machine'],
        logTargets: ['Adducteurs · Machine', 'Abducteurs · Machine']
    },
    adducteurs: { variants: ['Adducteurs · Machine'], logTargets: ['Adducteurs · Machine'] },
    abducteurs: { variants: ['Abducteurs · Machine'], logTargets: ['Abducteurs · Machine'] },
    mollets_debout_machine: { variants: ['Mollets · Machine · Debout'], logTargets: ['Mollets · Machine · Debout'] },
    mollets_assis_machine: { variants: ['Mollets · Machine · Assis'], logTargets: ['Mollets · Machine · Assis'] },
    mollets_assis: { variants: ['Mollets · Machine · Assis'], logTargets: ['Mollets · Machine · Assis'] },
    mollets_a_la_presse: { variants: ['Mollets · Presse'], logTargets: ['Mollets · Presse'] },
    mollets_presse: { variants: ['Mollets · Presse'], logTargets: ['Mollets · Presse'] },

    // Abdos
    releves_de_jambes_suspendu: { variants: ['Relevés de jambes · Barre · Suspendu'], logTargets: ['Relevés de jambes · Barre · Suspendu'] },
    crunch_poulie_haute: { variants: ['Crunch · Poulie haute'], logTargets: ['Crunch · Poulie haute'] },
    abdos_machine: { variants: ['Crunch · Machine'], logTargets: ['Crunch · Machine'] },
    l_sit_au_sol: { variants: ['L-Sit · Poids du corps · Sol'], logTargets: ['L-Sit · Poids du corps · Sol'] },
    superset_l_sit_hollow_body_hold: {
        splitExercises: [
            { title: 'L-Sit au sol', variants: ['L-Sit · Poids du corps · Sol'], exoType: 'time' },
            { title: 'Hollow Body Hold', variants: ['Hollow Body Hold · Poids du corps'], exoType: 'time' }
        ],
        variants: ['L-Sit · Poids du corps · Sol'],
        logTargets: ['L-Sit · Poids du corps · Sol', 'Hollow Body Hold · Poids du corps']
    }
};

function getCatalogEntryByKey(mKey) {
    if (!mKey) return null;
    for (let i = 0; i < EXERCISE_CATALOG.length; i++) {
        const item = EXERCISE_CATALOG[i];
        const k = item.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
        if (k === mKey) return item;
    }
    return null;
}
