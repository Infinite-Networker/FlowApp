# <img src="assets/flowapp-logo.png" width="220" alt="FlowApp Logo" />

<div align="center">

**Virtual Application Sorting & Management Software**

*Conceptualised & built by Cherry Computer Ltd*

---

[![Version](https://img.shields.io/badge/version-1.0.0-1ea0ff?style=for-the-badge&logo=semver&logoColor=white)](https://github.com/Infinite-Networker/FlowApp/releases)
[![Status](https://img.shields.io/badge/status-Active%20Development-38d9a9?style=for-the-badge&logo=statuspage&logoColor=white)](https://github.com/Infinite-Networker/FlowApp)
[![Organisation](https://img.shields.io/badge/org-Cherry%20Computer%20Ltd-e05de0?style=for-the-badge&logo=building&logoColor=white)](https://github.com/Infinite-Networker)
[![License](https://img.shields.io/badge/license-MIT-ffd43b?style=for-the-badge&logo=open-source-initiative&logoColor=white)](LICENSE)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![AI Enhanced](https://img.shields.io/badge/AI-Enhanced-7c3aed?style=flat-square&logo=openai&logoColor=white)](#ai-assistant)
[![Responsive](https://img.shields.io/badge/UI-Responsive-1ea0ff?style=flat-square&logo=responsive&logoColor=white)](#)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square&logo=github)](https://github.com/Infinite-Networker/FlowApp/pulls)

</div>

---

## 📌 Overview

**FlowApp** is an intuitive, AI-enhanced platform built for organising, tracking, and managing virtual applications with precision and ease. Whether you're applying for jobs, academic programmes, grants, software licences, or events — FlowApp brings everything under one sleek, dark-themed dashboard.

> *"Built for the ones who are always chasing the next opportunity."*
> — Cherry Computer Ltd, 2025

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🗂 **Custom Categories** | Sort applications across Employment, Education, Grants, Software & Events |
| 📊 **Status Tracking** | Real-time status badges — Draft, Submitted, In Progress, Approved |
| 🔍 **Intelligent Filtering** | Filter by Category, Status, Date, and Priority simultaneously |
| 🗓 **Integrated Calendar** | View application deadlines mapped visually on a calendar |
| 📄 **Document Module** | Upload, preview, and manage application documents in one place |
| 🤖 **AI Assistant** | Smart suggestions, task support, and application insights |
| 🌙 **Dark UI** | Clean, accessible dark-themed interface built for focus |
| 📱 **Responsive Design** | Fully responsive — works on desktop, tablet, and mobile |
| 💾 **Local Persistence** | Applications saved securely in local storage |
| ⚡ **Blazing Fast** | Zero dependencies — pure HTML, CSS & Vanilla JS |

---

## 🖥️ Screenshots

<div align="center">

### Dashboard
> *Dark-themed dashboard with live stats, filter bar & application card grid*

```
┌─────────────────────────────────────────────────────────────┐
│  → FlowApp          Dashboard              🔔  + New App    │
├──────┬──────────────────────────────────────────────────────┤
│      │  📊 Total  ✅ Approved  🔄 In Progress  ✏️ Drafts    │
│ Nav  │  ─────────────────────────────────────────────────── │
│      │  🔍 Search...  [Category ▾] [Status ▾] [Sort ▾]     │
│      │  ─────────────────────────────────────────────────── │
│      │  ┌────────────┐ ┌────────────┐ ┌────────────┐       │
│      │  │ App Card   │ │ App Card   │ │ App Card   │       │
│      │  │ Category   │ │ Category   │ │ Category   │       │
│      │  │ Notes...   │ │ Notes...   │ │ Notes...   │       │
│      │  │ Date  [●]  │ │ Date  [●]  │ │ Date  [●]  │       │
│      │  └────────────┘ └────────────┘ └────────────┘       │
└──────┴──────────────────────────────────────────────────────┘
```

</div>

---

## 🚀 Getting Started

### 1 — Clone the Repository

```bash
git clone https://github.com/Infinite-Networker/FlowApp.git
cd FlowApp
```

### 2 — Open the App

No build tools required. Simply open the app in your browser:

```bash
# Option A — Direct open
open src/index.html

# Option B — Live Server (VS Code)
# Install the "Live Server" extension, right-click index.html → Open with Live Server

# Option C — Python HTTP server
cd src && python3 -m http.server 8000
# Then visit: http://localhost:8000
```

### 3 — Start Managing Applications

- Click **+ New Application** to add your first entry
- Use the **filter bar** to sort and search
- Navigate to **Calendar** to see your deadline overview
- Chat with the **AI Assistant** for smart suggestions

---

## 📁 Project Structure

```
FlowApp/
├── assets/
│   └── flowapp-logo.png          # Official FlowApp logo
├── src/
│   ├── index.html                # Main application shell
│   ├── components/               # (Future) Reusable UI components
│   ├── styles/
│   │   ├── main.css              # Core styles, sidebar, cards
│   │   ├── dashboard.css         # Calendar, docs, AI, settings
│   │   └── modal.css             # Modal & form styles
│   └── js/
│       └── app.js                # Full application logic
├── docs/                         # Documentation & design assets
├── .github/
│   └── workflows/                # CI/CD workflows
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🎨 Design System

FlowApp uses a consistent, accessible design language:

### Colour Palette

| Token | Hex | Usage |
|---|---|---|
| `--accent` | `#1ea0ff` | Primary blue — CTAs, active states |
| `--accent-2` | `#38d9a9` | Success green — Approved status |
| `--accent-warn` | `#ffd43b` | Warning yellow — In Progress |
| `--accent-danger` | `#ff6b6b` | Error red — High priority |
| `--bg-primary` | `#0d1117` | App background |
| `--bg-secondary` | `#161b22` | Sidebar & topbar |
| `--bg-card` | `#1a2030` | Card surfaces |

### Category Colours

| Category | Colour |
|---|---|
| Employment | `#1ea0ff` Blue |
| Education | `#38d9a9` Teal |
| Grants | `#ffd43b` Amber |
| Software | `#a78bfa` Purple |
| Events | `#fb7185` Pink |

### Status Badges

| Status | Style |
|---|---|
| `Draft` | Grey — awaiting action |
| `Submitted` | Blue — sent & pending |
| `In Progress` | Amber — active review |
| `Approved` | Teal — success |

---

## 🤖 AI Assistant

The FlowApp AI Assistant provides:

- 💡 Smart application insights and suggestions
- ⏰ Deadline reminders and scheduling tips
- 📈 Personalised approval rate analysis
- ✅ Task breakdowns for complex applications
- 🕐 Optimal submission timing recommendations

---

## 🗓 Application Categories

```
📋 Employment  →  Job roles, internships, placements
🎓 Education   →  University, courses, scholarships
💰 Grants      →  Funding, awards, bursaries
💻 Software    →  Licences, subscriptions, tools
🎪 Events      →  Conferences, expos, networking
```

---

## 🔮 Roadmap

- [x] Core dashboard with application cards
- [x] Category & status filtering system
- [x] Integrated calendar module
- [x] Document management module
- [x] AI Assistant interface
- [x] Responsive mobile design
- [ ] Cloud sync & user accounts
- [ ] Team collaboration features
- [ ] Native mobile app (iOS & Android)
- [ ] Email & calendar integrations
- [ ] Advanced AI predictions & automation
- [ ] REST API for third-party integrations

---

## 🏢 About Cherry Computer Ltd

> **FlowApp** was conceptualised and led by myself as part of my work at **Cherry Computer Ltd** — a forward-thinking technology organisation focused on productivity software, UX/UI design, and AI-enhanced tools.
>
> This project reflects our commitment to building software that is intelligent, accessible, and genuinely useful for individuals and teams who are always pushing forward.

---

## 👤 Creator

**Developed & Designed by the Team at Cherry Computer Ltd**

[![GitHub](https://img.shields.io/badge/GitHub-Infinite--Networker-181717?style=for-the-badge&logo=github)](https://github.com/Infinite-Networker)
[![Organisation](https://img.shields.io/badge/Cherry%20Computer%20Ltd-Productivity%20%26%20AI%20Tools-e05de0?style=for-the-badge)](https://github.com/Infinite-Networker)

---

## 📜 License

```
MIT License

Copyright (c) 2025 Cherry Computer Ltd

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

<div align="center">

**Built with 💙 by Cherry Computer Ltd · June 2025 – Present**

*FlowApp — Stay in the flow.*

</div>
