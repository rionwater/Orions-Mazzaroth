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
  },
  {
    id: "AST-ANT",
    house: "astronomy",
    other_houses: ["myth"],
    kind: "Star (red supergiant, binary)",
    title: "Antares",
    aliases: ["antares", "alpha scorpii", "α scorpii", "heart of the scorpion", "rival of mars"],
    status: "partly verified",
    evidence: "classification and companion agree across sources; distance range is wide (about 500 to 604 light-years); primary catalogue check pending",
    summary: "A red supergiant in Scorpius, marking the heart of the Scorpion, with a hot companion star.",
    body: [
      "Classification: Antares A is a red supergiant of spectral type M1.5 Iab-Ib. It is one of the largest stars visible to the naked eye.",
      "Companion: Antares B is a smaller, hotter main-sequence star of about magnitude 5.5. Its glow was hidden by the brilliance of Antares A until telescopes were good enough to separate them.",
      "Size and output: estimates put its radius at roughly 600 to 800 times the Sun's. Its visible light is about 10,000 times the Sun's.",
      "Distance: about 550 light-years is the common figure. Other sources give about 500 and about 604. Parallax errors are large for a star this size, so the range is recorded rather than one number.",
      "Name: the traditional name is usually read as 'rival to Ares', from its reddish colour, which resembles Mars. This is an etymological claim and needs a check against a primary Greek source.",
      "Future: the star is near the end of its life and is expected to end as a supernova, within about a million years. This is a projection, not an event."
    ],
    sources: [
      "Lead only: Wikipedia, 'Antares'. Used for the classification, companion star and designations.",
      "Sky & Telescope, 'Meet Antares, the star that is not Mars' (skyandtelescope.org). Used for the radius and luminosity.",
      "NASA, Hubble and AAO image caption of Antares (science.nasa.gov). Used for the approximate 500 light-year distance and size comparison.",
      "Space.com, 'Antares: Red Star at the End of Its Life' (space.com). Used for the 604 light-year figure, recorded as a conflict.",
      "To add: a primary distance from the Gaia or Hipparcos entry in SIMBAD."
    ],
    related: ["AST-BET", "AST-REG"]
  },
  {
    id: "AST-ALD",
    house: "astronomy",
    other_houses: ["myth", "history"],
    kind: "Star (red giant)",
    title: "Aldebaran",
    aliases: ["aldebaran", "alpha tauri", "α tauri", "the follower", "eye of taurus"],
    status: "partly verified",
    evidence: "physical values agree across sources; distance between 65 and 69 light-years; the Hyades is a separate, more distant cluster; the planet and new-year claims are leads only",
    summary: "The orange red giant at the eye of Taurus. It lies in the line of sight of the Hyades but is much closer and is not part of that cluster.",
    body: [
      "Name: the name is Arabic and is usually read as 'the follower', because it trails the Pleiades across the sky.",
      "Classification: a red giant of spectral type K5 III, with a surface temperature of about 3,900 K.",
      "Size and output: about 44 times the Sun's radius, and several hundred times as luminous.",
      "Position: it sits along the same line of sight as the Hyades cluster. Sources put Aldebaran at about 65 light-years and the Hyades at about 150 light-years.",
      "Distance conflict: one Wikipedia parallax value gives about 69 light-years. The range of 65 to 69 is recorded here, not a single figure.",
      "Companions: the faint stars named Alpha Tauri B to F are line-of-sight companions. Alpha Tauri C and D are a separate physical pair. Recorded as a lead, pending a catalogue check.",
      "Claimed planet: a giant planet, Aldebaran b, was reported in 2015. Recorded as a report only; it has not been checked here.",
      "Calendar claim: one source says its rising marked the start of the Babylonian new year. Lead only; needs a primary history source."
    ],
    sources: [
      "Lead only: Wikipedia, 'Aldebaran'. Used for the spectral type, radius and parallax distance.",
      "Star Walk, 'Red Giant Star Aldebaran: The Follower of the Pleiades in Taurus' (starwalk.space). Used for the Pleiades naming and the position in front of the Hyades.",
      "NinePlanets, 'Aldebaran (α Tauri)' (nineplanets.org). Used for the Hyades distance. The new-year claim is lead only.",
      "Constellation Guide, 'Aldebaran' (constellation-guide.com). Used for the Alpha Tauri C and D pair.",
      "Star Facts, 'Aldebaran' (star-facts.com). Used for the 2015 planet report. Lead only."
    ],
    related: ["AST-ARC", "AST-PLE"]
  },
  {
    id: "AST-ARC",
    house: "astronomy",
    other_houses: ["myth"],
    kind: "Star (red giant)",
    title: "Arcturus",
    aliases: ["arcturus", "alpha bootis", "alpha boötis", "α boötis", "alpha boo", "guardian of the bear"],
    status: "partly verified",
    evidence: "distance is well measured (about 36.7 light-years); age is a range; name meanings are leads only",
    summary: "The brightest star in Boötes and a nearby red giant, about 37 light-years away.",
    body: [
      "Distance: about 36.7 light-years. The parallax gives a margin of roughly 0.2 light-years.",
      "Classification: a red giant of spectral type K1.5 III. It has used up the hydrogen in its core and has left the main sequence.",
      "Motion: at about 2 arcseconds a year, it has one of the largest proper motions of any bright star. Only Alpha Centauri is faster among first-magnitude stars.",
      "Neighbour: Muphrid (Eta Boötis) lies about 3.3 light-years away.",
      "Age: estimates run from about 6 to 8.5 billion years. The figure most often quoted is about 7.1 billion.",
      "Naming: Johann Bayer assigned the alpha designation in 1603. The Greek name is older. Meanings such as 'guardian of the north' appear in some sources and need a primary check.",
      "Sky position: Arcturus forms one corner of the Spring Triangle asterism."
    ],
    sources: [
      "Lead only: Wikipedia, 'Arcturus'. Used for the classification, age and naming history.",
      "Star Facts, 'Arcturus, Alpha Boötis' (star-facts.com). Used for the parallax, its margin of error and the proper motion comparison.",
      "Chabot Space and Science Center / NOVA, 'Arcturus' (chview.nova.org). Used for the 36.7 light-year distance and Muphrid as the neighbour.",
      "Handwiki, 'Astronomy: Arcturus'. Used for the Bayer year. Lead only for the name meaning.",
      "EarthSky, 'Bright orange Arcturus' (earthsky.org). Used for the distance check against an earlier World's Fair estimate."
    ],
    related: ["AST-ALD", "AST-VEG"]
  },
  {
    id: "AST-CAN",
    house: "astronomy",
    other_houses: ["history"],
    kind: "Star (bright giant)",
    title: "Canopus",
    aliases: ["canopus", "alpha carinae", "α carinae", "alpha car", "hr 2326"],
    status: "partly verified",
    evidence: "the Hipparcos distance is the main value; older estimates ranged very widely; luminosity depends on the distance used; classification is disputed",
    summary: "The second-brightest star in the night sky, a bright giant in Carina whose distance was uncertain until the Hipparcos mission.",
    body: [
      "Brightness: an apparent magnitude of about -0.7. Only Sirius appears brighter from Earth.",
      "Distance: about 310 light-years, from the Hipparcos parallax reduced in 2007 (about 10.4 milliarcseconds).",
      "Why the distance was uncertain: before Hipparcos, estimates ranged from about 96 light-years to about 1,200 light-years. Its high luminosity for its type made the distance hard to fix.",
      "Classification: a bright giant of spectral type F0 II or F0 Ib. Older sources call it a supergiant; recent sources prefer bright giant. Recorded as a dispute, not a settled label.",
      "Output: about 13,600 to 15,100 times the Sun's luminosity, depending on the source. It is the most intrinsically bright star within roughly 700 light-years.",
      "Close pass: a model projects that it came within about 172 light-years of the Sun about 3.1 million years ago.",
      "Navigation: one source says it is among the principal stars used for spacecraft navigation. Recorded as a lead; the mission documents should be checked."
    ],
    sources: [
      "Lead only: Wikipedia, 'Canopus' and its talk page. Used for the designation and classification.",
      "Star Facts, 'Canopus, Alpha Carinae' (star-facts.com). Used for the 2007 Hipparcos reduction and the pre-Hipparcos range.",
      "Go-Astronomy, 'Canopus' (go-astronomy.com). Used for the HR 2326 and HD 45348 designations and the distance source.",
      "The Planets, 'Canopus Star' (theplanets.org). Used for the luminosity figure and the close approach.",
      "David Darling Encyclopedia, 'Canopus (Alpha Carinae)' (daviddarling.info). Used for the F0 Ib type and the navigation note."
    ],
    related: ["AST-SIR", "AST-ARC"]
  },
  {
    id: "AST-BLX",
    house: "astronomy",
    other_houses: ["myth"],
    kind: "Star (blue giant)",
    title: "Bellatrix",
    aliases: ["bellatrix", "gamma orionis", "γ orionis", "gamma ori", "female warrior"],
    status: "partly verified",
    evidence: "distance agrees across sources to within about 5 light-years; classification is disputed; left and right placement in Orion differs between sources",
    summary: "One of Orion's two shoulder stars: a hot blue giant about 250 light-years away.",
    body: [
      "Name: the traditional name is Latin, meaning 'female warrior'. In medieval times the name was carried by the golden star Capella, according to one account.",
      "Brightness: about magnitude 1.6, the third-brightest star in Orion after Rigel and Betelgeuse.",
      "Distance: about 250 light-years, with an uncertainty of about 10 light-years from the Hipparcos parallax.",
      "Type: a blue giant of about 7.7 solar masses. Analysis of its spectrum suggests it may really be a main-sequence B2 star, not the giant its type implies. Recorded as a dispute.",
      "Position: it lies about 5 degrees west of Betelgeuse. Sources disagree on whether it is Orion's left or right shoulder, so no side is fixed here."
    ],
    sources: [
      "Lead only: Wikipedia, 'Bellatrix'. Used for the 250 light-year distance, mass, name meaning and the B2 note.",
      "EarthSky, 'Bellatrix is Orion's 3rd-brightest star' (earthsky.org). Used for the magnitude and the Capella naming account, which cites Jim Kaler.",
      "EarthSky, 'Brightest stars in Orion' (earthsky.org). Used for the 245 light-year distance check.",
      "NOIRLab, 'Orion' (noirlab.edu). Used for the Gamma Orionis designation and the brightness ranking."
    ],
    related: ["AST-BET", "AST-RIG"]
  },
  {
    id: "AST-SAI",
    house: "astronomy",
    other_houses: ["myth"],
    kind: "Star (blue supergiant)",
    title: "Saiph",
    aliases: ["saiph", "kappa orionis", "κ orionis", "kappa ori", "sword of the giant"],
    status: "draft",
    evidence: "two sources agree on about 720 light-years; the Wikipedia table value could not be read in the search result; which foot it marks differs by source",
    summary: "A blue supergiant that marks one of Orion's feet, about 720 light-years away and fainter than its near twin Rigel.",
    body: [
      "Designation: Kappa Orionis under Bayer's system. The name is commonly translated as 'the sword of the giant'; the translation needs a primary check.",
      "Type: a blue supergiant of about magnitude 2.1.",
      "Distance: about 720 light-years, from the two sources checked. Wikipedia says it is at a similar distance and size to Rigel.",
      "Appearance: it looks much fainter than Rigel, despite the similar distance and size.",
      "Position: one of the stars marking Orion's feet. Sources disagree on whether it is the right or the left foot, so the side is not fixed here."
    ],
    sources: [
      "NOIRLab, 'Orion' (noirlab.edu). Used for the Kappa Orionis designation and the name meaning.",
      "EarthSky, 'Orion the Hunter most recognizable' (earthsky.org). Used for the magnitude and the 720 light-year distance.",
      "SDSS Voyages, distance table for the seven Orion stars (voyages.sdss.org). Used for the 720 light-year distance.",
      "Lead only: Wikipedia, 'Orion (constellation)'. Used for the comparison with Rigel and the foot position."
    ],
    related: ["AST-RIG", "AST-BET"]
  },
  {
    id: "AST-MIN",
    house: "astronomy",
    other_houses: ["myth"],
    kind: "Star (multiple system, eclipsing binary)",
    title: "Mintaka",
    aliases: ["mintaka", "delta orionis", "δ orionis", "delta ori", "the belt"],
    status: "draft",
    evidence: "magnitude and distance vary by source; the eclipsing binary and mass claims need a primary check",
    summary: "The westernmost star of Orion's Belt, a multiple system that includes an eclipsing pair.",
    body: [
      "Name: the name is Arabic and means 'the belt'. Older cultures sometimes treated the three belt stars as a small constellation of their own.",
      "Position: the westernmost and northernmost of the three belt stars, though it is the faintest of the three.",
      "Brightness: about magnitude 2.2 to 2.4, depending on the source.",
      "Distance: sources range from about 900 to about 1,200 light-years. One Wikipedia figure is higher. The range is recorded rather than a single value.",
      "Structure: Wikipedia describes it as an eclipsing binary, in which one star passes in front of the other and dims the light. Star Walk describes it as a multiple system with a total mass of about 24 Suns. Both claims need a primary check.",
      "Belt context: a source estimates the combined output of the belt stars at more than 200,000 Suns. That figure is for the group, not for Mintaka alone."
    ],
    sources: [
      "Lead only: Wikipedia, 'Orion (constellation)' and 'Mintaka'. Used for the name, position and eclipsing binary claim.",
      "Star Walk, 'Guide to Orion the Hunter' (starwalk.space). Used for the 1,200 light-year figure, the magnitude and the multiple-system note.",
      "SDSS Voyages, distance table for the seven Orion stars (voyages.sdss.org). Used for the 916 light-year figure.",
      "NOIRLab, 'Orion' (noirlab.edu). Used for the Delta Orionis designation and the name meaning.",
      "Yahoo News, 'The stars of Orion's belt are 200,000 times brighter than our sun' (yahoo.com). Used for the belt distance range and the luminosity estimate. Lead only."
    ],
    related: ["AST-ORI", "AST-BET"]
  }
];
