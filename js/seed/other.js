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
];
