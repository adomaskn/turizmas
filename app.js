const SOURCE = 'https://kelionessuvaikais.lt/lietuvos-miestu-egluciu-iziebimas-2026-detalus-svenciu-kalendorius/';
const events = [
  ['kaunas','Kaunas','2026-11-27',54.8985,23.9036,'19:30','Rotušės aikštė','Eglutės įžiebimas Rotušės aikštėje. Renginio programa ruošiama.'],
  ['panevezys','Panevėžys','2026-11-27',55.7348,24.3575,'18:00','Laisvės aikštė','Šventinė mugė veiks 12–22 val. Šventinę programą lydės muzika, Kalėdų Senelis ir nemokama pasakų karuselė.'],
  ['trakai','Trakai','2026-11-27',54.6378,24.9348,'18:00','Vytauto Didžiojo krantas, Karaimų g. 57A','Teatralizuota šviesos ir muzikos programa, kalėdinė mugė ir Karaimų gatvės eglučių alėja. Po įžiebimo koncertuos Gabrielė Vilkickytė.'],
  ['visaginas','Visaginas','2026-11-27',55.5968,26.4398,'19:00','Santarvės aikštė','Nuo 16 val. vyks šventinė komercinė mugė ir paroda-mugė „Pagaminta Visagine“.'],
  ['mazeikiai','Mažeikiai','2026-11-27',56.3094,22.3412,'18:00','Aikštė prie Šv. Pranciškaus Asyžiečio bažnyčios','Miesto Kalėdų eglės įžiebimo šventė.'],
  ['kretinga','Kretinga','2026-11-28',55.8888,21.2445,'17:00','Rotušės aikštė','Šūkis – „Laukimas, kuris mus jungia“. Programoje – šviesos pasaka, susitikimas su Kalėdų Seneliu, Justino Lapatinsko koncertas ir instaliacija „Įsupk Kalėdas“. Mugė veiks lapkričio 27–28 d.'],
  ['vilnius','Vilnius','2026-11-28',54.6872,25.2797,'','Katedros aikštė','Kartu su Kalėdų egle prasidės festivalis „Kalėdos sostinėje“, renginiai sostinėje tęsis iki Trijų Karalių.'],
  ['klaipeda','Klaipėda','2026-11-28',55.7033,21.1443,'17:00','Klaipėdos piliavietė','Šventės tema – „Iš senos plokštelės“. Programoje – gyva muzika, koncertas ir DJ Tomo Boo vinilų diskoteka.'],
  ['jonava','Jonava','2026-11-28',55.0727,24.2793,'','Sąjūdžio aikštė','Šventė „Uždegam Kalėdas!“. Nuo 12 val. mugė, nuo 16 val. dirbtuvės ir Kalėdų paštas, vėliau – spektaklis, eglutės įžiebimas ir koncertas.'],
  ['zarasai','Zarasai','2026-11-28',55.7309,26.2450,'17:00','Sėlių aikštė','Nuo 12 val. mugė, nuo 16 val. kūrybinės edukacijos ir koncertas. Vakare – eglutės įžiebimas ir Renatos bei Deivido Norvilų koncertas.'],
  ['ignalina','Ignalina','2026-11-28',55.3406,26.1605,'17:00','Miesto centras','Mugė, šeimos kūrybinės dirbtuvės, nemokamas kalėdinis traukinukas ir fotobūdelė. Vakaro programoje – „Black Biceps“ koncertas ir lazerių šou.'],
  ['kruonis','Kruonis','2026-11-28',54.7597,24.2350,'16:00','Kruonio parkas','Renginys „Dvariškos Kalėdos – paslaptis atgyja Kruonyje“, kuriame pasirodys Kalvių dramos teatro „BRASTA“ aktoriai.'],
  ['grigiskes','Grigiškės','2026-11-29',54.6708,25.0828,'17:00','Miesto aikštė','Eglutės įžiebimas, 80–90-ųjų diskoteka ir instaliacijų parko „Snaigė“ atidarymas. Mugė veiks 11–20 val.'],
  ['sirvintos','Širvintos','2026-11-29',55.0440,24.9544,'17:00','Miesto centras','Nuo 12 val. veiks kalėdinė mugė. Programoje – vaikų popchoras „Viesulas“, Senelis Kalėda ir šventiniai fejerverkai.'],
  ['naujoji-akmene','Naujoji Akmenė','2026-11-30',56.3167,22.8833,'18:00','Miesto aikštė','Eglutės įžiebimo šventė. Išsamesnė programa šaltinyje dar nepaskelbta.'],
  ['radviliskis','Radviliškis','2026-12-01',55.8106,23.5333,'19:00','Aušros aikštė','Šventė „Ledo ir Ugnies pasaka“. Vakaro muziką dovanos Iglė ir Tadas.'],
  ['raudondvaris','Raudondvaris','2026-12-01',54.9411,23.7847,'18:00','Raudondvario dvaras','Kauno rajono eglutės įžiebimo vakare – šokio spektaklis, Liepos koncertas, DJ Andy Roze, lazerių ir fejerverkų šou.'],
  ['taurage','Tauragė','2026-12-04',55.2521,22.2897,'17:30','Pilies aikštė','Vaikų programa, Kalėdų Senelis, gospel choras „Gloria“, Tauragės meno mokyklos mokinės ir Emilija Katauskaitė. Aikštėje veiks Kalėdų miestelis.'],
  ['gargzdai','Gargždai','2026-12-04',55.7128,21.4034,'18:00','Savivaldybės aikštė','Šventė „Marių pasaka“. Programoje – Nombeko Augustė, vaikų kolektyvai, Kalėdų Senelis, mugė ir fejerverkas.'],
  ['birzai','Biržai','2026-12-04',56.2000,24.7500,'17:00','Nepriklausomybės aikštė','Lauks Kalėdų Senelio apsilankymas, grupės „Queen of Roses“ koncertas ir staigmenos.'],
  ['anyksciai','Anykščiai','2026-12-04',55.5256,25.1026,'17:30','A. Baranausko aikštė, prie kultūros centro','Šventė visai šeimai „Kalėdos ant sparnų“ su muzika, kalėdiniais gardumynais ir Kalėdų Seneliu.'],
  ['sakia','Šakiai','2026-12-04',54.9537,23.0488,'17:00','Miesto skveras','Koncertuos Rūta Ščiogolevaitė ir Šakių kultūros centro vaikų grupė „Šmiki šmaki“. Aikštėje veiks kalėdinė mugė.'],
  ['vilkaviskis','Vilkaviškis','2026-12-04',54.6514,23.0323,'18:00','J. Basanavičiaus aikštė','Bus įžiebta miesto Kalėdų eglė ir Žiemos sodas. Mugė veiks nuo 14 val., koncertuos Laura Remeikienė ir „Mažasis chameleonas“.'],
  ['kupiskis','Kupiškis','2026-12-04',55.8403,24.9798,'17:00','Lauryno Gucevičiaus aikštė','Mugė nuo 10 val., Kalėdų Senelio kiemelio atidarymas 14 val., koncertuos Donata Virbilaitė.'],
  ['kaisiadorys','Kaišiadorys','2026-12-04',54.8582,24.4515,'19:00','Teofiliaus Matulionio aikštė','Po įžiebimo aikštėje bus rodomi 3D kalėdiniai filmai 20:15 ir 20:45 val.'],
  ['moletai','Molėtai','2026-12-04',55.2300,25.4167,'17:00','Molėtų rajono savivaldybės aikštė','Šviesos ir veidrodžių karalystės tema. Mugė nuo 12 val.; taip pat lauks Kalėdų Senelis, pasijodinėjimas poniu ir Sasha Song koncertas.'],
  ['zapyskis','Zapyškis','2026-12-04',54.9274,23.6570,'19:00','Prie Senosios Zapyškio bažnyčios','Šventinis vakaras prie Senosios Zapyškio bažnyčios.'],
  ['pasvalys','Pasvalys','2026-12-04',56.0603,24.4032,'17:00','Miesto centras','Programoje – atlikėjai ir vaikų kolektyvai, Kalėdų Senelis, karuselė, bendruomenių eglučių giraitė ir mugė.'],
  ['lentvaris','Lentvaris','2026-12-04',54.6436,25.0517,'19:00','Klevų al. 20','Šventė „Įžiebkime Lentvario Kalėdų ekspresą!“: mugė, spektaklis šeimai, eglutės įžiebimas ir Martyno Kavaliausko koncertas.'],
  ['palanga','Palanga','2026-12-04',55.9175,21.0685,'18:00','Kurhauzas','Šventėje susipins miesto istorija, Baltijos jūros paslaptys ir Kalėdų stebuklas; numatyti muzikiniai pasirodymai ir fejerverkai.'],
  ['kalvarija','Kalvarija','2026-12-04',54.4142,23.2238,'17:00','Miesto aikštė','Bus įžiebta miesto eglė ir eglučių alėja, šiemet papuošta „Miško pasakos“ tema.'],
  ['skuodas','Skuodas','2026-12-04',56.2706,21.5321,'18:00','Centrinė aikštė','Susitikimas su Kalėdų Seneliu, Elsa ir Olafas, atlikėjo DŪMO koncertas ir fejerverkai.'],
  ['salcininkai','Šalčininkai','2026-12-04',54.3097,25.3860,'19:00','Miesto aikštė','Kalėdų eglutės įžiebimo šventė miesto aikštėje.'],
  ['druskininkai','Druskininkai','2026-12-05',54.0152,23.9870,'19:00','Pramogų aikštė, Vilniaus al. 24','Teatralizuotas šiuolaikinio cirko pasirodymas, Senelis Kalėda, Liepos ir Klaipėdos „Mėlynojo“ choro koncertas.'],
  ['rokiskis','Rokiškis','2026-12-05',55.9555,25.5858,'18:00','Nepriklausomybės aikštė','Nuo 17 val. – mugė ir „Valanda iki stebuklo“. Programoje – šviesų šou, Ugnies teatras, fejerverkai ir koncertai.'],
  ['sventoji','Šventoji','2026-12-05',56.0270,21.0840,'17:30','Pėsčiųjų aikštė','Jūros tema, teatro „Teatr Akt“ artistai, Renata ir Deivis Norvilai, muzika, šviesos ir fejerverkai.'],
  ['utena','Utena','2026-12-05',55.4976,25.5992,'17:45','Utenos kultūros centro kiemas','Eglučių alėja įžiebiama gruodžio 4 d. Gruodžio 5 d. programoje – gospel choras, eglutės įžiebimas, chorai ir Donatas Montvydas.'],
  ['alytus','Alytus','2026-12-05',54.3964,24.0414,'16:00','Rotušės aikštė','Natūralios eglės įžiebimas, Justino Jaručio ir Oresto Vyšniausko pasirodymai, fejerverkai ir viso sezono pramogos.'],
  ['ukmerge','Ukmergė','2026-12-05',55.2453,24.7761,'17:00','Aikštė priešais Kultūros centrą','Šventė „Skrydis į Kalėdų stebuklą“, mugė, pramogos, grupės „MONO“ ir Roko Yan pasirodymai.'],
  ['plunge','Plungė','2026-12-05',55.9114,21.8443,'17:00','Senamiesčio aikštė','Muzika, šokiai, 3D projekcijų spektaklis, mugė, Kalėdų Senelis, grupės „Pikaso“ koncertas ir fejerverkai.'],
  ['kedainiai','Kėdainiai','2026-12-05',55.2878,23.9728,'','Miesto centras','Eglutės įžiebimo šventė. Daugiau informacijos – šaltinio straipsnyje.'],
  ['kelme','Kelmė','2026-12-05',55.6301,22.9349,'','Miesto centras','Eglutės įžiebimo šventė. Daugiau informacijos – šaltinio straipsnyje.'],
  ['rietavas','Rietavas','2026-12-05',55.7225,21.9311,'16:30','Laisvės aikštė','„LABAI TEATRO“ koncertas-žaidimas „Šventė“, eglės įžiebimas ir fejerverkai.'],
  ['marijampole','Marijampolė','2026-12-05',54.5591,23.3541,'17:00','J. Basanavičiaus aikštė','Tema „Stebuklinga žiema“. Mugė 12–20 val., pasirodys kolektyvas „Kotita“, Kalėdų Senelis ir Gabrielius Vagelis; numatytas lazerių šou ir fejerverkai.'],
  ['siauliai','Šiauliai','2026-12-05',55.9349,23.3137,'17:00','Prisikėlimo aikštė','Teatralizuota pasaka „Kalėdų sakmė apie miesto gimimą“. 17:50 val. koncertuos Martynas Kavaliauskas.'],
  ['birstonas','Birštonas','2026-12-05',54.6044,24.0311,'17:00','J. Basanavičiaus aikštė','Kurorto eglės įžiebimo šventė.'],
  ['vievis','Vievis','2026-12-06',54.7667,24.8000,'17:00','Miesto aikštė','Mugė nuo 16 val., šokių kolektyvo „ŠOK’as“ pasirodymas, Senelis Kalėda, lazerių šou, fejerverkai, Iglė ir Tadas.'],
  ['telsiai','Telšiai','2026-12-06',55.9814,22.2472,'','Miesto centras','Eglutės įžiebimo šventė. Daugiau informacijos – šaltinio straipsnyje.'],
  ['prienai','Prienai','2026-12-06',54.6364,23.9458,'','Miesto centras','Eglutės įžiebimo šventė. Daugiau informacijos – šaltinio straipsnyje.'],
  ['aukstadvaris','Aukštadvaris','2026-12-11',54.5793,24.5264,'','Miesto centras','Eglutės įžiebimo šventė. Daugiau informacijos – šaltinio straipsnyje.']
].map(([id,name,date,lat,lon,time,place,description])=>({id,name,date,lat,lon,time,place,description}));

const formatDate = date => new Intl.DateTimeFormat('lt-LT',{day:'numeric',month:'long'}).format(new Date(`${date}T12:00:00`));
const grouped = events.reduce((out,event)=>((out[event.date]??=[]).push(event),out),{});
const sortedDates=Object.keys(grouped).sort();
const today=new Date();
const todayKey=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
const dateColors=new Map(sortedDates.map((date,index)=>[date,interpolateColor('#f2c94c','#c74638',sortedDates.length===1?0:index/(sortedDates.length-1))]));
function interpolateColor(start,end,amount){const a=start.match(/[\da-f]{2}/gi).map(value=>parseInt(value,16));const b=end.match(/[\da-f]{2}/gi).map(value=>parseInt(value,16));return `#${a.map((value,index)=>Math.round(value+(b[index]-value)*amount).toString(16).padStart(2,'0')).join('')}`;}
const map = L.map('map',{scrollWheelZoom:false}).setView([55.17,24.0],7);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
const markers = new Map();
const filter = document.querySelector('#date-filter');
const list = document.querySelector('#event-list-items');
const detailView = document.querySelector('#detail-view');
function track(name,parameters={}){if(typeof window.gtag==='function')window.gtag('event',name,parameters);}
sortedDates.forEach(date=>{const option=document.createElement('option');option.value=date;option.textContent=formatDate(date);filter.append(option)});

function openEvent(id){const event=events.find(item=>item.id===id);if(!event)return;location.hash=`event/${id}`;}
function isPast(event){return event.date<todayKey;}
function renderList(){const selected=filter.value;list.replaceChildren();let count=0;sortedDates.forEach(date=>{if(selected!=='all'&&selected!==date)return;const group=document.createElement('section');group.innerHTML=`<h3 class="date-group" style="--event-color:${date<todayKey?'#a3a7a2':dateColors.get(date)}">${formatDate(date)}</h3>`;grouped[date].forEach(event=>{count++;const button=document.createElement('button');button.className=`event-row${isPast(event)?' past':''}`;button.type='button';button.dataset.id=event.id;button.style.setProperty('--event-color',isPast(event)?'#a3a7a2':dateColors.get(date));button.innerHTML=`<span class="row-dot"></span><span class="row-name">${event.name}</span><span class="row-arrow">›</span>`;button.addEventListener('click',()=>openEvent(event.id));group.append(button)});list.append(group)});document.querySelector('#visible-count').textContent=count;document.querySelector('#event-count').textContent=events.length;}
events.forEach(event=>{const past=isPast(event);const marker=L.circleMarker([event.lat,event.lon],{radius:7,color:'#fff',weight:2,fillColor:past?'#a3a7a2':dateColors.get(event.date),fillOpacity:1}).addTo(map);marker.bindPopup(`<div class="popup-title">${event.name}</div><div class="popup-date">${formatDate(event.date)}${event.time?` · ${event.time} val.`:''}${past?' · Įvykęs renginys':''}</div><a class="popup-link" href="#event/${event.id}">Daugiau apie šventę →</a>`);marker.on('click',()=>{document.querySelectorAll('.event-row').forEach(row=>row.classList.toggle('active',row.dataset.id===event.id))});markers.set(event.id,marker)});
function renderFilter(){const selected=filter.value;events.forEach(event=>{const marker=markers.get(event.id);if(selected==='all'||selected===event.date){if(!map.hasLayer(marker))marker.addTo(map)}else if(map.hasLayer(marker))map.removeLayer(marker)});renderList();track('date_filter_change',{selected_date:selected});}
filter.addEventListener('change',renderFilter);
function closeDetail(){if(location.hash.startsWith('#event/'))history.replaceState(null,'',location.pathname+location.search);renderRoute();}
function renderRoute(){const id=decodeURIComponent(location.hash.replace(/^#event\//,''));const event=events.find(item=>item.id===id);if(!event){detailView.hidden=true;detailView.innerHTML='';return}track('open_event_details',{event_name:event.name,event_date:event.date});detailView.hidden=false;detailView.innerHTML=`<div class="detail-backdrop" data-close="true"><article class="detail-inner" role="dialog" aria-modal="true" aria-labelledby="detail-title"><button class="detail-close" type="button" aria-label="Uždaryti">×</button><p class="detail-date" style="--event-color:${isPast(event)?'#a3a7a2':dateColors.get(event.date)}">${formatDate(event.date)} · 2026${isPast(event)?' · Įvykęs renginys':''}</p><h2 id="detail-title">${event.name}<br/><em>Kalėdų eglutės įžiebimas</em></h2><p class="detail-meta">${event.time?`<span>◷ ${event.time} val.</span> · `:''}<span>⌖ ${event.place}</span></p><div class="detail-card"><h3>Apie šventę</h3><p class="detail-description">${event.description}</p></div><p class="credit">Informacija parengta pagal <a class="source-link" href="${SOURCE}" target="_blank" rel="noopener noreferrer">„Kelionės su vaikais“ 2026 m. švenčių kalendorių ↗</a></p><p class="credit">Vieta žemėlapyje yra orientacinė. Prieš kelionę pasitikrinkite informaciją šaltinio puslapyje.</p><button class="back-link detail-back" type="button">← Atgal į žemėlapį</button></article></div>`;detailView.querySelector('.source-link').addEventListener('click',()=>track('source_article_click',{event_name:event.name}));detailView.querySelector('.detail-close').addEventListener('click',closeDetail);detailView.querySelector('.detail-back').addEventListener('click',closeDetail);detailView.querySelector('.detail-backdrop').addEventListener('click',event=>{if(event.target.dataset.close)closeDetail()});detailView.querySelector('.detail-close').focus();}
window.addEventListener('keydown',event=>{if(event.key==='Escape'&&!detailView.hidden)closeDetail()});
window.addEventListener('hashchange',renderRoute);
renderList();renderRoute();
