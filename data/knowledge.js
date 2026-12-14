// Starter records for the eleven houses beyond astronomy.
window.LIBRARY_DATA.records = window.LIBRARY_DATA.records.concat([
  {
    id: "PSY-JUNG-ARCHETYPES",
    house: "psyche",
    other_houses: ["myth", "religion"],
    kind: "Psychological concept",
    title: "Jung's concept of archetypes",
    aliases: ["archetype", "archetypes", "collective unconscious", "carl jung"],
    status: "draft - source references added; awaiting review",
    evidence: "Scholarly interpretation: this describes Jung's theoretical model, not an established universal biological mechanism.",
    summary: "Jung used archetypes to describe recurring organizing patterns in the psyche and the images through which he believed they could be expressed.",
    body: [
      "In analytical psychology, Jung distinguished the archetype as an underlying form from the particular images, stories, and symbols through which people encounter it. Those expressions vary across individuals and cultures.",
      "Jung connected archetypes with his proposed collective unconscious. This is a history-of-ideas record: it reports Jung's framework and does not treat symbolic resemblance as proof that two cultures share a tradition or that a symbol has one universal meaning.",
      "A careful comparison should identify the specific text, culture, period, and interpretive method. Jung's ideas should be read alongside historical, anthropological, and current psychological research."
    ],
    dates: [],
    sources: [
      {
        author: "C. G. Jung",
        title: "The Archetypes and the Collective Unconscious",
        edition: "Translated by R. F. C. Hull; Collected Works, vol. 9, Part 1, 2nd ed., Princeton University Press, 1968",
        location: "Especially 'The Concept of the Collective Unconscious' and 'Psychological Aspects of the Mother Archetype'"
      },
      {
        author: "Sonu Shamdasani",
        title: "Jung and the Making of Modern Psychology: The Dream of a Science",
        edition: "Cambridge University Press, 2003",
        location: "Historical study of Jung's intellectual project"
      }
    ],
    related: [],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Seed the psyche house with a clearly qualified account of Jung's model." }]
  },
  {
    id: "MYT-GILGAMESH-FLOOD",
    house: "myth",
    other_houses: ["history", "language", "transmission"],
    kind: "Mythic narrative",
    title: "The flood episode in the Epic of Gilgamesh",
    aliases: ["gilgamesh", "utnapishtim", "flood tablet", "tablet xi"],
    status: "draft - source references added; awaiting review",
    evidence: "Primary evidence for an ancient Mesopotamian literary tradition; the tablet alone does not establish a historical global flood.",
    summary: "Tablet XI of the Standard Babylonian Epic of Gilgamesh includes Utnapishtim's account of a great flood.",
    body: [
      "In Tablet XI, Gilgamesh meets Utnapishtim, who recounts how he survived a divinely sent flood in a vessel. The episode is part of a literary work preserved in cuneiform manuscripts.",
      "The Flood Tablet in the British Museum (K.3375) is a surviving Neo-Assyrian copy from the library of Ashurbanipal at Nineveh. A manuscript is direct evidence for the story's transmission; it is not, by itself, independent evidence that a corresponding flood occurred as narrated.",
      "The episode can be compared with other ancient flood narratives, but similarities do not by themselves prove direct borrowing, a single source, or a shared historical event. Each proposed connection needs its own textual and chronological evidence."
    ],
    dates: [
      { label: "K.3375 manuscript", value: "7th century BCE", range: "7th century BCE", method: "Museum catalogue dating and archaeological context" }
    ],
    sources: [
      {
        author: "The British Museum",
        title: "Flood Tablet, K.3375",
        edition: "Collection record",
        location: "Object W_K-3375; Tablet XI of the Epic of Gilgamesh",
        url: "https://www.britishmuseum.org/collection/object/W_K-3375",
        accessDate: "2026-12-14"
      },
      {
        author: "Andrew George",
        title: "The Babylonian Gilgamesh Epic: Introduction, Critical Edition and Cuneiform Texts",
        edition: "Oxford University Press, 2003",
        location: "Standard Babylonian version, Tablet XI"
      }
    ],
    related: [],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Introduce a Mesopotamian literary source while separating text from event claims." }]
  },
  {
    id: "REL-GENESIS",
    house: "religion",
    other_houses: ["myth", "language", "transmission"],
    kind: "Scriptural text",
    title: "Genesis",
    aliases: ["book of genesis", "torah", "creation", "abraham"],
    status: "draft - source references added; awaiting review",
    evidence: "Primary evidence for Jewish and Christian scriptural traditions; historical claims require independent evidence.",
    summary: "Genesis is the opening book of the Jewish Torah and the first book of the Christian Old Testament, containing origin narratives and ancestral traditions.",
    body: [
      "Genesis contains varied literary material, including narratives about creation, human origins, ancestors, and Israel's origins. Jewish and Christian communities read the book within distinct interpretive traditions.",
      "This entry describes the text and its reception; it does not treat a religious interpretation as the only interpretation or use a sacred narrative as stand-alone proof for a scientific or archaeological claim.",
      "Questions about when particular passages were composed, edited, or transmitted are separate from the date of the events narrated. Those questions remain matters for textual and historical scholarship."
    ],
    dates: [],
    sources: [
      {
        author: "Jewish Publication Society",
        title: "Tanakh: The Holy Scriptures",
        edition: "Philadelphia, 1985",
        location: "Genesis 1-3"
      },
      {
        author: "David Carr and Marc Zvi Brettler",
        title: "The Book of Genesis",
        edition: "Bible Odyssey, Society of Biblical Literature",
        location: "Overview and discussion of historical interpretation",
        url: "https://www.bibleodyssey.org/articles/the-book-of-genesis/",
        accessDate: "2026-12-14"
      }
    ],
    related: ["TXT-DEAD-SEA-SCROLLS"],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Add a neutral text-focused introduction to the religion house." }]
  },
  {
    id: "LAN-ROSETTA-STONE",
    house: "language",
    other_houses: ["history", "transmission"],
    kind: "Inscribed artefact",
    title: "The Rosetta Stone",
    aliases: ["rosetta", "rosetta stone", "hieroglyphs", "demotic"],
    status: "draft - source references added; awaiting review",
    evidence: "Primary evidence: the surviving decree is inscribed in three writing systems on one artefact.",
    summary: "The Rosetta Stone preserves a decree of Ptolemy V in hieroglyphic, Demotic, and Ancient Greek scripts.",
    body: [
      "The decree is dated to 196 BCE and is inscribed in three scripts: hieroglyphic and Demotic Egyptian, and the Greek alphabet. The inscriptions record the decree in Egyptian and Greek.",
      "Because scholars could read Ancient Greek, comparison of the versions helped researchers decipher Egyptian hieroglyphs. The work involved multiple scholars and evidence; the stone was a key resource, not a self-decoding translation key.",
      "The object is an important example of how parallel inscriptions can support decipherment. A script, a language, and a spoken community are related subjects, but they are not interchangeable categories."
    ],
    dates: [
      { label: "Decree", value: "196 BCE", range: "196 BCE", method: "Date stated in the inscription" }
    ],
    sources: [
      {
        author: "The British Museum",
        title: "The Rosetta Stone, EA24",
        edition: "Collection record",
        location: "Object Y_EA24",
        url: "https://www.britishmuseum.org/collection/object/Y_EA24",
        accessDate: "2026-12-14"
      }
    ],
    related: [],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Seed language and writing with a well-documented multilingual inscription." }]
  },
  {
    id: "PEO-HOMO-SAPIENS-AFRICA",
    house: "people",
    other_houses: ["science", "history"],
    kind: "Human origins and migration",
    title: "Homo sapiens: African origins and dispersals",
    aliases: ["human origins", "out of africa", "homo sapiens", "jebel irhoud"],
    status: "draft - source references added; awaiting review",
    evidence: "Well-supported finding: fossil evidence places early Homo sapiens in Africa; routes and dates of later dispersals remain an active research area.",
    summary: "Fossils and other evidence place the emergence of Homo sapiens in Africa, followed by population movements that eventually spread the species worldwide.",
    body: [
      "The Smithsonian Human Origins Program places Homo sapiens in Africa from about 300,000 years ago. The Jebel Irhoud fossils in Morocco, dated to roughly 315,000 years ago, are among the oldest known evidence attributed to our species.",
      "These finds support an African origin, not a claim that all early humans lived in one small place or that there was one simple migration route. Fossil discoveries, genetic evidence, and dating methods continue to refine the chronology.",
      "A migration record should distinguish where a species evolved, when particular populations moved, and how later populations mixed. These are related but separate questions."
    ],
    dates: [
      { label: "Jebel Irhoud fossils", value: "about 315,000 years ago", range: "about 280,000-350,000 years ago", method: "Thermoluminescence and electron-spin-resonance dating" }
    ],
    sources: [
      {
        author: "Smithsonian Institution, Human Origins Program",
        title: "Homo sapiens",
        edition: "Human Fossils: Species",
        location: "Overview; 'Where Lived' and 'When Lived'",
        url: "https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens",
        accessDate: "2026-12-14"
      },
      {
        author: "Jean-Jacques Hublin et al.",
        title: "New fossils from Jebel Irhoud, Morocco and the pan-African origin of Homo sapiens",
        edition: "Nature 546, 2017, pp. 289-292",
        location: "Fossil dating and interpretation",
        url: "https://doi.org/10.1038/nature22336",
        accessDate: "2026-12-14"
      }
    ],
    related: [],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Introduce migration evidence without implying one route or a single founding population." }]
  },
  {
    id: "HIS-TREATY-WAITANGI",
    house: "history",
    other_houses: ["people", "language"],
    kind: "Historical agreement",
    title: "Te Tiriti o Waitangi / Treaty of Waitangi",
    aliases: ["treaty of waitangi", "te tiriti", "waitangi", "kawanatanga", "rangatiratanga"],
    status: "draft - source references added; awaiting review",
    evidence: "Primary evidence for the two treaty texts; their wording and historical meaning are matters of continuing interpretation.",
    summary: "Signed at Waitangi on 6 February 1840, Te Tiriti o Waitangi exists in Māori and English texts that are not exact translations of one another.",
    body: [
      "The Māori and English texts differ in important wording. In Article 1, the English text uses 'sovereignty', while the Māori text uses 'kawanatanga'; Article 2 of the Māori text guarantees 'tino rangatiratanga' over lands, homes, and treasures.",
      "The differences have shaped enduring debate about authority, land, and the Crown-Māori relationship. The Ministry for Culture and Heritage records competing interpretations; this entry does not collapse them into one uncontested translation.",
      "The two texts are primary evidence, but they do not by themselves tell us what every individual signatory understood. Oral discussion, local context, and later legal and historical records also matter."
    ],
    dates: [
      { label: "Signing at Waitangi", value: "6 February 1840", range: "exact day for the Waitangi signing", method: "Dated treaty text and historical record" }
    ],
    sources: [
      {
        author: "Manatū Taonga, Ministry for Culture and Heritage",
        title: "Read the Treaty: English text",
        edition: "NZHistory",
        location: "Preamble and Articles 1-3",
        url: "https://nzhistory.govt.nz/politics/treaty/read-the-treaty/english-text",
        accessDate: "2026-12-14"
      },
      {
        author: "Manatū Taonga, Ministry for Culture and Heritage",
        title: "Māori text of Te Tiriti",
        edition: "NZHistory",
        location: "Preamble and Articles 1-3",
        url: "https://nzhistory.govt.nz/politics/treaty/read-the-treaty/maori-text",
        accessDate: "2026-12-14"
      },
      {
        author: "Manatū Taonga, Ministry for Culture and Heritage",
        title: "Differences between the texts",
        edition: "NZHistory",
        location: "Comparison of the preamble and Articles 1-3",
        url: "https://nzhistory.govt.nz/page/differences-between-texts",
        accessDate: "2026-12-14"
      }
    ],
    related: [],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Represent both treaty texts and preserve disagreement about their interpretation." }]
  },
  {
    id: "PLC-GOBEKLI-TEPE",
    house: "places",
    other_houses: ["history", "science"],
    kind: "Archaeological site",
    title: "Göbekli Tepe",
    aliases: ["gobekli tepe", "germus mountains", "t-shaped pillars"],
    status: "draft - source references added; awaiting review",
    evidence: "Well-supported finding for the site's structures and broad chronology; ritual purpose is an interpretation, not a settled fact.",
    summary: "Göbekli Tepe in southeastern Anatolia contains monumental stone structures associated with the Pre-Pottery Neolithic.",
    body: [
      "UNESCO describes monumental round, oval, and rectangular structures built between about 9600 and 8200 BCE. T-shaped pillars carry carved images of wild animals.",
      "The site shows that communities in the region organized substantial construction during the Pre-Pottery Neolithic. UNESCO describes ritual use as probable and funerary use as a possibility; the precise functions remain interpretive questions.",
      "The evidence does not justify calling Göbekli Tepe the first temple or treating it as proof of a single explanation for the origins of religion or agriculture."
    ],
    dates: [
      { label: "Main construction period in UNESCO listing", value: "about 9600-8200 BCE", range: "about 9600-8200 BCE", method: "Archaeological chronology summarized in the World Heritage listing" }
    ],
    sources: [
      {
        author: "UNESCO World Heritage Centre",
        title: "Göbekli Tepe",
        edition: "World Heritage List, property 1572",
        location: "Description and chronology",
        url: "https://whc.unesco.org/en/list/1572/",
        accessDate: "2026-12-14"
      }
    ],
    related: [],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Add an archaeological place while identifying the limits of claims about its purpose." }]
  },
  {
    id: "EAR-KRAKATAU-1883",
    house: "earth",
    other_houses: ["history", "science"],
    kind: "Volcanic eruption",
    title: "The 1883 Krakatau eruption",
    aliases: ["krakatoa", "krakatau", "1883 eruption", "sunda strait"],
    status: "draft - source references added; awaiting review",
    evidence: "Well-supported finding: the eruption and associated tsunami are documented in geological and historical records.",
    summary: "Krakatau's 1883 eruption in the Sunda Strait was a major volcanic event associated with destructive tsunamis.",
    body: [
      "Krakatau is a volcanic island group between Java and Sumatra in Indonesia. The eruption intensified in August 1883, with major explosions on 26-27 August and tsunamis affecting nearby coasts.",
      "The event is studied through geological deposits and contemporary historical observations. Accounts of impacts should distinguish measured physical evidence from later reports and retellings.",
      "A catastrophe record does not establish that a local story describes this eruption unless the story's provenance, dating, geographic fit, and transmission history can be independently supported."
    ],
    dates: [
      { label: "Major eruptive phase", value: "26-27 August 1883", range: "August 1883", method: "Historical observations and geological record" }
    ],
    sources: [
      {
        author: "Smithsonian Institution, Global Volcanism Program",
        title: "Krakatau",
        edition: "Volcano reference, number 262000",
        location: "Eruption history, 1883",
        url: "https://volcano.si.edu/volcano.cfm?vn=262000",
        accessDate: "2026-12-14"
      }
    ],
    related: [],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Seed the Earth house with a well-documented natural event and a caution against unsupported story matching." }]
  },
  {
    id: "PHI-PLATO-CAVE",
    house: "philosophy",
    other_houses: ["psyche"],
    kind: "Philosophical allegory",
    title: "Plato's allegory of the cave",
    aliases: ["allegory of the cave", "cave allegory", "republic book vii", "plato"],
    status: "draft - source references added; awaiting review",
    evidence: "Primary evidence for Plato's argument in the dialogue; the allegory's meaning is a subject of scholarly interpretation.",
    summary: "In Republic VII, Plato uses prisoners, shadows, and a journey out of a cave to discuss education and the nature of knowledge.",
    body: [
      "In Republic 514a-521b, Socrates describes people who have seen only shadows cast on a cave wall. A released prisoner gradually encounters the objects and light that explain those appearances.",
      "The passage is part of a philosophical argument about education, knowledge, and the intelligible realm. It should be read in the dialogue's context, not reduced to a universal slogan or treated as an account of physical perception.",
      "Translations and interpretations can differ. This record identifies the passage and a major scholarly discussion rather than claiming one final reading."
    ],
    dates: [],
    sources: [
      {
        author: "Plato",
        title: "Republic",
        edition: "Translated by C. D. C. Reeve, Hackett Publishing, 2004",
        location: "Book VII, 514a-521b"
      },
      {
        author: "Stanford Encyclopedia of Philosophy",
        title: "Plato's Middle Period Metaphysics and Epistemology",
        edition: "Entry, section 13: 'Sun, Line and Cave'",
        location: "Interpretive overview",
        url: "https://plato.stanford.edu/entries/plato-metaphysics/",
        accessDate: "2026-12-14"
      }
    ],
    related: [],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Add a primary philosophical passage with a specialist interpretive reference." }]
  },
  {
    id: "SCI-STELLAR-PARALLAX",
    house: "science",
    other_houses: ["astronomy", "philosophy"],
    kind: "Measurement method",
    title: "Stellar parallax",
    aliases: ["parallax", "parsec", "stellar distance", "gaia"],
    status: "draft - source references added; awaiting review",
    evidence: "Well-supported finding: geometric parallax is a directly measured basis for nearby stellar distances, with uncertainties reported for each measurement.",
    summary: "Stellar parallax estimates distance from a star's apparent angular shift as the observing position changes during Earth's orbit.",
    body: [
      "Astronomers compare a nearby star's apparent position against much more distant background stars at different points in Earth's orbit. The shift is a geometric effect caused by the changing viewpoint.",
      "A parsec is the distance at which a parallax angle is one arcsecond; for small angles, distance in parsecs is approximately one divided by parallax in arcseconds. Measurement uncertainty becomes especially important when the parallax is small.",
      "Space missions such as Gaia measure stellar positions and parallaxes across the sky. A parallax-derived distance is a measurement with uncertainty, not a physical association between stars that happen to appear near one another."
    ],
    dates: [],
    sources: [
      {
        author: "OpenStax",
        title: "Astronomy 2e",
        edition: "Rice University, 2022",
        location: "Chapter 19, section 19.1, 'Measuring the Distances to Astronomical Objects'"
      },
      {
        author: "Gaia Collaboration, A. Prusti et al.",
        title: "The Gaia mission",
        edition: "Astronomy & Astrophysics 595, A1, 2016",
        location: "Mission astrometry and measurement design",
        url: "https://doi.org/10.1051/0004-6361/201629272",
        accessDate: "2026-12-14"
      }
    ],
    related: [],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Introduce a measurable scientific method that connects astronomy and uncertainty." }]
  },
  {
    id: "TXT-DEAD-SEA-SCROLLS",
    house: "transmission",
    other_houses: ["religion", "language", "history"],
    kind: "Manuscript collection",
    title: "The Dead Sea Scrolls",
    aliases: ["dead sea scrolls", "qumran", "scrolls", "second temple"],
    status: "draft - source references added; awaiting review",
    evidence: "Primary evidence: surviving manuscripts document diverse Jewish writings and textual forms from the Second Temple period; community attribution remains debated.",
    summary: "The Dead Sea Scrolls are manuscripts and fragments from multiple sites, including religious writings found in caves near Qumran.",
    body: [
      "The Israel Museum describes the Qumran cave manuscripts as a diverse collection that includes copies of books now in the Hebrew Bible and other Jewish writings from the Second Temple period. The wider Dead Sea Scrolls discoveries also include documents from additional sites.",
      "The manuscripts date from the third century BCE to the first century CE. They are in Hebrew, Aramaic, and Greek, and survive as both scrolls and many fragments.",
      "Some biblical manuscripts closely resemble the later Masoretic text while others show differences. This is direct evidence of textual transmission and variation; it does not mean every manuscript belonged to one community or that scholars agree on the identity of all groups represented."
    ],
    dates: [
      { label: "Manuscript collection", value: "3rd century BCE-1st century CE", range: "3rd century BCE to 1st century CE", method: "Palaeographic and archaeological dating summarized by the Israel Museum" }
    ],
    sources: [
      {
        author: "The Israel Museum, Jerusalem",
        title: "Introduction to the Dead Sea Scrolls",
        edition: "Digital Dead Sea Scrolls",
        location: "Introduction; Qumran Caves Scrolls and manuscript categories",
        url: "https://www.deadseascrolls.org.il/learn-about-the-scrolls/introduction",
        accessDate: "2026-12-14"
      }
    ],
    related: ["REL-GENESIS"],
    revisions: [{ rev: 1, date: "2026-12-14", change: "Created starter entry", reason: "Add manuscript evidence and link it to the scriptural texts represented among the scrolls." }]
  }
]);
