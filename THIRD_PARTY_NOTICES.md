# Third-party components and texts

## Components

| Component | Use | License |
|---|---|---|
| QR Code Generator for JavaScript, Kazuhiko Arase | QR codes on the main screen (`docs/assets/js/qrcode.js`) | MIT |
| KaTeX 0.19.1, Khan Academy and other contributors | Formulas of the deep layer, set in advance (`docs/assets/js/formulas.js`, `docs/assets/css/katex.css`, `docs/assets/fonts/KaTeX_*`) | MIT |
| IBM Plex Sans, IBM Plex Mono | Interface typefaces (`docs/assets/fonts/ibm-plex-*`) | SIL Open Font License 1.1 |
| Caveat | Handwriting typeface (`docs/assets/fonts/caveat-*`) | SIL Open Font License 1.1 |

The font files of IBM Plex and Caveat were taken from the Fontsource packages without modification. The license texts are kept next to the files in `docs/assets/fonts`. The QR code generator carries its license notice in its own file header. The live server (`server/app.py`) was developed from the live server of the [Final Say workshop](https://github.com/utkukose/final-say-workshop), which has the same author and license. It runs on FastAPI and Uvicorn. These packages are installed separately and are not part of this repository.

The planets, the portraits, the galaxies, Yankı and the observatory are drawn by the code of this workshop. No image is taken from another source except the logo of the center.

## Texts of the letter model

The files in `docs/assets/data` hold two streams of lower-case letters and spaces. They were made with `tools/build/corpus.py`.

**English.** H. G. Wells, *The War of the Worlds* (1898), from Project Gutenberg eBook 36, https://www.gutenberg.org/ebooks/36. The header, the license text and the name of the project were removed.

**Turkish.** Eighteen stories by Ömer Seyfettin (1884–1920), in the public domain. The transcriptions were made by the volunteers of Vikikaynak (Turkish Wikisource) and were read through the open data files of https://github.com/birtohum/sesli-klasikler.

| Story | Permanent link of the version used |
|---|---|
| And | https://tr.wikisource.org/w/index.php?oldid=168656 |
| Başını Vermeyen Şehit | https://tr.wikisource.org/w/index.php?oldid=174448 |
| Bir Kayışın Tesiri | https://tr.wikisource.org/w/index.php?oldid=141198 |
| Çakmak | https://tr.wikisource.org/w/index.php?oldid=166552 |
| Diyet | https://tr.wikisource.org/w/index.php?oldid=151645 |
| Forsa | https://tr.wikisource.org/w/index.php?oldid=167612 |
| Kaşağı | https://tr.wikisource.org/w/index.php?oldid=172873 |
| Külah | https://tr.wikisource.org/w/index.php?oldid=140771 |
| Kurbağa Duası | https://tr.wikisource.org/w/index.php?oldid=155658 |
| Kurumuş Ağaçlar | https://tr.wikisource.org/w/index.php?oldid=151669 |
| Niçin Zengin Olmamış? | https://tr.wikisource.org/w/index.php?oldid=151667 |
| Pembe İncili Kaftan | https://tr.wikisource.org/w/index.php?oldid=173155 |
| Perili Köşk | https://tr.wikisource.org/w/index.php?oldid=168092 |
| Teke Tek | https://tr.wikisource.org/w/index.php?oldid=153082 |
| Topuz | https://tr.wikisource.org/w/index.php?oldid=166553 |
| Tos | https://tr.wikisource.org/w/index.php?oldid=153093 |
| Üç Nasihat | https://tr.wikisource.org/w/index.php?oldid=167958 |
| Yüksek Ökçeler | https://tr.wikisource.org/w/index.php?oldid=153284 |
