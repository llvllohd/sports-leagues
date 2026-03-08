<template>
  <div class="relative">
    <IconHeroiconsFunnel class="w-5 h-5 absolute left-3 top-3 text-gray-400" />
    <select v-model="store.sport" class="border p-2 pl-10 rounded w-full">
      <option value="">All Sports</option>
      <option v-for="sport in store.sports" :key="sport" :value="sport">
        {{ sport }}
      </option>
    </select>
  </div>
</template>

<script>
import { useLeagueStore } from '../../stores/leagueStore';

export default {
  setup() {
    const store = useLeagueStore();
    return { store };
  },
};
</script>
