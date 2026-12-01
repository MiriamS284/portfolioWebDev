# Grafiken für die Case Studies

Ablaufgrafiken (1600 × 900, DE/EN), die über `docs/relaunch/case-studies.md` in die Case Studies eingebunden werden
(`![Alt-Text](graphics/<name>-de.png "Bildunterschrift")`). Das Seed-Skript lädt sie beim Einspielen nach Sanity hoch.

## Neu erzeugen

Texte stehen in `make.py`. Zum Rendern werden Python, Playwright und Chrome benötigt:

```
pip install playwright
mkdir fonts && cp ../../../app/fonts/*.woff2 fonts/
python3 make.py
```

Die Bilder landen in `out/`. Danach in diesen Ordner kopieren und die Case Studies neu einspielen.
