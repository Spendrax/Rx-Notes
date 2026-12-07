// All starter entries, gathered from one file per drug class.
import analgesics from './analgesics.js';
import anticoagulants from './anticoagulants.js';
import diabetes from './diabetes.js';
import cardiovascular from './cardiovascular.js';
import antiInfectives from './anti-infectives.js';
import respiratory from './respiratory.js';
import hormones from './hormones.js';
import gastrointestinal from './gastrointestinal.js';
import nervousSystem from './nervous-system.js';
import electrolytes from './electrolytes.js';
import emergency from './emergency.js';
import other from './other.js';
import brandNames from './brand-names.js';

const allDrugs = [
  ...analgesics, ...anticoagulants, ...diabetes, ...cardiovascular, ...antiInfectives, ...respiratory,
  ...hormones, ...gastrointestinal, ...nervousSystem, ...electrolytes, ...emergency, ...other,
];

// Adds each drug's brand names (ids in brand-names.js have no "ex-" prefix).
export const seedEntries = allDrugs.map(entry => ({ ...entry, brands: brandNames[entry.id.slice(3)] || '' }));
