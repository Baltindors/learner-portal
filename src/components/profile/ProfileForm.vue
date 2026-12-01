<template>
  <form
    class="bg-white rounded-2xl shadow-md border border-slate-200"
    novalidate
    :aria-busy="saving"
    @submit.prevent="emit('submit')"
  >
    <div class="divide-y divide-slate-100">
      <section
        v-for="section in schema.sections"
        :key="section.id"
        class="px-5 sm:px-6 md:px-8 py-6"
        :aria-labelledby="section.collapsible ? undefined : `section-${section.id}-title`"
      >
        <ExpansionPanel
          v-if="section.collapsible"
          :id="`section-${section.id}`"
          v-model:open="openPanels[section.id]"
          :title="section.title"
          :subtitle="section.description"
          :has-error="sectionHasError(section)"
        >
          <template #badges>
            <span v-if="sectionHasError(section)" class="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-red-700">
              Needs attention
            </span>
            <template v-else>
              <span
                v-for="badge in savedBadgesFor(section)"
                :key="badge.field"
                class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-emerald-700"
              >
                <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>
                {{ badge.label }}
              </span>
            </template>
          </template>

          <div class="pt-3">
            <ProfileFieldGrid :fields="section.fields" :values="values" :errors="errors" @update-field="forwardUpdate" />
            <p
              v-for="hint in activeHints(section)"
              :key="hint.message"
              class="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800"
            >{{ hint.message }}</p>
          </div>
        </ExpansionPanel>

        <template v-else>
          <h2 :id="`section-${section.id}-title`" class="text-xs font-bold uppercase tracking-widest text-[#065184]">
            {{ section.title }}
          </h2>
          <p v-if="section.description" class="mt-1 text-sm text-slate-500">{{ section.description }}</p>
          <div class="mt-5">
            <ProfileFieldGrid :fields="section.fields" :values="values" :errors="errors" @update-field="forwardUpdate" />
          </div>
        </template>
      </section>
    </div>

    <div class="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 px-5 sm:px-6 md:px-8 py-5 border-t border-slate-100 bg-slate-50/70 rounded-b-2xl">
      <p class="text-xs text-slate-500 text-center sm:text-left">
        {{ isDirty ? 'You have unsaved changes.' : 'Your profile is up to date.' }}
      </p>
      <div class="flex flex-col-reverse sm:flex-row gap-3">
        <button
          type="button"
          :disabled="!isDirty || saving"
          class="h-11 px-6 rounded-full border border-slate-300 bg-white text-slate-700 font-semibold hover:bg-slate-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#277FCB] focus-visible:ring-offset-2"
          @click="emit('cancel')"
        >Cancel</button>
        <button
          type="submit"
          :disabled="!isDirty || saving"
          class="h-11 px-7 rounded-full bg-[#277FCB] text-white font-bold shadow-md hover:bg-[#1a5b94] hover:shadow-lg transition-all inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#277FCB] focus-visible:ring-offset-2"
        >
          <svg v-if="saving" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path></svg>
          {{ saving ? 'Saving…' : 'Save Changes' }}
        </button>
      </div>
    </div>
  </form>
</template>

<script setup>
import { reactive, watch, nextTick } from 'vue';
import ExpansionPanel from './ExpansionPanel.vue';
import ProfileFieldGrid from './ProfileFieldGrid.vue';
import { isBlank } from '../../utils/profileValidation';

const props = defineProps({
  schema: { type: Object, required: true },
  values: { type: Object, required: true },
  errors: { type: Object, default: () => ({}) },
  profile: { type: Object, required: true },
  saving: { type: Boolean, default: false },
  isDirty: { type: Boolean, default: false }
});

const emit = defineEmits(['update-field', 'submit', 'cancel']);

const openPanels = reactive({});

watch(
  () => props.schema,
  schema => {
    for (const section of schema.sections) {
      if (section.collapsible && !(section.id in openPanels)) openPanels[section.id] = false;
    }
  },
  { immediate: true }
);

const forwardUpdate = (key, value) => emit('update-field', key, value);

const sectionHasError = section => section.fields.some(field => props.errors[field.key]);

const savedBadgesFor = section =>
  (section.savedBadges ?? []).filter(badge => !isBlank(props.profile[badge.field]));

const activeHints = section =>
  (section.hints ?? []).filter(hint => !isBlank(props.values[hint.whenFilled]) && isBlank(props.values[hint.whenBlank]));

const revealFirstError = async (errors) => {
  const firstField = props.schema.fields.find(field => errors[field.key]);
  if (!firstField) return;

  for (const section of props.schema.sections) {
    if (section.collapsible && section.fields.some(field => errors[field.key])) {
      openPanels[section.id] = true;
    }
  }

  await nextTick();
  const element = document.getElementById(`profile-${firstField.key}`);
  element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  element?.focus({ preventScroll: true });
};

defineExpose({ revealFirstError });
</script>
