<template>
  <div class="relative">
    <IconHeroiconsMagnifyingGlass class="w-5 h-5 absolute left-3 top-3 text-gray-400" />
    <input v-model="searchInput" placeholder="Search league..." class="border p-2 pl-10 rounded w-full" />
  </div>
</template>

<script>
import { ref, watch } from 'vue';
import { useDebounce } from '../../composables/useDebounce';
import { useLeagueStore } from '../../stores/leagueStore';

export default {
  setup() {
    const store = useLeagueStore();
    const searchInput = ref('');
    const debouncedSearchedValue = useDebounce(searchInput);

    watch(debouncedSearchedValue, (v) => {
      store.search = v;
    });

    return { searchInput };
  },
};
</script>
