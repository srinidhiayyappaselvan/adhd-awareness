# AIDLC_REPLICATION_REQUIREMENTS.md

## Improving the Quality of Life of Children with ADHD
### CBSE Science Exhibition 2026-27 — Full Application Replication Requirements

**Prepared for:** AWS AI-Driven Development Life Cycle (AI-DLC) Workflow  
**Source repository:** `adhd-awareness/`  
**Analysis date:** 2025  
**Author of analysis:** Kiro (reverse-engineering of live codebase)  
**Instruction:** Do not modify the existing application. This document is analysis-only output.

---

## Table of Contents

1. [Business Context and Application Overview](#1-business-context-and-application-overview)
2. [Business Goals and Expected Outcomes](#2-business-goals-and-expected-outcomes)
3. [Stakeholders and User Roles](#3-stakeholders-and-user-roles)
4. [Application Architecture](#4-application-architecture)
5. [Project Structure](#5-project-structure)
6. [Pages and Navigation](#6-pages-and-navigation)
7. [Module FR-01: Home Page (index.html)](#7-module-fr-01-home-page)
8. [Module FR-02: About ADHD (about.html)](#8-module-fr-02-about-adhd)
9. [Module FR-03: Brain Models (brain-models.html)](#9-module-fr-03-brain-models)
10. [Module FR-04: Screening Assessment (assessment.html)](#10-module-fr-04-screening-assessment)
11. [Module FR-05: Statistics (statistics.html)](#11-module-fr-05-statistics)
12. [Module FR-06: References (references.html)](#12-module-fr-06-references)
13. [Module FR-07: Morning Routine Tracker (morning-routine-tracker.html)](#13-module-fr-07-morning-routine-tracker)
14. [Module FR-08: Focus Smartwatch (focus-smartwatch.html)](#14-module-fr-08-focus-smartwatch)
15. [Module FR-09: Smart Bag Assistant (smart-bag-assistant.html)](#15-module-fr-09-smart-bag-assistant)
16. [Module FR-10: My Sitting Challenge (sitting-challenge.html)](#16-module-fr-10-my-sitting-challenge)
17. [Shared Components and Infrastructure](#17-shared-components-and-infrastructure)
18. [Data Storage Architecture](#18-data-storage-architecture)
19. [UI/UX Design Requirements](#19-uiux-design-requirements)
20. [Feature Inventory](#20-feature-inventory)
21. [Non-Functional Requirements](#21-non-functional-requirements)
22. [Technical Constraints](#22-technical-constraints)
23. [External Dependencies](#23-external-dependencies)
24. [Replication Acceptance Criteria](#24-replication-acceptance-criteria)
25. [Assumptions and Open Questions](#25-assumptions-and-open-questions)
26. [Risks and Migration Considerations](#26-risks-and-migration-considerations)
27. [Replication Completeness Checklist](#27-replication-completeness-checklist)

---

## 1. Business Context and Application Overview

This is a **static, fully client-side web application** created for the **CBSE Science Exhibition 2026-27** by student **A Sri Nidhi, Grade VIII, Amrita Vidyalayam, Thuckalay**.

The project title is: *"Improving the Quality of Life of Children with ADHD"*

The application serves as an educational awareness portal with six integrated practical modules designed to support children with ADHD, their parents, and teachers. It has no server-side component, no authentication, and stores all data exclusively in browser `localStorage` and `IndexedDB`.

The application runs entirely in the browser. It is intended to be opened via `index.html` and deployed on a local server or any static hosting service (not via `file://` protocol, due to Web Bluetooth requirements in one module).

---

## 2. Business Goals and Expected Outcomes

| Goal | Description |
|------|-------------|
| Awareness | Educate parents, teachers, and students about ADHD as a neurodevelopmental condition |
| Early screening | Provide a parent-friendly 18-question Yes/No screening questionnaire |
| Practical tools | Offer daily assistive tools: morning routine tracker, sitting challenge timer |
| Non-diagnostic | All tools are explicitly educational and awareness-only — not medical diagnostic instruments |
| Accessibility | Work offline on any modern browser without installation or login |
| Exhibition display | Designed for a school science exhibition audience of parents, teachers, and students |

---

## 3. Stakeholders and User Roles

| Role | Description |
|------|-------------|
| **Parent / Carer** | Primary user of assessment, results, task tracker, sitting challenge dashboard |
| **Child (6–14 yrs)** | User of task tracker progress view, sitting challenge timer |
| **Teacher** | Viewer of educational content, brain models, awareness information |
| **Exhibition Visitor** | General audience browsing all modules |
| **Student Presenter** | A Sri Nidhi — the exhibitor demonstrating all modules |

There is no login, authentication, or multi-user separation. All data is device-local.

---

## 4. Application Architecture

```mermaid
graph TD
    A[Browser] --> B[index.html — SPA Home]
    B --> C[about.html]
    B --> D[brain-models.html]
    B --> E[assessment.html]
    B --> F[statistics.html]
    B --> G[references.html]
    B --> H[morning-routine-tracker.html]
    B --> I[focus-smartwatch.html]
    B --> J[smart-bag-assistant.html]
    B --> K[sitting-challenge.html]

    subgraph "Client-side Storage"
        L[localStorage — smartaware_* keys]
        M[localStorage — taskTrackerData]
        N[localStorage — adhd_sc_* keys]
        O[IndexedDB — TaskTrackerDB / taskAudio]
    end

    subgraph "JS Modules loaded by index.html"
        P[config.js] --> Q[storage.js]
        Q --> R[assessment.js]
        R --> S[results.js]
        S --> T[charts.js]
        T --> U[recommendations.js]
        U --> V[pdf.js]
        V --> W[database.js]
        W --> X[recorder.js]
        X --> Y[confetti.js]
        Y --> Z[tasktracker.js]
        Z --> AA[printer.js]
        AA --> AB[app.js]
    end

    subgraph "CDN Libraries"
        CDN1[Bootstrap 5.3.3]
        CDN2[Font Awesome 6.5.1]
        CDN3[Google Fonts — Poppins]
        CDN4[AOS 2.3.4]
        CDN5[Chart.js 4.4.1]
        CDN6[jsPDF 2.5.1]
    end
```

**index.html** is a Single-Page Application (SPA) that shows/hides sections using CSS `display` toggling. All other pages are fully independent standalone HTML files sharing the same `css/styles.css` stylesheet and CDN libraries.

---

## 5. Project Structure

```
adhd-awareness/
├── index.html                    # SPA home — contains Home, Assessment, Tracker, Results, Recommendations sections
├── about.html                    # Standalone — About ADHD content
├── assessment.html               # Standalone — Assessment + Results + Recommendations
├── brain-models.html             # Standalone — Brain models photo showcase
├── focus-smartwatch.html         # Standalone — Hardware module documentation
├── morning-routine-tracker.html  # Standalone — Morning routine hardware + software tracker
├── references.html               # Standalone — External reference links
├── sitting-challenge.html        # Standalone — Self-contained sitting challenge SPA
├── smart-bag-assistant.html      # Standalone — Smart bag hardware documentation
├── statistics.html               # Standalone — ADHD statistics with charts and research references
├── overview.html                 # Legacy/alternate overview page (not in main navigation)
├── overview_1.html               # Legacy/alternate overview page (not in main navigation)
├── requirements.md               # Sitting challenge feature requirements document
├── package.json                  # Node.js dev config (test runner only)
├── package-lock.json
├── .gitignore
├── css/
│   └── styles.css                # Shared stylesheet (~1450 lines)
├── js/
│   ├── app.js                    # SPA bootstrap, navigation, dark mode, global events
│   ├── assessment.js             # Assessment questionnaire logic
│   ├── charts.js                 # Chart.js visualizations
│   ├── config.js                 # All data: questions, tips, recommendations, QR code
│   ├── confetti.js               # Canvas confetti animation engine
│   ├── database.js               # IndexedDB wrapper for audio storage
│   ├── pdf.js                    # jsPDF report and offline form generation
│   ├── printer.js                # Web Bluetooth thermal printer integration
│   ├── recorder.js               # MediaRecorder wrapper for voice recording
│   ├── recommendations.js        # Recommendations, carousels, morning checklist, references
│   ├── results.js                # Results calculation and rendering
│   ├── storage.js                # localStorage helpers (namespaced smartaware_*)
│   └── tasktracker.js            # Task tracker setup + progress views
├── images/
│   ├── adhd.jpeg
│   ├── adhd.png                  # Hero image
│   ├── amrita_logo.png
│   ├── hardware-dashboard.jpeg
│   ├── qrcode.jpeg               # Embedded as base64 in config.js for PDF printing
│   └── brain_models/
│       ├── adhd_brain.png        # Photograph of ADHD brain model
│       └── typical_brain.png     # Photograph of typical brain model
└── tests/
    ├── assessment.test.js        # Node.js test: assessment calculation logic
    └── pdf.test.js               # Node.js test: PDF generation
```

---

## 6. Pages and Navigation

### Shared Navigation Bar (all pages)

All pages share an identical navbar with these links:

| Label | Target | Type |
|-------|--------|------|
| 🧠 ADHD Awareness (brand) | `index.html` | Direct link |
| Home | `index.html` | Direct link |
| About ADHD | `about.html` | Direct link |
| Brain Models | `brain-models.html` | Direct link |
| Assessment | `assessment.html` | Direct link |
| Morning Tracker | `morning-routine-tracker.html` | Direct link |
| Focus Smartwatch | `focus-smartwatch.html` | Direct link |
| Smart Bag | `smart-bag-assistant.html` | Direct link |
| Sitting Challenge | `sitting-challenge.html` | Direct link |
| Statistics | `statistics.html` | Direct link |
| References | `references.html` | Direct link |

**index.html only** additionally has: `data-section` SPA links for internal sections (Home, Assessment, Statistics, References) handled by `app.js` `navigateToSection()`. These are legacy links — the navbar now uses direct page links.

### Awareness Ribbon

Every page has a fixed top banner:  
`🎗️ ADHD Awareness — Early identification and structured routines can transform a child's life. 🧠 This tool is for educational awareness only — not a clinical diagnosis.`

### Skip Link

Every page has an accessibility skip link: `Skip to main content` → `#main-content`

### Footer

**index.html** has a full footer with brand, module links, and disclaimer.  
**Standalone pages** have a minimal footer: privacy note + "Back to Home" link.  
**brain-models.html, morning-routine-tracker.html, focus-smartwatch.html, smart-bag-assistant.html** have an expanded footer with module link groups.

---

## 7. Module FR-01: Home Page

**File:** `index.html`  
**Type:** SPA — displays Home section by default; contains embedded Assessment, Results, Recommendations, and Tracker sections

### FR-01.1 Hero Section
- Displays: badge "Amrita Pradharshanam 2026-27", H1 title, subtitle
- Displays student name, class, school (populated from `APP_CONFIG` in `config.js`)
- Module chips grid: 7 clickable cards linking to each module page
- Hero image: `images/adhd.png`
- Scroll indicator button — navigates to About ADHD section (SPA)

### FR-01.2 Task Tracker Feature Banner
- Promotional banner for the Morning Routine Task Tracker
- "Open Task Tracker" button → navigates SPA to `#tracker` section
- "Learn more" link → `morning-routine-tracker.html`

### FR-01.3 SPA Sections in index.html
index.html contains these hidden sections revealed by `navigateToSection()`:
- `#home` — always active on load
- `#about` — About ADHD content (now also at `about.html`)
- `#assessment` — Assessment questionnaire flow
- `#results` — Results dashboard
- `#recommendations` — Recommendations and tips
- `#tracker` — Task Tracker setup and progress
- `#statistics` — ADHD statistics (now also at `statistics.html`)
- `#references` — External references (now also at `references.html`)

---

## 8. Module FR-02: About ADHD

**File:** `about.html`

### Content Sections
1. **What is ADHD?** — Definition paragraph: ADHD as a neurodevelopmental condition
2. **Three Core Symptom Domains** — Three cards:
   - Inattention (icon: `fa-eye-slash`)
   - Hyperactivity (icon: `fa-bolt`)
   - Impulsivity (icon: `fa-comment-dots`)
3. **Executive Functions** — Four cards: Planning, Working Memory, Task Initiation, Time Management
4. **Morning Routine Challenges** — Callout card with link to Morning Routine Tracker
5. CTA button: "Take the Screening Assessment" → `assessment.html`

---

## 9. Module FR-03: Brain Models

**File:** `brain-models.html`

### Sections

**Section 1 — Model Photographs**
- Heading: "How Does the ADHD Brain Work Differently?"
- Subtitle: "Explore how differences in brain development, attention, self-regulation and dopamine-related signaling may affect children with ADHD."
- Two side-by-side photo cards (equal square aspect ratio, `object-fit: contain`):
  - Typical Brain: image `images/brain_models/typical_brain.png`, green LED badge, description about green LEDs
  - ADHD Brain: image `images/brain_models/adhd_brain.png`, red LED badge, description about red LEDs and size differences
- Disclaimer strip: "These are simplified educational models, not actual brain scans. ADHD cannot be identified by brain size or LED patterns. Every child with ADHD is unique."

**Section 2 — What Are We Demonstrating?**
- Three demo cards:
  - Prefrontal Cortex (blue icon, `fa-brain`)
  - Dopamine & Motivation (purple icon, `fa-bolt`)
  - Emotion & Self-Regulation (green icon, `fa-heart`)

**Section 3 — LED Legend + Scientific Accuracy**
- LED legend: Green LEDs, Red LEDs, Differently sized regions
- Accuracy note: three bullet points clarifying what the models do NOT claim
- Context card: "neurodevelopmental condition" — not laziness or poor parenting

**Section 4 — Explore More**
- Three buttons: About ADHD, Screening Assessment, Back to Home

---

## 10. Module FR-04: Screening Assessment

**File:** `assessment.html` (standalone) and `index.html` (embedded SPA sections)

### FR-04.1 Pre-Assessment Setup
- Card titled "Additional Information"
- Input: Child's age (number, min 6, max 100, required)
- "Begin Assessment" button — validates age ≥ 6, saves to `localStorage` (`smartaware_child_info`), shows question flow
- Note: "Stored only on this device. This is an awareness tool, not a diagnosis."

### FR-04.2 Question Flow

**Question structure:**
- 18 questions total across 2 sections:
  - **Section A — Inattention:** 9 questions (Q1–Q9)
  - **Section B — Hyperactivity & Impulsivity:** 9 questions (Q10–Q18, merged from original B+C)
- Questions are defined in `ASSESSMENT_QUESTIONS` array in `config.js`
- Each question has main text and an `<br>Example:` suffix
- The example text is visually separated from the question text at render time (JS post-process splits at `<br>`)

**Question card UI:**
- Q-number chip (hollow blue pill)
- Question text (font-weight 500, 1.7 line-height)
- Example block: left-border tinted box with "💡 Example" label, smaller muted text
- Two Yes/No option cards in a 2-column grid
  - Each card: icon circle (grey → blue on hover → solid blue when selected) + label
  - Yes: `fa-check` icon; No: `fa-xmark` icon
  - Selected state: blue border, light blue background, shadow

**Progress indicator:**
- Section badge (hollow pill): "Section A: Inattention" or "Section B: Hyperactivity & Impulsivity"
- Question counter: "Question N of 18"
- Progress bar: 6px slim gradient bar, width updated per question

**Navigation buttons:**
- Previous (disabled on Q1)
- Next / "Submit Assessment" (on Q18)
- Clicking Next without answering shows toast: "Please select Yes or No before continuing."

**On Submit:**
- Validates all 18 questions answered
- Calls `calculateAssessmentSummary()` → saves to `localStorage` (`smartaware_results`)
- Clears in-progress answers (`clearAnswersOnly()` — removes `smartaware_responses` and `smartaware_child_info`)
- Resets UI to age-entry screen
- Shows toast: "Assessment submitted successfully!"
- Navigates to Results section

### FR-04.3 Results Dashboard

Rendered by `buildResultsHTML()` in `results.js`. Sections in order:

1. **Assessment Overview card** — 4-stat grid: Questions answered, Yes responses, No responses, Child's age
2. **Seek-Attention Advisory** (conditional) — shown if either threshold met:
   - Presentation type badge (colour-coded):
     - Blue — Predominantly Inattentive (Section A ≥ 6 Yes)
     - Orange — Predominantly Hyperactive-Impulsive (Section B ≥ 6 Yes)
     - Purple — Combined Type (both ≥ 6 Yes)
   - Type description paragraph
   - Per-section detail bullet list
   - Disclaimer note
3. **Section-wise Results** — two cards side by side (`col-lg-6`):
   - Each card: Section badge, title, description, 3-stat grid (total/yes/no), progress bar, "Yes N of 9 (N%)", "Response percentage — not an ADHD score", optional seek-attention label
   - Cards use `h-100 d-flex flex-column` with `mt-auto` on stats for equal height
4. **Hyperactivity & Impulsivity combined summary** — combined counts, bar, threshold note
5. **Your Responses** — full list of all 18 questions grouped by section with Yes/No/Not answered badges
6. **Understanding Your Responses** — 3 paragraphs from `UNDERSTANDING_RESULTS_TEXT`
7. **Clinical Reference** — AIIMS INDT-ADHD reference with bullet notes
8. **What Can Parents Do Next?** — 4 items with icons
9. **Medical Disclaimer** — full disclaimer text

**Buttons in Results:**
- "Download PDF Report" → `downloadPDFReport()`
- "Retake Assessment" → `resetAssessment()` — clears all assessment data, resets to age input

### FR-04.4 Screening Thresholds

| Condition | Threshold | Presentation Label |
|-----------|-----------|-------------------|
| Section A Yes ≥ 6 only | 6 of 9 | Predominantly Inattentive |
| Section B Yes ≥ 6 only | 6 of 9 | Predominantly Hyperactive-Impulsive |
| Both sections ≥ 6 | 6 of 9 each | Combined Type |

These are referral prompts only — not diagnoses.

### FR-04.5 PDF Downloads

**Download PDF Report** (`downloadPDFReport`):
- Multi-page jsPDF document
- Blue header bar with title and project name
- Assessment overview, seek-attention advisory (if applicable), section results, all 18 responses, understanding text, next steps, clinical reference, medical disclaimer box
- File name: `ADHD-Assessment-Summary.pdf`

**Download Printable Form** (`downloadOfflineAssessmentPDF`):
- 2-page printable offline assessment form
- Page 1: Header with QR code, instructions, child name/age/date fields, Section A questions with Yes/No checkboxes
- Page 2: Section B questions with Yes/No checkboxes, interpretation guide, disclaimer box
- File name: `ADHD-Screening-Offline-Assessment.pdf`

### FR-04.6 Recommendations Section

Rendered after Results in `assessment.html`:
- "Recommendations & Tips" heading
- Grid of recommendation cards (11 total: 6 inattentive + 5 hyperactive, all shown regardless of score)
- **Parent Tips carousel**: 5 tips, prev/next navigation, dot indicators
- **Teacher Tips carousel**: 6 tips, prev/next navigation, dot indicators

### FR-04.7 Data Persistence
- In-progress responses: `smartaware_responses`
- Final results: `smartaware_results`
- Child info: `smartaware_child_info`
- On submit: in-progress data cleared, results kept
- On retake: all three keys cleared

---

## 11. Module FR-05: Statistics

**File:** `statistics.html`

### Content

1. **ADHD Studies from Tamil Nadu:**
   - Kancheepuram card: 8.8%, 3,253 children, age 8–11, Conners' DSM-5, subtype distribution (43.3% / 43.3% / 13.2%)
   - Coimbatore card: 11.32%, 770 children, age 6–11, CARS scale, gender/age distribution

2. **Young Adult ADHD Screening — Delhi:** 14%, Delhi screening study, with disclaimer note

3. **Why do prevalence estimates vary?** — explanatory card

4. **Chart.js visualizations** (rendered by `initCharts()` from `charts.js`):
   - Doughnut chart: ADHD prevalence in India (7.1% vs 92.9%)
   - Bar chart: India pooled (7.1%), Kancheepuram (8.8%), Coimbatore (11.32%), Global (5.0%)

5. **Research References list** with live search:
   - 4 references with DOI links and PMC links
   - Search input filters list by title, meta, and `data-ref-text` attribute
   - "No references match your search" placeholder when no results

---

## 12. Module FR-06: References

**File:** `references.html`

- Grid of reference cards rendered by `initReferences()` from `recommendations.js`
- Data source: `REFERENCES` array in `config.js` (4 entries: AIIMS, CDC, NIMH, Indian ADHD Research)
- Each card: icon, title, description, "Visit Resource" link (opens in new tab)

---

## 13. Module FR-07: Morning Routine Tracker

**File:** `morning-routine-tracker.html`

This page has two purposes:
1. **Hardware documentation page** — describes the physical morning routine tracker hardware
2. **Live software tracker** — interactive task tracking tool embedded via tab switcher

### FR-07.1 Hardware Documentation Tab

Documents the hardware solution:
- Hardware components, features, circuit diagram
- Hardware dashboard image (`images/hardware-dashboard.jpeg`)

### FR-07.2 Software Task Tracker Tab

The interactive tracker is an embedded SPA inside this page. It is also accessible from `index.html` SPA via `#tracker` section.

**Setup View (`#tracker-setup`):**

- **Child's Name** input (text, max 30 chars)
- **Add Tasks** panel:
  - Text input + "Add" button
  - Tasks list with drag-to-reorder (HTML5 drag-and-drop)
  - Per-task controls: move up ▲, move down ▼, delete ✕
  - Per-task **Audio Mode** radio group (mutually exclusive):
    - 🔕 No audio
    - 💬 Type message → text input (max 200 chars, read aloud via Web Speech API)
    - 🎙 Record voice → MediaRecorder controls:
      - Record / Stop / Play back / Delete buttons
      - Recording timer (seconds elapsed)
      - Status indicator
  - Empty state: "No tasks yet. Add one above."
- **Save & Start Tracking** button → saves to `localStorage` (`taskTrackerData`), switches to Progress View

**Progress View (`#tracker-progress`):**

- Greeting: "Hello, [child name]!"
- Edit Tasks button → returns to Setup View
- Progress bar: percentage complete, "N%" label
- Task cards (sequential — only current active task is tappable):
  - Completed tasks: green background, strikethrough text
  - Active task: animated pulse border, tappable
  - Locked tasks: greyed out
  - Tapping active task: marks complete, plays audio (voice or recorded), launches `launchTaskConfetti()`
- **Congratulations panel** (shown when all tasks complete):
  - 🎉 emoji, "Congratulations!", "You've completed all your tasks."
  - **Print Sticker** button → Web Bluetooth thermal printer (`connectAndPrint()`)
    - Printer button states: idle → connecting → pairing → printing → done
    - Sticker content: "All Tasks Completed!", child name (double size), motivational message, "Well Done !!"
  - **Reset Progress** button → clears `completed` flags, stays in progress view

**Audio behaviour:**
- Text mode: `SpeechSynthesisUtterance` at rate 0.92, pitch 1.0
- Record mode: `MediaRecorder` → audio blob → `IndexedDB` (`TaskTrackerDB` / `taskAudio` store)
- Last task: `trackerSpeakAndWait()` — holds confetti until speech ends (0.8s post-speech delay)
- Full-screen confetti on all-done: `launchAllDoneConfetti()` — 3 cracker burst origins

**Data storage (`taskTrackerData` in `localStorage`):**
```json
{
  "username": "string",
  "tasks": [
    {
      "id": "task_timestamp_random",
      "name": "string",
      "completed": false,
      "message": "string",
      "audioMode": "none|text|record"
    }
  ]
}
```

**Confetti engine (`confetti.js`):**
- Pure canvas, no external libraries
- Two modes: `launchTaskConfetti()` (cascade from top, 80 particles) and `launchAllDoneConfetti()` (burst from 3 origins, 140 particles)
- Particle types: emoji (⭐🍬🍭🎉✨🌟💫🎊🍫🎈), rect, circle
- Self-removes canvas when animation ends

---

## 14. Module FR-08: Focus Smartwatch

**File:** `focus-smartwatch.html`

**Purpose:** Documents the hardware Focus Smartwatch module (Module 5).

### Content Sections
- Hero: "Focus Smartwatch — Wearable Focus Reminder for Children with ADHD"
- Hardware feature cards (custom microcontroller, haptic motor, OLED display, LiPo battery)
- "How It Works" section
- Technical specifications
- Vibration demo animation (3 dots pulsing)

This page is documentation-only — no interactive functionality.

---

## 15. Module FR-09: Smart Bag Assistant

**File:** `smart-bag-assistant.html`

**Purpose:** Documents the RFID-based Smart School Bag Packing Assistant (Module 4).

### Content Sections
- Hero: Module description
- Subject LED panel (5-column grid showing book slots with packed/unpacked states)
- Hardware/software documentation
- Features list

This page is primarily documentation. The LED panel is a visual simulation only.

---

## 16. Module FR-10: My Sitting Challenge

**File:** `sitting-challenge.html`  
**Type:** Fully self-contained SPA — all CSS and JS inline

### FR-10.1 Setup Screen

**Step 1 — Duration Selection:**
- 4 large clickable cards: 2 min (⚡), 3 min (🌱), 5 min (🌟), 10 min (🚀)
- Selected state: purple border, light purple background
- Free choice — no forced progression

**Step 2 — Activity Selection:**
- 4 default activity cards: 🎨 Coloring/Drawing, 📚 Picture Book Reading, 🧩 Simple Puzzles, 🧱 Building Blocks
- Custom activities (from `localStorage`): displayed alongside defaults
- Custom activity cards have Edit (pencil) and Delete (×) buttons
- "Add My Own Activity" button → shows form:
  - Activity name input (text, max 40 chars)
  - Emoji picker (16 options)
  - Save Activity / Cancel buttons
  - Validation: empty name blocked, duplicate names blocked, min 2 chars
  - Edit mode: pre-fills form fields

**Parent Tip:** "Let your child choose an activity and a comfortable time. Repeat, shorten, or take breaks whenever needed."

**Start Challenge button:**
- Disabled until both duration and activity selected
- Hint text updates dynamically based on selection state

### FR-10.2 Timer Screen

**SVG Circular Progress Ring:**
- 200×200 SVG, `r=88`, circumference=553
- Gradient stroke (purple → cyan) rotated -90°
- `stroke-dashoffset` transitions linearly per second
- Pulsing animation when running

**Timer display:**
- Large `MM:SS` countdown
- "of N min" sub-label
- State label: Ready / Running (green) / Paused (amber)

**Controls:**
- Start → begins `setInterval` tick, records `sessionStartTime = Date.now()`
- Pause → clears interval, state = paused
- Resume → new interval, state = running
- Reset → clears interval, `remainingSeconds = totalSeconds`, state = idle
- Finish Early → calls `endSession('Finished Early')`
- Movement Break → calls `endSession('Movement Break')`
- "Change activity or time" link → back to setup (clears interval)

**Timer safety:** interval always cleared before starting new one; no duplicate intervals.

### FR-10.3 Completion Screen

**Completion messages (randomly selected per pool):**

| Status | Pool size | Example message |
|--------|-----------|-----------------|
| Completed | 4 | "Wonderful! You did it!" |
| Finished Early | 2 | "Thank you for giving it a try!" |
| Movement Break | 2 | "Good job listening to your body!" |

**Completion screen elements:**
- Large emoji, message title, subtitle
- Pills: activity name, selected duration, actual time practised, status
- Optional parent observation textarea
- Save Session button → saves to `localStorage`, resets to setup
- Try Again button → discards, back to setup
- Voice On/Off toggle button

### FR-10.4 Motivational Voice (Web Speech API)

- Fires on session end (`speakMotivation(status)`)
- Uses `SpeechSynthesisUtterance`, `lang='en-IN'`, rate 0.9, pitch 1.1
- Tries to select English-Indian female voice; falls back to any English voice
- Voice mute toggle: persists for page session only
- Gracefully degrades if `speechSynthesis` not available

### FR-10.5 Parent Dashboard

- Toggled open/closed by "Show/Hide Dashboard" button (`aria-expanded`)
- **Progress Chart** (Chart.js bar chart):
  - X-axis: session date, Y-axis: actual minutes practised
  - Bar colours: green (Completed), purple (Finished Early), orange (Movement Break)
  - Tooltip shows activity, status
  - Empty state: "Complete your first session to see the chart here."
- **Session History list** (newest first):
  - Each record: activity emoji + name, status pill, selected/actual time, date/time
  - Optional parent observation text
  - Edit Note button → `prompt()` dialog
  - Delete button → confirm dialog
- **Clear All** button → confirm dialog, removes all records
- Empty state: "No sessions yet — complete your first challenge above!"

### FR-10.6 Data Storage (namespaced)

| Key | Contents |
|-----|----------|
| `adhd_sc_sessions` | Array of session objects |
| `adhd_sc_custom_activities` | Array of custom activity objects |

**Session object:**
```json
{
  "id": "sess_timestamp",
  "date": "ISO string",
  "selectedMinutes": 2|3|5|10,
  "actualMinutes": float,
  "activityId": "string",
  "activityName": "string",
  "activityEmoji": "string",
  "status": "Completed|Finished Early|Movement Break",
  "observation": "string"
}
```

**Custom activity object:**
```json
{
  "id": "custom_timestamp",
  "name": "string",
  "emoji": "string",
  "custom": true
}
```

---

## 17. Shared Components and Infrastructure

### 17.1 Loading Screen (index.html only)
- Full-screen overlay with 🧠 emoji, "Amrita Pradharshanam 2026-27" text, animated loader bar
- Removed from DOM after `window.load` event (500ms fade)

### 17.2 Dark Mode (index.html only)
- Toggle button in navbar (`#dark-mode-toggle`)
- Sets `data-theme="dark"` on `<html>` element
- Persisted in `localStorage` (`smartaware_dark_mode`)
- CSS variables change for dark theme
- Charts re-rendered on theme change (`refreshChartsForTheme()`)

### 17.3 Toast Notifications
- Bootstrap toast at bottom-right, 3500ms delay
- Used for success messages, errors, validation feedback
- `showToast(message)` function in `app.js` (also referenced by `tasktracker.js` and `printer.js`)

### 17.4 AOS Animations
- `AOS.init({ duration: 800, once: true, offset: 80 })` on most pages
- `data-aos="fade-up"` and `data-aos-delay` on content cards
- Standalone pages init AOS on `window.load`

### 17.5 Bootstrap Container Override
```css
@media (min-width: 1400px) {
  .container, .container-lg, .container-md, .container-sm, .container-xl, .container-xxl {
    max-width: 95rem;
  }
}
```

---

## 18. Data Storage Architecture

```mermaid
graph LR
    subgraph localStorage
        A[smartaware_responses] -- "in-progress answers array" --> B
        C[smartaware_results] -- "calculated summary object" --> B
        D[smartaware_child_info] -- "{age: number}" --> B
        E[smartaware_dark_mode] -- "0 or 1" --> B
        F[smartaware_morning_routine] -- "boolean[]" --> B
        G[taskTrackerData] -- "{username, tasks[]}" --> B
        H[adhd_sc_sessions] -- "session[]" --> B
        I[adhd_sc_custom_activities] -- "activity[]" --> B
        B[Browser localStorage]
    end

    subgraph IndexedDB
        J[TaskTrackerDB / taskAudio store] -- "taskId → Blob" --> K[Browser IndexedDB]
    end
```

**All data is device-local. No server, no network storage, no authentication.**

---

## 19. UI/UX Design Requirements

### 19.1 Colour Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#1a56db` | Buttons, links, headings, badges |
| `--primary-dark` | `#1341b0` | Hover states |
| `--primary-light` | `#4f83ee` | Light accents |
| `--secondary` | `#06b6d4` | Gradient endpoints, chart colours |
| `--accent` | `#f59e0b` | Warning, seek-attention elements |
| `--success` | `#10b981` | Yes answers, completed states |
| `--danger` | `#ef4444` | No answers, delete actions |
| `--cause-teal` | `#0d9488` | Callout borders |
| `--cause-purple` | `#7c3aed` | Sitting challenge theme |
| `--bg` | `#f0f4ff` | Page background |
| `--bg-alt` | `#e8eeff` | Alternate section background |
| `--card-bg` | `#ffffff` | Card backgrounds |
| `--text` | `#1e293b` | Primary text |
| `--text-muted` | `#64748b` | Secondary text |

### 19.2 Typography

- Font family: **Poppins** (Google Fonts), weights 300/400/500/600/700/800
- Base size: 16px
- Line height: 1.7
- Section titles: `clamp(1.6rem, 4vw, 2.1rem)`, weight 800, colour `--primary`
- Body text: 0.88–0.95rem

### 19.3 Layout Conventions

- **Glass cards:** semi-transparent background, blur, rounded corners (20px), soft shadow, hover lift
- **Section eyebrow:** small all-caps tinted pill above section titles
- **Hero gradient:** `linear-gradient(135deg, #1341b0 0%, #1a56db 45%, #0d9488 100%)`
- **Module hero** (standalone pages): `min-height: 44vh`, full gradient background, overlaid radial glows
- **Rounded corners:** `--radius: 20px`, `--radius-sm: 12px`
- **Shadows:** `--shadow: 0 8px 32px rgba(26,86,219,0.10)`, hover `--shadow-hover: 0 16px 48px rgba(26,86,219,0.18)`

### 19.4 Responsive Breakpoints

| Breakpoint | Behaviour |
|------------|-----------|
| ≥ 1400px | Container max-width: 95rem |
| < 992px | Navbar collapses to hamburger |
| < 768px | Assessment nav stacks vertically, full-width buttons |
| ≤ 576px | Yes/No options stack vertically, reduced card padding |

### 19.5 Dark Mode

Activated by toggling `data-theme="dark"` on `<html>`. Key dark values:
- `--bg: #0f172a`, `--card-bg: #1e293b`, `--text: #e2e8f0`
- Glass cards: `rgba(30,41,59,0.80)` background

### 19.6 Accessibility

- Skip-to-content link on every page
- ARIA roles: `role="banner"`, `role="radiogroup"`, `role="timer"`, `role="progressbar"`, `role="note"`
- `aria-label` on all buttons and interactive elements
- `aria-current="page"` on active nav link
- `aria-live="polite"` on dynamic result regions
- Focus-visible outline: `3px solid var(--primary)`

---

## 20. Feature Inventory

### Core Functionality

| ID | Feature | Module | Description |
|----|---------|--------|-------------|
| CF-01 | 18-question ADHD screening | Assessment | Yes/No questionnaire, 2 sections, sequential navigation |
| CF-02 | Results calculation | Assessment | Count Yes/No, threshold detection, presentation type |
| CF-03 | PDF report download | Assessment | jsPDF multi-page results summary |
| CF-04 | Offline printable form | Assessment | jsPDF 2-page Yes/No form with QR code |
| CF-05 | Assessment reset | Assessment | Clears responses and child info, keeps results |
| CF-06 | Task tracker setup | Morning Tracker | Add/edit/reorder/delete tasks with audio options |
| CF-07 | Task tracker progress | Morning Tracker | Sequential task completion with audio playback |
| CF-08 | Confetti celebration | Morning Tracker | Per-task and all-done canvas confetti |
| CF-09 | Bluetooth print sticker | Morning Tracker | ESC/POS sticker via Web Bluetooth |
| CF-10 | Sitting challenge timer | Sitting Challenge | Countdown with SVG ring, 4 durations |
| CF-11 | Activity selection | Sitting Challenge | 4 defaults + custom activities with emoji |
| CF-12 | Session recording | Sitting Challenge | Records actual time, status, observation |
| CF-13 | Motivational voice | Sitting Challenge | Web Speech API on session end |

### Supporting Functionality

| ID | Feature | Module | Description |
|----|---------|--------|-------------|
| SF-01 | Dark mode | Global | `data-theme` toggle, persisted in localStorage |
| SF-02 | Loading screen | index.html | Animated overlay removed after load |
| SF-03 | Toast notifications | Global | Bootstrap toast, 3.5s delay |
| SF-04 | AOS animations | Global | Scroll-triggered fade-up animations |
| SF-05 | Reference search | Statistics | Live filter on research references list |
| SF-06 | Age validation | Assessment | Min 6, max 100, integer required |
| SF-07 | Assessment auto-reset | Assessment | Clears form after successful submission |
| SF-08 | Stale data rebuild | Results | Detects old format and recalculates |
| SF-09 | Voice recording | Task Tracker | MediaRecorder + IndexedDB per task |
| SF-10 | Text-to-speech | Task Tracker | Web Speech API, rate 0.92 |

### UI/UX Functionality

| ID | Feature | Module | Description |
|----|---------|--------|-------------|
| UX-01 | Responsive navbar | Global | Hamburger collapse on mobile |
| UX-02 | Awareness ribbon | Global | Fixed top banner on every page |
| UX-03 | Skip link | Global | Accessibility skip to main content |
| UX-04 | Question example split | Assessment | JS post-processes `<br>` to separate example block |
| UX-05 | Equal-height section cards | Results | `h-100 d-flex flex-column` with `mt-auto` |
| UX-06 | SVG ring timer | Sitting Challenge | `stroke-dashoffset` animation |
| UX-07 | Model photos equal size | Brain Models | `aspect-ratio: 1/1`, `object-fit: contain` |
| UX-08 | Presentation type badge | Results | Colour-coded: blue/orange/purple |

### Data Management

| ID | Feature | Storage | Description |
|----|---------|---------|-------------|
| DM-01 | Assessment responses | `smartaware_responses` | In-progress answers |
| DM-02 | Assessment results | `smartaware_results` | Final calculated summary |
| DM-03 | Child info | `smartaware_child_info` | Age entered before assessment |
| DM-04 | Dark mode preference | `smartaware_dark_mode` | `0` or `1` |
| DM-05 | Morning routine state | `smartaware_morning_routine` | Checklist boolean array |
| DM-06 | Task tracker data | `taskTrackerData` | Tasks, username, completion state |
| DM-07 | Audio recordings | IndexedDB `taskAudio` | Task ID → audio Blob |
| DM-08 | Sitting sessions | `adhd_sc_sessions` | Session history array |
| DM-09 | Custom activities | `adhd_sc_custom_activities` | User-added activities |

### External Integrations

| ID | Feature | Technology | Notes |
|----|---------|-----------|-------|
| EI-01 | Charts | Chart.js 4.4.1 CDN | Doughnut + bar charts |
| EI-02 | PDF generation | jsPDF 2.5.1 CDN | Reports and offline forms |
| EI-03 | UI framework | Bootstrap 5.3.3 CDN | Grid, navbar, toast |
| EI-04 | Icons | Font Awesome 6.5.1 CDN | All icons throughout |
| EI-05 | Fonts | Google Fonts — Poppins | 300/400/500/600/700/800 |
| EI-06 | Animations | AOS 2.3.4 CDN | Scroll-triggered animations |
| EI-07 | Bluetooth | Web Bluetooth API | Chrome/Edge only, requires HTTPS/localhost |
| EI-08 | Voice output | Web Speech API | `speechSynthesis` browser built-in |
| EI-09 | Audio input | MediaRecorder API | Requires microphone permission |

---

## 21. Non-Functional Requirements

| ID | Requirement | Detail |
|----|-------------|--------|
| NFR-01 | No backend | Fully static; no server, no API calls |
| NFR-02 | No authentication | No login, no user accounts |
| NFR-03 | Offline capable | All functionality works without internet (CDN assets must be pre-loaded) |
| NFR-04 | No diagnostics | No content may claim to diagnose ADHD |
| NFR-05 | Privacy | All data device-local; no telemetry, no analytics |
| NFR-06 | Browser support | Chrome 56+, Edge 79+; Bluetooth/MediaRecorder features Chrome/Edge only |
| NFR-07 | Mobile responsive | All pages function on 320px–2560px viewport widths |
| NFR-08 | Performance | No build step, no bundler; raw CDN scripts |
| NFR-09 | Accessibility | WCAG 2.1 AA intent; skip links, ARIA roles, focus-visible |
| NFR-10 | Medical accuracy | No diagnostic claims; all screening thresholds are referral prompts only |

---

## 22. Technical Constraints

- **No build toolchain** — Vanilla HTML/CSS/JS; no React, Vue, Angular, or bundler
- **No npm runtime dependencies** — `package.json` has only `jspdf` as devDependency for tests
- **CDN-only libraries** — Bootstrap, Font Awesome, AOS, Chart.js, jsPDF all loaded from CDN
- **No TypeScript** — plain JavaScript ES2020
- **No CSS preprocessors** — raw CSS with custom properties
- **Single CSS file** — `css/styles.css` shared by all pages
- **Global JS scope** — all JS functions are global (no modules, no bundling)
- **Web Bluetooth requires HTTPS or localhost** — cannot use `file://` protocol
- **QR code as base64** — embedded directly in `config.js` as a large `const QR_CODE_DATA_URL`

---

## 23. External Dependencies

| Library | Version | CDN URL | Purpose |
|---------|---------|---------|---------|
| Bootstrap CSS | 5.3.3 | `cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css` | Grid, navbar, utilities |
| Bootstrap JS | 5.3.3 | `cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js` | Toast, collapse |
| Font Awesome | 6.5.1 | `cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css` | Icons |
| Poppins | — | `fonts.googleapis.com` | Typography |
| AOS | 2.3.4 | `cdn.jsdelivr.net/npm/aos@2.3.4/` | Scroll animations |
| Chart.js | 4.4.1 | `cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js` | Charts |
| jsPDF | 2.5.1 | `cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js` | PDF generation |

---

## 24. Replication Acceptance Criteria

The replicated application must satisfy all of the following:

### Content Parity
- [ ] All 18 assessment questions reproduced verbatim with their examples
- [ ] All section descriptions, tip text, recommendation text, reference data reproduced exactly
- [ ] APP_CONFIG values: studentName, studentClass, school, project reproduced
- [ ] All medical disclaimer text reproduced verbatim
- [ ] All advisory messages (inattentive/hyperactive/combined) reproduced verbatim

### Functional Parity
- [ ] Assessment: age validation, 18-question flow, Yes/No selection, navigation, submission
- [ ] Results: threshold calculation (≥6 for both sections), 3 presentation types, all result sections
- [ ] PDF report and offline form download correctly
- [ ] Task tracker: add/edit/reorder/delete tasks, 3 audio modes, sequential progress, confetti
- [ ] Sitting challenge: timer accuracy, 6 controls, session recording, voice on completion
- [ ] Parent dashboard: session list, chart, edit/delete, clear all
- [ ] Statistics charts: doughnut and bar with correct data points
- [ ] Reference search: live filter with no-results state

### UI/UX Parity
- [ ] Blue primary colour palette (`#1a56db`)
- [ ] Poppins font, 300–800 weights
- [ ] Glass card design with hover lift
- [ ] Hero gradient on all module pages
- [ ] Awareness ribbon on every page
- [ ] Dark mode toggle (index.html only)
- [ ] Responsive navbar with hamburger on mobile
- [ ] AOS fade-up animations on content cards
- [ ] Assessment: slim progress bar, hollow badges, example block visual separation
- [ ] Results: equal-height section cards, colour-coded presentation badge

### Data Parity
- [ ] All localStorage keys preserved exactly (namespaced `smartaware_*`, `taskTrackerData`, `adhd_sc_*`)
- [ ] IndexedDB database name `TaskTrackerDB`, store `taskAudio`, key `taskId`
- [ ] Data survives page refresh and browser restart

### Navigation Parity
- [ ] 10 nav links in correct order on all pages
- [ ] Active page marked with `aria-current="page"`
- [ ] `index.html` SPA sections navigable via `navigateToSection()`

---

## 25. Assumptions and Open Questions

| # | Item | Status |
|---|------|--------|
| 1 | `overview.html` and `overview_1.html` are not in the main navigation and appear to be legacy/draft files | Assumed not required for replication |
| 2 | The QR code embedded in `config.js` as base64 links to an external URL | Unknown destination URL — requires clarification |
| 3 | The Web Bluetooth printer integration targets "Toy Imagine Mini" and similar 57mm BLE printers | Only works in Chrome/Edge; not testable without physical hardware |
| 4 | `tests/` directory contains Node.js tests for `calculateAssessmentSummary` and `downloadPDFReport` | Replication should include equivalent tests |
| 5 | `overview.html` contains a substantially different layout with its own nav structure | Confirm if this needs replication |
| 6 | Dark mode is only implemented on `index.html` (SPA); standalone pages do not have the toggle | Confirm whether standalone pages should have dark mode |
| 7 | The smart bag assistant LED panel is a visual simulation only — no actual RFID interaction in browser | Hardware integration is out of scope for web replication |

---

## 26. Risks and Migration Considerations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| CDN availability | High — all libraries from CDN; offline use broken if CDN unavailable | Bundle CDN libraries locally in replicated version |
| Web Bluetooth browser support | Medium — Bluetooth print only on Chrome/Edge | Feature-detect and show appropriate message |
| MediaRecorder format compatibility | Medium — audio format varies by browser | Use `_getSupportedMimeType()` candidate list as implemented |
| QR code base64 size | Low — 100KB+ in `config.js` | Move to separate asset file |
| `localStorage` quota | Low — large session histories | Implement storage size check with user warning |
| `speechSynthesis` voice availability | Low — `en-IN` voice not available on all systems | Fallback to any `en` voice as implemented |

---

## 27. Replication Completeness Checklist

### Pages
- [ ] `index.html` — SPA with 8 sections
- [ ] `about.html` — About ADHD
- [ ] `brain-models.html` — Brain models with photos
- [ ] `assessment.html` — Assessment + Results + Recommendations
- [ ] `statistics.html` — Statistics with charts and reference search
- [ ] `references.html` — External references grid
- [ ] `morning-routine-tracker.html` — Hardware docs + interactive tracker
- [ ] `focus-smartwatch.html` — Hardware documentation
- [ ] `smart-bag-assistant.html` — Hardware documentation
- [ ] `sitting-challenge.html` — Self-contained sitting challenge SPA

### JavaScript Modules
- [ ] `config.js` — All data constants
- [ ] `storage.js` — localStorage helpers
- [ ] `assessment.js` — Question flow, submission, reset
- [ ] `results.js` — Calculation, rendering, stale-data rebuild
- [ ] `charts.js` — Doughnut and bar charts
- [ ] `recommendations.js` — Carousels, checklist, references
- [ ] `pdf.js` — PDF report and offline form
- [ ] `database.js` — IndexedDB audio wrapper
- [ ] `recorder.js` — MediaRecorder wrapper
- [ ] `confetti.js` — Canvas confetti engine
- [ ] `tasktracker.js` — Task tracker both views
- [ ] `printer.js` — Web Bluetooth ESC/POS printer
- [ ] `app.js` — SPA bootstrap, navigation, dark mode

### Assets
- [ ] `css/styles.css` — Complete shared stylesheet
- [ ] `images/adhd.png` — Hero image
- [ ] `images/adhd.jpeg`
- [ ] `images/amrita_logo.png`
- [ ] `images/hardware-dashboard.jpeg`
- [ ] `images/qrcode.jpeg`
- [ ] `images/brain_models/typical_brain.png`
- [ ] `images/brain_models/adhd_brain.png`

### Configuration
- [ ] `APP_CONFIG` values exact
- [ ] All 18 questions verbatim
- [ ] `PDF_QUESTIONS` array (plain-text version for PDF, same content without `<br>`)
- [ ] All `PARENT_TIPS` (5), `TEACHER_TIPS` (6), `REFERENCES` (4)
- [ ] `MORNING_ROUTINE_ITEMS` (8 items)
- [ ] `SEEK_ATTENTION_ADVISORY` all 3 types + note
- [ ] `MEDICAL_DISCLAIMER` verbatim
- [ ] QR code base64 data URL

### Functional Tests
- [ ] Assessment calculation: Yes counts, threshold logic, 3 presentation types
- [ ] Timer: countdown accuracy, interval cleanup, ring animation
- [ ] Session recording: actual minutes calculation
- [ ] PDF: both functions execute without errors
- [ ] Data persistence: all localStorage keys survive refresh
- [ ] IndexedDB: audio save/retrieve/delete cycle

---

*End of AIDLC_REPLICATION_REQUIREMENTS.md*
