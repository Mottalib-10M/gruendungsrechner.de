# Synthèse — tour 02 (2026-11-27), commit 74c642b (correctif D porté)

Brief du 27/11 : un seul tour, aucune correction après le tour. Toutes les lignes sont donc « non retenu pour ce tour » ; la raison dit « à corriger » quand le reproche est fondé.

## Notes

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Sabine, 45 ans (Nebengewerbe, München) | 7 | 6 | 7 |
| 2 Jonas, 24 ans (UG à deux, Berlin) | 8 | 7 | 7 |
| 3 Helga, 61 ans (Freiberuflerin, Hamburg) | 7 | 7 | 7 |
| **Moyenne** | **7,3** | **6,7** | **7,0** |

Tour 01 : 7,3 / 6,0 / 7,0 (un 5 en Facilité). Seuil (aucune note < 6, chaque moyenne ≥ 7) : **non atteint** (Facilité 6,7).

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Aucun total « tout compris » (ville + IHK, ou notaire + registre + Gewerbe) ; trois morceaux de réponse sur trois pages | 1, 2 | non retenu pour ce tour — à corriger : ligne « Zusammen » quand ville et gain (ou associés) sont connus |
| Valeur reprise de l'adresse ou valeur d'exemple non enfoncée (« Beispiel: 2 », « Beispiel: 2027 », « Beispiel: 1. ») : le lecteur doute que le résultat soit le sien | 1, 2, 3 | non retenu pour ce tour — défaut de factory (`choixPresse` ne presse pas une valeur venue de l'adresse) ; à corriger dans la trame |
| IHK « 0 € bis 5.200 € Gewinn » sur l'accueil, alors que 6 000 € sont aussi à 0 € comme Existenzgründer (page suivante) : contradiction apparente | 1 | non retenu pour ce tour — à corriger : citer aussi l'exonération des créateurs (§ 3 Abs. 3 IHKG, déjà dans les paramètres) |
| Chiffre d'exemple 449,94 € (une fondatrice) répété autour du résultat 530,86 € (deux associés) | 2 | non retenu pour ce tour — à corriger : « mit einer Gründerin » dans le chapeau et le texte |
| Capital tapé (2 000 €) sans effet visible sur le prix, rien ne dit pourquoi | 2 | non retenu pour ce tour — à corriger : ligne expliquant le Mindestwert, à sourcer dans GNotKG avant d'écrire |
| Ordre des démarches non chronologique (BG 8 février après Finanzamt 1er mars) ; étape suivante sur le Fragebogen et pas sur la première échéance | 3 | non retenu pour ce tour — à corriger : trier `_schritte` par date quand le début est connu |
| Deux sorties concurrentes sous le résultat de l'accueil (lien et « Nächster Schritt ») | 1, 3 | non retenu pour ce tour — à corriger : une seule sortie principale |
| Lien « Nebengewerbe anmelden » mène à une page titrée sur la cotisation IHK ; étape suivante de la page ville renvoie au Fahrplan, pas au Nebengewerbe | 1 | non retenu pour ce tour — à corriger : libellé « IHK-Beitrag für Ihr Nebengewerbe → » |
| Libellé « Freier Beruf » différent entre accueil (avec Übersetzerin) et Fahrplan | 3 | non retenu pour ce tour — à corriger (libellé seul) |
| Question « Haftung beschränkt » piégeuse pour une petite activité | 1, 3 | non retenu pour ce tour — à reformuler avec l'éditeur (maquette avant code) |
| Jargon : ELSTER, IHK, Handelsregister, Berufsgenossenschaft « selbst melden » sans dire laquelle, double négation « ohne eigenen Betrieb … ? Ja », Details notariaux (2,0), XML | 1, 2, 3 | non retenu pour ce tour — gloses à écrire ; le nom de la BG par métier n'est pas sourcé (aucun fait ajouté) |
| « 5 Städte gelesen » alors que la liste compte 6 villes (Hamburg sans montant pour une personne seule) | 1 | non retenu pour ce tour — à corriger : « 5 von 6 Städten mit Betrag » |
| Repli « Weitere Angaben … (Beispielwerte) » fait croire que tout le calcul est un exemple | 2 | non retenu pour ce tour — libellé de la trame (libelles-trame.ts) : défaut de factory noté |
| Musterprotokoll à deux : un seul gérant, avertissement en petit gris | 2 | non retenu pour ce tour — à mettre en évidence |
| « Start » deux fois dans le menu | 1, 2, 3 | non retenu pour ce tour — à corriger (nom de rubrique) |
| Pas d'impôt ni d'employeur pour le Nebengewerbe ; Krankenkasse « sofort » sans date | 1, 3 | non retenu pour ce tour — hors périmètre des paramètres sourcés ; rien n'est ajouté sans source |
| « Werte für 2026 » en pied pour un cas en 2027 ; « in Ihren Kalender » sans bouton calendrier | 3 | non retenu pour ce tour — à corriger : retirer « in Ihren Kalender » du chapeau |
