# Rapport de construction — gruendungsrechner.de (site n° 14, DE AT CH, de + en) — 2026-11-26

## État
- Domaine préféré : **gruendungsrechner.de** ; autres : gruendungsrechner.com, firmenstartrechner.de (voir `DOMAINES.md`). Rien acheté.
- 74 pages construites : 26 pages de contenu + accueil, en de et en, plus les pages de service (Über uns, Kontakt, Impressum, Datenschutz, Cookies, Redaktionsgrundsätze, Methode, Widget) et 2 pages embed (noindex).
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
