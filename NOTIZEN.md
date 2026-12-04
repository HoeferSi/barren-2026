# Arbeitsnotizen (nicht Teil der Webseite)

Interne Notizen zur Choreo und zur Seite. Wird von GitHub Pages nicht ausgeliefert
(siehe `_config.yml`).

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
| C6 | Reihenfolge der Schlange hinter dem Sitzer: zuerst Geweckter (Laurenz), dann Nico, dann Simon, **Julian ist Fixpunkt als Letzter**. Bei Widersprüchen: Julian zuletzt, Rest logisch auffüllen | `slot` |
| C7 | Gestackte Rollen: Der Sitzer rollt zuerst. Während der Rolle des Vorderen grätscht der Nächste an seinem Platz auf und rollt danach selbst; jeder landet direkt hinter dem Vorderen. Der Letzte (Julian) grätscht nur auf | Bildreihenfolge, feste x-Werte |
| C8 | Gestackte Rollen: Am Ende sitzen alle fünf gestapelt auf Barren 1 (Sitzer vorne am Ende), Beine dürfen schematisch überlappen, aber nicht über das Barrenende hinaus | feste x-Werte (Abstand 0,55 m, Rolle 0,75 m) |

Noch nicht relativ umgesetzt (bei Änderungen prüfen): C1, C4, C7, C8. Die Barren-Positionen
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

- Bei „Beine abgewinkelt“ an den Ringen (Rolle Vorbereitung) sind Hüfte und Knie gebeugt.
- Schlaf-Abgänge: Die Person liegt neben dem Barren, Kopf nach außen. Wie weit sie in die
  Tiefe fällt, zeigt die Seitenansicht nicht.
