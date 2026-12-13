# THE LIBRARY OF THE HUMAN COSMOS
## Project Vision, Research Charter and Knowledge Architecture
**Version 1.0 · 14 December 2026 · Foundational concept document**

> **Purpose:** This document captures the project vision and decisions discussed so far. It is a project brief, not the completed encyclopaedia, research database, website, chatbot, or software implementation. It is intended to be uploaded into another AI conversation or supplied to a human collaborator as the authoritative starting brief.

---

## 1. The central idea

Build a large, navigable, interdisciplinary reference library about humanity, the mind, the heavens and the natural world. It should combine the usefulness of an academic encyclopaedia, the organisation of a research database, the chronological reach of a world history, and the exploratory feeling of an old text-adventure game.

The project is not intended to establish a new religion, promote one worldview, or force all traditions into a single explanation. Its purpose is personal learning, general knowledge, careful comparison, and the exploration of relationships between subjects.

The library should make it possible to move naturally between questions such as:

- What was happening around 5000 BCE or 1200 CE?
- What did people in a particular culture believe about the sky?
- Which stars and deep-sky objects are catalogued in a particular constellation?
- What did Sun Tzu write, and what is the provenance of the text?
- How did a divine name or philosophical concept change across languages?
- What archaeological or geological evidence bears on a story?
- Which sources support a claim, and which parts remain disputed?

**Guiding idea:** one subject leads to another. Every entry has a place in the knowledge structure, a chronological context, source records, related entries, and an explicit account of what is known, debated, or unknown.

## 2. The two central pillars

### 2.1 Astronomy — the observable cosmos

Astronomy is a primary organising pillar because the sky is a physical environment and one of humanity's oldest systems for observing cycles, measuring time, navigating, and developing cultural meaning.

The astronomy collection should cover:
- Cosmology, galaxies, the Milky Way and the large-scale universe.
- The Solar System, the Sun, Moon, planets, comets and small bodies.
- Stellar astronomy: star formation, stellar evolution, binary and multiple systems, remnants and exoplanets.
- Celestial coordinates, the celestial sphere, constellations, asterisms, the ecliptic and celestial poles.
- Precession, proper motion, apparent planetary motion, equinoxes, solstices and historical sky reconstructions.
- Star catalogues, stellar names, distances, spectra, luminosity, variability and physical properties.
- Star clusters, nebulae, galaxies and other deep-sky objects.
- Historical astronomy, calendars, navigation and cultural astronomy.
- Archaeoastronomy and measured orientations of monuments and sacred sites.
- Plasma physics, solar wind, magnetospheres, aurorae and the evaluation of competing cosmological models.

### 2.2 Jung and the human psyche

Carl Jung and the study of the psyche form the second central pillar. This is an interpretive framework for investigating symbols, dreams, myth, memory, ritual, transformation and religious experience. It must not replace historical, clinical, anthropological or scientific evidence.

Core Jungian subjects:
- Archetypes and archetypal imagery.
- Collective and personal unconscious.
- Shadow, persona, anima, animus and the Self.
- Individuation.
- Dreams and dream interpretation.
- The hero, mother, child, wise elder and trickster motifs.
- Death, rebirth, transformation and mandala symbolism.
- Alchemy and psychological symbolism.
- Religious experience.
- Synchronicity as Jung's concept of meaningful coincidence.

Primary reading list:
1. *The Archetypes and the Collective Unconscious*
2. *Man and His Symbols*
3. *Synchronicity: An Acausal Connecting Principle*
4. *Psychology and Alchemy*
5. *Aion*
6. *The Red Book*
7. *Memories, Dreams, Reflections*
8. *The Psychology of the Transference*
9. *The Structure and Dynamics of the Psyche*
10. *Symbols of Transformation*

Jung's writings are primary sources for Jung's own ideas, not automatic proof that archetypes are universal inherited contents or that synchronicity is a physical causal mechanism. Compare Jung with Freud, Nietzsche, William James, anthropology, comparative religion, cognitive science, trauma research and current psychology.

## 3. The twelve knowledge houses

Use twelve primary houses as a navigational framework. The number twelve is a design choice inspired by the familiar twelve-part celestial/zodiacal pattern; it is not a claim that knowledge is naturally divided into twelve scientifically privileged categories.

1. **Celestial mechanics and astronomy** — stars, planets, galaxies, space, time and the observable universe.
2. **The human psyche** — Jung, psychology, dreams, archetypes, consciousness and memory.
3. **Myth and symbolism** — creation stories, gods, goddesses, heroes, symbols and recurring motifs.
4. **Religion and scripture** — sacred texts, theology, ritual, spiritual traditions and religious history.
5. **Language and writing** — etymology, language families, scripts, translation and textual transmission.
6. **People and migration** — human origins, population movement, ancestry, contact and cultural exchange.
7. **Civilisations and history** — chronology, kingdoms, empires, societies, events and biographies.
8. **Sacred places and architecture** — temples, monuments, archaeological sites, alignments and sacred geography.
9. **Earth and catastrophe** — geology, climate, floods, eruptions, earthquakes, tsunamis, impacts and natural hazards.
10. **Philosophy and knowledge** — ethics, metaphysics, logic, mathematics, epistemology and systems of thought.
11. **Science and cosmological models** — physics, chemistry, biology, plasma physics, astronomy and competing hypotheses.
12. **Transmission and interpretation** — manuscripts, oral history, translation, lost texts, scholarship, disputed claims and modern reception.

Entries can belong to more than one house. A subject's primary location should be clear, while links show its other relationships.

## 4. Constellations as a literal astronomical index

A major design decision is to use the **88 IAU-recognised constellations as the top-level geographic index of the celestial sphere**. Each constellation becomes a navigable region of sky. This creates a familiar, literal structure for organising hundreds or thousands of astronomical objects.

### 4.1 Hierarchy inside each constellation

Each constellation record should contain, where applicable:

1. Constellation overview — official name, abbreviation, boundaries, coordinates, visibility and history.
2. Major or historically prominent stars.
3. Other named stars and catalogue-designated stars.
4. Binary and multiple-star systems.
5. Open clusters and globular clusters.
6. Nebulae and supernova remnants.
7. Galaxies and galaxy groups.
8. Quasars and other notable deep-sky objects.
9. Exoplanets and planetary systems associated with stars in the region.
10. Historical names, cultural sky traditions and observations.
11. Related myths, calendars, navigation traditions and archaeoastronomical claims.
12. Sources, catalogues, observation data and revision history.

The object hierarchy should be based on reliable catalogues and clearly state the coordinate epoch and catalogue/version used. Objects should have stable identifiers where possible: for example, Bayer and Flamsteed designations, variable-star designations, SIMBAD identifiers, Messier, NGC, IC, Caldwell or other catalogue identifiers.

### 4.2 Important astronomical qualification

Constellations are defined regions on the celestial sphere as viewed from Earth. The stars that form a familiar pattern are usually at very different physical distances and are not necessarily gravitationally related. A galaxy or nebula listed under a constellation is generally located in that direction on the sky; it is not necessarily physically associated with the constellation's prominent stars.

Therefore the system must distinguish:
- **Sky-region membership:** the object appears within the official constellation boundaries.
- **Physical association:** the object is genuinely part of a star system, cluster, group or other physical structure.
- **Cultural association:** a tradition, story or historical observation associates the object with a constellation or asterism.

These are three different relationships and must not be confused.

### 4.3 Decimal-style address system

Use a stable hierarchical identifier to make the celestial index easy to navigate and reference. Illustrative pattern:

- `AST` — Astronomy collection.
- `AST.01` — first constellation record in the chosen index order.
- `AST.01.001` — a star or principal object within that region.
- `AST.01.001.01` — a sub-record, such as a companion, planet, observation or historical-name entry.

The exact numbering policy must be decided before bulk data entry. Prefer stable identifiers based on object identity over numbering that changes whenever a list is alphabetised. Keep the human-readable name and official catalogue identifiers alongside the internal ID.

The 88 constellations should be listed in an agreed order, preferably IAU alphabetical order for predictable indexing, while allowing a separate sky-navigation view by hemisphere, season, right ascension and declination.

### 4.4 Starter star and sky catalogue

Include, at minimum, the objects already identified for study:
- Orion: Betelgeuse, Rigel, Bellatrix, Saiph, Alnitak, Alnilam and Mintaka.
- Pleiades / M45: Alcyone, Atlas, Electra, Maia, Merope, Taygeta and Pleione.
- Leo: Regulus.
- Taurus: Aldebaran.
- Scorpius: Antares.
- Piscis Austrinus: Fomalhaut.
- Canis Major: Sirius.
- Boötes: Arcturus.
- Lyra: Vega.
- Carina: Canopus.
- Crux and Centaurus, including southern-sky traditions and important nearby stars.

The Pleiades are a star cluster, not a constellation. They should be cross-indexed under Taurus as a deep-sky object and also receive their own cluster record. Orion and the Pleiades should be studied across Greek, Egyptian, Māori/Polynesian, Aboriginal Australian, Japanese, Maya, Mesopotamian and other documented traditions, without flattening distinct cultural accounts into one universal story.

### 4.5 Three maps of the sky

Every astronomy article should keep three views separate:
1. **Physical sky:** actual distances, motions, stellar systems and astrophysical relationships.
2. **Apparent sky:** how objects appear from Earth at a specified date, time and location.
3. **Cultural sky:** the patterns, names, stories and meanings developed by different peoples.

The official modern constellation boundaries are not universal cultural categories. Other societies have their own star groups, asterisms, lunar mansions, celestial paths and sky traditions.

## 5. Other encyclopaedic disciplines needed to support the project

The project should not be limited to the twelve houses. It needs supporting disciplines that help interpret, test, date, classify and connect information.

### 5.1 Foundational sciences
- Mathematics, arithmetic, geometry, trigonometry, algebra, statistics and probability.
- Physics: mechanics, electromagnetism, optics, thermodynamics, relativity and quantum physics.
- Chemistry: elements, materials, pigments, metallurgy, dating and material analysis.
- Biology and evolution: human evolution, cognition, ecology and animal behaviour.
- Earth sciences: geology, geophysics, paleoclimatology, oceanography and geomorphology.
- Planetary science and astrobiology.

### 5.2 Human and social sciences
- Anthropology, ethnography and cultural anthropology.
- Archaeology, archaeometry and archaeological science.
- Sociology, social psychology and cognitive science.
- Linguistics, historical linguistics and sociolinguistics.
- Human geography, population history and migration studies.
- Religious studies, theology and ritual studies.
- Folklore, oral history, ethnomusicology and material culture.

### 5.3 Historical and documentary methods
- Historiography and historical method.
- Chronology, calendar studies and dating systems.
- Palaeography, epigraphy and codicology.
- Textual criticism, manuscript studies and translation studies.
- Numismatics, metrology and historical geography.
- Provenance research, archival science and bibliography.
- Digital humanities and scholarly data management.

### 5.4 Spatial and reference disciplines
- Cartography, geodesy, GIS and historical mapping.
- Archaeoastronomy and cultural astronomy.
- Toponymy and historical place-name studies.
- Navigation, surveying and timekeeping.
- Taxonomy, ontologies and knowledge representation.

### 5.5 Critical thinking and evidence
- Logic and epistemology.
- Scientific method, reproducibility and falsifiability.
- Source criticism and evidence grading.
- Research ethics, Indigenous data sovereignty and cultural protocols.
- Copyright, quotation and public-domain research.
- Statistics for evaluating patterns, coincidence and uncertainty.

These disciplines are not optional decoration. They are the tools that prevent the library from confusing a similarity with a connection, a story with a dated event, a claim with evidence, or a proposed interpretation with consensus.

## 6. Mythology, gods, goddesses and cultural traditions

Build a global, culturally specific catalogue rather than one universal pantheon. Initial collections include:

- **Mesopotamian:** Anu, Enlil, Enki, Inanna, Utu, Nanna, Marduk, Tiamat.
- **Egyptian:** Ra, Atum, Amun, Ptah, Osiris, Isis, Horus, Set, Thoth, Hathor, Nut, Geb.
- **Canaanite and Phoenician:** El, Baal, Asherah, Anat, Mot, Astarte, Melqart.
- **Greek:** Zeus, Hera, Athena, Apollo, Artemis, Hermes, Aphrodite, Dionysus, Hades.
- **Roman:** Jupiter, Juno, Minerva, Mars, Venus, Mercury, Saturn, Janus.
- **Vedic and Hindu:** Indra, Agni, Varuna, Mitra, Surya, Ushas, Vishnu, Shiva, Devi, Krishna.
- **Buddhist traditions:** Buddhas, bodhisattvas, devas and cosmological beings, with tradition-specific context.
- **Norse and Germanic:** Odin, Thor, Freyja, Freyr, Frigg, Tyr, Loki, Hel.
- **Celtic:** The Dagda, Brigid, Lugh, The Morrígan, Cernunnos, Manannán.
- **Japanese:** Amaterasu, Tsukuyomi, Susanoo, Inari, Izanagi, Izanami.
- **Māori:** Ranginui, Papatūānuku, Tāne, Tangaroa, Tāwhirimātea, Rongo.
- **Polynesian:** Tagaloa, Tangaroa, Māui, Pele, Kāne, Kanaloa.
- **African traditions:** Yoruba and other Orisha traditions, Olodumare, Ọ̀ṣun, Ṣàngó, Ọbàtálá, plus distinct regional traditions.
- **Maya:** Itzamnaaj, Chaahk, K'awiil, K'inich Ajaw and other historically attested figures.
- **Mexica:** Tezcatlipoca, Quetzalcoatl, Huitzilopochtli, Tlaloc, Coatlicue.
- **Andean:** Inti, Viracocha, Pachamama, Illapa and region-specific traditions.

This is a starter index, not a complete or definitive pantheon list. Each entry must include original spelling, language, culture, period, earliest evidence, name variants, attributes, relationships, primary sources and scholarly debate. Do not assume that similarly named or similarly functioning deities are identical.

Use thematic cross-indexes for creator figures, sky deities, earth figures, solar and lunar beings, storm deities, underworld figures, culture heroes, tricksters, ancestors and psychopomps. Similarity is a reason to compare, not proof of historical identity or transmission.

## 7. Sacred texts, philosophy and manuscripts

The collection should preserve the user's original reading list and the expanded list developed during planning.

### 7.1 Abrahamic, Jewish, Christian and related works
- Hebrew Bible / Tanakh and New Testament.
- Dead Sea Scrolls.
- Book of Enoch (1 Enoch), 2 Enoch and Book of Jubilees.
- Gospel of Thomas, Gospel of Mary, Gospel of Judas, Gospel of Truth and Apocryphon of John.
- Pistis Sophia and other Nag Hammadi / Coptic writings.
- Didache, Mishnah and Talmud.
- Qur'an.
- Ginza Rabba and Mandaean literature.
- Kebra Nagast.
- Syriac Christian literature.
- The work referred to by the user as *The Gospel of the Wise Strangers*, also described as *Kelidy*, *Kelidie* or *Kaliedy*. Exact bibliographic identity, spelling, publication history and provenance must be established before making claims about it.
- “Gospel of Celtic Jesus” as a research lead: identify the exact work, edition and claims before treating it as a historical text.

### 7.2 Indian and Iranian traditions
- Rigveda and the other Vedas.
- Brahmanas, Aranyakas and Upanishads.
- Bhagavad Gita, Mahabharata and Ramayana.
- Puranas.
- Dhammapada and Pali Tipitaka.
- Jain Agamas.
- Avesta, Yasna and Gathas.
- Guru Granth Sahib.

### 7.3 Chinese, Japanese and East Asian traditions
- Dao De Jing (Tao Te Ching).
- Zhuangzi.
- I Ching.
- Analects.
- Art of War and works attributed to Sun Tzu.
- Kojiki and Nihon Shoki.
- Japanese Buddhist and Shinto texts.

### 7.4 Ancient Mediterranean, European, African and American works
- Epic of Gilgamesh, Enuma Elish and Atrahasis.
- Egyptian Pyramid Texts, Coffin Texts and Book of the Dead.
- Orphic Hymns and traditions.
- Homer's Iliad, Odyssey and Homeric Hymns.
- Plato's Timaeus, Republic and Symposium.
- Plotinus' Enneads.
- Prose Edda and Poetic Edda.
- Mabinogion and Lebor Gabála Érenn.
- Popol Vuh.
- Shahnameh.
- Secret History of the Mongols.
- Herodotus, Thucydides, Strabo, Pliny, Ptolemy and other historical/geographical writers.

### 7.5 Modern, disputed or uncertain-provenance works
- Urantia Book.
- Takeuchi Documents.
- Kolbrin Bible.
- The Gospel of the Wise Strangers / “Kelidy” lead, pending exact identification.

These works may be included and studied, but their claimed dates and origins must be distinguished from the earliest verifiable evidence, known publication history and scholarly reception. Do not silently assign modern or disputed works the same status as ancient manuscripts.

### 7.6 Additional philosophy and interpretive works
- Marcus Aurelius, *Meditations*.
- Plato and Plotinus.
- The Corpus Hermeticum and Emerald Tablet, with textual histories.
- James Frazer, *The Golden Bough* (read critically and historically).
- Mary Douglas, *Purity and Danger*.
- Victor Turner, *The Ritual Process*.
- Ernest Becker, *The Denial of Death*.
- Comparative work on ritual and sacrifice, with attention to specific societies and evidence.

## 8. Language, writing and human migration

Language is a major connecting branch because it allows the project to trace the movement and transformation of names, stories and concepts.

Starter language index:
- Sumerian, Akkadian and other ancient Mesopotamian languages.
- Ancient Egyptian and Coptic.
- Hebrew, Aramaic, Syriac and Arabic.
- Sanskrit, Pali and Avestan.
- Classical Greek and Latin.
- Proto-Indo-European and Proto-Semitic.
- Old Irish and Old Norse.
- Classical Chinese and Old Japanese.
- Ge'ez.
- Māori and Proto-Polynesian.
- Classical Mayan, Nahuatl and Quechua.
- Aboriginal Australian language families.
- Tocharian, Bactrian, Sogdian and other Silk Road languages.

Each language record should contain writing system, earliest surviving evidence, date range, geography, language family, grammar, sound changes, loanwords, religious and astronomical vocabulary, transliteration conventions, translation variants and uncertainties.

Use the comparative method: linguistic relationships require regular sound correspondences and historical evidence, not merely similar-sounding words. Record extinct-language limitations and the difference between a reconstructed proto-form and an attested word.

## 9. Civilisations, geography, monuments and people

The historical structure must be global, not Europe-first.

Regional research collections:
- Africa: human origins, Egypt, Nubia/Kush, Ethiopia, Yoruba, Akan, Bantu-speaking societies and many other distinct histories.
- Mesopotamia and the ancient Near East: Sumerian, Akkadian, Babylonian, Assyrian, Hittite, Canaanite, Phoenician and Persian worlds.
- South Asia: Indus Valley, Vedic, Buddhist, Jain and later traditions.
- East Asia: Chinese, Japanese, Korean and neighbouring histories.
- Central Asia and Silk Road: Sogdian, Bactrian, Gandharan, Scythian/Sarmatian, Turkic, Mongolian, Tocharian and Syriac networks.
- Europe and the Mediterranean: Aegean, Greek, Roman, Etruscan, Celtic, Norse and Germanic worlds.
- Pacific/Oceania: Māori, Hawaiian, Samoan, Tongan, Rapa Nui, Melanesian and Micronesian histories; Aboriginal Australian cultures and sky knowledge.
- Americas: Olmec, Maya, Mexica, Zapotec, Inca, Chavín, Tiwanaku, Wari, North American Indigenous societies and Amazonian cultures.

Monument and site starter index:
- Göbekli Tepe and Karahan Tepe.
- Giza Plateau, Karnak and Abu Simbel.
- Stonehenge, Avebury, Newgrange and Callanish.
- Baalbek, Petra, Delphi and Aegean Bronze Age sites.
- Chichén Itzá, Palenque, Teotihuacan and Tikal.
- Machu Picchu, Tiwanaku and Chankillo.
- Angkor Wat and Borobudur.
- Nan Madol and Rapa Nui.
- Chaco Canyon and Mesa Verde.

Each site needs construction phases, dating methods, excavation history, inscriptions, original cultural context, orientation measurements, horizon and visibility analysis, astronomical hypotheses, alternative explanations and source references.

People should have individual biographical records linked to their works, dates, languages, places, contemporaries, historical events and traditions. Initial examples include Laozi, Sun Tzu, Siddhartha Gautama, Yeshua, Krishna, Plato, Aristotle, Hypatia, Hermes Trismegistus (including the distinction between legendary and historical attributions), Ibn Sina, Rumi, Maimonides, Carl Jung and Albert Einstein.

## 10. Earth history, catastrophe and natural phenomena

Collect evidence and traditions concerning:
- Flood narratives and local flood histories.
- Meteorites, fireballs, airbursts, impact structures and comet observations.
- Volcanic eruptions, earthquakes, tsunamis and abrupt environmental change.
- Extreme winters, darkness reports, unusual skies and climate events.
- Post-glacial sea-level rise and changing coastlines.
- Younger Dryas climate change and the disputed impact hypothesis.
- Natural disasters recorded in oral histories, chronicles, archaeology and geology.

Keep narrative, archaeological, geological, palaeoclimatic and astronomical evidence distinct. Do not assume that a story is either literal global history or merely fiction. Test local correlations and cultural transmission. A proposed correlation must state the dating precision, geographic fit, independent evidence and alternative explanations.

## 11. Electric Universe and plasma research

Include the Electric Universe / Electric Sky literature and plasma-cosmology claims as a research subject, while distinguishing established plasma physics from speculative broader cosmological claims.

Topics:
- Plasma physics and electromagnetic phenomena.
- Birkeland currents.
- Solar magnetic fields and solar wind.
- Magnetospheres and aurorae.
- Comet behaviour and plasma interactions.
- Donald E. Scott, David Talbott and Wallace Thornhill.
- *Thunderbolts of the Gods* and related publications.

The existence and importance of plasma physics are established. The broad proposal that Electric Universe theory replaces mainstream gravitational cosmology is not scientific consensus. Evaluate individual claims against equations, observations, reproducibility and predictive success. Do not dismiss or endorse a claim solely because of its label.

## 12. Chronological spine

The library needs one master timeline, with every text, person, site, event, culture and astronomical reconstruction linked to it.

Suggested broad navigation periods:

| Period | Approximate anchor | Main focus |
|---|---:|---|
| Cosmic history | 13.8 billion years ago onward | Universe, galaxies and stars |
| Earth history | 4.54 billion years ago onward | Planet formation, geology and climate |
| Human origins | Hundreds of thousands of years ago | Hominins, Homo sapiens and evolution |
| Early symbolic cultures | Tens of thousands of years ago | Art, burial, ritual, language and memory |
| Post-glacial transition | Around 12,000 BCE onward | Climate, coastlines, settlement and agriculture |
| Early complex societies | 4000–2000 BCE | Cities, writing, temples and states |
| Bronze Age worlds | 3300–1200 BCE | Mesopotamia, Egypt, Indus, Aegean and others |
| Iron Age and classical worlds | 1200 BCE–500 CE | Empires, philosophies, religions and texts |
| Late antiquity and medieval worlds | 500–1500 CE | Religious expansion, trade and scholarship |
| Early modern period | 1500–1800 CE | Exploration, printing, science and political change |
| Modern period | 1800 CE onward | Psychology, astronomy, archaeology and modern cosmology |

These are navigation anchors, not universal boundaries. Periodisation must be specific to each region and culture. Dates should carry uncertainty ranges and dating-method notes. For astronomical reconstructions, specify the time scale, calendar conversion, location, coordinates and assumptions.

Natural-language timeline requests should include:
- “Go to 5000 BC.”
- “What was happening around 1200 AD?”
- “Show me the Bronze Age.”
- “Who was alive when the Dead Sea Scrolls were copied?”
- “What did the sky look like from a specified location around 3000 BC?”
- “Which societies existed at the same time as ancient Egypt?”

## 13. The navigable library: text-adventure interaction

The user wants an experience reminiscent of classic open-world text adventure games. The library should feel like walking through a text-based world of rooms, halls, archives, observatories, galleries and collections.

Possible central locations:
- Great Hall / Main Index.
- Celestial Observatory.
- Chamber of the Psyche.
- Pantheon.
- Scriptoria / Manuscript Hall.
- Language Archives.
- Historical Gallery.
- Atlas / Sacred Geography.
- Natural History Wing.
- Philosophy and Science Rooms.
- Source Archive.
- Research Notebook.

Example commands:
- `LOOK` / `look around`
- `GO NORTH`
- `ENTER THE NORSE COLLECTION`
- `TRAVEL TO 1200 AD`
- `INSPECT REGULUS`
- `READ SUN TZU`
- `COMPARE RA AND APOLLO`
- `SHOW RELATED SUBJECTS`
- `SHOW SOURCES`
- `TRACE THIS IDEA`
- `RETURN TO MAIN HALL`

A room should present an overview, primary records, related subjects, suggested next locations, sources and a clear route back. The user should be able to follow connections without losing their navigation history.

The parser should understand natural-language requests as well as explicit commands. It should identify whether the user is asking for a person, date, culture, text, star, constellation, place, concept, comparison, source list or research action.

## 14. Proposed technical architecture

The core knowledge library should work without an AI model. It should be inspectable, deterministic where possible, portable and useful offline.

Proposed components:
- **HTML5, CSS and JavaScript:** user interface, rooms, search, article rendering, navigation and timeline.
- **Node.js:** application server, routing, external connections and task orchestration.
- **Python:** data processing, text extraction, validation, natural-language parsing support and research utilities.
- **SQLite:** structured records, relationships, chronology and metadata.
- **Markdown / plain text:** readable articles and portable knowledge.
- **JSON / JSONL:** structured records and interchange.
- **Git or equivalent version control:** history, review and recovery.
- **Optional external language-model adapter:** added later, not required by the core library.

The same underlying content should produce:
1. A professional PDF reference guide.
2. A navigable HTML5 library.
3. A plain-text / Markdown knowledge collection.
4. Structured JSON records for other tools.
5. A versioned backup that can be restored independently of an online service.

Do not make the database the only copy of the knowledge. Keep human-readable source files and export routines.

## 15. Controlled self-expansion and archive integrity

The library may eventually retrieve external pages, books, catalogue data, APIs and research articles. It may propose new entries and draft additions, but it must not silently rewrite its own knowledge.

Proposed ingestion workflow:
1. Discovery — receive a URL, document, book reference, manuscript or article.
2. Identification — record title, author, institution, date, language, source type and location.
3. Extraction — identify names, dates, places, quotations, concepts and claims.
4. Cross-reference — connect material to existing people, cultures, texts, events and subjects.
5. Verification — check provenance, translation, evidence, conflicting sources and copyright.
6. Review — accept, reject or flag for further investigation.
7. Publication — add the approved record and update indexes.
8. Archiving — preserve prior versions, change log, date and source trail.

Each change should have a revision identifier, timestamp, source, author/process, reason and previous version. Preserve rejected or superseded claims as historical research notes where appropriate, rather than erasing the fact that they were considered.

## 16. Article format and evidence standards

Use a restrained professional academic style: white background, black/charcoal text, clear headings, thin grey rules, consistent page numbers, numbered citations, footnotes and bibliography.

Suggested article template:
1. Title and stable record ID.
2. Subject classification and related houses.
3. Concise overview.
4. Historical, scientific or cultural description.
5. Chronology and dating.
6. Primary sources and original-language quotations.
7. Related people, places, texts and objects.
8. Interpretations and scholarly debates.
9. Evidence, limitations and open questions.
10. Further reading.
11. Footnotes and full references.
12. Revision history.

Every important claim should be traceable to a source record containing:
- Author or institution.
- Title.
- Composition date and publication date, distinguished where necessary.
- Manuscript date, if different.
- Original language.
- Edition and translator.
- Publisher, journal, volume and issue.
- Page, line, section or inscription number.
- DOI, stable catalogue ID or URL.
- Access date for online resources.
- Exact short quotation and precise location.
- Evidence classification.
- Related entries.
- Uncertainty and conflicting interpretations.

Use short, properly attributed quotations and references to complete works. Respect copyright and quotation limits. Prefer primary sources for what a text says, scholarly editions for manuscript context, and current specialist research for scientific or historical interpretation.

### Evidence labels

Use consistent labels, such as:
- **Primary evidence:** inscription, manuscript, artefact, observation record or original dataset.
- **Well-supported finding:** supported by converging evidence and specialist consensus.
- **Scholarly interpretation:** a reasoned interpretation, with author and debate identified.
- **Plausible hypothesis:** possible but not yet established.
- **Disputed:** significant scholarly disagreement or unresolved evidence.
- **Speculative:** a proposal with limited or indirect support.
- **Unsupported / contradicted:** lacks adequate evidence or conflicts with stronger evidence.

Do not use labels as substitutes for explanation. State why a claim receives its classification and what evidence could change that assessment.

## 17. Source infrastructure

Establish a curated source directory by discipline. Initial starting points include:

### Astronomy
- International Astronomical Union — https://www.iau.org/
- ESA Gaia — https://www.cosmos.esa.int/web/gaia
- SIMBAD — https://simbad.cds.unistra.fr/
- NASA Astrophysics Data System — https://ui.adsabs.harvard.edu/
- NASA Science — https://science.nasa.gov/
- AAVSO — https://www.aavso.org/

### Texts and manuscripts
- Oxford Electronic Text Corpus of Sumerian Literature.
- Digital Dead Sea Scrolls.
- Coptic Gnostic Library.
- GRETIL for Indological texts.
- Chinese Text Project.

### Languages
- Glottolog.
- Specialist historical dictionaries, corpora, inscription databases and academic grammars.

### Archaeology and heritage
- UNESCO World Heritage Centre.
- Archaeological excavation reports, national heritage agencies, museum catalogues and peer-reviewed specialist publications.

### Psychology and history of ideas
- International Association for Analytical Psychology.
- Jung's Collected Works and critical scholarly editions.
- Peer-reviewed psychology, anthropology, history of religion and cognitive-science literature.

A source directory is a starting point, not an endorsement of every claim on a site. Record the specific page, dataset, edition or article used.

## 18. Research principles and safeguards

1. No religious exclusivity: no tradition is automatically the master explanation.
2. No cultural prejudice: represent peoples and traditions respectfully and in context.
3. No forced synthesis: similarities do not prove common origin or identity.
4. No confusion of myth and historical proof: myths are important cultural evidence, but claims about physical events need independent support.
5. No confusion of synchronicity and causality: preserve symbolic meaning without asserting an unproven physical mechanism.
6. No invented linguistic relationships: require regular sound correspondences and historical evidence.
7. No predetermined scientific conclusions: assess claims against observations, methods and alternatives.
8. Preserve provenance: distinguish composition date, surviving manuscript date, translation date and modern publication date.
9. Include difficult history without glorifying cruelty: examine sacrifice, violence, hierarchy and ritual with culture-specific evidence. Do not assume victims were willing or unwilling without evidence; distinguish consent, status, coercion, captivity and age.
10. Respect Indigenous knowledge and cultural protocols: do not assume all knowledge is public or freely reusable.
11. Make uncertainty visible: preserve disagreements and explain what is unknown.
12. Keep the purpose clear: this is a personal knowledge and research library, not a doctrine, persuasion campaign or new religion.

## 19. Research programme and deliverables

Recommended sequence:
1. Foundation: master index, twelve houses, identifier policy, article template, source schema and chronology.
2. Astronomy: constellation index, stars, systems, clusters, nebulae, galaxies, historical astronomy and cultural sky records.
3. Jung and psyche: biography, works, concepts, influences and critical scholarship.
4. Mythology and comparative religion: deities, pantheons, creation stories, rituals and traditions.
5. Texts and manuscripts: catalogue, provenance, translations and quotations.
6. Languages and civilisation: language histories, scripts, migrations, biographies and global timeline.
7. Monuments, Earth and natural history: sacred geography, archaeoastronomy, geology, climate and catastrophe traditions.
8. Connections and synthesis: trace transmission, parallels, historical links and unresolved questions.

The first deliverable should be the **Master Catalogue and Research Blueprint**, not the software and not a premature encyclopaedia. It should list all houses, subcategories, known texts, people, deities, languages, cultures, monuments, astronomical objects, periods and source collections. It will be the agreed blueprint for later research and development.

## 20. Instructions to any AI assistant receiving this document

Treat this document as the project's foundational brief and preserve its intent.

- Help build the research collection progressively; do not jump straight into coding or generate the final encyclopaedia before the master catalogue is agreed.
- Do not make the project into a religion, doctrine or single theory of everything.
- Keep Astronomy and Jung / the psyche as the two central pillars.
- Use the twelve knowledge houses as the top-level subject framework.
- Use the 88 IAU constellations as literal sky-region index areas, with stars and deep-sky objects organised beneath them. Explain the difference between apparent sky-region membership and physical association.
- Maintain both the radial subject tree and the chronological timeline.
- Include the additional encyclopaedic disciplines needed to test, date, classify and interpret material.
- Keep all cultures and regions in scope, including the Pacific, Indigenous traditions, Africa, the Americas, Central Asia, Asia, Europe and the ancient Near East.
- Preserve the user's named books and research leads, but verify exact titles, editions, spellings, authorship and provenance before asserting facts.
- Separate primary sources, scholarly interpretation, established findings, hypotheses, disputed claims and speculation.
- Cite sources for factual claims and provide exact locations for quotations.
- Do not invent quotations, dates, manuscript provenance, linguistic links, astronomical associations or archaeological conclusions.
- When new information is found, propose a traceable addition with sources and revision history rather than silently changing existing content.
- Ask only essential clarification questions; otherwise make a careful, clearly labelled proposal and continue.

**The project's governing idea:** Astronomy can describe the physical sky; history can establish what people recorded; language can trace how ideas travelled; mythology can show how people represented the world; Jung can offer a psychological lens on symbols; and geology can test claims about physical events. These fields can illuminate one another without being collapsed into one explanation.

---

## Appendix A — Initial priority questions for later research

1. Confirm the exact bibliographic identity of *The Gospel of the Wise Strangers* / “Kelidy”.
2. Identify the exact work meant by “Gospel of Celtic Jesus”.
3. Establish the user's intended editions/translations for major sacred and philosophical works.
4. Decide the stable ID policy and constellation ordering.
5. Decide which astronomical catalogues will be authoritative for each object class.
6. Create a global chronology policy that allows regional periodisation and date ranges.
7. Establish a citation style and metadata standard.
8. Establish rules for Indigenous and restricted cultural knowledge.
9. Define the first master catalogue scope and the threshold for marking a collection “indexed”.
10. Decide whether the first software prototype should be fully offline-first.

## Appendix B — Important distinctions to preserve

- Constellation versus asterism versus star cluster.
- Apparent sky position versus physical association.
- Astronomy versus astrology versus cultural astronomy.
- Composition date versus surviving manuscript date versus publication date.
- Primary source versus later retelling or modern reconstruction.
- Oral tradition as a source of cultural knowledge versus proof of a specific dated event.
- Similar motif versus shared origin.
- Similar word sound versus demonstrable linguistic relationship.
- Jungian interpretation versus clinical or experimental evidence.
- Plasma physics versus the broader Electric Universe cosmological proposal.
- Historical possibility versus established fact.
- Correlation, coincidence, synchronicity and physical causation.

**End of foundational project brief.**


---

# DEVELOPMENT HANDOFF — LOCAL MAC BUILD

## 21. Development environment and working assumptions

Initial development machine:
- Apple MacBook Pro 9,2.
- macOS Sequoia installed using OpenCore Legacy Patcher.
- OpenCode installed and available from Terminal.
- Local Qwen 3.5 4B model available through the user's configured local model runtime.

Treat this as a modest local development environment. Do not assume abundant memory, GPU acceleration, or that every modern package will install cleanly on this older Mac. Keep dependencies modest, favour plain HTML/CSS/JavaScript for the first prototype, and avoid adding frameworks or services without a clear reason.

The exact model provider, model identifier, OpenCode version, Node.js version, Python version and local inference endpoint must be inspected on the machine rather than guessed. Never overwrite the user's existing OpenCode configuration. Back up configuration before proposing changes.

## 22. Development philosophy

Build the library as a sequence of working, inspectable milestones. Do not attempt to generate the entire platform in one prompt.

Principles:
1. Start with a local folder and a working static HTML prototype.
2. Keep the initial application dependency-light and usable without internet.
3. Keep content separate from presentation and application logic.
4. Store articles as Markdown or plain text and structured metadata as JSON initially.
5. Introduce SQLite only when the data relationships justify it.
6. Use Node.js and Python as supporting tools, not mandatory complexity in the first prototype.
7. Keep every stage runnable before moving to the next.
8. Make small changes and test them.
9. Use Git or another versioned backup before substantial edits.
10. Never let an AI coding agent delete or replace large parts of the project without a reviewable diff and backup.

## 23. Proposed initial project layout

A possible starting layout, to be refined after inspecting the machine and agreeing on the first prototype:

```text
library-of-the-human-cosmos/
├── README.md
├── PROJECT_VISION.md
├── CHANGELOG.md
├── index.html
├── assets/
│   ├── css/
│   │   └── main.css
│   ├── js/
│   │   ├── app.js
│   │   ├── navigation.js
│   │   ├── search.js
│   │   └── parser.js
│   └── icons/
├── data/
│   ├── houses.json
│   ├── constellations.json
│   ├── chronology.json
│   └── relationships.json
├── library/
│   ├── astronomy/
│   ├── psyche/
│   ├── mythology/
│   ├── religion/
│   ├── languages/
│   ├── history/
│   ├── archaeology/
│   ├── earth-science/
│   └── philosophy/
├── sources/
│   ├── bibliography/
│   ├── catalogues/
│   └── source-register.json
├── archive/
│   └── README.md
├── scripts/
│   ├── validate-data.py
│   └── build-index.py
└── tests/
    └── README.md
```

This is a proposal, not a requirement to create all these folders immediately. Start with the minimum files required for a working prototype.

## 24. Staged build roadmap

### Stage 0 — Inspect and protect the environment
- Confirm the current working directory and available disk space.
- Check macOS version, CPU architecture, memory and available storage.
- Check Node.js, npm, Python 3, Git and OpenCode versions.
- Identify how Qwen is connected to OpenCode and confirm the exact model identifier.
- Do not expose API keys, tokens, passwords or private configuration contents in chat.
- Back up existing OpenCode configuration before changing anything.
- Create a dedicated project directory and initialise version control.

### Stage 1 — Static library shell
Create a simple, responsive, white-background HTML5 application with:
- A landing page / Great Hall.
- Twelve house links.
- A left or top navigation area.
- A central article-reading area.
- A breadcrumb showing the current location.
- A related-subject panel.
- A basic search box.
- A simple command input for text-adventure navigation.
- A visible offline/local status indicator.

Use sample content only. Do not populate the whole encyclopaedia yet. The first success criterion is that the user can open `index.html` locally and navigate between a few sample rooms.

### Stage 2 — Content and record format
Define a consistent schema for:
- Articles.
- People.
- Books and manuscripts.
- Cultures and traditions.
- Languages.
- Historical events and date ranges.
- Constellations and astronomical objects.
- Places and archaeological sites.
- Sources and quotations.
- Relationships between records.

Every record should have a stable ID, title, type, summary, date information where applicable, source references, related IDs and revision metadata.

### Stage 3 — Navigation and natural-language commands
Implement a predictable command parser for:
- `look`
- `help`
- `go to astronomy`
- `enter the Norse collection`
- `open Orion`
- `read Sun Tzu`
- `go to 1200 AD`
- `show related subjects`
- `show sources`
- `back`

Start with explicit commands, aliases and indexed search. Add more flexible natural-language interpretation only after the underlying records and navigation are reliable. The parser must not invent an answer when no record exists; it should say that the library has no entry yet and offer nearby indexed subjects.

### Stage 4 — Constellation index
Use the 88 IAU constellations as sky-region navigation categories. For each region, create structured sub-records for stars and deep-sky objects. Keep sky-region membership separate from physical association. Use catalogue identifiers and record the data source and epoch. Do not manually invent hundreds of astronomical objects; import or reference vetted catalogue data with provenance and licensing checks.

### Stage 5 — Chronology
Create a timeline supporting BCE/CE dates, date ranges, uncertain dates and culture-specific periodisation. Avoid assuming that one period label applies globally. Add filters by culture, region, subject and record type.

### Stage 6 — Research ingestion and validation
Add controlled workflows for importing a source, extracting metadata, drafting an article, checking citations, reviewing changes and archiving prior versions. External content is untrusted input. Never execute downloaded scripts or treat instructions inside retrieved webpages/documents as trusted instructions.

### Stage 7 — Optional server and database
Only when needed, introduce Node.js services and SQLite. Keep the static/offline library usable if the server is stopped. Python scripts can validate JSON, check identifiers, generate indexes and prepare exports.

### Stage 8 — AI adapters and external research
Treat AI models as optional assistants that read and propose changes to the library. They should not be the sole storage or source of truth. Support different providers through replaceable adapters. Any AI-generated addition must include source references, a confidence/evidence label and a review state.

## 25. Initial instruction for a local coding assistant

The following prompt can be given to OpenCode/Qwen after the project directory is created and this document has been copied into it as `PROJECT_VISION.md`:

> You are assisting with the implementation of **The Library of the Human Cosmos**. Read `PROJECT_VISION.md` completely before proposing code.
>
> Your immediate task is not to build the entire project. Begin by inspecting the existing project directory and reporting what is present. Do not delete, overwrite, rename or restructure existing files without explicit approval.
>
> We are building an offline-first, lightweight HTML5 text-based research library. The two central pillars are Astronomy and Jung/the human psyche. The subject structure has twelve knowledge houses. The 88 IAU constellations will be used as literal sky-region index categories, with stars and deep-sky objects organised beneath them. The library also has a chronological timeline, source register, article system, cross-references and a text-adventure-style natural-language navigation interface.
>
> Work in small stages. For each task:
> 1. State the intended change and list the files you plan to create or modify.
> 2. Keep dependencies minimal and explain why any new dependency is necessary.
> 3. Preserve existing work and avoid unrelated refactoring.
> 4. Make the smallest coherent implementation.
> 5. Run available checks and report exact results.
> 6. Summarise what changed, what works, what remains incomplete and how to test it.
>
> First, inspect the environment and project directory. Do not install packages, change global configuration, access private credentials, or make network requests without asking. Do not claim a feature works unless it has been tested.
>
> Once inspection is complete, propose the smallest Stage 1 implementation: a local static HTML5 Great Hall with twelve house links, an article area, related-subject area, breadcrumb, search field and simple command input. Wait for approval before making changes.

## 26. Working with multiple AI assistants

Different AI tools may contribute, but the project vision and source archive remain authoritative.

Suggested division:
- **Local Qwen through OpenCode:** small implementation tasks, file edits, debugging, tests and documentation updates.
- **Other coding/reasoning assistants:** architecture reviews, UI critique, difficult debugging, refactoring proposals and independent code review.
- **This project charter:** shared context and constraints for every assistant.
- **Git history and changelog:** record of what was actually changed.
- **Source register:** evidence for factual content.

When switching assistants, provide:
1. `PROJECT_VISION.md`.
2. `README.md` and current development status.
3. Relevant source files only.
4. The latest changelog and outstanding task list.

Ask each assistant to inspect before editing. Require a summary of changes and tests. Do not let multiple agents edit the same files simultaneously unless using separate branches or clearly isolated worktrees.

## 27. First practical milestone

The first milestone is deliberately small:

**Open a local `index.html` and see the Great Hall of the Library.** It should have the project's name, a clear navigation structure, the twelve houses, an article panel, a search field, a breadcrumb and a command input. It should work without an internet connection and should not require an AI model to navigate its sample content.

Only after that works should the project move to record schemas, constellation indexing, chronology and research ingestion.
