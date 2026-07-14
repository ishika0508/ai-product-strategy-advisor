# AI Product Strategy Advisor MVP

This is a dependency-free local MVP for the AI Product Strategy Advisor.

It reads the existing `knowledge_base/` Markdown files, applies rule-based retrieval, and generates a structured strategy report. If `.env` contains a Gemini API key, it uses Gemini. If Gemini fails or the key is missing, it falls back to the local rule-based report.

## Environment

Create `.env` in the workspace root:

```env
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-3.1-flash-lite
```

## Run

From the workspace root:

```powershell
node advisor_mvp/server.js
```

Then open:

```text
http://localhost:4317
```

## What It Implements

- Input form for app idea, target user, category, platform, goal, and constraints
- Rule-based retrieval from `knowledge_base/`
- 8-12 relevant file selection
- Structured product strategy report
- Comparable apps and lessons
- Retention, acquisition, monetization, risk, KPI, and 30-day plan sections
- Copy report
- Download report as Markdown

## Current Limitation

This MVP still uses rule-based retrieval. Local embeddings are not implemented yet.

The API response includes `aiUsed`, `aiProvider`, `aiModel`, and `aiError` so you can see whether Gemini or the local fallback generated the report.
