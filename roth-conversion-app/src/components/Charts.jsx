import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ReferenceLine
} from 'recharts';
import { TrendingUp, BarChart2, Layers } from 'lucide-react';
import { TAX_BRACKETS_2026, STANDARD_DEDUCTION_2026 } from '../utils/calculator';

export default function Charts({ simData, params }) {
  const [activeTab, setActiveTab] = useState('trajectory');

  const formatCurrency = (val) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(0)}k`;
    return `$${val}`;
  };

  const formatFullCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  // Build tax bracket filling visual data
  const brackets = TAX_BRACKETS_2026[params.filingStatus] || TAX_BRACKETS_2026.married;
  const stdDeduction = STANDARD_DEDUCTION_2026[params.filingStatus] || 30000;
  const netTaxableIncome = Math.max(0, params.annualIncome - stdDeduction);

  const bracketData = brackets.map((b) => {
    const bracketSize = b.max === Infinity ? 200000 : (b.max - b.min);
    
    // How much base income occupies in this bracket
    let baseInBracket = 0;
    if (netTaxableIncome > b.min) {
      baseInBracket = Math.min(netTaxableIncome, b.max) - b.min;
    }

    // How much conversion occupies in this bracket
    let convInBracket = 0;
    const totalTaxable = netTaxableIncome + params.annualConversionAmount;
    if (totalTaxable > b.min) {
      const totalInBracket = Math.min(totalTaxable, b.max) - b.min;
      convInBracket = Math.max(0, totalInBracket - baseInBracket);
    }

    return {
      rateLabel: `${(b.rate * 100).toFixed(0)}% Bracket`,
      baseIncome: Math.round(baseInBracket),
      conversionAmount: Math.round(convInBracket),
      bracketMax: b.max === Infinity ? '37%+' : `$${(b.max / 1000).toFixed(0)}k`
    };
  });

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Chart View Switcher Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={activeTab === 'trajectory' ? 'btn-primary' : 'btn-secondary'}
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
            onClick={() => setActiveTab('trajectory')}
          >
            <TrendingUp size={15} /> Wealth Trajectory
          </button>
          
          <button
            className={activeTab === 'brackets' ? 'btn-primary' : 'btn-secondary'}
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
            onClick={() => setActiveTab('brackets')}
          >
            <BarChart2 size={15} /> Tax Bracket Filling
          </button>

          <button
            className={activeTab === 'advantage' ? 'btn-primary' : 'btn-secondary'}
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
            onClick={() => setActiveTab('advantage')}
          >
            <Layers size={15} /> Roth Advantage Delta
          </button>
        </div>

        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Modeled up to Age {params.targetAge}
        </div>
      </div>

      {/* CHART 1: WEALTH TRAJECTORY */}
      {activeTab === 'trajectory' && (
        <div>
          <div style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700' }}>Portfolio Net Value Comparison (Post-Tax)</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Compares net post-tax portfolio value over time: Roth Conversion (Tax-Free) vs Keeping Traditional IRA (RMDs Taxed).
            </p>
          </div>

          <div style={{ width: '100%', height: 360 }}>
            <ResponsiveContainer>
              <AreaChart data={simData} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="rothGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="tradGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" opacity={0.5} />
                <XAxis dataKey="age" stroke="var(--text-muted)" tickLine={false} />
                <YAxis stroke="var(--text-muted)" tickFormatter={formatCurrency} tickLine={false} />
                <Tooltip
                  formatter={(val) => [formatFullCurrency(val), '']}
                  labelFormatter={(age) => `Age ${age}`}
                  contentStyle={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-color)',
                    borderRadius: '10px',
                    color: 'var(--text-primary)'
                  }}
                />
                <Legend verticalAlign="top" height={36} />
                <Area
                  type="monotone"
                  dataKey="netWorthConvert"
                  name="Roth Conversion Strategy"
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#rothGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="netWorthNoConvert"
                  name="Keep Traditional IRA"
                  stroke="#6366f1"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#tradGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* CHART 2: TAX BRACKET LADDER */}
      {activeTab === 'brackets' && (
        <div>
          <div style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700' }}>2026 Tax Bracket Filling Analysis</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Visualizes how your current taxable income + annual conversion filling occupies federal income tax brackets.
            </p>
          </div>

          <div style={{ width: '100%', height: 360 }}>
            <ResponsiveContainer>
              <BarChart data={bracketData} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" opacity={0.5} />
                <XAxis dataKey="rateLabel" stroke="var(--text-muted)" tickLine={false} />
                <YAxis stroke="var(--text-muted)" tickFormatter={formatCurrency} tickLine={false} />
                <Tooltip
                  formatter={(val) => [formatFullCurrency(val), '']}
                  contentStyle={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-color)',
                    borderRadius: '10px',
                    color: 'var(--text-primary)'
                  }}
                />
                <Legend verticalAlign="top" height={36} />
                <Bar dataKey="baseIncome" name="Base Taxable Income" stackId="a" fill="#6366f1" radius={[0, 0, 4, 4]} />
                <Bar dataKey="conversionAmount" name="Conversion Amount" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* CHART 3: ROTH ADVANTAGE DELTA */}
      {activeTab === 'advantage' && (
        <div>
          <div style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700' }}>Net Wealth Advantage Progression</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Net dollar advantage of converting vs not converting year-by-year (Net Conversion Portfolio minus Net Traditional Portfolio).
            </p>
          </div>

          <div style={{ width: '100%', height: 360 }}>
            <ResponsiveContainer>
              <BarChart data={simData} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" opacity={0.5} />
                <XAxis dataKey="age" stroke="var(--text-muted)" tickLine={false} />
                <YAxis stroke="var(--text-muted)" tickFormatter={formatCurrency} tickLine={false} />
                <Tooltip
                  formatter={(val) => [formatFullCurrency(val), 'Net Advantage']}
                  labelFormatter={(age) => `Age ${age}`}
                  contentStyle={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-color)',
                    borderRadius: '10px',
                    color: 'var(--text-primary)'
                  }}
                />
                <ReferenceLine y={0} stroke="var(--accent-rose)" strokeWidth={2} />
                <Bar dataKey="netAdvantage" name="Net Roth Advantage" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

    </div>
  );
}
