import React from 'react'
import { NavLink } from 'react-router-dom'


const NavLinks = () => {

  return (
    <div>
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
    </div>
  )
}

export default NavLinks