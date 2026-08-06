# ResQVerse AI — Complete Professional Documentation Package
### Intelligent Disaster Response & Resource Coordination Platform
**Version 2.0 | Hackathon Edition**

---

# DELIVERABLE 1 — PRODUCT BLUEPRINT

## 1.1 Project Vision

ResQVerse AI is a **next-generation, AI-powered emergency response coordination platform** that bridges the gap between disaster victims and rescue authorities in real-time. The platform transforms the fragmented, radio-dependent disaster response ecosystem into a unified digital command layer where every citizen report is automatically triaged, prioritized, and routed to the correct rescue resource within seconds.

> *"From the moment a citizen sends an SOS, ResQVerse ensures the right team reaches the right person at the right time — intelligently, automatically, and at scale."*

---

## 1.2 Problem Statement

When disasters strike — floods, earthquakes, fires, building collapses — the existing emergency response infrastructure fails in four critical ways:

| Problem | Current Reality | Impact |
|---|---|---|
| **Communication Chaos** | Citizens call overwhelmed hotlines or post on social media | Reports are missed, duplicated, or delayed by hours |
| **Manual Triage** | Officers manually assess incoming reports by phone | High cognitive load, inconsistent prioritization, human error |
| **Resource Blindness** | Rescue teams have no real-time visibility of other teams or hospital capacity | Duplication of effort, wrong-destination transports |
| **Zero Accountability** | No audit trail of who did what and when | No learning, no improvement, no accountability |

ResQVerse AI eliminates all four failure points with an integrated digital platform.

---

## 1.3 Target Users

| Role | Who They Are | Core Need |
|---|---|---|
| **Citizen** | Disaster victim or bystander | Report emergency instantly, track rescue status |
| **Authority / Commander** | District Collector, NDRF Officer | See all incidents, prioritize, dispatch teams |
| **Rescue Team** | NDRF, SDRF, Fire Brigade, Coast Guard | Receive missions, navigate, update status |
| **Hospital Admin** | Emergency department manager | Broadcast real-time bed capacity |
| **Shelter Manager** | NGO, municipal shelter operator | Track evacuee count, request supplies |
| **System Admin** | Platform operator | Manage users, resources, system health |

**Secondary Users:** State Emergency Operations Center, NDMA, Media, Analytics teams

---

## 1.4 Goals

1. Reduce average incident response time from 45 minutes to under 10 minutes.
2. Eliminate duplicate reports through AI-powered semantic deduplication.
3. Automate triage with a multi-factor AI priority engine.
4. Provide real-time situational awareness to all stakeholders simultaneously.
5. Create a complete audit trail for post-disaster review and government compliance.
6. Scale to handle regional disasters with 10,000+ concurrent incident reports.

---

## 1.5 Functional Requirements

### FR-01: Citizen Module
- FR-01.1: Submit SOS with text description
- FR-01.2: Capture and transmit GPS coordinates
- FR-01.3: Upload images (JPG/PNG, max 5MB)
- FR-01.4: Record and submit voice (WAV/MP3, max 60s)
- FR-01.5: Track rescue status in real-time using incident ID
- FR-01.6: View activity timeline of assigned rescue team

### FR-02: AI Processing Module
- FR-02.1: Extract named entities from text (victims, injuries, hazards)
- FR-02.2: Transcribe voice to text via Whisper
- FR-02.3: Detect objects in images via YOLO (flood depth, people, vehicles)
- FR-02.4: Summarize incident with Gemini NLP
- FR-02.5: Calculate priority score (0–100) via decision tree engine
- FR-02.6: Detect semantic duplicates via sentence-transformer cosine similarity
- FR-02.7: Suggest appropriate resource type (Boat, Ambulance, FireTruck, Team)

### FR-03: Authority Command Center Module
- FR-03.1: Display live incident feed sorted by priority score
- FR-03.2: Show all incidents as pins on a real-time map
- FR-03.3: Display real-time dashboard statistics
- FR-03.4: Open incident detail panel with full AI summary
- FR-03.5: Advance incident through lifecycle stages
- FR-03.6: Dispatch rescue resources to incidents

### FR-04: Resource Management Module
- FR-04.1: Maintain fleet inventory (Boats, Ambulances, Fire Trucks, Teams)
- FR-04.2: Show real-time availability/deployed status
- FR-04.3: Assign resource to incident → auto-update incident to "Assigned"
- FR-04.4: Release resource → auto-return to Available

### FR-05: Hospital Module
- FR-05.1: Update total bed capacity and occupied count
- FR-05.2: Broadcast critical capacity alerts when ≥ 90% full

### FR-06: Shelter Module
- FR-06.1: Update total capacity and current occupancy
- FR-06.2: Alert command center when ≥ 90% full

### FR-07: Real-Time Communication
- FR-07.1: WebSocket connection for all active authority clients
- FR-07.2: Broadcast new SOS events to all connected dashboards
- FR-07.3: Graceful fallback to 10s polling on WS disconnect

### FR-08: Admin Module
- FR-08.1: View all incidents in sortable table
- FR-08.2: View and manage resource fleet
- FR-08.3: Access audit log of all actions

---

## 1.6 Non-Functional Requirements

| Category | Requirement | Target |
|---|---|---|
| Performance | SOS submission end-to-end latency | < 3 seconds |
| Performance | Dashboard load time | < 1.5 seconds |
| Availability | Platform uptime | 99.9% |
| Scalability | Concurrent SOS submissions | 10,000/minute |
| Security | Auth tokens | JWT + Firebase, 24h expiry |
| Security | Data encryption | TLS 1.3 in transit, AES-256 at rest |
| Accessibility | WCAG compliance | AA level |
| Mobile | Responsive breakpoints | 320px → 4K |

---

## 1.7 User Stories

**Citizen:**
- US-C01: As a flood victim, I want to report my emergency with one tap so rescue teams can find me.
- US-C02: As a bystander, I want to upload a photo so AI can assess severity.
- US-C03: As a victim, I want to track my rescue status so my family knows what's happening.
- US-C04: As a citizen, I want a tracking ID to check my incident's progress later.

**Authority:**
- US-A01: As a commander, I want incidents ranked by AI priority so I act on the most critical first.
- US-A02: As an officer, I want incidents on a live map to understand geographic distribution.
- US-A03: As an officer, I want to dispatch a rescue boat to an incident in one click.
- US-A04: As a commander, I want real-time stats to know the state of the operation at a glance.

**Hospital/Shelter:**
- US-H01: As a hospital admin, I want to update bed availability so rescue teams know where to transport patients.
- US-S01: As a shelter manager, I want to update occupancy so authorities know we're near capacity.

---

## 1.8 Business Rules

| Rule ID | Rule |
|---|---|
| BR-01 | SOS within 2km of existing report with >85% semantic similarity → flagged as duplicate |
| BR-02 | Incident involving a child (age < 12) → automatic +20 priority bonus |
| BR-03 | Incidents with score ≥ 80 → "Critical" — must appear at top of authority feed |
| BR-04 | A resource cannot be assigned to two incidents simultaneously |
| BR-05 | Hospital capacity ≥ 90% → red warning on command dashboard |
| BR-06 | All status changes logged in audit trail with actor, timestamp, old/new values |
| BR-07 | Incidents can only advance forward through the lifecycle |

---

## 1.9 Success Metrics

| Metric | Target |
|---|---|
| Average response time (report to dispatch) | < 10 minutes |
| Priority accuracy vs. human expert | ≥ 85% |
| Duplicate detection precision | ≥ 90% |
| Dashboard load time | < 1.5s |
| Resource utilization rate | ≥ 75% |

---

## 1.10 Future Scope

| Feature | Impact |
|---|---|
| Native mobile apps (iOS + Android) | Offline SOS via SMS fallback |
| Drone imagery ingestion | Aerial damage assessment |
| Predictive resource pre-positioning | ML model pre-deploys resources before peak |
| Multilingual voice SOS (22 Indian languages) | Rural accessibility |
| IoT sensor integration (water level gauges) | Automated flood alerts |
| WhatsApp SOS bot | Zero-app emergency reporting |
| NDMA government API integration | National-level data sharing |

---
---

# DELIVERABLE 2 — COMPLETE WEBSITE WORKFLOW

## 2.1 Master Platform Workflow

```
CITIZEN ENTERS CRISIS
         │
         ▼
LANDING PAGE → Role Selection → Authentication
[Citizen] [Authority] [Hospital] [Shelter] [Admin]
    │           │            │         │       │
    ▼           │            │         │       │
CREATE SOS      │            │         │       │
[Text/Voice/    │            │         │       │
 Image/GPS]     │            │         │       │
    │           │            │         │       │
    ▼           │            │         │       │
AI PIPELINE     │            │         │       │
[Whisper→       │            │         │       │
 Gemini→YOLO]   │            │         │       │
    │           │            │         │       │
    ▼           │            │         │       │
PRIORITY        │            │         │       │
SCORING         │            │         │       │
    │           │            │         │       │
    ▼           │            │         │       │
INCIDENT ───────┼────────────┼─────────┼───────┤
CREATED         │(WebSocket) │         │       │
    │           ▼            ▼         ▼       ▼
    │    DASHBOARD      BED CAPACITY  OCCUP. AUDIT
    │    UPDATES          UPDATE      UPDATE  LOG
    │           │
    │           ▼
    │    OFFICER REVIEWS → RESOURCE ASSIGNMENT → DISPATCH
    │           │
    │           ▼
    │    RESCUE TEAM → NAVIGATION → MISSION COMPLETE
    │           │
    └───────────┼──────────────────────────┐
                ▼                          ▼
          STATUS UPDATES            CITIZEN TRACKS
          [Assigned →               [See timeline]
           In Progress →
           Resolved →
           Closed]
                │
                ▼
          HOSPITAL/SHELTER COORDINATION
                │
                ▼
          INCIDENT CLOSED → ANALYTICS
```

---

## 2.2 Citizen Detailed Workflow

```
START
  │
  ▼ Open Website → Landing Page → Click "Citizen Portal"
  │
  ▼ Login / OTP (Firebase)
  │
  ▼ Citizen Dashboard
  │
  ▼ Click "Create SOS"
  │
  ├── Text: type description in textarea
  ├── Voice: tap mic → record up to 60s
  └── Image: choose from gallery or camera
  │
  ▼ GPS Capture
  ├── [Auto] Browser Geolocation API → lat/lng
  └── [Manual] Drop pin on map
  │
  ▼ Preview SOS → Submit
  │
  ▼ Backend: Duplicate Check → AI Pipeline → Priority Engine
  │
  ├── [Duplicate] → "Already reported nearby" message → END
  └── [Unique] → Incident created
  │
  ▼ Success Screen → Tracking ID displayed
  │
  ▼ WebSocket → Authority Dashboard updates instantly
  │
  ▼ Citizen tracks status via ID → sees timeline updates
  │
  ▼ Incident Resolved → Push notification → Feedback form
  │
  END
```

---

## 2.3 Authority Detailed Workflow

```
START
  │
  ▼ Login → Authority credentials → Command Center loads
  │
  ├── Stat Cards (Critical, In Progress, Teams Deployed, Hospitals)
  ├── Live Tactical Map (dark Carto basemap, colored pins)
  ├── Priority Bar Chart (Critical/High/Medium counts)
  └── SOS Feed (sorted by AI score, real-time via WS)
  │
  ▼ New Incident Appears (WebSocket push or 10s poll)
  │
  ▼ Click Incident Card → Detail Panel slides in
  ├── Full description (quoted)
  ├── GPS coordinates
  ├── AI Summary (entities: victims, injuries, hazards)
  ├── Priority Score + Level badge
  └── Lifecycle stepper (Pending → ... → Closed)
  │
  ▼ Switch to "Resources" Tab
  │
  ▼ Select Available Resource → Click "Dispatch"
  │  PUT /api/resources/{id}/assign → incident status → "Assigned"
  │
  ▼ Monitor map + feed for team progress
  │
  ▼ Advance status: In Progress → Resolved → Closed
  │
  ▼ Release resource → Available pool restored
  │
  END
```

---
---

# DELIVERABLE 3 — COMPLETE SCREEN FLOW

## 3.1 All Screens

```
PUBLIC
├── /                 Landing Page (role selector)
├── /login            Authority / Admin Login
└── /register         New User Registration

CITIZEN
├── /citizen          SOS Form + Status Tracker
└── /citizen/history  Past SOS submissions

AUTHORITY
├── /authority        Command Center (map + feed + resources)
└── /authority/reports Analytics & Reports

HOSPITAL
└── /hospital         Bed Capacity Terminal

SHELTER
└── /shelter          Occupancy Terminal

ADMIN
├── /admin            Admin Dashboard
├── /admin/users      User Management
├── /admin/resources  Fleet Management
├── /admin/incidents  Incident Log
└── /admin/audit      Audit Trail
```

## 3.2 Screen Flow by Role

### Citizen
```
/ → /citizen
      ├── SOS Form → GPS → Media → Submit → Success (tracking ID)
      └── Tracker → Paste ID → Status Card → Timeline
```

### Authority
```
/ → /login → /authority
      ├── Stat Cards (live)
      ├── Tactical Map → pin click → Detail Panel
      ├── SOS Feed → card click → Detail Panel
      │     └── Advance Status Button
      └── Resources Tab → Dispatch / Release
```

### Hospital
```
/ → /login → /hospital
      └── Adjust Capacity → Adjust Occupied → Sync
```

### Shelter
```
/ → /login → /shelter
      └── Adjust Capacity → Adjust Occupied → Sync
```

### Admin
```
/ → /admin
      ├── System Stats
      ├── Resource Fleet Table
      └── Incident Log (all statuses)
```

---
---

# DELIVERABLE 4 — COMPLETE UI FLOW

## 4.1 Citizen UI Flow

```
Landing Page [/]
  │ Click "Citizen Portal"
  ▼
Citizen Dashboard [/citizen]
  │
  SECTION A — SOS FORM
  │
  ├── Textarea: "Describe emergency..." (required, min 10 chars)
  │
  ├── [Button: Get GPS Location]
  │     → navigator.geolocation.getCurrentPosition()
  │     → Green tick + coordinates displayed
  │     → Error toast if denied
  │
  ├── Photo Upload Zone (dashed border)
  │     → Click → file picker → JPG/PNG
  │     → Preview thumbnail on success
  │
  ├── Voice Upload Zone (dashed border)
  │     → Click → file picker → MP3/WAV
  │     → Filename shown on success
  │
  └── [Button: SEND SOS NOW] (red glow, pulsing)
        → Disabled until GPS captured
        → "Transmitting..." spinner on submit
        → Success screen on complete

  SUCCESS SCREEN
  ├── Green checkmark animation
  ├── Incident ID (copyable via clipboard API)
  ├── [Track This Incident] → scroll to tracker
  └── [Submit Another] → reset form

  SECTION B — STATUS TRACKER
  │
  ├── Input: "Paste Incident ID..."
  ├── [Button: Track] → GET /api/sos/{id}
  │
  └── Result
        ├── Status badge (color-coded by priority)
        ├── Description preview (quoted)
        └── Timeline (icon + label + timestamp per entry)
```

## 4.2 Authority UI Flow

```
Command Center [/authority]
  │
  HEADER
  ├── [Logo + COMMAND CENTER] left
  └── [● LIVE NETWORK ACTIVE] right (pulsing green badge)

  STAT CARDS ROW (4 cards)
  ├── 🔴 Critical: N (pulsing icon)
  ├── 🟠 In Progress: N (with "N pending" sub-label)
  ├── 🔵 Teams Deployed: N (with "N available" sub-label)
  └── 🟣 Hospitals Near Capacity: N

  MAIN GRID (2/3 left + 1/3 right)

  LEFT COLUMN
  ├── TACTICAL MAP (420px height)
  │   ├── Carto Dark Matter basemap
  │   ├── Red pins = Critical, Orange = High, Yellow = Medium
  │   ├── Click pin → selects incident in feed
  │   └── Navigation controls (zoom, compass)
  │
  └── PRIORITY CHART (260px height)
        ├── Bar chart: Critical / High / Medium counts
        ├── Dark recharts theme, colored bars
        └── Tooltip on hover

  RIGHT COLUMN (full height glass panel)
  ├── TAB: [SOS FEED (N)] | [RESOURCES (N avail)]
  │
  ├── SOS FEED TAB
  │   └── Incident Cards (priority-sorted)
  │         ├── [Priority Badge] [Status chip] [Timestamp]
  │         ├── "Description excerpt..." (2-line clamp)
  │         └── Click → Detail Panel opens
  │
  └── RESOURCES TAB
        ├── "Selected incident: #HASH. Click Dispatch." (blue hint)
        └── Resource Cards
              ├── [Type Icon] [Name] [Location] [Status]
              └── [DISPATCH btn] or [Release btn]

  INCIDENT DETAIL PANEL (fixed right overlay)
  ├── Priority badge + score + incident hash
  ├── [X close button]
  ├── Citizen report (quoted blockquote)
  ├── GPS coordinates row
  ├── AI Analysis card (blue tint)
  │   └── Key-value pairs: victims, injuries, flood_depth, urgency
  ├── Lifecycle Stepper
  │   ├── [✓ Pending] → [✓ Assigned] → [● In Progress] → [Resolved] → [Closed]
  │   └── Connecting lines (green = done, grey = future)
  └── [ADVANCE TO: Next Status] button (blue glow)
        → Shows spinner on loading
        → Stepper updates on success
```

---
---

# DELIVERABLE 5 — PAGE-BY-PAGE DESIGN SPECIFICATION

## 5.1 Landing Page (/)

### Layout
```
┌────────────────────────────────────────────────────────┐
│  ● Live Tactical Network Active                        │ ← Badge
├────────────────────────────────────────────────────────┤
│                                                        │
│           ResQVerse  AI                                │ ← H1, neon text
│   Next-generation intelligent disaster response...     │ ← Subtitle
│                                                        │
├────────────────────────────────────────────────────────┤
│  [Citizen Portal]     [Command Center]                 │ ← 2-col grid
│  [Hospitals]          [Shelters]                       │
│  [Admin Panel]  (spans full width)                     │
├────────────────────────────────────────────────────────┤
│  Secure Authority Login · Admin Panel                  │ ← Footer
└────────────────────────────────────────────────────────┘
```

**Styling:**
- Background: `bg-slate-950` + two ambient radial blurs (blue left, red right)
- Cards: `backdrop-blur-xl bg-white/5 border border-white/10`
- Hover: `hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(x,x,x,0.3)]`
- Ghost icon: `opacity-5`, scales on hover to `opacity-10`
- Chevron arrow: fades in on card hover

**Animations:**
- Badge pulsing dot: `animate-ping`
- Background glows: `animate-pulse` with staggered delays
- Card hover lift: `transition-transform duration-300`

---

## 5.2 Citizen Portal (/citizen)

### SOS Form Component
| Element | Validation | State | API |
|---|---|---|---|
| Description textarea | Required, min 10 chars | `description` | — |
| GPS button | Required before submit | `location` state | `navigator.geolocation` |
| Photo upload | JPG/PNG, max 5MB | `imageFile` state | Firebase Storage |
| Voice upload | MP3/WAV, max 60s | `voiceFile` state | Firebase Storage |
| Submit button | Disabled until GPS set | `status` state | `POST /api/sos/` |

**Error States:**
- GPS denied: amber toast "Enable location in browser settings"
- Duplicate: amber banner "Similar incident already reported"
- Network error: red banner "Backend unavailable"
- Success: full-page success overlay with tracking ID

### Status Tracker Component
| Element | State | API |
|---|---|---|
| ID input | `trackId` | — |
| Track button | `trackLoading` | `GET /api/sos/{id}` |
| Status card | `trackedIncident` | — |
| Timeline | `trackedIncident.timeline` | — |

---

## 5.3 Command Center (/authority)

### Component State Map
| Component | State Source | Updates Via |
|---|---|---|
| Stat Cards | `getDashboardStats()` | 10s poll + WS |
| Tactical Map | `useIncidentStore.incidents` | Zustand |
| Priority Chart | Derived from incidents | Recharts |
| SOS Feed | `useIncidentStore.incidents` | Zustand + WS |
| Resources Panel | `getResources()` | On tab + after action |
| Detail Panel | `useIncidentStore.selectedIncident` | Card click |

**Interaction Details:**
- Incident card click → `setSelectedIncident(incident)` → panel opens
- Map pin click → same as card click
- Dispatch button → spinner → success → `loadAll()` refresh
- Status advance button → optimistic UI update → API call → confirm

---

## 5.4 Hospital Terminal (/hospital)

| Element | Logic | API |
|---|---|---|
| Total Capacity stepper | Min 1, Max 9999 | PUT on sync |
| Occupied Beds stepper | Min 0, Max = capacity | PUT on sync |
| Occupancy progress bar | (occupied/capacity) × 100% | — |
| Color logic | Green < 90%, Red ≥ 90% | — |
| Neon glow | CSS shadow when critical | — |
| Sync button | idle → saving → saved (3s) | `PUT /api/hospital/{id}` |

---
---

# DELIVERABLE 6 — COMPLETE BACKEND WORKFLOW

```
CLIENT REQUEST (HTTPS)
        │
        ▼
FASTAPI GATEWAY (main.py)
  ├── CORS Middleware
  ├── Request Validation (Pydantic)
  └── Route Matching
        │
  ┌─────┼──────────────────┬──────────────────┬──────────────┐
  │     │                  │                  │              │
  ▼     ▼                  ▼                  ▼              ▼
/sos /dashboard         /resources         /hospital      /ws
  │        │                │               /shelter
  ▼        ▼                ▼                  │
DUPLICATE  ANALYTICS     RESOURCE           CAPACITY
CHECK      SERVICE       ASSIGN             UPDATE
  │        │             │                  │
  ▼        ▼             ▼                  ▼
AI      COUNT          UPDATE            UPDATE
PIPELINE QUERIES       resource          hospital/
  │        │           status            shelter
  ▼        ▼             │               record
PRIORITY RETURN         │                  │
ENGINE  STATS           ▼                  │
  │                   UPDATE              │
  ▼                   incident            │
SQLAlchemy ORM ←──────────────────────────┘
INSERT/UPDATE/SELECT
        │
        ▼
db.commit()
        │
        ▼
WebSocket Broadcast (if needed)
manager.broadcast({type, payload})
        │
        ▼
HTTP Response (JSON)
```

---
---

# DELIVERABLE 7 — AI WORKFLOW

```
CITIZEN INPUT
      │
      ├─── TEXT ───────────────────────────────────────────────┐
      │                                                         │
      ├─── VOICE ──► Whisper STT ──► Transcript ──────────────►│
      │                                                         │
      └─── IMAGE ──► YOLO v11 ──────────────────────────────┐  │
                      │                                       │  │
                      ├── Flood Detection [low/medium/high]  │  │
                      ├── People Detection [count]           │  │
                      ├── Vehicle/Road Blocked [bool]        │  │
                      └── Structural Damage [bool]           │  │
                                                             │  │
                     IMAGE ANALYSIS DICT ────────────────────┘  │
                                                                 │
                              TEXT ◄──────────────────────────────┘
                                │
                                ▼
                ┌─────────────────────────────────┐
                │         GEMINI NLP               │
                │  Extract:                        │
                │  victims: int                    │
                │  children: bool                  │
                │  elderly: bool                   │
                │  injuries: mild/severe           │
                │  flood_depth: low/med/high       │
                │  fire: bool                      │
                │  medical_emergency: bool         │
                │  urgency: low/med/high           │
                └──────────────┬──────────────────┘
                               │
                               ▼
                ┌─────────────────────────────────┐
                │       PRIORITY ENGINE            │
                │                                  │
                │  BASE = 10                       │
                │  + children        → +20         │
                │  + elderly         → +15         │
                │  + severe injuries → +25         │
                │  + medical_emerg   → +30         │
                │  + high flood      → +25         │
                │  + medium flood    → +15         │
                │  + fire            → +20         │
                │  + high urgency    → +15         │
                │  + multiple victims → +10        │
                │                                  │
                │  ≥ 80 → CRITICAL                 │
                │  60-79 → HIGH                    │
                │  40-59 → MEDIUM                  │
                │  < 40  → LOW                     │
                └──────────────┬──────────────────┘
                               │
                               ▼
                ┌─────────────────────────────────┐
                │    DUPLICATE DETECTION           │
                │                                  │
                │  Sentence-Transformer Encode     │
                │  Cosine Similarity vs recent 10  │
                │                                  │
                │  > 0.85 → DUPLICATE → reject     │
                │  ≤ 0.85 → UNIQUE → proceed       │
                └──────────────┬──────────────────┘
                               │
                               ▼
                     INCIDENT STORED + WS BROADCAST
```

---
---

# DELIVERABLE 8 — DATABASE WORKFLOW

## 8.1 Schema

```
USERS
├── id: VARCHAR PK (UUID)
├── email: VARCHAR UNIQUE
├── phone: VARCHAR UNIQUE
├── role: VARCHAR (citizen/authority/hospital/shelter/admin)
└── firebase_uid: VARCHAR UNIQUE
        │ 1:N
        ▼
INCIDENTS
├── id: VARCHAR PK (UUID)
├── reporter_id: VARCHAR FK → users.id
├── lat: FLOAT
├── lng: FLOAT (GIST INDEX for PostGIS)
├── description: TEXT
├── media_urls: JSON
├── priority_score: INTEGER (BTREE INDEX DESC)
├── priority_level: VARCHAR (BTREE INDEX)
├── status: VARCHAR (BTREE INDEX)
├── ai_summary: JSON
├── created_at: TIMESTAMPTZ (BTREE INDEX DESC)
└── updated_at: TIMESTAMPTZ
        │ 1:N
        ▼
AUDIT_LOGS
├── id: VARCHAR PK (UUID)
├── incident_id: VARCHAR FK → incidents.id (BTREE INDEX)
├── changed_by: VARCHAR
├── action: VARCHAR
├── old_value: VARCHAR
├── new_value: VARCHAR
└── created_at: TIMESTAMPTZ

RESOURCES
├── id: VARCHAR PK (UUID)
├── name: VARCHAR
├── type: VARCHAR (Boat/Ambulance/FireTruck/RescueTeam)
├── status: VARCHAR (Available/Deployed/Offline) (BTREE INDEX)
├── assigned_incident_id: VARCHAR FK → incidents.id (NULLABLE)
└── location_name: VARCHAR

HOSPITALS
├── id: VARCHAR PK
├── name: VARCHAR
├── capacity: INTEGER
└── occupied: INTEGER

SHELTERS
├── id: VARCHAR PK
├── name: VARCHAR
├── capacity: INTEGER
└── occupied: INTEGER
```

## 8.2 Indexes Summary

| Table | Column | Index Type | Purpose |
|---|---|---|---|
| incidents | priority_score | BTREE DESC | Feed sort |
| incidents | status | BTREE | Status filter |
| incidents | lat, lng | GIST | Spatial proximity |
| resources | status | BTREE | Available filter |
| audit_logs | incident_id | BTREE | Timeline lookup |

---
---

# DELIVERABLE 9 — API WORKFLOW

## 9.1 Complete Endpoint Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/sos/` | Citizen | Submit emergency SOS |
| GET | `/api/sos/` | Authority | All incidents (priority sorted) |
| GET | `/api/sos/{id}` | Public | Single incident + timeline |
| PUT | `/api/sos/{id}/status` | Authority | Advance lifecycle status |
| GET | `/api/dashboard/stats` | Authority | Live aggregate statistics |
| GET | `/api/resources/` | Authority | List all resources |
| POST | `/api/resources/` | Admin | Create resource |
| PUT | `/api/resources/{id}/assign` | Authority | Assign to incident |
| PUT | `/api/resources/{id}/release` | Authority | Release to pool |
| GET | `/api/hospital/` | Public | Hospital capacity list |
| PUT | `/api/hospital/{id}` | Hospital | Update capacity/occupied |
| GET | `/api/shelter/` | Public | Shelter capacity list |
| PUT | `/api/shelter/{id}` | Shelter | Update capacity/occupied |
| WS | `/api/ws` | Authority | Real-time event stream |

## 9.2 POST /api/sos/ — Detailed Flow

```
REQUEST: POST /api/sos/
Body:
{
  "description": "Flood water rising. 3 people trapped...",
  "lat": 13.0827,
  "lng": 80.2707,
  "media_urls": ["https://storage.firebase.com/..."]
}
    │
    ▼
PYDANTIC VALIDATION
  description: str (required)
  lat, lng: float (required)
  media_urls: list[str] (optional)
    │
    ▼
DUPLICATE CHECK
  last_10 = db.query(Incident).limit(10).all()
  texts = [i.description for i in last_10]
  similarity(new_text, texts) > 0.85?
  ├── YES → { "status": "duplicate" }  HTTP 200 → STOP
  └── NO  → Continue
    │
    ▼
AI PIPELINE (async)
  ai_summary = await extract_entities_mock(description)
  image_result = await analyze_image_mock(media_url)
  score, level = calculate_priority(ai_summary, image_result)
    │
    ▼
DATABASE
  INSERT incidents (description, lat, lng, media_urls,
                    priority_score=score, priority_level=level,
                    ai_summary=ai_summary, status="Pending")
  INSERT audit_logs (incident_id, action="incident_created",
                     new_value="Pending")
  db.commit()
    │
    ▼
WEBSOCKET BROADCAST
  manager.broadcast({
    "type": "new_incident",
    "payload": { "incident_id": incident.id, "priority_level": level }
  })
    │
    ▼
RESPONSE HTTP 200
{
  "status": "success",
  "incident_id": "550e8400-e29b-41d4-a716-446655440000",
  "priority_level": "Critical",
  "priority_score": 87
}
```

---
---

# DELIVERABLE 10 — REAL-TIME WORKFLOW

## 10.1 WebSocket Architecture

```
FASTAPI: ConnectionManager
  active_connections: List[WebSocket] = []
  │
  ├── connect(ws)    → append to list → accept
  ├── disconnect(ws) → remove from list
  └── broadcast(msg) → json.dumps → send_text to each
                     → remove dead connections

EVENTS:
  ┌────────────────────────────────────────────────┐
  │ Type                │ Trigger                  │
  ├─────────────────────┼──────────────────────────┤
  │ new_incident        │ POST /api/sos/ success   │
  │ status_changed      │ PUT /api/sos/{id}/status │
  │ resource_assigned   │ PUT /api/resources assign│
  └────────────────────────────────────────────────┘

CLIENT (websocket.ts):
  connectWebSocket()
  ├── socket.onopen  → log "Connected"
  ├── socket.onmessage → handleMessage()
  │     ├── "new_incident"    → fetchIncidents()
  │     ├── "status_changed"  → updateIncidentStatus(id, status)
  │     └── "resource_assigned" → fetchIncidents() + getResources()
  └── socket.onclose → reconnect after 5s
                     → polling fallback: setInterval(loadAll, 10000)
```

## 10.2 Complete Real-Time Flow

```
CITIZEN submits SOS at /citizen
        │
        ▼ POST /api/sos/
        │
        ▼ AI Pipeline (~200ms)
        │
        ▼ Incident saved to DB
        │
        ▼ manager.broadcast({ type: "new_incident", ... })
        │
        ▼ (WebSocket pushes to all authority clients)
        │
        ▼ handleMessage() → fetchIncidents()
        │
        ▼ Zustand store updates
        │
        ▼ React re-renders:
          - New card at top of SOS Feed
          - New pin on Tactical Map
          - Stat card Critical count +1
        │
        ▼ Officer clicks card → Detail Panel
        │
        ▼ Dispatches resource → PUT /api/resources/{id}/assign
        │
        ▼ Incident status → "Assigned"
        │
        ▼ WS broadcasts "status_changed"
        │
        ▼ Citizen tracker refreshes → "Team Assigned" label appears
        │
        ▼ Officer advances → "In Progress" → "Resolved" → "Closed"
        │
        ▼ Each advance pushes WS event → citizen sees live updates
```

---
---

# DELIVERABLE 11 — DEPLOYMENT WORKFLOW

## 11.1 Infrastructure Architecture

```
DEVELOPER
    │
    ▼ git push origin main
    │
    ▼ GitHub Actions CI/CD
    ├── npm run build (Next.js)
    ├── ruff check (Python linting)
    └── pytest (backend tests)
    │
    ├──────────────────────────────────────────────┐
    ▼                                              ▼
VERCEL (Frontend)                        RENDER (Backend)
├── Auto-deploy on push                  ├── Auto-deploy on push
├── Next.js build optimization          ├── Python 3.11 runtime
├── Edge CDN (global)                   ├── Uvicorn + Gunicorn
├── Env vars:                           ├── Env vars:
│   NEXT_PUBLIC_API_URL                 │   DATABASE_URL
│   NEXT_PUBLIC_WS_URL                 │   FIREBASE_CREDENTIALS
└── resqverse.vercel.app                └── api.resqverse.onrender.com
                                              │
                                              ▼
                                       SUPABASE (PostgreSQL + PostGIS)
                                       ├── Managed PostgreSQL 15
                                       ├── PostGIS extension
                                       ├── PgBouncer connection pooling
                                       └── Row-level security policies
                                              │
                                              ▼
                                       FIREBASE
                                       ├── Authentication (OTP)
                                       └── Storage (media files)
```

## 11.2 Environment Variables

| Variable | Location | Value |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Vercel | `https://api.resqverse.onrender.com` |
| `NEXT_PUBLIC_WS_URL` | Vercel | `wss://api.resqverse.onrender.com` |
| `DATABASE_URL` | Render | Supabase connection string |
| `FIREBASE_CREDENTIALS` | Render | Base64 service account JSON |

---
---

# DELIVERABLE 12 — IMPLEMENTATION ROADMAP

## 12.1 Development Timeline (5-Day Hackathon)

| Day | Morning | Afternoon | Deliverable |
|---|---|---|---|
| **Day 1** | Architecture, DB schema, FastAPI + Next.js skeleton | Auth, User model, SOS API | Working SOS submission |
| **Day 2** | AI pipeline (entities, priority, dedup) | Command Center (map, feed, WebSocket) | Live AI dashboard |
| **Day 3** | Hospital, Shelter, Resources APIs | Resource dispatch UI | Coordination modules |
| **Day 4** | UI polish (dark mode, glassmorphism, animations) | Admin panel, audit log, detail panel | Premium full feature set |
| **Day 5** | Deploy to Vercel + Render, seed data | Demo rehearsal (3 full runs) | **Live Production** |

## 12.2 Testing Checklist

- [ ] POST /api/sos/ creates incident and broadcasts via WebSocket
- [ ] Duplicate SOS is rejected correctly
- [ ] PUT /api/sos/{id}/status updates lifecycle state
- [ ] GET /api/dashboard/stats returns accurate counts
- [ ] Resource assignment flow works end-to-end
- [ ] IncidentDetailPanel opens and closes correctly
- [ ] Citizen status tracker shows live timeline
- [ ] Hospital capacity updates appear on command center
- [ ] Map pins appear at correct GPS coordinates
- [ ] WebSocket reconnects after disconnect

---
---

# DELIVERABLE 13 — JUDGE DEMO WORKFLOW

## 13.1 The 5-Minute Demo Script

```
[0:00 – 0:30] LANDING PAGE IMPRESSION
  URL opened → https://resqverse.vercel.app
  ✓ Dark dramatic landing page
  ✓ "Live Tactical Network Active" pulsing badge
  ✓ 5 glassmorphism portal cards
  ✓ Ambient glow animations
  Expected reaction: "This looks like a real product"

[0:30 – 1:30] CITIZEN CREATES SOS (Tab 1)
  Navigate to /citizen
  Type: "Flood water rising fast. 3 people including elderly
          woman trapped on 2nd floor. Water at chest level."
  Click "Get GPS Location" → green pin appears
  Upload pre-staged flood image
  Click "SEND SOS NOW"
  → Red glow button, spinner, then SUCCESS SCREEN
  → "CRITICAL · Score: 87" displayed
  → Tracking ID copied

[1:30 – 2:00] AI ANALYSIS REVEAL
  On success screen:
  → "AI detected: elderly person (+15), high flood depth (+25),
     severe risk (+20), medical concern (+25)"
  → "Recommended Resource: Rescue Boat"
  Expected: "The AI analyzed it automatically!"

[2:00 – 3:00] COMMAND CENTER UPDATES (Tab 2, pre-open)
  Switch to /authority tab
  → NEW INCIDENT appears at TOP of feed (WebSocket push)
  → Red "CRITICAL · 87" badge glowing
  → Stat card "Critical: 1" with pulsing icon
  → Map pin appears at GPS location
  Click incident card
  → Detail panel slides in from right
  → Full AI summary, lifecycle stepper at "Pending"

[3:00 – 3:30] RESOURCE DISPATCH
  Switch to "Resources" tab
  → "Rescue Boat Alpha – Station 1 – Available"
  Click "DISPATCH"
  → Spinner → "Dispatched ✓"
  → Incident card status changes to "Assigned"
  → Map pin turns orange

[3:30 – 4:00] HOSPITAL COORDINATION (Tab 3)
  Open /hospital
  → Adjust occupied to 95/100
  → Click sync
  Back to /authority
  → "Hospitals Near Capacity: 1" (red glow)

[4:00 – 4:30] LIFECYCLE CLOSE
  In detail panel: advance → "In Progress" → "Resolved"
  → Map pin turns green
  → All stats update live

[4:30 – 5:00] CLOSING SHOT
  Open /admin
  → Resource fleet, incident log visible
  Closing line:
  "ResQVerse AI — from citizen SOS to rescue dispatch
   in under 60 seconds, powered by AI."
```

---
---

# DELIVERABLE 14 — PROFESSIONAL DOCUMENTATION REFERENCE

## Documents Index

| Document | Location | Purpose |
|---|---|---|
| ARCHITECTURE.md | GitHub root `/ARCHITECTURE.md` | 20-section system architecture |
| DOCUMENTATION.md | GitHub root `/DOCUMENTATION.md` | This file — all 14 deliverables |
| API Docs | `localhost:8000/docs` | FastAPI auto-generated Swagger UI |
| Database Schema | Deliverable 8 above | Entity relationships and indexes |
| AI Pipeline Spec | Deliverable 7 above | Full AI processing flow |
| UI/UX Spec | Deliverables 4–5 above | Screen flows + components |
| Deployment Guide | Deliverable 11 above | Infrastructure diagram |
| Demo Script | Deliverable 13 above | Judge demo walkthrough |

---

## Complete Technology Stack

| Layer | Technology | Version |
|---|---|---|
| Frontend Framework | Next.js (App Router) | 15+ |
| UI Styling | Tailwind CSS | v4 |
| State Management | Zustand | v5 |
| Map Rendering | MapLibre GL (react-map-gl) | Latest |
| Charts | Recharts | Latest |
| HTTP Client | Axios | Latest |
| Backend Framework | FastAPI | 0.110+ |
| ORM | SQLAlchemy | 2.0 |
| Database (Dev) | SQLite | 3 |
| Database (Prod) | PostgreSQL + PostGIS | 15+ |
| AI — NLP | Gemini API | Pro |
| AI — Speech | Whisper | v3 |
| AI — Vision | YOLO v11 | v11 |
| AI — Similarity | sentence-transformers | Latest |
| Auth | Firebase Authentication | v9 |
| Storage | Firebase Storage | v9 |
| Real-Time | FastAPI WebSockets | Native |
| Frontend Deploy | Vercel | — |
| Backend Deploy | Render | — |
| Database Deploy | Supabase | — |
| CI/CD | GitHub Actions | — |

---

## Three-Application Architecture (Recommended)

```
SHARED BACKEND (FastAPI + PostgreSQL)
    ├── Citizen Portal (Next.js)
    │     resqverse.vercel.app/citizen
    │     → SOS submission, status tracking
    │
    ├── Emergency Command Center (Next.js)
    │     resqverse.vercel.app/authority
    │     → AI-assisted operations dashboard
    │
    └── Resource Operations Console (Next.js)
          resqverse.vercel.app/admin
          → Fleet management, audit logs
```

This structure positions ResQVerse as a **platform**, not just a tool — which significantly strengthens the hackathon pitch narrative.

---

*ResQVerse AI v2.0 — Professional Documentation Package*
*Prepared for hackathon submission and technical review.*
