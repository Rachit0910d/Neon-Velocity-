import React from "react";
import Footer from "../components/Footer.jsx";
import Header from "../components/Header.jsx";
import bg from "../assets/screen1.png";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="antialiased min-h-screen flex flex-col font-body-md text-body-md relative overflow-x-hidden bg-background">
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
            <div className="relative z-10 p-lg md:p-xl w-full max-w-2xl">
              <h1 className="font-display-lg text-display-lg md:text-[64px] mb-md text-on-surface leading-tight drop-shadow-lg">
                Dominate The <br />
                Digital Arena
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mb-xl max-w-xl text-lg">
                Compete in high-stakes tournaments, climb the elite
                leaderboards, and secure your legacy in the premier competitive
                gaming platform.
              </p>
              <div className="flex flex-wrap gap-md">
                <Link
                  to="/login"
                  className="bg-surface-variant text-on-surface border border-outline-variant hover:bg-surface-bright rounded px-lg py-md font-label-sm text-label-sm font-bold uppercase tracking-wider relative overflow-hidden transition-colors active:scale-95 shadow-lg"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="bg-transparent border border-outline-variant text-on-surface-variant rounded px-lg py-md font-label-sm text-label-sm uppercase tracking-wider hover:bg-surface-container-low transition-colors active:scale-95 glass-panel"
                >
                  SignUp
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default LandingPage;
