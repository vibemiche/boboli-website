import type { Lang } from './i18n';

/**
 * Il Cenone di Capodanno. Si prenota al telefono o in DM su Instagram, come
 * nelle grafiche social: un solo numero per tutte e tre le sale.
 */
export const CAPODANNO = {
  date: '2026-12-31',
  price: 100,
  phone: '+39 055 233 6401',
  phoneShown: '055 233 6401',
  dm: 'https://ig.me/m/trattoria.boboli',
  instagram: 'https://www.instagram.com/trattoria.boboli/',
  venues: ['trattoria-1978', 'la-cantina', 'al-bargello'],
};

export interface CapodannoText {
  title: string;
  desc: string;
  label: string;
  invite: string;
  cenone: string;
  script: string;
  gf: string;
  when: string;
  lead: string;
  scroll: string;
  call: string;
  dm: string;
  menuTitle: string;
  menu: { cat: string; items: [string, string][] }[];
  included: string;
  perPerson: string;
  whereKicker: string;
  whereTitle: string;
  wherePage: string;
  bookTitle: string;
  limited: string;
  callUs: string;
  orDm: string;
  dmButton: string;
  summary: string;
  reviewsKicker: string;
  reviewsTitle: string;
  reviewsCount: string;
  faqTitle: string;
  faq: [string, string][];
  eventName: string;
}

export const CAPODANNO_TEXT: Record<Lang, CapodannoText> = {
  it: {
    title: 'Cenone di Capodanno 100% senza glutine a Firenze · Trattoria Boboli',
    desc: 'Il 31 dicembre in tre sale di Trattoria Boboli a Firenze: antipasto toscano, pappardelle al cinghiale, bistecca fiorentina, panettone. 100% senza glutine, 100 € a persona.',
    label: 'Capodanno',
    invite: 'vi invita al',
    cenone: 'Cenone',
    script: 'di Capodanno',
    gf: '100% senza glutine',
    when: '31 dicembre · Firenze',
    lead: "Un solo menu toscano, dall'antipasto al panettone, in tre sale di Firenze. Tutto senza glutine: per chi è celiaco e per chi siede con lui.",
    scroll: 'Scorri per scoprire il menù',
    call: 'Chiamaci',
    dm: 'Scrivici in DM',
    menuTitle: 'Menù di Capodanno',
    menu: [
      { cat: 'Antipasto', items: [['Antipasto toscano', "Fiocco di spalla stagionato, Mortadella di Siena, pecorino primo sale, bruschetta, crostino all'estratto di peposo e crostino ai fegatini."]] },
      { cat: 'Primi', items: [['Pappardelle al cinghiale', 'Pappardelle fresche di nostra produzione con ricco ed aromatico ragù di cinghiale.']] },
      { cat: 'Secondi', items: [['Bistecca fiorentina (500 g)', 'Selezione dello chef: fiorentina a taglio fisso da 500 g.']] },
      { cat: 'Contorni', items: [['Patate al forno', 'Patate al forno dorate, insaporite con fragrante mix di spezie.'], ['Caponata', 'Melanzane, peperoni, carote, zucchine, pomodorini, cipolla e aglio, con olive e un filo di origano.']] },
      { cat: 'Dolce', items: [['Panettone al cioccolato', 'Panettone senza glutine al cioccolato con crema.']] },
    ],
    included: 'Acqua e caffè inclusi',
    perPerson: 'a persona',
    whereKicker: '31 dicembre · Firenze',
    whereTitle: 'Tre sale, lo stesso Cenone',
    wherePage: 'Scopri la sala',
    bookTitle: 'Prenota il tuo tavolo',
    limited: 'Posti limitati',
    callUs: 'Chiamaci al',
    orDm: 'oppure scrivici in DM',
    dmButton: 'Scrivici su Instagram',
    summary: 'Cenone 100% senza glutine · 100 € a persona',
    reviewsKicker: 'Chi è già stato da noi',
    reviewsTitle: 'Le nostre sale, secondo i nostri ospiti',
    reviewsCount: 'recensioni',
    faqTitle: 'Domande frequenti',
    faq: [
      ['Cosa comprende il prezzo?', 'Il Cenone costa 100 € a persona e comprende antipasto toscano, pappardelle al cinghiale, bistecca fiorentina da 500 g, patate al forno e caponata, panettone al cioccolato con crema. Acqua e caffè sono inclusi.'],
      ['È davvero tutto senza glutine?', 'Sì. Da Trattoria Boboli tutta la cucina è senza glutine, non solo un menu a parte: al Cenone mangiano tutti la stessa cosa, celiaci e non.'],
      ['Dove si svolge?', 'In tre sale di Firenze: Via Romana 45/r e Via Romana 60/r, in Oltrarno, e Via Ghibellina 147/r, a Santa Croce. Menu e prezzo sono gli stessi.'],
      ['Come si prenota?', 'Chiamaci al 055 233 6401 oppure scrivici in DM su Instagram. I posti sono limitati.'],
      ['Posso segnalare allergie o altre intolleranze?', 'Sì: diccelo quando prenoti, al telefono o in DM, così la cucina lo sa prima della serata.'],
    ],
    eventName: 'Cenone di Capodanno 100% senza glutine',
  },
  en: {
    title: "100% gluten-free New Year's Eve dinner in Florence · Trattoria Boboli",
    desc: "31 December in three Trattoria Boboli dining rooms in Florence: Tuscan antipasto, wild boar pappardelle, Florentine steak, panettone. 100% gluten free, €100 per person.",
    label: "New Year's Eve",
    invite: 'invites you to its',
    cenone: 'Cenone',
    script: "New Year's Eve dinner",
    gf: '100% gluten free',
    when: '31 December · Florence',
    lead: 'One Tuscan menu, from antipasto to panettone, in three dining rooms in Florence. All gluten free: for coeliacs and everyone sitting with them.',
    scroll: 'Scroll to discover the menu',
    call: 'Call us',
    dm: 'Send us a DM',
    menuTitle: "New Year's Eve menu",
    menu: [
      { cat: 'Antipasto', items: [['Tuscan antipasto', 'Aged shoulder ham, Mortadella di Siena, fresh Pecorino, bruschetta, crostino with peposo reduction and chicken liver crostino.']] },
      { cat: 'First course', items: [['Wild boar pappardelle', 'Our own fresh pappardelle with a rich, aromatic wild boar ragù.']] },
      { cat: 'Main course', items: [['Florentine steak (500 g)', "Chef's selection: a fixed 500 g cut of bistecca alla fiorentina."]] },
      { cat: 'Sides', items: [['Roast potatoes', 'Golden roast potatoes, seasoned with a fragrant spice mix.'], ['Caponata', 'Aubergines, peppers, carrots, courgettes, cherry tomatoes, onion and garlic, with olives and a touch of oregano.']] },
      { cat: 'Dessert', items: [['Chocolate panettone', 'Gluten-free chocolate panettone with custard cream.']] },
    ],
    included: 'Water and coffee included',
    perPerson: 'per person',
    whereKicker: '31 December · Florence',
    whereTitle: 'Three rooms, the same dinner',
    wherePage: 'See the room',
    bookTitle: 'Book your table',
    limited: 'Limited seats',
    callUs: 'Call us on',
    orDm: 'or send us a DM',
    dmButton: 'Message us on Instagram',
    summary: '100% gluten-free dinner · €100 per person',
    reviewsKicker: 'From our guests',
    reviewsTitle: 'Our dining rooms, according to our guests',
    reviewsCount: 'reviews',
    faqTitle: 'Questions',
    faq: [
      ["What's included in the price?", 'The dinner is €100 per person and includes Tuscan antipasto, wild boar pappardelle, a 500 g Florentine steak, roast potatoes and caponata, and chocolate panettone with custard cream. Water and coffee are included.'],
      ['Is everything really gluten free?', "Yes. At Trattoria Boboli the whole kitchen is gluten free, not just a separate menu: on New Year's Eve everyone eats the same, coeliac or not."],
      ['Where is it?', 'In three dining rooms in Florence: Via Romana 45/r and Via Romana 60/r, in the Oltrarno, and Via Ghibellina 147/r, in Santa Croce. Menu and price are the same.'],
      ['How do I book?', 'Call us on +39 055 233 6401 or send us a DM on Instagram. Seats are limited.'],
      ['Can I mention allergies or other intolerances?', 'Yes: tell us when you book, by phone or DM, so the kitchen knows before the evening.'],
    ],
    eventName: "100% gluten-free New Year's Eve dinner",
  },
  es: {
    title: 'Cena de Nochevieja 100% sin gluten en Florencia · Trattoria Boboli',
    desc: 'El 31 de diciembre en tres salas de Trattoria Boboli en Florencia: entrante toscano, pappardelle con jabalí, bistec florentino, panettone. 100% sin gluten, 100 € por persona.',
    label: 'Nochevieja',
    invite: 'os invita a la',
    cenone: 'Cena',
    script: 'de Nochevieja',
    gf: '100% sin gluten',
    when: '31 de diciembre · Florencia',
    lead: 'Un solo menú toscano, del entrante al panettone, en tres salas de Florencia. Todo sin gluten: para celíacos y para quien se sienta con ellos.',
    scroll: 'Desliza para descubrir el menú',
    call: 'Llámanos',
    dm: 'Escríbenos por DM',
    menuTitle: 'Menú de Nochevieja',
    menu: [
      { cat: 'Entrante', items: [['Entrante toscano', 'Paleta curada, Mortadella de Siena, pecorino fresco, bruschetta, crostino con reducción de peposo y crostino de higaditos.']] },
      { cat: 'Primeros', items: [['Pappardelle con jabalí', 'Pappardelle frescas de nuestra producción con un ragú de jabalí rico y aromático.']] },
      { cat: 'Segundos', items: [['Bistec florentino (500 g)', 'Selección del chef: bistecca alla fiorentina de corte fijo de 500 g.']] },
      { cat: 'Guarniciones', items: [['Patatas al horno', 'Patatas al horno doradas, con una fragante mezcla de especias.'], ['Caponata', 'Berenjenas, pimientos, zanahorias, calabacines, tomates cherry, cebolla y ajo, con aceitunas y un toque de orégano.']] },
      { cat: 'Postre', items: [['Panettone de chocolate', 'Panettone sin gluten de chocolate, con crema.']] },
    ],
    included: 'Agua y café incluidos',
    perPerson: 'por persona',
    whereKicker: '31 de diciembre · Florencia',
    whereTitle: 'Tres salas, la misma cena',
    wherePage: 'Ver la sala',
    bookTitle: 'Reserva tu mesa',
    limited: 'Plazas limitadas',
    callUs: 'Llámanos al',
    orDm: 'o escríbenos por DM',
    dmButton: 'Escríbenos en Instagram',
    summary: 'Cena 100% sin gluten · 100 € por persona',
    reviewsKicker: 'Quien ya ha venido',
    reviewsTitle: 'Nuestras salas, según nuestros clientes',
    reviewsCount: 'reseñas',
    faqTitle: 'Preguntas frecuentes',
    faq: [
      ['¿Qué incluye el precio?', 'La cena cuesta 100 € por persona e incluye entrante toscano, pappardelle con jabalí, bistec florentino de 500 g, patatas al horno y caponata, y panettone de chocolate con crema. Agua y café incluidos.'],
      ['¿De verdad es todo sin gluten?', 'Sí. En Trattoria Boboli toda la cocina es sin gluten, no solo un menú aparte: en Nochevieja todos comen lo mismo, celíacos o no.'],
      ['¿Dónde es?', 'En tres salas de Florencia: Via Romana 45/r y Via Romana 60/r, en el Oltrarno, y Via Ghibellina 147/r, en Santa Croce. Menú y precio son los mismos.'],
      ['¿Cómo se reserva?', 'Llámanos al +39 055 233 6401 o escríbenos por DM en Instagram. Las plazas son limitadas.'],
      ['¿Puedo indicar alergias u otras intolerancias?', 'Sí: dínoslo al reservar, por teléfono o DM, así la cocina lo sabe antes de la noche.'],
    ],
    eventName: 'Cena de Nochevieja 100% sin gluten',
  },
  de: {
    title: 'Silvesterdinner 100 % glutenfrei in Florenz · Trattoria Boboli',
    desc: 'Am 31. Dezember in drei Gasträumen der Trattoria Boboli in Florenz: toskanische Vorspeise, Pappardelle mit Wildschwein, Bistecca fiorentina, Panettone. 100 % glutenfrei, 100 € pro Person.',
    label: 'Silvester',
    invite: 'lädt euch ein zum',
    cenone: 'Silvester',
    script: 'Dinner',
    gf: '100 % glutenfrei',
    when: '31. Dezember · Florenz',
    lead: 'Ein toskanisches Menü, von der Vorspeise bis zum Panettone, in drei Gasträumen in Florenz. Alles glutenfrei: für Menschen mit Zöliakie und alle, die mit ihnen am Tisch sitzen.',
    scroll: 'Scrollen, um das Menü zu entdecken',
    call: 'Ruf uns an',
    dm: 'Schreib uns per DM',
    menuTitle: 'Silvestermenü',
    menu: [
      { cat: 'Vorspeise', items: [['Toskanische Vorspeise', 'Gereifter Schulterschinken, Mortadella di Siena, junger Pecorino, Bruschetta, Crostino mit Peposo-Reduktion und Crostino mit Geflügelleber.']] },
      { cat: 'Erster Gang', items: [['Pappardelle mit Wildschwein', 'Frische Pappardelle aus eigener Herstellung mit einem kräftigen, aromatischen Wildschweinragout.']] },
      { cat: 'Hauptgang', items: [['Bistecca fiorentina (500 g)', 'Auswahl des Küchenchefs: Bistecca alla fiorentina, fester Zuschnitt von 500 g.']] },
      { cat: 'Beilagen', items: [['Ofenkartoffeln', 'Goldbraune Ofenkartoffeln mit einer duftenden Gewürzmischung.'], ['Caponata', 'Auberginen, Paprika, Karotten, Zucchini, Kirschtomaten, Zwiebel und Knoblauch, mit Oliven und etwas Oregano.']] },
      { cat: 'Dessert', items: [['Schokoladen-Panettone', 'Glutenfreier Schokoladen-Panettone mit Creme.']] },
    ],
    included: 'Wasser und Kaffee inklusive',
    perPerson: 'pro Person',
    whereKicker: '31. Dezember · Florenz',
    whereTitle: 'Drei Gasträume, dasselbe Dinner',
    wherePage: 'Zum Gastraum',
    bookTitle: 'Reserviere deinen Tisch',
    limited: 'Begrenzte Plätze',
    callUs: 'Ruf uns an unter',
    orDm: 'oder schreib uns per DM',
    dmButton: 'Schreib uns auf Instagram',
    summary: 'Dinner 100 % glutenfrei · 100 € pro Person',
    reviewsKicker: 'Von unseren Gästen',
    reviewsTitle: 'Unsere Gasträume, bewertet von unseren Gästen',
    reviewsCount: 'Bewertungen',
    faqTitle: 'Häufige Fragen',
    faq: [
      ['Was ist im Preis enthalten?', 'Das Dinner kostet 100 € pro Person und umfasst toskanische Vorspeise, Pappardelle mit Wildschwein, Bistecca fiorentina mit 500 g, Ofenkartoffeln und Caponata sowie Schokoladen-Panettone mit Creme. Wasser und Kaffee sind inklusive.'],
      ['Ist wirklich alles glutenfrei?', 'Ja. In der Trattoria Boboli ist die ganze Küche glutenfrei, nicht nur ein separates Menü: an Silvester essen alle dasselbe, mit oder ohne Zöliakie.'],
      ['Wo findet es statt?', 'In drei Gasträumen in Florenz: Via Romana 45/r und Via Romana 60/r im Oltrarno sowie Via Ghibellina 147/r in Santa Croce. Menü und Preis sind gleich.'],
      ['Wie reserviere ich?', 'Ruf uns an unter +39 055 233 6401 oder schreib uns per DM auf Instagram. Die Plätze sind begrenzt.'],
      ['Kann ich Allergien oder andere Unverträglichkeiten angeben?', 'Ja: sag es uns bei der Reservierung, am Telefon oder per DM, damit die Küche vorher Bescheid weiß.'],
    ],
    eventName: 'Silvesterdinner, 100 % glutenfrei',
  },
  fr: {
    title: 'Réveillon du Nouvel An 100 % sans gluten à Florence · Trattoria Boboli',
    desc: 'Le 31 décembre dans trois salles de Trattoria Boboli à Florence : antipasto toscan, pappardelle au sanglier, bistecca fiorentina, panettone. 100 % sans gluten, 100 € par personne.',
    label: 'Réveillon',
    invite: 'vous invite au',
    cenone: 'Réveillon',
    script: 'du Nouvel An',
    gf: '100 % sans gluten',
    when: '31 décembre · Florence',
    lead: "Un seul menu toscan, de l'antipasto au panettone, dans trois salles de Florence. Tout sans gluten : pour les cœliaques et pour ceux qui partagent leur table.",
    scroll: 'Faites défiler pour découvrir le menu',
    call: 'Appelez-nous',
    dm: 'Écrivez-nous en DM',
    menuTitle: 'Menu du Réveillon',
    menu: [
      { cat: 'Antipasto', items: [['Antipasto toscan', 'Épaule affinée, Mortadella de Sienne, pecorino frais, bruschetta, crostino à la réduction de peposo et crostino aux foies de volaille.']] },
      { cat: 'Primi', items: [['Pappardelle au sanglier', 'Pappardelle fraîches de notre production avec un ragoût de sanglier riche et aromatique.']] },
      { cat: 'Secondi', items: [['Bistecca fiorentina (500 g)', 'Sélection du chef : bistecca alla fiorentina, coupe fixe de 500 g.']] },
      { cat: 'Accompagnements', items: [['Pommes de terre au four', 'Pommes de terre dorées au four, relevées d’un mélange d’épices parfumé.'], ['Caponata', "Aubergines, poivrons, carottes, courgettes, tomates cerises, oignon et ail, avec olives et un filet d'origan."]] },
      { cat: 'Dessert', items: [['Panettone au chocolat', 'Panettone sans gluten au chocolat, avec crème.']] },
    ],
    included: 'Eau et café inclus',
    perPerson: 'par personne',
    whereKicker: '31 décembre · Florence',
    whereTitle: 'Trois salles, le même réveillon',
    wherePage: 'Voir la salle',
    bookTitle: 'Réservez votre table',
    limited: 'Places limitées',
    callUs: 'Appelez-nous au',
    orDm: 'ou écrivez-nous en DM',
    dmButton: 'Écrivez-nous sur Instagram',
    summary: 'Réveillon 100 % sans gluten · 100 € par personne',
    reviewsKicker: 'Ils sont déjà venus',
    reviewsTitle: 'Nos salles, selon nos clients',
    reviewsCount: 'avis',
    faqTitle: 'Questions fréquentes',
    faq: [
      ['Que comprend le prix ?', 'Le réveillon coûte 100 € par personne et comprend antipasto toscan, pappardelle au sanglier, bistecca fiorentina de 500 g, pommes de terre au four et caponata, et panettone au chocolat avec crème. Eau et café inclus.'],
      ['Tout est-il vraiment sans gluten ?', 'Oui. Chez Trattoria Boboli toute la cuisine est sans gluten, pas seulement un menu à part : au réveillon tout le monde mange la même chose, cœliaque ou non.'],
      ['Où cela se passe-t-il ?', "Dans trois salles de Florence : via Romana 45/r et via Romana 60/r, dans l'Oltrarno, et via Ghibellina 147/r, à Santa Croce. Menu et prix sont les mêmes."],
      ['Comment réserver ?', 'Appelez-nous au +39 055 233 6401 ou écrivez-nous en DM sur Instagram. Les places sont limitées.'],
      ["Puis-je signaler des allergies ou d'autres intolérances ?", 'Oui : dites-le-nous en réservant, par téléphone ou en DM, pour que la cuisine le sache avant la soirée.'],
    ],
    eventName: 'Réveillon du Nouvel An 100 % sans gluten',
  },
};
