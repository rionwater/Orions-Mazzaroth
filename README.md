# The Library of the Human Cosmos

An offline, plain HTML/CSS/JavaScript reference library. No AI is used inside the project.

Open `index.html` by double-clicking it. It opens the welcome screen, and the
welcome screen can take you to `library.html`, the Library of the Human Cosmos.
Nothing needs installing or an internet connection.

The live site is also available through GitHub Pages:
https://rionwater.github.io/Orions-Mazzaroth/

The Library has five additional starter entries in each of its 11
non-astronomy knowledge houses, alongside the first entry in each house.
Non-astronomy entries are drafts with visible evidence notes and cited sources;
they are starting points for research, not a finished encyclopedia.

The Starter Star Map is at `star-map.html`. It lists the constellation regions
for all 88 IAU constellations, with 86 sourced star figures plotted from
J2000.0 positions. It links to the Library articles that exist so far; most
regions do not yet have Library records. The two regions without figures in the
current chart source remain listed and are identified in the interface. Data
sources and locally bundled historical constellation plates are attributed in
`SOURCES.md`. Modern charts and historical figures are shown separately; neither
is for navigation.

To push from iTerm2, run `./push-to-github.sh` from this folder. It uses your
existing Git/GitHub credentials, shows the authenticated GitHub CLI account when
available, and asks before staging, committing, or pushing. It never force-pushes
or stores credentials. If this folder is a ZIP copy, it can connect the folder
to the existing remote branch without overwriting the project files, then shows
the staged changes for review. The GitHub account used by Git must have write
access to the target repository.

Creator information and name variants are on `about.html`; `sitemap.xml` and
`robots.txt` help crawlers discover the static pages. Search engines may take
time to crawl new pages, and indexing or result placement is not guaranteed.

See `PROJECT_VISION.md` for the full brief.
