# TAK Operations — Repository Command Map

> The public repositories in `jpat-12`'s TAK (Team Awareness Kit) work and the systems they share.
> Only public repositories are listed.
>
> Interactive version: [`index.html`](index.html), live at <https://jpat-12.github.io/portfolio/>

<!-- generated:start -->
**24 repositories, 6 shared systems.** ⑂ = upstream fork

## Shared systems

A repo rarely stands alone; most plug into one or more of these.

| System | Repos that touch it |
|---|---|
| **ArcGIS / Esri** | QuickCapture, ImageFolderSync, FeatureLink, TAK-Esri Integration, CoT Gen/Broadcast, TAK-ICONS |
| **TAK Server** | EFJohnson 5112, ImageFolderSync, WinTAK Template, PluginSuite ICU, FeatureLink, Aleph, WebTAK Channels, TAK-Esri Integration, CoT Gen/Broadcast, infra-TAK, TeamAwearnessKit, Meshtastic Bridge, tak-cad |
| **CAP Ops** | QuickCapture, EFJohnson 5112, WebTAK Video Viewer, WebTAK Channels, TAK-ICONS, CAP Incident Icons |
| **CloudTAK** | FeatureLink, Aleph, 3D Models, CloudTAK Plugin Dev |
| **Video** | PluginSuite ICU, WebTAK Video Viewer |
| **Infrastructure** | Aleph, infra-TAK, Authentik Migrator, Hosted ATAK Plugins, TAKSERVER-INSTALL |

## Repositories

### ATAK Plugin

- **[QuickCapture](https://github.com/jpat-12/ATAK-Plugin-QuickCapture)** (Active): Quick feature capture and sync to ArcGIS feature services from ATAK. QR-code project templates, photo attachments, CalTopo integration, and bidirectional ArcGIS sync with offline support.
- **[EFJohnson 5112](https://github.com/jpat-12/ATAK-Plugin-EFJohnson)** (Active): CoT transport over VHF P25 packet data using an EF Johnson 5112 as an RF modem. No cloud, no subscription: radio + Android is the whole system.
- **[Plugin UI Builder](https://github.com/jpat-12/TAK-Plugin-UI-Builder)** (Active): Drag-and-drop visual designer for ATAK plugin layouts. Generates valid Java/XML for DropDownReceiver dialogs and panels. No build step — deployed as a static GitHub Pages app.

### WinTAK Plugin

- **[ImageFolderSync](https://github.com/jpat-12/WinTAK-Plugin-ImageFolderSync)** (Active): WinTAK plugin that watches a folder for GPS-tagged photos and automatically plots them as map markers. Supports broadcast, targeted contacts, and DataSync mission feeds — with attachment links in the marker popup.
- ⑂ **[WinTAK Template](https://github.com/jpat-12/WinTAK-PluginTemplate)** (Upstream): Upstream MEF-based plugin template for WinTAK ≥ 4.9 — the reference scaffold for the WinTAK plugins here.

### Plugin Suite

- **[PluginSuite ICU](https://github.com/jpat-12/TAK-PluginSuite-ATAK_ICU)** (Active): Turns a TAK device's own camera into a live video source on the map, with no drone or external datalink. Two native implementations: ATAK-ICU (Java, Camera2 + hardware H.264, RTSP/RTMP/SRT transports) and WinTAK-ICU (C#, FFmpeg camera or screen share).
- **[FeatureLink](https://github.com/jpat-12/TAK-PluginSuite-FeatureLink)** (Active): Bidirectional bridge between Esri ArcGIS Feature Services and the TAK ecosystem. Pushes CoT to ArcGIS feature layers, writes PLI tracks back from feature layers to TAK. Full platform coverage: ATAK 5.6/5.7, WinTAK 5.6/5.7, CloudTAK, and TAK Portal.
- **[Aleph](https://github.com/jpat-12/TAK-PluginSuite-Aleph)** (Active): Draw a search area on any TAK client and receive an offline data package (imagery, DTED elevation, OSM street data) back as a mission package. Python service handles tile fetching and package assembly; ATAK, WinTAK, CloudTAK, and infra-TAK clients included.
- **[WMD Plotter](https://github.com/jpat-12/TAK-PluginSuite-WMD_Plotter)** (Active): ATAK and WinTAK plugins for WMD Plotter, a browser-based CBRN hazard modeling tool. Fetches the live KML hazard overlay — chemical plume, blast, radiation/RDD, BLEVE, dense gas, fire/smoke — and renders it directly on the TAK map with auto-refresh.

### CloudTAK / Web

- **[3D Models](https://github.com/jpat-12/CloudTAK-Plugin-3DModels)** (Active): Puts real glTF/GLB 3D models on the CloudTAK map with three.js inside a MapLibre custom layer, so models tilt, rotate and hide behind 3D terrain. Organizations host a model library; users can also open local files that never leave their browser.
- **[WebTAK Video Viewer](https://github.com/jpat-12/WebTAK-Plugin-VideoViewer)** (Active): Floating, resizable video windows for RTSP/RTSPS/SRT/RTMP/HLS feeds layered over the WebTAK map. Routes all streams through TAK Restreamer (MediaMTX) as HLS or WebRTC WHEP. Built for the ILWG CAP / VISTA stack.
- **[WebTAK Channels](https://github.com/jpat-12/WebTAK-Plugin-Channels)** (Active): Channel and group management plugin for WebTAK in the ILWG CAP / VISTA stack. Browse, join, and manage TAK channels directly from the WebTAK map interface.
- **[CloudTAK Plugin Dev](https://github.com/jpat-12/CloudTAK-Plugin-Development)** (Docs): Practical guide, API reference, and copy-paste scaffold for building CloudTAK plugins. Covers the web plugin (Vue 3 / TypeScript) and server route halves, verified against CloudTAK 13.14.1. Includes version-drift guidance.

### Integration

- **[TAK-Esri Integration](https://github.com/jpat-12/TeamAwearnessKit-Esri-Integration)** (Archive): Survey123 submissions become CoT on a TAK Server, and TAK unit and point messages are logged back to an ArcGIS Online feature layer. Node-RED flows, Ubuntu setup scripts and a YouTube walkthrough.
- **[CoT Gen/Broadcast](https://github.com/jpat-12/CoT-Generation-Broadcast)** (Archive): Deprecated CoT generator/broadcaster — superseded by the TAK-Esri Integration.

### Infrastructure

- **[infra-TAK](https://github.com/jpat-12/infra-TAK)** (Live): One-clone TAK-server infrastructure platform: TAK Server + Authentik + TAK Portal + CloudTAK + MediaMTX + Node-RED with automated LDAP/SSL/QR.
- **[Authentik Migrator](https://github.com/jpat-12/InfraTAK-Module-MigrateAuthentik)** (Active): infra-TAK module for migrating Authentik SSO configurations between versions or instances. Automates the transition of authentication flows, users, groups, and applications.
- **[Hosted ATAK Plugins](https://github.com/jpat-12/TAKPortal-Plugin-HostedATAKPlugins)** (Active): Shell installer that patches a TAK Portal checkout in-place to serve hosted ATAK plugins directly from the portal. Operators scan and install plugins from within ATAK without sideloading APKs.
- **[TAKSERVER-INSTALL](https://github.com/jpat-12/TAKSERVER-INSTALL)** (Archive): A CentOS7 auto-installer for TAK Server — an earlier bare-metal approach, now superseded by infra-TAK.

### Assets

- **[TAK-ICONS](https://github.com/jpat-12/TAK-ICONS)** (Live): CAP incident and team-role map icons for TAK clients.
- **[CAP Incident Icons](https://github.com/jpat-12/CAP-Incident_Icons)** (Live): The original CAP incident icon set — ancestor of TAK-ICONS.

### Docs

- **[TeamAwearnessKit](https://github.com/jpat-12/TeamAwearnessKit)** (Docs): A TAK overview / landing site.

### Upstream

- ⑂ **[Meshtastic Bridge](https://github.com/jpat-12/Mestastic-Tak-Bridge)** (Upstream): Upstream bridge showing Meshtastic devices in the TAK ecosystem via MQTT + Node-RED.
- ⑂ **[tak-cad](https://github.com/jpat-12/tak-cad)** (Upstream): Upstream ATAK plugin adding Computer-Aided Dispatch for public-safety operations.

## Status

| State | Count |
|---|---|
| Live | 3 |
| Active | 13 |
| Docs | 2 |
| Archive | 3 |
| Upstream | 3 |
<!-- generated:end -->
