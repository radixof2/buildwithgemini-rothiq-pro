import React from 'react';
import { DollarSign, TrendingUp, Award, Clock, ArrowUpRight } from 'lucide-react';

export default function KPICards({ simResults, targetAge }) {
  const formatCurrency = (num) => {
    if (isNaN(num)) return '$0';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);
  };

  const isAdvantageous = simResults.finalNetAdvantage >= 0;

  return (
    <div className="grid-kpi" style={{ margin: '0 0 1.5rem 0' }}>
      
      {/* KPI 1: Net Wealth Advantage */}
      <div className="glass-panel" style={{ padding: '1.25rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Roth Net Advantage (Age {targetAge})
          </span>
          <div style={{
            background: isAdvantageous ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)',
            color: isAdvantageous ? 'var(--accent-emerald)' : 'var(--accent-rose)',
            padding: '0.4rem',
            borderRadius: '8px'
          }}>
            <TrendingUp size={18} />
          </div>
        </div>
        <div className="font-mono" style={{ fontSize: '1.75rem', fontWeight: '800', color: isAdvantageous ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>
          {isAdvantageous ? '+' : ''}{formatCurrency(simResults.finalNetAdvantage)}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <ArrowUpRight size={14} color="var(--accent-emerald)" />
          Compared to keeping Traditional IRA
        </div>
      </div>

      {/* KPI 2: Total Tax Saved Lifetime */}
      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Est. Lifetime Tax Saved
          </span>
          <div style={{ background: 'rgba(6, 182, 212, 0.15)', color: 'var(--accent-cyan)', padding: '0.4rem', borderRadius: '8px' }}>
            <Award size={18} />
          </div>
        </div>
        <div className="font-mono" style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-primary)' }}>
          {formatCurrency(simResults.totalTaxSavedLifetime)}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Avoided RMDs & future income tax
        </div>
      </div>

      {/* KPI 3: Immediate Conversion Tax Due (Fed + State) */}
      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Total Conversion Tax
          </span>
          <div style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-amber)', padding: '0.4rem', borderRadius: '8px' }}>
            <DollarSign size={18} />
          </div>
        </div>
        <div className="font-mono" style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--accent-amber)' }}>
          {formatCurrency(simResults.totalConversionTaxPaid)}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Fed: {formatCurrency(simResults.totalFedTaxPaid)} • State: {formatCurrency(simResults.totalStateTaxPaid)}
        </div>
      </div>

      {/* KPI 4: Break-Even Horizon */}
      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Break-Even Age
          </span>
          <div style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-indigo)', padding: '0.4rem', borderRadius: '8px' }}>
            <Clock size={18} />
          </div>
        </div>
        <div className="font-mono" style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--accent-indigo)' }}>
          {typeof simResults.breakEvenAge === 'number' ? `Age ${simResults.breakEvenAge}` : simResults.breakEvenAge}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Age when Roth outperforms Trad
        </div>
      </div>

    </div>
  );
}
