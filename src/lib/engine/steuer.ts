/** Holding (Dividende in der Kapitalgesellschaft vs. privat) und Hauptberuflichkeit in der Krankenversicherung. */
import { DE, r2 } from './params';

const S = DE.steuer;
/**
 * Steuer auf eine Dividende, die eine Holding-GmbH erhält (§ 8b Abs. 1, 4, 5 KStG; § 9 Nr. 2a, § 8 Nr. 5 GewStG),
 * verglichen mit dem Zufluss beim Gesellschafter privat (Abgeltungsteuer § 32d EStG + Soli). Ohne Kirchensteuer.
 */
export function holding(dividende: number, hebesatzProzent: number, beteiligung: number) {
  const d = Math.max(0, dividende), h = Math.max(S.hebesatzMin, hebesatzProzent) / 100;
  const kstBasis = beteiligung >= S.schachtelKst ? d * S.nichtAbziehbar : d; // Streubesitz < 10 %: voll steuerpflichtig
  const gewBasis = beteiligung >= S.schachtelGewst ? d * S.nichtAbziehbar : d; // < 15 % zu Beginn des Jahres: Hinzurechnung
  const kst = r2(kstBasis * S.kst), soli = r2(kst * S.soli), gewst = r2(gewBasis * S.gewstMesszahl * h);
  const inHolding = r2(kst + soli + gewst);
  const abgeltung = r2(d * S.abgeltung), soliPrivat = r2(abgeltung * S.soli), privat = r2(abgeltung + soliPrivat);
  return { kstBasis, gewBasis, kst, soli, gewst, inHolding, quoteHolding: d ? inHolding / d : 0, privat, quotePrivat: d ? privat / d : 0, vorteil: r2(privat - inHolding) };
}

/**
 * Hauptberuflich selbstständig in der GKV? § 5 Abs. 5 SGB V und Grundsätzliche Hinweise des GKV-Spitzenverbands
 * vom 20.3.2019 (Grundannahmen nach Stunden und Einkommen, Anteile der monatlichen Bezugsgröße).
 */
export type Hauptberuf = 'ja' | 'nein' | 'pruefung' | 'vermutung';
export function hauptberuflich(e: { stundenSelbst: number; einkommenSelbstMonat: number; stundenJob: number; lohnMonat: number; vollzeitJob: boolean; mitarbeiter: boolean; jahr?: number }) {
  // Bezugsgröße des gewählten Jahres : 2026 par défaut, 2027 dès jahr >= 2027 (SVBezGrV 2027, § 1).
  const G = DE.gkv, bg = (e.jahr ?? 2026) >= 2027 ? G.bezugsgroesseMonat2027 : G.bezugsgroesseMonat;
  if (e.mitarbeiter) return { ergebnis: 'vermutung' as Hauptberuf, grund: 'mitarbeiter' as const, grenze: 0 };
  const hatJob = e.vollzeitJob || e.stundenJob > 0;
  if (hatJob) {
    if (e.vollzeitJob) return { ergebnis: 'nein' as Hauptberuf, grund: 'vollzeit' as const, grenze: 0 };
    if (e.stundenJob > G.stundenHalbtags && e.lohnMonat > bg * G.anteilLohn) return { ergebnis: 'nein' as Hauptberuf, grund: 'jobUeber20' as const, grenze: r2(bg * G.anteilLohn) };
    if (e.stundenJob <= G.stundenHalbtags && e.lohnMonat <= bg * G.anteilLohn) return { ergebnis: 'ja' as Hauptberuf, grund: 'jobKlein' as const, grenze: r2(bg * G.anteilLohn) };
    return { ergebnis: 'pruefung' as Hauptberuf, grund: 'gemischt' as const, grenze: r2(bg * G.anteilLohn) };
  }
  const anteil = e.stundenSelbst > G.stundenVoll ? G.anteilUeber30 : e.stundenSelbst > G.stundenHalbtags ? G.anteil20bis30 : G.anteilBis20;
  const grenze = r2(bg * anteil);
  const ueber = e.einkommenSelbstMonat > grenze;
  return { ergebnis: (ueber ? 'ja' : 'nein') as Hauptberuf, grund: (e.stundenSelbst > G.stundenVoll ? 'ueber30' : e.stundenSelbst > G.stundenHalbtags ? 'zwischen' : 'bis20') as 'ueber30' | 'zwischen' | 'bis20', grenze };
}
