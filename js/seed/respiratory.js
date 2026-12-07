import { drug, cat } from './helpers.js';

export default [
  drug('salbutamol', ['Salbutamol (albuterol)', 'Salbutamol'], cat.respiratory, [],
    ['Quick relief of bronchospasm (asthma, COPD) — the “rescue” inhaler.', 'Soulagement rapide du bronchospasme (asthme, MPOC) — la pompe « de secours ».'],
    ['Short-acting beta-2 agonist: relaxes the smooth muscle around the airways within minutes.', 'Bêta-2 agoniste à courte action : détend en quelques minutes le muscle lisse autour des voies respiratoires.'],
    ['Teach inhaler technique (with a spacer). Needing it more and more often means poor control: report it.',
      'Enseigner la technique d’inhalation (avec chambre d’espacement). Un usage de plus en plus fréquent signale un mauvais contrôle : à signaler.'],
    ['Fast heart rate, tremor, nervousness, low potassium.', 'Tachycardie, tremblements, nervosité, hypokaliémie.']),

  drug('ipratropium', ['Ipratropium', 'Ipratropium'], cat.respiratory, [],
    ['COPD; added to salbutamol in asthma attacks.', 'MPOC; ajouté au salbutamol lors de crises d’asthme.'],
    ['Anticholinergic: blocks acetylcholine in the airways, which relaxes them and reduces mucus.', 'Anticholinergique : bloque l’acétylcholine dans les voies respiratoires, qui se détendent et produisent moins de mucus.'],
    ['Avoid spraying in the eyes. Teach inhaler technique.', 'Éviter de vaporiser dans les yeux. Enseigner la technique d’inhalation.'],
    ['Dry mouth, cough.', 'Bouche sèche, toux.']),

  drug('tiotropium', ['Tiotropium', 'Tiotropium'], cat.respiratory, [],
    ['COPD maintenance (once a day).', 'Traitement d’entretien de la MPOC (une fois par jour).'],
    ['Long-acting anticholinergic: keeps the airways open for 24 hours by blocking acetylcholine.', 'Anticholinergique à longue action : garde les voies respiratoires ouvertes 24 heures en bloquant l’acétylcholine.'],
    ['Not a rescue inhaler. Caution with glaucoma and urinary retention.', 'Pas une pompe de secours. Prudence en cas de glaucome et de rétention urinaire.'],
    ['Dry mouth, constipation, urinary retention.', 'Bouche sèche, constipation, rétention urinaire.']),

  drug('fluticasone', ['Fluticasone (inhaled)', 'Fluticasone (inhalée)'], cat.respiratory, [],
    ['Asthma control (daily “preventer”).', 'Contrôle de l’asthme (traitement de fond quotidien).'],
    ['Inhaled corticosteroid: calms inflammation and swelling in the airways over days to weeks.', 'Corticostéroïde inhalé : calme l’inflammation et l’enflure des voies respiratoires en quelques jours à semaines.'],
    ['Not for an attack. Rinse mouth and spit after each use (prevents thrush).', 'Pas pour une crise. Rincer la bouche et cracher après chaque usage (prévient le muguet).'],
    ['Thrush (oral yeast infection), hoarse voice.', 'Muguet (candidose buccale), voix rauque.']),

  drug('montelukast', ['Montelukast', 'Montélukast'], cat.respiratory, [],
    ['Asthma prevention, seasonal allergies.', 'Prévention de l’asthme, allergies saisonnières.'],
    ['Blocks leukotriene receptors (leukotrienes cause airway swelling, mucus and narrowing).', 'Bloque les récepteurs des leucotriènes (qui causent enflure, mucus et rétrécissement des voies respiratoires).'],
    ['Give in the evening. Report mood changes, nightmares or suicidal thoughts.', 'Donner le soir. Signaler les changements d’humeur, les cauchemars ou les idées suicidaires.'],
    ['Headache, mood and sleep changes.', 'Céphalées, changements d’humeur et du sommeil.']),
];
