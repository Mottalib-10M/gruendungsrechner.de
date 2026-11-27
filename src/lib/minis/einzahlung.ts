/** Page stammkapital-gmbh : versement minimal avant l'inscription, DE / AT / CH. */
import { mindestEinzahlung, mindestkapital, landAusIndex } from '../engine';
import { T, eur, chf, type L } from './_kit';
import { landOpts } from './_opts';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wie viel Stammkapital zahlen Sie vor dem Eintrag ein?', 'How much share capital do you pay in before registration?'),
  cta: T(l, 'Gründungskosten der GmbH', 'GmbH formation costs'),
  ensuite: { texte: T(l, 'Zahlen Sie diesen Betrag ein, bevor die Gesellschaft zum Register angemeldet wird.', 'Pay in this amount before the company is filed for registration.') },
  exemple: (v) => T(l, `Beispiel: Mindestkapital, ${v.gesellschafter} Gesellschafterin`, `Example: minimum capital, ${v.gesellschafter} shareholder`),
  inputs: [
    { id: 'land', label: T(l, 'Land', 'Country'), def: 0, choisir: T(l, 'Land wählen', 'Choose a country'), options: landOpts(l) },
    { id: 'kapital', label: T(l, 'Stammkapital (0 = Mindestkapital)', 'Share capital (0 = legal minimum)'), def: 0, max: 100000000 },
    { id: 'gesellschafter', label: T(l, 'Gesellschafter mit gleichen Anteilen', 'Shareholders with equal stakes'), def: 1, max: 50 },
  ],
  run: (v) => {
    const land = landAusIndex(v.land), min = mindestkapital(land), kap = v.kapital > 0 ? v.kapital : min;
    const e = mindestEinzahlung(land, kap, v.gesellschafter), f = (x: number) => (land === 'ch' ? chf(x, l) : eur(x, l));
    return {
      head: [T(l, 'Mindestens einzuzahlen', 'Minimum to pay in'), f(e.gesamt)],
      rows: [
        [T(l, 'Gesetzliches Mindestkapital', 'Legal minimum capital'), f(min)],
        [T(l, 'je Gesellschafter', 'per shareholder'), f(e.jeAnteil)],
        [T(l, 'Später einforderbar', 'Can be called in later'), f(Math.max(0, kap - e.gesamt))],
      ],
      alert: !e.zulaessig ? T(l, `Unter dem Mindestkapital von ${f(min)} ist keine GmbH möglich${land === 'de' ? ' (in Deutschland: UG, voll einzahlen)' : ''}.`, `Below the minimum of ${f(min)} no GmbH is possible${land === 'de' ? ' (in Germany: a UG, paid in full)' : ''}.`) : e.aufstockung > 0 ? T(l, `Ein Viertel je Anteil reicht nicht: insgesamt muss die gesetzliche Untergrenze erreicht sein (${f(e.gesamt)}).`, `A quarter per share is not enough: the total must reach the statutory floor (${f(e.gesamt)}).`) : undefined,
      note: land === 'ch' ? T(l, 'Schweiz: volle Liberierung auf ein Sperrkonto, frei nach dem Eintrag.', 'Switzerland: paid in full to a blocked account, released after registration.') : undefined,
      sources: T(l, 'DE: §§ 5, 7 Abs. 2 GmbHG; AT: §§ 6, 10 GmbHG; CH: Art. 773, 777c OR.', 'DE: ss. 5, 7(2) GmbHG; AT: ss. 6, 10 GmbHG; CH: arts. 773, 777c OR.'),
    };
  },
});
