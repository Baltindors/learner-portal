<template>
  <div class="fixed bottom-4 left-4 z-[95] text-sm">
    <div
      v-if="open"
      id="prototype-controls-panel"
      class="mb-3 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-2xl"
      role="region"
      aria-label="Prototype controls"
    >
      <fieldset>
        <legend class="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2">Session</legend>
        <div class="space-y-1.5">
          <label v-for="option in sessionOptions" :key="option.value" class="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="proto-session" :value="option.value" :checked="session.type === option.value" class="accent-[#277FCB]" @change="setSession(option.value)" />
            <span class="text-slate-700">{{ option.label }}</span>
          </label>
        </div>
      </fieldset>

      <fieldset class="mt-4">
        <legend class="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2">Context</legend>
        <div class="space-y-1.5">
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="proto-context" :checked="!isPrism" :disabled="isPrismHost" class="accent-[#277FCB]" @change="setPrismContext(false)" />
            <span class="text-slate-700">Standard PRIME</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="proto-context" :checked="isPrism" :disabled="isPrismHost" class="accent-[#277FCB]" @change="setPrismContext(true)" />
            <span class="text-slate-700">PRISM Lite</span>
          </label>
        </div>
      </fieldset>

      <fieldset class="mt-4">
        <legend class="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2">Accreditation</legend>
        <div class="space-y-1.5">
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="proto-accreditation" :checked="isAccredited" class="accent-[#277FCB]" @change="setAccredited(true)" />
            <span class="text-slate-700">Accredited</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="proto-accreditation" :checked="!isAccredited" class="accent-[#277FCB]" @change="setAccredited(false)" />
            <span class="text-slate-700">Not accredited</span>
          </label>
        </div>
      </fieldset>

      <fieldset class="mt-4">
        <legend class="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2">Mock API & Profile</legend>
        <div class="space-y-1.5">
          <label class="flex items-center gap-2 cursor-pointer">
            <input v-model="mockApiSettings.failRequests" type="checkbox" class="accent-[#277FCB]" />
            <span class="text-slate-700">Simulate API failure</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input v-model="mockApiSettings.enforceProfileInSurvey" type="checkbox" class="accent-[#277FCB]" />
            <span class="text-slate-700">Prompt missing profile in survey</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input :checked="isSupporterPreview" type="checkbox" class="accent-[#277FCB]" @change="setSupporterPreview($event.target.checked)" />
            <span class="text-slate-700">Supporter preview link mode</span>
          </label>
        </div>
        <div class="mt-2 flex flex-col items-start gap-1">
          <button type="button" class="text-xs font-semibold text-[#277FCB] hover:underline cursor-pointer" @click="clearProfileDetails">
            Clear profession / specialty / setting
          </button>
          <button type="button" class="text-xs font-semibold text-[#277FCB] hover:underline cursor-pointer" @click="resetData">
            Reset mock profile data
          </button>
        </div>
      </fieldset>

      <div class="mt-4 border-t border-slate-100 pt-3 space-y-1.5">
        <router-link :to="{ name: 'learner-profile', query: { muid: 'a1b2c3d4e5' } }" class="block text-xs font-semibold text-[#277FCB] hover:underline">
          Open profile via MUID email link
        </router-link>
        <a :href="prismActivityHref" target="_blank" rel="noopener" class="block text-xs font-semibold text-[#277FCB] hover:underline">
          Enter via PRISM-flagged activity (new tab)
        </a>
        <a :href="supporterPreviewHref" target="_blank" rel="noopener" class="block text-xs font-semibold text-[#277FCB] hover:underline">
          Open via supporter preview link (new tab)
        </a>
        <router-link to="/live/dr-48dr2614-hybrid" class="block text-xs font-semibold text-[#277FCB] hover:underline">
          Preview 404 Page Not Found
        </router-link>
      </div>
    </div>

    <button
      type="button"
      :aria-expanded="open"
      aria-controls="prototype-controls-panel"
      class="rounded-full bg-slate-900 text-white px-4 py-2 text-xs font-bold uppercase tracking-wide shadow-lg hover:bg-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#277FCB] focus-visible:ring-offset-2"
      @click="open = !open"
    >
      Prototype · {{ session.type }} · {{ isPrism ? 'prism' : 'prime' }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '../../composables/useAuth';
import { usePrismContext } from '../../composables/usePrismContext';
import { useAccreditation } from '../../composables/useAccreditation';
import { useSupporterPreview } from '../../composables/useSupporterPreview';
import { mockApiSettings, resetMockProfile, clearProfessionalDetails } from '../../services/profileApi';

const open = ref(false);
const router = useRouter();
const prismActivityHref = router.resolve({ name: 'activity-frontmatter', params: { id: '9990' } }).href;
const supporterPreviewHref = router.resolve({ name: 'activity-frontmatter', params: { id: '27261' }, query: { supporter_preview: '1' } }).href;
const { session, setSoftLogin, loginFull, logout } = useAuth();
const { isPrism, isPrismHost, setPrismContext } = usePrismContext();
const { isAccredited, setAccredited } = useAccreditation();
const { isSupporterPreview, setSupporterPreview } = useSupporterPreview();

const sessionOptions = [
  { value: 'none', label: 'Signed out' },
  { value: 'muid', label: 'MUID soft login' },
  { value: 'full', label: 'Full sign-in (Passport)' }
];

const setSession = (type) => {
  if (type === 'full') {
    loginFull();
    return;
  }
  logout();
  if (type === 'muid') setSoftLogin('a1b2c3d4e5');
};

const clearProfileDetails = () => {
  clearProfessionalDetails();
};

const resetData = () => {
  resetMockProfile();
  window.location.reload();
};
</script>
