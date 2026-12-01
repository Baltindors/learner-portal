<template>
  <div
    class="rounded-xl border bg-white transition-colors"
    :class="hasError ? 'border-red-300 ring-1 ring-red-200' : 'border-slate-200'"
  >
    <h3 class="m-0">
      <button
        :id="headerId"
        type="button"
        :aria-expanded="open"
        :aria-controls="panelId"
        class="w-full min-h-[56px] flex items-start justify-between gap-4 text-left px-4 sm:px-5 py-4 rounded-xl hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#277FCB] focus-visible:ring-offset-1"
        @click="open = !open"
      >
        <span class="flex-1 min-w-0">
          <span class="flex flex-wrap items-center gap-2">
            <span class="font-bold text-slate-800">{{ title }}</span>
            <slot name="badges" />
          </span>
          <span v-if="subtitle" class="block mt-1 text-sm text-slate-500">{{ subtitle }}</span>
        </span>
        <svg
          class="w-5 h-5 mt-0.5 shrink-0 text-slate-500 transition-transform duration-200"
          :class="open ? 'rotate-180' : ''"
          fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"
        ><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>
      </button>
    </h3>

    <div
      v-show="open"
      :id="panelId"
      role="region"
      :aria-labelledby="headerId"
      class="px-4 sm:px-5 pb-5 pt-1"
    >
      <slot />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  hasError: { type: Boolean, default: false }
});

const open = defineModel('open', { type: Boolean, default: false });

const headerId = `${props.id}-header`;
const panelId = `${props.id}-panel`;
</script>
