# Sources

## Starter Star Map

The Star Map's coordinates and line connections are adapted from
Sky & Telescope's *SnT_constellations.txt*, a constellation line and coordinate
dataset supplied by Sky & Telescope and current as of 2014. The source gives
right ascension and north-polar distance for epoch J2000.0, along with line
sequence and visual magnitude.

The adapted data in `data/star-map.js` contains 86 constellation figures.
North-polar distance was converted to declination, repeated coordinate entries
were consolidated, and line sequences were retained. The source does not supply
figures for Mensa or Microscopium, so those two IAU regions appear in the index
without a chart. The source labels one Eridanus line group `Erj`; this adaptation
normalises that apparent abbreviation typo to `Eri`.

The app projects the coordinates into a gnomonic chart, with a local
equirectangular fallback for regions that do not fit safely in that projection.
This is a derivative dataset distributed under CC BY-SA 2.0. Attribute it to Sky
& Telescope, link to the source and licence, and share adaptations under the
same terms.

- Original data and field/line definitions:
  [Stellarium Modern (Sky & Telescope) `SnT_constellations.txt`](https://github.com/Stellarium/stellarium/blob/de229965ce1951bb35fc5c73a210541e49648b91/skycultures/modern_st/SnT_constellations.txt)
- Sky-culture description, authors and licence:
  [Stellarium Modern (Sky & Telescope) `description.md`](https://github.com/Stellarium/stellarium/blob/de229965ce1951bb35fc5c73a210541e49648b91/skycultures/modern_st/description.md)
- Sky-culture contributors: Paul Krizak and Jonathan E. Piskor, extended by G. Zotti.
- Licence: [Creative Commons Attribution-ShareAlike 2.0](https://creativecommons.org/licenses/by-sa/2.0/)

The patterns are the modern Western line convention used by Sky & Telescope;
they are not the IAU constellation boundaries, and other atlases and cultures
may connect or depict stars differently. The source notes that a few line
vertices are placed near, rather than exactly on, a star. The chart is
illustrative, not a navigation tool.

`data/star-map.js` is a modified adaptation of this source and is offered under
CC BY-SA 2.0. Other project files are not relicensed by this source entry.

## Historical constellation plates

The Star Map also displays historical figure plates alongside the modern
coordinate charts. They are scans of Sidney Hall's *Urania's Mirror* (London,
1824), a public-domain work. The plates show their original neighboring
constellations and historical arrangement; they are not registered to the
modern J2000.0 plots. Carina is represented by Argo Navis, the historical ship
later divided into Carina, Puppis, and Vela.

- Original work: [Library of Congress catalogue record for *Urania's Mirror*](https://www.loc.gov/item/2013645050/)
- Scanned plates: [Wikimedia Commons category](https://commons.wikimedia.org/wiki/Category:Urania%27s_Mirror)
- Bundled static copies were mirrored from [Urania — Star Myths](https://github.com/eng-AhmedMahmoud/urania/tree/main/public/myth), whose credits identify the engravings as public domain scans from Wikimedia Commons.
- Plate mapping: Orion, plate 29; Taurus, plate 17; Leo, plate 20; Lyra, plate 14; Piscis Australis, plate 26; Scorpius, plate 23; Boötes, plate 10; Argo Navis, plate 32; Canis Major, plate 30.

The individual scan records are linked here so each plate can be checked:

- [Orion · plate 29](https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Orion_(best_currently_available_version_-_2014).jpg)
- [Taurus · plate 17](https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Taurus.jpg)
- [Leo Major and Leo Minor · plate 20](https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Leo_Major_and_Leo_Minor.jpg)
- [Lyra and neighboring figures · plate 14](https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Lacerta,_Cygnus,_Lyra,_Vulpecula_and_Anser.jpg)
- [Piscis Australis · plate 26](https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Aquarius,_Piscis_Australis_%26_Ballon_Aerostatique.jpg)
- [Scorpius · plate 23](https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Scorpio.jpg)
- [Boötes and neighboring figures · plate 10](https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Bootes,_Canes_Venatici,_Coma_Berenices,_and_Quadrans_Muralis.jpg)
- [Argo Navis · plate 32](https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Noctua,_Corvus,_Crater,_Sextans_Urani%C3%A6,_Hydra,_Felis,_Lupus,_Centaurus,_Antlia_Pneumatica,_Argo_Navis,_and_Pyxis_Nautica.jpg)
- [Canis Major · plate 30](https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Canis_Major,_Lepus,_Columba_Noachi_%26_Cela_Sculptoris.jpg)

The plate images remain separate from the J2000.0 charts so their historical
orientation and the limits of their correspondence are clear. The image files
are bundled in `assets/images/constellations/`; no image is loaded from the
network at runtime.

## Knowledge-house starter records

The draft records in `data/knowledge.js` and `data/knowledge-volume-2.js`
include source objects with links and specific sections or catalogue
identifiers where available. The first batch includes Jung's *Collected Works*
and Shamdasani's history of analytical psychology; the British Museum's
Gilgamesh Flood Tablet and Rosetta Stone records; the Jewish Publication
Society Tanakh and Society of Biblical Literature's Bible Odyssey; Smithsonian
Human Origins and Global Volcanism Program records; Manatū Taonga's NZHistory
treaty texts and comparison; UNESCO's Göbekli Tepe listing; Plato's *Republic*
and the Stanford Encyclopedia of Philosophy; OpenStax *Astronomy 2e* and the
Gaia mission paper; and the Israel Museum's Digital Dead Sea Scrolls.

The second batch adds five draft entries to each non-astronomy house, drawing
on scholarly reviews, primary texts, university references, museums, and public
institutions. Each draft explains what its sources do and do not establish.
Online references record 14 December 2026 as their access-check date. Some
publisher and institutional sites block automated retrieval, so all draft
citations still need direct review before an entry is marked reviewed.
