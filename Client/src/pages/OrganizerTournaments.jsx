import React, { useState, useEffect } from "react";
import { getOrganizerTournaments } from "../api/tournamentApi.js";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Filter,
  MoreVertical,
  Calendar,
  Users,
  Trophy,
  ChevronRight,
  Edit3,
  Trash2,
  ArrowLeft,
} from "lucide-react";
import bg from "../assets/screen1.png";

const GLASS = {
  background: "rgba(10,12,26,0.72)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.07)",
};

const STATUS_COLORS = {
  live: {
    text: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
  },
  upcoming: {
    text: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
  },
  completed: {
    text: "text-gray-400",
    bg: "bg-gray-500/10",
    border: "border-gray-500/30",
  },
};

const OrganizerTournaments = () => {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchedTournaments = async () => {
      try {
        setLoading(true);

        const response = await getOrganizerTournaments();

        setTournaments(response.data || response || []);
      } catch (error) {
        console.error("Failed to fetch tournaments:", error);

        setError(error.response?.data?.message || "Failed to load tournaments");
      } finally {
        setLoading(false);
      }
    };

    fetchedTournaments();
  }, []);

  const filteredTournaments = (tournaments || []).filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.game.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || t.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="px-4 sm:px-6 pb-10 pt-4 min-h-screen relative">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          alt="Background"
          className="w-screen h-screen object-cover opacity-50 mix-blend-luminosity"
          src={bg}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-transparent to-black/80" />
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header & Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
              style={{ fontFamily: "Metrophobic" }}
            >
              Tournament Management
            </h1>
            <p
              className="text-sm text-white/50 mt-1"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              Create, edit, and oversee all platform tournaments.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/create-tournament")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-purple-600 hover:bg-purple-500 transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:-translate-y-0.5"
              style={{
                fontFamily: "Rajdhani, sans-serif",
                letterSpacing: "0.03em",
              }}
            >
              <Plus className="size-4" />
              Create Tournament
            </button>
          </div>
        </div>

        <Link
          to="/organizer-home"
          className="inline-flex items-center gap-2 px-6 py-1 rounded-xl text-sm font-semibold text-white bg-black transition-all"
          style={{
            fontFamily: "Rajdhani, sans-serif",
          }}
        >
          <ArrowLeft className="size-4" />
          Back to Home
        </Link>
        {/* Filters */}
        <div
          className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl p-4"
          style={GLASS}
        >
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/40" />
            <input
              type="text"
              placeholder="Search tournaments by name or game..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/40 outline-none transition-all focus:border-purple-500 focus:bg-white/10"
              style={{ fontFamily: "Inter, sans-serif" }}
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="flex bg-white/5 rounded-xl p-1 border border-white/10 w-full sm:w-auto">
              {["all", "live", "upcoming", "completed"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                    filterStatus === status
                      ? "bg-purple-600/20 text-purple-400"
                      : "text-white/40 hover:text-white hover:bg-white/5"
                  }`}
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    letterSpacing: "0.05em",
                  }}
                >
                  {status}
                </button>
              ))}
            </div>
            <button className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all">
              <Filter className="size-4" />
            </button>
          </div>
        </div>

        {/* Tournament Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredTournaments.map((tournament) => {
            const statusStyle =
              STATUS_COLORS[tournament.status] || STATUS_COLORS.completed;

            return (
              <div
                key={tournament._id}
                className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/10"
                style={GLASS}
              >
                {/* Banner Image */}
                <div className="h-32 w-full relative overflow-hidden">
                  <img
                    src={tournament.banner}
                    alt={tournament.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c1a] via-[#0a0c1a]/60 to-transparent" />

                  {/* Status Badge */}
                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border backdrop-blur-md flex items-center gap-1.5 ${statusStyle.bg} ${statusStyle.border} ${statusStyle.text}`}
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      {tournament.status === "live" && (
                        <span className="relative flex size-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-blue-400"></span>
                          <span className="relative inline-flex rounded-full size-1.5 bg-blue-500"></span>
                        </span>
                      )}
                      {tournament.status}
                    </span>
                  </div>

                  {/* Actions Dropdown Trigger (Mock) */}
                  <div className="absolute top-3 right-3">
                    <button className="p-1.5 rounded-lg bg-black/50 backdrop-blur-md text-white/70 hover:text-white hover:bg-black/80 transition-colors border border-white/10">
                      <MoreVertical className="size-4" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="mb-4">
                    <p
                      className="text-xs text-purple-400 font-bold mb-1"
                      style={{
                        fontFamily: "Rajdhani, sans-serif",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {tournament.game}
                    </p>
                    <h3
                      className="text-lg font-bold text-white leading-tight"
                      style={{ fontFamily: "Metrophobic" }}
                    >
                      {tournament.title}
                    </h3>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                      <div className="flex items-center gap-1.5 text-white/40 mb-1">
                        <Trophy className="size-3.5" />
                        <span
                          className="text-[10px] uppercase font-bold tracking-wider"
                          style={{ fontFamily: "Rajdhani, sans-serif" }}
                        >
                          Prize Pool
                        </span>
                      </div>
                      <p
                        className="text-sm font-bold text-green-400"
                        style={{ fontFamily: "JetBrains Mono, monospace" }}
                      >
                        {tournament.prizePool}
                      </p>
                    </div>

                    <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                      <div className="flex items-center gap-1.5 text-white/40 mb-1">
                        <Users className="size-3.5" />
                        <span
                          className="text-[10px] uppercase font-bold tracking-wider"
                          style={{ fontFamily: "Rajdhani, sans-serif" }}
                        >
                          Players
                        </span>
                      </div>
                      <p
                        className="text-sm font-bold text-white"
                        style={{ fontFamily: "JetBrains Mono, monospace" }}
                      >
                        {tournament.currentParticipants}{" "}
                        <span className="text-white/30">
                          / {tournament.maxParticipants}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 mt-auto pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="size-4 text-white/30" />
                      <span
                        className="text-white/70"
                        style={{
                          fontFamily: "JetBrains Mono, monospace",
                          fontSize: "0.75rem",
                        }}
                      >
                        {new Date(tournament.startDate).toLocaleDateString()} -{" "}
                        {new Date(tournament.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="flex items-center justify-between pt-4 mt-auto">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg bg-white/5 text-white/60 hover:text-blue-400 hover:bg-blue-500/10 border border-white/5 transition-colors">
                        <Edit3 className="size-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-white/5 text-white/60 hover:text-red-400 hover:bg-red-500/10 border border-white/5 transition-colors">
                        <Trash2 className="size-4" />
                      </button>
                    </div>

                    <button
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all group-hover:border-purple-500/30"
                      style={{
                        fontFamily: "Rajdhani, sans-serif",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Manage{" "}
                      <ChevronRight className="size-3.5 text-purple-400 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTournaments.length === 0 && (
          <div
            className="py-20 text-center rounded-2xl border border-dashed border-white/10"
            style={{ background: "rgba(255,255,255,0.02)" }}
          >
            <Trophy className="size-12 text-white/20 mx-auto mb-4" />
            <h3
              className="text-lg font-bold text-white mb-2"
              style={{ fontFamily: "Metrophobic" }}
            >
              No tournaments found
            </h3>
            <p
              className="text-sm text-white/40"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              Adjust your filters or create a new tournament.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizerTournaments;
