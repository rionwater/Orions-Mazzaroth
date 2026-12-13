// Orion update: revised constellation record, plus Betelgeuse and Rigel.
// Replaces AST-ORI from astronomy.js. Star distances are ranges from the sources listed in each record.
var ORION_RECORDS = [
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
  }
];
window.LIBRARY_DATA.records = window.LIBRARY_DATA.records
  .filter(function (r) { return r.id !== "AST-ORI"; })
  .concat(ORION_RECORDS);
