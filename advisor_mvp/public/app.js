const form = document.querySelector("#strategyForm");
const reportEl = document.querySelector("#report");
const metaStrip = document.querySelector("#metaStrip");
const categoryStatus = document.querySelector("#categoryStatus");
const copyButton = document.querySelector("#copyButton");
const downloadButton = document.querySelector("#downloadButton");
const sampleButton = document.querySelector("#sampleButton");
const generateButton = document.querySelector("#generateButton");

let currentReport = "";

const samples = [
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
  {
    appIdea: "Habit tracker for fitness beginners who quit after one week",
    targetUser: "new gym users and home workout beginners",
    category: "Habit tracker",
    platform: "Mobile app",
    primaryGoal: "Full strategy",
    constraints: "must feel encouraging, not intense",
  },
];

function value(id) {
  return document.querySelector(`#${id}`).value;
}

function setValue(id, nextValue) {
  document.querySelector(`#${id}`).value = nextValue;
}

function markdownToHtml(markdown) {
  const lines = markdown.split(/\r?\n/);
  const html = [];
  let inList = false;

  function closeList() {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  }

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      continue;
    }
    if (trimmed.startsWith("# ")) {
      closeList();
      html.push(`<h1>${inline(trimmed.slice(2))}</h1>`);
    } else if (trimmed.startsWith("## ")) {
      closeList();
      html.push(`<h2>${inline(trimmed.slice(3))}</h2>`);
    } else if (trimmed.startsWith("- ")) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${inline(trimmed.slice(2))}</li>`);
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

function inline(text) {
  return escapeHtml(text).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function setLoading(isLoading) {
  generateButton.disabled = isLoading;
  generateButton.textContent = isLoading ? "Generating..." : "Generate Strategy";
}

function renderMeta(data) {
  const fileTags = data.selectedFiles.slice(0, 12).map((item) => `<span>${escapeHtml(item.file)}</span>`);
  const aiTag = data.needsClarification
    ? `<span>Mode: Needs clarification</span>`
    : data.aiUsed
    ? `<span>AI: Gemini (${escapeHtml(data.aiModel)})</span>`
    : `<span>AI: Local fallback${data.aiError ? ` - ${escapeHtml(data.aiError)}` : ""}</span>`;
  metaStrip.innerHTML = [`<span>Category: ${escapeHtml(data.inferredCategory)}</span>`, aiTag, ...fileTags].join("");
  categoryStatus.textContent = data.inferredCategory;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  setLoading(true);
  reportEl.classList.remove("empty");
  reportEl.innerHTML = "<p>Generating strategy...</p>";

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        appIdea: value("appIdea"),
        targetUser: value("targetUser"),
        category: value("category"),
        platform: value("platform"),
        primaryGoal: value("primaryGoal"),
        constraints: value("constraints"),
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Failed to generate strategy");
    currentReport = data.report;
    reportEl.innerHTML = markdownToHtml(currentReport);
    renderMeta(data);
    copyButton.disabled = false;
    downloadButton.disabled = false;
  } catch (error) {
    reportEl.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
    reportEl.classList.add("empty");
  } finally {
    setLoading(false);
  }
});

copyButton.addEventListener("click", async () => {
  if (!currentReport) return;
  await navigator.clipboard.writeText(currentReport);
  copyButton.textContent = "Copied";
  setTimeout(() => {
    copyButton.textContent = "Copy";
  }, 1200);
});

downloadButton.addEventListener("click", () => {
  if (!currentReport) return;
  const blob = new Blob([currentReport], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "product_strategy_report.md";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

sampleButton.addEventListener("click", () => {
  const sample = samples[Math.floor(Math.random() * samples.length)];
  setValue("appIdea", sample.appIdea);
  setValue("targetUser", sample.targetUser);
  setValue("category", sample.category);
  setValue("platform", sample.platform);
  setValue("primaryGoal", sample.primaryGoal);
  setValue("constraints", sample.constraints);
});
