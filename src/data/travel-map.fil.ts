import { routes } from './travel-map';

export const filTitle = 'Mapa ng Tagaytay: 5 Ruta mula sa Picnic Grove';
export const filDescription = 'Pumili ng ruta sa Tagaytay para sa tanawin ng Taal, sining, kalikasan, pamilya o bukid. Tingnan ang mapa at tantiyang oras ng biyahe.';

const localizedRoutes = {
  heritage: {
    title: 'Pamana at sining',
    area: 'Silang Crossing East → Tolentino East → Dapdap East',
    time: '3½–4½ oras',
    intro: 'Magsimula sa tahimik na kumbento. Sundan ang silangang bahagi ng Tagaytay mula sa mga eskulturang salamin hanggang sa hindi natapos na Palace in the Sky.',
    stops: [
      { name: 'Kapilya ng Pink Sisters', time: '20–35 min, maagang umaga', transfer: 'Magsimula sa kapilya sa Holy Spirit Drive.', access: 'Itanong sa kumbento ang oras ng pagbisita o pagsamba. Magsuot ng maayos at huwag maingay habang may nananalangin.' },
      { name: 'Museo Orlina', time: '60–90 min, bago magtanghali', transfer: '10–20 min sa kotse sa pangunahing kalsada sa Tagaytay, papasok sa Hollywood Subdivision.', access: 'Maglaan ng pambayad sa museo. Bago bumiyahe, itanong kung anong araw ito bukas at kung may ayos para sa mga grupo.' },
      { name: 'People’s Park in the Sky', time: '45–75 min, bago magtanghali hanggang maagang hapon', transfer: '20–35 min sa kotse pasilangan sa Tagaytay–Calamba Road, saka paahon sa parke.', access: 'Kumpirmahin sa lungsod ang bayad sa pasukan at daan paakyat. Maglaan ng oras para sa lakad mula sa babaan at tingnan ang palasyo mula sa bahaging bukas sa publiko.' },
    ],
    plan: 'Kung natatakpan ng ulap ang tuktok, magtagal muna sa museo. Magpasya sa tanghalian kung tutuloy. Kumpirmahin sa mismong lugar ang iskedyul ng pagbisita ng grupo.',
    officialLabel: 'Turismo ng Lungsod ng Tagaytay at mga detalye ng pakikipag-ugnayan',
  },
  nature: {
    title: 'Lakad sa kalikasan sa Picnic Grove',
    area: 'Sungay East · paikot na lakad sa loob ng parke',
    time: '1½–2½ oras',
    intro: 'Ilaan ang umaga sa paglalakad sa iisang parke. Huminto sa damuhan, sa Eco-Trail na napapalibutan ng puno, at sa tanawan. Puwedeng iwan ang kotse sa paradahan.',
    stops: [
      { name: 'Lugar ng piknik sa Picnic Grove', time: '25–40 min, umaga', transfer: 'Pumasok sa pangunahing pasukan at sundin ang mga karatula papunta sa piknikan.', access: 'Kumpirmahin sa pagdating ang bayad sa pagpasok at sa kubo. Opsyonal ang kubo para sa rutang ito.' },
      { name: 'Eco-Trail sa pagitan ng mga puno', time: '20–40 min, bago magtanghali', transfer: 'Maglaan ng 5–10 min na lakad mula sa piknikan, depende sa pinili mong puwesto.', access: 'Pagkatapos umulan, itanong sa pasukan ang lagay ng daan. May hindi pantay na bahagi, kaya sundin ang mga karatula at dumaan lamang sa mga bukas na seksiyon.' },
      { name: 'Mga tanawang nakaharap sa Taal', time: '15–25 min, kapag luminaw ang tanawin', transfer: 'Pumili ng may karatulang tanawan sa daraanan o malapit dito. Maglaan ng hanggang 10 min na lakad mula sa huling hintuan sa trail.', access: 'Habang nagbabayad sa pasukan, itanong kung aling tanawan ang bukas. Maglaan ng 10–20 min na lakad pabalik sa pasukan.' },
    ],
    plan: 'Kung madulas ang ahon o sarado ang daan, manatili malapit sa piknikan at itanong sa mga tauhan kung aling bukas na tanawan ang pinakamadaling puntahan. Kapag umaga pa, may oras kang hintaying luminaw ang langit.',
    officialLabel: 'Impormasyon ng lungsod tungkol sa Picnic Grove',
  },
  lake: {
    title: 'Mga tanawan ng Lawa ng Taal',
    area: 'Dapdap East → Sungay East → Kaybagal South',
    time: '4–5 oras',
    intro: 'Nasa loob ng lupain ang Tagaytay. Mula sa mataas na bahagi nito, matatanaw sa timog ang Lawa ng Taal sa Batangas. Ihambing ang tatlong tanaw mula sa mga lugar na bukas sa bisita habang bumibiyahe pakanluran.',
    stops: [
      { name: 'People’s Park in the Sky', time: '45–75 min, sa unang maaliwalas na bahagi ng umaga', transfer: 'Magsimula sa parke sa tuktok sa Dapdap East.', access: 'Alamin ang bayad sa pasukan at ang lagay ng lalakarin, lalo na kung may kasamang nahihirapan sa ahon.' },
      { name: 'Mga tanawan sa Picnic Grove', time: '45–60 min, kalagitnaan ng umaga', transfer: '15–25 min na pababang biyahe sa kotse sa Tagaytay–Calamba Road.', access: 'Magbayad sa pasukan at alamin kung aling tanawan ang bukas. Hindi kailangan ang tiket sa rides para sa mga regular na tanawan.' },
      { name: 'Tanawan sa Sky Ranch', time: '45–75 min, bandang tanghalian', transfer: '20–40 min sa kotse pakanluran sa kabilang bahagi ng bayan, sa Kaybagal South.', access: 'Alamin muna ang bayad sa pasukan at kung hiwalay ang tiket sa Sky Eye. Opsyonal ang pagsakay sa ferris wheel.' },
    ],
    plan: 'Kung matakpan ng ulap ang lawa sa ikalawang hintuan, puwedeng magtanghalian o magmuseo. Basahin ang bulletin ng PHIVOLCS tungkol sa Taal bago magplano ng hiwalay na pagpunta sa lawa.',
    officialLabel: 'Mga tiket sa Sky Ranch mula sa SM Tickets',
  },
  family: {
    title: 'Piknik, rides at mga puzzle',
    area: 'Sungay East → Kaybagal South → Asisan',
    time: '5–6½ oras',
    intro: 'Bigyan muna ang maliliit na bata ng oras na makagalaw sa Picnic Grove, pumili ng ilang rides sa Sky Ranch, saka magtapos sa museo sa loob ng gusali.',
    stops: [
      { name: 'Lugar ng piknik sa Picnic Grove', time: '60–90 min, umaga', transfer: 'Magsimula malapit sa pasukan ng parke sa Sungay East.', access: 'Alamin ang bayad sa pasukan at pumili muna ng puwesto bago magbayad sa ibang aktibidad. Itanong kung aling daan ang madali para sa stroller.' },
      { name: 'Sky Ranch Tagaytay', time: '75–120 min, bago magtanghali hanggang maagang hapon', transfer: '20–40 min sa kotse pakanluran. Maglaan ng oras para sa pagparada at tanghalian.', access: 'Bago bumili, alamin ang taas na kailangan sa mga rides at kung alin ang kasama sa alok na tiket.' },
      { name: 'Puzzle Mansion', time: '45–60 min, maagang hapon', transfer: '15–30 min sa kotse pakanluran patungong Asisan. Lumiko mula sa highway papasok sa mga lokal na kalsada.', access: 'Alamin muna kung bukas ang museo at magkano ang pasukan. Kumpirmahin ang babaan at huling bahagi ng daan kung may kailangang umiwas sa hagdan.' },
    ],
    plan: 'Kung alanganin ang panahon, kumpirmahin muna kung bukas ang museo at doon maglaan ng oras. Kung mahaba na ang pila sa rides, paikliin ang pagbisita sa Sky Ranch.',
    officialLabel: 'Tingnan ang mga pagpipilian at petsa ng tiket sa Sky Ranch',
  },
  countryside: {
    title: 'Pamilihan, bukid at hardin',
    area: 'Mahogany Avenue → Mendez → Buck Estate, Alfonso',
    time: '5–6½ oras mula sa kanlurang Tagaytay',
    intro: 'Magsimula sa sariwang ani o bulalo sa pamilihan. Tumuloy sa hilagang-kanluran sa isang farm park, at magtapos sa restawran na may hardin sa kanayunan ng Cavite.',
    stops: [
      { name: 'Pamilihang Mahogany', time: '30–60 min, umaga', transfer: 'Magsimula sa kanlurang Tagaytay, malapit sa Mahogany Avenue.', access: 'Maglaan ng oras sa pagparada at magdala ng maliliit na perang papel para sa pamimili.' },
      { name: 'Paradizoo', time: '75–120 min, bago magtanghali', transfer: '15–25 min sa kotse patungong Mendez sa Tagaytay–Mendez Road.', access: 'Itanong sa nangangasiwa ang bayad sa pasukan at kung ano ang bukas na aktibidad. Paikliin ang pagbisita sa labas kung bagong ulan.' },
      { name: 'Sonya’s Garden', time: '60–90 min, tanghalian o maagang hapon', transfer: '25–45 min sa kotse mula Mendez hanggang Buck Estate. Sundin ang mga karatula patungong Alfonso.', access: 'Direktang magpareserba ng pagkain at itanong kung aling bahagi ng hardin ang kasama sa pagbisita.' },
    ],
    plan: 'Panatilihin ang parehong drayber o kumpirmahin ang susundo bago lumayo sa pangunahing kalsada. Maglaan pa ng 25–45 min mula Alfonso pabalik sa kanlurang Tagaytay at dagdag na oras kung tatawid ka pa ng bayan.',
    officialLabel: 'Magpareserba sa restawran ng Sonya’s Garden',
  },
};

export const filRoutes = routes.map((route) => {
  const { officialLabel, stops, ...translation } = localizedRoutes[route.id];
  return {
    ...route,
    ...translation,
    stops: route.stops.map(({ href }, stopIndex) => ({ href, ...stops[stopIndex] })),
    official: { href: route.official.href, label: officialLabel },
  };
});

export const filFaq = [
  { question: 'Ano ang magagawa ko kung dalawang oras lang ako sa Tagaytay?', answer: 'Piliin ang lakad sa Picnic Grove. Puntahan ang damuhan at isang tanawang may karatula, saka idagdag ang Eco-Trail kung bukas at tuyo. Manatili sa Picnic Grove sa buong pagbisita.' },
  { question: 'Puwede ko bang sundan ang mapa kahit walang kotse?', answer: 'Oo para sa lakad sa loob ng parke. Sumakay mula sa may Olivarez o City Market at kumpirmahin ang tamang sasakyan at sakayan pauwi. Para sa rutang maraming hintuan, maglaan ng oras sa paghihintay o kumuha ng drayber, lalo na para sa bukid at hardin sa kanluran.' },
  { question: 'Aling ruta ang bagay sa may kasamang maliliit na bata?', answer: 'Magsimula sa piknikan, pumili ng ilang bagay na rides sa Sky Ranch at tapusin sa Puzzle Mansion kung bukas ito. Kung kulang ang oras o kailangang matulog ng bata, sapat na ang unang dalawang hintuan.' },
  { question: 'Kailan magandang planuhing tanawin ang Lawa ng Taal?', answer: 'Subukan ang unang maaliwalas na bahagi ng umaga. Maglaan ng oras para makalipat sa museo kung natatakpan ng ulap ang mataas na bahagi ng Tagaytay. Tingnan ang PAGASA para sa lagay ng panahon at ang hiwalay na abiso ng PHIVOLCS tungkol sa bulkan.' },
];
