# Synthèse — tour 04 (2026-11-27), commit e401dc8 (correctifs D5 à D8 portés, copie banc-D 5bb4402)

Un seul tour, aucune correction après le tour (brief). Les lignes fondées sont donc « non retenu pour ce tour » avec la raison ; « à corriger » dit ce qu'il faudra faire.

## Notes

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Sabine, 45 ans (Nebengewerbe, München) | 8 | 7 | 8 |
| 2 Jonas, 24 ans (UG à deux, Berlin) | 8 | 8 | 7 |
| 3 Helga, 61 ans (Freiberuflerin, Hamburg) | 7 | 7 | 8 |
| **Moyenne** | **7,7** | **7,3** | **7,7** |

Tour 03 : 7,7 / 6,7 / 7,3. Seuil (aucune note < 6, chaque moyenne ≥ 7) : **atteint**.

## Ce que le portage a réglé (vu par les testeurs)
- Boutons d'exemple enfoncés (« 1. » Geschäftsjahr, « Ja » Musterprotokoll, 2027) : plus aucun reproche « Beispiel: … » (3 testeurs sur 3 au tour 03).
- Alerte Musterprotokoll à deux : « exactement le piège de son cas » (2).
- ELSTER expliqué, « Übersetzerin » dans le Fahrplan, délais « nach Beginn » : cités en « à garder » (3).

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Ligne IHK de l'accueil lue comme « jusqu'à 5 200 € de cotisation » | 1 | non retenu pour ce tour — à corriger : « 0 € im 1. und 2. Jahr … » en tête (mêmes faits, ordre changé) |
| Pas de lien de la page Gewerbeanmeldung vers la page IHK / Nebengewerbe | 1 | non retenu pour ce tour — l'outil ne sait pas que c'est un Nebengewerbe ; à étudier (déjà noté au tour 03) |
| Pas de ville sur l'accueil ni sur la page UG : fourchettes au lieu du montant de Berlin / München | 1, 2 | non retenu pour ce tour — maquette avant code (champ « Stadt »), déjà noté |
| Berufsgenossenschaft : « binnen einer Woche … (durch die Gewerbeanzeige erledigt) » contradictoire ; laquelle, pour le freier Beruf | 1, 3 | non retenu pour ce tour — reformuler « nichts zu tun » (même fait) ; le nom de la BG par métier n'est pas sourcé |
| Fourchette 50–60 € sans dire que c'est online / vor Ort | 1 | non retenu pour ce tour — à vérifier dans la source de München avant d'écrire |
| Hypothèse « 5 Jahre ohne eigenen Betrieb » réglée d'avance pour le 0 € IHK | 1 | non retenu pour ce tour — à mettre sous le résultat (condition déjà sourcée) |
| Jargon : Gewerbesteuermessbescheid, Wirtschaftssatzung, Details du notaire, § dans les sources | 1, 2, 3 | non retenu pour ce tour — gloses à écrire, replis déjà en place |
| Impôt, employeur, TVA absents pour le Nebengewerbe | 1 | non retenu pour ce tour — hors périmètre des paramètres sourcés |
| Capital tapé (2 000 €) sans effet visible sur le prix | 2 | non retenu pour ce tour — explication à sourcer dans GNotKG (Mindestwert du Musterprotokoll) |
| Prix avec deux gérants (sans Musterprotokoll) non montré dans l'alerte | 2 | non retenu pour ce tour — le moteur le calcule ; à ajouter dans l'alerte |
| « Ihr eigenes Kapital und die Zahl der Gesellschafter tragen Sie auf der nächsten Seite ein » alors que 2 associés sont déjà dits | 2 | non retenu pour ce tour — à corriger (libellé seul) |
| Montant par associé, qui paie | 2 | non retenu pour ce tour — FAQ existante ; partage non sourcé |
| « Genauer rechnen » : la valeur résumée reste visible quand le repli est ouvert | 2 | non retenu pour ce tour — comportement de la trame (D6), noté |
| Lien « Fahrplan mit Daten » trop discret dans le résultat de l'accueil | 3 | non retenu pour ce tour — style du lien de l'étape suivante : trame, noté |
| « setzt jede Frist als Datum in Ihren Kalender » fait attendre un export calendrier | 3 | non retenu pour ce tour — à corriger (libellé seul) |
| « vier Stellen » dans le texte, cinq lignes dans le tableau | 3 | non retenu pour ce tour — à corriger (texte de la page) |
| Pastille « JA » au-dessus de « Freiberuflich » sous la question « wo melden Sie sich? » | 3 | non retenu pour ce tour — à corriger : titre en oui/non (« Bin ich Freiberuflerin? ») ou retirer le ton de cette réponse |
| Freiberufler : « IHK nur bei Eintrag im Handelsregister » inquiète | 3 | non retenu pour ce tour — même allègement que sur l'accueil (fait le 27/11 dans _schritte) à porter dans l'outil freiberuf |
| Krankenkasse sans date | 3 | non retenu pour ce tour — « unverzüglich » ; une date précise n'est pas sourcée |
| « Werte für 2026 » quand 2027 est choisi | 3 | non retenu pour ce tour — à étudier (date de lecture des paramètres) |
| Débordement à droite en 20-replis (liste déroulante ouverte) | 3 | non retenu pour ce tour — déjà noté (check-layout ne contrôle pas les replis ouverts) |
| Menu long, pages longues sous l'outil | 1, 2, 3 | non retenu pour ce tour — pas de changement de structure (consigne) |
