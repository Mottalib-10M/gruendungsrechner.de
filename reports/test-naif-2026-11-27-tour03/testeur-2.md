## Rapport : Jonas, 24 ans, développeur à Berlin, UG à deux avec 2 000 €

### 1. Concept

**Après 5 s (01-accueil-1 / 12-…-1)** : « Un calculateur de création d'entreprise. Je réponds à 4 questions et on me donne la forme juridique, où m'inscrire et combien ça coûte. » Le titre « Gründungsrechner: Ihre Gründung Schritt für Schritt » et la phrase « der Wegweiser nennt die passende Rechtsform, die Stellen, bei denen Sie sich melden, und was die Gründung kostet » suffisent. Ça colle au résultat Google, il ne se sent pas trompé. « Wegweiser » est un peu daté pour lui, mais il comprend.

**Après 2 min** : « Un site indépendant qui calcule au centime les frais de notaire et de registre à partir des barèmes officiels. Il couvre aussi la déclaration d'activité (Gewerbeanmeldung) et l'Autriche/Suisse. » La mention « kein Notar, keine Behörde, keine Provision » et les sources (« GNotKG §§ 34, 92… ») le rassurent : pas de vente déguisée.

- Clair ? Oui.
- Pour qui ? Toute personne qui crée une entreprise en DE/AT/CH.
- Bénéfice concret : un chiffre précis (530,86 €) au lieu de « entre 300 et 1 000 € » sur un forum.

### 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour la question principale, non pour les détails.** Quelqu'un comme lui obtient un chiffre en moins d'une minute. Ça décroche à trois endroits :
- **« Musterprotokoll »** : il ne connaît pas le mot et aucun des deux boutons n'est sélectionné.
- **Le jargon du détail des frais** : « Musterprotokoll beurkunden (2,0) », « Bereitstellung zum Abruf (ein Drittel) », « XML-Daten für das Registergericht ».
- **Les murs de texte et les longues listes de liens** sous l'outil. Il ne les lira pas.

### 3. Parcours écran par écran

- **01-accueil-1 / suite1** : compris. Quatre questions en boutons, sur un seul écran, sans étapes. L'encadré « Land wählen – Wählen Sie, um das Ergebnis zu sehen » est clair.
- **01-accueil-suite2 à suite5 (+ replis)** : il fait défiler sans lire. Le texte « Eine Gründung besteht aus wenigen Entscheidungen… » puis cinq blocs de liens (Gewerbe, Start, UG & GmbH, Später, AT & CH) donnent l'impression d'un annuaire. Il repère tout de même « UG-Gründung: Kosten ».
- **02-menu** : compris. C'est le même contenu que les blocs de l'accueil. Les sous-titres (« Kosten, Kapital, Rücklage ») aident. On trouve « UG-Gründung: Kosten » vite.
- **03-kosten-gewerbeanmeldung** : compris, mais la ville par défaut est « Köln », pas Berlin. Le résultat reste vide tant qu'on n'a pas choisi « Wer meldet an? ». Le tableau en bas (replis-suite3) donne Berlin « GmbH oder UG 31 € ». C'est utile, mais il faut le trouver.
- **12-…-1 / suite1 (son cas)** : compris, c'est le meilleur moment.
  - Avec « Zu zweit oder mehr » et « Ja », le bloc « UG oder GmbH » affiche « Notar und Handelsregister (UG, 1.000 € Stammkapital, zwei Gesellschafter): 530,86 € ».
  - Le détail suit : Notar 230,86 €, Registergericht 300,00 €, Gewerbeamt 31 € à 60 €, puis « Zusammen, je nach Stadt 561,86 € bis 590,86 € ».
  - La phrase « Das Stammkapital ist kein Kostenpunkt: es bleibt Vermögen der UG » est très utile, elle répond à une vraie confusion.
  - Petite gêne : le titre « UG oder GmbH » ne tranche pas. Il pensait recevoir « UG ».
- **12-…-suite2** : compris. « Nächster Schritt… UG-Kosten mit Ihren Angaben → » invite clairement à saisir ses 2 000 €.
- **13-…-1 / suite1 (son cas, 2 000 € saisis)** : coince.
  - Il tape 2 000 € et obtient exactement le même chiffre, 530,86 €. Rien ne dit que 2 000 € coûtent la même chose que 1 000 €. Il se demande si sa saisie a été prise en compte.
  - « Gründung mit Musterprotokoll? » : ni « Nein » ni « Ja » n'est en surbrillance. Seule une mention grise, « Beispiel: Ja », répond. Il ne sait pas sur quelle hypothèse le chiffre repose.
  - Le petit texte « bei zwei Gründern ist nur einer Geschäftsführer » est une vraie décision pour deux amis. Il est écrit en gris clair et il va le rater.
- **13-…-suite2** : compris. « Nächster Schritt: Vereinbaren Sie den Beurkundungstermin… » est concret. « Dazu kommen Dokumentenpauschale und Registerabrufe des Notars (meist wenige Euro) » est flou : combien ?
- **13-…-replis-suite2 / suite3** : chaque montant est sourcé et le total se vérifie (120 + 20 + 30 + 15 + 9 + 36,86 = 230,86 ; 225 + 75 = 300). Rassurant pour un développeur, illisible pour un profane.
- **13-…-suite3 à suite6** : la FAQ « Kommen noch weitere Kosten nach der Eintragung? » est exactement sa question suivante (combien coûte la UG par an). Elle est repliée et la réponse n'est pas visible dans les captures. Les cartes « Passende Seiten und Rechner » sont bien rédigées.

### 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Questionnaire de l'accueil (Wegweiser) | Oui, tout de suite | Oui | Très | 5/5 |
| Résultat de l'accueil (530,86 € avec le détail) | Oui | Oui, sauf le titre « UG oder GmbH » | Très | 4/5 |
| Lien « UG-Kosten mit Ihren Angaben → » | Oui | Oui | Oui | 4/5 |
| Calculateur UG (capital, associés, Musterprotokoll) | Oui | Partiellement : Musterprotokoll non choisi, capital sans effet visible | Oui | 3/5 |
| « Weitere Angaben… (Beispielwerte) » / Beurkundung per Video | Oui | Oui, « Angenommen haben wir » est clair | Moyen | 4/5 |
| Details / Quellen | Oui | Les intitulés sont du jargon | Rassurant | 3/5 |
| Gewerbeanmeldung par ville (Berlin 31 €) | Seulement en cherchant (page 03) | Oui | Utile pour avoir un chiffre exact | 2/5 depuis son parcours |
| FAQ | Oui | Oui | Probablement (frais après l'inscription) | 4/5 |
| Menu ☰ | Oui | Oui | Moyen | 4/5 |
| Bouton « English » | Oui | Oui | Rassurant pour un expatrié | 5/5 |

### 5. Enchaînement et navigation

Le chemin accueil → résultat → « UG-Kosten mit Ihren Angaben » → calculateur détaillé est logique et sans rupture : les 2 associés sont repris, le fil d'Ariane « Start / UG-Gründung: Kosten » le situe. Trois limites :
- **Le calculateur UG ne demande pas la ville.** Le total reste une fourchette (561,86 € à 590,86 €) alors que Berlin a un montant connu (31 €), affiché sur une autre page.
- **Le chiffre est le même sur les deux pages.** Le bénéfice de la page 2 n'est donc pas visible pour lui.
- **Sous chaque outil, le même modèle** (texte long, « Den Rest dieser Antwort lesen », listes de liens) donne une impression de répétition.

### 6. Difficultés classées

1. **13-…-suite1 : le capital tapé ne change rien et rien ne le dit.** Il tape 2 000 € et lit 530,86 €, comme pour 1 000 €. Il doute du calcul.
   *Reco* : sous le résultat, ajouter « Bei 2.000 € Stammkapital gleich teuer wie bei 1.000 €: mit Musterprotokoll rechnet der Notar mit einem Mindestwert. »
2. **13-…-1 / suite1 : Musterprotokoll non sélectionné.** Ni Nein ni Ja n'est actif, seul « Beispiel: Ja » s'affiche en gris. Il ne sait pas sur quoi repose le chiffre.
   *Reco* : présélectionner visiblement « Ja », ou afficher « Berechnet mit Musterprotokoll (Standardformular) ». Renommer la question : « Standardvertrag vom Notar (Musterprotokoll)? ».
3. **13-…-suite1 : une conséquence clé pour deux associés est cachée en gris.** « nur einer Geschäftsführer » passe inaperçu.
   *Reco* : afficher un avertissement visible quand Gesellschafter = 2 : « Mit Musterprotokoll darf nur einer von Ihnen Geschäftsführer sein. Beide? Dann ‚Nein' wählen. » Montrer aussi le prix avec « Nein » à côté.
4. **12 / 13 : pas de ville, donc une fourchette au lieu d'un total.** Le montant de Berlin (31 €) n'existe que sur la page 03.
   *Reco* : ajouter un champ « Stadt » sur le calculateur UG pour afficher un total unique, par exemple « Berlin: 561,86 € ».
5. **13 : « Was kostet uns die UG? » couvre aussi les frais annuels.** Ils sont absents du résultat (seulement une FAQ repliée).
   *Reco* : une ligne sous le total : « Danach jedes Jahr: IHK-Beitrag, Jahresabschluss, Steuerberatung → » avec un lien.
6. **12-…-suite1 : le titre « UG oder GmbH » ne tranche pas.** Il pensait recevoir une forme.
   *Reco* : « UG (oder GmbH ab 25.000 €) », ou ajouter une question sur le capital disponible.
7. **13-…-suite2 : « Dokumentenpauschale und Registerabrufe (meist wenige Euro) » est vague** à côté d'un chiffre au centime.
   *Reco* : donner un ordre de grandeur, par exemple « meist unter 10 € ».
8. **01 / 12 suite2+ : trop de texte et de liens sous l'outil.** Il décroche.
   *Reco* : raccourcir le texte à 2 lignes et regrouper les 25 liens derrière un seul « Alle Themen ».

### 7. À garder

- Le questionnaire de 4 boutons avec le résultat chiffré immédiatement sur l'accueil, sans étapes.
- « Das Stammkapital ist kein Kostenpunkt: es bleibt Vermögen der UG ».
- Les « Nächster Schritt » concrets.
- « Angenommen haben wir: … » : les hypothèses sont visibles.
- Le détail ligne par ligne avec les sources et la date « Stand 26.11.2026 ».
- « kein Notar, keine Behörde, keine Provision ».
- Le bouton English.
- Le fil d'Ariane et le passage des 2 associés d'une page à l'autre.

### 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 7/10

*(Facilité : il obtient 530,86 € seul en moins d'une minute, mais hésite sur la page 2 à cause du Musterprotokoll non choisi et du capital sans effet visible. Utilité : la réponse à sa question est là pour la création, mais sans ville (fourchette au lieu d'un total pour Berlin) et sans les frais annuels.)*

---
Non vérifié : les réponses des FAQ (repliées dans les captures) et les pages de la « Référence facultative », hors la page 03 consultée pour le tarif de Berlin.
