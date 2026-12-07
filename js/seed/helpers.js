// Shared pieces for the starter entries.
// Texts are written as [english, french]; a plain string means "same in both languages".

const both = value => (typeof value === 'string' ? value : { en: value[0], fr: value[1] });

// Builds one starter entry. They are marked `example: true` so students know to verify them.
// No doses on purpose: doses depend on the patient and the order, and belong in the official drug guide.
export function drug(id, name, category, tags, use, mechanism, nursing, sideEffects) {
  return {
    id: `ex-${id}`,
    example: true,
    name: both(name),
    category,
    tags,
    use: both(use),
    mechanism: both(mechanism),
    nursing: both(nursing),
    sideEffects: both(sideEffects),
  };
}

export const cat = {
  analgesic: both(['Analgesics', 'Analgésiques']),
  anticoag: both(['Anticoagulants and antiplatelets', 'Anticoagulants et antiplaquettaires']),
  diabetes: both(['Diabetes', 'Diabète']),
  cardio: both(['Cardiovascular', 'Cardiovasculaires']),
  infection: both(['Anti-infectives', 'Anti-infectieux']),
  respiratory: both(['Respiratory', 'Respiratoires']),
  hormones: both(['Hormones and corticosteroids', 'Hormones et corticostéroïdes']),
  gi: both(['Gastrointestinal', 'Gastro-intestinaux']),
  cns: both(['Mental health and nervous system', 'Santé mentale et système nerveux']),
  electrolytes: both(['Electrolytes and IV fluids', 'Électrolytes et solutés']),
  emergency: both(['Antidotes and emergency', 'Antidotes et urgence']),
  other: both(['Other', 'Autres']),
};

export const tag = {
  highAlert: both(['high alert', 'alerte élevée']),
  opioid: both(['opioid', 'opioïde']),
  labs: both(['monitor labs', 'surveiller les labos']),
  vitals: both(['check vitals first', 'signes vitaux avant']),
  antidote: both(['has an antidote', 'a un antidote']),
  fallRisk: both(['fall risk', 'risque de chute']),
};
