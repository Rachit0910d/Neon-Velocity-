import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { Link } from "react-router-dom";
import bg from "../assets/screen.png";
import { Trophy, Users, Calendar, Zap, Weight } from "lucide-react";
import { tournaments } from "../services/tournament.data.js";
import { TournamentCard } from "../components/TournamentCard.jsx";
import ViewAll from "../components/ViewAll.jsx";

const GLASS = {
  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.1)",
};

const STAT_ITEMS = [
  { icon: Trophy, value: "$500K+", label: "Total Prize Pool" },
  { icon: Users, value: "10,000+", label: "Active Players" },
  { icon: Calendar, value: "50+", label: "Tournaments" },
  { icon: Zap, value: "24/7", label: "Live Support" },
];

const UserHome = () => {
  const liveTournaments = tournaments.filter((t) => t.status === "live");
  const upcomingTournaments = tournaments
    .filter((t) => t.status === "upcoming")
    .slice(0, 3);

  return (
    <div
      className="antialiased min-h-screen text-[#4b5563] flex flex-col font-body-md text-body-md relative overflow-x-hidden bg-background"
      style={{ fontFamily: "Geist" }}
    >
      <Header />

      <div className="grow pt-24 pb-xl z-10 relative">
        <div className="max-w-container-max mx-auto px-gutter mb-xl relative">
          <div className="glass-panel rounded-xl overflow-hidden relative min-h-153.5 flex items-center border border-outline-variant/30">
            <div className="absolute inset-0 z-0">
              <img
                alt="Atmospheric background for a professional gaming platform. High-tech obsidian and dark charcoal architectural space."
                className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
                src={bg}
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent"></div>
              <div className="absolute inset-0 bg-linear-to-r from-background/90 via-background/60 to-transparent"></div>
            </div>
            <div className="relative z-10 p-lg md:p-xl w-full max-w-364 flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-0">
              <div className="lg:ml-10 flex flex-col items-center lg:items-start text-center lg:text-left">
                <h1
                  className="font-display-lg text-display-lg md:text-[64px] mb-md text-on-surface leading-tight drop-shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Start Your <br />
                  Gaming Journey
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant mb-xl max-w-xl text-lg">
                  Compete in high-stakes tournaments, climb the elite
                  leaderboards, and secure your legacy in the premier
                  competitive gaming platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="">
        <div className="max-w-364 mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl p-6"
            style={GLASS}
          >
            {STAT_ITEMS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center py-4">
                <Icon className="size-8 mx-auto mb-3 text-[#dae2fd]" />
                <div className="text-3xl font-bold mb-1 text-[#dae2fd]">
                  {value}
                </div>
                <div className="text-sm text-[#dae2fd]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {liveTournaments.length > 0 && (
        <section className="py-14">
          <div className="max-w-364 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-8">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <h2 className="text-3xl font-bold text-white">Live Now</h2>
                </div>
                <p className="text-white/45">
                  Don't miss the action happening right now
                </p>
              </div>
              <ViewAll />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveTournaments.map((tournament) => (
                <TournamentCard key={tournament.id} tournament={tournament} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-14">
        <div className="max-w-364 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Upcoming Tournaments
              </h2>
              <p className="text-white/45">
                Register early to secure your spot
              </p>
            </div>
            <ViewAll />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingTournaments.map((tournament) => (
              <TournamentCard key={tournament.id} tournament={tournament} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-364 mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-2xl p-10 md:p-16 text-center relative overflow-hidden"
            style={GLASS}
          >
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background:
                  "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(139,92,246,0.12) 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(139,92,246,0.5), rgba(6,182,212,0.5), transparent)",
              }}
            />
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Ready to Join the{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Competition?
                </span>
              </h2>
              <p className="text-lg text-white/50 mb-8 max-w-xl mx-auto">
                Create your account today and start competing in tournaments
                across your favorite games.
              </p>
              <button
                className="px-10 py-3.5 rounded-xl text-base font-bold active:scale-95 text-white transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
                }}
              >
                CREATE ACCOUNT
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default UserHome;
