import React from "react";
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

function calculateWinRate(wins, losses) {
  const total = wins + losses;
  return total > 0 ? ((wins / total) * 100).toFixed(1) : '0.0';
}

const LeaderBoards = () => {
  const istTeam = leaderboard.find((l) => l.id === "1") || {};
  const secTeam = leaderboard.find((l) => l.id === "2") || {};
  const thirdTeam = leaderboard.find((l) => l.id === "3") || {};

  return (
    <div
      style={{ fontFamily: "Metrophobic" }}
      className="antialiased text-white min-h-screen flex flex-col font-body-md text-body-md relative overflow-x-hidden bg-background"
    >
      <Header />

      <div className="max-w-364 mx-auto px-4 py-15 sm:px-6 lg:px-8">
        <h1 className=" lg:text-5xl md:text-4xl text-3xl font-semibold pt-15">
          Global Leaderboard
        </h1>
        <h1 className=" lg:text-lg md:text-md text-xs font-semibold pt-8 ml-1">
          Top players competing across all tournaments
        </h1>

        <div className="mt-15 lg:flex justify-center lg:gap-6">
          <div className="w-80 h-80 rounded-xl mb-5" style={GLASS}>
            <div className="flex pt-5 flex-col gap-4 items-center">
              <Medal className="" size={"43px"} />

              <h2
                className="p-1 mx-5 rounded-3xl w-15 text-center"
                style={GLASS}
              >
                {secTeam.rank}nd
              </h2>
              <h4 className="text-xl font-semibold">{secTeam.name}</h4>
              <h6 className=" text-sm font-semibold">{secTeam.team}</h6>

              <div className="flex flex-col w-[80%]">
                <div className="flex justify-between">
                  <div>Points</div>
                  <div>{secTeam.points}</div>
                </div>
                <div className="flex justify-between">
                  <div>Wins</div>
                  <div>{secTeam.wins}</div>
                </div>
                <div className="flex justify-between">
                  <div>Win Rate</div>
                  <div>
                    {Math.round(
                      (secTeam.wins / (secTeam.wins + secTeam.losses)) * 100,
                    )}
                    %
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="w-80 h-80 rounded-xl mb-5 shadow-[0_0_20px_1px_rgba(6,182,212,0.5)]"
            style={GLASS}
          >
            <div className="flex pt-5 flex-col gap-4 items-center">
              <Crown className="" size={"43px"} />

              <h2
                className="p-1 mx-5 rounded-3xl w-15 text-center"
                style={GLASS}
              >
                {istTeam.rank}st
              </h2>
              <h4 className=" text-xl font-semibold">{istTeam.name}</h4>
              <h6 className=" text-sm font-semibold">{istTeam.team}</h6>

              <div className="flex flex-col w-[80%]">
                <div className="flex justify-between">
                  <div>Points</div>
                  <div>{istTeam.points}</div>
                </div>
                <div className="flex justify-between">
                  <div>Wins</div>
                  <div>{istTeam.wins}</div>
                </div>
                <div className="flex justify-between">
                  <div>Win Rate</div>
                  <div>
                    {Math.round(
                      (istTeam.wins / (istTeam.wins + istTeam.losses)) * 100,
                    )}
                    %
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-80 h-80 rounded-xl" style={GLASS}>
            <div className="flex pt-5 flex-col gap-4 items-center">
              <Medal className="" size={"43px"} />

              <h2
                className="p-1 mx-5 rounded-3xl w-15 text-center"
                style={GLASS}
              >
                {thirdTeam.rank}
              </h2>
              <h4 className=" text-xl font-semibold">{thirdTeam.name}</h4>
              <h6 className=" text-sm font-semibold">{thirdTeam.team}</h6>

              <div className="flex flex-col w-[80%]">
                <div className="flex justify-between">
                  <div>Points</div>
                  <div>{thirdTeam.points}</div>
                </div>
                <div className="flex justify-between">
                  <div>Wins</div>
                  <div>{thirdTeam.wins}</div>
                </div>
                <div className="flex justify-between">
                  <div>Win Rate</div>
                  <div>
                    {Math.round(
                      (thirdTeam.wins / (thirdTeam.wins + thirdTeam.losses)) *
                        100,
                    )}
                    %
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className=" mx-10 flex rounded-t-3xl items-center justify-between p-5"
        style={GLASS}
      >
        <h1 className="ml-5 text-2xl font-semibold text-white">Rankings</h1>
        <div
          className="flex gap-5 mr-5 text-white p-3 rounded-2xl px-5 bg-green-500"
          style={GLASS}
        >
          <button className="text-sm p-2 rounded-2xl" style={GLASS}>
            Points
          </button>
          <button className="text-sm p-2 rounded-2xl">Wins</button>
          <button className="text-sm p-2 rounded-2xl">Win Rate</button>
        </div>
      </div>

      <div className="mb-10">
        <div
          className="mx-10 grid grid-cols-7 font-semibold px-5 py-3 text-center"
          style={GLASS}
        >
          <h1 className="text-left">Rank</h1>
          <h1 className="text-left">Player</h1>
          <h1 className="text-left">Team</h1>
          <h1>Points</h1>
          <h1>Wins</h1>
          <h1>Losses</h1>
          <h1>Win Rate</h1>
        </div>

        {leaderboard.map((lb) => (
          <div
            key={lb.id}
            className="mx-10 overflow-x-auto grid grid-cols-7 font-semibold px-5 py-3 text-center items-center"
            style={GLASS}
          >
            <h1 className="text-left">{lb.rank}</h1>
            <h1 className="text-left truncate">{lb.name}</h1>
            <h1 className="text-left truncate">{lb.team}</h1>
            <h1>{lb.points}</h1>
            <h1>{lb.wins}</h1>
            <h1>{lb.losses}</h1>
            <h1>
              {lb.wins + lb.losses > 0
                ? `${((lb.wins / (lb.wins + lb.losses)) * 100).toFixed(1)}%`
                : "0%"}
            </h1>
          </div>
        ))}
      </div>

     <div className="grid grid-cols-1 ml-10 mr-10 mb-20 max-w-364 md:grid-cols-3 gap-5 mt-8">
          {[
            { title: 'Most Points', name: leaderboard[0].name, team: leaderboard[0].team, value: leaderboard[0].points.toLocaleString(), unit: 'pts', color: '#f59e0b' },
            { title: 'Most Wins', name: leaderboard[0].name, team: leaderboard[0].team, value: leaderboard[0].wins, unit: 'wins', color: '#34d399' },
            { title: 'Best Win Rate', name: leaderboard[0].name, team: leaderboard[0].team, value: `${calculateWinRate(leaderboard[0].wins, leaderboard[0].losses)}%`, unit: 'rate', color: '#a78bfa' },
          ].map(card => (
            <div key={card.title} className="rounded-xl p-5" style={GLASS}>
              <p className="text-xs text-white/35 font-['JetBrains_Mono'] uppercase tracking-wider mb-3">{card.title}</p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-bold text-white text-lg" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{card.name}</p>
                  <p className="text-sm text-white/40">{card.team}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold font-['JetBrains_Mono']" style={{ color: card.color }}>{card.value}</p>
                  <p className="text-xs text-white/30">{card.unit}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      <Footer />
    </div>
  );
};

export default LeaderBoards;
