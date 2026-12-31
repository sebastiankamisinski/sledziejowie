# Tekstury do wygenerowania (Nano Banana)

1. Wklej prompt, zapisz obraz jako kwadrat **1024×1024** pod podaną nazwą w `public/textures/` (`.webp`, `.png` albo `.jpg`).
2. Uruchom grę ponownie. Plik sam zastępuje teksturę proceduralną, a wypukłości gra wylicza z jasności obrazu.
3. Brak pliku nic nie psuje: zostaje wersja proceduralna.

Do każdego promptu dopisz: `seamless tileable texture, orthographic top-down view, flat even lighting, no shadows, no text, no logos, photorealistic, square 1:1`

| Plik | Pokazuje | Gdzie | Prompt |
|---|---|---|---|
| `asfalt` | 2,2 × 2,2 m | jezdnie | `worn grey village road asphalt, fine 5-10 mm aggregate, slightly bleached by sun, no cracks, no markings, uniform brightness, 2.2 m wide area` |
| `kostka` | 1,6 × 1,6 m | chodniki, podjazdy | `light grey concrete paving blocks 20x10 cm in running bond, 3 mm sand joints, slight wear, 1.6 m wide area, exactly 8 blocks across` |
| `trawa` | 2,5 × 2,5 m | trawniki, pobocza | `short mown lawn in mid July, mixed green and slightly dry blades, a few clover leaves, no flowers, even density, 2.5 m wide area` |
| `zwir` | 1,5 × 1,5 m | drogi gruntowe, pobocza | `compacted light grey crushed limestone gravel 5-30 mm with beige dust, 1.5 m wide area` |
| `tynk` | 2 × 2 m | ściany (gra nakłada kolor) | `white fine-grained exterior render 1.5 mm grain, neutral white, no stains, no cracks, front view, 2 m wide area` |
| `dachowka` | 2 × 2 m | dachy (gra nakłada kolor) | `light neutral grey interlocking roof tiles in straight rows, front view perpendicular to roof slope, 2 m wide area` |
| `blacha` | 2 × 2 m | dachy z blachy (gra nakłada kolor) | `light neutral grey trapezoidal metal roofing sheet, vertical ribs, matte coating, front view, 2 m wide area` |
| `klinkier` | 1 × 1 m | słupki, kominy | `red-brown clinker brick wall, bricks 25x6.5 cm, running bond, grey mortar joints 1 cm, front view, 1 m wide area, exactly 4 bricks across` |
| `kora` | 1 × 1 m | pnie | `linden tree bark, vertical fissures, grey-brown, front view, 1 m wide area` |
| `drewno` | 1 × 1 m | słupy, sztachety | `weathered brown timber with vertical grain, front view, 1 m wide area` |

Najwięcej zmienią `asfalt`, `trawa` i `kostka`, więc zacznij od nich.
