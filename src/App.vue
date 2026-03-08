<template>
  <div class="max-w-6xl mx-auto p-6">
    <div class="flex items-center mb-6 gap-3">
      <img :src="sportyLogo" class="w-10 h-10" alt="Sporty Logo" />
      <h1 class="text-3xl font-bold">{{ appName }}</h1>
    </div>

    <div class="flex items-center gap-4 mb-6">
      <SearchBar class="w-4/6" />
      <SportDropdown class="w-2/6" />
    </div>

    <LeagueList />

    <div class="text-center text-gray-400 mt-10 w-4/6" v-if="!store.loading && store.filteredLeagues?.length <= 0">
      <IconHeroiconsExclamationCircle class="w-10 h-10 mx-auto mb-2" />
      No leagues found
    </div>
  </div>
</template>

<script>
import SearchBar from './components/filters/SearchBar.vue';
import SportDropdown from './components/filters/SportDropdown.vue';
import LeagueList from './components/leagues/LeagueList.vue';
import { useLeagueStore } from './stores/leagueStore';
import sportyLogo from './assets/images/sporty.ico';

export default {
  components: { SearchBar, SportDropdown, LeagueList },
  setup() {
    const appName = import.meta.env.VITE_APP_NAME;
    const store = useLeagueStore();

    return {
      appName,
      store,
      sportyLogo,
    };
  },
};
</script>
