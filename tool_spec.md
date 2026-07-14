# AI Product Strategy Advisor - Tool Spec

## 1. Purpose

The AI Product Strategy Advisor helps a user turn an app or business idea into a practical product strategy.

The tool uses the existing `knowledge_base/` folder as its strategy library. It should not behave like a generic chatbot. It should act like a focused product strategist that compares the user's idea to relevant apps, features, playbooks, and risks from the knowledge base.

Simple analogy:

- User idea = the question
- Knowledge base = the library
- Retrieval logic = the librarian choosing the right books
- AI prompt = the consultant's instructions
- Strategy report = the final answer

## 2. MVP Goal

The first version should do one thing well:

> A user enters an app idea, and the tool returns a structured product strategy using the most relevant knowledge base files.

Do not build login, payments, saved reports, dashboards, or complex vector search in the first version.

## 3. Target User

The first target user is a beginner founder, student, product researcher, or builder who has an app idea but does not know how to plan:

- positioning
- target users
- acquisition
- onboarding
- retention
- gamification
- notifications
- monetization
- ethical risks
- KPIs
- comparable apps

## 4. User Input Form

The MVP should collect these fields.

### Required Fields

1. **App idea**
   - Example: `AI journaling app for stressed college students`

2. **Target user**
   - Example: `college students with anxiety and academic pressure`

3. **Product category**
   - Options:
     - AI companion
     - Wellness app
     - Journaling app
     - Meditation app
     - Habit tracker
     - Consumer AI app
     - Other / unsure

### Optional Fields

4. **Platform**
   - Options:
     - Mobile app
     - Web app
     - Chatbot
     - Browser extension
     - B2B tool
     - Not sure

5. **Primary goal**
   - Options:
     - Full strategy
     - Acquisition strategy
     - Retention strategy
     - Monetization strategy
     - Onboarding strategy
     - Risk review

6. **Constraints**
   - Example: `solo founder, low budget, launch in India first`

7. **Tone preference**
   - Options:
     - Practical
     - Investor-style
     - Beginner-friendly
     - Detailed research-backed

## 5. Output Report Structure

The AI should always return the same main sections.

1. **One-Line Strategy Summary**
2. **Product Positioning**
3. **Target Users**
4. **Core User Problem**
5. **Comparable Apps and Lessons**
6. **Recommended Onboarding**
7. **Retention Strategy**
8. **Engagement and Gamification Features**
9. **Notification Strategy**
10. **User Acquisition Channels**
11. **Monetization Strategy**
12. **Risks and Ethical Concerns**
13. **KPIs to Track**
14. **30-Day MVP Action Plan**
15. **What to Copy / What to Avoid**
16. **Open Questions**

## 6. Knowledge Base Retrieval

Retrieval means choosing which markdown files to send to the AI.

For the MVP, use simple keyword and category rules. Vector search can come later.

### Always Include

For every strategy request, include:

- `knowledge_base/strategy/kpis.md`
- `knowledge_base/summary/best_practices.md`
- `knowledge_base/summary/risky_patterns.md`

### Category Rules

If category is **AI companion**, include:

- `knowledge_base/apps/replika.md`
- `knowledge_base/apps/character_ai.md`
- `knowledge_base/apps/pi.md`
- `knowledge_base/playbooks/ai_companion_apps.md`
- `knowledge_base/features/ai_chatbot_conversations.md`
- `knowledge_base/features/memory_personalization.md`
- `knowledge_base/strategy/ethical_risks.md`

If category is **Wellness app**, include:

- `knowledge_base/apps/finch.md`
- `knowledge_base/apps/wysa.md`
- `knowledge_base/apps/calm.md`
- `knowledge_base/apps/headspace.md`
- `knowledge_base/playbooks/wellness_apps.md`
- `knowledge_base/features/daily_checkins.md`
- `knowledge_base/features/notifications.md`
- `knowledge_base/strategy/ethical_risks.md`

If category is **Journaling app**, include:

- `knowledge_base/apps/daylio.md`
- `knowledge_base/apps/reflectly.md`
- `knowledge_base/apps/stoic.md`
- `knowledge_base/apps/finch.md`
- `knowledge_base/playbooks/journaling_apps.md`
- `knowledge_base/features/daily_checkins.md`
- `knowledge_base/features/progress_tracking.md`
- `knowledge_base/features/notifications.md`

If category is **Meditation app**, include:

- `knowledge_base/apps/calm.md`
- `knowledge_base/apps/headspace.md`
- `knowledge_base/playbooks/meditation_apps.md`
- `knowledge_base/features/notifications.md`
- `knowledge_base/strategy/monetization_models.md`

If category is **Habit tracker**, include:

- `knowledge_base/apps/finch.md`
- `knowledge_base/apps/daylio.md`
- `knowledge_base/apps/stoic.md`
- `knowledge_base/playbooks/habit_tracking_apps.md`
- `knowledge_base/features/streaks.md`
- `knowledge_base/features/rewards.md`
- `knowledge_base/features/progress_tracking.md`
- `knowledge_base/features/notifications.md`

If category is **Consumer AI app**, include:

- `knowledge_base/apps/pi.md`
- `knowledge_base/apps/character_ai.md`
- `knowledge_base/apps/replika.md`
- `knowledge_base/playbooks/consumer_ai_apps.md`
- `knowledge_base/features/ai_chatbot_conversations.md`
- `knowledge_base/features/memory_personalization.md`
- `knowledge_base/strategy/ethical_risks.md`

### Keyword Rules

If the app idea contains these words, add the matching files.

| Keywords | Add Files |
|---|---|
| `sleep`, `insomnia`, `bedtime` | `apps/calm.md`, `apps/headspace.md`, `playbooks/meditation_apps.md` |
| `journal`, `diary`, `reflection` | `apps/reflectly.md`, `apps/stoic.md`, `apps/daylio.md` |
| `mood`, `mental health`, `anxiety`, `stress` | `apps/wysa.md`, `apps/daylio.md`, `strategy/ethical_risks.md` |
| `AI friend`, `companion`, `lonely`, `relationship` | `apps/replika.md`, `apps/character_ai.md`, `features/memory_personalization.md` |
| `habit`, `routine`, `streak` | `apps/finch.md`, `apps/daylio.md`, `features/streaks.md`, `features/progress_tracking.md` |
| `gamification`, `reward`, `points`, `badges` | `features/gamification.md`, `features/rewards.md`, `features/streaks.md` |
| `notification`, `reminder`, `push` | `features/notifications.md`, `strategy/notification_strategy.md` |
| `subscription`, `pricing`, `revenue`, `monetization` | `strategy/monetization_models.md` |
| `community`, `social`, `friends` | `features/community.md`, `features/referrals.md` |

### Retrieval Limit

For the MVP, send 8 to 12 files maximum to the AI.

Priority order:

1. direct app examples
2. matching playbook
3. matching feature files
4. strategy files
5. summary files

## 7. Advisor Prompt Template

Use this as the first prompt template for the AI.

```text
You are an AI Product Strategy Advisor.

Your job is to turn a user's app or business idea into a practical product strategy.

Use the provided knowledge base notes as your evidence library.

Rules:
- Do not give generic startup advice.
- Every recommendation must connect to the user's idea.
- Use comparable apps from the knowledge base when relevant.
- Explain why each recommendation fits.
- Mention risks and ethical concerns.
- Do not invent statistics.
- If a number is company-reported, store-visible, press-reported, dated, or uncertain, say so.
- Do not claim an app proves something unless the evidence is strong.
- Give practical next steps a beginner builder can understand.

User input:
App idea: {app_idea}
Target user: {target_user}
Category: {category}
Platform: {platform}
Primary goal: {primary_goal}
Constraints: {constraints}

Relevant knowledge base notes:
{retrieved_knowledge}

Create a strategy report using this structure:

1. One-Line Strategy Summary
2. Product Positioning
3. Target Users
4. Core User Problem
5. Comparable Apps and Lessons
6. Recommended Onboarding
7. Retention Strategy
8. Engagement and Gamification Features
9. Notification Strategy
10. User Acquisition Channels
11. Monetization Strategy
12. Risks and Ethical Concerns
13. KPIs to Track
14. 30-Day MVP Action Plan
15. What to Copy / What to Avoid
16. Open Questions
```

## 8. Example Retrieval

### Example 1

User idea:

> AI journaling app for college students with anxiety.

Likely files:

- `apps/reflectly.md`
- `apps/daylio.md`
- `apps/stoic.md`
- `apps/wysa.md`
- `playbooks/journaling_apps.md`
- `features/ai_chatbot_conversations.md`
- `features/daily_checkins.md`
- `features/progress_tracking.md`
- `features/notifications.md`
- `strategy/ethical_risks.md`
- `strategy/kpis.md`

Expected strategy direction:

- Position as a private AI reflection companion, not therapy.
- Use low-friction daily mood check-ins.
- Use weekly summaries and personalized prompts.
- Add crisis-support disclaimers and data controls.
- Track first entry completion, weekly active journaling, prompt response rate, and D7/D30 retention.

### Example 2

User idea:

> Sleep app for working mothers.

Likely files:

- `apps/calm.md`
- `apps/headspace.md`
- `playbooks/meditation_apps.md`
- `features/notifications.md`
- `strategy/monetization_models.md`
- `strategy/kpis.md`

Expected strategy direction:

- Position around fast bedtime relief, not broad wellness.
- Use short sleep audio, breathing, and predictable bedtime reminders.
- Avoid guilt-based notifications.
- Monetize through subscription after proving repeat bedtime use.

### Example 3

User idea:

> AI best friend for teenagers.

Likely files:

- `apps/replika.md`
- `apps/character_ai.md`
- `apps/pi.md`
- `playbooks/ai_companion_apps.md`
- `features/memory_personalization.md`
- `features/ai_chatbot_conversations.md`
- `strategy/ethical_risks.md`
- `strategy/kpis.md`

Expected strategy direction:

- Treat youth safety as a core product requirement.
- Avoid romantic/sexualized companion framing.
- Add guardian-safe design, crisis routing, and memory controls.
- Track unsafe-message reports, heavy-use patterns, and teen safety incidents.

## 9. MVP Architecture

Use the simplest architecture first.

```text
Frontend page
  -> user enters idea
  -> backend receives input
  -> retrieval function selects markdown files
  -> backend sends prompt + files to AI model
  -> AI returns strategy report
  -> frontend displays result
```

Suggested first stack:

- Frontend: Next.js
- Backend: Next.js API route
- Knowledge base: local markdown files
- AI: OpenAI API
- Database: none for MVP

## 10. MVP Screens

### Screen 1: Strategy Generator

Fields:

- App idea
- Target user
- Category
- Platform
- Primary goal
- Constraints

Button:

- Generate Strategy

### Screen 2: Strategy Report

Sections:

- Strategy summary
- App examples used
- Full strategy report
- KPIs
- Risks
- 30-day plan

Actions:

- Copy report
- Download as Markdown

## 11. Testing Plan

Test the tool with these sample ideas:

1. AI best friend for college students
2. Mood tracker for ADHD users
3. Sleep app for working mothers
4. Habit tracker for fitness beginners
5. Journaling app for founders
6. AI chatbot for employee stress support
7. Meditation app for teenagers
8. Self-care app for exam preparation
9. Character chatbot app for anime fans
10. Anxiety check-in app for remote workers

For each generated report, check:

- Is the advice specific?
- Did it use relevant knowledge base files?
- Did it mention comparable apps?
- Did it avoid fake claims?
- Did it explain risks?
- Did it give useful next steps?
- Would a beginner builder know what to do next?

## 12. Version Roadmap

### Version 1: Local MVP

- Simple input form
- Rule-based retrieval
- OpenAI strategy generation
- Markdown output

### Version 2: Better Strategy Quality

- Improve retrieval scoring
- Add citations from file names
- Add category auto-detection
- Add downloadable reports

### Version 3: Productized Tool

- User accounts
- Saved reports
- Editable strategy reports
- Export to PDF
- Better UI
- Payment system

### Version 4: Advanced Advisor

- Vector search
- User feedback loop
- Strategy scoring
- Market-specific recommendations
- Competitor database
- Team/workspace features

## 13. What Not To Build Yet

Do not build these in the first version:

- login
- payments
- database
- mobile app
- complex dashboard
- vector database
- team collaboration
- admin panel

The first goal is simple:

> Can the tool produce a useful strategy from one app idea?

## 14. Success Criteria

The MVP is successful if:

- a user can enter an app idea
- the tool retrieves relevant knowledge base files
- the AI produces a structured strategy report
- the report includes comparable apps
- the report gives practical acquisition, retention, monetization, and risk advice
- the advice is specific enough that a beginner can act on it

