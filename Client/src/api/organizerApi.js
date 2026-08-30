import axios from "axios";

export const API = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    withCredentials: true,
});

export const getOrganizerProfile = async () =>{
    const response = await API.get("/organizers/home");

    return response.data;
}