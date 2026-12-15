/**
 * Segnala un evento a Tag Manager (dataLayer) e, se il visitatore ha accettato
 * i cookie e il pixel è installato, anche a Meta. I nomi dei tag di Google
 * restano quelli del dataLayer; per Meta li traduco negli eventi standard,
 * che le campagne sanno ottimizzare senza configurazioni in più.
 */
type Data = Record<string, unknown>;

const META: Record<string, (d: Data) => [string, string, Data]> = {
  // prenotazione completata su TheFork (pagina di ringraziamento del locale)
  booking_complete: (d) => ['track', 'Schedule', { content_name: d.locale }],
  // finestra TheFork aperta: interesse, non ancora prenotazione
  booking_open: (d) => ['trackCustom', 'AperturaPrenotazione', { content_name: d.locale }],
  contact_click: (d) => ['track', 'Contact', { contact_method: d.method }],
  capodanno_call: () => ['track', 'Contact', { content_name: 'Capodanno', contact_method: 'phone' }],
  capodanno_dm: () => ['track', 'Contact', { content_name: 'Capodanno', contact_method: 'instagram_dm' }],
  form_sent: (d) => ['track', 'Lead', { content_name: d.form }],
};

export function track(event: string, data: Data = {}, { meta = true } = {}) {
  const w = window as any;
  (w.dataLayer ||= []).push({ event, ...data });
  const map = META[event];
  if (meta && map && w.boboliMetaOn && typeof w.fbq === 'function') {
    const [kind, name, params] = map(data);
    w.fbq(kind, name, params);
  }
}
