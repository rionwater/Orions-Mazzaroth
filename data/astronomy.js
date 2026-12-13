// Stage 2: Astronomy and text records. Fields follow SCHEMA.md.
// "status" marks how far each record is verified. Star distances are ranges from the sources listed in each record.
window.LIBRARY_DATA.records = [
  {
    id: "AST-ORI",
    house: "astronomy",
    other_houses: ["myth"],
    kind: "Constellation",
    title: "Orion",
    aliases: ["orion"],
    status: "partly verified (sky region); star data pending SIMBAD",
    evidence: "well-supported finding for sky-region membership",
    summary: "One of the 88 constellations recognised by the IAU. Its official boundary is an area of sky.",
    body: [
      "Sky region: the IAU defines constellations by their boundaries, not their patterns. Orion's boundary was adopted in 1928 and published in 1930, as part of the system that covers the whole sky.",
      "Physical association: the bright stars that form the figure lie at very different distances. Betelgeuse and Rigel are shown as separate records. Rigel is itself a multiple system.",
      "Named stars (approximate NASA distances, pending catalogue checks): Alnitak about 800 light-years, Alnilam about 1,300, Mintaka about 900.",
      "Cultural association: Orion appears in many traditions. Each account is recorded separately with its own source, not merged into one story."
    ],
    sources: [
      "IAU, 'The Constellations' (iau.org). Used for the definition by boundary.",
      "Wikipedia, 'IAU designated constellations'. Used for the 1928 adoption and 1930 publication. Lead only; replace with the IAU or Delporte (1930) reference.",
      "NASA, 'Discovering the Universe through the Constellation Orion' (science.nasa.gov). Used for the approximate distances of Alnitak, Alnilam and Mintaka.",
      "Pending: SIMBAD entries for each named star, with identifier, epoch and catalogue version."
    ],
    related: ["AST-BET", "AST-RIG", "AST-PLE"]
  },
  {
    id: "AST-BET",
    house: "astronomy",
    other_houses: [],
    kind: "Star (red supergiant)",
    title: "Betelgeuse",
    aliases: ["betelgeuse"],
    status: "partly verified; distance contested",
    evidence: "well-supported finding for type and position; disputed for distance",
    summary: "A red supergiant at Orion's shoulder. Its distance is one of the least certain in this record.",
    body: [
      "Type: a red supergiant with changing brightness. It is a pulsating star.",
      "Distance: estimates range from about 400 to 600 light-years. Methods differ: a Hipparcos parallax implies about 500 light-years, radio interferometry gave about 640 light-years in 2008, and a 2017 combined estimate gives about 720. Each figure should be recorded with its method. Gaia's measurements may settle the question.",
      "Physical note: the star's bow shock, the wave it makes moving through interstellar gas, is roughly four light-years across.",
      "Cultural association: Betelgeuse is one of the stars used to describe Orion's figure. Its place in any tradition is recorded separately."
    ],
    sources: [
      "NASA, Marshall Space Flight Center article on Betelgeuse (nasa.gov). Used for the uncertain distance and the bow shock.",
      "Sky & Telescope, 'Meet Betelgeuse' (skyandtelescope.org). Used for the Hipparcos, radio and combined distance figures.",
      "Lead only: Wikipedia, 'Betelgeuse'. Used for the 400 to 600 light-year range. Replace with the primary papers."
    ],
    related: ["AST-ORI", "AST-RIG"]
  },
  {
    id: "AST-RIG",
    house: "astronomy",
    other_houses: [],
    kind: "Star (multiple system)",
    title: "Rigel",
    aliases: ["rigel"],
    status: "partly verified",
    evidence: "well-supported finding for distance and structure",
    summary: "The brightest star in Orion, a blue supergiant and the most massive member of a multiple system.",
    body: [
      "Distance: about 860 light-years according to NASA and Wikipedia.",
      "Structure: Rigel is the brightest and most massive component of a star system of at least four stars. To the naked eye they look like one blue-white point.",
      "Orbits: the inner stars orbit each other about every 10 days, and an outer star orbits the inner pair about every 63 years. The whole system orbits a common centre of gravity over an estimated 24,000 years.",
      "Cultural association: Rigel is a named star in Orion's figure. Traditions that name it are recorded separately."
    ],
    sources: [
      "NASA, 'Buckle up for Orion's belt' (science.nasa.gov). Used for the distance.",
      "Lead only: Wikipedia, 'Rigel'. Used for the system structure and orbital periods. Replace with a catalogue or primary paper, such as SIMBAD for the system."
    ],
    related: ["AST-ORI", "AST-BET"]
  },
  {
    id: "AST-PLE",
    house: "astronomy",
    other_houses: ["myth"],
    kind: "Open star cluster",
    title: "Pleiades (M45)",
    aliases: ["pleiades", "m45", "seven sisters", "messier 45"],
    status: "sample, partly verified",
    evidence: "well-supported finding for identity and location; disputed for distance",
    summary: "An open star cluster in Taurus, not a constellation. Cross-indexed under Taurus as a deep-sky object.",
    body: [
      "Kind: an open star cluster. It is a group of stars, not a constellation, and is cross-indexed under Taurus as the brief specifies.",
      "Designations: M45, Melotte 22 (Mel 22), Cr 42, and NGC 1432/35. Catalogue entries still need checking in SIMBAD.",
      "Distance: the figure most often quoted is about 440 to 445 light-years, but the value is contested. A radio-interferometry measurement argued that the Hipparcos satellite's distance was wrong and that earlier ground-based estimates were closer. A later paper describes the cluster's parallax as a controversy. The record should show the range and both sources, not one number.",
      "Members: roughly a thousand stars, dominated by a few bright, hot blue stars. The named members in the starter list are Alcyone, Atlas, Electra, Maia, Merope, Taygeta and Pleione.",
      "Cultural association, not physical: on Neo-Assyrian cylinder seals from the start of the first millennium BC, the cluster is shown as seven points. A proposed depiction in cave art at Lascaux is only a proposal and is recorded as such. Each of these needs a primary source before it is stated as fact."
    ],
    sources: [
      "NASA, 'Hubble Refines Distance to the Pleiades Star Cluster' (science.nasa.gov). Used for the distance and designations.",
      "NASA, Messier 45 page (science.nasa.gov). Used for the note that the distance is not universally agreed.",
      "Sky & Telescope, 'Resolving the Pleiades distance problem' (2014). Used for the radio-interferometry result.",
      "Monthly Notices of the Royal Astronomical Society, vol. 486, p. 112 (academic.oup.com). Used for the parallax controversy. Check the year before citing.",
      "Lead only: Wikipedia, 'Pleiades'. Used to find the cylinder-seal and Lascaux claims. Replace with the primary publication."
    ],
    related: ["AST-ORI"]
  },
  {
    id: "AST-REG",
    house: "astronomy",
    other_houses: [],
    kind: "Star (multiple system)",
    title: "Regulus (α Leonis)",
    aliases: ["regulus", "alpha leonis", "alpha leo", "α leonis"],
    status: "sample, partly verified",
    evidence: "well-supported finding for designations; disputed for spectral type",
    summary: "The brightest star in Leo. It is a multiple system of four stars in two pairs, not a single star.",
    body: [
      "Designations: α Leonis (Alpha Leonis), HR 3982, and HD 87901.",
      "Structure: to the eye Regulus looks like one star, but it is a multiple system of four stars arranged as two pairs. Regulus A is a spectroscopic binary, and Regulus B is a cool orange dwarf of spectral class K2 V.",
      "Distance: about 79 light-years.",
      "Spectral type of Regulus A: sources differ. One gives B7 V (Johnson & Morgan, 1953), another gives B8 IVn (Gray et al., 2003). Both are recorded. The primary source to use is still to be chosen.",
      "Rotation: Regulus is a well-known rapid rotator. Interferometry (CHARA Array) has studied its shape."
    ],
    sources: [
      "CHARA Array paper on alpha Leonis (arXiv:astro-ph/0501261). Used for designations, spectral types and rotation.",
      "Pending: SIMBAD entry for Regulus. Record the identifier, epoch and catalogue version.",
      "Lead only: Wikipedia, 'Regulus'. Used to find the multiple-system structure. Replace with the primary catalogue or paper."
    ],
    related: ["AST-ORI"]
  },
  {
    id: "TXT-ART-OF-WAR",
    house: "transmission",
    other_houses: ["history"],
    kind: "Text (traditionally attributed)",
    title: "The Art of War",
    aliases: ["art of war", "sun tzu", "sunzi", "sun wu"],
    status: "sample, partly verified",
    evidence: "primary evidence for the slips; disputed for authorship and composition date",
    summary: "A military treatise traditionally attributed to Sun Tzu. The oldest physical evidence dates to the second century BC.",
    body: [
      "Attribution: a traditional attribution places the work with Sun Wu (Sun Tzu) around 550 BC. This is a claim, not an established date, and the source for it is still to be found in primary material.",
      "Earliest physical evidence: bamboo slips from two Western Han tombs at Yinqueshan, Linyi, Shandong. The tombs were found by construction workers in April 1972. Among the slips are 13 fragment chapters from Sunzi's The Art of War.",
      "Dating: the tombs are dated to about 140 or 134 BC and 118 BC, and the texts were written on the slips before those dates. So the slips show that the work existed in the second century BC.",
      "Composition date: unknown. The record keeps composition, manuscript and publication dates separate, as the schema requires.",
      "The same find also contains Sun Bin's Art of War, a work previously known only by its title."
    ],
    sources: [
      "Shandong Yinqueshan Han Tombs Bamboo Slips Museum, via China Daily (shandong.chinadaily.com.cn). Used for the tomb date and the slip count.",
      "Lead only: Wikipedia, 'Yinqueshan Han Slips'. Used to find the excavation and dating details. Replace with the excavation report or a scholarly edition.",
      "Pending: a primary edition or scholarly study of the slips, with page or slip numbers."
    ],
    related: ["AST-ORI"]
  },
  {
    id: "AST-SIR",
    house: "astronomy",
    other_houses: ["myth", "history"],
    kind: "Star (binary system)",
    title: "Sirius",
    aliases: ["sirius", "dog star", "alpha canis majoris", "α canis majoris"],
    status: "partly verified",
    evidence: "well-supported finding for structure and distance; cultural claims need primary sources",
    summary: "The brightest star in the night sky, a close binary of a main-sequence star and a white dwarf.",
    body: [
      "Structure: Sirius is a binary. Sirius A is a main-sequence star of spectral type A1 V. Sirius B is a faint white dwarf of type DA2. To the naked eye it looks like one star.",
      "Orbit: the two stars orbit each other about every 50 years. Their separation varies between about 8 and 31 astronomical units.",
      "Distance: about 8.6 light-years, making it one of the nearest star systems to the Sun.",
      "Mass of the companion: NASA's Hubble measurements of the white dwarf's gravitational redshift give a mass for Sirius B of about 98 per cent of the Sun's.",
      "Cultural association, not physical: the name 'Dog Star' comes from its place in Canis Major. Some accounts link its heliacal rising to the Nile flood in ancient Egypt. That link is recorded as a claim to be checked against primary sources, not as fact."
    ],
    sources: [
      "NASA, 'The Dog Star, Sirius, and its Tiny Companion' (science.nasa.gov). Used for the 8.6 light-year distance and the Sirius A and B description.",
      "NASA, 'Astronomers Use Hubble to Weigh Dog Star's Companion' (science.nasa.gov). Used for the mass of Sirius B.",
      "arXiv:1703.10625, 'The Sirius Binary System' (astrometry paper). Used for the orbit and binary parameters. Check the authors and year before citing.",
      "Lead only: Wikipedia, 'Sirius'. Used for the orbital separation range and the Nile connection. Replace with primary sources."
    ],
    related: ["AST-ORI"]
  },
  {
    id: "AST-VEG",
    house: "astronomy",
    other_houses: ["myth"],
    kind: "Star (rapid rotator)",
    title: "Vega",
    aliases: ["vega", "alpha lyrae", "α lyrae", "alpha lyr"],
    status: "partly verified",
    evidence: "well-supported finding for distance and rotation; the pole-on model is a proposal supported by interferometry",
    summary: "The brightest star in Lyra. It rotates rapidly, and interferometry shows its equator is much cooler than its poles.",
    body: [
      "Distance: about 25 light-years, one of the more luminous stars near the Sun.",
      "Rotation: Vega rotates in roughly 16 hours, which is very fast for a star of its kind. The rapid spin makes the star oblate.",
      "Temperature: interferometry with the CHARA Array found that the equator is much cooler than the poles, by about 2,300 kelvin from pole to equator. This supports a model proposed by Richard Gray in which Vega's rotational pole points towards Earth. The model is an interpretation of the measurements, not a direct observation of the pole.",
      "Dust: Vega has a dusty debris disk. The interferometry result suggests the disk is much less lit by the star than would otherwise be expected.",
      "Cultural association: Vega has been a pole star in the past. It was the northern pole star around 12,000 BC and will be again around the year 13,727. Other traditions that name it are recorded separately."
    ],
    sources: [
      "NOIRLab, science release noao0603 on Vega and the CHARA Array (noirlab.edu). Used for the temperature difference and the pole-on model.",
      "Lead only: Wikipedia, 'Vega'. Used for the distance, rotation period and pole-star dates. Replace with a catalogue such as SIMBAD for the parallax and rotation values.",
      "Pending: the primary paper behind the pole-on model (Richard O. Gray), with its citation."
    ],
    related: ["AST-ORI"]
  },
  {
    id: "AST-FOM",
    house: "astronomy",
    other_houses: [],
    kind: "Star (debris disk)",
    title: "Fomalhaut",
    aliases: ["fomalhaut", "alpha piscis austrini", "α piscis austrini"],
    status: "partly verified",
    evidence: "well-supported finding for distance and the debris ring; the planet is a suspected, unconfirmed hypothesis",
    summary: "The brightest star in Piscis Austrinus, surrounded by a large debris ring that may be shaped by an unseen planet.",
    body: [
      "Designation: Alpha Piscis Austrini, the brightest star in the southern constellation Piscis Austrinus.",
      "Distance: about 25 light-years, or 7.7 parsecs.",
      "Debris ring: Hubble imaged a dust ring about 280 astronomical units across, with its centre about 15 AU from the star. Infrared observations from Spitzer and ALMA show the dust is made from comets that graze past and collide.",
      "Suspected planet: astronomers believe an unseen planet on an elliptical orbit may be reshaping the ring. It is suspected to lie between about 50 and 70 AU from the star. This is a hypothesis, not a confirmed planet, and is recorded as such.",
      "Classification: Fomalhaut is a Vega-like star, one that emits excess infrared radiation because of a circumstellar disk."
    ],
    sources: [
      "NASA Hubble, 'Debris Ring Around Star Fomalhaut (HD 216956)' (science.nasa.gov). Used for the distance and designation.",
      "NASA, 'Elusive Planet Reshapes a Ring Around Neighboring Star' (science.nasa.gov). Used for the ring size, its distance from the star and the suspected planet.",
      "ESO, 'ALMA Explores Fomalhaut's Debris Disc' (eso.org). Used for the comet origin of the dust.",
      "NASA Spitzer, 'Fomalhaut' (spitzer.caltech.edu). Used for the first infrared images of the dust disc.",
      "Lead only: Wikipedia, 'Fomalhaut'. Used for the Bayer designation and the Vega-like classification."
    ],
    related: ["AST-ORI"]
  }
];
