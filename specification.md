Perfect. I’ll lock decisions and generate a **clean, recruiter-grade specification document** for your Cursor build.

I’m making the following final architectural decisions for MVP (optimized for vibe coding + portfolio polish):

---

## 🔒 Final Architecture Decisions

* **Frontend**: React + Vite + TypeScript
* **Styling**: Tailwind CSS + shadcn/ui (clean, modern, minimal effort, portfolio-grade UI)
* **State Management**: Zustand (simple, scalable, clean mental model)
* **Storage**: LocalStorage (MVP) structured for future Supabase integration
* **Auth (MVP)**: Mock email/password (stored locally) → abstracted for backend swap
* **Routing**: React Router (so GitHub Pages works)
* **Charts**: Recharts (for Balance Wheel + Monthly Reports)
* **Deployment**: GitHub Pages compatible

---

Now below is your complete Markdown specification document.

---

# 🧠 Careactivity

### Productivity with Care

*A mood-based, burnout-preventing productivity web app*

---

# 1. Product Overview

## 1.1 Vision

Careactivity is a **compassion-first productivity planner** that assigns tasks based on a user’s daily energy and mood — preventing burnout while improving life maintenance consistency.

Unlike traditional productivity apps that reward volume and streak pressure, Careactivity:

* Prevents backlog guilt
* Encourages maintenance consistency
* Adjusts daily workload dynamically
* Promotes life balance across categories
* Includes digital declutter habits
* Rewards emotional sustainability, not hustle

---

# 2. Target Users

### Primary

* Young professionals
* PMs / knowledge workers
* Remote workers
* Students managing life independently

### Secondary

* Burnout-prone high performers
* People trying to reduce screen time
* People who struggle with consistency

---

# 3. Core Value Proposition

> “Do only what your energy allows — and still move forward.”

---

# 4. Core Features (MVP)

---

## 4.1 Authentication (Abstracted)

### MVP Implementation

* Email + password stored locally
* JWT mock token
* AuthProvider context
* Prepared interface for backend swap

### Future

* Supabase Auth
* Google OAuth
* OTP login

---

## 4.2 Onboarding Flow

1. User signs up
2. Selects life areas (Health, Home, Career, Digital, Finance, Relationships, Self)
3. Rates current balance (1–5)
4. Default tasks are pre-loaded
5. Dashboard initializes

---

# 5. Task System

## 5.1 Task Categories

Each task has:

```ts
type EnergyLevel = "low" | "medium" | "high"

type Task = {
  id: string
  title: string
  category: LifeArea
  energy: EnergyLevel
  frequency: "daily" | "weekly" | "monthly"
  lastCompleted?: Date
  emotionalImpactScore?: number
}
```

---

## 5.2 Default Tasks (Preloaded)

### 🧹 Home

* Wipe kitchen counter (low)
* Do laundry (medium)
* Deep clean bathroom (high)
* Change bedsheets (medium)

### 💻 Digital Hygiene

* Clean 20 gallery photos (low)
* Unsubscribe from 5 emails (low)
* Organize downloads folder (medium)
* Backup files (medium)
* Update passwords (high)

### 🏋 Health

* 10 min stretch (low)
* 20 min walk (medium)
* Strength workout (high)
* Meal prep for week (high)

### 💰 Finance

* Review expenses (low)
* Update budget sheet (medium)
* Cancel unused subscription (low)

### 👥 Relationships

* Call family (low)
* Plan friend meetup (medium)
* Write gratitude message (low)

### 🧠 Self

* Journal 5 mins (low)
* Read 10 pages (low)
* Long-form reflection (medium)

---

# 6. Energy-Based Assignment Engine

## 6.1 Daily Flow

User logs:

* Mood (1–5 scale)
* Energy (low / medium / high)
* Sleep quality (optional)

---

## 6.2 Assignment Logic

### Rules:

| Energy | Tasks Assigned     |
| ------ | ------------------ |
| Low    | 3 low energy tasks |
| Medium | 2 medium + 1 low   |
| High   | 1 high + 2 medium  |

Constraints:

* Avoid repeating same task within 48h
* Balance across life areas
* Avoid overloading one category

---

## 6.3 Shuffle Logic

User can:

* Shuffle once per day
* Reassign within same energy bucket
* Or downgrade if overwhelmed

---

# 7. Daily Dashboard

Displays:

* 3 assigned tasks
* Shuffle button
* Rest Mode toggle
* Maintenance Health Score
* Emotional message (supportive tone)

Example message:

> “You’re low energy today. Let’s keep it gentle.”

---

# 8. Rest Mode

When activated:

* Only 1 micro-task shown
* Encouragement instead of productivity pressure
* No penalty

---

# 9. Maintenance Health Meter

Score calculated based on:

* Task consistency across life areas
* No backlog pressure
* Weighted by category balance

Example:

```ts
healthScore = (completedTasks / dueTasks) * categoryBalanceFactor
```

Displayed as:

* 0–100%
* Color coded

---

# 10. Life Areas Balance Wheel

Implemented using Recharts RadarChart.

Tracks:

* Completion frequency per category
* Displays visual imbalance

Purpose:

* Shows neglected areas
* Encourages holistic life care

---

# 11. Emotional Feedback System

After task completion:
User selects:

* 😌 Felt good
* 😐 Neutral
* 😣 Draining

System:

* Adjusts emotionalImpactScore
* Suggests emotionally positive tasks more frequently

---

# 12. Monthly Report

Includes:

* Total tasks completed
* Energy distribution
* Most neglected life area
* Most emotionally positive tasks
* Screen-time reduction estimate (self-reported)

---

# 13. Engagement Mechanics

### 13.1 No Streaks

Instead:

* “Consistency Score”
* Based on presence, not perfection

### 13.2 Micro Achievements

* “Digital Reset Week”
* “Home Harmony”
* “Energy Listener”

### 13.3 Gentle Notifications (Future)

* Reminder to log energy
* Reminder to review balance

---

# 14. UI Principles

Tone:

* Supportive
* Calm
* No red alerts
* No punishment UI

Color Palette:

* Soft neutrals
* Warm greens
* Muted blues

Components:

* shadcn Cards
* Minimal dashboard
* Large readable typography
* No clutter

---

# 15. Technical Architecture

---

## 15.1 Folder Structure

```
src/
 ├── components/
 ├── features/
 │    ├── auth/
 │    ├── tasks/
 │    ├── energy/
 │    ├── reports/
 │    └── balance/
 ├── store/
 │    └── useAppStore.ts
 ├── services/
 │    └── storage.ts
 ├── hooks/
 ├── pages/
 ├── types/
 └── utils/
```

---

## 15.2 State Management (Zustand)

```ts
type AppState = {
  user: User | null
  tasks: Task[]
  todayTasks: Task[]
  energyLevel: EnergyLevel
  mood: number
  healthScore: number
  assignTasks: () => void
  completeTask: (id: string) => void
  shuffleTasks: () => void
}
```

---

## 15.3 Storage Layer (Abstracted)

```ts
interface StorageService {
  saveUser(user: User): void
  getUser(): User | null
  saveTasks(tasks: Task[]): void
  getTasks(): Task[]
}
```

Later replace with Supabase adapter.

---

# 16. Monetisation Strategy

### Phase 1 – Free

* Core planner
* Balance wheel
* Monthly report

### Phase 2 – Premium ($4–8/month)

* AI task suggestions
* Deeper analytics
* Emotional trend analysis
* Cloud sync
* Team mode

---

# 17. B2B Expansion

Corporate wellness tool:

* Team energy insights
* Anonymous burnout risk index
* Life balance reporting
* HR dashboard

---

# 18. Why This App Is Strong

| Criteria                  | Score (1–5) |
| ------------------------- | ----------- |
| Impact                    | 5           |
| Portfolio differentiation | 5           |
| Monetisable               | 4           |
| Technical feasibility     | 4           |
| Social value              | 5           |
| Not just another planner  | 5           |

---

# 19. Future AI Integration (Optional)

* Energy prediction based on history
* Suggest tasks based on emotional trends
* Detect burnout patterns
* Adaptive task load reduction

---

# 20. Product Positioning

Careactivity is:

* Not a to-do app
* Not a habit tracker
* Not a hustle productivity tool

It is:

> A maintenance and energy-aligned life system.

---

If you’d like next, I can:

* Create a UI wireframe breakdown screen-by-screen
* Generate the Cursor starter prompt to scaffold project
* Or help you design the assignment algorithm in deeper logic detail
