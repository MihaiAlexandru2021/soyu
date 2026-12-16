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
