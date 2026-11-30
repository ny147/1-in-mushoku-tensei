# World atlas redraw

Use the supplied Mushoku Tensei map as a geographic reference so players can recognize where the six playable regions sit and how the continents relate to each other. Draw the artwork in Six-Faced Life’s illustrated atlas style.

## Decisions from the interview

| # | Decision |
| --- | --- |
| 1 | Redraw the World atlas and chronicle mini-map. Keep the six playable regions and add landmarks as labels. |
| 2 | Follow the reference’s major landmasses, island chains, and sea passages. Simplify the coastlines for mini-map legibility. |
| 3 | Include 8–12 atlas labels. Fittoa, Rikarisu, Zant Port, and Wind Port are required. Prioritize places encountered in play for the remaining labels. |
| 4 | Show ports and sea passages clearly. Omit travel routes and episode annotations. |
| 5 | Use the same geography on the mini-map and label only the player’s current region. |
| 6 | Keep a small **You** pin on the atlas while the player browses a different region. Highlight the browsed region independently. |
| 7 | Fit the whole world by default on phones, keep the region picker, and offer **View larger map** for label reading. |
| 8 | Use muted blue seas, warm land colors, and light terrain detail. |
| 9 | Make the larger phone map a reading view. The existing phone picker changes regions. |
| 10 | Draw one original SVG and reuse it in every view. |

## Approach

Original SVG artwork was selected for consistent geometry and sharp detail across the small overview and larger reading view. A painted image with overlaid labels would allow richer texture and require a larger source asset for comparable detail. A shared artwork layer and translated interface overlays let each view control its label density and interactions.

Anchor the western sweep of the Central Continent, the southwestern Begaritt landmass, the southeastern Millis landmass, the northeastern Demon Continent, and the northern Heaven Continent to the reference. Preserve the narrow eastern passage between the ports and the southern and northern island chains. Use original silhouettes, coast lines, relief marks, and terrain washes derived from those broad shapes. Keep open water around the crossing points. Apply the existing atlas and chronicle typography to map text.

## Map content and interaction

- The six existing regions remain the atlas choices. The desktop map buttons and region list continue to open region details. An unfinished life supplies the current-location pin across atlas selections. After an ending, the atlas initially browses the last region and omits the pin.
- Use ten labels. Sharia, Millishion, and Rapan are additional settlements already represented in the game. Central Continent, Millis Continent, and Heaven Continent orient the reader. The seven settlement, region, and port landmarks have map anchors. The three continent captions sit in nearby clear space. Existing region names continue to identify playable choices.
- The mini-map shows the current region marker and a single translated region label. The full atlas layout fits the phone viewport. The larger map has a scrollable reading canvas, a labeled close control, Escape dismissal, and focus return to its opener. It retains the atlas landmarks and any current-location pin. Region labels in that view are read-only.
- Keep English and Thai text in the app’s translation layer. Preserve current selection through the larger map’s open and close cycle. Map placement is approximate and specific to this illustration. Birth weights, seeded outcomes, travel rules, place identifiers, and existing saves continue to use the existing simulation data.

## Acceptance checks

- Compare the rendered map with the supplied reference for the relative geography and clear passages. Inspect all six region anchors and the selected and current indicators in English and Thai.
- Exercise desktop buttons and list with the keyboard. On phones at 320 and 390 CSS pixels, verify overview fit, the picker, larger map scrolling, close and Escape, and focus return. Confirm the mini-map has only its current-region label.
- Run the app’s test suite and production build. Use a separate preview origin for browser checks, then review the complete task diff.
