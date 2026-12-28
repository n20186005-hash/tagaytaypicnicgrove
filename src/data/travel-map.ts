// Local travel times are planning ranges for ordinary traffic, excluding queues.
const tourism = 'https://www.tagaytay.gov.ph/tourism';
const cityProfile = 'https://tagaytay.gov.ph/pdf/Ecological%20Profile.pdf';
const chapel = 'https://www.dioceseofimus.org/public/consecrated-life/congregation/religious-women/71';
const tickets = 'https://smtickets.com/events/search/SKY%20RANCH';
const farm = 'https://zoomanity.com.ph/parks/paradizoo';
const garden = 'https://sonyasgarden.com/contact-us/';

export const mapPaths = {
  en: '/tagaytay-travel-map/',
  fil: '/fil/tagaytay-travel-map/',
} as const;
export const mapTitle = 'Tagaytay Travel Map: 5 Routes from Picnic Grove';
export const mapDescription = 'Plan your Tagaytay trip with five mapped routes for Taal Lake views, art, nature, kids and farms. Pick a route and check the drive times.';

export const routes = [
  {
    id: 'heritage',
    title: 'Heritage and art',
    area: 'Silang Crossing East → Tolentino East → Dapdap East',
    time: '3½–4½ hours',
    intro: 'Start quietly at the convent, then follow the eastern ridge from glass sculpture to the unfinished Palace in the Sky.',
    stops: [
      { name: 'Pink Sisters’ Chapel', href: chapel, time: '20–35 min, early morning', transfer: 'Start at the chapel on Holy Spirit Drive.', access: 'Check visitor or service times with the convent. Dress modestly and keep voices low during prayer.' },
      { name: 'Museo Orlina', href: tourism, time: '60–90 min, late morning', transfer: '10–20 min by car via the ridge road, then into Hollywood Subdivision.', access: 'Allow for museum admission. Ask about current opening days and group visits before setting out.' },
      { name: 'People’s Park in the Sky', href: '/peoples-park-in-the-sky-guide/', time: '45–75 min, late morning to early afternoon', transfer: '20–35 min by car east on Tagaytay–Calamba Road, then uphill toward the park.', access: 'Confirm gate admission and uphill access with the city. Allow time to walk from the arrival area and view the palace from public areas.' },
    ],
    plan: 'If cloud covers the summit, give the museum more time and decide at lunch whether to continue. Confirm any group visit with the venue.',
    official: { href: tourism, label: 'Tagaytay City tourism and attraction contacts' },
  },
  {
    id: 'nature',
    title: 'Picnic Grove nature walk',
    area: 'Sungay East · in-park loop',
    time: '1½–2½ hours',
    intro: 'Spend the morning on foot at one park. The lawn, wooded Eco-Trail and viewpoint give you three places to pause without moving the car.',
    stops: [
      { name: 'Picnic Grove picnic grounds', href: '/cottage-rental-and-picnic-huts/', time: '25–40 min, morning', transfer: 'Enter at the main gate and follow the park signs to the picnic area.', access: 'Confirm gate and cottage charges on arrival. A cottage is optional for this walk.' },
      { name: 'Wooded Eco-Trail', href: '/zipline-and-ecotrail-guide/', time: '20–40 min, before midday', transfer: 'Allow 5–10 min on foot from the picnic area, depending on where you stop.', access: 'Check the path at the gate after rain. Trail surfaces can be uneven, so keep to open, signed sections.' },
      { name: 'Taal-facing viewing decks', href: '/taal-volcano-viewpoints-near-picnic-grove/', time: '15–25 min, when visibility opens', transfer: 'Use a signed deck on or near the trail. Allow up to 10 min on foot from your last trail stop.', access: 'Ask which decks are open when you pay park admission. Leave 10–20 min to walk back to the gate.' },
    ],
    plan: 'If a slope is slick or a path is closed, stay near the picnic area and ask staff for the easiest open viewpoint. Morning gives you time to wait for a break in the cloud.',
    official: { href: tourism, label: 'City tourism information for Picnic Grove' },
  },
  {
    id: 'lake',
    title: 'Taal Lake viewpoints',
    area: 'Dapdap East → Sungay East → Kaybagal South',
    time: '4–5 hours',
    intro: 'Inland Tagaytay looks south over Taal Lake in Batangas. Compare three ridge views from public visitor sites in one east-to-west drive.',
    stops: [
      { name: 'People’s Park in the Sky', href: '/peoples-park-in-the-sky-guide/', time: '45–75 min, first clear morning window', transfer: 'Start at the summit park in Dapdap East.', access: 'Check gate admission and the walking approach before committing if anyone has difficulty on slopes.' },
      { name: 'Picnic Grove viewing decks', href: '/picnic-grove-photo-spots/', time: '45–60 min, mid-morning', transfer: '15–25 min downhill by car on Tagaytay–Calamba Road.', access: 'Pay park admission at the gate and confirm deck access. A ride ticket is unnecessary for the regular viewpoints.' },
      { name: 'Sky Ranch ridge overlook', href: '/sky-ranch-vs-picnic-grove/', time: '45–75 min, around lunch', transfer: '20–40 min by car west across town to Kaybagal South.', access: 'Check park entry and any separate Sky Eye ticket before buying. The wheel is optional.' },
    ],
    plan: 'If the lake disappears into cloud by the second stop, pivot to lunch or a museum. Look up the PHIVOLCS Taal bulletin before considering any separate trip toward the lake.',
    official: { href: tickets, label: 'Sky Ranch ticket listings from SM Tickets' },
  },
  {
    id: 'family',
    title: 'Picnic, rides and puzzles',
    area: 'Sungay East → Kaybagal South → Asisan',
    time: '5–6½ hours',
    intro: 'Let younger children move around at the grove, choose a short ride list at Sky Ranch and finish with an indoor museum.',
    stops: [
      { name: 'Picnic Grove picnic area', href: '/family-day-trip-picnic-grove/', time: '60–90 min, morning', transfer: 'Start near the park entrance in Sungay East.', access: 'Check admission and choose a picnic spot before buying optional activities. Ask staff which path suits a stroller.' },
      { name: 'Sky Ranch Tagaytay', href: '/sky-ranch-vs-picnic-grove/', time: '75–120 min, late morning to early afternoon', transfer: '20–40 min by car west across Tagaytay; leave room for parking and lunch.', access: 'Check current height rules and the rides included in any ticket offer before committing.' },
      { name: 'Puzzle Mansion', href: tourism, time: '45–60 min, early afternoon', transfer: '15–30 min by car west toward Asisan, leaving the highway for local roads.', access: 'Check museum opening and admission first. Confirm the final approach and drop-off if anyone needs step-free access.' },
    ],
    plan: 'On an unsettled day, check that the museum is open before leaving and keep it as the priority. A long ride queue is a good reason to shorten the Sky Ranch stop.',
    official: { href: tickets, label: 'Check Sky Ranch ticket options and dates' },
  },
  {
    id: 'countryside',
    title: 'Market, farm and garden',
    area: 'Mahogany Avenue → Mendez → Buck Estate, Alfonso',
    time: '5–6½ hours from western Tagaytay',
    intro: 'Start with market produce or bulalo, head north-west for a farm-park visit, then finish at a garden restaurant in rural Cavite.',
    stops: [
      { name: 'Mahogany Market', href: cityProfile + '#page=145', time: '30–60 min, morning', transfer: 'Start in western Tagaytay off Mahogany Avenue.', access: 'Allow time for parking and bring small peso bills for market purchases.' },
      { name: 'Paradizoo', href: farm, time: '75–120 min, late morning', transfer: '15–25 min by car toward Mendez on the Tagaytay–Mendez road.', access: 'Check farm-park admission and what is running with the operator. Allow a shorter outdoor visit after rain.' },
      { name: 'Sonya’s Garden', href: garden, time: '60–90 min, lunch or early afternoon', transfer: '25–45 min by car from Mendez to Buck Estate via the routes marked for Alfonso.', access: 'Reserve meals directly and ask which garden areas are included with the visit.' },
    ],
    plan: 'Keep the same driver or confirm your pickup before leaving the main road. Allow another 25–45 min back to western Tagaytay from Alfonso and more if you need to cross town.',
    official: { href: garden, label: 'Sonya’s Garden restaurant reservations' },
  },
] as const;

export const faq = [
  { question: 'What can I do with only two hours in Tagaytay?', answer: 'Pick the Picnic Grove nature walk. Visit the lawn and a signed viewpoint, then add the Eco-Trail if it is open and dry. Stay at the grove for the full visit.' },
  { question: 'Can I follow the map without a car?', answer: 'Yes for the in-park walk. Use local transport from the Olivarez or City Market area and confirm the right ride and return point before boarding. For a multi-stop ridge route, budget for waits or arrange a driver, especially for the western farm and garden stops.' },
  { question: 'Which route works best with small children?', answer: 'Start with the picnic area, pick a few suitable Sky Ranch rides and use Puzzle Mansion as the indoor stop if it is open. If time or naps are tight, keep just the first two stops.' },
  { question: 'When should I plan the Taal Lake views?', answer: 'Try the first clear morning window and leave room to swap in a museum if cloud covers the ridge. Consult PAGASA for the forecast and PHIVOLCS for separate volcano advisories.' },
];
