import { indexable } from './site';

/** Il contenitore Google Tag Manager del sito (Google Ads, Analytics). */
export const GTM_ID = 'GTM-T2WDP2HV';

/**
 * Il tracciamento è acceso solo sul sito vero (produzione su Vercel), così le
 * prove sulla copia di staging non sporcano i dati delle campagne.
 * PUBLIC_TRACKING=true lo accende a mano per i collaudi.
 */
export const tracking = indexable || import.meta.env.PUBLIC_TRACKING === 'true';

/**
 * Le pagine del vecchio sito a cui TheFork rimandava dopo una prenotazione:
 * ora portano alla pagina di ringraziamento del locale (vedi vercel.json).
 */
export const THANKS_PATH = (id: string) => `/grazie/${id}/`;

/**
 * Il pixel di Meta (Facebook e Instagram Ads), creato nel Business Manager del
 * ristorante: Gestione eventi → Set di dati. Finché è null il pixel non c'è.
 * Parte solo se il visitatore accetta i cookie dal banner.
 */
export const META_PIXEL_ID: string | null = '967613149397436';

/**
 * Il codice di verifica del dominio di Meta (Impostazioni business → Brand
 * safety → Domini → metodo «meta-tag»): solo il valore di content="…".
 */
export const META_DOMAIN_VERIFICATION: string | null = null;
