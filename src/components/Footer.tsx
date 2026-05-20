import { Link } from 'react-router-dom';
import { BarChart3 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/5">
      <div className="section-container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <BarChart3 size={18} className="text-cyan" strokeWidth={2.5} />
              <span className="font-body text-sm font-bold text-white">Game<span className="text-cyan">Metrics</span></span>
            </Link>
            <p className="font-body text-xs text-gray-muted leading-relaxed">
              Gaming business intelligence platform. Real data, real insights, real decisions.
            </p>
          </div>
          <div>
            <h4 className="label-text text-gray-text mb-3">Platform</h4>
            <ul className="space-y-2">
              {['Dashboard', 'Games', 'Platforms', 'Analytics'].map(item => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase()}`} className="font-body text-xs text-gray-muted hover:text-cyan transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="label-text text-gray-text mb-3">Company</h4>
            <ul className="space-y-2">
              {['About', 'Contact', 'Careers'].map(item => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase()}`} className="font-body text-xs text-gray-muted hover:text-cyan transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="label-text text-gray-text mb-3">Data Sources</h4>
            <ul className="space-y-2">
              {['Newzoo', 'Statista', 'Sensor Tower', 'NPD'].map(item => (
                <li key={item}>
                  <span className="font-body text-xs text-gray-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="section-container py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-[11px] text-gray-muted">&copy; 2025 GameMetrics. All data for informational purposes.</p>
          <p className="font-body text-[11px] text-gray-muted">Data sourced from public industry reports.</p>
        </div>
      </div>
    </footer>
  );
}
