import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { tournaments } from "../services/tournament.data.js";
import ImageWithFallback from "../components/ImageWithFallback.jsx";

import {
  Trophy,
  Users,
  Calendar,
  Clock,
  Target,
  Shield,
  ArrowLeft,
  MapPin,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const GLASS = {
  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.1)",
};

const STATUS_CONFIG = {
  live: {
    label: "● LIVE",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.12)",
    border: "rgba(239,68,68,0.35)",
  },
  upcoming: {
    label: "UPCOMING",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.12)",
    border: "rgba(6,182,212,0.35)",
  },
  completed: {
    label: "ENDED",
    color: "#6b7280",
    bg: "rgba(107,114,128,0.10)",
    border: "rgba(107,114,128,0.30)",
  },
};

const DETAIL_TABS = ["overview", "rules", "bracket"];

const TournamentDetail = () => {
  const { id } = useParams();
  const tournament = tournaments.find((t) => String(t.id) === String(id));
  const [activeTab, setActiveTab] = useState("overview");

  if (!tournament) {
    return (
      <div className="antialiased min-h-screen text-[#4b5563] pt-12 flex flex-col font-body-md text-body-md relative overflow-x-hidden bg-background">

        <div className="text-center p-10 rounded-2xl" style={GLASS}>
          <h2
            className="text-2xl font-bold text-white mb-4"
            style={{ fontFamily: "Rajdhani, sans-serif" }}
          >
            Tournament Not Found
          </h2>

          <Link
            to="/tournaments"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
            style={{
              fontFamily: "Rajdhani, sans-serif",
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
            }}
          >
            <ArrowLeft className="size-4" />
            Back to Tournaments
          </Link>
        </div>
      </div>
    );
  }

  const participationPct = Math.min(
    (tournament.participants / tournament.maxParticipants) * 100,
    100,
  );

  const isFull = tournament.participants >= tournament.maxParticipants;

  const status = STATUS_CONFIG[tournament.status];

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  const formatDateShort = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div className="antialiased min-h-screen text-[#4b5563] pt-12 flex flex-col font-body-md text-body-md relative overflow-x-hidden bg-background"
      style={{ fontFamily: "Geist" }}>
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        {/* BAck To the tournaments */}
        <Link
          to="/tournaments"
          className="inline-flex items-center gap-2 text-sm text-white/45 hover:text-white/80 mb-6 transition-colors"
          style={{
            fontFamily: "Rajdhani, sans-serif",
            letterSpacing: "0.04em",
          }}
        >
          <ArrowLeft className="size-4" />
          Back to Tournaments
        </Link>

        <div
          className="relative h-80 md:h-96 rounded-2xl overflow-hidden mb-8"
          style={{
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <ImageWithFallback
            src={tournament.image}
            alt={tournament.name}
            className="w-full h-full object-cover"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(5,5,16,0.95) 0%, rgba(5,5,16,0.5) 50%, rgba(5,5,16,0.1) 100%)",
            }}
          />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <span
              className="inline-block px-3 py-1 text-xs font-bold rounded-md mb-4"
              style={{
                fontFamily: "JetBrains Mono, monospace",
                color: status.color,
                background: status.bg,
                border: `1px solid ${status.border}`,
                backdropFilter: "blur(8px)",
              }}
            >
              {status.label}
            </span>

            <h1
              className="text-4xl md:text-5xl font-bold text-white mb-3"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              {tournament.name}
            </h1>

            <div className="flex flex-wrap gap-5 text-white/65 text-sm">
              <span className="flex items-center gap-2">
                <Trophy className="size-4" style={{ color: "voilet" }} />
                <span className="font-['JetBrains_Mono'] text-white/85 font-medium">
                  {tournament.prize}
                </span>
              </span>

              <span className="flex items-center gap-2">
                <Calendar className="size-4" style={{ color: "#06b6d4" }} />
                {formatDateShort(tournament.startDate)}
              </span>

              <span className="flex items-center gap-2">
                <MapPin className="size-4" style={{ color: "#a78bfa" }} />
                {tournament.region}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          <div className="lg:col-span-2 space-y-5">

            <div className="rounded-xl p-6" style={GLASS}>
              <h2
                className="text-lg font-bold text-white mb-3"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                }}
              >
                About This Tournament
              </h2>

              <p className="text-white/55 leading-relaxed text-sm">
                {tournament.description}
              </p>
            </div>

            <div>
              <div
                className="flex gap-1 mb-4 p-1 rounded-xl w-fit"
                style={GLASS}
              >
                {DETAIL_TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className="px-5 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-200"
                    style={{
                      fontFamily: "Rajdhani, sans-serif",
                      letterSpacing: "0.04em",
                      color:
                        activeTab === tab ? "#fff" : "rgba(255,255,255,0.45)",
                      background:
                        activeTab === tab
                          ? "rgba(139,92,246,0.2)"
                          : "transparent",
                      border:
                        activeTab === tab
                          ? "1px solid rgba(139,92,246,0.35)"
                          : "1px solid transparent",
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {activeTab === "overview" && (
                <div className="rounded-xl p-6" style={GLASS}>
                  <h3
                    className="text-base font-bold text-white mb-4"
                    style={{
                      fontFamily: "Rajdhani, sans-serif",
                    }}
                  >
                    Tournament Details
                  </h3>

                  <div className="grid grid-cols-2 gap-5">
                    {[
                      {
                        label: "Format",
                        value: tournament.format,
                      },
                      {
                        label: "Region",
                        value: tournament.region,
                      },
                      {
                        label: "Start Date",
                        value: formatDate(tournament.startDate),
                      },
                      {
                        label: "End Date",
                        value: formatDate(tournament.endDate),
                      },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <p className="text-xs text-white/35 font-['JetBrains_Mono'] uppercase tracking-wider mb-1">
                          {label}
                        </p>

                        <p className="text-sm font-medium text-white/85">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "rules" && (
                <div className="rounded-xl p-6 space-y-4" style={GLASS}>
                  <h3
                    className="text-base font-bold text-white mb-2"
                    style={{
                      fontFamily: "Rajdhani, sans-serif",
                    }}
                  >
                    Tournament Rules
                  </h3>

                  {[
                    {
                      num: 1,
                      title: "Eligibility",
                      desc: "All players must be registered before the tournament start date.",
                    },
                    {
                      num: 2,
                      title: "Fair Play",
                      desc: "Any form of cheating or unsportsmanlike conduct results in immediate disqualification.",
                    },
                    {
                      num: 3,
                      title: "Match Schedule",
                      desc: "Players must check in 15 minutes before their scheduled match time.",
                    },
                    {
                      num: 4,
                      title: "Equipment",
                      desc: "Players are responsible for their own equipment and internet connection.",
                    },
                  ].map((rule) => (
                    <div key={rule.num} className="flex gap-4">
                      <div
                        className="shrink-0 size-7 rounded-lg flex items-center justify-center text-sm font-bold"
                        style={{
                          background: "rgba(139,92,246,0.2)",
                          border: "1px solid rgba(139,92,246,0.35)",
                          color: "#a78bfa",
                          fontFamily: "JetBrains Mono, monospace",
                        }}
                      >
                        {rule.num}
                      </div>

                      <div>
                        <div>
                          <p
                            className="font-semibold text-white text-sm mb-0.5"
                            style={{ fontFamily: "Rajdhani, sans-serif" }}
                          >
                            {rule.title}
                          </p>

                          <p className="text-xs text-white/45">{rule.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "bracket" && (
                <div className="rounded-xl p-10 text-center" style={GLASS}>
                  <Target className="size-12 mx-auto mb-4 text-white/20" />

                  <p className="text-white/35 text-sm">
                    Bracket will be available once registration closes.
                  </p>
                </div>
              )}
            </div>
          </div>
              
            {/* Sidebar */}
            <div className="space-y-5">
              {/* Registration Card */}
              <div className="rounded-xl p-5" style={GLASS}>
                <h3
                  className="text-base font-bold text-white mb-4"
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                  }}
                >
                  Registration
                </h3>

                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-white/45">Participants</span>

                    <span className="font-bold text-white/80 font-['JetBrains_Mono']">
                      {tournament.participants}/{tournament.maxParticipants}
                    </span>
                  </div>

                  <div
                    className="w-full h-1.5 rounded-full"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                    }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${participationPct}%`,
                        background: "lightblue",
                      }}
                    />
                  </div>
                </div>

                <button
                  className="w-full py-3 rounded-xl text-sm font-bold transition-all duration-200"
                  disabled={tournament.status === "completed" || isFull}
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    letterSpacing: "0.05em",
                    color: "#fff",
                    background:
                      tournament.status === "completed" || isFull
                        ? "rgba(107,114,128,0.15)"
                        : "blue",
                    cursor:
                      tournament.status === "completed" || isFull
                        ? "not-allowed"
                        : "pointer",
                  }}
                >
                  {tournament.status === "completed"
                    ? "REGISTRATION CLOSED"
                    : isFull
                      ? "TOURNAMENT FULL"
                      : tournament.status === "live"
                        ? "IN PROGRESS"
                        : "REGISTER NOW"}
                </button>
              </div>

              {/* Quick Info Card */}
              <div className="rounded-xl p-5" style={GLASS}>
                <h3
                  className="text-base font-bold text-white mb-4"
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                  }}
                >
                  Quick Info
                </h3>

                <div className="space-y-4">
                  {[
                    {
                      Icon: Trophy,
                      color: "#f59e0b",
                      label: "Prize Pool",
                      value: tournament.prize,
                    },
                    {
                      Icon: Shield,
                      color: "#22c55e",
                      label: "Entry Fee",
                      value: tournament.entryFee,
                    },
                    {
                      Icon: Users,
                      color: "#06b6d4",
                      label: "Organizer",
                      value: tournament.organizer,
                    },

                    {
                      Icon: MapPin,
                      color: "#a78bfa",
                      label: "Region",
                      value: tournament.region,
                    },
                    {
                      Icon: Clock,
                      color: "#34d399",
                      label: "Duration",
                      value: `${formatDateShort(
                        tournament.startDate,
                      )} – ${formatDateShort(tournament.endDate)}`,
                    },
                  ].map(({ Icon, color, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <Icon
                        className="size-4 mt-0.5 shrink-0"
                        style={{ color }}
                      />

                      <div>
                        <p className="text-xs text-white/35 font-['JetBrains_Mono'] uppercase tracking-wider mb-0.5">
                          {label}
                        </p>

                        <p className="text-sm font-medium text-white/80">
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TournamentDetail;
