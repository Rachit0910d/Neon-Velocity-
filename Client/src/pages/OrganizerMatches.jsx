import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Filter,
  ChevronDown,
  Zap,
  Clock,
  CheckCircle2,
  XCircle,
  Trophy,
  Swords,
  Users,
  Timer,
  RefreshCw,
  MoreVertical,
  Play,
  Pause,
  Eye,
  Edit3,
  Trash2,
  Plus,
  X,
  ChevronRight,
  Shield,
  Star,
  Wifi,
  ArrowLeft,
  Weight,
} from "lucide-react";
import bg from "../assets/screen1.png";
import { Link } from "react-router-dom";

// ─── design tokens ────────────────────────────────────────────────────────────
const GLASS = {
  background: "rgba(10,12,26,0.72)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.07)",
};
const GLASS_STRONG = {
  background: "rgba(8,10,22,0.88)",
  backdropFilter: "blur(28px)",
  WebkitBackdropFilter: "blur(28px)",
  border: "1px solid rgba(255,255,255,0.10)",
};
const PURPLE = "#8b5cf6";
const CYAN = "#06b6d4";
const GREEN = "#22c55e";
const AMBER = "#f59e0b";
const RED = "#ef4444";

// ─── helpers ──────────────────────────────────────────────────────────────────
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const STATUS_META = {
  live: { label: "Live", bg: "#001aff", border: "none", icon: Zap },
  upcoming: { label: "Upcoming", bg: "green", border: "none", icon: Clock },
  completed: {
    label: "Completed",
    bg: "#cb3a48",
    border: "none",
    icon: CheckCircle2,
  },
  cancelled: { label: "Cancelled", bg: "black", border: "none", icon: XCircle },
};

const GAME_TAGS = {
  Valorant: { color: "#ff4655", bg: "rgba(255,70,85,0.12)" },
  BGMI: { color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
  CS2: { color: "#f59e0b", bg: "rgba(245,158,11,0.10)" },
  RL: { color: "#06b6d4", bg: "rgba(6,182,212,0.12)" },
  Apex: { color: "#cc4400", bg: "rgba(204,68,0,0.12)" },
};

// ─── seeded match data ─────────────────────────────────────────────────────────
const INITIAL_MATCHES = [
  {
    id: "M-001",
    tournament: "Valorant Champions Cup",
    game: "Valorant",
    round: "Semi-Final",
    status: "live",
    teamA: { name: "NightOwls", logo: "NO", score: 11 },
    teamB: { name: "PhantomEdge", logo: "PE", score: 9 },
    map: "Ascent",
    duration: "32:14",
    viewers: 1284,
    scheduledAt: "14:00",
  },
  {
    id: "M-002",
    tournament: "BGMI Pro League S3",
    game: "BGMI",
    round: "Quarter-Final",
    status: "live",
    teamA: { name: "IronFist", logo: "IF", score: 3 },
    teamB: { name: "SwiftBlade", logo: "SB", score: 3 },
    map: "Erangel",
    duration: "18:55",
    viewers: 867,
    scheduledAt: "14:15",
  },
  {
    id: "M-003",
    tournament: "CS2 Invitational",
    game: "CS2",
    round: "Group Stage",
    status: "upcoming",
    teamA: { name: "CyberHawks", logo: "CH", score: null },
    teamB: { name: "GhostAce", logo: "GA", score: null },
    map: "Mirage",
    duration: null,
    viewers: 0,
    scheduledAt: "15:30",
  },
  {
    id: "M-004",
    tournament: "Valorant Champions Cup",
    game: "Valorant",
    round: "Quarter-Final",
    status: "completed",
    teamA: { name: "ProSnipers", logo: "PS", score: 13 },
    teamB: { name: "XFury Squad", logo: "XF", score: 7 },
    map: "Bind",
    duration: "41:08",
    viewers: 2340,
    scheduledAt: "12:00",
  },
  {
    id: "M-005",
    tournament: "Rocket League Open",
    game: "RL",
    round: "Final",
    status: "upcoming",
    teamA: { name: "TurboBoost", logo: "TB", score: null },
    teamB: { name: "SkyWheels", logo: "SW", score: null },
    map: "Mannfield",
    duration: null,
    viewers: 0,
    scheduledAt: "17:00",
  },
  {
    id: "M-006",
    tournament: "Apex Legends Circuit",
    game: "Apex",
    round: "Group Stage",
    status: "completed",
    teamA: { name: "RingMasters", logo: "RM", score: 18 },
    teamB: { name: "DropZone", logo: "DZ", score: 12 },
    map: "Storm Point",
    duration: "28:30",
    viewers: 590,
    scheduledAt: "11:00",
  },
  {
    id: "M-007",
    tournament: "BGMI Pro League S3",
    game: "BGMI",
    round: "Semi-Final",
    status: "upcoming",
    teamA: { name: "NightOwls", logo: "NO", score: null },
    teamB: { name: "DropZone", logo: "DZ", score: null },
    map: "Miramar",
    duration: null,
    viewers: 0,
    scheduledAt: "16:00",
  },
  {
    id: "M-008",
    tournament: "CS2 Invitational",
    game: "CS2",
    round: "Group Stage",
    status: "cancelled",
    teamA: { name: "GhostAce", logo: "GA", score: null },
    teamB: { name: "ProSnipers", logo: "PS", score: null },
    map: "Inferno",
    duration: null,
    viewers: 0,
    scheduledAt: "13:30",
  },
];

// ─── MatchCard ────────────────────────────────────────────────────────────────
const TeamSide = ({ team, align = "left", isWinner }) => (
  <div
    className={`flex items-center gap-3 flex-1 ${align === "right" ? "flex-row-reverse" : ""}`}
  >
    <div
      className="size-11 rounded-xl flex items-center justify-center text-sm font-black text-white shrink-0"
      style={{
        background: isWinner
          ? "linear-gradient(120deg, blue, lightblue)"
          : "rgba(255,255,255,0.07)",
        border: isWinner
          ? `1px solid`
          : "1px solid rgba(255,255,255,0.10)",
        fontFamily: "Metrophobic",
        letterSpacing: "0.04em",
      }}
    >
      {team.logo}
    </div>
    <div className={align === "right" ? "text-right" : ""}>
      <p
        className="text-sm font-bold text-white"
        style={{ fontFamily: "Rajdhani, sans-serif" }}
      >
        {team.name}
      </p>
      {isWinner && (
        <p
          className="text-xs mt-0.5"
          style={{ color: "gray", fontFamily: "JetBrains Mono, monospace" }}
        >
          WINNER
        </p>
      )}
    </div>
  </div>
);

const ScoreBox = ({ scoreA, scoreB, status }) => {
  if (scoreA === null) {
    return (
      <div className="flex flex-col items-center gap-1 px-4">
        <Swords className="size-5 text-white/20" />
        <span
          className="text-xs text-white/30"
          style={{ fontFamily: "JetBrains Mono, monospace" }}
        >
          VS
        </span>
      </div>
    );
  }
  const aWins = scoreA > scoreB;
  return (
    <div className="flex items-center gap-3 px-2">
      <span
        className="text-3xl font-black"
        style={{
          fontFamily: "Metrophobic",
          color: aWins ? "white" : "rgba(255,255,255,0.35)",
        }}
      >
        {scoreA}
      </span>
      <span className="text-sm text-white/20 font-bold">:</span>
      <span
        className="text-3xl font-black"
        style={{
          fontFamily: "Metrophobic",
          color: !aWins ? "white" : "rgba(255,255,255,0.35)",
        }}
      >
        {scoreB}
      </span>
    </div>
  );
};

const MatchCard = ({ match, onAction }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const meta = STATUS_META[match.status];
  const StatusIcon = meta.icon;
  const gameMeta = GAME_TAGS[match.game] ?? { color: "red", bg: "red" };
  const aWins =
    match.teamA.score !== null && match.teamA.score > match.teamB.score;
  const bWins =
    match.teamB.score !== null && match.teamB.score > match.teamA.score;

  return (
    <div
      className="rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 relative"
      style={{
        ...GLASS,
        boxShadow: match.status === "live" ? `0 0 1px` : "none",
        border:
          match.status === "live"
            ? "1px solid "
            : "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* top bar */}
      <div className="flex items-center justify-between mb-3 gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          {/* game tag */}
          <span
            className="text-xs px-2 py-0.5 rounded-md font-semibold"
            style={{
              background: "blue",
              fontFamily: "JetBrains Mono, monospace",
            }}
          >
            {match.game}
          </span>
          {/* round */}
          <span
            className="text-xs text-white/35"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            {match.tournament} · {match.round}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* status badge */}
          <span
            className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-mono"
            style={{
              background: meta.bg,
              border: `1px solid ${meta.border}`,
              color: meta.color,
            }}
          >
            {match.status === "live" && (
              <span className="relative flex size-1.5">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ background: GREEN }}
                />
                <span
                  className="relative inline-flex rounded-full size-1.5"
                  style={{ background: GREEN }}
                />
              </span>
            )}
            {match.status !== "live" && <StatusIcon className="size-3" />}
            {meta.label}
          </span>

          {/* kebab menu */}
          <div className="relative">
            <button
              className="size-7 rounded-lg flex items-center justify-center text-white/30 hover:text-white hover:bg-white/8 transition-all"
              onClick={() => setMenuOpen((m) => !m)}
            >
              <MoreVertical className="size-4" />
            </button>
            {menuOpen && (
              <div
                className="absolute right-0 top-8 z-30 rounded-xl py-1 w-36 shadow-2xl"
                style={GLASS_STRONG}
              >
                {[
                  { icon: Eye, label: "View Details" },
                  { icon: Edit3, label: "Edit Match" },
                  {
                    icon: match.status === "live" ? Pause : Play,
                    label:
                      match.status === "live" ? "Pause Match" : "Start Match",
                  },
                  { icon: Trash2, label: "Delete", danger: true },
                ].map(({ icon: Icon, label, danger }) => (
                  <button
                    key={label}
                    className="flex items-center gap-2.5 w-full px-3 py-2 text-xs transition-colors hover:bg-white/5"
                    style={{
                      color: danger ? RED : "rgba(255,255,255,0.65)",
                      fontFamily: "Rajdhani, sans-serif",
                    }}
                    onClick={() => {
                      onAction(label, match);
                      setMenuOpen(false);
                    }}
                  >
                    <Icon className="size-3.5" />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* teams + score */}
      <div className="flex items-center gap-2 my-3">
        <TeamSide
          team={match.teamA}
          align="left"
          isWinner={match.status === "completed" && aWins}
        />
        <ScoreBox
          scoreA={match.teamA.score}
          scoreB={match.teamB.score}
          status={match.status}
        />
        <TeamSide
          team={match.teamB}
          align="right"
          isWinner={match.status === "completed" && bWins}
        />
      </div>

      {/* footer meta */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5 flex-wrap gap-2">
        <div
          className="flex items-center gap-3 text-xs text-white/30"
          style={{ fontFamily: "JetBrains Mono, monospace" }}
        >
          <span className="flex items-center gap-1">
            <Shield className="size-3" />
            {match.map}
          </span>
          {match.duration && (
            <span className="flex items-center gap-1">
              <Timer className="size-3" />
              {match.duration}
            </span>
          )}
          {match.status === "upcoming" && (
            <span className="flex items-center gap-1">
              <Clock className="size-3" />
              {match.scheduledAt}
            </span>
          )}
        </div>
        {match.viewers > 0 && (
          <span
            className="flex items-center gap-1 text-xs"
            style={{ color: AMBER, fontFamily: "JetBrains Mono, monospace" }}
          >
            <Eye className="size-3" />
            {match.viewers.toLocaleString()} watching
          </span>
        )}
        <span
          className="text-xs text-white/20"
          style={{ fontFamily: "JetBrains Mono, monospace" }}
        >
          {match.id}
        </span>
      </div>
    </div>
  );
};

// ─── Stats strip ──────────────────────────────────────────────────────────────
const QuickStat = ({ icon: Icon, label, value }) => (
  <div
    className="flex items-center gap-3 rounded-xl px-4 py-3 flex-1 min-w-0"
    style={{ ...GLASS, border: `1px solid lightblue` }}
  >
    <div
      className="size-8 rounded-lg flex items-center justify-center shrink-0"
      style={{ background: ``, border: `1px solid` }}
    >
      <Icon className="size-4 text-blue-300" />
    </div>
    <div className="min-w-0">
      <p
        className="text-lg font-black text-white leading-none"
        style={{ fontFamily: "Metrophobic" }}
      >
        {value}
      </p>
      <p
        className="text-xs text-white/35 mt-0.5 truncate"
        style={{ fontFamily: "JetBrains Mono, monospace" }}
      >
        {label}
      </p>
    </div>
  </div>
);

// ─── Schedule Modal ───────────────────────────────────────────────────────────
const ScheduleModal = ({ onClose }) => {
  const [form, setForm] = useState({
    tournament: "Valorant Champions Cup",
    game: "Valorant",
    round: "Quarter-Final",
    teamA: "",
    teamB: "",
    map: "",
    time: "",
    date: "",
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.10)",
    borderRadius: "10px",
    padding: "10px 14px",
    color: "white",
    fontSize: "13px",
    fontFamily: "Rajdhani, sans-serif",
    width: "100%",
    outline: "none",
  };
  const labelStyle = {
    fontSize: "10px",
    color: "rgba(255,255,255,0.35)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: "5px",
    display: "block",
    fontFamily: "JetBrains Mono, monospace",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
    >
      <div
        className="rounded-2xl p-6 w-full max-w-lg relative"
        style={GLASS_STRONG}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3
              className="text-lg font-bold text-white"
              style={{ fontFamily: "Metrophobic" }}
            >
              Schedule New Match
            </h3>
            <p
              className="text-xs text-white/35 mt-0.5"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              Fill in match details below
            </p>
          </div>
          <button
            className="size-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/8 transition-all"
            onClick={onClose}
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label style={labelStyle}>Tournament</label>
              <select
                style={inputStyle}
                value={form.tournament}
                onChange={(e) => set("tournament", e.target.value)}
              >
                {[
                  "Valorant Champions Cup",
                  "BGMI Pro League S3",
                  "CS2 Invitational",
                  "Rocket League Open",
                  "Apex Legends Circuit",
                ].map((t) => (
                  <option key={t} style={{ background: "#0b0e14" }}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Round</label>
              <select
                style={inputStyle}
                value={form.round}
                onChange={(e) => set("round", e.target.value)}
              >
                {["Group Stage", "Quarter-Final", "Semi-Final", "Final"].map(
                  (r) => (
                    <option key={r} style={{ background: "#0b0e14" }}>
                      {r}
                    </option>
                  ),
                )}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label style={labelStyle}>Team A</label>
              <input
                style={inputStyle}
                placeholder="e.g. NightOwls"
                value={form.teamA}
                onChange={(e) => set("teamA", e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Team B</label>
              <input
                style={inputStyle}
                placeholder="e.g. PhantomEdge"
                value={form.teamB}
                onChange={(e) => set("teamB", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label style={labelStyle}>Map / Arena</label>
              <input
                style={inputStyle}
                placeholder="e.g. Ascent"
                value={form.map}
                onChange={(e) => set("map", e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Game</label>
              <select
                style={inputStyle}
                value={form.game}
                onChange={(e) => set("game", e.target.value)}
              >
                {["Valorant", "BGMI", "CS2", "RL", "Apex"].map((g) => (
                  <option key={g} style={{ background: "#0b0e14" }}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label style={labelStyle}>Date</label>
              <input
                type="date"
                style={inputStyle}
                value={form.date}
                onChange={(e) => set("date", e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Time</label>
              <input
                type="time"
                style={inputStyle}
                value={form.time}
                onChange={(e) => set("time", e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white/50 hover:text-white transition-colors"
            style={{
              border: "1px solid rgba(255,255,255,0.10)",
              fontFamily: "Rajdhani, sans-serif",
            }}
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="flex-1 py-2.5 rounded-xl text-sm font-black text-white transition-all active:scale-[0.98]"
            style={{
              background: `linear-gradient(135deg, blue, cyan)`,
              fontFamily: "Rajdhani, sans-serif",
              letterSpacing: "0.05em",
            }}
            onClick={onClose}
          >
            SCHEDULE MATCH
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Main ─────────────────────────────────────────────────────────────────────
const FILTERS = ["All", "Live", "Upcoming", "Completed", "Cancelled"];

const OrganizerMatches = () => {
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [activeFilter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [notification, setNote] = useState(null);
  const [tick, setTick] = useState(0);

  // live score ticker
  useEffect(() => {
    const iv = setInterval(() => {
      setTick((t) => t + 1);
      setMatches((prev) =>
        prev.map((m) => {
          if (m.status !== "live") return m;
          return {
            ...m,
            teamA: {
              ...m.teamA,
              score: m.teamA.score + (rand(0, 4) === 0 ? 1 : 0),
            },
            teamB: {
              ...m.teamB,
              score: m.teamB.score + (rand(0, 4) === 0 ? 1 : 0),
            },
            viewers: m.viewers + rand(-10, 30),
          };
        }),
      );
    }, 3000);
    return () => clearInterval(iv);
  }, []);

  const notify = (msg) => {
    setNote(msg);
    setTimeout(() => setNote(null), 3000);
  };

  const handleAction = (action, match) => {
    if (action === "Delete")
      setMatches((prev) => prev.filter((m) => m.id !== match.id));
    else if (action === "Start Match")
      setMatches((prev) =>
        prev.map((m) =>
          m.id === match.id
            ? {
                ...m,
                status: "live",
                teamA: { ...m.teamA, score: 0 },
                teamB: { ...m.teamB, score: 0 },
              }
            : m,
        ),
      );
    else if (action === "Pause Match")
      setMatches((prev) =>
        prev.map((m) =>
          m.id === match.id ? { ...m, status: "completed" } : m,
        ),
      );
    notify(`${action} → ${match.id}`);
  };

  const filtered = matches.filter((m) => {
    const matchesFilter =
      activeFilter === "All" || m.status === activeFilter.toLowerCase();
    const matchesSearch =
      !search ||
      m.teamA.name.toLowerCase().includes(search.toLowerCase()) ||
      m.teamB.name.toLowerCase().includes(search.toLowerCase()) ||
      m.tournament.toLowerCase().includes(search.toLowerCase()) ||
      m.game.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const counts = {
    live: matches.filter((m) => m.status === "live").length,
    upcoming: matches.filter((m) => m.status === "upcoming").length,
    completed: matches.filter((m) => m.status === "completed").length,
    cancelled: matches.filter((m) => m.status === "cancelled").length,
  };

  return (
    <div className="px-4 sm:px-6 pb-10 pt-2 space-y-6 relative z-10">
      <div className="absolute inset-0 z-[-1] pointer-events-none">
        <img
          alt="Atmospheric background for a professional gaming platform. High-tech obsidian and dark charcoal architectural space."
          className="w-screen fixed top-0 bottom-0 h-screen object-cover opacity-60 mix-blend-luminosity pointer-events-none"
          src={bg}
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent pointer-events-none"></div>
        <div className="absolute inset-0 bg-linear-to-r from-background/90 via-background/60 to-transparent pointer-events-none"></div>
      </div>

      {/* ── notification toast ─────────────────────────────────────────── */}
      {notification && (
        <div
          className="fixed top-4 right-4 z-50 px-4 py-3 rounded-xl text-sm text-white shadow-2xl transition-all"
          style={{
            ...GLASS_STRONG,
            border: `1px solid ${PURPLE}44`,
            fontFamily: "Rajdhani, sans-serif",
          }}
        >
          ✓ {notification}
        </div>
      )}

      {/* ── schedule modal ─────────────────────────────────────────────── */}
      {showModal && <ScheduleModal onClose={() => setShowModal(false)} />}

      {/* ── page header ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2
            className="text-2xl sm:text-3xl font-bold text-white"
            style={{ fontFamily: "Metrophobic", letterSpacing: "0.03em" }}
          >
            Match Management
          </h2>
          <p
            className="text-sm text-white/35 mt-0.5 flex items-center gap-2"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            <Wifi className="size-3.5 text-green-500" />
            <span>Live scores update every 3 s</span>
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black text-white transition-all active:scale-[0.98] hover:opacity-90 shrink-0"
          style={{
            background: `linear-gradient(135deg, blue, cyan)`,
            fontFamily: "Rajdhani, sans-serif",
            letterSpacing: "0.05em",
          }}
          onClick={() => setShowModal(true)}
        >
          <Plus className="size-4" />
          SCHEDULE MATCH
        </button>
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

      {/* ── quick stats ────────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-3">
        <QuickStat icon={Zap} label="Live Now" value={counts.live} />
        <QuickStat icon={Clock} label="Upcoming" value={counts.upcoming} />
        <QuickStat
          icon={CheckCircle2}
          label="Completed"
          value={counts.completed}
        />
        <QuickStat icon={Swords} label="Total" value={matches.length} />
      </div>

      {/* ── search + filter bar ────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/25 pointer-events-none" />
          <input
            type="text"
            placeholder="Search teams, tournaments, games…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all"
            style={{
              ...GLASS,
              fontFamily: "Rajdhani, sans-serif",
              caretColor: "white",
            }}
            onFocus={(e) => (e.target.style.border = `1px solid`)}
            onBlur={(e) => (e.target.style.border = "1px solid")}
          />
        </div>

        {/* filter pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 shrink-0">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f;
            const fMeta = STATUS_META[f.toLowerCase()] ?? null;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  background: isActive
                    ? fMeta
                      ? fMeta.bg
                      : `rgba(139,92,246,0.18)`
                    : "rgba(255,255,255,0.04)",
                  border: isActive
                    ? `1px solid ${fMeta ? fMeta.border : PURPLE}`
                    : "1px solid rgba(255,255,255,0.07)",
                  color: isActive
                    ? fMeta
                      ? fMeta.color
                      : "white"
                    : "rgba(255,255,255,0.45)",
                }}
              >
                {f}
                {f !== "All" && (
                  <span className="ml-1.5 opacity-60">
                    {counts[f.toLowerCase()] ?? 0}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── match grid ─────────────────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <div
          className="rounded-2xl p-16 flex flex-col items-center justify-center"
          style={GLASS}
        >
          <Swords className="size-10 text-white/15 mb-4" />
          <p
            className="text-white/30 text-sm"
            style={{ fontFamily: "Rajdhani, sans-serif" }}
          >
            No matches found
          </p>
          <p
            className="text-white/15 text-xs mt-1"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            Try adjusting your filters
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((m) => (
            <MatchCard key={m.id} match={m} onAction={handleAction} />
          ))}
        </div>
      )}

      {/* ── upcoming timeline ──────────────────────────────────────────── */}
      {matches.filter((m) => m.status === "upcoming").length > 0 && (
        <div className="rounded-2xl p-5" style={GLASS}>
          <div className="flex items-center justify-between mb-4">
            <h3
              className="text-base font-bold text-white"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              Today's Schedule
            </h3>
            <span
              className="text-xs text-white/30"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>

          <div className="relative pl-6">
            {matches
              .filter((m) => m.status === "upcoming")
              .sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt))
              .map((m, i) => {
                const gameMeta = GAME_TAGS[m.game] ?? {
                  color: "cyan",
                  bg: "rgba(6,182,212,0.1)",
                };
                return (
                  <div key={m.id} className="relative mb-4 last:mb-0">
                    <div
                      className="rounded-xl px-4 py-3 flex items-center gap-4"
                      style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                    >
                      <span
                        className="text-sm font-black text-white/60 w-12 shrink-0"
                        style={{ fontFamily: "Metrophobic" }}
                      >
                        {m.scheduledAt}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-sm font-bold text-white truncate"
                          style={{ fontFamily: "Rajdhani, sans-serif" }}
                        >
                          {m.teamA.name}{" "}
                          <span className="text-white/30">vs</span>{" "}
                          {m.teamB.name}
                        </p>
                        <p
                          className="text-xs text-white/30 mt-0.5"
                          style={{ fontFamily: "JetBrains Mono, monospace" }}
                        >
                          {m.tournament} · {m.round} · {m.map}
                        </p>
                      </div>
                      <span
                        className="text-xs px-2 py-0.5 rounded-md shrink-0"
                        style={{
                          background: "black",
                          color: "lightblue",
                          fontWeight: "bold",
                          fontFamily: "JetBrains Mono, monospace",
                        }}
                      >
                        {m.game}
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
};

export default OrganizerMatches;
