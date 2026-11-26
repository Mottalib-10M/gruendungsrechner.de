# Plan de test — gruendungsrechner.de (site n° 14, DE AT CH, de + en) — 2026-11-26

## Réglages
- Port : **6441** (`npm run build && npm run preview` → http://127.0.0.1:6441).
- Langue principale : `--langue=de-DE` ; second passage facultatif : `--langue=en-GB` (pages `/en/…`).
- Site : `--site=gruendungsrechner.de`.
- Commande (sous le verrou, contrôles navigateur puis captures en un passage) :
  `bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh <ce dossier> 6441 reports/test-naif-AAAA-MM-JJ/captures --langue=de-DE --site=gruendungsrechner.de <chemins et cas ci-dessous>`

## Gestes
- Choix décisifs = boutons : `[data-boutons] button` (aucun réglé d'avance ; tant qu'un choix manque, l'outil affiche `[data-attente]` « … wählen »).
  Sélecteur stable : `[data-mini=<outil>] fieldset:nth-of-type(<n>) button:nth-of-type(<k>)`.
- Montants : `taper=#outil-<outil>-<champ>=<valeur>` (accueil : préfixe `start-`).
- Listes restantes (ville, mois, année, nombre d'associés) : `choisir=#outil-<outil>-<champ>=<valeur>`.
- Villes (`stadt`) : 1 Berlin, 2 Hamburg, 3 München, 4 Köln, 5 Stuttgart, 6 Leipzig. Chambres (`kammer`, boutons) : 1 München, 2 Frankfurt, 3 Köln. Cantons (boutons) : 1 Zürich, 2 Bern, 3 Basel-Stadt, 4 Zug.
- Accueil, outil `wegweiser` : 4 groupes de boutons dans l'ordre pays / activité / seul ou à plusieurs / responsabilité limitée (1 = Nein, 2 = Ja).
- Vérifier dans le script que l'écran a changé : `[data-attente]` a disparu et le gros chiffre attendu (ci-dessous) est visible, avant de confier les captures.

## Parcours commun (avant les cas)
`/de/ /de/kosten-gewerbeanmeldung/ /de/ug-gruendung-kosten/ /de/gmbh-gruendung-kosten/ /de/selbststaendig-machen/ /de/freiberufler-anmelden/ /de/gmbh-gruenden-oesterreich/ /de/schweizer-gmbh-gruenden/`

## Cas 1 — cœur de cible, 45 ans
Portrait : Sabine, 45 ans, employée de bureau à Munich (30 h par semaine), à l'aise avec son téléphone, ne connaît rien au sujet, ne lit pas les longs paragraphes. Elle veut ouvrir seule une boutique en ligne à côté de son emploi et gagner environ 6 000 € par an. Sa question : « Was muss ich anmelden und was kostet das? »
```
--neuf '/de/|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(1) button:nth-of-type(1)|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(2) button:nth-of-type(1)|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(3) button:nth-of-type(1)|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(4) button:nth-of-type(1)'
'/de/kosten-gewerbeanmeldung/|choisir=#outil-gewerbekosten-stadt=3|cliquer=[data-mini=gewerbekosten] [data-boutons] button:nth-of-type(1)'
'/de/nebengewerbe-anmelden/|taper=#outil-ihkbeitrag-nebengewinn=6000|cliquer=[data-mini=ihkbeitrag] [data-boutons] button:nth-of-type(1)'
```
Attendu : accueil « Einzelunternehmen », 1. Gewerbeamt, 2. Finanzamt, lien « Ihr Fahrplan mit Daten » ; Gewerbeanmeldung in München « 50 € bis 60 € » ; IHK-Beitrag « 0,00 € », alerte « Befreit als Existenzgründer im 1. und 2. Jahr ».

## Cas 2 — jeune pressé, 24 ans
Portrait : Jonas, 24 ans, développeur à Berlin, très à l'aise avec les applis, ferme la page s'il ne comprend pas en quelques secondes. Il veut créer une UG avec un ami (2 associés) avec 2 000 € de capital. Sa question : « Was kostet uns die UG? »
```
--neuf '/de/|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(1) button:nth-of-type(1)|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(2) button:nth-of-type(1)|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(3) button:nth-of-type(2)|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(4) button:nth-of-type(2)'
'/de/ug-gruendung-kosten/|taper=#outil-ugkosten-kapital=2000|choisir=#outil-ugkosten-gesellschafter=2'
```
Attendu : accueil « UG oder GmbH », lien « UG- und GmbH-Kosten berechnen » ; UG : « 530,86 € » (Notar 230,86 €, Registergericht 300,00 €).

## Cas 3 — senior méfiante, 61 ans (lit couramment l'allemand)
Portrait : Helga, 61 ans, traductrice à Hambourg, téléphone pour WhatsApp et la météo, lit lentement, se méfie de l'e-mail et ne comprend pas les sigles. Elle se met à son compte comme traductrice (profession libérale) le 1er février 2027. Sa question : « Wo muss ich mich melden und bis wann? »
```
--neuf '/de/|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(1) button:nth-of-type(1)|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(2) button:nth-of-type(3)|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(3) button:nth-of-type(1)|cliquer=[data-mini=wegweiser] fieldset:nth-of-type(4) button:nth-of-type(1)'
'/de/selbststaendig-machen/|taper=#outil-fahrplan-tag=1|choisir=#outil-fahrplan-monat=2|choisir=#outil-fahrplan-jahr=2027|cliquer=[data-mini=fahrplan] [data-boutons] button:nth-of-type(2)'
'/de/freiberufler-anmelden/|choisir=#outil-freiberuf-beruf=4|choisir=#outil-freiberuf-monat=2'
```
Attendu : accueil « Einzelunternehmen », 1. Finanzamt (Fragebogen binnen eines Monats), 2. Gewerbeamt « keine Anmeldung », lien « Wo Freiberufler sich melden » ; Fahrplan : Tätigkeitsbeginn 1. Februar 2027, Berufsgenossenschaft bis 8. Februar 2027, Fragebogen ans Finanzamt bis 1. März 2027 ; page Freiberufler : métier « Ingenieur, Journalistin, Dolmetscher, Übersetzerin », mois Februar.

## À dire aux testeurs
- L'accueil ne donne aucun résultat avant les quatre réponses : c'est voulu (aucun choix imposé).
- Les pages Österreich et Schweiz du parcours commun sont capturées AVANT tout choix : l'outil y affiche « … wählen ».
- Hambourg : la ville ne publie pas de montant pour une personne seule ; l'outil affiche « kein veröffentlichter Betrag » (ce n'est pas une panne).
- Passage anglais (facultatif) : mêmes cas sur `/en/`, `/en/trade-registration-cost/`, `/en/side-business-chamber-fee/`, `/en/ug-formation-cost/`, `/en/self-employment-timeline/`, `/en/freelancer-registration/` avec `--langue=en-GB` (mêmes identifiants de champs).

## Non fait ici (interdit par le brief de relecture)
Aucune capture, aucun Playwright, aucun `check:navigateur` : les sélecteurs ci-dessus sont déduits du HTML produit (`dist/`), pas essayés dans un navigateur. Premier geste à vérifier au lancement : `fieldset:nth-of-type(n)` dans `[data-mini=wegweiser]`.
