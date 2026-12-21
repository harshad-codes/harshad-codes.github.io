---
title: "Experiment 3 - JavaScript Experiment Lab"
date: 2026-12-21
tags:
  - javascript
  - functions
  - arrays
  - strings
  - objects
  - json
  - file-handling
  - github-pages
layout: journal
permalink: /journal/3.html
experiment: "3"
description: "Browser-based Student Record Explorer demonstrating JavaScript functions, arrays, strings, objects, JSON import/export and browser file handling."
commit_url: "https://github.com/harshad-codes/javascript-experiment-lab/commit/9e1d0172be262474ab7dab6e37b4c18aef666dd3"
commit_note: "Experiment and journal date: 21 December 2026. Final decimal-mark form correction verified live in commit 9e1d017."
---

## What I learned

- How JavaScript **functions** can be reused for separate tasks such as calculating grades, finding the average and highest marks, rendering records, updating statistics, searching, deleting records, importing and exporting JSON, and resetting sample data.
- How an **array of objects** can represent application data. Each student record is stored as an object containing `id`, `name`, `subject`, and `mark`, while array methods such as `push()`, `forEach()`, `filter()`, `map()`, and `reduce()` are used to add, display, search, transform, and summarise the records.
- How **string methods** improve searching and input handling. `trim()` removes unnecessary spaces, `toLowerCase()` makes comparisons case-insensitive, and `includes()` supports partial searches by student name or subject.
- How **objects** group related properties into one record and make the data easier to render, validate, export, and import.
- How browser **file handling** works with JSON. `JSON.stringify()` converts records into downloadable JSON text, a `Blob` creates the export file, and `file.text()` with `JSON.parse()` reads and converts an imported JSON file back into JavaScript data.
- Why imported data must be validated before it replaces existing records. Invalid JSON or invalid student data should show a clear message and preserve the current records.
- How a static HTML, CSS, and JavaScript application can be published using **GitHub Pages** without a server, database, Node.js installation, or external library.

## What I built / tried

- Built the **Student Record Explorer**, a browser-based student-record management application using HTML, CSS, and vanilla JavaScript.
- Added five sample student records that load when the application opens.
- Implemented adding student records with name, subject, and mark, followed by automatic grade calculation.
- Implemented instant searching by partial student name or subject, ignoring letter case.
- Displayed the total number of students, average mark, highest mark, and the number of records currently shown during a search.
- Implemented record deletion with immediate updates to the table and summary statistics.
- Implemented JSON export so the current records can be downloaded as `student-records.json`.
- Implemented JSON import with validation for the file structure, student fields, IDs, and mark range.
- Added a reset option to restore the original sample records after confirmation.
- Added a **JavaScript Concepts Demonstrated** section explaining how functions, arrays, strings, objects, and file handling are used in the application.
- Added the grade scale, visible search label, clearer feedback messages, accessibility improvements, responsive layout checks, and links to the GitHub source, README, and portfolio.
- Corrected the README with the live-demo link, standalone local-run instructions, and the correct GitHub Pages deployment details.
- Tested the complete faculty procedure: observing sample records, adding a record, searching, checking statistics, deleting a record, exporting JSON, importing valid JSON, testing invalid JSON, and resetting the sample data.

## Problems I faced and how I solved them

- **The five JavaScript concepts were implemented but not explained on the live page:** A faculty member viewing only the application could see the features but not clearly identify the learning concepts behind them → added a compact “JavaScript Concepts Demonstrated” section mapping each concept to an existing feature.
- **Feedback messages were easy to miss:** Success and validation messages appeared below the Data Management section, far from the form → moved the feedback into a visible sticky notification area.
- **Search results and statistics could be confusing:** The table showed filtered records while the statistics continued to represent all current records → added “Showing X of Y records” and clarified that the statistics are calculated for all current records.
- **Invalid-import feedback was too general:** The application rejected invalid files but did not explain the exact problem → added specific messages for malformed JSON, non-array data, missing or blank fields, invalid IDs, and marks outside the 0–100 range while preserving the existing records.
- **The README contained incorrect project information:** It referred to an old folder path and suggested that the application was hosted as part of the portfolio repository → corrected it for the standalone `javascript-experiment-lab` repository and added the live-demo, repository, and portfolio links.
- **Decimal marks were inconsistent between the form and the JavaScript logic:** The application logic and JSON import accepted marks such as `89.5`, but the number input rejected them because it did not specify a decimal step → added `step="any"` to the mark input and verified that `89.5` is accepted and graded **A**, while marks below 0 and above 100 are still rejected.

## Questions I still have

- How should browser `localStorage` be used if records need to remain available after refreshing the page?
- How can editing and sorting be added without making the interface complicated?
- How can subject-wise averages be calculated efficiently from the student-record array?
- How would this front-end application change if the records were stored through a backend API and database instead of browser memory?
- What additional validation is needed when importing larger or more complex JSON files?

## Link

- Live application: [Student Record Explorer](https://harshad-codes.github.io/javascript-experiment-lab/)
- GitHub repository: [javascript-experiment-lab](https://github.com/harshad-codes/javascript-experiment-lab)
- Final verified commit (21 December 2026): [View commit `9e1d017`](https://github.com/harshad-codes/javascript-experiment-lab/commit/9e1d0172be262474ab7dab6e37b4c18aef666dd3)
