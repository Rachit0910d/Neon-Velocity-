
import { Link } from "react-router-dom";
import {
  Calendar,
  Users,
  Trophy,
  MapPin,
  ArrowRight,
} from "lucide-react";

const STATUS_CONFIG = {
  Live: {
    label: "● LIVE",
    color: "white",
    bg: "rgba(239,68,68,0.15)",
    border: "rgba(239,68,68,0.4)",
  },
  Upcoming: {
    label: "UPCOMING",
    color: "white",
    bg: "rgba(6,182,212,0.12)",
    border: "rgba(6,182,212,0.35)",
  },
  "Registration Open": {
    label: "REGISTRATION OPEN",
    color: "white",
    bg: "rgba(16,185,129,0.15)",
    border: "rgba(16,185,129,0.4)",
  },
  "Registration Closed": {
    label: "REGISTRATION CLOSED",
    color: "white",
    bg: "rgba(107,114,128,0.1)",
    border: "rgba(107,114,128,0.3)",
  },
  Completed: {
    label: "ENDED",
    color: "white",
    bg: "rgba(107,114,128,0.1)",
    border: "rgba(107,114,128,0.3)",
  },
  Cancelled: {
    label: "CANCELLED",
    color: "white",
    bg: "rgba(239,68,68,0.1)",
    border: "rgba(239,68,68,0.3)",
  },
};

export function TournamentCard({ tournament }) {
  const {
    _id,
    id,
    slug,
    title,
    name,
    game,
    banner,
    image,
    thumbnail,
    prizePool,
    prize,
    currency,
    currentParticipants,
    participants,
    maxParticipants,
    startDate,
    region,
    status: tournamentStatus,
  } = tournament;

  const tournamentIdentifier = _id || id || slug;
  const displayTitle = title || name;
  const displayImage = thumbnail || banner || image;
  const displayPrizePool = prizePool ?? prize;
  const displayParticipants = currentParticipants ?? participants;
  const displayStatus = tournamentStatus
    ? tournamentStatus.charAt(0).toUpperCase() + tournamentStatus.slice(1)
    : tournamentStatus;

  const status =
    STATUS_CONFIG[displayStatus] || STATUS_CONFIG.Upcoming;

  const formatDate = (dateString) => {
    if (!dateString) return "Date TBA";

    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatPrize = (amount, currencyCode) => {
    if (typeof amount === "string") return amount;

    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currencyCode || "USD",
        maximumFractionDigits: 0,
      }).format(amount || 0);
    } catch {
      return `${currencyCode || ""} ${amount || 0}`;
    }
  };

  const participantPercentage =
    maxParticipants > 0
      ? Math.min(
          (displayParticipants / maxParticipants) * 100,
          100
        )
      : 0;

  return (
    <div
      className="group relative overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
        fontFamily: "Metrophobic",
      }}
    >
      {/* Tournament Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={displayImage}
          alt={displayTitle}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 30%, rgba(5,5,16,0.85) 100%)",
          }}
        />

        {/* Status */}
        <div className="absolute top-3 right-3">
          <span
            className="px-2.5 py-1 text-xs font-bold rounded-md"
            style={{
              background: status.bg,
              color: status.color,
              border: `1px solid ${status.border}`,
              backdropFilter: "blur(20px)",
            }}
          >
            {status.label}
          </span>
        </div>

        {/* Game */}
        <div className="absolute bottom-3 left-3">
          <span
            className="px-2.5 py-1 text-xs font-medium rounded-md text-white/80"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {game}
          </span>
        </div>
      </div>

      {/* Tournament Information */}
      <div className="p-4 space-y-3">
        <h3
          className="text-base font-semibold text-white leading-tight line-clamp-2"
          style={{
            fontSize: "1.05rem",
            letterSpacing: "0.01em",
          }}
        >
          {displayTitle}
        </h3>

        {/* Tournament Details */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-white/60">
            <Trophy className="size-3.5 shrink-0 text-amber-400" />
            <span className="font-medium text-white/80">
              {formatPrize(displayPrizePool, currency)}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-white/60">
            <Users className="size-3.5 shrink-0 text-cyan-400" />
            <span className="text-white/80">
              {displayParticipants}/{maxParticipants}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-white/60">
            <Calendar className="size-3.5 shrink-0 text-purple-400" />
            <span>{formatDate(startDate)}</span>
          </div>

          <div className="flex items-center gap-1.5 text-white/60">
            <MapPin className="size-3.5 shrink-0 text-emerald-400" />
            <span>{region || "Global"}</span>
          </div>
        </div>

        {/* Participants Progress */}
        <div className="space-y-1">
          <div
            className="w-full h-1 rounded-full overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.08)",
            }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${participantPercentage}%`,
                background:
                  "linear-gradient(90deg, #8b5cf6, #06b6d4)",
              }}
            />
          </div>
        </div>

        {/* Details Button */}
        <Link
          to={`/tournaments/${tournamentIdentifier}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 text-white group/btn hover:bg-white/10"
          style={{
            letterSpacing: "0.04em",
            background: "rgba(255,255,255,0.04)",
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
