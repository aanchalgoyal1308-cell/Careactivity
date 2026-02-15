# 🧠 Careactivity – Implementation TODO Roadmap  
*Ordered from Easy → Hard | Phase-wise | With Acceptance Criteria*

---

# 🟢 PHASE 0 — Project Setup (Foundation)

---

## ☐ 0.1 Initialize Project (Vite + React + TypeScript)

**Tasks**
- ☐ Create Vite app with React + TS
- ☐ Install TailwindCSS
- ☐ Install shadcn/ui
- ☐ Install React Router
- ☐ Install Zustand
- ☐ Install Recharts
- ☐ Setup folder structure
- ☐ Configure GitHub Pages compatibility (HashRouter if needed)

**Acceptance Criteria**
- App runs locally with `npm run dev`
- Tailwind styles apply correctly
- Basic route navigation works
- Clean folder structure exists
- App builds successfully with `npm run build`

---

## ☑ 0.2 Create Base Layout System

**Tasks**
- ☑ Create AppLayout component
- ☑ Create Sidebar / TopNav
- ☑ Create Page container layout
- ☑ Setup theme (calm color palette)

**Acceptance Criteria**
- All pages render within a consistent layout
- Navigation works between routes
- UI looks minimal and clean
- No console errors

---

# 🟢 PHASE 1 — Core Types & Local Storage Layer (Easy)

---

## ☑ 1.1 Define Core Types

**Tasks**
- ☑ Create `Task` type
- ☑ Create `User` type
- ☑ Create `EnergyLevel` enum
- ☑ Create `LifeArea` enum
- ☑ Create `EmotionalFeedback` type

**Acceptance Criteria**
- All types compile without TS errors
- Types reusable across app
- Strict typing enabled

---

## ☑ 1.2 Implement Storage Service (LocalStorage Adapter)

**Tasks**
- ☑ Create storage service interface
- ☑ Implement LocalStorage adapter
- ☑ Add methods for:
  - saveUser
  - getUser
  - saveTasks
  - getTasks
  - saveEnergyLogs
  - getEnergyLogs

**Acceptance Criteria**
- Data persists after refresh
- No runtime crashes if storage empty
- Storage keys are consistent
- Swappable design for future backend

---

# 🟡 PHASE 2 — Authentication (Simple but Important)

---

## ☐ 2.1 Build Signup Page

**Tasks**
- ☐ Create form with email + password
- ☐ Validate input
- ☐ Save user locally
- ☐ Redirect to dashboard

**Acceptance Criteria**
- User can create account
- Data saved in local storage
- Validation prevents empty inputs
- Redirect works

---

## ☐ 2.2 Build Login Page

**Tasks**
- ☐ Create login form
- ☐ Validate credentials
- ☐ Store mock auth token
- ☐ Protect dashboard route

**Acceptance Criteria**
- User can login successfully
- Wrong credentials show error
- Protected routes redirect if not logged in
- Page refresh maintains session

---

# 🟡 PHASE 3 — Default Task System

---

## ☑ 3.1 Seed Default Tasks

**Tasks**
- ☑ Create default tasks JSON
- ☑ Assign energy levels
- ☑ Assign frequency
- ☑ Auto-load on first login

**Acceptance Criteria**
- New users see default tasks
- Tasks categorized properly
- No duplicate seeding
- Tasks persist after reload

---

## ☑ 3.2 Task Management (CRUD)

**Tasks**
- ☑ Add new task
- ☑ Edit task
- ☑ Delete task
- ☑ Filter by category

**Acceptance Criteria**
- User can fully manage tasks
- Edits reflect instantly
- Deletions persist
- No page reload required

---

# 🟡 PHASE 4 — Energy Logging & Assignment Engine

---

## ☐ 4.1 Daily Energy Input UI

**Tasks**
- ☐ Build energy selector (low/medium/high)
- ☐ Add mood slider (1–5)
- ☐ Save daily log
- ☐ Display supportive message

**Acceptance Criteria**
- User must log energy before tasks appear
- Energy persists for the day
- Support message changes based on energy
- UI feels supportive

---

## ☐ 4.2 Implement Task Assignment Algorithm

**Tasks**
- ☐ Create assignTasks() function
- ☐ Filter tasks by energy bucket
- ☐ Balance across life areas
- ☐ Avoid recently completed tasks
- ☐ Store today's tasks

**Acceptance Criteria**
- Low energy → 3 low tasks
- Medium → 2 medium + 1 low
- High → 1 high + 2 medium
- No task repeats within 48h
- Exactly 3 tasks shown daily

---

## ☐ 4.3 Shuffle Logic

**Tasks**
- ☐ Add shuffle button
- ☐ Limit to once per day
- ☐ Reassign within same energy bucket
- ☐ Show gentle confirmation

**Acceptance Criteria**
- Shuffle replaces tasks
- Energy constraints respected
- Shuffle disabled after one use
- UI communicates clearly

---

# 🟠 PHASE 5 — Task Completion & Emotional Feedback

---

## ☐ 5.1 Task Completion Flow

**Tasks**
- ☐ Mark task complete
- ☐ Update lastCompleted
- ☐ Remove from today's list
- ☐ Trigger feedback modal

**Acceptance Criteria**
- Completed tasks visually update
- Task removed from daily view
- Completion persists
- No duplicate completion

---

## ☐ 5.2 Emotional Feedback System

**Tasks**
- ☐ Create feedback modal
- ☐ Save emotional response
- ☐ Update emotionalImpactScore
- ☐ Store in state

**Acceptance Criteria**
- Feedback required after completion
- Response saved successfully
- Data influences future weighting
- UI feels gentle, not forced

---

# 🟠 PHASE 6 — Maintenance Health Meter

---

## ☐ 6.1 Health Score Calculation

**Tasks**
- ☐ Create healthScore utility
- ☐ Factor completion rate
- ☐ Factor category balance
- ☐ Store score in state

**Acceptance Criteria**
- Score between 0–100
- Updates dynamically
- Reflects imbalance
- No divide-by-zero errors

---

## ☐ 6.2 Health Meter UI

**Tasks**
- ☐ Create progress component
- ☐ Color code ranges
- ☐ Add tooltip explanation

**Acceptance Criteria**
- Meter updates live
- Colors reflect health range
- Tooltip explains meaning
- Clean UI

---

# 🟠 PHASE 7 — Life Areas Balance Wheel

---

## ☐ 7.1 Calculate Category Scores

**Tasks**
- ☐ Aggregate completions per life area
- ☐ Normalize to 0–5 scale
- ☐ Prepare data for chart

**Acceptance Criteria**
- Data correct per category
- Reflects real completion
- No category missing

---

## ☐ 7.2 Implement Radar Chart (Recharts)

**Tasks**
- ☐ Create RadarChart component
- ☐ Pass category data
- ☐ Style minimally
- ☐ Make responsive

**Acceptance Criteria**
- Chart renders without error
- Updates when tasks change
- Responsive on mobile
- No custom hard-coded values

---

# 🔵 PHASE 8 — Rest Mode

---

## ☐ 8.1 Rest Mode Logic

**Tasks**
- ☐ Add Rest Mode toggle
- ☐ Override assignment logic
- ☐ Show only 1 micro-task
- ☐ Save rest state for day

**Acceptance Criteria**
- Only 1 task visible
- Energy rules bypassed
- State persists after refresh
- Gentle UI messaging shown

---

# 🔵 PHASE 9 — Monthly Report

---

## ☐ 9.1 Monthly Data Aggregation

**Tasks**
- ☐ Count tasks completed
- ☐ Energy distribution
- ☐ Emotional feedback summary
- ☐ Identify neglected life area

**Acceptance Criteria**
- Data accurate for selected month
- No crash if limited data
- Clear computed insights

---

## ☐ 9.2 Report UI

**Tasks**
- ☐ Create report page
- ☐ Add charts (bar/pie)
- ☐ Display insights text
- ☐ Add export button (optional)

**Acceptance Criteria**
- Charts render correctly
- Insights readable
- Page loads under 1s
- Mobile responsive

---

# 🟣 PHASE 10 — Polishing & Portfolio Quality

---

## ☐ 10.1 Supportive Tone Pass

**Tasks**
- ☐ Review all error messages
- ☐ Remove guilt language
- ☐ Add compassionate microcopy
- ☐ Test emotional tone consistency

**Acceptance Criteria**
- No harsh wording
- No red warning UI
- Tone feels like a friend
- UX tested across flows

---

## ☐ 10.2 Performance Optimization

**Tasks**
- ☐ Lazy load heavy pages
- ☐ Memoize expensive calculations
- ☐ Remove unused dependencies
- ☐ Lighthouse audit

**Acceptance Criteria**
- Lighthouse score > 85
- No console warnings
- Smooth transitions
- No lag on charts

---

# 🎯 FINAL MVP DEFINITION

MVP is complete when:

- User can sign up & login
- Default tasks seeded
- Daily energy logged
- Tasks assigned dynamically
- Shuffle works
- Emotional feedback saved
- Maintenance meter updates
- Balance wheel renders
- Monthly report works
- Rest Mode functional
- UI feels supportive

---

# 🏆 Difficulty Gradient Summary

| Phase | Difficulty | Complexity |
|-------|------------|------------|
| 0 | ⭐ | Setup |
| 1 | ⭐ | Types |
| 2 | ⭐⭐ | Auth |
| 3 | ⭐⭐ | CRUD |
| 4 | ⭐⭐⭐ | Logic |
| 5 | ⭐⭐⭐ | Emotional modeling |
| 6 | ⭐⭐⭐ | Derived metrics |
| 7 | ⭐⭐⭐⭐ | Data viz |
| 8 | ⭐⭐ | Feature toggle |
| 9 | ⭐⭐⭐⭐ | Aggregation |
| 10 | ⭐⭐ | Polish |

---

If you’d like next, I can:

- Convert this into a **GitHub Project board structure**
- Or generate a **Cursor build prompt to scaffold Phase 0–3 automatically**
- Or create a **Notion-ready implementation tracker**
