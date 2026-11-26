# Domaines — Gründung DE + AT + CH — vérifiés le 2026-11-26

Commande : `bash ~/Documents/GitHub/_trame/check-domaines.sh google.com …` (témoin google.com = « pris », deux passages).
Aucun dossier de ces noms dans `a-publier/Mottalib-10M/`, aucun `_trame/_cfg-*` existant, aucun dans `domaines-ovh.txt`.
`.de` : ouvert aux non-résidents (DENIC : contact administratif joignable), vendu par OVH ; `.com` : ouvert. Rien acheté.

| Domaine | Longueur | Pourquoi | Disponible | Passé vierge | Achetable |
|---|---|---|---|---|---|
| **gruendungsrechner.de** | 18 | « Gründung » = le sujet des trois pays, « Rechner » = ce que fait chaque page ; s'entend une fois, sans tiret | LIBRE | oui | oui (.de, OVH) |
| gruendungsrechner.com | 19 | même nom, extension neutre pour AT et CH (§16 : neutralité dans un site multi-pays) | LIBRE | oui | oui (.com) |
| firmenstartrechner.de | 19 | « Firmenstart » parle aussi aux Suisses (Firma, Einzelfirma) ; moins proche des requêtes mesurées | LIBRE | oui | oui |

Écartés : gewerbeanmeldenrechner.de (LIBRE, mais 24 caractères et trop étroit : ne dit ni GmbH ni AT/CH) ;
firmengruendungrechner.de (LIBRE, long, « gründungrechner » sans s sonne faux).
Pris ou refusés : firmagruenden.de, gruenderrechner.de, gruendungscheck.de (pris) ; gruendungskosten.de (vécu depuis 2016) et
gruendungskostenrechner.de (vécu depuis 2013) : REFUSÉS (§16, règle absolue n° 3).

**Ma préférée : gruendungsrechner.de**, parce qu'elle dit le sujet et le geste en un mot, dans la famille « …rechner.de » du
portefeuille sans en copier aucun, et que l'essentiel du volume (gewerbe anmelden, kleingewerbe anmelden) est allemand.
Si l'éditeur veut un nom neutre pour l'Autriche et la Suisse : **gruendungsrechner.com** (même dossier à renommer : `SITE_URL`,
`CNAME`, `llms.txt`, images OG). Prendre les deux le même jour évite qu'un tiers prenne l'autre.
