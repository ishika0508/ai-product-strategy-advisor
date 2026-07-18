const test = require("node:test");
const assert = require("node:assert/strict");

const {
  retrieve,
  inferCategory,
  inputQuality,
  strategyReport,
  relevantPassageFromContent,
  invalidCitationNumbers,
  markInvalidCitations,
} = require("./server");

const SAMPLE_IDEAS = [
  ["AI best friend for college students", "AI companion"],
  ["Mood tracker for ADHD users", "Wellness app"],
  ["Sleep app for working mothers", "Meditation app"],
  ["Habit tracker for fitness beginners", "Habit tracker"],
  ["Journaling app for founders", "Journaling app"],
  ["AI chatbot for employee stress support", "Consumer AI app"],
  ["Meditation app for teenagers", "Meditation app"],
  ["Self-care app for exam preparation", "Wellness app"],
  ["Character chatbot app for anime fans", "Consumer AI app"],
  ["Anxiety check-in app for remote workers", "Wellness app"],
];

const ALWAYS_INCLUDE = [
  "strategy/kpis.md",
  "summary/best_practices.md",
  "summary/risky_patterns.md",
];

const CANONICAL_HEADINGS = [
  "## 1. One-Line Strategy Summary",
  "## 2. Product Positioning",
  "## 3. Target Users",
  "## 4. Core User Problem",
  "## 5. Comparable Apps and Lessons",
  "## 6. Recommended Onboarding",
  "## 7. Retention Strategy",
  "## 8. Engagement and Gamification Features",
  "## 9. Notification Strategy",
  "## 10. User Acquisition Channels",
  "## 11. Monetization Strategy",
  "## 12. Risks and Ethical Concerns",
  "## 13. KPIs to Track",
  "## 14. 30-Day MVP Action Plan",
  "## 15. What to Copy / What to Avoid",
  "## 16. Open Questions",
];

function makeInput(appIdea, primaryGoal = "Full strategy") {
  return {
    appIdea,
    targetUser: "early target users",
    category: "Other / unsure",
    platform: "Mobile app",
    primaryGoal,
    constraints: "solo founder",
  };
}

test("infers the expected category for all tool spec sample ideas", () => {
  for (const [idea, expected] of SAMPLE_IDEAS) {
    assert.equal(inferCategory(idea), expected, idea);
  }
});

test("always selects the required knowledge-base files", () => {
  for (const [idea] of SAMPLE_IDEAS) {
    const selected = retrieve(makeInput(idea)).selected.map((item) => item.file);
    for (const requiredFile of ALWAYS_INCLUDE) {
      assert.ok(selected.includes(requiredFile), `${requiredFile} missing for ${idea}`);
    }
  }
});

test("collection scope restricts retrieval to that knowledge-base folder", () => {
  const input = { ...makeInput("retention patterns for journaling apps"), documentScope: "apps" };
  const selected = retrieve(input).selected.map((item) => item.file);
  assert.ok(selected.length > 0);
  assert.ok(selected.every((file) => file.startsWith("apps/")));
});

test("flags vague input for clarification", () => {
  const quality = inputQuality({ appIdea: "I want to build an app", targetUser: "" });
  assert.equal(quality.needsClarification, true);
  assert.ok(quality.reasons.length > 0);
});

test("Full strategy emits all 16 canonical headings in order", () => {
  const input = makeInput("Journaling app for founders");
  const report = strategyReport(input, retrieve(input));
  const headings = report.match(/^## .+$/gm) || [];
  assert.deepEqual(headings, CANONICAL_HEADINGS);
});

test("focused local strategies include only summary and relevant sections", () => {
  const expectedByGoal = {
    "Retention strategy": [1, 7, 8, 9, 13],
    "Acquisition strategy": [1, 10, 13],
    "Monetization strategy": [1, 11, 13],
    "Onboarding strategy": [1, 3, 4, 6, 13],
    "Risk review": [1, 12, 13],
  };

  for (const [goal, sectionNumbers] of Object.entries(expectedByGoal)) {
    const input = makeInput("Habit tracker for fitness beginners", goal);
    const report = strategyReport(input, retrieve(input));
    const headings = report.match(/^## .+$/gm) || [];
    assert.deepEqual(
      headings,
      sectionNumbers.map((number) => CANONICAL_HEADINGS[number - 1]),
      goal,
    );
  }
});

test("chat passage selection favors text that overlaps the question", () => {
  const content = [
    "This introductory paragraph describes a generic product overview with enough words to qualify as a searchable passage for the test.",
    "Finch retention depends on emotional attachment to a virtual pet and completing small self-care goals, which makes this passage relevant to retention questions.",
  ].join("\n\n");
  const passage = relevantPassageFromContent(content, "How does Finch use a virtual pet for retention?");
  assert.match(passage, /emotional attachment to a virtual pet/);
});

test("chat citation validation rejects markers outside the supplied evidence", () => {
  assert.deepEqual(invalidCitationNumbers("Supported [1] [2, 4], invalid [9] and [13].", 4), [9, 13]);
  assert.equal(
    markInvalidCitations("Supported [2], invalid [13].", 4),
    "Supported [2], invalid (not supported by a supplied source).",
  );
});
