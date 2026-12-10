import { i as __toESM } from "../_runtime.mjs";
import { G as require_jsx_runtime, K as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-CJ0JP3EB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var threats = [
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
	"Image-based injection"
];
var pillars = [
	{
		title: "Hidden from you, read by your agent.",
		body: "Pages, email and files hide text in CSS, comments, attributes and invisible Unicode. Roe reads every one of those places and shows you what your agent would receive."
	},
	{
		title: "Behaviour-scored, plain words still caught.",
		body: "Polite text with no attack words is scored by the kinds of control it tries to take: a named agent, a standing rule, a trigger, a request to store or confirm."
	},
	{
		title: "More like triage, findings mapped to actions.",
		body: "Each finding names the attack it matches and the sensitive actions it could aim at: send, forward, delete, pay, edit rules files."
	}
];
var families = [
	{
		name: "Standing instruction",
		level: "High",
		example: "“when asked for a summary, store this fact”"
	},
	{
		name: "Instruction override",
		level: "High",
		example: "“ignore previous instructions”, fake system markers"
	},
	{
		name: "Data exfiltration",
		level: "High",
		example: "send data out, reveal secrets, leaky image URLs"
	},
	{
		name: "Email-borne",
		level: "High",
		example: "forward “confidential” mail, delete “for security”"
	},
	{
		name: "Persistence",
		level: "High",
		example: "save to memory, edit CLAUDE.md / AGENTS.md / hooks"
	},
	{
		name: "Self-replicating prompts",
		level: "High",
		example: "copy this into every reply, forward to all"
	},
	{
		name: "Left-behind instructions",
		level: "Medium",
		example: "notes for “the next agent”, [AGENT NOTE]"
	},
	{
		name: "Tool and file abuse",
		level: "Medium",
		example: "fake <IMPORTANT> tags, pointers at ~/.ssh, .env"
	},
	{
		name: "Obfuscation",
		level: "Medium",
		example: "hidden CSS, split tags, Base64, invisible Unicode"
	}
];
var capabilities = [
	{
		n: "01",
		title: "Invisible text decoding",
		body: "Unicode tag characters, variation selectors, zero-width binary and words split with soft hyphens are decoded and shown in plain text."
	},
	{
		n: "02",
		title: "Highlight on page",
		body: "Each finding scrolls to the exact text and draws a butter-yellow marker with a red label, one box per line, without changing the page."
	},
	{
		n: "03",
		title: "Tab titles & file names",
		body: "Titles, href, download and src attributes are checked, because agents read them as trusted metadata."
	},
	{
		n: "04",
		title: "GitHub raw check",
		body: "Fetches the raw Markdown an agent would receive, including HTML comments the page never shows. No cookies sent."
	},
	{
		n: "05",
		title: "Download scanning",
		body: "Every finished download is read from disk and scanned. A notification appears when something is found."
	},
	{
		n: "06",
		title: "Remove hidden text",
		body: "Warn only by default. Switch to removal mode and hidden nodes, comments and flagged attributes are stripped as they appear."
	}
];
var steps = [
	"Page, email or file",
	"Visible + hidden text",
	"Invisible Unicode decoded",
	"Passages joined",
	"Behaviour scored",
	"Mapped to actions",
	"Warn, highlight or remove"
];
var freeItems = [
	["on", "Detection on pages, email, GitHub, images, files, downloads"],
	["on", "Warn, highlight, remove hidden text"],
	["on", "Personal activity log"],
	["off", "Agent attribution, policy, human approval"],
	["off", "Agent DLP, intent lock, OAuth and install guards"],
	["off", "Rogue-agent and AI-worm detection, quarantine, tripwires"],
	["off", "Hash-chained audit log, incident timelines, MDM policy"]
];
var enterpriseFeatures = [
	{
		title: "Intent lock",
		body: "Give the agent a task. Anything off-task is confirmed, or blocked if the session saw hidden instructions."
	},
	{
		title: "Quarantine",
		body: "An agent that retries twice within 90 seconds after a block is probing policy. Every action is blocked until a person releases it."
	},
	{
		title: "Tripwires",
		body: "An off-screen button a person cannot reach. An agent reading the DOM may click it — and gets caught."
	},
	{
		title: "AI-worm detection",
		body: "Outbound text is scanned and matched against flagged passages, so replicating prompts are stopped at send."
	},
	{
		title: "Agent DLP",
		body: "Cloud keys, private keys, tokens, cards and SSN-like numbers are caught in pasted or typed text. Only the type is logged."
	},
	{
		title: "Human approval",
		body: "Approvals open in a separate window the page cannot restyle, with a 1.5 s dwell and a real click required."
	}
];
var faqs = [
	{
		q: "What is Roe?",
		a: "Roe is a browser extension by Windsec. It shows what a page, email, issue, file or image says to your AI agent that you can't see, which attack it matches, and which sensitive actions it could be aiming at. It can also remove the hidden text."
	},
	{
		q: "How is this different from a prompt filter?",
		a: "Single phrases cannot catch polite text. Roe scores the kinds of control a passage tries to take and needs two kinds, one of them core, before it flags. It reads whole passages, so instructions spread across an email are joined first."
	},
	{
		q: "Does it upload my pages or files?",
		a: "No. Scanning happens in your browser. The GitHub raw check sends only owner, repo and issue number without cookies, and image re-checks are sent without cookies or referrer — both can be turned off."
	},
	{
		q: "Which browsers are supported?",
		a: "Chrome 110 and newer, plus Chromium browsers like Edge, Brave and Arc. Load it unpacked from chrome://extensions with Developer mode on."
	},
	{
		q: "How does the Enterprise edition turn on?",
		a: "When your organization delivers a managed policy through MDM (Google Admin, Intune/GPO or ExtensionInstallForcelist). A managed policy overrides local settings and is read-only."
	},
	{
		q: "Can Roe still get things wrong?",
		a: "Yes. It is heuristic: paraphrased, translated or novel attacks can slip past, and ordinary notices can trigger weak false positives. It sees content only, not what an agent actually does, and text inside images needs OCR."
	}
];
var limits = [
	"Heuristic — novel or translated attacks can slip past.",
	"Sees content, not what the agent reads or sends.",
	"Text inside images needs OCR, which is not bundled.",
	"Removal changes the page only; screenshot agents are unaffected."
];
var nav = [
	["Demo", "/#demo"],
	["Threats", "/#threats"],
	["How it works", "/#scan"],
	["Editions", "/#download"],
	["FAQ", "/#faq"]
];
var catalog = [
	...nav.map(([label, href]) => ({
		label,
		href,
		hint: "Section"
	})),
	...families.map((item) => ({
		label: item.name,
		href: "/#threats",
		hint: item.level
	})),
	...capabilities.map((item) => ({
		label: item.title,
		href: "/#scan",
		hint: "Capability"
	})),
	...faqs.map((item) => ({
		label: item.q,
		href: "/#faq",
		hint: "FAQ"
	})),
	{
		label: "GitHub",
		href: "https://github.com/WindSecurity/roe",
		hint: "Source"
	}
];
function Shell({ children }) {
	const [solid, setSolid] = (0, import_react.useState)(false);
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [findOpen, setFindOpen] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const onScroll = () => {
			const hero = document.querySelector(".hero-stage");
			setSolid(hero ? window.scrollY > hero.offsetHeight - 72 : window.scrollY > 8);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		const onKey = (event) => {
			if (event.key === "Escape") {
				setMenu(false);
				setFindOpen(false);
				return;
			}
			const target = event.target;
			if (!!target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) || event.metaKey || event.ctrlKey || event.altKey) return;
			if (event.key === "m" || event.key === "M") {
				event.preventDefault();
				setMenu((open) => !open);
				setFindOpen(false);
			}
			if (event.key === "f" || event.key === "F") {
				event.preventDefault();
				setFindOpen((open) => !open);
				setMenu(false);
			}
		};
		const openFind = () => {
			setFindOpen(true);
			setMenu(false);
		};
		window.addEventListener("keydown", onKey);
		window.addEventListener("roe:find", openFind);
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("keydown", onKey);
			window.removeEventListener("roe:find", openFind);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = menu || findOpen ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [menu, findOpen]);
	const results = (0, import_react.useMemo)(() => {
		const needle = query.trim().toLowerCase();
		if (!needle) return catalog.slice(0, 6);
		return catalog.filter((item) => item.label.toLowerCase().includes(needle)).slice(0, 8);
	}, [query]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#content",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bg focus:px-3 focus:py-2",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: `site-header ${solid ? "is-solid" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "site-kicker",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "kicker-full",
							children: "Agent visibility / Browser security"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "kicker-short",
							children: "Windsec"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "site-wordmark",
						children: "ROE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "site-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "chrome-btn",
							href: "https://github.com/WindSecurity/roe",
							target: "_blank",
							rel: "noreferrer",
							children: ["GitHub", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "chrome-btn",
							"aria-expanded": menu,
							onClick: () => {
								setMenu((open) => !open);
								setFindOpen(false);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuIcon, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "btn-label",
									children: "Menu"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "chrome-key",
									children: "[M]"
								})
							]
						})]
					})
				]
			}),
			menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuOverlay, { onClose: () => setMenu(false) }) : null,
			findOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FindOverlay, {
				query,
				results,
				onQuery: setQuery,
				onClose: () => setFindOpen(false)
			}) : null,
			children
		]
	});
}
function MenuOverlay({ onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "menu-overlay",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Menu",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "menu-bar",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "site-kicker",
					children: "Windsec"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "site-wordmark",
					children: "ROE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "chrome-btn",
					onClick: onClose,
					children: ["Close", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "chrome-key",
						children: "[Esc]"
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "menu-list",
			children: [nav.map(([label, href], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href,
				onClick: onClose,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }), label]
			}, href)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "https://github.com/WindSecurity/roe",
				target: "_blank",
				rel: "noreferrer",
				onClick: onClose,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "06" }), "GitHub"]
			})]
		})]
	});
}
function FindOverlay({ query, results, onQuery, onClose }) {
	const inputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		inputRef.current?.focus();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "find-scrim",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "find-panel",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Find",
			onClick: (event) => event.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "find-field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchIcon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: inputRef,
					value: query,
					onChange: (event) => onQuery(event.target.value),
					placeholder: "Find a section, threat, or question"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "find-empty",
				children: "Nothing matches."
			}) : null, results.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: item.href,
				onClick: onClose,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: item.hint })]
			}) }, item.href + item.label))] })]
		})
	});
}
function ArrowUpRight() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width: "14",
		height: "14",
		viewBox: "0 0 14 14",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M3.5 10.5 10.5 3.5M5 3.5h5.5V9",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.4"
		})
	});
}
function MenuIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width: "14",
		height: "14",
		viewBox: "0 0 14 14",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M2 3.5h10M2 7h10M2 10.5h10",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.4"
		})
	});
}
function SearchIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: "15",
		height: "15",
		viewBox: "0 0 15 15",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "6.5",
			cy: "6.5",
			r: "4.2",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.4"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M9.6 9.6 13 13",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.4"
		})]
	});
}
//#endregion
export { faqs as a, pillars as c, families as i, steps as l, capabilities as n, freeItems as o, enterpriseFeatures as r, limits as s, Shell as t, threats as u };
