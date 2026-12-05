<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->
<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->
<!--
*** I'm using markdown "reference style" links for readability.
*** Reference links are enclosed in brackets [ ] instead of parentheses ( ).
*** See the bottom of this document for the declaration of the reference variables
*** for contributors-url, forks-url, etc. This is an optional, concise syntax you may use.
*** https://www.markdownguide.org/basic-syntax/#reference-style-links
-->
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
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#features">Features</a></li>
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

SynthU is a browser-based application that teaches beginning synthesis and sound design, geared towards those new to either subject. The home page consists of SynthDude, a basic subtractive synthesizer that the user is free to play around with and craft whatever sound they like. 

On the Learn page, users are able to work through interactive lessons after signing in. For each lesson, the topic is first explained. Then, the user listens to a target synth patch demonstrating the concept, and tries to change the unlocked parameter to match the correct value based on listening to the audio of the target patch. This serves two educational purposes. First, it teaches the function of each piece of a synth. Second, it builds ear training and sound recognition. For each lesson, the user has as many tries as they want to get it correct, but they are also allowed to give up after four attempts, and the answer is supplied to them. 

Each chapter culminates in a short, graded quiz. Quizzes are similar to the lessons in terms of attempting to match the target patch, yet the user is allowed only one attempt. Grades are given upon completion, and all grades are available for viewing on the profile page. 


This is currently my capstone project for a master's in Software Engineering degree, but I hope that I can grow it into much more. Have fun, learn a lot, and welcome to SynthU!

**Live site:** [synthu.vercel.app](https://synthu.vercel.app)

SynthU currently utilizes the free tier of Render's API so it takes a little bit to wake up upon loading the Learn page. Expect to wait a minute or two.

### Features
**Freeplay:** A fully playable subtractive synth with adjustable parameters and an oscilloscope to view the waveform.

**Lessons:** Guided lessons that utilize ear training to teach aspects of the synth; uses specialized per-parameter scoring to show how close the attempt is to the target value.

**Quizzes:** Quizzes unlocked upon completion of all lessons in the chapter. Each quiz question allows one attempt, and is scored on the server.

**Progress Tracking:** Lesson completion status and quiz scores are shown on the Profile page.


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

Follow these upcoming commands to get a local copy of SynthU running on your machine.

### Prerequisites

* npm (Including Node.js 24)
* free Supabase project (including the database and Auth)


### Installation

1. Clone the repo
   

```sh
   git clone https://github.com/mmmckay1/synthu.git
   ```

2. Install web, api, and shared from the repo root
   
  ```sh
   npm ci
   ```

3. Create the env files described in Environment Variables.

4. First build shared so that web and api can use patch schema and scoring.
   
  ```sh
   npm run build -w shared
   ```

5. Use db:migrate to create the database tables from the drizzle, and db:seed to fill the tables with all chapters, lessons, etc.
   
  ```sh
   npm run db:migrate -w api
   npm run db:seed -w api
   ```

6. Use these to run the api and web in separate terminals.
   
  ```sh
   npm run dev -w api
   npm run dev -w web
   ```

### Environment Variables
Two files are needed, `api/.env` and `web/.env`.

| Variable | File | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | `api/.env` | Postgres connection string |
| `SUPABASE_URL` | `api/.env` | Supabase project URL, api verifies login tokens |
| `CORS_ORIGINS` | `api/.env` | Comma-separated list of frontend URLs allowed to call the API |
| `VITE_API_URL` | `web/.env` | Base URL the web app calls for the API |
| `VITE_SUPABASE_URL` | `web/.env` | Same as above Supabase URL, browser client uses for login/sign up |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `web/.env` | Lets client talk to Supabase Auth |


### Scripts
| Command | What it does |
| --- | --- |
| npm run lint | Lints all three workspaces |
| npm test | Runs all tests |
| npm run build | Builds shared, api, then web |
| npm run dev -w web | Starts the Vite dev server |
| npm run dev -w api | Starts the Api in dev mode |
| npm run db:generate -w api | Creates a migration from the schema changes |
| npm run db:migrate -w api | Applies migration to the database |
| npm run db:seed -w api | Loads chapters, lessons, and quizzes |

-w runs the script in the specified workspace.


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
├── shared/                     # code used by both web and api
│   └── src/
│       ├── patch.ts            # synth patch schema (Zod)
│       ├── scoring.ts          # per-parameter scoring and tolerances
│       ├── lesson.ts           # lesson types and start patches
│       ├── quiz.ts             # quiz types and grading
│       ├── content/            # chapter 1 and 2 lessons and quizzes
│       └── *.test.ts           # Vitest unit tests
├── web/                        # React frontend (deployed on Vercel)
│   ├── public/                 # logo and screenshot
│   └── src/
│       ├── audio/              # Web Audio synth engine (voice, context, preview)
│       ├── Freeplay.tsx        # home page synth
│       ├── Learn.tsx           # chapters and lesson list
│       ├── Lesson.tsx          # single lesson
│       ├── Quiz.tsx            # chapter quiz
│       ├── Profile.tsx         # progress and grades
│       ├── SynthPanel.tsx      # knob panel used by every page
│       ├── Oscilloscope.tsx    # waveform display
│       └── ...                 # other components and helpers
├── package.json                # npm workspaces root
├── tsconfig.base.json          # shared TypeScript settings
└── vercel.json                 # SPA routing on Vercel
```

SynthU is a monorepo, so shared is used by both web and api (hence the name). Therefore, lesson and scoring content is defined once and server and browser both use that.

<!-- USAGE EXAMPLES -->

## Usage

As previously stated, there are two main uses.  First, the user can load the freeplay synth and change the parameters to shape the sound however they like. This is for entertainment or self-education purposes. Second, a user can login and work through the lessons and quizzes in the chapters to learn about how sound design on a synthesizer works. Each lesson explains a concept, then has a target patch that demonstrates it. The user changes the unlocked parameter in order to match the target patch by ear. They are given as many tries as they want. After four attempts, they are allowed to "give up", and the answer is given to them. Quizzes work the same way, yet users are allowed only one attempt per question. The quizzes are then graded based upon how close the submitted parameter value is to the target value.


<p align="right">(<a href="#readme-top">back to top</a>)</p>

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

<!-- TESTING&CI -->

## Testing and CI

The test files contain Vitest unit tests for scoring, lessons, and quizzes (npm test). GitHub actions runs lint, build, and test on every push and pull request.

<!-- DEPLOYMENT -->

## Deployment

* Web on Vercel
* API on Render (free tier)
* Database and Auth on Supabase 

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->

## Roadmap

* [ ] Add more chapters, lessons, and quizzes to greater encompass all aspects of synthesizers.
* [ ] Add more personalization and data to profile page.
* [ ] Add midi input to SynthDude
* [ ] Add spectrum analyser

See the [open issues](https://github.com/mmmckay1/synthu/issues) for a full list of proposed features (and known issues).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->

## Contact

Matt M.

Project Link: [https://github.com/mmmckay1/synthu](https://github.com/mmmckay1/synthu)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->

## Acknowledgments

* Thanks to othneildrew for hosting the template that I used for this README on their github repo.
* Thanks to my wife for her constant support during this master's program.
* Thanks to all my musician friends for pushing me to be a better musician and explaining these concepts to me all those years ago.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/mmmckay1/synthu.svg?style=for-the-badge
[contributors-url]: https://github.com/mmmckay1/synthu/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/mmmckay1/synthu.svg?style=for-the-badge
[forks-url]: https://github.com/mmmckay1/synthu/network/members
[stars-shield]: https://img.shields.io/github/stars/mmmckay1/synthu.svg?style=for-the-badge
[stars-url]: https://github.com/mmmckay1/synthu/stargazers
[issues-shield]: https://img.shields.io/github/issues/mmmckay1/synthu.svg?style=for-the-badge
[issues-url]: https://github.com/mmmckay1/synthu/issues
[ci-shield]: https://github.com/mmmckay1/synthu/actions/workflows/ci.yml/badge.svg
[ci-url]: https://github.com/mmmckay1/synthu/actions/workflows/ci.yml
[license-shield]: https://img.shields.io/github/license/mmmckay1/synthu.svg?style=for-the-badge
[license-url]: https://github.com/mmmckay1/synthu/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/linkedin_username
[product-screenshot]: web/public/FreeplayScreenshot.png
<!-- Shields.io badges. You can a comprehensive list with many more badges at: https://github.com/inttter/md-badges -->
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