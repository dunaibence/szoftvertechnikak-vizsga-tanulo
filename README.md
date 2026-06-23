# Szoftvertechnikák – Vizsgafelkészítő (interaktív)

Interaktív tanuló- és gyakorlóoldal a Szoftvertechnikák vizsgára. Offline fut, nincs backend.

Publikus oldal: https://dunaibence.github.io/szoftvertechnikak-vizsga-tanulo/

## Indítás

```bash
cd tanulo-oldal
npm install
npm run dev
```

Ezután a böngésző automatikusan megnyílik (általában http://localhost:5173).

## Mit tartalmaz

- **5 modul** a vizsga szerkezete szerint: TESZT (25p), F1 Nyelvi eszközök (15p),
  F2 WinUI/XAML (20p), F3 Szálkezelés (20p), F4 Tervezési minták (20p).
- Minden modulban **TANULÁS** (magyarázat + kidolgozott példák) és **GYAKORLÁS** (visszajelzéses feladatok).
- Három feladattípus valódi visszajelzéssel:
  - feleletválasztó / igaz-hamis (azonnali jó/rossz + magyarázat, a vizsga -1p logikája),
  - rövid válasz (kis/nagybetű és szóköz tűréssel),
  - kódírás (checklist-ellenőrzés ✔/✗ + mintamegoldás felfedése).
- **Próbavizsga mód** időzítővel és 100 pontos pontozással.
- Haladás mentése a böngészőbe (localStorage) – újratöltés után is megmarad.

## Tartalom forrása

A `VIZSGA_FELKESZULES.md` jegyzet és a korábbi (2019–2025) vizsgák elemzése.
A tananyag a `src/content/` mappában adatként szerkeszthető.
