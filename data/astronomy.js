// Stage 2: Astronomy and text records. Replaces the sample records in sample.js.
// Fields follow SCHEMA.md. "status" marks how far each record is verified.
window.LIBRARY_DATA.records = [
  {
    id: "AST-ORI",
    house: "astronomy",
    other_houses: ["myth"],
    kind: "Constellation",
    title: "Orion",
    aliases: ["orion"],
    status: "draft, sources pending",
    evidence: "well-supported finding for sky-region membership only",
    summary: "One of the 88 IAU constellations, used here as an index region of the sky.",
    body: [
      "Sky region: Orion is one of the 88 constellations recognised by the IAU. Its boundary defines an area of sky as seen from Earth. It is not a physical group.",
      "Physical association: the bright stars that form the figure, such as Betelgeuse and Rigel, lie at very different distances from Earth. Their place in the figure is a view from here. Each star will get its own record with verified distance and catalogue data.",
      "Cultural association: Orion appears in many traditions. Each account is recorded separately, with its own source, and is not merged into one story.",
      "Open question: the starter list of named stars (Betelgeuse, Rigel, Bellatrix, Saiph, Alnitak, Alnilam, Mintaka) comes from the brief and has not yet been checked against a catalogue."
    ],
    sources: [
      "Pending: IAU list of constellations (iau.org). Record the page and access date when checked.",
      "Pending: SIMBAD entries for each named star. Record the identifier, epoch and catalogue version."
    ],
    related: ["AST-PLE", "AST-REG"]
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
  }
];
