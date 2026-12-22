# jpat-12 — Project Constellation

An interactive map of my public work across the **TAK (Team Awareness Kit)** ecosystem: ATAK, WinTAK
and CloudTAK plugins, ArcGIS/Esri integrations, and streaming infrastructure, much of it built for
**Civil Air Patrol** search-and-rescue and disaster-response use.

### ▶ Live: **https://jpat-12.github.io/portfolio/**

![Animated constellation of repositories and the systems they share](preview.gif)

**Just want to look?** Open the link above. There is nothing to install. TAK is a family of map apps that
show a team where everyone is, and each dot on the map is one project built for it. Lines join projects that
share a system. Prefer reading? The same list is in [PORTFOLIO.md](PORTFOLIO.md).

**Want to run it yourself?** Download or clone this repo and open `index.html` in a browser.

Search or filter by category and status, drag the constellation, and pick any node for a dossier.
Only public repositories are listed.

- **`index.html`** — the interactive console (force-directed graph of the projects and their shared systems)
- **`PORTFOLIO.md`** — the same map in written form
- **`data/nodes.json`**, **`scripts/build-nodes.mjs`** — the node list and the script that builds both from it
- **`preview.gif`**, **`og-image.png`** — README preview and link-share image

Served as one self-contained page with no dependencies.

**Keyboard:** Tab to the map, then use the arrow keys to move between nodes, Enter to open one and Esc
to clear or close. **Text-only list** under Repositories shows everything without the map or cards.

## Adding or changing a node

The nodes are generated. Descriptions, status, tags and links come from the main site's project list
(`data/projects.json` in [TAK-Portfolio](https://github.com/jpat-12/TAK-Portfolio)), so change that
text there, not here.

This page and its source are public, so **add public repositories only**. Don't name private ones, not
even in a comment. Projects without a link in the main list are private and are left out.

1. In `data/nodes.json`, add a line. For a project on the main site, give its id from `projects.json`
   and what that list doesn't have:

   ```json
   {"id": "my-plugin", "n": "My Plugin", "cat": "ATAK Plugin", "plat": "Java", "hubs": ["tak", "cap"]}
   ```

   For any other public repository, leave out `id` and also give `st`, `tags`, `url` and `d`
   (description).

   | Field | Meaning |
   |---|---|
   | `n` | Name shown on the node |
   | `cat` | Category; reuse an existing one, or a new value adds a filter chip |
   | `plat` | Language or platform label |
   | `hubs` | Ids of the shared systems it links to, from the `HUBS` array in `index.html`; `[]` for none |
   | `st` | `live`, `active`, `plan`, `docs`, `arch` or `fork` |

2. Run `node scripts/build-nodes.mjs` (Node 18 or later, no installs). It rewrites the list in
   `index.html` and `PORTFOLIO.md`, and stops with a message if a system id is wrong or a project on the
   main site has no line here. `--check` only reports whether the page is out of date.
3. Open `index.html` in a browser and check that the node appears and its link works.
