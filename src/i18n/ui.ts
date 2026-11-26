import type { Locale } from './routes';
const de = {
  updatedOn: 'Aktualisiert am', editorialPolicy: 'Redaktionsgrundsätze', contactLabel: 'Kontakt', reviewedBy: 'Geprüft von',
  skipToContent: 'Zum Inhalt', mainNav: 'Hauptnavigation', breadcrumbLabel: 'Brotkrumen', breadcrumbHome: 'Start', menuOpen: 'Menü öffnen',
  faqTitle: 'Häufige Fragen', relatedCalculators: 'Passende Seiten und Rechner', sourcesTitle: 'Quellen', writtenBy: 'Geschrieben von',
  asOf: 'Werte für', lastUpdated: 'Werte geprüft am', footerValidated: 'Quellen: Gesetzestexte auf gesetze-im-internet.de, im österreichischen RIS und auf fedlex, Gebührenseiten der Städte und Kammern, auf jeder Seite zitiert', footerBrowser: 'Ohne Konto · keine E-Mail, keine Telefonnummer · Ergebnis sofort · kostenlos',
  footerDisclaimer: 'Unabhängige Website von Radif Partners. Kein Notar, kein Rechtsanwalt, keine Behörde, keine Kammer: wir beraten nicht im Einzelfall, gründen nicht für Sie, verkaufen nichts und erhalten keine Provision. Die Rechner rechnen mit den veröffentlichten Gebühren und Werten 2026 und 2027; verbindlich sind allein die Kostenrechnung des Notars und der Gebührenbescheid von Gericht, Gewerbeamt oder Kammer. Die Ergebnisse sind Schätzungen und keine Rechtsberatung.', footerPopular: '', notFound: 'Diese Seite gibt es nicht.',
  readMore: 'Weiterlesen',
};
const en: typeof de = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on', footerValidated: 'Sources: statutes on gesetze-im-internet.de, the Austrian RIS and the Swiss fedlex, fee pages of cities and chambers, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a notary, not a lawyer, not an authority or chamber: we give no individual advice, form no companies, sell nothing and take no commission. The calculators use the published 2026 and 2027 fees and figures; only the notary’s invoice and the fee notice of the court, trade office or chamber are binding. Results are estimates and not legal advice.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : de; }
