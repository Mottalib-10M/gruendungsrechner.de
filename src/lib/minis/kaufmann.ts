/** Page kleingewerbe-anmelden : Kleingewerbe ou Kaufmann, et ce qui change (HGB §§ 1, 29, 241a ; AO § 141). */
import { buchfuehrung, DE } from '../engine';
import { T, eur, type L, EX } from './_kit';
import { pfad } from './_schritte';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Kleingewerbe oder Kaufmann?', 'Small trader or merchant?'),
  cta: T(l, 'Was ein Handelsregistereintrag kostet', 'What a register entry costs'),
  ensuite: { texte: T(l, 'Als Kleingewerbe reicht die Gewerbeanmeldung; der Eintrag als e.K. bleibt freiwillig.', 'As a small trader, trade registration is enough; registering as e.K. stays optional.'), lien: [T(l, 'Kosten mit oder ohne e.K. →', 'Costs with or without e.K. →'), pfad(l, 'einzelunternehmen-gruenden', 'sole-trader-cost')] },
  exemple: (v) => T(l, `Beispiel: ${eur(v.umsatz, l)} Umsatz, ${eur(v.gewinn, l)} Gewinn, ohne Angestellte`, `Example: ${eur(v.umsatz, l)} turnover, ${eur(v.gewinn, l)} profit, no staff`),
  inputs: [
    { id: 'umsatz', label: T(l, 'Umsatz im Jahr', 'Annual turnover'), def: EX.umsatz, unit: '€', max: 100000000 },
    { id: 'gewinn', label: T(l, 'Gewinn im Jahr', 'Annual profit'), def: EX.gewinn, unit: '€', max: 100000000 },
    { id: 'angestellte', label: T(l, 'Angestellte', 'Employees'), def: 0, max: 10000 },
    { id: 'einrichtung', label: T(l, 'Brauchen Sie Buchhaltung mit Bilanz, Lager, Kredite, viele Lieferanten?', 'Do you need double-entry accounts, stock, credit lines, many suppliers?'), def: 0, options: [{ value: '0', label: T(l, 'Nein, einfach', 'No, simple') }, { value: '1', label: T(l, 'Teilweise', 'Partly') }, { value: '2', label: T(l, 'Ja, eindeutig', 'Yes, clearly') }] },
  ],
  run: (v) => {
    const b = buchfuehrung(v.umsatz, v.gewinn);
    const status = v.einrichtung === 2 ? 'kaufmann' : v.einrichtung === 1 || v.angestellte >= 5 ? 'pruefen' : 'klein';
    const head = status === 'kaufmann' ? T(l, 'Kaufmann: Handelsregister Pflicht', 'Merchant: register compulsory') : status === 'pruefen' ? T(l, 'Grenzfall: IHK fragen', 'Borderline: ask the chamber') : T(l, 'Kleingewerbe', 'Small trader');
    return {
      verdict: true,
      ton: status === 'kaufmann' || status === 'pruefen' ? 'attention' : undefined,
      reponse: head,
      head: [T(l, 'Eintragung ins Handelsregister', 'Commercial register entry'), status === 'kaufmann' ? T(l, 'Pflicht', 'compulsory') : T(l, 'freiwillig möglich', 'optional')],
      ensuite: status === 'kaufmann' ? { texte: T(l, 'Melden Sie die Firma über einen Notar zur Eintragung ins Handelsregister an.', 'File the business name for entry in the commercial register through a notary.'), lien: [T(l, 'Was der Eintrag kostet →', 'What the entry costs →'), pfad(l, 'einzelunternehmen-gruenden', 'sole-trader-cost', 'ek=1')] } : status === 'pruefen' ? { texte: T(l, 'Fragen Sie Ihre IHK, ob Ihr Betrieb eine kaufmännische Einrichtung braucht.', 'Ask your chamber of commerce whether your business needs commercial-scale organisation.') } : undefined,
      rows: [
        [T(l, 'Bilanz nach HGB, falls Kaufmann', 'Balance sheet under HGB, if a merchant'), b.hgbBefreitWennKaufmann ? T(l, 'befreit', 'exempt') : T(l, 'Pflicht', 'compulsory')],
        [T(l, 'Buchführungspflicht für das Finanzamt', 'Bookkeeping duty for the tax office'), b.aoPflicht ? T(l, 'ja', 'yes') : T(l, 'nein, Einnahmenüberschussrechnung', 'no, cash-basis accounts')],
      ],
      note: T(l, `Kein Gesetz nennt eine Umsatzgrenze für den Kaufmann. Die Zahlen ${eur(DE.hgb.bilanzUmsatz, l)} und ${eur(DE.hgb.bilanzUeberschuss, l)} betreffen nur Buchführung und Bilanz.`, `No statute sets a turnover figure for merchant status. The ${eur(DE.hgb.bilanzUmsatz, l)} and ${eur(DE.hgb.bilanzUeberschuss, l)} figures only concern bookkeeping.`),
      sources: T(l, '§ 1 Abs. 2, § 2, § 29, § 241a HGB; § 141 Abs. 1 AO.', 'ss. 1(2), 2, 29, 241a HGB; s. 141(1) AO.'),
    };
  },
});
