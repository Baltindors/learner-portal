<template>
  <div class="bg-white rounded-2xl shadow-md border border-slate-200 animate-pulse" aria-busy="true" aria-label="Loading your profile">
    <div v-for="(fieldCount, index) in sections" :key="index" class="px-6 md:px-8 py-6 border-b border-slate-100 last:border-b-0">
      <div class="h-3 w-40 rounded bg-slate-200 mb-6"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div v-for="n in fieldCount" :key="n">
          <div class="h-3 w-24 rounded bg-slate-200 mb-2"></div>
          <div class="h-12 rounded-lg bg-slate-100"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  sections: { type: Array, default: () => [4, 4, 2] }
});
</script>
