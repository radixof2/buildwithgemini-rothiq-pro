import React, { useState } from 'react';
import { Table, Download, Search, ChevronDown, ChevronUp } from 'lucide-react';

export default function StrategyComparisonTable({ simData, onExportCSV }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);
  };

  const filteredData = simData.filter(d => {
    if (!searchTerm) return true;
    return d.age.toString().includes(searchTerm) || d.year.toString().includes(searchTerm);
  });

  const displayedData = isExpanded ? filteredData : filteredData.slice(0, 10);

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Table size={18} color="var(--accent-cyan)" /> Year-by-Year Schedule & Cash Flow Detail
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Search Filter */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Search size={14} style={{ position: 'absolute', left: '0.6rem', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search Age or Year..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-number"
              style={{ paddingLeft: '2rem', fontSize: '0.8rem', width: '180px' }}
            />
          </div>

          <button className="btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }} onClick={onExportCSV}>
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '0.75rem 0.5rem' }}>Yr</th>
              <th style={{ padding: '0.75rem 0.5rem' }}>Age</th>
              <th style={{ padding: '0.75rem 0.5rem' }}>Conversion ($)</th>
              <th style={{ padding: '0.75rem 0.5rem' }}>Tax Due ($)</th>
              <th style={{ padding: '0.75rem 0.5rem' }}>Trad IRA (Keep)</th>
              <th style={{ padding: '0.75rem 0.5rem' }}>Roth Balance</th>
              <th style={{ padding: '0.75rem 0.5rem' }}>Net Roth Portfolio</th>
              <th style={{ padding: '0.75rem 0.5rem' }}>Roth Advantage</th>
            </tr>
          </thead>
          <tbody>
            {displayedData.map((row) => {
              const isPositive = row.netAdvantage >= 0;
              return (
                <tr
                  key={row.year}
                  style={{
                    borderBottom: '1px solid var(--glass-border)',
                    transition: 'background-color 0.15s ease'
                  }}
                >
                  <td className="font-mono" style={{ padding: '0.6rem 0.5rem', color: 'var(--text-muted)' }}>{row.year}</td>
                  <td className="font-mono" style={{ padding: '0.6rem 0.5rem', fontWeight: '600' }}>{row.age}</td>
                  <td className="font-mono" style={{ padding: '0.6rem 0.5rem', color: row.conversionAmount > 0 ? 'var(--accent-emerald)' : 'var(--text-muted)' }}>
                    {row.conversionAmount > 0 ? formatCurrency(row.conversionAmount) : '-'}
                  </td>
                  <td className="font-mono" style={{ padding: '0.6rem 0.5rem', color: row.taxPaidThisYear > 0 ? 'var(--accent-amber)' : 'var(--text-muted)' }}>
                    {row.taxPaidThisYear > 0 ? formatCurrency(row.taxPaidThisYear) : '-'}
                  </td>
                  <td className="font-mono" style={{ padding: '0.6rem 0.5rem', color: 'var(--text-secondary)' }}>
                    {formatCurrency(row.netWorthNoConvert)}
                  </td>
                  <td className="font-mono" style={{ padding: '0.6rem 0.5rem', color: 'var(--accent-emerald)', fontWeight: '600' }}>
                    {formatCurrency(row.rothConvert)}
                  </td>
                  <td className="font-mono" style={{ padding: '0.6rem 0.5rem', fontWeight: '700' }}>
                    {formatCurrency(row.netWorthConvert)}
                  </td>
                  <td className="font-mono" style={{ padding: '0.6rem 0.5rem', fontWeight: '700', color: isPositive ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>
                    {isPositive ? '+' : ''}{formatCurrency(row.netAdvantage)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Expand / Collapse Control */}
      {filteredData.length > 10 && (
        <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
          <button
            className="btn-secondary"
            style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? (
              <><ChevronUp size={14} /> Show Top 10 Years</>
            ) : (
              <><ChevronDown size={14} /> Show All {filteredData.length} Years</>
            )}
          </button>
        </div>
      )}

    </div>
  );
}
