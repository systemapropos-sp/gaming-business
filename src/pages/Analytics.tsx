import { useRef, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement,
  Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { TrendingUp, BarChart3, PieChart, Activity } from 'lucide-react';
import { yearlyRevenue, topPublishers, genreBreakdown, games } from '@/data/gamingData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const chartColors = {
  cyan: '#00D4FF',
  cyanAlpha: 'rgba(0, 212, 255, 0.15)',
  purple: '#8B5CF6',
  purpleAlpha: 'rgba(139, 92, 246, 0.15)',
  green: '#10B981',
  greenAlpha: 'rgba(16, 185, 129, 0.15)',
  orange: '#F97316',
  red: '#EF4444',
  grid: 'rgba(255, 255, 255, 0.06)',
  text: '#9CA3AF',
};

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { labels: { color: chartColors.text, font: { family: 'Inter', size: 11 } } },
  },
  scales: {
    x: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text, font: { family: 'Inter', size: 10 } } },
    y: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text, font: { family: 'Inter', size: 10 } } },
  },
};

const pieOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'right' as const, labels: { color: chartColors.text, font: { family: 'Inter', size: 11 } } },
  },
};

export default function Analytics() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.chart-card', { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      });
    });
    return () => ctx.revert();
  }, []);

  // Market Growth Chart
  const marketGrowthData = {
    labels: yearlyRevenue.map(d => d.year),
    datasets: [
      { label: 'Console', data: yearlyRevenue.map(d => d.console), backgroundColor: chartColors.cyan, borderRadius: 4 },
      { label: 'PC', data: yearlyRevenue.map(d => d.pc), backgroundColor: chartColors.purple, borderRadius: 4 },
      { label: 'Mobile', data: yearlyRevenue.map(d => d.mobile), backgroundColor: chartColors.green, borderRadius: 4 },
    ],
  };

  // Game Revenue Trend
  const revenueTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: games.slice(0, 3).map((game, i) => ({
      label: game.name.split(':')[0],
      data: game.monthlyRevenue || [],
      borderColor: [chartColors.cyan, chartColors.purple, chartColors.green][i],
      backgroundColor: [chartColors.cyanAlpha, chartColors.purpleAlpha, chartColors.greenAlpha][i],
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 6,
    })),
  };

  // Publisher Revenue
  const publisherData = {
    labels: topPublishers.map(p => p.name),
    datasets: [{
      data: topPublishers.map(p => p.revenue),
      backgroundColor: [chartColors.cyan, chartColors.purple, chartColors.green, chartColors.orange, '#EC4899', '#14B8A6', '#F59E0B', '#6366F1'],
      borderWidth: 0,
    }],
  };

  // Genre Breakdown
  const genreData = {
    labels: genreBreakdown.map(g => g.genre),
    datasets: [{
      data: genreBreakdown.map(g => g.share),
      backgroundColor: [chartColors.cyan, chartColors.purple, chartColors.green, chartColors.orange, chartColors.red, '#EC4899', '#14B8A6', '#6366F1'],
      borderWidth: 0,
    }],
  };

  return (
    <main className="bg-bg pt-24 pb-16 min-h-screen" ref={sectionRef}>
      <div className="section-container">
        <div className="mb-10">
          <span className="label-text text-cyan block mb-2">Deep Dive</span>
          <h1 className="font-body text-4xl md:text-5xl font-extrabold text-white">Analytics Dashboard</h1>
          <p className="font-body text-sm text-gray-text mt-2 max-w-xl">
            Interactive charts and data visualizations for the gaming industry. All figures in USD billions unless noted.
          </p>
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-5">
          {/* Market Growth */}
          <div className="chart-card bg-surface rounded-xl border border-white/5 p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 size={18} className="text-cyan" />
              <h2 className="font-body text-sm font-bold text-white">Market Growth by Segment ($B)</h2>
            </div>
            <div className="h-64">
              <Bar data={marketGrowthData} options={commonOptions} />
            </div>
          </div>

          {/* Monthly Revenue Trends */}
          <div className="chart-card bg-surface rounded-xl border border-white/5 p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={18} className="text-purple" />
              <h2 className="font-body text-sm font-bold text-white">Monthly Revenue Trends ($M)</h2>
            </div>
            <div className="h-64">
              <Line data={revenueTrendData} options={{ ...commonOptions, scales: { ...commonOptions.scales, y: { ...commonOptions.scales?.y, beginAtZero: true } } }} />
            </div>
          </div>

          {/* Publisher Revenue */}
          <div className="chart-card bg-surface rounded-xl border border-white/5 p-5">
            <div className="flex items-center gap-2 mb-4">
              <PieChart size={18} className="text-green" />
              <h2 className="font-body text-sm font-bold text-white">Publisher Revenue Share ($B)</h2>
            </div>
            <div className="h-64">
              <Doughnut data={publisherData} options={pieOptions} />
            </div>
          </div>

          {/* Genre Breakdown */}
          <div className="chart-card bg-surface rounded-xl border border-white/5 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Activity size={18} className="text-orange" />
              <h2 className="font-body text-sm font-bold text-white">Genre Market Share (%)</h2>
            </div>
            <div className="h-64">
              <Doughnut data={genreData} options={pieOptions} />
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          {[
            { label: 'Mobile Dominance', value: '49%', desc: 'Mobile gaming generates nearly half of all gaming revenue globally, driven by emerging markets.' },
            { label: 'Console Recovery', value: '+3.2%', desc: 'Post-pandemic console sales stabilized with PS5 and Xbox Series X|S supply catching up to demand.' },
            { label: 'Live Service', value: '$15B+', desc: 'Games-as-a-service models (Fortnite, COD) now account for over $15B in annual recurring revenue.' },
          ].map(insight => (
            <div key={insight.label} className="chart-card p-5 bg-surface rounded-xl border border-white/5">
              <p className="font-body text-[10px] text-gray-muted uppercase tracking-wider">{insight.label}</p>
              <p className="font-body text-2xl font-extrabold text-cyan mt-1">{insight.value}</p>
              <p className="font-body text-xs text-gray-text mt-2 leading-relaxed">{insight.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
