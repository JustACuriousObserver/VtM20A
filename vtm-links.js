// ════════════════════════════════════════
// LINKS BETWEEN PAGES
// Each page opens at the place named after # in its address:
//   clans.html#brujah            clans.html#brujah/weakness    clans.html#variations
//   disciplines.html#auspex      disciplines.html#necromancy/shroudsight   (a path, power, ritual or box)
//   sects.html#sabbat            sects.html#camarilla/inner-circle         sects.html#sabbat/positions
//   glossary.html#frenzy
// The part after the page's own id is the English name written in lowercase with dashes,
// without a leading "The": "The Ash Path" → ash-path, "Shaft of Belated Quiescence" → shaft-of-belated-quiescence.
// Text in the pages can link with plain <a href="clans.html#gangrel/weakness">…</a>.
// The name lists below let pages turn names in lists (a clan's Disciplines, a sect's member clans,
// stereotype labels) into links. Add a spelling here if a list uses one that isn't linked yet.
// ════════════════════════════════════════

const VTM_DISCIPLINE_NAMES = {
  animalism: ['Animalism', 'Анимализм'],
  auspex: ['Auspex', 'Прорицание'],
  celerity: ['Celerity', 'Стремительность'],
  chimerstry: ['Chimerstry', 'Химерия'],
  dementation: ['Dementation', 'Помешательство'],
  dominate: ['Dominate', 'Доминирование'],
  fortitude: ['Fortitude', 'Стойкость'],
  necromancy: ['Necromancy', 'Некромантия'],
  obfuscate: ['Obfuscate', 'Затемнение'],
  obtenebration: ['Obtenebration', 'Власть над Тенью'],
  potence: ['Potence', 'Могущество'],
  presence: ['Presence', 'Присутствие'],
  protean: ['Protean', 'Превращение'],
  quietus: ['Quietus', 'Смертоносность'],
  serpentis: ['Serpentis', 'Серпентис'],
  thaumaturgy: ['Thaumaturgy', 'Тауматургия'],
  vicissitude: ['Vicissitude', 'Вицисситуд'],
  assamite_sorcery: ['Assamite Sorcery', 'Чародейство Ассамитов'],
  bardo: ['Bardo', 'Бардо'],
  daimoinon: ['Daimoinon', 'Даймонион'],
  flight: ['Flight', 'Полёт'],
  koldunic_sorcery: ['Koldunic Sorcery', 'Колдовское Чародейство'],
  melpominee: ['Melpominee', 'Мелпомена'],
  mytherceria: ['Mytherceria', 'Мифецерия'],
  obeah: ['Obeah', 'Обеа'],
  ogham: ['Ogham', 'Огам'],
  sanguinus: ['Sanguinus', 'Сангвинус'],
  spiritus: ['Spiritus', 'Спиритус'],
  temporis: ['Temporis', 'Темпорис'],
  thanatosis: ['Thanatosis', 'Танатозис'],
  valeren: ['Valeren', 'Валерен'],
  visceratika: ['Visceratika', 'Висцератика'],
};

// Clans and bloodlines: id on clans.html → spellings used across the site.
const VTM_LINEAGE_NAMES = {
  assamite: ['Assamite', 'Assamites', 'Ассамит', 'Ассамиты'],
  brujah: ['Brujah', 'Бруха'],
  'followers-of-set': ['Followers of Set', 'Setites', 'Последователи Сета', 'Сетиты'],
  gangrel: ['Gangrel', 'Гангрел', 'Гангрелы'],
  giovanni: ['Giovanni', 'Джованни'],
  lasombra: ['Lasombra', 'Ласомбра'],
  malkavian: ['Malkavian', 'Malkavians', 'Малкавиан', 'Малкавианы'],
  nosferatu: ['Nosferatu', 'Носферату'],
  ravnos: ['Ravnos', 'Равнос'],
  toreador: ['Toreador', 'Тореадор', 'Тореадоры'],
  tremere: ['Tremere', 'Тремер', 'Тремеры'],
  tzimisce: ['Tzimisce', 'Цимисхи'],
  ventrue: ['Ventrue', 'Вентру'],
  baali: ['Baali', 'Баали'],
  'blood-brothers': ['Blood Brothers', 'Братья Крови'],
  'daughters-of-cacophony': ['Daughters of Cacophony', 'Дочери Какофонии'],
  gargoyles: ['Gargoyles', 'Горгульи'],
  'harbingers-of-skulls': ['Harbingers of Skulls', 'Предвестники Черепов'],
  kiasyd: ['Kiasyd', 'Киасиды'],
  nagaraja: ['Nagaraja', 'Нагараджа'],
  salubri: ['Salubri', 'Салюбри'],
  samedi: ['Samedi', 'Самеди'],
  'true-brujah': ['True Brujah', 'Истинные Бруха'],
  ahrimanes: ['Ahrimanes', 'Ахриманы'],
  anda: ['Anda', 'Анда'],
  cappadocians: ['Cappadocians', 'Каппадокийцы'],
  'children-of-osiris': ['Children of Osiris', 'Дети Осириса'],
  lamiae: ['Lamia', 'Lamiae', 'Ламии'],
  lhiannan: ['Lhiannan', 'Лианнан'],
  noiad: ['Noiad', 'Нойды'],
  'assamite-antitribu': ['Assamite Antitribu', 'Ассамиты-антитрибу'],
  'brujah-antitribu': ['Brujah Antitribu', 'Бруха-антитрибу'],
  'city-gangrel': ['City Gangrel', 'Городские Гангрелы'],
  'country-gangrel': ['Country Gangrel', 'Сельские Гангрелы'],
  'malkavian-antitribu': ['Malkavian Antitribu', 'Малкавианы-антитрибу'],
  'nosferatu-antitribu': ['Nosferatu Antitribu', 'Носферату-антитрибу'],
  panders: ['Panders', 'Пандеры'],
  'ravnos-antitribu': ['Ravnos Antitribu', 'Равнос-антитрибу'],
  'salubri-antitribu': ['Salubri Antitribu', 'Салюбри-антитрибу'],
  'serpents-of-the-light': ['Serpents of the Light', 'Змеи Света'],
  'toreador-antitribu': ['Toreador Antitribu', 'Тореадор-антитрибу'],
  'tremere-antitribu': ['Tremere Antitribu', 'Тремер-антитрибу'],
  'ventrue-antitribu': ['Ventrue Antitribu', 'Вентру-антитрибу'],
  'assamite-sorcerers': ['Assamite Sorcerers', 'Ассамиты-чародеи'],
  'assamite-viziers': ['Assamite Viziers', 'Ассамиты-визири'],
  daitya: ['Daitya', 'Дайтья'],
  tlacique: ['Tlacique', 'Тласике'],
  'warrior-setites': ['Warrior Setites', 'Сетиты-воины'],
  mariners: ['Mariners', 'Мореходы'],
  'angellis-ater': ['Angellis Ater', 'Ангеллис Атер'],
  'lasombra-antitribu': ['Lasombra Antitribu', 'Ласомбра-антитрибу'],
  'dominate-malkavians': ['Dominate Malkavians', 'Малкавианы с Доминированием'],
  brahman: ['Brahman', 'Брахманы'],
  'wu-zao': ['Wu Zao', 'У Цзао'],
  'telyavelic-tremere': ['Telyavelic Tremere', 'Тельявельские Тремеры'],
  kolduns: ['Kolduns', 'Колдуны'],
  'old-clan-tzimisce': ['Old Clan Tzimisce', 'Цимисхи Старого Клана'],
};

// Sects: id on sects.html → spellings. clans.html stores sect_id as camarilla / sabbat / anarch / independent.
const VTM_SECT_NAMES = {
  camarilla: ['Camarilla', 'The Camarilla', 'Камарилья'],
  sabbat: ['Sabbat', 'The Sabbat', 'Шабаш'],
  anarchs: ['Anarchs', 'The Anarchs', 'Anarch', 'Anarch Movement', 'The Anarch Movement', 'Анархи', 'Анарх', 'Движение Анархов'],
  independents: ['Independents', 'The Independents', 'Independent', 'Независимые', 'Независимый'],
};
const VTM_SECT_PAGE_ID = { camarilla: 'camarilla', sabbat: 'sabbat', anarch: 'anarchs', independent: 'independents' };

// Other names that lists link to.
const VTM_OTHER_LINKS = {
  'glossary.html#caitiff': ['Caitiff', 'Каитифф', 'Каитиффы'],
  'clans.html#variations': ['antitribu', 'антитрибу'],
};

// ── Addresses ──
function vtmSlug(s) {
  return String(s).replace(/<[^>]*>/g, '').toLowerCase()
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`"“”«»]/g, '')
    .replace(/,\s*the$/, '').replace(/^the\s+/, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
function vtmDisciplineHref(id) { return 'disciplines.html#' + id; }
function vtmLineageHref(id) { return 'clans.html#' + id; }
function vtmSectHref(id) { return 'sects.html#' + (VTM_SECT_PAGE_ID[id] || id); }

// ── Turning names into links ──
function vtmDict(groups) {
  // groups: [[names object, href function], ...] → sorted [{name, href}], longest name first
  const out = [];
  groups.forEach(([names, href]) => {
    Object.keys(names).forEach(id => names[id].forEach(n => out.push({ name: n, href: href(id) })));
  });
  return out.sort((a, b) => b.name.length - a.name.length);
}
const VTM_DICTS = {};
function vtmGetDict(kind) {
  if (VTM_DICTS[kind]) return VTM_DICTS[kind];
  const groups = {
    disciplines: [[VTM_DISCIPLINE_NAMES, vtmDisciplineHref]],
    lineages: [[VTM_LINEAGE_NAMES, vtmLineageHref], [VTM_OTHER_LINKS, h => h]],
    labels: [[VTM_LINEAGE_NAMES, vtmLineageHref], [VTM_SECT_NAMES, vtmSectHref], [VTM_OTHER_LINKS, h => h]],
  }[kind];
  const list = vtmDict(groups);
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp('(?<![\\p{L}\\p{N}])(' + list.map(x => esc(x.name)).join('|') + ')(?![\\p{L}\\p{N}])', 'gu');
  const byName = {};
  list.forEach(x => { if (!(x.name in byName)) byName[x.name] = x.href; });
  return VTM_DICTS[kind] = { re, byName };
}

// Links every known name in an HTML string (outside tags and existing links).
function vtmLinkNames(html, kind, skipHref) {
  if (!html) return html;
  const { re, byName } = vtmGetDict(kind);
  let inLink = 0;
  return String(html).split(/(<[^>]+>)/).map(part => {
    if (part.startsWith('<')) {
      if (/^<a[\s>]/i.test(part)) inLink++;
      else if (/^<\/a>/i.test(part)) inLink = Math.max(0, inLink - 1);
      return part;
    }
    if (inLink) return part;
    return part.replace(re, m => (byName[m] === skipHref ? m : `<a href="${byName[m]}">${m}</a>`));
  }).join('');
}

// Links a short label only when the whole label is a known name ("Brujah", "The Sabbat").
function vtmLinkLabel(label, skipHref) {
  const { byName } = vtmGetDict('labels');
  const key = String(label).trim();
  const href = byName[key];
  return href && href !== skipHref ? `<a href="${href}">${label}</a>` : label;
}

// ── Reading and writing the address after # ──
let vtmOwnHash = null, vtmHashHandler = null;
function vtmHash() {
  return decodeURIComponent(location.hash.slice(1)).split('/').filter(Boolean);
}
// Shows where the reader is in the address bar without adding a Back step.
function vtmSetHash(parts) {
  const h = '#' + parts.filter(p => p !== '' && p != null).join('/');
  vtmOwnHash = h;
  if (location.hash === h) return;
  try { history.replaceState(null, '', h); } catch (e) { location.replace(h); }
}
function vtmOnHash(fn) {
  vtmHashHandler = fn;
  window.addEventListener('hashchange', () => {
    if (location.hash === vtmOwnHash) return;
    vtmOwnHash = null;
    fn();
  });
}
// A link to the place already in the address bar still scrolls to it.
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href*="#"]');
  if (!a || !vtmHashHandler || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (a.pathname !== location.pathname || a.hash !== location.hash) return;
  e.preventDefault();
  vtmHashHandler();
});

// Scrolls to an element and marks it for a moment.
function vtmReveal(el) {
  if (!el) { window.scrollTo({ top: 0 }); return; }
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.remove('vtm-target');
  void el.offsetWidth;
  el.classList.add('vtm-target');
}

// Scrolls a sidebar so that its active item is in view.
function vtmShowActive(nav) {
  const a = nav && nav.querySelector('.sidebar-item.active');
  if (a) nav.scrollTop = Math.max(0, a.offsetTop - nav.clientHeight / 3);
}
