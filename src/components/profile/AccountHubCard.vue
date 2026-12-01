<template>
  <section class="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden" aria-labelledby="account-hub-title">
    <div class="h-20 bg-gradient-to-r from-[#065184] via-[#1069A3] to-[#277FCB]"></div>

    <div class="px-6 pb-6 -mt-10">
      <h2 id="account-hub-title" class="sr-only">Account Hub</h2>

      <template v-if="profile">
        <div class="w-20 h-20 mx-auto rounded-full bg-[#3b8cd6] ring-4 ring-white shadow-md flex items-center justify-center text-2xl font-bold text-white" aria-hidden="true">
          {{ initials }}
        </div>
        <div class="mt-3 text-center">
          <p class="text-lg font-bold text-slate-800">{{ fullName }}</p>
          <p v-if="profile.nickname" class="text-xs text-slate-500">Goes by {{ profile.nickname }}</p>
          <p v-if="roleLine" class="mt-1 text-sm text-slate-500">{{ roleLine }}</p>
        </div>

        <div class="mt-4 flex justify-center">
          <span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
            Verified session
          </span>
        </div>

        <dl class="mt-5 divide-y divide-slate-100 border-t border-slate-100 text-sm">
          <div class="flex justify-between gap-4 py-2.5">
            <dt class="text-slate-500">Sign-in</dt>
            <dd class="font-semibold text-slate-700">Full (authenticated)</dd>
          </div>
          <div v-if="sessionStarted" class="flex justify-between gap-4 py-2.5">
            <dt class="text-slate-500">Session started</dt>
            <dd class="font-semibold text-slate-700">{{ sessionStarted }}</dd>
          </div>
          <div v-if="lastUpdated" class="flex justify-between gap-4 py-2.5">
            <dt class="text-slate-500">Profile updated</dt>
            <dd class="font-semibold text-slate-700">{{ lastUpdated }}</dd>
          </div>
        </dl>

        <button
          type="button"
          class="mt-4 w-full h-10 rounded-full border border-slate-300 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#277FCB] focus-visible:ring-offset-2"
          @click="emit('sign-out')"
        >Sign out</button>
      </template>

      <div v-else class="animate-pulse" aria-busy="true" aria-label="Loading account">
        <div class="w-20 h-20 mx-auto rounded-full bg-slate-200 ring-4 ring-white"></div>
        <div class="mt-4 h-4 w-32 mx-auto rounded bg-slate-200"></div>
        <div class="mt-2 h-3 w-24 mx-auto rounded bg-slate-100"></div>
        <div class="mt-6 space-y-3">
          <div class="h-3 rounded bg-slate-100"></div>
          <div class="h-3 rounded bg-slate-100"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useAuth } from '../../composables/useAuth';

const props = defineProps({
  profile: { type: Object, default: null }
});

const emit = defineEmits(['sign-out']);

const { session } = useAuth();

const formatDate = (iso, withTime = false) => {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString(undefined, withTime
    ? { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }
    : { month: 'short', day: 'numeric', year: 'numeric' });
};

const fullName = computed(() => [props.profile?.first_name, props.profile?.last_name].filter(Boolean).join(' ') || 'Learner');
const initials = computed(() => {
  const letters = [props.profile?.first_name, props.profile?.last_name].map(part => part?.[0] ?? '').join('');
  return letters.toUpperCase() || '?';
});
const roleLine = computed(() => [props.profile?.profession, props.profile?.specialty].filter(Boolean).join(' · '));
const sessionStarted = computed(() => formatDate(session.value.issuedAt, true));
const lastUpdated = computed(() => formatDate(props.profile?.updated_at));
</script>
