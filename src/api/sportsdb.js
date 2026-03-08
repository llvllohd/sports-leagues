import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_APP_API_URL,
});

export const fetchLeagues = async () => {
  const res = await api.get('/all_leagues.php');
  return res.data.leagues;
};

export const fetchSeasonBadge = async (leagueId) => {
  const res = await api.get(`/search_all_seasons.php?badge=1&id=${leagueId}`);
  return res.data.seasons;
};
