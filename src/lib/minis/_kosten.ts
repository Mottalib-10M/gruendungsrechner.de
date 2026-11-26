/** Libellés des postes du moteur notaire/registre (fichier ignoré par le registre : préfixe « _ »). */
import type { Kosten } from '../engine/notar';
import { T, eur, type L } from './_kit';
const LIB: Record<string, [string, string]> = {
  protokollAllein: ['Musterprotokoll beurkunden (1,0)', 'Notarising the model protocol (1.0 fee)'],
  protokoll: ['Musterprotokoll beurkunden (2,0)', 'Notarising the model protocol (2.0 fee)'],
  satzungAllein: ['Satzung und Geschäftsführerbestellung beurkunden', 'Notarising articles and director appointment'],
  satzung: ['Gesellschaftsvertrag und Geschäftsführerbestellung beurkunden', 'Notarising articles and director appointment'],
  liste: ['Gesellschafterliste (Vollzug)', 'Shareholder list (completion fee)'],
  videoBeurkundung: ['Videoverfahren der Bundesnotarkammer', 'Federal notary video system'],
  videoBeglaubigung: ['Video-Beglaubigung der Anmeldung', 'Video certification of the filing'],
  postGruendung: ['Post- und Telekommunikationspauschale (Gründung)', 'Post and telecom flat fee (formation)'],
  anmeldung: ['Anmeldung zum Register (Entwurf, Beglaubigung inklusive)', 'Register filing (draft, certification included)'],
  xml: ['XML-Daten für das Registergericht', 'XML data for the register court'],
  postAnmeldung: ['Post- und Telekommunikationspauschale (Anmeldung)', 'Post and telecom flat fee (filing)'],
  eintragGmbh: ['Eintragung UG/GmbH', 'Registering the UG/GmbH'],
  eintragSach: ['Eintragung mit Sacheinlage', 'Registration with contribution in kind'],
  eintragEk: ['Eintragung Einzelkaufmann', 'Registering a sole merchant'],
  eintragGesellschaft: ['Eintragung der Gesellschaft', 'Registering the partnership'],
  bereitstellung: ['Bereitstellung zum Abruf (ein Drittel)', 'Making data available online (one third)'],
  tatsacheGmbh: ['Eintragung einer Tatsache', 'Registering one fact'],
  weitereTatsache: ['Weitere Tatsache derselben Anmeldung', 'Each further fact, same filing'],
  ohneBedeutung: ['Tatsache ohne wirtschaftliche Bedeutung', 'Fact without economic significance'],
  tatsacheEk: ['Eintragung einer Tatsache, Einzelkaufmann', 'Registering one fact, sole merchant'],
  prokura: ['Eintragung der Prokura', 'Registering the power of attorney'],
};
export const lib = (k: string, l: L) => T(l, ...(LIB[k] ?? [k, k]) as [string, string]);
/** Lignes de détail : chaque poste du notaire, la TVA, chaque poste du registre. */
export function postenRows(k: Kosten, l: L): Array<[string, string]> {
  return [
    ...k.notar.map((p) => [lib(p.key, l), eur(p.betrag, l, 2)] as [string, string]),
    [T(l, 'Umsatzsteuer auf die Notarkosten (19 %)', 'VAT on the notary costs (19%)'), eur(k.ust, l, 2)],
    ...k.register.map((p) => [lib(p.key, l), eur(p.betrag, l, 2)] as [string, string]),
  ];
}
export const kurzRows = (k: Kosten, l: L): Array<[string, string]> => [
  [T(l, 'Notar (mit Umsatzsteuer)', 'Notary (including VAT)'), eur(k.notarBrutto, l, 2)],
  [T(l, 'Registergericht', 'Register court'), eur(k.registerSumme, l, 2)],
];
export const quellenNotar = (l: L) => T(l, 'GNotKG §§ 34, 92, 94, 105 bis 107 und Kostenverzeichnis; HRegGebV, Gebührenverzeichnis; Stand 26.11.2026, für 2027 keine Änderung veröffentlicht.', 'GNotKG ss. 34, 92, 94, 105 to 107 and cost schedule; HRegGebV fee schedule; as of 26 Nov 2026, no change published for 2027.');
