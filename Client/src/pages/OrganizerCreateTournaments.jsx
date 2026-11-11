import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createTournament } from "../api/tournamentApi.js";
import { getAllGames } from "../api/gameApi.js";
import GameForm from "../components/GameForm.jsx";
import bg from "../assets/screen1.png";
import {
  Trophy,
  Gamepad2,
  Image as ImageIcon,
  User,
  Map as MapIcon,
  Globe,
  Monitor,
  DollarSign,
  Users,
  Calendar,
  Clock,
  Save,
  X,
  FileText,
  AlertCircle,
  Plus,
  CheckCircle,
} from "lucide-react";

const GLASS = {
  background: "rgba(10,12,26,0.72)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.07)",
};

const InputField = ({
  label,
  name,
  type = "text",
  icon: Icon,
  required,
  value,
  onChange,
  ...props
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value ?? ""}
      onChange={onChange}
      required={required}
      className="bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-white/20"
      {...props}
    />
  </div>
);

const SelectField = ({
  label,
  name,
  options,
  icon: Icon,
  required,
  value,
  onChange,
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    <select
      name={name}
      value={value ?? ""}
      onChange={onChange}
      required={required}
      className="bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all appearance-none"
    >
      {options.map((opt) => (
        <option key={opt} value={opt} className="bg-gray-900">
          {opt}
        </option>
      ))}
    </select>
  </div>
);

const OrganizerCreateTournaments = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [gamesList, setGamesList] = useState([]);
  const [showGameForm, setShowGameForm] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await getAllGames();
        const gamesData =
          res?.data?.data?.data || res?.data?.data || res?.data || [];
        if (Array.isArray(gamesData)) {
          setGamesList(gamesData);
        }
      } catch (err) {
        console.error("Failed to fetch games:", err);
      }
    };
    fetchGames();
  }, []);

  const handleGameCreated = (newGame) => {
    if (newGame) {
      const gameObj = newGame?.data?.data || newGame?.data || newGame;
      const gameName = gameObj?.name || gameObj?.title || "";
      const gameImage = gameObj?.image || gameObj?.imageUrl || "";

      if (gameObj) {
        setGamesList((prev) => [gameObj, ...prev]);

        setFormData((prev) => ({
          ...prev,
          game: gameName || prev.game,
          banner: prev.banner || gameImage,
          thumbnail: prev.thumbnail || gameImage,
        }));

        setToastMessage(`Game "${gameName || "New Game"}" created!`);

        setTimeout(() => {
          setToastMessage(null);
        }, 5000);

        setShowGameForm(false);
      }
    }
  };

  const [formData, setFormData] = useState({
    title: "",
    game: "",
    organizerName: "",
    description: "",
    banner: "",
    thumbnail: "",
    mode: "Solo",
    format: "Single Elimination",
    platform: "PC",
    region: "Global",
    map: "",
    maxParticipants: 64,
    entryFee: 0,
    prizePool: 0,
    currency: "USD",
    registrationOpen: "",
    registrationDeadline: "",
    startDate: "",
    endDate: "",
    checkInTime: "",
    rules: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const payload = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (key === "rules") {
          const rulesArray = value
            ? value.split("\n").filter((rule) => rule.trim() !== "")
            : [];

          payload.append("rules", JSON.stringify(rulesArray));

          return;
        }

        if (
          key === "maxParticipants" ||
          key === "entryFee" ||
          key === "prizePool"
        ) {
          payload.append(key, Number(value) || 0);

          return;
        }
        if (value !== null && value !== undefined) {
          payload.append(key, value);
        }
      });

      await createTournament(payload);

      navigate("/organizer-tournaments");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create tournament");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen relative text-[#e1e2eb] pb-24 font-body"
      style={{ fontFamily: "Metrophobic" }}
    >
      {/* Atmospheric Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          alt="Atmospheric background"
          className="w-screen h-screen object-cover opacity-50 mix-blend-luminosity"
          src={bg}
        />
        <div className="absolute inset-0 bg-linear-to-br from-black/80 via-transparent to-black/80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight flex items-center gap-3">
              <span className="w-2.5 h-8 bg-purple-500 rounded-sm shadow-[0_0_15px_rgba(139,92,246,0.6)]"></span>
              Create Tournament
            </h1>
            <p
              className="text-white/50 mt-2 ml-5 text-sm"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              Configure a new competitive event for your organization.
            </p>
          </div>
          <button
            onClick={() => navigate("/organizer-tournaments")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white/70 bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
          >
            <X className="w-4 h-4" /> Cancel
          </button>
        </div>

        {toastMessage && (
          <div className="mb-6 p-4 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-between text-purple-200 shadow-lg">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <p className="text-sm font-medium">{toastMessage}</p>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-purple-300 hover:text-white p-1 rounded-lg hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-400">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="p-6 sm:p-8 rounded-2xl" style={GLASS}>
            <h2 className="text-lg font-bold text-white mb-6 pb-4 border-b border-white/10 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-purple-400" /> Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <InputField
                  label="Tournament Title"
                  name="title"
                  icon={Trophy}
                  required
                  placeholder="e.g. Neon Velocity Pro League Season 1"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                    <Gamepad2 className="w-3.5 h-3.5 text-purple-400" /> Game
                    Name <span className="text-red-400">*</span>
                  </label>
                </div>
                <input
                  type="text"
                  name="game"
                  list="games-list"
                  value={formData.game}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Valorant, CS2"
                  className="bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-white/20"
                />
                {gamesList.length > 0 && (
                  <datalist id="games-list">
                    {gamesList.map((g) => (
                      <option key={g._id || g.name} value={g.name} />
                    ))}
                  </datalist>
                )}
              </div>

              <InputField
                label="Organizer Name"
                name="organizerName"
                icon={User}
                required
                placeholder="Your Organization Name"
                value={formData.organizerName}
                onChange={handleChange}
              />

              <div className="md:col-span-2">
                <label className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                  <FileText className="w-3.5 h-3.5" /> Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-white/20 resize-none"
                  placeholder="Describe your tournament, rules summary, and expectations..."
                />
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl" style={GLASS}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-white/10 gap-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-blue-400" /> Branding & Media
              </h2>
              <button
                type="button"
                onClick={() => setShowGameForm(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-purple-300 bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30 transition-all shadow-[0_0_10px_rgba(139,92,246,0.2)]"
              >
                <Plus className="w-3.5 h-3.5" /> Upload Image via GameForm
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Banner Image <span className="text-red-400">*</span>
                </label>

                <input
                  type="file"
                  name="banner"
                  accept="image/*"
                  onChange={handleChange}
                  required
                  className="bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Thumbnail Image
                </label>

                <input
                  type="file"
                  name="thumbnail"
                  accept="image/*"
                  onChange={handleChange}
                  className="bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white"
                />
              </div>{" "}
            </div>
            {formData.banner && (
              <div className="mt-6 rounded-xl overflow-hidden h-32 md:h-48 relative border border-white/10 bg-black/50">
                <img
                  src={
                    typeof formData.banner === "string"
                      ? formData.banner
                      : formData.banner instanceof File
                        ? URL.createObjectURL(formData.banner)
                        : ""
                  }
                  alt="Banner Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.style.display = "none")}
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex items-end p-4">
                  <span className="text-xs text-white/50 font-mono tracking-widest">
                    BANNER PREVIEW
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 rounded-2xl" style={GLASS}>
            <h2 className="text-lg font-bold text-white mb-6 pb-4 border-b border-white/10 flex items-center gap-2">
              <Monitor className="w-5 h-5 text-cyan-400" /> Format & Settings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <SelectField
                label="Game Mode"
                name="mode"
                icon={Users}
                required
                options={["Solo", "Duo", "Squad", "5v5"]}
                value={formData.mode}
                onChange={handleChange}
              />
              <SelectField
                label="Tournament Format"
                name="format"
                icon={Trophy}
                required
                options={[
                  "Single Elimination",
                  "Double Elimination",
                  "Round Robin",
                  "Swiss",
                  "League",
                ]}
                value={formData.format}
                onChange={handleChange}
              />
              <SelectField
                label="Platform"
                name="platform"
                icon={Monitor}
                required
                options={["PC", "Mobile", "Console"]}
                value={formData.platform}
                onChange={handleChange}
              />
              <InputField
                label="Region"
                name="region"
                icon={Globe}
                placeholder="e.g. NA, EU, Asia, Global"
                value={formData.region}
                onChange={handleChange}
              />
              <InputField
                label="Game Map (Optional)"
                name="map"
                icon={MapIcon}
                placeholder="e.g. Ascent, Erangel"
                value={formData.map}
                onChange={handleChange}
              />
              <InputField
                label="Max Participants"
                name="maxParticipants"
                type="number"
                icon={Users}
                required
                min={2}
                value={formData.maxParticipants}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Section 4: Schedule */}
          <div className="p-6 sm:p-8 rounded-2xl" style={GLASS}>
            <h2 className="text-lg font-bold text-white mb-6 pb-4 border-b border-white/10 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-orange-400" /> Schedule
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="Registration Opens"
                name="registrationOpen"
                type="datetime-local"
                icon={Calendar}
                required
                value={formData.registrationOpen}
                onChange={handleChange}
              />
              <InputField
                label="Registration Deadline"
                name="registrationDeadline"
                type="datetime-local"
                icon={Calendar}
                required
                value={formData.registrationDeadline}
                onChange={handleChange}
              />
              <InputField
                label="Tournament Start Date"
                name="startDate"
                type="datetime-local"
                icon={Calendar}
                required
                value={formData.startDate}
                onChange={handleChange}
              />
              <InputField
                label="Tournament End Date"
                name="endDate"
                type="datetime-local"
                icon={Calendar}
                required
                value={formData.endDate}
                onChange={handleChange}
              />
              <div className="md:col-span-2 lg:col-span-1">
                <InputField
                  label="Check-in Time (Optional)"
                  name="checkInTime"
                  type="datetime-local"
                  icon={Clock}
                  value={formData.checkInTime}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Section 5: Finances & Rules */}
          <div className="p-6 sm:p-8 rounded-2xl" style={GLASS}>
            <h2 className="text-lg font-bold text-white mb-6 pb-4 border-b border-white/10 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-400" /> Finances & Rules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <InputField
                label="Entry Fee"
                name="entryFee"
                type="number"
                icon={DollarSign}
                min={0}
                value={formData.entryFee}
                onChange={handleChange}
              />
              <InputField
                label="Prize Pool"
                name="prizePool"
                type="number"
                icon={Trophy}
                min={0}
                value={formData.prizePool}
                onChange={handleChange}
              />
              <SelectField
                label="Currency"
                name="currency"
                icon={DollarSign}
                options={["USD", "EUR", "INR", "GBP"]}
                value={formData.currency}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/70 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Rules (One rule per line)
              </label>
              <textarea
                name="rules"
                value={formData.rules}
                onChange={handleChange}
                rows={5}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-white/20 resize-none font-mono"
                placeholder="1. All matches are Best of 3&#10;2. Be respectful to admins&#10;3. Cheats will result in permanent ban"
              />
            </div>
          </div>

          {/* Floating Submit Bar */}
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#050505]/80 backdrop-blur-xl border-t border-white/10 z-50">
            <div className="max-w-5xl mx-auto flex justify-end items-center gap-4">
              <button
                type="button"
                onClick={() => navigate("/organizer-tournaments")}
                className="px-6 py-2.5 rounded-xl text-sm font-bold text-white/70 hover:text-white transition-colors"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-8 py-2.5 rounded-xl text-sm font-bold text-white bg-purple-600 hover:bg-purple-500 transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {loading ? "Creating..." : "Create Tournament"}
              </button>
            </div>
          </div>
        </form>

        {/* Modal Overlay for GameForm */}
        {showGameForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fade-in">
            <div className="w-full max-w-xl my-auto">
              <GameForm
                onGameCreated={handleGameCreated}
                onClose={() => setShowGameForm(false)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizerCreateTournaments;
