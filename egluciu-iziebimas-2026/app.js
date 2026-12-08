const dateFormat = new Intl.DateTimeFormat('lt-LT', {
  day: 'numeric', month: 'long', timeZone: 'Europe/Vilnius',
});
const dayFormat = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Europe/Vilnius'});
const clockFormat = new Intl.DateTimeFormat('lt-LT', {
  hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Europe/Vilnius',
});
const formatDate = date => dateFormat.format(new Date(date + 'T12:00:00Z'));
const sortedDates = [...new Set(events.map(event => event.date))].sort();
const dateColors = new Map(sortedDates.map((date, index) => {
  const fraction = index / Math.max(sortedDates.length - 1, 1);
  return [date, 'rgb(' + [242, 201, 76].map((start, i) =>
    Math.round(start + ([199, 70, 56][i] - start) * fraction)).join(',') + ')'];
}));

// All events in this edition fall in Lithuania's winter time (UTC+02:00).
const startTimes = new Map(events.filter(event => event.time).map(event =>
  [event.id, Date.parse(event.date + 'T' + event.time + ':00+02:00')]));
const isPast = (event, now) => startTimes.has(event.id)
  ? now >= startTimes.get(event.id)
  : event.date < dayFormat.format(now);
const color = (event, now) => isPast(event, now) ? '#a3a7a2' : dateColors.get(event.date);
const eventById = new Map(events.map(event => [event.id, event]));
const timedEvents = events.filter(event => startTimes.has(event.id))
  .sort((a, b) => startTimes.get(a.id) - startTimes.get(b.id));
document.querySelector('#calendars-link').search = location.search;
const clock = document.querySelector('#clock');
const nextEvent = document.querySelector('#next-event');
const nextLink = nextEvent.querySelector('a');
const nextCountdown = nextEvent.querySelector('span');
const filter = document.querySelector('#date-filter');
const list = document.querySelector('#event-list-items');
const detail = document.querySelector('#detail-view');
const map = window.L ? L.map('map', {scrollWheelZoom: false}).setView([55.17, 24], 7) : null;
const markers = new Map();
if (map) {
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
} else {
  document.querySelector('#map').textContent = 'Žemėlapio nepavyko įkelti. Renginius rasite kalendoriuje.';
}

function track(name, parameters) {
  if (!window['ga-disable-G-STEFZW1796']) window.gtag?.('event', name, parameters);
}

function countdown(event, now) {
  if (isPast(event, now)) return 'Pradžios laikas praėjo';
  if (!startTimes.has(event.id)) return 'Pradžios laikas nepaskelbtas';
  const seconds = Math.ceil((startTimes.get(event.id) - now) / 1000);
  const hours = Math.floor(seconds / 3600) % 24;
  const minutes = Math.floor(seconds / 60) % 60;
  const days = Math.floor(seconds / 86400);
  return 'Liko ' + (days ? days + ' d. ' : '') +
    hours + ' val. ' + minutes + ' min. ' + (seconds % 60) + ' sek.';
}

function updateClock() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = clockFormat.format(now);
  const next = timedEvents.find(event => !isPast(event, now));
  nextEvent.hidden = !next;
  if (next) {
    const url = '#event/' + next.id;
    if (nextLink.getAttribute('href') !== url) {
      nextLink.href = url;
      nextLink.textContent = next.name + ' · ' + formatDate(next.date) + ', ' + next.time;
    }
    nextCountdown.textContent = countdown(next, now);
  }
  document.querySelectorAll('[data-countdown]').forEach(node => {
    const event = eventById.get(node.dataset.countdown);
    const text = countdown(event, now);
    if (node.textContent !== text) node.textContent = text;
    const row = node.closest('.event-row');
    if (row) {
      row.classList.toggle('past', isPast(event, now));
      row.style.setProperty('--event-color', color(event, now));
      node.hidden = isPast(event, now);
    }
  });
  markers.forEach((marker, id) => {
    const fillColor = color(eventById.get(id), now);
    if (marker.options.fillColor !== fillColor) marker.setStyle({fillColor});
  });
}

function renderCalendar() {
  list.replaceChildren();
  let count = 0;
  const selected = filter.value;
  for (const date of sortedDates) {
    if (selected !== 'all' && selected !== date) continue;
    const group = document.createElement('section');
    group.innerHTML = '<h3 class="date-group">' + formatDate(date) + '</h3>';
    for (const event of events.filter(item => item.date === date)) {
      count++;
      const link = document.createElement('a');
      link.className = 'event-row';
      link.href = '#event/' + event.id;
      link.innerHTML = '<span class="row-dot"></span><span class="row-name">' + event.name +
        '<small class="row-countdown" data-countdown="' + event.id + '"></small></span><span class="row-arrow">›</span>';
      group.append(link);
    }
    list.append(group);
  }
  document.querySelector('#visible-count').textContent = count;
  if (map) for (const event of events) {
    const marker = markers.get(event.id);
    if (selected === 'all' || selected === event.date) marker.addTo(map);
    else marker.remove();
  }
  updateClock();
}

const openLinks = ' target="_blank" rel="noopener noreferrer"';
function renderDetail() {
  const event = eventById.get(location.hash.slice('#event/'.length));
  if (!location.hash.startsWith('#event/') || !event) {
    detail.hidden = true;
    detail.replaceChildren();
    return;
  }
  track('open_event_details', {event_name: event.name, event_date: event.date});
  const photo = eventPhotos[event.id];
  const photoPage = event.id === 'sakia' ? 'sakiai' : event.id;
  const galleryLabel = dovanystePhotoPages.has(photoPage)
    ? '2026 m. eglės nuotraukos Dovanystėje'
    : 'Eglutės puslapis Dovanystėje';
  const galleryLink = dovanysteCalendarPages.has(photoPage)
    ? '<p><a class="source-link" href="https://dovanyste.lt/eglutes-iziebimas/' + photoPage +
      '"' + openLinks + '>' + galleryLabel + ' ↗</a></p>'
    : '';
  const image = photo ? '<figure class="event-photo"><img src="' + photo.url +
    '" alt="' + photo.caption + '" referrerpolicy="no-referrer"><figcaption>' + photo.caption +
    ' · <a href="' + photo.source + '"' + openLinks + '>' + photo.author + '</a> · <a href="' +
    photo.licenseUrl + '"' + openLinks + '>' + photo.license + '</a></figcaption></figure>' : '';
  detail.innerHTML = '<div class="detail-backdrop"><article class="detail-inner" role="dialog" aria-modal="true" aria-labelledby="detail-title">' +
    '<button class="detail-close" type="button" aria-label="Uždaryti">×</button>' +
    '<p class="detail-date">' + formatDate(event.date) + ' · 2026</p>' +
    '<h2 id="detail-title">' + event.name + '<br><em>Kalėdų eglutės įžiebimas</em></h2>' +
    '<p class="detail-meta">' + [event.time && event.time + ' val.', event.place].filter(Boolean).join(' · ') + '</p>' +
    '<p class="detail-countdown" data-countdown="' + event.id + '"></p>' + galleryLink + image +
    (event.description ? '<p class="detail-description">' + event.description + '</p>' : '') +
    (event.officialUrl ? '<p><a class="source-link" href="' + event.officialUrl + '"' +
      openLinks + '>Informacija iš organizatorių ↗</a></p>' : '') +
    '<a class="credit" href="#saltiniai">Kalendoriaus šaltiniai</a></article></div>';
  detail.hidden = false;
  const photoElement = detail.querySelector('img');
  photoElement?.addEventListener('error', () => photoElement.closest('figure').remove());
  detail.querySelector('.detail-close').addEventListener('click', closeDetail);
  detail.querySelector('.detail-close').focus({preventScroll: true});
  detail.querySelector('.detail-backdrop').addEventListener('click', click => {
    if (click.target === click.currentTarget) closeDetail();
  });
  detail.querySelector('a[href="#saltiniai"]').addEventListener('click', () => {
    document.querySelector('#saltiniai').open = true;
  });
  detail.querySelectorAll('.source-link').forEach(link => {
    link.addEventListener('click', () => track('source_article_click', {event_name: event.name}));
  });
  updateClock();
}

function closeDetail() {
  history.replaceState(null, '', location.pathname + location.search);
  renderDetail();
}

for (const date of sortedDates) {
  filter.add(new Option(formatDate(date), date));
}
document.querySelector('#event-count').textContent = events.length;
const shortDate = date => date.slice(5).split('-').reverse().join('.');
document.querySelector('#date-range').textContent =
  shortDate(sortedDates[0]) + '–' + shortDate(sortedDates.at(-1));

if (map) for (const event of events) {
  const marker = L.circleMarker([event.lat, event.lon], {
    radius: 7, color: '#fff', weight: 2, fillColor: color(event, new Date()), fillOpacity: 1,
  });
  marker.bindPopup('<div class="popup-title">' + event.name + '</div><div class="popup-date">' +
    formatDate(event.date) + (event.time ? ' · ' + event.time : '') + '</div>' +
    '<div class="row-countdown" data-countdown="' + event.id + '"></div>' +
    '<a class="popup-link" href="#event/' + event.id + '">Daugiau apie šventę →</a>');
  marker.on('popupopen', updateClock);
  markers.set(event.id, marker);
}
filter.addEventListener('change', () => {
  renderCalendar();
  track('date_filter_change', {selected_date: filter.value});
});
window.addEventListener('hashchange', renderDetail);
window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !detail.hidden) closeDetail();
});
renderCalendar();
renderDetail();
setInterval(updateClock, 1000);
