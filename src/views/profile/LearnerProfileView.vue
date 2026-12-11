<template>
  <div class="max-w-6xl mx-auto py-2">
    <div :class="isPrism ? 'max-w-2xl mx-auto' : ''">
      <nav v-if="!isPrism" aria-label="Breadcrumb" class="mb-4">
        <ol class="flex items-center gap-2 text-sm text-slate-500">
          <li>
            <router-link :to="{ name: 'home' }" class="hover:text-[#277FCB] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#277FCB]">Home</router-link>
          </li>
          <li aria-hidden="true">
            <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </li>
          <li aria-current="page" class="font-semibold text-slate-700">Learner Profile</li>
        </ol>
      </nav>
      <nav v-else-if="prismBackTarget" aria-label="Breadcrumb" class="mb-4">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#277FCB] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#277FCB] cursor-pointer"
          @click="router.back()"
        >
          <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"></path></svg>
          Back to Activity
        </button>
      </nav>

      <header class="mb-8">
        <h1 class="text-3xl md:text-4xl font-extrabold tracking-tight text-[#065184]">Learner Profile</h1>
        <p class="mt-2 text-slate-500">Manage your professional identity and credit-claiming information.</p>
      </header>
    </div>

    <div :class="isPrism ? 'max-w-2xl mx-auto' : 'grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start'">
      <div class="lg:col-span-2 space-y-4">
        <ErrorBanner
          v-if="saveError"
          title="Your changes were not saved"
          :message="saveError"
          action-label="Try again"
          @action="handleSubmit"
        />
        <ErrorBanner
          v-else-if="errorCount"
          :message="`Please correct ${errorCount} highlighted field${errorCount === 1 ? '' : 's'} before saving.`"
        />

        <ProfileSkeleton v-if="loading" :sections="isPrism ? [5] : [4, 4, 2, 3]" />
        <ErrorBanner
          v-else-if="loadError"
          title="We couldn't load your profile"
          :message="loadError"
          action-label="Retry"
          @action="load"
        />
        <ProfileForm
          v-else-if="profile"
          ref="formRef"
          :schema="schema"
          :values="form"
          :errors="fieldErrors"
          :profile="profile"
          :saving="saving"
          :is-dirty="isDirty"
          @update-field="updateField"
          @submit="handleSubmit"
          @cancel="reset"
        />
      </div>

      <aside v-if="!isPrism" class="space-y-6 lg:sticky lg:top-24" aria-label="Account">
        <AccountHubCard :profile="profile" @sign-out="logout" />
        <HelpfulInfoCard />
      </aside>
    </div>

    <ToastSnackbar v-model:open="toast.open" :message="toast.message" :tone="toast.tone" />
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { onBeforeRouteLeave, useRouter } from 'vue-router';
import { useAuth } from '../../composables/useAuth';
import { usePrismContext } from '../../composables/usePrismContext';
import { useLearnerProfile } from '../../composables/useLearnerProfile';
import { getProfileSchema, PROFILE_MODES } from '../../config/profileSchema';
import ProfileForm from '../../components/profile/ProfileForm.vue';
import ProfileSkeleton from '../../components/profile/ProfileSkeleton.vue';
import AccountHubCard from '../../components/profile/AccountHubCard.vue';
import HelpfulInfoCard from '../../components/profile/HelpfulInfoCard.vue';
import ErrorBanner from '../../components/ui/ErrorBanner.vue';
import ToastSnackbar from '../../components/ui/ToastSnackbar.vue';

const router = useRouter();
const { isFullySignedIn, logout } = useAuth();
const { isPrism } = usePrismContext();

const prismBackTarget = computed(() => {
  if (!isPrism.value) return null;
  const backPath = window.history.state?.back;
  if (typeof backPath !== 'string') return null;
  const resolved = router.resolve(backPath);
  return resolved.name === 'activity' || resolved.name === 'activity-frontmatter' ? backPath : null;
});

const mode = computed(() => (isPrism.value ? PROFILE_MODES.PRISM : PROFILE_MODES.PRIME));
const schema = computed(() => getProfileSchema(mode.value));

const {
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
} = useLearnerProfile(schema);

const formRef = ref(null);
const toast = reactive({ open: false, message: '', tone: 'success' });
const errorCount = computed(() => Object.keys(fieldErrors.value).length);

const handleSubmit = async () => {
  const result = await save();
  if (result.status === 'saved') {
    Object.assign(toast, { open: true, message: 'Your profile has been updated.', tone: 'success' });
  } else if (result.status === 'invalid') {
    formRef.value?.revealFirstError(result.errors);
  }
};

watch(mode, reset);

const confirmDiscard = () => window.confirm('You have unsaved changes. Leave without saving?');

onBeforeRouteLeave(() => {
  if (isDirty.value && isFullySignedIn.value) return confirmDiscard();
});

const warnBeforeUnload = (event) => {
  if (!isDirty.value) return;
  event.preventDefault();
  event.returnValue = '';
};

onMounted(() => window.addEventListener('beforeunload', warnBeforeUnload));
onBeforeUnmount(() => window.removeEventListener('beforeunload', warnBeforeUnload));

load();
</script>
