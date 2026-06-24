# The Last-Minute Life Saver
## Comprehensive Product & Architecture Documentation

### 1. Product Vision
"The Last-Minute Life Saver" is an empathetic, proactive AI productivity companion designed to transition users from passive task recording to active execution. Rather than reminding users of what they are failing to do, the system acts as a behavioral psychologist, accountability partner, and deadline rescue system—dynamically adapting to their personality, mood, and available time windows to ensure critical tasks are completed.

### 2. User Journey
1. **Onboarding**: Users complete a scientifically-backed personality framework test (e.g., assessing traits like Chronic Procrastination, Perfectionism, Deadline Sprinting).
2. **Daily Check-In**: The user inputs their current mood and energy level (e.g., Low Energy, Overwhelmed).
3. **Smart Planning**: The AI dynamically recalibrates the day's tasks, suggesting optimal work durations and matching tasks to the user's current cognitive state.
4. **Execution & Micro-Stepping**: Large tasks are automatically broken down into atomic steps. The user selects a time window (e.g., "I have 15 minutes"), and the system serves the perfect micro-task.
5. **Panic Mode (When Risk is High)**: If a deadline is heavily at risk, the user hits the "Panic Button." The system strips away non-essentials and generates an emergency catch-up plan.
6. **Reflection**: The AI updates the user's behavioral profile based on completion rates and provides productivity insights.

### 3. Feature Breakdown
- **Personality-Based Engine**: Customizes interventions based on 9 distinct psychological archetypes.
- **Mood & Energy Analysis**: Adapts task recommendations to emotional readiness.
- **AI Task Prioritization Engine**: Calculates Priority Score, Deadline Risk, and Completion Probability.
- **Deadline Risk Predictor & Future Self Simulator**: Visually demonstrates the compounded cost of delaying a task to a future day.
- **AI Task Breakdown Agent**: Recursively splits overwhelming tasks into single actionable steps.
- **Smart Dynamic Planner**: Auto-reorders the schedule based on real-time context.
- **Time Window Matching**: Recommends the highest-leverage task for exact free-time increments (5m, 15m, 30m).
- **Procrastination Pattern Detection**: Identifies avoidance behaviors and suggests targeted interventions.
- **Accountability Companion System**: A digital pet or future-self avatar whose health correlates with user task completion.
- **Face Scan To Avatar**: Generates personalized 3D/Voxel companions.
- **Panic Button**: Instantly generates an emergency focus roadmap.
- **Insights Dashboard**: Visualizes behavioral trends and risk trajectories.

### 4. Innovation Analysis
Traditional tools (Todoist, Notion) are passive databases; they require high executive function to manage. The innovation here is **Context-Aware Proactivity**. By combining LLM-driven cognitive breakdown with emotional state tracking, the system lowers the activation energy required to start working.

### 5. Competitive Advantage
- **Emotionally Intelligent**: Adapts to burnout instead of inducing it.
- **Agentic vs. Static**: Uses specialized agents to actively manage the user's time.
- **Visual Accountability**: Gamified empathy via the Accountability Companion ensures retention.

### 6. Agentic AI Design
The architecture relies on a **Multi-Agent Orchestration Model**:
- **Master Router Agent**: Analyzes user input (mood, time) and delegates to sub-agents.
- **Planner Agent**: Manages the schedule and calculates Deadline Risks.
- **Breakdown Agent**: Converts high-level tasks into micro-steps using chain-of-thought logic.
- **Intervention Agent**: Monitors for procrastination patterns and triggers the Panic Protocol when necessary.

### 7. Google Technology Mapping
- **Gemini API & Vertex AI**: Powers the core multi-agent reasoning, task breakdown, and emotional analysis features using structured function calling.
- **Google AI Studio**: Used for prompt engineering and testing the personality/mood heuristic models.
- **Firebase Auth**: Secure, frictionless user authentication.
- **Firestore**: Real-time NoSQL database to store tasks, user behavioral graphs, and agent states.
- **Firebase Storage**: Stores user-uploaded profile images and face-scan data for avatars.
- **Firebase Hosting & Cloud Run**: Scalable deployment for the frontend application and backend services.
- **Cloud Functions**: Executes background cron jobs (e.g., daily risk recalculation, accountability pet health decay).

### 8. Full System Architecture
**Client-Side (React/Vite)**
- **State Management**: React Context + Zustand for local behavioral state.
- **UI Framework**: Tailwind CSS with Framer Motion for cognitive ease and gamified feedback.
**Server-Side (Node.js/Express on Cloud Run)**
- **API Gateway**: RESTful endpoints bridging the client to Firestore and Gemini.
- **Agent Services**: LangChain/GenAI SDK instances orchestrated via Express controllers.
**Data Layer**
- Firestore (Document-based mapping of Users -> Tasks -> Logs).

### 9. Database Schema (Firestore)
- **`users/{userId}`**: `{ personalityType, currentMood, energyLevel, petHealth, createdAt }`
- **`tasks/{taskId}`**: `{ userId, title, deadline, estTime, subTasks[], priorityScore, riskLevel, status }`
- **`logs/{logId}`**: `{ userId, actionType, duration, emotionalStateId, timestamp }`

### 10. API Design (RESTful)
- `POST /api/analyze-state`: Ingests mood/energy, returns adaptive plan.
- `POST /api/tasks/breakdown`: Sends task to Gemini Breakdown Agent, returns micro-tasks.
- `POST /api/panic`: Triggers emergency protocol, returns stripped-down rescue plan.
- `GET /api/insights`: Returns weekly procrastination trends.

### 11. UI/UX Design System
- **Color Palette**: Primary Blue (Trust, Focus), Primary Green (Growth, Calm), Soft Neutral White/Gray backgrounds.
- **Typography**: Inter (Clean clarity for UI) and Space Grotesk (Modern, numeric displays).
- **Principles**: Glassmorphism elements for elevation, minimal layout to reduce cognitive load, smooth micro-interactions for rewarding completions. No chaotic particle effects; focus on deep, clean aesthetics.

### 12. Folder Structure
```text
/src
  /assets        # Images, icons, avatars
  /components    # Reusable UI (Cards, Buttons, Progress Bars)
  /features      # Domain-specific modules (Dashboard, PanicMode, Planning)
  /hooks         # Custom React hooks (useGemini, useAuth)
  /lib           # Utilities (Tailwind cn, validators)
  /services      # API clients and Gemini orchestration logic
  /store         # Global state management
  /types         # TypeScript interfaces
```

### 13. Complete Phase-Wise Development Plan

#### PHASE 1: Scaffolding & Core Auth
- **Goal**: Establish secure foundation and user profile structure.
- **Features**: Firebase Auth, DB Configuration, Landing Page, Personality Quiz UI (static).
- **Deliverables**: Deployed initial shell.
- **Handoff**: Future phases must assume `userId` is available globally in context.

#### PHASE 2: Task Engine & Breakdown Agent
- **Goal**: Implement the core CRUD for tasks and the Gemini Breakdown Agent.
- **Features**: Task Creation, List View, Gemini Function Calling for task breakdown.
- **API Contracts**: `/api/tasks` implemented.
- **Handoff**: The Planner Agent in Phase 3 will rely exclusively on the micro-tasks generated here.

#### PHASE 3: Mood Analysis & Dynamic Planner
- **Goal**: Introduce context-awareness.
- **Features**: Mood/Energy Selector, Time Window matching algorithm.
- **Database Changes**: Add `moodLogs` sub-collection.
- **Handoff**: The planner's output must be modular enough for the Panic Button to strip it down in Phase 5.

#### PHASE 4: Accountability Companion
- **Goal**: Introduce Gamification.
- **Features**: Render visually responsive Pet/Avatar. Bind pet health to the task completion rate state.
- **Risks**: UI performance drops if animations are heavy. Mitigation: Use Framer Motion layout animations sparingly.

#### PHASE 5: Panic Mode & Analytics Dashboard
- **Goal**: Emergency rescue features and data visualization.
- **Features**: One-click Panic Button, Charts for Productivity Trends.
- **Testing**: Simulate overdue tasks to ensure the Panic Agent fires correctly.

### 14. Handoff Documents Between Phases
*Provided dynamically within the codebase documentation structure as Phase milestones are hit. Each phase outputs a `PHASE_X_COMPLETION.md` detailing exact Firestore indices created and environment variables updated.*

### 15. Deployment Plan
- **CI/CD**: GitHub Actions integrated with Firebase Hosting (Client) and Google Cloud Run (Backend).
- **Environments**: Staging (for prompt tuning) & Production.

### 16. Hackathon Pitch Positioning
**Hook**: "We've all ignored a to-do list reminder. Reminders don't work when you're overwhelmed; interventions do."
**Demo Flow**: Show a heavily overdue task -> Hit Panic Button -> Watch Gemini instantly restructure the day -> Complete a 5-minute initial step -> Watch Accountability Pet become happy.

### 17. Evaluation Criteria Maximization
- **Problem Solving (20%)**: Directly targets executive dysfunction, not just memory.
- **Agentic Depth (20%)**: Multi-agent routing (Planner, Breakdown, Panic) based on live behavioral variables.
- **Google Tech (15%)**: Deep structural reliance on Gemini function calling, Firestore real-time sync, and Firebase Auth.
- **Product Experience (10%)**: Clean, low-cognitive-load UI using Blue/Green psychology.

### 18. Technical Risks & Mitigation
- **Risk**: LLM Latency during Task Breakdown.
- **Mitigation**: Optimistic UI updates. Show skeleton loaders and stream responses.
- **Risk**: Hallucinations in the Planner.
- **Mitigation**: Strict JSON validation (Structured Output) for all Gemini responses.

### 19. MVP Scope
- Personality onboarding (Mocked logic, real UI).
- Real-time Mood/Energy check-in.
- Gemini-powered Task Breakdown.
- The "Panic Button" emergency view.
- Basic Accountability Pet (UI visual).

### 20. Post-MVP Roadmap
- Wearable integration (Biometric stress detection).
- Calendar bi-directional sync.
- 3D Face-scanned Avatars using WebGL.
- Voice-based check-ins using Gemini Live API.
