// Sample content only. Entries are marked "sample" and are not verified.
window.LIBRARY_DATA = {
  houses: [
    { id: "astronomy", name: "Celestial mechanics and astronomy", aliases: ["astronomy", "celestial", "sky", "stars"], summary: "Stars, planets, galaxies, space, time and the observable universe." },
    { id: "psyche", name: "The human psyche", aliases: ["psyche", "jung", "psychology"], summary: "Jung, psychology, dreams, archetypes, consciousness and memory." },
    { id: "myth", name: "Myth and symbolism", aliases: ["myth", "mythology", "symbols"], summary: "Creation stories, gods, heroes, symbols and recurring motifs." },
    { id: "religion", name: "Religion and scripture", aliases: ["religion", "scripture"], summary: "Sacred texts, theology, ritual, spiritual traditions and religious history." },
    { id: "language", name: "Language and writing", aliases: ["language", "writing", "scripts"], summary: "Etymology, language families, scripts, translation and transmission." },
    { id: "people", name: "People and migration", aliases: ["people", "migration"], summary: "Human origins, population movement, ancestry, contact and exchange." },
    { id: "history", name: "Civilisations and history", aliases: ["history", "civilisations", "civilizations"], summary: "Chronology, kingdoms, empires, societies, events and biographies." },
    { id: "places", name: "Sacred places and architecture", aliases: ["places", "sacred places", "architecture", "monuments"], summary: "Temples, monuments, archaeological sites, alignments and sacred geography." },
    { id: "earth", name: "Earth and catastrophe", aliases: ["earth", "catastrophe"], summary: "Geology, climate, floods, eruptions, impacts and natural hazards." },
    { id: "philosophy", name: "Philosophy and knowledge", aliases: ["philosophy", "knowledge"], summary: "Ethics, metaphysics, logic, mathematics, epistemology and systems of thought." },
    { id: "science", name: "Science and cosmological models", aliases: ["science", "cosmology", "models"], summary: "Physics, chemistry, biology, plasma physics and competing hypotheses." },
    { id: "transmission", name: "Transmission and interpretation", aliases: ["transmission", "interpretation", "manuscripts"], summary: "Manuscripts, oral history, translation, lost texts, scholarship and reception." }
  ],
  records: [
    {
      id: "orion", house: "astronomy", kind: "Constellation", title: "Orion", aliases: ["orion"],
      status: "sample, not yet verified",
      summary: "One of the 88 IAU constellations, used here as an index region of the sky.",
      body: [
        "Sky-region membership: Orion is an official constellation, a defined area of the sky as seen from Earth.",
        "Physical association: its bright stars, including Betelgeuse and Rigel, lie at very different distances and are not necessarily one physical group.",
        "Cultural association: Orion appears in many traditions. Each account should be recorded separately, not merged into one story."
      ],
      sources: ["Placeholder: IAU constellation list. Record the exact page and access date when verified."],
      related: ["pleiades", "regulus"]
    },
    {
      id: "pleiades", house: "astronomy", kind: "Open star cluster", title: "Pleiades (M45)", aliases: ["pleiades", "m45", "seven sisters"],
      status: "sample, not yet verified",
      summary: "A star cluster, not a constellation. Cross-indexed under Taurus.",
      body: [
        "The Pleiades are a cluster of stars. They are cross-indexed under Taurus as a deep-sky object.",
        "Named members in the starter catalogue include Alcyone, Atlas, Electra, Maia, Merope, Taygeta and Pleione.",
        "Cultural accounts of the cluster are recorded individually and kept apart from its physical description."
      ],
      sources: ["Placeholder: catalogue entry for M45. Record the catalogue, epoch and version when verified."],
      related: ["orion"]
    },
    {
      id: "regulus", house: "astronomy", kind: "Star", title: "Regulus", aliases: ["regulus", "alpha leonis"],
      status: "sample, not yet verified",
      summary: "The principal star of the constellation Leo in the starter catalogue.",
      body: [
        "Regulus is listed in the starter catalogue as the principal star of Leo.",
        "Distance, luminosity and multiplicity should come from a catalogue such as SIMBAD, recorded with its epoch and version."
      ],
      sources: ["Placeholder: SIMBAD entry. Record the identifier and access date when verified."],
      related: ["orion"]
    },
    {
      id: "art-of-war", house: "transmission", kind: "Text (traditionally attributed)", title: "The Art of War", aliases: ["art of war", "sun tzu", "sunzi"],
      status: "sample, not yet verified",
      summary: "A military treatise traditionally attributed to Sun Tzu.",
      body: [
        "The date and authorship are debated. The traditional attribution is recorded as a claim, not as established fact.",
        "Earliest surviving manuscript evidence, manuscript history and translation variants are still to be added from verified sources."
      ],
      sources: ["Placeholder: earliest manuscript evidence, to be added with an exact citation."],
      related: []
    }
  ]
};
