import { Link } from "react-router";
import { Calendar, Users, Trophy, MapPin, ArrowRight } from "lucide-react";

import { tournaments } from "../services/tournament.data";

const STATUS_CONFIG = {
  live: {
    label: "● LIVE",
    color: "white",
    glow: "rgba(239,68,68,0.25)",
    bg: "rgba(239,68,68,0.15)",
    border: "rgba(239,68,68,0.4)",
  },
  upcoming: {
    label: "UPCOMING",
    color: "white",
    glow: "rgba(6,182,212,0.25)",
    bg: "rgba(6,182,212,0.12)",
    border: "rgba(6,182,212,0.35)",
  },
  completed: {
    label: "ENDED",
    color: "white",
    glow: "transparent",
    bg: "rgba(107,114,128,0.1)",
    border: "rgba(107,114,128,0.3)",
  },
};

export function TournamentCard({ tournament }) {
  const status = STATUS_CONFIG[tournament.status];

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div
      className="group relative text-[#4b5563] overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
        fontFamily: "Metrophobic",
      }}
    >

      <div className="relative h-44 overflow-hidden">
        <img
          src={tournament.image}
          alt={tournament.name}
          className="w-full h-full object-cover group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 30%, rgba(5,5,16,0.85) 100%)",
          }}
        />

        <div className="absolute top-3 right-3">
          <span
            className="px-2.5 py-1 text-xs font-bold rounded-md"
            style={{
              background: "rgba(255,255,255,0.04)",
              color: status.color,
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
            }}
          >
            {status.label}
          </span>
        </div>

        <div className="absolute bottom-3 left-3">
          <span
            className="px-2.5 py-1 text-xs font-medium rounded-md text-white/80"
            style={{
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {tournament.game}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3
          className="text-base font-semibold text-white leading-tight line-clamp-2"
          style={{ fontSize: "1.05rem", letterSpacing: "0.01em" }}
        >
          {tournament.name}
        </h3>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-white/60">
            <Trophy
              className="size-3.5 shrink-0"
              style={{ color: "[#4b5563]" }}
            />
            <span className="font-medium text-white/80">
              {tournament.prize}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-white/60">
            <Users
              className="size-3.5 shrink-0"
              style={{ color: "[#4b5563]" }}
            />
            <span className=" text-white/80">
              {tournament.participants}/{tournament.maxParticipants}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-white/60">
            <Calendar
              className="size-3.5 shrink-0"
              style={{ color: "#[#4b5563]" }}
            />
            <span>{formatDate(tournament.startDate)}</span>
          </div>

          <div className="flex items-center gap-1.5 text-white/60">
            <MapPin
              className="size-3.5 shrink-0"
              style={{ color: "#[#4b5563]" }}
            />
            <span>{tournament.region}</span>
          </div>
        </div>

        <div className="space-y-1">
          <div
            className="w-full h-1 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${(tournament.participants / tournament.maxParticipants) * 100}%`,
                background: "linear-gradient(90deg, #8b5cf6, #06b6d4)",
              }}
            />
          </div>
        </div>

        <Link
          to={`/tournaments/${tournament.id}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 text-white group/btn"
          style={{
            letterSpacing: "0.04em",
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          View Details
          <ArrowRight className="size-3.5 transition-transform group-hover/btn:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
