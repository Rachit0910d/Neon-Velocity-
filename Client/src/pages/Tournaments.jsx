import React from "react";
import Header from "../components/Header";
import bg from "../assets/screen1.png";
import { Search, SlidersHorizontal } from "lucide-react";
import { tournaments } from "../services/tournament.data.js";
import { TournamentCard } from "../components/TournamentCard.jsx";
import Footer from "../components/Footer.jsx";

const Tournaments = () => {
    
  return (
    <div className="antialiased min-h-screen flex flex-col font-body-md text-body-md relative overflow-x-hidden bg-background">
      <Header />

      <div className="grow pt-24 pb-xl z-10 relative">
        <div className="max-w-container-max mx-auto px-gutter mb-xl relative">
          <div className="relative flex">
            <Search className="absolute left-3 top-[67%] -translate-y-1/2 size-4 text-white/35" />
            <input
              type="text"
              placeholder="Search your tournament"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm text-white placeholder-white/30 outline-none transition-all"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                fontFamily: "Inter, sans-serif",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(139,92,246,0.5)";
                e.target.style.boxShadow = "0 0 0 3px rgba(139,92,246,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255,255,255,0.1)";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <div className="rounded-xl overflow-hidden relative min-h-153.5 flex flex-3 p-20 justify-between  border border-outline-variant/30 mt-10">
            <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-15">
              {tournaments.map((tournament) => (
              <TournamentCard key={tournament.id} tournament={tournament} />
            ))}
            </div>
          </div>

          <div className="fixed bottom-0 left-0 right-0"> 
            <Footer />
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Tournaments;
