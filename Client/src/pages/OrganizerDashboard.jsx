import { useState, useEffect, useRef } from "react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  Users, Activity, DollarSign,
  ChevronUp, ChevronDown, Wifi,
  Clock, Target, Flame, Trophy, Zap, Shield,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import bg from "../assets/screen1.png";

// ─── helpers ──────────────────────────────────────────────────────────────────
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const nowStr = () =>
  new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

function generateInitialSeries(points = 20) {
  return Array.from({ length: points }, (_, i) => ({
    t: `${String(i).padStart(2, "0")}:00`,
    players: rand(120, 800),
    revenue: rand(200, 1800),
    matches: rand(5, 40),
  }));
}

// ─── shared design tokens ─────────────────────────────────────────────────────
const GLASS = {
  background: "rgba(10,12,26,0.72)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.07)",
};
const PURPLE = "#8b5cf6";
const CYAN = "#06b6d4";
const GREEN = "#22c55e";

// ─── StatCard ─────────────────────────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, delta, positive, color = CYAN, pulse }) => (
  <div
    className="rounded-2xl p-5 flex flex-col gap-3 relative overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
    style={GLASS}
  >
    <div
      className="absolute inset-0 opacity-10 pointer-events-none"
    />
    <div className="flex items-start justify-between">
      <div
        className="size-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ border: `1px solid ${color}40`, background: `${color}15` }}
      >
        <Icon className="size-5" style={{ color }} />
      </div>
      {pulse && (
        <span className="flex items-center gap-1.5 text-xs font-mono" >
          <span className="relative flex size-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: GREEN }} />
          </span>
          LIVE
        </span>
      )}
    </div>
    <div>
      <p className="text-3xl font-bold text-white tracking-tight" style={{ fontFamily: "Metrophobic" }}>
        {value}
      </p>
      <p className="text-xs text-white/40 mt-0.5 uppercase tracking-widest" style={{ fontFamily: "JetBrains Mono, monospace" }}>
        {label}
      </p>
    </div>
    <div className="flex items-center gap-1 text-xs font-semibold" style={{ fontFamily: "Rajdhani, sans-serif" }}>
      {positive
        ? <ChevronUp className="size-3.5" />
        : <ChevronDown className="size-3.5" />}
      <span style={{ color: positive ? GREEN : "#f87171" }}>{delta}</span>
      <span className="text-white/30 font-normal ml-1">vs last hour</span>
    </div>
  </div>
);

// ─── custom tooltip ───────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl px-4 py-3 text-xs shadow-2xl"
      style={{ background: "rgba(10,12,26,0.95)", border: "1px solid rgba(255,255,255,0.1)", fontFamily: "JetBrains Mono, monospace" }}
    >
      <p className="text-white/50 mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }} className="leading-relaxed">
          {p.name}: <span className="text-white font-bold">{p.value}</span>
        </p>
      ))}
    </div>
  );
};

// ─── SectionHeader ────────────────────────────────────────────────────────────
const SectionHeader = ({ title, subtitle, live }) => (
  <div className="flex items-center justify-between mb-4">
    <div>
      <h3 className="text-base font-bold text-white" style={{ fontFamily: "Rajdhani, sans-serif", letterSpacing: "0.04em" }}>
        {title}
      </h3>
      {subtitle && (
        <p className="text-xs text-white/35 mt-0.5" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          {subtitle}
        </p>
      )}
    </div>
    {live && (
      <span
        className="text-xs px-2.5 py-1 rounded-full font-mono tracking-widest"
        style={{ background: "blue", border: "1px solid", color: "white" }}
      >
        ● REAL-TIME
      </span>
    )}
  </div>
);

// ─── Activity feed ────────────────────────────────────────────────────────────
const ACTIVITY_COLORS = { join: "lightblue", win: "pink", start: "red", end: "#f87171" };
const ACTIVITY_ICONS = { join: Users, win: Trophy, start: Zap, end: Shield };

const ActivityItem = ({ type, player, tournament, time }) => {
  const color = ACTIVITY_COLORS[type] ?? CYAN;
  const Icon = ACTIVITY_ICONS[type] ?? Activity;
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-white/5 last:border-0">
      <div
        className="size-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
        style={{ background: `black`, border: `1px solid` }}
      >
        <Icon className="size-3.5" style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-white/80" style={{ fontFamily: "Rajdhani, sans-serif" }}>
          <span className="font-semibold text-white">{player}</span>{" "}
          {type === "join" && "joined"}
          {type === "win" && "won in"}
          {type === "start" && "started"}
          {type === "end" && "ended"}{" "}
          <span style={{ color }}>{tournament}</span>
        </p>
        <p className="text-xs text-white/25 mt-0.5" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          {time}
        </p>
      </div>
    </div>
  );
};

// ─── Tournament row ───────────────────────────────────────────────────────────
const TOURNAMENT_DATA = [
  { name: "Valorant Champions Cup", game: "Valorant", players: 128, max: 128, prize: "$5,000", status: "live" },
  { name: "BGMI Pro League S3", game: "BGMI", players: 64, max: 64, prize: "$2,500", status: "live" },
  { name: "CS2 Invitational", game: "CS2", players: 48, max: 64, prize: "$3,200", status: "upcoming" },
  { name: "Rocket League Open", game: "RL", players: 24, max: 32, prize: "$800", status: "upcoming" },
  { name: "Apex Legends Circuit", game: "Apex", players: 60, max: 60, prize: "$1,500", status: "ended" },
];

const STATUS_STYLE = {
  live: { bg: "blue", border: "1px solid" },
  upcoming: { bg: "purple", border: "1px solid" },
  ended: { bg: "black", border: "1px solid" },
};

const TournamentRow = ({ name, game, players, max, prize, status }) => {
  const s = STATUS_STYLE[status];
  const pct = Math.round((players / max) * 100);
  return (
    <div className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white truncate" style={{ fontFamily: "Rajdhani, sans-serif" }}>
          {name}
        </p>
        <p className="text-xs text-white/30 mt-0.5" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          {game}
        </p>
      </div>
      <div className="hidden sm:flex flex-col items-end gap-1 w-28">
        <p className="text-xs text-white/40" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          {players}/{max}
        </p>
        <div className="w-full h-1 rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${pct}%`, background: pct === 100 ? "lightblue" : `linear-gradient(90deg, blue, red)` }}
          />
        </div>
      </div>
      <p className="text-sm font-bold text-white/70 w-16 text-right" style={{ fontFamily: "Rajdhani, sans-serif" }}>
        {prize}
      </p>
      <span
        className="text-xs px-2.5 py-1 rounded-full font-mono capitalize shrink-0"
        style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.color }}
      >
        {status === "live" ? "● " : ""}{status}
      </span>
    </div>
  );
};

// ─── Radial gauge ─────────────────────────────────────────────────────────────
const GaugeChart = ({ value, label, color }) => (
  <div className="flex flex-col items-center gap-1">
    <div className="relative size-24">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="70%"
          outerRadius="100%"
          data={[{ value, fill: color }]}
          startAngle={210}
          endAngle={-30}
        >
          <RadialBar
            background={{ fill: "rgba(255,255,255,0.05)" }}
            dataKey="value"
            cornerRadius={6}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-white" style={{ fontFamily: "Metrophobic" }}>{value}%</span>
      </div>
    </div>
    <p className="text-xs text-white/40 text-center" style={{ fontFamily: "JetBrains Mono, monospace" }}>{label}</p>
  </div>
);

// ─── main ─────────────────────────────────────────────────────────────────────
const OrganizerDashboard = () => {
  const [series, setSeries] = useState(generateInitialSeries);
  const [stats, setStats] = useState({ players: 1284, revenue: 42860, matches: 317, live: 12 });
  const [activity, setActivity] = useState([
    { id: 1, type: "start", player: "Admin", tournament: "Valorant Champions Cup", time: nowStr() },
    { id: 2, type: "join", player: "ProSniper", tournament: "BGMI Pro League S3", time: nowStr() },
    { id: 3, type: "win", player: "NightOwl", tournament: "Valorant Champions Cup", time: nowStr() },
    { id: 4, type: "join", player: "XFury99", tournament: "CS2 Invitational", time: nowStr() },
    { id: 5, type: "end", player: "Admin", tournament: "Apex Legends Circuit", time: nowStr() },
  ]);
  const [health, setHealth] = useState({ cpu: 42, mem: 67, net: 88 });
  const idRef = useRef(6);

  // real-time ticker (2.5 s)
  useEffect(() => {
    const interval = setInterval(() => {
      setSeries(prev => [
        ...prev.slice(-19),
        { t: nowStr(), players: rand(120, 900), revenue: rand(100, 2200), matches: rand(5, 45) },
      ]);
      setStats(prev => ({
        players: prev.players + rand(-3, 8),
        revenue: prev.revenue + rand(10, 120),
        matches: prev.matches + rand(0, 2),
        live: Math.max(1, prev.live + rand(-1, 1)),
      }));
      const types = ["join", "win", "join", "join", "start"];
      const playerNames = ["ProSniper", "XFury99", "NightOwl", "SwiftBlade", "IronFist", "GhostAce", "CyberHawk"];
      const tournaments = ["Valorant Champions Cup", "BGMI Pro League S3", "CS2 Invitational", "Rocket League Open"];
      setActivity(prev => [
        {
          id: idRef.current++,
          type: types[rand(0, types.length - 1)],
          player: playerNames[rand(0, playerNames.length - 1)],
          tournament: tournaments[rand(0, tournaments.length - 1)],
          time: nowStr(),
        },
        ...prev.slice(0, 9),
      ]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // health ticker (3 s)
  useEffect(() => {
    const iv = setInterval(() => {
      setHealth(h => ({
        cpu: Math.min(99, Math.max(10, h.cpu + rand(-5, 5))),
        mem: Math.min(99, Math.max(30, h.mem + rand(-3, 3))),
        net: Math.min(99, Math.max(50, h.net + rand(-4, 4))),
      }));
    }, 3000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="px-4 sm:px-6 pb-10 pt-2 space-y-6">
      <div className="absolute inset-0 z-[-1] pointer-events-none">
              <img
                alt="Atmospheric background for a professional gaming platform. High-tech obsidian and dark charcoal architectural space."
                className="w-screen fixed top-0 bottom-0 h-screen object-cover opacity-60 mix-blend-luminosity pointer-events-none"
                src={bg}
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent pointer-events-none"></div>
              <div className="absolute inset-0 bg-linear-to-r from-background/90 via-background/60 to-transparent pointer-events-none"></div>
            </div>

      {/* greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white" style={{ fontFamily: "Metrophobic", letterSpacing: "0.03em" }}>
            Organizer Dashboard
          </h2>
          <p className="text-sm text-white mt-0.5" style={{ fontFamily: "JetBrains Mono, monospace" }}>
            All systems operational · {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          <Wifi className="size-3.5" style={{ color: "white" }} />
          <span style={{ color: "lightyellow" }}>Connected · Live Feed</span>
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

      {/* stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Active Players" value={stats.players.toLocaleString()} delta="+3.2%" positive pulse />
        <StatCard icon={DollarSign} label="Total Revenue" value={`$${stats.revenue.toLocaleString()}`} delta="+8.7%" positive pulse />
        <StatCard icon={Activity} label="Matches Played" value={stats.matches.toLocaleString()} delta="+12%" positive pulse />
        <StatCard icon={Flame} label="Live Tournaments" value={stats.live} delta="-1" positive={false} pulse />
      </div>

      {/* area chart */}
      <div className="rounded-2xl p-5" style={GLASS}>
        <SectionHeader title="Active Players · Live" subtitle="Updates every 2.5 s" live />
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={series} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradPlayers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={CYAN} stopOpacity={0.25} />
                <stop offset="95%" stopColor={CYAN} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="t" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 10, fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 10, fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="players" name="Players" stroke={CYAN} strokeWidth={2} fill="url(#gradPlayers)" dot={false} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* revenue + matches */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl p-5" style={GLASS}>
          <SectionHeader title="Revenue Stream" subtitle="Per-interval earnings" live />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={series.slice(-10)} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={14}>
              <defs>
                <linearGradient id="gradRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={GREEN} stopOpacity={0.9} />
                  <stop offset="100%" stopColor={GREEN} stopOpacity={0.3} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="t" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 9, fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 9, fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" name="Revenue $" fill="url(#gradRev)" radius={[4, 4, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl p-5" style={GLASS}>
          <SectionHeader title="Concurrent Matches" subtitle="Active matches per interval" live />
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={series.slice(-10)} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="t" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 9, fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 9, fontFamily: "JetBrains Mono" }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="matches" name="Matches" stroke={PURPLE} strokeWidth={2.5} dot={{ fill: PURPLE, r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: PURPLE }} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* tournaments + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl p-5" style={GLASS}>
          <SectionHeader title="Tournament Overview" subtitle="All managed tournaments" />
          {TOURNAMENT_DATA.map(t => <TournamentRow key={t.name} {...t} />)}
        </div>
        <div className="rounded-2xl p-5 flex flex-col" style={GLASS}>
          <SectionHeader title="Live Activity" subtitle="Platform events" live />
          <div className="overflow-y-auto max-h-72">
            {activity.map(a => <ActivityItem key={a.id} {...a} />)}
          </div>
        </div>
      </div>

      {/* server health */}
      <div className="rounded-2xl p-5" style={GLASS}>
        <SectionHeader title="Infrastructure Health" subtitle="Server metrics — updates every 3 s" live />
        <div className="flex flex-wrap gap-6 justify-around mt-2">
          <GaugeChart value={health.cpu} label="CPU Usage" color={"gray"} />
          <GaugeChart value={health.mem} label="Memory" color={"lightblue"} />
          <GaugeChart value={health.net} label="Network I/O" color={"gray"} />
          <GaugeChart value={68} label="Storage" color={`lightblue`} />
          <div className="flex flex-col items-center gap-2">
            <div className="size-24 rounded-2xl flex flex-col items-center justify-center" style={{ background: "black", border: `1px solid` }}>
              <Clock className="size-5 mb-1" style={{ color: "blue" }} />
              <span className="text-base font-bold text-white" style={{ fontFamily: "Metrophobic" }}>99.9%</span>
            </div>
            <p className="text-xs text-white/40" style={{ fontFamily: "JetBrains Mono, monospace" }}>Uptime</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="size-24 rounded-2xl flex flex-col items-center justify-center" style={{ background: "black", border: `1px solid` }}>
              <Target className="size-5 mb-1" style={{ color: "blue" }} />
              <span className="text-base font-bold text-white" style={{ fontFamily: "Metrophobic" }}>{rand(14, 32)}ms</span>
            </div>
            <p className="text-xs text-white/40" style={{ fontFamily: "JetBrains Mono, monospace" }}>Avg Ping</p>
          </div>
        </div>
      </div>

      {/* top performers */}
      <div className="rounded-2xl p-5" style={GLASS}>
        <SectionHeader title="Top Performers This Week" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { rank: 1, name: "ProSniper", score: 9840, wins: 24, color: "lightblue" },
            { rank: 2, name: "GhostAce", score: 9210, wins: 22, color: "lightblue" },
            { rank: 3, name: "NightOwl", score: 8900, wins: 19, color: "lightblue" },
            { rank: 4, name: "XFury99", score: 8450, wins: 17, color: "lightblue" },
            { rank: 5, name: "SwiftBlade", score: 7980, wins: 15, color: "lightblue" },
          ].map(({ rank, name, score, wins, color }) => (
            <div
              key={rank}
              className="rounded-xl p-3.5 text-center transition-transform duration-200 hover:-translate-y-0.5"
              style={{ background: `black`, border: `1px solid ${color || "#38bdf8"}` }}
            >
              <div className="size-9 rounded-lg flex items-center justify-center mx-auto mb-2 text-sm font-bold text-white" style={{ border: `1px solid blue` }}>
                #{rank}
              </div>
              <p className="text-sm font-bold text-white truncate" style={{ fontFamily: "Rajdhani, sans-serif" }}>{name}</p>
              <p className="text-xs mt-1" style={{ fontFamily: "JetBrains Mono, monospace" }}>{score.toLocaleString()} pts</p>
              <p className="text-xs text-white/30 mt-0.5" style={{ fontFamily: "JetBrains Mono, monospace" }}>{wins}W</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default OrganizerDashboard;