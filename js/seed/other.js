import { drug, cat, tag } from './helpers.js';

export default [
  drug('tamsulosin', ['Tamsulosin', 'Tamsulosine'], cat.other, [tag.fallRisk],
    ['Enlarged prostate (BPH) urinary symptoms; kidney stones.', 'Symptômes urinaires de l’hypertrophie de la prostate (HBP); calculs rénaux.'],
    ['Alpha-1 blocker: relaxes the smooth muscle of the prostate and bladder neck so urine flows more easily.', 'Alpha-1 bloquant : détend le muscle lisse de la prostate et du col de la vessie, l’urine s’écoule mieux.'],
    ['Give 30 minutes after the same meal each day. Rise slowly (dizziness). Don’t crush.', 'Donner 30 minutes après le même repas chaque jour. Se lever lentement (étourdissements). Ne pas écraser.'],
    ['Dizziness, low blood pressure when standing, ejaculation problems.', 'Étourdissements, hypotension orthostatique, troubles de l’éjaculation.']),

  drug('oxybutynin', ['Oxybutynin', 'Oxybutynine'], cat.other, [tag.fallRisk],
    ['Overactive bladder (urgency, frequency).', 'Vessie hyperactive (urgence, fréquence).'],
    ['Anticholinergic: relaxes the bladder muscle and reduces spasms.', 'Anticholinergique : détend le muscle de la vessie et réduit les spasmes.'],
    ['Caution in older adults (confusion, falls). Watch for urinary retention and constipation.', 'Prudence chez la personne âgée (confusion, chutes). Surveiller la rétention urinaire et la constipation.'],
    ['Dry mouth, constipation, blurred vision, confusion.', 'Bouche sèche, constipation, vision floue, confusion.']),

  drug('allopurinol', ['Allopurinol', 'Allopurinol'], cat.other, [tag.labs],
    ['Gout prevention; high uric acid.', 'Prévention de la goutte; acide urique élevé.'],
    ['Blocks xanthine oxidase, the enzyme that makes uric acid.', 'Bloque la xanthine oxydase, l’enzyme qui fabrique l’acide urique.'],
    ['Not for an acute attack. Encourage fluids. Stop and report any rash.', 'Pas pour une crise aiguë. Encourager l’hydratation. Cesser et signaler toute éruption cutanée.'],
    ['Rash (rarely severe), gout flare at the start.', 'Éruption cutanée (rarement grave), crise de goutte au début.']),

  drug('alendronate', ['Alendronate', 'Alendronate'], cat.other, [],
    ['Osteoporosis.', 'Ostéoporose.'],
    ['Bisphosphonate: slows the cells that break down bone (osteoclasts), so bones get denser.', 'Bisphosphonate : ralentit les cellules qui détruisent l’os (ostéoclastes), donc l’os devient plus dense.'],
    ['First thing in the morning with a full glass of plain water, empty stomach, stay upright 30 minutes before eating.', 'Le matin à jeun avec un grand verre d’eau, rester debout 30 minutes avant de manger.'],
    ['Heartburn, esophagus irritation; rarely jaw bone problems.', 'Brûlures d’estomac, irritation de l’œsophage; rarement atteinte de l’os de la mâchoire.']),

  drug('diphenhydramine', ['Diphenhydramine', 'Diphenhydramine'], cat.other, [tag.fallRisk],
    ['Allergies, itching, allergic reactions.', 'Allergies, démangeaisons, réactions allergiques.'],
    ['First-generation antihistamine: blocks H1 histamine receptors; enters the brain (drowsiness).', 'Antihistaminique de 1re génération : bloque les récepteurs H1 de l’histamine; entre dans le cerveau (somnolence).'],
    ['Avoid in older adults when possible (confusion, falls, urinary retention).', 'À éviter chez la personne âgée si possible (confusion, chutes, rétention urinaire).'],
    ['Drowsiness, dry mouth, confusion, urinary retention.', 'Somnolence, bouche sèche, confusion, rétention urinaire.']),

  drug('ferrous-sulfate', ['Ferrous sulfate (iron)', 'Sulfate ferreux (fer)'], cat.other, [tag.labs],
    ['Iron deficiency anemia.', 'Anémie ferriprive.'],
    ['Replaces iron, which the body needs to make hemoglobin.', 'Remplace le fer, nécessaire à la fabrication de l’hémoglobine.'],
    ['Best absorbed on an empty stomach or with vitamin C; give with food if upset. Separate from antacids, calcium and some antibiotics. Stools turn dark.',
      'Mieux absorbé à jeun ou avec de la vitamine C; donner avec de la nourriture si malaise. Espacer des antiacides, du calcium et de certains antibiotiques. Les selles deviennent foncées.'],
    ['Dark stools, constipation, nausea.', 'Selles foncées, constipation, nausées.']),

  drug('cetirizine', ['Cetirizine', 'Cétirizine'], cat.other, [],
    ['Allergies, hives, itching.', 'Allergies, urticaire, démangeaisons.'],
    ['Second-generation antihistamine: blocks H1 histamine receptors with little effect on the brain.', 'Antihistaminique de 2e génération : bloque les récepteurs H1 de l’histamine avec peu d’effet sur le cerveau.'],
    ['Less drowsiness than diphenhydramine, but some people still feel sleepy.', 'Moins de somnolence que la diphenhydramine, mais certaines personnes sont somnolentes.'],
    ['Mild drowsiness, dry mouth, headache.', 'Légère somnolence, bouche sèche, céphalées.']),

  drug('colchicine', ['Colchicine', 'Colchicine'], cat.other, [],
    ['Gout attacks, gout prevention, pericarditis.', 'Crises de goutte, prévention de la goutte, péricardite.'],
    ['Stops white blood cells from moving into the joint, which calms the inflammation.', 'Empêche les globules blancs de migrer dans l’articulation, ce qui calme l’inflammation.'],
    ['Diarrhea or vomiting can be early toxicity: report it. Many drug interactions (e.g., clarithromycin).', 'La diarrhée ou les vomissements peuvent être un début de toxicité : à signaler. Nombreuses interactions (ex. clarithromycine).'],
    ['Diarrhea, nausea, vomiting; rarely muscle or blood problems.', 'Diarrhée, nausées, vomissements; rarement atteintes musculaires ou sanguines.']),

  drug('methotrexate', ['Methotrexate', 'Méthotrexate'], cat.other, [tag.highAlert, tag.labs],
    ['Rheumatoid arthritis, psoriasis (once a week); some cancers (high doses).', 'Polyarthrite rhumatoïde, psoriasis (une fois par semaine); certains cancers (fortes doses).'],
    ['Blocks the enzyme that activates folic acid, which slows fast-dividing cells and calms the immune system.', 'Bloque l’enzyme qui active l’acide folique, ce qui ralentit les cellules qui se divisent vite et calme le système immunitaire.'],
    ['For arthritis it is taken ONCE A WEEK: daily dosing by mistake has been fatal. Folic acid usually prescribed. Monitor blood counts and liver. Avoid in pregnancy. Hazardous drug: handle with gloves.',
      'Pour l’arthrite, il se prend UNE FOIS PAR SEMAINE : une prise quotidienne par erreur a déjà été mortelle. Acide folique habituellement prescrit. Surveiller la formule sanguine et le foie. À éviter en grossesse. Médicament dangereux : manipuler avec des gants.'],
    ['Mouth sores, nausea, low blood cells, liver injury, infection risk.', 'Ulcères buccaux, nausées, baisse des cellules sanguines, atteinte hépatique, risque d’infection.']),

  drug('baclofen', ['Baclofen', 'Baclofène'], cat.other, [tag.fallRisk],
    ['Muscle spasticity (MS, spinal cord injury).', 'Spasticité musculaire (SP, lésion médullaire).'],
    ['Activates GABA-B receptors in the spinal cord, calming the nerve signals that make muscles tight.', 'Active les récepteurs GABA-B de la moelle épinière et calme les signaux nerveux qui raidissent les muscles.'],
    ['Never stop suddenly (withdrawal: seizures, hallucinations). Drowsiness: fall risk.', 'Ne jamais cesser brusquement (sevrage : convulsions, hallucinations). Somnolence : risque de chute.'],
    ['Drowsiness, weakness, dizziness.', 'Somnolence, faiblesse, étourdissements.']),

  drug('finasteride', ['Finasteride', 'Finastéride'], cat.other, [tag.labs],
    ['Enlarged prostate (BPH); hair loss (lower dose).', 'Hypertrophie de la prostate (HBP); perte de cheveux (dose plus faible).'],
    ['Blocks 5-alpha-reductase, the enzyme that turns testosterone into DHT, so the prostate slowly shrinks.', 'Bloque la 5-alpha-réductase, l’enzyme qui transforme la testostérone en DHT, la prostate diminue lentement.'],
    ['Takes months to work. Pregnant people should not handle crushed or broken tablets. Lowers PSA results.', 'Prend des mois à agir. Les personnes enceintes ne doivent pas manipuler les comprimés écrasés ou brisés. Diminue les résultats d’APS.'],
    ['Lower libido, erection problems.', 'Baisse de la libido, troubles de l’érection.']),

  drug('vitamin-b12', ['Vitamin B12 (cyanocobalamin)', 'Vitamine B12 (cyanocobalamine)'], cat.other, [tag.labs],
    ['B12 deficiency, pernicious anemia.', 'Carence en B12, anémie pernicieuse.'],
    ['Replaces vitamin B12, needed to make red blood cells and keep nerves healthy.', 'Remplace la vitamine B12, nécessaire à la fabrication des globules rouges et à la santé des nerfs.'],
    ['Pernicious anemia: needs injections (IM) or high oral doses for life (the gut cannot absorb it normally).', 'Anémie pernicieuse : injections (IM) ou fortes doses orales à vie (l’intestin ne l’absorbe pas normalement).'],
    ['Pain at the injection site; rarely low potassium at the start of treatment.', 'Douleur au site d’injection; rarement hypokaliémie au début du traitement.']),

  drug('folic-acid', ['Folic acid', 'Acide folique'], cat.other, [],
    ['Before and during pregnancy (prevents neural tube defects); folate deficiency anemia; with methotrexate.', 'Avant et pendant la grossesse (prévient les anomalies du tube neural); anémie par carence en folates; avec le méthotrexate.'],
    ['Vitamin needed to make DNA and red blood cells.', 'Vitamine nécessaire à la fabrication de l’ADN et des globules rouges.'],
    ['Check B12 too: folic acid can hide B12 deficiency while nerve damage continues.', 'Vérifier aussi la B12 : l’acide folique peut masquer une carence en B12 pendant que l’atteinte nerveuse progresse.'],
    ['Rarely side effects.', 'Rarement des effets secondaires.']),
];
