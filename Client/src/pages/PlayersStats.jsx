import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Search, Filter, ChevronRight, ChevronLeft, 
  Trophy, TrendingUp, TrendingDown, MoreVertical, 
  Shield, User, Crosshair,
  ArrowLeft
} from "lucide-react";
import bg from "../assets/screen1.png";
import { leaderboard } from "../services/players.data.js";

const GLASS = {
  background: "rgba(10,12,26,0.72)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.07)",
};

const PlayersStats = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPlayers = leaderboard.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.team.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Helper to calculate win rate
  const getWinRate = (wins, losses) => {
    const total = wins + losses;
    if (total === 0) return 0;
    return Math.round((wins / total) * 100);
  };

  return (
    <div className="px-4 sm:px-6 pb-10 pt-4 min-h-screen relative">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          alt="Background"
          className="w-screen h-screen object-cover opacity-50 mix-blend-luminosity"
          src={bg}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-transparent to-black/80" />
      </div>

      <div className="relative z-10 space-y-6">
        
        {/* Header & Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight" style={{ fontFamily: "Metrophobic" }}>
              Player Statistics
            </h1>
            <p className="text-sm text-white/50 mt-1" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              Monitor player performance, global rankings, and win rates.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-purple-600 hover:bg-purple-500 transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)]"
              style={{ fontFamily: "Rajdhani, sans-serif", letterSpacing: "0.03em" }}
            >
              <Shield className="size-4" />
              Manage Bans
            </button>
          </div>
        </div>

         <Link
        to="/organizer-home"
        className="inline-flex items-center gap-2 px-6 rounded-xl text-sm font-semibold text-white bg-black transition-all"
        style={{
          fontFamily: "Rajdhani, sans-serif",
        }}
      >
        <ArrowLeft className="size-4" />
        Back to Home
      </Link>

        {/* Global Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl p-5 relative overflow-hidden" style={GLASS}>
             <div className="absolute top-0 right-0 p-4 opacity-10"><User className="size-16 text-cyan-400"/></div>
             <p className="text-xs text-white/40 font-mono mb-1">TOTAL PLAYERS</p>
             <p className="text-3xl font-bold text-white" style={{ fontFamily: "Metrophobic" }}>24,592</p>
             <p className="text-xs text-green-400 mt-2 font-bold font-mono">+124 this week</p>
          </div>
          <div className="rounded-2xl p-5 relative overflow-hidden" style={GLASS}>
             <div className="absolute top-0 right-0 p-4 opacity-10"><Crosshair className="size-16 text-purple-400"/></div>
             <p className="text-xs text-white/40 font-mono mb-1">MATCHES PLAYED</p>
             <p className="text-3xl font-bold text-white" style={{ fontFamily: "Metrophobic" }}>142,840</p>
             <p className="text-xs text-green-400 mt-2 font-bold font-mono">+1.2k today</p>
          </div>
          <div className="rounded-2xl p-5 relative overflow-hidden" style={GLASS}>
             <div className="absolute top-0 right-0 p-4 opacity-10"><Trophy className="size-16 text-amber-400"/></div>
             <p className="text-xs text-white/40 font-mono mb-1">TOP TEAM</p>
             <p className="text-3xl font-bold text-white" style={{ fontFamily: "Metrophobic" }}>Team Liquid</p>
             <p className="text-xs text-amber-400 mt-2 font-bold font-mono">Current Reigning Champ</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl p-4" style={GLASS}>
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/40" />
            <input
              type="text"
              placeholder="Search players or teams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/40 outline-none transition-all focus:border-cyan-500 focus:bg-white/10"
              style={{ fontFamily: "Inter, sans-serif" }}
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white/70 hover:text-white hover:bg-white/10 transition-all">
              <Filter className="size-4" />
              More Filters
            </button>
          </div>
        </div>

        {/* Player Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPlayers.map((player) => {
            const winRate = getWinRate(player.wins, player.losses);
            const isTop3 = player.rank <= 3;

            return (
              <div 
                key={player.id} 
                className="group relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/10"
                style={GLASS}
              >
                {/* Banner / Header */}
                <div className={`h-24 w-full relative ${isTop3 ? 'bg-gradient-to-r from-purple-900/40 to-cyan-900/40' : 'bg-white/5'}`}>
                   {/* Rank Badge */}
                   <div className="absolute top-3 left-3">
                     <div className={`size-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                        player.rank === 1 ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 shadow-[0_0_10px_rgba(234,179,8,0.2)]' :
                        player.rank === 2 ? 'bg-gray-300/20 text-gray-300 border border-gray-300/30' :
                        player.rank === 3 ? 'bg-amber-700/20 text-amber-500 border border-amber-700/30' :
                        'bg-black/40 text-white/50 border border-white/10 backdrop-blur-md'
                      }`} style={{ fontFamily: "Metrophobic" }}>
                        #{player.rank}
                      </div>
                   </div>
                   <div className="absolute top-3 right-3">
                     <button className="p-1.5 rounded-lg bg-black/40 backdrop-blur-md text-white/50 hover:text-white transition-colors border border-white/10">
                       <MoreVertical className="size-4" />
                     </button>
                   </div>
                </div>

                {/* Avatar */}
                <div className="px-5 relative flex justify-center -mt-12 mb-3">
                  <div className="size-24 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-500 p-1 shadow-xl shadow-black/60">
                    <img 
                      src={`https://api.dicebear.com/7.x/bottts/svg?seed=${player.name}&backgroundColor=0a0c1a`}
                      alt={player.name}
                      className="w-full h-full rounded-full bg-[#0a0c1a] border-[3px] border-[#0a0c1a] object-cover"
                    />
                  </div>
                </div>

                {/* Player Info */}
                <div className="px-5 pb-5 flex-1 flex flex-col text-center">
                  <h3 className="text-xl font-bold text-white leading-tight" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                    {player.name}
                  </h3>
                  <div className="flex items-center justify-center gap-2 mt-2 mb-5">
                    <span className="px-3 py-1 rounded-md text-xs font-semibold bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.1)]" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                      {player.team}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                     <div className="bg-white/5 rounded-xl p-3 border border-white/5 transition-colors group-hover:bg-white/10">
                        <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1" style={{ fontFamily: "Rajdhani, sans-serif" }}>Score</p>
                        <p className="text-lg font-bold text-white" style={{ fontFamily: "Metrophobic" }}>{player.points.toLocaleString()}</p>
                     </div>
                     <div className="bg-white/5 rounded-xl p-3 border border-white/5 transition-colors group-hover:bg-white/10">
                        <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1" style={{ fontFamily: "Rajdhani, sans-serif" }}>W/L</p>
                        <div className="flex items-center justify-center gap-1 text-base font-mono font-bold">
                          <span className="text-green-400">{player.wins}W</span>
                          <span className="text-white/20">-</span>
                          <span className="text-red-400">{player.losses}L</span>
                        </div>
                     </div>
                  </div>

                  <div className="mt-auto">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[10px] text-white/40 uppercase tracking-wider" style={{ fontFamily: "Rajdhani, sans-serif" }}>Win Rate</span>
                      <span className="text-xs font-bold text-white" style={{ fontFamily: "Metrophobic" }}>{winRate}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${winRate >= 60 ? 'bg-green-500' : winRate >= 45 ? 'bg-amber-400' : 'bg-red-500'}`}
                        style={{ width: `${winRate}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredPlayers.length === 0 && (
            <div className="col-span-full py-20 text-center rounded-2xl border border-dashed border-white/10" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <User className="size-12 text-white/20 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Metrophobic' }}>No players found</h3>
              <p className="text-sm text-white/40" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Adjust your search terms to find players.</p>
            </div>
          )}
        </div>
          
          {/* Pagination */}
          <div className="p-4 border-t border-white/10 flex items-center justify-between bg-black/20">
            <p className="text-xs text-white/40 font-mono">Showing <span className="text-white/80">{filteredPlayers.length}</span> results</p>
            <div className="flex items-center gap-2">
              <button className="p-1.5 rounded-md bg-white/5 text-white/40 hover:text-white hover:bg-white/10 border border-white/10 transition-colors disabled:opacity-50" disabled>
                <ChevronLeft className="size-4" />
              </button>
              <button className="p-1.5 rounded-md bg-white/5 text-white/40 hover:text-white hover:bg-white/10 border border-white/10 transition-colors">
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
  );
};

export default PlayersStats;
