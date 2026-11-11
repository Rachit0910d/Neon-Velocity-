import axios from "axios";

export const API = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true,
});

export const getOrganizerTournaments = async () => {
  const response = await API.get("/tournaments/get-tournaments");

  return response.data;
};

export const createTournament = async (payload) => {
  const response = await API.post("/tournaments/create-tournament", payload);
  return response.data;
};

export const getPublicTournaments = async () => {
  const response = await API.get("/tournaments/get-public-tournaments");

  return response.data;
};

export const getTournamentById = async (id) => {
  const response = await API.get(`/tournaments/${id}`);

  return response.data;
};

export const registerForTournament = async (tournamentId) => {
  const response = await API.post(`/tournaments/${tournamentId}/register`);

  return response.data;
};

export const getMyRegistrations = async () => {
  const response = await API.get(`/tournaments/my-registrations`);

  return response.data;
};

export const cancelTournamentRegistration = async (tournamentId) => {
  const response = await API.patch(
    `/tournaments/${tournamentId}/cancel-registration`,
  );

  return response.data;
};
