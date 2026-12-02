import type { Lang } from './i18n';

// La pagina «Le nostre 4 sedi» (/locali/): mappa e confronto tra i locali.
// I dati di ogni sede (indirizzo, orari, prezzo, prenotazione) vengono dalla
// collection dei locali; qui ci sono solo le parole della pagina.
export interface SediText {
  title: string;
  desc: string;
  label: string;
  kicker: string;
  h1: string;
  lead: string;
  mapTitle: string;
  mapSub: string;
  compareTitle: string;
  compareSub: string;
  caption: string;
  cols: { place: string; where: string; why: string; hours: string; price: string; also: string };
  booking: string;
  takeaway: string;
  events: string;
  smartbox: string;
  more: string;
}

export const SEDI: Record<Lang, SediText> = {
  it: {
    title: 'Le nostre 4 sedi senza glutine a Firenze · Trattoria Boboli',
    desc: 'Trattoria 1978, La Cantina e To-Go in Via Romana, Al Bargello in Via Ghibellina: le quattro sedi di Trattoria Boboli a Firenze a confronto, con mappa e orari.',
    label: 'Le nostre sedi',
    kicker: 'Le nostre 4 sedi',
    h1: 'Quattro locali, tutti senza glutine.',
    lead: 'Trattoria Boboli è un gruppo di quattro locali a Firenze: tre in Via Romana, in Oltrarno, e uno in Via Ghibellina, a Santa Croce. In tutti il menu è 100% senza glutine; cambia il modo di stare a tavola.',
    mapTitle: 'Dove siamo.',
    mapSub: 'Tre locali in Via Romana, a due passi da Palazzo Pitti. Il Bargello in Via Ghibellina, vicino a Santa Croce.',
    compareTitle: 'Quale fa per te?',
    compareSub: 'Le quattro sedi a confronto: per cosa venire, quando siamo aperti, quanto si spende.',
    caption: 'Le quattro sedi di Trattoria Boboli a confronto',
    cols: { place: 'Sede', where: 'Dove', why: 'Perché venire', hours: 'Orari', price: 'A persona', also: 'Anche' },
    booking: 'Prenotazione online',
    takeaway: 'Asporto e consegna con Glovo',
    events: 'Gruppi ed eventi',
    smartbox: 'Smartbox',
    more: 'Scheda della sede',
  },
  en: {
    title: 'Our 4 gluten-free locations in Florence · Trattoria Boboli',
    desc: 'Trattoria 1978, La Cantina and To-Go on Via Romana, Al Bargello on Via Ghibellina: the four Trattoria Boboli locations in Florence compared, with map and hours.',
    label: 'Our locations',
    kicker: 'Our 4 locations',
    h1: 'Four places, all gluten free.',
    lead: 'Trattoria Boboli is a group of four places in Florence: three on Via Romana, in the Oltrarno, and one on Via Ghibellina, in Santa Croce. The menu is 100% gluten free in all of them; what changes is the way you sit at the table.',
    mapTitle: 'Where we are.',
    mapSub: 'Three places on Via Romana, a short walk from the Pitti Palace. The Bargello on Via Ghibellina, near Santa Croce.',
    compareTitle: 'Which one suits you?',
    compareSub: 'The four locations side by side: what to come for, when we are open, how much you spend.',
    caption: 'The four Trattoria Boboli locations compared',
    cols: { place: 'Location', where: 'Where', why: 'Come for', hours: 'Hours', price: 'Per person', also: 'Also' },
    booking: 'Book online',
    takeaway: 'Takeaway and Glovo delivery',
    events: 'Groups & events',
    smartbox: 'Smartbox',
    more: 'Location page',
  },
  es: {
    title: 'Nuestros 4 locales sin gluten en Florencia · Trattoria Boboli',
    desc: 'Trattoria 1978, La Cantina y To-Go en Via Romana, Al Bargello en Via Ghibellina: los cuatro locales de Trattoria Boboli en Florencia, comparados, con mapa y horarios.',
    label: 'Nuestros locales',
    kicker: 'Nuestros 4 locales',
    h1: 'Cuatro locales, todos sin gluten.',
    lead: 'Trattoria Boboli es un grupo de cuatro locales en Florencia: tres en Via Romana, en el Oltrarno, y uno en Via Ghibellina, en Santa Croce. En todos la carta es 100% sin gluten; lo que cambia es la manera de estar a la mesa.',
    mapTitle: 'Dónde estamos.',
    mapSub: 'Tres locales en Via Romana, a dos pasos del Palacio Pitti. El Bargello en Via Ghibellina, cerca de Santa Croce.',
    compareTitle: '¿Cuál es para ti?',
    compareSub: 'Los cuatro locales comparados: a qué venir, cuándo abrimos, cuánto se gasta.',
    caption: 'Los cuatro locales de Trattoria Boboli comparados',
    cols: { place: 'Local', where: 'Dónde', why: 'Para qué venir', hours: 'Horario', price: 'Por persona', also: 'También' },
    booking: 'Reserva online',
    takeaway: 'Para llevar y a domicilio con Glovo',
    events: 'Grupos y eventos',
    smartbox: 'Smartbox',
    more: 'Ficha del local',
  },
  de: {
    title: 'Unsere 4 glutenfreien Lokale in Florenz · Trattoria Boboli',
    desc: 'Trattoria 1978, La Cantina und To-Go in der Via Romana, Al Bargello in der Via Ghibellina: die vier Lokale der Trattoria Boboli in Florenz im Vergleich, mit Karte.',
    label: 'Unsere Lokale',
    kicker: 'Unsere 4 Lokale',
    h1: 'Vier Lokale, alle glutenfrei.',
    lead: 'Trattoria Boboli ist eine Gruppe von vier Lokalen in Florenz: drei in der Via Romana im Oltrarno und eines in der Via Ghibellina in Santa Croce. Überall ist die Karte 100 % glutenfrei; anders ist nur die Art, am Tisch zu sitzen.',
    mapTitle: 'Wo wir sind.',
    mapSub: 'Drei Lokale in der Via Romana, ein paar Schritte vom Palazzo Pitti. Das Bargello in der Via Ghibellina, nahe Santa Croce.',
    compareTitle: 'Welches passt zu dir?',
    compareSub: 'Die vier Lokale im Vergleich: wofür man kommt, wann wir geöffnet haben, was man ausgibt.',
    caption: 'Die vier Lokale der Trattoria Boboli im Vergleich',
    cols: { place: 'Lokal', where: 'Wo', why: 'Wofür', hours: 'Öffnungszeiten', price: 'Pro Person', also: 'Außerdem' },
    booking: 'Online reservieren',
    takeaway: 'Zum Mitnehmen und Lieferung mit Glovo',
    events: 'Gruppen & Events',
    smartbox: 'Smartbox',
    more: 'Seite des Lokals',
  },
  fr: {
    title: 'Nos 4 adresses sans gluten à Florence · Trattoria Boboli',
    desc: 'Trattoria 1978, La Cantina et To-Go via Romana, Al Bargello via Ghibellina : les quatre adresses de Trattoria Boboli à Florence comparées, avec carte et horaires.',
    label: 'Nos adresses',
    kicker: 'Nos 4 adresses',
    h1: 'Quatre adresses, toutes sans gluten.',
    lead: "Trattoria Boboli est un groupe de quatre adresses à Florence : trois via Romana, dans l'Oltrarno, et une via Ghibellina, à Santa Croce. Partout la carte est 100 % sans gluten ; ce qui change, c'est la façon de passer à table.",
    mapTitle: 'Où nous trouver.',
    mapSub: 'Trois adresses via Romana, à deux pas du palais Pitti. Le Bargello via Ghibellina, près de Santa Croce.',
    compareTitle: 'Laquelle vous ressemble ?',
    compareSub: 'Les quatre adresses comparées : pour quoi venir, quand nous sommes ouverts, combien on dépense.',
    caption: 'Les quatre adresses de Trattoria Boboli comparées',
    cols: { place: 'Adresse', where: 'Où', why: 'Pour quoi venir', hours: 'Horaires', price: 'Par personne', also: 'Aussi' },
    booking: 'Réservation en ligne',
    takeaway: 'À emporter et livraison avec Glovo',
    events: 'Groupes et événements',
    smartbox: 'Smartbox',
    more: "Page de l'adresse",
  },
};
