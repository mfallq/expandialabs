// Every stage the site knows, and the plans built from them.
//
// The default plan rides to Dharapani, walks up the Marsyangdi to Manang,
// takes the side trip to Tilicho Lake, and crosses Thorong La to Muktinath,
// where it ends. The full circuit (Jagat to Nayapul, Kathmandu to Kathmandu)
// is the second plan. Stages outside the chosen plan are shown as optional.
//
// Distances and times are typical figures and vary with pace, route choice and
// road building. Altitudes are the commonly quoted ones (see stops.js).
//
// cam: where the 3D relief looks for the day. `at` is a stop id or [lon, lat];
// `az` is the compass direction the camera faces, `pitch` its angle above the
// horizon and `dist` its distance from the target in kilometres.

export const KINDS = {
  city: 'In town',
  drive: 'Road day',
  trek: 'Trek',
  rest: 'Acclimatisation',
  pass: 'Pass day',
};

const CIRCUIT = [
  {
    id: 'arrive', kind: 'city', title: 'Arrival in Kathmandu', route: 'Kathmandu',
    headline: ['First light', 'in the valley'], place: 'Kathmandu',
    text: 'The circuit begins a long way from the mountains, in a valley of brick courtyards and traffic. Today is only arrival: a visa, a transfer, and sleep. The Annapurnas on this relief are still 150 km to the west.',
    from: 'kathmandu', to: 'kathmandu', sleep: 1400, high: 1400,
    km: '0 km', hours: 'Arrival and transfer', tags: [],
    note: 'Visa on arrival, some rupees, a local SIM and an early night.',
    cam: { at: [84.02, 28.56], az: 335, pitch: 44, dist: 150 }, peaks: ['annapurna1', 'dhaulagiri', 'manaslu', 'machhapuchhre'],
  },
  {
    id: 'permits', kind: 'city', title: 'Kathmandu: permits and preparation', route: 'Kathmandu',
    headline: ['Permits, prayer', 'wheels, patience'], place: 'Kathmandu',
    text: 'A working day. The conservation area permit is issued, your guide looks through your kit, and whatever is missing can be bought or rented in Thamel. Leave time for one stupa and a slow dinner.',
    from: 'kathmandu', to: 'kathmandu', sleep: 1400, high: 1400,
    km: '0 km', hours: 'No trail walking', tags: [],
    note: 'Permit, briefing, kit check, cash for two weeks.',
    cam: { at: [84.02, 28.56], az: 20, pitch: 50, dist: 140 }, peaks: ['annapurna1', 'annapurna2', 'dhaulagiri', 'manaslu'],
  },
  {
    id: 'drive-jagat', kind: 'drive', title: 'Kathmandu → Besisahar → Jagat', route: 'Kathmandu → Jagat',
    headline: ['Down to the river,', 'up the gorge'], place: 'Besisahar and the lower Marsyangdi',
    text: 'A long day on wheels: the highway west to Dumre, the side road to Besisahar, then a jeep up the Marsyangdi until the valley walls close in at Jagat. Tomorrow the walking starts.',
    from: 'kathmandu', to: 'jagat', sleep: 1300, high: 1400,
    km: '≈ 205 km by road', hours: '8–10 h driving', tags: ['Road'],
    note: 'Bus or car to Besisahar, shared jeep beyond. Rough and slow after Bhulbhule.',
    cam: { at: [84.39, 28.34], az: 352, pitch: 30, dist: 44 }, peaks: ['manaslu', 'lamjung', 'annapurna2'],
  },
  {
    id: 'jagat-dharapani', kind: 'trek', title: 'Jagat → Dharapani', route: 'Jagat → Dharapani',
    headline: ['Into the', 'Marsyangdi gorge'], place: 'Jagat to Dharapani',
    text: 'The first walking day follows the river through its narrowest stretch: waterfalls at Chamje, the sandy flat of Tal where the valley opens for a moment, then cliff paths to Dharapani and the checkpoint of Manang district.',
    from: 'jagat', to: 'dharapani', sleep: 1860, high: 1960, highAt: 'above Tal',
    km: '≈ 15.5 km', hours: '6–7 h', gain: 950, loss: 400, tags: [],
    note: 'Warm, humid and steep-sided. Start early and keep to the trail side of the river where you can.',
    cam: { at: 'tal', az: 348, pitch: 30, dist: 27 }, peaks: ['manaslu', 'lamjung', 'kangguru'],
  },
  {
    id: 'dharapani-chame', kind: 'trek', title: 'Dharapani → Chame', route: 'Dharapani → Chame',
    headline: ['Pines and the', 'first white wall'], place: 'Dharapani to Chame',
    text: 'The valley turns west and the air cools. Forest trails through Danaque and Timang give the first big views: Manaslu behind you, Lamjung Himal and Annapurna II ahead. Chame, the district headquarters, has hot springs by the river.',
    from: 'dharapani', to: 'chame', sleep: 2670, high: 2750, highAt: 'Timang',
    km: '≈ 16 km', hours: '5–6 h', tags: [],
    note: 'Take the forest path through Timang rather than the road. Last reliable shops and bank before Manang.',
    cam: { at: 'timang', az: 262, pitch: 28, dist: 32 }, peaks: ['manaslu', 'lamjung', 'annapurna2', 'kangguru'],
  },
  {
    id: 'chame-pisang', kind: 'trek', title: 'Chame → Upper Pisang', route: 'Chame → Upper Pisang',
    headline: ['The gate', 'of heaven'], place: 'Chame to Upper Pisang',
    text: 'Apple orchards at Bhratang, then a path cut into the cliff rounds a bend to face Paungda Danda: one curved slab of rock rising some 1,500 m from the river. Locals call it Swarga Dwar, the gateway to heaven. Upper Pisang looks straight across at Annapurna II.',
    from: 'chame', to: 'upperpisang', sleep: 3300, high: 3300, highAt: 'Upper Pisang',
    km: '≈ 14 km', hours: '5–6 h', tags: ['Above 3,000 m'],
    note: 'First night above 3,000 m, and a 630 m jump in sleeping altitude. Walk slowly and drink.',
    cam: { at: 'bhratang', az: 296, pitch: 28, dist: 30 }, peaks: ['annapurna2', 'pisangpeak', 'lamjung', 'annapurna4'],
  },
  {
    id: 'pisang-manang', kind: 'trek', title: 'Upper Pisang → Ghyaru → Ngawal → Manang', route: 'Upper Pisang → Manang',
    headline: ['The high road', 'to Manang'], place: 'Upper Pisang to Manang',
    text: 'The best day on the east side. A steep hour of switchbacks to Ghyaru puts you on a balcony with Annapurna II, III, IV and Gangapurna lined up across the valley. The path contours to Ngawal, drops to the old monastery at Braga and reaches Manang by late afternoon.',
    from: 'upperpisang', to: 'manang', sleep: 3540, high: 3730, highAt: 'Ghyaru',
    km: '≈ 20 km', hours: '7–8 h', tags: [],
    note: 'Climb high to Ghyaru, sleep lower in Manang: good acclimatisation and the finest views of the valley.',
    cam: { at: 'ngawal', az: 212, pitch: 24, dist: 34 }, peaks: ['annapurna2', 'annapurna4', 'annapurna3', 'gangapurna', 'pisangpeak', 'tilichopeak'],
  },
  {
    id: 'manang-rest', kind: 'rest', title: 'Manang: acclimatisation day', route: 'Manang',
    headline: ['A day', 'to breathe'], place: 'Manang',
    text: 'No pack, but not a day in bed either: walk high, then sleep at the same height as last night. Choices run from the viewpoint above Gangapurna Lake to Praken Gompa or, for strong legs, Ice Lake at 4,600 m. In season the rescue association gives a daily altitude talk.',
    from: 'manang', to: 'manang', sleep: 3540, high: 4600, highAt: 'Ice Lake (optional)',
    km: '4–15 km, your choice', hours: '2–7 h', tags: ['Acclimatisation'],
    note: 'Go up, come back down, sleep at 3,540 m again. Laundry, a bakery and the altitude talk in the afternoon.',
    cam: { at: 'manang', az: 198, pitch: 26, dist: 27 }, peaks: ['gangapurna', 'annapurna3', 'tilichopeak', 'chuluwest'], focus: ['braga', 'icelake', 'khangsar'],
  },
  {
    id: 'manang-yakkharka', kind: 'trek', title: 'Manang → Yak Kharka', route: 'Manang → Yak Kharka',
    headline: ['Above the', 'last trees'], place: 'Manang to Yak Kharka',
    text: 'A short day by design. The trail leaves the Marsyangdi, turns north and climbs gently through Tenki and Gunsang to the yak pastures. The sleeping gain is about 500 m, the limit the guidelines suggest, so arrive early, eat well and stay warm.',
    from: 'manang', to: 'yakkharka', sleep: 4050, high: 4050, highAt: 'Yak Kharka',
    km: '≈ 9.5 km', hours: '3–4 h', tags: [],
    note: 'Short on purpose. Half a day of walking, half a day of resting at the new height.',
    cam: { at: 'gunsang', az: 322, pitch: 28, dist: 26 }, peaks: ['gangapurna', 'annapurna3', 'chuluwest', 'tilichopeak'],
  },
  {
    id: 'yakkharka-phedi', kind: 'trek', title: 'Yak Kharka → Thorong Phedi', route: 'Yak Kharka → Thorong Phedi',
    headline: ['The foot', 'of the pass'], place: 'Yak Kharka to Thorong Phedi',
    text: 'Three hours of steady climbing past Ledar, a drop to a bridge, then a traverse across a loose slope where you keep moving. Phedi is a handful of lodges under the wall you climb tomorrow. Eat, drink, pack for a start in the dark, and tell your guide exactly how you feel.',
    from: 'yakkharka', to: 'thorongphedi', sleep: 4450, high: 4450, highAt: 'Thorong Phedi',
    km: '≈ 7 km', hours: '3–4 h', tags: [],
    note: 'Decide here, honestly: any worsening headache or nausea means you do not go up tomorrow.',
    cam: { at: 'ledar', az: 334, pitch: 28, dist: 22 }, peaks: ['thorongpeak', 'khatungkang', 'yakawakang', 'chuluwest', 'gangapurna'], focus: ['highcamp', 'thorongla'],
  },
  {
    id: 'thorongla', kind: 'pass', title: 'Thorong Phedi → Thorong La → Muktinath', route: 'Thorong La',
    headline: ['Over the top', 'of the circuit'], place: 'Thorong La, 5,416 m',
    text: 'The big day. Leave in the dark, climb an hour to High Camp, then follow the marker poles over one false summit after another to the prayer flags at 5,416 m. The wind usually rises through the morning, so the aim is to be over early. The descent to Muktinath is 1,600 m and hard on the knees.',
    from: 'thorongphedi', to: 'muktinath', sleep: 3760, high: 5416, highAt: 'Thorong La',
    km: '≈ 15 km', hours: '8–10 h', tags: ['Pass day'],
    note: 'Start around 4–5 am. Turn back for weather or symptoms: the pass will be there on another day.',
    cam: { at: 'thorongla', az: 278, pitch: 27, dist: 30 }, peaks: ['thorongpeak', 'khatungkang', 'yakawakang', 'dhaulagiri', 'tukuchepeak', 'nilgiri'],
  },
  {
    id: 'muktinath-jomsom', kind: 'trek', title: 'Muktinath → Kagbeni → Jomsom', route: 'Muktinath → Jomsom',
    headline: ['Into the wind', 'of Mustang'], place: 'Muktinath to Jomsom',
    text: 'A different country: bare ochre hills, whitewashed villages and the wide gravel bed of the Kali Gandaki. Visit the temple and its 108 water spouts, walk down through Jharkot to medieval Kagbeni at the gate of Upper Mustang, then follow the river to Jomsom before the afternoon wind.',
    from: 'muktinath', to: 'jomsom', sleep: 2720, high: 3760, highAt: 'Muktinath',
    km: '≈ 20 km', hours: '5–6 h', tags: [],
    note: 'Walk the riverbed in the morning. From late morning a strong wind blows up the valley, full of dust.',
    cam: { at: 'kagbeni', az: 196, pitch: 28, dist: 38 }, peaks: ['nilgiri', 'dhaulagiri', 'tukuchepeak', 'tilichopeak', 'yakawakang'],
  },
  {
    id: 'jomsom-tatopani', kind: 'drive', title: 'Jomsom → Marpha → Tatopani', route: 'Jomsom → Tatopani',
    headline: ['Apples, then', 'hot water'], place: 'Down the Kali Gandaki',
    text: 'A short walk to Marpha, the whitewashed apple village, then a bus or jeep down the deepest stretch of the Kali Gandaki, between Dhaulagiri and Annapurna, to the hot springs at Tatopani. In half a day you lose 1,500 m and gain forest, humidity and oranges.',
    from: 'jomsom', to: 'tatopani', sleep: 1190, high: 2720, highAt: 'Jomsom',
    km: '≈ 7 km on foot, ≈ 50 km by road', hours: '2 h walking, 3–5 h by road', tags: ['Road'],
    note: 'Walk to Marpha on the trail east of the river, then ride. The springs are by the river below the village.',
    cam: { at: 'kalopani', az: 176, pitch: 32, dist: 50 }, peaks: ['dhaulagiri', 'tukuchepeak', 'nilgiri', 'annapurna1', 'annapurnasouth'], focus: ['marpha', 'tukuche', 'ghasa'],
  },
  {
    id: 'tatopani-ghorepani', kind: 'trek', title: 'Tatopani → Ghorepani', route: 'Tatopani → Ghorepani',
    headline: ['Stairs through the', 'rhododendrons'], place: 'Tatopani to Ghorepani',
    text: 'The biggest climb of the trek in one go: about 1,670 m up through the terraced villages of Ghara and Shikha into rhododendron forest. It is long rather than difficult, and after the pass your lungs have air to spare. Ghorepani sits on a ridge facing Dhaulagiri.',
    from: 'tatopani', to: 'ghorepani', sleep: 2860, high: 2860, highAt: 'Ghorepani',
    km: '≈ 16 km', hours: '7–8 h', tags: [],
    note: 'Hot at the bottom, cold at the top. Carry more water than you think for the first three hours.',
    cam: { at: 'shikha', az: 352, pitch: 28, dist: 36 }, peaks: ['dhaulagiri', 'tukuchepeak', 'nilgiri', 'annapurnasouth', 'annapurna1'],
  },
  {
    id: 'poonhill-pokhara', kind: 'trek', title: 'Poon Hill → Nayapul → Pokhara', route: 'Poon Hill → Pokhara',
    headline: ['Sunrise on', 'two giants'], place: 'Poon Hill, 3,210 m',
    text: 'Forty-five minutes of steps by headtorch to Poon Hill for sunrise over Dhaulagiri and the Annapurna range, then breakfast and the long stone staircase down through Ulleri to the road at Nayapul. Pokhara, a lake and a hot shower are an hour and a half away.',
    from: 'ghorepani', to: 'pokhara', sleep: 820, high: 3210, highAt: 'Poon Hill',
    km: '≈ 21 km on foot, ≈ 40 km by road', hours: '7–8 h walking, 1.5 h by road', tags: [],
    note: 'More than 3,000 stone steps down to Tikhedhunga. Poles and patience save your knees.',
    cam: { at: 'ghorepani', az: 2, pitch: 24, dist: 42 }, peaks: ['dhaulagiri', 'tukuchepeak', 'nilgiri', 'annapurna1', 'annapurnasouth', 'machhapuchhre'], focus: ['poonhill', 'ulleri', 'nayapul'],
  },
  {
    id: 'pokhara-rest', kind: 'city', title: 'Pokhara: rest and buffer day', route: 'Pokhara',
    headline: ['The lake and', 'nothing else'], place: 'Pokhara',
    text: 'A spare day that doubles as rest. If the pass was delayed by weather, this is the day you spent. If not: a boat on Phewa Lake, the Peace Pagoda, laundry, and the Annapurnas seen from the south for a change.',
    from: 'pokhara', to: 'pokhara', sleep: 820, high: 820,
    km: '0 km', hours: 'Free day', tags: ['Buffer'],
    note: 'Keep this day free in the plan. Mountain weather, landslides and flights all borrow from it.',
    cam: { at: 'pokhara', az: 344, pitch: 20, dist: 62 }, peaks: ['machhapuchhre', 'annapurnasouth', 'annapurna1', 'annapurna3', 'annapurna4', 'annapurna2', 'lamjung'],
  },
  {
    id: 'pokhara-ktm', kind: 'drive', title: 'Pokhara → Kathmandu', route: 'Pokhara → Kathmandu',
    headline: ['Back through', 'the hills'], place: 'Pokhara to Kathmandu',
    text: 'Twenty-five minutes by air, or most of a day by tourist bus along the Prithvi Highway. Flights are often late because of haze or weather, so keep the evening free.',
    from: 'pokhara', to: 'kathmandu', sleep: 1400, high: 1400,
    km: '≈ 200 km by road', hours: '25 min flight or 7–9 h by bus', tags: ['Road'],
    note: 'Sit on the left of the plane or the bus for the last look at the range.',
    cam: { at: [84.05, 28.5], az: 318, pitch: 38, dist: 150 }, peaks: ['annapurna1', 'annapurna2', 'manaslu', 'dhaulagiri', 'machhapuchhre'],
  },
  {
    id: 'departure', kind: 'city', title: 'Departure', route: 'Kathmandu',
    headline: ['Carrying', 'it home'], place: 'Kathmandu',
    text: 'Keep a full day between the mountains and your international flight if you can. Use it for Boudhanath or Patan, for presents, and for writing down what you would otherwise forget.',
    from: 'kathmandu', to: 'kathmandu', sleep: 1400, high: 1400,
    km: '0 km', hours: 'Departure', tags: [],
    note: 'Passport, permit stubs if you want them as souvenirs, and three hours at the airport.',
    cam: { at: [84.02, 28.56], az: 0, pitch: 58, dist: 165 }, peaks: ['annapurna1', 'annapurna2', 'dhaulagiri', 'manaslu'],
  },
];

// The road to Dharapani and the Tilicho Lake side trip.
const TILICHO = [
  {
    id: 'drive-dharapani', kind: 'drive', title: 'Kathmandu → Besisahar → Dharapani', route: 'Kathmandu → Dharapani',
    headline: ['Up the Marsyangdi', 'by road'], place: 'Besisahar and the Marsyangdi road',
    text: 'The longest day on wheels: the highway west, the side road to Besisahar, then a jeep up the Marsyangdi gorge past Jagat and Tal to Dharapani. Walking starts tomorrow, higher up.',
    from: 'kathmandu', to: 'dharapani', sleep: 1860, high: 1860,
    km: '≈ 220 km by road', hours: '9–11 h driving', tags: ['Road'],
    note: 'Bus or car to Besisahar, jeep beyond. Start early: the jeep road is slow after Bhulbhule.',
    cam: { at: 'tal', az: 350, pitch: 30, dist: 48 }, peaks: ['manaslu', 'lamjung', 'annapurna2'],
  },
  {
    id: 'manang-shreekharka', kind: 'trek', title: 'Manang → Khangsar → Shree Kharka', route: 'Manang → Shree Kharka',
    headline: ['West, towards', 'Tilicho'], place: 'Manang to Shree Kharka',
    text: 'The side trip begins. The trail leaves the main circuit at Manang and climbs gently west to Khangsar, an old stone village, then on to the lodges of Shree Kharka under the north side of the Annapurnas.',
    from: 'manang', to: 'shreekharka', sleep: 4060, high: 4060, highAt: 'Shree Kharka',
    km: '≈ 8 km', hours: '4–5 h', tags: ['Tilicho'],
    note: 'A short day to a new height. Arrive early, rest and drink.',
    cam: { at: 'khangsar', az: 250, pitch: 28, dist: 26 }, peaks: ['tilichopeak', 'gangapurna', 'annapurna3', 'chuluwest'],
  },
  {
    id: 'shreekharka-tilichobc', kind: 'trek', title: 'Shree Kharka → Tilicho Base Camp', route: 'Shree Kharka → Tilicho Base Camp',
    headline: ['Across the', 'landslide'], place: 'Shree Kharka to Tilicho Base Camp',
    text: 'Short but serious. The trail traverses a steep slope of loose scree above the gorge, where stones can fall from above. Walk it early, without stopping, one at a time where it is narrow. The base camp is a group of lodges at the foot of the climb to the lake.',
    from: 'shreekharka', to: 'tilichobc', sleep: 4150, high: 4150, highAt: 'Tilicho Base Camp',
    km: '≈ 6 km', hours: '3–4 h', tags: ['Tilicho'],
    note: 'Cross the scree slope in the morning and keep moving. Do not cross in strong wind, rain or fresh snow.',
    cam: { at: 'tilichobc', az: 255, pitch: 28, dist: 22 }, peaks: ['tilichopeak', 'annapurna3', 'gangapurna'],
  },
  {
    id: 'tilicho-lake', kind: 'trek', title: 'Tilicho Base Camp → Tilicho Lake → Shree Kharka', route: 'Tilicho Lake',
    headline: ['A lake at', '4,919 metres'], place: 'Tilicho Lake, 4,919 m',
    text: 'Leave the base camp early for the long zigzag climb to the lake, about 770 m up. Tilicho lies under the ice walls of Tilicho Peak and is one of the highest lakes of its size in the world. Down to the base camp for lunch, then back across the slope to Shree Kharka.',
    from: 'tilichobc', to: 'shreekharka', sleep: 4060, high: 4919, highAt: 'Tilicho Lake',
    km: '≈ 16 km', hours: '7–9 h', tags: ['Tilicho'],
    note: 'Start by 05:00–06:00. Be back at the base camp by midday: wind and stonefall get worse in the afternoon.',
    cam: { at: 'tilicholake', az: 250, pitch: 30, dist: 20 }, peaks: ['tilichopeak', 'annapurna3', 'gangapurna', 'annapurna1'], focus: ['tilicholake'],
  },
  {
    id: 'shreekharka-yakkharka', kind: 'trek', title: 'Shree Kharka → Khangsar → Yak Kharka', route: 'Shree Kharka → Yak Kharka',
    headline: ['Back to the', 'main trail'], place: 'Shree Kharka to Yak Kharka',
    text: 'Back towards Khangsar, then across to the main circuit and up to Yak Kharka. A long day at about 4,000 m, but the Tilicho days have done much of your acclimatisation.',
    from: 'shreekharka', to: 'yakkharka', sleep: 4050, high: 4060, highAt: 'Shree Kharka',
    km: '≈ 11 km', hours: '5–6 h', tags: ['Tilicho'],
    note: 'Ask in Shree Kharka which way is open: the high trail from Khangsar, or down towards Manang and up the main trail.',
    cam: { at: 'gunsang', az: 300, pitch: 30, dist: 30 }, peaks: ['gangapurna', 'annapurna3', 'chuluwest', 'tilichopeak'],
  },
];

/** Every stage by id. */
export const STAGES = Object.fromEntries([...CIRCUIT, ...TILICHO].map((s) => [s.id, s]));

const AFTER_MUKTINATH = ['muktinath-jomsom', 'jomsom-tatopani', 'tatopani-ghorepani', 'poonhill-pokhara', 'pokhara-rest', 'pokhara-ktm', 'departure'];
const SIDE_TRIP = ['manang-shreekharka', 'shreekharka-tilichobc', 'tilicho-lake', 'shreekharka-yakkharka'];

/**
 * The plans. `stages` is the day-by-day sequence; `optional` lists stages you
 * can add with more time. The first plan is the default.
 */
export const PLANS = {
  tilicho: {
    id: 'tilicho',
    name: 'Tilicho Lake and Thorong La',
    short: 'Dharapani to Muktinath, by Tilicho Lake',
    stages: ['arrive', 'permits', 'drive-dharapani', 'dharapani-chame', 'chame-pisang', 'pisang-manang', 'manang-rest', ...SIDE_TRIP, 'yakkharka-phedi', 'thorongla'],
    optional: [
      { title: 'Start lower: walk from Jagat', note: 'One more day. Take the road only as far as Jagat and walk the gorge to Dharapani.', stages: ['drive-jagat', 'jagat-dharapani'], replaces: ['drive-dharapani'] },
      { title: 'After Muktinath', note: 'The rest of the full circuit: down the Kali Gandaki, over Poon Hill to Pokhara, and back to Kathmandu. Seven more days.', stages: AFTER_MUKTINATH },
    ],
  },
  full: {
    id: 'full',
    name: 'Full circuit',
    short: 'Jagat to Nayapul over Thorong La, Kathmandu to Kathmandu',
    stages: ['arrive', 'permits', 'drive-jagat', 'jagat-dharapani', 'dharapani-chame', 'chame-pisang', 'pisang-manang', 'manang-rest', 'manang-yakkharka', 'yakkharka-phedi', 'thorongla', ...AFTER_MUKTINATH],
    optional: [
      { title: 'Tilicho Lake side trip', note: 'Three more days. From Manang to the lake at 4,919 m and back to the main trail at Yak Kharka.', stages: SIDE_TRIP, replaces: ['manang-yakkharka'] },
    ],
  },
};
export const DEFAULT_PLAN = 'tilicho';
