# Changelog

## Unreleased: Historical constellation figures
- Paired all nine starter star charts with locally bundled plates from Sidney Hall's public-domain *Urania's Mirror*.
- Added attribution, plate mapping and a note that historical figures are not geometrically aligned to modern coordinate charts.

## Unreleased: Sourced star map and creator page
- Replaced manually placed constellation diagrams with charts plotted from J2000.0 coordinates.
- Added attribution for the Sky & Telescope line-pattern dataset and its CC BY-SA 2.0 licence.
- Added a public creator page and metadata for Ryan Candish, Ryan Water, and Rhyn Canvas.
- Added a sitemap and crawler instructions for the public static pages.

## Unreleased: Starter Star Map
- Added an offline, interactive Star Map with a starter constellation index.
- Added links from the welcome screen and the Library.
- Replaced generic generated shapes with recognizable star patterns for the starter regions.

## Unreleased: Intro-first navigation
- Added an intro-first front door at index.html.
- Added library.html as the Great Hall while preserving the existing Library files.
- Linked the welcome page to the Library and added a return link in the Library header.
- Updated the README to explain local and live entry points.
- Used explicit index.html paths so the offline links work under file://.

## Stage 1: Static Great Hall shell
- Added index.html, CSS, JavaScript, and sample data (4 sample entries across 12 houses).
- Sample content only. Entries are marked "sample" and are not verified.

## Stage 2 (started): Astronomy and text records
- Added data/astronomy.js with four records: Orion (draft), Pleiades, Regulus, and The Art of War. These replace the sample records.
- Each record carries a status and lists its sources. Where a source is only a lead, it's marked as one.

## Stage 2: Orion update
- Revised the Orion constellation record and added Betelgeuse and Rigel records. Distances are ranges with their sources. Catalogue checks are still pending.

## Stage 2: Astronomy records consolidated
- Merged the Orion update into data/astronomy.js, so all astronomy records are in one file. Removed data/orion.js.
