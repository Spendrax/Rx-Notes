import { drug, cat, tag } from './helpers.js';

export default [
  drug('levothyroxine', ['Levothyroxine', 'Lévothyroxine'], cat.hormones, [tag.labs],
    ['Hypothyroidism.', 'Hypothyroïdie.'],
    ['Synthetic thyroid hormone (T4): replaces the missing hormone, which sets the body’s metabolism.', 'Hormone thyroïdienne synthétique (T4) : remplace l’hormone manquante, qui règle le métabolisme du corps.'],
    ['Give in the morning on an empty stomach, 30–60 minutes before breakfast. Separate from calcium and iron. Watch for signs of too much (palpitations, insomnia).',
      'Donner le matin à jeun, 30 à 60 minutes avant le déjeuner. Espacer du calcium et du fer. Surveiller les signes de dose trop forte (palpitations, insomnie).'],
    ['If the dose is too high: fast heart rate, weight loss, heat intolerance.', 'Si la dose est trop forte : tachycardie, perte de poids, intolérance à la chaleur.']),

  drug('prednisone', ['Prednisone', 'Prednisone'], cat.hormones, [],
    ['Inflammation, autoimmune conditions, asthma and COPD flares.', 'Inflammation, maladies auto-immunes, exacerbations d’asthme et de MPOC.'],
    ['Corticosteroid: copies cortisol; turns down the immune system and inflammation.', 'Corticostéroïde : imite le cortisol; freine le système immunitaire et l’inflammation.'],
    ['Give with food, in the morning. Don’t stop suddenly after long use (taper). Monitor blood glucose and signs of infection.',
      'Donner avec de la nourriture, le matin. Ne pas cesser brusquement après un usage prolongé (sevrage progressif). Surveiller la glycémie et les signes d’infection.'],
    ['High blood glucose, infection risk, mood changes, fluid retention, bone loss.', 'Hyperglycémie, risque d’infection, changements d’humeur, rétention d’eau, perte osseuse.']),

  drug('dexamethasone', ['Dexamethasone', 'Dexaméthasone'], cat.hormones, [],
    ['Brain swelling, severe inflammation, nausea from chemotherapy, croup.', 'Œdème cérébral, inflammation sévère, nausées de chimiothérapie, laryngite (croup).'],
    ['Strong, long-acting corticosteroid: reduces inflammation and swelling.', 'Corticostéroïde puissant à longue action : réduit l’inflammation et l’enflure.'],
    ['Monitor blood glucose. Give with food. Taper after long use.', 'Surveiller la glycémie. Donner avec de la nourriture. Sevrage progressif après un usage prolongé.'],
    ['High blood glucose, insomnia, mood changes, infection risk.', 'Hyperglycémie, insomnie, changements d’humeur, risque d’infection.']),
];
