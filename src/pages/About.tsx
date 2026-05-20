import { BarChart3, Database, Globe, Zap } from 'lucide-react';

const features = [
  { icon: Database, title: 'Verified Data', desc: 'All figures sourced from public financial reports, earnings calls, and trusted industry analysts like Newzoo, Sensor Tower, and Statista.' },
  { icon: Globe, title: 'Global Coverage', desc: 'Market data spanning North America, Europe, Asia-Pacific, and emerging markets. Regional breakdowns where available.' },
  { icon: Zap, title: 'Real-Time Updates', desc: 'Quarterly refresh cycle ensures data stays current. Major announcements and earnings updates are reflected within 48 hours.' },
  { icon: BarChart3, title: 'Interactive Analytics', desc: 'Visualize trends with interactive charts. Compare platforms, track game performance, and understand market dynamics.' },
];

export default function About() {
  return (
    <main className="bg-bg pt-24 min-h-screen">
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[320px] overflow-hidden">
        <img src="/images/analytics-office.jpg" alt="Analytics" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span className="label-text text-cyan block mb-3">About Us</span>
            <h1 className="font-body text-4xl md:text-6xl font-extrabold text-white">Gaming Intelligence,<br /><span className="text-cyan">Delivered</span></h1>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="section-container max-w-3xl mx-auto text-center">
          <h2 className="font-body text-2xl md:text-3xl font-bold text-white">Our Mission</h2>
          <p className="font-body text-sm text-gray-text mt-4 leading-relaxed">
            GameMetrics was built to democratize access to gaming industry data. Whether you are an investor evaluating publishers, 
            a developer understanding the competitive landscape, or a researcher tracking market trends — we provide the data you need 
            to make informed decisions.
          </p>
          <p className="font-body text-sm text-gray-text mt-3 leading-relaxed">
            The gaming industry moves fast. $187.7 billion in annual revenue, 3.38 billion active players, and new titles generating 
            billions within weeks of launch. We cut through the noise to give you actionable intelligence.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 border-t border-white/5">
        <div className="section-container">
          <h2 className="font-body text-2xl font-bold text-white text-center mb-8">Why GameMetrics</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(f => (
              <div key={f.title} className="p-5 bg-surface rounded-xl border border-white/5 text-center">
                <f.icon size={24} className="text-cyan mx-auto mb-3" strokeWidth={1.5} />
                <h3 className="font-body text-sm font-bold text-white mb-1">{f.title}</h3>
                <p className="font-body text-xs text-gray-text leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-t border-white/5">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { number: '50+', label: 'Games Tracked' },
              { number: '6', label: 'Platforms' },
              { number: '8', label: 'Top Publishers' },
              { number: '6Y', label: 'Historical Data' },
            ].map(stat => (
              <div key={stat.label}>
                <p className="font-body text-3xl md:text-4xl font-extrabold text-cyan">{stat.number}</p>
                <p className="font-body text-[11px] text-gray-muted uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
