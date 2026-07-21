# Part D — Product Design Challenge: EcoTrack Mobile App

---

## Task D1: Problem Statement

### App Concept: **EcoTrack** (Smart Personal Carbon & Habit Tracker)

### Problem Statement:
"Millions of environmentally conscious individuals want to reduce their personal carbon footprint, but struggle because existing environmental impact tools are overly complex, rely on tedious manual calculations, and lack daily actionable micro-habits. As a result, users lose motivation and fail to sustain long-term eco-friendly habits."

### Target Solution:
**EcoTrack** is a lightweight, gamified mobile application that automatically translates daily activities (commuting, dining, energy usage) into clear carbon reduction metrics, offering personalized daily micro-challenges, progress tracking, and social community milestones.

---

## Task D2: Prioritized MVP Feature List (Must-Have vs Nice-to-Have)

### 🔴 Must-Have Features (Minimum Viable Product - MVP Phase 1)
1. **User Authentication & Profile Setup**: Secure email/Google login and eco-baseline questionnaire.
2. **Daily Activity Logger**: Quick 1-tap logging for common activities (Cycling, Public Transit, Plant-based meals, Recycling).
3. **Real-Time Carbon Impact Dashboard**: Displays daily/weekly carbon savings (kg CO₂e saved) with visual charts.
4. **Daily Micro-Habit Checklist**: 3 curated daily eco-challenges with completion checkboxes.
5. **Bottom Navigation Architecture**: Persistent navigation bar connecting Home, Logger, Analytics, and Profile.

### 🟡 Nice-to-Have Features (Phase 2 Post-MVP Release)
1. **Automated Transport Tracking**: Using GPS location background services to auto-detect cycling vs driving commute trips.
2. **Social Leaderboard & Badges**: Gamified community rankings and unlockable achievement badges.
3. **Barcode Scanner for Product Footprint**: Scanning grocery barcodes to display product carbon ratings.
4. **Dark Mode & Dynamic Material You Themes**: Aesthetic UI customization.

---

## Task D3: User Task Flow Diagram (Main Task: Logging Low-Carbon Commute)

```text
[ START: User opens EcoTrack ]
               │
               ▼
[ HOME SCREEN DASHBOARD ]
               │
               ▼
[ TAP "+ LOG ACTIVITY" BUTTON ]
               │
               ▼
[ ACTIVITY SELECTION SCREEN ] ───► Selects "Cycling / Public Transit"
               │
               ▼
[ ENTER DISTANCE (e.g. 8.5 km) ]
               │
               ▼
[ TAP "SAVE & CALCULATE IMPACT" ]
               │
               ▼
[ BACKEND/LOGIC CALCULATION ] ───► Computes: -2.1 kg CO₂e saved vs driving
               │
               ▼
[ CONFIRMATION ANIMATION & BADGE UNLOCK ]
               │
               ▼
[ RETURN TO HOME: Metric Updates Dynamically ]
```

---

## Task D4: Screen Wireframes Specification

*Interactive HTML/CSS rendered wireframes are accessible at [wireframes.html](wireframes.html) or via the main portal [index.html](../index.html).*

### Screen 1: Home Dashboard Screen
- **Header**: User welcome avatar, current streak count (e.g., 🔥 12 Days).
- **Hero Card**: Total carbon saved today (e.g., `4.2 kg CO₂e saved`).
- **Habit Checklist**: Daily task cards with completion toggles.
- **Bottom Nav Bar**: Icons for Home, Log (+), Analytics, and Profile.

### Screen 2: Activity Logger Screen
- **Category Grid**: 4 large cards for *Commute*, *Energy*, *Food*, and *Waste*.
- **Input Fields**: Distance/Quantity slider, transport type dropdown.
- **CTA Button**: Full-width "Calculate & Save Activity" button.

### Screen 3: Impact Analytics Screen
- **Weekly Bar Chart**: Visual comparison of carbon savings across days.
- **Achievement Section**: Display of earned badges (e.g., "Eco Warrior").

---

## Task D5: Navigation Architecture Tree

```text
                        ┌────────────────────────┐
                        │   MAIN ROOT APP NAV    │
                        └───────────┬────────────┘
                                    │
       ┌────────────────────────────┼────────────────────────────┐
       │                            │                            │
       ▼                            ▼                            ▼
┌──────────────┐             ┌──────────────┐             ┌──────────────┐
│  HOME TAB    │             │  LOGGER TAB  │             │ ANALYTICS TAB│
└──────┬───────┘             └──────┬───────┘             └──────┬───────┘
       │                            │                            │
       ├─► Notifications Sheet      ├─► Transport Form           ├─► Weekly Chart
       └─► Habit Details Modal      └─► Meal Logger Form         └─► Badge Gallery
```
