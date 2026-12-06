# Arbeitsnotizen (nicht Teil der Webseite)

Interne Notizen zur Choreo und zur Seite. Wird von GitHub Pages nicht ausgeliefert
(siehe `_config.yml`).

## Stand der Choreo (2026-12-05)

| Phase | Bilder | Inhalt |
|---|---|---|
| Erstes Erwachen (0–21 s) | 20 | Schlafen auf den Barren (Leon/Julian B1, Nico/Laurenz B2, Simon steht unter den Ringen); Strecken + Grätschsitz in zwei Wellen; Schwünge; Julian & Laurenz fallen seitlich ab und schlafen auf der Matte |
| Trio-Part 1 | 16 | Simon: Hang → Hochziehen gebückt → Sturzhang → Kipphang → Kippe → Winkelstütz; Leon & Nico Krähe; Rolle vorwärts auf allen Geräten; Simon springt ab und weckt Laurenz, dann Julian; Nico geht ab (Schlaf-Abgang) und wacht selbst auf; alle stellen sich hinter Leon auf (B1) |
| Gestackte Rollenphase | 9 | Leon rollt zuerst bis ans Barrenende; jeder grätscht während der Rolle des Vorderen auf und landet hinter ihm (Laurenz, Simon, Nico); Julian grätscht nur auf |
| Abgang der Mitte (Name = Platzhalter) | 4 | Laurenz/Simon/Nico: Beine rüber (abwechselnd), Bauchlage quer, Abrollen vorwärts über den Holm beim Kopf, Landen im Sitzen außen. Leon & Julian sitzen |
| Schneller Teil 1 | 8 | Leon dreht sich auf B1 um (Seitsitz als Zwischenbild), sitzt Julian gegenüber; Simon läuft zu den Ringen, Laurenz & Nico zu B2 (Aufsprung in den Stütz); alle vier auf den Barren: 3 Vorschwünge, 2 Rückschwünge, beim 3. Vorschwung grätschen → Grätschsitz. Simon schaukelt im selben Takt, beim Grätschen Kipphang. Dann drehen sich Leon & Laurenz um (Bein rüber, Bein zurück); zweite Schwungrunde V-R-V-R-V, Simon dazu Streckumschwung rückwärts (Dislocate) aus dem Kipphang → hoch hinten im Takt der Rückschwünge. Danach Abgang: Leon & Laurenz fallen seitlich auf die Matte und schlafen, Simon Salto-Abgang, Julian & Nico landen im Grätschsitz |
| Solo Julian & Nico | 9 | Gespiegelt: seitliche Rolle (Zwischenbild: Bauchlage quer, Kopf schräg unter dem Barren, Beine gegrätscht), Schulterstand, Abrollen in den Oberarmhang, Vorschwung–Rückschwung–Vorschwung, Rolle rückwärts, Aufstehen auf den Holmen, Salto vorwärts zum Publikum, Landen. Währenddessen lassen Simon (Hebel) und Laurenz (zieht an den Ringen) die Ringe runter |
| Solo Laurenz | 1 | Platzhalter an Barren 2; die anderen versteckt (kauern) bzw. Leon schläft |
| Solo Simon | 2 | Platzhalter an Barren 1; im 2. Bild gehen Julian & Nico zu den Ringen, Laurenz holt die zwei Decken, Leon wartet versteckt hinter den Ringen |
| Iron Cross | 5 | Julian steigt auf den Kasten, Nico hilft ihn hoch in den Stütz an den (tiefen) Ringen → Nico & Laurenz gehen nach vorne und schütteln Decken (verdecken) → Leon kommt von hinten, kniet unter Julian → „Iron Cross“: Julian steht auf Leons Schultern, Arme seitlich zu den Ringen |
| Schneller Teil 2 | 7 | Alle laufen zurück in die Anfangsposition (Leon & Julian B1 gegenüber, B2 gespiegelt), Simon an die Ringe; alle vier Aufsprung in den Stütz; Vorschwung–Rückschwung–Vorschwung. Simon schaukelt nicht (Ringe zu niedrig): Hangwinkel → Sturzhang → Skin the Cat → Sturzhang → ablassen. Im 2. Vorschwung Abgang (Kehre) von Leon, Laurenz, Nico; Simon & Laurenz tauschen die Plätze, Leon & Nico verstecken sich |
| Trio-Part 2 | 6 | Julian (B1), Simon (B2, gespiegelt) und Laurenz (Ringe) gleichzeitig: Aufsprung in den Stütz, Dip mit Blick ins Publikum, hochdrücken, Schulterstand gegrätscht, nach vorne durchfallen (Barren: Oberarmhang-Vorschwung, Ringe: in den Hang), dann einfach runter auf den Boden. Weiter mit dem nächsten Part |
| Doppelrollen | 17 | Barren 1: immer zwei rollen gleichzeitig – oben auf dem Barren (nach links) und unten am Boden (nach rechts). Rechts anstellen → aufspringen und aufgrätschen, während der Vordere rollt → rollen → im Grätschsitz landen → seitlich runter → links anstellen → Bodenrolle → rechts anstellen. Start: links Leon, Julian; rechts Laurenz, Simon, Nico. Jeder rollt einmal oben und einmal unten |
| Finale | 8 | Alle auf ihre gewohnten Plätze (Leon bleibt, Julian rechts an B1, B2 gespiegelt, Simon an die Ringe); Aufsprung, V–R–V, mit den Füßen auf den Holmen landen, aufstehen, zusammenrücken, Hand auf die Schulter, ins Publikum winken. Simon: Streckhang, Klimmzug, rückwärts fallen lassen (Salto), schläft unter den Ringen. Ende |

Choreo ist einmal komplett durchbeschrieben. Nächster Schritt: Annahmen unten mit Simon durchgehen, Zeiten ergänzen, dann Abspiel-Modus; Iron Cross: was Simon währenddessen macht.

## Constraints (wie in der CAD-Modellierung)

Simon beschreibt vieles relativ zu anderen Dingen. Diese Beziehungen sollen erhalten
bleiben, wenn sich später Positionen, Personen oder Blickrichtungen ändern. Wo möglich
im Code relativ umsetzen (nicht als feste Meterzahl), sonst hier festhalten und beim
Ändern von Hand nachziehen.

| # | Constraint | Umsetzung |
|---|---|---|
| C1 | Erstes Erwachen: je zwei pro Barren, im Grätschsitz so weit auseinander, dass sich die Beine nicht überlappen (Hüftabstand ≥ ~2 m) | feste x-Werte in `choreo.js` |
| C2 | Die erste Gruppe (Leon & Nico) wacht/schwingt zuerst, die zweite (Julian & Laurenz) macht es nach | Bildreihenfolge |
| C3 | Im zweiten Schwungteil startet die zweite Gruppe ihren Vorschwung, wenn die erste Gruppe nach dem Spreizen zurückschwingt | Bildreihenfolge |
| C4 | Simon weckt zuerst die Person an dem Barren, an dem gleich jemand den Schlaf-Abgang macht (Platz frei machen), danach die andere | Bildreihenfolge, feste x-Werte |
| C5 | Aufstellen: Der Sitzer (Leon) rutscht nur so weit nach hinten, dass er mit seiner Rolle genau am vorderen Barrenende landet. Alle anderen stehen hinter dem Barren (Bildtiefe), eng, HINTER dem Sitzer; alle schauen wie der Sitzer | `queue`/`slot` + `QUEUE` in `choreo.js` (relativ) |
| C6 | Reihenfolge der Schlange hinter dem Sitzer: zuerst Geweckter (Laurenz), dann Simon, dann Nico (getauscht auf Simons Wunsch), **Julian ist Fixpunkt als Letzter**. Bei Widersprüchen: Julian zuletzt, Rest logisch auffüllen | `slot` |
| C7 | Gestackte Rollen: Der Sitzer rollt zuerst. Während der Rolle des Vorderen grätscht der Nächste an seinem Platz auf und rollt danach selbst; jeder landet direkt hinter dem Vorderen. Der Letzte (Julian) grätscht nur auf | Bildreihenfolge, feste x-Werte |
| C8 | Gestackte Rollen: Am Ende sitzen alle fünf gestapelt auf Barren 1 (Sitzer vorne am Ende), Beine dürfen schematisch überlappen, aber nicht über das Barrenende hinaus | feste x-Werte (Abstand 0,55 m, Rolle 0,75 m) |
| C9 | Abgang der Mitte: nur die drei Mittleren (nicht der vorderste Sitzer Leon, nicht der letzte Julian). Von vorne nach hinten abwechselnd: Bein rechts→links, links→rechts, rechts→links. Leon & Julian machen nichts | Bildreihenfolge, `front.at` L/R |
| C10 | Nach dem Bein-Rüber: auf den Bauch, waagerecht quer über beide Holme, Beine gestreckt zur Seite, auf der sie waren; Hände am Holm beim Kopf; Abrollen vorwärts über diesen Holm → jeder geht auf der Seite GEGENÜBER seinen Beinen ab | `front` (Stirnansicht) |
| C11 | Landung nach dem Abrollen: auf dem Hintern (zu niedrig für Hocke), Brust zeigt nach außen | `qLandSit` |
| C12 | Barren 2 ist zu Barren 1 gespiegelt: Nico macht dasselbe wie Leon, Laurenz dasselbe wie Julian, aber von der anderen Seite und mit umgekehrter Blickrichtung (Laurenz links/Kopf zu den Ringen, Nico rechts/Kopf nach außen) | `B2m(x)` in `choreo.js`; Boden-Positionen an B2 (Abgänge, Simons Wecken) von Hand gespiegelt |
| C13 | Schneller Teil 1: **Leon** dreht sich um (bleibt an seinem Platz), Leon & Julian sitzen sich gegenüber. B2 gespiegelt zu B1, diesmal **Laurenz ↔ Leon, Nico ↔ Julian**. Alle vier schwingen gleichzeitig; Simon schaukelt im selben Takt (Vor-/Rückschaukeln), beim Grätschen der anderen Kipphang | `B2m(x)` in `05-schneller-teil-1.js` |
| C14 | Schneller Teil 1, 2. Runde: Simons Streckumschwung endet hoch hinten **gleichzeitig mit dem 1. Rückschwung** der Barren-Turner; danach schaukelt er im selben Takt | Bildreihenfolge |
| C15 | Solo: Nico turnt gespiegelt zu Julian. Abgänge vor dem Solo nur Leon & Laurenz (Julian & Nico brauchen den Barren). Salto vom Barren quer **zum Publikum** (Julian: zu seiner rechten, Nico: zu seiner linken Seite) | `B2m(x)` in `06-solo-julian-nico.js`; Stirnansicht für Julian |
| C16 | Während eines Solos verstecken sich alle anderen in der Hocke hinter einem Barren oder schlafen. Laurenz-Solo an B2, Simon-Solo an B1. Gegen Ende von Simons Solo sammeln sich die anderen für das Iron Cross | Bildreihenfolge |
| C17 | Schneller Teil 2: Anfangsposition = Plätze aus dem Ersten Erwachen nach dem Vorrücken (Leon 0,75 / Julian 2,75 auf B1, sich gegenüber; B2 gespiegelt: Nico ↔ Leon, Laurenz ↔ Julian). Diesmal springen **alle vier** in den Stütz und schwingen gleichzeitig. Simon schaukelt **nicht** (Ringe hängen zu niedrig), sondern macht ein Element pro Schwung: Hangwinkel (Aufsprung) → Sturzhang (V1) → Skin the Cat / Hang rücklings (R1) → Sturzhang (V2) → ablassen (Abgang der anderen) | `B2m(x)` in `10-schneller-teil-2.js` |
| C18 | Schneller Teil 2 → Trio-Part 2: Simon und Laurenz tauschen die Plätze (Simon auf Laurenz’ Platz an B2, Laurenz an die Ringe). Im Trio-Part 2 turnt Simon gespiegelt zu Julian, Laurenz macht an den Ringen dasselbe, alle drei gleichzeitig | `B2m(x)` in `11-trio-part-2.js` |
| C19 | Doppelrollen: oben und unten rollt immer gleichzeitig je einer. Wer oben rollt, geht danach seitlich runter und stellt sich links unten an; wer unten rollt, geht nach rechts und stellt sich zum Aufgrätschen an. Der Nächste springt auf, während der Vordere oben rollt. Reihenfolge ergibt sich aus den Schlangen: oben Laurenz, Simon, Nico, Leon, Julian; unten Leon, Julian, Laurenz, Simon, Nico | `DR` (Plätze relativ) in `12-doppelrollen.js`, Bildreihenfolge |
| C20 | Finale: gleiche Plätze und Blickrichtungen wie im Ersten Erwachen (Leon 0,75 / Julian 2,75, B2 gespiegelt). Nach dem Landen auf den Holmen rücken die Partner zur Barrenmitte zusammen (Hand auf die Schulter); Simons Fallen und Schlafen läuft parallel zum Aufstehen und Winken | `F` + `B2m(x)` in `13-finale.js`, Bildreihenfolge |
| C21 | Ringe runterlassen während des Duos Julian & Nico: Simon bedient den Hebel (links, Seite Barren 1), Laurenz zieht die Ringe mit dem Körpergewicht runter. Ab dann hängen die Ringe tief (bis zum Ende). Unter den Ringen steht ein kleiner Kasten, nach links versetzt | `geraete: { R: { h: RINGE_TIEF } }` in `06-solo-julian-nico.js`, Geräte `K`/`H` in `choreo.js` |
| C22 | Iron Cross: Nico hilft Julian (über den Kasten) in den Stütz. Nico & Laurenz schütteln vorne Decken. Leon kommt von hinten, kniet, Julian steht auf Leons Schultern. Ringhöhe tief = so, dass Julians Füße im Kreuz auf Leons Schultern stehen | `RINGE_TIEF` (aus der Geometrie: 2,35 m in der Zeichnung), `decke: true` |

Noch nicht relativ umgesetzt (bei Änderungen prüfen): C1, C4, C7, C8, C12 (Boden-Positionen). Die Barren-Positionen
in der Rollenphase hängen an Leons Platz und den QUEUE-Abständen.

## Offene Punkte / TODO

- **Zeiten:** nur „Erstes Erwachen“ hat Zeiten (0–21 s, grob). Trio-Part 1 und die
  Gestackte Rollenphase haben noch keine.
- **Mobile-Variante:** Die Bühne ist sehr breit (≈ 3:1). Idee: im Hochformat einen Hinweis
  „Bitte Handy drehen“ zeigen und im Querformat die Bedienelemente kompakt machen
  (Toolbar einklappen, Bühne möglichst voll breit, Text unter der Bühne). Alternativ auf dem
  Handy die Fokus-Ansicht als Standard nehmen.
- **Abspiel-Modus:** zum Schluss aus den Freeze-Frames eine Animation machen
  (`MOVES` in `poses.js` sind dafür aufgehoben).
- **Aufräumen ganz am Ende:** ungenutzte Posen und `MOVES` löschen. Der Posen-Tab zeigt,
  was verwendet wird.

## Annahmen, die Simon noch bestätigen sollte

- Phasenname „Abgang der Mitte“ ist ein Platzhalter.
- Schneller Teil 1: Leon dreht sich über den Seitsitz an Ort und Stelle um. Hüftabstand Leon–Julian (und Laurenz–Nico) nur 2,2 m → im Vorschwung kommen sich die Füße in der Mitte sehr nah. Schwünge mit Händen neben der Hüfte, Landung im Grätschsitz an derselben Stelle (wie im Ersten Erwachen, Bild 11–15). Laurenz & Nico: Aufsprung in den Stütz direkt an ihrer Position.
- Solo: Simon sagte erst „Vorwärtsrolle“, dann „Rückwärtsrolle“. Aus dem Vorschwung im Oberarmhang geht es physikalisch in die **Rolle rückwärts** → so umgesetzt.
- Solo: „seitliche Rolle“ ist noch unklar → Platzhalter (Pose Grätschsitz, Beschriftung „Seitliche Rolle“).
- Simons Salto-Abgang von den Ringen aus dem Vorschaukeln (Richtung/Art noch nicht festgelegt), gleichzeitig mit dem Abgang von Leon & Laurenz. Was Leon, Laurenz und Simon während des Solos machen, ist offen (schlafen bzw. stehen).
- Iron Cross: Leon kniet (Kniestand, etwas abgesetzt) – „auf den Schultern stehen“ so gedeutet; Ringhöhe daraus abgeleitet. Der Kasten steht die ganze Choreo über da (nicht extra hingestellt). Julian steigt vom Kasten aus in Nicos Hände. Was Simon nach seinem Solo macht: offen.
- Schneller Teil 2: „Anfangsposition“ als Sitzplätze aus dem Ersten Erwachen gedeutet (Leon & Julian schauen sich an, nicht wie am Ende von Schneller Teil 1 in dieselbe Richtung). Simon: „Stützhang“ als **Sturzhang** gedeutet (Skin the Cat geht durch den Sturzhang); ein Element pro Schwung der anderen. Ringe hängen ab hier niedrig (Zeichnung weiter 2,5 m).
- Abgang von Leon, Laurenz, Nico im 2. Vorschwung (Schneller Teil 2) als **Kehre** (Vorschwung-Abgang seitlich über den Holm) gedeutet, Landung im Stand neben dem Barren. Danach verstecken sich Leon & Nico in der Hocke (wie C16). Simon lässt im Vorschaukeln los und landet.
- Trio-Part 2: Laurenz springt selbst in den Stütz an den Ringen (Ringe vermutlich niedriger; gezeichnet weiter mit 2,5 m). „Blick ins Publikum“ beim Dip am Barren = Kopf zum Publikum gedreht (der Körper steht ja längs zwischen den Holmen). „Nach vorne durchfallen“ = wie im Solo nach vorne abrollen in den Oberarmhang (Vorschwung), danach runter auf den Boden (von Simon bestätigt); an den Ringen vorwärts abrollen in den Hang. Julian/Simon machen den Schulterstand an ihrem Platz, die Beine sind seitlich gegrätscht (Seitenansicht nur angedeutet).
- Doppelrollen: Oben wird nach links gerollt (Blick nach links), unten nach rechts – so laufen beide Schlangen im Kreis. Die Bodenrolle passiert unter dem Barren (Tiefe in der Seitenansicht nicht sichtbar). Aufgrätschen: am rechten Barrenende in den Stütz springen, vorschwingen, vor den Händen im Grätschsitz landen. „Jeder einmal ganz durch“ = jeder rollt einmal oben und einmal unten → 5 Doppelrollen; bei der letzten (Julian oben, Nico unten) grätscht keiner mehr auf. Wer fertig ist, bleibt am Ende seiner Schlange stehen.
- Finale: „Leon bleibt an der Stelle“ = er muss nicht laufen, springt an seinem gewohnten Platz auf. Simon hängt während der Schwünge ruhig im Streckhang (Ringe niedrig), zieht sich beim Landen der anderen hoch (Klimmzug) und fällt beim Aufstehen rückwärts. Nach dem Landen auf den Holmen rücken die Partner auf den Holmen zur Mitte zusammen, damit sie sich an die Schulter fassen können, Blick ins Publikum.
- Stirnansicht wird nur in Bildern gezeigt, in denen jemand `front` hat (aktuell nur „Abgang der Mitte“).
- Stirnansicht = Blick von hinten in Blickrichtung der Turner; links/rechts aus Sicht der Turner.
  In der Seitenansicht sind die Querbewegungen nur angedeutet (z. B. Sitzen nach der Landung).

- Schulterstand: Die Oberarme liegen **vor** dem Körper (Brustseite) auf den Holmen – kopfüber zeigt die Brust nach 270°, also `uArm: 270` (Simons Korrektur).
- Bei „Beine abgewinkelt“ an den Ringen (Rolle Vorbereitung) sind Hüfte und Knie gebeugt.
- Schlaf-Abgänge: Die Person liegt neben dem Barren, Kopf nach außen. Wie weit sie in die
  Tiefe fällt, zeigt die Seitenansicht nicht.
