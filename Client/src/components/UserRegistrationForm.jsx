import React, { useState } from "react";
import SocialLogin from "./SocialLogin.jsx";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const UserRegistrationForm = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();

    if(!isTermsAccepted){
      alert("Please accept Terms & conditions");
      return;
    }

    const newUser = {
      username: username,
      email: email,
      password: password,
      phone: phone,
      termsAccepted: isTermsAccepted
    };

    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/users/register`,
      newUser,
    );

    if (response.status === 201) {
      console.log(response);
      const data = response.data;
      localStorage.setItem("token", data.token);
      navigate("/login");
    }

    setUsername("");
    setPassword("");
    setPhone("");
    setemail("");
    setIsTermsAccepted(false);
  };

  return (
    <div className="flex flex-col items-center border border-white/10 w-140 shadow-2xl text-white bg-[#1f2937] gap-4 rounded-xl p-10 ">
      <h1 className="text-4xl font-bold" style={{ fontFamily: "Metrophobic" }}>
        NEON VELOCITY
      </h1>
      <p className="pt-2 pb-2 text-sm Geist">Initiate System Access</p>
      <div className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent"></div>

      <SocialLogin />

      <form
        onSubmit={(e) => submitHandler(e)}
        className="flex flex-col gap-4"
        style={{ fontFamily: "Metrophobic" }}
      >
        <div className="flex flex-col">
          <label htmlFor="username">Username: </label>
          <input
            type="text"
            id="username"
            value={username}
            placeholder="Enter codename"
            onChange={(e) => setUsername(e.target.value)}
            className="rounded shadow-white shadow p-3 hover:scale-x-95 bg-white text-[#4b5563]"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="email">Email: </label>
          <input
            type="text"
            id="email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            placeholder="Enter secure email"
            className="rounded shadow-white shadow p-3 hover:scale-x-95 bg-white text-[#4b5563]"
          />
        </div>

        <div className="flex gap-4">
          <div>
            <label htmlFor="passowrd">Password: </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter security key"
              name="password"
              className="rounded shadow shadow-white p-3 hover:scale-x-95 bg-white text-[#4b5563]"
            />
          </div>

          <div>
            <label htmlFor="phone">Phone No: </label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone number"
              className="rounded shadow-white shadow p-3 hover:scale-x-95 bg-white text-[#4b5563]"
            />
          </div>
        </div>

        <div className="flex italic text-sm gap-2" style={{ fontFamily: "Geist" }}>
          <input checked={isTermsAccepted} onChange={(e) => setIsTermsAccepted(e.target.checked)} type="checkbox" className="hover:scale-99 cursor-pointer" />
          <p>
            I acknowledge the{" "}
            <a className="text-blue-500 hover:scale-99 cursor-pointer">
              Terms & Conditions
            </a>{" "}
            and operational protocols.
          </p>
        </div>

        <button
          type="submit"
          className="p-4 bg-gray-500 w-full border-none shadow-black shadow-inner active:scale-99 cursor-pointer"
          style={{ fontFamily: "Metrophobic" }}
        >
          INITIATE ONBOARDING
        </button>
      </form>

      <div
        className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent"
        style={{ fontFamily: "Metrophobic" }}
      ></div>

      <p className="text-[16px]" style={{ fontFamily: "Metrophobic" }}>
        Already registered?{" "}
        <Link to="/login" className="text-blue-500 hover:scale-99 cursor-pointer">
          Login Here
        </Link>
      </p>
    </div>
  );
};

export default UserRegistrationForm;
