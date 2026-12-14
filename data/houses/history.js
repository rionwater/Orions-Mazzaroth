// Draft records for the "history" house, from the Stage 4 house build.
// Every record is a draft with sources. Records whose ids Copilot already supplies were left out here.
window.LIBRARY_DATA.records = window.LIBRARY_DATA.records.concat([
  {
    "id": "HIS-BABYLONIAN-ASTRONOMICAL-DIARIES",
    "house": "history",
    "other_houses": [
      "astronomy",
      "language",
      "places"
    ],
    "kind": "Document",
    "title": "Babylonian astronomical diaries",
    "aliases": [
      "babylonian astronomical diaries",
      "astronomical diaries",
      "astronomical diary",
      "adb",
      "babylonian diaries"
    ],
    "status": "draft",
    "evidence": "One academic source read (arXiv paper on aurora-like records in the diaries), which gives the date range, contents and holding museum. Pending: second source, the CDLI catalogue entry for LBAT 1496 + 1497 (found in search, not read).",
    "summary": "A long run of Akkadian cuneiform diaries from Babylon that logged the sky, commodity prices and river levels, with the earliest known tablet dated 652 BCE.",
    "body": [
      "The diaries are a series of Akkadian cuneiform texts written on clay tablets.",
      "The earliest known tablet in the series is dated 652 BCE and the latest reaches to about 61 BCE.",
      "The authors describe the diaries as compiled over at least the mid-seventh to mid-first centuries BCE.",
      "Each entry combined a daily sky report, a price list of commodities and a summary of the positions of the visible planets.",
      "Entries also recorded the level of the Euphrates and any unusual historical events.",
      "The tablets were rediscovered in excavations at Babylon in the late 19th century and are now held by the British Museum in London."
    ],
    "sources": [
      "arXiv:1611.05197, Earliest Datable Records of Aurora-like Phenomena in the Astronomical Diaries from Babylonia (read via WebFetch): used for the date range, the contents, the excavation history and the British Museum holding.",
      "Pending: CDLI catalogue entry for LBAT 1496 + 1497 (https://cdli.earth/P364246). Listed in search, not read; needed as the second source."
    ],
    "related": [
      "HIS-MUL-APIN"
    ]
  },
  {
    "id": "HIS-MUL-APIN",
    "house": "history",
    "other_houses": [
      "astronomy",
      "language"
    ],
    "kind": "Document",
    "title": "MUL.APIN tablets",
    "aliases": [
      "mul.apin",
      "mul apin",
      "mulapin",
      "mul-apin",
      "three star paths"
    ],
    "status": "draft",
    "evidence": "One academic source read (Hamburg essay on the Mesopotamian zodiac, which describes MUL.APIN). Pending: second source; the Wikipedia article and the CDLI text editions were found in search but not read.",
    "summary": "A cuneiform compendium of Babylonian astronomy that lists 71 stars and constellations on three parallel paths toward the equator.",
    "body": [
      "MUL.APIN is dated to the second half of the second millennium BCE, the same period as the text Enuma Anu Enlil.",
      "The compendium lists 71 stars and constellations arranged on three parallel paths leading to the equator.",
      "Eighteen of those stars and constellations lie on the paths of the Moon, Sun and planets.",
      "The Hamburg essay treats this as the first definition of the zodiac belt, but it does not call these constellations zodiac signs.",
      "The dating is given as a half-millennium range, not as a single year, so the exact date remains open."
    ],
    "sources": [
      "Hamburg Centre for the Study of Manuscript Cultures, The Zodiac: An Inheritance of Mesopotamian Astrology (csmc.uni-hamburg.de, 2026 essay; read via WebFetch): used for the dating, the star count and the path structure.",
      "Pending: second academic source for the MUL.APIN dating and contents. Wikipedia MUL.APIN article (lead only) was found in search; its fetch failed, so it is not used."
    ],
    "related": [
      "HIS-MESOPOTAMIAN-ZODIAC",
      "HIS-BABYLONIAN-ASTRONOMICAL-DIARIES"
    ]
  },
  {
    "id": "HIS-EGYPTIAN-DECANS",
    "house": "history",
    "other_houses": [
      "astronomy",
      "religion",
      "places"
    ],
    "kind": "Document",
    "title": "Egyptian decans and star clocks",
    "aliases": [
      "decans",
      "egyptian decans",
      "egyptian star clocks",
      "star clocks",
      "decan tables",
      "coffin star charts"
    ],
    "status": "draft",
    "evidence": "One popular-science source read (Scientific American article on Egyptian star charts), which reports the scholarly views. Pending: an academic second source; the Heidelberg 2018 paper on Egyptian astronomy was found in search but its fetch failed.",
    "summary": "Groups of stars used in ancient Egypt to mark the hours of the night, recorded mostly on coffin lids, with most tables dated to about 2100 BCE by this source.",
    "body": [
      "The star groups are called decans, a name taken from the Greek word for ten.",
      "Each row in the tables stands for one hour of the night.",
      "Neugebauer and Parker proposed that the tables were star clocks used to tell the time at night.",
      "Symons now thinks the tables are closer to almanacs or charts.",
      "Archaeologists began finding these star records inside coffins in the 1890s.",
      "Of the 27 known tables, only one is not from a coffin; it is on a temple ceiling.",
      "Most of the tables date from about 2100 BCE according to this article; the exact dating needs an academic check."
    ],
    "sources": [
      "Scientific American, Decoding the Star Charts of Ancient Egypt (read via WebFetch): used for the decan name, the star-clock proposal, the count of 27 tables and the coffin find-spots. Popular source, so the dating is not treated as settled.",
      "Pending: Quack, Astronomy in Ancient Egypt (Heidelberg, 2018), needed as the academic second source. Found in search, not read."
    ],
    "related": [
      "HIS-MESOPOTAMIAN-ZODIAC"
    ]
  },
  {
    "id": "HIS-MESOPOTAMIAN-ZODIAC",
    "house": "history",
    "other_houses": [
      "astronomy",
      "religion",
      "transmission"
    ],
    "kind": "Period",
    "title": "Development of the Mesopotamian zodiac",
    "aliases": [
      "mesopotamian zodiac",
      "babylonian zodiac",
      "zodiac origins",
      "zodiac mesopotamia",
      "twelve zodiac signs babylon"
    ],
    "status": "draft",
    "evidence": "One academic source read (Hamburg essay, which gives the development dates and cites its evidence). Pending: second academic source for the 419 BCE and 220 BCE dates, which the essay states but I could not check elsewhere.",
    "summary": "The zodiac grew out of earlier Mesopotamian star lists, and the twelve signs first appear defined by their constellations in a text dated 419 BCE.",
    "body": [
      "Many star and constellation names are Sumerian, which places the naming tradition before 2000 BCE.",
      "From the early second millennium BCE, word lists name the visible planets, constellations and brightest stars.",
      "The MUL.APIN compendium, dated to the second half of the second millennium BCE, gives the first definition of the zodiac belt.",
      "Boundary stones called kudurrus show constellations, including Capricorn on a stone of Meli-Sipak with reign dates 1186 to 1172.",
      "A text dated 419 BCE gives, for the first time, the twelve zodiac signs as defined by the constellations they contain.",
      "Babylonian almanacs listing the twelve zodiac constellations begin from 220 BCE onward.",
      "The essay reports that Ptolemy in the 2nd century CE described the twelve zodiac constellations and said they were borrowed from the Babylonians."
    ],
    "sources": [
      "Hamburg Centre for the Study of Manuscript Cultures, The Zodiac: An Inheritance of Mesopotamian Astrology (read via WebFetch): used for the naming dates, the 419 BCE text, the 220 BCE almanacs, the kudurru evidence and the Ptolemy comparison.",
      "Pending: second academic source for the 419 BCE and 220 BCE dates. Not yet found in a readable form."
    ],
    "related": [
      "HIS-MUL-APIN",
      "HIS-EGYPTIAN-DECANS"
    ]
  },
  {
    "id": "HIS-HELLENISTIC-ALEXANDRIA-ASTRONOMY",
    "house": "history",
    "other_houses": [
      "astronomy",
      "people",
      "places",
      "transmission"
    ],
    "kind": "Period",
    "title": "Astronomy in Hellenistic Alexandria",
    "aliases": [
      "alexandria astronomy",
      "hellenistic astronomy",
      "ptolemy alexandria",
      "ptolemy almagest",
      "almagest",
      "hipparchus",
      "ptolemaic astronomy"
    ],
    "status": "draft",
    "evidence": "One academic source read (Dictionary of Scientific Biography entry on Ptolemy, hosted by St Andrews). Pending: a second source on the Alexandrian Museum and on Hipparchus; the Michigan Early Astronomy page was found in search but its fetch failed.",
    "summary": "Ptolemy worked from Alexandria, where his Almagest compiled mathematical astronomy and completed the work that Hipparchus had begun.",
    "body": [
      "Ptolemy's dated observations run from 26 March 127 to 2 February 141 CE.",
      "His life is estimated at about 100 to 170 CE.",
      "Alexandria is the only place named in any of his observations, and the entry says it still kept a scholarly tradition.",
      "The title Almagest carries the literal sense of mathematical compilation.",
      "The entry calls the Almagest a manual covering the whole of mathematical astronomy as the ancients conceived it.",
      "Hipparchus's pioneering work would have had little effect without its completion in the Almagest, and Ptolemy acknowledges his debt to Hipparchus."
    ],
    "sources": [
      "University of St Andrews MacTutor copy of the Dictionary of Scientific Biography entry on Ptolemy (read via WebFetch): used for the observation dates, Alexandria, the Almagest and its debt to Hipparchus.",
      "Pending: University of Michigan Early Astronomy, Hellenistic astronomy page (found in search, fetch failed); needed as the second source."
    ],
    "related": []
  },
  {
    "id": "HIS-CHINESE-SN-1054",
    "house": "history",
    "other_houses": [
      "astronomy",
      "places"
    ],
    "kind": "Event",
    "title": "Chinese record of the 1054 supernova",
    "aliases": [
      "sn 1054",
      "1054 supernova",
      "supernova 1054",
      "crab nebula",
      "chinese supernova record",
      "song dynasty star"
    ],
    "status": "draft",
    "evidence": "One academic source read (University of Colorado JILA course page on Song-dynasty records). Pending: second source; the NASA science page and the Earth Magazine article were found in search, but the NASA fetch was blocked by the proxy and the Earth fetch was not completed.",
    "summary": "Chinese astronomers recorded a new star on 4 July 1054, the event that left the Crab Nebula.",
    "body": [
      "The star is dated July 4, 1054 on this page.",
      "Chinese astronomers recorded the appearance of the new star.",
      "The star was visible in broad daylight for several weeks.",
      "Today the Crab Nebula is visible at the site of that bright star.",
      "The Crab Nebula lies about 6,500 light-years away and is the remnant of a star about ten times the mass of the Sun.",
      "The page names only Chinese records and does not mention Japanese or Arab observers, so no such records are claimed here."
    ],
    "sources": [
      "University of Colorado JILA course page on Song-dynasty records (jila.colorado.edu, read via WebFetch): used for the date, the Chinese records, the daylight visibility and the Crab Nebula distance and progenitor mass.",
      "Pending: NASA science page on SN 1054 (science.nasa.gov/?p=11602). Fetch blocked by the proxy; needed as the second source."
    ],
    "related": []
  },
  {
    "id": "HIS-ISLAMIC-OBSERVATORIES",
    "house": "history",
    "other_houses": [
      "astronomy",
      "people",
      "places",
      "transmission"
    ],
    "kind": "Period",
    "title": "Maragha and Samarkand observatories",
    "aliases": [
      "maragha observatory",
      "maragheh observatory",
      "samarkand observatory",
      "ulugh beg observatory",
      "ulugh beg",
      "nasir al-din al-tusi",
      "zij-i ilkhani",
      "zij-i sultani"
    ],
    "status": "draft",
    "evidence": "Two sources read: a Cambridge University Press chapter summary (academic) and two Wikipedia articles, which count only as lead only. The dates disagree: Maragha construction is given as starting in 1259 in one source and as 1262 in another, and Samarkand completion is given as about 1428 and debated. Treat all dates as contested.",
    "summary": "The Maragha observatory (from 1259) and the Samarkand observatory (from the early 1420s) were large Islamic observatories that produced astronomical tables.",
    "body": [
      "Nasir al-Din al-Tusi was the first director of the Maragha observatory, under the Ilkhanid ruler Hulagu.",
      "Construction at Maragha is recorded as beginning in 1259 and taking three to five years.",
      "The Zij-i Ilkhani tables took about twelve years of work and were published under Abaqa Khan.",
      "Maragha lost its patronage after Hulagu died in 1265 and Abaqa in 1282, and it was inactive by the early 14th century.",
      "Ulugh Beg's observatory at Samarkand was begun in the early 1420s, and its completion around 1428 is debated.",
      "The Zij-i Sultani, published in 1437, listed around 1,000 stars and took 17 years to compile.",
      "The main instrument at Samarkand was a large sextant with a radius of about 40 metres.",
      "The Samarkand observatory was destroyed in 1449 and its remains were rediscovered in 1908."
    ],
    "sources": [
      "Lead only: Wikipedia, Maragheh observatory (read via WebFetch): first director, 1259 construction start, the Zij-i Ilkhani tables and the decline.",
      "Lead only: Wikipedia, Ulugh Beg Observatory (read via WebFetch): Samarkand start and completion dates, the Zij-i Sultani, the instrument and the 1449 destruction.",
      "Cambridge University Press, chapter summary CBO9780748649112A012 (read via WebFetch; full chapter paywalled): used for the 1262 Maragha date and the 1420 Samarkand date. It does not give instruments or the fate of Maragha."
    ],
    "related": []
  },
  {
    "id": "HIS-COPERNICUS-DE-REVOLUTIONIBUS-1543",
    "house": "history",
    "other_houses": [
      "astronomy",
      "people",
      "religion",
      "transmission"
    ],
    "kind": "Document",
    "title": "Publication of De revolutionibus, 1543",
    "aliases": [
      "de revolutionibus",
      "de revolutionibus orbium coelestium",
      "copernicus 1543",
      "copernicus",
      "heliocentrism",
      "rheticus",
      "osiander"
    ],
    "status": "draft",
    "evidence": "One academic source read (University of Cambridge HPS page on Copernicus's book), covering the date, printer, the editors and the preface. Pending: second source; the Oxford Museum of the History of Science page was blocked by the proxy and the St Andrews BEA PDF was found in search but not read.",
    "summary": "Copernicus's heliocentric mathematical model appeared in print in Nuremberg in March 1543, with an anonymous preface that presented it as a hypothesis.",
    "body": [
      "The book was finally published in March 1543.",
      "It was printed in Nuremberg by Johannes Petreius.",
      "Georg Joachim Rheticus began supervising the printing in 1542 and left before it was finished to take a post at the University of Leipzig.",
      "An anonymous preface, added without the permission of Copernicus or Rheticus, presented the heliocentric claims as a hypothesis.",
      "The page identifies the author of that preface as Andreas Osiander, a Lutheran pastor in Nuremberg.",
      "Scholars agree that Copernicus believed his model was physically true, but many readers took the book as a more accurate mathematical model rather than proof."
    ],
    "sources": [
      "University of Cambridge, Department of History and Philosophy of Science, Copernicus's Book (sites.hps.cam.ac.uk/starry/coperbooks.html, read via WebFetch): used for the date, the printer, Rheticus, the Osiander preface and the reception.",
      "Pending: second source, Oxford Museum of the History of Science exhibit page on De revolutionibus (fetch blocked by the proxy), and St Andrews BEA PDF on Copernicus (found in search, not read)."
    ],
    "related": [
      "HIS-HELLENISTIC-ALEXANDRIA-ASTRONOMY",
      "HIS-ISLAMIC-OBSERVATORIES"
    ]
  }
]);
