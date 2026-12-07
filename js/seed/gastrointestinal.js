import { drug, cat, tag } from './helpers.js';

export default [
  drug('ondansetron', ['Ondansetron', 'Ondansétron'], cat.gi, [],
    ['Nausea and vomiting (chemotherapy, surgery).', 'Nausées et vomissements (chimiothérapie, chirurgie).'],
    ['Blocks serotonin (5-HT3) receptors in the gut and in the brain’s vomiting centre.', 'Bloque les récepteurs de la sérotonine (5-HT3) dans l’intestin et dans le centre du vomissement.'],
    ['Watch for QT prolongation in patients at risk.', 'Surveiller l’allongement de l’intervalle QT chez les patients à risque.'],
    ['Headache, constipation.', 'Céphalées, constipation.']),

  drug('metoclopramide', ['Metoclopramide', 'Métoclopramide'], cat.gi, [],
    ['Nausea, slow stomach emptying (gastroparesis).', 'Nausées, vidange gastrique lente (gastroparésie).'],
    ['Blocks dopamine in the brain (less nausea) and speeds up stomach and gut movement.', 'Bloque la dopamine dans le cerveau (moins de nausées) et accélère les mouvements de l’estomac et de l’intestin.'],
    ['Report abnormal movements (face, tongue, restlessness). Short use preferred.', 'Signaler les mouvements anormaux (visage, langue, agitation). Usage court de préférence.'],
    ['Drowsiness, restlessness, movement disorders (tardive dyskinesia).', 'Somnolence, agitation, troubles du mouvement (dyskinésie tardive).']),

  drug('dimenhydrinate', 'Dimenhydrinate', cat.gi, [tag.fallRisk],
    ['Nausea, vomiting, motion sickness.', 'Nausées, vomissements, mal des transports.'],
    ['Antihistamine (H1) with anticholinergic effects: calms the inner ear and the vomiting centre.', 'Antihistaminique (H1) avec effets anticholinergiques : calme l’oreille interne et le centre du vomissement.'],
    ['Causes drowsiness: fall risk. Caution in older adults (confusion).', 'Cause de la somnolence : risque de chute. Prudence chez la personne âgée (confusion).'],
    ['Drowsiness, dry mouth, confusion, urinary retention.', 'Somnolence, bouche sèche, confusion, rétention urinaire.']),

  drug('pantoprazole', ['Pantoprazole', 'Pantoprazole'], cat.gi, [],
    ['GERD, stomach ulcers, ulcer prevention.', 'RGO, ulcères gastriques, prévention des ulcères.'],
    ['Proton pump inhibitor: switches off the pumps in the stomach lining that release acid.', 'Inhibiteur de la pompe à protons : désactive les pompes de la paroi de l’estomac qui libèrent l’acide.'],
    ['Give before a meal. Long-term use: risk of C. difficile, low magnesium, low vitamin B12.',
      'Donner avant un repas. Usage prolongé : risque de C. difficile, hypomagnésémie, carence en vitamine B12.'],
    ['Headache, diarrhea.', 'Céphalées, diarrhée.']),

  drug('famotidine', ['Famotidine', 'Famotidine'], cat.gi, [],
    ['Heartburn, GERD, ulcers.', 'Brûlures d’estomac, RGO, ulcères.'],
    ['H2 blocker: blocks histamine receptors on stomach cells, which lowers acid production.', 'Anti-H2 : bloque les récepteurs de l’histamine des cellules de l’estomac, ce qui diminue l’acidité.'],
    ['Lower dose with kidney problems. Watch for confusion in older adults.', 'Dose plus faible si atteinte rénale. Surveiller la confusion chez la personne âgée.'],
    ['Headache, constipation or diarrhea.', 'Céphalées, constipation ou diarrhée.']),

  drug('sennosides', ['Sennosides (senna)', 'Sennosides (séné)'], cat.gi, [],
    ['Constipation (often with opioids).', 'Constipation (souvent avec les opioïdes).'],
    ['Stimulant laxative: irritates the colon so it contracts more and moves stool along.', 'Laxatif stimulant : stimule le côlon qui se contracte davantage et fait avancer les selles.'],
    ['Usually given at bedtime (works in 6–12 hours). Encourage fluids and activity.', 'Habituellement donné au coucher (agit en 6 à 12 heures). Encourager l’hydratation et l’activité.'],
    ['Cramps, diarrhea.', 'Crampes, diarrhée.']),

  drug('lactulose', ['Lactulose', 'Lactulose'], cat.gi, [tag.labs],
    ['Constipation; hepatic encephalopathy (high ammonia).', 'Constipation; encéphalopathie hépatique (ammoniac élevé).'],
    ['Osmotic laxative: pulls water into the colon. Also traps ammonia in the gut so it leaves in the stool.', 'Laxatif osmotique : attire l’eau dans le côlon. Piège aussi l’ammoniac dans l’intestin pour qu’il soit éliminé dans les selles.'],
    ['For encephalopathy, the goal is often 2–3 soft stools a day. Monitor electrolytes and hydration.', 'En encéphalopathie, le but est souvent 2 à 3 selles molles par jour. Surveiller les électrolytes et l’hydratation.'],
    ['Bloating, gas, diarrhea, dehydration.', 'Ballonnements, gaz, diarrhée, déshydratation.']),

  drug('polyethylene-glycol', ['Polyethylene glycol (PEG 3350)', 'Polyéthylèneglycol (PEG 3350)'], cat.gi, [],
    ['Constipation; bowel prep before colonoscopy.', 'Constipation; préparation intestinale avant une coloscopie.'],
    ['Osmotic laxative: holds water in the stool so it is softer and easier to pass.', 'Laxatif osmotique : retient l’eau dans les selles, qui sont plus molles et plus faciles à évacuer.'],
    ['Dissolve in a full glass of liquid. Takes 1–3 days for constipation.', 'Dissoudre dans un grand verre de liquide. Prend 1 à 3 jours pour la constipation.'],
    ['Bloating, diarrhea.', 'Ballonnements, diarrhée.']),

  drug('loperamide', ['Loperamide', 'Lopéramide'], cat.gi, [],
    ['Diarrhea.', 'Diarrhée.'],
    ['Acts on opioid receptors in the gut wall (not the brain): slows gut movement so more water is absorbed.', 'Agit sur les récepteurs opioïdes de la paroi intestinale (pas le cerveau) : ralentit l’intestin, qui absorbe plus d’eau.'],
    ['Not for bloody diarrhea, fever or suspected C. difficile. Encourage fluids.', 'Pas en cas de diarrhée sanglante, de fièvre ou de C. difficile soupçonné. Encourager l’hydratation.'],
    ['Constipation, cramps.', 'Constipation, crampes.']),

  drug('omeprazole', ['Omeprazole', 'Oméprazole'], cat.gi, [],
    ['GERD, ulcers, H. pylori (with antibiotics).', 'RGO, ulcères, H. pylori (avec des antibiotiques).'],
    ['Proton pump inhibitor: switches off the acid pumps in the stomach lining.', 'Inhibiteur de la pompe à protons : désactive les pompes à acide de la paroi de l’estomac.'],
    ['Give 30–60 minutes before a meal. Don’t crush capsules. Long-term use: C. difficile, low magnesium, low B12.', 'Donner 30 à 60 minutes avant un repas. Ne pas écraser. Usage prolongé : C. difficile, hypomagnésémie, carence en B12.'],
    ['Headache, diarrhea.', 'Céphalées, diarrhée.']),

  drug('sucralfate', ['Sucralfate', 'Sucralfate'], cat.gi, [],
    ['Stomach and duodenal ulcers.', 'Ulcères de l’estomac et du duodénum.'],
    ['Forms a protective coating over the ulcer, like a bandage against acid.', 'Forme une couche protectrice sur l’ulcère, comme un pansement contre l’acide.'],
    ['Give on an empty stomach. Separate other medications by 2 hours (it blocks their absorption).', 'Donner à jeun. Espacer les autres médicaments de 2 heures (bloque leur absorption).'],
    ['Constipation.', 'Constipation.']),

  drug('prochlorperazine', ['Prochlorperazine', 'Prochlorpérazine'], cat.gi, [tag.fallRisk],
    ['Severe nausea and vomiting, vertigo.', 'Nausées et vomissements sévères, vertiges.'],
    ['Blocks dopamine in the brain’s vomiting trigger zone.', 'Bloque la dopamine dans la zone du cerveau qui déclenche le vomissement.'],
    ['Watch for abnormal movements and restlessness. Drowsiness: fall risk.', 'Surveiller les mouvements anormaux et l’agitation. Somnolence : risque de chute.'],
    ['Drowsiness, movement disorders, low blood pressure.', 'Somnolence, troubles du mouvement, hypotension.']),

  drug('bisacodyl', ['Bisacodyl', 'Bisacodyl'], cat.gi, [],
    ['Constipation; bowel prep.', 'Constipation; préparation intestinale.'],
    ['Stimulant laxative: makes the colon contract more.', 'Laxatif stimulant : fait contracter davantage le côlon.'],
    ['Tablets: don’t crush or chew; not within 1 hour of milk or antacids. Suppository works in 15–60 minutes.', 'Comprimés : ne pas écraser ni mâcher; pas dans l’heure suivant du lait ou un antiacide. Le suppositoire agit en 15 à 60 minutes.'],
    ['Cramps, diarrhea.', 'Crampes, diarrhée.']),

  drug('docusate', ['Docusate', 'Docusate'], cat.gi, [],
    ['Stool softener (to avoid straining).', 'Émollient des selles (pour éviter l’effort).'],
    ['Lets water and fat mix into the stool so it is softer.', 'Permet à l’eau et aux graisses de pénétrer dans les selles, qui deviennent plus molles.'],
    ['Weak effect alone; often not enough for opioid constipation. Encourage fluids.', 'Effet faible seul; souvent insuffisant pour la constipation due aux opioïdes. Encourager l’hydratation.'],
    ['Rarely cramps.', 'Rarement des crampes.']),
];
