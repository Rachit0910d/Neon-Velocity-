import React from "react";
import { Link } from "react-router-dom";
import {
  Trophy,
  Shield,
  ChevronRight,
  Settings,
  LayoutDashboard,
  Activity,
  DollarSign,
  Users,
  LogOut,
} from "lucide-react";
import { useSelector } from "react-redux";

const NAV_ITEMS = [
  {
    path: "/organizer-dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    exact: true,
  },
  { path: "/organizer-matches", label: "Matches", icon: Activity },
  { path: "/organizer-revenue", label: "Revenue", icon: DollarSign },
  { path: "/organizer-tournaments", label: "Tournaments", icon: Trophy },
  { path: "/organizer-players", label: "Players", icon: Users },
];

const isActive = (item) =>
  item.exact
    ? location.pathname === item.path
    : location.pathname.startsWith(item.path);

const SidebarContent = () => {
  const { organizer } = useSelector((state) => state.organizerAuth);

  console.log(organizer);

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-2.5 border-b border-white/8">
        <Link to="/" className="flex items-center gap-2.5 group mb-1">
          <h1
            className="text-2xl font-bold"
            style={{ fontFamily: "Metrophobic" }}
          >
            NEON VELOCITY
          </h1>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p
          className="text-xs font-semibold text-white/25 px-3 mb-2 tracking-widest"
          style={{ fontFamily: "JetBrains Mono, monospace" }}
        >
          MANAGEMENT
        </p>
        {NAV_ITEMS.map((item) => {
          const active = isActive(item);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group"
              style={{
                fontFamily: "Rajdhani, sans-serif",
                letterSpacing: "0.03em",
                color: active ? "#fff" : "rgba(255,255,255,0.45)",
                background: active ? "rgba(139,92,246,0.18)" : "transparent",
                border: active
                  ? "1px solid rgba(139,92,246,0.3)"
                  : "1px solid transparent",
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.color = "rgba(255,255,255,0.75)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.color = "rgba(255,255,255,0.45)";
                  e.currentTarget.style.background = "transparent";
                }
              }}
            >
              <item.icon
                className="size-4 shrink-0"
                style={{ color: active ? "#a78bfa" : "inherit" }}
              />
              {item.label}
              {active && (
                <ChevronRight className="size-3.5 ml-auto text-white" />
              )}
            </Link>
          );
        })}

        <div className="pt-4">
          <p
            className="text-xs font-semibold text-white/25 px-3 mb-2 tracking-widest"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            SYSTEM
          </p>
          <Link
            to="/organizer-settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm w-full transition-all duration-200"
            style={{
              color: "rgba(255,255,255,0.35)",
              fontFamily: "Rajdhani, sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "rgba(255,255,255,0.7)";
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(255,255,255,0.35)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            <Settings className="size-4 shrink-0" />
            Settings
          </Link>
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm w-full transition-all duration-200"
            style={{
              color: "rgba(255,255,255,0.35)",
              fontFamily: "Rajdhani, sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#f87171";
              e.currentTarget.style.background = "rgba(239,68,68,0.06)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(255,255,255,0.35)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            <LogOut className="size-4 shrink-0" />
            Exit Admin
          </Link>
        </div>
      </nav>

      {/* Admin profile */}
      <Link
        to="/organizer-profile"
        className="px-4 py-4 mx-3 mb-3 rounded-xl"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="size-8 rounded-lg flex items-center justify-center text-sm font-bold text-white shrink-0"
            
          >
            <img src={organizer.profileImage} alt="" className="rounded-xl" />
          </div>
          <div className="min-w-0">
            <p
              className="text-sm font-semibold text-white truncate"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              {organizer.organizerName}
            </p>
            <p
              className="text-xs text-white/35 truncate"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              {organizer.organizationName}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default SidebarContent;
