import axios from "axios";

const API = "http://localhost:5000/api";

export const saveScore = (username, score) =>
  axios.post(`${API}/score`, { username, score });

export const getLeaderboard = () =>
  axios.get(`${API}/leaderboard`);
