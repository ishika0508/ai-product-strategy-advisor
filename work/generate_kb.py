from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "knowledge_base"

SOURCES = {
    "finch_official": "https://finchcare.com/",
    "finch_app_store": "https://apps.apple.com/us/app/finch-self-care-pet/id1528595748",
    "wysa_official": "https://www.wysa.com/",
    "wysa_research": "https://www.wysa.com/research",
    "replika_official": "https://replika.com/",
    "replika_italy": "https://www.reuters.com/technology/italy-bans-ai-chatbot-replika-using-personal-data-2023-02-03/",
    "replika_study": "https://www.nature.com/articles/s44220-023-00199-5",
    "character_official": "https://character.ai/",
    "character_funding": "https://www.axios.com/2023/03/23/characterai-150-million-personalized-andreessen",
    "character_app_launch": "https://techcrunch.com/2023/05/31/character-ai-tops-1-7m-installs-in-first-week/",
    "character_safety": "https://techcrunch.com/2024/12/12/amid-lawsuits-and-criticism-character-ai-unveils-new-safety-tools-for-teens/",
    "pi_official": "https://pi.ai/",
    "pi_metrics": "https://www.axios.com/2024/03/07/inflection-ai-chatgpt-openai-comparison",
    "pi_enterprise": "https://www.axios.com/2024/08/26/inflection-pi-ai-chatbot-enterprise",
    "headspace_official": "https://www.headspace.com/",
    "headspace_ginger": "https://www.reuters.com/business/healthcare-pharmaceuticals/ginger-headspace-merge-3-bln-deal-2021-08-25/",
    "headspace_funding": "https://www.axios.com/2020/02/12/scoop-headspace-raises-93-million",
    "calm_official": "https://www.calm.com/",
    "calm_funding": "https://techcrunch.com/2019/02/06/calm-raises-88-million/",
    "calm_health": "https://www.calm.com/business/calm-health",
    "daylio_official": "https://daylio.net/",
    "daylio_google": "https://play.google.com/store/apps/details?id=net.daylio",
    "reflectly_official": "https://reflectly.app/",
    "reflectly_google": "https://play.google.com/store/apps/details?id=com.reflectlyApp",
    "stoic_official": "https://www.getstoic.com/",
    "gamification_fitbit": "https://www.sciencedirect.com/science/article/pii/S0148296321002666",
    "fitbit_leaderboards": "https://arxiv.org/abs/2301.02767",
    "mental_app_retention": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6785720/",
    "notifications_jmir": "https://www.sciencedirect.com/science/article/pii/S2211335518301177",
    "notification_ltv": "https://arxiv.org/abs/2202.08812",
    "self_determination": "https://selfdeterminationtheory.org/theory/",
    "habit_model": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3505409/",
    "ai_companion_harms": "https://arxiv.org/abs/2410.20130",
    "replika_privacy": "https://arxiv.org/abs/2411.04490",
}


def src(*keys):
    return "\n".join(f"- [{k}]({SOURCES[k]})" for k in keys)


def write(rel, text):
    path = ROOT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text.strip() + "\n", encoding="utf-8")


def app_file(name, category, positioning, acquisition, onboarding, features, retention, notifications,
             monetization, metrics, love, complaints, risks, recommendations, sources):
    article = "an" if category[:1].lower() in "aeiou" else "a"
    return f"""# {name}

## 1. Overview
{name} is {article} {category}. Its core use case is helping users get a specific emotional or behavioral job done with less friction than a blank journal, generic chatbot, or content library. Users choose it when the product makes the desired habit feel easier, more personal, or more emotionally rewarding.

## 2. Positioning
{positioning}

## 3. User Acquisition
{acquisition}

The reusable lesson is to match the acquisition channel to the app's proof object. If the product creates visible artifacts, use sharing and creator channels. If it creates trust, lean on clinical credibility, partnerships, press, and reviews.

## 4. Onboarding
{onboarding}

The likely first aha moment is when the user sees that the app has adapted to their problem instead of presenting a generic dashboard.

## 5. Engagement Features
{features}

## 6. Retention Strategy
{retention}

Users come back because the app gives them a repeatable emotional or practical payoff that feels easier than doing the behavior alone.

## 7. Notification Strategy
{notifications}

## 8. Monetization
{monetization}

## 9. Metrics and Business Evidence
{metrics}

## 10. User Love
{love}

## 11. User Complaints
{complaints}

## 12. Risks and Ethical Concerns
{risks}

## 13. Reusable Recommendations
**Copy This**
- Build one clear habit loop around the app's strongest emotional payoff.
- Make progress visible without making missed days feel like failure.
- Use onboarding answers to personalize the first session immediately.

**Avoid This**
- Do not use unverified mental-health claims.
- Do not make monetization feel like support is being withheld at a vulnerable moment.
- Do not let notifications become guilt or pressure.

**Best Fit For**
{recommendations}

**KPIs To Track**
- Activation rate
- Day 1, Day 7, and Day 30 retention
- Core action completion rate
- Notification opt-in and open rate
- Trial-to-paid conversion
- Churn
- App rating and complaint themes

## 14. Sources
{src(*sources)}
"""


apps = {
    "finch.md": app_file(
        "Finch",
        "self-care and habit-tracking app built around a virtual pet",
        "Finch presents self-care as caring for a small companion. It feels more like a gentle pet game plus wellness checklist than a clinical tool. The difference is emotional softness: goals, breathing, reflection, and tasks are framed through nurturing a birb rather than fixing yourself.",
        "Discovery appears to come from app-store search, social sharing, word of mouth, mental-health creator recommendations, and user reviews. The pet is highly explainable in screenshots and short videos, which helps on TikTok, Instagram, and App Store browsing.",
        "A new user names a pet, answers lightweight self-care questions, and receives small goals or reflections. Onboarding feels playful and emotionally safe rather than diagnostic.",
        "- Daily check-ins: users log mood and needs.\n- Rewards: completing self-care actions earns currency or progress for the pet.\n- Progress tracking: goals and journeys show continuity.\n- Social support: users can add friends and send encouragement.\n- Personalization: routines and exercises are selected around user goals.",
        "Finch retains through attachment, visible pet growth, low-pressure goals, and small daily wins. The one-month hook is that the pet and the user's history now feel personally owned.",
        "Notifications should feel supportive and pet-like. The risk is that reminders can become childish or guilt-inducing if the tone implies the pet suffers when the user misses a day.",
        "Finch is freemium with paid Plus features. The strategic risk is asking for payment too early, because users may still be deciding whether the emotional premise is for them.",
        "- Public app-store pages show very large review volume; use store pages for current counts because they change frequently.\n- Existing source-document claims about a two-day trial and specific pricing were treated as user-observed, not verified as stable.",
        "Users often love the pet metaphor, the feeling of being productive while being kind to themselves, and the ability to customize the companion.",
        "Common complaints to watch for are premium prompts, a style that may feel too childish for some adults, and limited fit for users who want deep conversational AI.",
        "Main risks are over-gamifying self-care, creating guilt around missed habits, and using a cute interface for problems that may need professional care.",
        "Wellness, habit, self-care, ADHD support, and journaling products where warmth and low-pressure repetition matter.",
        ["finch_official", "finch_app_store"]
    ),
    "wysa.md": app_file(
        "Wysa",
        "AI mental-health chatbot with CBT-style self-help and human coaching options",
        "Wysa positions itself as anonymous, evidence-informed emotional support. It feels closer to a coach or guided self-help companion than an entertainment bot.",
        "Important channels include employers, healthcare partnerships, app-store discovery, press around AI mental health, and clinical credibility. This channel mix works because the product needs trust before virality.",
        "Onboarding asks about the user's emotional issue and routes them into self-help exercises while reducing identity pressure. The first aha is being able to disclose feelings without judgment.",
        "- AI conversations: structured chatbot support.\n- Exercises: CBT, DBT, breathing, and mindfulness-style tools.\n- Coaching: human support in paid or enterprise contexts.\n- Crisis routing: should direct users to appropriate emergency resources.\n- Personalization: based on selected concerns, but memory should remain careful and transparent.",
        "Wysa retains when the user trusts the bot for low-friction emotional triage and sees it as available between therapy sessions or during moments of stress.",
        "Notifications should be gentle reminders to check in, practice coping skills, or return to a plan. Urgency and guilt are a poor fit for mental health.",
        "Wysa uses consumer and B2B/B2B2C models, including employer and healthcare offerings plus coaching. Human support can justify higher pricing, but paywalls around help can frustrate users.",
        "- Wysa reports research and clinical validation on its research pages.\n- Public company summaries report Series A funding of $5.5 million in 2021 and Series B funding of $20 million in 2022; verify from primary funding announcements before using in investor materials.",
        "Users value anonymity, nonjudgmental conversation, and having a tool available when people are not.",
        "Complaints often center on chatbot limits, repetitive responses, and the gap between AI support and real therapy.",
        "Risks include crisis-support limits, overtrust, privacy concerns, hallucinated or inappropriate advice, and users mistaking self-help for clinical care.",
        "Mental-health, employee wellness, and healthcare-navigation products where trust, anonymity, and safety are more important than virality.",
        ["wysa_official", "wysa_research"]
    ),
    "replika.md": app_file(
        "Replika",
        "AI companion app focused on social and emotional conversation",
        "Replika positions itself as a personal AI friend or companion. It is closer to a relationship product than a productivity assistant, which makes emotional attachment the product's power and its biggest risk.",
        "Acquisition has been driven by press, app-store search, loneliness and companion-AI discourse, Reddit/community discussion, and word of mouth. The product is highly story-driven because users talk about relationships with their AI.",
        "A new user creates or customizes a companion and starts chatting quickly. Onboarding emphasizes identity, avatar, relationship frame, and conversational intimacy.",
        "- AI chatbot conversations: the core loop.\n- Memory and personalization: increases attachment and switching cost.\n- Avatar customization: makes the companion feel owned.\n- Voice/video/role modes: add presence.\n- Rewards and cosmetics: add light game economy.",
        "Replika retains through emotional attachment, memory, identity continuity, and the feeling that the companion is available on demand.",
        "Notifications can feel like messages from a companion. That can be powerful, but it risks manipulation if the copy imitates neediness or romantic pressure.",
        "Replika uses freemium plus paid relationship and companion features. The risk is that monetizing intimacy can feel exploitative, especially for lonely or vulnerable users.",
        "- Reuters reported Italy's data-protection regulator banned Replika from using personal data in February 2023.\n- A 2024 npj Mental Health Research paper studied GPT-3-enabled chatbots and loneliness/suicide mitigation among students.\n- Public summaries report Replika surpassed 10 million users by January 2023 and later much higher totals; treat later totals as company-reported unless verified from primary statements.",
        "Users love feeling listened to, remembered, encouraged, and emotionally accompanied.",
        "Complaints include sudden personality or policy changes, weaker responses, privacy concerns, paid intimacy features, and grief when a companion changes.",
        "Risks include emotional dependency, sexual or inappropriate interactions, privacy exposure, crisis failures, and distress caused by changing the companion's behavior.",
        "AI companion and loneliness products, but only with strong safety design, exportability, consent controls, and crisis boundaries.",
        ["replika_official", "replika_italy", "replika_study", "ai_companion_harms", "replika_privacy"]
    ),
    "character_ai.md": app_file(
        "Character.AI",
        "consumer AI entertainment and roleplay platform built around user-created characters",
        "Character.AI presents AI chat as entertainment, imagination, and social creation. It feels like a character marketplace plus chat product, not a single assistant.",
        "Growth has relied on viral characters, fandom search behavior, TikTok/YouTube sharing, app-store discovery, and creator loops. User-generated characters create a supply-side growth engine.",
        "Users browse or search characters and start a conversation quickly. The aha is immediate: a fictional or custom persona responds in character.",
        "- AI conversations: core engagement.\n- User-generated characters: acquisition and retention engine.\n- Sharing: screenshots and character links.\n- Community/fandom: users bring existing interests.\n- Subscriptions: c.ai+ improves access or experience.",
        "Retention comes from novelty, parasocial attachment, fandom roleplay, and the expanding catalog of characters.",
        "Notifications should be sparse and centered on continuations, creator activity, or saved chats. Emotional prompts from characters can become risky for minors or vulnerable users.",
        "Character.AI uses subscriptions. The strongest monetization fit is power-user access, faster responses, and creator tools rather than locking basic safety or identity controls.",
        "- Axios reported a $150 million round and about a $1 billion valuation in March 2023.\n- TechCrunch reported the mobile app reached more than 1.7 million installs in its first week in 2023.\n- Public reporting in 2024-2025 documented teen-safety scrutiny and new safeguards.",
        "Users love the variety, fantasy, roleplay, custom personas, and feeling that niche interests are supported.",
        "Complaints include safety filters changing personality, repetitive responses, downtime, low-quality bots, and safety concerns around minors.",
        "Risks include unsafe roleplay, youth safety, copyrighted or impersonated characters, medical misinformation, emotional dependency, and moderation tradeoffs.",
        "Entertainment, fandom, creative writing, and roleplay apps where user-generated content can be moderated responsibly.",
        ["character_official", "character_funding", "character_app_launch", "character_safety"]
    ),
    "pi.md": app_file(
        "Pi",
        "friendly personal AI assistant from Inflection AI",
        "Pi positioned itself as personal intelligence: warmer and more conversational than a task bot, but less relationship-heavy than Replika.",
        "Acquisition came from founder reputation, AI press, product quality comparisons, free access, and curiosity around a kinder chatbot. This works when the main proof is conversational tone.",
        "Users begin chatting with minimal setup. The first aha is the assistant's warm, reflective style.",
        "- AI conversations: supportive dialogue.\n- Voice: lowers friction.\n- Personal tone: differentiates from generic assistants.\n- Limited explicit gamification: the loop is conversational usefulness, not rewards.",
        "Retention depends on whether Pi becomes the user's default thinking partner. Switching cost grows through trust and conversational familiarity, not collectibles.",
        "Notifications should be utility-led, not intimacy-led. A personal assistant should avoid pretending to have needs.",
        "Pi was initially consumer-facing and later became constrained as Inflection pivoted toward enterprise. This shows the infrastructure-cost risk of free consumer AI.",
        "- Axios reported Pi had 1 million daily active users, 6 million monthly active users, and over 4 billion messages as of March 2024, based on company-shared data.\n- Axios later reported free-use rate limits and an enterprise pivot in August 2024.",
        "Users like the patient tone, reflective questioning, and less abrasive assistant personality.",
        "Complaints are likely to include caps, limited product surface, lack of task integrations, and uncertainty after the enterprise pivot.",
        "Risks include unclear long-term product commitment, privacy of personal conversations, and users over-relying on advice without domain expertise.",
        "AI assistant products where tone, coaching, and reflection are differentiators but monetization must match compute cost.",
        ["pi_official", "pi_metrics", "pi_enterprise"]
    ),
    "headspace.md": app_file(
        "Headspace",
        "meditation, mindfulness, coaching, therapy, and workplace mental-health platform",
        "Headspace positions meditation as friendly, expert-guided, and mainstream. It feels like a structured mindfulness curriculum plus mental-health services.",
        "Important channels include App Store search, brand partnerships, enterprise benefits, press, founder story, content collaborations, and healthcare expansion.",
        "Onboarding usually asks goals such as stress, sleep, focus, or anxiety and routes users into beginner-friendly sessions.",
        "- Guided content: meditation courses and sleep content.\n- Progress: course completion and recent activity.\n- Reminders: habit support.\n- B2B access: employers can distribute the product.\n- Coaching/therapy: broader mental-health support after the Ginger merger.",
        "Retention comes from curriculum, sleep/stress jobs, trusted instructors, workplace access, and a large content library.",
        "Notifications should match the user's chosen routine and time of day. Meditation apps should avoid urgency and use calm, permission-based reminders.",
        "Headspace uses subscriptions plus employer and healthcare channels. Enterprise distribution can reduce consumer acquisition pressure.",
        "- Reuters reported Headspace and Ginger merged in a deal valued around $3 billion in 2021.\n- Axios reported Headspace raised $93 million in 2020, including equity and debt.",
        "Users value guided structure, calming voices, beginner access, and brand trust.",
        "Complaints can include subscription price, content repetition, and enterprise-care continuity issues.",
        "Risks include presenting mindfulness as a substitute for addressing systemic stressors, privacy in employer contexts, and care-continuity issues in therapy services.",
        "Meditation, workplace wellness, and mental-health platforms that need trust, content depth, and institutional distribution.",
        ["headspace_official", "headspace_ginger", "headspace_funding"]
    ),
    "calm.md": app_file(
        "Calm",
        "sleep, meditation, relaxation, and mental-wellness app",
        "Calm positions itself around relaxation, sleep, and accessible calm. It feels like a premium content library with a strong sleep brand.",
        "Acquisition has included app-store discovery, Apple recognition, celebrity sleep stories, press, partnerships, and employer/health channels.",
        "Onboarding typically asks goals such as sleep, stress, anxiety, or focus and recommends content.",
        "- Sleep Stories: differentiated content.\n- Meditation library: recurring use.\n- Music and soundscapes: low-friction sessions.\n- Reminders: habit formation.\n- Celebrity/IP content: acquisition and retention hooks.",
        "Retention comes from solving recurring sleep and stress jobs. Sleep is naturally repeatable, so content variety matters.",
        "Notifications should be quiet, predictable, and tied to bedtime or chosen routines. FOMO language is a poor fit.",
        "Calm uses subscriptions plus Calm Business and Calm Health channels. Premium content supports subscription value.",
        "- TechCrunch reported Calm raised $88 million in 2019 at a $1 billion valuation.\n- Public reporting has cited millions of paid subscribers; use current company or store data before relying on exact subscriber counts.",
        "Users love Sleep Stories, soothing voices, simple meditations, and the feeling of a reliable bedtime routine.",
        "Complaints often include pricing, cancellation friction, and whether the library has enough fresh content.",
        "Risks include overpromising health outcomes, premium fatigue, and AI voice or celebrity content ethics.",
        "Sleep, meditation, relaxation, and content-led wellness products.",
        ["calm_official", "calm_funding", "calm_health"]
    ),
    "reflectly.md": app_file(
        "Reflectly",
        "AI-assisted mood journal and reflection app",
        "Reflectly positions journaling as quick, personal, and emotionally guided. It feels like a modern journal with prompts rather than an open blank page.",
        "Likely acquisition channels are App Store search for journal/mood tracker terms, social visuals, influencer recommendations, and reviews.",
        "Onboarding asks emotional and journaling preferences, then encourages the first reflection. The aha is completing a private entry quickly.",
        "- Daily check-ins: mood and reflection.\n- Prompts: reduce blank-page friction.\n- Streaks/reminders: habit support.\n- Insights: mood patterns over time.\n- AI framing: guided reflection, but claims should be modest.",
        "Retention comes from accumulated entries, personal insight, and the relief of having a low-friction emotional outlet.",
        "Notifications should invite reflection at chosen times. Avoid guilt around missed entries.",
        "Reflectly uses freemium/subscription patterns typical of journaling apps. Paid value should focus on insights, prompts, themes, and exports.",
        "- Store pages should be used for current ratings, pricing, and download claims.\n- Exact revenue and retention metrics were not verified from public primary sources.",
        "Users tend to value the ease of journaling, prompts, mood tracking, and private emotional processing.",
        "Complaints can include subscription prompts, shallow prompts, export limits, and repetitive questions.",
        "Risks include privacy of sensitive entries, weak AI advice, and making users feel evaluated rather than supported.",
        "Journaling, reflection, mood tracking, and self-awareness products.",
        ["reflectly_official", "reflectly_google"]
    ),
    "daylio.md": app_file(
        "Daylio",
        "micro-journal, mood tracker, and habit tracker",
        "Daylio positions journaling as fast, visual, and structured. It feels like a private mood dashboard rather than a writing-heavy diary.",
        "Acquisition is strongest through app-store search, productivity/self-care recommendations, reviews, and shareable visual summaries.",
        "Onboarding teaches the mood-entry loop: choose mood, select activities, optionally write notes. The first aha is seeing that a useful entry can take seconds.",
        "- Daily check-ins: core action.\n- Streaks: repeat logging.\n- Progress tracking: charts, calendars, and mood correlations.\n- Goals: habit tracking.\n- Export/share: user-owned data and visual summaries.",
        "Retention comes from accumulated personal data. The more entries users add, the more valuable charts and correlations become.",
        "Notifications work best as user-selected reminders to log mood. They should not imply moral failure.",
        "Daylio uses freemium plus premium features such as advanced stats, backups, exports, icons, or customization depending on platform.",
        "- Official store pages report current ratings, installs, pricing, and premium terms.\n- Public summaries describe Daylio's streaks, reminders, achievements, and charting features.",
        "Users love speed, privacy, visual mood trends, and the ability to track without writing long entries.",
        "Complaints can include paywalled customization, backup/export limits, crowded icons, or platform differences.",
        "Risks include users overinterpreting correlations, privacy of mood data, and streak pressure.",
        "Mood tracking, journaling, habit tracking, and quantified-self apps.",
        ["daylio_official", "daylio_google"]
    ),
    "stoic.md": app_file(
        "Stoic",
        "guided journal and mental-health reflection app inspired by Stoicism",
        "Stoic positions itself as a reflective operating system for mental clarity. It feels like a guided journal, mood tracker, and philosophy-based self-improvement tool.",
        "Acquisition likely comes from app-store search, productivity/wellness creators, philosophy/self-improvement audiences, and visual screenshots of prompts.",
        "Onboarding asks about goals and introduces reflection templates. The first aha is a prompt that helps the user articulate something they were carrying mentally.",
        "- Guided journaling: core loop.\n- Mood tracking: emotional context.\n- Prompts and exercises: reduce blank-page friction.\n- Streaks/reminders: habit support.\n- Quotes/philosophy: positioning and daily return.",
        "Retention comes from personal archive, useful prompts, and the identity of being reflective and disciplined.",
        "Notifications should feel like quiet invitations to reflect, not productivity pressure.",
        "Stoic uses subscription-style premium access. Paid features should preserve user trust through exportability and privacy.",
        "- Use official/store pages for current pricing and ratings.\n- Public exact revenue metrics were not verified.",
        "Users value thoughtful prompts, structure, beautiful design, and a private place for self-reflection.",
        "Complaints may include pricing, too many premium gates, and prompts feeling repetitive over time.",
        "Risks include privacy, pseudo-therapeutic claims, and overusing streaks in an emotional product.",
        "Journaling, mental fitness, self-improvement, and reflective habit products.",
        ["stoic_official"]
    ),
}


feature_data = {
    "gamification.md": ("Gamification", "points, levels, avatars, quests, badges, challenges, or game-like progression used to make a non-game behavior more motivating", "competence, autonomy, relatedness, feedback loops, and curiosity", "Finch, Duolingo-style learning products, Fitbit leaderboards", "Use game mechanics to support the core value, not replace it. The source document's Fitbit variance claim should be treated cautiously unless the full paper is checked; stronger evidence is that gamification effects differ by user segment.", ["gamification_fitbit", "fitbit_leaderboards", "self_determination"]),
    "daily_checkins.md": ("Daily Check-ins", "a recurring prompt for users to record mood, behavior, status, or progress", "habit formation, self-monitoring, and emotional labeling", "Finch, Daylio, Reflectly, Stoic, Wysa", "Make the check-in useful even when the user has only a few seconds. The output should feed personalization or insight.", ["mental_app_retention", "habit_model"]),
    "streaks.md": ("Streaks", "a count of consecutive days or actions completed", "loss aversion, identity reinforcement, and visible consistency", "Daylio, Snapchat, Duolingo-style products, Finch", "Use soft streaks, freezes, recovery days, or non-punitive language for wellness. Avoid making a missed day feel like personal failure.", ["habit_model", "gamification_fitbit"]),
    "rewards.md": ("Rewards", "points, currency, unlocks, badges, gifts, cosmetics, or positive feedback after an action", "variable reward, competence, reinforcement, and ownership", "Finch pet items, Replika cosmetics, Headspace course completion", "Tie rewards to meaningful actions. Cosmetic rewards work when the object has emotional value.", ["self_determination", "gamification_fitbit"]),
    "progress_tracking.md": ("Progress Tracking", "charts, histories, calendars, summaries, levels, or milestones that show change over time", "self-monitoring, feedback, competence, and narrative identity", "Daylio charts, Finch journeys, Headspace courses, habit trackers", "Progress is retention infrastructure. It gets stronger as data accumulates, but avoid overclaiming causality from mood or behavior correlations.", ["mental_app_retention"]),
    "notifications.md": ("Notifications", "push, email, in-app, or SMS prompts that bring users back or help them act at the right time", "cueing, timing, salience, and context", "Calm bedtime reminders, Daylio logging reminders, Wysa coping prompts", "Personalize frequency and timing. Research on push notifications warns that too many or irrelevant pushes can reduce long-term value even if short-term opens rise.", ["notifications_jmir", "notification_ltv"]),
    "memory_personalization.md": ("Memory and Personalization", "using explicit preferences, history, or conversation memory to adapt the product", "relatedness, recognition, reduced setup cost, and switching cost", "Replika memory, Pi conversational tone, Wysa issue routing, Finch routines", "Make memory transparent, editable, and exportable. In AI companions, memory can deepen trust and deepen dependency at the same time.", ["ai_companion_harms", "replika_privacy"]),
    "ai_chatbot_conversations.md": ("AI Chatbot Conversations", "interactive natural-language dialogue with an AI agent", "social presence, disclosure, reflection, and immediate feedback", "Wysa, Replika, Character.AI, Pi", "Separate therapy, coaching, companionship, and entertainment. Each needs different safety boundaries and claims.", ["replika_study", "ai_companion_harms", "character_safety"]),
    "referrals.md": ("Referrals", "inviting another user through rewards, shared utility, or social proof", "social proof, reciprocity, and network effects", "Finch friend trees, companion app sharing, workplace wellness distribution", "Referral loops work when inviting someone improves the product experience, not only when it pays a bounty.", ["finch_official"]),
    "community.md": ("Community", "features that let users interact, share, compare, or support each other", "relatedness, identity, accountability, and social validation", "Character.AI creator ecosystem, Reddit communities around Replika, Finch encouragement", "Community can amplify love and complaints. Moderate for safety before scaling emotional products.", ["character_official", "ai_companion_harms"]),
    "onboarding.md": ("Onboarding", "the first-run experience that turns a new user into an activated user", "commitment, relevance, reduced uncertainty, and early reward", "Wysa issue selection, Finch pet naming, Daylio first mood entry, Calm goal selection", "Ask only questions that change the first session. Activation should happen before a heavy paywall.", ["habit_model"]),
}


def feature_file(title, definition, mechanism, examples, advice, sources):
    return f"""# {title}

## 1. Definition
{title} is {definition}.

## 2. Why Apps Use It
Apps use it to make the core behavior easier to start, easier to repeat, or more emotionally meaningful. The business reason is usually higher activation, retention, conversion, or word of mouth.

## 3. Psychological Mechanism
The main mechanisms are {mechanism}. For a new app, the mechanic should support user agency rather than pressure.

## 4. Benefits
- Engagement: gives users a reason to act now.
- Retention: creates continuity across sessions.
- Habit formation: links a cue to a repeatable action.
- Conversion: gives paid features more perceived value when they enhance progress.
- Satisfaction: helps users feel noticed and successful.

## 5. Risks
Risks include shallow engagement, pressure, privacy concerns, repetitive loops, and loss of trust when the feature optimizes app use over user wellbeing.

## 6. Best App Examples
{examples}

Each example works when the feature is tied to the app's core promise. The limitation is that a mechanic can become annoying or manipulative when it is detached from user value.

## 7. Evidence
{advice}

## 8. Best Practices
- Make the feature optional or adjustable when it affects emotional state.
- Explain what user data is used.
- Reward meaningful progress, not empty taps.
- Design for beginners and returning users separately.
- Track both short-term engagement and long-term satisfaction.

## 9. When To Avoid
Avoid or soften this feature when the user is vulnerable, the behavior is sensitive, or the product cannot clearly explain why the mechanic helps the user.

## 10. Reusable Recommendations
If the app is a wellness, journaling, or AI companion app, use {title.lower()} as a support layer rather than the whole product. The mechanic should make the user feel more capable, not more controlled.

## 11. Sources
{src(*sources)}
"""


playbooks = {
    "ai_companion_apps.md": ("AI Companion Apps", "companionship, emotional conversation, roleplay, memory, and presence", "lonely adults, socially anxious users, roleplay users, neurodivergent users, and people seeking always-available support", ["Replika", "Character.AI", "Pi", "Wysa"]),
    "wellness_apps.md": ("Wellness Apps", "stress reduction, self-care, mood support, routines, and behavior change", "busy professionals, students, people managing stress, ADHD users, and self-improvement users", ["Finch", "Wysa", "Calm", "Headspace"]),
    "journaling_apps.md": ("Journaling Apps", "reflection, emotional labeling, mood history, and private sense-making", "people who want self-awareness but struggle with blank-page journaling", ["Daylio", "Reflectly", "Stoic", "Finch"]),
    "meditation_apps.md": ("Meditation Apps", "guided mindfulness, sleep, focus, relaxation, and mental fitness", "beginners, sleep-focused users, anxious users, employers, and healthcare-adjacent users", ["Headspace", "Calm"]),
    "habit_tracking_apps.md": ("Habit Tracking Apps", "repeat behavior, visible progress, reminders, goals, and identity reinforcement", "self-improvement users, ADHD users, fitness/wellness users, and productivity users", ["Finch", "Daylio", "Stoic"]),
    "consumer_ai_apps.md": ("Consumer AI Apps", "AI conversations, utility, entertainment, personalization, and rapid feedback", "curious AI adopters, creators, students, professionals, fandom users, and people seeking support", ["Pi", "Character.AI", "Replika", "Wysa"]),
}


def playbook_file(title, overview, users, examples):
    ex = ", ".join(examples)
    return f"""# {title}

## 1. Category Overview
This category is about {overview}. Users expect low friction, clear emotional payoff, privacy, and a product that remembers enough to become easier over time.

## 2. Target Users
{users}.

## 3. Common User Needs
- Emotional support
- Habit formation
- Self-reflection
- Anxiety or stress reduction
- Motivation
- Progress tracking
- Companionship or identity reinforcement

## 4. Recommended Positioning
Position around the job the user already feels: sleep better, feel less alone, understand my mood, build a routine, or get unstuck. Avoid broad claims like "improve your life" unless the product has a focused proof loop.

## 5. Recommended Acquisition Channels
- TikTok/Instagram: best when the product has visual rituals, characters, or shareable outcomes.
- YouTube: useful for deeper demos, founder story, and expert trust.
- Reddit/Discord/community: strong when users need peer validation or niche identity.
- App Store optimization: essential for high-intent searches.
- Influencers: works when creator credibility matches the problem.
- Press/founder story: useful for trust-heavy or novel AI products.
- Partnerships/B2B2C: strong for wellness and mental-health products.
- Referrals: use when inviting others improves the experience.
- Paid ads: use after activation and payback are understood.

## 6. Recommended Onboarding
Ask only questions that affect the first session. Give a first win before asking for commitment or payment.

## 7. Recommended Retention Strategy
Use daily check-ins, progress tracking, personalization, reminders, and content or conversation variety. For emotional products, attachment must be balanced with autonomy and safety.

## 8. Recommended Notification Strategy
Use a soft, permission-based tone. Let users choose timing. Segment new, active, and inactive users. Avoid guilt, fake urgency, and needy AI messages.

## 9. Recommended Monetization
Best fits are freemium, subscription, premium content, coaching, B2B licensing, or enterprise access depending on category trust and cost structure. Avoid locking crisis support, exports, or basic privacy controls behind payment.

## 10. Risks To Watch
- Emotional dependency
- Privacy and sensitive data
- Notification fatigue
- Streak anxiety
- Over-gamification
- Unclear AI limitations
- Premium backlash

## 11. KPIs To Track
- Activation rate
- Day 1, Day 7, Day 30 retention
- DAU, WAU, MAU, and DAU/MAU
- Core action completion rate
- Session length
- Notification opt-in/open rate
- Trial-to-paid conversion
- Subscription churn
- Referral rate
- App rating and support complaints

## 12. Example Apps
{ex}. Study what each app makes repeatable, what users praise, and what complaints repeat.

## 13. Reusable Strategy Advice
For a new {title.lower()}, design one daily or weekly loop that creates real user value, then add personalization and monetization around that loop. Do not let growth mechanics outrun trust.
"""


strategy_files = {
    "acquisition_channels.md": """# Acquisition Channels

## Practical Channel Guide

| Channel | How it works | Best fit | When it may fail | Example tactics |
|---|---|---|---|---|
| App Store optimization | Captures high-intent searches | Journals, meditation, mood tracking | Weak if screenshots do not show the core loop | Keyworded title, proof screenshots, review mining |
| TikTok organic | Demonstrates emotional payoff quickly | Finch, Character.AI-style products | Weak if product has no visual or story hook | Before/after routine, character clips, creator challenges |
| Instagram organic | Builds aspirational habit identity | Wellness and journaling | Weak with generic quote content | Carousels, routine reels, user templates |
| YouTube | Explains trust and depth | Meditation, AI tools, therapy-adjacent products | Slow feedback cycle | Demos, founder story, expert interviews |
| Influencers | Borrows trust and audience | Wellness, journaling, AI companions | Poor fit if creator authenticity is low | Creator-led routines, honest trials |
| Reddit/Discord | Converts niche communities | AI companions, ADHD, journaling | Backfires if promotional | Founder participation, feedback threads |
| Press | Creates legitimacy | AI, mental health, funding stories | Does not retain by itself | Launch narrative, safety positioning |
| Referrals | Uses user network | Social support, companion sharing | Weak if invite adds no product value | Friend encouragement, shared challenges |
| Viral screenshots | Shares product output | Chatbots, journaling summaries | Privacy risk | Redaction, consent, share cards |
| Partnerships/B2B2C | Distributes through institutions | Headspace, Wysa, Calm | Slow sales cycles | Employers, providers, schools |
| Paid ads | Scales known funnel | Subscription apps | Burns cash before retention is proven | Search ads, creator whitelisting |

## Sources
""" + src("character_app_launch", "headspace_ginger", "calm_funding", "pi_metrics"),
    "retention_strategies.md": """# Retention Strategies

## Core Patterns
- Daily check-ins work when they create insight or personalization.
- Streaks work when they reinforce identity, but wellness apps should make them forgiving.
- Progress tracking creates data-based switching cost.
- Emotional attachment is powerful in companions and pet-based products, but must be bounded.
- AI memory can increase relevance and risk simultaneously.
- Rewards should celebrate meaningful actions, not empty usage.
- Notifications should be optimized for long-term value, not only opens.
- Community can deepen belonging but needs moderation.
- Content updates work for meditation and sleep apps.
- Unlock systems work when they reveal value, not when they block it.

## Best Practices
Design retention around the user's reason to return, not the app's desire for DAU. Track complaint themes and opt-outs alongside retention metrics.

## Sources
""" + src("mental_app_retention", "notification_ltv", "ai_companion_harms", "fitbit_leaderboards"),
    "monetization_models.md": """# Monetization Models

## Models
- Freemium: good for habit and journal apps; risk is over-gating.
- Subscription: good for content, AI compute, coaching, and premium insights; risk is churn and pricing complaints.
- In-app purchases: good for cosmetics or optional boosts; risky in vulnerable contexts.
- Coaching/human support: strong for Wysa-like products; requires quality control.
- B2B licensing: strong for Headspace, Calm, and Wysa-like wellness platforms; slower sales but lower consumer CAC pressure.
- Enterprise partnerships: useful when ROI can be framed around wellbeing, productivity, or healthcare navigation.
- Ads: usually poor fit for sensitive wellness data.
- One-time purchase: user-friendly but weaker for ongoing AI or content costs.

## Advice
Monetization should enhance the core loop without making users feel punished when vulnerable. Keep export, deletion, and basic safety free.

## Sources
""" + src("headspace_ginger", "calm_health", "pi_enterprise", "wysa_official"),
    "notification_strategy.md": """# Notification Strategy

## Types
- Reminder notifications: best for user-chosen routines.
- Motivational notifications: useful when specific and non-generic.
- Streak notifications: risky in wellness; use recovery language.
- Progress notifications: good when tied to real user data.
- Emotional support notifications: must avoid pretending the AI needs the user.
- Urgency/FOMO notifications: generally poor fit for wellness.
- Personalized notifications: strongest when based on explicit preferences.
- Contextual notifications: useful when timing improves action.
- Re-engagement notifications: should offer a low-friction return path.

## Frequency
Start with one user-selected reminder. Increase only when the user asks or behavior shows benefit. Separate notification open rate from long-term retention and opt-out.

## Sources
""" + src("notifications_jmir", "notification_ltv"),
    "ethical_risks.md": """# Ethical Risks

## Risks and Mitigations
- Emotional dependency: design pauses, reality reminders, and human-support pathways.
- AI hallucinations: label limitations and avoid medical/legal certainty.
- Privacy and sensitive data: minimize collection, encrypt, allow export/delete, and explain memory.
- Crisis support limitations: route to emergency resources and do not simulate therapy.
- Streak anxiety: use forgiving streaks and recovery days.
- Notification fatigue: cap frequency and personalize timing.
- Over-gamification: reward meaningful behavior only.
- Manipulative monetization: do not paywall safety, privacy, or crisis resources.
- Inappropriate AI responses: use safety testing, age gates, and monitoring.
- Subscription cancellation issues: make cancellation and pricing clear.

## Sources
""" + src("replika_italy", "ai_companion_harms", "replika_privacy", "character_safety"),
    "kpis.md": """# KPIs

| KPI | Definition | Why it matters | What it does not tell us |
|---|---|---|---|
| Activation rate | Share of new users completing the first value action | Shows onboarding effectiveness | Long-term value |
| D1 retention | Users returning next day | Early habit signal | Whether habit is healthy |
| D7 retention | Users returning after a week | Weekly usefulness | Monetization quality |
| D30 retention | Users returning after a month | Durable value | User wellbeing |
| DAU/WAU/MAU | Active users by period | Usage scale | Satisfaction |
| DAU/MAU | Stickiness ratio | Habit strength | Whether use is compulsive |
| Session length | Time per session | Depth | Productivity or quality |
| Messages per user | Chat volume | AI engagement | Conversation safety |
| Check-in completion | Finished check-ins | Habit loop health | Emotional outcome |
| Notification open rate | Opens from pushes | Prompt relevance | Long-term opt-out risk |
| Trial-to-paid conversion | Trial users who pay | Monetization fit | Retention after payment |
| Subscription churn | Paying users canceling | Revenue durability | Cause of churn |
| Referral rate | Invites or accepted invites | Word of mouth | Invite quality |
| App rating | Store sentiment | Public trust | Hidden churn |
| Complaints/support tickets | User-reported issues | Product risk | Silent dissatisfaction |

## Advice
Pair engagement KPIs with harm indicators: opt-outs, refund requests, crisis escalations, privacy requests, and complaint themes.
"""
}


summary_files = {
    "key_patterns.md": """# Key Patterns

- Successful apps make one repeatable job obvious: sleep, reflect, check in, talk, or care for a pet.
- Acquisition works best when the product has a clear proof object: screenshots, characters, pet progress, expert trust, or workplace distribution.
- Retention most often comes from daily check-ins, progress history, emotional attachment, memory, and reminders.
- Monetization most often uses subscriptions, with B2B/B2B2C important for trust-heavy wellness products.
- Common complaints are pricing, repetitive content, weak AI responses, cancellation friction, and notification fatigue.
- Common risks are privacy, dependency, over-gamification, streak anxiety, and overclaiming mental-health benefits.
""",
    "best_practices.md": """# Best Practices

## Acquisition
Show the core loop in screenshots and short videos. Use trust channels for mental health and viral artifacts for AI entertainment.

## Onboarding
Ask only what changes the first session. Deliver value before asking for payment.

## Retention
Use progress, reminders, and personalization to make returning easier, not compulsory.

## Notifications
Use permission, timing, and soft language. Avoid guilt and fake urgency.

## Gamification
Reward meaningful behavior. Add recovery mechanics for wellness.

## Monetization
Keep safety, privacy, export, and cancellation clear. Sell depth, not relief from pressure.

## AI Chatbot Design
Define the role: companion, coach, therapist-like self-help, entertainment, or assistant. Safety rules should match the role.

## Privacy and Trust
Use transparent memory, data deletion, and conservative claims.
""",
    "strongest_examples.md": """# Strongest Examples

- Finch: self-compassion plus pet-based retention. It matters because the reward system supports care instead of pure productivity.
- Replika: emotional attachment plus memory. It matters because it shows both the power and danger of companion AI.
- Wysa: anonymous support plus credibility. It matters because trust can be an acquisition channel.
- Character.AI: user-generated characters plus viral sharing. It matters because supply and demand grow together.
- Calm: sleep content plus premium brand. It matters because sleep is a repeatable job.
- Headspace: guided curriculum plus enterprise distribution. It matters because B2B can reduce consumer acquisition pressure.
- Daylio: lightweight mood tracking plus progress visualization. It matters because low-friction input creates long-term data value.
- Stoic: guided prompts plus identity. It matters because a journaling app can become part of a user's self-image.
""",
    "risky_patterns.md": """# Risky Patterns

- Aggressive streaks in wellness contexts
- Guilt-based notifications
- Locking too much behind premium before activation
- Overly intimate chatbot behavior
- Sudden personality or memory changes in AI companions
- Poor cancellation flow
- Generic AI responses presented as emotional support
- Too many notifications
- Lack of crisis handling
- Unclear data memory and privacy controls
- Reward systems that optimize app time over user wellbeing
""",
    "open_questions.md": """# Open Questions

- Which retention mechanic works best for wellness apps specifically: check-ins, content, community, or AI memory?
- How much notification frequency is too much by category and user segment?
- How much AI memory is helpful before it feels invasive?
- Are streaks healthy in mental wellness apps, or should they be replaced by softer progress?
- What is the best monetization model for AI companion apps with high compute costs?
- Which safety interventions reduce companion-AI dependency without destroying perceived usefulness?
- How should app builders measure wellbeing outcomes without overclaiming clinical impact?
""",
}


def main():
    for rel, text in apps.items():
        write(f"apps/{rel}", text)

    for rel, args in feature_data.items():
        write(f"features/{rel}", feature_file(*args))

    for rel, args in playbooks.items():
        write(f"playbooks/{rel}", playbook_file(*args))

    for rel, text in strategy_files.items():
        write(f"strategy/{rel}", text)

    for rel, text in summary_files.items():
        write(f"summary/{rel}", text)

    readme = f"""# AI Product Strategy Advisor Knowledge Base

This folder contains a structured knowledge base for an AI Product Strategy Advisor. It was built from the provided research document, but the content was cleaned, reorganized, and validated against public sources where possible.

## Organization
- `apps/`: app case studies for AI companions, wellness, meditation, journaling, and habit-tracking products.
- `features/`: reusable product mechanics such as gamification, check-ins, streaks, rewards, progress, notifications, memory, referrals, community, and onboarding.
- `playbooks/`: category-level advice for builders.
- `strategy/`: cross-cutting acquisition, retention, monetization, notification, ethics, and KPI guidance.
- `summary/`: retrieval-friendly patterns, best practices, examples, risks, and open questions.

## How the Future Advisor Should Use This
Use app files for examples, feature files for mechanic-specific recommendations, playbooks for category strategy, and strategy files for cross-category decisions. For any generated recommendation, the advisor should explain the reason, the risk, and the KPI to track.

## Strongest Parts
The strongest evidence-backed areas are notification caution, progress/check-in retention logic, AI companion risk analysis, and app-specific positioning patterns.

## Needs Further Validation
Some metrics in the original document, especially claims about specific streak uplift, Calm reminder retention, and exact app-level retention, could not be verified from the public sources reviewed. These were either omitted, softened, or marked as company/store-reported where appropriate.

## Source Registry
{src(*SOURCES.keys())}
"""
    write("README.md", readme)


if __name__ == "__main__":
    main()
