import { useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { Crown, Medal } from "lucide-react";
import { leaderboard } from "../services/players.data.js";

const GLASS = {
  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.1)",
};

function calculateWinRate(wins = 0, losses = 0) {
  const total = (wins || 0) + (losses || 0);
  return total > 0 ? ((wins / total) * 100).toFixed(1) : "0.0";
}

const LeaderBoards = () => {
  const [sortBy, setSortBy] = useState("points"); // "points" | "wins" | "winRate"

  const sortedLeaderboard = [...leaderboard].sort((a, b) => {
    if (sortBy === "wins") {
      return (b.wins || 0) - (a.wins || 0);
    }
    if (sortBy === "winRate") {
      const rateA = (a.wins || 0) / ((a.wins || 0) + (a.losses || 0) || 1);
      const rateB = (b.wins || 0) / ((b.wins || 0) + (b.losses || 0) || 1);
      return rateB - rateA;
    }
    return (b.points || 0) - (a.points || 0);
  });

  const istTeam = leaderboard.find((l) => String(l.id) === "1") || leaderboard[0] || {};
  const secTeam = leaderboard.find((l) => String(l.id) === "2") || leaderboard[1] || {};
  const thirdTeam = leaderboard.find((l) => String(l.id) === "3") || leaderboard[2] || {};

  const mostPointsPlayer = [...leaderboard].sort((a, b) => (b.points || 0) - (a.points || 0))[0] || leaderboard[0];
  const mostWinsPlayer = [...leaderboard].sort((a, b) => (b.wins || 0) - (a.wins || 0))[0] || leaderboard[0];
  const bestWinRatePlayer = [...leaderboard].sort((a, b) => {
    const rateA = (a.wins || 0) / ((a.wins || 0) + (a.losses || 0) || 1);
    const rateB = (b.wins || 0) / ((b.wins || 0) + (b.losses || 0) || 1);
    return rateB - rateA;
  })[0] || leaderboard[0];

  return (
    <div
      style={{ fontFamily: "Metrophobic" }}
      className="antialiased text-white min-h-screen flex flex-col font-body-md text-body-md relative overflow-x-hidden bg-background"
    >
      <Header />

      <main className="grow mx-auto px-4 py-12 sm:px-6 lg:px-8 w-full">
        <h1 className="lg:text-5xl md:text-4xl text-3xl font-bold pt-12 text-center md:text-left">
          Global Leaderboard
        </h1>
        <p className="text-gray-400 text-sm md:text-base pt-2 text-center md:text-left">
          Top players competing across all tournaments
        </p>

        {/* Podium */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 items-end">
          {/* 2nd place */}
          <div className="w-80 rounded-2xl p-6 mb-2" style={GLASS}>
            <div className="flex flex-col gap-3 items-center text-center">
              <Medal className="text-slate-300" size={40} />
              <h2 className="px-4 py-1 rounded-full text-xs font-bold border border-white/20 bg-white/5">
                2nd Place
              </h2>
              <h4 className="text-xl font-bold">{secTeam.name}</h4>
              <p className="text-xs text-cyan-400 font-semibold uppercase">{secTeam.team}</p>

              <div className="flex flex-col w-full text-xs gap-2 pt-2 border-t border-white/10 mt-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Points</span>
                  <span className="font-bold">{secTeam.points?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Wins</span>
                  <span className="font-bold">{secTeam.wins}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Win Rate</span>
                  <span className="font-bold">{calculateWinRate(secTeam.wins, secTeam.losses)}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* 1st place */}
          <div
            className="w-84 rounded-2xl p-6 shadow-[0_0_30px_rgba(6,182,212,0.4)] border border-cyan-400/40 relative"
            style={{ ...GLASS, background: "rgba(6,182,212,0.08)" }}
          >
            <div className="flex flex-col gap-3 items-center text-center">
              <Crown className="text-amber-400" size={48} />
              <h2 className="px-4 py-1 rounded-full text-xs font-bold border border-cyan-400/50 bg-cyan-500/20 text-cyan-300">
                1st Champion
              </h2>
              <h4 className="text-2xl font-bold text-white">{istTeam.name}</h4>
              <p className="text-xs text-amber-400 font-semibold uppercase">{istTeam.team}</p>

              <div className="flex flex-col w-full text-xs gap-2 pt-2 border-t border-white/10 mt-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Points</span>
                  <span className="font-bold text-cyan-300">{istTeam.points?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Wins</span>
                  <span className="font-bold">{istTeam.wins}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Win Rate</span>
                  <span className="font-bold">{calculateWinRate(istTeam.wins, istTeam.losses)}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3rd place */}
          <div className="w-80 rounded-2xl p-6 mb-2" style={GLASS}>
            <div className="flex flex-col gap-3 items-center text-center">
              <Medal className="text-amber-600" size={40} />
              <h2 className="px-4 py-1 rounded-full text-xs font-bold border border-white/20 bg-white/5">
                3rd Place
              </h2>
              <h4 className="text-xl font-bold">{thirdTeam.name}</h4>
              <p className="text-xs text-purple-400 font-semibold uppercase">{thirdTeam.team}</p>

              <div className="flex flex-col w-full text-xs gap-2 pt-2 border-t border-white/10 mt-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Points</span>
                  <span className="font-bold">{thirdTeam.points?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Wins</span>
                  <span className="font-bold">{thirdTeam.wins}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Win Rate</span>
                  <span className="font-bold">{calculateWinRate(thirdTeam.wins, thirdTeam.losses)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12 mb-10">
          {[
            {
              title: "Most Points",
              name: mostPointsPlayer.name,
              team: mostPointsPlayer.team,
              value: mostPointsPlayer.points?.toLocaleString(),
              unit: "pts",
              color: "#f59e0b",
            },
            {
              title: "Most Wins",
              name: mostWinsPlayer.name,
              team: mostWinsPlayer.team,
              value: mostWinsPlayer.wins,
              unit: "wins",
              color: "#34d399",
            },
            {
              title: "Best Win Rate",
              name: bestWinRatePlayer.name,
              team: bestWinRatePlayer.team,
              value: `${calculateWinRate(bestWinRatePlayer.wins, bestWinRatePlayer.losses)}%`,
              unit: "rate",
              color: "#a78bfa",
            },
          ].map((card) => (
            <div key={card.title} className="rounded-xl p-5" style={GLASS}>
              <p className="text-xs text-white/40 uppercase tracking-wider mb-2">
                {card.title}
              </p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-bold text-white text-lg">{card.name}</p>
                  <p className="text-xs text-white/50">{card.team}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold" style={{ color: card.color }}>
                    {card.value}
                  </p>
                  <p className="text-xs text-white/40">{card.unit}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rankings Header & Sort */}
        <div className="flex flex-col sm:flex-row rounded-t-2xl items-start sm:items-center justify-between p-5 gap-4" style={GLASS}>
          <h2 className="text-2xl font-bold text-white">Full Rankings</h2>
          <div className="flex gap-2 p-1.5 rounded-xl border border-white/10 bg-black/40">
            <button
              onClick={() => setSortBy("points")}
              className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all ${
                sortBy === "points"
                  ? "bg-cyan-500 text-slate-950 shadow"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Points
            </button>
            <button
              onClick={() => setSortBy("wins")}
              className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all ${
                sortBy === "wins"
                  ? "bg-cyan-500 text-slate-950 shadow"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Wins
            </button>
            <button
              onClick={() => setSortBy("winRate")}
              className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all ${
                sortBy === "winRate"
                  ? "bg-cyan-500 text-slate-950 shadow"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Win Rate
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-b-2xl mb-16 border-x border-b border-white/10" style={GLASS}>
          <div className="min-w-[640px]">
            <div className="grid grid-cols-7 font-bold text-xs uppercase text-white/50 px-6 py-3.5 border-b border-white/10 bg-white/5">
              <div className="text-left">Rank</div>
              <div className="text-left col-span-2">Player / Team</div>
              <div className="text-center">Points</div>
              <div className="text-center">Wins</div>
              <div className="text-center">Losses</div>
              <div className="text-center">Win Rate</div>
            </div>

            {sortedLeaderboard.map((lb, index) => (
              <div
                key={lb.id || index}
                className="grid grid-cols-7 text-sm font-medium px-6 py-3.5 items-center border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <div className="font-bold text-cyan-400">#{index + 1}</div>
                <div className="col-span-2">
                  <p className="font-bold text-white truncate">{lb.name}</p>
                  <p className="text-xs text-white/40 truncate">{lb.team}</p>
                </div>
                <div className="text-center text-white/90">{lb.points?.toLocaleString()}</div>
                <div className="text-center text-emerald-400 font-semibold">{lb.wins}</div>
                <div className="text-center text-red-400 font-semibold">{lb.losses}</div>
                <div className="text-center font-bold text-purple-300">
                  {calculateWinRate(lb.wins, lb.losses)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LeaderBoards;
