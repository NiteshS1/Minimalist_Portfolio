# Nitesh Singh

Personal site for Nitesh Singh, a backend-focused full stack engineer in Pune. One long page: a canvas hero, selected work, experience, skills, a short bio, and contact.

## What is on the page

- **Hero.** A short headline, an intro, a resume download, and four stats. A canvas sits behind the hero. A preloader covers the first load.
- **Work.** GTsetu is the featured project. Below it: a Go web builder with an image gallery, a Go email worker, and an expense-analyzer API.
- **Experience.** GTsetu and Caygnus.
- **Skills.** Languages, backend, data stores, messaging, cloud, observability, AI, and frontend.
- **About.** A short bio and education.
- **Contact.** Email (copy to clipboard), LinkedIn, GitHub, X, and a Cal.com booking link. The resume is here too. A clock shows the time in Pune.

The header follows the section in view, opens a menu on small screens, and switches between dark and light. Until the visitor chooses, the theme follows the system preference. The choice is stored in `localStorage`.

Page copy for projects, jobs, skills, education, and contact links lives in `src/lib/profile.ts`. The sections read that file.

## Stack

TanStack Start and React 19, Vite, Tailwind CSS, and Nitro for the production server. Vitest covers routing.

## Development

Node.js and npm.

```sh
npm i
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Serve the production build |
| `npm test` | Run the routing test once |
| `npm run test:watch` | Re-run tests when files change |
| `npm run lint` | Lint the project |
| `npm run format` | Format with Prettier |
