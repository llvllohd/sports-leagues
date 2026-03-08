<template>
  <div class="border p-4 rounded-lg shadow hover:bg-gray-50 cursor-pointer transform hover:scale-105 hover:shadow-lg transition duration-300" @click="$emit('select', league)">
    <div class="flex items-center gap-2 mb-2">
      <IconHeroiconsTrophy class="w-5 h-5 text-yellow-500" />
      <h2 class="font-bold text-lg">
        {{ league?.strLeague }}
      </h2>
    </div>

    <p class="text-sm text-gray-600 flex items-center gap-2 mb-2">
      <IconHeroiconsBolt class="w-4 h-4" />filteredLeagues
      {{ league?.strSport }}
    </p>

    <p class="text-sm text-gray-500">
      {{ league?.strLeagueAlternate }}
    </p>
  </div>
</template>

<script>
export default { props: ['league'] };
</script>
