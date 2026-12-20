---
title: "Experiment 2B - Installation Procedure"
date: 2026-12-14
tags: [setup, nodejs, expressjs, angular, react, vite, mongodb]
layout: journal
permalink: /journal/2B.html
experiment: "2B"
description: "Hands-on installation, configuration, verification and Windows PowerShell troubleshooting for Node.js, Express.js, Angular, React with Vite and MongoDB."
commit_url: "https://github.com/harshad-codes/full-stack-technologies/commit/f6207733cd410044282f006da903a97041358aba"
commit_note: "Original experiment date and commit date: 14 December 2026 (write-up in f620773; Express.js practice files in cfa4b2c; Angular and React practice files in c766465)."
---

## What I learned
- How to install, configure and verify a complete local full stack environment on Windows: **Node.js (`v24.24.0`)**, **npm (`v11.21.3`)**, **Express.js (`^5.3.0`)**, **Angular CLI**, **React with Vite** (JavaScript + ESLint), and **MongoDB Community Server** with **MongoDB Compass**.
- Each tool runs locally on its own development port for quick verification:
  - Express.js server: `http://localhost:3000`
  - Angular dev server: `http://localhost:4200`
  - React (Vite) dev server: `http://localhost:5173`
  - MongoDB local server: `mongodb://localhost:27017`
- How Windows PowerShell's execution policy affects `.ps1` wrapper scripts (`npm.ps1`, `ng.ps1`) and how using the `.cmd` shims (`npm.cmd`, `ng.cmd`) bypasses that block safely without changing global system policies.

## What I built / tried
- **Node.js & npm:** Verified terminal access using `node -v` and `npm.cmd -v`.
- **Express.js:** Initialized a CommonJS project (`npm.cmd init -y`), installed `express` (`^5.3.0`), created `server.js` returning `"Hello! Express server is working."` on `/`, and verified it at `http://localhost:3000`.
- **Angular:** Installed `@angular/cli` globally, scaffolded `angular-practice` with `ng.cmd new angular-practice`, installed dependencies, and ran `ng.cmd serve` at `http://localhost:4200`.
- **React with Vite:** Created `react-practice` using `npm.cmd create vite@latest react-practice` (React with JavaScript and ESLint), installed dependencies, and ran `npm.cmd run dev` at `http://localhost:5173`.
- **MongoDB:** Installed MongoDB Community Server and Compass, connected locally to `mongodb://localhost:27017`, created the `fullstack_practice` database, and created a `users` collection.

```powershell
# Quick verification commands used during setup
node -v
npm.cmd -v
```

## Problems I faced and how I solved them
- **PowerShell blocked `npm.ps1`:** The execution policy restricted script execution → ran `npm.cmd` instead of `npm`.
- **PowerShell blocked `ng.ps1`:** Same PowerShell script execution restriction → ran `ng.cmd` instead of `ng`.
- **React/Vite `spawnSync cmd.exe ENOENT`:** The Vite installer failed to launch `cmd.exe` during automatic dependency installation → navigated into `react-practice/` manually and ran `npm.cmd install` followed by `npm.cmd run dev`.
- **MongoDB installer could not auto-close apps:** Running applications were holding files needed by the installer → closed those applications and resumed the installation.
- No significant installation issues were encountered with Express.js.

## Questions I still have
- How can I configure PowerShell or my terminal profile cleanly so I understand the security implications of execution policies versus using `.cmd` shims?
- How do I connect the Express.js server directly to the local `fullstack_practice` MongoDB database using Mongoose or the official driver?
- How do production builds differ from `ng serve` and `vite` dev servers?

## Link
- Journal write-up commit (14 December 2026): [View Original Commit](https://github.com/harshad-codes/full-stack-technologies/commit/f6207733cd410044282f006da903a97041358aba)
- Express.js practice files commit (14 December 2026): [cfa4b2c](https://github.com/harshad-codes/full-stack-technologies/commit/cfa4b2ccf9bb6a38ca7d5765d6377a592d6c6b28)
- Angular and React practice files commit (14 December 2026): [c766465](https://github.com/harshad-codes/full-stack-technologies/commit/c76646550ff2c23780a49ad187b83f6eaf1a0232)
- Original file: [02-B-installation-procedures.md](https://github.com/harshad-codes/full-stack-technologies/blob/main/journal/2026-12-14/02-B-installation-procedures.md)
