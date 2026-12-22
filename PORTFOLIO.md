# TAK Operations — Repository Command Map

> The public repositories in `jpat-12`'s TAK (Team Awareness Kit) work: 15 repositories that share
> 6 systems. Only public repositories are listed.
>
> Interactive version: [`index.html`](index.html), live at <https://jpat-12.github.io/portfolio/>

---

## Shared systems

A repo rarely stands alone; most plug into one or more of these.

| System | What it is | Repos that touch it |
|---|---|---|
| **ArcGIS / Esri** | Feature Services, Survey123 and QuickCapture | QuickCapture, ImageFolderSync, TAK-Esri Integration, CoT Gen/Broadcast, TAK-ICONS |
| **TAK Server** | The Cursor-on-Target bus every client and integration speaks to | EFJohnson 5112, ImageFolderSync, WinTAK Template, TAK-Esri Integration, CoT Gen/Broadcast, infra-TAK, PluginSuite ICU, TeamAwearnessKit, Meshtastic Bridge, tak-cad |
| **CAP Ops** | Civil Air Patrol field use: incident icons, position reports, ground and air teams | QuickCapture, EFJohnson 5112, TAK-ICONS, CAP Incident Icons |
| **CloudTAK** | In-browser TAK client that web plugins extend | CloudTAK Plugin Dev |
| **Video** | Live tactical video (RTSP/RTMP/HLS) into the map | PluginSuite ICU |
| **Infrastructure** | Servers, installers, hardening and deployment | infra-TAK, TAKSERVER-INSTALL |

---

## Repositories by domain

*⑂ = upstream fork*

### ATAK plugins (Android / Java)
- **[QuickCapture](https://github.com/jpat-12/ATAK-Plugin-QuickCapture)** — ArcGIS QuickCapture button-grids in ATAK.
- **[EFJohnson 5112](https://github.com/jpat-12/ATAK-Plugin-EFJohnson)** — CoT over VHF P25 radio.

### WinTAK plugins (.NET / C#)
- **[ImageFolderSync](https://github.com/jpat-12/WinTAK-Plugin-ImageFolderSync)** — watches a folder for GPS photos and plots them as markers.
- ⑂ **[WinTAK Template](https://github.com/jpat-12/WinTAK-PluginTemplate)** — upstream MEF plugin template.

### CloudTAK / Web
- **[CloudTAK Plugin Dev](https://github.com/jpat-12/CloudTAK-Plugin-Development)** — guide and scaffold for CloudTAK plugins.

### Integrations
- **[TAK-Esri Integration](https://github.com/jpat-12/TeamAwearnessKit-Esri-Integration)** — Survey123 ⇄ TAK bridge (Node-RED, YouTube walkthrough).
- **[CoT Gen/Broadcast](https://github.com/jpat-12/CoT-Generation-Broadcast)** — *deprecated*, superseded by TAK-Esri Integration.

### Infrastructure and streaming
- ⑂ **[infra-TAK](https://github.com/jpat-12/infra-TAK)** — one-clone TAK Server + Authentik + TAK Portal + CloudTAK + MediaMTX + Node-RED.
- **[TAKSERVER-INSTALL](https://github.com/jpat-12/TAKSERVER-INSTALL)** — legacy CentOS 7 TAK Server installer.
- **[PluginSuite ICU](https://github.com/jpat-12/TAK-PluginSuite-ATAK_ICU)** — live-video suite for ATAK and WinTAK.

### Assets
- **[TAK-ICONS](https://github.com/jpat-12/TAK-ICONS)** — CAP incident and team-role icons.
- **[CAP Incident Icons](https://github.com/jpat-12/CAP-Incident_Icons)** — the original icon set.

### Docs
- **[TeamAwearnessKit](https://github.com/jpat-12/TeamAwearnessKit)** — TAK overview site.

### Upstream
- ⑂ **[Meshtastic Bridge](https://github.com/jpat-12/Mestastic-Tak-Bridge)** — Meshtastic devices in TAK through MQTT and Node-RED.
- ⑂ **[tak-cad](https://github.com/jpat-12/tak-cad)** — computer-aided dispatch plugin for ATAK.

---

## Status

| State | Count |
|---|---|
| Live | 6 |
| Active | 2 |
| Docs | 2 |
| Archive | 2 |
| Upstream | 3 |
