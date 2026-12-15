/**
 * Segnala un evento a Tag Manager (dataLayer) e, se il visitatore ha accettato
 * i cookie e il pixel è installato, anche a Meta. I nomi dei tag di Google
 * restano quelli del dataLayer; per Meta li traduco negli eventi standard,
 * che le campagne sanno ottimizzare senza configurazioni in più.
 */
type Data = Record<string, unknown>;

type Ev = [string, string, Data];
const META: Record<string, (d: Data) => Ev | Ev[]> = {
  // prenotazione completata su TheFork (pagina di ringraziamento del locale)
  booking_complete: (d) => ['track', 'Schedule', { content_name: d.locale }],
  // finestra TheFork aperta: interesse, non ancora prenotazione
  booking_open: (d) => ['trackCustom', 'AperturaPrenotazione', { content_name: d.locale }],
  contact_click: (d) => ['track', 'Contact', { contact_method: d.method }],
  // Capodanno: lo standard Contact per le campagne, più un evento col proprio
  // nome, così in Gestione eventi chiamate e DM si leggono già separati
  capodanno_call: () => [['track', 'Contact', { content_name: 'Capodanno', contact_method: 'phone' }], ['trackCustom', 'ChiamataCapodanno', {}]],
  capodanno_dm: () => [['track', 'Contact', { content_name: 'Capodanno', contact_method: 'instagram_dm' }], ['trackCustom', 'DMCapodanno', {}]],
  form_sent: (d) => ['track', 'Lead', { content_name: d.form }],
};

export function track(event: string, data: Data = {}, { meta = true } = {}) {
  const w = window as any;
  (w.dataLayer ||= []).push({ event, ...data });
  const map = META[event];
  if (meta && map && w.boboliMetaOn && typeof w.fbq === 'function') {
    const out = map(data);
    for (const [kind, name, params] of (Array.isArray(out[0]) ? out : [out]) as Ev[]) w.fbq(kind, name, params);
  }
}
