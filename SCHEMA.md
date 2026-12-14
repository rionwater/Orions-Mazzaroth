# Record schema (draft v0.1)

Status: draft. Changes go through CHANGELOG.md. The page does not read this file yet; it describes what records should contain.

## Identifiers
- Format: `PREFIX-SLUG`, uppercase. Examples: `AST-ORI` (constellation Orion), `AST-ORI-BETELGEUSE` (star in Orion), `AST-PLE` (Pleiades cluster), `TXT-ART-OF-WAR` (text).
- An ID is assigned once and never reused or renumbered. A retired record keeps its ID with status `superseded`.
- Display order (for example, alphabetical constellation lists) is stored separately and may change.

## Fields for every record
- `id`: stable identifier, as above.
- `title`: the human-readable name.
- `kind`: constellation, star, cluster, galaxy, nebula, person, text, place, culture, event, concept.
- `house`: primary house ID. `other_houses`: list of secondary houses.
- `summary`: one or two sentences, with no claims that lack a source.
- `status`: sample | draft | reviewed | superseded.
- `evidence`: one of the brief's labels: primary evidence, well-supported finding, scholarly interpretation, plausible hypothesis, disputed, speculative, unsupported/contradicted. Each record must say why it carries that label.
- `dates`: each date has a value, an uncertainty range, and the method used. Composition, manuscript and publication dates are separate fields.
- `sources`: each source has an author or institution, title, edition or version, location (page, line, section or catalogue entry), access date for online material, and a quotation only where needed (short, with location).
- `related`: a list of `{ id, relation }`, where relation is one of: `sky_region`, `physical`, `cultural`, `textual`, `see_also`.
- `revisions`: `{ rev, date, change, reason }`, newest first.

The Library renderer accepts source objects with `author`, `title`, optional `edition`, `location`, `url`, and `accessDate` fields. HTTP(S) URLs are rendered as links. Existing plain-string sources remain supported for legacy records.

## Astronomy
id: AST-PLE
title: Pleiades (M45)
kind: cluster
house: astronomy
other_houses: [myth]
status: sample
evidence: well-supported finding
sky_region: TAU
catalogues: [Messier M45]
related: [{ id: AST-ORI, relation: cultural }]
cat > SCHEMA.md <<'EOF'
# Record schema (draft v0.1)

Status: draft. Changes go through CHANGELOG.md. The page does not read this file yet; it describes what records should contain.

## Identifiers
- Format: `PREFIX-SLUG`, uppercase. Examples: `AST-ORI` (constellation Orion), `AST-ORI-BETELGEUSE` (star in Orion), `AST-PLE` (Pleiades cluster), `TXT-ART-OF-WAR` (text).
- An ID is assigned once and never reused or renumbered. A retired record keeps its ID with status `superseded`.
- Display order (for example, alphabetical constellation lists) is stored separately and may change.

## Fields for every record
- `id`: stable identifier, as above.
- `title`: the human-readable name.
- `kind`: constellation, star, cluster, galaxy, nebula, person, text, place, culture, event, concept.
- `house`: primary house ID. `other_houses`: list of secondary houses.
- `summary`: one or two sentences, with no claims that lack a source.
- `status`: sample | draft | reviewed | superseded.
- `evidence`: one of the brief's labels: primary evidence, well-supported finding, scholarly interpretation, plausible hypothesis, disputed, speculative, unsupported/contradicted. Each record must say why it carries that label.
- `dates`: each date has a value, an uncertainty range, and the method used. Composition, manuscript and publication dates are separate fields.
- `sources`: each source has an author or institution, title, edition or version, location (page, line, section or catalogue entry), access date for online material, and a quotation only where needed (short, with location).
- `related`: a list of `{ id, relation }`, where relation is one of: `sky_region`, `physical`, `cultural`, `textual`, `see_also`.
- `revisions`: `{ rev, date, change, reason }`, newest first.

## Astronomy additions
- Keep three relationships separate and never merge them: `sky_region` (the object lies within a constellation's boundaries), `physical` (the object is genuinely part of a star system, cluster or group), and `cultural` (a tradition or source associates the object with a constellation or asterism).
- Catalogue identifiers (Bayer, Flamsteed, Messier, NGC, SIMBAD and others) go in `catalogues`, with the catalogue name, version, and coordinate epoch.

## Culture and text additions
- Culture records carry the original spelling, language, period, earliest evidence, and name variants.
- Text records carry the original language, editions or translations used, and provenance notes. Modern or disputed works must be marked as such, not given the status of ancient manuscripts.

## Example (illustrative, not verified)

id: AST-PLE
title: Pleiades (M45)
kind: cluster
house: astronomy
other_houses: [myth]
status: sample
evidence: well-supported finding
sky_region: TAU
catalogues: [Messier M45]
related: [{ id: AST-ORI, relation: cultural }]

