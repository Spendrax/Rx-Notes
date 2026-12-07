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
];
