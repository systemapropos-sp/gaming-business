import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Gamepad2, DollarSign, ArrowRight, Activity } from 'lucide-react';
import { marketStats, games } from '@/data/gamingData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-anim', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 });
      gsap.fromTo('.stat-card', { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: '.stats-section', start: 'top 85%' }
      });
      gsap.fromTo('.game-card', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.games-section', start: 'top 85%' }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <main>
      {/* Hero */}
      <section ref={heroRef} className="relative w-full min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-gaming.jpg" alt="Gaming" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/50" />
        </div>
        <div className="relative z-10 section-container w-full py-28">
          <div className="max-w-2xl">
            <div className="hero-anim inline-flex items-center gap-2 px-3 py-1.5 bg-cyan/10 border border-cyan/30 rounded-full mb-6">
              <Activity size={14} className="text-cyan" />
              <span className="font-body text-[11px] font-semibold uppercase tracking-wider text-cyan">Live Market Data 2025</span>
            </div>
            <h1 className="hero-anim font-body text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Gaming Industry<br />
              <span className="text-cyan">Intelligence</span>
            </h1>
            <p className="hero-anim font-body text-base text-gray-text mt-5 max-w-lg leading-relaxed">
              Real-time data, revenue analytics, and market insights for the $187.7 billion gaming industry. Track games, platforms, and trends.
            </p>
            <div className="hero-anim flex flex-wrap gap-3 mt-8">
              <Link to="/games" className="inline-flex items-center gap-2 px-6 py-3 bg-cyan text-bg font-body text-sm font-bold rounded-lg hover:bg-cyan-dark transition-colors">
                Explore Games <ArrowRight size={16} />
              </Link>
              <Link to="/analytics" className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white font-body text-sm font-medium rounded-lg hover:bg-white/5 transition-colors">
                View Analytics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="stats-section py-12 -mt-10 relative z-20">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {marketStats.map((stat, i) => (
              <div key={i} className="stat-card p-4 bg-surface rounded-xl border border-white/5 card-glow transition-all">
                <p className="font-body text-[10px] text-gray-muted uppercase tracking-wider">{stat.label}</p>
                <p className="font-body text-xl font-extrabold text-white mt-1 font-tabular">{stat.value}</p>
                <p className="font-body text-[11px] font-medium text-green mt-0.5">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="games-section py-16">
        <div className="section-container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="label-text text-cyan block mb-2">Top Performers</span>
              <h2 className="font-body text-3xl font-bold text-white">Featured Games</h2>
            </div>
            <Link to="/games" className="hidden sm:inline-flex items-center gap-1 font-body text-[13px] font-medium text-gray-text hover:text-cyan transition-colors">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {games.slice(0, 3).map(game => (
              <Link to={`/games`} key={game.id} className="game-card group bg-surface rounded-xl border border-white/5 card-glow overflow-hidden transition-all">
                <div className="relative aspect-video overflow-hidden">
                  <img src={game.image} alt={game.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-white/10 backdrop-blur rounded text-[10px] font-semibold text-white uppercase">{game.genre}</span>
                    <span className="font-body text-xs font-bold text-cyan">{game.rating}/10</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-body text-sm font-bold text-white group-hover:text-cyan transition-colors">{game.name}</h3>
                  <p className="font-body text-xs text-gray-muted mt-1">{game.publisher}</p>
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/5">
                    <div>
                      <p className="font-body text-[10px] text-gray-muted uppercase">Revenue</p>
                      <p className="font-body text-sm font-bold text-green font-tabular">${game.revenue}B</p>
                    </div>
                    <div>
                      <p className="font-body text-[10px] text-gray-muted uppercase">Players</p>
                      <p className="font-body text-sm font-bold text-white font-tabular">{game.players}M</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 border-t border-white/5">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Gamepad2, title: 'Game Database', desc: 'Revenue, players, and ratings for top titles', link: '/games', color: 'cyan' },
              { icon: TrendingUp, title: 'Platform Wars', desc: 'Xbox vs PlayStation market analysis', link: '/platforms', color: 'purple' },
              { icon: DollarSign, title: 'Revenue Analytics', desc: 'Industry trends and financial breakdowns', link: '/analytics', color: 'green' },
            ].map(item => (
              <Link key={item.title} to={item.link} className={`group p-6 bg-surface rounded-xl border border-white/5 hover:border-${item.color}/30 transition-all`}>
                <item.icon size={24} className={`text-${item.color} mb-3`} strokeWidth={1.5} />
                <h3 className="font-body text-base font-bold text-white group-hover:text-cyan transition-colors">{item.title}</h3>
                <p className="font-body text-xs text-gray-muted mt-1">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
