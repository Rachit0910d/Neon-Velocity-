import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from "recharts";
import {
  DollarSign, TrendingUp, ArrowLeft, Download, Filter, 
  Wallet, CreditCard, Activity, ArrowUpRight, ArrowDownRight, Zap
} from "lucide-react";
import bg from "../assets/screen1.png";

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
const AMBER = "#f59e0b";
const RED = "#ef4444";

// ─── mock data generators ─────────────────────────────────────────────────────
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const nowStr = () => new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

const initialRevenueData = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  entryFees: rand(500, 2000),
  sponsorships: rand(200, 800),
  total: 0
})).map(d => ({ ...d, total: d.entryFees + d.sponsorships }));

const initialMatchProfits = [
  { id: "M1029", game: "Valorant", players: 10, pool: 500, profit: 50 },
  { id: "M1030", game: "BGMI", players: 100, pool: 1000, profit: 100 },
  { id: "M1031", game: "CS2", players: 10, pool: 250, profit: 25 },
  { id: "M1032", game: "Rocket League", players: 6, pool: 120, profit: 12 },
  { id: "M1033", game: "Apex Legends", players: 60, pool: 600, profit: 60 },
  { id: "M1034", game: "Valorant", players: 10, pool: 800, profit: 80 },
];

const RECENT_TRANSACTIONS = [
  { id: "TX-9921", type: "Entry Fee", user: "ProSniper", amount: "+$50.00", status: "completed", date: "2 mins ago" },
  { id: "TX-9920", type: "Prize Payout", user: "GhostAce", amount: "-$400.00", status: "processing", date: "15 mins ago" },
  { id: "TX-9919", type: "Sponsorship", user: "Razer", amount: "+$1,200.00", status: "completed", date: "1 hour ago" },
  { id: "TX-9918", type: "Entry Fee", user: "NightOwl", amount: "+$25.00", status: "completed", date: "2 hours ago" },
];

// ─── StatCard ─────────────────────────────────────────────────────────────────
const StatCard = ({ title, value, subtitle, trend, positive, icon: Icon, color }) => (
  <div className="rounded-2xl p-5 relative overflow-hidden group" style={GLASS}>
    <div className="absolute top-0 right-0 p-4 opacity-20 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-40">
      <Icon className="size-16" style={{ color }} />
    </div>
    <div className="relative z-10 flex flex-col h-full justify-between gap-4">
      <div className="flex justify-between items-start">
        <h3 className="text-sm text-white/60 font-mono tracking-wider">{title}</h3>
        <div className="size-8 rounded-lg flex items-center justify-center border" style={{ background: `${color}15`, borderColor: `${color}40`, color }}>
          <Icon className="size-4" />
        </div>
      </div>
      <div>
        <p className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "Metrophobic" }}>{value}</p>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-bold flex items-center ${positive ? 'text-green-400' : 'text-red-400'}`} style={{ fontFamily: "Rajdhani, sans-serif" }}>
            {positive ? <ArrowUpRight className="size-3 mr-1" /> : <ArrowDownRight className="size-3 mr-1" />}
            {trend}
          </span>
          <span className="text-xs text-white/40 font-mono">{subtitle}</span>
        </div>
      </div>
    </div>
  </div>
);

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl p-4 shadow-2xl backdrop-blur-xl" style={{ background: "rgba(10,12,26,0.9)", border: "1px solid rgba(255,255,255,0.1)", fontFamily: "JetBrains Mono, monospace" }}>
      <p className="text-white/50 mb-3 text-xs">{label}</p>
      {payload.map((p, idx) => (
        <div key={idx} className="flex items-center justify-between gap-6 mb-1 text-sm">
          <span style={{ color: p.color }}>{p.name}</span>
          <span className="text-white font-bold">${p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const OrganizerRevenue = () => {
  const [revenueData, setRevenueData] = useState(initialRevenueData);
  const [matchProfits, setMatchProfits] = useState(initialMatchProfits);
  
  // Real-time match profit simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setMatchProfits(prev => {
        // Randomly update 1 or 2 matches to simulate ongoing changes
        const newProfits = [...prev];
        const idxToUpdate = rand(0, newProfits.length - 1);
        const bump = rand(5, 20);
        newProfits[idxToUpdate] = {
          ...newProfits[idxToUpdate],
          pool: newProfits[idxToUpdate].pool + bump * 10,
          profit: newProfits[idxToUpdate].profit + bump
        };
        
        // Sort by profit descending
        return newProfits.sort((a, b) => b.profit - a.profit);
      });
      
      // Also occasionally append a new data point to the revenue area chart
      if (rand(1, 10) > 8) {
        setRevenueData(prev => {
          const entryFees = rand(1500, 2500);
          const sponsorships = rand(500, 1000);
          return [
            ...prev.slice(1),
            { time: nowStr(), entryFees, sponsorships, total: entryFees + sponsorships }
          ];
        });
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="px-4 sm:px-6 pb-10 pt-4 space-y-6 min-h-screen">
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
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight" style={{ fontFamily: "Metrophobic" }}>
              Revenue & Financials
            </h1>
            <p className="text-sm text-white/50 mt-1" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              Track real-time platform earnings, match profits, and payouts.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/organizer-home"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:bg-white/10"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', fontFamily: "Rajdhani, sans-serif" }}
            >
              <ArrowLeft className="size-4" />
              Back
            </Link>
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-colors shadow-[0_0_15px_rgba(139,92,246,0.3)]"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              <Download className="size-4" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="TOTAL REVENUE" value="$124,592.00" subtitle="vs last month" trend="+14.5%" positive={true} icon={DollarSign} color={GREEN} />
          <StatCard title="PLATFORM PROFIT" value="$12,459.20" subtitle="vs last month" trend="+18.2%" positive={true} icon={TrendingUp} color={PURPLE} />
          <StatCard title="PENDING PAYOUTS" value="$4,200.00" subtitle="requires action" trend="-2.4%" positive={false} icon={CreditCard} color={AMBER} />
          <StatCard title="ACTIVE WALLET" value="$58,290.50" subtitle="available balance" trend="+5.0%" positive={true} icon={Wallet} color={CYAN} />
        </div>

        {/* Main Charts Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Revenue Over Time Chart */}
          <div className="lg:col-span-2 rounded-2xl p-6" style={GLASS}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Rajdhani, sans-serif" }}>Revenue Breakdown</h2>
                <p className="text-xs text-white/40 mt-1 font-mono">Entry Fees vs Sponsorships (Last 24h)</p>
              </div>
              <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white transition-colors">
                <Filter className="size-4" />
              </button>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorEntry" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={PURPLE} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={PURPLE} stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorSponsor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={CYAN} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={CYAN} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="entryFees" name="Entry Fees" stroke={PURPLE} strokeWidth={2} fillOpacity={1} fill="url(#colorEntry)" />
                  <Area type="monotone" dataKey="sponsorships" name="Sponsorships" stroke={CYAN} strokeWidth={2} fillOpacity={1} fill="url(#colorSponsor)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Real-time Match Profits */}
          <div className="rounded-2xl p-6 flex flex-col" style={GLASS}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Rajdhani, sans-serif" }}>Live Match Profits</h2>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="relative flex size-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full size-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs text-white/50 font-mono">Updating real-time</span>
                </div>
              </div>
            </div>
            
            <div className="flex-1 overflow-hidden">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={matchProfits} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" horizontal={true} vertical={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="id" type="category" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} width={50} />
                  <Tooltip cursor={{ fill: "rgba(255,255,255,0.05)" }} content={<CustomTooltip />} />
                  <Bar dataKey="profit" name="Platform Profit" radius={[0, 4, 4, 0]} barSize={16}>
                    {matchProfits.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? GREEN : index === 1 ? CYAN : PURPLE} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Recent Transactions List */}
          <div className="rounded-2xl p-6" style={GLASS}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Rajdhani, sans-serif" }}>Recent Transactions</h2>
              <button className="text-xs text-purple-400 hover:text-purple-300 font-mono">View All</button>
            </div>
            <div className="space-y-4">
              {RECENT_TRANSACTIONS.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                      {tx.amount.startsWith('+') ? <ArrowDownRight className="size-5 text-green-400" /> : <ArrowUpRight className="size-5 text-amber-400" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white" style={{ fontFamily: "Rajdhani, sans-serif" }}>{tx.type}</p>
                      <p className="text-xs text-white/40 font-mono">{tx.user} · {tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${tx.amount.startsWith('+') ? 'text-green-400' : 'text-white'}`} style={{ fontFamily: "JetBrains Mono, monospace" }}>
                      {tx.amount}
                    </p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border uppercase ${tx.status === 'completed' ? 'border-green-500/30 text-green-400 bg-green-500/10' : 'border-amber-500/30 text-amber-400 bg-amber-500/10'}`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profit Margin Analysis */}
          <div className="rounded-2xl p-6" style={GLASS}>
             <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Rajdhani, sans-serif" }}>Profit Margin Analysis</h2>
            </div>
            <div className="space-y-6">
              {[
                { label: "Valorant Tournaments", margin: 12, value: "$4,250", color: "#ef4444" },
                { label: "BGMI Leagues", margin: 15, value: "$3,800", color: "#f59e0b" },
                { label: "CS2 Showdowns", margin: 10, value: "$2,100", color: "#eab308" },
                { label: "Sponsorships (Direct)", margin: 100, value: "$2,309", color: "#06b6d4" },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm text-white/80" style={{ fontFamily: "Rajdhani, sans-serif" }}>{item.label}</span>
                    <div className="text-right">
                      <span className="text-sm font-bold text-white block" style={{ fontFamily: "JetBrains Mono, monospace" }}>{item.value}</span>
                      <span className="text-[10px] text-white/40">{item.margin}% margin</span>
                    </div>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out" 
                      style={{ width: `${item.margin}%`, background: item.color, boxShadow: `0 0 10px ${item.color}80` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrganizerRevenue;
