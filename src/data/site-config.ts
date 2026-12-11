/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://gruendungsrechner.de";
export const SITE_NAMES: Record<string, string> = {"de": "Gründungsrechner", "en": "Gründungsrechner"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "rechner";
export const LANG_TAGS: Record<string, string> = {"de": "de-DE", "en": "en-GB"};
export const OG_LOCALES: Record<string, string> = {"de": "de_DE", "en": "en_GB"};
export const LOCALE_TAG = 'de-DE';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"de": "Herausgeber unabhängiger Rechner zur Unternehmensgründung in Deutschland, Österreich und der Schweiz: Gewerbeanmeldung nach Stadt, Notar- und Registerkosten für UG, GmbH, Einzelfirma und GesbR, Stammkapital und Auflösung", "en": "Publisher of independent calculators for starting a business in Germany, Austria and Switzerland: trade registration fees by city, notary and register costs for UG, GmbH, sole traders and partnerships, share capital and winding up"};
export const AUTHOR_DESC: Record<string, string> = {"de": "Radif Partners liest für jeden Rechner die Gebührentabelle selbst: Handelsregistergebührenverordnung und GNotKG auf gesetze-im-internet.de, die Gebührenseiten der Gewerbeämter, die Beitragsordnungen der IHK, in Österreich GmbHG, Gerichtsgebührengesetz und NeuFöG im RIS, in der Schweiz Obligationenrecht und Gebührenverordnung zum Handelsregister auf fedlex. Daraus rechnet der Browser, was Ihre Gründung kostet, wie viel Kapital Sie vor dem Eintrag einzahlen und ab wann eine Gesellschaft gelöscht werden kann. Wir gründen nicht für Sie, verkaufen kein Paket und vermitteln keinen Notar.", "en": "Radif Partners reads the fee table behind every calculator itself: the German commercial-register fee ordinance and the notary fee act on gesetze-im-internet.de, the fee pages of the trade offices, the chamber contribution rules, the Austrian GmbH act, court fee act and start-up relief act in the RIS, and the Swiss Code of Obligations and register fee ordinance on fedlex. From those your browser works out what your formation costs, how much capital you pay in before registration and when a company can be struck off. We do not form companies for you, sell no package and refer you to no notary."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"de": ["Gewerbeanmeldung nach § 14 GewO und Gebühren der Gewerbeämter", "Kleingewerbe und Kaufmannseigenschaft nach § 1 HGB", "UG und GmbH gründen: Musterprotokoll, Notar nach GNotKG, Handelsregistergebühren", "Stammkapital und Mindesteinzahlung in Deutschland, Österreich und der Schweiz", "Freiberufler und Fragebogen zur steuerlichen Erfassung", "GbR und eingetragene GbR nach dem MoPeG", "GmbH-Gründung in Österreich, vereinfachte Gründung und NeuFöG", "Einzelfirma und GmbH in der Schweiz", "Auflösung und Liquidation einer GmbH"], "en": ["German trade registration (s. 14 GewO) and city fees", "Small businesses and merchant status under the German Commercial Code", "Forming a UG or GmbH: model protocol, notary and register fees", "Share capital and minimum payment in Germany, Austria and Switzerland", "Freelancers and the German tax registration questionnaire", "Civil-law partnerships after the MoPeG reform", "Forming a GmbH in Austria, simplified formation and start-up relief", "Sole proprietorships and GmbHs in Switzerland", "Dissolving and liquidating a GmbH"]};
export const CONTACT_EMAIL = "kontakt@gruendungsrechner.de";
export const THEME_COLOR = '#7A4E00';
export const LOGO_SYMBOL = 'GR';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-RL9W4X2RML';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkoznw2ob5';
export const INDEXNOW_KEY = '93c072fd3035802fdfee54c7cfbf87a7';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Frankreich / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "USt-IdNr.",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
