# TAK Operations — Repository Command Map

> The full connected map of Jonathan's (`jpat-12`) tactical-awareness ecosystem — **46 repositories**,
> public + private + the `Illinois-Wing-Team-Awearness-Kit` org — in service of **Civil Air Patrol
> (Illinois Wing)** search-and-rescue and disaster-response operations.
>
> Companion interactive console: **`Repo-Constellation.html`**
> Full remote list pulled via GitHub CLI (`gh`) as `jpat-12` — public and private included.

---

## The big picture

Almost everything orbits **eight shared systems**. A repo rarely stands alone — it plugs into one or
more of these hubs, and that's what makes this a *suite* rather than a pile of plugins.

| Hub | What it is | Repos that touch it |
|---|---|---|
| **ArcGIS / Esri** | Feature Services, Survey123, QuickCapture, dashboards — the CAP data backbone | FieldTAK, FeatureLink, QuickCapture, DisplayConfig, EsriDashboard, TAK-Esri, ImageViewer, ImageFolderSync, TAK-ICONS, IEMA |
| **TAK Server** | The CoT bus every client and integration speaks to | nearly all plugins + infra |
| **CAP Ops** | Sorties, PLI, sit-reps, incident icons, ground & air teams | FieldTAK, StatusBoard, CommandTAK, EFJohnson, AirTAK, LPB, WMIRS-*, DailySitReps, grapheneOS |
| **WMIRS** | CAP's mission-management system (no official API → reverse-engineered) | WMIRS-Auth, ILWG-WMIRS, TACTICS-WMIRS, CommandTAK, DailySitReps |
| **TACTICS** | ILWG-ES mission-ops platform: *Tactical Awareness & Command Tracking for Integrated Civil Support* | TACTICS-Server, TACTICS-ATAK, TACTICS-WMIRS |
| **CloudTAK** | In-browser TAK client the CAP web plugins extend | StatusBoard, CommandTAK, CloudTAK-Plugin-Dev, EsriDashboard, CloudTAK (upstream) |
| **Video** | Live tactical video (RTSP/RTMP/HLS) into the map | VISTA, WinTAK-ICU, WinTAK VideoStream, ATAK VideoStreaming, PluginSuite-ICU |
| **Infrastructure** | Servers, installers, hardening, deployment | infra-TAK, VISTA, TACTICS-Server, ILWG-TAK-Impl, TAKSERVER-INSTALL, grapheneOS, TAK-Portal |

**Product lines worth naming:**
- **TACTICS** — a full web mission-ops system (server + ATAK client + WMIRS ingest) that replaces spreadsheet-based mission management for ILWG-ES.
- **ICU** — a live-video family spanning ATAK, WinTAK (plugin + standalone app), and VISTA's streaming backend.
- **WMIRS stack** — reverse-engineered CAP mission data (no official API) surfaced through **CommandTAK / CAP C3** inside CloudTAK.
- **FieldTAK** — the flagship operator front-end that bundles QuickCapture + FeatureLink + TAK-ICONS.

---

## Repositories by domain

*🔒 = private · ⑂ = upstream fork*

### ATAK Plugins (Android / Java)
- 🔒 **[FieldTAK CAP v2](https://github.com/jpat-12/ATAK-Plugin_FieldTAK_CAP-v2)** — flagship 5-tab CAP field plugin (icons, GeoChat, QuickCapture, CALTopo PLI).
- **[QuickCapture](https://github.com/jpat-12/ATAK-Plugin-QuickCapture)** `v1.5.0` — ArcGIS QuickCapture button-grids in ATAK.
- 🔒 **[FeatureLink](https://github.com/jpat-12/ATAK-Plugin_FeatureLink)** — ATAK ⇄ ArcGIS Feature Service bridge with PLI streaming.
- **[EFJohnson 5112](https://github.com/jpat-12/ATAK-Plugin_EFJohnson)** — CoT over VHF P25 radio (CAP2026408).
- 🔒 **[OpenAtlas (ATAK)](https://github.com/jpat-12/ATAK-Plugin_OpenAtlas)** — offline map-data / FedData plugin.
- 🔒 **[Lost Person Behavior](https://github.com/jpat-12/TAK-Plugin-LostPersonBehavior)** — search-area prediction from ISRID/Koester data (ATAK·WinTAK·CloudTAK).
- 🔒 **[TACTICS ATAK](https://github.com/jpat-12/TACTICS-ATAK_Plugin)** — field client for the TACTICS platform.
- 🔒 **[ATAK VideoStreaming](https://github.com/jpat-12/ATAK_VideoStreamingPlugin)** — early ATAK video plugin (ICU predecessor).
- 🔒 **[AirTAK / TAKFlight](https://github.com/jpat-12/ATAK-Plugin_AirTAK)** — staged flight-ops plugin plan *(planning)*.
- 🔒 **[IEMA-Data](https://github.com/jpat-12/ATAK-Plugin_IEMA-Data)** — Illinois EMA data integration *(planning)*.
- 🔒 **[HowToGuide](https://github.com/jpat-12/ATAK-Plugin_HowToGuide)** — TAK.gov TPC build-pipeline reference.

### WinTAK Plugins (.NET / C#)
- 🔒 **[WinTAK-ICU (App)](https://github.com/jpat-12/WinTAK-ICU_StandaloneApp)** — desktop video-streaming app, ported from OpenTAK_ICU.
- 🔒 **[WinTAK VideoStream](https://github.com/jpat-12/WinTAK_Plugin-VideoStream)** — in-map video plugin.
- 🔒 **[WinTAK OpenAtlas](https://github.com/jpat-12/WinTAK-Plugin_OpenAtlas)** — WinTAK port of OpenAtlas.
- **[ImageFolderSync](https://github.com/jpat-12/WinTAK_Plugin-ImageFolderSync)** — watches a folder for GPS photos, plots as markers.
- ⑂ **[WinTAK PluginTemplate](https://github.com/jpat-12/WinTAK-PluginTemplate)** — upstream MEF template.

### CloudTAK / Web
- 🔒 **[StatusBoard CAP](https://github.com/jpat-12/CloudTAK-Plugin_StatusBoard_CAP)** — live role-based mission board (replaces the shared Google Sheet).
- 🔒 **[CommandTAK — CAP C3](https://github.com/jpat-12/CloudTAK-Plugin_CommandTAK_CAP)** — live WMIRS (roster, sorties, logs, mission files) inside CloudTAK.
- **[CloudTAK Plugin Development](https://github.com/jpat-12/CloudTAK-Plugin_Development)** — guide + scaffold for CloudTAK plugins.
- **[FeatureLink DisplayConfig](https://jpat-12.github.io/FeatureLink-DisplayConfig/)** — web symbology/QR authoring for FeatureLink.
- 🔒 **[EsriDashboard Suite](https://github.com/jpat-12/TAK-PluginSuite-EsriDashboard)** — ArcGIS dashboards in the TAK client.

### Integrations & Backends
- **[TAK-Esri Integration](https://github.com/jpat-12/TeamAwearnessKit-Esri-Integration)** — Survey123 ⇄ TAK bridge (Node-RED, YouTube walkthrough).
- **[CoT Gen/Broadcast](https://github.com/jpat-12/CoT-Generation-Broadcast)** — *deprecated*, superseded by TAK-Esri.
- 🔒 **[TAK-SLACK](https://github.com/jpat-12/TAK-SLACK)** — TAK → Slack bridge.
- 🔒 **[WMIRS-Auth](https://github.com/jpat-12/WMIRS-Auth)** — CAP eServices + 2FA login / WMIRS mirror.
- 🔒 **[ILWG-WMIRS](https://github.com/jpat-12/ILWG-WMIRS)** — ILWG WMIRS interface.
- 🔒 **[TACTICS-WMIRS](https://github.com/jpat-12/TACTICS-WMIRS)** — WMIRS ingest for TACTICS.
- 🔒 **[DailySitReps](https://github.com/jpat-12/DailySitReps)** — automated situation reports *(planning)*.
- 🔒 **[CAP ImageViewer DL](https://github.com/jpat-12/CAP-ImageViewerDownload)** — bulk ArcGIS mission-imagery downloader.

### Infrastructure & Streaming
- 🔒 **[TACTICS Server](https://github.com/jpat-12/TACTICS-Server-Offline)** — web mission-ops system for ILWG-ES (offline-capable). Hub of the TACTICS line.
- ⑂ **[infra-TAK](https://github.com/jpat-12/infra-TAK)** — one-clone TAK Server + Authentik + Portal + CloudTAK + MediaMTX + Node-RED. The ILWG deployment.
- 🔒 **[VISTA Server](https://github.com/Illinois-Wing-Team-Awearness-Kit/VISTA_Server)** — authenticated HLS video for ILWG (MediaMTX + Flask), WebTAK-integrated. *(org)*
- 🔒 **[ILWG TAK Implementation](https://github.com/Illinois-Wing-Team-Awearness-Kit/IIllinoisWing-TAKImplementation)** — deployment config/notes. *(org)*
- **[TAKSERVER-INSTALL](https://github.com/jpat-12/TAKSERVER-INSTALL)** — legacy CentOS7 TAK Server installer.
- **[PluginSuite ICU](https://github.com/jpat-12/TAK-PluginSuite-ICU_VideoStreamer)** — ICU video suite (ATAK + WinTAK).
- 🔒 **[grapheneOS_cap](https://github.com/jpat-12/grapheneOS_cap)** — hardened Android for CAP field devices.

### Assets
- **[TAK-ICONS](https://github.com/jpat-12/TAK-ICONS)** — CAP incident + user iconsets.
- **[CAP Incident Icons](https://github.com/jpat-12/CAP-Incident_Icons)** — original icon set.

### Docs / Misc
- **[TeamAwearnessKit](https://github.com/jpat-12/TeamAwearnessKit)** — TAK overview site.
- **Arma3-Mods** *(local only)* — Arma 3 modding guide (unrelated side project).

### Upstream / Vendored forks
⑂ **[CloudTAK](https://github.com/jpat-12/CloudTAK)** (platform) · **[goatak](https://github.com/jpat-12/goatak)** · **[pytak](https://github.com/jpat-12/pytak)** · **[TAK-Portal](https://github.com/jpat-12/TAK-Portal)** · **[Meshtastic-Tak-Bridge](https://github.com/jpat-12/Mestastic-Tak-Bridge)** · **[tak-cad](https://github.com/jpat-12/tak-cad)**
*Other forks/legacy not mapped:* tak-ml, TAKServer-Installer, cloudtak-dispatcher-plugin, WinTAK_Simple_Usage_Plugin, centos-scripts, cypat, CyberPatriotScripts, auto-gpt-web, JARVIS.

---

## Project status & TODO

Rollup across the mapped portfolio:

| State | Count |
|---|---|
| 🟢 **Live** | 8 |
| 🟡 **Active** | 17 |
| 🔴 **Planning** | 3 |
| 📘 **Docs / Ref** | 5 |
| 🗄 **Archive** | 2 |
| ⑂ **Upstream** | 7 |

### Open tasks (from `AI Agents/tracker.db`)

| Priority | Task | Status | Due |
|---|---|---|---|
| 🔴 Critical | CAP TAK Classroom Training — Admin | Planning | 2026-06-30 |
| 🟠 High | QuickCapture 5.7 Zip | Review | 2026-07-01 |
| 🟠 High | StatusBoard: refresh TV view every 10s + write `.md` of next 40 improvements | Planning | — |
| 🟡 Medium | StatusBoard: read aloud new unit / "command" entries (delegated per person) | Planning | — |

---

*Generated from a full local + remote (`gh`) repo scan — open `Repo-Constellation.html` for the interactive constellation.*
