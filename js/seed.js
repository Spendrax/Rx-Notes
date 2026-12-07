// Starter entries shown on first launch. Each text is { en, fr }.
// They are marked `example: true` so students know to verify them. No doses on purpose:
// doses depend on the patient and the order, and belong in the official drug guide.

const cat = {
  analgesic: { en: 'Analgesics', fr: 'Analgésiques' },
  anticoag: { en: 'Anticoagulants', fr: 'Anticoagulants' },
  diabetes: { en: 'Antidiabetics', fr: 'Antidiabétiques' },
  cardio: { en: 'Cardiovascular', fr: 'Cardiovasculaires' },
  infection: { en: 'Anti-infectives', fr: 'Anti-infectieux' },
  respiratory: { en: 'Respiratory', fr: 'Respiratoires' },
  hormones: { en: 'Hormones', fr: 'Hormones' },
  gi: { en: 'Gastrointestinal', fr: 'Gastro-intestinaux' },
  cns: { en: 'Central nervous system', fr: 'Système nerveux central' },
  electrolytes: { en: 'Electrolytes', fr: 'Électrolytes' },
  antidotes: { en: 'Antidotes', fr: 'Antidotes' },
};

const tag = {
  highAlert: { en: 'high alert', fr: 'alerte élevée' },
  opioid: { en: 'opioid', fr: 'opioïde' },
  labs: { en: 'monitor labs', fr: 'surveiller les labos' },
  vitals: { en: 'check vitals first', fr: 'signes vitaux avant' },
};

const entry = (id, name, category, tags, use, nursing, sideEffects) =>
  ({ id, example: true, name, category, tags, use, nursing, sideEffects });

export const seedEntries = [
  entry('ex-acetaminophen',
    { en: 'Acetaminophen', fr: 'Acétaminophène' }, cat.analgesic, [],
    { en: 'Mild to moderate pain, fever.', fr: 'Douleur légère à modérée, fièvre.' },
    { en: 'Count the total daily amount from all products (many combination products contain it). Overdose damages the liver; antidote: acetylcysteine.',
      fr: 'Calculer la quantité quotidienne totale de tous les produits (plusieurs produits combinés en contiennent). Le surdosage atteint le foie; antidote : acétylcystéine.' },
    { en: 'Rare at usual doses; liver toxicity in overdose.', fr: 'Rares aux doses usuelles; toxicité hépatique en cas de surdosage.' }),

  entry('ex-ibuprofen',
    { en: 'Ibuprofen', fr: 'Ibuprofène' }, cat.analgesic, [],
    { en: 'Pain, inflammation, fever.', fr: 'Douleur, inflammation, fièvre.' },
    { en: 'Give with food. Caution with kidney disease, stomach ulcers, bleeding risk and older adults.',
      fr: 'Donner avec de la nourriture. Prudence en cas d’atteinte rénale, d’ulcère, de risque de saignement et chez la personne âgée.' },
    { en: 'Stomach upset, GI bleeding, kidney injury.', fr: 'Malaises gastriques, saignement digestif, atteinte rénale.' }),

  entry('ex-morphine',
    { en: 'Morphine', fr: 'Morphine' }, cat.analgesic, [tag.highAlert, tag.opioid, tag.vitals],
    { en: 'Moderate to severe pain.', fr: 'Douleur modérée à sévère.' },
    { en: 'Assess respiratory rate, sedation level and pain before and after giving. Antidote: naloxone. Prevent constipation. Fall risk.',
      fr: 'Évaluer la fréquence respiratoire, le niveau de sédation et la douleur avant et après. Antidote : naloxone. Prévenir la constipation. Risque de chute.' },
    { en: 'Respiratory depression, sedation, constipation, nausea, hypotension.', fr: 'Dépression respiratoire, sédation, constipation, nausées, hypotension.' }),

  entry('ex-warfarin',
    { en: 'Warfarin', fr: 'Warfarine' }, cat.anticoag, [tag.highAlert, tag.labs],
    { en: 'Prevent and treat blood clots (e.g., atrial fibrillation, DVT).', fr: 'Prévenir et traiter les caillots (ex. fibrillation auriculaire, TVP).' },
    { en: 'Monitor INR. Antidote: vitamin K. Teach a steady intake of vitamin K foods and to report bleeding. Many drug interactions.',
      fr: 'Surveiller le RNI. Antidote : vitamine K. Enseigner un apport constant en aliments riches en vitamine K et à signaler tout saignement. Nombreuses interactions.' },
    { en: 'Bleeding, bruising.', fr: 'Saignements, ecchymoses.' }),

  entry('ex-heparin',
    { en: 'Heparin', fr: 'Héparine' }, cat.anticoag, [tag.highAlert, tag.labs],
    { en: 'Prevent and treat blood clots.', fr: 'Prévenir et traiter les caillots.' },
    { en: 'Monitor aPTT (unfractionated heparin) and platelets (risk of HIT). Antidote: protamine sulfate.',
      fr: 'Surveiller le TCA (héparine non fractionnée) et les plaquettes (risque de TIH). Antidote : sulfate de protamine.' },
    { en: 'Bleeding, low platelets.', fr: 'Saignements, thrombocytopénie.' }),

  entry('ex-enoxaparin',
    { en: 'Enoxaparin', fr: 'Énoxaparine' }, cat.anticoag, [tag.highAlert],
    { en: 'Prevent DVT; treat blood clots.', fr: 'Prévenir la TVP; traiter les caillots.' },
    { en: 'Give subcut in the abdomen. Don’t expel the air bubble in the prefilled syringe; don’t rub the site. Monitor platelets and bleeding.',
      fr: 'Administrer en SC dans l’abdomen. Ne pas expulser la bulle d’air de la seringue préremplie; ne pas frotter le site. Surveiller les plaquettes et les saignements.' },
    { en: 'Bleeding, bruising at the injection site.', fr: 'Saignements, ecchymoses au site d’injection.' }),

  entry('ex-insulin-regular',
    { en: 'Insulin (regular)', fr: 'Insuline (régulière)' }, cat.diabetes, [tag.highAlert],
    { en: 'Lower blood glucose (diabetes, hyperglycemia).', fr: 'Abaisser la glycémie (diabète, hyperglycémie).' },
    { en: 'Check blood glucose before giving. Know the signs of hypoglycemia (sweating, shakiness, confusion). Regular insulin is the type that can be given IV.',
      fr: 'Vérifier la glycémie avant. Connaître les signes d’hypoglycémie (sudation, tremblements, confusion). L’insuline régulière est celle qui peut être donnée IV.' },
    { en: 'Hypoglycemia; low potassium (IV).', fr: 'Hypoglycémie; hypokaliémie (IV).' }),

  entry('ex-metformin',
    { en: 'Metformin', fr: 'Metformine' }, cat.diabetes, [tag.labs],
    { en: 'Type 2 diabetes.', fr: 'Diabète de type 2.' },
    { en: 'Give with meals. Monitor kidney function. Often held around tests with iodinated contrast, per protocol.',
      fr: 'Donner aux repas. Surveiller la fonction rénale. Souvent suspendue autour d’un examen avec produit de contraste iodé, selon le protocole.' },
    { en: 'Stomach upset, diarrhea; rarely lactic acidosis.', fr: 'Malaises gastriques, diarrhée; rarement acidose lactique.' }),

  entry('ex-furosemide',
    { en: 'Furosemide', fr: 'Furosémide' }, cat.cardio, [tag.labs],
    { en: 'Edema, heart failure, hypertension.', fr: 'Œdème, insuffisance cardiaque, hypertension.' },
    { en: 'Monitor potassium, blood pressure, intake and output, and daily weight. Give in the morning.',
      fr: 'Surveiller le potassium, la pression artérielle, les ingesta/excreta et le poids quotidien. Donner le matin.' },
    { en: 'Low potassium, dehydration, hypotension, hearing damage (ototoxicity).', fr: 'Hypokaliémie, déshydratation, hypotension, ototoxicité.' }),

  entry('ex-digoxin',
    { en: 'Digoxin', fr: 'Digoxine' }, cat.cardio, [tag.highAlert, tag.vitals, tag.labs],
    { en: 'Heart failure, atrial fibrillation.', fr: 'Insuffisance cardiaque, fibrillation auriculaire.' },
    { en: 'Take the apical pulse for 1 full minute; hold and report if below the ordered limit (often under 60). Low potassium increases toxicity.',
      fr: 'Prendre le pouls apical 1 minute complète; suspendre et aviser s’il est sous la limite prescrite (souvent moins de 60). L’hypokaliémie augmente la toxicité.' },
    { en: 'Toxicity: nausea, vomiting, vision changes (yellow-green halos), slow heart rate.', fr: 'Toxicité : nausées, vomissements, troubles visuels (halos jaune-vert), bradycardie.' }),

  entry('ex-metoprolol',
    { en: 'Metoprolol', fr: 'Métoprolol' }, cat.cardio, [tag.vitals],
    { en: 'Hypertension, angina, heart failure, after a heart attack.', fr: 'Hypertension, angine, insuffisance cardiaque, après un infarctus.' },
    { en: 'Check heart rate and blood pressure before giving. Don’t stop suddenly. May hide the signs of hypoglycemia.',
      fr: 'Vérifier la fréquence cardiaque et la pression artérielle avant. Ne pas cesser brusquement. Peut masquer les signes d’hypoglycémie.' },
    { en: 'Slow heart rate, hypotension, fatigue, dizziness.', fr: 'Bradycardie, hypotension, fatigue, étourdissements.' }),

  entry('ex-lisinopril',
    { en: 'Lisinopril', fr: 'Lisinopril' }, cat.cardio, [tag.vitals],
    { en: 'Hypertension, heart failure.', fr: 'Hypertension, insuffisance cardiaque.' },
    { en: 'Monitor blood pressure (first-dose hypotension) and potassium. Report swelling of the face or lips (angioedema).',
      fr: 'Surveiller la pression artérielle (hypotension à la première dose) et le potassium. Signaler toute enflure du visage ou des lèvres (angiœdème).' },
    { en: 'Dry cough, high potassium, dizziness, angioedema.', fr: 'Toux sèche, hyperkaliémie, étourdissements, angiœdème.' }),

  entry('ex-atorvastatin',
    { en: 'Atorvastatin', fr: 'Atorvastatine' }, cat.cardio, [tag.labs],
    { en: 'High cholesterol, cardiovascular prevention.', fr: 'Cholestérol élevé, prévention cardiovasculaire.' },
    { en: 'Report unexplained muscle pain. Monitor liver enzymes as ordered.',
      fr: 'Signaler toute douleur musculaire inexpliquée. Surveiller les enzymes hépatiques selon l’ordonnance.' },
    { en: 'Muscle pain, rarely muscle breakdown (rhabdomyolysis); raised liver enzymes.', fr: 'Douleurs musculaires, rarement rhabdomyolyse; hausse des enzymes hépatiques.' }),

  entry('ex-amoxicillin',
    { en: 'Amoxicillin', fr: 'Amoxicilline' }, cat.infection, [],
    { en: 'Bacterial infections.', fr: 'Infections bactériennes.' },
    { en: 'Ask about penicillin allergy before the first dose; watch for anaphylaxis. Teach to finish the full course.',
      fr: 'Vérifier l’allergie aux pénicillines avant la première dose; surveiller l’anaphylaxie. Enseigner à terminer le traitement.' },
    { en: 'Diarrhea, rash, allergic reaction.', fr: 'Diarrhée, éruption cutanée, réaction allergique.' }),

  entry('ex-salbutamol',
    { en: 'Salbutamol (albuterol)', fr: 'Salbutamol' }, cat.respiratory, [],
    { en: 'Quick relief of bronchospasm (asthma, COPD) — the “rescue” inhaler.', fr: 'Soulagement rapide du bronchospasme (asthme, MPOC) — la pompe « de secours ».' },
    { en: 'Teach inhaler technique (with a spacer). Needing it more and more often means poor control: report it.',
      fr: 'Enseigner la technique d’inhalation (avec chambre d’espacement). Un usage de plus en plus fréquent signale un mauvais contrôle : à signaler.' },
    { en: 'Fast heart rate, tremor, nervousness.', fr: 'Tachycardie, tremblements, nervosité.' }),

  entry('ex-levothyroxine',
    { en: 'Levothyroxine', fr: 'Lévothyroxine' }, cat.hormones, [tag.labs],
    { en: 'Hypothyroidism.', fr: 'Hypothyroïdie.' },
    { en: 'Give in the morning on an empty stomach, 30–60 minutes before breakfast. Watch for signs of too much (palpitations, insomnia).',
      fr: 'Donner le matin à jeun, 30 à 60 minutes avant le déjeuner. Surveiller les signes de dose trop forte (palpitations, insomnie).' },
    { en: 'If the dose is too high: fast heart rate, weight loss, heat intolerance.', fr: 'Si la dose est trop forte : tachycardie, perte de poids, intolérance à la chaleur.' }),

  entry('ex-prednisone',
    { en: 'Prednisone', fr: 'Prednisone' }, cat.hormones, [],
    { en: 'Inflammation, autoimmune conditions, asthma flares.', fr: 'Inflammation, maladies auto-immunes, crises d’asthme.' },
    { en: 'Give with food. Don’t stop suddenly after long use (taper). Monitor blood glucose and signs of infection.',
      fr: 'Donner avec de la nourriture. Ne pas cesser brusquement après un usage prolongé (sevrage progressif). Surveiller la glycémie et les signes d’infection.' },
    { en: 'High blood glucose, infection risk, mood changes, fluid retention.', fr: 'Hyperglycémie, risque d’infection, changements d’humeur, rétention d’eau.' }),

  entry('ex-ondansetron',
    { en: 'Ondansetron', fr: 'Ondansétron' }, cat.gi, [],
    { en: 'Nausea and vomiting.', fr: 'Nausées et vomissements.' },
    { en: 'Watch for QT prolongation in patients at risk.', fr: 'Surveiller l’allongement de l’intervalle QT chez les patients à risque.' },
    { en: 'Headache, constipation.', fr: 'Céphalées, constipation.' }),

  entry('ex-pantoprazole',
    { en: 'Pantoprazole', fr: 'Pantoprazole' }, cat.gi, [],
    { en: 'GERD, stomach ulcers, ulcer prevention.', fr: 'RGO, ulcères gastriques, prévention des ulcères.' },
    { en: 'Give before a meal. Long-term use: risk of C. difficile, low magnesium, low vitamin B12.',
      fr: 'Donner avant un repas. Usage prolongé : risque de C. difficile, hypomagnésémie, carence en vitamine B12.' },
    { en: 'Headache, diarrhea.', fr: 'Céphalées, diarrhée.' }),

  entry('ex-lorazepam',
    { en: 'Lorazepam', fr: 'Lorazépam' }, cat.cns, [tag.vitals],
    { en: 'Anxiety, seizures, sedation.', fr: 'Anxiété, convulsions, sédation.' },
    { en: 'Monitor breathing and sedation; fall risk. Antidote: flumazenil. Avoid alcohol.',
      fr: 'Surveiller la respiration et la sédation; risque de chute. Antidote : flumazénil. Éviter l’alcool.' },
    { en: 'Drowsiness, confusion, respiratory depression.', fr: 'Somnolence, confusion, dépression respiratoire.' }),

  entry('ex-potassium-chloride',
    { en: 'Potassium chloride', fr: 'Chlorure de potassium' }, cat.electrolytes, [tag.highAlert, tag.labs],
    { en: 'Low potassium (hypokalemia).', fr: 'Potassium bas (hypokaliémie).' },
    { en: 'NEVER give IV push: always diluted. Monitor potassium levels and kidney function. Give oral forms with food and water.',
      fr: 'JAMAIS en IV direct : toujours dilué. Surveiller la kaliémie et la fonction rénale. Donner la forme orale avec nourriture et eau.' },
    { en: 'High potassium, stomach irritation, pain at the IV site.', fr: 'Hyperkaliémie, irritation gastrique, douleur au site IV.' }),

  entry('ex-naloxone',
    { en: 'Naloxone', fr: 'Naloxone' }, cat.antidotes, [tag.opioid],
    { en: 'Reverse an opioid overdose.', fr: 'Renverser une surdose d’opioïdes.' },
    { en: 'Wears off sooner than many opioids: keep monitoring, repeat doses may be needed. Can cause sudden withdrawal.',
      fr: 'Agit moins longtemps que plusieurs opioïdes : poursuivre la surveillance, des doses répétées peuvent être nécessaires. Peut provoquer un sevrage brusque.' },
    { en: 'Withdrawal symptoms, return of pain, fast heart rate.', fr: 'Symptômes de sevrage, retour de la douleur, tachycardie.' }),
];
