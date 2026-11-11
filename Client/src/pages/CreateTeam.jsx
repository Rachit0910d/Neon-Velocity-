import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import bg from "../assets/screen.png";

const CreateTeam = () => {
  const navigate = useNavigate();
  const [teamName, setTeamName] = useState("");
  const [captain, setCaptain] = useState("");
  const [fragger, setFragger] = useState("");
  const [scouter, setScouter] = useState("");
  const [supporter, setSupporter] = useState("");
  const [other, setOther] = useState("");
  const [isTermAccepted, setIsTermAccepted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");

    if (!isTermAccepted) {
      alert("Please confirm the captain has registered an account.");
      return;
    }

    const teamData = {
      teamName: teamName,
      captainName: captain,
      fraggerName: fragger,
      scouterName: scouter,
      supporterName: supporter,
      other: other,
      termAccepted: isTermAccepted,
    };

    try {
      setLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/create-team`,
        teamData,
        { withCredentials: true }
      );

      if (response.status === 200 || response.status === 201) {
        if (response.data?.token) {
          localStorage.setItem("token", response.data.token);
        }
        navigate("/user-home");
      }

      setTeamName("");
      setCaptain("");
      setFragger("");
      setScouter("");
      setSupporter("");
      setOther("");
      setIsTermAccepted(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create team. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bg-no-repeat flex justify-center items-center bg-cover bg-center min-h-screen py-10 relative"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="flex flex-col items-center border z-10 border-white/10 w-full max-w-lg shadow-2xl text-white bg-[#1f2937]/90 backdrop-blur-md gap-4 rounded-xl px-8 py-8 mx-4">
        <h1
          className="text-4xl font-bold"
          style={{ fontFamily: "Metrophobic" }}
        >
          NEON VELOCITY
        </h1>
        <p className="text-sm">Create Your Team</p>
        <div className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent"></div>

        {error && (
          <div className="w-full bg-red-500/20 border border-red-500/40 text-red-300 text-xs px-3 py-2 rounded-lg">
            {error}
          </div>
        )}

        <form
          onSubmit={submitHandler}
          className="flex flex-col gap-6 w-full"
          style={{ fontFamily: "Metrophobic" }}
        >
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="teamName" className="text-xs uppercase text-white/70">Team Name:</label>
              <input
                id="teamName"
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="Enter Your Team name"
                required
                className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="captain" className="text-xs uppercase text-white/70">IGL (Captain):</label>
              <input
                id="captain"
                type="text"
                value={captain}
                onChange={(e) => setCaptain(e.target.value)}
                placeholder="Captain's Name"
                required
                className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="fragger" className="text-xs uppercase text-white/70">Assaulter (Fragger):</label>
              <input
                id="fragger"
                type="text"
                value={fragger}
                onChange={(e) => setFragger(e.target.value)}
                placeholder="Fragger's Name"
                className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="scouter" className="text-xs uppercase text-white/70">Scouter:</label>
              <input
                id="scouter"
                type="text"
                value={scouter}
                onChange={(e) => setScouter(e.target.value)}
                placeholder="Scouter's Name"
                className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="supporter" className="text-xs uppercase text-white/70">Supporter:</label>
              <input
                id="supporter"
                type="text"
                value={supporter}
                onChange={(e) => setSupporter(e.target.value)}
                placeholder="Supporter's Name"
                className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="other" className="text-xs uppercase text-white/70">Substitute / Other:</label>
              <input
                id="other"
                type="text"
                value={other}
                onChange={(e) => setOther(e.target.value)}
                placeholder="Any Other Player's Name"
                className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div
            className="flex items-center text-sm gap-2"
            style={{ fontFamily: "Geist" }}
          >
            <input
              id="termAccepted"
              type="checkbox"
              checked={isTermAccepted}
              onChange={(e) => setIsTermAccepted(e.target.checked)}
              className="cursor-pointer size-4"
            />
            <label htmlFor="termAccepted" className="cursor-pointer text-xs text-white/80">
              Captain must{" "}
              <Link
                to="/signup"
                className="text-cyan-400 underline"
              >
                Signup
              </Link>{" "}
              first before creating a team.
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="p-3.5 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-colors active:scale-98 cursor-pointer disabled:opacity-50"
            style={{ fontFamily: "Metrophobic" }}
          >
            {loading ? "Creating..." : "Create Team"}
          </button>
        </form>
      </div>

      <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent pointer-events-none"></div>
      <div className="absolute inset-0 bg-linear-to-r from-background/90 via-background/60 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default CreateTeam;
