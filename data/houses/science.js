// Draft records for the "science" house, from the Stage 4 house build.
// Every record is a draft with sources. Records whose ids Copilot already supplies were left out here.
window.LIBRARY_DATA.records = window.LIBRARY_DATA.records.concat([
  {
    "id": "SCI-PARALLAX",
    "house": "science",
    "other_houses": [
      "astronomy",
      "history"
    ],
    "kind": "Method",
    "title": "Stellar parallax: the first measured star distance",
    "aliases": [
      "parallax",
      "stellar parallax",
      "61 cygni",
      "bessel 1838",
      "trigonometric parallax",
      "how far is a star"
    ],
    "status": "draft",
    "evidence": "One source read (MPIfR press release, 2020). Second source listed but not read. Gaia precision figures pending.",
    "summary": "Stellar parallax is the apparent shift of a nearby star against distant background stars as Earth orbits the Sun, and it gave the first reliable distance to a star in 1838.",
    "body": [
      "Parallax is the apparent shift in a star's position when it is viewed from two points on Earth's orbit, about six months apart.",
      "Friedrich Wilhelm Bessel announced in 1838 the first trigonometric parallax of a star other than the Sun, for 61 Cygni.",
      "Bessel put 61 Cygni at about 10.4 light years, far beyond the distances of the planets.",
      "Thomas Henderson measured Alpha Centauri shortly after Bessel's announcement.",
      "Friedrich Georg Wilhelm von Struve tentatively measured Vega a year before Bessel's result, then revised its distance to about double.",
      "Gaia is measuring distances for hundreds of millions of stars, but interstellar dust limits useful parallax to stars within about 10,000 light years in the Galactic plane.",
      "Pending: Gaia's measurement precision (milliarcseconds, by magnitude) was not read from a checked source."
    ],
    "sources": [
      "Max Planck Institute for Radio Astronomy, press release 'The Distances of the Stars', 19 November 2020 (https://www.mpifr-bonn.mpg.de/pressreleases/2020/11): read; used for the 1838 Bessel date, 61 Cygni distance, Henderson, Struve and the Gaia coverage statement. Summarizes Reid and Menten, Astronomische Nachrichten, 2020.",
      "ESA Gaia, 'Seeing and measuring farther' (https://sci.esa.int/web/gaia/53197-seeing-and-measuring-farther): listed in search results, page not read; intended for Gaia parallax method and precision, not yet checked."
    ],
    "related": []
  },
  {
    "id": "SCI-PLANCK-HUBBLE-CONSTANT",
    "house": "science",
    "other_houses": [
      "astronomy"
    ],
    "kind": "Measurement",
    "title": "Hubble constant from the Planck 2018 cosmic microwave background",
    "aliases": [
      "planck 2018",
      "planck hubble constant",
      "h0 planck",
      "hubble constant planck",
      "age of the universe planck"
    ],
    "status": "partly verified",
    "evidence": "Primary paper read (Planck 2018 results VI, arXiv:1807.06209). Year taken from the ADS bibcode 2020A&A...641A...6P in a search result, not from the read text.",
    "summary": "The Planck 2018 analysis of the cosmic microwave background gives a Hubble constant of about 67.4 km/s/Mpc with an uncertainty of about 0.5.",
    "body": [
      "Planck 2018 (TT, TE, EE + lowE + lensing likelihood combination) gives H0 = 67.36 ± 0.54 km/s/Mpc.",
      "The same combination gives an age of the universe of 13.797 ± 0.023 billion years.",
      "Pending: the Planck value for other likelihood combinations, and any Planck revision after 2018, were not checked."
    ],
    "sources": [
      "Planck Collaboration, 'Planck 2018 results. VI. Cosmological parameters' (arXiv:1807.06209): read; used for H0 = 67.36 ± 0.54 and the age 13.797 ± 0.023 Gyr (Eq. 14 and Table 2). The read copy is dated 2021 (A&A manuscript).",
      "Planck 2018 VI on ADS (https://ui.adsabs.harvard.edu/abs/2020A%26A...641A...6P/abstract): listed in search results, page not read; used only to confirm the journal (Astronomy & Astrophysics) and the 2020 bibcode."
    ],
    "related": [
      "SCI-HUBBLE-TENSION"
    ]
  },
  {
    "id": "SCI-HUBBLE-TENSION",
    "house": "science",
    "other_houses": [
      "astronomy",
      "philosophy"
    ],
    "kind": "Concept",
    "title": "The Hubble tension: local and early-universe values of the expansion rate disagree",
    "aliases": [
      "hubble tension",
      "hubble constant tension",
      "expansion rate puzzle",
      "sh0es",
      "cchp",
      "hubble constant disagreement"
    ],
    "status": "draft",
    "evidence": "One source read (NASA Webb/Hubble article, March 2024), which gives no numbers. Measured local values and uncertainties are pending.",
    "summary": "Measurements of the present expansion rate made from nearby stars and galaxies keep giving values that do not match the value predicted from the early universe, and this mismatch is called the Hubble tension.",
    "body": [
      "NASA reported in March 2024 that Hubble and Webb measurements of nearby galaxies keep giving an expansion rate that does not match predictions based on Planck's cosmic microwave background data.",
      "The findings in that report appeared in The Astrophysical Journal Letters, February 2024.",
      "Planck's early-universe value is near 67.4 km/s/Mpc (see SCI-PLANCK-HUBBLE-CONSTANT).",
      "Pending: the SH0ES local value and its uncertainty (Hubble Space Telescope team).",
      "Pending: the Chicago-Carnegie Hubble Program (CCHP) value and uncertainty, and how it compares with SH0ES.",
      "Pending: whether the tension is now at the 5-sigma level in the published analyses."
    ],
    "sources": [
      "NASA Science, 'NASA's Webb, Hubble Telescopes Affirm Universe's Expansion Rate Puzzle Persists' (https://science.nasa.gov/missions/webb/nasas-webb-hubble-telescopes-affirm-universes-expansion-rate-puzzle-persists/): read; used for the March 2024 date, the ApJL February 2024 reference and the statement of the mismatch with Planck. No numerical values on the page.",
      "Chicago-Carnegie Hubble Program status report, arXiv:2408.06153 (https://arxiv.org/html/2408.06153v2): listed in search results, not read; intended as the source for the CCHP and SH0ES numbers, still pending."
    ],
    "related": [
      "SCI-PLANCK-HUBBLE-CONSTANT"
    ]
  },
  {
    "id": "SCI-GW150914",
    "house": "science",
    "other_houses": [
      "astronomy",
      "earth"
    ],
    "kind": "Discovery",
    "title": "GW150914: the first direct detection of gravitational waves",
    "aliases": [
      "gw150914",
      "gravitational waves",
      "ligo 2015",
      "first gravitational wave",
      "binary black hole merger",
      "ligo detection"
    ],
    "status": "partly verified",
    "evidence": "Official LIGO science summary read (collaboration source). Journal reference DOI is on the page; the publication year is not stated there and is pending.",
    "summary": "On 14 September 2015 the two LIGO detectors recorded gravitational waves from the merger of two black holes more than a billion light years from Earth.",
    "body": [
      "The signal was detected on 14 September 2015 at 09:50:45 Greenwich Mean Time.",
      "The two black holes had about 36 and 29 times the mass of the Sun before merging, and the final black hole had about 62 solar masses.",
      "About three times the mass of the Sun was converted into gravitational-wave energy during the merger.",
      "The signal was more than 5 sigma significant, with a false alarm rate of about once in 200,000 years of data.",
      "The source was more than one billion light years from Earth.",
      "Pending: the publication year of the Physical Review Letters paper (DOI 10.1103/PhysRevLett.116.061102); the LIGO page does not state it.",
      "Pending: the independent cross-check of the Physical Review Letters text was not read."
    ],
    "sources": [
      "LIGO Scientific Collaboration, science summary 'GW150914' (https://ligo.org/science-summaries/gw150914/): read; used for the detection date and time, black hole masses, radiated energy, significance, false alarm rate, distance and the PRL DOI.",
      "Abbott et al., 'Observation of Gravitational Waves from a Binary Black Hole Merger', Physical Review Letters (Caltech authors library, https://authors.library.caltech.edu/64405): listed in search results, not read; intended to confirm the journal year, still pending."
    ],
    "related": []
  },
  {
    "id": "SCI-B2FH-STELLAR-NUCLEOSYNTHESIS",
    "house": "science",
    "other_houses": [
      "astronomy",
      "history",
      "people"
    ],
    "kind": "Discovery",
    "title": "Stellar nucleosynthesis: most elements heavier than helium are made in stars (B2FH, 1957)",
    "aliases": [
      "stellar nucleosynthesis",
      "b2fh",
      "origin of the elements",
      "burbidge fowler hoyle",
      "where do elements come from",
      "s-process",
      "r-process"
    ],
    "status": "draft",
    "evidence": "One secondary source read (Physics Today feature), which cites the 1957 paper. The 1957 paper itself and a second review were not read.",
    "summary": "The 1957 B2FH paper by Burbidge, Burbidge, Fowler and Hoyle argued that stars build most heavy elements from lighter ones, and that winds and explosions return them to space.",
    "body": [
      "The 1957 paper was written by Margaret Burbidge, Geoffrey Burbidge, William Fowler and Fred Hoyle, and published in Reviews of Modern Physics, volume 29, page 547.",
      "The authors argued that stars build heavier elements from lighter ones and gain energy by doing so.",
      "Winds and stellar explosions return the new elements to interstellar gas, from which later stars form.",
      "The paper divided element production, apart from hydrogen, into eight processes tied to astrophysical settings, including the s-process and r-process.",
      "The r-process was linked to unspecified explosive events, and the paper misidentified the isotope behind Type I supernova light curves.",
      "Pending: the review by Wallerstein and others (Reviews of Modern Physics, 1997) was not read."
    ],
    "sources": [
      "Physics Today, 'The Origin of the Elements' (https://physicstoday.aip.org/features/the-origin-of-the-elements): read; used for the authors, journal citation, the stellar-origin argument and the list of processes.",
      "Wallerstein et al., Reviews of Modern Physics 69, 995 (1997), DOI 10.1103/REVMODPHYS.69.995 (https://www.doi.org/10.1103/REVMODPHYS.69.995): listed in search results, not read; intended as the second source, still pending."
    ],
    "related": []
  }
]);
