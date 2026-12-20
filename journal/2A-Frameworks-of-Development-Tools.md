---
title: "Experiment 2A - Frameworks of Development Tools"
date: 2026-12-14
tags: [nodejs, expressjs, angular, react, mongodb, frameworks]
layout: journal
permalink: /journal/2A.html
experiment: "2A"
description: "Study of the features, architecture and applications of Node.js, Express.js, Angular, React and MongoDB, and how they integrate in MERN/MEAN stacks."
commit_url: "https://github.com/harshad-codes/full-stack-technologies/commit/cfa4b2ccf9bb6a38ca7d5765d6377a592d6c6b28"
commit_note: "Original experiment date and commit date: 14 December 2026 (committed in cfa4b2c)."
---

## What I learned
- **Node.js:** An open-source, cross-platform JavaScript runtime built on Chrome's V8 engine that executes JavaScript outside the browser. It uses asynchronous, non-blocking I/O and an event loop with an OS/worker pool to handle multiple requests efficiently, plus npm for package management. Used for web servers, REST APIs, real-time chat and streaming apps.
- **Express.js:** A minimal, flexible web framework for Node.js focused on routing (`GET`, `POST`, `PUT`, `DELETE`), middleware, static file serving, and request–response handling for REST APIs and back-end services.
- **Angular:** An open-source, TypeScript-based front-end framework maintained by Google for building single-page applications (SPAs), enterprise apps and dashboards. Key features include component-based architecture, data binding, dependency injection, and built-in routing and forms.
- **React:** An open-source JavaScript library developed by Meta for building interactive UIs from reusable components. Key features include JSX syntax, the Virtual DOM, props and state management, and hooks such as `useState` and `useEffect`.
- **MongoDB:** An open-source, document-oriented NoSQL database storing data in flexible JSON-like BSON documents organized as **Database → Collection → Document → Field : Value**. It supports flexible schemas, indexing, replication for high availability, and sharding for horizontal scalability.
- **Full Stack Integration:** Node.js, Express.js, Angular or React, and MongoDB connect cleanly over HTTP/JSON to form the **MEAN** and **MERN** stacks.

## What I built / tried
- Documented the introduction, core features, typical applications and architecture of all five technologies in the academic repository (`journal/2026-12-14/02-A-frameworks-of-development-tools.md`).
- Mapped six Mermaid architecture diagrams in the original notes: the Node.js Event Loop, Express.js Request–Response Cycle, Angular Component Architecture, React Rendering Process, MongoDB Data Structure, and Full Stack Integration.

## Problems I faced and how I solved them
- This was a conceptual study experiment, so no coding or setup errors occurred during Experiment 2A itself (tool installation issues were encountered and resolved separately in Experiment 2B).
- Organizing each technology consistently around its introduction, features, applications and architecture diagram made it easier to compare Angular (full framework) and React (UI library) side by side.

## Questions I still have
- How does the Node.js event loop decide which operations are handled immediately versus offloaded to the worker pool?
- In what situations does Angular's built-in structure pay off over React's flexibility?
- How do MongoDB indexing and sharding behave under heavy read/write workloads in practice?

## Link
- Commit (14 December 2026): [View Original Commit](https://github.com/harshad-codes/full-stack-technologies/commit/cfa4b2ccf9bb6a38ca7d5765d6377a592d6c6b28)
- Original file: [02-A-frameworks-of-development-tools.md](https://github.com/harshad-codes/full-stack-technologies/blob/main/journal/2026-12-14/02-A-frameworks-of-development-tools.md)
