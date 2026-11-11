import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Bell, User } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-surface-container/80 backdrop-blur-xl border-b border-white/10 fixed top-0 w-full z-50">
      <div className="flex justify-between items-center px-4 md:px-8 h-16 w-full mx-auto">
        <Link
          to="/"
          className="cursor-pointer font-extrabold text-xl md:text-2xl text-white tracking-tighter hover:opacity-90 transition-opacity"
        >
          Neon Velocity
        </Link>

        <div className="hidden md:flex gap-6 font-medium text-sm">
          <nav className="flex items-center gap-6">
            <NavLink
              to="/tournaments"
              className={({ isActive }) =>
                `border-b-2 transition-all duration-200 px-3 py-1.5 rounded-md ${
                  isActive
                    ? "border-cyan-400 text-cyan-400"
                    : "border-transparent text-gray-300 hover:text-white hover:bg-white/5"
                }`
              }
            >
              Tournaments
            </NavLink>

            <NavLink
              to="/leaderboards"
              className={({ isActive }) =>
                `border-b-2 transition-all duration-200 px-3 py-1.5 rounded-md ${
                  isActive
                    ? "border-cyan-400 text-cyan-400"
                    : "border-transparent text-gray-300 hover:text-white hover:bg-white/5"
                }`
              }
            >
              Leaderboard
            </NavLink>

            <NavLink
              to="/user-home"
              className={({ isActive }) =>
                `border-b-2 transition-all duration-200 px-3 py-1.5 rounded-md ${
                  isActive
                    ? "border-cyan-400 text-cyan-400"
                    : "border-transparent text-gray-300 hover:text-white hover:bg-white/5"
                }`
              }
            >
              Home
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Notifications"
            className="text-gray-300 hover:text-white hover:bg-white/5 transition-colors p-2 rounded-lg"
          >
            <Bell className="size-5" />
          </button>

          <Link
            to="/user-profile"
            aria-label="User Profile"
            className="text-gray-300 hover:text-white hover:bg-white/5 transition-colors p-2 rounded-lg"
          >
            <User className="size-5" />
          </Link>

          <button
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-300 hover:text-white hover:bg-white/5 transition-colors p-2 rounded-lg"
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>

          {menuOpen && (
            <div className="md:hidden absolute top-16 left-0 w-full bg-[#0f172a]/95 backdrop-blur-xl border-b border-white/10 p-4 transition-all shadow-xl">
              <nav onClick={() => setMenuOpen(false)} className="flex flex-col gap-2">
                <NavLink
                  to="/tournaments"
                  className={({ isActive }) =>
                    `px-4 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive
                        ? "bg-cyan-500/20 text-cyan-400 font-semibold"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`
                  }
                >
                  Tournaments
                </NavLink>

                <NavLink
                  to="/leaderboards"
                  className={({ isActive }) =>
                    `px-4 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive
                        ? "bg-cyan-500/20 text-cyan-400 font-semibold"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`
                  }
                >
                  Leaderboard
                </NavLink>

                <NavLink
                  to="/user-home"
                  className={({ isActive }) =>
                    `px-4 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive
                        ? "bg-cyan-500/20 text-cyan-400 font-semibold"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`
                  }
                >
                  Home
                </NavLink>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
