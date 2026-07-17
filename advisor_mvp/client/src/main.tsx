import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Archive,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Clock3,
  Copy,
  Download,
  ExternalLink,
  FileSearch,
  FileText,
  Filter,
  FolderPlus,
  History,
  LayoutDashboard,
  Library,
  Loader2,
  Menu,
  MoreHorizontal,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import "./styles.css";

type Page = "overview" | "advisor" | "library" | "history" | "retrieval" | "evaluation";
type EvidenceTab = "sources" | "passages" | "details";
type Category = "Other / unsure" | "AI companion" | "Wellness app" | "Journaling app" | "Meditation app" | "Habit tracker" | "Consumer AI app";

type StrategyInput = {
  appIdea: string;
  targetUser: string;
  category: Category;
  platform: string;
  primaryGoal: string;
  constraints: string;
  documentScope: string;
};

type Evidence = {
  file: string;
  title: string;
  category: string;
  score: number;
  reasons: string[];
  citation: number;
  section: string;
  chunk: number;
  passage: string;
};

type StrategyResponse = {
  inferredCategory: string;
  selectedFiles: Evidence[];
  report: string;
  aiUsed: boolean;
  aiModel: string;
  aiProvider: string;
  aiError?: string;
  truncated?: boolean;
  needsClarification?: boolean;
};

type LibraryDocument = {
  file: string;
  title: string;
  category: string;
  fileType: string;
  characters: number;
  chunks: number;
  status: "Indexed" | "Processing" | "Failed" | "Needs re-indexing";
  source: string;
  preview: string;
  uploaded?: string;
  demo?: boolean;
};

type Analysis = {
  id: string;
  title: string;
  question: string;
  type: string;
  documents: number;
  citations: number;
  date: string;
  status: "Complete" | "Draft";
  result?: StrategyResponse;
  demo?: boolean;
};

const defaultInput: StrategyInput = {
  appIdea: "What opportunities and risks should shape an AI journaling product for stressed college students?",
  targetUser: "College students experiencing anxiety and academic pressure",
  category: "Journaling app",
  platform: "Mobile app",
  primaryGoal: "Full strategy",
  constraints: "Solo founder, low budget, launch in India first",
  documentScope: "all",
};

const templates = [
  ["Find market opportunities", "What are the strongest market opportunities supported by the available research?", "Full strategy"],
  ["Analyse customer pain points", "What customer pain points appear most frequently, and which should we prioritise?", "Full strategy"],
  ["Compare competitors", "Compare the relevant competitors and identify a defensible positioning gap.", "Acquisition strategy"],
  ["Recommend positioning", "How should we position this product based on the available evidence?", "Full strategy"],
  ["Identify strategic risks", "What are the main product, ethical, and go-to-market risks in this strategy?", "Risk review"],
];

const seedAnalyses: Analysis[] = [
  { id: "demo-1", title: "Market opportunity assessment", question: "Where is the strongest gap in the wellness market?", type: "Opportunity", documents: 8, citations: 6, date: "Demo data", status: "Complete", demo: true },
  { id: "demo-2", title: "Competitor positioning analysis", question: "How do Finch, Calm, and Wysa differ?", type: "Competitive", documents: 5, citations: 8, date: "Demo data", status: "Complete", demo: true },
  { id: "demo-3", title: "Customer pain-point synthesis", question: "Which user problems repeat across wellness apps?", type: "Research", documents: 7, citations: 5, date: "Demo data", status: "Complete", demo: true },
  { id: "demo-4", title: "Product launch recommendation", question: "What should a low-budget launch prioritise?", type: "Go-to-market", documents: 6, citations: 7, date: "Demo data", status: "Draft", demo: true },
];

const navigation = [
  { label: "Workspace", items: [
    { id: "overview" as Page, label: "Overview", icon: LayoutDashboard },
    { id: "advisor" as Page, label: "Strategy Advisor", icon: Sparkles },
    { id: "library" as Page, label: "Research Library", icon: Library },
    { id: "history" as Page, label: "Analysis History", icon: History },
  ] },
  { label: "Intelligence", items: [
    { id: "retrieval" as Page, label: "Retrieval Explorer", icon: FileSearch },
    { id: "evaluation" as Page, label: "Evaluation", icon: ShieldCheck },
  ] },
];

function App() {
  const [page, setPage] = useState<Page>("overview");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [documents, setDocuments] = useState<LibraryDocument[]>([]);
  const [analyses, setAnalyses] = useState<Analysis[]>(seedAnalyses);
  const [result, setResult] = useState<StrategyResponse | null>(null);
  const [input, setInput] = useState<StrategyInput>(defaultInput);
  const [selectedEvidence, setSelectedEvidence] = useState<Evidence | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    fetch("/api/library")
      .then((response) => response.json())
      .then((data) => setDocuments(data.documents || []))
      .catch(() => setDocuments([]));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 1800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function navigate(next: Page) {
    setPage(next);
    setMobileNav(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openAnalysis(analysis: Analysis) {
    if (analysis.result) {
      setResult(analysis.result);
      setSelectedEvidence(analysis.result.selectedFiles[0] || null);
      setInput((current) => ({ ...current, appIdea: analysis.question }));
    } else {
      setInput((current) => ({ ...current, appIdea: analysis.question }));
      setToast("Demo analysis loaded as a new brief");
    }
    navigate("advisor");
  }

  return (
    <div className={`app-shell${collapsed ? " sidebar-collapsed" : ""}`}>
      <Sidebar page={page} collapsed={collapsed} mobileOpen={mobileNav} onNavigate={navigate} onCollapse={() => setCollapsed(!collapsed)} onClose={() => setMobileNav(false)} />
      <div className="app-frame">
        <Topbar page={page} onMenu={() => setMobileNav(true)} onStart={() => navigate("advisor")} />
        <main className="main-workspace">
          {page === "overview" && <Overview documents={documents} analyses={analyses} onNavigate={navigate} onOpenAnalysis={openAnalysis} />}
          {page === "advisor" && (
            <Advisor
              input={input}
              setInput={setInput}
              result={result}
              setResult={setResult}
              documents={documents}
              onSaved={(analysis) => setAnalyses((items) => [analysis, ...items])}
              selectedEvidence={selectedEvidence}
              setSelectedEvidence={setSelectedEvidence}
              onToast={setToast}
              onOpenLibrary={() => navigate("library")}
            />
          )}
          {page === "library" && <ResearchLibrary documents={documents} setDocuments={setDocuments} />}
          {page === "history" && <AnalysisHistory analyses={analyses} onOpen={openAnalysis} />}
          {page === "retrieval" && <RetrievalExplorer onUseEvidence={(evidence) => { setSelectedEvidence(evidence); navigate("advisor"); }} />}
          {page === "evaluation" && <Evaluation />}
        </main>
      </div>
      {toast && <div className="toast" role="status"><Check size={15} />{toast}</div>}
    </div>
  );
}

function Sidebar({ page, collapsed, mobileOpen, onNavigate, onCollapse, onClose }: { page: Page; collapsed: boolean; mobileOpen: boolean; onNavigate: (page: Page) => void; onCollapse: () => void; onClose: () => void }) {
  return (
    <>
      {mobileOpen && <button className="nav-backdrop" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`sidebar${mobileOpen ? " mobile-open" : ""}`}>
        <div className="brand-row">
          <div className="brand-mark">PS</div>
          {!collapsed && <div><strong>StrategyOS</strong><span>Research workspace</span></div>}
          <button className="icon-button collapse-button" onClick={onCollapse} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>{collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}</button>
          <button className="icon-button mobile-close" onClick={onClose} aria-label="Close navigation"><X size={18} /></button>
        </div>
        <nav className="side-nav" aria-label="Primary navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.label}>
              {!collapsed && <p>{group.label}</p>}
              {group.items.map((item) => {
                const Icon = item.icon;
                return <button key={item.id} className={page === item.id ? "active" : ""} onClick={() => onNavigate(item.id)} title={collapsed ? item.label : undefined}><Icon size={17} /><span>{item.label}</span></button>;
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="sidebar-setting"><Settings size={17} /><span>Settings</span></button>
          <div className="workspace-user"><span className="avatar">IP</span>{!collapsed && <div><strong>Ishika’s project</strong><span>College demo workspace</span></div>}</div>
        </div>
      </aside>
    </>
  );
}

function Topbar({ page, onMenu, onStart }: { page: Page; onMenu: () => void; onStart: () => void }) {
  const title = navigation.flatMap((group) => group.items).find((item) => item.id === page)?.label || "Workspace";
  return <header className="topbar"><button className="icon-button menu-button" onClick={onMenu} aria-label="Open navigation"><Menu size={19} /></button><div className="breadcrumb"><span>Product Strategy Workspace</span><ChevronRight size={14} /><strong>{title}</strong></div><div className="top-actions"><span className="environment"><span />Gemini connected</span><button className="button primary compact" onClick={onStart}><Plus size={16} />New analysis</button></div></header>;
}

function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description: string; actions?: React.ReactNode }) {
  return <div className="page-header"><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1><p>{description}</p></div>{actions && <div className="header-actions">{actions}</div>}</div>;
}

function Overview({ documents, analyses, onNavigate, onOpenAnalysis }: { documents: LibraryDocument[]; analyses: Analysis[]; onNavigate: (page: Page) => void; onOpenAnalysis: (analysis: Analysis) => void }) {
  const indexed = documents.filter((document) => document.status === "Indexed");
  const categories = useMemo(() => Object.entries(indexed.reduce<Record<string, number>>((counts, document) => ({ ...counts, [document.category]: (counts[document.category] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]), [indexed]);
  const citations = analyses.reduce((total, analysis) => total + analysis.citations, 0);
  return <div className="page-stack">
    <PageHeader title="Product Strategy Workspace" description="Monitor the research library, evidence-backed analyses, and retrieval coverage for this project." actions={<><button className="button secondary" onClick={() => onNavigate("library")}><Upload size={16} />Upload research</button><button className="button primary" onClick={() => onNavigate("advisor")}><Sparkles size={16} />Start new analysis</button></>} />
    <section className="metrics-strip" aria-label="Workspace metrics">
      <Metric label="Documents indexed" value={String(indexed.length)} note="Live knowledge base" />
      <Metric label="Research sources" value={String(new Set(indexed.map((doc) => doc.category)).size)} note="Source categories" />
      <Metric label="Analyses generated" value={String(analyses.filter((item) => !item.demo).length)} note="This browser session" />
      <Metric label="Citations used" value={String(analyses.filter((item) => !item.demo).reduce((sum, item) => sum + item.citations, 0))} note={citations ? "Demo rows excluded" : "No analyses yet"} />
    </section>
    <div className="overview-grid">
      <section className="surface recent-analysis"><SectionHeading title="Recent analyses" subtitle="Real analyses appear alongside clearly marked demonstration records." action={<button className="text-button" onClick={() => onNavigate("history")}>View all <ChevronRight size={15} /></button>} />
        <div className="analysis-list">{analyses.slice(0, 5).map((analysis) => <button className="analysis-row" key={analysis.id} onClick={() => onOpenAnalysis(analysis)}><div className="analysis-icon"><BarChart3 size={17} /></div><div><strong>{analysis.title}</strong><span>{analysis.question}</span></div><span className="type-badge">{analysis.type}</span><span className="row-number">{analysis.documents} docs</span><span className="row-number">{analysis.citations} cites</span><span className="row-date">{analysis.date}</span>{analysis.demo && <span className="demo-label">Demo</span>}<ChevronRight size={16} /></button>)}</div>
      </section>
      <section className="surface coverage-panel"><SectionHeading title="Research coverage" subtitle="Distribution of the indexed Markdown knowledge base." />
        <div className="coverage-bars">{categories.slice(0, 6).map(([category, count]) => <div className="coverage-row" key={category}><div><span>{prettyCategory(category)}</span><strong>{count}</strong></div><div className="bar-track"><span style={{ width: `${Math.max(10, count / Math.max(1, indexed.length) * 100)}%` }} /></div></div>)}</div>
      </section>
    </div>
    <section className="surface"><SectionHeading title="Recent research sources" subtitle="Files loaded from the deployed knowledge base." action={<button className="text-button" onClick={() => onNavigate("library")}>Open library <ChevronRight size={15} /></button>} /><DocumentTable documents={documents.slice(0, 6)} compact /></section>
  </div>;
}

function Metric({ label, value, note }: { label: string; value: string; note: string }) { return <div className="metric"><span>{label}</span><strong>{value}</strong><small>{note}</small></div>; }

function SectionHeading({ title, subtitle, action }: { title: string; subtitle: string; action?: React.ReactNode }) { return <div className="section-heading"><div><h2>{title}</h2><p>{subtitle}</p></div>{action}</div>; }

function Advisor({ input, setInput, result, setResult, documents, onSaved, selectedEvidence, setSelectedEvidence, onToast, onOpenLibrary }: { input: StrategyInput; setInput: React.Dispatch<React.SetStateAction<StrategyInput>>; result: StrategyResponse | null; setResult: (result: StrategyResponse | null) => void; documents: LibraryDocument[]; onSaved: (analysis: Analysis) => void; selectedEvidence: Evidence | null; setSelectedEvidence: (evidence: Evidence | null) => void; onToast: (message: string) => void; onOpenLibrary: () => void }) {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [evidenceOpen, setEvidenceOpen] = useState(true);
  const [evidenceTab, setEvidenceTab] = useState<EvidenceTab>("sources");
  const [saved, setSaved] = useState(false);
  const startedAt = useRef(0);

  async function generate(event?: React.FormEvent) {
    event?.preventDefault();
    setLoading(true); setProgress(0); setSaved(false); startedAt.current = performance.now();
    const timers = [window.setTimeout(() => setProgress(1), 650), window.setTimeout(() => setProgress(2), 1500)];
    try {
      const response = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Analysis could not be generated");
      setResult(data); setSelectedEvidence(data.selectedFiles?.[0] || null); setEvidenceOpen(true);
    } catch (error) {
      setResult({ inferredCategory: input.category, selectedFiles: [], report: `# Analysis unavailable\n\n${error instanceof Error ? error.message : "Unknown error"}`, aiUsed: false, aiModel: "", aiProvider: "Error", aiError: String(error) });
    } finally { timers.forEach(clearTimeout); setLoading(false); }
  }

  async function copy() { if (!result) return; await navigator.clipboard.writeText(result.report); onToast("Analysis copied"); }
  function download() { if (!result) return; const url = URL.createObjectURL(new Blob([result.report], { type: "text/markdown" })); const link = document.createElement("a"); link.href = url; link.download = "strategy-analysis.md"; link.click(); URL.revokeObjectURL(url); onToast("Export downloaded"); }
  function save() { if (!result || saved) return; onSaved({ id: crypto.randomUUID(), title: titleFromQuestion(input.appIdea), question: input.appIdea, type: input.primaryGoal.replace(" strategy", ""), documents: result.selectedFiles.length, citations: result.selectedFiles.length, date: new Date().toLocaleDateString(), status: "Complete", result }); setSaved(true); onToast("Analysis saved to history"); }

  const reportHtml = useMemo(() => result ? markdownToHtml(result.report, result.selectedFiles) : "", [result]);
  function reportClick(event: React.MouseEvent) { const target = (event.target as HTMLElement).closest<HTMLElement>("[data-citation]"); if (!target || !result) return; const evidence = result.selectedFiles.find((item) => item.file === target.dataset.file || item.citation === Number(target.dataset.citation)); if (evidence) { setSelectedEvidence(evidence); setEvidenceTab("passages"); setEvidenceOpen(true); } }

  return <div className="advisor-page">
    <PageHeader eyebrow="Evidence-backed workspace" title="Strategy Advisor" description="Ask a strategic question, inspect the retrieved research, and turn the answer into a decision brief." />
    <div className={`advisor-layout${evidenceOpen ? " evidence-visible" : ""}`}>
      <div className="analysis-workspace">
        <form className="query-composer" onSubmit={generate}>
          <div className="composer-label"><Sparkles size={16} /><span>Strategy question</span><small>Grounded in {documents.length || "the"} indexed documents</small></div>
          <textarea value={input.appIdea} onChange={(event) => setInput((current) => ({ ...current, appIdea: event.target.value }))} placeholder="Ask a question about your product research…" minLength={8} required />
          <div className="template-row">{templates.map(([label, query, goal]) => <button type="button" key={label} onClick={() => setInput((current) => ({ ...current, appIdea: query, primaryGoal: goal }))}>{label}</button>)}</div>
          <div className="composer-controls">
            <label><span>Research scope</span><select value={input.documentScope} onChange={(event) => setInput((current) => ({ ...current, documentScope: event.target.value }))}><option value="all">All indexed documents</option><option value="apps">App case studies</option><option value="features">Feature research</option><option value="playbooks">Category playbooks</option><option value="strategy">Strategy research</option><option value="summary">Research summaries</option></select></label>
            <label><span>Analysis type</span><select value={input.primaryGoal} onChange={(event) => setInput((current) => ({ ...current, primaryGoal: event.target.value }))}>{["Full strategy", "Acquisition strategy", "Retention strategy", "Monetization strategy", "Onboarding strategy", "Risk review"].map((goal) => <option key={goal}>{goal}</option>)}</select></label>
            <button className="button primary generate-button" disabled={loading}>{loading ? <Loader2 size={17} className="spin" /> : <Sparkles size={17} />}{loading ? "Generating" : "Generate analysis"}</button>
          </div>
          <details className="brief-details"><summary>Product context and constraints <ChevronDown size={15} /></summary><div className="brief-grid"><label><span>Target user</span><input value={input.targetUser} onChange={(event) => setInput((current) => ({ ...current, targetUser: event.target.value }))} /></label><label><span>Category</span><select value={input.category} onChange={(event) => setInput((current) => ({ ...current, category: event.target.value as Category }))}>{["Other / unsure", "AI companion", "Wellness app", "Journaling app", "Meditation app", "Habit tracker", "Consumer AI app"].map((category) => <option key={category}>{category}</option>)}</select></label><label className="wide"><span>Constraints</span><input value={input.constraints} onChange={(event) => setInput((current) => ({ ...current, constraints: event.target.value }))} /></label></div></details>
        </form>
        <section className="analysis-output" aria-live="polite" aria-busy={loading}>
          {loading ? <GenerationProgress active={progress} /> : result ? <><div className="output-toolbar"><div><span className="status-dot" />Analysis complete <small>{result.aiUsed ? result.aiModel : result.aiProvider}</small></div><div><button className="icon-text" onClick={copy}><Copy size={15} />Copy</button><button className="icon-text" onClick={download}><Download size={15} />Export</button><button className="icon-text" onClick={save} disabled={saved}><Archive size={15} />{saved ? "Saved" : "Save"}</button><button className="icon-text" onClick={() => generate()}><RefreshCw size={15} />Regenerate</button><button className="icon-button" onClick={() => setEvidenceOpen(!evidenceOpen)} aria-label="Toggle evidence panel">{evidenceOpen ? <PanelRightClose size={17} /> : <PanelRightOpen size={17} />}</button></div></div><div className="evidence-summary"><strong>{result.selectedFiles.length} sources retrieved</strong><span>{result.inferredCategory}</span>{result.truncated && <span className="warning"><CircleAlert size={14} />Response truncated</span>}</div><article className="strategy-report" onClick={reportClick} dangerouslySetInnerHTML={{ __html: reportHtml }} /></> : <AnalysisEmpty onTemplate={(query, goal) => setInput((current) => ({ ...current, appIdea: query, primaryGoal: goal }))} />}
        </section>
      </div>
      {evidenceOpen && <EvidencePanel result={result} selected={selectedEvidence} onSelect={setSelectedEvidence} tab={evidenceTab} onTab={setEvidenceTab} onClose={() => setEvidenceOpen(false)} onOpenLibrary={onOpenLibrary} responseTime={result ? Math.max(1, Math.round((performance.now() - startedAt.current) / 100) / 10) : 0} />}
    </div>
  </div>;
}

function GenerationProgress({ active }: { active: number }) { const steps = ["Searching research library", "Selecting relevant evidence", "Generating strategy analysis"]; return <div className="generation-state"><div className="generation-mark"><Loader2 className="spin" size={22} /></div><h2>Building an evidence-backed analysis</h2><p>The advisor is searching the indexed research before drafting recommendations.</p><ol>{steps.map((step, index) => <li className={index < active ? "done" : index === active ? "active" : ""} key={step}><span>{index < active ? <Check size={14} /> : index + 1}</span><div><strong>{step}</strong><small>{index < active ? "Complete" : index === active ? "In progress" : "Waiting"}</small></div></li>)}</ol></div>; }

function AnalysisEmpty({ onTemplate }: { onTemplate: (query: string, goal: string) => void }) { return <div className="analysis-empty"><div className="empty-document"><FileSearch size={28} /></div><h2>Start with a decision, not a prompt</h2><p>Ask a focused product question. The resulting brief will show the research files and passages used to support it.</p><div>{templates.slice(0, 3).map(([label, query, goal]) => <button key={label} onClick={() => onTemplate(query, goal)}>{label}<ChevronRight size={15} /></button>)}</div></div>; }

function EvidencePanel({ result, selected, onSelect, tab, onTab, onClose, onOpenLibrary, responseTime }: { result: StrategyResponse | null; selected: Evidence | null; onSelect: (item: Evidence) => void; tab: EvidenceTab; onTab: (tab: EvidenceTab) => void; onClose: () => void; onOpenLibrary: () => void; responseTime: number }) {
  return <aside className="evidence-panel"><div className="evidence-header"><div><p className="eyebrow">Analysis trace</p><h2>Sources & Evidence</h2></div><button className="icon-button" onClick={onClose} aria-label="Close evidence"><X size={17} /></button></div><div className="evidence-tabs" role="tablist">{(["sources", "passages", "details"] as EvidenceTab[]).map((item) => <button key={item} className={tab === item ? "active" : ""} onClick={() => onTab(item)}>{item === "passages" ? "Retrieved passages" : item === "details" ? "Analysis details" : "Sources"}</button>)}</div>
    {!result ? <div className="panel-empty"><BookOpen size={24} /><strong>No evidence selected</strong><p>Generate an analysis to inspect the sources used.</p></div> : tab === "sources" ? <div className="source-list">{result.selectedFiles.map((item) => <button className={selected?.file === item.file ? "selected" : ""} key={item.file} onClick={() => onSelect(item)}><span className="citation-number">{item.citation}</span><div><strong>{item.title}</strong><span>{item.file}</span><small>{item.reasons.join(" · ")}</small></div><Score value={item.score} /></button>)}</div> : tab === "passages" ? <div className="passage-view">{selected ? <><div className="passage-meta"><span className="citation-number">{selected.citation}</span><div><strong>{selected.title}</strong><span>{selected.section} · Chunk {selected.chunk}</span></div><Score value={selected.score} /></div><blockquote>{selected.passage}</blockquote><div className="retrieval-reason"><strong>Why it was retrieved</strong><p>{selected.reasons.join(", ")}.</p></div><button className="button secondary full" onClick={onOpenLibrary}><ExternalLink size={15} />Open in Research Library</button></> : <p>Select a source to inspect its passage.</p>}</div> : <div className="detail-list"><Detail label="Model used" value={result.aiUsed ? result.aiModel : result.aiProvider} /><Detail label="Documents searched" value="Indexed knowledge base" /><Detail label="Sources included" value={String(result.selectedFiles.length)} /><Detail label="Retrieval method" value="Weighted keyword + category" /><Detail label="Response time" value={responseTime ? `${responseTime}s` : "Not recorded"} /><Detail label="Generated" value={new Date().toLocaleString()} /><p className="honesty-note">Technical values shown here come from the current request. Similarity vectors are not exposed because this version uses deterministic weighted retrieval.</p></div>}
  </aside>;
}

function Score({ value }: { value: number }) { return <span className="score" title="Retrieval score">{value}</span>; }
function Detail({ label, value }: { label: string; value: string }) { return <div className="detail-row"><span>{label}</span><strong>{value}</strong></div>; }

function ResearchLibrary({ documents, setDocuments }: { documents: LibraryDocument[]; setDocuments: React.Dispatch<React.SetStateAction<LibraryDocument[]>> }) {
  const [search, setSearch] = useState(""); const [category, setCategory] = useState("all"); const [selected, setSelected] = useState<LibraryDocument | null>(null); const fileInput = useRef<HTMLInputElement>(null);
  const filtered = documents.filter((doc) => (category === "all" || doc.category === category) && `${doc.title} ${doc.file}`.toLowerCase().includes(search.toLowerCase()));
  function upload(files: FileList | null) { if (!files?.length) return; const additions: LibraryDocument[] = Array.from(files).map((file) => ({ file: `demo-uploads/${file.name}`, title: file.name.replace(/\.[^.]+$/, ""), category: "demo uploads", fileType: file.name.split(".").pop()?.toUpperCase() || "File", characters: file.size, chunks: 0, status: "Processing", source: "Browser demo upload", preview: "This file is represented in the interface only. Persistent ingestion is not connected in this deployment.", uploaded: "Just now", demo: true })); setDocuments((current) => [...additions, ...current]); window.setTimeout(() => setDocuments((current) => current.map((doc) => additions.some((item) => item.file === doc.file) ? { ...doc, status: "Indexed", chunks: Math.max(1, Math.ceil(doc.characters / 1800)) } : doc)), 1800); }
  return <div className="page-stack"><PageHeader title="Research Library" description="Browse the deployed knowledge base and inspect how each document is prepared for retrieval." actions={<><button className="button secondary"><FolderPlus size={16} />Create collection</button><button className="button primary" onClick={() => fileInput.current?.click()}><Upload size={16} />Upload documents</button><input ref={fileInput} hidden type="file" multiple accept=".md,.txt,.pdf,.doc,.docx" onChange={(event) => upload(event.target.files)} /></>} />
    <div className="demo-notice"><CircleAlert size={16} /><div><strong>Upload demonstration mode</strong><span>Uploaded files show processing states in this browser, but are not persisted or sent to the retrieval backend.</span></div></div>
    <section className="surface library-surface"><div className="table-toolbar"><label className="search-control"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search documents…" /></label><label className="select-control"><Filter size={15} /><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{Array.from(new Set(documents.map((doc) => doc.category))).map((value) => <option key={value}>{value}</option>)}</select></label><span className="result-count">{filtered.length} documents</span></div><DocumentTable documents={filtered} onSelect={setSelected} onDelete={(file) => setDocuments((current) => current.filter((doc) => doc.file !== file))} /></section>
    {selected && <DocumentDrawer document={selected} onClose={() => setSelected(null)} />}
  </div>;
}

function DocumentTable({ documents, compact = false, onSelect, onDelete }: { documents: LibraryDocument[]; compact?: boolean; onSelect?: (doc: LibraryDocument) => void; onDelete?: (file: string) => void }) {
  return <div className="table-scroll"><table className="data-table"><thead><tr><th>Document</th><th>Category</th><th>Type</th>{!compact && <th>Size</th>}<th>Chunks</th><th>Status</th><th>Uploaded</th>{!compact && <th aria-label="Actions" />}</tr></thead><tbody>{documents.map((doc) => <tr key={doc.file} onClick={() => onSelect?.(doc)} className={onSelect ? "clickable" : ""}><td><div className="document-cell"><span className="file-icon"><FileText size={16} /></span><div><strong>{doc.title}</strong><span>{doc.file}</span></div>{doc.demo && <span className="demo-label">Demo</span>}</div></td><td><span className="category-tag">{prettyCategory(doc.category)}</span></td><td>{doc.fileType}</td>{!compact && <td>{formatSize(doc.characters)}</td>}<td className="numeric">{doc.chunks}</td><td><Status status={doc.status} /></td><td>{doc.uploaded || "Bundled"}</td>{!compact && <td><div className="row-actions"><button className="icon-button" title="More actions"><MoreHorizontal size={16} /></button>{doc.demo && onDelete && <button className="icon-button danger" title="Delete demo upload" onClick={(event) => { event.stopPropagation(); onDelete(doc.file); }}><Trash2 size={15} /></button>}</div></td>}</tr>)}</tbody></table>{!documents.length && <div className="table-empty">No documents match these filters.</div>}</div>;
}

function Status({ status }: { status: LibraryDocument["status"] }) { return <span className={`status-badge ${status.toLowerCase().replace(/\s+/g, "-")}`}>{status === "Processing" && <Loader2 size={12} className="spin" />}<span />{status}</span>; }

function DocumentDrawer({ document, onClose }: { document: LibraryDocument; onClose: () => void }) { const [tab, setTab] = useState<"preview" | "passages">("preview"); return <div className="drawer-layer"><button className="drawer-backdrop" onClick={onClose} aria-label="Close document" /><aside className="document-drawer"><div className="drawer-header"><div className="file-icon large"><FileText size={20} /></div><div><p className="eyebrow">Document detail</p><h2>{document.title}</h2><span>{document.file}</span></div><button className="icon-button" onClick={onClose}><X size={18} /></button></div><div className="document-meta"><Detail label="Category" value={prettyCategory(document.category)} /><Detail label="Index status" value={document.status} /><Detail label="Searchable passages" value={String(document.chunks)} /><Detail label="Source" value={document.source} /></div><div className="drawer-tabs"><button className={tab === "preview" ? "active" : ""} onClick={() => setTab("preview")}>Document preview</button><button className={tab === "passages" ? "active" : ""} onClick={() => setTab("passages")}>Indexed passages</button></div>{tab === "preview" ? <div className="document-preview"><h3>Extracted text preview</h3><p>{document.preview}</p>{document.demo && <div className="demo-notice compact">Preview extraction is unavailable for browser-only demo uploads.</div>}</div> : <div className="indexed-passages">{Array.from({ length: Math.min(5, document.chunks) }).map((_, index) => <div key={index}><span>Chunk {index + 1}</span><p>{index === 0 ? document.preview : "Additional indexed content is stored in the deployed Markdown source and selected when its terms match a strategy query."}</p></div>)}</div>}</aside></div>; }

function RetrievalExplorer({ onUseEvidence }: { onUseEvidence: (evidence: Evidence) => void }) {
  const [query, setQuery] = useState("retention patterns for a student journaling app"); const [scope, setScope] = useState("all"); const [results, setResults] = useState<Evidence[]>([]); const [loading, setLoading] = useState(false); const [error, setError] = useState("");
  async function run(event?: React.FormEvent) { event?.preventDefault(); setLoading(true); setError(""); try { const response = await fetch("/api/retrieve", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query, documentScope: scope }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error); setResults(data.results || []); } catch (reason) { setError(reason instanceof Error ? reason.message : "Retrieval failed"); } finally { setLoading(false); } }
  return <div className="page-stack"><PageHeader eyebrow="Analyst tool" title="Retrieval Explorer" description="Test a query against the deployed knowledge base and inspect the ranked passages before answer generation." /><form className="retrieval-query surface" onSubmit={run}><label><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Enter a query to inspect retrieval results…" /></label><select value={scope} onChange={(event) => setScope(event.target.value)}><option value="all">All collections</option><option value="apps">App case studies</option><option value="features">Features</option><option value="playbooks">Playbooks</option><option value="strategy">Strategy</option></select><div className="method-chip">Weighted retrieval</div><button className="button primary" disabled={loading}>{loading ? <Loader2 className="spin" size={16} /> : <FileSearch size={16} />}Run search</button></form><div className="retrieval-note"><CircleAlert size={15} />This build uses deterministic keyword and category weighting. Semantic and hybrid modes are intentionally not shown because embeddings are not connected to this endpoint.</div>{error && <div className="error-state">{error}</div>}{results.length ? <section className="surface"><SectionHeading title="Ranked passages" subtitle={`${results.length} passages selected from the current research scope.`} /><div className="retrieval-results">{results.map((item, index) => <article key={item.file}><span className="rank">{index + 1}</span><div className="result-main"><div><strong>{item.title}</strong><span>{item.file} · {prettyCategory(item.category)}</span></div><p>{item.passage}</p><small>Matched by {item.reasons.join(", ")}</small></div><div className="result-side"><Score value={item.score} /><span>Selected</span><button className="text-button" onClick={() => onUseEvidence(item)}>Inspect <ChevronRight size={14} /></button></div></article>)}</div></section> : <div className="retrieval-empty"><FileSearch size={24} /><h2>Run a query to inspect retrieval</h2><p>Results will show the actual files, scores, reasons, and extracted passages selected by the backend.</p></div>}</div>;
}

function AnalysisHistory({ analyses, onOpen }: { analyses: Analysis[]; onOpen: (analysis: Analysis) => void }) { const [search, setSearch] = useState(""); const [type, setType] = useState("all"); const filtered = analyses.filter((item) => (type === "all" || item.type === type) && `${item.title} ${item.question}`.toLowerCase().includes(search.toLowerCase())); return <div className="page-stack"><PageHeader title="Analysis History" description="Reopen saved strategy briefs with their original questions, evidence, and generation details." /><section className="surface"><div className="table-toolbar"><label className="search-control"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search analyses…" /></label><label className="select-control"><Filter size={15} /><select value={type} onChange={(event) => setType(event.target.value)}><option value="all">All analysis types</option>{Array.from(new Set(analyses.map((item) => item.type))).map((value) => <option key={value}>{value}</option>)}</select></label><span className="result-count">{filtered.length} analyses</span></div><div className="table-scroll"><table className="data-table history-table"><thead><tr><th>Analysis</th><th>Type</th><th>Documents</th><th>Citations</th><th>Generated</th><th>Status</th><th /></tr></thead><tbody>{filtered.map((item) => <tr key={item.id} className="clickable" onClick={() => onOpen(item)}><td><div className="history-title"><strong>{item.title}</strong><span>{item.question}</span>{item.demo && <span className="demo-label">Demo record</span>}</div></td><td><span className="type-badge">{item.type}</span></td><td>{item.documents}</td><td>{item.citations}</td><td>{item.date}</td><td><Status status={item.status === "Complete" ? "Indexed" : "Needs re-indexing"} /></td><td><ChevronRight size={16} /></td></tr>)}</tbody></table></div></section></div>; }

function Evaluation() { const [ratings, setRatings] = useState<Record<string, string>>({}); const rows = [{ id: "e1", question: "What drives retention in journaling apps?", expected: "Daylio / Finch", retrieved: "Daylio, Finch", retrieval: "Relevant", support: "Supported" }, { id: "e2", question: "What ethical risks apply to AI companions?", expected: "Ethical risks", retrieved: "Ethical Risks, Replika", retrieval: "Relevant", support: "Supported" }, { id: "e3", question: "Which monetization model fits meditation?", expected: "Monetization models", retrieved: "Calm, Monetization", retrieval: "Partially relevant", support: "Partially supported" }]; return <div className="page-stack"><PageHeader eyebrow="Demo evaluation set" title="Evaluation" description="Review a small labelled test set for retrieval relevance and answer grounding. These values are demonstration data, not live production telemetry." /><div className="demo-notice"><CircleAlert size={16} /><div><strong>Manually curated demo metrics</strong><span>Ratings below illustrate the evaluation workflow and should not be presented as automatically measured system performance.</span></div></div><section className="metrics-strip evaluation-metrics"><Metric label="Citation coverage" value="83%" note="Demo test set" /><Metric label="Retrieval relevance" value="2.7/3" note="Manual reviewer rating" /><Metric label="Grounded-answer rate" value="67%" note="Demo test set" /><Metric label="Total test queries" value="3" note="Curated examples" /></section><section className="surface"><SectionHeading title="Evaluation questions" subtitle="Compare expected evidence with retrieved sources, then record a reviewer judgement." /><div className="table-scroll"><table className="data-table evaluation-table"><thead><tr><th>Test question</th><th>Expected source</th><th>Retrieved source</th><th>Retrieval result</th><th>Grounding</th><th>Reviewer rating</th></tr></thead><tbody>{rows.map((row) => <tr key={row.id}><td><strong>{row.question}</strong></td><td>{row.expected}</td><td>{row.retrieved}</td><td><span className="review-status">{row.retrieval}</span></td><td><span className="review-status">{row.support}</span></td><td><select value={ratings[row.id] || ""} onChange={(event) => setRatings((current) => ({ ...current, [row.id]: event.target.value }))}><option value="">Not reviewed</option><option>Relevant</option><option>Partially relevant</option><option>Irrelevant</option></select></td></tr>)}</tbody></table></div></section></div>; }

function markdownToHtml(markdown: string, evidence: Evidence[]) {
  const citationMap = new Map(evidence.map((item) => [item.file.toLowerCase(), item.citation]));
  const lines = markdown.split(/\r?\n/); const html: string[] = []; let list: "ul" | "ol" | null = null;
  const close = () => { if (list) { html.push(`</${list}>`); list = null; } };
  const inline = (value: string) => {
    let output = escapeHtml(value).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    output = output.replace(/\[?(?:(?:Source|Sources):\s*)?((?:apps|features|playbooks|strategy|summary)\/[\w./-]+\.md)\]?/gi, (_match, file) => { const citation = citationMap.get(String(file).toLowerCase()); return citation ? `<button class="inline-citation" data-citation="${citation}" data-file="${file}" title="Open ${file}">[${citation}]</button>` : `<code>${file}</code>`; });
    return output;
  };
  for (const raw of lines) { const line = raw.trim(); if (!line) { close(); continue; } if (line.startsWith("#### ")) { close(); html.push(`<h4>${inline(line.slice(5))}</h4>`); } else if (line.startsWith("### ")) { close(); html.push(`<h3>${inline(line.slice(4))}</h3>`); } else if (line.startsWith("## ")) { close(); html.push(`<h2>${inline(line.slice(3))}</h2>`); } else if (line.startsWith("# ")) { close(); html.push(`<h1>${inline(line.slice(2))}</h1>`); } else if (line.startsWith("- ")) { if (list !== "ul") { close(); list = "ul"; html.push("<ul>"); } html.push(`<li>${inline(line.slice(2))}</li>`); } else if (/^\d+\.\s/.test(line)) { if (list !== "ol") { close(); list = "ol"; html.push("<ol>"); } html.push(`<li>${inline(line.replace(/^\d+\.\s/, ""))}</li>`); } else if (line.startsWith("> ")) { close(); html.push(`<blockquote>${inline(line.slice(2))}</blockquote>`); } else { close(); html.push(`<p>${inline(line)}</p>`); } }
  close();
  if (evidence.length) html.unshift(`<div class="citation-key"><span>Evidence used</span>${evidence.slice(0, 8).map((item) => `<button data-citation="${item.citation}" data-file="${item.file}">[${item.citation}] ${escapeHtml(item.title)}</button>`).join("")}</div>`);
  return html.join("");
}

function escapeHtml(value: string) { return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;"); }
function prettyCategory(value: string) { return value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()); }
function formatSize(characters: number) { return characters > 1000 ? `${Math.round(characters / 100) / 10}k chars` : `${characters} chars`; }
function titleFromQuestion(question: string) { const words = question.replace(/[?!.]/g, "").split(/\s+/).slice(0, 6).join(" "); return words.charAt(0).toUpperCase() + words.slice(1); }

createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);
