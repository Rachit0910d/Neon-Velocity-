import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import bg from "../assets/screen.png";

const OrganizerRegistrationForm = () => {
  const navigate = useNavigate();
  const [teamName, setTeamName] = useState("");
  const [captain, setCaptain] = useState("");
  const [fragger, setFragger] = useState("");
  const [scouter, setScouter] = useState("");
  const [supporter, setSupporter] = useState("");
  const [other, setOther] = useState("");
  const [isTermAccepted, setisTermAccepted] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!isTermAccepted) {
      alert("First Captain needs to Signup!");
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

    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/users/create-team`,
      teamData,
    );

    if (response.status === 200) {
      localStorage.setItem(response.data.token);
      navigate("/organizer-home");
    }

    setTeamName("");
    setCaptain("");
    setFragger("");
    setScouter("");
    setSupporter("");
    setOther("");
    setisTermAccepted(false);
  };

  return (
    <div
      className="bg-no-repeat flex justify-center items-center bg-border-0 bg-cover bg-center min-h-screen"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="flex flex-col items-center border z-10 border-white/10 w-120 shadow-2xl text-white bg-[#1f2937] gap-4 rounded-xl pl-10 pr-10 pt-5 pb-5 ">
        <h1
          className="text-4xl font-bold"
          style={{ fontFamily: "Metrophobic" }}
        >
          NEON VELOCITY
        </h1>
        <p className="pt-2 pb-2 text-sm Geist">Create Your Team</p>
        <div className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent"></div>

        <form
          onSubmit={(e) => submitHandler(e)}
          className="flex flex-col gap-10 w-full"
          style={{ fontFamily: "Metrophobic" }}
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <label htmlFor="">Team name:</label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="Enter Your Team name"
                className="rounded shadow-white shadow p-3 hover:scale-x-95 bg-white text-[#4b5563]"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="">IGL: </label>
              <input
                type="text"
                value={captain}
                onChange={(e) => setCaptain(e.target.value)}
                placeholder="Cpatain's Name"
                className="rounded shadow-white shadow p-3 hover:scale-x-95 bg-white text-[#4b5563]"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="">Assaulter: </label>
              <input
                type="text"
                value={fragger}
                onChange={(e) => setFragger(e.target.value)}
                placeholder="Fragger's Name"
                className="rounded shadow-white shadow p-3 hover:scale-x-95 bg-white text-[#4b5563]"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="">Scouter: </label>
              <input
                type="text"
                value={scouter}
                onChange={(e) => setScouter(e.target.value)}
                placeholder="Scouter's Name"
                className="rounded shadow shadow-white p-3 hover:scale-x-95 bg-white text-[#4b5563]"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="">Supporter: </label>
              <input
                type="text"
                value={supporter}
                onChange={(e) => setSupporter(e.target.value)}
                placeholder="Supporter's Name"
                className="rounded shadow shadow-white p-3 hover:scale-x-95 bg-white text-[#4b5563]"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="">Other: </label>
              <input
                type="text"
                value={other}
                onChange={(e) => setOther(e.target.value)}
                placeholder="Any Other Player's Name"
                className="rounded shadow shadow-white p-3 hover:scale-x-95 bg-white text-[#4b5563]"
              />
            </div>
          </div>

          <div
            className="flex italic text-sm gap-2"
            style={{ fontFamily: "Geist" }}
          >
            <input type="checkbox" className="hover:scale-99 cursor-pointer" />
            <p>
              Captain must{" "}
              <Link
                to="/signup"
                className="text-blue-500 hover:scale-99 cursor-pointer"
              >
                Signup
              </Link>{" "}
              first before creating a team.
            </p>
          </div>

          <button
            type="submit"
            className="p-4 bg-gray-500 w-full border-none shadow-black shadow-inner active:scale-99 cursor-pointer"
            style={{ fontFamily: "Metrophobic" }}
          >
            Check Your Tournament
          </button>
        </form>
      </div>

      <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent"></div>
      <div className="absolute inset-0 bg-linear-to-r from-background/90 via-background/60 to-transparent"></div>
    </div>
  );
};

export default OrganizerRegistrationForm;
