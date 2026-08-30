import React from "react";
import Footer from "../components/Footer.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice.js";
import api from "../api/axios.js";

const UserProfile = () => {
  const user = useSelector((state) => state.auth.user);
  console.log(user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await api.post("/users/logout");
    } catch (error) {
      console.log(error.response?.data || error);
    } finally {
      dispatch(logout());

      navigate("/");
    }
  };

  return (
    <div
      className="bg-surface-container-lowest text-on-surface"
      style={{ fontFamily: "Metrophobic" }}
    >
      <nav className="bg-surface/80 backdrop-blur-xl docked full-width top-0 sticky z-50 border-b border-outline-variant/30 shadow-[0_0_20px_rgba(0,240,255,0.15)]">
        <div className="flex justify-between items-center h-20 px-gutter max-w-container-max mx-auto">
          <Link
            to="/"
            className="cursor-pointer font-headline-lg text-headline-lg font-extrabold text-on-surface tracking-tighter"
          >
            NEON VELOCITY
          </Link>
          <div className="flex items-center gap-sm">
            <Link
              to="/user-home"
              className="bg-primary text-on-primary px-gutter py-2 font-label-md text-label-md rounded uppercase font-bold active:scale-95 transition-transform"
            >
              Home Page
            </Link>
            <Link className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:bg-primary/10 p-2 rounded transition-all">
              notifications
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-container-max mx-auto px-gutter pb-xl">
        <section className="relative w-full h-179 flex items-end pb-xl mb-xl overflow-hidden">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-t from-surface-container-lowest via-transparent to-transparent z-10"></div>
            <img
              className="w-full h-full object-cover object-top opacity-50"
              data-alt="an ai generated image of a gaiming player"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAj1ccMh_GZEZCm4Suk1N3li-g99owBkhj9o-IobMMUrB4e1eSAeRDY6AyP6S9COK-pXZ4xvAgf_AWs_iJkVC9uCYE6J3veDnyx6Mmw4Y3sXDb5XlABcpyxRcTwxCu96OPyBkKAorXQn7yStNk2j4BtqT-t_oscFEqizljuNNQ2DPhpL2I49DO7sYDW80D1Q1gRdfnTCeZkFqnQ9yRgJ26GWtP1ejrrxLTyqZim6OadBg4kF7Y1A53D70WKJaFwCu_U8fqvaXkb_us"
            />
          </div>
          <div className="relative z-20 w-full flex flex-col md:flex-row justify-between items-end gap-gutter">
            <div className="ml-10">
              <div className="flex items-center gap-xs mb-base">
                <span className="font-label-sm text-label-sm text-on-surface-variant tracking-widest uppercase">
                  Apex Predators Pro Team
                </span>
              </div>
              <h1 className="font-display-lg text-display-lg italic uppercase text-primary leading-none text-glow">
                NEON NINJA
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mt-sm">
                Leading tactical specialist for Apex Predators. 3-time Major
                champion and legendary clutch master in the cyber-arena.
              </p>
            </div>
            <div className="flex flex-col mr-10 items-center gap-sm ">
              <img
                className="w-24 h-24 object-contain"
                data-alt="Apex Predators team logo"
                src="https://cdn.vectorstock.com/i/1000v/27/93/apex-predator-lion-logo-vector-55082793.jpg"
              />
              <div className="flex gap-sm">
                <button
                  onClick={handleLogout}
                  className="bg-primary-container font-label-md text-label-md px-lg py-3 rounded-sm font-bold active:scale-95 transition-all "
                >
                  LOGOUT
                </button>
                <button className="border font-label-md text-label-md px-lg py-3 rounded-sm font-bold active:scale-95 transition-all hover:bg-primary/10">
                  MESSAGE
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-xl">
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-gutter">
            <div className="glass-panel p-gutter rounded-lg relative overflow-hidden group">
              <div className="hatch-pattern absolute inset-0 opacity-10"></div>
              <div className="relative z-10">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
                  K/D Ratio
                </span>
                <div className="font-headline-xl text-headline-xl mt-sm font-black italic">
                  1.85
                </div>
                <div className="w-full bg-surface-container-highest h-1 mt-md overflow-hidden">
                  <div className="bg-primary h-full w-[85%] neon-border"></div>
                </div>
                <p className="font-label-sm text-label-sm text-on-surface-variant mt-xs">
                  +0.12 this month
                </p>
              </div>
            </div>

            <div className="glass-panel p-gutter rounded-lg relative overflow-hidden group">
              <div className="hatch-pattern absolute inset-0 opacity-10"></div>
              <div className="relative z-10">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
                  Win Rate
                </span>
                <div className="font-headline-xl text-headline-xl text-secondary-fixed mt-sm font-black italic">
                  68%
                </div>
                <div className="w-full bg-surface-container-highest h-1 mt-md overflow-hidden">
                  <div className="bg-secondary-fixed h-full w-[68%] shadow-[0_0_10px_#c3f400]"></div>
                </div>
                <p className="font-label-sm text-label-sm text-on-surface-variant mt-xs">
                  Top 1% Worldwide
                </p>
              </div>
            </div>

            <div className="glass-panel p-gutter rounded-lg relative overflow-hidden group">
              <div className="hatch-pattern absolute inset-0 opacity-10"></div>
              <div className="relative z-10">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
                  HS Accuracy
                </span>
                <div className="font-headline-xl text-headline-xl mt-sm font-black italic">
                  42%
                </div>
                <div className="w-full bg-surface-container-highest h-1 mt-md overflow-hidden">
                  <div className="bg-primary h-full w-[42%] neon-border"></div>
                </div>
                <p className="font-label-sm text-label-sm text-on-surface-variant mt-xs">
                  Precision Specialist
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-8 flex flex-col gap-sm">
            <div className="flex justify-between items-center mb-sm">
              <h2 className="font-headline-lg text-headline-lg italic uppercase">
                Match History
              </h2>
            </div>

            <div className="glass-panel p-sm rounded-lg flex items-center justify-between border-l-4 border-l-secondary-fixed hover:bg-surface-container transition-colors cursor-pointer group">
              <div className="flex items-center gap-md">
                <div className="w-12 h-12 bg-secondary-fixed/10 flex items-center justify-center rounded-sm">
                  <span className="font-headline-lg text-headline-lg text-secondary-fixed italic">
                    W
                  </span>
                </div>
                <div>
                  <div className="font-label-md text-label-md font-bold text-on-surface">
                    CYBER DOCK 04
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    Competitive · 24m ago
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-xl">
                <div className="text-right hidden sm:block">
                  <div className="font-label-md text-label-md text-on-surface">
                    24 / 8 / 12
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    K / D / A
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-headline-lg text-headline-lg text-primary font-black">
                    9.4
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    Score
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-sm rounded-lg flex items-center justify-between border-l-4 border-l-error hover:bg-surface-container transition-colors cursor-pointer group">
              <div className="flex items-center gap-md">
                <div className="w-12 h-12 bg-error/10 flex items-center justify-center rounded-sm">
                  <span className="font-headline-lg text-headline-lg text-error italic">
                    L
                  </span>
                </div>
                <div>
                  <div className="font-label-md text-label-md font-bold text-on-surface">
                    NEON DISTRICT
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    Major Semifinal · 4h ago
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-xl">
                <div className="text-right hidden sm:block">
                  <div className="font-label-md text-label-md text-on-surface">
                    19 / 21 / 5
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    K / D / A
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-headline-lg text-headline-lg text-on-surface font-black">
                    7.2
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    Score
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-sm rounded-lg flex items-center justify-between border-l-4 border-l-secondary-fixed hover:bg-surface-container transition-colors cursor-pointer group">
              <div className="flex items-center gap-md">
                <div className="w-12 h-12 bg-secondary-fixed/10 flex items-center justify-center rounded-sm">
                  <span className="font-headline-lg text-headline-lg text-secondary-fixed italic">
                    W
                  </span>
                </div>
                <div>
                  <div className="font-label-md text-label-md font-bold text-on-surface">
                    ORBITAL STATION
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    Competitive · 6h ago
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-xl">
                <div className="text-right hidden sm:block">
                  <div className="font-label-md text-label-md text-on-surface">
                    32 / 10 / 14
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    K / D / A
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-headline-lg text-headline-lg text-primary font-black">
                    9.8
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    Score
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default UserProfile;
