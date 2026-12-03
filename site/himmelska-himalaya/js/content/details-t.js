// Guidance for the road to Dharapani and the Tilicho Lake side trip.
// Same shape as details-a.js and details-b.js, keyed by stage id.
// Trail conditions on the Tilicho side change with every season: the text says
// so, and asks you to check locally.

export const DETAILS_T = {
  'drive-dharapani': {
    summary: 'A long road day: the highway to Besisahar, then a jeep up the Marsyangdi past Jagat and Tal to Dharapani. You skip the first walking day of the full circuit and wake up at 1,860 m, ready to walk.',
    thread: [
      { label: 'Before you leave', text: 'Leave Kathmandu early to beat the traffic out of the valley.', points: ['Day pack with you, duffel on the roof or in the back.', 'Motion-sickness tablets if you need them.'] },
      { label: 'To Besisahar', text: 'West along the Trishuli, north at Dumre, Besisahar by early afternoon.', points: ['The permit is checked at Besisahar.', 'Lunch at a busy roadside kitchen.'] },
      { label: 'Up the Marsyangdi', text: 'A jeep from Besisahar past Bhulbhule, Syange, Jagat and Tal. Rough, slow and dusty.', points: ['Expect waits for vehicles coming the other way.', 'Landslides can close the road, most often June to September.'] },
      { label: 'Evening', text: 'Dharapani: check in, eat, repack for walking.', points: ['Permit stamp at the police post.', 'Sort the day pack for tomorrow.'] },
    ],
    paces: [
      { label: 'Easier', text: 'Sleep in Besisahar and take the jeep fresh the next morning. Costs a day.' },
      { label: 'Normal', text: 'Through to Dharapani in one day, as planned.' },
      { label: 'Longer', text: 'Stop at Jagat and walk the gorge to Dharapani. See the optional stages.' },
    ],
    stops: [
      { name: 'Besisahar', text: 'The last proper town: banks, pharmacies, the first checkpoint and the jeep stand.', field: 'Buy anything you forgot here.', frame: 'The jeep stand, loaded roofs and sacks of rice.' },
      { name: 'Tal', text: 'A flat of silt where a landslide once dammed the river. The first village of Manang district.', field: 'Look out for the waterfall behind the village.', frame: 'The whole flat from the road above it.' },
    ],
    stories: [
      { title: 'Salt for grain', text: 'For centuries caravans carried Tibetan salt south and grain north along this valley. Jagat, which you pass today, was a customs post.' },
    ],
    wear: ['Loose clothes for a hot vehicle.', 'A buff for the dust.'],
    pack: ['Water and snacks.', 'Permit and passport for the checkpoints.', 'A warm layer: Dharapani is cool in the evening.'],
    ask: ['Is the road open all the way today?', 'Where do we change vehicles?', 'Which trail do we take through Timang tomorrow?'],
    notes: {
      route: 'Dumre is the turn-off from the Kathmandu–Pokhara highway. Besisahar is 43 km north of it, Dharapani about 45 km beyond by jeep road.',
      weather: 'Landslides are the real hazard on this road, most often from June to September and after heavy rain.',
      permits: 'ACAP checks at Besisahar and Dharapani. Without a permit you pay double.',
    },
  },

  'manang-shreekharka': {
    summary: 'The side trip to Tilicho starts at Manang. A short day west to Khangsar, an old stone village, and on to the lodges of Shree Kharka at about 4,060 m. The gain is just over 500 m, so take it slowly and rest in the afternoon.',
    thread: [
      { label: 'Before you leave', text: 'No need for an early start. Eat well and fill your bottles.', points: ['Buy snacks and anything you need in Manang: shops are few beyond.'] },
      { label: 'To Khangsar', text: 'A gentle trail west along the valley to Khangsar.', points: ['Look at the old flat-roofed houses and the gompa.'] },
      { label: 'To Shree Kharka', text: 'A steady climb past old fields and pasture to a handful of lodges.', points: ['Walk slower than feels necessary.'] },
      { label: 'Afternoon', text: 'Rest, drink, and walk a little higher before dinner if you feel well.', points: ['Check how everyone feels: tomorrow crosses the scree slope.'] },
    ],
    paces: [
      { label: 'Easier', text: 'Sleep in Khangsar and go on to Shree Kharka tomorrow.' },
      { label: 'Normal', text: 'Shree Kharka by early afternoon.' },
      { label: 'Not well', text: 'Do not go higher. Stay in Manang another night or skip the side trip.' },
    ],
    stops: [
      { name: 'Khangsar', text: 'A Gurung village of stone houses, one of the last on this side of the valley.', field: 'Walk through the old lanes, not around them.', frame: 'Flat roofs stacked with firewood, peaks behind.' },
    ],
    stories: [
      { title: 'The way west', text: 'Beyond Tilicho Lake a high and rarely used route leads over to the Kali Gandaki. The lake itself is the goal for almost everyone who comes this way.' },
    ],
    wear: ['Warm layers from the afternoon on.'],
    pack: ['Two litres of water.', 'Snacks for two days: lodges beyond Manang have little.'],
    ask: ['Is the trail to the base camp safe this week?', 'Are the lodges at Shree Kharka and the base camp open?', 'What time should we start tomorrow?'],
    notes: {
      health: 'Sleeping height goes up about 520 m today, just over the guideline. Say so at the first headache.',
      lodging: 'Shree Kharka has only a few lodges, and the base camp fills up in season. Ask your guide to call ahead.',
    },
  },

  'shreekharka-tilichobc': {
    summary: 'A short walk with one serious stretch. Beyond Shree Kharka the trail crosses a steep slope of loose scree and rock high above the gorge. Stones can fall from above, especially later in the day. Cross early, keep moving, and do not stop under the steep parts.',
    thread: [
      { label: 'Before you leave', text: 'Start early, when the slope is frozen and still.', points: ['Poles out, hands free.', 'Helmet if your agency provides one.'] },
      { label: 'The scree slope', text: 'A narrow path traversing loose ground. Look up as often as you look down.', points: ['Keep a gap to the person ahead.', 'If a stone falls, shout and keep moving.'] },
      { label: 'Base camp', text: 'A group of lodges at about 4,150 m, under the climb to the lake.', points: ['Rest in the afternoon.', 'Pack tonight for an early start.'] },
    ],
    paces: [
      { label: 'Not safe today', text: 'In strong wind, rain or fresh snow, wait at Shree Kharka. The slope will be there tomorrow.' },
      { label: 'Normal', text: 'Base camp by late morning.' },
      { label: 'Not well', text: 'Go back down to Khangsar or Manang. Do not climb to the lake with symptoms.' },
    ],
    stops: [
      { name: 'Tilicho Base Camp', text: 'Lodges at the foot of the zigzags to the lake. Busy in season.', field: 'Arrive early for a room.', frame: 'Tilicho Peak above the camp at sunset.' },
    ],
    stories: [
      { title: 'A moving mountainside', text: 'The slope is made of rock shattered by frost and loosened by snowmelt. Each season the trail is cut again in a slightly different place.' },
    ],
    wear: ['Sturdy boots, laced tight.', 'Warm layers for the afternoon.'],
    pack: ['Water and snacks.', 'Head torch for tomorrow.'],
    ask: ['How is the scree slope this week?', 'What time do we leave for the lake?'],
    notes: {
      route: 'The landslide section is the most dangerous stretch of the whole trip. Follow your guide, and turn back if the slope is active.',
      weather: 'Stonefall increases as the sun warms the slope. Morning is safest.',
    },
  },

  'tilicho-lake': {
    summary: 'The day of the lake. From the base camp the trail zigzags about 770 m up to a ridge, then contours to the shore at 4,919 m. Tilicho lies under the ice walls of Tilicho Peak, one of the highest lakes of its size in the world. Back to the base camp for lunch, then across the scree slope to Shree Kharka.',
    thread: [
      { label: 'Before you leave', text: 'Up at first light, walking by 05:00–06:00.', points: ['Warm clothes: the shore is cold and windy.', 'Water and snacks for 4–5 hours.'] },
      { label: 'The climb', text: 'Long zigzags on a steep slope, then a gentler traverse. Most people take 3–4 hours.', points: ['Slow, steady steps. Rest standing.'] },
      { label: 'At the lake', text: 'Blue water or ice, depending on the season, under the glaciers.', points: ['Stay half an hour, not two.'] },
      { label: 'Back down', text: 'Two hours to the base camp, then the scree slope to Shree Kharka.', points: ['Cross the slope as early as you can.'] },
    ],
    paces: [
      { label: 'Easier', text: 'Sleep a second night at the base camp and cross to Shree Kharka tomorrow.' },
      { label: 'Normal', text: 'Lake by mid-morning, Shree Kharka by late afternoon.' },
      { label: 'Not well', text: 'Turn back. The lake is not worth altitude sickness.' },
    ],
    stops: [
      { name: 'Tilicho Lake', text: 'At 4,919 m, the highest point of the trip apart from Thorong La.', field: 'Keep away from the ice edge and the steep shore.', frame: 'The lake with Tilicho Peak behind it.' },
    ],
    stories: [
      { title: 'A sacred lake', text: 'Hindu pilgrims identify Tilicho with Kak Bhusundi lake from the Ramayana.' },
      { title: 'The highest point, twice', text: 'Today you climb within 500 m of the height of Thorong La and come down to sleep. It is the best acclimatisation for the pass.' },
    ],
    wear: ['All warm layers, gloves and hat.', 'Sunglasses and sunscreen.'],
    pack: ['Two litres of water.', 'Snacks, head torch, camera.'],
    ask: ['What time must we turn around?', 'How is everyone feeling?'],
    notes: {
      health: 'High point 4,919 m, then a sleep at 4,060 m: climb high, sleep low. Any worsening symptom on the climb means you turn around.',
      weather: 'Cloud and wind build from late morning. Snow can cover the trail in any month.',
      photo: 'The light on the lake is best in the morning, before the wind ruffles the water.',
    },
  },

  'shreekharka-yakkharka': {
    summary: 'Back to the main circuit. From Shree Kharka you return towards Khangsar and cross to the Thorong La trail, then climb to Yak Kharka. It is a long day, but the nights near Tilicho have acclimatised you well for the pass.',
    thread: [
      { label: 'Before you leave', text: 'Ask which way is open today.', points: ['Water for the whole morning.'] },
      { label: 'Across to the main trail', text: 'Back past Khangsar, then across the valley slopes to the trail from Manang.', points: ['Follow your guide on the less used paths.'] },
      { label: 'To Yak Kharka', text: 'The last stretch climbs past Gunsang to the yak pastures.', points: ['Arrive, eat, rest.'] },
    ],
    paces: [
      { label: 'Easier', text: 'Go down to Manang, sleep there, and walk to Yak Kharka tomorrow.' },
      { label: 'Normal', text: 'Yak Kharka by mid-afternoon.' },
      { label: 'Longer', text: 'Continue to Ledar, an hour higher, if everyone feels strong.' },
    ],
    stops: [
      { name: 'Yak Kharka', text: 'Yak pastures and a handful of lodges at about 4,050 m.', field: 'Look for blue sheep on the slopes.', frame: 'Yaks with Gangapurna behind.' },
    ],
    stories: [
      { title: 'Back on the circuit', text: 'At Yak Kharka you rejoin the people coming straight from Manang. You have done three more nights above 4,000 m than most of them.' },
    ],
    wear: ['Warm layers. The afternoon wind is cold.'],
    pack: ['Water, snacks, sunscreen.'],
    ask: ['Which trail is open to Yak Kharka?', 'Where will we sleep before the pass?'],
    notes: {
      route: 'Trails between Khangsar and the main circuit change. Ask locally and follow your guide.',
      health: 'Sleeping height is about the same as last night. A good day to check how everyone feels before the pass.',
    },
  },
};
