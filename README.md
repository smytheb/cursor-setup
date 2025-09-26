## Starter Boilerplate • Cursor Rules + Project Scaffolding ✨

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=0d1117)](https://react.dev)
[![Express](https://img.shields.io/badge/Express-Backend-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Vite](https://img.shields.io/badge/Vite-Frontend-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

This repository provides a clean, generic starter for full‑stack projects powered by Cursor. It includes opinionated, path‑agnostic rules, a codebase scanner command, and ready‑to‑use documentation templates.

### 🌟 Features
- 🧭 Always‑applied rules in `.cursor/rules/rules.mdc`
- 📚 Reference docs for API, components, state, errors, performance, and workflow
- 🔎 One‑shot "Update Reference Files" scanner command (prints summary and saves JSON)
- 🌗 Dark theme and toast requirements baked into the guidelines
- 🛡️ Auth guidance (cookie + CSRF preferred), global HTTP client pattern
- 🧩 React Query patterns, server state cache keys, and optimistic updates

### 🚀 Quick Start
1) Use this repo as a template or copy the `.cursor/` directory into your project.
2) Adjust environment variables in `.env.example`, then rename to `.env`.
3) Optionally set `API_PREFIX`, ports, and `DATABASE_URL` to match your stack.

### 🧰 Commands
- **Update Reference Files**
  - Runs: `node .cursor/scripts/update-references.js`
  - Output: `.cursor/scan-summary.json`

### 📖 Documentation (Quick Links)
- Main rules: `./.cursor/rules/rules.mdc`
- API reference: `./.cursor/api-reference.md`
- Components: `./.cursor/components.md`
- State management: `./.cursor/state-management.md`
- Error handling: `./.cursor/error-handling.md`
- Development workflow: `./.cursor/dev-workflow.md`
- Performance: `./.cursor/performance.md`
- Commands: `./.cursor/commands/README.md`

### 🧱 Project Structure (starter)
```
.cursor/
├── rules/
│   └── rules.mdc                 # Always-applied main rules
├── api-reference.md              # API routes, models, envs
├── components.md                 # UI & layout components reference
├── state-management.md           # React Query patterns & hooks
├── error-handling.md             # Error boundaries & toasts
├── dev-workflow.md               # Dev scripts, envs, and workflow
├── performance.md                # Perf tips & patterns
├── commands/
│   ├── README.md                 # Custom command docs
│   └── update-references.json    # Command config
└── scripts/
    └── update-references.js      # Scanner script
```

### ⚙️ Environment
See `./.env.example` for a minimal, generic set of variables covering ports, database URL, API prefix, and Vite config (`VITE_API_BASE_URL`).

### 📝 Notes
- No personalized URLs, ports, or paths are committed.
- All docs are phrased as generic templates with placeholders.

