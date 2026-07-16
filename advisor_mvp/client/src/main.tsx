import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  AlertTriangle,
  BookOpenText,
  BrainCircuit,
  Check,
  Copy,
  Download,
  Layers3,
  Loader2,
  Orbit,
  Sparkles,
  Waypoints,
} from "lucide-react";
import "./styles.css";

type Category =
  | "Other / unsure"
  | "AI companion"
  | "Wellness app"
  | "Journaling app"
  | "Meditation app"
  | "Habit tracker"
  | "Consumer AI app";

type StrategyInput = {
  appIdea: string;
  targetUser: string;
  category: Category;
  platform: string;
  primaryGoal: string;
  constraints: string;
};

type SelectedFile = {
  file: string;
  score: number;
  reasons: string[];
};

type StrategyResponse = {
  inferredCategory: string;
  selectedFiles: SelectedFile[];
  report: string;
  aiUsed: boolean;
  aiModel: string;
  aiProvider: string;
  aiError?: string;
  truncated?: boolean;
  needsClarification?: boolean;
};

const defaultInput: StrategyInput = {
  appIdea: "AI journaling app for stressed college students",
  targetUser: "college students with anxiety and academic pressure",
  category: "Journaling app",
  platform: "Mobile app",
  primaryGoal: "Full strategy",
  constraints: "solo founder, low budget, launch in India first",
};

const samples: StrategyInput[] = [
  defaultInput,
  {
    appIdea: "AI best friend for college students who feel lonely after moving away from home",
    targetUser: "college students in their first year",
    category: "AI companion",
    platform: "Mobile app",
    primaryGoal: "Full strategy",
    constraints: "must be safe for young adults and avoid romantic dependency",
  },
  {
    appIdea: "Sleep app for working mothers who wake up at night and cannot fall back asleep",
    targetUser: "working mothers with stress and fragmented sleep",
    category: "Meditation app",
    platform: "Mobile app",
    primaryGoal: "Retention strategy",
    constraints: "short sessions, low budget, no celebrity content at launch",
  },
];

const categories: Category[] = [
  "Other / unsure",
  "AI companion",
  "Wellness app",
  "Journaling app",
  "Meditation app",
  "Habit tracker",
  "Consumer AI app",
];

const platforms = ["Mobile app", "Web app", "Chatbot", "Browser extension", "B2B tool", "Not sure"];
const goals = [
  "Full strategy",
  "Acquisition strategy",
  "Retention strategy",
  "Monetization strategy",
  "Onboarding strategy",
  "Risk review",
];

const steps = [
  "Reads the idea",
  "Selects evidence",
  "Builds the strategy",
  "Flags risks",
];

const featureSections = [
  {
    eyebrow: "Retrieval",
    title: "A librarian, not a prompt dump.",
    body: "The advisor reads the brief, detects the category, and pulls the most relevant app files, playbooks, feature notes, and risk guides from the knowledge base.",
    icon: Waypoints,
  },
  {
    eyebrow: "Reasoning",
    title: "Strategy with visible references.",
    body: "Recommendations are grounded in the files it used, so the output can point back to examples like Finch, Daylio, Wysa, Replika, Calm, and Character.AI.",
    icon: BookOpenText,
  },
  {
    eyebrow: "Guardrails",
    title: "Opinionated about what not to say.",
    body: "Vague ideas are clarified first, unsupported claims are discouraged, and mental-health risks are handled with safer language.",
    icon: Layers3,
  },
];

function App() {
  const [input, setInput] = useState<StrategyInput>(defaultInput);
  const [result, setResult] = useState<StrategyResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  const sourceSummary = useMemo(() => {
    if (!result?.selectedFiles?.length) return "No sources selected yet";
    return `${result.selectedFiles.length} knowledge files`;
  }, [result]);

  async function generateStrategy(event?: React.FormEvent) {
    event?.preventDefault();
    setLoading(true);
    setCopied(false);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = (await response.json()) as StrategyResponse & { error?: string };
      if (!response.ok) throw new Error(data.error || "Failed to generate strategy");
      setResult(data);
      setTimeout(
        () =>
          document
            .querySelector("#demo")
            ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }),
        60,
      );
    } catch (error) {
      setResult({
        inferredCategory: input.category,
        selectedFiles: [],
        report: `# Something went wrong\n\n${error instanceof Error ? error.message : "Unknown error"}`,
        aiUsed: false,
        aiModel: "",
        aiProvider: "Error",
        aiError: error instanceof Error ? error.message : "Unknown error",
        truncated: false,
      });
    } finally {
      setLoading(false);
    }
  }

  async function copyReport() {
    if (!result?.report) return;
    await navigator.clipboard.writeText(result.report);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  function downloadReport() {
    if (!result?.report) return;
    const blob = new Blob([result.report], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "product_strategy_report.md";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function loadSample() {
    const current = samples.findIndex((sample) => sample.appIdea === input.appIdea);
    setInput(samples[(current + 1) % samples.length]);
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-ink text-porcelain selection:bg-copper/30">
      <Atmosphere />

      <section className="relative isolate px-5 pb-24 pt-5 sm:px-8 lg:px-10">
        <Nav />
        <div className="mx-auto grid max-w-[1520px] gap-12 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:pt-24">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl"
          >
            <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-normal text-mist">
              <span className="h-px w-12 bg-copper" />
              Evidence-led product strategy
            </p>
            <h1 className="hero-title max-w-6xl font-display text-[4.25rem] font-semibold leading-[0.82] tracking-normal text-porcelain sm:text-[6.5rem] lg:text-[7.5rem] xl:text-[9.5rem] 2xl:text-[10.5rem]">
              Shape the first draft of a company.
            </h1>
            <div className="mt-10 grid gap-8 md:grid-cols-[0.78fr_1fr] md:items-end">
              <p className="hero-copy max-w-xl text-lg leading-8 text-mist sm:text-xl">
                A cinematic strategy workspace that turns a raw app idea into positioning, retention loops,
                monetization paths, risk boundaries, and a 30-day build plan.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#demo" className="cta-primary">
                  Try the advisor <ArrowRight size={18} />
                </a>
                <a href="#story" className="cta-secondary">
                  See how it thinks
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative min-h-[520px]"
          >
            <StrategyPrism activeCategory={input.category} />
          </motion.div>
        </div>
      </section>

      <section id="demo" className="relative px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1520px] gap-6 lg:grid-cols-[440px_1fr]">
          <motion.form
            onSubmit={generateStrategy}
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="panel-slate sticky top-6 self-start p-5 sm:p-6"
          >
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <p className="section-label">Live instrument</p>
                <h2 className="mt-2 font-display text-4xl font-semibold tracking-normal">Brief the machine.</h2>
              </div>
              <Sparkles className="mt-1 text-copper" size={22} aria-hidden="true" />
            </div>

            <TextArea
              label="App idea"
              value={input.appIdea}
              onChange={(appIdea) => setInput({ ...input, appIdea })}
            />
            <Input
              label="Target user"
              value={input.targetUser}
              onChange={(targetUser) => setInput({ ...input, targetUser })}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Select
                label="Category"
                value={input.category}
                options={categories}
                onChange={(category) => setInput({ ...input, category: category as Category })}
              />
              <Select
                label="Platform"
                value={input.platform}
                options={platforms}
                onChange={(platform) => setInput({ ...input, platform })}
              />
            </div>
            <Select
              label="Primary goal"
              value={input.primaryGoal}
              options={goals}
              onChange={(primaryGoal) => setInput({ ...input, primaryGoal })}
            />
            <Input
              label="Constraints"
              value={input.constraints}
              onChange={(constraints) => setInput({ ...input, constraints })}
            />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button className="cta-primary justify-center" type="submit" disabled={loading}>
                {loading ? <Loader2 className="animate-spin" size={18} /> : <BrainCircuit size={18} />}
                {loading ? "Thinking" : "Generate"}
              </button>
              <button className="cta-secondary justify-center" type="button" onClick={loadSample}>
                Load sample
              </button>
            </div>
          </motion.form>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="demo-stage"
          >
            <div id="metaStrip" className="demo-rail" role="status">
              <span>{result?.aiUsed ? `Gemini / ${result.aiModel}` : result?.needsClarification ? "Clarification mode" : "Ready"}</span>
              {result?.truncated && (
                <span className="truncated-warning">
                  <AlertTriangle size={14} aria-hidden="true" /> Response may be incomplete
                </span>
              )}
              <span>{sourceSummary}</span>
            </div>

            <article id="report" className="report-shell" aria-live="polite" aria-busy={loading}>
              <AnimatePresence mode="wait">
                {!result ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid min-h-[620px] place-items-center p-8 text-center"
                  >
                    <div className="max-w-xl">
                      <div className="mx-auto mb-8 grid h-24 w-24 place-items-center border border-white/15 bg-white/[0.04]">
                        <Orbit size={36} className="text-copper" />
                      </div>
                      <p className="section-label">No report yet</p>
                      <h3 className="mt-4 font-display text-5xl font-semibold tracking-normal text-porcelain">
                        The page waits for a sharp question.
                      </h3>
                      <p className="mx-auto mt-5 max-w-md text-base leading-7 text-mist">
                        Generate a report to see retrieval evidence, cited app lessons, risks, KPIs, and a precise MVP plan.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="report"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
                      <div className="flex flex-wrap gap-2">
                        <Pill>{result.inferredCategory}</Pill>
                        <Pill>{result.aiUsed ? "Gemini" : result.aiProvider}</Pill>
                        {result.selectedFiles.slice(0, 3).map((item) => (
                          <Pill key={item.file}>{item.file}</Pill>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button type="button" onClick={copyReport} className="icon-action" aria-label="Copy report">
                          {copied ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                        <button type="button" onClick={downloadReport} className="icon-action" aria-label="Download report">
                          <Download size={16} />
                        </button>
                      </div>
                    </div>
                    <div
                      className="report-prose"
                      dangerouslySetInnerHTML={{ __html: markdownToHtml(result.report) }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          </motion.div>
        </div>
      </section>

      <StorySection />
      <FeatureSection />
      <InteractiveMoment />
      <CredibilitySection />
      <FinalCta />
      <Footer />
    </main>
  );
}

function Nav() {
  return (
    <nav className="mx-auto flex max-w-[1520px] items-center justify-between border-b border-white/10 py-5">
      <a href="#" className="flex items-center gap-3 text-sm font-semibold text-porcelain" aria-label="Product Strategy Advisor home">
        <span className="grid h-9 w-9 place-items-center border border-copper/50 text-copper">S</span>
        Strategy Advisor
      </a>
      <div className="hidden items-center gap-8 text-sm text-mist md:flex">
        <a className="nav-link" href="#demo">Demo</a>
        <a className="nav-link" href="#story">Story</a>
        <a className="nav-link" href="#features">System</a>
      </div>
      <a href="#demo" className="hidden rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-porcelain transition hover:border-copper/60 hover:text-copper sm:block">
        Generate
      </a>
    </nav>
  );
}

function Atmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute left-[-12vw] top-[-16vh] h-[44rem] w-[44rem] border border-copper/10 opacity-70 [clip-path:polygon(20%_0,100%_26%,68%_100%,0_62%)]" />
      <div className="absolute right-[-18vw] top-[16vh] h-[48rem] w-[48rem] border border-blueprint/20 opacity-80 [clip-path:polygon(38%_0,100%_44%,80%_100%,0_72%,8%_14%)]" />
      <div className="grain" />
    </div>
  );
}

function StrategyPrism({ activeCategory }: { activeCategory: string }) {
  const reduceMotion = useReducedMotion();
  const nodes = [
    ["Apps", "translate market patterns"],
    ["Features", "choose the loop"],
    ["Risks", "bound the promise"],
    ["KPIs", "measure what matters"],
  ];

  return (
    <div className="prism-wrap">
      <motion.div
        className="prism-core"
        animate={reduceMotion ? undefined : { rotate: [0, 1.2, -0.6, 0], y: [0, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 560 560" className="h-full w-full" role="img" aria-label="Abstract strategy prism">
          <defs>
            <linearGradient id="prismLine" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#d89d62" />
              <stop offset="48%" stopColor="#f4f1ea" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#6aa6ff" />
            </linearGradient>
          </defs>
          <path d="M278 42 510 174 470 440 236 520 56 338 96 106Z" fill="rgba(255,255,255,0.035)" stroke="url(#prismLine)" strokeWidth="1.5" />
          <path d="M96 106 470 440M510 174 236 520M278 42 56 338" stroke="rgba(244,241,234,.18)" strokeWidth="1" />
          <path d="M186 164 392 205 368 373 210 412 142 284Z" fill="rgba(216,157,98,.08)" stroke="rgba(216,157,98,.55)" />
          <circle cx="278" cy="280" r="88" fill="rgba(106,166,255,.08)" stroke="rgba(106,166,255,.45)" />
          <circle cx="278" cy="280" r="5" fill="#f4f1ea" />
          {nodes.map((node, index) => {
            const positions = [
              [106, 126],
              [422, 194],
              [378, 408],
              [112, 338],
            ];
            return (
              <g key={node[0]}>
                <circle cx={positions[index][0]} cy={positions[index][1]} r="6" fill="#d89d62" />
                <line x1={positions[index][0]} y1={positions[index][1]} x2="278" y2="280" stroke="rgba(244,241,234,.23)" />
              </g>
            );
          })}
        </svg>
      </motion.div>
      <div className="prism-caption">
        <p className="section-label">Current lens</p>
        <p>{activeCategory}</p>
      </div>
      <div className="prism-steps">
        {steps.map((step, index) => (
          <div key={step} className="prism-step">
            <span>{String(index + 1).padStart(2, "0")}</span>
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}

function StorySection() {
  return (
    <section id="story" className="relative px-5 py-28 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="section-label">The story</p>
          <h2 className="mt-5 font-display text-5xl font-semibold leading-[0.9] tracking-normal sm:text-6xl lg:text-7xl xl:text-[6.5rem]">
            Ideas rarely fail loudly. They blur.
          </h2>
        </div>
        <div className="story-copy">
          <p>
            A product idea arrives as a feeling: maybe a journaling app, maybe an AI companion, maybe a sleep tool.
            The hard part is deciding what it should become first.
          </p>
          <p>
            This advisor turns a vague impulse into a designed point of view. It compares the idea to validated app
            patterns, asks for clarification when the brief is thin, and forces the strategy to name both the upside
            and the risk.
          </p>
        </div>
      </div>
    </section>
  );
}

function FeatureSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="features" className="relative px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1520px]">
        <div className="mb-14 max-w-3xl">
          <p className="section-label">System behavior</p>
          <h2 className="mt-4 font-display text-5xl font-semibold leading-[0.9] tracking-normal sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            Not another blank text box.
          </h2>
        </div>
        <div className="feature-compositions">
          {featureSections.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className={`feature-piece feature-piece-${index + 1}`}
              >
                <Icon className="text-copper" size={26} />
                <p className="section-label mt-8">{item.eyebrow}</p>
                <h3 className="mt-3 font-display text-4xl font-semibold tracking-normal">{item.title}</h3>
                <p className="mt-5 text-base leading-7 text-mist">{item.body}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function InteractiveMoment() {
  const [active, setActive] = useState(1);
  const reduceMotion = useReducedMotion();
  const lenses = [
    { label: "Audience", detail: "Who urgently needs this first?" },
    { label: "Loop", detail: "What action repeats because it creates value?" },
    { label: "Risk", detail: "Where can the product overstep trust?" },
    { label: "Metric", detail: "What proves the first version works?" },
  ];

  return (
    <section className="relative px-5 py-28 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
        <div className="lens-board">
          {lenses.map((lens, index) => (
            <button
              key={lens.label}
              type="button"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              className={`lens-line ${active === index ? "is-active" : ""}`}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{lens.label}</strong>
            </button>
          ))}
          <motion.div
            className="lens-orb"
            animate={{ y: `${active * 88}px` }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 22 }}
            aria-hidden="true"
          />
        </div>
        <div>
          <p className="section-label">Interactive lens</p>
          <h2 className="mt-4 font-display text-5xl font-semibold leading-[0.9] tracking-normal sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            Move the lens. Change the strategy.
          </h2>
          <p className="mt-7 max-w-xl text-xl leading-8 text-mist">
            {lenses[active].detail} The final product should let a founder switch perspectives without losing the thread.
          </p>
        </div>
      </div>
    </section>
  );
}

function CredibilitySection() {
  return (
    <section className="relative px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1520px] border-y border-white/10 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {[
            ["10", "app case studies"],
            ["11", "feature mechanics"],
            ["6", "category playbooks"],
            ["16", "required report sections"],
          ].map(([value, label]) => (
            <div key={label} className="proof-stat">
              <p>{value}</p>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative px-5 py-28 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1120px] text-center">
        <p className="section-label">Final pass</p>
        <h2 className="mt-5 font-display text-5xl font-semibold leading-[0.85] tracking-normal sm:text-7xl lg:text-[7.5rem] xl:text-[8.5rem]">
          Bring a rough idea. Leave with a point of view.
        </h2>
        <a href="#demo" className="cta-primary mx-auto mt-10 w-fit">
          Open the advisor <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-5 py-10 text-sm text-mist sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-[1520px] flex-col justify-between gap-5 md:flex-row">
        <p>Product Strategy Advisor</p>
        <p>Gemini-powered strategy generation with a local markdown knowledge base.</p>
      </div>
    </footer>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} required minLength={8} />
    </label>
  );
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="pill">{children}</span>;
}

function markdownToHtml(markdown: string) {
  const lines = markdown.split(/\r?\n/);
  const html: string[] = [];
  let listType: "ul" | "ol" | null = null;

  function closeList() {
    if (listType) {
      html.push(`</${listType}>`);
      listType = null;
    }
  }

  function openList(type: "ul" | "ol") {
    if (listType === type) return;
    closeList();
    html.push(`<${type}>`);
    listType = type;
  }

  for (let index = 0; index < lines.length; index += 1) {
    const trimmed = lines[index].trim();
    if (!trimmed) {
      closeList();
      continue;
    }

    const nextLine = lines[index + 1]?.trim() || "";
    if (isTableRow(trimmed) && isTableDivider(nextLine)) {
      closeList();
      const headers = tableCells(trimmed);
      const rows: string[][] = [];
      index += 2;
      while (index < lines.length && isTableRow(lines[index].trim())) {
        rows.push(tableCells(lines[index].trim()));
        index += 1;
      }
      index -= 1;
      html.push(
        `<div class="report-table-wrap"><table><thead><tr>${headers.map((cell) => `<th>${cell}</th>`).join("")}</tr></thead>` +
          `<tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`,
      );
    } else if (trimmed.startsWith("#### ")) {
      closeList();
      html.push(`<h4>${inline(trimmed.slice(5))}</h4>`);
    } else if (trimmed.startsWith("### ")) {
      closeList();
      html.push(`<h3>${inline(trimmed.slice(4))}</h3>`);
    } else if (trimmed.startsWith("## ")) {
      closeList();
      html.push(`<h2>${inline(trimmed.slice(3))}</h2>`);
    } else if (trimmed.startsWith("# ")) {
      closeList();
      html.push(`<h1>${inline(trimmed.slice(2))}</h1>`);
    } else if (trimmed.startsWith("- ")) {
      openList("ul");
      html.push(`<li>${inline(trimmed.slice(2))}</li>`);
    } else if (/^\d+\.\s+/.test(trimmed)) {
      openList("ol");
      html.push(`<li>${inline(trimmed.replace(/^\d+\.\s+/, ""))}</li>`);
    } else if (trimmed.startsWith("> ")) {
      closeList();
      html.push(`<blockquote>${inline(trimmed.slice(2))}</blockquote>`);
    } else {
      closeList();
      html.push(`<p>${inline(trimmed)}</p>`);
    }
  }
  closeList();
  return html.join("");
}

function isTableRow(line: string) {
  return line.includes("|") && line.replace(/^\||\|$/g, "").split("|").length >= 2;
}

function isTableDivider(line: string) {
  if (!isTableRow(line)) return false;
  return line
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim())
    .every((cell) => /^:?-{3,}:?$/.test(cell));
}

function tableCells(line: string) {
  return line
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => inline(cell.trim()));
}

function inline(text: string) {
  return escapeHtml(text).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
