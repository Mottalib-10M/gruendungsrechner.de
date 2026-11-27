import { route, type Locale } from './routes';
import { pageById } from '../lib/guides';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  de: { home: 'Gründungs-Wegweiser', method: 'Methode und Quellen', about: 'Über uns', widget: 'Rechner einbinden', contact: 'Kontakt', editorial: 'Redaktionsgrundsätze', privacy: 'Datenschutz', terms: 'Impressum', cookies: 'Cookies' },
  en: { home: 'Start-up guide', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu par situation (trame 2026-11-25, §17.9) : ≤ 7 entrées de premier niveau, ≤ 7 liens par rubrique, une ligne `sub`.
// Libellés courts : l'en-tête doit tenir à 1 024 px (brief de construction rapide, point 7).
const SITUATIONS: Array<{ de: [string, string]; en: [string, string]; ids: string[] }> = [
  { de: ['Gewerbe', 'Anmelden, Kosten, Ummelden, Abmelden'], en: ['Trade', 'Register, fees, change, close'], ids: ['gewerbe-anmelden', 'kosten-gewerbeanmeldung', 'kleingewerbe-anmelden', 'gewerbeschein-beantragen', 'nebengewerbe-anmelden', 'gewerbe-ummelden', 'gewerbe-abmelden'] },
  { de: ['Erste Schritte', 'Fahrplan, Rechtsform, Finanzamt'], en: ['Getting started', 'Timeline, legal form, tax office'], ids: ['selbststaendig-machen', 'firma-gruenden', 'freiberufler-anmelden', 'kleinunternehmer-anmelden', 'nebenberuflich-selbststaendig', 'einzelunternehmen-gruenden', 'gbr-gruenden'] },
  { de: ['UG & GmbH', 'Kosten, Kapital, Rücklage'], en: ['UG & GmbH', 'Costs, capital, reserve'], ids: ['ug-gruendung-kosten', 'gmbh-gruendung-kosten', 'ug-gruenden', 'gmbh-gruenden', 'stammkapital-gmbh'] },
  { de: ['Später', 'Register, Holding, Auflösung'], en: ['Later on', 'Register, holding, winding up'], ids: ['handelsregistereintrag', 'holding-gruenden', 'gmbh-aufloesen'] },
  { de: ['AT & CH', 'Österreich und Schweiz'], en: ['Austria & Switzerland', 'GmbH, partnership, sole trader'], ids: ['gmbh-gruenden-oesterreich', 'gesbr-gruenden', 'schweizer-gmbh-gruenden', 'einzelfirma-gruenden-schweiz'] },
];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUATIONS.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: c.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) }));
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'de' ? 'Die Website' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Pas de choix d'État : le pays (DE, AT, CH) se choisit dans les outils (trame : `navChoix` facultatif). */
export const navChoix = undefined;
