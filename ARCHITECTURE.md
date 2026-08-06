## ResQVerse AI — Complete Architecture & Workflow Blueprint

### Intelligent Disaster Response & Resource Coordination Platform

---

# 1. System Overview

ResQVerse AI is designed as an **AI-powered Emergency Command Center** that transforms citizen emergency reports into **actionable rescue operations**.

The platform supports:

* **Citizens** reporting disasters
* **Authorities** coordinating rescue operations
* **Hospitals** managing emergency capacity
* **Shelters** tracking occupancy and supplies
* **Rescue Teams** receiving missions and navigation

---

# 2. High-Level System Architecture

```text
┌──────────────────────────────────────────────────────────────┐
│                    External Data Sources                    │
├──────────────────────────────────────────────────────────────┤
│  IMD Weather API  │  Flood Alerts  │  GIS Layers  │  Maps  │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│                 Citizen Web / Mobile Portal                │
├──────────────────────────────────────────────────────────────┤
│  Text SOS │ Voice SOS │ Image Upload │ GPS │ Status Track │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│                 API Gateway (FastAPI)                      │
├──────────────────────────────────────────────────────────────┤
│ Authentication │ Validation │ Rate Limit │ WebSockets      │
└──────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌────────────────┐
│ AI Services  │   │ Core Backend │   │ PostgreSQL +   │
│              │   │              │   │ PostGIS        │
└──────────────┘   └──────────────┘   └────────────────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌────────────────┐
│ YOLO Vision  │   │ SOS Engine   │   │ Spatial Data   │
│ Whisper STT  │   │ Resource Mgr │   │ Incident Store │
│ Gemini NLP   │   │ Routing Mgr  │   │ Audit Logs     │
└──────────────┘   └──────────────┘   └────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│                Authority Command Dashboard                 │
├──────────────────────────────────────────────────────────────┤
│ Live Map │ Incident Queue │ Teams │ Hospitals │ Shelters   │
│ Heatmaps │ Analytics │ AI Recommendations │ Reports       │
└──────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌────────────────┐
│ Rescue Teams │   │ Hospitals    │   │ Shelters       │
└──────────────┘   └──────────────┘   └────────────────┘
```

---

# 3. Microservice Architecture

```text
                    ┌─────────────────┐
                    │  React Frontend │
                    └────────┬────────┘
                             │ HTTPS
                             ▼
                    ┌─────────────────┐
                    │  FastAPI Gateway│
                    └────────┬────────┘
                             │
      ┌──────────────────────┼──────────────────────┐
      ▼                      ▼                      ▼
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│ Auth Service│      │ SOS Service │      │ Map Service │
└─────────────┘      └─────────────┘      └─────────────┘
      │                      │                      │
      ▼                      ▼                      ▼
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│ AI Service  │      │ Routing Svc │      │ Resource Svc│
└─────────────┘      └─────────────┘      └─────────────┘
      │                      │                      │
      └──────────────┬───────┴──────────────┬──────┘
                     ▼                      ▼
            ┌─────────────────┐    ┌─────────────────┐
            │ PostgreSQL      │    │ Firebase        │
            │ + PostGIS       │    │ Storage / Auth  │
            └─────────────────┘    └─────────────────┘
```

---

# 4. Citizen Application Workflow

## Flowchart

```text
┌──────────┐
│  Start   │
└────┬─────┘
     ▼
┌──────────────┐
│ Login / OTP  │
└────┬─────────┘
     ▼
┌────────────────────┐
│ Choose SOS Method  │
├────────────────────┤
│ 1. Text            │
│ 2. Voice           │
│ 3. Image           │
└────┬───────────────┘
     ▼
┌────────────────────┐
│ Capture GPS        │
└────┬───────────────┘
     ▼
┌────────────────────┐
│ Submit Report      │
└────┬───────────────┘
     ▼
┌────────────────────┐
│ AI Validation      │
└────┬───────────────┘
     ▼
┌────────────────────┐
│ Incident Created   │
└────┬───────────────┘
     ▼
┌────────────────────┐
│ Track Rescue Status│
└────────────────────┘
```

---

# 5. AI Processing Workflow

```text
            Citizen Input
                   │
      ┌────────────┼────────────┐
      ▼            ▼            ▼
   Text         Voice         Image
      │            │            │
      │      ┌──────────┐       │
      │      │ Whisper  │       │
      │      └────┬─────┘       │
      │           ▼             │
      └──────► Transcript ◄─────┘
                   │
                   ▼
          ┌────────────────┐
          │ Gemini NLP    │
          ├────────────────┤
          │ Extract:       │
          │ - Victims      │
          │ - Injuries     │
          │ - Flood depth  │
          │ - Hazards      │
          │ - Urgency      │
          └──────┬─────────┘
                 ▼
          ┌────────────────┐
          │ YOLO Vision    │
          ├────────────────┤
          │ Detect:        │
          │ - Water level  │
          │ - People       │
          │ - Vehicles     │
          │ - Damage       │
          │ - Blocked road │
          └──────┬─────────┘
                 ▼
          ┌────────────────┐
          │ Priority Engine│
          └──────┬─────────┘
                 ▼
          ┌────────────────┐
          │ Incident Queue │
          └────────────────┘
```

---

# 6. Priority Engine Architecture

## Decision Tree

```text
                    SOS Report
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
       Child?         Elderly?       Injured?
          │              │              │
         +20            +15            +25
          └──────────────┼──────────────┘
                         ▼
                Water Level Check
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
        Low            Medium         High
         +5             +15            +25
                         │
                         ▼
                 Medical Emergency?
                         │
                    Yes → +30
                         │
                         ▼
                Waiting Time Factor
                         │
                         ▼
                 FINAL PRIORITY
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
      Critical         High          Medium
        80+            60–79          <60
```

---

# 7. Authority Command Center Workflow

```text
┌────────────────────┐
│ New Incident       │
└─────────┬──────────┘
          ▼
┌────────────────────┐
│ AI Priority Queue  │
└─────────┬──────────┘
          ▼
┌────────────────────┐
│ Officer Reviews    │
└─────────┬──────────┘
          ▼
┌────────────────────┐
│ AI Resource Suggest│
└─────────┬──────────┘
          ▼
┌────────────────────┐
│ Select Rescue Team │
└─────────┬──────────┘
          ▼
┌────────────────────┐
│ Generate Safe Route│
└─────────┬──────────┘
          ▼
┌────────────────────┐
│ Dispatch Mission   │
└─────────┬──────────┘
          ▼
┌────────────────────┐
│ Live Team Tracking │
└─────────┬──────────┘
          ▼
┌────────────────────┐
│ Rescue Completed   │
└────────────────────┘
```

---

# 8. Rescue Team Operational Flow

```text
Mission Assigned
       │
       ▼
Receive Notification
       │
       ▼
Open Incident Details
       │
       ▼
Start Navigation
       │
       ▼
Reach Victim Location
       │
       ▼
Update Status
       │
       ▼
Transport to:
 ├─ Hospital
 ├─ Shelter
 └─ Safe Zone
       │
       ▼
Upload Completion Report
       │
       ▼
Incident Closed
```

---

# 9. Database Architecture

## Entity Relationship Diagram

```text
Users
  │
  ├── Citizen Reports
  ├── Rescue Assignments
  └── Audit Logs

Disaster Events
  │
  └── Incidents
        │
        ├── Images
        ├── Voice Records
        ├── AI Analysis
        ├── Resource Assignments
        ├── Route Plans
        └── Status Timeline

Hospitals
  └── Bed Availability

Shelters
  └── Occupancy Records

Resources
  ├── Boats
  ├── Ambulances
  ├── Fire Trucks
  └── Rescue Teams
```

---

# 10. Real-Time Communication Architecture

```text
Citizen App
      │
      │ WebSocket
      ▼
┌────────────────────┐
│ FastAPI WS Server  │
└─────────┬──────────┘
          │
   ┌──────┼──────┐
   ▼      ▼      ▼
Dashboard Team App Shelter App
```

### Real-Time Events

| Event                 | Receiver            |
| --------------------- | ------------------- |
| New SOS               | Dashboard           |
| Priority Changed      | Dashboard           |
| Team Assigned         | Team App            |
| Route Updated         | Team App            |
| Hospital Full         | Dashboard           |
| Shelter Near Capacity | Dashboard           |
| Rescue Completed      | Citizen + Dashboard |

---

# 11. Map & GIS Architecture

```text
           PostGIS
              │
              ▼
      Spatial Query Layer
              │
   ┌──────────┼──────────┐
   ▼          ▼          ▼
Incidents  Shelters  Hospitals
   │          │          │
   └──────────┼──────────┘
              ▼
        Map Service API
              │
              ▼
      React MapLibre UI
              │
   ┌──────────┼──────────┐
   ▼          ▼          ▼
Markers    Heatmaps   Routes
```

---

# 12. Complete Incident Lifecycle

```text
┌─────────────┐
│ 1. Report   │
└─────┬───────┘
      ▼
┌─────────────┐
│ 2. Validate │
└─────┬───────┘
      ▼
┌─────────────┐
│ 3. AI Parse │
└─────┬───────┘
      ▼
┌─────────────┐
│ 4. Prioritize│
└─────┬────────┘
      ▼
┌─────────────┐
│ 5. Queue    │
└─────┬───────┘
      ▼
┌─────────────┐
│ 6. Assign   │
└─────┬───────┘
      ▼
┌─────────────┐
│ 7. Route    │
└─────┬───────┘
      ▼
┌─────────────┐
│ 8. Rescue   │
└─────┬───────┘
      ▼
┌─────────────┐
│ 9. Transport│
└─────┬───────┘
      ▼
┌─────────────┐
│10. Close    │
└─────────────┘
```

---

# 13. Frontend Component Architecture

```text
src/
├── app/
├── pages/
│   ├── citizen/
│   ├── authority/
│   ├── hospital/
│   ├── shelter/
│   └── admin/
├── components/
│   ├── maps/
│   ├── dashboard/
│   ├── incidents/
│   ├── resources/
│   ├── charts/
│   └── ui/
├── services/
│   ├── api.ts
│   ├── websocket.ts
│   └── auth.ts
├── store/
│   ├── authStore.ts
│   ├── incidentStore.ts
│   └── mapStore.ts
└── hooks/
```

---

# 14. Backend Folder Architecture

```text
backend/
├── app/
│   ├── api/
│   │   ├── auth.py
│   │   ├── sos.py
│   │   ├── dashboard.py
│   │   ├── hospitals.py
│   │   ├── shelters.py
│   │   ├── resources.py
│   │   └── websocket.py
│   ├── core/
│   ├── models/
│   ├── schemas/
│   ├── services/
│   │   ├── ai/
│   │   ├── routing/
│   │   ├── notifications/
│   │   └── analytics/
│   ├── db/
│   └── main.py
├── alembic/
└── requirements.txt
```

---

# 15. AI Service Architecture

```text
ai-services/
├── vision-service/
│   ├── flood_detection.py
│   ├── damage_detection.py
│   └── road_block_detection.py
├── speech-service/
│   ├── whisper_service.py
│   └── language_detection.py
├── nlp-service/
│   ├── summarizer.py
│   ├── entity_extractor.py
│   └── duplicate_detector.py
├── priority-service/
│   └── scoring_engine.py
└── routing-service/
    ├── graph_builder.py
    ├── a_star.py
    └── optimizer.py
```

---

# 16. Deployment Architecture

```text
                    Internet
                        │
        ┌───────────────┼───────────────┐
        ▼                               ▼
┌──────────────┐               ┌──────────────┐
│ Vercel       │               │ Render       │
│ React Frontend│               │ FastAPI      │
└──────┬───────┘               └──────┬───────┘
       │                               │
       └───────────────┬───────────────┘
                       ▼
              ┌────────────────┐
              │ Supabase       │
              │ PostgreSQL     │
              │ + PostGIS      │
              └────────────────┘
                       │
                       ▼
              ┌────────────────┐
              │ Firebase       │
              │ Auth + Storage │
              └────────────────┘
```

---

# 17. Implementation Roadmap

## Phase 1 — Core Foundation (Day 1)

```text
[✓] FastAPI setup
[✓] PostgreSQL + PostGIS
[✓] Firebase authentication
[✓] React + Tailwind setup
[✓] Basic routing
```

---

## Phase 2 — Citizen Module (Day 1)

```text
[✓] Login page
[✓] SOS form
[✓] GPS capture
[✓] Image upload
[✓] Voice recording
[✓] Status tracking
```

---

## Phase 3 — AI Pipeline (Day 2)

```text
[✓] Whisper transcription
[✓] Gemini summarization
[✓] YOLO flood detection
[✓] Priority scoring
[✓] Duplicate detection
```

---

## Phase 4 — Command Center (Day 2)

```text
[✓] Live incident map
[✓] Priority queue
[✓] Incident details panel
[✓] Resource assignment
[✓] WebSocket updates
```

---

## Phase 5 — Coordination Modules (Day 3)

```text
[✓] Hospital dashboard
[✓] Shelter dashboard
[✓] Rescue team missions
[✓] Route visualization
[✓] Analytics charts
```

---

# 18. Complete Working Chart

```text
Citizen Reports Emergency
            │
            ▼
   GPS + Media Captured
            │
            ▼
      FastAPI Gateway
            │
            ▼
      AI Processing Layer
   ┌────────┼────────┐
   ▼        ▼        ▼
Whisper   Gemini    YOLO
   │        │        │
   └────────┼────────┘
            ▼
     Priority Engine
            │
            ▼
     Incident Database
            │
            ▼
   Live Command Dashboard
            │
            ▼
 Officer Approves Assignment
            │
            ▼
   Route Optimization Engine
            │
            ▼
   Rescue Team Notification
            │
            ▼
      Rescue Operation
            │
            ▼
 Hospital / Shelter Coordination
            │
            ▼
      Incident Resolution
            │
            ▼
     Analytics & Reporting
```

---

# 19. Architecture Summary

| Layer      | Technology                 |
| ---------- | -------------------------- |
| Frontend   | React 19 + Tailwind CSS    |
| Maps       | MapLibre GL                |
| Backend    | FastAPI                    |
| ORM        | SQLAlchemy 2.0             |
| Database   | PostgreSQL + PostGIS       |
| Auth       | Firebase                   |
| Storage    | Firebase Storage           |
| AI Vision  | YOLO11                     |
| Speech     | Whisper                    |
| NLP        | Gemini                     |
| Real-Time  | WebSockets                 |
| Deployment | Vercel + Render + Supabase |

---

# 20. Final End-to-End Workflow

```text
┌────────────┐
│ Citizen    │
└─────┬──────┘
      ▼
SOS / Voice / Image
      ▼
AI Analysis
      ▼
Priority Scoring
      ▼
Incident Queue
      ▼
Command Dashboard
      ▼
Resource Recommendation
      ▼
Officer Assignment
      ▼
Safe Route Generation
      ▼
Rescue Team Dispatch
      ▼
Hospital / Shelter Coordination
      ▼
Mission Completion
      ▼
Incident Closed
      ▼
Analytics & Reports
```
