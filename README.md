# William's Portfolio

Personal portfolio for William, a Data & Automation Analyst based in Jakarta. The site documents production work from Kawan Lama Group (Master Data Management across Site, Vendor, Customer, Article, and Finance domains), academic background at Tarumanagara University (S1 Informatics, GPA 3.89), eight technical projects, and a searchable directory of 87 verified credentials.

## Live demo

Live deployment: [myportofolio-prod.vercel.app](https://myportofolio-prod.vercel.app/)

![Walkthrough of the hero section and the experience section](docs/media/demo.gif)

[Watch the MP4 walkthrough](docs/media/demo.mp4)

## Screenshots

| Hero and key metrics | Experience and MDM domains |
| :---: | :---: |
| ![Hero section with name, role, and four key metric cards](docs/media/screenshot-desktop.png) | ![Experience section with the five master data domain tabs](docs/media/screenshot-interactive.png) |

## What's inside

- Eight project case studies across AI systems, workflow automation, and analytics dashboards. Each has an interactive Mermaid architecture flowchart and recorded media walkthroughs.
- An interactive 4-node ETL pipeline and data-contract inspector covering five enterprise master data domains.
- A searchable, filterable modal directory of 87 certifications from Google Cloud, AWS, DeepLearning.AI, IBM, Microsoft, Dicoding, and MySkill.
- An English and Indonesian (`en` / `id`) interface backed by runtime Zod schema validation.
- Light and dark modes. Video playback pauses when it is off-screen, when the tab is in the background, and under `prefers-reduced-motion: reduce`.

## Projects covered

1. AI Code Review Agent (stateful LangGraph multi-agent AST analysis and pull request auditing)
2. AI Document Chat with RAG (ChromaDB vector retrieval with Redis hash caching)
3. AI Writing Assistant SaaS (Next.js and TypeScript workspace with multi-provider LLM streaming)
4. Voice AI Assistant (real-time speech-to-speech pipeline using Whisper, Gemini Flash, and neural TTS)
5. Enterprise Workflow Automation Engine (Google Apps Script approval routing with distributed lock concurrency and SLA tracking)
6. SAP GUI Mass Data Creation RPA (Excel and VBScript automation for SAP master data batch execution)
7. Corporate KPI & SLA Analytics Dashboard (Python, SQL, and Streamlit operational analytics platform)
8. Multi-Model AI Content Generation Pipeline (structured prompt routing with schema validation and fallback handling)

## Tech stack

- React 19 and Vite (Rolldown)
- Tailwind CSS 4
- Zod 4 for runtime data contract validation
- Mermaid for interactive architecture diagrams
- Vitest and React Testing Library (28 test suites, 939 automated tests)

## Local development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Run the checks:

```bash
npm run lint
npm test -- --run
npm run build
```

## Contact

Email: [wiliamzwili135@gmail.com](mailto:wiliamzwili135@gmail.com)
