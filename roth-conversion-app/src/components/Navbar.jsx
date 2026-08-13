import React from 'react';
import { ShieldCheck, Moon, Sun, RefreshCw, Download, Sparkles, TrendingUp } from 'lucide-react';

export default function Navbar({ theme, toggleTheme, onPresetSelect, onReset, onExportCSV }) {
  return (
    <header className="glass-panel" style={{ margin: '1rem 1.5rem', padding: '1rem 1.5rem', borderRadius: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, #10b981, #06b6d4)',
            padding: '0.6rem',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
          }}>
            <ShieldCheck size={26} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              RothIQ <span className="badge-emerald" style={{ fontSize: '0.7rem' }}>PRO 2026</span>
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Roth IRA Conversion & Tax Bracket Optimization Engine
            </p>
          </div>
        </div>

        {/* Quick Strategy Presets */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Presets:
          </span>
          <button className="btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }} onClick={() => onPresetSelect('standard')}>
            <TrendingUp size={14} /> Standard (50yo)
          </button>
          <button className="btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }} onClick={() => onPresetSelect('early_retiree')}>
            <Sparkles size={14} /> Early Retiree (60yo)
          </button>
          <button className="btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }} onClick={() => onPresetSelect('high_earner')}>
            High Earner (40yo)
          </button>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button className="btn-secondary" onClick={onExportCSV} title="Export Year-by-Year Schedule to CSV">
            <Download size={16} /> <span style={{ display: 'inline' }}>CSV</span>
          </button>
          
          <button className="btn-secondary" onClick={onReset} title="Reset to Defaults">
            <RefreshCw size={16} />
          </button>

          <button className="btn-secondary" onClick={toggleTheme} title="Toggle Theme">
            {theme === 'dark' ? <Sun size={16} style={{ color: '#f59e0b' }} /> : <Moon size={16} />}
          </button>
        </div>

      </div>
    </header>
  );
}
