const officialLinks = {
  "kaunas": "https://kaunokulturoscentras.lt/wp-content/uploads/2026/10/Kaledu-miestelio-Kauno-mieste-organizavimo-tvrakos-aprasas-V-37.pdf",
  "lentvaris": "https://www.trakai-visit.lt/renginys/lentvario-kaledines-egles-iziebimo-svente/",
  "raseiniai": "https://raseiniukulturoscentras.lt/renginiai/kaledu-egles-iziebimo-svente-raseiniuose/",
  "nemencine": "https://vrsa.lt/kultura/renginiu-kalendorius/310/eglutes-iziebimas-nemencineje/event-3542",
  "onuskis": "https://www.trakai-visit.lt/renginys/kaledines-eglutes-iziebimo-svente-onuskyje/",
  "birzai": "https://www.birzai.lt/gyventojams/renginiu-kalendorius/36/eglutes-iziebimo-svente.-queen-of-roses-koncertas/event-2213",
  "ukmerge": "https://www.ukmerge.lt/renginiai/gruodzio-5-aja-ukmergeje-kaledu-egles-iziebimo-svente-skrydis-i-kaledu-stebukla/",
  "pasvalys": "https://pasvaliokc.lt/renginiu-kalendorius/pasvalio-miesto-egles-iziebimo-svente-2026/",
  "visaginas": "https://www.visaginas.lt/naujienos/jau-lapkricio-27-diena-iziebsime-visagino-zaliaskare/11969",
  "kretinga": "https://www.kretingarkc.lt/renginys/egles-iziebimo-svente-kaledu-sviesa-2026-11-28",
  "kalvarija": "https://kalvarijoskc.lt/renginiai/kaledu-egles-ir-egluciu-alejos-iziebimo-svente-misko-pasaka/",
  "dembava": "https://www.panrs.lt/panevezio-rajono-kaledu-egle-siemet-isiziebs-dembavoje-sidabrini-medeli-dovanoja-panevezietes-seima-pries-kelis-desimtmecius-viename-panevezio-kieme-pasodinta-egle-siemet-atgims-naujame-ampl/",
  "zarasai": "https://www.zkc.lt/lt/renginiai/%C4%AF%C5%BEiebkime-kal%C4%97d%C5%B3-eglut%C4%99-kartu",
  "rietavas": "https://www.rietavokc.lt/renginiai1/rietavo-miesto-kaledu-egles-iziebimas-2/",
  "mazeikiai": "https://www.mazeikiai.lt/naujienos/arteja-didziosios-metu-sventes-suzibs-kaledu-egle",
  "vilnius": "https://kaledossostineje.lt/programa/",
  "moletai": "https://www.moletai.lt/naujienos/moletai-kviecia-i-miesto-egles-iziebimo-svente-musu-kaledos/",
  "utena": "https://www.visitutena.lt/renginys/pasaulio-kaledos-utenoje-didziosios-utenos-miesto-egles-iziebimas/",
  "trakai": "https://www.trakai.lt/naujienos/6178/kaledu-karalyste-trakuose:6538",
  "lazdijai": "https://www.lazdijukulturoscentras.lt/renginiai/eglutes-iziebimo-svente-kaledine-miesto-pasaka/",
  "panevezys": "https://www.panevezys.lt/lt/naujienos/panevezys-ruosiasi-kaledoms-m4ap.html",
  "radviliskis": "https://www.radviliskiokc.lt/eglutes-iziebimo-svente-5/",
  "anyksciai": "https://www.anyksciukc.lt/renginiai/anyksciu-kaledu-egles-sutiktuves-kaledos-ant-sparnu/",
  "silale": "https://silaleskc.lt/renginiai/kaledu-egles-iziebimas-silaleje/",
  "alytus": "https://kaledinis.alytus.lt/eglutes-iziebimas",
  "birstonas": "https://www.visitbirstonas.lt/renginys/birstono-kaledines-egles-iziebimo-svente/20261205/",
  "daugai": "https://www.arsa.lt/naujienos/savivaldybes-informacija/507/keliaujancios-alytaus-rajono-kaledos-miroslave%3A1908",
  "druskininkai": "https://renginiai.druskininkai.lt/renginys/5611/kaledu-kryptis-druskininkai",
  "ignalina": "https://ignalina.lt/renginiai/398/ignalinos-miesto-egles-iziebimo-svente-pasakiskos-kaledos/event-3056",
  "kelme": "https://www.kelme.lt/gruodzio-5-aja-kelmeje-suzibs-kaledu-egle/",
  "klaipeda": "https://klaipedossventes.lt/renginiai/kaledu-eglutes-iziebimas-2026/",
  "naujoji-akmene": "https://www.akmene.lt/renginiai/37/eglutes-iziebimo-svente/event-10329",
  "siauliai": "https://www.siauliai.lt/lt/news/view/kalediniu-ir-naujameciu-renginiu-siauliuose-programa-1-1",
  "salcininkai": "https://salcininkaikultura.lt/2026/11/13/salcininku-eglutes-iziebimas-2/",
  "kursenai": "https://www.siauliuraj.lt/gyventojui/kultura/kulturos-renginiai/327",
  "kedainiai": "https://kedainiai26.lt/renginiai/egles-iziebimo-svente/",
  "gargzdai": "https://gargzdai.lt/gargzdiskius-ir-svecius-uzburs-mariu-pasaka",
  "jurbarkas": "https://www.jurbarko-kc.lt/lt/renginiai/1172-jurbarko-miesto-egles-iziebimo-svente-4/2026-11-28-17-00",
  "palanga": "https://www.palanga.lt/renginiai/1/egles-iziebimo-svente-palangoje-tarp-laiko-zenklu/event-2997",
  "plunge": "https://plungeskc.lt/renginiai/plunges-miesto-kaledu-eglutes-iziebimo-svente/",
  "sirvintos": "https://www.sirvintos.lt/lt/aktualu/2/informacija-norintiems-prekiauti-2026-m.-lapkricio-29-d.-kaledu-egles-iziebimo-sventes-metu%3A28158",
  "svencionys": "https://svencionys.lt/events/kaledu-egles-iziebimo-svente-22/",
  "telsiai": "https://www.telsiukultura.lt/informacija-del-muges-organizatoriaus-atrankos-egles-iziebimui/",
  "vilkaviskis": "https://www.vilkaviskisinfo.lt/renginys/ant-langu-lelijos-baltos/20261204/",
  "garliava": "https://garliavoskc.lt/renginys/eglutes-iziebimo-svente-garliavoje/",
  "aukstadvaris": "https://www.trakai-visit.lt/renginys/kaledu-eglutes-iziebimo-svente-aukstadvaryje/",
  "pakruojis": "https://pakruojis.lt/naujienos/23/gruodzio-7-13-d.-renginiu-anonsas:13249",
  "varena": "https://www.varenoskultura.lt/event-details/miesto-egles-iziebimo-svente-kaledine-pasaka",
  "nida": "https://www.visitneringa.com/lt/renginiai/kaledu-egliu-iziebimas-neringoje-20871.html",
  "preila": "https://www.kulturossala.lt/lt/renginiai/kaledu-egles-iziebimas-preiloje-19286.html",
  "juodkrante": "https://goneringa.lt/renginys/juodkrantes-kaledu-eglutes-ziburiu-iziebimo-svente-2026",
  "paluknys": "https://www.trakai-visit.lt/renginys/kaledu-eglutes-iziebimo-svente-aukstadvaryje/",
  "grendave": "https://www.trakai-visit.lt/renginys/kaledu-eglutes-iziebimo-svente-aukstadvaryje/"
};

const updates = {
  vilnius: {time: '19:30'},
  visaginas: {time: '18:00'},
  klaipeda: {
    description: 'Po įžiebimo numatytas koncertas ir DJ Tomo Boo pasirodymas. Kalėdinės mugės vietos – piliavietė ir Teatro aikštė.',
  },
  'naujoji-akmene': {time: '17:30', place: 'L. Petravičiaus aikštė'},
  ignalina: {place: 'Savivaldybės aikštė'},
  pasvalys: {place: 'Vytauto Didžiojo aikštė'},
  kedainiai: {time: '17:00', place: 'Didžiosios Rinkos aikštė', description: ''},
  kelme: {time: '16:00', place: 'Laisvės gynėjų aikštė', description: ''},
  telsiai: {time: '18:00', place: 'Turgaus aikštė', description: ''},
  prienai: {time: '17:30', place: 'Laisvės aikštė', description: ''},
  aukstadvaris: {time: '17:00', place: 'Miestelio aikštė', description: 'Šventė „Elegantiškos Kalėdos“.'},

};

const additionalEvents = [
  ['svencionys', 'Švenčionys', '2026-11-27', 55.135, 26.159, '16:00'],
  ['jurbarkas', 'Jurbarkas', '2026-11-28', 55.077, 22.769, '17:00'],
  ['garliava', 'Garliava', '2026-12-02', 54.821, 23.872, '18:00'],
  ['pagegiai', 'Pagėgiai', '2026-12-03', 55.138, 21.908, '17:00'],
  ['daugai', 'Daugai', '2026-12-03', 54.365, 24.337, '18:00'],
  ['kursenai', 'Kuršėnai', '2026-12-03', 55.997, 22.936, '18:00'],
  ['lazdijai', 'Lazdijai', '2026-12-04', 54.233, 23.515, '16:00', 'Nepriklausomybės aikštė'],
  ['joniskis', 'Joniškis', '2026-12-04', 56.241, 23.615, '18:00', 'Kultūros centro lauko estrada'],
  ['silale', 'Šilalė', '2026-12-04', 55.490, 22.187, '17:00'],
  ['silute', 'Šilutė', '2026-12-04', 55.345, 21.481],
  ['kazlu-ruda', 'Kazlų Rūda', '2026-12-04', 54.749, 23.494, '17:30'],
  ['elektrenai', 'Elektrėnai', '2026-12-05', 54.786, 24.663, '17:00'],
  ['dembava', 'Dembava', '2026-12-05', 55.732, 24.416, '16:00', 'Prie Ekrano marių'],
  ['nemencine', 'Nemenčinė', '2026-12-06', 54.847, 25.470, '17:30', 'Centrinė aikštė, Švenčionių g. 11'],
  ['raseiniai', 'Raseiniai', '2026-12-08', 55.375, 23.121, '18:00', 'Nepriklausomybės gynėjų aikštė'],
  ['pakruojis', 'Pakruojis', '2026-12-10', 55.979, 23.855, '18:00', 'Vienybės aikštė'],
  ['paluknys', 'Paluknys', '2026-12-10', 54.498, 24.988, '17:00'],
  ['preila', 'Preila', '2026-12-10', 55.374, 21.068, '18:00', 'Bendruomenės namų kiemas, Preilos g. 27'],
  ['varena', 'Varėna', '2026-12-11', 54.211, 24.572, '17:00', 'Savivaldybės aikštė, Vytauto g. 12'],
  ['grendave', 'Grendavė', '2026-12-11', 54.523, 24.690, '18:30'],
  ['juodkrante', 'Juodkrantė', '2026-12-11', 55.535, 21.113, '17:00', 'Marių krantinė prie Raganų kalno'],
  ['nida', 'Nida', '2026-12-12', 55.305, 21.005, '18:00', 'Centrinė aikštė, Taikos g. 2'],
  ['onuskis', 'Onuškis', '2026-12-12', 54.483, 24.594, '18:00'],
].map(([id, name, date, lat, lon, time = '', place = '']) => ({id, name, date, lat, lon, time, place}));

const events = [...originalEvents, ...additionalEvents].map(event => ({
  ...event, ...updates[event.id], officialUrl: officialLinks[event.id],
}));

// City pages with a published 2026 tree photo on Dovanystė.
const dovanystePhotoPages = new Set([
  'alytus', 'anyksciai', 'birstonas', 'birzai', 'druskininkai', 'elektrenai',
  'gargzdai', 'ignalina', 'jonava', 'joniskis', 'jurbarkas', 'kaisiadorys',
  'kalvarija', 'kaunas', 'kazlu-ruda', 'kelme', 'klaipeda', 'kretinga',
  'kupiskis', 'marijampole', 'mazeikiai', 'moletai', 'naujoji-akmene',
  'nemencine', 'palanga', 'panevezys', 'plunge', 'prienai', 'radviliskis',
  'rietavas', 'rokiskis', 'sakiai', 'salcininkai', 'siauliai', 'silale',
  'sirvintos', 'skuodas', 'svencionys', 'taurage', 'telsiai', 'trakai',
  'ukmerge', 'utena', 'vilkaviskis', 'vilnius', 'visaginas', 'zarasai',
]);

// Dovanystė also lists these places. Their photo status may change as uploads are approved.
const dovanysteCalendarPages = new Set([
  ...dovanystePhotoPages, 'daugai', 'dembava', 'garliava', 'kedainiai',
  'kursenai', 'lazdijai', 'nida', 'pagegiai', 'pakruojis', 'pasvalys',
  'raseiniai', 'silute', 'varena',
]);

const eventPhotos = {
  vilnius: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Christmas_tree_and_Vilnius_Cathedral_Bell_Tower_in_the_Cathedral_Square_in_2022.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Christmas_tree_and_Vilnius_Cathedral_Bell_Tower_in_the_Cathedral_Square_in_2022.jpg',
    caption: 'Vilniaus eglė Katedros aikštėje, 2022 m.',
    author: 'Pofka', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  kaunas: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Kaunas-City_Hall_Square.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Kaunas-City_Hall_Square.jpg',
    caption: 'Kauno Rotušės aikštė, 2005 m.',
    author: 'August BigHead', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  trakai: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Trakai_island_castle_in_winter.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Trakai_island_castle_in_winter.jpg',
    caption: 'Trakų salos pilis žiemą, 2009 m.',
    author: 'anjči', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  nida: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Nida-TownCentre-20060913.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Nida-TownCentre-20060913.jpg',
    caption: 'Nidos centras, 2006 m.',
    author: 'Inoue-hiro', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
};
