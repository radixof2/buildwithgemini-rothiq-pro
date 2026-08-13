import React, { useState, useMemo, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import KPICards from './components/KPICards';
import InputForm from './components/InputForm';
import Charts from './components/Charts';
import InsightsCard from './components/InsightsCard';
import StrategyComparisonTable from './components/StrategyComparisonTable';
import { runRothConversionSimulation } from './utils/calculator';

const DEFAULT_PARAMS = {
  currentAge: 50,
  retirementAge: 65,
  targetAge: 85,
  tradIraBalance: 500000,
  annualIncome: 120000,
  filingStatus: 'married',
  selectedState: 'NO_STATE',
  customStateRate: 0.05,
  expectedReturnRate: 0.07,
  retirementTaxRate: 0.22,
  conversionYears: 5,
  annualConversionAmount: 50000,
  payTaxFromOutsideCash: true,
  outsideCashBalance: 150000,
};

const PRESETS = {
  standard: DEFAULT_PARAMS,
  early_retiree: {
    currentAge: 60,
    retirementAge: 62,
    targetAge: 90,
    tradIraBalance: 1000000,
    annualIncome: 65000,
    filingStatus: 'married',
    selectedState: 'FL',
    customStateRate: 0,
    expectedReturnRate: 0.065,
    retirementTaxRate: 0.24,
    conversionYears: 3,
    annualConversionAmount: 120000,
    payTaxFromOutsideCash: true,
    outsideCashBalance: 250000,
  },
  high_earner: {
    currentAge: 40,
    retirementAge: 60,
    targetAge: 85,
    tradIraBalance: 750000,
    annualIncome: 250000,
    filingStatus: 'single',
    selectedState: 'CA',
    customStateRate: 0.08,
    expectedReturnRate: 0.08,
    retirementTaxRate: 0.32,
    conversionYears: 5,
    annualConversionAmount: 80000,
    payTaxFromOutsideCash: true,
    outsideCashBalance: 200000,
  },
};

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [params, setParams] = useState(DEFAULT_PARAMS);

  // Sync theme attribute on document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Run simulation reactively whenever params change
  const simResults = useMemo(() => {
    return runRothConversionSimulation(params);
  }, [params]);

  // Trigger celebratory confetti if Roth conversion yields > $100k net advantage
  useEffect(() => {
    if (simResults.finalNetAdvantage > 100000) {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 }
      });
    }
  }, [simResults.finalNetAdvantage]);

  const handlePresetSelect = (presetKey) => {
    if (PRESETS[presetKey]) {
      setParams(PRESETS[presetKey]);
    }
  };

  const handleReset = () => {
    setParams(DEFAULT_PARAMS);
  };

  const handleExportCSV = () => {
    const headers = ['Year', 'Age', 'Conversion Amount', 'Total Tax Paid', 'Fed Tax', 'State Tax', 'Keep Trad Value', 'Roth Balance', 'Net Roth Value', 'Roth Advantage'];
    const rows = simResults.yearByYearData.map(d => [
      d.year,
      d.age,
      d.conversionAmount,
      d.taxPaidThisYear,
      d.fedTaxThisYear,
      d.stateTaxThisYear,
      d.netWorthNoConvert,
      d.rothConvert,
      d.netWorthConvert,
      d.netAdvantage
    ]);

    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Roth_Conversion_Analysis_Age${params.currentAge}_to_${params.targetAge}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '3rem' }}>
      
      {/* Top Navigation */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onPresetSelect={handlePresetSelect}
        onReset={handleReset}
        onExportCSV={handleExportCSV}
      />

      {/* Main Container */}
      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 1.5rem' }}>
        
        {/* Key Metrics KPI Grid */}
        <KPICards simResults={simResults} targetAge={params.targetAge} />

        {/* 2-Column Responsive Layout */}
        <div className="grid-main">
          
          {/* Left Column: Interactive Inputs & Strategy Settings */}
          <InputForm params={params} setParams={setParams} />

          {/* Right Column: Visualizations & Strategy Output */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <Charts simData={simResults.yearByYearData} params={params} />
            <InsightsCard simResults={simResults} params={params} setParams={setParams} />
            <StrategyComparisonTable simData={simResults.yearByYearData} onExportCSV={handleExportCSV} />
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer style={{ textTransform: 'uppercase', textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '3rem' }}>
        RothIQ Pro • Educational Financial Projection Tool • Tax Year 2026 Schedules
      </footer>

    </div>
  );
}
