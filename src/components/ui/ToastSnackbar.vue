<template>
  <div
    class="fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4 pointer-events-none"
    role="status"
    aria-live="polite"
    aria-atomic="true"
  >
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div
        v-if="open"
        class="pointer-events-auto flex items-center gap-3 rounded-lg px-4 py-3 shadow-xl text-sm font-medium text-white max-w-md w-full sm:w-auto"
        :class="tone === 'error' ? 'bg-red-700' : 'bg-slate-900'"
      >
        <svg v-if="tone === 'success'" class="w-5 h-5 shrink-0 text-emerald-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>
        <span class="flex-1">{{ message }}</span>
        <button
          type="button"
          class="ml-2 text-xs font-bold uppercase tracking-wide text-white/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded px-1"
          @click="open = false"
        >Dismiss</button>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { watch, onBeforeUnmount } from 'vue';

const props = defineProps({
  message: { type: String, default: '' },
  tone: { type: String, default: 'success' },
  timeout: { type: Number, default: 4000 }
});

const open = defineModel('open', { type: Boolean, default: false });

let timer = null;

watch([open, () => props.message], ([isOpen]) => {
  clearTimeout(timer);
  if (isOpen && props.timeout > 0) {
    timer = setTimeout(() => { open.value = false; }, props.timeout);
  }
});

onBeforeUnmount(() => clearTimeout(timer));
</script>
