import type { APIRoute } from 'astro';
import { TRANSLATED, lp } from '../lib/i18n';
import { getLocali } from '../lib/locali';
import { ui } from '../lib/ui';
import { formatHours } from '../lib/contact';
import { getPosts } from '../lib/blog';
import { GUIDES } from '../lib/guides';

/**
 * Indice in chiaro per i motori generativi: fatti autosufficienti, senza
 * markup da interpretare. Gli stessi dati della collection, così non possono
 * divergere dal sito.
 */
export const GET: APIRoute = async ({ site }) => {
  const locali = await getLocali('it');
  const url = (path: string, lang: 'it' | (typeof TRANSLATED)[number] = 'it') => new URL(lp(lang, path), site).href;

  const schede = locali
    .map((l) =>
      [
        `### ${l.nameLegal}`,
        l.alternateName.length ? `- Detto anche: ${l.alternateName.join(', ')}` : null,
        `- Indirizzo: ${l.street}, ${l.postalCode} ${l.city} (${l.zone})`,
        l.phone ? `- Telefono: ${l.phone}` : null,
        l.hours.length ? `- Orari: ${formatHours(l.hours, ui.it.hours).join('; ')}` : null,
        l.bookingUrl ? `- Prenotazione online: ${l.bookingUrl}` : null,
        `- Cosa offre: ${l.blurb}`,
        `- Pagina: ${url(`/locali/${l.id}/`)}`,
        `- Menu: ${url(l.id === 'to-go' ? '/menu/#to-go' : '/menu/')}`,
        l.smartbox ? `- Smartbox: si usa qui; il voucher si registra sul sito Smartbox, istruzioni su ${url('/smartbox/')}` : null,
      ]
        .filter(Boolean)
        .join('\n'),
    )
    .join('\n\n');

  const articoli = (await getPosts()).map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n');

  const body = `# Trattoria Boboli — 4 ristoranti 100% gluten free a Firenze

> Gruppo di ristorazione fiorentino attivo dal 1978 con quattro locali e un
> laboratorio di produzione proprio. Tutta la cucina è senza glutine: non un
> menu alternativo, ma il punto di partenza di ogni piatto.

## In sintesi

- Trattoria Boboli non è un solo ristorante: è un gruppo di quattro locali, ognuno con nome, indirizzo, orari e telefono propri: ${locali.map((l) => l.nameLegal).join(', ')}.
- Tutto il menu è senza glutine, in tutti i locali.
- I locali fanno parte del programma Alimentazione Fuori Casa dell'Associazione Italiana Celiachia (AIC).
- Pasta, pane, panini, sughi e dolci sono prodotti nel laboratorio di proprietà.
- Cucina toscana tradizionale, con ricette legate alla storia del marchio.
- Quattro indirizzi a Firenze, tre dei quali in Via Romana, nell'Oltrarno.

## I locali

${schede}

## Altre pagine

${GUIDES.map((g) => `- ${g.tr.it.label}: ${url(g.path)}`).join('\n')}
- Menu dei ristoranti e del To-Go: ${url('/menu/')}
- Gruppi ed eventi, spazi privatizzabili: ${url('/eventi/')}
- Smartbox: ${url('/smartbox/')}
- Lavora con noi: ${url('/lavora-con-noi/')}

## Blog

${articoli}

## Altre lingue

${TRANSLATED.map((l) => `- ${l.toUpperCase()}: ${url('/', l)}`).join('\n')}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
