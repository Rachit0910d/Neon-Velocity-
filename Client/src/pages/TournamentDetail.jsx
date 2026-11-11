import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import ImageWithFallback from "../components/ImageWithFallback.jsx";
import Header from "../components/Header";
import Footer from "../components/Footer";

import {
  Trophy,
  Users,
  Calendar,
  Clock,
  Target,
  Shield,
  ArrowLeft,
  MapPin,
  Loader2,
  AlertCircle,
} from "lucide-react";

import { getTournamentById } from "../api/tournamentApi";

import {
  registerTournament,
  cancelRegistration,
  fetchMyRegistrations,
} from "../features/registrationSlice.js";

const GLASS = {
  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.1)",
};

const STATUS_CONFIG = {
  Live: {
    label: "● LIVE",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.12)",
    border: "rgba(239,68,68,0.35)",
  },
  Upcoming: {
    label: "UPCOMING",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.12)",
    border: "rgba(6,182,212,0.35)",
  },
  "Registration Open": {
    label: "REGISTRATION OPEN",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.12)",
    border: "rgba(34,197,94,0.35)",
  },
  "Registration Closed": {
    label: "REGISTRATION CLOSED",
    color: "#6b7280",
    bg: "rgba(107,114,128,0.10)",
    border: "rgba(107,114,128,0.30)",
  },
  Completed: {
    label: "ENDED",
    color: "#6b7280",
    bg: "rgba(107,114,128,0.10)",
    border: "rgba(107,114,128,0.30)",
  },
  Cancelled: {
    label: "CANCELLED",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.10)",
    border: "rgba(239,68,68,0.30)",
  },
};

const DETAIL_TABS = ["overview", "rules", "bracket"];

// Handles normal rules and JSON-string array format.
const normalizeRules = (rules) => {
  if (!Array.isArray(rules)) return [];

  if (rules.length === 1 && typeof rules[0] === "string") {
    try {
      const parsed = JSON.parse(rules[0]);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
      // The rule is an ordinary string, not JSON.
    }
  }

  return rules;
};

const TournamentDetail = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  // Redux registration state
  const {
    registrations,
    loading: registrationsLoading,
    actionLoading,
  } = useSelector((state) => state.registration);

  // Local component state
  const [tournament, setTournament] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [actionMessage, setActionMessage] = useState("");
  const [actionMessageType, setActionMessageType] = useState("");

  // Fetch tournament details
  useEffect(() => {
    const fetchTournament = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getTournamentById(id);

        setTournament(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load tournament details.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTournament();
  }, [id]);

  // Fetch logged-in user's registrations
  useEffect(() => {
    dispatch(fetchMyRegistrations());
  }, [dispatch]);

  // Check whether the user has registered for this tournament
  const isRegistered = registrations.some((registration) => {
    const registeredTournamentId =
      registration.tournament?._id || registration.tournament;

    return (
      String(registeredTournamentId) === String(id) &&
      registration.status === "Registered"
    );
  });

  // Register for tournament
  const handleRegister = async () => {
    try {
      setActionMessage("");
      setActionMessageType("");

      const result = await dispatch(registerTournament(id)).unwrap();

      // Update tournament information from backend response
      if (result.data?.tournament) {
        setTournament((previous) => ({
          ...previous,
          ...result.data.tournament,
        }));
      }

      setActionMessage(result.message || "Registration successful!");

      setActionMessageType("success");

      // Refresh registration information
      await dispatch(fetchMyRegistrations());
    } catch (error) {
      setActionMessage(
        typeof error === "string"
          ? error
          : "Registration failed. Please try again.",
      );

      setActionMessageType("error");
    }
  };

  // cancel the already registered user
  const handleCancelRegistration = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel your tournament registration?",
    );

    if (!confirmed) return;

    try {
      setActionMessage("");
      setActionMessageType("");

      const result = await dispatch(cancelRegistration(id)).unwrap();

      // Update participant count from backend response
      if (result.data?.tournament) {
        setTournament((previous) => ({
          ...previous,
          ...result.data.tournament,
        }));
      }

      setActionMessage(
        result.message || "Registration cancelled successfully!",
      );

      setActionMessageType("success");

      // Refresh user's registrations
      await dispatch(fetchMyRegistrations());
    } catch (error) {
      setActionMessage(
        typeof error === "string" ? error : "Unable to cancel registration.",
      );

      setActionMessageType("error");
    }
  };

  // Date formatting
  const formatDate = (dateString) => {
    if (!dateString) return "Not announced";

    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatDateShort = (dateString) => {
    if (!dateString) return "Not announced";

    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Currency formatting
  const formatCurrency = (amount, currency) => {
    try {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: currency || "USD",
        maximumFractionDigits: 0,
      }).format(amount || 0);
    } catch {
      return `${currency || ""} ${amount || 0}`;
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />

        <div className="min-h-[70vh] flex items-center justify-center text-white">
          <Loader2 className="animate-spin size-8 text-purple-400" />
          <span className="ml-3">Loading tournament...</span>
        </div>

        <Footer />
      </div>
    );
  }

  // Error state
  if (error || !tournament) {
    return (
      <div className="min-h-screen bg-background">
        <Header />

        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
          <AlertCircle className="size-12 text-red-400 mb-4" />

          <h2 className="text-2xl font-bold text-white mb-3">
            Tournament Not Found
          </h2>

          <p className="text-white/50 mb-6">
            {error || "This tournament does not exist."}
          </p>

          <Link
            to="/tournaments"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
            }}
          >
            <ArrowLeft className="size-4" />
            Back to Tournaments
          </Link>
        </div>

        <Footer />
      </div>
    );
  }

  // MongoDB fields
  const {
    _id,
    title,
    game,
    banner,
    thumbnail,
    description,
    organizerName,
    prizePool,
    currency,
    entryFee,
    currentParticipants = 0,
    maxParticipants = 0,
    startDate,
    endDate,
    registrationOpen,
    registrationDeadline,
    region,
    format,
    mode,
    platform,
    map,
    status: tournamentStatus,
  } = tournament;

  const participants = currentParticipants;

  const participationPct =
    maxParticipants > 0
      ? Math.min((participants / maxParticipants) * 100, 100)
      : 0;

  const isFull = participants >= maxParticipants;

  const status = STATUS_CONFIG[tournamentStatus] || STATUS_CONFIG.Upcoming;

  const rules = normalizeRules(tournament.rules);

  // Check registration date availability
  const now = new Date();

  const registrationDateAvailable =
    registrationOpen &&
    registrationDeadline &&
    new Date(registrationOpen) <= now &&
    new Date(registrationDeadline) >= now;

  const registrationAvailable =
    tournamentStatus === "Registration Open" &&
    registrationDateAvailable &&
    !isFull &&
    !isRegistered;

  // Registration button text
  const registrationButtonText = isRegistered
    ? "ALREADY REGISTERED"
    : actionLoading
      ? "REGISTERING..."
      : tournamentStatus === "Completed" ||
          tournamentStatus === "Registration Closed"
        ? "REGISTRATION CLOSED"
        : tournamentStatus === "Cancelled"
          ? "TOURNAMENT CANCELLED"
          : tournamentStatus === "Live"
            ? "IN PROGRESS"
            : isFull
              ? "TOURNAMENT FULL"
              : tournamentStatus === "Registration Open"
                ? "REGISTER NOW"
                : "REGISTRATION NOT OPEN";

  return (
    <div
      className="antialiased min-h-screen text-[#4b5563] pt-12 flex flex-col font-body-md text-body-md relative overflow-x-hidden bg-background"
      style={{ fontFamily: "Geist" }}
    >
      <Header />

      <div className="w-full mx-auto px-4 py-10 sm:px-6 lg:px-8">
        {/* Back to tournaments */}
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

        {/* Tournament Banner */}
        <div
          className="relative h-80 md:h-96 rounded-2xl overflow-hidden mb-8"
          style={{
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <ImageWithFallback
            src={thumbnail || banner}
            alt={title}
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
              {title}
            </h1>

            <div className="flex flex-wrap gap-5 text-white/65 text-sm">
              <span className="flex items-center gap-2">
                <Trophy className="size-4 text-purple-400" />
                <span className="font-['JetBrains_Mono'] text-white/85 font-medium">
                  {formatCurrency(prizePool, currency)}
                </span>
              </span>

              <span className="flex items-center gap-2">
                <Calendar className="size-4" style={{ color: "#06b6d4" }} />
                {formatDateShort(startDate)}
              </span>

              <span className="flex items-center gap-2">
                <MapPin className="size-4" style={{ color: "#a78bfa" }} />
                {region || "Global"}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-5">
            {/* Description */}
            <div className="rounded-xl p-6" style={GLASS}>
              <h2
                className="text-lg font-bold text-white mb-3"
                style={{ fontFamily: "Rajdhani, sans-serif" }}
              >
                About This Tournament
              </h2>

              <p className="text-white/55 leading-relaxed text-sm whitespace-pre-line">
                {description || "No description available."}
              </p>
            </div>

            {/* Tabs */}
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

              {/* Overview */}
              {activeTab === "overview" && (
                <div className="rounded-xl p-6" style={GLASS}>
                  <h3
                    className="text-base font-bold text-white mb-4"
                    style={{ fontFamily: "Rajdhani, sans-serif" }}
                  >
                    Tournament Details
                  </h3>

                  <div className="grid grid-cols-2 gap-5">
                    {[
                      { label: "Game", value: game },
                      { label: "Format", value: format },
                      { label: "Mode", value: mode },
                      { label: "Platform", value: platform },
                      { label: "Map", value: map || "Not specified" },
                      { label: "Region", value: region || "Global" },
                      { label: "Start Date", value: formatDate(startDate) },
                      { label: "End Date", value: formatDate(endDate) },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <p className="text-xs text-white/35 font-['JetBrains_Mono'] uppercase tracking-wider mb-1">
                          {label}
                        </p>

                        <p className="text-sm font-medium text-white/85">
                          {value || "Not specified"}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Rules */}
              {activeTab === "rules" && (
                <div className="rounded-xl p-6 space-y-4" style={GLASS}>
                  <h3
                    className="text-base font-bold text-white mb-2"
                    style={{ fontFamily: "Rajdhani, sans-serif" }}
                  >
                    Tournament Rules
                  </h3>

                  {rules.length > 0 ? (
                    rules.map((rule, index) => (
                      <div key={index} className="flex gap-4">
                        <div
                          className="shrink-0 size-7 rounded-lg flex items-center justify-center text-sm font-bold"
                          style={{
                            background: "rgba(139,92,246,0.2)",
                            border: "1px solid rgba(139,92,246,0.35)",
                            color: "#a78bfa",
                            fontFamily: "JetBrains Mono, monospace",
                          }}
                        >
                          {index + 1}
                        </div>

                        <p className="text-sm text-white/65 leading-relaxed">
                          {rule}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-white/45">
                      No tournament rules have been added yet.
                    </p>
                  )}
                </div>
              )}

              {/* Bracket */}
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
                style={{ fontFamily: "Rajdhani, sans-serif" }}
              >
                Registration
              </h3>

              {/* Participant Count */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-white/45">Participants</span>

                  <span className="font-bold text-white/80 font-['JetBrains_Mono']">
                    {participants}/{maxParticipants}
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

              <p className="text-xs text-white/40 mb-4">
                Registration deadline: {formatDate(registrationDeadline)}
              </p>

              {/* Register Button */}

              {isRegistered ? (
                <button
                  onClick={handleCancelRegistration}
                  disabled={actionLoading || registrationsLoading}
                  className="w-full py-3 rounded-xl text-sm font-bold transition-all duration-200"
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    letterSpacing: "0.05em",
                    color: "#fff",
                    background: "rgba(239,68,68,0.2)",
                    border: "1px solid rgba(239,68,68,0.4)",
                    cursor: actionLoading ? "not-allowed" : "pointer",
                  }}
                >
                  {actionLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="size-4 animate-spin" />
                      CANCELLING...
                    </span>
                  ) : (
                    "CANCEL REGISTRATION"
                  )}
                </button>
              ) : (
                <button
                  onClick={handleRegister}
                  disabled={
                    !registrationAvailable ||
                    actionLoading ||
                    registrationsLoading
                  }
                  className="w-full py-3 rounded-xl text-sm font-bold transition-all duration-200"
                  style={{
                    fontFamily: "Rajdhani, sans-serif",
                    letterSpacing: "0.05em",
                    color: "#fff",
                    background: registrationAvailable
                      ? "blue"
                      : "rgba(107,114,128,0.15)",
                    cursor: registrationAvailable ? "pointer" : "not-allowed",
                  }}
                >
                  {actionLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="size-4 animate-spin" />
                      REGISTERING...
                    </span>
                  ) : (
                    registrationButtonText
                  )}
                </button>
              )}

              {/* Success and Error Messages */}
              {actionMessage && (
                <div
                  className={`mt-3 p-3 rounded-lg text-xs ${
                    actionMessageType === "success"
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-red-500/10 text-red-400 border border-red-500/20"
                  }`}
                >
                  {actionMessage}
                </div>
              )}
            </div>

            {/* Quick Info Card */}
            <div className="rounded-xl p-5" style={GLASS}>
              <h3
                className="text-base font-bold text-white mb-4"
                style={{ fontFamily: "Rajdhani, sans-serif" }}
              >
                Quick Info
              </h3>

              <div className="space-y-4">
                {[
                  {
                    Icon: Trophy,
                    color: "#f59e0b",
                    label: "Prize Pool",
                    value: formatCurrency(prizePool, currency),
                  },
                  {
                    Icon: Shield,
                    color: "#22c55e",
                    label: "Entry Fee",
                    value:
                      entryFee === 0
                        ? "FREE"
                        : formatCurrency(entryFee, currency),
                  },
                  {
                    Icon: Users,
                    color: "#06b6d4",
                    label: "Organizer",
                    value: organizerName,
                  },
                  {
                    Icon: MapPin,
                    color: "#a78bfa",
                    label: "Region",
                    value: region || "Global",
                  },
                  {
                    Icon: Clock,
                    color: "#34d399",
                    label: "Duration",
                    value: `${formatDateShort(startDate)} – ${formatDateShort(endDate)}`,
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
                        {value || "Not specified"}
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
