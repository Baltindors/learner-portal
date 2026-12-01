<template>
  <div>
    <label :for="inputId" class="block text-sm font-semibold text-slate-700 mb-1.5">
      {{ field.label }}
      <span v-if="field.required" class="text-red-600" aria-hidden="true">*</span>
      <span v-else class="font-normal text-slate-400">(optional)</span>
    </label>

    <div v-if="field.type === 'select'" class="relative">
      <select
        :id="inputId"
        :value="modelValue"
        :aria-required="field.required || undefined"
        :aria-invalid="Boolean(error) || undefined"
        :aria-describedby="describedBy"
        :autocomplete="field.autocomplete"
        :class="[controlClass, 'appearance-none pr-10 cursor-pointer', modelValue ? 'text-slate-800' : 'text-slate-400']"
        @change="emit('update:modelValue', $event.target.value)"
      >
        <option value="" disabled>Select {{ field.label.toLowerCase() }}</option>
        <option v-for="option in options" :key="option" :value="option" class="text-slate-800">{{ option }}</option>
      </select>
      <svg class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>
    </div>

    <input
      v-else
      :id="inputId"
      :value="modelValue"
      :type="field.type"
      :inputmode="field.inputmode"
      :autocomplete="field.autocomplete"
      :maxlength="field.maxLength"
      :placeholder="field.placeholder"
      :min="field.type === 'date' ? '1900-01-01' : undefined"
      :max="field.type === 'date' ? today : undefined"
      :aria-required="field.required || undefined"
      :aria-invalid="Boolean(error) || undefined"
      :aria-describedby="describedBy"
      :class="controlClass"
      @input="emit('update:modelValue', $event.target.value)"
    />

    <p v-if="error" :id="errorId" class="mt-1.5 text-xs font-medium text-red-600 flex items-start gap-1">
      <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path stroke-linecap="round" d="M12 8v4m0 4h.01"></path></svg>
      {{ error }}
    </p>
    <p v-else-if="field.helper" :id="helperId" class="mt-1.5 text-xs text-slate-500 leading-relaxed">{{ field.helper }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { profileOptions } from '../../data/profileOptions';
import { todayIso } from '../../utils/profileValidation';

const props = defineProps({
  field: { type: Object, required: true },
  modelValue: { type: String, default: '' },
  error: { type: String, default: '' }
});

const emit = defineEmits(['update:modelValue']);

const inputId = computed(() => `profile-${props.field.key}`);
const errorId = computed(() => `${inputId.value}-error`);
const helperId = computed(() => `${inputId.value}-helper`);
const describedBy = computed(() => {
  if (props.error) return errorId.value;
  return props.field.helper ? helperId.value : undefined;
});

const today = todayIso();

// Keeps legacy values that predate the current option list selectable instead of silently blanking them.
const options = computed(() => {
  const list = profileOptions[props.field.optionsSource] ?? [];
  return props.modelValue && !list.includes(props.modelValue) ? [props.modelValue, ...list] : list;
});

const controlClass = computed(() => [
  'w-full h-12 rounded-lg border bg-white px-3.5 text-[15px] text-slate-800 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2',
  props.error
    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
    : 'border-slate-300 hover:border-slate-400 focus:ring-[#277FCB]/30 focus:border-[#277FCB]'
]);
</script>
