<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/55 p-4"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="headingId"
      @click.self="$emit('close')"
    >
      <div class="relative w-full max-w-[460px] rounded-xl bg-white p-8 shadow-2xl">
        <button
          type="button"
          class="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
          aria-label="Close registration modal"
          @click="$emit('close')"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Header & Step Dots -->
        <h2
          :id="headingId"
          class="text-center text-2xl font-extrabold uppercase tracking-wide text-[#1a3668]"
        >
          {{ mode === 'register' ? 'REGISTER' : 'LOG IN' }}
        </h2>

        <p v-if="subtitle && !activity" class="mt-3 text-center text-sm text-slate-600 leading-relaxed">
          {{ subtitle }}
        </p>

        <div v-if="activity" class="mt-4 mb-6 flex items-center justify-center gap-2.5" aria-hidden="true">
          <span class="h-3 w-3 rounded-full bg-[#065184]"></span>
          <span class="h-3 w-3 rounded-full bg-[#9cb9db]"></span>
          <span class="h-3 w-3 rounded-full bg-[#9cb9db]"></span>
        </div>

        <!-- Activity Summary (adapts for Live vs On-Demand) -->
        <div v-if="activity" class="mb-5">
          <h3 class="text-base font-extrabold uppercase tracking-tight text-slate-800 leading-snug">
            {{ activity.title }}
          </h3>

          <template v-if="isLive">
            <p class="mt-2 text-sm text-slate-600">{{ participationMode }}</p>
            <p class="mt-0.5 text-sm uppercase tracking-tight text-slate-600">
              {{ liveSchedule }}
            </p>
          </template>

          <template v-else-if="isOnDemand">
            <p class="mt-2 text-sm text-slate-600">
              On-Demand {{ activity.type || 'Activity' }}
            </p>
            <p class="mt-0.5 text-sm uppercase tracking-tight text-slate-600">
              {{ activity.ceAmount || '0.25 CE' }} · {{ activity.duration || '15:00' }} MINS · AVAILABLE ON DEMAND
            </p>
          </template>
        </div>

        <hr class="border-slate-200 my-5" />

        <!-- Form -->
        <form class="space-y-4" novalidate @submit.prevent="handleSubmit">
          <!-- Email -->
          <div>
            <div class="relative">
              <label
                for="reg-email"
                :class="[
                  'pointer-events-none absolute left-3 bg-white px-1 transition-all',
                  email || emailFocused
                    ? '-top-2.5 text-xs'
                    : 'top-3.5 text-sm',
                  emailError ? 'text-red-600' : 'text-slate-500'
                ]"
              >
                email <span class="text-red-500">*</span>
              </label>
              <input
                id="reg-email"
                v-model.trim="email"
                type="email"
                autocomplete="email"
                :class="[
                  'w-full rounded-md border px-3.5 py-3 text-sm text-slate-800 outline-none transition-colors',
                  emailError
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-slate-400 focus:border-[#065184]'
                ]"
                @focus="emailFocused = true"
                @blur="emailFocused = false"
                @input="emailError = ''"
              />
            </div>
            <p v-if="emailError" class="mt-1 text-xs text-red-600">{{ emailError }}</p>
          </div>

          <!-- Password -->
          <div>
            <div class="relative">
              <label
                for="reg-password"
                :class="[
                  'pointer-events-none absolute left-3 bg-white px-1 transition-all',
                  password || passwordFocused
                    ? '-top-2.5 text-xs'
                    : 'top-3.5 text-sm',
                  passwordError ? 'text-red-600' : 'text-slate-500'
                ]"
              >
                password <span class="text-red-500">*</span>
              </label>
              <input
                id="reg-password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                :autocomplete="mode === 'register' ? 'new-password' : 'current-password'"
                :class="[
                  'w-full rounded-md border pl-3.5 pr-11 py-3 text-sm text-slate-800 outline-none transition-colors',
                  passwordError
                    ? 'border-red-500 focus:border-red-600'
                    : mode === 'register' && password && !isPasswordStrong
                      ? 'border-amber-400 focus:border-amber-500'
                      : 'border-slate-400 focus:border-[#065184]'
                ]"
                @focus="passwordFocused = true"
                @blur="passwordFocused = false"
                @input="passwordError = ''"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 cursor-pointer"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="showPassword = !showPassword"
              >
                <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            </div>
            <p v-if="passwordError" class="mt-1 text-xs text-red-600">{{ passwordError }}</p>
          </div>

          <!-- Register-specific guidance & consent -->
          <template v-if="mode === 'register'">
            <p class="text-xs leading-snug text-[#1a66b3]">
              Create a password with at least 8 characters, including uppercase, lowercase, and a number
            </p>

            <label class="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                v-model="agreedToTerms"
                type="checkbox"
                class="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#1967d2] shrink-0"
                @change="termsError = false"
              />
              <span
                :class="[
                  'text-sm leading-snug',
                  termsError ? 'text-red-600' : 'text-slate-700'
                ]"
              >
                By checking this box and clicking Register, you confirm that you are 18 or older and agree to the
                {{ isPrism ? 'PRISM' : 'PRIME' }}
                <a
                  href="#"
                  :class="termsError ? 'underline font-semibold text-red-600' : 'underline text-[#1a66b3]'"
                  @click.prevent
                >Privacy Policy</a>
                and
                <a
                  href="#"
                  :class="termsError ? 'underline font-semibold text-red-600' : 'underline text-[#1a66b3]'"
                  @click.prevent
                >Terms of Use</a>
              </span>
            </label>
          </template>

          <!-- Login-specific Forgot Password -->
          <div v-else>
            <button
              type="button"
              class="text-sm text-[#1a66b3] underline hover:text-[#065184] cursor-pointer"
              @click="forgotMessage = true"
            >
              Forgot password?
            </button>
            <p v-if="forgotMessage" class="mt-1.5 text-xs text-slate-600">
              If an account exists for that email, reset instructions have been sent (prototype simulation).
            </p>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :class="[
              'w-full rounded-md py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer',
              mode === 'login'
                ? 'bg-[#1565c0] hover:bg-[#0d47a1]'
                : 'bg-[#5b9bd5] hover:bg-[#3b82c4]'
            ]"
          >
            {{ mode === 'register' ? 'Register' : 'Log in' }}
          </button>
        </form>

        <!-- Mode Toggle Footer -->
        <p class="mt-5 text-center text-sm text-slate-700">
          <template v-if="mode === 'register'">
            Already have an account?
            <button
              type="button"
              class="text-[#1a66b3] underline hover:text-[#065184] ml-1 cursor-pointer"
              @click="switchMode('login')"
            >
              Log in
            </button>
          </template>
          <template v-else>
            New user?
            <button
              type="button"
              class="text-[#1a66b3] underline hover:text-[#065184] ml-1 cursor-pointer"
              @click="switchMode('register')"
            >
              Start here
            </button>
          </template>
        </p>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAuth } from '../../composables/useAuth'
import { usePrismContext } from '../../composables/usePrismContext'

const props = defineProps({
  open: { type: Boolean, required: true },
  activity: { type: Object, default: null },
  subtitle: { type: String, default: '' },
  isLive: { type: Boolean, default: false },
  isOnDemand: { type: Boolean, default: true },
  participationMode: { type: String, default: 'On-Site Meeting' },
  liveSchedule: { type: String, default: 'SATURDAY, DECEMBER 26, 2026 AT 08:30 AM EASTERN' },
  initialMode: { type: String, default: 'register' }
})

const emit = defineEmits(['close', 'authenticated'])

const { loginFull } = useAuth()
const { isPrism } = usePrismContext()

const headingId = 'registration-modal-title'
const mode = ref(props.initialMode)
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const agreedToTerms = ref(false)
const emailFocused = ref(false)
const passwordFocused = ref(false)
const emailError = ref('')
const passwordError = ref('')
const termsError = ref(false)
const forgotMessage = ref(false)

const isPasswordStrong = computed(() => {
  const val = password.value
  return val.length >= 8 && /[A-Z]/.test(val) && /[a-z]/.test(val) && /\d/.test(val)
})

const resetErrors = () => {
  emailError.value = ''
  passwordError.value = ''
  termsError.value = false
  forgotMessage.value = false
}

const switchMode = (nextMode) => {
  mode.value = nextMode
  resetErrors()
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      mode.value = props.initialMode
      resetErrors()
    }
  }
)

const handleSubmit = () => {
  resetErrors()
  let valid = true

  if (!email.value) {
    emailError.value = 'This field is required'
    valid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    emailError.value = 'Please enter a valid email address'
    valid = false
  }

  if (!password.value) {
    passwordError.value = 'This field is required'
    valid = false
  } else if (mode.value === 'register' && !isPasswordStrong.value) {
    passwordError.value = 'Password must be at least 8 characters with uppercase, lowercase, and a number'
    valid = false
  }

  if (mode.value === 'register' && !agreedToTerms.value) {
    termsError.value = true
    valid = false
  }

  if (!valid) return

  loginFull()
  emit('authenticated', { mode: mode.value, email: email.value })
  emit('close')
}
</script>
