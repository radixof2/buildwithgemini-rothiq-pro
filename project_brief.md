# 📋 Project Brief: RothIQ Pro — Strategic Roth Conversion Web Application

## 🌟 Project Overview
**RothIQ Pro** is an interactive, AI-enhanced financial application designed to model and optimize multi-year **Roth IRA Conversion Strategies**. Built for individuals and financial advisors, RothIQ Pro compares a baseline "Keep Traditional IRA" trajectory against an optimized "Roth Conversion Ladder" strategy across customizable age horizons (Ages 25–100).

RothIQ Pro incorporates 2026 Federal progressive tax brackets, state-specific tax liabilities, SECURE Act 2.0 birth-year RMD rules, high-earner cautions, and Backdoor Roth IRA workflows.

---

## 🎯 Key Features

1. **Interactive Multi-Year Wealth Trajectory Engine**:
   - Models year-by-year compounding growth for Traditional IRA, Roth IRA, and taxable cash reserves.
   - Computes Break-Even Age, Net Portfolio Advantage at target age, and Total Lifetime Tax Saved.

2. **State Income Tax Liability Selector**:
   - Integrated dropdown menu supporting all US state tax structures (No-State Tax FL/TX/NV/WA, CA 8.0%, NY 6.5%, IL 4.95%, PA 3.07%, MA 5.0%, NJ, NC, GA, VA, OH, MI, AZ, CO, MN, OR, MD, WI, CT).
   - Custom state tax rate slider (0.0% to 15.0%).

3. **High Earner Tax Caution & Backdoor Roth Strategy**:
   - Detects 32%+ high marginal tax brackets, cautioning users against converting during peak earning years.
   - Suggests **Backdoor Roth IRA** workflows for taxpayers above direct Roth income limits ($161k Single / $240k Married Jointly).
   - Evaluates IRS **Pro-Rata Rule** tax risks on pre-tax Traditional IRA balances.

4. **SECURE Act 2.0 Birth-Year RMD Engine**:
   - Calculates exact mandatory RMD starting age based on birth year:
     - Born ≤ 1950 → RMD Age **72**
     - Born 1951 – 1959 → RMD Age **73**
     - Born ≥ 1960 → RMD Age **75**

5. **Low-Income Retirement Gap Optimizer**:
   - Pinpoints low-income years between Retirement Age and mandatory RMD Age.
   - Features an **"Apply Recommended Window"** button that configures optimal conversion schedules.

6. **Rich Recharts Visualizations & CSV Export**:
   - Wealth Trajectory Area Chart (Roth vs. Traditional growth).
   - Tax Bracket Filling Bar Chart (Tax bracket ceiling utilization).
   - Roth Advantage Delta Bar Chart (Break-even progression).
   - Searchable detail schedule with 1-click **CSV Data Export**.

---

## ☁️ Google Cloud Infrastructure & Tools Used

1. 🧠 **Vertex AI Memory Bank**: Retains user financial facts, state residence, and retirement preferences across chat sessions.
2. 🗄️ **Cloud Firestore**: Stores user conversion scenarios, portfolio records, and saved multi-year schedules.
3. 🖼️ **Google Cloud Storage (GCS)**: Stores generated PDF financial summaries and exported reports.
4. 📖 **Vertex AI RAG Engine**: Grounded tax Q&A engine backed by 2026 IRS tax codes, SECURE Act 2.0 documents, and state tax guidelines.
5. 🎨 **Gemini Image Generation (`gemini-3.1-flash-lite-image`)**: On-demand visual infographics and financial report headers.
6. 🪟 **A2UI (Agent-to-User Interface)**: Emits rich display cards, state tax selectors, and scenario comparison tables in the chat UI.
