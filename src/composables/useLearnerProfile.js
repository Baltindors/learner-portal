import { ref, computed } from 'vue';
import { fetchProfile, updateProfile } from '../services/profileApi';
import { PROFILE_FIELD_KEYS } from '../config/profileSchema';
import { normalizeValue, validateProfile } from '../utils/profileValidation';

export function useLearnerProfile(schema) {
  const profile = ref(null);
  const form = ref({});
  const loading = ref(false);
  const loadError = ref(null);
  const saving = ref(false);
  const saveError = ref(null);
  const fieldErrors = ref({});

  const hydrate = (record) => {
    profile.value = record;
    form.value = Object.fromEntries(PROFILE_FIELD_KEYS.map(key => [key, record[key] ?? '']));
    fieldErrors.value = {};
    saveError.value = null;
  };

  // Hidden fields are never part of the payload, so a PRISM save can't overwrite them.
  const changedKeys = computed(() => {
    if (!profile.value) return [];
    return schema.value.fieldKeys.filter(
      key => normalizeValue(form.value[key]) !== (profile.value[key] ?? null)
    );
  });

  const isDirty = computed(() => changedKeys.value.length > 0);

  const load = async () => {
    loading.value = true;
    loadError.value = null;
    try {
      hydrate(await fetchProfile());
    } catch (error) {
      loadError.value = error.message || 'We could not load your profile.';
    } finally {
      loading.value = false;
    }
  };

  const updateField = (key, value) => {
    form.value[key] = value;
    if (fieldErrors.value[key]) {
      const { [key]: _removed, ...rest } = fieldErrors.value;
      fieldErrors.value = rest;
    }
  };

  const save = async () => {
    if (!isDirty.value || saving.value) return { status: 'noop' };

    saveError.value = null;
    const errors = validateProfile(form.value, schema.value.fields);
    if (Object.keys(errors).length) {
      fieldErrors.value = errors;
      return { status: 'invalid', errors };
    }

    const payload = Object.fromEntries(changedKeys.value.map(key => [key, normalizeValue(form.value[key])]));

    saving.value = true;
    try {
      hydrate(await updateProfile(payload));
      return { status: 'saved' };
    } catch (error) {
      if (error.status === 422) {
        fieldErrors.value = error.errors;
        return { status: 'invalid', errors: error.errors };
      }
      saveError.value = error.message || 'We could not save your changes.';
      return { status: 'error' };
    } finally {
      saving.value = false;
    }
  };

  const reset = () => {
    if (profile.value) hydrate(profile.value);
  };

  return {
    profile,
    form,
    loading,
    loadError,
    saving,
    saveError,
    fieldErrors,
    isDirty,
    load,
    updateField,
    save,
    reset
  };
}
