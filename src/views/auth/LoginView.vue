<template>
  <div class="max-w-md mx-auto py-6 md:py-12">
    <div class="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-8">
      <div class="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-5" aria-hidden="true">
        <svg class="w-7 h-7 text-[#277FCB]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"></rect><path stroke-linecap="round" d="M8 11V7a4 4 0 118 0v4"></path></svg>
      </div>

      <h1 class="text-2xl font-extrabold tracking-tight text-[#065184]">Sign in to continue</h1>

      <p v-if="wasSoftSignedIn" class="mt-3 text-sm text-slate-600 leading-relaxed">
        We recognized you from your email link, but your Learner Profile contains personal and credential
        information. For your protection, please complete a full sign-in to view or update it.
      </p>
      <p v-else class="mt-3 text-sm text-slate-600 leading-relaxed">
        Please sign in to access your Learner Profile and credit-claiming information.
      </p>

      <form class="mt-6 space-y-5" novalidate @submit.prevent="handleSubmit">
        <div>
          <label for="login-email" class="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
          <input
            id="login-email"
            v-model="email"
            type="email"
            autocomplete="username"
            class="w-full h-12 rounded-lg border border-slate-300 bg-white px-3.5 text-[15px] text-slate-800 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-[#277FCB]/30 focus:border-[#277FCB] transition-colors"
          />
        </div>
        <div>
          <label for="login-password" class="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
          <input
            id="login-password"
            v-model="password"
            type="password"
            autocomplete="current-password"
            class="w-full h-12 rounded-lg border border-slate-300 bg-white px-3.5 text-[15px] text-slate-800 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-[#277FCB]/30 focus:border-[#277FCB] transition-colors"
          />
        </div>

        <p v-if="error" role="alert" class="text-sm font-medium text-red-600">{{ error }}</p>

        <button
          type="submit"
          :disabled="submitting"
          class="w-full h-12 rounded-full bg-[#277FCB] text-white font-bold shadow-md hover:bg-[#1a5b94] hover:shadow-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#277FCB] focus-visible:ring-offset-2"
        >
          {{ submitting ? 'Signing in…' : 'Sign In' }}
        </button>
      </form>

      <p class="mt-6 text-xs text-slate-400 text-center">Prototype: any email and password will sign you in.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuth } from '../../composables/useAuth';
import { getSafeRedirect } from '../../utils/safeRedirect';

const route = useRoute();
const router = useRouter();
const { isFullySignedIn, isSoftSignedIn, loginFull } = useAuth();

const email = ref('');
const password = ref('');
const error = ref('');
const submitting = ref(false);
const wasSoftSignedIn = isSoftSignedIn.value;

const target = computed(() => getSafeRedirect(router, route.query.redirect));

if (isFullySignedIn.value) {
  router.replace(target.value);
}

const handleSubmit = async () => {
  error.value = '';
  if (!email.value.trim() || !password.value) {
    error.value = 'Enter your email and password to sign in.';
    return;
  }

  submitting.value = true;
  await new Promise(resolve => setTimeout(resolve, 500));
  loginFull();
  submitting.value = false;
  router.replace(target.value);
};
</script>
