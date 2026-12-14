// Draft records for the "people" house, from the Stage 4 house build.
// Every record is a draft with sources. Records whose ids Copilot already supplies were left out here.
window.LIBRARY_DATA.records = window.LIBRARY_DATA.records.concat([
  {
    "id": "PEO-HIPPARCHUS",
    "house": "people",
    "other_houses": [
      "astronomy",
      "history",
      "science"
    ],
    "kind": "Person",
    "title": "Hipparchus of Nicaea",
    "aliases": [
      "hipparchus",
      "hipparchos",
      "hipparchus of nicaea",
      "hipparchus of rhodes",
      "hipparchus of nicea"
    ],
    "status": "draft",
    "evidence": "Two MacTutor biographies read (Hipparchus; Ptolemy, for the catalogue dispute). Institutional history pages only, no Greek primary text checked. Pending: check the precession value against a primary-text edition; the Ptolemy citation was not checked against the Almagest itself.",
    "summary": "Greek astronomer of the second century BCE who compiled a star catalogue of about 850 stars and discovered the precession of the equinoxes.",
    "body": [
      "Born around 190 BCE in Nicaea in Bithynia, and died around 120 BCE, probably on Rhodes.",
      "Compiled a catalogue of about 850 stars, probably finished around 129 BCE.",
      "The catalogue gave star positions in several different ways rather than in one systematic coordinate system.",
      "His estimate of the precession of the equinoxes was 46 arcseconds per year, close to the modern value of about 50.26.",
      "Most of what is known of him comes through Ptolemy's Almagest, which used his work mainly to build Ptolemy's own system.",
      "Only one surviving work is his, a commentary on Aratus and Eudoxus; his treatise On sizes and distances is lost.",
      "Dispute: Ptolemy's star catalogue was once thought to rely on Hipparchus, but Vogt argued it could not have come from Hipparchus's star positions."
    ],
    "sources": [
      "MacTutor, Hipparchus biography (mathshistory.st-andrews.ac.uk/Biographies/Hipparchus/): dates, place of birth and death, catalogue size and date, precession estimate, survival of sources.",
      "MacTutor, Ptolemy biography (mathshistory.st-andrews.ac.uk/Biographies/Ptolemy/): the disputed link between Ptolemy's star catalogue and Hipparchus's, and the Vogt and Grasshoff defence of Ptolemy."
    ],
    "related": [
      "PEO-PTOLEMY"
    ]
  },
  {
    "id": "PEO-PTOLEMY",
    "house": "people",
    "other_houses": [
      "astronomy",
      "history",
      "science"
    ],
    "kind": "Person",
    "title": "Claudius Ptolemy",
    "aliases": [
      "ptolemy",
      "claudius ptolemy",
      "ptolemaeus",
      "ptolemy of alexandria",
      "author of the almagest"
    ],
    "status": "draft",
    "evidence": "MacTutor Ptolemy biography and Hipparchus biography read. Institutional history pages only; the Almagest itself was not read. Pending: check the Geography and Optics descriptions against the texts; check the claim that Ptolemy's model was the standard system for centuries (only a search title was seen).",
    "summary": "Alexandrian astronomer (c. AD 85 to c. 165) whose thirteen-book Almagest modelled the Sun, Moon and planets with epicycles and an equant around a stationary Earth.",
    "body": [
      "Worked in Alexandria, Egypt; his recorded observations there run from AD 127 to 141, and little else is known of his life.",
      "The Almagest has thirteen books on the motions of the Sun, Moon and planets; its original Greek title was The Mathematical Compilation.",
      "For the planets he combined epicycles with an eccentric offset, and his key innovation was the equant, a point from which the epicycle's centre moves uniformly.",
      "The Geography set out to map the known world using latitude and longitude, but its maps were quite inaccurate, especially outside the Roman Empire.",
      "The Optics, in five books, studies colour, reflection, refraction and mirrors; the only surviving text is a poor Arabic translation.",
      "Dispute: his star catalogue is disputed. Tycho Brahe, Delambre and Newton accused him of borrowing from Hipparchus or fabricating data, while later scholars such as Vogt and Grasshoff largely defend his originality."
    ],
    "sources": [
      "MacTutor, Ptolemy biography (mathshistory.st-andrews.ac.uk/Biographies/Ptolemy/): dates, Alexandrian observations, Almagest structure and title, equant, Geography and Optics, star catalogue dispute.",
      "MacTutor, Hipparchus biography (mathshistory.st-andrews.ac.uk/Biographies/Hipparchus/): Almagest as the main source for Hipparchus's work, and the lost treatise on sizes and distances."
    ],
    "related": [
      "PEO-HIPPARCHUS",
      "PEO-TYCHO-BRAHE",
      "PEO-AL-SUFI"
    ]
  },
  {
    "id": "PEO-TYCHO-BRAHE",
    "house": "people",
    "other_houses": [
      "astronomy",
      "history",
      "science"
    ],
    "kind": "Person",
    "title": "Tycho Brahe",
    "aliases": [
      "tycho brahe",
      "tycho",
      "brahe",
      "tycho de brahe",
      "tyge brahe"
    ],
    "status": "draft",
    "evidence": "Library of Congress essay (Sagan collection) and MacTutor Kepler biography read. Pending: death year 1601 seen only in a search-result title (University of Cincinnati lecture notes), not read; the dispute over control of Brahe's data after his death was not checked.",
    "summary": "Danish astronomer whose observatory on the island of Hven produced the most accurate pre-telescopic planetary observations of his day, which Kepler later used.",
    "body": [
      "Born in 1546; worked at Uraniborg, the large observatory on the Danish island of Hven.",
      "His work predates the telescope; he and his staff used a range of instruments, including a sextant and a cross-staff, to make the most accurate observations collected up to that time.",
      "Proposed a geo-heliocentric model in which the planets orbit the Sun while the Sun and Moon orbit the Earth, keeping Copernicus's advantages while avoiding the stellar parallax problem.",
      "Kepler worked for him and used his observations to refine the planets' motions, including showing that Mars's orbit could be described as an ellipse.",
      "Brahe's data were published largely through Kepler's Rudolphine Tables, which were based on Brahe's observations.",
      "Pending: the question of who controlled Brahe's observational records after his death."
    ],
    "sources": [
      "Library of Congress, Finding Our Place in the Cosmos with Carl Sagan, essay 'Whose Revolution? Copernicus, Brahe and Kepler' (loc.gov): dates, Uraniborg, instruments, geo-heliocentric model, transfer of data to Kepler.",
      "MacTutor, Kepler biography (mathshistory.st-andrews.ac.uk/Biographies/Kepler/): Rudolphine Tables based on Brahe's observations and their accuracy for decades."
    ],
    "related": [
      "PEO-KEPLER",
      "PEO-PTOLEMY"
    ]
  },
  {
    "id": "PEO-KEPLER",
    "house": "people",
    "other_houses": [
      "astronomy",
      "history",
      "science"
    ],
    "kind": "Person",
    "title": "Johannes Kepler",
    "aliases": [
      "johannes kepler",
      "kepler",
      "keppler",
      "kepler laws",
      "keplers laws"
    ],
    "status": "draft",
    "evidence": "NASA Orbits and Kepler's Laws page, JPL history page, MacTutor Kepler biography and a Space.com profile read. The Space.com FAQ gives a death year of 1530, which conflicts with its own main text (1630); the main text is used here. Pending: primary-text check of Astronomia Nova and Harmonices Mundi.",
    "summary": "German astronomer who used Tycho Brahe's observations to show that planets move in ellipses, publishing the first two laws in 1609 and the third in 1619.",
    "body": [
      "Born 27 December 1571 in Weil der Stadt, near Stuttgart; died 15 November 1630 in Regensburg.",
      "Astronomia Nova, published in Heidelberg in 1609, presented the first two laws, based on a long study of Mars's motion.",
      "Harmonices Mundi, published in Linz in 1619, contains the third law, which Kepler conceived in March 1618 and found in May 1618 while the book was already in press.",
      "NASA states the laws as: orbits are ellipses with the Sun at one focus; a line from planet to Sun sweeps equal areas in equal times; and the square of the orbital period is proportional to the cube of the semi-major axis.",
      "The Rudolphine Tables, based on Brahe's observations, were dated 1627 in one MacTutor section and 1628 in another; their predictions stayed accurate for decades.",
      "Observed a supernova in Ophiuchus in 1604, which the Space.com profile calls the last one seen in the Milky Way."
    ],
    "sources": [
      "NASA Science, Orbits and Kepler's Laws (science.nasa.gov/solar-system/orbits-and-keplers-laws): statement of the three laws and the ellipse with the Sun at one focus.",
      "MacTutor, Kepler biography (mathshistory.st-andrews.ac.uk/Biographies/Kepler/): dates of Astronomia Nova and Harmonices Mundi, third-law timeline, Rudolphine Tables date conflict.",
      "JPL, The History of Johannes Kepler (jpl.nasa.gov/news/the-history-of-johannes-kepler/): dates and apprenticeship with Brahe at Hven."
    ],
    "related": [
      "PEO-TYCHO-BRAHE",
      "PEO-GALILEO"
    ]
  },
  {
    "id": "PEO-GALILEO",
    "house": "people",
    "other_houses": [
      "astronomy",
      "history",
      "religion",
      "science"
    ],
    "kind": "Person",
    "title": "Galileo Galilei",
    "aliases": [
      "galileo",
      "galileo galilei",
      "galilei",
      "medicean stars",
      "starry messenger"
    ],
    "status": "draft",
    "evidence": "NASA history article (410 years ago) and MacTutor Galileo biography (PDF) read. Institutional pages only. Pending: the priority dispute over Jupiter's moons (Simon Marius) was seen only as a search topic, not checked in a source.",
    "summary": "Italian astronomer whose 1610 telescopic discovery of four moons around Jupiter supported Copernican ideas, and whose 1632 Dialogue led to his 1633 trial and house arrest.",
    "body": [
      "Made the first telescopic observations of Jupiter's moons on 7 January 1610, using a homemade telescope of about 20-power magnification.",
      "Published the findings in March 1610 in the Sidereus Nuncius, known in English as The Starry Messenger.",
      "Proposed naming the moons after his Medici patrons; the name Medicean Stars was used through much of the 1600s, and Kepler's proposed names did not catch on for more than 200 years.",
      "At first he took the points of light for distant stars; NASA presents the moons as strong evidence for the Copernican theory, not as proof.",
      "The 1632 Dialogue Concerning the Two Chief World Systems is cited as a main cause of his conflict with the Church; it gave the Pope's words to the character Simplicio, who was ridiculed.",
      "In February 1633 he was brought before the Inquisition in Rome, was ordered to renounce Copernican views, and his imprisonment was changed to house arrest for life."
    ],
    "sources": [
      "NASA History, 410 Years Ago: Galileo Discovers Jupiter's Moons (nasa.gov/history/410-years-ago-galileo-discovers-jupiters-moons): date of first observation, telescope, publication, naming, and the evidence caveat.",
      "MacTutor, Galileo biography (mathshistory.st-andrews.ac.uk/SH/galileo_sh.pdf): dates, 1633 Inquisition proceedings, sentence and house arrest, role of the Dialogue."
    ],
    "related": [
      "PEO-KEPLER"
    ]
  },
  {
    "id": "PEO-HUBBLE",
    "house": "people",
    "other_houses": [
      "astronomy",
      "history",
      "science"
    ],
    "kind": "Person",
    "title": "Edwin Hubble",
    "aliases": [
      "edwin hubble",
      "hubble",
      "hubble constant",
      "hubbles law",
      "hubble's law"
    ],
    "status": "draft",
    "evidence": "Two NASA pages read: the Hubble discovery article and the NASA people profile. Institutional pages only. Pending: the year of the velocity-distance relation (NASA ties it to 1929 without naming the year of the law); the Lemaitre priority point is taken from NASA alone.",
    "summary": "American astronomer who in 1923 identified Cepheid variable stars in Andromeda, showing that the spiral was a galaxy beyond the Milky Way, and linked galaxy recession speed to distance.",
    "body": [
      "Born 20 November 1889 in Marshfield, Missouri; worked at Mount Wilson Observatory using the 100-inch Hooker Telescope.",
      "In 1923 he found a Cepheid variable, called V1, in the Andromeda nebula, which placed Andromeda far beyond the Milky Way's stars.",
      "Cepheid pulsation periods are tied to luminosity, so these stars served as distance markers; NASA gives the distance to V1 as about 2.2 million light-years.",
      "He found that more distant galaxies recede faster, based on redshift; NASA dates his expanding-universe work to 1929.",
      "Dispute: NASA notes that Georges Lemaitre reached the expanding-universe conclusion two years before Hubble published his own.",
      "The rate of expansion is now called the Hubble Constant; NASA says the current measured rate appears different from model predictions, an open question."
    ],
    "sources": [
      "NASA Science, NASA Celebrates Edwin Hubble's Discovery of a New Universe (science.nasa.gov/missions/hubble/nasa-celebrates-edwin-hubbles-discovery-of-a-new-universe): 1923 Cepheid discovery, distance to Andromeda, redshift finding, Lemaitre priority, Hubble Constant.",
      "NASA Science, Edwin Hubble profile (science.nasa.gov/people/edwin-hubble): birth date and place, Mount Wilson work, conclusion that millions of galaxies lie beyond ours."
    ],
    "related": [
      "PEO-RUBIN"
    ]
  },
  {
    "id": "PEO-RUBIN",
    "house": "people",
    "other_houses": [
      "astronomy",
      "history",
      "science"
    ],
    "kind": "Person",
    "title": "Vera Rubin",
    "aliases": [
      "vera rubin",
      "vera cooper rubin",
      "rubin",
      "rotation curves",
      "galaxy rotation curves"
    ],
    "status": "draft",
    "evidence": "APS News (May 2023) and Max Planck Society profile read. Secondary profiles only; the 1970 and 1980 papers were not read directly. Pending: check the 1970 and 1980 journal details against the Astrophysical Journal itself.",
    "summary": "American astronomer who, with Kent Ford, measured galaxy rotation curves that stayed flat far from the centre, providing strong evidence for unseen mass in galaxies.",
    "body": [
      "Rubin and Kent Ford's first key rotation-curve paper appeared in the Astrophysical Journal in February 1970, studying stars in the Andromeda galaxy.",
      "The curve stayed nearly flat far from the centre, where orbital speeds should have dropped, which suggested unseen mass held the galaxy together.",
      "Her most influential paper, in June 1980, extended the result to 21 spiral galaxies, all with flat curves, and concluded that non-luminous matter exists beyond the visible galaxy.",
      "She and Ford collected 123 spectra of Andromeda over two observing sessions with Lowell Observatory's two-metre telescope.",
      "Was refused entry to Princeton's graduate programme in 1948 because she was a woman; she earned her PhD at Georgetown in 1954 and joined the Carnegie Institution in 1965.",
      "Dispute: Zwicky's 1933 dark matter proposal did not catch on for almost four decades; the profile says the idea is now widely accepted, though the 1970 and 1980 papers drew no specific pushback in the sources read."
    ],
    "sources": [
      "APS News, This Month in Physics History (aps.org/apsnews/2023/05/vera-rubin-paper-dark-matter): 1970 and 1980 papers, flat rotation curves, Zwicky background.",
      "Max Planck Society, Vera Rubin: pioneer of dark matter (mpg.de/24915532/vera-rubin-pioneer-of-dark-matter): career dates, Andromeda spectra, Princeton refusal, PhD, awards and the missing Nobel Prize."
    ],
    "related": [
      "PEO-HUBBLE"
    ]
  },
  {
    "id": "PEO-AL-SUFI",
    "house": "people",
    "other_houses": [
      "astronomy",
      "history",
      "places"
    ],
    "kind": "Person",
    "title": "Abd al-Rahman al-Sufi",
    "aliases": [
      "al-sufi",
      "al sufi",
      "abd al-rahman al-sufi",
      "al-sufi book of fixed stars",
      "azophi",
      "book of fixed stars"
    ],
    "status": "draft",
    "evidence": "Public Domain Review essay and an arXiv paper on Islamic astronomical methods read. The essay and the paper differ on whether the Andromeda entry was his own observation; the paper's account is used and the difference is noted. Pending: a primary-text or facsimile check of the manuscript.",
    "summary": "Astronomer at the Buyid court whose illustrated Book of Fixed Stars, completed around 964, revised Ptolemy's star catalogue and described the Andromeda galaxy as a nebulous smear.",
    "body": [
      "Lived 903 to 986 according to the arXiv paper; was at the court of the Buyid caliph Adud al-Dawlah in Isfahan in 349 AH (960-61 CE) and later ran an imperial observatory in Shiraz.",
      "The Kitab al-Kawakib al-Thabitah, the Illustrated Book of Fixed Stars, was presented to the caliph about three years after his Isfahan visit and expands Ptolemy's Almagest.",
      "Each constellation is shown twice: as seen on a celestial globe and as seen in the night sky.",
      "Adds bodies that Ptolemy did not mention and gives traditional Arabic names to some constellations and stars; the book's broader role was correcting Ptolemy's star charts.",
      "In the Andromeda figure, a faint patch in front of a large fish is called the little cloud; the Public Domain Review calls it the nebulous smear and the first written mention of a galaxy other than the Milky Way.",
      "Dispute: the Public Domain Review does not say whether the Andromeda entry came from his own observation, but the arXiv paper treats it as his own naked-eye observation.",
      "Surviving copies include a version made after the 1258 Mongol sack of Baghdad, later taken to Samarkand, and a fifteenth-century version commissioned by Ulugh Bey."
    ],
    "sources": [
      "Public Domain Review, Behold the Nebulous Smear: al-Sufi's Illustrated Book of Fixed Stars (publicdomainreview.org/collection/fixed-stars/): court at Isfahan and Shiraz, structure of the book, Andromeda entry, manuscript history.",
      "arXiv 2511.19559, Astronomical Methods and Instrumentation in the Islamic World (arxiv.org/pdf/2511.19559): dates 903-986, completion in Isfahan in 964, treatment of the Andromeda entry as direct naked-eye observation."
    ],
    "related": [
      "PEO-PTOLEMY"
    ]
  }
]);
