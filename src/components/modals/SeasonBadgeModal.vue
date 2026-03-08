<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center">
    <div class="bg-white p-3 rounded-lg">
      <span class="mb-3 text-sm cursor-pointer flex items-center justify-end" @click="$emit('close')"><IconHeroiconsXMark class="w-5 h-5" /></span>
      <div v-if="loading" class="animate-pulse first-letter rounded w-80 h-80 bg-gray-200"></div>
      <img v-if="!loading && badge" :src="badge" class="w-80 h-80" alt="Season Badge" />
      <img v-if="!loading && !badge" :src="imageNotFound" class="w-80 h-80" alt="Season Badge" />
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { fetchSeasonBadge } from '../../api/sportsdb';
import { useApiCache } from '../../composables/useApiCache';
import imageNotFound from '../../assets/images/imageNotFound.jpeg';

export default {
  props: ['league'],

  setup(props) {
    const badge = ref('');
    const loading = ref(true);

    const { fetchWithCache } = useApiCache();

    onMounted(async () => {
      const leagueId = props.league?.idLeague;
      const seasons = await fetchWithCache(`season-${leagueId}`, () => fetchSeasonBadge(leagueId));
      badge.value = seasons?.[0]?.strBadge;
      loading.value = false;
    });

    return { badge, loading, imageNotFound };
  },
};
</script>
