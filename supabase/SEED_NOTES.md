# Note despre `seed_menu.sql`

Sursă: „Технологические карты меню” (19 fișe, în rusă). Traducerile RO și EN sunt făcute din text; recitește-le.
Verificat automat față de document: număr fișe, prețuri, greutăți și număr de ingrediente per fișă (0 diferențe).

## Decizii luate
- **Alergeni**: s-au inserat DOAR cei declarați explicit în fișe. Declarațiile „probabil/verifică" (gluten în tempura și pesmet) au fost incluse, fiindcă fișa le listează ca alergen.
- **Somon**: „сёмга” și „лосось” sunt un singur ingredient (RO „Somon”, RU „Лосось”). Numele produselor păstrează formularea din document.
- **Gramaje**: unde fișa dă „1 foaie”, „3 buc”, „8 puncte” sau interval („50–60 g”), valoarea e în nota de cantitate, nu în grame.
- **Greutate produs cu interval**: „Маки сёмга” 155–160 g → 158 g.
- **Bucăți**: documentul nu le specifică. Se aplică implicitul 8 (regula stabilită), mai puțin WOK (udon/soba), unde nu se afișează.
- **Descrierile** pentru client sunt scrise doar din compoziția fișei (nu din „Технология”, care e internă).
- **Categorii** create: Maki, Rulouri, Rulouri calde, Rulouri de autor SOYU, WOK / Tăiței.

## De confirmat înainte de lansare (siguranța clienților)
Alergeni posibili, NEinserați fiindcă fișa nu îi declară ferm:
- Maioneză (05), sos spicy (07), aluat tempura la creveți (07, 18): posibile ouă, gluten, soia.
- Sos unagi (16, 17): documentul zice „posibile soia și gluten”.
- „Sos la alegere” (14, 15): alergenii depind de sos; fișa cere specificații pe fiecare sos.
- Fișa 01 (Maki avocado) declară „alergeni nespecificați”: s-a lăsat fără alergeni.

Cantități nespecificate în fișe (ingredientul apare fără gramaj): migdale (05), maioneză (05, doar „8 puncte”), sos spicy (07), susan (08, 17), sos unagi (16).

Alte observații din document: la IMPERIAL, suma ingredientelor fără nori = 285 g, egală cu ieșirea declarată (nori nu e inclus); verifică prin cântărire.

## Băuturi (`seed_drinks.sql`, din factura furnizorului)
- Cerințe: migrările `005_unit.sql` și `006_drinks_variants_flavors.sql`. Se poate rula de mai multe ori.
- **Prețuri**: nu sunt în factură (sunt de achiziție, iar în poză sunt acoperite). Totul se inserează cu preț 0 și `is_available = false` — nu apare în meniu până completezi prețul în admin și bifezi „Disponibil”.
- Sucurile care diferă doar prin gust sunt un singur produs cu **gusturi** (Tymbark Mix, Tymbark 250 ml, Tymbark nectar 1 L, Fructele lumii, TEDI). Apa Bucovina are **variante** 330 / 500 ml.
- De confirmat / completat: volumul la „Mionetto Prosecco brut Treviso DOC” (tăiat în poză, rămâne gol); „0,7” de la Ampre roze (presupus 0,75 L); „LC” de la Rădăcini Blanc de Blancs / Blanc de Noir (nu e folosit); „Sergio” de la Mionetto MO (omis); „Merișcare” citit ca Merișoare (incert); codurile de bare nu se stochează.
- Alergeni: nu am adăugat „Dioxid de sulf și sulfiți” la vinuri/spumante fără să văd etichetele — de confirmat și de bifat din admin.
- Din factură NU sunt băuturi și nu s-au inserat: saci 160 L, bureți de bucătărie, mănuși nitril, maioneză AKKARGA 4,9 kg, ulei Spornic 5 L.
