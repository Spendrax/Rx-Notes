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

  drug('hydrocortisone', ['Hydrocortisone', 'Hydrocortisone'], cat.hormones, [],
    ['Adrenal insufficiency, adrenal crisis, severe allergic reactions.', 'Insuffisance surrénalienne, crise surrénalienne, réactions allergiques sévères.'],
    ['Same as the body’s own cortisol: anti-inflammatory and also helps keep salt, water and blood pressure.', 'Identique au cortisol du corps : anti-inflammatoire et aide aussi à retenir le sel, l’eau et la pression.'],
    ['People on long-term steroids may need extra doses during illness or surgery (stress doses). Monitor glucose.', 'Les personnes sous corticostéroïdes à long terme peuvent avoir besoin de doses supplémentaires en cas de maladie ou de chirurgie (doses de stress). Surveiller la glycémie.'],
    ['High glucose, fluid retention, infection risk.', 'Hyperglycémie, rétention d’eau, risque d’infection.']),

  drug('methylprednisolone', ['Methylprednisolone', 'Méthylprednisolone'], cat.hormones, [],
    ['Severe inflammation, asthma and COPD flares, MS flares, transplant rejection.', 'Inflammation sévère, exacerbations d’asthme et de MPOC, poussées de SP, rejet de greffe.'],
    ['Corticosteroid: strongly turns down the immune system and inflammation.', 'Corticostéroïde : freine fortement le système immunitaire et l’inflammation.'],
    ['Monitor glucose, blood pressure and mood. High IV doses are given slowly.', 'Surveiller la glycémie, la pression et l’humeur. Les fortes doses IV se donnent lentement.'],
    ['High glucose, insomnia, mood changes, infection risk.', 'Hyperglycémie, insomnie, changements d’humeur, risque d’infection.']),

  drug('methimazole', ['Methimazole', 'Méthimazole'], cat.hormones, [tag.labs],
    ['Hyperthyroidism (e.g., Graves’ disease).', 'Hyperthyroïdie (ex. maladie de Basedow).'],
    ['Blocks the thyroid from making new thyroid hormone.', 'Empêche la thyroïde de fabriquer de nouvelles hormones thyroïdiennes.'],
    ['Report sore throat or fever right away (rare loss of white blood cells). Monitor thyroid levels; watch for signs of too little hormone.',
      'Signaler immédiatement un mal de gorge ou de la fièvre (rare chute des globules blancs). Surveiller les taux thyroïdiens; surveiller les signes d’hypothyroïdie.'],
    ['Rash, itching, joint pain; rarely agranulocytosis or liver injury.', 'Éruption cutanée, démangeaisons, douleurs articulaires; rarement agranulocytose ou atteinte hépatique.']),

  drug('oxytocin', ['Oxytocin', 'Ocytocine'], cat.hormones, [tag.highAlert, tag.vitals],
    ['Start or strengthen labour; prevent and treat bleeding after birth.', 'Déclencher ou stimuler le travail; prévenir et traiter l’hémorragie post-partum.'],
    ['Hormone that makes the uterus contract.', 'Hormone qui fait contracter l’utérus.'],
    ['IV by pump only. Monitor contractions and fetal heart rate; stop if contractions are too strong or too close. Watch fluid balance (water retention).',
      'IV par pompe seulement. Surveiller les contractions et le cœur fœtal; arrêter si les contractions sont trop fortes ou trop rapprochées. Surveiller le bilan hydrique (rétention d’eau).'],
    ['Too strong contractions, fetal distress, water intoxication, nausea.', 'Contractions trop fortes, détresse fœtale, intoxication à l’eau, nausées.']),

  drug('desmopressin', ['Desmopressin', 'Desmopressine'], cat.hormones, [tag.labs],
    ['Diabetes insipidus, bedwetting, some bleeding disorders.', 'Diabète insipide, énurésie nocturne, certains troubles de saignement.'],
    ['Synthetic antidiuretic hormone (ADH): makes the kidneys keep water.', 'Hormone antidiurétique (ADH) synthétique : fait retenir l’eau par les reins.'],
    ['Limit fluids as instructed. Monitor sodium (risk of low sodium) and daily weight.', 'Limiter les liquides selon les consignes. Surveiller le sodium (risque d’hyponatrémie) et le poids quotidien.'],
    ['Low sodium, headache, water retention.', 'Hyponatrémie, céphalées, rétention d’eau.']),
];
