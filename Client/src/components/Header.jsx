import { Menu, X } from "lucide-react";
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-surface-container/60 backdrop-blur-xl border-b border-white/10 fixed top-0 w-full z-50">
      <div className="flex justify-between items-center px-lg h-16 w-full max-w-container-max mx-auto">
        <Link
          to="/"
          className="cursor-pointer font-headline-lg text-headline-lg font-extrabold text-on-surface tracking-tighter"
        >
          Neon Velocity
        </Link>

        <div className="hidden md:flex gap-lg font-label-sm text-label-sm">
          <nav className="hidden lg:flex items-center gap-8">
            <NavLink
                    to="/tournaments"
                    className={({ isActive }) =>
                      `border-b-2 transition-all duration-300 ${isActive
                        ? "border-blue-500 text-blue-500"
                        : "border-transparent text-white hover:border-blue-300"
                      } text-on-surface-variant hover:bg-white/5 transition-colors px-3 py-2 rounded-md`
                    }
                  >
                    Tournaments
                  </NavLink>
                  
                  <NavLink
                    to="/leaderboards"
                    className={({ isActive }) =>
                      `border-b-2 transition-all duration-300 ${isActive
                        ? "border-blue-500 text-blue-500"
                        : "border-transparent text-white hover:border-blue-300"
                      } text-on-surface-variant hover:bg-white/5 transition-colors px-3 py-2 rounded-md`
                    }
                  >
                    Leaderboard
                  </NavLink>

                  <NavLink
                    to="/user-home"
                    className={({ isActive }) =>
                      `border-b-2 transition-all duration-300 ${isActive
                        ? "border-blue-500 text-blue-500"
                        : "border-transparent text-white hover:border-blue-300"
                      } text-on-surface-variant hover:bg-white/5 transition-colors px-3 py-2 rounded-md`
                    }
                  >
                    Home
                  </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-md">
          <Link
            to="/organizer-login"
            className="hidden md:block bg-blue-600 text-white hover:bg-blue-700 transition-colors rounded px-md py-sm font-label-sm text-label-sm active:scale-95 duration-150"
          >
            Login as Admin
          </Link>
          <Link
            to="/organizer-signup"
            className="hidden md:block border border-primary/20 text-primary hover:bg-white/5 transition-colors rounded px-md py-sm font-label-sm text-label-sm active:scale-95 duration-150"
          >
            SignUp as Admin
          </Link>

          <div className="flex gap-sm">
            <button
              aria-label="Notifications"
              className="text-on-surface-variant hover:bg-white/5 transition-colors active:scale-95 duration-150 p-2 rounded-md"
            >
              <span className="material-symbols-outlined">notifications</span>
            </button>


            <Link
              to="/user-profile"
              className="text-on-surface-variant hover:bg-white/5 transition-colors active:scale-95 duration-150 p-2 rounded-md"
            >
              <span className="material-symbols-outlined">person</span>
            </Link>

            <button
              
              className="lg:hidden text-on-surface-variant hover:bg-white/5 transition-colors active:scale-95 duration-150 p-2 rounded-md"
            >
              <span onClick={() => setMenuOpen(!menuOpen)} className="material-symbols-outlined">Menu</span>
            </button>

            

            {menuOpen && (
              <div className={`lg:hidden absolute top-16 left-0 w-full bg-[#0f172a] transition-all overflow-hiddentext-on-surface-variant active:scale-95 duration-150 p-2  ${menuOpen
                ? "max-h-60 opacity-100"
                : "max-h-0 opacity-0"
                }`}>
                <nav onClick={() => setMenuOpen(false)} className="flex flex-col">

                  <NavLink
                    to="/tournaments"
                    className={({ isActive }) =>
                      `border-b-2 transition-all duration-300 ${isActive
                        ? "border-blue-500 text-blue-500"
                        : "border-transparent text-white hover:border-blue-300"
                      } text-on-surface-variant hover:bg-white/5 transition-colors px-3 py-2 rounded-md`
                    }
                  >
                    Tournaments
                  </NavLink>

                  <NavLink
                    to="/leaderboards"
                    className={({ isActive }) =>
                      `border-b-2 transition-all duration-300 ${isActive
                        ? "border-blue-500 text-blue-500"
                        : "border-transparent text-white hover:border-blue-300"
                      } text-on-surface-variant hover:bg-white/5 transition-colors px-3 py-2 rounded-md`
                    }
                  >
                    Leaderboard
                  </NavLink>

                  <NavLink
                    to="/user-home"
                    className={({ isActive }) =>
                      `border-b-2 transition-all duration-300 ${isActive
                        ? "border-blue-500 text-blue-500"
                        : "border-transparent text-white hover:border-blue-300"
                      } text-on-surface-variant hover:bg-white/5 transition-colors px-3 py-2 rounded-md`
                    }
                  >
                    Home
                  </NavLink>

                </nav>
              </div>
            )}
          </div>


        </div>
      </div>
    </div>
  );
};

export default Header;
