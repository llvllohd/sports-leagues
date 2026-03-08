import { defineStore } from 'pinia';
import { fetchLeagues } from '../api/sportsdb';
import { useApiCache } from '../composables/useApiCache';

export const useLeagueStore = defineStore('league', {
  state: () => ({
    leagues: [],
    loading: false,
    search: '',
    sport: '',
  }),

  getters: {
    sports: (state) => {
      const set = new Set();
      state.leagues?.forEach((sport) => set.add(sport?.strSport));
      set.add('Basketball');
      set.add('Motorsport');
      return Array.from(set);
    },

    filteredLeagues: (state) => {
      return state.leagues?.filter((league) => {
        const searchedLeague = league?.strLeague?.toLowerCase()?.includes(state.search?.toLowerCase());
        const filteredSport = !state.sport || league?.strSport === state.sport;
        return searchedLeague && filteredSport;
      });
    },
  },

  actions: {
    async loadLeagues() {
      const { fetchWithCache } = useApiCache();
      this.loading = true;
      try {
        this.leagues = await fetchWithCache('all-leagues', fetchLeagues);
      } catch (err) {
        console.error(err);
        alert(err);
      } finally {
        this.loading = false;
      }
    },
  },
});
