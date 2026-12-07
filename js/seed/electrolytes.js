import { drug, cat, tag } from './helpers.js';

export default [
  drug('potassium-chloride', ['Potassium chloride', 'Chlorure de potassium'], cat.electrolytes, [tag.highAlert, tag.labs],
    ['Low potassium (hypokalemia).', 'Potassium bas (hypokaliémie).'],
    ['Replaces potassium, which cells need for normal nerve signals and heart and muscle contraction.', 'Remplace le potassium, nécessaire aux signaux nerveux et à la contraction du cœur et des muscles.'],
    ['NEVER give IV push: always diluted. Monitor potassium levels and kidney function. Give oral forms with food and water.',
      'JAMAIS en IV direct : toujours dilué. Surveiller la kaliémie et la fonction rénale. Donner la forme orale avec nourriture et eau.'],
    ['High potassium, stomach irritation, pain at the IV site.', 'Hyperkaliémie, irritation gastrique, douleur au site IV.']),

  drug('magnesium-sulfate', ['Magnesium sulfate', 'Sulfate de magnésium'], cat.electrolytes, [tag.highAlert, tag.vitals],
    ['Low magnesium, preventing seizures in pre-eclampsia, torsades de pointes, severe asthma.', 'Magnésium bas, prévention des convulsions en prééclampsie, torsades de pointes, asthme sévère.'],
    ['Replaces magnesium; calms nerve and muscle excitability and relaxes smooth muscle.', 'Remplace le magnésium; calme l’excitabilité des nerfs et des muscles et détend le muscle lisse.'],
    ['IV by pump. Check reflexes, breathing and urine output. Toxicity: loss of reflexes, slow breathing. Antidote: calcium gluconate.',
      'IV par pompe. Vérifier les réflexes, la respiration et la diurèse. Toxicité : perte des réflexes, respiration lente. Antidote : gluconate de calcium.'],
    ['Flushing, low blood pressure, weakness; toxicity at high levels.', 'Rougeurs, hypotension, faiblesse; toxicité à taux élevés.']),

  drug('calcium-gluconate', ['Calcium gluconate', 'Gluconate de calcium'], cat.electrolytes, [tag.labs],
    ['Low calcium; protects the heart in high potassium; magnesium toxicity.', 'Calcium bas; protège le cœur en hyperkaliémie; toxicité au magnésium.'],
    ['Replaces calcium and stabilizes heart cell membranes.', 'Remplace le calcium et stabilise la membrane des cellules cardiaques.'],
    ['Give IV slowly with cardiac monitoring. Check the IV site (irritating if it leaks). Caution with digoxin.', 'Donner IV lentement avec monitorage cardiaque. Vérifier le site IV (irritant en cas d’extravasation). Prudence avec la digoxine.'],
    ['Slow heart rate if given too fast, tingling, irritation at the IV site.', 'Bradycardie si trop rapide, picotements, irritation au site IV.']),

  drug('sodium-chloride-09', ['Sodium chloride 0.9% (normal saline)', 'Chlorure de sodium 0,9 % (NaCl 0,9 %)'], cat.electrolytes, [],
    ['Fluid replacement, dehydration, flushing IV lines, giving IV drugs and blood.', 'Remplacement liquidien, déshydratation, rinçage des voies IV, administration de médicaments et de sang.'],
    ['Isotonic fluid: same concentration as blood, so it stays in the blood vessels and the space around cells.', 'Soluté isotonique : même concentration que le sang, reste dans les vaisseaux et l’espace autour des cellules.'],
    ['Watch for fluid overload: crackles, shortness of breath, swelling, weight gain. Monitor intake and output.', 'Surveiller la surcharge liquidienne : crépitants, essoufflement, œdème, prise de poids. Surveiller les ingesta/excreta.'],
    ['Fluid overload, high sodium and chloride with large volumes.', 'Surcharge liquidienne, hypernatrémie et hyperchlorémie avec de grands volumes.']),

  drug('ringer-lactate', ['Ringer’s lactate', 'Lactate Ringer'], cat.electrolytes, [],
    ['Fluid replacement: blood loss, burns, surgery.', 'Remplacement liquidien : perte de sang, brûlures, chirurgie.'],
    ['Isotonic “balanced” fluid with sodium, potassium, calcium and lactate (the liver turns lactate into bicarbonate).', 'Soluté isotonique « équilibré » avec sodium, potassium, calcium et lactate (le foie transforme le lactate en bicarbonate).'],
    ['Watch for fluid overload. Caution in severe liver failure. Contains calcium: check compatibility with blood and some drugs.', 'Surveiller la surcharge liquidienne. Prudence en insuffisance hépatique sévère. Contient du calcium : vérifier la compatibilité avec le sang et certains médicaments.'],
    ['Fluid overload.', 'Surcharge liquidienne.']),

  drug('dextrose-50', ['Dextrose 50% (D50W)', 'Dextrose 50 % (D50W)'], cat.electrolytes, [],
    ['Severe hypoglycemia when the person cannot swallow.', 'Hypoglycémie sévère quand la personne ne peut pas avaler.'],
    ['Concentrated sugar that raises blood glucose within minutes.', 'Sucre concentré qui augmente la glycémie en quelques minutes.'],
    ['IV in a good vein: very irritating if it leaks. Recheck glucose and give food once awake.', 'IV dans une bonne veine : très irritant en cas de fuite. Revérifier la glycémie et donner à manger une fois réveillé.'],
    ['Vein irritation, tissue damage if it leaks, high glucose.', 'Irritation veineuse, lésions tissulaires en cas de fuite, hyperglycémie.']),

  drug('sodium-bicarbonate', ['Sodium bicarbonate', 'Bicarbonate de sodium'], cat.electrolytes, [tag.labs],
    ['Severe metabolic acidosis, some overdoses, high potassium.', 'Acidose métabolique sévère, certaines intoxications, hyperkaliémie.'],
    ['Base that neutralizes acid in the blood (raises pH).', 'Base qui neutralise l’acide dans le sang (augmente le pH).'],
    ['Monitor blood gases, potassium and sodium. Don’t mix with calcium (forms a precipitate). Irritating if it leaks.', 'Surveiller les gaz sanguins, le potassium et le sodium. Ne pas mélanger avec du calcium (précipité). Irritant en cas de fuite.'],
    ['Alkalosis, high sodium, low potassium.', 'Alcalose, hypernatrémie, hypokaliémie.']),

  drug('sodium-polystyrene', ['Sodium polystyrene sulfonate', 'Polystyrène sulfonate de sodium'], cat.electrolytes, [tag.labs],
    ['High potassium (not an emergency treatment).', 'Hyperkaliémie (pas un traitement d’urgence).'],
    ['Resin that swaps sodium for potassium in the gut; the potassium leaves in the stool.', 'Résine qui échange le sodium contre le potassium dans l’intestin; le potassium est éliminé dans les selles.'],
    ['Works slowly (hours). Monitor potassium, sodium and bowel movements. Separate other oral medications.', 'Agit lentement (heures). Surveiller le potassium, le sodium et les selles. Espacer les autres médicaments oraux.'],
    ['Constipation, nausea, low potassium, fluid retention.', 'Constipation, nausées, hypokaliémie, rétention d’eau.']),

  drug('dextrose-5', ['Dextrose 5% in water (D5W)', 'Dextrose 5 % (D5W)'], cat.electrolytes, [tag.labs],
    ['Provide free water; carry some IV medications; prevent low glucose.', 'Fournir de l’eau libre; véhiculer certains médicaments IV; prévenir l’hypoglycémie.'],
    ['Isotonic in the bag, but the sugar is used quickly, leaving plain water that moves into the cells.', 'Isotonique dans le sac, mais le sucre est vite utilisé, ce qui laisse de l’eau libre qui entre dans les cellules.'],
    ['Not for replacing blood volume. Watch sodium (can drop) and glucose. Caution with brain injury (cell swelling).', 'Pas pour remplacer le volume sanguin. Surveiller le sodium (peut baisser) et la glycémie. Prudence en cas d’atteinte cérébrale (œdème cellulaire).'],
    ['Low sodium, high glucose, fluid overload.', 'Hyponatrémie, hyperglycémie, surcharge liquidienne.']),

  drug('sodium-chloride-3', ['Sodium chloride 3% (hypertonic saline)', 'Chlorure de sodium 3 % (salin hypertonique)'], cat.electrolytes, [tag.highAlert, tag.labs],
    ['Severe low sodium with symptoms; brain swelling.', 'Hyponatrémie sévère symptomatique; œdème cérébral.'],
    ['Hypertonic fluid: pulls water out of swollen cells (including brain cells) into the blood.', 'Soluté hypertonique : attire l’eau hors des cellules enflées (incluant les cellules du cerveau) vers le sang.'],
    ['By pump, often with frequent sodium checks. Sodium must not rise too fast (risk of permanent brain damage). Watch for fluid overload.', 'Par pompe, avec des contrôles fréquents du sodium. Le sodium ne doit pas monter trop vite (risque d’atteinte cérébrale permanente). Surveiller la surcharge liquidienne.'],
    ['Fluid overload, sodium rising too fast, vein irritation.', 'Surcharge liquidienne, hausse trop rapide du sodium, irritation veineuse.']),

  drug('albumin', ['Albumin', 'Albumine'], cat.electrolytes, [tag.vitals],
    ['Low blood volume, burns, large paracentesis, low albumin with fluid problems.', 'Hypovolémie, brûlures, paracentèse importante, albumine basse avec troubles liquidiens.'],
    ['Protein that holds fluid inside the blood vessels (oncotic pressure).', 'Protéine qui retient le liquide dans les vaisseaux (pression oncotique).'],
    ['Made from donated blood: follow blood product procedures. Watch for fluid overload.', 'Fabriquée à partir de sang donné : suivre les procédures des produits sanguins. Surveiller la surcharge liquidienne.'],
    ['Fluid overload, allergic reaction (rare).', 'Surcharge liquidienne, réaction allergique (rare).']),
];
