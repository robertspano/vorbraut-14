/* ==========================================================================
   Vorbraut 14 — data model
   Heimild: Skráningartafla & aðaluppdrættir (ARCHUS arkitektar, apríl 2026)
   Stærðir = birt flatarmál skv. skráningartöflu. Herbergjafjöldi skv.
   aðaluppdráttum; staðfestist í kaupsamningi.
   ========================================================================== */

/* Each apartment.
   id      – íbúðarnúmer
   floor   – hæð (1–4)
   area    – birt flatarmál (m²)
   rooms   – herbergjafjöldi
   type    – flokkur (key í i18n)
   outdoor – key: 'verond' | 'svalir' | 'thaksvalir'
   ceiling – salarhæð (m) þar sem á við
   status  – 'available' | 'reserved' | 'sold'
   plan    – nákvæm grunnmynd íbúðarinnar (skrá í assets/plans/)
   planExact – true = nákvæm teikning (allar staðfestar gegn aðaluppdráttum)
*/
const APARTMENTS = [
  // Stærðir/verð/herbergi staðfest gegn söluskrá Miklaborgar (miklaborg.is, 2026-06-22):
  //   til sölu (9): 0102,0104,0202,0203,0204,0301,0302,0303,0402  — verð skráð.
  //   selt (5): 0101,0103,0201,0304,0401.
  //   area = BIRT STÆRÐ = birt flatarmál (heildarstærð íbúðar MEÐ sérgeymslu), skv. skráningartöflu.
  //   beds = svefnherbergi.  price = ISK (heiltala).
  // ---- 1. hæð (jarðhæð) — sérafnotareitir / verönd ----
  { id: '0101', floor: 1, area: 127.2, rooms: 4, beds: 3, type: 'fam', outdoor: 'verond', status: 'sold', price: 117900000, plan: '0101.png', planExact: true , parking: 1 },
  { id: '0102', floor: 1, area: 70.2,  rooms: 2, beds: 1, type: 'two', outdoor: 'verond', status: 'available', price: 69900000,  plan: '0102.png', planExact: true , parking: 0 },
  { id: '0103', floor: 1, area: 69.5,  rooms: 2, beds: 1, type: 'two', outdoor: 'verond', status: 'sold', price: 69300000, plan: '0103.png', planExact: true , parking: 0 },
  { id: '0104', floor: 1, area: 115.6, rooms: 3, beds: 2, type: 'fam', outdoor: 'verond', status: 'available', price: 99900000, plan: '0104.png', planExact: true , parking: 1 },
  // ---- 2. hæð — svalir ----
  { id: '0201', floor: 2, area: 128.8, rooms: 4, beds: 3, type: 'fam', outdoor: 'svalir', balcony: 8.1, status: 'sold', price: 119900000, plan: '0201.png', planExact: true , parking: 1 },
  { id: '0202', floor: 2, area: 69.5,  rooms: 2, beds: 1, type: 'two', outdoor: 'svalir', balcony: 5.9, status: 'available', price: 71900000,  plan: '0202.png', planExact: true , parking: 0 },
  { id: '0203', floor: 2, area: 69.6,  rooms: 2, beds: 1, type: 'two', outdoor: 'svalir', balcony: 5.9, status: 'available', price: 69500000,  plan: '0203.png', planExact: true , parking: 0 },
  { id: '0204', floor: 2, area: 131.6, rooms: 4, beds: 3, type: 'fam', outdoor: 'svalir', balcony: 8.1, status: 'available', price: 119900000, plan: '0204.png', planExact: true , parking: 1 },
  // ---- 3. hæð — svalir ----
  { id: '0301', floor: 3, area: 130.3, rooms: 4, beds: 3, type: 'fam', outdoor: 'svalir', balcony: 8.1, status: 'available', price: 122900000, plan: '0301.png', planExact: true , parking: 1 },
  { id: '0302', floor: 3, area: 70.1,  rooms: 2, beds: 1, type: 'two', outdoor: 'svalir', balcony: 5.9, status: 'available', price: 69900000,  plan: '0302.png', planExact: true , parking: 0 },
  { id: '0303', floor: 3, area: 68.6,  rooms: 2, beds: 1, type: 'two', outdoor: 'svalir', balcony: 5.9, status: 'available', price: 69900000,  plan: '0303.png', planExact: true , parking: 0 },
  { id: '0304', floor: 3, area: 130.1, rooms: 4, beds: 3, type: 'fam', outdoor: 'svalir', balcony: 8.1, status: 'sold', price: 123900000, plan: '0304.png', planExact: true , parking: 1 },
  // ---- 4. hæð (efsta hæð) — þaksvalir, aukin lofthæð ----
  // Staðfest skv. fasteignasala + skráningartöflu: 0401 = hægri þakíbúð SELD (171,0 m²);
  // 0402 = vinstri þakíbúð TIL SÖLU (167,5 m² / 219,9 m.kr.). Bæði með 2 bílastæði. EKKI víxla aftur.
  { id: '0401', floor: 4, area: 171.0, rooms: 4, beds: 3, type: 'pent', outdoor: 'thaksvalir', ceiling: '3,45–3,70', status: 'sold', price: 209900000, plan: '0401.png', planExact: true, walk3d: true , parking: 2 },
  { id: '0402', floor: 4, area: 167.5, rooms: 4, beds: 3, type: 'pent', outdoor: 'thaksvalir', ceiling: '3,45–3,70', status: 'available', price: 219900000, plan: '0402.png', planExact: true, tex: '0401.png', walk3d: true , parking: 2 },
];

/* Gagnvirkir hover-fletir á lokaramma kvikmyndarinnar (f096, 1280×720).
   Hnit í myndrými 0 0 1280 720 — sömu fletir og myndavélin lendir á. */
const FACADE = {
  viewBox: '0 0 1280 720',
  zones: {
    '0101': [[795,598],[797,566],[993,566],[992,588],[1020,629],[1019,645],[1025,656],[1025,668],[859,666],[853,654],[804,654],[805,627]],
    '0102': [[612,559],[718,559],[719,565],[797,566],[795,598],[805,627],[804,654],[745,654],[746,666],[625,666],[612,666],[612,621]],
    '0103': [[507,560],[612,559],[612,621],[612,666],[479,666],[479,652],[420,652],[418,625],[425,597],[423,564],[506,564]],
    '0104': [[272,564],[423,564],[425,597],[418,625],[420,652],[362,650],[355,664],[203,664],[203,654],[208,643],[206,628],[238,584],[237,564],[265,564]],
    '0201': [[805,486],[1006,486],[1005,506],[1023,528],[1020,566],[802,566]],
    '0202': [[612,482],[720,482],[722,486],[805,486],[802,566],[719,565],[718,559],[612,559]],
    '0203': [[421,485],[504,485],[505,478],[611,478],[612,559],[507,560],[506,564],[423,564]],
    '0204': [[250,484],[421,482],[423,564],[205,564],[202,526],[219,505],[218,485]],
    '0301': [[807,391],[992,392],[1014,392],[1014,398],[1012,429],[1031,448],[1027,486],[805,486]],
    '0302': [[612,391],[807,391],[805,486],[722,486],[720,482],[612,482]],
    '0303': [[439,391],[612,391],[611,478],[505,478],[504,485],[421,485],[420,446],[418,391],[439,391]],
    '0304': [[242,391],[418,391],[421,482],[197,485],[195,446],[212,428],[210,392],[210,392]],
    '0401': [[612,271],[716,271],[711,257],[779,257],[816,257],[817,230],[823,230],[823,257],[1010,258],[1009,282],[993,282],[992,316],[1019,336],[1018,368],[1023,368],[1021,384],[1009,384],[1009,392],[922,391],[612,391]],
    '0402': [[214,256],[379,256],[402,256],[402,228],[409,228],[410,256],[442,256],[514,256],[509,271],[612,271],[612,391],[333,390],[218,388],[205,387],[204,365],[208,363],[207,333],[234,333],[234,322],[232,280],[216,280]],
  }
};

/* Handvirk kvörðun (úr ?edit tólinu) hefur forgang ef hún er til. */
try {
  const saved = JSON.parse(localStorage.getItem('vb-zones') || 'null');
  if (saved && typeof saved === 'object' && Object.keys(saved).length) FACADE.zones = saved;
} catch (e) { /* ignore */ }

/* Hæðarkort fyrir popup-ið — RAUNVERULEGAR útlínur íbúðanna séð ofan frá,
   nákvæmlega eins og þær raðast í aðaluppdráttunum. Hnitin eru reiknuð beint
   úr BIM-líkani hússins (IFC) og íbúðirnar eru LÍMDAR SAMAN að veggjamiðju —
   þær snertast og mynda eina samfellda byggingu (eins og hjá vesturvin). Snúið
   svo langhliðin liggi lárétt (0x04 vinstra, 0x01 hægra; á 4. hæð 0402 vinstra).
   Stigahús/lyfta = 'core' (sýnt sem ljóst skarð). northDeg = norður á skjánum.
   northDeg=-144 mælt af norðurpílu á SAMÞYKKTUM aðaluppdrætti ARCHUS (A02 grunnmynd,
   norður ~54° rangsælis frá uppstefnu blaðs); grunnmyndarstefna mín = stefna uppdráttar. */
const FLOOR_SHAPES = {
  viewBox: '0 0 300 181', northDeg: -144,
  floors: {
    1: {
      footprint: [[19.8,169.0],[280.3,169.1],[280.3,12.0],[189.7,12.0],[189.7,41.8],[193.3,41.8],[193.3,56.5],[152.2,56.5],[86.8,56.2],[86.8,11.7],[19.8,11.7]],
      apts: {
        '0101': [[215.6,169.1],[232.5,169.1],[280.3,169.1],[280.3,167.6],[280.3,135.5],[280.3,12],[278.4,12],[189.7,12],[189.7,41.8],[193.3,41.8],[193.3,56.6],[215.6,56.5]],
        '0102': [[152.2,169],[215.5,169],[215.5,56.5],[152.2,56.5]],
        '0103': [[86.8,169],[152.2,169],[152.2,56.5],[85.8,56.2]],
        '0104': [[86.8,11.7],[19.8,11.7],[19.8,169],[86.8,169]],
      },
    },
    2: {
      footprint: [[11.9,155.3],[48.9,155.2],[48.9,147.0],[86.2,146.9],[86.2,155.3],[114.2,155.3],[114.2,146.9],[184.4,146.3],[184.4,155.3],[214.7,155.3],[214.7,146.9],[251.0,146.8],[251.0,155.3],[288.0,155.3],[288.0,112.8],[278.3,112.8],[278.3,11.9],[189.1,11.9],[189.1,42.3],[192.8,42.3],[192.8,56.0],[110.0,56.0],[110.0,42.9],[114.2,42.9],[114.2,11.9],[21.6,11.9],[21.6,112.8],[11.9,112.8]],
      apts: {
        '0201': [[214.4,146.9],[251,146.8],[251,155.3],[288,155.3],[288,112.8],[278.3,112.8],[278.3,11.9],[189.1,11.9],[189.1,42.3],[192.8,42.3],[192.8,56.3],[214.7,56]],
        '0202': [[150.2,56],[150,146.9],[184.4,146.3],[184.4,155.3],[214.7,155.3],[214.7,56]],
        '0203': [[86.2,146.9],[86.2,155.3],[114.2,155.3],[114.2,146.9],[150.2,146.9],[150.2,56],[86.2,56]],
        '0204': [[21.6,112.8],[11.9,112.8],[11.9,135.4],[11.9,155.3],[48.9,155.2],[48.9,147],[86.1,146.9],[86.1,56],[110,56],[110,42.9],[114.2,42.9],[114.2,11.9],[21.6,11.9]],
      },
    },
    3: {
      footprint: [[11.9,155.3],[49.4,155.2],[49.4,147.0],[85.5,146.9],[85.5,155.3],[114.2,155.3],[114.2,146.9],[185.8,146.9],[185.8,155.3],[214.4,155.3],[214.4,146.9],[250.5,147.0],[250.5,155.3],[288.0,155.3],[288.0,112.8],[278.3,112.8],[278.3,11.9],[189.1,11.9],[189.1,42.3],[192.8,42.3],[192.8,56.0],[110.0,56.0],[110.0,42.9],[114.1,42.9],[114.1,11.9],[21.6,11.9],[21.6,112.8],[11.9,112.8]],
      apts: {
        '0301': [[214.4,92.5],[214.4,146.9],[250.5,147],[250.5,155.3],[288,155.3],[288,112.8],[278.3,112.8],[278.3,11.9],[189.1,11.9],[189.1,42.3],[192.8,42.3],[192.8,56.3],[214.4,56]],
        '0302': [[150,62.4],[150,146.9],[185.8,146.9],[185.8,155.3],[214.4,155.3],[214.4,133.8],[214.4,56],[153,56],[150,56]],
        '0303': [[85.5,146.9],[85.5,155.3],[114.2,155.3],[114.2,146.9],[150.2,146.9],[150.2,62.7],[150,56],[147,56],[86.2,56]],
        '0304': [[21.6,112.8],[11.9,112.8],[11.9,135.4],[11.9,155.3],[49.4,155.2],[49.4,147],[85.5,146.9],[86.1,56],[110,56],[110,42.9],[114.1,42.9],[114.1,11.9],[21.6,11.9]],
      },
    },
    4: {
      footprint: [[14.4,133.1],[21.9,133.1],[21.9,146.9],[182.9,147.0],[184.4,145.5],[185.8,147.0],[278.3,146.9],[278.3,133.1],[285.3,133.1],[285.3,113.1],[278.3,112.8],[278.3,11.9],[188.9,11.9],[188.9,36.4],[168.0,36.4],[168.0,56.0],[127.4,55.8],[127.4,41.6],[113.3,41.6],[113.3,11.9],[21.9,11.9],[21.9,113.1],[14.4,113.1]],
      apts: {
        '0401': [[150.2,146.9],[182.9,147],[184.4,145.5],[185.8,147],[278.3,146.9],[278.3,133.1],[285.3,133.1],[285.3,113.1],[278.3,112.8],[278.3,11.9],[188.9,11.9],[188.9,36.4],[168,36.4],[168,56],[150.4,56]],  // = hægri þakíbúð
        '0402': [[14.4,113.1],[14.4,133.1],[21.9,133.1],[21.9,146.9],[150.4,146.9],[150.4,56],[127.4,55.8],[127.4,41.6],[113.3,41.6],[113.3,11.9],[21.9,11.9],[21.9,113.1]],  // = vinstri þakíbúð
      },
    },
  },
};

/* Handvirk breyting á hæðarkorti (úr ?planedit tólinu) hefur forgang — en aðeins ef hún
   er með núverandi útgáfumerki. Þegar nýjar útlínur eru vistaðar varanlega hér er FS_VERSION
   hækkað, og þá hreinsast gamall (úreltur) draft sjálfkrafa svo vefútgáfan birtist. */
const FS_VERSION = 'v6-2026-06-23';
try {
  const savedFS = JSON.parse(localStorage.getItem('vb-floorshapes') || 'null');
  if (savedFS && savedFS.floors && savedFS._v === FS_VERSION) {
    FLOOR_SHAPES.floors = savedFS.floors;
    if (savedFS.viewBox) FLOOR_SHAPES.viewBox = savedFS.viewBox;
    if (savedFS.northDeg != null) FLOOR_SHAPES.northDeg = savedFS.northDeg;
  } else if (savedFS) {
    localStorage.removeItem('vb-floorshapes');   // úreltur draft — nota vistuðu vefútgáfuna
  }
} catch (e) { /* ignore */ }

/* Sjónarhorn hússins í veljaranum. Bættu við færslu til að fá fleiri myndir.
   id      – lykill (keilurnar vísa í hann með 'side')
   label   – texti á takkanum (i18n lykill 'facade.<id>' hefur forgang ef til)
   img     – mynd í assets/
   zones   – true = gagnvirku íbúðasvæðin virka á þessari mynd (aðeins bakhliðin er kvörðuð) */
/* Smellisvæði á FRAMHLIÐINNI — handkvörðuð af Róberti í ?mask=framan.
   Bakhliðin er í FACADE.zones hér að ofan. */
FACADE.zonesHlid = {};        /* kvarðað í ?mask=hlid */
FACADE.zonesKjallari = {    /* EITT svæði, ekki íbúðir — handkvarðað í ?mask=kjallari */
    'kjallari': [[271,457],[602,349],[611,350],[612,342],[825,372],[825,382],[837,384],[837,420],[787,470],[784,479],[570,630],[277,547]],
};    /* EITT svæði, ekki íbúðir — kvarðað í ?mask=kjallari */

FACADE.zonesFraman = {
    '0101': [[341,498],[547,499],[549,562],[460,561],[459,553],[346,552]],
    '0102': [[547,499],[629,499],[629,546],[553,546],[549,562]],
    '0103': [[629,499],[711,499],[710,554],[708,546],[629,546]],
    '0104': [[804,500],[923,502],[918,558],[801,554]],
    '0201': [[334,442],[544,442],[547,499],[341,498]],
    '0202': [[544,442],[629,443],[629,499],[547,499]],
    '0203': [[629,443],[712,442],[711,499],[629,499]],
    '0204': [[712,442],[929,443],[923,502],[711,499]],
    '0301': [[327,382],[449,382],[448,386],[542,386],[544,442],[334,442]],
    '0302': [[542,386],[628,386],[629,443],[544,442]],
    '0303': [[628,386],[713,386],[712,442],[629,443]],
    '0304': [[810,382],[934,383],[929,443],[712,442],[713,386],[812,387]],
    '0401': [[318,307],[446,307],[454,294],[534,294],[542,294],[546,377],[542,386],[448,386],[449,382],[327,382]],
    '0402': [[712,302],[720,302],[719,296],[806,296],[813,309],[942,308],[936,383],[810,382],[812,387],[713,386],[712,376]],
};

/* BÍLAKJALLARINN — lesið af aðaluppdrættinum (assets/plans/bilakjallari.png,
   1506x1010). Hver íbúð á sína geymslu; sex eiga eitt stæði, 0401 og 0402
   eiga tvö hvor. 0102/0103/0202/0203/0302/0303 eiga ekkert stæði. */
/* Útgáfumerki grunnmynda — hækka þegar teikningum er skipt út. Býr hér svo
   app.js OG ritlarnir sæki sama stimpil; annars sæti ritillinn uppi með
   gamla mynd úr skyndiminni meðan síðan sýnir þá nýju. */
const PLANV = '?r=10';

const KJALLARI = {
  mynd: 'assets/plans/bilakjallari.png',
  w: 1506, h: 840,
  /* Öll tíu stæðin — þríhyrningsmerki er teiknað í hvert þeirra. */
  staediReitir: {
    'B01': [446, 33, 583, 235],
    'B02': [593, 33, 697, 235],
    'B03': [1139, 34, 1276, 239],
    'B04': [1286, 34, 1401, 239],
    'B05': [594, 504, 711, 682],
    'B06': [723, 502, 856, 682],
    'B07': [867, 502, 1000, 682],
    'B08': [1011, 502, 1128, 682],
    'B09': [1139, 501, 1276, 682],
    'B10': [1286, 501, 1401, 681],
  },
  ibudir: {
    '0101': { staedi: ['B10'], geymsla: [1286, 692, 1400, 816] },
    '0102': { staedi: [], geymsla: [478, 754, 582, 816] },
    '0103': { staedi: [], geymsla: [478, 687, 582, 747] },
    '0104': { staedi: ['B09'], geymsla: [1138, 692, 1275, 816] },
    '0201': { staedi: ['B08'], geymsla: [1011, 692, 1128, 816] },
    '0202': { staedi: [], geymsla: [478, 618, 584, 679] },
    '0203': { staedi: [], geymsla: [477, 551, 582, 612] },
    '0204': { staedi: ['B07'], geymsla: [867, 692, 1000, 816] },
    '0301': { staedi: ['B06'], geymsla: [722, 693, 856, 816] },
    '0302': { staedi: [], geymsla: [709, 163, 805, 212] },
    '0303': { staedi: [], geymsla: [928, 141, 1025, 212] },
    '0304': { staedi: ['B05'], geymsla: [594, 692, 711, 816] },
    '0401': { staedi: ['B03', 'B04'], geymsla: [1033, 34, 1129, 212] },
    '0402': { staedi: ['B01', 'B02'], geymsla: [321, 33, 435, 154] },
  },
};

/* Handvirkar lagfæringar úr ?kjedit lifa í localStorage þar til þær eru
   settar hér inn fyrir fullt og allt. Aðeins reitir sem eiga sér samsvörun
   hér að ofan eru teknir gildir — annars sætu gamlar vistanir eftir. */
/* Hrein afrit EINS OG ÞAU STANDA Í SKRÁNNI, tekin áður en vistanir eru lesnar.
   Án þeirra hefði „Núllstilla reit“ í ritlinum aðeins skilað síðustu vistun. */
KJALLARI.grunnur = {
  staediReitir: Object.fromEntries(
    Object.entries(KJALLARI.staediReitir).map(([n, r]) => [n, r.slice()])),
  geymslur: Object.fromEntries(
    Object.entries(KJALLARI.ibudir)
      .filter(([, v]) => v.geymsla)
      .map(([id, v]) => [id, v.geymsla.slice()])),
};

try {
  const g = JSON.parse(localStorage.getItem('vb-kjallari') || 'null');
  const gildur = (r) => Array.isArray(r) && r.length === 4 && r.every((n) => typeof n === 'number');
  if (g && typeof g === 'object') {
    Object.entries(g.staediReitir || {}).forEach(([n, r]) => {
      if (KJALLARI.staediReitir[n] && gildur(r)) KJALLARI.staediReitir[n] = r;
    });
    Object.entries(g.geymslur || {}).forEach(([id, r]) => {
      if (KJALLARI.ibudir[id] && gildur(r)) KJALLARI.ibudir[id].geymsla = r;
    });
  }
} catch (e) {}

const VIEWS = [
  { id: 'aftan',    label: 'Bakhlið',      img: 'assets/renders/foto-bak-2.webp',      zones: true },
  { id: 'framan',   label: 'Framhlið',     img: 'assets/renders/foto-fram-2.webp', zones: 'framan' },
  { id: 'hlid',     label: 'Hliðin',       img: 'assets/renders/foto-ska.webp', zones: 'hlid' },
  { id: 'kjallari', label: 'Bílakjallari', img: 'assets/renders/foto-rampur.webp',
    zones: 'kjallari', zoneList: ['kjallari'], zoneHref: 'adgengi.html' },
];

/* Útsýnis-keilur á hæðarkortinu (sjónarhornin sem skipta um mynd af húsinu).
   x/y eru í hnitakerfi hæðarkortsins, deg = snúningur (0 = vísar upp), s = stærð.
   Hægt er að draga þær til með ?conedit og vista varanlega hér. */
/* Ein keila á hvert sjónarhorn, staðsett rétt utan við grunnmyndina (viewBox 300×181).
   Hnit verða að haldast nálægt kassanum — keila langt fyrir utan hann teiknast yfir
   fyrirsögnina fyrir ofan (sjá .select__diagram sem klippir af til öryggis). */
const VIEW_CONES = [
  { side: 'framan',   x: 152.4, y:  -31.9, deg: 181, s: 0.80 },
  { side: 'aftan',    x: 152.1, y:  228.5, deg:   0, s: 0.80 },
  { side: 'kjallari', x: -45.6, y:  135.3, deg:  56, s: 0.80 },
  { side: 'hlid',     x: 347.8, y:  219.1, deg: 309, s: 0.80 },
];
try {
  const savedVC = JSON.parse(localStorage.getItem('vb-cones') || 'null');
  if (Array.isArray(savedVC) && savedVC.length) {
    VIEW_CONES.length = 0;                       // vistuð uppsetning kemur í staðinn (má vera fleiri/færri)
    savedVC.forEach((c) => VIEW_CONES.push({
      side: String(c.side || 'aftan'),
      x: +c.x || 0, y: +c.y || 0,
      deg: ((+c.deg || 0) % 360 + 360) % 360,
      s: Math.min(2, Math.max(0.3, +c.s || 0.8)),
    }));
  }
} catch (e) { /* ignore */ }

/* Handvirkar útlínur á framhlið (úr ?mask tólinu) yfirskrifa FACADE.zones. */
try {
  const savedFZ = JSON.parse(localStorage.getItem('vb-facadezones') || 'null');
  if (savedFZ && typeof savedFZ === 'object') Object.assign(FACADE.zones, savedFZ);
} catch (e) { /* ignore */ }

/* Handvirk stilling á grunnmynd í popup (úr ?planimg tólinu): { '<id>': {x,y,w,h} }
   x/y = staðsetning efra-vinstra horns, w/h = stærð ramma — allt í % af reit.
   localStorage ('vb-planimg') yfirskrifar þetta á meðan verið er að fínstilla. */
const PLAN_ADJ = {
  // Allar nýjar grunnmyndir (1.–4. hæð, með titilreit) eru þétt-skornar að íbúðinni → sjálfgefið "contain" rammar þær rétt (engin handstilling).
};
try {
  const savedPA = JSON.parse(localStorage.getItem('vb-planimg') || 'null');
  if (savedPA && typeof savedPA === 'object') Object.assign(PLAN_ADJ, savedPA);
} catch (e) { /* ignore */ }

/* Útbreidd til allra mála */
/* Skilalýsing-PDF (kemur frá Robert) — settu slóð hér til að sýna „Skilalýsing" tengilinn í popup. */
const SKILALYSING = null;
/* Handstillt svæði úr ?mask lifa í localStorage þar til þau eru vistuð hér. */
['framan', 'hlid', 'kjallari'].forEach(function (v) {
  try {
    var g = localStorage.getItem('vb-facadezones-' + v);
    if (!g) return;
    var p = JSON.parse(g);
    if (!p || typeof p !== 'object') return;
    // Sjónarhorn með eigin svæði (t.d. bílakjallarinn) má EKKI erfa gamlar
    // íbúðavistanir úr vafranum — henda öllu sem á ekki heima þar.
    var skil = (VIEWS || []).find(function (x) { return x.id === v; });
    if (skil && skil.zoneList) {
      Object.keys(p).forEach(function (k) {
        if (skil.zoneList.indexOf(k) < 0) delete p[k];
      });
    }
    if (Object.keys(p).length) {
      FACADE['zones' + v.charAt(0).toUpperCase() + v.slice(1)] = p;
    } else {
      localStorage.removeItem('vb-facadezones-' + v);
    }
  } catch (e) {}
});

window.VB = {
  KJALLARI, PLANV, APARTMENTS, FACADE, FLOOR_SHAPES, FS_VERSION, PLAN_ADJ, SKILALYSING, VIEW_CONES, VIEWS };
