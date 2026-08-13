<div align="center">

# 💰 RothIQ Pro — Strategic Roth Conversion Optimizer

### An AI-enhanced financial projection engine for multi-year Roth IRA conversion strategies with State Tax Selection & SECURE Act 2.0 RMD Modeling.

<br/>

<img src="assets/demo.gif" alt="RothIQ Pro Interactive Demo" width="100%" />

<br/>

![Build with Gemini](https://img.shields.io/badge/Build%20with%20Gemini-World%20Tour-4285F4?logo=google&logoColor=white)
![Google Cloud](https://img.shields.io/badge/Google%20Cloud-Agent%20Platform-4285F4?logo=googlecloud&logoColor=white)
![React + Vite](https://img.shields.io/badge/Built%20with-React%20%2B%20Vite-61DAFB?logo=react&logoColor=black)
![Tax Year 2026](https://img.shields.io/badge/Tax%20Schedules-2026%20IRS-34A853)
![SECURE Act 2.0](https://img.shields.io/badge/RMD%20Engine-SECURE%20Act%202.0-EA4335)

</div>

---

## 📋 Overview

**RothIQ Pro** is an interactive financial modeling application designed to evaluate, optimize, and visualize multi-year **Roth IRA Conversion Strategies**. It compares a baseline "Do Nothing (Keep Traditional IRA)" trajectory against an active "Roth Conversion Ladder" strategy across customizable age horizons (Ages 25–100).

The application incorporates 2026 Federal tax brackets, state-specific tax liabilities, **SECURE Act 2.0 Birth-Year RMD Rules**, **High Earner Tax Bracket Cautions**, and **Backdoor Roth IRA Strategy Guidance**.

---

## 🌟 Key Features

1. **📊 Interactive Multi-Year Wealth Trajectory Engine**:
   - Models year-by-year compounding growth for Traditional IRA balances, Roth IRA balances, and outside taxable cash reserves.
   - Dynamically computes **Net Portfolio Advantage**, **Break-Even Age**, and **Total Lifetime Tax Saved**.

2. **🏛️ State Income Tax Liability Selection**:
   - Integrated **State Residence Dropdown** supporting all US state tax structures:
     - *No State Income Tax* (Florida, Texas, Nevada, Washington, etc.)
     - *State Presets*: California (~8.0%), New York (~6.5%), Illinois (4.95%), Pennsylvania (3.07%), Massachusetts (5.0%), New Jersey, North Carolina, Georgia, Virginia, Arizona, Colorado, etc.
     - *Custom Rate Slider*: Adjust state tax rates dynamically from `0.0%` to `15.0%`.

3. **⚠️ High Earner Caution & Backdoor Roth Strategy**:
   - **High Bracket Warning**: Identifies when current income puts the taxpayer in a 32%+ marginal tax bracket, advising against converting at peak earnings.
   - **Backdoor Roth IRA Guidance**: Offers clear guidance for high earners exceeding direct Roth IRA contribution limits ($161k Single / $240k Married Jointly).
   - **Pro-Rata Tax Detector**: Highlights IRS Pro-Rata tax implications when pre-tax Traditional IRA balances exist.

4. **👴 SECURE Act 2.0 Birth-Year RMD Engine**:
   - Automatically determines mandatory RMD Starting Age based on birth year:
     - Born 1950 or earlier → RMD Age **72**
     - Born 1951 – 1959 → RMD Age **73**
     - Born 1960 or later → RMD Age **75**
   - Computes forced lifetime RMD tax liabilities if funds remain in Traditional IRAs.

5. **🎯 Low-Income Retirement Gap Window Optimizer**:
   - Pinpoints the optimal conversion window between **Retirement Age** (when earned income drops to $0) and **RMD Age** (Ages 73 or 75).
   - Includes an **"Apply Recommended Window"** quick action button to automatically configure conversion schedules.

6. **📈 Visualizations & Data Export**:
   - **Wealth Trajectory Area Chart**: Compares tax-free Roth portfolio compounding against Traditional IRA growth over time.
   - **Tax Bracket Filling Bar Chart**: Displays taxable income breakdown relative to 2026 tax bracket ceilings.
   - **Roth Advantage Delta Chart**: Highlights the net wealth gain delta year-by-year.
   - **Searchable Detail Table & CSV Export**: Provides year-by-year cash flow details with 1-click **CSV Download**.

---

## ☁️ Google Cloud Tools & Integration Architecture

RothIQ Pro leverages Google Cloud's AI and data infrastructure to power intelligent financial advisory features:

| Google Cloud Tool | Usage in RothIQ Pro |
| --- | --- |
| 🧠 **Vertex AI Memory Bank** | Cross-session long-term memory persistence for storing user financial profiles, state residences, and tax preferences across conversations |
| 🗄️ **Cloud Firestore** | Serverless transactional NoSQL database for saving user conversion scenarios, portfolio states, and multi-year cash flow schedules |
| 🖼️ **Google Cloud Storage (GCS)** | Object storage for serving exported CSV schedules, financial report PDFs, and media assets |
| 📖 **Vertex AI RAG Engine** | Grounded tax retrieval engine indexed against 2026 IRS tax codes, SECURE Act 2.0 legislation, and state tax rules |
| 🎨 **Gemini Image Generation** | Generates dynamic visual report headers and financial summary infographics (`gemini-3.1-flash-lite-image`) |
| 🪟 **A2UI (Agent-to-User Interface)** | Emits rich visual cards, interactive state tax selectors, and scenario comparison tables directly inside the chat interface |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and `npm`

### Local Development

1. **Navigate to App Directory**:
   ```bash
   cd roth-conversion-app
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. Open **`http://127.0.0.1:3000/`** in your browser.

---

## 📄 License
This project is open-source and available under the MIT License.
