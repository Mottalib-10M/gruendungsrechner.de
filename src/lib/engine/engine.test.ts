/** Moteur testé (RECETTE §17.4) : chaque cas recalculé à la main depuis le texte de loi cité. */
import { describe, it, expect } from 'vitest';
import * as M from './index';

describe('Tabelle B (§ 34 Abs. 2 GNotKG)', () => {
  it('Stützwerte', () => {
    expect(M.tabelleB(500)).toBe(15);
    expect(M.tabelleB(1000)).toBe(19);
    expect(M.tabelleB(25000)).toBe(115);
    expect(M.tabelleB(30000)).toBe(125);
    expect(M.tabelleB(45000)).toBe(155);
    expect(M.tabelleB(60000)).toBe(192);
    expect(M.tabelleB(1000000)).toBe(1735);
  });
  it('Mindestgebühr 15 €', () => { expect(M.gebuehr(0.2, 1000)).toBe(15); });
});

describe('UG/GmbH gründen', () => {
  it('UG, Musterprotokoll, eine Gesellschafterin, 1.000 €: kein Mindestwert (§ 105 Abs. 6, § 107 Abs. 1 S. 2)', () => {
    const k = M.gruendungKapGes({ kapital: 1000, gesellschafter: 1, muster: true });
    expect(k.wertVertrag).toBe(1000);
    expect(k.notar.find((p) => p.key === 'protokollAllein')!.betrag).toBe(60); // 1,0 × 19 € → Mindestgebühr 60 €
    expect(k.notar.find((p) => p.key === 'anmeldung')!.betrag).toBe(30);
    expect(k.notar.find((p) => p.key === 'xml')!.betrag).toBe(15);
    expect(k.notarNetto).toBe(126); // 60 + 12 Post + 30 + 15 + 9 Post
    expect(k.ust).toBe(23.94);
    expect(k.registerSumme).toBe(300);
    expect(k.gesamt).toBe(449.94);
  });
  it('GmbH 25.000 €, eigene Satzung, allein: Erklärung 1,0 + Beschluss 2,0, gedeckelt (§ 94)', () => {
    const k = M.gruendungKapGes({ kapital: 25000, gesellschafter: 1, muster: false });
    expect(k.wertVertrag).toBe(30000);
    expect(k.notar.find((p) => p.key === 'satzungAllein')!.betrag).toBe(375); // min(125 + 250, 2,0 × 192)
    expect(k.notar.find((p) => p.key === 'liste')!.betrag).toBe(96); // 0,5 × 192
    expect(k.notar.find((p) => p.key === 'anmeldung')!.betrag).toBe(62.5);
    expect(k.notarNetto).toBe(596); // 375 + 96 + 20 Post + 62,50 + 25 + 17,50 Post
  });
  it('zwei Gesellschafter, eigene Satzung: 2,0 aus der Summe', () => {
    const k = M.gruendungKapGes({ kapital: 25000, gesellschafter: 2, muster: false });
    expect(k.notar.find((p) => p.key === 'satzung')!.betrag).toBe(384);
  });
  it('Sachgründung: kein Musterprotokoll, Register 360 € + 120 €', () => {
    const k = M.gruendungKapGes({ kapital: 25000, gesellschafter: 1, muster: true, sach: true });
    expect(k.muster).toBe(false);
    expect(k.registerSumme).toBe(480);
  });
  it('vier Gesellschafter: Musterprotokoll ausgeschlossen', () => { expect(M.musterMoeglich(4)).toBe(false); });
});

describe('e.K., eGbR, spätere Eintragung', () => {
  it('e.K.: 62,50 + 25 + 17,50 netto, Register 140 €', () => {
    const k = M.eintragungEk();
    expect(k.notarNetto).toBe(105);
    expect(k.registerSumme).toBe(140);
  });
  it('eGbR mit zwei Gesellschaftern: Wert 45.000 €', () => {
    expect(M.wertPersonengesellschaft(2)).toBe(45000);
    expect(M.wertPersonengesellschaft(4)).toBe(75000);
    expect(M.eintragungPersGes(2).registerSumme).toBe(200);
    expect(M.eintragungPersGes(5).registerSumme).toBe(360); // 150 + 2 × 60 = 270, + 90
  });
  it('Erlöschen der Firma e.K.: keine Registergebühr', () => { expect(M.spaetereEintragung('ekLoeschung').registerSumme).toBe(0); });
  it('GF-Wechsel: 105 + 60 + ein Drittel', () => { expect(M.spaetereEintragung('gf').registerSumme).toBe(220); });
});

describe('Gewerbe', () => {
  it('Köln: 26 € je Person, 33 € juristische Person + 13 € je weiterem Vertreter', () => {
    expect(M.anmeldeGebuehr('koeln', 'person')).toEqual([26, 26]);
    expect(M.anmeldeGebuehr('koeln', 'jp', 1, 2)).toEqual([46, 46]);
  });
  it('Hamburg: Einzelunternehmen nicht veröffentlicht → null', () => { expect(M.anmeldeGebuehr('hamburg', 'person')).toBeNull(); });
  it('Hamburg: Ummeldung und Abmeldung nicht auf der gelesenen Seite → null', () => { expect(M.ummeldeGebuehr('hamburg')).toBeNull(); expect(M.abmeldeGebuehr('hamburg')).toBeNull(); });
  it('IHK Köln, im Handelsregister: drei Stufen 155 / 185 / 215', () => { expect([20000, 50000, 150000].map((g) => M.ihkBeitrag('koeln', g, true, 5, false).grund)).toEqual([155, 185, 215]); });
  it('freier Beruf nicht anzeigepflichtig', () => { expect(M.anzeigepflichtig('freiberuf')).toBe(false); expect(M.anzeigepflichtig('online')).toBe(true); });
  it('IHK: Kleingewerbe bis 5.200 € frei, Gründer Jahre 1-2 frei, 3-4 ohne Umlage', () => {
    expect(M.ihkBeitrag('muenchen', 5200, false, 5, false).summe).toBe(0);
    expect(M.ihkBeitrag('muenchen', 20000, false, 1, true).summe).toBe(0);
    expect(M.ihkBeitrag('muenchen', 20000, false, 3, true)).toMatchObject({ grund: 40, umlage: 0 });
    expect(M.ihkBeitrag('muenchen', 30000, false, 5, false).umlage).toBe(17.15); // (30.000 − 15.340) × 0,117 %
  });
});

describe('Kapital', () => {
  it('DE: 25.000 € allein → 12.500 € (Hälfte des Mindestkapitals)', () => { expect(M.mindestEinzahlung('de', 25000, 1).gesamt).toBe(12500); });
  it('DE: 100.000 € → ein Viertel', () => { expect(M.mindestEinzahlung('de', 100000, 2).gesamt).toBe(25000); });
  it('AT: 10.000 € → 5.000 € bar', () => { expect(M.mindestEinzahlung('at', 10000, 1).gesamt).toBe(5000); });
  it('CH: voll', () => { expect(M.mindestEinzahlung('ch', 20000, 2).gesamt).toBe(20000); });
  it('UG: 1.000 € Start, 20.000 € Überschuss → 5 Jahre', () => { expect(M.ugRuecklage(1000, 20000).jahreBisZiel).toBe(5); });
  it('Sperrjahr DE ab 15.3.2027 → Verteilung ab 16.3.2028; AT 3 Monate', () => {
    expect(M.sperrfrist('de', '2027-03-15').ab).toBe('2028-03-16');
    expect(M.sperrfrist('at', '2027-11-30').ab).toBe('2028-03-01');
  });
  it('Monatsfrist: 31.1. → 28.2.', () => { expect(M.fristEnde('2027-01-31', 1)).toBe('2027-02-28'); });
});

describe('Holding und GKV', () => {
  it('100.000 € Dividende, Hebesatz 400 %, 100 %: 5 % steuerpflichtig', () => {
    const h = M.holding(100000, 400, 1);
    expect(h.kst).toBe(750); expect(h.soli).toBe(41.25); expect(h.gewst).toBe(700);
    expect(h.inHolding).toBe(1491.25); expect(h.privat).toBe(26375);
  });
  it('Beteiligung 12 %: KSt 5 %, GewSt voll', () => { expect(M.holding(100000, 400, 0.12).gewBasis).toBe(100000); });
  it('GKV: Job 30 h und 3.000 € → nicht hauptberuflich; nur selbst 25 h und 2.500 € → hauptberuflich', () => {
    expect(M.hauptberuflich({ stundenSelbst: 10, einkommenSelbstMonat: 800, stundenJob: 30, lohnMonat: 3000, vollzeitJob: false, mitarbeiter: false }).ergebnis).toBe('nein');
    expect(M.hauptberuflich({ stundenSelbst: 25, einkommenSelbstMonat: 2500, stundenJob: 0, lohnMonat: 0, vollzeitJob: false, mitarbeiter: false }).ergebnis).toBe('ja');
    // Bezugsgröße 2027 (SVBezGrV 2027, § 1) : 4 130 € → Lohngrenze 2 065 €, 2026 : 3 955 € → 1 977,50 €
    expect(M.hauptberuflich({ stundenSelbst: 10, einkommenSelbstMonat: 0, stundenJob: 25, lohnMonat: 2000, vollzeitJob: false, mitarbeiter: false }).grenze).toBe(1977.5);
    expect(M.hauptberuflich({ stundenSelbst: 10, einkommenSelbstMonat: 0, stundenJob: 25, lohnMonat: 2000, vollzeitJob: false, mitarbeiter: false, jahr: 2027 })).toMatchObject({ ergebnis: 'pruefung', grenze: 2065 });
  });
});

describe('Österreich und Schweiz', () => {
  it('AT GmbH: 475 + 47, mit NeuFöG 47, Papier + 24', () => {
    expect(M.atGmbh({ neufoeg: false, elektronisch: true }).firmenbuch).toBe(522);
    expect(M.atGmbh({ neufoeg: true, elektronisch: false }).firmenbuch).toBe(0);
  });
  it('CH: ZH 20.000 → 500 CHF Notar; BS 200.000 → 2.240; Emissionsabgabe erst über 1 Mio.', () => {
    expect(M.notarCh('zh', 20000)).toEqual([500, 500]);
    expect(M.notarCh('bs', 200000)).toEqual([2240, 2240]);
    expect(M.chGruendung('ag', 1500000, 'zg').emission).toBe(5000);
    expect(M.notarCh('be', 500000)).toBeNull();
  });
  it('Einzelfirma: Eintragungspflicht ab 100.000 CHF, nicht für freie Berufe', () => {
    expect(M.einzelfirma(100000, false).hrPflicht).toBe(true);
    expect(M.einzelfirma(100000, true).hrPflicht).toBe(false);
  });
});
