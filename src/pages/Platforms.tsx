import { Check } from 'lucide-react';
import { platforms } from '@/data/gamingData';

export default function Platforms() {
  return (
    <main className="bg-bg pt-24 pb-16 min-h-screen">
      <div className="section-container">
        <div className="mb-10">
          <span className="label-text text-cyan block mb-2">Comparison</span>
          <h1 className="font-body text-4xl md:text-5xl font-extrabold text-white">Platform Wars</h1>
          <p className="font-body text-sm text-gray-text mt-2 max-w-xl">
            Xbox vs PlayStation: market share, revenue, user base, and exclusive titles. The data behind the console battle.
          </p>
        </div>

        {/* Platform Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {platforms.map(p => (
            <div key={p.id} className="bg-surface rounded-xl border border-white/5 overflow-hidden">
              <div className="relative aspect-video">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-2 py-1 rounded font-body text-[10px] font-bold uppercase text-white" style={{ backgroundColor: p.color }}>{p.company}</span>
                  <h2 className="font-body text-2xl font-bold text-white mt-2">{p.name}</h2>
                </div>
              </div>
              <div className="p-5">
                <p className="font-body text-xs text-gray-text leading-relaxed">{p.description}</p>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="text-center p-3 bg-surface-light rounded-lg">
                    <p className="font-body text-lg font-extrabold text-white font-tabular">{p.unitsSold}M</p>
                    <p className="font-body text-[10px] text-gray-muted uppercase mt-0.5">Units Sold</p>
                  </div>
                  <div className="text-center p-3 bg-surface-light rounded-lg">
                    <p className="font-body text-lg font-extrabold text-white font-tabular">{p.activeUsers}M</p>
                    <p className="font-body text-[10px] text-gray-muted uppercase mt-0.5">Active Users</p>
                  </div>
                  <div className="text-center p-3 bg-surface-light rounded-lg">
                    <p className="font-body text-lg font-extrabold text-cyan font-tabular">${p.revenue}B</p>
                    <p className="font-body text-[10px] text-gray-muted uppercase mt-0.5">Revenue</p>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="font-body text-[10px] text-gray-muted uppercase mb-2">Top Games</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.topGames.map(g => (
                      <span key={g} className="px-2 py-1 bg-white/5 rounded font-body text-[11px] text-gray-text">{g}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-surface rounded-xl border border-white/5 overflow-hidden">
          <div className="px-6 py-4 border-b border-white/5">
            <h2 className="font-body text-lg font-bold text-white">Head-to-Head Comparison</h2>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-6 py-3 font-body text-[10px] font-semibold text-gray-muted uppercase tracking-wider">Metric</th>
                <th className="text-center px-6 py-3 font-body text-[10px] font-semibold uppercase tracking-wider" style={{ color: platforms[0].color }}>Xbox</th>
                <th className="text-center px-6 py-3 font-body text-[10px] font-semibold uppercase tracking-wider" style={{ color: platforms[1].color }}>PlayStation</th>
              </tr>
            </thead>
            <tbody>
              {[
                { metric: 'Console Units Sold', xbox: '28M', ps: '55M', winner: 'ps' },
                { metric: 'Active Users', xbox: '120M', ps: '118M', winner: 'xbox' },
                { metric: 'Annual Revenue', xbox: '$15.6B', ps: '$26.4B', winner: 'ps' },
                { metric: 'Market Share', xbox: '22%', ps: '37%', winner: 'ps' },
                { metric: 'Subscription Service', xbox: 'Game Pass (34M)', ps: 'PS Plus (47M)', winner: 'ps' },
                { metric: 'Cloud Gaming', xbox: 'xCloud', ps: 'PS Remote Play', winner: 'xbox' },
                { metric: 'Backwards Compatibility', xbox: 'Full (OG-Xbox)', ps: 'PS4 only', winner: 'xbox' },
                { metric: 'Day-One Game Pass', xbox: 'Yes', ps: 'No', winner: 'xbox' },
              ].map(row => (
                <tr key={row.metric} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-3 font-body text-sm text-white">{row.metric}</td>
                  <td className="px-6 py-3 text-center">
                    <span className={`inline-flex items-center gap-1 font-body text-sm font-medium ${row.winner === 'xbox' ? 'text-green' : 'text-gray-text'}`}>
                      {row.xbox} {row.winner === 'xbox' && <Check size={14} />}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-center">
                    <span className={`inline-flex items-center gap-1 font-body text-sm font-medium ${row.winner === 'ps' ? 'text-green' : 'text-gray-text'}`}>
                      {row.ps} {row.winner === 'ps' && <Check size={14} />}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
