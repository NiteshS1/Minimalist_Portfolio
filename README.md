# Terminal, Linux, Samurai Style Portfolio

Personal site for Nitesh Singh, a backend-focused full stack engineer in Pune. The page is one long document styled like a Linux terminal: monospace prompts, numbered sections, and a samurai mark beside the hero.

## What is on the page

- **Home.** A terminal that already ran `whoami` and `cat role.txt`. Type `help` for `about`, `projects`, `experience`, `skills`, `contact`, `clear`, and `reset`.
- **About.** Short bio, education, and what he is working on now.
- **Projects.** GTsetu, a Go web builder with an image gallery, a Go email worker, and an expense-analyzer API.
- **Experience.** GTsetu and Caygnus.
- **Skills.** Languages, data stores, messaging, and infrastructure.
- **Contact.** Email, LinkedIn, and GitHub, plus a resume download.

The header keeps a path prompt (`~/nitesh`), tracks the section in view, and switches between dark and light. The choice is stored in `localStorage`.

Copy for the page lives in `src/lib/profile.ts`. The terminal and the sections both read that file.

## Stack

TanStack Start and React, Vite, Tailwind CSS, and Nitro for the production server.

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
| `npm run preview` | Serve the production build |
| `npm test` | Run the routing test |
| `npm run lint` | Lint the project |
