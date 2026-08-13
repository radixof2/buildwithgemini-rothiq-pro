<div align="center">

# 💰 RothIQ Pro — Strategic Roth Conversion Optimizer

<img src="assets/demo.gif" alt="RothIQ Pro Interactive Demo" width="100%" />

</div>

---

## 📋 Overview
**RothIQ Pro** is an interactive financial modeling application designed to evaluate, optimize, and visualize multi-year **Roth IRA Conversion Strategies**. It compares a baseline "Do Nothing (Keep Traditional IRA)" trajectory against an active "Roth Conversion Ladder" strategy across customizable age horizons (Ages 25–100).

---

## 🌟 Key Features

1. **Multi-Year Wealth Trajectory Engine**: Compares Trad IRA vs. Roth IRA compounding over time.
2. **State Income Tax Liability Selection**: Preset selector for all US states + custom slider.
3. **High Earner Caution & Backdoor Roth**: Detects 32%+ tax brackets and suggests Backdoor Roth IRA workflows with Pro-Rata warnings.
4. **SECURE Act 2.0 RMD Engine**: Computes exact mandatory RMD starting age (72, 73, or 75) based on birth year.
5. **Retirement Gap Window Optimizer**: "Apply Recommended Window" button for low-income retirement gap years.
6. **Visualizations & CSV Export**: Recharts Area & Bar charts + 1-click CSV schedule download.

---

## ☁️ Google Cloud Tools Used

- **Vertex AI Memory Bank**: Persists user tax preferences, state residence, and financial goals.
- **Cloud Firestore**: Serverless database for saving multi-year scenarios and cash flow records.
- **Cloud Storage**: Object storage for financial exports and reports.
- **Vertex AI RAG Engine**: Grounded retrieval on 2026 IRS tax codes & SECURE Act 2.0 rules.
- **Gemini Image Generation**: Generates summary infographics and banners.
- **A2UI**: Emits rich display cards and comparison tables in agent chat interfaces.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Server runs at `http://127.0.0.1:3000/`.
