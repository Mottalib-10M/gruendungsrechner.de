import { describe, it, expect } from 'vitest';
import { originesValeurs } from '../src/lib/mini-etat';
import fahrplan from '../src/lib/minis/fahrplan';

// Contournement du défaut D8 : un choix `choisir` repris de l'adresse (Fahrplan ?art=2) est « Ihre Angabe ».
describe('originesValeurs avec un choix repris de l’adresse', () => {
  it('liste le choix repris parmi les valeurs du lecteur', () => {
    const o = originesValeurs(fahrplan('de').inputs, {}, [], { art: true });
    expect(o?.siens.map((i) => i.id)).toEqual(['art']);
    expect(o?.exemples.length).toBeGreaterThan(0);
  });
});
