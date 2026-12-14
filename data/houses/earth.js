// Draft records for the "earth" house, from the Stage 4 house build.
// Every record is a draft with sources. Records whose ids Copilot already supplies were left out here.
window.LIBRARY_DATA.records = window.LIBRARY_DATA.records.concat([
  {
    "id": "EAR-AXIAL-TILT-SEASONS",
    "house": "earth",
    "other_houses": [
      "astronomy",
      "science"
    ],
    "kind": "Phenomenon",
    "title": "Axial tilt and the seasons",
    "aliases": [
      "axial tilt",
      "earth tilt",
      "obliquity",
      "seasons",
      "why we have seasons",
      "solstice tilt",
      "earth axis tilt"
    ],
    "status": "partly verified",
    "evidence": "Read the NASA GSFC seasons page and the USNO seasons FAQ (fetched summaries): they give 23.5 and 23.4 degrees and both attribute the seasons to tilt, not distance.",
    "summary": "Earth's seasons come mainly from its axis being tilted about 23.4 to 23.5 degrees away from the perpendicular to the orbit, not from its distance from the Sun.",
    "body": [
      "The rotation axis is tilted relative to the perpendicular to the plane of Earth's orbit; this angle is called the obliquity.",
      "The tilt is about 23.4 to 23.5 degrees; the spread reflects rounding and the date of measurement.",
      "Because of the tilt, each hemisphere gets more direct sunlight in its summer and less in its winter.",
      "Earth is nearest the Sun in early January, in the northern winter, which shows that distance is not the main cause.",
      "The orbit's shape is too weak to cause the seasons, though it may change how strong they are.",
      "The tilt itself varies slowly, with a cycle of about 41,000 years, between about 22.1 and 24.5 degrees over the last million years."
    ],
    "sources": [
      "NASA GSFC, Seasons page (pwg.gsfc.nasa.gov/stargaze/Sseason.htm): tilt of about 23.5 degrees at the solstices; seasons attributed to tilt, not distance; closest approach in early January",
      "USNO, Seasons and orbit FAQ (aa.usno.navy.mil/faq/seasons_orbit): obliquity given as 23.4 degrees; orbit shape judged too weak to cause the seasons",
      "NASA, Milankovitch orbital cycles article (science.nasa.gov/earth/milankovitch-orbital-cycles-and-their-role-in-earths-climate/): obliquity cycle of about 41,000 years and the 22.1 to 24.5 degree range"
    ],
    "related": [
      "EAR-ECLIPTIC-ZODIAC",
      "EAR-PRECESSION-EQUINOXES",
      "EAR-EQUATION-OF-TIME",
      "EAR-ORBITAL-ECCENTRICITY",
      "EAR-MILANKOVITCH-CYCLES"
    ]
  },
  {
    "id": "EAR-PRECESSION-EQUINOXES",
    "house": "earth",
    "other_houses": [
      "astronomy",
      "history"
    ],
    "kind": "Phenomenon",
    "title": "Precession of the equinoxes",
    "aliases": [
      "precession",
      "precession of the equinoxes",
      "axial precession",
      "great year",
      "equinox drift",
      "platonic year"
    ],
    "status": "partly verified",
    "evidence": "Read the NASA Milankovitch article (cycle of about 25,771.5 years) and the UNLV axial precession page (about 25,770 years, rate slightly increasing). The NASA picture of the day rounds to about 26,000. Rate in arcseconds per year not checked.",
    "summary": "Earth's rotation axis slowly traces a circle against the stars, completing one cycle in roughly 25,770 years, so the equinox points drift gradually around the sky.",
    "body": [
      "Precession is a slow change in the direction of Earth's rotation axis, which shifts the sky's pole and the equinox points over time.",
      "One full precession cycle takes about 25,770 years at the current rate; NASA gives 25,771.5 years.",
      "The UNLV page says the precession rate is increasing slightly, so the period is not perfectly fixed.",
      "As the equinox point moves, the March equinox slides slowly through the background constellations over the cycle.",
      "The figure of about 26,000 years in a NASA picture of the day is a rounded value.",
      "Pending: the precession rate in arcseconds per year; neither source gave it."
    ],
    "sources": [
      "NASA, Milankovitch orbital cycles article (science.nasa.gov/earth/milankovitch-orbital-cycles-and-their-role-in-earths-climate/): precession cycle of about 25,771.5 years",
      "UNLV Physics, Axial precession page (physics.unlv.edu/~jeffery/astro/celestial_sphere/axial_precession_physics_old.html): period of about 25,770 years and a slightly rising rate",
      "NASA picture of the day, 8 May 2015 (science.nasa.gov/image-article/apod-2015-may-8-when-vega-is-north/): rounded precession period of about 26,000 years, used to show rounding"
    ],
    "related": [
      "EAR-POLE-STARS",
      "EAR-AXIAL-TILT-SEASONS",
      "EAR-MILANKOVITCH-CYCLES",
      "EAR-ECLIPTIC-ZODIAC"
    ]
  },
  {
    "id": "EAR-POLE-STARS",
    "house": "earth",
    "other_houses": [
      "astronomy",
      "history"
    ],
    "kind": "Phenomenon",
    "title": "Celestial poles and changing pole stars",
    "aliases": [
      "north celestial pole",
      "pole star",
      "north star",
      "polaris",
      "vega pole star",
      "celestial pole",
      "pole star change"
    ],
    "status": "partly verified",
    "evidence": "Read the NASA picture of the day for 8 May 2015 (Polaris is the current pole star; Vega becomes the closest bright star in about 12,000 years) and checked the precession period against NASA. Polaris's current offset from the pole not checked.",
    "summary": "Polaris marks the north celestial pole now, but precession will carry the pole so that Vega becomes the closest bright star to it in about 12,000 years.",
    "body": [
      "The celestial pole is the point in the sky that Earth's north rotation axis points toward; the stars appear to turn around it.",
      "Polaris is the bright star near the north celestial pole in the present era.",
      "Precession moves the pole across the sky, so the nearest bright star changes over time.",
      "The picture-of-the-day source gives about 12,000 years until Vega is the closest bright star to the pole.",
      "The pole's motion follows the precession cycle of roughly 25,770 years; the rounded 26,000 years appears in the same source.",
      "Pending: Polaris's current angular distance from the pole, and a list of past and future pole stars; neither was checked."
    ],
    "sources": [
      "NASA picture of the day, 8 May 2015 (science.nasa.gov/image-article/apod-2015-may-8-when-vega-is-north/): Vega becomes the North Star in about 12,000 years; Polaris is the current pole star",
      "NASA, Milankovitch orbital cycles article (science.nasa.gov/earth/milankovitch-orbital-cycles-and-their-role-in-earths-climate/): precession cycle of about 25,771.5 years, used to check the rate that moves the pole"
    ],
    "related": [
      "EAR-PRECESSION-EQUINOXES",
      "EAR-AXIAL-TILT-SEASONS",
      "EAR-ECLIPTIC-ZODIAC"
    ]
  },
  {
    "id": "EAR-ECLIPTIC-ZODIAC",
    "house": "earth",
    "other_houses": [
      "astronomy",
      "history",
      "myth"
    ],
    "kind": "Frame of reference",
    "title": "The ecliptic and the zodiac",
    "aliases": [
      "ecliptic",
      "zodiac",
      "zodiac constellations",
      "sun path",
      "solar path",
      "ophiuchus",
      "13th zodiac sign",
      "celestial equator"
    ],
    "status": "partly verified",
    "evidence": "Read the NASA GSFC ecliptic page (Sun's apparent path; twelve zodiac constellations; no tilt given), the NSSDC fact sheet (obliquity 23.44 degrees) and a University of Michigan news article (Sun enters Ophiuchus each December; IAU boundaries of 1930).",
    "summary": "The ecliptic is the Sun's apparent yearly path across the sky, tilted about 23.44 degrees from the celestial equator, and the zodiac constellations lie along it.",
    "body": [
      "The ecliptic is the apparent path the Sun takes against the background stars over a year.",
      "The NSSDC fact sheet lists Earth's obliquity to its orbit as 23.44 degrees; this is the same angle as the tilt of the ecliptic to the celestial equator.",
      "NASA's page says there are twelve zodiac constellations along the ecliptic.",
      "The Sun passes through Ophiuchus for a few weeks each December, so the IAU boundary set has thirteen constellations along the Sun's route.",
      "The astrological zodiac is a separate, fixed system of twelve signs; its relation to the sky is not checked here.",
      "Pending: whether the 23.44 degree value changes with epoch; the source gives one value without a date."
    ],
    "sources": [
      "NASA GSFC, The Ecliptic page (pwg.gsfc.nasa.gov/stargaze/Secliptc.htm): ecliptic defined as the Sun's apparent path; twelve zodiac constellations",
      "NSSDC, Earth fact sheet (nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html): obliquity to orbit of 23.44 degrees",
      "University of Michigan News, July evening sky article (news.umich.edu/july-evening-sky-shows-13th-constellation-in-the-zodiac): Sun in Ophiuchus each December; IAU boundaries adopted in 1930"
    ],
    "related": [
      "EAR-AXIAL-TILT-SEASONS",
      "EAR-PRECESSION-EQUINOXES",
      "EAR-POLE-STARS",
      "EAR-EQUATION-OF-TIME"
    ]
  },
  {
    "id": "EAR-SIDEREAL-SOLAR-DAY",
    "house": "earth",
    "other_houses": [
      "astronomy",
      "science"
    ],
    "kind": "Measure",
    "title": "Sidereal day and solar day",
    "aliases": [
      "sidereal day",
      "solar day",
      "stellar day",
      "23 hours 56 minutes",
      "24 hour day",
      "day length",
      "mean solar day"
    ],
    "status": "partly verified",
    "evidence": "Read the Durham University night-sky guide (sidereal day 23 h 56 min 04 s; solar day 24 h) and the NSSDC fact sheet (sidereal rotation 23.9345 h; length of day 24.0000 h). The two agree to rounding.",
    "summary": "A sidereal day of about 23 hours 56 minutes 4 seconds is one full turn against the stars, while the 24-hour solar day is longer because Earth also moves about one degree around the Sun each day.",
    "body": [
      "The sidereal day is the time Earth takes to turn once relative to distant stars.",
      "Durham gives it as 23.93445 hours, or 23 hours 56 minutes 4 seconds.",
      "The mean solar day is 24 hours, measured from one solar noon to the next.",
      "In 24 hours Earth turns about 361 degrees, because it advances about one degree along its orbit each day.",
      "Our own arithmetic: about four minutes a day adds up to one extra turn over a year, which is why the two day lengths differ.",
      "Pending: the seconds value checked against a timing standard such as USNO; neither source read gave a precision beyond rounding."
    ],
    "sources": [
      "Durham University, User's Guide to the Night Sky, solar and sidereal day page (astro.dur.ac.uk/~ams/users/solar_sidereal.html): sidereal day 23 h 56 min 04 s; solar day 24 h; about one degree of orbital motion per day",
      "NSSDC, Earth fact sheet (nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html): sidereal rotation period 23.9345 hours; length of day 24.0000 hours"
    ],
    "related": [
      "EAR-EQUATION-OF-TIME",
      "EAR-LUNAR-CALENDAR-TRADITION"
    ]
  },
  {
    "id": "EAR-EQUATION-OF-TIME",
    "house": "earth",
    "other_houses": [
      "astronomy",
      "history"
    ],
    "kind": "Measure",
    "title": "Equation of time",
    "aliases": [
      "equation of time",
      "solar time difference",
      "apparent solar time",
      "mean solar time",
      "sundial correction",
      "noon offset"
    ],
    "status": "partly verified",
    "evidence": "Read the USNO equation of time FAQ (definition; accumulated difference up to 16 minutes) and EarthSky (secondary: minimum near 11 February, about minus 14.24 minutes; maximum near 2 November, about plus 16.49 minutes). Primary extreme values still pending.",
    "summary": "The equation of time is the gap between apparent solar time, as a sundial shows it, and mean solar time, as a clock shows it; the gap can reach about 16 minutes.",
    "body": [
      "The equation of time is apparent solar time minus mean solar time, the correction a sundial needs against a clock.",
      "USNO says the accumulated difference can reach as much as 16 minutes.",
      "EarthSky gives a minimum of about minus 14.2 minutes near 11 February and a maximum of about plus 16.5 minutes near 2 November.",
      "EarthSky attributes the variation mainly to the tilt of Earth's axis, with orbital eccentricity adding a smaller part.",
      "USNO gives separate figures for the eccentricity and tilt contributions; these are not combined here.",
      "Pending: USNO values for the extreme dates and minutes; the 16 minute figure is a rounded maximum, and the EarthSky figures are not primary."
    ],
    "sources": [
      "USNO, Equation of Time FAQ (aa.usno.navy.mil/faq/eqtime): definition; accumulated difference up to about 16 minutes; separate eccentricity and tilt effects",
      "EarthSky, Equation of Time article (earthsky.org/earth/equation-of-time-why-times-vary-for-your-high-noon/): secondary source for the February and November extremes and for the tilt-plus-eccentricity cause"
    ],
    "related": [
      "EAR-SIDEREAL-SOLAR-DAY",
      "EAR-AXIAL-TILT-SEASONS",
      "EAR-ORBITAL-ECCENTRICITY",
      "EAR-ECLIPTIC-ZODIAC"
    ]
  },
  {
    "id": "EAR-ORBITAL-ECCENTRICITY",
    "house": "earth",
    "other_houses": [
      "astronomy",
      "science"
    ],
    "kind": "Measure",
    "title": "Orbital eccentricity and perihelion",
    "aliases": [
      "eccentricity",
      "orbital eccentricity",
      "perihelion",
      "aphelion",
      "earth orbit shape",
      "elliptical orbit",
      "closest to the sun"
    ],
    "status": "partly verified",
    "evidence": "Read the NSSDC fact sheet (eccentricity 0.0167; perihelion 147.095 and aphelion 152.100 million km), the NASA GSFC seasons page (early January perihelion) and the USNO FAQ (eccentricity cycle of about 100,000 years, from a page summary).",
    "summary": "Earth's orbit is a slight ellipse with eccentricity about 0.0167, so Earth is roughly 3 percent closer to the Sun at perihelion than at aphelion, and this shape changes over about 100,000 years.",
    "body": [
      "Eccentricity measures how far an orbit departs from a circle; zero is a perfect circle.",
      "The NSSDC fact sheet lists Earth's eccentricity as 0.0167.",
      "The fact sheet gives perihelion at about 147.095 million km and aphelion at about 152.100 million km.",
      "USNO gives perihelion as about 3 percent less than aphelion; the NSSDC distances give about 3.3 percent (our own arithmetic).",
      "Earth reaches perihelion in early January, roughly two weeks after the December solstice, according to NASA GSFC.",
      "Pending: the full range of eccentricity over its cycle from a primary orbital model; the USNO statement that it reaches about three times its current value is from a page summary."
    ],
    "sources": [
      "NSSDC, Earth fact sheet (nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html): eccentricity 0.0167; perihelion and aphelion distances in millions of km",
      "NASA GSFC, Seasons page (pwg.gsfc.nasa.gov/stargaze/Sseason.htm): orbit not an exact circle; perihelion in early January",
      "USNO, Seasons and orbit FAQ (aa.usno.navy.mil/faq/seasons_orbit): perihelion about 3 percent below aphelion; eccentricity cycle of about 100,000 years"
    ],
    "related": [
      "EAR-AXIAL-TILT-SEASONS",
      "EAR-EQUATION-OF-TIME",
      "EAR-MILANKOVITCH-CYCLES"
    ]
  },
  {
    "id": "EAR-MILANKOVITCH-CYCLES",
    "house": "earth",
    "other_houses": [
      "history",
      "science"
    ],
    "kind": "Theory",
    "title": "Milankovitch cycles",
    "aliases": [
      "milankovitch cycles",
      "milankovitch",
      "orbital forcing",
      "orbital cycles",
      "ice age cycles",
      "milutin milankovitch"
    ],
    "status": "partly verified",
    "evidence": "Read the NASA Milankovitch article (eccentricity about 100,000 years; obliquity about 41,000 years; precession term about 23,000 years) and the USNO FAQ (eccentricity cycle). The climate link to ice ages is not checked against a climate primary source.",
    "summary": "Milankovitch cycles are slow changes in Earth's orbital eccentricity, axial tilt and precession, with periods of roughly 100,000, 41,000 and 23,000 years, which alter how sunlight is spread across seasons and latitudes.",
    "body": [
      "Eccentricity varies over a cycle of about 100,000 years.",
      "Obliquity varies over a cycle of about 41,000 years, between about 22.1 and 24.5 degrees over the last million years.",
      "Precession, combined with the changing eccentricity, gives a term of about 23,000 years on average.",
      "NASA's article links these cycles to Earth's climate; the mechanism is not checked here.",
      "Pending: a climate-science primary source (NOAA or USGS) for the ice-age link and for the timing of past glacial periods.",
      "Pending: the history of Milankovitch's calculations; a search showed a biography page that was not read."
    ],
    "sources": [
      "NASA, Milankovitch orbital cycles article (science.nasa.gov/earth/milankovitch-orbital-cycles-and-their-role-in-earths-climate/): eccentricity about 100,000 years; obliquity about 41,000 years and 22.1 to 24.5 degrees; precession term about 23,000 years",
      "USNO, Seasons and orbit FAQ (aa.usno.navy.mil/faq/seasons_orbit): eccentricity changes over a cycle of about 100,000 years, from a page summary"
    ],
    "related": [
      "EAR-ORBITAL-ECCENTRICITY",
      "EAR-PRECESSION-EQUINOXES",
      "EAR-AXIAL-TILT-SEASONS"
    ]
  },
  {
    "id": "EAR-LUNAR-CALENDAR-TRADITION",
    "house": "earth",
    "other_houses": [
      "history",
      "astronomy",
      "language"
    ],
    "kind": "Tradition",
    "title": "Lunar calendar as a measurement tradition (Babylonian 19-year cycle)",
    "aliases": [
      "lunar calendar",
      "babylonian calendar",
      "metonic cycle",
      "19 year cycle",
      "intercalary month",
      "235 lunar months",
      "lunisolar calendar",
      "leap month"
    ],
    "status": "draft",
    "evidence": "Read one secondary history page (Livius, Babylonian calendar): 235 lunar months nearly equal 19 solar years; seven leap months per cycle. No primary or astronomy-department source checked yet.",
    "summary": "Babylonian astronomers tied months to the Moon and used a 19-year cycle in which 235 lunar months nearly equal 19 solar years, adding seven leap months to keep the calendar in step with the seasons.",
    "body": [
      "The Babylonian calendar used twelve lunar months, about 354 days, against a solar year of about 365 days.",
      "Without added months the calendar would drift against the seasons, so leap months were inserted.",
      "Livius reports that 235 lunar months are almost identical to 19 solar years, differing by about two hours.",
      "Seven of every nineteen years received an extra month, according to the cycle table in the article.",
      "Livius says a standard procedure for this dates from 503 BCE under Darius I, or possibly earlier.",
      "Pending: a primary cuneiform or astronomy-department source for the 19-year cycle, and the exact length of a lunar month."
    ],
    "sources": [
      "Livius.org, Babylonian calendar article (livius.org/articles/concept/calendar-babylonian/): secondary history source for twelve months, 235 months in 19 years, seven leap months per cycle, and the 503 BCE procedure",
      "Lead only: Wikipedia, Metonic cycle article (en.wikipedia.org/wiki/Metonic_cycle): search result only, not opened; to check the attribution of the 19-year cycle"
    ],
    "related": [
      "EAR-SIDEREAL-SOLAR-DAY",
      "EAR-EQUATION-OF-TIME"
    ]
  }
]);
