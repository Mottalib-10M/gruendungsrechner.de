/** Page schweizer-gmbh-gruenden : acte notarié (tarif cantonal) + registre + droit d'émission. Montants en CHF. */
import { chGruendung, kantonAusIndex, CH } from '../engine';
import { T, chf, spanne, type L, EX } from './_kit';
import { kantonOpts } from './_opts';
import { pfad } from './_schritte';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet Ihre GmbH oder AG in der Schweiz?', 'What will your GmbH or AG cost in Switzerland?'),
  cta: T(l, 'Wie viel Kapital Sie einzahlen', 'How much capital you pay in'),
  ensuite: { texte: T(l, 'Zahlen Sie die Einlagen vor der Gründung auf ein Sperrkonto ein; danach öffentliche Beurkundung beim Notar und Eintrag ins Handelsregister.', 'Pay the contributions into a blocked account before formation; then the notarial deed and the commercial register entry.'), lien: [T(l, 'Wie viel Kapital Sie einzahlen →', 'How much capital you pay in →'), pfad(l, 'stammkapital-gmbh', 'gmbh-share-capital-payment', 'land=3')] },
  exemple: (v) => T(l, `Beispiel: ${chf(v.kapital, l)} Kapital`, `Example: ${chf(v.kapital, l)} capital`),
  inputs: [
    { id: 'form', label: T(l, 'Rechtsform', 'Legal form'), def: 0, choisir: T(l, 'Rechtsform wählen', 'Choose a legal form'), options: [{ value: '1', label: 'GmbH' }, { value: '2', label: 'AG' }] },
    { id: 'kapital', label: T(l, 'Stamm- oder Aktienkapital', 'Share capital'), def: EX.kapitalCH, unit: 'CHF', max: 1000000000 },
    { id: 'kanton', label: T(l, 'Kanton', 'Canton'), def: 0, choisir: T(l, 'Kanton wählen', 'Choose a canton'), options: kantonOpts() },
  ],
  run: (v) => {
    const k = kantonAusIndex(v.kanton) ?? 'zh', form = v.form === 2 ? 'ag' : 'gmbh';
    const g = chGruendung(form, v.kapital, k);
    return {
      head: [T(l, `Gründungskosten (${CH.notar[k].name})`, `Formation costs (${CH.notar[k].name})`), g.summe ? spanne(g.summe, l, 'chf') : T(l, 'Notartarif nicht gelesen', 'notary tariff not read')],
      rows: [
        [T(l, 'Öffentliche Beurkundung (kantonaler Tarif)', 'Notarial deed (cantonal tariff)'), spanne(g.notar, l, 'chf')],
        [T(l, 'Handelsregister (Eintragung)', 'Commercial register (entry)'), chf(g.hr, l)],
        [T(l, 'Emissionsabgabe', 'Stamp duty on issue'), chf(g.emission, l)],
        [T(l, 'Vor dem Eintrag einzuzahlen', 'To pay in before registration'), chf(g.einzahlung, l)],
      ],
      alert: !g.zulaessig ? T(l, `Mindestkapital ${form === 'ag' ? 'AG' : 'GmbH'}: ${chf(g.min, l)}.`, `Minimum capital for ${form === 'ag' ? 'an AG' : 'a GmbH'}: ${chf(g.min, l)}.`) : !g.notar ? T(l, 'Für dieses Kapital haben wir den Tarif des Kantons nicht gelesen.', 'We have not read the cantonal tariff for this capital.') : undefined,
      note: T(l, 'Notar ohne Mehrwertsteuer und Auslagen. Die Veröffentlichung im SHAB ist in der Registergebühr enthalten.', 'Notary excluding VAT and expenses. Publication in the Swiss commercial gazette is included in the register fee.'),
      sources: T(l, 'OR Art. 621, 632, 773, 777, 777c; GebV-HReg Anhang; StG Art. 6 Abs. 1 Bst. h, Art. 8; kantonale Notariatstarife ZH, BE, BS, ZG.', 'CO arts. 621, 632, 773, 777, 777c; register fee ordinance annex; Stamp Duty Act arts. 6, 8; cantonal notary tariffs.'),
    };
  },
});
