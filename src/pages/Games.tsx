import { Star, Users, DollarSign } from 'lucide-react';
import { games } from '@/data/gamingData';

export default function Games() {
  return (
    <main className="bg-bg pt-24 pb-16 min-h-screen">
      <div className="section-container">
        {/* Header */}
        <div className="mb-10">
          <span className="label-text text-cyan block mb-2">Database</span>
          <h1 className="font-body text-4xl md:text-5xl font-extrabold text-white">Game Index</h1>
          <p className="font-body text-sm text-gray-text mt-2 max-w-xl">
            Revenue and player data for the biggest titles in the industry. Updated quarterly with verified financial reports.
          </p>
        </div>

        {/* Games Table */}
        <div className="bg-surface rounded-xl border border-white/5 overflow-hidden">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-[1fr_120px_100px_120px_120px_80px] gap-4 px-6 py-3 border-b border-white/5 bg-surface-light">
            <span className="font-body text-[10px] font-semibold text-gray-muted uppercase tracking-wider">Game</span>
            <span className="font-body text-[10px] font-semibold text-gray-muted uppercase tracking-wider text-center">Publisher</span>
            <span className="font-body text-[10px] font-semibold text-gray-muted uppercase tracking-wider text-center">Genre</span>
            <span className="font-body text-[10px] font-semibold text-gray-muted uppercase tracking-wider text-right">Revenue</span>
            <span className="font-body text-[10px] font-semibold text-gray-muted uppercase tracking-wider text-right">Players</span>
            <span className="font-body text-[10px] font-semibold text-gray-muted uppercase tracking-wider text-center">Rating</span>
          </div>

          {/* Rows */}
          {games.map(game => (
            <div key={game.id} className="grid md:grid-cols-[1fr_120px_100px_120px_120px_80px] gap-4 px-6 py-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors items-center">
              {/* Game */}
              <div className="flex items-center gap-3 col-span-2 md:col-span-1">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface-light flex-shrink-0">
                  <img src={game.image} alt={game.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-body text-sm font-bold text-white">{game.name}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-body text-[10px] text-gray-muted">{game.releaseYear}</span>
                    <span className="text-gray-700">|</span>
                    <div className="flex gap-1">
                      {game.platforms.slice(0, 3).map(p => (
                        <span key={p} className="font-body text-[9px] text-gray-muted bg-white/5 px-1.5 py-0.5 rounded">{p}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Publisher */}
              <div className="hidden md:flex items-center justify-center">
                <span className="font-body text-xs text-gray-text">{game.publisher.split('/')[0].trim()}</span>
              </div>

              {/* Genre */}
              <div className="hidden md:flex items-center justify-center">
                <span className="px-2.5 py-1 bg-cyan/10 rounded-full font-body text-[10px] font-semibold text-cyan">{game.genre}</span>
              </div>

              {/* Revenue */}
              <div className="flex md:justify-end items-center gap-1.5">
                <DollarSign size={14} className="text-green hidden sm:block" />
                <span className="font-body text-sm font-bold text-green font-tabular">${game.revenue}B</span>
              </div>

              {/* Players */}
              <div className="hidden md:flex justify-end items-center gap-1.5">
                <Users size={14} className="text-gray-muted" />
                <span className="font-body text-sm font-bold text-white font-tabular">{game.players}M</span>
              </div>

              {/* Rating */}
              <div className="flex md:justify-center items-center gap-1">
                <Star size={14} className="text-orange fill-orange" />
                <span className="font-body text-sm font-bold text-white">{game.rating}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Game Cards Mobile */}
        <div className="md:hidden mt-6 grid gap-4">
          {games.map(game => (
            <div key={game.id} className="bg-surface rounded-xl border border-white/5 p-4">
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-light flex-shrink-0">
                  <img src={game.image} alt={game.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-body text-sm font-bold text-white">{game.name}</h3>
                  <p className="font-body text-[11px] text-gray-muted mt-0.5">{game.publisher}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="font-body text-xs font-bold text-green font-tabular">${game.revenue}B</span>
                    <span className="font-body text-xs text-gray-muted font-tabular">{game.players}M players</span>
                    <span className="flex items-center gap-0.5"><Star size={12} className="text-orange fill-orange" /><span className="font-body text-xs font-bold text-white">{game.rating}</span></span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
