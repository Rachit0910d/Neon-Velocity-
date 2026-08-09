import React from "react";
import Footer from "../components/Footer.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice.js";
import api from "../api/axios.js";
import { Users, Trophy, DollarSign, Mail, MapPin, Globe, ShieldCheck } from "lucide-react";

const OrganizerProfile = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Mock data for organizer if no real data is present
  const organizerData = {
    name: user?.name || "NEXUS ESPORTS",
    type: "Premium Tournament Organizer",
    description: "Hosting top-tier competitive events across multiple titles since 2024. Focused on creating the best experience for both pros and amateurs in the competitive gaming scene.",
    logo: "https://cdn.vectorstock.com/i/1000v/32/38/esports-logo-with-eagle-head-vector-27923238.jpg",
    banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    stats: {
      hosted: 142,
      participants: "45.2K",
      prizePool: "$1.2M",
      rating: 4.9
    },
    socials: {
      website: "nexusesports.gg",
      email: "contact@nexusesports.gg",
      location: "Los Angeles, CA"
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/users/logout");
    } catch (error) {
      console.log(error.response?.data || error);
    } finally {
      dispatch(logout());
      navigate("/");
    }
  };

  return (
    <div
      className="bg-[#0b0e14] text-[#e1e2eb] min-h-screen"
      style={{ fontFamily: "Metrophobic" }}
    >
      {/* Navigation */}
      <nav className="bg-[#1d2026]/80 backdrop-blur-xl sticky top-0 z-50 border-b border-[#00f0ff]/20 shadow-[0_0_20px_rgba(0,240,255,0.15)]">
        <div className="flex justify-between items-center h-20 px-4 sm:px-8 max-w-7xl mx-auto">
          <Link
            to="/"
            className="cursor-pointer text-xl sm:text-2xl font-extrabold text-white tracking-tighter"
          >
            NEON VELOCITY
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/organizer/dashboard"
              className="hidden sm:block bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/50 px-6 py-2 text-sm rounded font-bold hover:bg-[#00f0ff]/20 transition-all"
            >
              Dashboard
            </Link>
            <Link
              to="/organizer-home"
              className="bg-[#00f0ff] text-black px-4 sm:px-6 py-2 text-xs sm:text-sm rounded uppercase font-bold active:scale-95 transition-transform shadow-[0_0_10px_rgba(0,240,255,0.5)]"
            >
              Home Page
            </Link>
            <span className="material-symbols-outlined text-white/70 cursor-pointer hover:bg-white/10 p-2 rounded transition-all hidden sm:block">
              notifications
            </span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pb-20 mt-8">
        {/* Hero Section */}
        <section className="relative w-full rounded-2xl overflow-hidden mb-12 border border-[#00f0ff]/20 neon-border">
          <div className="h-48 sm:h-64 md:h-80 w-full relative">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-[#0b0e14]/40 to-transparent z-10"></div>
            <img
              className="w-full h-full object-cover opacity-60"
              alt="Organizer Banner"
              src={organizerData.banner}
            />
          </div>
          
          <div className="relative z-20 -mt-16 sm:-mt-24 px-4 sm:px-8 pb-8 flex flex-col md:flex-row justify-between items-end gap-6 md:gap-8">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-4 md:gap-6 w-full">
              <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-xl overflow-hidden border-2 border-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.4)] shrink-0 bg-[#1d2026] relative group">
                <img
                  className="w-full h-full object-contain p-2"
                  alt="Organizer Logo"
                  src={organizerData.logo}
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                  <span className="text-white text-xs sm:text-sm font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">edit</span> Edit Logo
                  </span>
                </div>
              </div>
              
              <div className="flex-1 w-full text-center md:text-left mt-4 md:mt-0">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <ShieldCheck className="text-[#00f0ff] w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-xs sm:text-sm text-[#00f0ff] font-semibold tracking-widest uppercase">
                    {organizerData.type}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black italic uppercase text-white leading-none text-glow mb-3">
                  {organizerData.name}
                </h1>
                <p className="text-white/70 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed mx-auto md:mx-0">
                  {organizerData.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full md:w-auto justify-center md:justify-end shrink-0 mt-4 md:mt-0">
              <button
                onClick={handleLogout}
                className="bg-[#ff3366]/10 text-[#ff3366] border border-[#ff3366]/50 px-6 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-sm rounded font-bold hover:bg-[#ff3366]/20 transition-all active:scale-95 w-full sm:w-auto"
              >
                LOGOUT
              </button>
              <button className="bg-[#00f0ff] text-black px-6 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-sm rounded font-bold shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all active:scale-95 w-full sm:w-auto">
                EDIT PROFILE
              </button>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Stats & Info */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-4 sm:p-5 rounded-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
                <div className="hatch-pattern absolute inset-0 opacity-10"></div>
                <div className="relative z-10 flex flex-col gap-2">
                  <Trophy className="text-[#00f0ff] w-5 h-5 sm:w-6 sm:h-6 mb-1" />
                  <span className="text-[10px] sm:text-xs text-white/50 uppercase tracking-widest font-bold">
                    Events Hosted
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-white">
                    {organizerData.stats.hosted}
                  </div>
                </div>
              </div>
              
              <div className="glass-panel p-4 sm:p-5 rounded-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
                <div className="hatch-pattern absolute inset-0 opacity-10"></div>
                <div className="relative z-10 flex flex-col gap-2">
                  <Users className="text-[#00f0ff] w-5 h-5 sm:w-6 sm:h-6 mb-1" />
                  <span className="text-[10px] sm:text-xs text-white/50 uppercase tracking-widest font-bold">
                    Participants
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-white">
                    {organizerData.stats.participants}
                  </div>
                </div>
              </div>

              <div className="glass-panel p-4 sm:p-5 rounded-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
                <div className="hatch-pattern absolute inset-0 opacity-10"></div>
                <div className="relative z-10 flex flex-col gap-2">
                  <DollarSign className="text-green-400 w-5 h-5 sm:w-6 sm:h-6 mb-1" />
                  <span className="text-[10px] sm:text-xs text-white/50 uppercase tracking-widest font-bold">
                    Total Prize Pool
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-white">
                    {organizerData.stats.prizePool}
                  </div>
                </div>
              </div>

              <div className="glass-panel p-4 sm:p-5 rounded-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
                <div className="hatch-pattern absolute inset-0 opacity-10"></div>
                <div className="relative z-10 flex flex-col gap-2">
                  <span className="material-symbols-outlined text-[#ffb800] w-5 h-5 sm:w-6 sm:h-6 mb-1">star</span>
                  <span className="text-[10px] sm:text-xs text-white/50 uppercase tracking-widest font-bold">
                    Avg Rating
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-white">
                    {organizerData.stats.rating}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact & Socials */}
            <div className="glass-panel p-5 sm:p-6 rounded-xl">
              <h3 className="text-lg sm:text-xl font-bold uppercase italic text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-5 sm:h-6 bg-[#00f0ff] rounded-sm shadow-[0_0_10px_rgba(0,240,255,0.5)]"></span>
                Contact & Details
              </h3>
              
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded bg-white/5 flex items-center justify-center group-hover:bg-[#00f0ff]/20 transition-colors">
                    <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-white/70 group-hover:text-[#00f0ff] transition-colors" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-xs text-white/40 uppercase">Website</div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#00f0ff] transition-colors">
                      {organizerData.socials.website}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded bg-white/5 flex items-center justify-center group-hover:bg-[#00f0ff]/20 transition-colors">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-white/70 group-hover:text-[#00f0ff] transition-colors" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-xs text-white/40 uppercase">Email Contact</div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#00f0ff] transition-colors">
                      {organizerData.socials.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded bg-white/5 flex items-center justify-center group-hover:bg-[#00f0ff]/20 transition-colors">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white/70 group-hover:text-[#00f0ff] transition-colors" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-xs text-white/40 uppercase">Headquarters</div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#00f0ff] transition-colors">
                      {organizerData.socials.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Recent Tournaments */}
          <div className="lg:col-span-8">
            <div className="flex justify-between items-end mb-6">
              <h2 className="text-xl sm:text-2xl font-black italic uppercase flex items-center gap-2 sm:gap-3">
                <span className="w-2.5 sm:w-3 h-6 sm:h-8 bg-[#00f0ff] rounded-sm shadow-[0_0_15px_rgba(0,240,255,0.6)]"></span>
                Recent Tournaments
              </h2>
              <Link to="/organizer-tournaments" className="text-xs sm:text-sm text-[#00f0ff] font-bold hover:underline">
                View All
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              {[
                { name: "Valorant Champions Cup", status: "Live", game: "Valorant", participants: 128, prize: "$5,000", date: "Aug 9, 2026", type: "Premium" },
                { name: "BGMI Pro League S3", status: "Completed", game: "BGMI", participants: 64, prize: "$2,500", date: "Jul 25, 2026", type: "Standard" },
                { name: "CS2 Invitational 2026", status: "Upcoming", game: "CS2", participants: 32, prize: "$10,000", date: "Sep 15, 2026", type: "Premium" },
                { name: "Apex Legends Circuit", status: "Completed", game: "Apex Legends", participants: 60, prize: "$1,500", date: "Jul 10, 2026", type: "Standard" }
              ].map((tournament, idx) => (
                <div 
                  key={idx}
                  className="glass-panel p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 hover:bg-white/5 transition-colors cursor-pointer group"
                  style={{
                    borderLeftColor: tournament.status === "Live" ? "#00f0ff" : tournament.status === "Upcoming" ? "#8b5cf6" : "#4ade80"
                  }}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded bg-[#1d2026] border border-white/10 flex items-center justify-center shrink-0">
                      <Trophy className={`w-5 h-5 sm:w-6 sm:h-6 ${tournament.type === "Premium" ? "text-[#ffb800]" : "text-white/50"}`} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className={`text-[9px] sm:text-[10px] uppercase font-bold px-2 py-0.5 rounded-sm bg-black/50 border
                          ${tournament.status === "Live" ? "text-[#00f0ff] border-[#00f0ff]/30" : 
                            tournament.status === "Upcoming" ? "text-[#8b5cf6] border-[#8b5cf6]/30" : 
                            "text-[#4ade80] border-[#4ade80]/30"}
                        `}>
                          {tournament.status === "Live" ? "● LIVE" : tournament.status}
                        </span>
                        <span className="text-[10px] sm:text-xs text-white/50 font-mono">{tournament.date}</span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-[#00f0ff] transition-colors line-clamp-1">
                        {tournament.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-white/60">{tournament.game}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 sm:gap-8 justify-between sm:justify-end border-t border-white/10 sm:border-t-0 pt-3 sm:pt-0 mt-2 sm:mt-0 w-full sm:w-auto">
                    <div className="text-center sm:text-right">
                      <div className="text-base sm:text-lg font-black text-white">{tournament.participants}</div>
                      <div className="text-[9px] sm:text-[10px] uppercase text-white/50 font-bold tracking-widest">Teams</div>
                    </div>
                    <div className="text-center sm:text-right">
                      <div className="text-base sm:text-lg font-black text-green-400">{tournament.prize}</div>
                      <div className="text-[9px] sm:text-[10px] uppercase text-white/50 font-bold tracking-widest">Prize Pool</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrganizerProfile;
