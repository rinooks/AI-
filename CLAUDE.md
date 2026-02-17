# CLAUDE.md - AI 기본법 자가점검 (AI Basic Law Self-Diagnosis)

## Project Overview

A Korean-language educational web application that helps users understand and self-diagnose their legal obligations under Korea's AI Basic Law (AI 기본법, effective 2026.1.22). Features include an interactive compliance diagnosis questionnaire, educational content on AI regulations, and knowledge-testing quizzes.

## Tech Stack

- **Language:** TypeScript / JavaScript
- **UI Framework:** React 19
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS (loaded via CDN)
- **Icons:** Lucide React
- **Package Manager:** npm
- **Module System:** ES Modules (`"type": "module"`)

## Architecture

### Hybrid Deployment Model

This project has a **dual implementation**:

1. **React source components** (`components/*.tsx`, `App.tsx`, `index.tsx`) — TypeScript/React component source code
2. **Static HTML** (`index.html`) — A self-contained 865-line file with embedded vanilla JavaScript that serves as the actual deployed application

The `index.html` file is the primary deployment artifact. It loads dependencies via CDN (Tailwind, Lucide, React/ReactDOM from esm.sh) and contains all application logic inline. The `.tsx` source files serve as development reference implementations.

### Component Hierarchy

```
Layout
├── Header (navigation, home reset)
└── Main Content (screen-based routing)
    ├── Landing        — Homepage with diagnosis/learning CTAs
    ├── Diagnosis      — 5-step compliance questionnaire
    ├── Analyzing      — Loading/spinner state
    ├── Result         — Diagnosis results with role and duties
    ├── Learn          — Accordion-based educational modules
    ├── Quiz           — 10-question multiple-choice quiz
    └── QuizResult     — Score display and performance feedback
```

### State Management

- Simple client-side state object (no Redux/Zustand/Context)
- Screen states: `landing`, `learn`, `diagnosis`, `analyzing`, `result`, `quiz`, `quiz_result`
- No client-side routing library; screen switching via state changes

### Key Data Files

- **`constants.ts`** — All application data: `DIAGNOSIS_STEPS` (5 questions), `QUIZ_LIST` (10 quiz items), `LAW_LEARNING_DATA` (4 educational modules)
- **`types.ts`** — TypeScript interfaces: `DiagnosisStep`, `Duty`, `DiagnosisResult`, `QuizItem`, `LawLearningItem`

## Project Structure

```
/
├── components/          # React components (.tsx)
│   ├── Analyzing.tsx    # Loading spinner
│   ├── Diagnosis.tsx    # Multi-step questionnaire
│   ├── Header.tsx       # Top navigation bar
│   ├── Landing.tsx      # Homepage
│   ├── Layout.tsx       # Wrapper with background effects
│   ├── Learn.tsx        # Educational content (accordion)
│   ├── Quiz.tsx         # Interactive quiz
│   ├── QuizResult.tsx   # Quiz score display
│   └── Result.tsx       # Diagnosis results
├── constants.ts         # Quiz, diagnosis, and learning data
├── types.ts             # TypeScript type definitions
├── App.tsx              # React app entry (reference)
├── index.tsx            # React mount point (reference)
├── index.html           # Self-contained deployed application
├── vite.config.ts       # Vite build configuration
├── tsconfig.json        # TypeScript compiler settings
├── package.json         # Dependencies and scripts
├── metadata.json        # AI Studio deployment metadata
└── README.md            # Setup instructions
```

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server on http://localhost:3000
npm run build        # Production build (outputs to dist/)
npm run preview      # Preview production build locally
```

## Environment Setup

- Requires **Node.js** installed
- Create `.env.local` with `GEMINI_API_KEY=<your-key>` (referenced in Vite config via `process.env.GEMINI_API_KEY`)
- Dev server binds to `0.0.0.0:3000` (accessible from network)

## Path Aliases

Configured in both `tsconfig.json` and `vite.config.ts`:
- `@/*` maps to the project root directory

## Code Conventions

- **Language:** All UI text and content is in Korean
- **Styling:** Tailwind CSS utility classes; glassmorphism design with gradient backgrounds
- **Animations:** CSS-based (fade-in transitions, floating blob backgrounds, shake feedback, accordion expand)
- **Component pattern:** Functional React components with props; callbacks for parent state updates
- **HTML rendering:** `Learn.tsx` uses `dangerouslySetInnerHTML` for pre-authored HTML content in `constants.ts`
- **No formal linting/formatting tools** configured (no ESLint, Prettier)
- **No test framework** configured (no Vitest, Jest, or test files)
- **No CI/CD pipeline** configured

## Business Logic

### Diagnosis Engine

5-step questionnaire that determines:
1. AI usage category (content creation, business, development, personal)
2. Revenue generation status
3. Public disclosure status
4. High-impact domain classification (medical, hiring, biometric, etc.)
5. Personal data handling

Results assign a **role**, list **duty obligations** (referencing specific law articles like Article 31, 34), and display **badge classifications** (고영향 위험군, 개인정보 취급군, 일반 관리군).

### Quiz System

10 multiple-choice questions (A-D options) with immediate feedback and explanations after each answer. Score-based performance messaging on completion.

### Educational Content

4 accordion modules covering: timing/purpose of the law, affected parties, high-impact AI definition, and labeling requirements.

## Important Notes for AI Assistants

- When modifying application behavior, changes may need to be applied in **both** `index.html` (deployed version) and the corresponding `.tsx` component files to keep them in sync.
- Content changes (quiz questions, diagnosis steps, learning material) should be updated in `constants.ts` and mirrored in `index.html` if applicable.
- The app is mobile-first (`max-w-md` container), so test responsive behavior.
- All user-facing text must be in Korean.
- Respect the existing glassmorphism/gradient visual style when adding UI elements.
