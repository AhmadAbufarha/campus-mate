# Campus Mate

A learning platform for Palestinian university students. A student picks their university, faculty and subject, then finds summaries, past exams, explanation courses and private tutors for that subject in one place.

Built by the **Campus Mate** team as part of the BinX Tech community, Season 1.

**Status:** Phase 2 (build). MVP due 31 December.

## MVP scope

- Account registration and login
- University → faculty → subject selection
- Summaries and past exams per subject
- Explanation courses and enrollment
- Private tutors and booking requests

## Tech stack

| Area | Technology | Folder |
|---|---|---|
| Frontend (web) | React, Tailwind CSS, React Router, Axios, TanStack Query | `frontend/` |
| Backend (API) | C#, ASP.NET Core Web API, Entity Framework Core, JWT | `backend/` |
| Database | PostgreSQL (with pgvector) | managed by `backend/` migrations |
| Mobile | Flutter, Riverpod, go_router, Dio | `mobile/` |
| AI service | Python, FastAPI, Sentence Transformers, Chroma (RAG) | `ai-service/` |
| Documentation | Requirements, ERD, API list, diagrams | `docs/` |

## Repository structure

```
campus-mate/
├── frontend/      React web app
├── backend/       ASP.NET Core Web API
├── mobile/        Flutter app
├── ai-service/    FastAPI chatbot service
├── docs/          Project documents and diagrams
├── .github/       Pull request template
├── .env.example   Names of the environment variables each part needs
└── CONTRIBUTING.md  Branching rules and daily workflow
```

## Getting started

1. Clone the repository and switch to the development branch:

   ```bash
   git clone https://github.com/<owner>/campus-mate.git
   cd campus-mate
   git checkout dev
   ```

2. Copy `.env.example` to `.env` and fill in your local values. Never commit `.env`.

3. Follow the README inside the folder you work on (`frontend/`, `backend/`, `mobile/`, `ai-service/`) to install and run that part.

## Branches

| Branch | Purpose |
|---|---|
| `main` | Stable, deployed version. Updated only from `dev` through a pull request. |
| `dev` | Integration branch. All finished work is merged here first. |
| `feature/*` | One branch per task, created from `dev`. |

Nobody pushes directly to `main` or `dev`. Every change goes through a pull request reviewed by another member. Full rules are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Team

Add yourself in your first pull request.

| Name | Track | GitHub |
|---|---|---|
| Ahmad Abu Farha | AI & ML | @AhmadAbufarha |
| | | |
