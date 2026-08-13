import React from 'react';
import { Sparkles, CheckCircle2, AlertTriangle, Info, ShieldAlert, ArrowRight, RefreshCw, Layers } from 'lucide-react';

export default function InsightsCard({ simResults, params, setParams }) {
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  const isAdvantageous = simResults.finalNetAdvantage > 0;
  const breakEven = simResults.breakEvenAge;
  const highEarnerInfo = simResults.highEarnerInfo || {};
  const rmdAge = simResults.rmdStartAge || 75;
  const birthYear = simResults.birthYear || 1976;

  // Recommended gap years calculation (Retirement Age to RMD Start Age)
  const gapYears = Math.max(1, rmdAge - params.retirementAge);
  const recommendedAnnualConversion = Math.round(params.tradIraBalance / Math.min(gapYears, 7));

  const handleApplyOptimalWindow = () => {
    if (setParams) {
      setParams(prev => ({
        ...prev,
        conversionYears: Math.min(gapYears, 7),
        annualConversionAmount: recommendedAnnualConversion,
      }));
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={18} color="var(--accent-amber)" /> Strategic Tax & RMD Guidance
        </h3>
        <span className="badge-amber" style={{ fontSize: '0.7rem' }}>SECURE Act 2.0 Compliant</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        
        {/* Insight 1: Verdict / Recommendation */}
        <div style={{
          background: isAdvantageous ? 'rgba(16, 185, 129, 0.08)' : 'rgba(244, 63, 94, 0.08)',
          border: `1px solid ${isAdvantageous ? 'rgba(16, 185, 129, 0.25)' : 'rgba(244, 63, 94, 0.25)'}`,
          padding: '1rem',
          borderRadius: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            {isAdvantageous ? (
              <CheckCircle2 size={20} color="var(--accent-emerald)" />
            ) : (
              <AlertTriangle size={20} color="var(--accent-rose)" />
            )}
            <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: isAdvantageous ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>
              {isAdvantageous ? 'Conversion Net Advantage' : 'Re-evaluate Conversion Timing'}
            </h4>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {isAdvantageous ? (
              `Yields a projected net portfolio gain of ${formatCurrency(simResults.finalNetAdvantage)} by Age ${params.targetAge}. Reaches break-even at Age ${breakEven}.`
            ) : (
              `Due to current high tax rates, converting now creates an initial drag. Consider delaying conversions until your lower-income retirement gap years.`
            )}
          </p>
        </div>

        {/* Insight 2: SECURE Act 2.0 RMD Impact */}
        <div style={{ background: 'rgba(6, 182, 212, 0.08)', border: '1px solid rgba(6, 182, 212, 0.25)', padding: '1rem', borderRadius: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Info size={20} color="var(--accent-cyan)" />
            <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--accent-cyan)' }}>
              RMD Start Age: {rmdAge} (Born {birthYear})
            </h4>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Under SECURE Act 2.0, mandatory RMDs begin at Age {rmdAge}. Without Roth conversion, forced RMD distributions will trigger 
            <span className="font-mono" style={{ fontWeight: '700', color: 'var(--text-primary)' }}> {formatCurrency(simResults.totalRmdsTaxPaidNoConvert)} </span>
            in cumulative lifetime income tax liabilities!
          </p>
        </div>

        {/* Insight 3: High Earner Caution & Backdoor Roth Strategy */}
        <div style={{
          background: highEarnerInfo.isHighEarnerTaxBracket ? 'rgba(245, 158, 11, 0.08)' : 'rgba(99, 102, 241, 0.08)',
          border: `1px solid ${highEarnerInfo.isHighEarnerTaxBracket ? 'rgba(245, 158, 11, 0.25)' : 'rgba(99, 102, 241, 0.25)'}`,
          padding: '1rem',
          borderRadius: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <ShieldAlert size={20} color={highEarnerInfo.isHighEarnerTaxBracket ? 'var(--accent-amber)' : 'var(--accent-indigo)'} />
            <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: highEarnerInfo.isHighEarnerTaxBracket ? 'var(--accent-amber)' : 'var(--accent-indigo)' }}>
              {highEarnerInfo.isHighEarnerTaxBracket ? 'High Earner Tax Bracket Caution' : 'Backdoor Roth IRA Opportunity'}
            </h4>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {highEarnerInfo.isHighEarnerTaxBracket ? (
              `At $${params.annualIncome.toLocaleString()}/yr, you are in a high marginal tax bracket (32%+). Full conversions now may lock in historically high tax rates. Consider Backdoor Roth IRA for annual contributions and postpone large pre-tax conversions to lower-income retirement years.`
            ) : highEarnerInfo.isDirectRothRestricted ? (
              `Income exceeds direct Roth IRA limits ($${highEarnerInfo.directRothLimit.toLocaleString()}). Utilize Backdoor Roth IRA (After-Tax Traditional IRA -> Immediate Roth Conversion) for annual contributions. ${highEarnerInfo.hasProRataRisk ? 'Note: Pre-tax Traditional IRA balances trigger IRS Pro-Rata tax rule.' : 'Zero pre-tax IRA balance allows tax-free backdoor conversions!'}`
            ) : (
              `Your current taxable income allows both direct Roth IRA contributions and strategic partial conversions up to your tax bracket ceiling.`
            )}
          </p>
        </div>

      </div>

      {/* Optimal Conversion Window Preset Button */}
      <div style={{
        background: 'rgba(16, 185, 129, 0.08)',
        border: '1px solid rgba(16, 185, 129, 0.25)',
        padding: '1rem',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div>
          <h4 style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Layers size={16} /> Recommended Low-Income Conversion Window
          </h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Optimal Strategy: Convert between Retirement Age ({params.retirementAge}) and RMD Age ({rmdAge}) when earned income drops to $0.
          </p>
        </div>
        <button
          className="btn-primary"
          style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
          onClick={handleApplyOptimalWindow}
        >
          <RefreshCw size={14} /> Apply Recommended Window
        </button>
      </div>

    </div>
  );
}
