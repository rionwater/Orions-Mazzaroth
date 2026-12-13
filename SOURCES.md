# Sources

## Starter Star Map

The Star Map's starter coordinates and line connections are adapted from
Sky & Telescope's *SnT_constellations.txt*, a constellation line and coordinate
dataset supplied by Sky & Telescope and current as of 2014. The source gives
right ascension and north-polar distance for epoch J2000.0, along with line
sequence and visual magnitude.

The adapted subset in `data/star-map.js` contains nine starter constellations.
North-polar distance was converted to declination; the app projects the
coordinates into a gnomonic chart. This is a derivative dataset distributed
under CC BY-SA 2.0. Attribute it to Sky & Telescope, link to the source and
licence, and share adaptations under the same terms.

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
