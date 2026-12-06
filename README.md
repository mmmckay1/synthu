<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->
<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->

[![CI][ci-shield]][ci-url]
[![Issues][issues-shield]][issues-url]

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/mmmckay1/synthu">
    <img src="web/public/knob.svg" alt="Logo" width="80" height="80">
  </a>

<h3 align="center">SynthU</h3>

  <p align="center">
    An Interactive, Educational Web-Based Synthesizer
    <br />
    <a href="https://synthu.vercel.app">View Demo</a>
    &middot;
    <a href="https://github.com/mmmckay1/synthu/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/mmmckay1/synthu/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
          <li><a href="#features">Features</a></li>
          <li><a href="#screenshots">Screenshots</a></li>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
        <li><a href="#environment-variables">Environment Variables</a></li>
        <li><a href="#scripts">Scripts</a></li>
      </ul>
    </li>
    <li><a href="#project-structure">Project Structure</a></li>
    <li><a href="#database">Database</a></li>
    <li>
    <a href="#usage">Usage</a>
    <ul>
    <li><a href="#how-scoring-works">How Scoring Works</a></li>
    </ul>
    </li>
    <li><a href="#testing-and-ci">Testing and CI</a></li>
    <li><a href="#deployment">Deployment</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About The Project

[![Product Name Screen Shot][product-screenshot]](https://synthu.vercel.app)

SynthU is a browser-based application that teaches beginning synthesis and sound design, geared towards those new to either subject. The site opens to a Welcome page, meant to resemble a college acceptance letter. 
The SynthDude page has a basic subtractive synthesizer that the user is free to play around with and craft whatever sound they like. 

On the Learn page, users are able to work through interactive lessons after signing in. For each lesson, the topic is first explained. Then, the user listens to a target synth patch demonstrating the concept, and tries to change the unlocked parameter to match the correct value based on listening to the audio of the target patch. This serves two educational purposes. First, it teaches the function of each piece of a synth. Second, it builds ear training and sound recognition. For each lesson, the user has as many tries as they want to get it correct, but they are also allowed to give up after four attempts, and the answer is supplied to them. 

Each chapter culminates in a short, graded quiz. Quizzes are similar to the lessons in terms of attempting to match the target patch, yet the user is allowed only one attempt. Grades are given upon completion, and all grades are available for viewing on the Profile page. 


This is currently my capstone project for a master's degree in Software Engineering, but I hope that I can grow it into much more. Have fun, learn a lot, and welcome to SynthU!

**Live site:** [synthu.vercel.app](https://synthu.vercel.app)

The API is hosted on Render's free tier, so it can take a minute to wake up the first time the Learn page loads.

### Features
**SynthDude:** A playable subtractive synth (hold 'a' or press the button) with adjustable parameters and an oscilloscope to view the waveform.

**Lessons:** Guided lessons that utilize ear training to teach aspects of the synth; each attempt gets per-parameter scoring that shows how close it is to the target value.

**Quizzes:** Quizzes are unlocked upon completion of all lessons in the chapter. Each quiz question allows one attempt and is scored on the server.

**Progress Tracking:** Lesson completion status, attempts, and quiz scores are shown on the Profile page.


<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Screenshots


**Welcome page**

![Welcome page](docs/welcome.png)

**Lesson result**

![Lesson result](docs/lesson.png)

**Chapter quiz**

![Chapter quiz](docs/quiz.png)

**Profile progress**

![Profile progress](docs/profile.png)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With


* [![React][React.js]][React-url]
* [![TypeScript][TypeScript]][TypeScript-url]
* [![Vite][Vite]][Vite-url]
* [![Web Audio API][WebAudio]][WebAudio-url]
* [![Node.js][Node.js]][Node-url]
* [![Express][Express]][Express-url]
* [![PostgreSQL][PostgreSQL]][PostgreSQL-url]
* [![Supabase][Supabase]][Supabase-url]
* [![Drizzle][Drizzle]][Drizzle-url]
* [![Zod][Zod]][Zod-url]
* [![Vitest][Vitest]][Vitest-url]
* [![GitHub Actions][GitHubActions]][GitHubActions-url]
* [![Vercel][Vercel]][Vercel-url]
* [![Render][Render]][Render-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

Follow these steps to get a local copy of SynthU running on your machine.

### Prerequisites

* Node.js 24 (includes npm)
* A free Supabase project (including the database and Auth)


### Installation

1. Clone the repo
   
   ```sh
   git clone https://github.com/mmmckay1/synthu.git
   ```

2. Install dependencies for web, api, and shared from the repo root
   
   ```sh
   npm ci
   ```

3. Create the env files described in Environment Variables.

4. First build shared so that web and api can use the patch schema and scoring.
   
   ```sh
   npm run build -w shared
   ```

5. Use db:migrate to create the database tables from the Drizzle migrations, and db:seed to fill the tables with all chapters, lessons, and quizzes.
   
   ```sh
   npm run db:migrate -w api
   npm run db:seed -w api
   ```

6. Run the API and web in separate terminals.
    
   ```sh
   npm run dev -w api
   npm run dev -w web
   ```

### Environment Variables
Two files are needed, `api/.env` and `web/.env`. Copy `api/.env.example` to `api/.env` and `web/.env.example` to `web/.env` 
and fill in your own values.

| Variable | File | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | `api/.env` | Postgres connection string |
| `SUPABASE_URL` | `api/.env` | Supabase project URL, the API uses it to verify login tokens |
| `CORS_ORIGINS` | `api/.env` | Comma-separated list of frontend URLs allowed to call the API |
| `VITE_API_URL` | `web/.env` | Base URL the web app calls for the API |
| `VITE_SUPABASE_URL` | `web/.env` | Same as above Supabase URL, browser client uses it for login/sign up |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `web/.env` | Public key that lets the browser talk to Supabase Auth |


### Scripts
| Command | What it does |
| --- | --- |
| `npm run lint` | Lints all three workspaces |
| `npm test` | Runs all tests |
| `npm run build` | Builds shared, api, then web |
| `npm run dev -w web` | Starts the Vite dev server |
| `npm run dev -w api` | Starts the API in dev mode |
| `npm run db:generate -w api` | Creates a migration from the schema changes |
| `npm run db:migrate -w api` | Applies migrations to the database |
| `npm run db:seed -w api` | Loads chapters, lessons, and quizzes |

`-w` runs the script in the specified workspace.


<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- PROJECT STRUCTURE -->
## Project Structure
```
synthu/
├── .github/workflows/ci.yml    # CI: lint, build, test on every push and PR
├── api/                        # Express API (Render)
│   ├── drizzle/                # SQL migrations
│   ├── drizzle.config.ts       # Drizzle config
│   └── src/
│       ├── index.ts            # server setup and routes
│       ├── auth.ts             # verifies Supabase login tokens
│       ├── env.ts              # reads environment variables
│       ├── user.ts             # user helpers
│       └── db/
│           ├── index.ts        # database connection
│           ├── schema.ts       # table definitions
│           └── seed.ts         # loads chapters, lessons, and quizzes
├── docs/                       # screenshots
├── shared/                     # code used by both web and api
│   └── src/
│       ├── patch.ts            # synth patch schema (Zod)
│       ├── scoring.ts          # per-parameter scoring and tolerances
│       ├── lesson.ts           # lesson types and start patches
│       ├── quiz.ts             # quiz types and grading
│       ├── content/            # chapter 1 and 2 lessons and quizzes
│       └── *.test.ts           # Vitest unit tests
├── web/                        # React frontend (deployed on Vercel)
│   ├── public/                 # favicon
│   └── src/
│       ├── audio/              # Web Audio synth engine (voice, context, preview)
│       ├── Freeplay.tsx        # SynthDude synth page
│       ├── Learn.tsx           # chapters and lesson list
│       ├── Lesson.tsx          # single lesson
│       ├── Quiz.tsx            # chapter quiz
│       ├── Profile.tsx         # progress and grades
│       ├── SynthPanel.tsx      # knob panel used by every page
│       ├── Oscilloscope.tsx    # waveform display
│       ├── Welcome.tsx         # home page
│       ├── About.tsx           # about page
│       ├── Header.tsx          # title and navigation tabs
│       └── ...                 # other components and helpers
├── package.json                # npm workspaces root
├── tsconfig.base.json          # shared TypeScript settings
└── vercel.json                 # SPA routing on Vercel
```

SynthU is a monorepo with three npm workspaces. Shared is used by both web and api (hence the name), so the lesson and scoring content is defined once and the server and browser both use that.

### Database

The database runs on Supabase Postgres, and the tables are defined with Drizzle in `api/src/db/schema.ts`. Lesson completion and quiz grades are not stored; they are derived from the attempts and quiz answers.

```mermaid
erDiagram
    AUTH_USERS ||--|| USERS : "has profile"
    USERS ||--o{ ATTEMPTS : makes
    USERS ||--o{ QUIZ_ANSWERS : submits
    CHAPTERS ||--o{ LESSONS : contains
    CHAPTERS ||--o{ QUIZ_QUESTIONS : contains
    LESSONS ||--o{ ATTEMPTS : "attempted in"
    QUIZ_QUESTIONS ||--o{ QUIZ_ANSWERS : "answered in"

    AUTH_USERS {
        uuid id PK "managed by Supabase Auth"
    }
    USERS {
        uuid user_id PK, FK "deleted with the auth user"
        text username UK
    }
    CHAPTERS {
        int chapter_id PK
        text title
        int number UK
        text intro_text
    }
    LESSONS {
        int lesson_id PK
        int chapter_id FK
        jsonb target_patch
        jsonb unlocked_parameters
        text title
        text intro_text
        text explanation
        int number "unique per chapter"
        jsonb start_patch "nullable"
    }
    ATTEMPTS {
        int attempt_id PK
        uuid user_id FK
        int lesson_id FK
        jsonb submitted_patch
        real score
        boolean passed
        boolean gave_up "default false"
        timestamptz submitted_at
    }
    QUIZ_QUESTIONS {
        int question_id PK
        int chapter_id FK
        jsonb target_patch
        jsonb unlocked_parameters
        int number "unique per chapter"
        jsonb start_patch "nullable"
    }
    QUIZ_ANSWERS {
        int answer_id PK
        uuid user_id FK
        int question_id FK
        jsonb submitted_patch
        real score
        boolean passed
        timestamptz submitted_at
    }
```

One answer per user per question is enforced by a unique constraint on (user_id, question_id), which is how quizzes allow only one attempt.


<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE EXAMPLES -->

## Usage

There are two main uses. First, the user can open the freeplay synth tab (SynthDude) and change the parameters to shape the sound however they like. This is for entertainment or self-education purposes. Second, a user can log in and work through the lessons and quizzes in the chapters to learn about how sound design on a synthesizer works. Each lesson explains a concept, then has a target patch that demonstrates it. The user changes the unlocked parameter in order to match the target patch by ear. They are given as many tries as they want. After four attempts, they are allowed to "give up", and the answer is given to them. Quizzes work the same way, yet users are allowed only one attempt per question. The quizzes are then graded based upon how close the submitted parameter value is to the target value.

<!-- HOW SCORING WORKS -->

### How Scoring Works

Scoring compares the user's patch to the target patch one parameter at a time. Only the parameters unlocked in the lesson or quiz question are graded. The scoring code lives in `shared/src/scoring.ts`, so the browser and the API use the same rules.

Each parameter type has its own tolerance rule:

| Parameter | Rule | Tolerance |
| --- | --- | --- |
| Filter cutoff | Logarithmic (octaves) | 1/2 octave |
| Filter resonance | Linear | 0.1 |
| Oscillator mix, sustain level | Linear | 0.05 |
| Oscillator 2 detune | Linear | 5 cents |
| Attack, decay, release | Time | 20 ms or 20% of the target, whichever is larger |
| Waveform, octave, filter type | Exact | Must match |

* **Error** is the distance from the target divided by the tolerance. An error of 1 or less is a **match** (full credit), an error between 1 and 3 is **close** (partial credit that falls from 100% to 0%), and anything above 3 is **far** (no credit).
* **Cutoff is measured in octaves** because people hear frequency logarithmically: a 100 Hz difference is large at 200 Hz but barely audible at 5,000 Hz.
* **Time controls use a percentage** so that long release times are not graded more strictly than short attack times. The 20 ms floor keeps very short times fair.
* **Lessons** are passed when every graded parameter is a match.
* **Quizzes** are scored on the server. A question is passed when the overall score (the average of the parameter scores, out of 100) is at least 80 and no exact-match parameter is wrong. The chapter grade is the average of the question scores.


<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- TESTING&CI -->

## Testing and CI

The `shared/src/*.test.ts` test files contain Vitest unit tests for scoring, lessons, and quizzes. Run them with `npm test`. GitHub Actions runs lint, build, and test on every push and pull request.

<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- DEPLOYMENT -->

## Deployment

* Web on Vercel [synthu.vercel.app](https://synthu.vercel.app) deploys automatically from main
* API on Render free tier, health check [synthu.onrender.com/health](https://synthu.onrender.com/health). Deploys automatically from main.
* Database and Auth on Supabase 

Environment variables are set in each host's dashboard, not the repo.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->

## Roadmap

* [ ] Add more chapters, lessons, and quizzes to cover more aspects of synthesis
* [ ] Add more personalization and data to Profile page
* [ ] Add MIDI input to SynthDude
* [ ] Add spectrum analyzer

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->

## Contact

Matt M.

Project Link: [https://github.com/mmmckay1/synthu](https://github.com/mmmckay1/synthu)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->

## Acknowledgments

* Thanks to othneildrew for hosting the Best-README-Template I used for this README.
* Thanks to my wife for her constant support during this master's program.
* Thanks to all my musician friends for pushing me to be a better musician and explaining these concepts to me all those years ago.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[issues-shield]: https://img.shields.io/github/issues/mmmckay1/synthu.svg?style=for-the-badge
[issues-url]: https://github.com/mmmckay1/synthu/issues
[ci-shield]: https://github.com/mmmckay1/synthu/actions/workflows/ci.yml/badge.svg
[ci-url]: https://github.com/mmmckay1/synthu/actions/workflows/ci.yml
[product-screenshot]: docs/synthdude.png
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[TypeScript]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Vite]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vite.dev/
[WebAudio]: https://img.shields.io/badge/Web_Audio_API-E34F26?style=for-the-badge
[WebAudio-url]: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
[Node.js]: https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white
[Node-url]: https://nodejs.org/
[Express]: https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white
[Express-url]: https://expressjs.com/
[PostgreSQL]: https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white
[PostgreSQL-url]: https://www.postgresql.org/
[Supabase]: https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white
[Supabase-url]: https://supabase.com/
[Drizzle]: https://img.shields.io/badge/Drizzle-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black
[Drizzle-url]: https://orm.drizzle.team/
[Zod]: https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white
[Zod-url]: https://zod.dev/
[Vitest]: https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white
[Vitest-url]: https://vitest.dev/
[GitHubActions]: https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white
[GitHubActions-url]: https://github.com/features/actions
[Vercel]: https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white
[Vercel-url]: https://vercel.com/
[Render]: https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black
[Render-url]: https://render.com/