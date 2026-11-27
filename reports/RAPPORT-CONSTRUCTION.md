# Rapport de construction — gruendungsrechner.de (site n° 14, DE AT CH, de + en) — 2026-11-26

## État
- Domaine préféré : **gruendungsrechner.de** ; autres : gruendungsrechner.com, firmenstartrechner.de (voir `DOMAINES.md`). Rien acheté.
- 74 pages construites (relues le 2026-11-26 au soir, voir la section « Relecture » en bas) : 26 pages de contenu + accueil, en de et en, plus les pages de service (Über uns, Kontakt, Impressum, Datenschutz, Cookies, Redaktionsgrundsätze, Methode, Widget) et 2 pages embed (noindex).
- 27 minis (simulateurs) dans `src/lib/minis/`, tous avec `data-exemple` ou `data-attente`, un seul personnage (`params.exemple`).
- Menu : 5 rubriques (Gewerbe, Start, UG & GmbH, Später, AT & CH).
- Favicon/logo propres (§19.1) : diagonale noir/rouge plein cadre, flèche montante or ; copie octet pour octet dans `_trame/icones-propres/gruendungsrechner.de.svg`. La ligne du registre `icones-drapeau.txt` existe (`gruendungsrechner.de de GR`), écrite par new-site.py ; je ne l'ai pas éditée à la main (le §19.1 demande `<domaine> <pays> propre` : à mettre à jour par l'outil ou l'éditeur).
- Contrôles : build 74 pages sans erreur ; vitest 8 fichiers, 226 tests verts ; check:statique code 0 (check-motcle 0/54, check-regles 0 KO, plus proche accueil 44 %).

## Paramètres (src/data/params-2026.json, lus le 2026-11-26)
Sourcés et lus : GNotKG (Tabelle B, §§ 105-107, 92, KV), HRegGebV, GmbHG, HGB, BGB §§ 187/188, 707a, GewO, IHKG § 3 + Beitragsordnungen lues (IHK München, Frankfurt, Köln — Köln en spanne pour les inscrits au HR ; IHK Berlin non lue), Gewerbeämter lus (Berlin, Hamburg partiel, München, Köln, Stuttgart, Leipzig), KStG/SolZG/GewStG/§ 8b, AT : GGG TP 10 (depuis 1.8.2026), NeuFöG, GmbHG AT, KStG § 24 ; CH : OR, GebV-HReg, StG, MWSTG, AHV, tarifs notariaux ZH, ZG, BS, BE (BE seulement jusqu'au plafond lu).

À relire / non lus (non affichés ou marqués) :
- Gewerbeanmeldung Frankfurt (403), Hannover, Dresden, Düsseldorf : non lues, non affichées ; Hamburg ne publie pas de montant pour l'Einzelunternehmen.
- IHK 2027 et Bezugsgröße 2027 : non publiées, non utilisées.
- Hinweise GKV-Spitzenverband 20.3.2019 : lues sur une copie (site d'une caisse), marqué.
- AT : honoraires de notaire, coûts de radiation, seuil § 189 UGB : non lus, non affichés. NeuFöG : la loi ne dit pas si l'Eingabengebühr tombe ; on la compte.
- CH : un site officiel donne un montant HR Einzelfirma plus élevé que la GebV-HReg ; on suit l'ordonnance.
- Coût de publication du Gläubigeraufruf (Bundesanzeiger) : non lu, signalé « non inclus ».
- Volumes de recherche : « non mesuré » (pas de Keyword Planner).

## Contournements (EUR/CHF hors `_trame`)
- CHF : `src/lib/waehrung.ts` (chf, spanne) et `H.chf` / `H.spanne(x,'chf')` dans les contenus ; `_trame` reste en EUR.
- Pré-remplissage MiniSim par URL repris du site steuern (copie locale, pas de lien).
- Contournement du contrôle « premier écran » décrit dans le code du site.

## Ce qui reste
- Achat de domaine, déploiement, DNS, Search Console : à faire par l'éditeur (interdit ici).
- Ligne registre `icones-drapeau.txt` à passer en « propre ».
- Relectures listées ci-dessus ; mise à jour 2027 dès publication (IHK, Bezugsgröße).
- Pas de check:navigateur ni captures (interdits par le brief).

## Défauts de factory rencontrés
- Aucun défaut de code `_trame` bloquant. `LANG_TAGS.en = "en-DE"` venait de mon cfg de prep (corrigé en en-GB), pas de la trame.
- Le contrôle de nombres de content.test (nombres de 3+ chiffres) signale « s. 146 » / « Art. 931 » : il faut écrire « § » ; pas de défaut, mais piège à documenter.
- Agents fork refusés (limite de 20 agents concurrents) : toutes les pages écrites par un seul agent.

---

# Relecture avant tests — 2026-11-26 (soir)

Sources relues ce jour par téléchargement direct du texte officiel (pas de recherche web, pas de mémoire). Plan de test : `reports/PLAN-TEST.md`.

## Confirmé (URL, phrase lue)
- **HRegGebV** — https://www.gesetze-im-internet.de/hreggebv/anlage.html : 1100 « eines Einzelkaufmanns » 105 € ; 1101 150 € ; 1102 60 € ; 2100 GmbH/UG 225 € ; 2101 Sacheinlage 360 € ; 2300 210 € ; 2500/2501/2502 105/60/45 € ; 4000/4001 60/45 € ; 5002 45 € ; 6000 « Bereitstellung … 1/3 der für die Eintragung … bestimmten Gebühr ».
- **GNotKG Anlage 2 (Tabelle B)** — https://www.gesetze-im-internet.de/gnotkg/anlage_2.html (Fundstelle BGBl. 2025 I Nr. 109) : 500 → 15 ; 1 000 → 19 ; 2 000 → 27 ; 5 000 → 45 ; 200 000 → 435 ; 500 000 → 935 : conforme aux paliers des paramètres. **KV** (anlage_1.html) : 21100 « 2,0 – mindestens 120,00 € », 21200 « 1,0 – mindestens 60,00 € », 24102 « 0,3 bis 0,5 – mindestens 30,00 € », 22110 0,5, 22111 0,3, 22113 « höchstens 250,00 € », 22114 « 0,2 – höchstens 125,00 € ».
- **Autriche, GGG Tarifpost 10** — https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002667 (Fassung vom 26.11.2026) : Eingabe Einzelunternehmen 24 €, OG/KG/GmbH 47 € ; Eintragung Einzelunternehmer 78 €, OG/KG 169 €, GmbH 475 € (449 € jusqu'au 31.7.2026) ; supplément papier 24 € ; autre modification des statuts 70 €.
- **Suisse, GebV-HReg, Anhang** — fedlex (URL des paramètres, `chGebv`) : « 1.1 Einzelunternehmen … Neueintragung 80.– », Löschung 30 ; 1.3 Kapitalgesellschaften « Neueintragung 420.– », statuts 200, personne 20, domicile 30, Auflösung 70, Löschung 80 ; 5.1 légalisation de signature 10–30. Art. 4 : « Auslagen sind Bestandteil der Gebühr und werden gesondert berechnet. »
- **Suisse, VSHAB Anhang 2** (`chVshab`) : « Liquidationsschuldenrufe 25 » ; « Die Gebühren für die Veröffentlichung von Handelsregistereintragungen im SHAB sind in den Handelsregistergebühren … enthalten. »
- **Tarifs notariaux** : Zürich NotGebV 4.4.3.1 « vom Kapital … 1‰ … für die übrigen Gesellschaften im Rahmen von 500–4000 » ; Zug § 18 Ziff. 11 « zwei Promille des Grundkapitals, aber mindestens 1000 und höchstens 20'000 ». Bern et Bâle-Ville : non relus ce soir (lus à la construction).
- **Villes** : Berlin (26 / 31 / 13 / 15 €), Hamburg (« pro Gesellschafter 25 Euro », Zweitschrift 15 €), München (Anmeldung « Gebührenrahmen 50 bis 60 Euro », Ummeldung 40 € https://stadt.muenchen.de/service/info/gewerbeummeldung/1063422/n0/, Abmeldung 35 € …/gewerbeabmeldung/1063435/n0/), Köln (26 / 33 / 13 €, Abmeldung « Gebührenfrei », Zweitschrift 15 €), Stuttgart (62 €), Leipzig (« 22,00 bis 112,00 € nach 10. SächsKVZ »), tarif NRW 10.1.1.1.3.1 à .3 (26 / 33 / 13 €) et 10.1.1.1.4 (15 €).
- **IHK** : München (40 / 60 ; 150 / 300 ; 0,117 %), Frankfurt (20 / 40 ; 180 / 360 ; 0,14 % ; la page à l'adresse « …-2024-… » porte bien « Bemessungsjahr … 2026 »), Köln (35 / 85 ; 0,18 %), franchise 15.340 €, créateurs 25.000 €, seuil 5.200 €.
- Bezugsgröße 2027 : `svbezgrv_2027` répond 404 sur gesetze-im-internet.de → toujours non publiée, non utilisée.

## Corrigé selon la source
1. **Autriche, NeuFöG et Eingabengebühr** : la note 8 de la Tarifpost 10 GGG dit « Die Gebühren für die Eintragungen, die unmittelbar im Zusammenhang mit der Neugründung eines Betriebs anfallen, samt der damit im Zusammenhang stehenden Eingabengebühren, sind auch dann nicht zu erheben, wenn der amtliche Vordruck … bis spätestens 14 Tage nach dem Antrag … einlangt ». L'Eingabengebühr tombe donc aussi : avec NeuFöG, Firmenbuch = 0 € (avant : 47 €). Moteur (`alpen.ts`), outil `atgmbh`, page GmbH Österreich (résumé, tableau, FAQ : la phrase « nachträglich wird nichts erstattet » est retirée, remplacée par la règle des 14 jours), FAQ de la page GesbR, page Méthode, tableau de l'accueil.
2. **IHK Köln, inscrits au registre** : trois paliers lus (155 € jusqu'à 24.500 €, 185 € jusqu'à 100.000 €, 215 € au-delà) au lieu d'une fourchette 155–215.
3. **Suisse, Einzelfirma** : la phrase « Manche Behördenseiten nennen einen höheren Betrag, weil sie Auslagen und Beglaubigungen einrechnen » (cause supposée, page non identifiée) est remplacée par ce que dit l'ordonnance : débours facturés à part (art. 4), légalisation de signature 10 à 30 CHF (Anhang 5.1). Le montant de 80 CHF reste celui de l'ordonnance.
4. **Suisse, Schuldenruf 25 CHF** : attribué à la bonne source (VSHAB, pas GebV-HReg) ; source `chVshab` ajoutée aux pages GmbH auflösen et Schweizer GmbH.
5. Intro « Kosten der Gewerbeanmeldung legt jede Stadt selbst fest » → « jedes Land oder jede Stadt » (NRW : tarif du Land).

## Retiré
- **Hamburg, Ummeldung 25 € et Abmeldung 0 €** : la page lue ne donne que « pro Gesellschafter 25 Euro » et la Zweitschrift ; aucun montant pour Ummeldung ou Abmeldung. Valeurs mises à `null`, textes des pages Ummelden / Abmelden / Kosten et Méthode ajustés.

## Toujours non lu, non affiché
- Gewerbeanmeldung Frankfurt (403), Hannover, Dresden, Düsseldorf : adresses devinées en 404/403, pas de recherche disponible. Note : le tarif NRW (26 / 33 / 13 €) vaut pour tout le Land, donc pour Düsseldorf ; non ajouté (les textes parlent de « sechs Städte » à plusieurs endroits), à décider par l'éditeur.
- IHK Berlin : non lue, non affichée. Honoraires de notaire en Autriche, coûts de radiation AT, seuil § 189 UGB : non lus, non affichés. Tarif Transparenzregister : dans les paramètres mais affiché nulle part.
- Hinweise GKV-Spitzenverband : toujours sur la copie d'une caisse (marqué).

## Boutons (avertissements « liste courte réglée d'avance »)
Passés en boutons sans valeur d'avance (`choisir`) : accueil (activité, seul/à plusieurs, responsabilité ; le pays l'était déjà), `egbr` (projet de la GbR), `gesbr` (forme), `atgmbh` (voie de création), `gewerbekosten` (qui déclare), `ihkbeitrag` (chambre), `chgmbh` (forme, canton), `fahrplan` (type d'activité). Laissés en liste, car ce ne sont pas des choix de statut : année (5 outils), année d'exercice IHK, nombre d'associés de l'UG, taux de participation de la holding (défaut = cas d'une holding). Reste 8 avertissements par langue, non bloquants.

## Phrases d'introduction (52 lues)
Corrigées : GmbH Österreich (« kostet vor allem den Notar und die Gerichtsgebühren » faux avec NeuFöG), Handelsregistereintrag (« teilen sich » ambigu), Holding (syntaxe, § 8b KStG retiré de l'intro), Kleingewerbe (§ 1 HGB retiré), Schweizer GmbH (« Stempelsteuergesetz » n'existe pas sous ce nom), Kosten Gewerbeanmeldung, deux pluriels anglais. Les autres se lisent bien et ne disent rien de faux.

## Lecture naïve du HTML (accueil + 7 pages en allemand, accueil + 6 pages en anglais)
- Accueil : « drei Fragen » au-dessus d'un outil « in vier Fragen » → quatre.
- « Motor dieser Seite / this page’s engine » (jargon, 20 endroits) → « Rechner / calculator ».
- Réponse chiffrée remontée dans l'intro, au-dessus de l'outil : UG-Kosten, GmbH-Kosten, Kosten Gewerbeanmeldung, Schweizer GmbH, Nebengewerbe (seuil d'exonération), GbR.
- Nebenberuflich : l'outil arrondissait le seuil (1.978 €) quand le texte disait 1.977,50 € → deux décimales partout.
- Holding : exemple de l'outil 50.000 € vs texte 30.000 € → même exemple (personnage du site).
- Sigles : « NeuFöG », « Mindest-KöSt », « IHK » développés dans les libellés et intros.
- Aucun reste d'un autre site (nom, monnaie, mentions légales) ; aucun lien vers steuernselbststaendige.de, companysetupcost.com ou le portefeuille.

## Contrôles
build 74 pages ; vitest 228 tests verts (2 ajoutés) ; check:statique code 0 (check-motcle 0/54, check-regles 0 KO, site le plus proche 49 %).

## Défauts de factory nouveaux
- `check-simulateurs.py` : un choix Oui/Non (valeurs 0/1) n'est jamais signalé, car la valeur « 0 » est prise pour l'option vide ; et un `choisir` Oui/Non exige de renuméroter les options (0 = vide).
- `MiniSim` : un groupe de boutons (`enBoutons`) n'affiche pas l'aide (`help`) du champ.
- `check-simulateurs.py` n'affiche que les 20 premiers avertissements (`[:20]`) : le total réel n'est pas visible.

---

# Test naïf — tour 01 (2026-11-27, reprise après coupure)

**Non validé** (`check-test-naif.py` : 2 défauts). Commit testé `a44e762`. Dossier : `reports/test-naif-2026-11-26-tour01/`.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Sabine 45 ans, Nebengewerbe München | 7 | 5 | 7 |
| 2 Jonas 24 ans, UG à deux Berlin | 8 | 7 | 7 |
| 3 Helga 61 ans, Freiberuflerin | 7 | 6 | 7 |
| Moyenne | 7,3 | 6,0 | 7,0 |

Reproches principaux : (1) le résultat du Wegweiser n'affiche aucun montant et renvoie vers une page sans prix ; (2) les démarches diffèrent entre l'accueil, le Fahrplan et la page Freiberufler (Berufsgenossenschaft et Krankenkasse absentes de l'accueil), et l'accueil ne donne aucune date ; (3) les réponses de l'accueil ne sont pas reprises sur les pages suivantes, le cas « Nebengewerbe » n'est pas proposé, et le gros titre affiche « Einzelunternehme/n » coupé. Détail ligne par ligne dans `synthese.md`. Aucune correction après le tour (consigne de l'éditeur).

Reprise : rien à refaire. Arbre propre, captures du passage du 27/11 00:39 (code 0, après le correctif captures a9fa674, code = a44e762) relues et conservées. Seuls les 3 testeurs, la synthèse et version.txt ont été faits.

Défaut de factory vu : `check-layout` ne contrôle pas les pages aux replis ouverts. En « -replis », les URL de source (Kosten Gewerbeanmeldung) et la liste des métiers (Freiberufler) débordent en largeur.

---

# Portage du correctif D (factory du 27/11) — 2026-11-27

État : portage commité (963636d), plan de test (74c642b), passage navigateur + captures code 0, tour 02 fait. **Non validé** (check-test-naif : Facilité 6,7 < 7). Arrêt : aucune correction après le tour (brief).

## Fichiers de trame
- Fusion trois voies (base `banc-D/_trame` 6bc88c2) : `MiniSim.tsx` (5 conflits : `cta` du site gardé, couleurs navy-700 du site gardées, reste = trame), `NumberField.tsx` (2 : `placeholder` du site gardé + `margeUnite`), `mini-specs.ts` (1 : getSpec du site + cache `DEJA`), `kit.tsx`, `format.ts` (sans conflit).
- Copiés (identiques à la base ou nouveaux) : `mini-etat.ts`, `mini-types.ts`, `libelles-trame.ts`, `MiniSimAutonome.tsx`, `Exemple.astro`, tests 25 et 27, 13 scripts (dont `check-charte.py`, `check-reste-autre-site.py`, `onglet-neuf.mjs`) ; `package.json` : 3 contrôles ajoutés à `check:statique`.
- Correctif C : déjà présent (77d1d66).

## Specs et pages
- `ensuite` sur les 27 specs (aucun `sansEnsuite`), texte tiré de ce que le site affichait déjà avec sa source (§ 14 GewO, § 138 AO / ELSTER, § 192 SGB VII, §§ 5a, 7 GmbHG, GGG TP 10 Anm. 8, OR, Gewerbeanzeigeverordnung) ; étapes propres à la réponse pour anzeigepflicht, erlaubnis, kaufmann, rechtsform, ugodergmbh, freiberuf, fahrplan, gesbr.
- `reponse` (verdict en gros, ligne secondaire) : wegweiser, anzeigepflicht, erlaubnis, einzelfirma, freiberuf, hauptberuflich, kaufmann, rechtsform, ugodergmbh, ummeldung.
- `decisif` : hauptberuflich.mitarbeiter. `dateExemple` : aucun (toutes les dates d'exemple sont futures : 1.3.2027 etc.). `<Exemple>` : sans objet (aucun texte d'exemple sous un outil ; `sousOutil` inutilisé, le corps est déjà replié).
- Reproches du tour 01 traités :
  1. Wegweiser : montant dans chaque résultat, tiré des paramètres (Gewerbeanmeldung min-max des villes lues, Notar + Register de l'UG par le moteur, Firmenbuch AT, HR CH) ; liens qui reprennent les réponses par l'adresse (`?form=`, `?gesellschafter=`, `?art=`).
  2. Une seule liste de démarches DE (`src/lib/minis/_schritte.ts`) : accueil, Fahrplan et Freiberufler (Gewerbeamt, Finanzamt, Berufsgenossenschaft, Krankenkasse, Kammer).
  3. Question « Neben einem Job? » (DE, sans responsabilité limitée, hors Freier Beruf) → « Nebengewerbe (Einzelunternehmen) », IHK 0 € jusqu'à 5.200 € de gain, lien Nebengewerbe.
  4. « Freier Beruf, allein » au lieu de « Einzelunternehmen » ; Übersetzerin dans les exemples ; titre en `tailleTitre` (trame).
  5. UG/GmbH : « Notar und Handelsregister Ihrer UG/GmbH » + « Dazu kommen… » (plus de « Gründungskosten » lu comme un total) ; aide Musterprotokoll (un seul gérant à deux).
  6. IHK : ligne « Ab dem 3. Jahr (gleicher Gewinn) » ; Fahrplan Freier Beruf : lien vers la page Freiberufler au lieu de « Welche Rechtsform passt? ».
- check-motcle (nouveau) : 3 chapeaux « Terme : » réécrits (Freiberufler, Holding, Kleingewerbe en).
- Contrôles : build 74 pages, tsc 0, vitest 263/263, check:statique code 0.

## Tour 02 (2026-11-27, commit 74c642b)
Notes : Sabine 7/6/7, Jonas 8/7/7, Helga 7/7/7 → 7,3 / 6,7 / 7,0 (tour 01 : 7,3 / 6,0 / 7,0). Non validé (Facilité 6,7). Détail : `reports/test-naif-2026-11-27-tour02/synthese.md`.

## Défauts de factory vus au portage
- `src/lib/mini-etat.ts`, `choixPresse` : une valeur venue de l'adresse (ou une année d'exemple) n'enfonce pas le bouton ; seul « Beispiel: 2 » s'affiche. Les 3 testeurs doutent que le résultat soit le leur, même quand la réponse de l'accueil a été reprise.
- `src/lib/libelles-trame.ts`, `plusDeReglages` : « (Beispielwerte) » fait lire tout le calcul comme un exemple.
- Le test `tests/trame-2026-11-27.test.ts` ne lit les specs qu'avec `KINDS()` ; il passe aussi quand l'étape suivante est fixe alors que la réponse change (rien ne l'oblige à suivre la réponse).

---

# Portage des correctifs D3 et D4 (factory du 27/11) — 2026-11-27 soir

État : portage commité (825d700), passage navigateur + captures code 0 (`reports/logs/passage-tour03.log`), tour 03 lancé (3 testeurs opus).

## Fichiers de trame (base `banc-D/_trame` 6910dfa, trame `_trame` = banc 3072a6b, vérifié identique)
- Copiés (site = base) : `mini-etat.ts`, `mini-types.ts`, `libelles-trame.ts`, `MiniSimAutonome.tsx`, `Exemple.astro`, `check-saisie.mjs`, `gen-legal-pages.py`, tests 26c et 27 ; nouveaux : `exemple-page.ts`, tests 27b et 27c.
- Fusion trois voies : `kit.tsx` (sans conflit), `MiniSim.tsx` (1 conflit : verdict tu, couleur navy-700 du site gardée), `PageLayout.astro` (1 conflit : prop `hero`, date en navy-700 du site gardée).
- Points D4 à la main : aucune clé `remember` dans le site (rien à aligner) ; aucune date stockée en jours ; pas de `<Exemple>` (rien à passer `enLigne`).

## Specs et pages
- Étape suivante par issue : `hauptberuflich` (3 étapes : nebenberuflich / Kasse prüft / hauptberuflich, tirées du texte sourcé de la page, § 5 Abs. 5 SGB V) ; `ummeldung` (GewA 2 / GewA 3 + GewA 1 / nouvelle anmeldung, § 14 GewO, GewAnzV, texte de la page).
- `_schritte` : démarches dans l'ordre des échéances (Gewerbeamt, Krankenkasse, BG 1 semaine, Finanzamt 1 mois, Kammer). Fahrplan et Freiberufler (sans Gewerbe) : étape suivante = BG à sa date, puis Fragebogen.
- Accueil : une seule sortie (le lien du « Nächster Schritt » ; `go` retiré) ; UG : ligne « Zusammen, je nach Stadt » (notaire + registre + Gewerbeanmeldung des villes lues) ; Nebengewerbe : IHK avec l'exonération des créateurs (§ 3 Abs. 3 IHKG, params `gruenderGewinnMax`) ; « 5 von 6 Städten mit Betrag ».
- UG (page) : ligne « Zusammen mit der Gewerbeanmeldung » ; chapeau et résumé : 449,94 € « eine Gründerin allein », 530,86 € « zu zweit » (moteur).
- IHK (page) : ligne « Im 1. Jahr zusammen mit der Gewerbeanmeldung in <ville> » si la ville de la chambre a un montant lu (München, Köln).
- Contrôles : build 74 pages, tsc 0, vitest 285/285, check:statique 0.

## Vu au navigateur (captures du tour 03)
- D3 : boutons repris de l'adresse enfoncés, sans « Beispiel » : « Ich allein » (10), « 2 » associés (13), « Freier Beruf » (15). Restent en exemple (normal) : Musterprotokoll « Beispiel: Ja », Geschäftsjahr « Beispiel: 1. ».
- Ordre BG 8.2 avant Finanzamt 1.3 ; étape suivante BG d'abord ; totaux affichés (UG 561,86 € bis 590,86 € ; IHK 1re année München 50 € bis 60 €).

## Tour 03 (commit 825d700)
Notes : Sabine 7/6/7, Jonas 8/7/7, Helga 8/7/8 → 7,7 / 6,7 / 7,3 (tour 02 : 7,3 / 6,7 / 7,0). **Non validé** (check-test-naif : Facilité 6,7 < 7). Arrêt : aucune correction après le tour.
Reproches principaux restants : (1) champs laissés à l'exemple sans bouton enfoncé (« Beispiel: Ja/1./2027 », dessin en attente d'AVANT-APRES-2) ; (2) pas de ville sur l'accueil ni sur la page UG, donc fourchettes au lieu d'un montant ; (3) jargon (ELSTER, BG sans nom, IHK, §) et texte long sous l'outil de l'accueil.
Défauts de factory : aucun nouveau. Rappel : `libelles-trame.ts` « (Beispielwerte) » ; débordement des replis ouverts non contrôlé par check-layout.

---

# Portage D5 à D8 (copie banc-D/_trame 5bb4402) — pilote D7/D8 — 2026-11-27 soir

État (en cours) : portage commité 2d20553 ; passage navigateur + captures tour 04 lancé (`reports/logs/lancer-tour04.sh`, script de la copie, verrou `~/Documents/GitHub/.playwright.lock` via `banc-D/_trame/avec-verrou-playwright.sh`, identique à celui de `_trame`).

## Fichiers (base de fusion 3072a6b = D4, dernier porté)
- Copiés (site = base) : `.gitignore` (+ `__pycache__/`, 15 .pyc retirés de l'index), `check-trame.py`, `MiniSimAutonome.tsx`, `exemple-page.ts`, `libelles-trame.ts`, `mini-etat.ts`, `mini-types.ts`, tests 27, 27b, 27c, testeurs-naifs ×2 ; nouveaux : tests 27d, 27e, 27f.
- Fusion : `kit.tsx` sans conflit ; `MiniSim.tsx` 3 conflits (repli D6, `Lignes fort` D5) → trame, avec le navy-700 du site au lieu de navy-600.
- Contournement retiré : aucun (le site n'avait pas copié l'assouplissement de la l. 84 ; test 27 = trame).

## À la main
- `ton` : freiberuf (favorable / attention / defavorable), hauptberuflich (nebenberuflich favorable, hauptberuflich defavorable, Einzelfall et vermutet attention), anzeigepflicht / kaufmann / erlaubnis / einzelfirma : attention sur l'obligation ; pas de ton sur « Nein, kein Gewerbe », « Keine Erlaubnis », « Kleingewerbe », « freiwillig » (la pastille « Ja » contredirait le texte), ni sur les recommandations de forme (wegweiser, rechtsform, ugodergmbh) ni sur ummeldung.
- Verdicts d'exemple désormais visibles sous la mention : einzelfirma-schweiz, firma-gruenden, freiberufler, kleingewerbe, nebenberuflich (relus : vrais pour l'exemple).
- `choixPresse` / `data-choix-exemple` : aucun usage propre au site.
## Reproches du tour 03 traités (allègement, aucun fait nouveau)
Délais « nach Beginn » (BG § 192 SGB VII, Fragebogen § 138 AO) ; Krankenkasse « Bescheid geben, sobald Sie beginnen » ; ELSTER « das Portal des Finanzamts » ; ligne IHK de l'accueil raccourcie ; « (5 von 6 Städten mit Betrag) » retiré ; Musterprotokoll à deux : alerte (§ 2 Abs. 1a GmbHG, déjà dans l'aide) ; Fahrplan « Freier Beruf » avec Übersetzerin ; Berufskammer sans la phrase IHK ; rubrique « Start » → « Erste Schritte ».
Contrôles : tsc 0, vitest 309/309, build OK, check:statique 0.

## Passage navigateur 1 (2d20553) : code 1
- check:navigateur 0 défaut (layout, contraste, saisie…), erreurs JS 0.
- ANOMALIE : `cliquer=[data-mini=fahrplan] [data-choix="2027"]` après `choisir=…monat=2` : écran inchangé. **Défaut D8 de `test-naif/captures.mjs` l. 184** : un bouton `data-par-exemple` n'est jamais « déjà choisi », même quand la mention est déjà partie (autre champ touché sur la carte) ; le clic ne change alors que l'attribut, invisible. Il faudrait aussi regarder `[data-exemple]` / `resultatExemple`. Contourné dans le site : 2027 cliqué avant le mois.
- Vu : bouton 2027 enfoncé à l'arrivée sans « Beispiel: » (06) ; mention partie au clic sur ce même bouton (09) ; verdict d'exemple « Freiberuflich » sous la mention ; pastille « JA » verte lisible ; ligne « Ihre Angabe: … Noch Beispielwerte: … » (10, 11).
- Écart de charte (site, pas D8) : `global.css` l. 151 colore tout `p.text-3xl` du mini en brun #7A4E00, donc une réponse neutre en text-3xl (Kleingewerbe) ressemblait au ton « attention ». Corrigé (d494809) : réponse sans `data-ton` en #111.
- Passage 2 lancé (d494809), avec `?form=1&stadt=3&online=0` pour voir la ligne « reprises » entière.

## Passage 2 (d494809) : code 0, puis défaut D8 vu, passage 3 lancé (e401dc8)
- Console (script maison sous le verrou, `reports/logs/console-D8-tour04.log`, 9 pages) : 0 erreur, 0 avertissement (hydratation comprise). Note : `captures.mjs` n'écoute que `pageerror`, pas `console.error` : il ne voit pas un avertissement d'hydratation.
- **Défaut D8, `src/lib/mini-etat.ts` `originesValeurs` (l. 116 de la copie)** : `champs.filter(exemplaire)` écarte les champs `choisir`. Une réponse reprise de l'adresse sur un champ `choisir` (Fahrplan `?art=2`, Gewerbeanmeldung `?form=1`) n'apparaît pas dans « Ihre Angabe » ; si c'est la seule reprise, la carte dit « Beispielzahlen » au-dessus du choix du lecteur. Contourné dans le site (champ `choisir` repris compté) + test `tests/site-2026-11-27-d8.test.ts`.
- Défaut ancien (C/D3), conséquence D8 : `valeurRetenue` ignore la valeur 0 ; un « Nein » (0) venu de l'adresse ou de la mémoire n'est jamais repris, donc une carte avec un Oui/Non à 0 ne peut jamais atteindre la ligne « reprises » entière. Noté, non contourné.

## Passage 3 (e401dc8) : code 0, erreurs JS 0, check:navigateur 0. Lignes « Ihre Angaben von der vorigen Seite » (10) et « Ihre Angabe: Art … Noch Beispielwerte » (11) vues. Testeurs du tour 04 : en cours.

## Tour 04 (commit e401dc8) — VALIDÉ
Notes : Sabine 8/7/8, Jonas 8/8/7, Helga 7/7/8 → 7,7 / 7,3 / 7,7 (tour 03 : 7,7 / 6,7 / 7,3). `check-test-naif.py` (copie) : 0 défaut. Détail : `reports/test-naif-2026-11-27-tour04/synthese.md`. Arrêt : aucune correction après le tour.
Reproches restants : (1) pas de ville sur l'accueil / la page UG (fourchettes) ; (2) ligne IHK de l'accueil et ligne BG ambiguës ; (3) pastille « JA » sans question oui/non (Freiberufler), et jargon.
