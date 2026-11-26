/** Listes partagées par plusieurs outils (fichier ignoré par le registre : préfixe « _ »). */
import { STAEDTE, KAMMERN, KANTONE, DE, CH } from '../engine/params';
import { T, type L } from './_kit';
export const stadtOpts = () => STAEDTE.map((s, i) => ({ value: String(i + 1), label: DE.gewerbe.staedte[s].name }));
export const kammerOpts = () => KAMMERN.map((k, i) => ({ value: String(i + 1), label: DE.ihk.kammern[k].name }));
export const kantonOpts = () => KANTONE.map((k, i) => ({ value: String(i + 1), label: CH.notar[k].name }));
export const landOpts = (l: L) => [{ value: '1', label: T(l, 'Deutschland', 'Germany') }, { value: '2', label: T(l, 'Österreich', 'Austria') }, { value: '3', label: T(l, 'Schweiz', 'Switzerland') }];
