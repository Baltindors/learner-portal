<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">
    <ProfileField
      v-for="field in fields"
      :key="field.key"
      :field="field"
      :model-value="values[field.key] ?? ''"
      :error="errors[field.key] ?? ''"
      :class="field.colSpan === 2 ? 'sm:col-span-2' : ''"
      @update:model-value="value => emit('update-field', field.key, value)"
    />
  </div>
</template>

<script setup>
import ProfileField from './ProfileField.vue';

defineProps({
  fields: { type: Array, required: true },
  values: { type: Object, required: true },
  errors: { type: Object, default: () => ({}) }
});

const emit = defineEmits(['update-field']);
</script>
