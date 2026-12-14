// Additional sourced starter records for the eleven houses beyond astronomy.
const additionalKnowledge = [
  {
    id: "PSY-WORKING-MEMORY", house: "psyche", kind: "Psychological concept",
    title: "Working memory", aliases: ["short-term memory", "working memory model"],
    evidence: "Scholarly interpretation: working memory is a family of models for limited-capacity information processing, not a single settled mechanism.",
    summary: "Working-memory theories describe how information is temporarily maintained and used during tasks such as reasoning and comprehension.",
    body: [
      "Researchers distinguish working memory from passive short-term storage by emphasizing the temporary maintenance and manipulation of information. Models differ in how they describe attention, verbal and visual information, and control processes.",
      "The term names a research framework, not a directly visible container in the brain. Findings depend on the task and model, and no single diagram captures every form of memory."
    ],
    sources: [{ author: "Alan Baddeley", title: "Working memory: theories, models, and controversies", edition: "Annual Review of Psychology 63 (2012), 1-29", location: "Review of major models", url: "https://doi.org/10.1146/annurev-psych-120710-100422" }]
  },
  {
    id: "PSY-SLEEP-MEMORY", house: "psyche", kind: "Psychological process",
    title: "Sleep and memory", aliases: ["memory consolidation", "sleep learning"],
    evidence: "Well-supported finding: sleep can support memory consolidation, though effects vary by memory type and experimental conditions.",
    summary: "Sleep interacts with the stabilization and reorganization of some memories; it does not make every memory stronger or guarantee learning.",
    body: [
      "Research reviews describe how sleep stages and brain activity can contribute to processing memories formed while awake. Results vary with the type of material, timing, and study design.",
      "This evidence supports a role for sleep in memory, not the popular claim that a person can reliably learn new information simply by playing it during sleep."
    ],
    sources: [{ author: "Jan Born and Björn Rasch", title: "About Sleep's Role in Memory", edition: "Physiological Reviews 93 (2013), 681-766", location: "Review of sleep-dependent memory consolidation", url: "https://doi.org/10.1152/physrev.00032.2012" }]
  },
  {
    id: "PSY-ATTACHMENT-THEORY", house: "psyche", kind: "Psychological theory",
    title: "Attachment theory", aliases: ["attachment", "caregiver attachment"],
    evidence: "Scholarly interpretation: attachment theory is a research framework whose measures and applications have developed over time.",
    summary: "Attachment theory examines how early relationships with caregivers can shape patterns of seeking safety and connection.",
    body: [
      "Research building on John Bowlby's work studies how infants use familiar caregivers as a source of security. Mary Ainsworth's observational research described patterns in particular settings and populations.",
      "Attachment classifications are not permanent personality labels, diagnoses, or predictions of an individual's entire future. Later relationships, culture, context, and measurement all matter."
    ],
    sources: [{ author: "Mary D. Salter Ainsworth", title: "Attachments beyond infancy", edition: "American Psychologist 44, no. 4 (1989), 709-716", location: "Overview of attachment research", url: "https://doi.org/10.1037/0003-066X.44.4.709" }]
  },
  {
    id: "PSY-PLACEBO-EFFECT", house: "psyche", kind: "Psychological and clinical concept",
    title: "Placebo effects", aliases: ["placebo", "expectation effects"],
    evidence: "Well-supported finding: expectations and treatment context can influence reported symptoms and some measured outcomes.",
    summary: "Placebo effects describe changes associated with treatment context, expectations, and related processes, rather than a specific active ingredient.",
    body: [
      "Clinical research distinguishes placebo responses from the total change observed after treatment, which can also include natural recovery, reporting effects, and other factors. Expectations and learning can contribute to symptom change.",
      "A placebo effect does not mean symptoms are imaginary, nor does it show that an inactive treatment can replace effective care. The size and mechanism vary across conditions and studies."
    ],
    sources: [{ author: "Damien G. Finniss et al.", title: "Biological, clinical, and ethical advances of placebo effects", edition: "The Lancet 375, no. 9715 (2010), 686-695", location: "Mechanisms and clinical context", url: "https://doi.org/10.1016/S0140-6736(09)61706-2" }]
  },
  {
    id: "PSY-HEURISTICS-BIASES", house: "psyche", kind: "Psychological concept",
    title: "Heuristics and cognitive bias", aliases: ["heuristics", "cognitive bias", "judgment"],
    evidence: "Scholarly interpretation: heuristics are documented strategies in judgment, while the size and direction of bias depend on context.",
    summary: "Heuristics are mental shortcuts that can make judgments efficient but can also produce systematic errors in some situations.",
    body: [
      "Research on judgment under uncertainty describes strategies such as judging likelihood by resemblance or by how easily examples come to mind. These shortcuts can be useful, but they can also lead to predictable errors.",
      "A named bias is not proof that every person reasons irrationally in every setting. Experiments, task design, expertise, and real-world context affect what a finding means."
    ],
    sources: [{ author: "Amos Tversky and Daniel Kahneman", title: "Judgment under Uncertainty: Heuristics and Biases", edition: "Science 185, no. 4157 (1974), 1124-1131", location: "Foundational review of three heuristics", url: "https://doi.org/10.1126/science.185.4157.1124" }]
  },
  {
    id: "MYT-ENUMA-ELISH", house: "myth", kind: "Ancient literary narrative",
    title: "Enuma Elish", aliases: ["Babylonian creation epic", "Marduk", "Tiamat"],
    evidence: "Primary evidence for a Babylonian literary and religious tradition; the poem is not a scientific account of cosmic origins.",
    summary: "Enuma Elish is a Babylonian creation narrative in which the god Marduk's rise is connected with the ordering of the cosmos.",
    body: [
      "The poem survives in cuneiform tablets and was recited in a ritual setting associated with Babylon. Its account of conflict among divine beings also presents ideas about kingship and the city's place in the world.",
      "The surviving text reflects a particular Mesopotamian tradition and its transmission. It should not be treated as a single template for all ancient creation stories."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Enuma Elish", edition: "Encyclopaedia Britannica", location: "Overview of the Babylonian creation epic", url: "https://www.britannica.com/topic/Enuma-Elish" }]
  },
  {
    id: "MYT-ODYSSEY", house: "myth", kind: "Epic poem",
    title: "Homer's Odyssey", aliases: ["Odyssey", "Odysseus", "Penelope"],
    evidence: "Primary evidence for ancient Greek epic tradition; the poem's events are not by themselves proof of a historical voyage.",
    summary: "The Odyssey follows Odysseus's difficult return to Ithaca and the efforts of his household to endure his long absence.",
    body: [
      "The poem is traditionally attributed to Homer and belongs to an oral-derived epic tradition. Its episodes combine homecoming, hospitality, divine intervention, danger, and recognition.",
      "The Odyssey circulated in multiple performances and textual forms before the surviving written tradition. Its literary geography should not be read as a reliable itinerary without independent evidence."
    ],
    sources: [{ author: "Homer", title: "The Odyssey", edition: "Translated by A. T. Murray, Loeb Classical Library, 1919", location: "Books 1-2 and 5-23", url: "https://www.perseus.tufts.edu/hopper/text?doc=Hom.+Od." }]
  },
  {
    id: "MYT-RAMAYANA", house: "myth", kind: "Epic tradition",
    title: "The Ramayana", aliases: ["Rama", "Sita", "Valmiki Ramayana"],
    evidence: "Primary evidence for a major South Asian epic tradition; versions and interpretations differ across communities and periods.",
    summary: "The Ramayana tells of Rama, Sita, and their allies, with the Sanskrit epic attributed to the poet Valmiki.",
    body: [
      "The narrative is a foundational work in South Asian literature and religion. Retellings in many languages and performance traditions have adapted its characters and episodes.",
      "There is no single version that represents every community's Ramayana. This entry refers to the broad epic tradition and avoids treating a later retelling as identical to every earlier text."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Ramayana", edition: "Encyclopaedia Britannica", location: "Epic poem and its versions", url: "https://www.britannica.com/topic/Ramayana" }]
  },
  {
    id: "MYT-POPOL-VUH", house: "myth", kind: "K'iche' Maya narrative",
    title: "Popol Vuh", aliases: ["Popol Wuj", "Hero Twins", "K'iche' creation narrative"],
    evidence: "Primary evidence for K'iche' Maya narrative and historical tradition as preserved in a colonial-era manuscript and later translations.",
    summary: "Popol Vuh preserves K'iche' Maya narratives about creation, the Hero Twins, and the origins and history of K'iche' people.",
    body: [
      "The text was recorded in the K'iche' language in the 16th century and later copied and translated by the Dominican friar Francisco Ximénez. Its contents combine mythic, genealogical, and historical material.",
      "The surviving manuscript history is colonial, and modern editions reflect translation and editorial choices. It is an important source, not a transparent transcript of an unchanged pre-conquest text."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Popol Vuh", edition: "Encyclopaedia Britannica", location: "Manuscript history and narrative", url: "https://www.britannica.com/topic/Popol-Vuh" }]
  },
  {
    id: "MYT-MAORI-CREATION-TRADITIONS", house: "myth", kind: "Māori oral traditions",
    title: "Māori creation traditions", aliases: ["Te Kore", "Ranginui", "Papatūānuku", "Māori creation stories"],
    evidence: "Primary evidence for diverse Māori traditions; versions vary among iwi and should not be collapsed into one account.",
    summary: "Māori creation traditions describe movement from darkness toward light and the separation of Ranginui and Papatūānuku.",
    body: [
      "Te Ara describes varied accounts involving Te Kore, Te Pō, and the separation of Ranginui (sky) and Papatūānuku (earth). These traditions connect creation with the relationships among people, ancestors, and the natural world.",
      "The accounts are not identical across Māori communities. This record follows one public reference overview and does not replace iwi knowledge or imply one universal version."
    ],
    sources: [{ author: "Manatū Taonga, Ministry for Culture and Heritage", title: "Māori creation traditions", edition: "Te Ara: The Encyclopedia of New Zealand", location: "Story summary and the separation of earth and sky", url: "https://teara.govt.nz/en/maori-creation-traditions" }]
  },
  {
    id: "REL-FOUR-NOBLE-TRUTHS", house: "religion", kind: "Buddhist teaching",
    title: "The Four Noble Truths", aliases: ["Buddhist truths", "dukkha", "eightfold path"],
    evidence: "Primary evidence for a core Buddhist teaching, interpreted in different ways across Buddhist traditions.",
    summary: "The Four Noble Truths describe suffering or unsatisfactoriness, its causes, its cessation, and a path of practice.",
    body: [
      "The teaching is associated with the Buddha's first sermon and is often presented as a framework for understanding dukkha and the path leading toward its cessation.",
      "Translations of dukkha and explanations of the truths differ across Buddhist schools. A short summary cannot represent the full diversity of Buddhist philosophy and practice."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Four Noble Truths", edition: "Encyclopaedia Britannica", location: "Buddhist doctrine overview", url: "https://www.britannica.com/topic/Four-Noble-Truths" }]
  },
  {
    id: "REL-QURAN", house: "religion", kind: "Scriptural text",
    title: "The Qur'an", aliases: ["Quran", "Koran", "surahs"],
    evidence: "Primary evidence for Islamic scripture and recitation; historical and theological interpretations are distinct questions.",
    summary: "The Qur'an is Islam's central scripture, organized into chapters called surahs and recited in Arabic.",
    body: [
      "Muslims understand the Qur'an as revelation to the Prophet Muhammad. Its text is organized into 114 surahs, whose arrangement is not simply chronological.",
      "Translations communicate interpretations of the Arabic text and are not identical to the Arabic Qur'an in Muslim belief. This entry describes the scripture without adjudicating theological claims."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Qur'an", edition: "Encyclopaedia Britannica", location: "Structure, history, and religious significance", url: "https://www.britannica.com/topic/Quran" }]
  },
  {
    id: "REL-BHAGAVAD-GITA", house: "religion", kind: "Scriptural dialogue",
    title: "The Bhagavad Gita", aliases: ["Gita", "Arjuna", "Krishna"],
    evidence: "Primary evidence for Hindu philosophical and devotional traditions; interpretations differ among schools and readers.",
    summary: "The Bhagavad Gita is a dialogue between Arjuna and Krishna within the Mahabharata, addressing action, duty, knowledge, and devotion.",
    body: [
      "Set on a battlefield, the dialogue explores Arjuna's hesitation and Krishna's instruction. Its verses have been interpreted through multiple Hindu philosophical and devotional traditions.",
      "The Gita is one part of the larger Mahabharata, not a stand-alone summary of all Hindu belief. Translations and commentaries reflect distinct linguistic and interpretive choices."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Bhagavadgita", edition: "Encyclopaedia Britannica", location: "Text, setting, and interpretation", url: "https://www.britannica.com/topic/Bhagavadgita" }]
  },
  {
    id: "REL-GURU-GRANTH-SAHIB", house: "religion", kind: "Sikh scripture",
    title: "Guru Granth Sahib", aliases: ["Adi Granth", "Sikh scripture", "Gurbani"],
    evidence: "Primary evidence for Sikh scripture and worship; its authority is understood within Sikh tradition.",
    summary: "The Guru Granth Sahib is the central Sikh scripture and is treated in Sikh practice as the community's eternal Guru.",
    body: [
      "The scripture includes hymns by Sikh Gurus and other contributors. The first compilation, Adi Granth, was prepared under Guru Arjan in 1604; Guru Gobind Singh affirmed the scripture as the eternal Guru.",
      "Its hymns are performed and interpreted in devotional settings. This overview does not replace Sikh readings or the diversity of historical scholarship about the text."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Adi Granth", edition: "Encyclopaedia Britannica", location: "Compilation and Sikh tradition", url: "https://www.britannica.com/topic/Adi-Granth" }]
  },
  {
    id: "REL-SHABBAT", house: "religion", kind: "Jewish religious practice",
    title: "Shabbat", aliases: ["Sabbath", "Jewish Sabbath", "Shabbos"],
    evidence: "Primary evidence for a Jewish religious practice with diverse interpretations and observances.",
    summary: "Shabbat is the Jewish weekly day of rest, observed from Friday evening through Saturday night.",
    body: [
      "Jewish tradition connects Shabbat with creation, liberation, and covenant. Practices can include prayer, meals, rest, study, and restrictions on certain kinds of work.",
      "Observance varies among Jewish communities and individuals. A single list of practices should not be treated as a complete description of Jewish life."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Sabbath", edition: "Encyclopaedia Britannica", location: "Jewish Sabbath customs and history", url: "https://www.britannica.com/topic/Sabbath-Judaism" }]
  },
  {
    id: "LAN-CUNEIFORM", house: "language", kind: "Writing system",
    title: "Cuneiform", aliases: ["cuneiform writing", "wedge-shaped script", "Mesopotamian writing"],
    evidence: "Well-supported finding: surviving tablets document a writing system used for multiple languages over a long period.",
    summary: "Cuneiform began in ancient Mesopotamia and was adapted to write languages including Sumerian and Akkadian.",
    body: [
      "Scribes pressed a stylus into clay to make wedge-shaped signs. Over time, the system's signs and uses changed, and it served administration, literature, scholarship, and correspondence.",
      "Cuneiform is a script, not a language. Its long history includes different sign values and conventions, so a tablet's date and language matter when interpreting it."
    ],
    sources: [{ author: "The Metropolitan Museum of Art", title: "The Origins of Writing", edition: "Heilbrunn Timeline of Art History", location: "Mesopotamian writing and cuneiform", url: "https://www.metmuseum.org/toah/hd/wrtg/hd_wrtg.htm" }]
  },
  {
    id: "LAN-PHOENICIAN-ALPHABET", house: "language", kind: "Writing system",
    title: "The Phoenician alphabet", aliases: ["Phoenician script", "abjad", "alphabet history"],
    evidence: "Well-supported finding: inscriptions document a consonant-based script influential in the history of alphabetic writing.",
    summary: "The Phoenician script was a consonant-based writing system that influenced Greek and later alphabetic traditions.",
    body: [
      "Phoenician merchants and communities used the script around the Mediterranean. Greek adaptation added signs for vowels, producing a different writing system.",
      "The history is one of adaptation rather than a single direct invention of every later alphabet. Scripts changed through contact, local use, and further borrowing."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Phoenician alphabet", edition: "Encyclopaedia Britannica", location: "Development and influence", url: "https://www.britannica.com/topic/Phoenician-alphabet" }]
  },
  {
    id: "LAN-LANGUAGE-FAMILIES", house: "language", kind: "Historical linguistics",
    title: "Language families and reconstruction", aliases: ["comparative linguistics", "proto-language", "cognates"],
    evidence: "Well-supported finding: systematic correspondences can support language-family relationships, while reconstructions remain scholarly models.",
    summary: "Historical linguists compare regular sound and word patterns to investigate how languages may descend from a shared ancestor.",
    body: [
      "Cognates are words inherited from a common source, identified through recurring sound correspondences rather than surface resemblance alone. These patterns can support reconstruction of unattested earlier forms.",
      "A reconstructed proto-language is an evidence-based model, not a recording or a complete description of every speaker. Language contact and borrowing must also be considered."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Comparative linguistics", edition: "Encyclopaedia Britannica", location: "Language comparison and reconstruction", url: "https://www.britannica.com/science/comparative-linguistics" }]
  },
  {
    id: "LAN-SIGNED-LANGUAGES", house: "language", kind: "Language",
    title: "Signed languages", aliases: ["sign language", "American Sign Language", "ASL"],
    evidence: "Well-supported finding: signed languages are natural languages with their own grammars, not universal gesture systems.",
    summary: "Signed languages use visual-manual features and have linguistic structures that are not simply translations of spoken languages.",
    body: [
      "American Sign Language is one language used in the United States and parts of Canada. It has its own grammar and regional variation; other countries and communities have different signed languages.",
      "A sign language is not a word-for-word gesture version of the surrounding spoken language. Deaf communities and sign languages are diverse, and not every deaf or hard-of-hearing person uses signing."
    ],
    sources: [{ author: "National Institute on Deafness and Other Communication Disorders", title: "American Sign Language", edition: "National Institutes of Health", location: "Language structure and use", url: "https://www.nidcd.nih.gov/health/american-sign-language" }]
  },
  {
    id: "LAN-ENDANGERED-LANGUAGES", house: "language", kind: "Language vitality",
    title: "Language endangerment and revitalization", aliases: ["endangered languages", "language loss", "language revitalization"],
    evidence: "Well-supported finding: language vitality changes with community use and transmission; classifications depend on documented criteria.",
    summary: "A language is endangered when its transmission and use are at risk, often through social, political, or economic pressures.",
    body: [
      "Language vitality is not determined by speaker counts alone. Intergenerational transmission, domains of use, education, policy, and community goals all matter.",
      "Documentation and revitalization are led by communities and can include teaching, recording, and expanding use. Outside classifications should not override a community's own priorities or knowledge."
    ],
    sources: [{ author: "UNESCO Ad Hoc Expert Group on Endangered Languages", title: "Language Vitality and Endangerment", edition: "UNESCO, 2003", location: "Factors for assessing language vitality and endangerment" }]
  },
  {
    id: "PEO-NEANDERTHAL-ANCESTRY", house: "people", kind: "Population history",
    title: "Neanderthal ancestry in living populations", aliases: ["Neanderthal DNA", "archaic admixture"],
    evidence: "Well-supported finding: genome comparisons show ancestry from Neanderthal populations in many present-day people, with variation among populations.",
    summary: "Genetic evidence indicates interbreeding between Neanderthals and ancestors of many people living today.",
    body: [
      "Genome studies identify Neanderthal-derived segments in many populations outside Africa, reflecting contact between groups in the deep past. The amounts and distribution vary across populations and studies.",
      "Ancestry percentages do not divide people into discrete biological types. They summarize specific genetic comparisons and do not determine an individual's identity or worth."
    ],
    sources: [{ author: "Sankararaman et al.", title: "The genomic landscape of Neanderthal ancestry in present-day humans", edition: "Nature 507 (2014), 354-357", location: "Genome-wide analysis", url: "https://doi.org/10.1038/nature12961" }]
  },
  {
    id: "PEO-DENISOVANS", house: "people", kind: "Human population",
    title: "Denisovans and ancient human diversity", aliases: ["Denisova", "Denisovan DNA", "archaic humans"],
    evidence: "Well-supported finding: fossils and ancient DNA identify a distinct archaic human population, while its full geographic history remains under study.",
    summary: "Denisovans are known from remains and genetic evidence, including DNA that records interbreeding with some ancestors of living populations.",
    body: [
      "The initial identification came from a finger bone found in Denisova Cave in Siberia. Genetic analysis revealed a lineage distinct from Neanderthals and modern humans.",
      "The fossil record is sparse and the label covers a genetically identified population, not a fully mapped species with known boundaries. New discoveries may change the picture."
    ],
    sources: [{ author: "David Reich et al.", title: "Genetic history of an archaic hominin group from Denisova Cave in Siberia", edition: "Nature 468 (2010), 1053-1060", location: "Ancient DNA analysis", url: "https://doi.org/10.1038/nature09710" }]
  },
  {
    id: "PEO-BANTU-LANGUAGE-EXPANSION", house: "people", kind: "Migration and language history",
    title: "Bantu-language expansions", aliases: ["Bantu migrations", "Bantu languages", "African language history"],
    evidence: "Scholarly interpretation: linguistic, archaeological, and genetic evidence support large-scale movements, but routes and processes remain debated.",
    summary: "The spread of Bantu languages is associated with major population movements across much of central, eastern, and southern Africa.",
    body: [
      "Bantu languages form a large branch of the Niger-Congo family. Their expansion over millennia involved movements, settlement, interaction, and language shift across diverse regions.",
      "The label does not describe one uniform people or a single migration wave. Researchers continue to compare linguistic, archaeological, and genetic evidence to refine chronology and routes."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Bantu peoples", edition: "Encyclopaedia Britannica", location: "Language family and historical migrations", url: "https://www.britannica.com/topic/Bantu-peoples" }]
  },
  {
    id: "PEO-POLYNESIAN-VOYAGING", house: "people", kind: "Migration and navigation",
    title: "Polynesian voyaging and settlement", aliases: ["Polynesian navigation", "Aotearoa settlement", "Pacific migration"],
    evidence: "Well-supported finding: archaeology and oral traditions document settlement across the Pacific; exact routes and dates vary by island.",
    summary: "Polynesian navigators settled widely across the Pacific using voyaging knowledge and traditions adapted to different islands.",
    body: [
      "Settlement was a long process spanning many generations, not one voyage by a single group. Archaeological evidence, language relationships, and community histories contribute different kinds of evidence.",
      "For Aotearoa New Zealand, evidence places Polynesian settlement in the late medieval period. Specific routes and narratives should be discussed with attention to Māori knowledge and regional scholarship."
    ],
    sources: [{ author: "Manatū Taonga, Ministry for Culture and Heritage", title: "Māori origins and arrivals", edition: "Te Ara: The Encyclopedia of New Zealand", location: "Settlement and migration evidence", url: "https://teara.govt.nz/en/maori-origins-and-arrivals" }]
  },
  {
    id: "PEO-PEOPLING-AMERICAS", house: "people", kind: "Migration history",
    title: "The peopling of the Americas", aliases: ["first Americans", "Beringia", "peopling of the Americas"],
    evidence: "Well-supported finding with active debate: archaeological and genomic evidence document ancient settlement, while timing and routes continue to be refined.",
    summary: "The ancestors of Indigenous peoples of the Americas arrived through complex population movements over many millennia.",
    body: [
      "Genomic and archaeological research points to ancestry connected with northeast Asia and ancient Beringia, followed by diversification and movement throughout the continents.",
      "The evidence does not support a single simple route or a complete account of every Indigenous nation's origins. Community histories and continuing archaeological discoveries are essential to this subject."
    ],
    sources: [{ author: "Eske Willerslev and David J. Meltzer", title: "Peopling of the Americas as inferred from ancient genomics", edition: "Nature 594 (2021), 356-364", location: "Review of genomic and archaeological evidence", url: "https://doi.org/10.1038/s41586-021-03499-y" }]
  },
  {
    id: "HIS-SILK-ROADS", house: "history", kind: "Trade and exchange networks",
    title: "The Silk Roads", aliases: ["Silk Road", "Silk Routes", "Eurasian exchange"],
    evidence: "Well-supported finding: historical evidence documents interconnected routes and exchanges; there was no single road used uniformly across all periods.",
    summary: "The Silk Roads were changing networks linking communities across parts of Asia, Africa, and Europe through trade and cultural exchange.",
    body: [
      "Caravans and other travellers moved goods, technologies, religious ideas, and knowledge along land and maritime routes. Silk was one valuable commodity among many.",
      "The modern phrase can obscure how routes shifted over time and how local communities shaped exchange. No one map captures the network's full history."
    ],
    sources: [{ author: "UNESCO World Heritage Centre", title: "Silk Roads: the Routes Network of Chang'an-Tianshan Corridor", edition: "World Heritage List, property 1442", location: "Description of one documented corridor", url: "https://whc.unesco.org/en/list/1442/" }]
  },
  {
    id: "HIS-MALI-EMPIRE", house: "history", kind: "West African empire",
    title: "The Mali Empire", aliases: ["Mali Empire", "Mansa Musa", "Timbuktu"],
    evidence: "Well-supported finding from written and material evidence; chronology and political boundaries changed over time.",
    summary: "The Mali Empire was a major West African state whose networks connected gold-producing regions, cities, and trans-Saharan trade.",
    body: [
      "From the 13th century onward, Mali's rulers governed a changing territory. Mansa Musa's pilgrimage in 1324 became famous in accounts that describe his wealth and diplomatic presence.",
      "The empire was not simply a gold-trading state: agriculture, scholarship, local political relationships, and regional commerce also mattered. Later stories can exaggerate single episodes."
    ],
    sources: [{ author: "The Metropolitan Museum of Art", title: "The Empires of the Western Sudan: Ghana, Mali, and Songhay", edition: "Heilbrunn Timeline of Art History", location: "Mali Empire and trans-Saharan trade", url: "https://www.metmuseum.org/toah/hd/mali/hd_mali.htm" }]
  },
  {
    id: "HIS-BLACK-DEATH", house: "history", kind: "Pandemic history",
    title: "The Black Death", aliases: ["Black Death", "bubonic plague", "medieval plague"],
    evidence: "Well-supported finding: historical accounts and biological evidence identify plague as a major cause of the 14th-century pandemic.",
    summary: "The Black Death was a devastating pandemic that spread through parts of Eurasia and North Africa in the mid-14th century.",
    body: [
      "Modern research connects the pandemic to the bacterium Yersinia pestis, identified in ancient DNA from victims. The disease spread through interconnected human and animal ecologies.",
      "Mortality varied by place and the surviving records are uneven. Estimates should be given as ranges rather than precise totals for every region."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Black Death", edition: "Encyclopaedia Britannica", location: "Pandemic chronology and effects", url: "https://www.britannica.com/event/Black-Death" }]
  },
  {
    id: "HIS-INDUS-CIVILIZATION", house: "history", kind: "Ancient urban civilization",
    title: "The Indus civilization", aliases: ["Harappan civilization", "Indus Valley", "Mohenjo-daro"],
    evidence: "Well-supported finding: archaeological remains document extensive Bronze Age urban centres; the script remains undeciphered.",
    summary: "The Indus civilization developed large settlements, planned streets, and water systems across parts of present-day Pakistan and northwest India.",
    body: [
      "Harappa and Mohenjo-daro are among its best-known urban sites. Archaeologists study craft production, trade, architecture, and environmental change through material remains.",
      "The Indus script has not been securely deciphered, so claims about rulers, language, or political organization remain uncertain. The civilization's decline was not necessarily one sudden event."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Indus civilization", edition: "Encyclopaedia Britannica", location: "Urban sites, chronology, and writing", url: "https://www.britannica.com/topic/Indus-civilization" }]
  },
  {
    id: "HIS-HAITIAN-REVOLUTION", house: "history", kind: "Revolution",
    title: "The Haitian Revolution", aliases: ["Haiti", "Saint-Domingue", "Toussaint Louverture"],
    evidence: "Well-supported finding from archival and historical research; interpretations emphasize different actors and causes.",
    summary: "The Haitian Revolution transformed the French colony of Saint-Domingue into independent Haiti in 1804.",
    body: [
      "Beginning in 1791, enslaved people, free people of colour, and other groups fought amid imperial conflict and changing political claims. The revolution ended slavery in the colony and defeated French efforts to restore it.",
      "Toussaint Louverture was a key leader, but the outcome depended on many people and changing alliances. The revolution's history should not be reduced to a single biography."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Haitian Revolution", edition: "Encyclopaedia Britannica", location: "Events from 1791 to independence", url: "https://www.britannica.com/event/Haitian-Revolution" }]
  },
  {
    id: "PLC-STONEHENGE", house: "places", kind: "Prehistoric monument",
    title: "Stonehenge", aliases: ["Stonehenge landscape", "Salisbury Plain", "megalithic monument"],
    evidence: "Well-supported finding for the monument's phases and construction; proposed purposes remain interpretations.",
    summary: "Stonehenge is part of a prehistoric ceremonial landscape on Salisbury Plain in England.",
    body: [
      "The monument was built and modified over many centuries using earthworks and large stones. UNESCO places it within a wider landscape that includes Avebury and other prehistoric sites.",
      "Archaeology can describe construction phases and material evidence, but no single explanation for every use or meaning is established. Avoid presenting one alignment as proof of a complete ancient cosmology."
    ],
    sources: [{ author: "UNESCO World Heritage Centre", title: "Stonehenge, Avebury and Associated Sites", edition: "World Heritage List, property 373", location: "Description and component sites", url: "https://whc.unesco.org/en/list/373/" }]
  },
  {
    id: "PLC-ANGKOR", house: "places", kind: "Archaeological and religious landscape",
    title: "Angkor", aliases: ["Angkor Wat", "Khmer Empire", "Angkor Archaeological Park"],
    evidence: "Well-supported finding: inscriptions, architecture, and archaeology document a complex Khmer urban and religious landscape.",
    summary: "Angkor in Cambodia contains temple complexes and remains associated with successive Khmer capitals.",
    body: [
      "The landscape includes Angkor Wat and other major monuments built across several centuries. Its water infrastructure and settlement patterns show that Angkor extended beyond individual temples.",
      "The site changed through time and supported Hindu and Buddhist traditions. Presenting it as a single frozen capital misses its long history and continuing cultural importance."
    ],
    sources: [{ author: "UNESCO World Heritage Centre", title: "Angkor", edition: "World Heritage List, property 668", location: "Site description and historical context", url: "https://whc.unesco.org/en/list/668/" }]
  },
  {
    id: "PLC-MACHU-PICCHU", house: "places", kind: "Inca archaeological site",
    title: "Machu Picchu", aliases: ["Machu Picchu sanctuary", "Inca citadel", "Cusco"],
    evidence: "Well-supported finding for the site's architecture and Inca context; specific functions of individual structures are interpreted.",
    summary: "Machu Picchu is an Inca site in the Andes of Peru, notable for its stone architecture and mountain setting.",
    body: [
      "Built in the 15th century, the site includes agricultural terraces, residences, and ceremonial structures. Its location links built features with a dramatic Andean landscape.",
      "Researchers debate aspects of its role and population. Popular labels such as 'lost city' can obscure local knowledge and the site's place in Inca history."
    ],
    sources: [{ author: "UNESCO World Heritage Centre", title: "Historic Sanctuary of Machu Picchu", edition: "World Heritage List, property 274", location: "Description and conservation context", url: "https://whc.unesco.org/en/list/274/" }]
  },
  {
    id: "PLC-RAPA-NUI", house: "places", kind: "Cultural landscape",
    title: "Rapa Nui and the moai", aliases: ["Easter Island", "Rapa Nui National Park", "moai"],
    evidence: "Well-supported finding: archaeological and community evidence documents the moai and ahu; older collapse narratives are debated.",
    summary: "Rapa Nui is a Polynesian island whose monumental moai and ceremonial platforms are part of a living cultural landscape.",
    body: [
      "The stone figures are associated with ancestors and community histories. Their placement and construction reflect skilled work and changing social practices on the island.",
      "Simple stories of sudden self-inflicted ecological collapse have been challenged by archaeological research. Rapa Nui history also includes colonial violence, disease, and later cultural resilience."
    ],
    sources: [{ author: "UNESCO World Heritage Centre", title: "Rapa Nui National Park", edition: "World Heritage List, property 715", location: "Moai, ahu, and cultural landscape", url: "https://whc.unesco.org/en/list/715/" }]
  },
  {
    id: "PLC-LASCAUX", house: "places", kind: "Prehistoric cave art",
    title: "Lascaux cave", aliases: ["Lascaux paintings", "Palaeolithic cave art", "Montignac"],
    evidence: "Primary evidence for Palaeolithic image-making; interpretations of individual figures and their purpose remain uncertain.",
    summary: "Lascaux in southwestern France contains Palaeolithic painted and engraved images of animals and signs.",
    body: [
      "The cave's images were made during the Upper Palaeolithic and are an important record of ancient artistic practice. The original cave is closed to most visitors to protect its fragile environment.",
      "Scholars propose different readings of the imagery, but there is no universally accepted key to its meaning. Modern replicas support access while preserving the original site."
    ],
    sources: [{ author: "UNESCO World Heritage Centre", title: "Prehistoric Sites and Decorated Caves of the Vézère Valley", edition: "World Heritage List, property 85", location: "Lascaux and the valley's decorated caves", url: "https://whc.unesco.org/en/list/85/" }]
  },
  {
    id: "EAR-PLATE-TECTONICS", house: "earth", kind: "Geological theory",
    title: "Plate tectonics", aliases: ["tectonic plates", "continental drift", "seafloor spreading"],
    evidence: "Well-supported finding: multiple independent geological observations support the movement and interaction of Earth's lithospheric plates.",
    summary: "Plate tectonics explains large-scale surface change through moving plates that interact at boundaries.",
    body: [
      "Evidence includes the fit and geology of continents, seafloor patterns, earthquake distributions, and measurements of current motion. Plates may collide, separate, or slide past one another.",
      "The theory explains many geological patterns, but local processes can be complex. A plate boundary alone does not determine the exact timing or impact of an earthquake or eruption."
    ],
    sources: [{ author: "U.S. Geological Survey", title: "Understanding Plate Motions", edition: "This Dynamic Earth", location: "Evidence and plate-boundary types", url: "https://pubs.usgs.gov/gip/dynamic/understanding.html" }]
  },
  {
    id: "EAR-YELLOWSTONE", house: "earth", kind: "Volcanic system",
    title: "Yellowstone's volcanic system", aliases: ["Yellowstone supervolcano", "Yellowstone caldera"],
    evidence: "Well-supported finding: monitoring documents an active volcanic system; claims of an imminent super-eruption are unsupported.",
    summary: "Yellowstone has a large volcanic system that includes a caldera, hydrothermal features, and ongoing seismic activity.",
    body: [
      "Scientists monitor earthquakes, ground deformation, gas, and hydrothermal activity. These measurements help characterize the system but do not indicate that a giant eruption is overdue.",
      "The popular word 'supervolcano' can exaggerate certainty about hazards. The U.S. Geological Survey reports that smaller eruptions and hydrothermal explosions are more likely than a caldera-forming event."
    ],
    sources: [{ author: "U.S. Geological Survey, Yellowstone Volcano Observatory", title: "Frequently Asked Questions About Yellowstone", edition: "USGS volcano information", location: "Eruption history, monitoring, and hazards", url: "https://www.usgs.gov/volcanoes/yellowstone/science/yellowstone-volcano-observatory" }]
  },
  {
    id: "EAR-CHICXULUB-IMPACT", house: "earth", kind: "Impact event",
    title: "The Chicxulub impact", aliases: ["Chicxulub crater", "K-Pg boundary", "asteroid impact"],
    evidence: "Well-supported finding: geological evidence links a large impact at Chicxulub with the end-Cretaceous mass extinction.",
    summary: "A large impact near the present-day Yucatán Peninsula occurred around the Cretaceous-Paleogene boundary about 66 million years ago.",
    body: [
      "The buried Chicxulub structure, impact-related materials, and the global boundary layer form a strong evidence chain. The impact caused environmental disruption associated with the extinction of many species, including non-avian dinosaurs.",
      "The impact was a major cause, but extinction patterns also involved longer-term environmental changes. It should not be described as the only factor without qualification."
    ],
    sources: [{ author: "Peter Schulte et al.", title: "The Chicxulub Asteroid Impact and Mass Extinction at the Cretaceous-Paleogene Boundary", edition: "Science 327 (2010), 1214-1218", location: "Evidence synthesis", url: "https://doi.org/10.1126/science.1177265" }]
  },
  {
    id: "EAR-EARTHQUAKE-MEASUREMENT", house: "earth", kind: "Geophysical process",
    title: "Earthquakes: magnitude and intensity", aliases: ["earthquake magnitude", "epicenter", "seismic waves"],
    evidence: "Well-supported finding: instruments measure seismic waves; magnitude and observed intensity describe different properties.",
    summary: "Earthquakes release energy that travels as seismic waves, while magnitude and intensity provide distinct ways to describe an event.",
    body: [
      "Magnitude estimates an earthquake's size from instrumental measurements. Intensity describes effects and shaking at particular places, which vary with distance, geology, buildings, and other conditions.",
      "The epicenter is the surface location above the earthquake's focus, where rupture begins. It is not necessarily the place that experiences the strongest shaking or damage."
    ],
    sources: [{ author: "U.S. Geological Survey", title: "Earthquake Hazards 101", edition: "USGS Earthquake Hazards Program", location: "Magnitude, intensity, and earthquake basics", url: "https://www.usgs.gov/programs/earthquake-hazards/earthquake-hazards-101" }]
  },
  {
    id: "EAR-EL-NINO", house: "earth", kind: "Climate pattern",
    title: "El Niño and La Niña", aliases: ["ENSO", "El Niño-Southern Oscillation", "La Niña"],
    evidence: "Well-supported finding: ENSO is a recurring ocean-atmosphere pattern with regional climate effects that vary by event.",
    summary: "El Niño and La Niña are opposite phases of the El Niño-Southern Oscillation, a pattern involving tropical Pacific ocean and atmosphere.",
    body: [
      "ENSO influences weather patterns in many regions, but its effects are not identical every time. Local outcomes also depend on season, geography, and other climate processes.",
      "An ENSO phase does not explain every storm, drought, or temperature record. Forecasts describe probabilities and should be interpreted with their time period and uncertainty."
    ],
    sources: [{ author: "National Oceanic and Atmospheric Administration", title: "El Niño and La Niña", edition: "NOAA education resource", location: "ENSO overview and climate patterns", url: "https://www.noaa.gov/education/resource-collections/weather-atmosphere/el-nino" }]
  },
  {
    id: "PHI-SOCRATIC-METHOD", house: "philosophy", kind: "Philosophical method",
    title: "Socratic questioning", aliases: ["Socratic method", "elenchus", "Socrates"],
    evidence: "Scholarly interpretation: dialogues portray questioning as a method, but scholars debate how closely literary Socrates reflects the historical person.",
    summary: "Socratic questioning tests definitions and beliefs by asking for reasons and examining whether answers remain consistent.",
    body: [
      "In several Platonic dialogues, Socrates questions interlocutors about concepts such as justice or virtue. The exchange can reveal assumptions or contradictions and prompt further inquiry.",
      "There is no one fixed classroom recipe called the Socratic method. Plato's dialogues are literary works, and the historical Socrates left no writings of his own."
    ],
    sources: [{ author: "Debra Nails", title: "Socrates", edition: "Stanford Encyclopedia of Philosophy", location: "Socratic method and the problem of sources", url: "https://plato.stanford.edu/entries/socrates/" }]
  },
  {
    id: "PHI-STOICISM", house: "philosophy", kind: "Philosophical school",
    title: "Stoicism", aliases: ["Stoic philosophy", "Stoics", "virtue ethics"],
    evidence: "Primary and scholarly evidence: ancient texts document a diverse school whose ideas changed across Greek and Roman periods.",
    summary: "Stoicism is an ancient philosophical tradition that treats virtue and reason as central to living well.",
    body: [
      "Stoic thinkers explored logic, physics, and ethics. In ethics, they distinguished what is within one's control from external circumstances and argued that virtue is essential to flourishing.",
      "Stoicism is not simply emotional suppression or indifference to other people. Ancient Stoics developed a complex account of emotion, community, and moral responsibility."
    ],
    sources: [{ author: "Stanford Encyclopedia of Philosophy", title: "Stoicism", edition: "Online reference entry", location: "Ethics and the Stoic school", url: "https://plato.stanford.edu/entries/stoicism/" }]
  },
  {
    id: "PHI-UTILITARIANISM", house: "philosophy", kind: "Ethical theory",
    title: "Utilitarianism", aliases: ["consequentialism", "Bentham", "Mill"],
    evidence: "Scholarly interpretation: utilitarianism names a family of ethical theories with differing accounts of value and consequences.",
    summary: "Utilitarian theories assess actions or rules by their consequences for well-being or other forms of value.",
    body: [
      "Classical utilitarian thinkers such as Jeremy Bentham and John Stuart Mill argued that moral choices should consider effects on everyone affected. Later versions differ about what counts as good and how it should be measured.",
      "The theory is not one simple instruction to maximize pleasure at any cost. Philosophers debate rights, fairness, uncertainty, and whether rules or individual actions should be evaluated."
    ],
    sources: [{ author: "Walter Sinnott-Armstrong", title: "Consequentialism", edition: "Stanford Encyclopedia of Philosophy", location: "Utilitarian theories and objections", url: "https://plato.stanford.edu/entries/consequentialism/" }]
  },
  {
    id: "PHI-KANT-MORAL-LAW", house: "philosophy", kind: "Ethical theory",
    title: "Kant's categorical imperative", aliases: ["categorical imperative", "Kantian ethics", "Immanuel Kant"],
    evidence: "Primary and scholarly evidence: Kant's texts set out the principle; its formulations and application are subjects of interpretation.",
    summary: "Kant's categorical imperative is a principle for testing whether a maxim can serve as a universal law and for respecting persons as ends.",
    body: [
      "In the Groundwork of the Metaphysics of Morals, Kant gives several formulations of the imperative. They connect moral obligation with rational agency and duties that do not depend only on desired outcomes.",
      "Philosophers disagree about how the formulations relate and how to apply them in hard cases. Popular summaries should not be mistaken for Kant's full argument."
    ],
    sources: [{ author: "Allen W. Wood", title: "Kant's Moral Philosophy", edition: "Stanford Encyclopedia of Philosophy", location: "Categorical imperative and formulations", url: "https://plato.stanford.edu/entries/kant-moral/" }]
  },
  {
    id: "PHI-SKEPTICISM", house: "philosophy", kind: "Epistemological position",
    title: "Philosophical skepticism", aliases: ["skepticism", "scepticism", "knowledge"],
    evidence: "Scholarly interpretation: skepticism includes several arguments and practices, not a single doctrine that denies all knowledge.",
    summary: "Philosophical skepticism questions whether, or how, people can know particular claims about the world.",
    body: [
      "Skeptical arguments test the grounds for belief, sometimes by imagining error, disagreement, or misleading appearances. They have influenced debates about perception and justification.",
      "Many philosophers use skeptical challenges to clarify what counts as evidence rather than concluding that nothing can be known. Different skeptical traditions make different claims."
    ],
    sources: [{ author: "Stanford Encyclopedia of Philosophy", title: "Skepticism", edition: "Online reference entry", location: "Ancient and modern skeptical arguments", url: "https://plato.stanford.edu/entries/skepticism/" }]
  },
  {
    id: "SCI-DNA-DOUBLE-HELIX", house: "science", kind: "Molecular biology",
    title: "The structure of DNA", aliases: ["DNA double helix", "Franklin and Gosling", "Watson and Crick"],
    evidence: "Well-supported finding: molecular and diffraction evidence established DNA's structure; the historical account includes multiple researchers' contributions.",
    summary: "DNA's double-helical structure explains how genetic information can be stored and copied through complementary strands.",
    body: [
      "The 1953 model proposed paired strands with specific bases and a repeating backbone. X-ray diffraction work by Rosalind Franklin and Raymond Gosling provided important evidence used in developing structural models.",
      "The history is not accurately told as the work of two people alone. Later molecular biology established how DNA functions in cells and refined understanding of its structure."
    ],
    sources: [
      { author: "James D. Watson and Francis H. C. Crick", title: "Molecular Structure of Nucleic Acids: A Structure for Deoxyribose Nucleic Acid", edition: "Nature 171 (1953), 737-738", location: "Original structural proposal", url: "https://doi.org/10.1038/171737a0" },
      { author: "Rosalind E. Franklin and Raymond G. Gosling", title: "Molecular Configuration in Sodium Thymonucleate", edition: "Nature 171 (1953), 740-741", location: "X-ray diffraction evidence", url: "https://doi.org/10.1038/171740a0" }
    ]
  },
  {
    id: "SCI-HELIOCENTRISM", house: "science", kind: "Astronomical model",
    title: "Heliocentric models of the solar system", aliases: ["heliocentrism", "Copernican model", "Earth's orbit"],
    evidence: "Well-supported finding: modern observations confirm planetary orbits around the Sun, while the historical transition involved evolving models and evidence.",
    summary: "Heliocentric models place the Sun near the centre of the planetary system and describe Earth as one of the orbiting planets.",
    body: [
      "Copernicus's 16th-century model reorganized planetary astronomy, while later work by Kepler, Galileo, and Newton transformed its mathematical and physical foundations.",
      "The modern solar system is not a set of perfect circles around a motionless Sun. The Sun also moves under the gravitational influence of other bodies."
    ],
    sources: [{ author: "Robert S. Westman", title: "Nicolaus Copernicus", edition: "Stanford Encyclopedia of Philosophy", location: "Copernican astronomy and its historical setting", url: "https://plato.stanford.edu/entries/copernicus/" }]
  },
  {
    id: "SCI-NATURAL-SELECTION", house: "science", kind: "Evolutionary mechanism",
    title: "Natural selection", aliases: ["evolution by natural selection", "Darwin", "adaptation"],
    evidence: "Well-supported finding: natural selection is supported by extensive evidence and is one mechanism of evolutionary change.",
    summary: "Natural selection occurs when heritable differences affect survival or reproduction, changing trait frequencies across generations.",
    body: [
      "The process does not plan ahead: individuals with heritable traits that lead to greater reproductive success in a particular environment tend to leave more descendants.",
      "Natural selection is not the only mechanism of evolution; mutation, genetic drift, and gene flow also matter. Evolutionary change does not imply a ladder toward greater complexity."
    ],
    sources: [{ author: "Charles Darwin", title: "On the Origin of Species", edition: "1st edition, John Murray, 1859", location: "Chapter IV, 'Natural Selection'", url: "https://www.gutenberg.org/ebooks/1228" }]
  },
  {
    id: "SCI-PERIODIC-TABLE", house: "science", kind: "Chemical classification",
    title: "The periodic table", aliases: ["periodic table of elements", "atomic number", "chemical elements"],
    evidence: "Well-supported finding: the modern periodic table organizes elements by atomic number and recurring chemical properties.",
    summary: "The periodic table arranges chemical elements so that recurring patterns in their properties become visible.",
    body: [
      "In the modern table, elements are ordered by atomic number, the number of protons in the nucleus. Rows and columns reflect recurring patterns in electron structure and chemistry.",
      "The table has a history of competing arrangements and predictions. It is a useful scientific model, not a claim that chemical properties repeat without exceptions."
    ],
    sources: [{ author: "International Union of Pure and Applied Chemistry", title: "Periodic Table of Elements", edition: "IUPAC official table", location: "Current element ordering and names", url: "https://iupac.org/what-we-do/periodic-table-of-elements/" }]
  },
  {
    id: "SCI-GERM-THEORY", house: "science", kind: "Scientific theory",
    title: "Germ theory of disease", aliases: ["germ theory", "microbes and disease", "Pasteur"],
    evidence: "Well-supported finding: microorganisms cause many infectious diseases; disease causes are broader than germs alone.",
    summary: "Germ theory explains how particular microorganisms can cause infectious diseases and spread under specific conditions.",
    body: [
      "Evidence developed through many researchers, clinical observations, experiments, and public-health practices. Different pathogens cause different illnesses and require different methods of prevention or treatment.",
      "Germ theory does not say that all disease is infectious or that exposure always leads to illness. Host factors, environment, and social conditions also shape health."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Germ theory", edition: "Encyclopaedia Britannica", location: "Historical development and scientific basis", url: "https://www.britannica.com/science/germ-theory" }]
  },
  {
    id: "TXT-GUTENBERG-BIBLE", house: "transmission", kind: "Printed book",
    title: "The Gutenberg Bible", aliases: ["Gutenberg Bible", "42-line Bible", "movable type"],
    evidence: "Primary evidence: surviving copies document early European printing with movable metal type; printing technologies also developed earlier in East Asia.",
    summary: "The Gutenberg Bible is among the earliest major books printed with movable metal type in Europe, around the mid-15th century.",
    body: [
      "Johannes Gutenberg's workshop combined press technology, prepared inks, and reusable type to produce multiple copies. Surviving copies vary in completeness and later additions.",
      "This was a major development in European book history, not the global invention of printing. Woodblock printing and movable-type technologies had earlier histories in East Asia."
    ],
    sources: [{ author: "Library of Congress", title: "The Gutenberg Bible", edition: "Bibles in the Library of Congress exhibition", location: "Printing history and surviving copies", url: "https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html" }]
  },
  {
    id: "TXT-CODEX-FORM", house: "transmission", kind: "Manuscript format",
    title: "The codex", aliases: ["codex", "manuscript book", "scroll and codex"],
    evidence: "Well-supported finding: surviving manuscripts document the gradual adoption of bound-leaf books alongside scrolls.",
    summary: "A codex is a book format made from leaves joined along one edge, distinct from a continuous scroll.",
    body: [
      "Codices made it possible to open a text at different points and use both sides of a leaf. The format became widespread in the Roman world and was adopted by early Christian communities.",
      "The transition was gradual, and scrolls continued in use for particular purposes. The format alone cannot identify a manuscript's audience or beliefs."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Codex", edition: "Encyclopaedia Britannica", location: "Book form and historical development", url: "https://www.britannica.com/topic/codex-book" }]
  },
  {
    id: "TXT-BAGHDAD-TRANSLATION", house: "transmission", kind: "Translation movement",
    title: "Translation and scholarship in Abbasid Baghdad", aliases: ["House of Wisdom", "Bayt al-Hikma", "Arabic translation movement"],
    evidence: "Scholarly interpretation: Arabic translation and scholarship are well documented, while popular descriptions of one institution's role can exceed the evidence.",
    summary: "During the Abbasid period, scholars in Baghdad translated and developed works from Greek, Persian, Syriac, and other traditions.",
    body: [
      "Translation took place through networks of patrons, scholars, and workshops. Arabic-speaking scholars also criticized, adapted, and extended material in fields such as medicine, mathematics, and astronomy.",
      "The phrase 'House of Wisdom' is often used broadly, but the scale and function of a single institution are debated. Knowledge transmission was not a one-way transfer from one civilization to another."
    ],
    sources: [{ author: "Dimitri Gutas", title: "Greek Thought, Arabic Culture: The Graeco-Arabic Translation Movement in Baghdad and Early 'Abbasid Society", edition: "Routledge ebook edition, 2012", location: "Translation movement and patronage", url: "https://doi.org/10.4324/9780203017432" }]
  },
  {
    id: "TXT-LIBRARY-ALEXANDRIA", house: "transmission", kind: "Ancient library",
    title: "The Library of Alexandria", aliases: ["Alexandrian Library", "Museum of Alexandria", "ancient libraries"],
    evidence: "Scholarly interpretation: ancient sources attest a major scholarly centre, while its organization and loss are not reducible to one documented fire.",
    summary: "The Library of Alexandria was part of a scholarly institution in Ptolemaic Egypt that collected texts and supported research.",
    body: [
      "Ancient accounts associate the library with the Mouseion and with efforts to gather and study works from across the Mediterranean. The size of its collection is uncertain.",
      "Stories that all its books disappeared in one single fire simplify a complex history. Different episodes, institutions, and later collections must be distinguished."
    ],
    sources: [{ author: "The Editors of Encyclopaedia Britannica", title: "Library of Alexandria", edition: "Encyclopaedia Britannica", location: "Institution, collection, and historical destruction narratives", url: "https://www.britannica.com/topic/Library-of-Alexandria" }]
  },
  {
    id: "TXT-ORAL-TRADITION", house: "transmission", kind: "Cultural transmission",
    title: "Oral traditions", aliases: ["oral history", "oral storytelling", "intangible heritage"],
    evidence: "Well-supported finding: oral traditions transmit knowledge through performance and memory; each tradition has its own practices and history.",
    summary: "Oral traditions include stories, songs, genealogies, and knowledge passed through spoken or performed forms.",
    body: [
      "Transmission can preserve, adapt, and reinterpret material across generations. Performance, audience, language, and community authority shape how a tradition is maintained.",
      "Oral knowledge is not simply an unreliable version of writing. Nor should one community's practice be generalized to all others; documentation should respect consent and cultural protocols."
    ],
    sources: [{ author: "UNESCO", title: "Oral traditions and expressions including language as a vehicle of the intangible cultural heritage", edition: "Convention for the Safeguarding of the Intangible Cultural Heritage", location: "Domain description", url: "https://ich.unesco.org/en/oral-traditions-00053" }]
  }
].map((record) => ({
  ...record,
  status: "draft - source references added; awaiting review",
  dates: [],
  sources: record.sources.map((source) => source.url
    ? { ...source, accessDate: "2026-12-14" }
    : { ...source }),
  related: [],
  revisions: [{
    rev: 1,
    date: "2026-12-14",
    change: "Created starter entry",
    reason: `Add a sourced introduction to the ${record.house} house.`
  }]
}));

window.LIBRARY_DATA.records = window.LIBRARY_DATA.records.concat(additionalKnowledge);
