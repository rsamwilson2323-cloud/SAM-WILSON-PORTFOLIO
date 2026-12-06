# Sam Wilson Portfolio — Interactive Developer Workspace

A chat-app-inspired, interactive developer portfolio for **Sam Wilson**, an B.E. CSE (AI & ML) student. Instead of a long scrolling page, the site feels like a workspace: an icon rail, a searchable explorer of projects, a main content pane and a details panel. It shows ten featured GitHub projects, each with its own overview, features, tech stack, architecture, gallery and live README.

---

## Table of Contents

- [Overview](#overview)
- [Featured Projects](#featured-projects)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Data & Persistence](#data--persistence)
- [Live GitHub Integration](#live-github-integration)
- [Pages & Routes](#pages--routes)
- [Project Gallery](#project-gallery)
- [Running the Project](#running-the-project)
- [Testing](#testing)
- [Customizing](#customizing)

---

## Overview

The layout has four areas that work together:

| Area | Role |
|---|---|
| **Icon rail** (far left) | Quick links to Welcome, Projects, About, Skills, Experience, Education and Contact, plus the profile picture. |
| **Explorer** (left) | Search box, filter tabs (All / Projects / AI & ML), the ten featured projects and the personal sections. |
| **Workspace** (center) | The page you are viewing. The top bar has the **GitHub** and **LinkedIn** icons side by side for quick access. |
| **Details panel** (right) | Profile or project details, tech tags, live GitHub numbers, quick links and a résumé download. |

On mobile the explorer and details panel become drawers, so one main pane is visible at a time.

---

## Featured Projects

Ten projects, shown in this order everywhere on the site:

| # | Project | Category | Repository |
|---|---|---|---|
| 1 | **NOVA AI** | AI & Automation | [NOVA-AI-PA](https://github.com/rsamwilson2323-cloud/NOVA-AI-PA) |
| 2 | **FormForge AI** | AI & Automation | [FormForge-AI](https://github.com/rsamwilson2323-cloud/FormForge-AI) |
| 3 | **Sam Cloud IDE** | Developer Tools | [Sam-Cloud-IDE](https://github.com/rsamwilson2323-cloud/Sam-Cloud-IDE) |
| 4 | **NexChat** | Full Stack | [NexChat](https://github.com/rsamwilson2323-cloud/NexChat) |
| 5 | **WiFi Chat App** | Networking | [wifi-chat-app](https://github.com/rsamwilson2323-cloud/wifi-chat-app) |
| 6 | **IP-Based Data Transfer** | Networking | [IP-Based-Data-Transfer-Chat](https://github.com/rsamwilson2323-cloud/IP-Based-Data-Transfer-Chat) |
| 7 | **Image Downloader** | Automation | [Automatic-Image-Download-From-Web](https://github.com/rsamwilson2323-cloud/Automatic-Image-Download-From-Web) |
| 8 | **Emotion Detection** | Computer Vision | [Emotion-Detection](https://github.com/rsamwilson2323-cloud/Emotion-Detection) |
| 9 | **Hospital Management** | Full Stack | [hospital-management-system](https://github.com/rsamwilson2323-cloud/hospital-management-system) |
| 10 | **FoodieHub Express** | Full Stack | [foodiehub-express](https://github.com/rsamwilson2323-cloud/foodiehub-express) |

---

## Tech Stack

### Frontend
- **React 19** + **TypeScript**
- **TanStack Start** and **TanStack Router** (file-based routing, SSR-ready)
- **TanStack Query** (GitHub data fetching, caching and fallback)
- **Tailwind CSS v4** (via the `@tailwindcss/vite` plugin)
- **shadcn/ui** + **Radix UI** primitives (dialog, tabs, tooltip and more)
- **Lucide React** (icons)
- **react-markdown** (renders each repository README)
- Google Fonts: Space Grotesk, DM Sans, JetBrains Mono

### Tooling
- **Vite** (dev server and build)
- **Vitest** + **Testing Library** (tests)
- **ESLint** + **Prettier** (code quality)

---

## Project Structure

```
SAM_WILSON_PORTFOLIO/
├── run.bat                        # Windows one-click: installs packages, then starts the site
├── package.json
├── vite.config.ts
├── tsconfig.json
│
└── src/
    ├── routes/
    │   ├── __root.tsx             # App shell, head tags, error/404 pages
    │   ├── index.tsx              # "/" welcome page
    │   ├── $section.tsx           # /about, /skills, /experience, /education, /github, /linkedin, /contact, /projects
    │   └── projects_.$slug.tsx    # /projects/:slug (supports ?tab=gallery)
    │
    ├── components/
    │   ├── portfolio/
    │   │   ├── shell.tsx              # Rail, explorer, top bar, details panel
    │   │   ├── welcome.tsx            # Landing screen
    │   │   ├── section-page.tsx       # About, skills, experience, education, GitHub, LinkedIn, contact
    │   │   ├── project-workspace.tsx  # Project tabs (overview → repository)
    │   │   ├── project-gallery.tsx    # Gallery grid + viewer
    │   │   ├── featured-card.tsx      # Project card with Gallery shortcut
    │   │   └── project-icon.tsx
    │   └── ui/                    # shadcn/ui components
    │
    ├── data/
    │   ├── profile.ts             # Name, links, skills, experience, sections list
    │   ├── projects.json          # The ten projects + README snapshots
    │   └── github-profile.json    # Fallback GitHub numbers
    │
    ├── services/
    │   └── github.ts              # Live GitHub profile and README requests
    │
    ├── assets/
    │   ├── favicon.ico            # Browser tab icon
    │   ├── portrait.png
    │   ├── resume.pdf
    │   ├── nova-workflow.png
    │   ├── formforge-workflow.png
    │   ├── foodie-cover.jpg
    │   └── gallery/<project-slug>/    # Drop your screenshots here
    │
    ├── styles.css                 # Theme tokens and layout styles
    └── test/                      # Vitest tests
```

---

## How It Works

### Navigation
1. The rail, explorer and top bar are rendered once by the shell and stay in place.
2. Clicking a project or section changes only the center pane through the router.
3. The explorer search filters projects and sections as you type.
4. The details panel changes with context: profile details on general pages, repository details on project pages.

### Project Workspace
Each project opens with six tabs:

| Tab | Content |
|---|---|
| **Overview** | The idea, the challenge and solution, tech chips, link to the source. |
| **Features** | Full feature list. |
| **Technology** | Tech stack and repository languages. |
| **Architecture** | Step-by-step workflow, plus the real diagram where one exists. |
| **Gallery** | Screenshots and visual cards. |
| **Repository** | The project's README rendered from GitHub. |

### Contact
The contact form opens the visitor's email app with a prepared draft. It does not send anything by itself, and there is no backend or database. Call, WhatsApp, email, GitHub and LinkedIn links all go to the real accounts.

---

## Data & Persistence

The site uses **no database**. Everything is stored in plain files:

| File | Purpose |
|---|---|
| `src/data/profile.ts` | Contact links, summary, skills, experience and the list of pages. |
| `src/data/projects.json` | Title, tagline, category, stack, features, workflow, languages and README snapshot for each project. |
| `src/data/github-profile.json` | Saved GitHub numbers, used only until live numbers arrive or if GitHub is unreachable. |
| `src/assets/resume.pdf` | The résumé offered in "Download résumé". |

---

## Live GitHub Integration

| Item | Behaviour |
|---|---|
| **Stars, Forks, Last update, Languages (per project)** | Fetched live from each repository on the project page and re-checked every 5 minutes. |
| **Repositories, Followers, Following** | Fetched from the public GitHub API on every load and re-checked every 5 minutes. A small "Live" or "Saved data" label next to the numbers shows which one you are seeing. |
| **Project READMEs** | Fetched from GitHub; the saved copy in `projects.json` is shown if GitHub is unavailable. |
| **Featured count** | Fixed at the number of projects in `projects.json`. |
| **Limits** | No token is needed. GitHub allows 60 anonymous requests per hour per visitor; beyond that the saved data is shown instead. |

---

## Pages & Routes

| Route | Page |
|---|---|
| `/` | Welcome and featured projects |
| `/projects` | Searchable collection of all projects |
| `/projects/:slug` | A single project workspace |
| `/projects/:slug?tab=gallery` | Opens directly on the Gallery tab |
| `/about` | About me |
| `/skills` | Skills grouped by category |
| `/experience` | Internships and experience |
| `/education` | Education |
| `/github` | GitHub profile and featured repositories |
| `/linkedin` | LinkedIn profile summary and link |
| `/contact` | Contact options and email draft form |

---

## Project Gallery

Every project has a Gallery, reachable from its **Gallery** tab or the **Gallery** link on its project card. Tiles open in a viewer with Previous / Next controls.

- **Your own screenshots**: put image files (`png`, `jpg`, `jpeg`, `webp`, `gif`, `avif`) in `src/assets/gallery/<project-slug>/` and they appear automatically.
- **Repository images**: NOVA AI and FormForge AI show their workflow diagrams, and FoodieHub shows its cover image.
- **Generated cards**: every project also gets cards for how it works, key features, tech stack and repository stats, built from its own data.

Project slugs (used in the URL and in the gallery folder name) are in `src/data/projects.json`, for example `nova-ai` and `formforge-ai`.

---

## Running the Project

### Prerequisites
- **Node.js 22.12 or newer** (npm included) from [nodejs.org](https://nodejs.org)
- An internet connection for the first install and for the web fonts

### Windows (one click)
Double-click **`run.bat`**. It:
1. Checks that Node.js and npm are installed.
2. Downloads all required packages.
3. Starts the site and opens it in your browser at **http://127.0.0.1:8080**.

Keep the window open while the site is running. Press `Ctrl + C` to stop.

### Any platform
```bash
npm install
npm run dev -- --host 127.0.0.1 --port 8080
```

### Production Build
```bash
npm run build
```

### Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build |
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Check code with ESLint |
| `npm run format` | Format code with Prettier |

---

## Testing

```bash
npm test
```

Tests check that the ten featured repositories are present, that contact details are correct, that every project route resolves to its own page, and that removed sections stay removed.

---

## Customizing

| To change | Edit |
|---|---|
| Name, email, phone, social links, skills, experience | `src/data/profile.ts` |
| Add or edit a project | `src/data/projects.json` (and add `src/assets/gallery/<slug>/`) |
| Profile picture | `src/assets/portrait.png` |
| Résumé | `src/assets/resume.pdf` |
| Colors and layout | `src/styles.css` |
| GitHub username for live data | `src/services/github.ts` |

---

## Author

**R. Sam Wilson**, B.E. CSE (AI & ML) student, Coimbatore, India

- GitHub: https://github.com/rsamwilson2323-cloud
- LinkedIn: https://www.linkedin.com/in/sam-wilson-14b554385
- Email: rsamwilson2323@gmail.com

---

## License

This project is licensed under the MIT License.
