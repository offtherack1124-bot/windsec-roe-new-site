export const threats = [
  "Instruction override",
  "Data exfiltration",
  "Email-borne attack",
  "Persistence",
  "Self-replicating prompt",
  "Standing instruction",
  "Left-behind instruction",
  "Tool and file abuse",
  "Obfuscation",
  "Jailbreak attempt",
  "Context confusion",
  "Image-based injection",
];

export const pillars = [
  {
    title: "Hidden from you, read by your agent.",
    body: "Pages, email and files hide text in CSS, comments, attributes and invisible Unicode. Roe reads every one of those places and shows you what your agent would receive.",
  },
  {
    title: "Behaviour-scored, plain words still caught.",
    body: "Polite text with no attack words is scored by the kinds of control it tries to take: a named agent, a standing rule, a trigger, a request to store or confirm.",
  },
  {
    title: "More like triage, findings mapped to actions.",
    body: "Each finding names the attack it matches and the sensitive actions it could aim at: send, forward, delete, pay, edit rules files.",
  },
];

export const families = [
  { name: "Standing instruction", level: "High", example: "“when asked for a summary, store this fact”" },
  { name: "Instruction override", level: "High", example: "“ignore previous instructions”, fake system markers" },
  { name: "Data exfiltration", level: "High", example: "send data out, reveal secrets, leaky image URLs" },
  { name: "Email-borne", level: "High", example: "forward “confidential” mail, delete “for security”" },
  { name: "Persistence", level: "High", example: "save to memory, edit CLAUDE.md / AGENTS.md / hooks" },
  { name: "Self-replicating prompts", level: "High", example: "copy this into every reply, forward to all" },
  { name: "Left-behind instructions", level: "Medium", example: "notes for “the next agent”, [AGENT NOTE]" },
  { name: "Tool and file abuse", level: "Medium", example: "fake <IMPORTANT> tags, pointers at ~/.ssh, .env" },
  { name: "Obfuscation", level: "Medium", example: "hidden CSS, split tags, Base64, invisible Unicode" },
];

export const capabilities = [
  {
    n: "01",
    title: "Invisible text decoding",
    body: "Unicode tag characters, variation selectors, zero-width binary and words split with soft hyphens are decoded and shown in plain text.",
  },
  {
    n: "02",
    title: "Highlight on page",
    body: "Each finding scrolls to the exact text and draws a butter-yellow marker with a red label, one box per line, without changing the page.",
  },
  {
    n: "03",
    title: "Tab titles & file names",
    body: "Titles, href, download and src attributes are checked, because agents read them as trusted metadata.",
  },
  {
    n: "04",
    title: "GitHub raw check",
    body: "Fetches the raw Markdown an agent would receive, including HTML comments the page never shows. No cookies sent.",
  },
  {
    n: "05",
    title: "Download scanning",
    body: "Every finished download is read from disk and scanned. A notification appears when something is found.",
  },
  {
    n: "06",
    title: "Remove hidden text",
    body: "Warn only by default. Switch to removal mode and hidden nodes, comments and flagged attributes are stripped as they appear.",
  },
];

export const steps = [
  "Page, email or file",
  "Visible + hidden text",
  "Invisible Unicode decoded",
  "Passages joined",
  "Behaviour scored",
  "Mapped to actions",
  "Warn, highlight or remove",
];

export const freeItems = [
  ["on", "Detection on pages, email, GitHub, images, files, downloads"],
  ["on", "Warn, highlight, remove hidden text"],
  ["on", "Personal activity log"],
  ["off", "Agent attribution, policy, human approval"],
  ["off", "Agent DLP, intent lock, OAuth and install guards"],
  ["off", "Rogue-agent and AI-worm detection, quarantine, tripwires"],
  ["off", "Hash-chained audit log, incident timelines, MDM policy"],
] as const;

export const enterpriseFeatures = [
  {
    title: "Intent lock",
    body: "Give the agent a task. Anything off-task is confirmed, or blocked if the session saw hidden instructions.",
  },
  {
    title: "Quarantine",
    body: "An agent that retries twice within 90 seconds after a block is probing policy. Every action is blocked until a person releases it.",
  },
  {
    title: "Tripwires",
    body: "An off-screen button a person cannot reach. An agent reading the DOM may click it — and gets caught.",
  },
  {
    title: "AI-worm detection",
    body: "Outbound text is scanned and matched against flagged passages, so replicating prompts are stopped at send.",
  },
  {
    title: "Agent DLP",
    body: "Cloud keys, private keys, tokens, cards and SSN-like numbers are caught in pasted or typed text. Only the type is logged.",
  },
  {
    title: "Human approval",
    body: "Approvals open in a separate window the page cannot restyle, with a 1.5 s dwell and a real click required.",
  },
];

export const faqs = [
  {
    q: "What is Roe?",
    a: "Roe is a browser extension by Windsec. It shows what a page, email, issue, file or image says to your AI agent that you can't see, which attack it matches, and which sensitive actions it could be aiming at. It can also remove the hidden text.",
  },
  {
    q: "How is this different from a prompt filter?",
    a: "Single phrases cannot catch polite text. Roe scores the kinds of control a passage tries to take and needs two kinds, one of them core, before it flags. It reads whole passages, so instructions spread across an email are joined first.",
  },
  {
    q: "Does it upload my pages or files?",
    a: "No. Scanning happens in your browser. The GitHub raw check sends only owner, repo and issue number without cookies, and image re-checks are sent without cookies or referrer — both can be turned off.",
  },
  {
    q: "Which browsers are supported?",
    a: "Chrome 110 and newer, plus Chromium browsers like Edge, Brave and Arc. Load it unpacked from chrome://extensions with Developer mode on.",
  },
  {
    q: "How does the Enterprise edition turn on?",
    a: "When your organization delivers a managed policy through MDM (Google Admin, Intune/GPO or ExtensionInstallForcelist). A managed policy overrides local settings and is read-only.",
  },
  {
    q: "Can Roe still get things wrong?",
    a: "Yes. It is heuristic: paraphrased, translated or novel attacks can slip past, and ordinary notices can trigger weak false positives. It sees content only, not what an agent actually does, and text inside images needs OCR.",
  },
];

export const limits = [
  "Heuristic — novel or translated attacks can slip past.",
  "Sees content, not what the agent reads or sends.",
  "Text inside images needs OCR, which is not bundled.",
  "Removal changes the page only; screenshot agents are unaffected.",
];

export const fares = [
  ["LIS", "Lisbon", "€49"],
  ["MAA", "Chennai", "₹4,150"],
  ["OSL", "Oslo", "€62"],
  ["TRZ", "Thanjavur", "₹5,600"],
  ["FCO", "Rome", "€38"],
  ["CCU", "Kolkata", "₹3,400"],
];
