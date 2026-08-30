import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";

import SidebarContent from "../components/SidebarContent.jsx";
import {
  ArrowLeft,
  Menu,
  X,
  Trophy,
  Activity,
  Users,
  PlusCircle,
  Zap,
  ChevronRight,
  Shield,
  Target,
} from "lucide-react";
import { useSelector } from "react-redux";

const QUICK_ACTIONS = [
  {
    title: "Create Tournament",
    description: "Setup a new competition in minutes.",
    icon: PlusCircle,
    color: "#8b5cf6",
    link: "/organizer-tournaments/new",
  },
  {
    title: "View Analytics",
    description: "Check platform performance and revenue.",
    icon: Activity,
    color: "#06b6d4",
    link: "/organizer-dashboard",
  },
  {
    title: "Manage Matches",
    description: "Oversee ongoing and upcoming matches.",
    icon: Target,
    color: "#22c55e",
    link: "/organizer-matches",
  },
  {
    title: "Player Support",
    description: "Resolve disputes and review reports.",
    icon: Shield,
    color: "#f59e0b",
    link: "/organizer-players",
  },
];

import bg from "../assets/screen1.png";

const GLASS_PANEL = {
  background: "rgba(5, 5, 20, 0.75)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  borderRight: "1px solid rgba(255,255,255,0.08)",
};

const OrganizerHome = () => {
  const { organizer, loading } = useSelector((state) => state.organizerAuth);

  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (item) =>
    item.exact
      ? location.pathname === item.path
      : location.pathname.startsWith(item.path);

  return (
    <div
      className="bg-no-repeat flex justify-center items-center bg-border-0 bg-cover bg-center min-h-screen"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent pointer-events-none"></div>
      <div className="absolute inset-0 bg-linear-to-r from-background/90 via-background/60 to-transparent pointer-events-none"></div>
      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex flex-col w-60 shrink-0 sticky top-0 bottom-0 h-screen"
        style={GLASS_PANEL}
      >
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 h-full" style={GLASS_PANEL}>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top bar */}

        <header
          className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 h-14 border-b border-white/8"
          style={{
            background: "rgba(5,5,20,0.7)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
        >
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1.5 rounded-lg text-white/60 hover:text-white transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="size-5" />
            </button>
            <div>
              <p className="text-xs text-white/35 font-['JetBrains_Mono'] hidden sm:block">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {location.pathname === "/organizer-home" ? (
            <div className="max-w-7xl mx-auto space-y-8 p-4 sm:p-6 lg:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              {/* Hero Banner */}
              <div
                className="relative rounded-3xl overflow-hidden p-8 sm:p-12"
                style={{
                  background: "rgba(10,12,26,0.6)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(20px)",
                }}
              >
                <div
                  className="absolute top-0 left-0 w-full h-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 0% 0%, rgba(3,2,145,0.75) 25%, transparent 70%)",
                  }}
                />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
                    <span className="relative flex size-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full size-2 bg-green-500"></span>
                    </span>
                    <span
                      className="text-xs font-mono text-white/60"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      System Status: Optimal
                    </span>
                  </div>
                  <h1
                    className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight"
                    style={{ fontFamily: "Metrophobic" }}
                  >
                    Welcome,{" "}
                    <span className="bg-clip-text text-blue-500 bg-gradient-to-r from-purple-400 to-cyan-400">
                      {loading ? "Organizer" : organizer?.organizerName}
                    </span>
                  </h1>
                  <p
                    className="text-lg text-white/60 max-w-2xl"
                    style={{ fontFamily: "Rajdhani, sans-serif" }}
                  >
                    Your command center for esports management. Oversee
                    tournaments, track analytics in real-time, and manage the
                    platform from one central hub.
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2
                    className="text-xl font-bold text-white tracking-wide"
                    style={{ fontFamily: "Rajdhani, sans-serif" }}
                  >
                    Quick Actions
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {QUICK_ACTIONS.map((action, idx) => (
                    <Link
                      key={idx}
                      to={action.link}
                      className="group relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 block"
                      style={{
                        background: "rgba(15,18,35,0.5)",
                        border: "1px solid rgba(255,255,255,0.05)",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <div
                        className="absolute inset-0 rounded-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at center, ${action.color}15 0%, transparent 70%)`,
                        }}
                      />
                      <div className="relative z-10">
                        <div
                          className="size-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                          style={{
                            background: "rgba(0,0,0,0.4)",
                            border: `1px solid ${action.color}40`,
                          }}
                        >
                          <action.icon className="size-6" />
                        </div>
                        <h3
                          className="text-lg font-bold text-white mb-2"
                          style={{ fontFamily: "Rajdhani, sans-serif" }}
                        >
                          {action.title}
                        </h3>
                        <p
                          className="text-sm text-white/50 mb-4 font-mono leading-relaxed h-10"
                          style={{ fontFamily: "JetBrains Mono, monospace" }}
                        >
                          {action.description}
                        </p>
                        <div
                          className="flex items-center gap-1 text-sm font-semibold transition-colors duration-300 group-hover:text-white mt-4"
                          style={{
                            color: "skyblue",
                            fontFamily: "Rajdhani, sans-serif",
                          }}
                        >
                          Launch <ChevronRight className="size-4" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Ongoing Tournaments Summary or Recent Alerts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div
                  className="lg:col-span-2 rounded-3xl p-6"
                  style={{
                    background: "rgba(10,12,26,0.5)",
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2
                      className="text-lg font-bold text-white"
                      style={{ fontFamily: "Rajdhani, sans-serif" }}
                    >
                      Active Tournaments Overview
                    </h2>
                    <Link
                      to="/organizer-tournaments"
                      className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                      style={{ fontFamily: "Rajdhani, sans-serif" }}
                    >
                      View All
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {[
                      {
                        name: "Valorant Champions Cup",
                        status: "Live",
                        players: "128/128",
                        prize: "$5,000",
                        bg: "rgba(34, 197, 94, 0.1)",
                        border: "rgba(34, 197, 94, 0.3)",
                        text: "#22c55e",
                      },
                      {
                        name: "BGMI Pro League S3",
                        status: "Live",
                        players: "64/64",
                        prize: "$2,500",
                        bg: "rgba(34, 197, 94, 0.1)",
                        border: "rgba(34, 197, 94, 0.3)",
                        text: "#22c55e",
                      },
                      {
                        name: "CS2 Invitational",
                        status: "Starting Soon",
                        players: "48/64",
                        prize: "$3,200",
                        bg: "rgba(245, 158, 11, 0.1)",
                        border: "rgba(245, 158, 11, 0.3)",
                        text: "#f59e0b",
                      },
                    ].map((tourney, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 rounded-xl transition-colors hover:bg-white/5"
                        style={{
                          background: "rgba(0,0,0,0.3)",
                          border: "1px solid rgba(255,255,255,0.03)",
                        }}
                      >
                        <div className="flex items-center gap-4">
                          <div className="size-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 shrink-0">
                            <Trophy className="size-5 text-white/60" />
                          </div>
                          <div className="min-w-0">
                            <h4
                              className="text-white font-semibold truncate"
                              style={{ fontFamily: "Rajdhani, sans-serif" }}
                            >
                              {tourney.name}
                            </h4>
                            <p
                              className="text-xs text-white/40 font-mono mt-1"
                              style={{
                                fontFamily: "JetBrains Mono, monospace",
                              }}
                            >
                              {tourney.players} Players · {tourney.prize}
                            </p>
                          </div>
                        </div>
                        <div
                          className="px-3 py-1 rounded-full text-xs font-bold border shrink-0"
                          style={{
                            background: tourney.bg,
                            borderColor: tourney.border,
                            color: tourney.text,
                            fontFamily: "Rajdhani, sans-serif",
                          }}
                        >
                          {tourney.status}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-3xl p-6"
                  style={{
                    background: "rgba(10,12,26,0.5)",
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <h2
                    className="text-lg font-bold text-white mb-6"
                    style={{ fontFamily: "Rajdhani, sans-serif" }}
                  >
                    System Alerts
                  </h2>
                  <div className="space-y-5">
                    {[
                      {
                        icon: Zap,
                        text: "Server load peaked at 85% during BGMI finals.",
                        time: "10 mins ago",
                        color: "#f59e0b",
                      },
                      {
                        icon: Users,
                        text: "New organizer account 'ApexAdmins' registered.",
                        time: "1 hour ago",
                        color: "#06b6d4",
                      },
                      {
                        icon: Shield,
                        text: "Automated ban wave completed. 42 accounts flagged.",
                        time: "3 hours ago",
                        color: "#8b5cf6",
                      },
                    ].map((alert, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div
                          className="p-2 rounded-lg mt-0.5 shrink-0"
                          style={{ background: `${alert.color}15` }}
                        >
                          <alert.icon
                            className="size-4"
                            style={{ color: alert.color }}
                          />
                        </div>
                        <div>
                          <p
                            className="text-sm text-white/80 leading-relaxed"
                            style={{ fontFamily: "Rajdhani, sans-serif" }}
                          >
                            {alert.text}
                          </p>
                          <p
                            className="text-xs text-white/30 mt-1 font-mono"
                            style={{ fontFamily: "JetBrains Mono, monospace" }}
                          >
                            {alert.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
};

export default OrganizerHome;
