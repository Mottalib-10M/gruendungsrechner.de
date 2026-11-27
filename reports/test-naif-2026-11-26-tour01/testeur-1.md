# Test naïf : Sabine (Munich, boutique en ligne à côté de son emploi, environ 6 000 €/an)

**Verdict :** les bonnes réponses sont sur le site. Sabine paie **50 à 60 €** à la ville, puis **0 € d'IHK** les deux premières années. Mais le site ne relie jamais ces deux chiffres pour elle. Elle doit trouver seule la page « Nebengewerbe », qui n'apparaît pas dans les 4 questions de l'accueil. Elle obtient une réponse correcte en hésitant, pas une réponse évidente.

Limite du test : plusieurs captures des pages 03 à 09 sont sorties de ma mémoire de travail pendant la lecture. Pour ces pages, je ne cite donc que ce que j'ai pu vérifier. Son cas (10 à 12) a été relu entièrement.

---

## 1. Concept

- **Après 5 s** (`01-accueil-1`) : « Gründungsrechner: Ihre Gründung Schritt für Schritt », puis « Beantworten Sie vier Fragen… Rechtsform, die Stellen… und was die Gründung kostet ». C'est exactement le titre vu sur Google, donc pas de surprise. Elle comprend : « je réponds à 4 questions, on me dit quoi déclarer et combien ça coûte ». **Clair.**
- **Après 2 min** : elle voit un site très sérieux, avec des sources, des dates et « kein Notar, keine Behörde, keine Provision ». C'est rassurant. Mais il est fait pour quelqu'un qui « fonde une entreprise » (UG, GmbH, notaire, Handelsregister, Autriche, Suisse). Son cas, une petite activité en ligne à côté d'un emploi salarié, n'est pas nommé à l'accueil. Le mot « Gründung » lui paraît plus gros que son projet.
- **Pour qui :** les créateurs en Allemagne, en Autriche et en Suisse.
- **Bénéfice concret pour elle :** le prix de la Gewerbeanmeldung à Munich et l'exonération IHK. Les deux sont sur des pages séparées.

## 2. « Tout le monde peut-il comprendre ? »

**Oui pour l'accueil, non pour la suite.** Les quatre questions sont simples (« Wo gründen Sie? », « Was tun Sie? », « Allein oder zu mehreren? »). Ça décroche à trois endroits :
- Le résultat de l'accueil ne donne aucun montant et renvoie vers une page de dates.
- « Nebengewerbe » n'est jamais proposé alors qu'elle est salariée.
- Le jargon des pages de détail : « Gewerbeertrag laut Gewerbesteuermessbescheid », « Wirtschaftssatzung », « Umlage », « Grundbeitrag », « § 3 Abs. 3 IHKG ».

## 3. Parcours écran par écran

| Écran | Compris / coince |
|---|---|
| `01-accueil-1` | Compris. Quatre questions en boutons, gros et nets. Rien n'est présélectionné. |
| `01-accueil-suite1` | Avant de répondre, l'encadré dit « Land wählen – Wählen Sie, um das Ergebnis zu sehen. » C'est clair. En dessous, un long paragraphe qu'elle ne lira pas. |
| `01-accueil-suite2..5` | Un bloc de liens (Gewerbe, Start, UG & GmbH, Später, AT & CH), puis la FAQ. C'est trop pour elle et elle décroche. Elle voit tout de même « Nebengewerbe und IHK-Beitrag » et « Nebenberuflich selbstständig », mais rien ne lui dit que c'est pour elle. |
| `02-menu` | Le menu est propre et les rubriques ont un sous-titre (« Anmelden, Kosten, Ummelden, Abmelden »). Elle s'en servirait. |
| `03` à `07` (pages thématiques, avant tout choix) | Même gabarit partout : titre-question, calculateur, réponse, FAQ, « Passende Seiten ». Le gabarit cohérent l'aide. Mais UG, GmbH, notaire et Stammkapital ne la concernent pas. |
| `08`, `09` (Autriche, Suisse) | Sans intérêt pour elle. Elle n'y va pas. |
| **`10-…-1` / `suite1`** (son cas) | Résultat : « Ihre Rechtsform in Deutschland : **Einzelunternehme / n** ». Le mot est coupé en deux lignes, ce qui fait bâclé. Puis « 1. Gewerbeamt – Anmeldung am ersten Tag » et « 2. Finanzamt – Fragebogen binnen eines Monats ». **Elle comprend quoi déclarer. C'est la moitié de sa question.** Ça coince ensuite : « Die Beträge stehen auf der verlinkten Seite, mit Quelle. » Le seul lien est « Ihr Fahrplan mit Daten → », qui mène à une page de dates, pas de prix. Elle cherche « was kostet das » et ne le trouve pas ici. |
| `10-…-replis` | Le résultat est identique ; les replis n'apportent rien pour elle. |
| **`11-…-1` / `suite1`** | Elle a dû trouver seule « Kosten Gewerbeanmeldung ». Le titre « Was kostet die Gewerbeanmeldung in Ihrer Stadt? » est parfait. München, « Ich allein (Einzelunternehmen) », puis **« 50 € bis 60 € »**, avec la source « Landeshauptstadt München ». **Elle a son premier chiffre.** Ce qui la fait hésiter : pourquoi une fourchette ? 50 ou 60 selon quoi ? Ensuite, « Angenommen haben wir: Online anmelden? Nein » : en ligne, est-ce que ça change le prix ? Rien ne le dit à cet endroit. Et « ohne Führungszeugnis und Erlaubnis » : en a-t-elle besoin pour une boutique en ligne ? |
| `11-…-replis-suite2` | L'URL de la source déborde de la carte et sort de l'écran. C'est un défaut d'affichage. Le texte dessous est long ; elle le saute. |
| **`12-…-1` / `suite1`** | Le titre « Nebengewerbe: was kostet die IHK im Jahr? » lui apprend une chose qu'elle ignorait : elle devient membre de l'IHK. C'est utile mais inquiétant (« encore un coût ? »). Résultat avec 6 000 € : **« 0,00 € – Befreit als Existenzgründer im 1. und 2. Jahr. »** Rassurant. Puis « Grundbeitrag 0 € » et « Umlage (Gewinn über 15.340 €) 0,00 € ». Ça coince : **et à partir de la 3ᵉ année ?** Le chapeau dit « bis 5.200 € Gewinn… keinen Beitrag ». Avec 6 000 €, elle est juste au-dessus. Elle risque de croire que ce sera toujours 0 €. Elle se demande aussi si « Gewinn » est ce qu'elle « gagne », alors qu'elle pense peut-être en chiffre d'affaires. |
| `12-…-suite2` | « Gerechnet mit dem Gewinn; die IHK nimmt den Gewerbeertrag laut Gewerbesteuermessbescheid… » est incompréhensible pour elle. Une bonne phrase en revanche : « Ein Nebengewerbe melden Sie genauso an wie ein Hauptgewerbe… mit derselben Gebühr. » Elle fait enfin le lien avec la page 11, mais seulement si elle va jusque-là. |
| `12-…-replis-suite1` | La question repliée « In den fünf Jahren davor ohne eigenen Betrieb und ohne Beteiligung über 10 %? » est lourde, mais la valeur par défaut « Ja » lui convient. |
| `12-…-suite3` | La FAQ « Gilt die Befreiung auch, wenn ich im Hauptberuf angestellt bin? » est **exactement sa question**. Elle est enfouie tout en bas. |
| `13`, `14` (deux personnes, UG) | Pas son cas. Le calcul UG est détaillé (530,86 €), avec une ventilation claire. |
| `15`, `17` (profession libérale) | Pas son cas. On note une page qui déborde en largeur dans la capture repliée de 17 (liste des métiers coupée à droite). |
| `16` (Fahrplan) | C'est la page vers laquelle l'accueil l'envoie. Dates : Berufsgenossenschaft, Finanzamt, Krankenkasse. Les captures montrent le cas « Freier Beruf », pas le sien. Utile pour le « quoi déclarer », mais toujours **aucun montant**. Elle découvre la Berufsgenossenschaft et la Krankenkasse, des démarches que l'accueil ne citait pas (il annonçait 2 étapes, la page en annonce 4). |

## 4. Les fonctions

| Fonction | Trouvée | Comprise | Utile pour elle | Évidence /5 |
|---|---|---|---|---|
| Guide en 4 questions (accueil) | Oui | Oui | Moyenne : forme juridique et démarches, mais aucun coût | 4 |
| Coût de la Gewerbeanmeldung par ville | Par le menu ou un lien, pas depuis son résultat | Oui | **Forte** : 50 à 60 € | 3 |
| IHK pour une activité secondaire | Difficile : aucun lien direct depuis son résultat | En partie | **Forte** : 0 € les années 1 et 2 | 2 |
| Calendrier des démarches (Fahrplan) | Oui, c'est le lien du résultat | Oui | Moyenne | 3 |
| FAQ dépliables | Oui | Oui | Variable ; la bonne question est en bas de la page 12 | 3 |
| « Weitere Angaben ändern » | Oui | Partiellement | Faible | 3 |
| Menu ☰ | Oui | Oui | Bon filet de secours | 4 |

## 5. Enchaînement et navigation

- Le résultat de l'accueil promet des montants (« Die Beträge stehen auf der verlinkten Seite ») et renvoie vers une page sans montant. **C'est la cassure principale.**
- Rien ne relie l'accueil à « Nebengewerbe » ou à « Kosten Gewerbeanmeldung » pour son cas.
- La ville n'est demandée qu'en page 11. Elle doit ressaisir son contexte à chaque page : c'est un « téléphone neuf » à chaque fois.
- Les blocs « Passende Seiten » et les fils d'Ariane sont propres.

## 6. Difficultés classées

1. **`10-suite1` : son résultat ne donne aucun coût.** Elle a demandé « was kostet das » et lit « Die Beträge stehen auf der verlinkten Seite », mais le lien mène à des dates.
   → Mettre le coût directement dans le résultat et ajouter les bons liens. Texte proposé : « 1. Gewerbeamt – Anmeldung am ersten Tag · **Gebühr je nach Stadt, meist 20 – 60 €** → Gebühr Ihrer Stadt ». Puis « 2. Finanzamt – Fragebogen binnen eines Monats · **kostenlos** ».
2. **Accueil : le cas « à côté de mon emploi » n'existe pas.** Elle ne sait pas que « Nebengewerbe » la concerne.
   → Ajouter une 5ᵉ question en boutons : « Neben einem Job? Ja / Nein ». Si Oui, le résultat ajoute « 3. IHK – im 1. und 2. Jahr meist 0 € → prüfen ».
3. **`12-suite1` : 0 € sans dire ce qui se passe ensuite.** Elle est à 6 000 €, juste au-dessus des 5 200 €, et risque de croire que ce sera 0 € pour toujours.
   → Ajouter sous le montant : « **Ab dem 3. Jahr:** voraussichtlich X € pro Jahr (Grundbeitrag), weil Ihr Gewinn über 5.200 € liegt. »
4. **`11-suite1` : la fourchette « 50 € bis 60 € » n'est pas expliquée.**
   → « 50 € online, 60 € vor Ort » si c'est bien le critère. Sinon, dire en une ligne de quoi dépend l'écart.
5. **`12` : jargon IHK.** « Gewerbeertrag laut Gewerbesteuermessbescheid », « Wirtschaftssatzung », « Umlage ».
   → Remplacer par : « Die IHK rechnet später mit dem Gewinn, den das Finanzamt festsetzt. » Renommer « Umlage » en « Zusatzbeitrag (erst ab 15.340 € Gewinn) ».
6. **`12-suite3` : sa question exacte est cachée en bas** (« Gilt die Befreiung auch, wenn ich im Hauptberuf angestellt bin? »).
   → Mettre la réponse en une ligne sous le résultat : « Gilt auch, wenn Sie angestellt sind. »
7. **`10` et `16` : incohérence entre deux démarches et quatre démarches.** L'accueil liste 2 démarches, le Fahrplan en liste 4 (avec la Krankenkasse et la Berufsgenossenschaft).
   → Lister les 4 dès le résultat de l'accueil, même en une ligne chacune.
8. **Défauts d'affichage :** « Einzelunternehme / n » coupé dans le titre du résultat (`10-suite1`) ; l'URL de la source déborde (`11-replis-suite2`) ; la liste des métiers sort de l'écran (`17-replis`).
   → Réduire la taille de police ou autoriser la césure propre (« Einzel­unternehmen ») ; forcer le retour à la ligne des URL et des options de liste.

## 7. À garder

- Le titre identique au résultat Google, et la promesse « vier Fragen ».
- Les boutons-réponses gros et lisibles, sans présélection.
- Les gros chiffres colorés (« 50 € bis 60 € », « 0,00 € ») avec la source et la date juste dessous : très rassurant.
- « Befreit als Existenzgründer im 1. und 2. Jahr. » : une phrase courte et claire.
- « Ein Nebengewerbe melden Sie genauso an wie ein Hauptgewerbe… mit derselben Gebühr. »
- « Angenommen haben wir: … » : honnête sur les valeurs supposées.
- « kein Notar, keine Behörde, keine Provision » : elle a confiance.
- Le menu avec des sous-titres par rubrique.

## 8. Notes

Clarté : 7/10
Facilité : 5/10
Utilité : 7/10

Pour la Facilité : elle n'abandonne pas forcément, mais l'accueil ne la mène à aucun montant, et il faut passer par le menu pour deux autres pages. C'est entre « elle y arrive en hésitant » et « elle abandonne ». Pour l'Utilité : sa réponse (50 à 60 € à Munich, 0 € d'IHK les années 1 et 2) est sur le site, mais en morceaux, sans l'année 3 et sans vue d'ensemble.
