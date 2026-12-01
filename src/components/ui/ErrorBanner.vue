<template>
  <div role="alert" class="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800">
    <svg class="w-5 h-5 shrink-0 mt-0.5 text-red-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path stroke-linecap="round" d="M12 8v4m0 4h.01"></path></svg>
    <div class="flex-1">
      <p v-if="title" class="font-bold">{{ title }}</p>
      <p :class="title ? 'mt-0.5' : ''">{{ message }}</p>
    </div>
    <button
      v-if="actionLabel"
      type="button"
      class="shrink-0 rounded-full border border-red-300 bg-white px-4 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
      @click="emit('action')"
    >{{ actionLabel }}</button>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: '' },
  message: { type: String, required: true },
  actionLabel: { type: String, default: '' }
});

const emit = defineEmits(['action']);
</script>
