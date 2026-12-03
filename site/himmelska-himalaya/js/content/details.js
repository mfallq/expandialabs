// The written guidance for each stage, keyed by stage id (see itinerary.js).
// details-a.js and details-b.js are written per day of the full circuit and
// are mapped onto its stages here; details-t.js is keyed by stage already.
//
// Shape of an entry (every part is optional; the day sheet shows what exists):
//   key      two or three lines to know first (see key.js)
//   summary  one paragraph
//   thread   four moments of the day: { label, text, points[] }
//   paces    three ways to do the day: { label, text }
//   stops    places worth a pause: { name, text, field, frame }
//   stories  history, culture, geography: { title, text }
//   wear, pack, ask   short lists
//   notes    one or two sentences per topic, keyed as in NOTE_LABELS
import { DETAILS_A } from './details-a.js';
import { DETAILS_B } from './details-b.js';
import { DETAILS_T } from './details-t.js';
import { KEY } from './key.js';
import { PLANS } from './itinerary.js';

const byStage = { ...DETAILS_T };
for (const [n, d] of Object.entries({ ...DETAILS_A, ...DETAILS_B })) byStage[PLANS.full.stages[Number(n) - 1]] = d;
export const DETAILS = Object.fromEntries(Object.entries(byStage).map(([id, d]) => [id, { ...d, key: KEY[id] }]));

export const NOTE_LABELS = {
  permits: 'Papers and permits',
  health: 'Health and altitude',
  water: 'Water, food and hygiene',
  gear: 'Kit and bags',
  route: 'Route and orientation',
  weather: 'Weather and risks',
  power: 'Phone, power and offline maps',
  lodging: 'Transport and beds',
  money: 'Money and local custom',
  photo: 'Photography and journal',
};
