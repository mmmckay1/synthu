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
    <img src="web/public/sound (1).png" alt="Logo" width="80" height="80">
  </a>

<h3 align="center">SynthU</h3>

  <p align="center">
    An Interactive, Educational Web-based Synthesizer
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

[![Product Name Screen Shot][product-screenshot]](https://example.com)

SynthU is a browser-based application that teaches beginning synthesis and sound design, geared towards those new to either subject. The home page consists of SynthDude, a basic subtractive synthesizer that the user is free to play around with and craft whatever sound they like. 

On the Learn page, users are able to work through interactive lessons after signing in. For each lesson, the topic is first explained. Then, the user listens to a target synth patch explaining the concept, and tries to change the parameter to match the correct value based on listening to the audio of the target patch. This serves two educational purposes. First, it teaches the function of each piece of a synth. Second, it builds ear training and sound recognition. For each lesson, the user has as many tries as they want to get it correct, but they are also allowed to give up after four attempts and the answer is supplied to them. 

Each chapter culminates in a short, graded quiz. Quizzes are similar to the lessons in terms of attempting to match the target patch, yet the user is allowed only one attempt. Grades are given upon completion, and all grades are available for viewing on the profile page. 


This is currently my capstone project for a Software Engineering degree, but I hope that I can grow it into much more. Have fun, learn a lot, and welcome to SynthU!

### Features
**Freeplay:** A fully playable subtractive synth with adjustbale parameters and an oscilloscope to view the waveform.

**Lessons:** Guided lessons that utilize ear training to teach aspects of the synth; uses specialized per-parameter scoring to show progress to answer.

**Quizzes:** Quizzes unlocked upon completion of all lessons in the chapter.  Each quiz question allows one attempt, and is scored on the server.

**Progress-tracking:** Lesson completion status and quiz scores are shown on Profile page.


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

This is an example of how you may give instructions on setting up your project locally.
To get a local copy up and running follow these simple example steps.

### Prerequisites

This is an example of how to list things you need to use the software and how to install them.
* npm
  

```sh
  npm install npm@latest -g
  ```

### Installation

1. Get a free API Key at [https://example.com](https://example.com)
2. Clone the repo
   

```sh
   git clone https://github.com/mmmckay1/synthu.git
   ```

3. Install NPM packages
   

```sh
   npm install
   ```

4. Enter your API in `config.js`
   

```js
   const API_KEY = 'ENTER YOUR API';
```

5. Change git remote url to avoid accidental pushes to base project
   

```sh
   git remote set-url origin mmmckay1/synthu
   git remote -v # confirm the changes
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE EXAMPLES -->

## Usage

Use this space to show useful examples of how a project can be used. Additional screenshots, code examples and demos work well in this space. You may also link to more resources.

_For more examples, please refer to the [Documentation](https://example.com)_

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->

## Roadmap

* [ ] Feature 1
* [ ] Feature 2
* [ ] Feature 3
    - [ ] Nested Feature

See the [open issues](https://github.com/mmmckay1/synthu/issues) for a full list of proposed features (and known issues).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->

## License

Distributed under the project_license. See `LICENSE.txt` for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->

## Contact

Your Name - [@twitter_handle](https://twitter.com/twitter_handle) - email@email_client.com

Project Link: [https://github.com/mmmckay1/synthu](https://github.com/mmmckay1/synthu)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->

## Acknowledgments

* []()
* []()
* []()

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
