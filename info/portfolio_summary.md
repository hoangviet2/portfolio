---
framework_version: 1.1.1
---

# Candidate Profile

## Identity
- **Name:** Viet Hoang (goes by "Ben")
- **Location:** Auburn, Washington, USA
- **Phone:** 253-332-9009
- **Email:** viet.ben.hoang@gmail.com
- **LinkedIn:** https://linkedin.com/in/vietbenhoang
- **GitHub:** https://github.com/hoangviet2
- **Portfolio:** https://viethoangportfolio.vercel.app/
- **Status:** Undergraduate student, B.S. Computer Science and Systems at the University of Washington (started Sep 2026, expected graduation May 2028)
- **Constraints:** [YOUR_COMMUTE_OR_LOCATION_CONSTRAINTS]
- **Age:** 18 or older by Jan 4, 2027 (confirmed by the candidate 2026-11-17 for the Cona application)

### Languages
<!-- Every language you can work in professionally, with your honest level. Used by the
Language Gate in 04-job-evaluation.md and by job-scraper/search-queries.md's query-language
generation. Omit any language you don't actually work in - an undeclared language is treated as
a hard no, not a gap to smooth over. -->

| Language | Level | Notes |
|----------|-------|-------|
| [LANGUAGE] | [LEVEL, e.g. "Native" / "C2" / "B1/B2 (conversational)"] | [optional] |

## Education

| Degree | Period | Institution | Key Topics |
|--------|--------|-------------|------------|
| B.S. Computer Science and Systems (CSS) | Sep 2026 - May 2028 (expected) | University of Washington | Computer science |

- **Display on CVs as "University of Washington"** (candidate preference). The campus is UW Tacoma; give that only when a form explicitly asks for the campus.
- Prior community-college study (Green River College) is deliberately omitted from CVs at the candidate's request.

## Professional Experience

### Student in Residence - MascotGO (Jan 2026 - Sep 2026)
Remote / San Francisco Bay Area
- Contributed UX feedback and user-journey input on product design discussions; tested features and iterated on improvements
- Supported student and educator outreach programs and student-engagement strategy
- Analyzed large datasets to identify user-behavior trends and inform product strategy
- Built an AI-powered system that gave students climate insights for their destination locations

### Quantitative Research Intern - ThinkNeuro, LLC (Jun 2025 - Aug 2025)
Remote / Seattle, WA
- Researched Brain-Computer Interface (BCI) systems using Python (Pandas, NumPy, SciPy), R and MATLAB, synthesizing insights from 100+ scientific papers on neural signal processing and interface design
- Produced reports shaping methodologies in neural decoding, EEG/MEG preprocessing (MNE-Python), signal processing and adaptive interface design for 2 active BCI projects

## Independent Projects
<!-- Projects outside of employment: freelance, open source, personal -->
- **ThreadNews** (#BuildHybridAI 2026 / Firebase Hybrid AI hackathon, Web (Chrome) category, 23-30 Nov 2026; judging Dec 10-16, no result yet; MIT; github.com/hoangviet2/ThreadNews, live at threadnews-4c8bd.web.app, demo youtu.be/IbgO2obi9Pc): Chrome extension + website that tells a reader whether a news article's facts still hold or the story has moved on (claim-level "revised / contradicted / overtaken" checks, not date warnings; never says "true/fake"). Lead and main author: 42 of 53 commits, about 97% of added lines (+41.5k); README lists him as the sole team member. Teammate Anh Vo contributed UI work (dark mode, story-map UI, sources display, timeline, layout). Built: hybrid on-device/cloud AI with Firebase AI Logic (`PREFER_ON_DEVICE`, Gemini Nano in Chrome for gatekeeper, summary and graph checks, so article text never leaves the browser; cloud fallback gemini-3.5-flash-lite); a GraphRAG knowledge graph on Cloud SQL PostgreSQL + pgvector (schema owned by Firebase SQL Connect, read-only client queries via Data Connect) so a story already checked once is re-checked fully on-device; a Python 3.12 FastAPI API (migrated from an earlier TypeScript server mid-hackathon) on a Compute Engine e2-micro behind Caddy, calling Gemini on Vertex AI with Google Search grounding and gemini-embedding-2; Firebase Auth (anonymous guests upgradeable to Google), App Check with reCAPTCHA Enterprise (bridge page for the extension, limited-use tokens), per-user daily quotas (guests 3, members 50) plus a global AI budget refunded on upstream failure, Remote Config, Firestore, Firebase Hosting, Secret Manager. Clients: Vite + React + TypeScript website and a WXT + React MV3 side-panel extension (release 0.2.1), sharing a TS package with Zod schemas → JSON-schema structured output. Tests: Vitest, Firestore rules on the emulator, pytest. Wrote the architecture/decision/API/GraphRAG/prompt docs, architecture diagram and judge-ready README; set up the repo's Claude Code config (CLAUDE.md, shared skills, MCP) for all contributors. Product AI is Gemini only; Claude Code was the coding assistant. No user or placement metrics. *(Verified via git history and README, 2026-11-30; candidate confirmed)*
- **PayTogether** (PayPal AI Hackathon 2026, built 7-12 Nov 2026; team of 2 with Anh (Vivian) Vo; GPLv3; github.com/hoangviet2/PayTogether, live at paytogether-web.onrender.com, demo youtu.be/_tzAlkr8_Fw): group-trip planner where an AI host, Wayfinder, plans the trip in the group chat and each member pays their own share from their own PayPal account (one PayPal Orders v2 order per share, so nobody fronts money). Stack: Node.js `node:http` + TypeScript API, React 19 + Vite web app, OpenAI Responses API (gpt-5.5, gpt-5-mini reply classifier, web_search) with phase-gated, Zod-validated tools, Log in with PayPal, verified/deduped PayPal webhooks, `PayPal-Request-Id` idempotency, Payouts, integer-cent largest-remainder split math, Render Workflows, Channel3, AG Grid, AG Charts, Bryntum Scheduler, Elasticsearch, Kernel. **His role (scope carefully):** repo owner; helped create and guided the design of Wayfinder, the AI trip host (self-reported, 2026-11-30); set up the Claude Code project config and skills; wrote the final judge-ready README. Anh Vo committed the app code (40 of 46 commits: backend, PayPal integration, UI, deploy). CV wording: "co-built" / "designed and guided the AI trip-host agent", never "built the PayPal integration" or "built the app". No placement or user metrics. *(Git history verified 2026-11-30; Wayfinder role self-reported)*
- **BEVIJEN: The Resource Engine** (AWS Breaking Barriers US 2026 hackathon, One Degree challenge, 3-5 Nov 2026; certificate of participation in documents/diplomas/; Python, FastAPI, React, Amazon Bedrock AgentCore, Claude, DynamoDB, S3, SQS, Terraform): self-maintaining community-resource database. Ingests 211/ODRS data, converts it to the Open Referral HSDS v3.2.3 standard with schema validation and dedup, and runs AI Verifier/Discovery agents (Strands + Claude on AgentCore, Cedar-fenced MCP Gateway tools) that write evidence-backed findings for human specialists to approve. Repo owner; deployed end to end on AWS. Lead author and architect: about 65% of the surviving code by git blame (8.8k lines), including the backend architecture (three pipelines, single write path, DynamoDB/S3 store, agents, Cedar policies, deploy script, test suite) and the React specialist UI, plus the final five commits. Teammates wrote the HSDS converter, the data-import package, initial Terraform and the pitch deck. Stack also includes Docker Compose, pytest with moto (102 tests), EC2, Lambda, Cognito, IAM (least-privilege per component) and CloudWatch (traces of the deployed system). Engineering details from the repo: worked around DynamoDB's 100-item `TransactWriteItems` cap with idempotent batch writes that write the index item last; shipped a dedicated "latency fix" commit for the specialist UI's API latency (part of the candidate's final five commits). CV wording: "architected and built" or "led", not "solo". No placement or user metrics. *(Source: git history at github.com/hoangviet2/BEVIJEN plus the candidate's statement; details in documents/projects/project_bevijen.md)*
- **Gator Guide** (Jan 2026 - present; Python, Flutter, multi-agent RAG): AI-powered advising platform serving 100+ transfer and high-school students seeking U.S. degree pathways with personalized academic and transfer recommendations. Reduced recommendation latency by 78% (700-900 ms to 150 ms) through offline processing, caching and optimized retrieval. Designed and deployed a pipeline that captures user-chatbot interaction metadata and stores it in Chroma Cloud and Supabase for semantic search, user profiling and long-term context. *(Source: CV)*
- **HuskyCart** (DubHacks '26, team of 4; React Native, Expo, TypeScript, FastAPI, Supabase): AI grocery assistant in iMessage. Main author of the mobile frontend: receipt OCR via the Perceptron model, barcode lookup via Open Food Facts, Supabase sign-in and session handling, nutrition/pantry/cart views, and integration with the team's FastAPI backend. Set up the Expo app's project structure, design-system rules and Claude Code project config (`frontend/CLAUDE.md`). Also built the scroll-driven landing page deployed on Vercel (huskycart.vercel.app). Teammates built the Gemini/Photon iMessage agent and most of the backend. Built with Claude Code and Cursor. *(Verified via git history: github.com/EvanMarshmellow/pAIntry)*
- **Digital Fridge** (DubHacks '25, team of 4; Python, Flask, boto3, AWS S3, Amazon Bedrock): Cloud fridge-inventory app with expiry tracking and AI meal suggestions. Designed and built the Flask REST API that stores each user's fridge inventory in AWS S3, plus its API documentation and test script; this remained the app's persistence layer. Prototyped Amazon Bedrock integration (Agent Runtime, multi-turn Flows). The shipped DeepSeek-on-Bedrock meal-suggestion call, the barcode integration and the React frontend were teammates' work. No quantified impact metrics. *(Verified via git history: github.com/MagmaOverlord/Dubhacks-2025)*
- **AskDMV: DMV Practice Test** (published on the App Store; ongoing co-developer with my father, Thomas Hoang Labs): DMV written-test prep app with about 1,000 questions, 100 road signs, a free AI tutor, spaced review, 38 state settings and 7 languages, on iPhone, iPad, Mac (Mac Catalyst) and Apple Vision. Worked on the app code and on the AI tutor and its backend across multiple releases. Published under my father's developer account. *(Self-reported contribution; listing: apps.apple.com/us/app/id6743694687)*

## Leadership
- **President, AI Club** - Green River College (dates not stated; organized hands-on AI learning opportunities for students)
- **Founder and Director, Gator Hacks** - Green River College student hackathon bringing together students and industry professionals
*(Source: candidate's LinkedIn profile, documents/linkedin/Profile.pdf, retrieved 2026-11-16; self-reported. Tied to Green River College, which CVs omit at the candidate's request. Ask before putting these on a CV.)*

## Technical Skills

### Programming & ML
- **Languages:** Python, Java, C/C++, JavaScript, TypeScript, Swift, HTML/CSS, R, MATLAB
- **Frameworks:** React Native, Expo, React, Flutter, Flask, FastAPI, TensorFlow; SwiftUI (not verified)
- **Data & scientific:** Pandas, NumPy, SciPy, Matplotlib, MNE-Python
- **AI / LLM:** OpenAI APIs, Google Gemini, Amazon Bedrock, multi-agent RAG, OCR pipelines (Perceptron), prompt engineering

### Domain Expertise
- AI-powered consumer and education apps (LLM tutors, advising chatbots, recommendation systems)
- Brain-Computer Interfaces: neural decoding, EEG/MEG preprocessing, signal processing (research)
- Competitive programming / algorithms (C++)

### Software & Tools
- **Cloud & data:** AWS (S3, Bedrock, Bedrock AgentCore, DynamoDB, SQS, Lambda, EC2, Cognito, IAM, CloudWatch; via BEVIJEN), Terraform, Docker, Supabase, Firebase, MongoDB, Chroma Cloud, Vercel
- **Dev tools:** Git, pytest, VS Code, Visual Studio, PyCharm, IntelliJ, Claude Code, Cursor, Figma

## Certifications
<!-- From LinkedIn; issuer and dates not listed (likely Zero To Mastery Academy, but unconfirmed) -->
- Introduction to Artificial Intelligence (AI)
- Generative AI: Prompt Engineering Basics
- Introduction to Software Engineering
- Generative AI: Introduction and Applications

## Publications
None.

## Awards
- **ICPC 2026 North America Pacific Northwest Regional Contest** (14 Nov 2026): **1st place, Washington Division 2** and the **Bronze Medal** (team "Watermelon Icy", University of Washington Tacoma). *(Verified against both certificates in documents/diplomas/; scoreboard details such as problems solved not yet checked)*
- **ICPC 2025 North America Pacific Northwest Regional Contest** (15 Nov 2025): **8th place, Washington Division 2** (team GRCC, 5 problems solved, C++) and the **Honorable Mention** medal. *(Verified against the certificate and the official scoreboard)*
- **Seattle Data AI Hackathon:** Third Place (Dec 2025)

## References
References available upon request.
