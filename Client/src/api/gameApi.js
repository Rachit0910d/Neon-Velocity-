import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true,
});

export const createGame = async (formData) => {
  const response = await API.post("/games", formData);

  return response.data;
};

export const getAllGames = async () => {
  const response = await API.get("/games");

  return response.data;
};

export const updateGame = async (id, formData) => {
  const response = await API.patch(`/games/${id}`, formData);

  return response.data;
};

export const deleteGame = async (id) => {
  const response = await API.delete(`/games/${id}`);

  return response.data;
};
