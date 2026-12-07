import type { Lang } from './i18n';

/**
 * Il Cenone di Capodanno: la landing per prenotare la serata.
 *
 * Quando TheFork crea l'esperienza del 31 dicembre, il suo link va in
 * `bookingUrl` della sede: il pulsante «Prenota» apre quel widget. Finché è
 * `null` la pagina fa prenotare al telefono della sede, senza link rotti.
 */
export const CAPODANNO = {
  /** La sera della cena e la mezzanotte, ora di Firenze: servono al conto alla rovescia. */
  date: '2026-12-31',
  midnight: '2027-01-01T00:00:00+01:00',
  price: 100,
  venues: [
    { id: 'trattoria-1978', bookingUrl: null as string | null },
    { id: 'la-cantina', bookingUrl: null as string | null },
  ],
};

export interface Course { name: string; text: string; sides?: [string, string][]; seal: string | null }

export interface CapodannoText {
  title: string;
  desc: string;
  label: string;
  kicker: string;
  h1: [string, string];
  lead: string;
  price: string;
  perPerson: string;
  included: string;
  ctaBook: string;
  ctaMenu: string;
  countdown: { before: string; days: string; hours: string; minutes: string; after: string };
  proofs: string[];
  menuKicker: string;
  menuTitle: string;
  menuNote: string;
  courses: Course[];
  whereKicker: string;
  whereTitle: string;
  whereSub: string;
  howKicker: string;
  howTitle: string;
  steps: [string, string][];
  bookTitle: string;
  bookPick: string;
  bookSoon: string;
  bookCall: (name: string) => string;
  bookOpen: string;
  bookWidget: (name: string) => string;
  reviewsKicker: string;
  reviewsTitle: string;
  reviewsSub: string;
  reviewsCount: string;
  faqKicker: string;
  faqTitle: string;
  faq: [string, string][];
  finalTitle: string;
  finalSub: string;
  sticky: string;
  over: string;
  eventName: string;
}

// niente illustrazione del dolce: quella del sito è un tiramisù, qui c'è il panettone
const SEALS = ['illustrazioni/antipasti', 'illustrazioni/pasta', 'illustrazioni/carne', null, null];

export const CAPODANNO_TEXT: Record<Lang, CapodannoText> = {
  it: {
    title: 'Cenone di Capodanno senza glutine a Firenze · Trattoria Boboli',
    desc: 'Il 31 dicembre da Trattoria Boboli, in Via Romana: antipasto toscano, pappardelle al cinghiale, bistecca fiorentina e panettone. 100% senza glutine, 100 € a persona.',
    label: 'Capodanno',
    kicker: '31 dicembre 2026 · Firenze, Oltrarno',
    h1: ["L'ultima cena dell'anno,", '100% senza glutine.'],
    lead: "Il Cenone di Capodanno di Trattoria Boboli: cucina toscana dall'antipasto al panettone, la bistecca fiorentina al centro della tavola e nessun piatto da evitare. Per chi è celiaco e per chi siede con lui.",
    price: '100 €',
    perPerson: 'a persona',
    included: 'acqua e caffè inclusi',
    ctaBook: 'Prenota il tuo tavolo',
    ctaMenu: 'Guarda il menu',
    countdown: { before: 'Alla mezzanotte mancano', days: 'giorni', hours: 'ore', minutes: 'minuti', after: 'Buon anno!' },
    proofs: ['Tutto il menu senza glutine', 'Pasta fresca del nostro laboratorio', 'Due sale in Via Romana', 'Dal 1978 a Firenze'],
    menuKicker: 'Il menu del Cenone',
    menuTitle: 'Cinque momenti, una sola tavola.',
    menuNote: 'Tutto il menu è 100% senza glutine.',
    courses: [
      { name: 'Antipasto toscano', text: "Fiocco di spalla stagionato, Mortadella di Siena, pecorino primo sale, bruschetta, crostino all'estratto di peposo e crostino ai fegatini.", seal: SEALS[0] },
      { name: 'Pappardelle al cinghiale', text: 'Pappardelle fresche di nostra produzione con un ricco e aromatico ragù di cinghiale.', seal: SEALS[1] },
      { name: 'Bistecca fiorentina, 500 g', text: 'Selezione dello chef: fiorentina a taglio fisso da 500 g.', seal: SEALS[2] },
      { name: 'Contorni', text: '', sides: [['Patate al forno', 'Patate al forno dorate, insaporite con un fragrante mix di spezie.'], ['Caponata', 'Melanzane, peperoni, carote, zucchine, pomodorini, cipolla e aglio, con olive e un filo di origano.']], seal: SEALS[3] },
      { name: 'Dolce', text: 'Panettone senza glutine al cioccolato, con crema.', seal: SEALS[4] },
    ],
    whereKicker: 'Dove',
    whereTitle: 'Due sale in Via Romana, a due passi da Palazzo Pitti.',
    whereSub: 'Stesso menu, stesso prezzo. Scegli la sala che preferisci.',
    howKicker: 'Come prenotare',
    howTitle: 'Tre passi, e il tavolo è tuo.',
    steps: [
      ['Scegli la sala', 'Trattoria Boboli 1978 o La Cantina: il menu è lo stesso.'],
      ['Indica quante persone', 'Scegli il numero di ospiti e conferma la prenotazione.'],
      ['Segnala le esigenze', 'Allergie o richieste particolari? Scrivile nelle note o diccelo al telefono.'],
    ],
    bookTitle: 'Prenota il Cenone',
    bookPick: 'Scegli la sala',
    bookSoon: 'La prenotazione online del Cenone sarà attiva a breve. Intanto prenota al telefono: rispondiamo noi.',
    bookCall: (name) => `Chiama ${name}`,
    bookOpen: 'Apri la prenotazione',
    bookWidget: (name) => `Prenota il Cenone da ${name}`,
    reviewsKicker: 'Chi è già stato da noi',
    reviewsTitle: 'Le sale del Cenone, giudicate da chi ci ha mangiato.',
    reviewsSub: 'Voti e numero di recensioni delle due sale, dalle schede pubbliche.',
    reviewsCount: 'recensioni',
    faqKicker: 'Domande frequenti',
    faqTitle: 'Prima di prenotare.',
    faq: [
      ['Cosa comprende il prezzo?', "Il Cenone costa 100 € a persona e comprende antipasto toscano, pappardelle al cinghiale, bistecca fiorentina da 500 g, patate al forno e caponata, panettone al cioccolato con crema. Acqua e caffè sono inclusi."],
      ['È davvero tutto senza glutine?', 'Sì. Da Trattoria Boboli tutta la cucina è senza glutine, non solo un menu a parte: al Cenone mangiano tutti la stessa cosa, celiaci e non.'],
      ['Dove si svolge?', 'In due sale in Via Romana, in Oltrarno: Trattoria Boboli 1978 al 45/R e La Cantina al 60/R. Il menu e il prezzo sono gli stessi.'],
      ['Come si prenota?', 'Da questa pagina: scegli la sala e prenota. Se preferisci, chiama direttamente la sala.'],
      ['Posso segnalare allergie o altre intolleranze?', 'Sì: scrivile nelle note della prenotazione o diccelo al telefono, così la cucina lo sa prima della serata.'],
      ['Venite in un gruppo numeroso?', 'Chiama la sala che preferisci: ti diciamo come sistemarvi al meglio.'],
    ],
    finalTitle: "L'ultimo tavolo dell'anno ti aspetta.",
    finalSub: 'Cenone di Capodanno · 31 dicembre · 100 € a persona',
    sticky: 'Prenota il Cenone',
    over: "Il Capodanno è passato: grazie a chi l'ha festeggiato con noi.",
    eventName: 'Cenone di Capodanno 100% senza glutine',
  },
  en: {
    title: "Gluten-free New Year's Eve dinner in Florence · Trattoria Boboli",
    desc: "31 December at Trattoria Boboli, on Via Romana: Tuscan antipasto, wild boar pappardelle, Florentine steak and panettone. 100% gluten free, €100 per person.",
    label: "New Year's Eve",
    kicker: '31 December 2026 · Florence, Oltrarno',
    h1: ['The last dinner of the year,', '100% gluten free.'],
    lead: "Trattoria Boboli's New Year's Eve dinner: Tuscan cooking from antipasto to panettone, the Florentine steak at the centre of the table and nothing to avoid. For coeliacs and everyone sitting with them.",
    price: '€100',
    perPerson: 'per person',
    included: 'water and coffee included',
    ctaBook: 'Book your table',
    ctaMenu: 'See the menu',
    countdown: { before: 'Midnight in', days: 'days', hours: 'hours', minutes: 'minutes', after: 'Happy New Year!' },
    proofs: ['The whole menu gluten free', 'Fresh pasta from our workshop', 'Two dining rooms on Via Romana', 'In Florence since 1978'],
    menuKicker: "The New Year's Eve menu",
    menuTitle: 'Five moments, one table.',
    menuNote: 'The whole menu is 100% gluten free.',
    courses: [
      { name: 'Tuscan antipasto', text: 'Aged shoulder ham, Mortadella di Siena, fresh Pecorino, bruschetta, crostino with peposo reduction and chicken liver crostino.', seal: SEALS[0] },
      { name: 'Wild boar pappardelle', text: 'Our own fresh pappardelle with a rich, aromatic wild boar ragù.', seal: SEALS[1] },
      { name: 'Florentine steak, 500 g', text: "Chef's selection: a fixed 500 g cut of bistecca alla fiorentina.", seal: SEALS[2] },
      { name: 'Sides', text: '', sides: [['Roast potatoes', 'Golden roast potatoes, seasoned with a fragrant spice mix.'], ['Caponata', 'Aubergines, peppers, carrots, courgettes, cherry tomatoes, onion and garlic, with olives and a touch of oregano.']], seal: SEALS[3] },
      { name: 'Dessert', text: 'Gluten-free chocolate panettone with custard cream.', seal: SEALS[4] },
    ],
    whereKicker: 'Where',
    whereTitle: 'Two dining rooms on Via Romana, a short walk from the Pitti Palace.',
    whereSub: 'Same menu, same price. Choose the room you prefer.',
    howKicker: 'How to book',
    howTitle: 'Three steps, and the table is yours.',
    steps: [
      ['Choose the room', 'Trattoria Boboli 1978 or La Cantina: the menu is the same.'],
      ['Say how many you are', 'Pick the number of guests and confirm your booking.'],
      ['Tell us your needs', 'Allergies or special requests? Add them to the notes or tell us on the phone.'],
    ],
    bookTitle: "Book New Year's Eve",
    bookPick: 'Choose the room',
    bookSoon: "Online booking for New Year's Eve opens soon. In the meantime, book by phone: we answer ourselves.",
    bookCall: (name) => `Call ${name}`,
    bookOpen: 'Open the booking',
    bookWidget: (name) => `Book New Year's Eve at ${name}`,
    reviewsKicker: 'From our guests',
    reviewsTitle: 'The two rooms, rated by the people who ate there.',
    reviewsSub: 'Ratings and number of reviews for the two rooms, from their public listings.',
    reviewsCount: 'reviews',
    faqKicker: 'FAQ',
    faqTitle: 'Before you book.',
    faq: [
      ["What's included in the price?", "The dinner is €100 per person and includes Tuscan antipasto, wild boar pappardelle, a 500 g Florentine steak, roast potatoes and caponata, and chocolate panettone with custard cream. Water and coffee are included."],
      ['Is everything really gluten free?', "Yes. At Trattoria Boboli the whole kitchen is gluten free, not just a separate menu: on New Year's Eve everyone eats the same, coeliac or not."],
      ['Where is it?', 'In two dining rooms on Via Romana, in the Oltrarno: Trattoria Boboli 1978 at 45/R and La Cantina at 60/R. Menu and price are the same.'],
      ['How do I book?', 'From this page: choose the room and book. If you prefer, call the room directly.'],
      ['Can I mention allergies or other intolerances?', 'Yes: add them to the booking notes or tell us on the phone, so the kitchen knows before the evening.'],
      ['Coming as a large group?', 'Call the room you prefer: we will tell you how best to seat you.'],
    ],
    finalTitle: 'The last table of the year is waiting for you.',
    finalSub: "New Year's Eve dinner · 31 December · €100 per person",
    sticky: "Book New Year's Eve",
    over: "New Year's Eve is over: thank you to everyone who celebrated with us.",
    eventName: "100% gluten-free New Year's Eve dinner",
  },
  es: {
    title: 'Cena de Nochevieja sin gluten en Florencia · Trattoria Boboli',
    desc: 'El 31 de diciembre en Trattoria Boboli, en Via Romana: entrante toscano, pappardelle con jabalí, bistec florentino y panettone. 100% sin gluten, 100 € por persona.',
    label: 'Nochevieja',
    kicker: '31 de diciembre de 2026 · Florencia, Oltrarno',
    h1: ['La última cena del año,', '100% sin gluten.'],
    lead: 'La cena de Nochevieja de Trattoria Boboli: cocina toscana del entrante al panettone, el bistec florentino en el centro de la mesa y ningún plato que evitar. Para celíacos y para quien se sienta con ellos.',
    price: '100 €',
    perPerson: 'por persona',
    included: 'agua y café incluidos',
    ctaBook: 'Reserva tu mesa',
    ctaMenu: 'Ver el menú',
    countdown: { before: 'Para la medianoche faltan', days: 'días', hours: 'horas', minutes: 'minutos', after: '¡Feliz año!' },
    proofs: ['Todo el menú sin gluten', 'Pasta fresca de nuestro obrador', 'Dos salas en Via Romana', 'En Florencia desde 1978'],
    menuKicker: 'El menú de Nochevieja',
    menuTitle: 'Cinco momentos, una sola mesa.',
    menuNote: 'Todo el menú es 100% sin gluten.',
    courses: [
      { name: 'Entrante toscano', text: 'Paleta curada, Mortadella de Siena, pecorino fresco, bruschetta, crostino con reducción de peposo y crostino de higaditos.', seal: SEALS[0] },
      { name: 'Pappardelle con jabalí', text: 'Pappardelle frescas de nuestra producción con un ragú de jabalí rico y aromático.', seal: SEALS[1] },
      { name: 'Bistec florentino, 500 g', text: 'Selección del chef: bistecca alla fiorentina de corte fijo de 500 g.', seal: SEALS[2] },
      { name: 'Guarniciones', text: '', sides: [['Patatas al horno', 'Patatas al horno doradas, con una fragante mezcla de especias.'], ['Caponata', 'Berenjenas, pimientos, zanahorias, calabacines, tomates cherry, cebolla y ajo, con aceitunas y un toque de orégano.']], seal: SEALS[3] },
      { name: 'Postre', text: 'Panettone sin gluten de chocolate, con crema.', seal: SEALS[4] },
    ],
    whereKicker: 'Dónde',
    whereTitle: 'Dos salas en Via Romana, a dos pasos del Palacio Pitti.',
    whereSub: 'Mismo menú, mismo precio. Elige la sala que prefieras.',
    howKicker: 'Cómo reservar',
    howTitle: 'Tres pasos y la mesa es tuya.',
    steps: [
      ['Elige la sala', 'Trattoria Boboli 1978 o La Cantina: el menú es el mismo.'],
      ['Indica cuántos sois', 'Elige el número de comensales y confirma la reserva.'],
      ['Cuéntanos lo que necesitas', '¿Alergias o peticiones especiales? Escríbelas en las notas o dínoslas por teléfono.'],
    ],
    bookTitle: 'Reserva la Nochevieja',
    bookPick: 'Elige la sala',
    bookSoon: 'La reserva online de Nochevieja estará activa en breve. Mientras tanto, reserva por teléfono: te atendemos nosotros.',
    bookCall: (name) => `Llamar a ${name}`,
    bookOpen: 'Abrir la reserva',
    bookWidget: (name) => `Reserva la Nochevieja en ${name}`,
    reviewsKicker: 'Quien ya ha venido',
    reviewsTitle: 'Las dos salas, valoradas por quien ha comido en ellas.',
    reviewsSub: 'Puntuación y número de reseñas de las dos salas, de sus fichas públicas.',
    reviewsCount: 'reseñas',
    faqKicker: 'Preguntas frecuentes',
    faqTitle: 'Antes de reservar.',
    faq: [
      ['¿Qué incluye el precio?', 'La cena cuesta 100 € por persona e incluye entrante toscano, pappardelle con jabalí, bistec florentino de 500 g, patatas al horno y caponata, y panettone de chocolate con crema. Agua y café incluidos.'],
      ['¿De verdad es todo sin gluten?', 'Sí. En Trattoria Boboli toda la cocina es sin gluten, no solo un menú aparte: en Nochevieja todos comen lo mismo, celíacos o no.'],
      ['¿Dónde es?', 'En dos salas de Via Romana, en el Oltrarno: Trattoria Boboli 1978 en el 45/R y La Cantina en el 60/R. Menú y precio son los mismos.'],
      ['¿Cómo se reserva?', 'Desde esta página: elige la sala y reserva. Si lo prefieres, llama directamente a la sala.'],
      ['¿Puedo indicar alergias u otras intolerancias?', 'Sí: escríbelas en las notas de la reserva o dínoslas por teléfono, así la cocina lo sabe antes de la noche.'],
      ['¿Venís en un grupo numeroso?', 'Llama a la sala que prefieras: te diremos cómo sentaros mejor.'],
    ],
    finalTitle: 'La última mesa del año te espera.',
    finalSub: 'Cena de Nochevieja · 31 de diciembre · 100 € por persona',
    sticky: 'Reserva la Nochevieja',
    over: 'La Nochevieja ya ha pasado: gracias a quien la celebró con nosotros.',
    eventName: 'Cena de Nochevieja 100% sin gluten',
  },
  de: {
    title: 'Glutenfreies Silvesterdinner in Florenz · Trattoria Boboli',
    desc: 'Am 31. Dezember in der Trattoria Boboli, Via Romana: toskanische Vorspeise, Pappardelle mit Wildschwein, Bistecca fiorentina und Panettone. 100 % glutenfrei, 100 € pro Person.',
    label: 'Silvester',
    kicker: '31. Dezember 2026 · Florenz, Oltrarno',
    h1: ['Das letzte Abendessen des Jahres,', '100 % glutenfrei.'],
    lead: 'Das Silvesterdinner der Trattoria Boboli: toskanische Küche von der Vorspeise bis zum Panettone, die Bistecca fiorentina in der Tischmitte und nichts, worauf man verzichten muss. Für Menschen mit Zöliakie und alle, die mit ihnen am Tisch sitzen.',
    price: '100 €',
    perPerson: 'pro Person',
    included: 'Wasser und Kaffee inklusive',
    ctaBook: 'Tisch reservieren',
    ctaMenu: 'Zum Menü',
    countdown: { before: 'Bis Mitternacht', days: 'Tage', hours: 'Stunden', minutes: 'Minuten', after: 'Frohes neues Jahr!' },
    proofs: ['Das ganze Menü glutenfrei', 'Frische Pasta aus unserer Manufaktur', 'Zwei Gasträume in der Via Romana', 'Seit 1978 in Florenz'],
    menuKicker: 'Das Silvestermenü',
    menuTitle: 'Fünf Momente, ein Tisch.',
    menuNote: 'Das ganze Menü ist 100 % glutenfrei.',
    courses: [
      { name: 'Toskanische Vorspeise', text: 'Gereifter Schulterschinken, Mortadella di Siena, junger Pecorino, Bruschetta, Crostino mit Peposo-Reduktion und Crostino mit Geflügelleber.', seal: SEALS[0] },
      { name: 'Pappardelle mit Wildschwein', text: 'Frische Pappardelle aus eigener Herstellung mit einem kräftigen, aromatischen Wildschweinragout.', seal: SEALS[1] },
      { name: 'Bistecca fiorentina, 500 g', text: 'Auswahl des Küchenchefs: Bistecca alla fiorentina, fester Zuschnitt von 500 g.', seal: SEALS[2] },
      { name: 'Beilagen', text: '', sides: [['Ofenkartoffeln', 'Goldbraune Ofenkartoffeln mit einer duftenden Gewürzmischung.'], ['Caponata', 'Auberginen, Paprika, Karotten, Zucchini, Kirschtomaten, Zwiebel und Knoblauch, mit Oliven und etwas Oregano.']], seal: SEALS[3] },
      { name: 'Dessert', text: 'Glutenfreier Schokoladen-Panettone mit Creme.', seal: SEALS[4] },
    ],
    whereKicker: 'Wo',
    whereTitle: 'Zwei Gasträume in der Via Romana, ein paar Schritte vom Palazzo Pitti.',
    whereSub: 'Gleiches Menü, gleicher Preis. Wähle den Raum, der dir gefällt.',
    howKicker: 'So reservierst du',
    howTitle: 'Drei Schritte, und der Tisch gehört dir.',
    steps: [
      ['Raum wählen', 'Trattoria Boboli 1978 oder La Cantina: das Menü ist dasselbe.'],
      ['Personenzahl angeben', 'Wähle die Anzahl der Gäste und bestätige die Reservierung.'],
      ['Wünsche mitteilen', 'Allergien oder besondere Wünsche? Schreib sie in die Notizen oder sag sie uns am Telefon.'],
    ],
    bookTitle: 'Silvester reservieren',
    bookPick: 'Raum wählen',
    bookSoon: 'Die Online-Reservierung für Silvester ist bald aktiv. Bis dahin reservierst du telefonisch: wir sind selbst am Apparat.',
    bookCall: (name) => `${name} anrufen`,
    bookOpen: 'Reservierung öffnen',
    bookWidget: (name) => `Silvester in ${name} reservieren`,
    reviewsKicker: 'Von unseren Gästen',
    reviewsTitle: 'Die beiden Räume, bewertet von denen, die dort gegessen haben.',
    reviewsSub: 'Bewertungen und Anzahl der Rezensionen der beiden Räume, aus ihren öffentlichen Profilen.',
    reviewsCount: 'Bewertungen',
    faqKicker: 'Häufige Fragen',
    faqTitle: 'Vor dem Reservieren.',
    faq: [
      ['Was ist im Preis enthalten?', 'Das Dinner kostet 100 € pro Person und umfasst toskanische Vorspeise, Pappardelle mit Wildschwein, Bistecca fiorentina mit 500 g, Ofenkartoffeln und Caponata sowie Schokoladen-Panettone mit Creme. Wasser und Kaffee sind inklusive.'],
      ['Ist wirklich alles glutenfrei?', 'Ja. In der Trattoria Boboli ist die ganze Küche glutenfrei, nicht nur ein separates Menü: an Silvester essen alle dasselbe, mit oder ohne Zöliakie.'],
      ['Wo findet es statt?', 'In zwei Gasträumen in der Via Romana im Oltrarno: Trattoria Boboli 1978 in Nr. 45/R und La Cantina in Nr. 60/R. Menü und Preis sind gleich.'],
      ['Wie reserviere ich?', 'Auf dieser Seite: Raum wählen und reservieren. Wenn du lieber telefonierst, ruf direkt an.'],
      ['Kann ich Allergien oder andere Unverträglichkeiten angeben?', 'Ja: schreib sie in die Notizen der Reservierung oder sag sie uns am Telefon, damit die Küche vorher Bescheid weiß.'],
      ['Ihr kommt als größere Gruppe?', 'Ruf den Raum deiner Wahl an: wir sagen dir, wie wir euch am besten platzieren.'],
    ],
    finalTitle: 'Der letzte Tisch des Jahres wartet auf dich.',
    finalSub: 'Silvesterdinner · 31. Dezember · 100 € pro Person',
    sticky: 'Silvester reservieren',
    over: 'Silvester ist vorbei: danke an alle, die mit uns gefeiert haben.',
    eventName: 'Silvesterdinner, 100 % glutenfrei',
  },
  fr: {
    title: 'Dîner du Nouvel An sans gluten à Florence · Trattoria Boboli',
    desc: 'Le 31 décembre chez Trattoria Boboli, via Romana : antipasto toscan, pappardelle au sanglier, bistecca fiorentina et panettone. 100 % sans gluten, 100 € par personne.',
    label: 'Réveillon',
    kicker: '31 décembre 2026 · Florence, Oltrarno',
    h1: ["Le dernier dîner de l'année,", '100 % sans gluten.'],
    lead: "Le réveillon du Nouvel An de Trattoria Boboli : cuisine toscane de l'antipasto au panettone, la bistecca fiorentina au centre de la table et rien à éviter. Pour les cœliaques et pour ceux qui partagent leur table.",
    price: '100 €',
    perPerson: 'par personne',
    included: 'eau et café inclus',
    ctaBook: 'Réservez votre table',
    ctaMenu: 'Voir le menu',
    countdown: { before: 'Minuit dans', days: 'jours', hours: 'heures', minutes: 'minutes', after: 'Bonne année !' },
    proofs: ['Tout le menu sans gluten', 'Pâtes fraîches de notre atelier', 'Deux salles via Romana', 'À Florence depuis 1978'],
    menuKicker: 'Le menu du réveillon',
    menuTitle: 'Cinq moments, une seule table.',
    menuNote: 'Tout le menu est 100 % sans gluten.',
    courses: [
      { name: 'Antipasto toscan', text: "Épaule affinée, Mortadella de Sienne, pecorino frais, bruschetta, crostino à la réduction de peposo et crostino aux foies de volaille.", seal: SEALS[0] },
      { name: 'Pappardelle au sanglier', text: 'Pappardelle fraîches de notre production avec un ragoût de sanglier riche et aromatique.', seal: SEALS[1] },
      { name: 'Bistecca fiorentina, 500 g', text: 'Sélection du chef : bistecca alla fiorentina, coupe fixe de 500 g.', seal: SEALS[2] },
      { name: 'Accompagnements', text: '', sides: [['Pommes de terre au four', 'Pommes de terre dorées au four, relevées d’un mélange d’épices parfumé.'], ['Caponata', "Aubergines, poivrons, carottes, courgettes, tomates cerises, oignon et ail, avec olives et un filet d'origan."]], seal: SEALS[3] },
      { name: 'Dessert', text: 'Panettone sans gluten au chocolat, avec crème.', seal: SEALS[4] },
    ],
    whereKicker: 'Où',
    whereTitle: 'Deux salles via Romana, à deux pas du palais Pitti.',
    whereSub: 'Même menu, même prix. Choisissez la salle qui vous plaît.',
    howKicker: 'Comment réserver',
    howTitle: 'Trois étapes, et la table est à vous.',
    steps: [
      ['Choisissez la salle', 'Trattoria Boboli 1978 ou La Cantina : le menu est le même.'],
      ['Indiquez le nombre de convives', 'Choisissez le nombre de personnes et confirmez la réservation.'],
      ['Dites-nous vos besoins', 'Allergies ou demandes particulières ? Notez-les dans la réservation ou dites-le-nous au téléphone.'],
    ],
    bookTitle: 'Réservez le réveillon',
    bookPick: 'Choisissez la salle',
    bookSoon: 'La réservation en ligne du réveillon sera bientôt active. En attendant, réservez par téléphone : nous répondons nous-mêmes.',
    bookCall: (name) => `Appeler ${name}`,
    bookOpen: 'Ouvrir la réservation',
    bookWidget: (name) => `Réserver le réveillon chez ${name}`,
    reviewsKicker: 'Ils sont déjà venus',
    reviewsTitle: "Les deux salles, notées par ceux qui y ont mangé.",
    reviewsSub: "Notes et nombre d'avis des deux salles, d'après leurs fiches publiques.",
    reviewsCount: 'avis',
    faqKicker: 'Questions fréquentes',
    faqTitle: 'Avant de réserver.',
    faq: [
      ['Que comprend le prix ?', 'Le dîner coûte 100 € par personne et comprend antipasto toscan, pappardelle au sanglier, bistecca fiorentina de 500 g, pommes de terre au four et caponata, et panettone au chocolat avec crème. Eau et café inclus.'],
      ['Tout est-il vraiment sans gluten ?', "Oui. Chez Trattoria Boboli toute la cuisine est sans gluten, pas seulement un menu à part : au réveillon tout le monde mange la même chose, cœliaque ou non."],
      ['Où cela se passe-t-il ?', "Dans deux salles via Romana, dans l'Oltrarno : Trattoria Boboli 1978 au 45/R et La Cantina au 60/R. Menu et prix sont les mêmes."],
      ['Comment réserver ?', 'Depuis cette page : choisissez la salle et réservez. Si vous préférez, appelez directement la salle.'],
      ["Puis-je signaler des allergies ou d'autres intolérances ?", 'Oui : notez-les dans la réservation ou dites-le-nous au téléphone, pour que la cuisine le sache avant la soirée.'],
      ['Vous venez en grand groupe ?', 'Appelez la salle de votre choix : nous vous dirons comment vous installer au mieux.'],
    ],
    finalTitle: "La dernière table de l'année vous attend.",
    finalSub: 'Réveillon du Nouvel An · 31 décembre · 100 € par personne',
    sticky: 'Réserver le réveillon',
    over: "Le réveillon est passé : merci à tous ceux qui l'ont fêté avec nous.",
    eventName: 'Réveillon du Nouvel An 100 % sans gluten',
  },
};

/** La foto di ogni portata, dove ce n'è una vera di quel piatto o di come nasce; altrimenti l'illustrazione. */
export const COURSE_PHOTOS: (string | null)[] = ['locali/trattoria-1978-2-tagliere', 'hero', 'piatti/1-bistecca', null, null];

/** Una riga per portata, per far venire fame: solo cose vere del piatto. */
export const COURSE_TEASE: Record<Lang, string[]> = {
  it: [
    'Il tagliere che apre ogni festa toscana.',
    'Larghe, tirate nel nostro laboratorio, fatte per raccogliere tutto il ragù.',
    'Alla brace, crosta scura fuori e cuore rosso dentro, come vuole Firenze.',
    'Patate dorate e caponata con olive e origano, accanto alla bistecca.',
    "Cioccolato e crema: l'ultimo dolce dell'anno.",
  ],
  en: [
    'The board that opens every Tuscan feast.',
    'Wide ribbons rolled in our workshop, made to hold every bit of the ragù.',
    'Grilled over embers, dark crust outside and red at heart, the Florentine way.',
    'Golden potatoes and caponata with olives and oregano, next to the steak.',
    'Chocolate and cream: the last dessert of the year.',
  ],
  es: [
    'La tabla que abre cada fiesta toscana.',
    'Anchas, estiradas en nuestro obrador, hechas para recoger todo el ragú.',
    'A la brasa, costra oscura por fuera y roja por dentro, como manda Florencia.',
    'Patatas doradas y caponata con aceitunas y orégano, junto al bistec.',
    'Chocolate y crema: el último postre del año.',
  ],
  de: [
    'Das Brett, mit dem jedes toskanische Fest beginnt.',
    'Breite Bänder aus unserer Manufaktur, gemacht, um das ganze Ragout aufzunehmen.',
    'Über Glut gegrillt, außen dunkle Kruste, innen rot – wie es Florenz verlangt.',
    'Goldene Kartoffeln und Caponata mit Oliven und Oregano, neben der Bistecca.',
    'Schokolade und Creme: das letzte Dessert des Jahres.',
  ],
  fr: [
    'La planche qui ouvre chaque fête toscane.',
    "Larges rubans abaissés dans notre atelier, faits pour retenir tout le ragoût.",
    "Grillée sur la braise, croûte sombre dehors et cœur rouge dedans, comme le veut Florence.",
    'Pommes de terre dorées et caponata aux olives et à l’origan, à côté de la bistecca.',
    "Chocolat et crème : le dernier dessert de l'année.",
  ],
};

/** Didascalie (alt) delle foto delle portate. */
export const COURSE_ALT: Record<Lang, (string | null)[]> = {
  it: ['Tagliere di salumi toscani, pecorino e crostini con un bicchiere di Chianti', 'Una cuoca di Boboli stende a mano la pasta fresca senza glutine nel laboratorio', 'La bistecca fiorentina alla brace, tagliata e servita al sangue', null, null],
  en: ['A board of Tuscan cured meats, pecorino and crostini with a glass of Chianti', 'A Boboli cook rolling out fresh gluten-free pasta by hand in the workshop', 'Florentine steak grilled over embers, sliced and served rare', null, null],
  es: ['Tabla de embutidos toscanos, pecorino y crostini con una copa de Chianti', 'Una cocinera de Boboli estira a mano pasta fresca sin gluten en el obrador', 'El bistec florentino a la brasa, cortado y servido poco hecho', null, null],
  de: ['Brett mit toskanischer Salami, Pecorino und Crostini zu einem Glas Chianti', 'Eine Köchin von Boboli rollt frische glutenfreie Pasta in der Manufaktur aus', 'Bistecca fiorentina über Glut gegrillt, aufgeschnitten und blutig serviert', null, null],
  fr: ['Planche de charcuterie toscane, pecorino et crostini avec un verre de Chianti', 'Une cuisinière de Boboli abaisse à la main des pâtes fraîches sans gluten dans l’atelier', 'Bistecca fiorentina grillée sur la braise, tranchée et servie saignante', null, null],
};
