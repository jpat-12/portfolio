# jpat-12 — Project Constellation

An interactive map of my public work across the **TAK (Team Awareness Kit)** ecosystem: ATAK, WinTAK
and CloudTAK plugins, ArcGIS/Esri integrations, and streaming infrastructure, much of it built for
**Civil Air Patrol** search-and-rescue and disaster-response use.

### ▶ Live: **https://jpat-12.github.io/portfolio/**

![Animated constellation of repositories and the systems they share](preview.gif)

Search or filter by category and status, drag the constellation, and pick any node for a dossier.
Only public repositories are listed.

- **`index.html`** — the interactive console (force-directed graph of the projects and their shared systems)
- **`PORTFOLIO.md`** — the same map in written form
- **`preview.gif`**, **`og-image.png`** — README preview and link-share image

Built as a self-contained page: no build step, no dependencies.

**Keyboard:** Tab to the map, then use the arrow keys to move between nodes, Enter to open one and Esc
to clear or close. **Text-only list** under Repositories shows everything without the map or cards.

## Adding a node

This page and its source are public, so **add public repositories only**. Don't name private ones, not
even in a comment.

1. In `index.html`, add one line to the `REPOS` array:

   ```js
   {n:'My Plugin',cat:'ATAK Plugin',plat:'Java',st:'active',hubs:['tak','cap'],tags:['CoT'],url:J+'My-Repo',d:'One or two sentences.'},
   ```

   | Field | Meaning |
   |---|---|
   | `n` | Name shown on the node |
   | `cat` | Category; reuse an existing one, or a new value adds a filter chip |
   | `plat` | Language or platform label |
   | `st` | `live`, `active`, `plan`, `docs`, `arch` or `fork` |
   | `hubs` | Ids of the shared systems it links to, from the `HUBS` array; `[]` for none |
   | `tags` | Short labels, also searched |
   | `url` | Repository link; `J` is `https://github.com/jpat-12/` |
   | `d` | Description |

2. For a new shared system, add `{id, name, desc}` to `HUBS` first. An id in `hubs` that is not in
   `HUBS` breaks the page.
3. Add the repo to `PORTFOLIO.md` and update its counts. The page's own counts, filters and legend
   update themselves.
4. Open `index.html` in a browser and check that the node appears and its link works.
