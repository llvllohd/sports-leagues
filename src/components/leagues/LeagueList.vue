<template>
  <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
    <template v-if="store.loading">
      <LeagueSkeleton v-for="i in 6" :key="i" />
    </template>

    <LeagueItem v-for="league in store.filteredLeagues" :key="league.idLeague" :league="league" @select="onSelectLeague" />

    <transition name="fade">
      <SeasonBadgeModal v-if="selectedLeague" :league="selectedLeague" @close="selectedLeague = null" />
    </transition>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useLeagueStore } from '../../stores/leagueStore';
import LeagueItem from './LeagueItem.vue';
import LeagueSkeleton from './LeagueSkeleton.vue';
import SeasonBadgeModal from '../modals/SeasonBadgeModal.vue';

export default {
  components: { LeagueItem, LeagueSkeleton, SeasonBadgeModal },

  setup() {
    const store = useLeagueStore();
    const selectedLeague = ref(null);

    onMounted(() => {
      store.loadLeagues();
    });

    const onSelectLeague = (league) => {
      selectedLeague.value = league;
    };

    return { store, selectedLeague, onSelectLeague };
  },
};
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
