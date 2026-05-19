Design a professional dark-theme developer tool web application called "DevPulse — AI Codebase Intelligence". This is a SaaS tool for developers, similar to Datadog or Linear.

=== DESIGN SYSTEM ===
Background: #080C10 (darkest), #0D1117 (sidebar/cards), #161B22 (elevated surfaces)
Accent Green: #00FF88 (primary action, highlights, live indicators)
Blue: #4DABF7 (info, secondary)
Amber: #FFB347 (warnings)
Red: #FF6B6B (critical alerts)
Text Primary: #E6EDF3
Text Secondary: #8B949E
Text Muted: #6E7681
Border: #30363D
Font Display: "Syne" (headings, nav, numbers) — bold, modern
Font Code: "JetBrains Mono" (file paths, scores, code snippets)
Border Radius: 12px for cards, 8px for badges, 99px for pills
Spacing: 24px page padding, 16px between cards, 18px card padding

=== LAYOUT ===
Fixed left sidebar (220px wide) + main content area (remaining width)
Top header bar with repo selector, live indicator, avatar

=== SCREEN 1: DASHBOARD ===
LEFT SIDEBAR:
- Logo: "DevPulse" in green (#00FF88), bold, 18px. Below it: "AI CODEBASE INTELLIGENCE" in monospace, muted, 10px
- Navigation items with icons: Dashboard (active), Code Search, Alerts (badge showing "3"), Pulse Reports
- Bottom: green pulsing dot + "MongoDB connected" text in monospace

TOP HEADER:
- Page title "Dashboard" + subtitle "// real-time overview" in muted monospace
- Right side: "LIVE" pill badge with green dot, repo dropdown selector, user avatar circle

MAIN CONTENT — 4 METRIC CARDS (grid of 4):
Each card has colored top border (2px), label in monospace uppercase, large bold number, subtitle
Card 1: green top border, label "HEALTH SCORE", value "74", sub "out of 100"
Card 2: blue top border, label "FILES ANALYZED", value "127", sub "total chunks"
Card 3: amber top border, label "ACTIVE ALERTS", value "3", sub "drift events"
Card 4: red top border, label "RISK LEVEL", value "MED", sub "moderate risk"

BELOW CARDS — 2 column grid (2:1 ratio):
Left: "Code Health Timeline" card with line chart showing upward trend in green, last 7 days (Mon-Sun), area fill below line with green gradient
Right: "Recent Drifts" card with 3 rows — each row has severity badge (CRIT in red, HIGH in amber, MED in blue), file path in monospace, anomaly score number

BOTTOM — "Today's AI Pulse Report" full-width card:
Subtle green gradient border, "◈" icon + "Today's AI Pulse Report" title in green, date on right
Paragraph text describing 2 high-risk changes found
3 numbered action items in a list (each with green numbered badge)

=== SCREEN 2: CODE SEARCH ===
Large search bar at top with search icon, placeholder "Ask anything about your codebase...", green "Ask AI →" button on right, green border glow on focus
Below search: horizontal scrollable chips/pills with example questions in monospace
Chat-style interface below:
- AI bubble (left-aligned): dark card with "◈ DEVPULSE AI" label in green, response text, code snippet block in dark background with green monospace text, source file tags in blue pills
- User bubble (right-aligned): green-tinted dark card

=== SCREEN 3: ALERTS ===
Filter buttons row: All(5), Critical(1) in red, High(2) in amber, Medium(2)
Full-width card with table:
Columns: Severity | File Path | Type | Anomaly Score | Detected
5 rows of data with colored severity badges, monospace file paths, horizontal score progress bars with colored fills, relative time stamps
Severity colors: CRITICAL=red badge, HIGH=amber badge, MEDIUM=blue badge, LOW=green badge

=== SCREEN 4: PULSE REPORTS ===
2 column grid:
Left card: "Health Score" with large donut/gauge chart — 74% filled in green, center shows "74" large bold in green + "/100" below, "Good — Above average" caption
Right card: "Top Risks Today" with 3 risk cards stacked — each has colored circle emoji (🔴🟡🔵), bold title, description text

Full-width AI Morning Briefing card (same style as dashboard pulse card):
Title, date, paragraph, 3 numbered action items

=== COMPONENTS TO DESIGN ===
1. Severity badge — 4 variants (CRITICAL/red, HIGH/amber, MEDIUM/blue, LOW/green) — small, uppercase, monospace, colored background with matching border
2. Metric card — colored top border, label, large number, subtitle
3. Nav item — icon + label, active state with green tint, hover state
4. Code snippet block — dark background, green monospace text, subtle border
5. Chat bubble — user (right, green tint) and AI (left, dark with green label)
6. Score progress bar — thin bar with colored fill percentage
7. Action item — numbered green badge + text
8. Live indicator — green pulsing dot + "LIVE" text pill

=== STYLE NOTES ===
- Dark theme only, no light mode
- Glassmorphism subtle effects on cards (very slight transparency)
- Green (#00FF88) is the hero color — use for active states, live indicators, primary actions, health scores
- All code/file paths use JetBrains Mono font
- Pulsing animation on live status indicators
- Hover states: slightly lighter background on nav items and cards
- Professional, minimal, data-dense but readable
- Similar feel to: Linear, Vercel Dashboard, Datadog, GitHub dark theme