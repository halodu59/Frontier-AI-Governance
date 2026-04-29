# Frontier AI Risk Dashboard
### A real-world tool for managing AI risk in high-stakes industrial environments

---

## Table of Contents

1. [Overview](#overview)
2. [Getting Started](#getting-started)
3. [File Structure](#file-structure)
4. [The 7 Dashboard Modules](#the-7-dashboard-modules)
5. [Understanding the Risk Model](#understanding-the-risk-model)
6. [Interpreting the Data & Results](#interpreting-the-data--results)
7. [Replacing the Sample Data](#replacing-the-sample-data)
8. [Importing from CSV or Excel](#importing-from-csv-or-excel)
9. [Customising the Dashboard](#customising-the-dashboard)
10. [Deploying Locally](#deploying-locally)
11. [Risk Register Schema Reference](#risk-register-schema-reference)
12. [Glossary](#glossary)

---

## Overview

The **Frontier AI Risk Dashboard** is a browser-based, interactive risk management tool built for AI consulting engagements in industrial and enterprise contexts. It is designed to be used by three primary audiences:

| Audience | Primary Use |
|---|---|
| **Executives / C-Suite** | Risk Overview, Deployment Decision, high-level KPIs |
| **Project / Risk Managers** | Risk Register, Mitigation Tracking, Governance |
| **AI / ML Teams** | Analysis, Scenario Simulation, detailed risk entries |

The dashboard runs entirely in the browser — **no server, no database, no installation required**. All data is loaded from a single JavaScript file (`ai-risk-data.js`) which you can replace with live data from any CSV, Excel, or API source.

---

## Getting Started

### Option 1 — Open directly in a browser

1. Download all files to a folder on your computer.
2. Open `AI Risk Dashboard.html` in any modern browser (Chrome, Edge, Firefox, Safari).
3. The dashboard loads immediately with the included sample dataset of 20 real-world AI risks.

> **Note:** Some browsers block local file loading of external scripts. If the dashboard appears blank, use Option 2.

### Option 2 — Serve locally (recommended)

Using Python (pre-installed on most systems):

```bash
# Navigate to the project folder
cd /path/to/ai-risk-dashboard

# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

Then open `http://localhost:8080/AI Risk Dashboard.html` in your browser.

Using Node.js:

```bash
npx serve .
# Then open the URL shown in your terminal
```

### Option 3 — Deploy to a web server

Upload all files to any static web host (Netlify, GitHub Pages, Azure Static Web Apps, an internal SharePoint/intranet, etc.). Open the URL. No backend required.

---

## File Structure

```
ai-risk-dashboard/
│
├── AI Risk Dashboard.html   ← Main entry point — open this in a browser
├── ai-risk-data.js          ← ALL sample data + helper functions (edit this to load your data)
├── ai-risk-shared.jsx       ← Shared UI components (Icon, KPICard, charts, badges…)
├── ai-risk-pages-1.jsx      ← Overview + Risk Register pages
├── ai-risk-pages-2.jsx      ← Analysis + Mitigation Tracking pages
├── ai-risk-pages-3.jsx      ← Deployment Decision + Scenario Simulation + Governance pages
├── tweaks-panel.jsx         ← In-page Tweaks panel (theme, accent color, density)
└── README.md                ← This file
```

**The only file you need to edit for real data is `ai-risk-data.js`.**

All other files contain UI logic and do not need to be changed unless you want to modify the layout or add new features.

---

## The 7 Dashboard Modules

### 1. Risk Overview
**Who uses it:** Executives, stakeholders, board members.

The landing page. Provides a consolidated snapshot of the entire AI risk portfolio:

- **KPI Cards** — Total Risks, Critical Risks, Average Risk Score, % Mitigated. Cards include trend indicators (↑/↓ vs. prior period).
- **Risk Heatmap** — A 5×5 grid plotting every risk by Severity (Y-axis) vs. Likelihood (X-axis). Hover over any cell to see exactly which risks sit there, their IDs, and titles. Cells are color-coded from green (low) to red (critical).
- **Risk by Category** — A donut chart and horizontal bar chart showing how risks are distributed across 7 categories (Safety, Compliance, Security, etc.).
- **Risk Level Breakdown** — Progress bars showing the proportion of Critical / High / Medium / Low risks.
- **Risk Trend** — A monthly bar showing how total risk volume is projected to change through 2025 as mitigations complete.

---

### 2. Risk Register
**Who uses it:** Risk Managers, AI Teams.

The master list of all risks. Every row is fully interactive:

- **Search** — Full-text search across risk title, ID, and owner name.
- **Filters** — Filter simultaneously by Project, AI System Type, Risk Category, and Status.
- **Sortable columns** — Click any column header to sort ascending/descending. Click again to reverse.
- **Inline editing** — Click the pencil icon on any row to open a full edit modal. You can change the title, description, severity, likelihood, owner, status, target date, and mitigation progress. Changes update the entire dashboard in real time.
- **Risk Score** — Displayed as a color-coded chip (red = critical, orange = high, yellow = medium, green = low). Score = Severity × Likelihood.

---

### 3. Risk Analysis
**Who uses it:** Risk Managers, AI Teams, Consultants.

Multi-dimensional breakdowns with drill-down capability:

- **Risks by Category** — Horizontal bar chart. Click any bar to drill down and see every risk in that category with their scores.
- **Stakeholder Impact Exposure** — Shows which stakeholder groups (Patients, Regulators, Customers, etc.) are exposed to the most risks across the portfolio.
- **Risk Volume Over Time** — Area chart showing total risk count and critical risk count month by month. Blue = total, red dashed = critical.
- **Avg Risk Score by Project** — Quickly identifies which project has the highest average inherent risk.
- **Monthly Risk Composition** — Stacked bar chart showing the mix of Critical/High/Medium/Low risks per month.

---

### 4. Mitigation Tracking
**Who uses it:** Project Managers, Risk Owners, AI Teams.

Tracks the execution of all mitigation tasks:

- **KPI Row** — Total tasks, completed tasks, in-progress tasks, average mitigation progress across the filtered set.
- **Risk Reduction Progress** — For each risk, shows: current score, risk title/owner, a progress bar with percentage, current status, and the before→after residual score reduction (e.g., "↓ 20 → 6").
- **Gantt Timeline** — A horizontal bar chart spanning Jan–Dec 2025. Each row is one mitigation task. Bars are colored by progress: green (100% done), blue (in progress), orange (not started). Hover to see task name and owner.
- **Filter controls** — Filter by Project (top right of progress section) and by specific Risk ID (top right of Gantt).

---

### 5. Deployment Decision
**Who uses it:** Executives, Risk Leads, Project Sponsors.

Answers the key question: **"Is this AI system safe to deploy?"**

1. **Select a project** from the dropdown (e.g., AutoDrive AI).
2. **Set an acceptance threshold** using the slider — this is the maximum average residual risk score your organisation is willing to accept for deployment.
3. The dashboard computes the **before/after comparison** for every risk in that project.
4. An **automatic verdict** is issued:
   - 🟢 **GO** — Residual risk is below threshold. No critical residual risks remain.
   - 🟡 **CONDITIONAL** — Residual risk exceeds threshold, or high-severity risks remain. Deployment permitted only with mandatory monitoring and review gates.
   - 🔴 **NO-GO** — Critical residual risks exist. Deployment must be blocked until all critical mitigations complete.
5. **Justification field** — Record the rationale, conditions, and approver name for audit purposes.

**How the verdict is calculated:**
```
If (any residual critical risks exist) OR (avg residual > threshold × 1.5) → NO-GO
Else if (avg residual > threshold) OR (more than 2 high residual risks) → CONDITIONAL
Else → GO
```

---

### 6. Scenario Simulation
**Who uses it:** AI Teams, Risk Analysts, Consultants.

A what-if modelling tool. Used to answer questions like: *"If our adversarial attack mitigation only achieves 40% effectiveness instead of 80%, what happens to our risk profile?"*

1. **Select a risk** from the dropdown.
2. Adjust three sliders:
   - **Severity** (1–5) — How bad would the impact be if this risk materialised?
   - **Likelihood** (1–5) — How probable is it?
   - **Mitigation Effectiveness %** — What % reduction does your mitigation apply to the inherent score?
3. The dashboard shows:
   - **Simulated inherent score** = Severity × Likelihood
   - **Simulated residual score** = max(1, round(score × (1 − effectiveness/100)))
   - **Global portfolio impact** — how changing this one risk shifts the entire portfolio average score
   - **Three-scenario comparison** — Optimistic (severity/likelihood −1, effectiveness +20%), Current, and Pessimistic (severity/likelihood +1, effectiveness −20%) side by side

Use this module to **stress-test your mitigation assumptions** before presenting to a board or regulator.

---

### 7. Governance
**Who uses it:** Risk Leads, Legal/Compliance, Senior Management.

Three tabs:

**Ownership Tab**
A full table of all risks showing who owns each one, which team they belong to, and the current approval status (Approved / Pending / Rejected).

**Approval Workflow Tab**
- **Pending risks** are surfaced prominently with Approve / Reject buttons (in a real deployment, these would write to a backend/database).
- **Approved risks** are listed below with who approved them and when.

**Audit Log Tab**
A chronological record of every action taken in the dashboard — status changes, progress updates, new comments, approvals. Each entry shows timestamp, user, action type, risk ID, and detail. In a production deployment, this log would persist to a database.

---

## Understanding the Risk Model

The dashboard uses a standard **5×5 risk matrix**:

```
Risk Score = Severity × Likelihood
```

| Score Range | Level | Color | Meaning |
|---|---|---|---|
| 20–25 | **Critical** | 🔴 Red | Immediate action required. Deployment should be blocked. |
| 12–19 | **High** | 🟠 Orange | Significant risk. Active mitigation mandatory. |
| 6–11 | **Medium** | 🟡 Yellow | Moderate risk. Mitigation plan required. |
| 1–5 | **Low** | 🟢 Green | Acceptable with standard controls. |

**Residual Score** = the expected risk score after all planned mitigations are fully implemented. This is what the Deployment Decision module uses for its GO/CONDITIONAL/NO-GO verdict.

**Mitigation Progress %** = the percentage of the overall mitigation plan that has been executed (not the percentage risk reduction — those are different things).

---

## Interpreting the Data & Results

### KPI Cards
- **Total Risks** — Count of all risks in the register, regardless of status.
- **Critical Risks** — Risks with a score ≥ 20. These always require executive attention.
- **Average Risk Score** — Mean of all inherent risk scores. A portfolio average above 12 signals systemic concern.
- **% Mitigated** — Percentage of risks with status "Mitigated" or "Closed". This measures completed mitigations, not in-progress ones.

### Heatmap
- Risks **cluster in the top-right** (high severity, high likelihood) = most urgent.
- A healthy portfolio over time should show risk **migrating toward the bottom-left** as mitigations take effect.
- The **residual risk** view (available in the Deployment Decision module) shows where risks end up after mitigation.

### Trend Chart
- An **inverted U-shape** is normal and healthy: risks increase as the assessment deepens (more risks discovered), then decrease as mitigations take effect.
- A flat or rising trend late in a project is a warning sign.

### Deployment Decision
- The **threshold slider** should be set by your organisation's risk appetite. Industry benchmarks:
  - Conservative (safety-critical, medical, energy): threshold = 6–8
  - Standard (financial, operational AI): threshold = 10–12
  - Permissive (internal tooling, low-stakes): threshold = 14–16

---

## Replacing the Sample Data

Open `ai-risk-data.js`. The entire dataset is in the `INITIAL_RISKS` array at the top. Each entry is one risk. Replace the array with your own risks following the schema below.

**Minimum viable risk entry:**
```javascript
{
  id: 'R001',                         // Unique ID string
  title: 'Brief risk title',
  description: 'Full description of the risk.',
  category: 'Safety',                 // See categories below
  project: 'My Project Name',
  aiSystem: 'My AI System',
  severity: 4,                        // Integer 1–5
  likelihood: 3,                      // Integer 1–5
  riskScore: 12,                      // = severity × likelihood
  status: 'Open',                     // See statuses below
  owner: 'Full Name',
  team: 'Team Name',
  mitigationProgress: 0,              // 0–100 integer
  dateIdentified: '2025-01-15',       // YYYY-MM-DD
  targetDate: '2025-09-01',           // YYYY-MM-DD
  mitigations: [],                    // Array of mitigation tasks (see schema)
  residualSeverity: 4,                // Expected severity after mitigations
  residualLikelihood: 2,              // Expected likelihood after mitigations
  residualScore: 8,                   // = residualSeverity × residualLikelihood
  stakeholderImpact: ['Customers'],   // Array of strings
  approvalStatus: 'Pending',          // 'Pending' | 'Approved' | 'Rejected'
  approvedBy: null,                   // String or null
  approvalDate: null,                 // 'YYYY-MM-DD' or null
  comments: [],                       // Array of comment strings
}
```

**Valid categories:**
`'Bias/Fairness'` · `'Safety'` · `'Security'` · `'Privacy'` · `'Compliance'` · `'Operational'` · `'Reputational'`

To add a new category, add it to the `CATEGORIES` array in `ai-risk-data.js` and optionally add a color for it in the `getCategoryColor` function.

**Valid statuses:**
`'Open'` · `'In Progress'` · `'Mitigated'` · `'Accepted'` · `'Closed'`

---

## Importing from CSV or Excel

The dashboard does not currently have a built-in file upload UI, but adding CSV import is straightforward.

### Method 1 — Convert CSV to JavaScript manually

1. Export your risk register from Excel as a `.csv` file.
2. Use a tool like [csvjson.com](https://csvjson.com/csv2json) to convert it to a JSON array.
3. Paste the result into `ai-risk-data.js` as the `INITIAL_RISKS` array.
4. Make sure the field names match the schema above (you may need to rename columns).

### Method 2 — Add a live CSV import button (developer)

Add the PapaParse library to the HTML file:
```html
<script src="https://unpkg.com/papaparse@5.4.1/papaparse.min.js"></script>
```

Then add a file input button in the topbar, and parse with:
```javascript
Papa.parse(file, {
  header: true,
  complete: (results) => {
    const risks = results.data.map(row => ({
      id: row.ID,
      title: row.Title,
      severity: parseInt(row.Severity),
      likelihood: parseInt(row.Likelihood),
      riskScore: parseInt(row.Severity) * parseInt(row.Likelihood),
      // ... map all fields
    }));
    setRisks(risks);
  }
});
```

### Method 3 — Connect to a live API

Replace the `INITIAL_RISKS` array with a `fetch()` call in `ai-risk-data.js`:
```javascript
// At the bottom of ai-risk-data.js, replace the static array assignment with:
fetch('/api/risks')
  .then(r => r.json())
  .then(data => {
    window.RISK_DATA.INITIAL_RISKS = data;
    // Trigger a React re-render via a custom event
    window.dispatchEvent(new CustomEvent('risks-loaded', { detail: data }));
  });
```

Then in the App component, listen for `risks-loaded` and call `setRisks`.

---

## Customising the Dashboard

### Change the color theme
Click **Light** / **Dark** in the top-right of the dashboard, or open the **Tweaks** panel (toolbar icon) to change the accent color.

To change theme colors permanently, edit the CSS variables in the `<style>` block of `AI Risk Dashboard.html`:
```css
[data-theme="dark"] {
  --bg-primary:   #0b0d14;   /* Page background */
  --bg-card:      #161925;   /* Card background */
  --accent:       #4f7efe;   /* Primary accent (blue) */
  /* ... */
}
```

### Change the risk scoring model
By default, scores use a simple 5×5 matrix: `score = severity × likelihood`.

To change the level thresholds, edit the `getRiskLevel` function in `ai-risk-data.js`:
```javascript
function getRiskLevel(score) {
  if (score >= 20) return 'critical';  // Change these thresholds
  if (score >= 12) return 'high';
  if (score >= 6)  return 'medium';
  return 'low';
}
```

### Add a new project or AI system type
In `ai-risk-data.js`, add your project name to the `PROJECTS` array and your system to `AI_SYSTEMS`:
```javascript
PROJECTS: ['AutoDrive AI', 'MedDiag Pro', 'FinRisk AI', 'GridOpt AI', 'HireAI', 'YOUR_PROJECT'],
AI_SYSTEMS: [..., 'Your AI System Name'],
```

### Add a new risk category
1. Add the category name to `CATEGORIES` in `ai-risk-data.js`.
2. Add a color to `getCategoryColor`:
```javascript
function getCategoryColor(cat) {
  const map = {
    // existing categories...
    'Your Category': '#34d399',  // Choose a color
  };
  return map[cat] || '#6b7280';
}
```

---

## Deploying Locally

### Prerequisites
None — the dashboard is pure HTML/CSS/JavaScript. No Node.js, Python, or any framework needs to be installed to run it.

### Files required
All 7 files must be in the **same folder**. The HTML file loads the others as relative paths.

### Browser compatibility
Tested and working in:
- Chrome 120+ ✅
- Edge 120+ ✅
- Firefox 120+ ✅
- Safari 17+ ✅

Internet Explorer is not supported.

### Offline use
The dashboard loads React, Babel, and Google Fonts from CDN. For fully offline use, download these libraries and update the `<script src>` and `<link href>` tags in `AI Risk Dashboard.html` to point to local copies.

Libraries used:
- React 18.3.1 — `https://unpkg.com/react@18.3.1/umd/react.development.js`
- ReactDOM 18.3.1 — `https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js`
- Babel Standalone 7.29.0 — `https://unpkg.com/@babel/standalone@7.29.0/babel.min.js`
- Plus Jakarta Sans (Google Fonts)

---

## Risk Register Schema Reference

### Risk Object (full)

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | ✅ | Unique identifier (e.g. `"R001"`) |
| `title` | string | ✅ | Short risk title (max 80 chars) |
| `description` | string | ✅ | Full description of the risk |
| `category` | string | ✅ | One of the 7 standard categories |
| `project` | string | ✅ | Parent project name |
| `aiSystem` | string | ✅ | AI system or component affected |
| `severity` | integer (1–5) | ✅ | Worst-case impact if materialised |
| `likelihood` | integer (1–5) | ✅ | Probability of materialisation |
| `riskScore` | integer (1–25) | ✅ | = severity × likelihood |
| `status` | string | ✅ | Current mitigation status |
| `owner` | string | ✅ | Accountable individual |
| `team` | string | ✅ | Responsible team |
| `mitigationProgress` | integer (0–100) | ✅ | % of mitigation plan executed |
| `dateIdentified` | string (YYYY-MM-DD) | ✅ | When the risk was first logged |
| `targetDate` | string (YYYY-MM-DD) | ✅ | Target date for full mitigation |
| `mitigations` | array | ✅ | Array of mitigation task objects |
| `residualSeverity` | integer (1–5) | ✅ | Expected severity post-mitigation |
| `residualLikelihood` | integer (1–5) | ✅ | Expected likelihood post-mitigation |
| `residualScore` | integer (1–25) | ✅ | = residualSeverity × residualLikelihood |
| `stakeholderImpact` | string[] | ✅ | List of affected stakeholder groups |
| `approvalStatus` | string | ✅ | `"Pending"`, `"Approved"`, or `"Rejected"` |
| `approvedBy` | string or null | ✅ | Approver name, or `null` |
| `approvalDate` | string or null | ✅ | Approval date (YYYY-MM-DD), or `null` |
| `comments` | string[] | ✅ | Array of comment strings |

### Mitigation Task Object

| Field | Type | Description |
|---|---|---|
| `id` | string | Unique ID (e.g. `"M001"`) |
| `task` | string | Task description |
| `start` | string (YYYY-MM-DD) | Task start date |
| `end` | string (YYYY-MM-DD) | Task target completion date |
| `progress` | integer (0–100) | % complete |
| `owner` | string | Person/team responsible |

---

## Glossary

| Term | Definition |
|---|---|
| **Inherent Risk** | The risk score before any mitigations are applied |
| **Residual Risk** | The expected risk score after all planned mitigations are fully implemented |
| **Severity** | The magnitude of harm if the risk materialises (1 = negligible, 5 = catastrophic) |
| **Likelihood** | The probability of the risk materialising (1 = rare, 5 = almost certain) |
| **Risk Score** | Severity × Likelihood. Maximum is 25 |
| **Mitigation** | A control, process change, or technical measure that reduces severity or likelihood |
| **Mitigation Effectiveness** | The percentage reduction in risk score that a mitigation is expected to achieve |
| **Risk Owner** | The individual accountable for ensuring the risk is managed and mitigated |
| **Deployment Threshold** | The maximum acceptable average residual risk score for a project to be cleared for production |
| **GO / CONDITIONAL / NO-GO** | Deployment recommendation based on residual risk vs. acceptance threshold |
| **EU AI Act** | EU regulation classifying AI systems by risk level, with mandatory requirements for high-risk systems |
| **Model Drift** | Degradation in AI model performance over time as real-world data distributions shift from training data |
| **Adversarial Attack** | Inputs deliberately crafted to fool an AI model into producing incorrect outputs |
| **Model Inversion** | An attack where an adversary reconstructs training data from a model's outputs |
| **Differential Privacy** | A mathematical technique that adds noise to training data or outputs to prevent individual data leakage |
| **SHAP / LIME** | Explainability techniques that explain individual AI predictions in human-understandable terms |
| **RAG** | Retrieval-Augmented Generation — a technique grounding LLM outputs in a verified knowledge base |
| **Conformity Assessment** | Mandatory documentation and testing required by the EU AI Act for high-risk AI systems |

---

*Frontier AI Risk Dashboard - Built for AI in Industry consulting contexts.*
*Version 1.0 . April 2026 . Matthieu VANHILLE*
