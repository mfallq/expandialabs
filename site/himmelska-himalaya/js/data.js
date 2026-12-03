// Loads the generated data files and joins them with the written itinerary.
//
// The site works on one plan at a time (see content/itinerary.js). Day numbers
// (1, 2, 3…) are positions in that plan; stages are the fixed pieces the plans
// are built from, and the generated data is keyed by stage. A stage outside the
// plan is "optional" and has day number 0.
import { STOPS, PEAKS } from './content/stops.js';
import { STAGES, PLANS, DEFAULT_PLAN } from './content/itinerary.js';
import { store } from './store.js';
import { addDays, parseISO, haversine } from './util.js';

async function fetchJson(url) {
  try {
    const res = await fetch(url);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export const PLAN = PLANS[store.state.settings.plan] || PLANS[DEFAULT_PLAN];
export const DAYS = PLAN.stages.map((id, i) => ({ ...STAGES[id], n: i + 1 }));
const position = new Map(PLAN.stages.map((id, i) => [id, i + 1]));

/** Stages you can add with more time: [{ title, note, stages: [stage] }]. */
export const OPTIONAL = PLAN.optional.map((g) => ({ ...g, stages: g.stages.map((id) => ({ ...STAGES[id], n: 0 })) }));

/** A stage by id, with its day number in the plan (0 when optional). */
export const stage = (id) => (position.has(id) ? DAYS[position.get(id) - 1] : STAGES[id] ? { ...STAGES[id], n: 0 } : null);

const walking = (d) => d.kind === 'trek' || d.kind === 'pass';
const firstTrek = DAYS.find(walking)?.n || 1;
const lastTrek = [...DAYS].reverse().find(walking)?.n || DAYS.length;
export const TRIP = {
  days: DAYS.length,
  firstTrekDay: firstTrek,
  trekDays: lastTrek - firstTrek + 1,
  passDay: position.get('thorongla') || 0,
  highPoint: Math.max(...DAYS.map((d) => d.high)),
  start: STOPS[DAYS[firstTrek - 1]?.from]?.name || 'Kathmandu',
  end: STOPS[DAYS[DAYS.length - 1].to].name,
  walkKm: 0, // measured from the trail in loadData()
  walkEnd: '', // where the walking ends, set in loadData()
};

export const data = {
  route: null, // { legs, stops }
  terrain: null, // metadata for the elevation grid
  pois: null, // loaded on demand
  track: [], // every walking point of the plan in order: { lon, lat, ele, km, day }
  trackKm: 0,
};

export async function loadData() {
  const [route, terrain] = await Promise.all([fetchJson('data/route.json'), fetchJson('data/terrain.json')]);
  data.route = route || { legs: [], stops: {} };
  data.terrain = terrain;
  // Prefer positions snapped to the mapped trail.
  for (const [id, s] of Object.entries(data.route.stops || {})) {
    if (STOPS[id]) Object.assign(STOPS[id], { lon: s.lon, lat: s.lat });
  }
  data.route.legs.forEach((leg, i) => {
    leg.day = position.get(leg.stage) || 0;
    leg.order = i;
  });
  let km = 0;
  const walk = data.route.legs.filter((l) => l.mode === 'trek' && l.day).sort((a, b) => a.day - b.day || a.order - b.order);
  for (const leg of walk) {
    // The stored line is simplified, so it measures a little short: stretch it
    // to the length measured from the full-resolution trail.
    let drawn = 0;
    for (let i = 1; i < leg.line.length; i++) drawn += haversine(leg.line[i - 1], leg.line[i]);
    const scale = drawn > 0 ? leg.km / drawn : 1;
    leg.line.forEach((p, i) => {
      if (i > 0) km += haversine(leg.line[i - 1], p) * scale;
      data.track.push({ lon: p[0], lat: p[1], ele: p[2], km, day: leg.day });
    });
  }
  data.trackKm = km;
  TRIP.walkKm = Math.round(walk.reduce((n, l) => n + l.km, 0) / 5) * 5;
  TRIP.walkEnd = STOPS[walk[walk.length - 1]?.to]?.name || TRIP.end;
  migrateJournal();
  return data;
}

// Journals used to be kept by day number of the full circuit. Key them by stage.
function migrateJournal() {
  const journal = store.state.journal;
  const old = Object.keys(journal).filter((k) => /^\d+$/.test(k));
  if (!old.length) return;
  for (const k of old) {
    const id = PLANS.full.stages[Number(k) - 1];
    if (id && !journal[id]) journal[id] = journal[k];
    delete journal[k];
  }
  store.set('journal', {});
}

export async function loadPois() {
  if (!data.pois) {
    data.pois = (await fetchJson('data/pois.json')) || { categories: [], items: [] };
    // items: [lon, lat, category, name, stage] → day number in the plan (0 = optional), stage kept last
    for (const it of data.pois.items) {
      it[5] = it[4];
      it[4] = position.get(it[4]) || 0;
    }
  }
  return data.pois;
}

/** Switch plans. The page reloads, because every day number changes. */
export function setPlan(id) {
  if (!PLANS[id] || id === PLAN.id) return;
  store.set('settings', { plan: id, shift: 0 });
  store.set('day', 1);
  location.reload();
}

export { STOPS, PEAKS, PLANS, STAGES };
export const day = (n) => DAYS[Math.min(DAYS.length, Math.max(1, n)) - 1];
const asStage = (x) => (typeof x === 'number' ? day(x) : x);
export const legsOf = (x) => {
  const s = asStage(x);
  return data.route.legs.filter((l) => l.stage === s.id);
};

/** Ordered stop ids that a day (number) or stage (object) touches, without repeats. */
export function stopsOf(x) {
  const d = asStage(x);
  const ids = [];
  const add = (id) => {
    if (id && STOPS[id] && !ids.includes(id)) ids.push(id);
  };
  add(d.from);
  for (const leg of legsOf(d)) [leg.from, ...(leg.via || []), leg.to].forEach(add);
  add(d.to);
  (d.focus || []).forEach(add);
  return ids;
}

/** Walking totals for a day or stage, measured from the mapped trail. */
export function walked(x) {
  const d = asStage(x);
  const legs = legsOf(d).filter((l) => l.mode === 'trek');
  if (!legs.length) return null;
  return {
    km: legs.reduce((s, l) => s + l.km, 0),
    ascent: d.gain ?? legs.reduce((s, l) => s + l.ascent, 0),
    descent: d.loss ?? legs.reduce((s, l) => s + l.descent, 0),
  };
}

export const startDate = () => parseISO(store.state.settings.startDate);
/** Calendar date of a day number, or null until the traveller sets a start date. */
export const dateOf = (n) => {
  const start = startDate();
  return start && n ? addDays(start, n - 1) : null;
};

/** Position along the whole walk at a distance in km (for the fly-through). */
export function trackAt(km) {
  const t = data.track;
  if (!t.length) return null;
  let lo = 0, hi = t.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (t[mid].km < km) lo = mid;
    else hi = mid;
  }
  const a = t[lo], b = t[hi];
  const f = b.km > a.km ? Math.min(1, Math.max(0, (km - a.km) / (b.km - a.km))) : 0;
  return { lon: a.lon + (b.lon - a.lon) * f, lat: a.lat + (b.lat - a.lat) * f, ele: a.ele + (b.ele - a.ele) * f, day: f < 0.5 ? a.day : b.day, index: lo };
}
