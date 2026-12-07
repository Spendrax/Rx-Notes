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

  drug('budesonide-formoterol', ['Budesonide-formoterol', 'Budésonide-formotérol'], cat.respiratory, [],
    ['Asthma and COPD control; in some asthma plans also used as the reliever.', 'Contrôle de l’asthme et de la MPOC; dans certains plans d’asthme, sert aussi de soulagement.'],
    ['Inhaled corticosteroid (calms inflammation) + long-acting beta-2 agonist that starts fast (opens the airways for about 12 hours).',
      'Corticostéroïde inhalé (calme l’inflammation) + bêta-2 agoniste à longue action qui agit vite (ouvre les bronches environ 12 heures).'],
    ['Follow the person’s written asthma plan. Rinse mouth and spit after use.', 'Suivre le plan d’action écrit de la personne. Rincer la bouche et cracher après usage.'],
    ['Thrush, hoarse voice, tremor, fast heart rate.', 'Muguet, voix rauque, tremblements, tachycardie.']),

  drug('salmeterol-fluticasone', ['Salmeterol-fluticasone', 'Salmétérol-fluticasone'], cat.respiratory, [],
    ['Asthma and COPD maintenance.', 'Traitement d’entretien de l’asthme et de la MPOC.'],
    ['Inhaled corticosteroid + long-acting beta-2 agonist (keeps airways open about 12 hours).', 'Corticostéroïde inhalé + bêta-2 agoniste à longue action (garde les bronches ouvertes environ 12 heures).'],
    ['Not a rescue inhaler (slow start). Rinse mouth and spit after use.', 'Pas une pompe de secours (début lent). Rincer la bouche et cracher après usage.'],
    ['Thrush, hoarse voice, headache.', 'Muguet, voix rauque, céphalées.']),

  drug('budesonide-inhaled', ['Budesonide (inhaled or nebulized)', 'Budésonide (inhalé ou nébulisé)'], cat.respiratory, [],
    ['Asthma control, including young children (nebulizer).', 'Contrôle de l’asthme, incluant les jeunes enfants (nébuliseur).'],
    ['Inhaled corticosteroid: calms airway inflammation over days to weeks.', 'Corticostéroïde inhalé : calme l’inflammation des voies respiratoires en quelques jours à semaines.'],
    ['Not for an attack. Rinse mouth after; wipe the face after a nebulizer mask.', 'Pas pour une crise. Rincer la bouche après; essuyer le visage après un masque de nébulisation.'],
    ['Thrush, hoarse voice.', 'Muguet, voix rauque.']),

  drug('umeclidinium-vilanterol', ['Umeclidinium-vilanterol', 'Uméclidinium-vilantérol'], cat.respiratory, [],
    ['COPD maintenance (once a day).', 'Traitement d’entretien de la MPOC (une fois par jour).'],
    ['Long-acting anticholinergic + long-acting beta-2 agonist: two ways to keep the airways open for 24 hours.', 'Anticholinergique à longue action + bêta-2 agoniste à longue action : deux façons de garder les bronches ouvertes 24 heures.'],
    ['Not a rescue inhaler. Not for asthma alone. Teach inhaler technique.', 'Pas une pompe de secours. Pas pour l’asthme seul. Enseigner la technique d’inhalation.'],
    ['Dry mouth, cough, urinary retention, fast heart rate.', 'Bouche sèche, toux, rétention urinaire, tachycardie.']),

  drug('dextromethorphan', ['Dextromethorphan', 'Dextrométhorphane'], cat.respiratory, [],
    ['Dry cough.', 'Toux sèche.'],
    ['Acts on the cough centre in the brain to raise the cough threshold.', 'Agit sur le centre de la toux dans le cerveau et augmente le seuil de la toux.'],
    ['Serotonin syndrome risk with SSRIs and MAO inhibitors. Not for a productive cough. Can be misused at high doses.', 'Risque de syndrome sérotoninergique avec les ISRS et les IMAO. Pas pour une toux grasse. Peut être mal utilisé à fortes doses.'],
    ['Drowsiness, dizziness, nausea.', 'Somnolence, étourdissements, nausées.']),

  drug('guaifenesin', ['Guaifenesin', 'Guaifénésine'], cat.respiratory, [],
    ['Thick mucus with a chest cold.', 'Mucus épais lors d’un rhume de poitrine.'],
    ['Expectorant: thins mucus so it is easier to cough up.', 'Expectorant : fluidifie le mucus pour qu’il soit plus facile à expectorer.'],
    ['Encourage fluids. Many combination cold products: check other ingredients.', 'Encourager l’hydratation. Plusieurs produits combinés contre le rhume : vérifier les autres ingrédients.'],
    ['Nausea, dizziness (rare).', 'Nausées, étourdissements (rares).']),
];
