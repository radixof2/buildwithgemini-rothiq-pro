import React from 'react';
import { Sliders, User, DollarSign, Calculator, MapPin, Layers } from 'lucide-react';
import { getMaxConversionForBracketCeiling, STATE_TAX_RATES } from '../utils/calculator';

export default function InputForm({ params, setParams }) {
  const handleChange = (key, value) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  const handleOptimizeBracket = (targetRate) => {
    const maxVal = getMaxConversionForBracketCeiling(params.annualIncome, targetRate, params.filingStatus);
    setParams(prev => ({
      ...prev,
      annualConversionAmount: Math.round(maxVal)
    }));
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Section Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sliders size={18} color="var(--accent-emerald)" /> Input Profile & Strategy
        </h2>
        <span className="badge-emerald" style={{ fontSize: '0.7rem' }}>Dynamic Model</span>
      </div>

      {/* 1. Age Profile */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <User size={15} /> Age Horizon
        </label>
        
        {/* Current Age Slider */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            <span>Current Age:</span>
            <span className="font-mono" style={{ fontWeight: '700', color: 'var(--accent-emerald)' }}>{params.currentAge} yrs</span>
          </div>
          <input
            type="range"
            min="25"
            max="80"
            value={params.currentAge}
            onChange={(e) => handleChange('currentAge', parseInt(e.target.value))}
            className="input-slider"
          />
        </div>

        {/* Retirement Age Slider */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            <span>Retirement Age:</span>
            <span className="font-mono" style={{ fontWeight: '700' }}>{params.retirementAge} yrs</span>
          </div>
          <input
            type="range"
            min={params.currentAge + 1}
            max="85"
            value={params.retirementAge}
            onChange={(e) => handleChange('retirementAge', parseInt(e.target.value))}
            className="input-slider"
          />
        </div>

        {/* Target Age Slider */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            <span>Simulation Horizon:</span>
            <span className="font-mono" style={{ fontWeight: '700' }}>{params.targetAge} yrs</span>
          </div>
          <input
            type="range"
            min={params.retirementAge + 5}
            max="100"
            value={params.targetAge}
            onChange={(e) => handleChange('targetAge', parseInt(e.target.value))}
            className="input-slider"
          />
        </div>
      </div>

      {/* 2. Financial Balances & Income */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <DollarSign size={15} /> Balances & Income
        </label>

        {/* Traditional IRA Balance */}
        <div>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
            Traditional IRA Balance ($)
          </label>
          <input
            type="number"
            step="10000"
            value={params.tradIraBalance}
            onChange={(e) => handleChange('tradIraBalance', parseFloat(e.target.value) || 0)}
            className="input-number"
          />
        </div>

        {/* Current Annual Income */}
        <div>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
            Current Annual Taxable Income ($)
          </label>
          <input
            type="number"
            step="5000"
            value={params.annualIncome}
            onChange={(e) => handleChange('annualIncome', parseFloat(e.target.value) || 0)}
            className="input-number"
          />
        </div>

        {/* Filing Status */}
        <div>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
            Filing Status
          </label>
          <select
            value={params.filingStatus}
            onChange={(e) => handleChange('filingStatus', e.target.value)}
            className="input-number"
            style={{ cursor: 'pointer' }}
          >
            <option value="married">Married Filing Jointly</option>
            <option value="single">Single</option>
          </select>
        </div>

        {/* State Selection Dropdown for Tax Liability */}
        <div>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.25rem' }}>
            <MapPin size={14} color="var(--accent-cyan)" /> State Tax Liability Residence
          </label>
          <select
            value={params.selectedState || 'NO_STATE'}
            onChange={(e) => handleChange('selectedState', e.target.value)}
            className="input-number"
            style={{ cursor: 'pointer' }}
          >
            {STATE_TAX_RATES.map((st) => (
              <option key={st.code} value={st.code}>
                {st.name}
              </option>
            ))}
          </select>

          {/* Custom State Rate Input if CUSTOM selected */}
          {params.selectedState === 'CUSTOM' && (
            <div style={{ marginTop: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                <span>Custom State Tax Rate:</span>
                <span className="font-mono" style={{ color: 'var(--accent-cyan)' }}>{((params.customStateRate || 0.05) * 100).toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="0.15"
                step="0.0025"
                value={params.customStateRate || 0.05}
                onChange={(e) => handleChange('customStateRate', parseFloat(e.target.value))}
                className="input-slider"
              />
            </div>
          )}
        </div>
      </div>

      {/* 3. Conversion Ladder Strategy */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: 'rgba(16, 185, 129, 0.05)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
        <label style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Layers size={15} /> Conversion Strategy
        </label>

        {/* Number of Conversion Years */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            <span>Conversion Window (Years):</span>
            <span className="font-mono" style={{ fontWeight: '700' }}>{params.conversionYears} yr(s)</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={params.conversionYears}
            onChange={(e) => handleChange('conversionYears', parseInt(e.target.value))}
            className="input-slider"
          />
        </div>

        {/* Annual Conversion Amount */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Annual Conversion Amount ($)
            </label>
          </div>
          <input
            type="number"
            step="5000"
            value={params.annualConversionAmount}
            onChange={(e) => handleChange('annualConversionAmount', parseFloat(e.target.value) || 0)}
            className="input-number"
          />
        </div>

        {/* Bracket Ceiling Optimizer Quick Buttons */}
        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
            Auto-Fill Bracket Ceiling:
          </span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn-secondary"
              style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', flex: 1 }}
              onClick={() => handleOptimizeBracket(0.12)}
            >
              Fill 12% Bracket
            </button>
            <button
              type="button"
              className="btn-secondary"
              style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', flex: 1 }}
              onClick={() => handleOptimizeBracket(0.22)}
            >
              Fill 22% Bracket
            </button>
            <button
              type="button"
              className="btn-secondary"
              style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', flex: 1 }}
              onClick={() => handleOptimizeBracket(0.24)}
            >
              Fill 24% Bracket
            </button>
          </div>
        </div>

        {/* Tax Payment Source */}
        <div style={{ marginTop: '0.25rem' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
            Tax Payment Source
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className={params.payTaxFromOutsideCash ? 'btn-primary' : 'btn-secondary'}
              style={{ fontSize: '0.75rem', padding: '0.4rem 0.6rem', flex: 1 }}
              onClick={() => handleChange('payTaxFromOutsideCash', true)}
            >
              Outside Cash (Recommended)
            </button>
            <button
              type="button"
              className={!params.payTaxFromOutsideCash ? 'btn-primary' : 'btn-secondary'}
              style={{ fontSize: '0.75rem', padding: '0.4rem 0.6rem', flex: 1 }}
              onClick={() => handleChange('payTaxFromOutsideCash', false)}
            >
              Withhold from IRA
            </button>
          </div>
        </div>
      </div>

      {/* 4. Rates & Assumptions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Calculator size={15} /> Rates & Market Assumptions
        </label>

        {/* Return Rate */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            <span>Annual Investment Return:</span>
            <span className="font-mono" style={{ fontWeight: '700' }}>{(params.expectedReturnRate * 100).toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min="0.02"
            max="0.12"
            step="0.005"
            value={params.expectedReturnRate}
            onChange={(e) => handleChange('expectedReturnRate', parseFloat(e.target.value))}
            className="input-slider"
          />
        </div>

        {/* Retirement Tax Rate */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            <span>Retirement Income Tax Rate (Fed):</span>
            <span className="font-mono" style={{ fontWeight: '700' }}>{(params.retirementTaxRate * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0.10"
            max="0.37"
            step="0.01"
            value={params.retirementTaxRate}
            onChange={(e) => handleChange('retirementTaxRate', parseFloat(e.target.value))}
            className="input-slider"
          />
        </div>
      </div>

    </div>
  );
}
