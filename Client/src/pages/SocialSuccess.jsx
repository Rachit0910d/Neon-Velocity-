import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

const SocialSuccess = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/users/profile`,
          {
            withCredentials: true,
          },
        );

        console.log(response);

        dispatch(loginSuccess(response.data.data));
        navigate("/user-home");
      } catch (error) {
        navigate("/login");
      }
    };

    fetch();
  }, [dispatch, navigate]);
  return <div>Signing you in...</div>;
};

export default SocialSuccess;
