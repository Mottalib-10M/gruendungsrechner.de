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


---

# Mise à jour du 2026-11-27 (correctif D porté, tour 02)

Commande (port `auto`, un `--neuf` par persona, dans l'ordre des testeurs 1, 2, 3) :
```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh . auto reports/test-naif-2026-11-27-tour02/captures --langue=de-DE --site=gruendungsrechner.de \
 /de/ /de/kosten-gewerbeanmeldung/ /de/ug-gruendung-kosten/ /de/selbststaendig-machen/ /de/freiberufler-anmelden/ /de/gmbh-gruenden-oesterreich/ /de/schweizer-gmbh-gruenden/ \
 --neuf '/de/|W1=1|W2=1|W3=1|W4=1|W5=2' '/de/kosten-gewerbeanmeldung/?form=1|choisir=#outil-gewerbekosten-stadt=3' '/de/nebengewerbe-anmelden/|taper=#outil-ihkbeitrag-nebengewinn=6000|cliquer=[data-mini=ihkbeitrag] fieldset:nth-of-type(1) [data-choix="1"]' \
 --neuf '/de/|W1=1|W2=1|W3=2|W4=2' '/de/ug-gruendung-kosten/?gesellschafter=2|taper=#outil-ugkosten-kapital=2000' \
 --neuf '/de/|W1=1|W2=3|W3=1|W4=1' '/de/selbststaendig-machen/?art=2|choisir=#outil-fahrplan-monat=2|cliquer=[data-mini=fahrplan] [data-choix="2027"]' '/de/freiberufler-anmelden/|choisir=#outil-freiberuf-beruf=4|choisir=#outil-freiberuf-monat=2'
```
`Wn=k` ci-dessus = `cliquer=[data-mini=wegweiser] fieldset:nth-of-type(n) [data-choix="k"]` (écrit en entier dans la commande lancée).
Accueil : 1 pays (1 DE), 2 activité (1 Handel/Dienstleistung, 3 Freier Beruf), 3 seul / à plusieurs, 4 responsabilité (1 Nein, 2 Ja), 5 « Neben einem Job? » (n'apparaît qu'en DE, sans responsabilité limitée, hors Freier Beruf ; 2 = Ja).
Les liens du résultat reprennent les réponses par l'adresse : `?form=1` (Gewerbeanmeldung), `?gesellschafter=2` (UG), `?art=2` (Fahrplan) ; les cas suivent ces liens.

Attendu :
- Cas 1 : accueil « Nebengewerbe (Einzelunternehmen) », ligne « Gewerbeanmeldung, je nach Stadt (5 Städte gelesen) : 15 € bis 112 € », 5 démarches (Gewerbeamt, Finanzamt, Berufsgenossenschaft, Krankenkasse, IHK-Beitrag 0 € bis 5.200 €), étape suivante « Nebengewerbe anmelden » ; Gewerbeanmeldung München « 50 € bis 60 € » (forme reprise de l'adresse) ; IHK 0,00 € « Befreit als Existenzgründer… », ligne « Ab dem 3. Jahr ».
- Cas 2 : accueil « UG oder GmbH », « Notar und Handelsregister (UG, 1.000 € Stammkapital, zwei Gesellschafter) : 530,86 € » ; page UG avec 2 associés repris : 530,86 €, libellé « Notar und Handelsregister Ihrer UG », note « Dazu kommen… ».
- Cas 3 : accueil « Freier Beruf, allein », « Gewerbeanmeldung : keine, also 0 € », mêmes 5 démarches ; Fahrplan (Freier Beruf repris) : 1. Februar 2027, BG bis 8. Februar 2027, Fragebogen bis 1. März 2027, étape suivante ELSTER ; Freiberufler : « Freiberuflich », Fragebogen bis 1. März 2027.

---

# Mise à jour du 2026-11-27 soir (correctifs D3 et D4, tour 03)
Commande : `reports/logs/lancer-tour03.sh` (mêmes gestes que le tour 02, `--sans-statique`, dossier `test-naif-2026-11-27-tour03`).
Attendu en plus du tour 02 :
- Boutons repris de l'adresse **enfoncés**, sans « Beispiel: … » dessous : `?form=1` (Gewerbeanmeldung, « Ich allein »), `?gesellschafter=2` (UG), `?art=2` (Fahrplan, « Freier Beruf »).
- Démarches dans l'ordre des échéances : Gewerbeamt, Krankenkasse, Berufsgenossenschaft, Finanzamt, Kammer.
- Accueil : une seule sortie, le lien du « Nächster Schritt » (cas 1 « Betrag für Ihre Stadt », cas 2 « UG-Kosten mit Ihren Angaben », cas 3 « Fahrplan mit Daten ») ; cas 1 : IHK « … als Existenzgründer … im 1. und 2. Jahr 0 € bis 25.000 € Gewinn », « 5 von 6 Städten mit Betrag » ; cas 2 : ligne « Zusammen, je nach Stadt ».
- Cas 1 IHK : ligne « Im 1. Jahr zusammen mit der Gewerbeanmeldung in München » ; cas 2 UG : ligne « Zusammen mit der Gewerbeanmeldung, je nach Stadt », chapeau « … allein …, 530,86 € zu zweit » ; cas 3 Fahrplan : étape suivante « Bis 8. Februar 2027 … Berufsgenossenschaft … ».

---

# Mise à jour du 2026-11-27 nuit (D5 à D8, tour 04)
Commande : `reports/logs/lancer-tour04.sh` (outils de la copie `reports/trame-2026-11-27/banc-D/_trame/test-naif`, même verrou).
Ajouts au parcours commun, pour voir D8 : `/de/freiberufler-anmelden/|cliquer=[data-mini=freiberuf] [data-choix="2027"]` (clic sur le bouton d'exemple déjà enfoncé : la mention part), `/de/kosten-gewerbeanmeldung/?form=1&stadt=3&online=1` (tout repris : « Ihre Angaben von der vorigen Seite »), `/de/ug-gruendung-kosten/?gesellschafter=2` et `/de/selbststaendig-machen/?art=2` (repris en partie : « Ihre Angabe … Noch Beispielwerte »).
Cas 3 : 2027 cliqué AVANT le mois (après un autre champ touché, le clic sur le bouton d'exemple ne change rien à l'écran : anomalie de captures.mjs).
Numéros : cas 1 = 13-15, cas 2 = 16-17, cas 3 = 18-20.
