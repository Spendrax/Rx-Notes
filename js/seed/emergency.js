import { drug, cat, tag } from './helpers.js';

export default [
  drug('naloxone', ['Naloxone', 'Naloxone'], cat.emergency, [tag.opioid],
    ['Reverse an opioid overdose.', 'Renverser une surdose d’opioïdes.'],
    ['Opioid antagonist: pushes opioids off their receptors and blocks them, so breathing returns.', 'Antagoniste des opioïdes : déloge les opioïdes de leurs récepteurs et les bloque, ce qui rétablit la respiration.'],
    ['Wears off sooner than many opioids: keep monitoring, repeat doses may be needed. Can cause sudden withdrawal.',
      'Agit moins longtemps que plusieurs opioïdes : poursuivre la surveillance, des doses répétées peuvent être nécessaires. Peut provoquer un sevrage brusque.'],
    ['Withdrawal symptoms, return of pain, fast heart rate.', 'Symptômes de sevrage, retour de la douleur, tachycardie.']),

  drug('flumazenil', ['Flumazenil', 'Flumazénil'], cat.emergency, [],
    ['Reverse benzodiazepine sedation.', 'Renverser la sédation causée par les benzodiazépines.'],
    ['Benzodiazepine antagonist: blocks the benzodiazepine site on GABA receptors.', 'Antagoniste des benzodiazépines : bloque leur site d’action sur les récepteurs GABA.'],
    ['Can trigger seizures (especially in long-term benzodiazepine users). Wears off quickly: keep monitoring.', 'Peut déclencher des convulsions (surtout chez les utilisateurs chroniques de benzodiazépines). Agit peu longtemps : poursuivre la surveillance.'],
    ['Seizures, agitation, nausea.', 'Convulsions, agitation, nausées.']),

  drug('epinephrine', ['Epinephrine (adrenaline)', 'Épinéphrine (adrénaline)'], cat.emergency, [tag.highAlert],
    ['Anaphylaxis, cardiac arrest.', 'Anaphylaxie, arrêt cardiaque.'],
    ['Stimulates alpha and beta receptors: tightens blood vessels (raises blood pressure), opens the airways, and makes the heart beat faster and stronger.',
      'Stimule les récepteurs alpha et bêta : resserre les vaisseaux (augmente la pression), ouvre les voies respiratoires et rend le cœur plus rapide et plus fort.'],
    ['Anaphylaxis: IM in the outer thigh. Different strengths for IM and IV: double-check. Call for help and monitor after.',
      'Anaphylaxie : IM dans la face externe de la cuisse. Concentrations différentes pour IM et IV : double vérification. Appeler à l’aide et surveiller ensuite.'],
    ['Fast heart rate, palpitations, anxiety, tremor, high blood pressure.', 'Tachycardie, palpitations, anxiété, tremblements, hypertension.']),

  drug('atropine', ['Atropine', 'Atropine'], cat.emergency, [tag.vitals],
    ['Symptomatic slow heart rate; reduce secretions; some poisonings.', 'Bradycardie symptomatique; réduire les sécrétions; certaines intoxications.'],
    ['Anticholinergic: blocks the vagus nerve’s braking effect on the heart, so the heart rate goes up; also dries secretions.', 'Anticholinergique : bloque l’effet de frein du nerf vague sur le cœur, qui accélère; assèche aussi les sécrétions.'],
    ['Cardiac monitoring. Watch for urinary retention and confusion in older adults.', 'Monitorage cardiaque. Surveiller la rétention urinaire et la confusion chez la personne âgée.'],
    ['Dry mouth, fast heart rate, blurred vision, urinary retention, confusion.', 'Bouche sèche, tachycardie, vision floue, rétention urinaire, confusion.']),

  drug('vitamin-k', ['Vitamin K (phytonadione)', 'Vitamine K (phytonadione)'], cat.emergency, [tag.labs],
    ['Reverse warfarin; prevent bleeding in newborns.', 'Renverser la warfarine; prévenir les saignements chez le nouveau-né.'],
    ['Gives the liver the vitamin K it needs to make clotting factors again.', 'Fournit au foie la vitamine K dont il a besoin pour refabriquer les facteurs de coagulation.'],
    ['Takes hours to work. IV given slowly (rare severe reactions). Monitor INR.', 'Prend des heures à agir. IV lentement (rares réactions graves). Surveiller le RNI.'],
    ['Injection site pain; rare allergic reaction with IV.', 'Douleur au site d’injection; rare réaction allergique en IV.']),

  drug('acetylcysteine', ['Acetylcysteine (N-acetylcysteine)', 'Acétylcystéine (N-acétylcystéine)'], cat.emergency, [],
    ['Acetaminophen overdose; thins mucus (inhaled).', 'Surdose d’acétaminophène; fluidifie le mucus (inhalé).'],
    ['Restores glutathione in the liver, which neutralizes the toxic product of acetaminophen.', 'Rétablit le glutathion dans le foie, qui neutralise le produit toxique de l’acétaminophène.'],
    ['Most effective when started early after the overdose. Watch for allergic-type reactions during IV infusion.', 'Plus efficace si commencée tôt après la surdose. Surveiller les réactions de type allergique pendant la perfusion IV.'],
    ['Nausea, vomiting, rash, flushing.', 'Nausées, vomissements, éruption cutanée, rougeurs.']),
];
