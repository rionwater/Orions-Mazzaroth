# Changelog

## Unreleased: House records build-out
- Added draft records for psyche, myth, religion, language, people, history, places, earth, philosophy, science and transmission in data/houses/ (one file per house, loaded after the knowledge files on the Library and Star Map pages).
- Left out five records whose IDs Copilot already supplies (LAN-CUNEIFORM, REL-QURAN, REL-BHAGAVAD-GITA, TXT-DEAD-SEA-SCROLLS, TXT-LIBRARY-ALEXANDRIA), so each ID exists once.
- Every new record has at least two sources. Wikipedia appears only as a lead. Records about living or Indigenous cultures, and the Māori language record, are marked as needing review by people from those communities.
- Pending across the new records: primary texts and catalogues have not been checked for most entries, and disputed dates or figures are recorded as disputes.

## Unreleased: Review and housekeeping
- Checked the Stage 3 snapshot: all JavaScript passes syntax checks, no credentials in the files, 82 records with no duplicate IDs and no broken `related` links.
- Confirmed `data/astronomy.js` holds the 15 astronomy records through Mintaka, plus the Art of War record under transmission.
- Ignored `data/external/` so raw dataset downloads stay out of Git.

## Unreleased: Stage 3 command parser
- Fixed `show sources` printing `[object Object]` for structured sources; it now prints each source as readable text.
- `show related subjects` now names the related entries instead of pointing to the side panel.
- `go to`, `open`, `read` and similar commands with no target now ask for a target.
- Unmatched subjects now get nearby suggestions, and a single clear match opens directly. Ambiguous matches are listed for the user to choose from.
- Date targets such as `go to 1200 AD` say that no timeline is indexed yet, rather than failing as an unknown subject.
- Navigation clears the previous message, so stale replies no longer remain on screen.

## Unreleased: Expanded non-astronomy houses
- Added five sourced draft entries to each of the 11 non-astronomy houses.
- Loaded the additional records in both the Library and Star Map pages.
- Documented the expanded record set and retained draft evidence labels for review.

## Unreleased: Starter content across all knowledge houses
- Added a sourced draft anchor entry to each of the 11 non-astronomy houses.
- Added visible evidence classifications and linkable structured citations, while preserving legacy string citations.
- Cross-linked Genesis with the Dead Sea Scrolls as textual witnesses.

## Unreleased: Complete constellation index
- Expanded the Star Map from 9 starter regions to all 88 IAU constellations.
- Added the 86 star figures available in the attributed Sky & Telescope dataset; Mensa and Microscopium are listed with chart-data gaps called out.
- Added constellation and Bayer-designation search, chart-data fallbacks, and a scrollable region list.
- Added a confirmation-based iTerm2 push script for the configured GitHub repository.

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
