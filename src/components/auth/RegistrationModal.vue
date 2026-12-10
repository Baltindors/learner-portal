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
      <div
        :class="[
          'relative w-full rounded-xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto',
          step === 'survey' ? 'max-w-[560px] p-6 sm:p-8' : 'max-w-[460px] p-8'
        ]"
      >
        <button
          type="button"
          class="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
          aria-label="Close modal"
          @click="$emit('close')"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- STEP 1: REGISTER / LOG IN -->
        <template v-if="step === 'auth'">
          <h2
            :id="headingId"
            :class="[
              'text-center text-2xl font-extrabold uppercase tracking-wide',
              isPrism ? 'text-[#0b1f5e]' : 'text-[#1a3668]'
            ]"
          >
            {{ mode === 'register' ? 'REGISTER' : 'LOG IN' }}
          </h2>

          <p v-if="subtitle && !activity" class="mt-3 text-center text-sm text-slate-600 leading-relaxed">
            {{ subtitle }}
          </p>

          <div v-if="activity" class="mt-4 mb-6 flex items-center justify-center gap-2.5" aria-hidden="true">
            <span
              v-for="dot in totalDots"
              :key="dot"
              :class="[
                'h-3 w-3 rounded-full',
                dot === 1 ? (isPrism ? 'bg-[#0b1f5e]' : 'bg-[#065184]') : 'bg-[#9cb9db]'
              ]"
            ></span>
          </div>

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
                <template v-if="isAccredited">{{ activity.ceAmount || '0.25 CE' }} · </template>{{ activity.duration || '15:00' }} MINS · AVAILABLE ON DEMAND
              </p>
            </template>
          </div>

          <hr class="border-slate-200 my-5" />

          <form class="space-y-4" novalidate @submit.prevent="handleAuthSubmit">
            <!-- Email -->
            <div>
              <div class="relative">
                <label
                  for="reg-email"
                  :class="[
                    'pointer-events-none absolute left-3 bg-white px-1 transition-all',
                    email || emailFocused ? '-top-2.5 text-xs' : 'top-3.5 text-sm',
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
                    password || passwordFocused ? '-top-2.5 text-xs' : 'top-3.5 text-sm',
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
                <span :class="['text-sm leading-snug', termsError ? 'text-red-600' : 'text-slate-700']">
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
                @click="openPasswordRecovery"
              >
                Forgot password?
              </button>
            </div>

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
        </template>

        <!-- STEP: PASSWORD RECOVERY -->
        <template v-else-if="step === 'recovery'">
          <h2
            :id="headingId"
            :class="[
              'text-center text-xl font-extrabold uppercase tracking-wide',
              isPrism ? 'text-[#0b1f5e]' : 'text-[#1a3668]'
            ]"
          >
            PASSWORD RECOVERY
          </h2>

          <!-- Branded Hero Lockup -->
          <div v-if="!isPrism" class="my-6 flex flex-col sm:flex-row items-center justify-center gap-6 px-2">
            <!-- Medical Learning Laptop Illustration -->
            <div class="w-40 shrink-0" aria-hidden="true">
              <svg viewBox="0 0 180 120" class="w-full h-auto drop-shadow-sm">
                <rect x="22" y="10" width="136" height="84" rx="8" fill="#1e293b" />
                <rect x="28" y="16" width="124" height="72" rx="4" fill="#38bdf8" />
                <rect x="38" y="28" width="104" height="52" rx="4" fill="#ffffff" />
                <rect x="46" y="38" width="22" height="32" rx="2" fill="#e0f2fe" />
                <circle cx="90" cy="54" r="14" fill="#ef4444" opacity="0.9" />
                <path d="M84 54h12M90 48v12" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
                <rect x="114" y="40" width="20" height="6" rx="2" fill="#cbd5e1" />
                <rect x="114" y="50" width="16" height="6" rx="2" fill="#cbd5e1" />
                <rect x="114" y="60" width="20" height="6" rx="2" fill="#93c5fd" />
                <path d="M12 96h156l-8 12H20l-8-12z" fill="#cbd5e1" />
                <rect x="74" y="96" width="32" height="4" rx="2" fill="#94a3b8" />
              </svg>
            </div>
            <div class="text-center">
              <div class="text-4xl font-light tracking-[0.18em] text-slate-900 leading-none">
                PR<span class="font-semibold text-[#065184]">I</span>ME
              </div>
              <p class="mt-3 text-xs italic leading-relaxed text-[#065184] max-w-[190px] mx-auto">
                Advancing the science of learning and behavior change in health care
              </p>
            </div>
          </div>

          <div v-else class="my-6 flex flex-col items-center justify-center text-center px-2">
            <div class="flex items-center gap-3">
              <span class="text-4xl font-light tracking-wide lowercase text-[#0b1f5e]">prism</span>
              <img :src="prismLogoSrc" width="40" height="34" alt="" class="h-[34px] w-[40px]" />
            </div>
            <p class="mt-3 text-xs italic leading-relaxed text-[#0b1f5e]/80 max-w-[240px]">
              Continuing education &amp; clinical learning
            </p>
          </div>

          <hr class="border-slate-200 mb-5" />

          <p class="text-sm text-slate-700 mb-4">
            Enter email address associated with your {{ isPrism ? 'PRISM' : 'PRIME' }} account.
          </p>

          <form class="space-y-4" novalidate @submit.prevent="handleRecoverySubmit">
            <div>
              <div class="relative">
                <label
                  for="recovery-email"
                  :class="[
                    'pointer-events-none absolute left-3 bg-white px-1 transition-all',
                    email || emailFocused ? '-top-2.5 text-xs' : 'top-3.5 text-sm',
                    emailError ? 'text-red-600' : 'text-slate-500'
                  ]"
                >
                  email <span class="text-red-500">*</span>
                </label>
                <input
                  id="recovery-email"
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

            <div
              v-if="recoverySent"
              class="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800"
              role="status"
            >
              Recovery email sent to <strong>{{ email }}</strong>. Please check your inbox for reset instructions.
            </div>

            <button
              type="submit"
              :class="[
                'w-full rounded-md py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer',
                isPrism ? 'bg-[#0b1f5e] hover:bg-[#142c7a]' : 'bg-[#1565c0] hover:bg-[#0d47a1]'
              ]"
            >
              Send recovery email
            </button>
          </form>

          <p class="mt-5 text-center">
            <button
              type="button"
              class="text-sm text-[#1a66b3] underline hover:text-[#065184] cursor-pointer"
              @click="backToLogin"
            >
              I have my password.
            </button>
          </p>
        </template>

        <!-- STEP 2: REGISTRATION SURVEY (LIVE) OR PRE-ACTIVITY SURVEY (ON-DEMAND) -->
        <template v-else-if="step === 'survey'">
          <div class="mb-2 text-center">
            <h2
              :id="headingId"
              :class="[
                'text-xl font-extrabold uppercase tracking-wide',
                isPrism ? 'text-[#0b1f5e]' : 'text-[#1a3668]'
              ]"
            >
              {{ isLive ? 'Registration Survey' : 'Pre-Activity Survey' }}
            </h2>
            <p class="mt-1 text-xs text-slate-500">
              {{ isLive ? 'Help our faculty tailor this live session to your practice.' : 'Complete this brief pre-activity assessment before starting.' }}
            </p>
          </div>

          <div class="mt-4 mb-5">
            <div class="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-300"
                :class="isPrism ? 'bg-[#0b1f5e]' : 'bg-[#1976d2]'"
                :style="{ width: `${surveyProgress}%` }"
              ></div>
            </div>
            <div class="mt-1.5 text-right text-xs font-medium text-slate-600">
              {{ surveyProgress }}% Complete
            </div>
          </div>

          <div class="space-y-6">
            <!-- Special One-Time Profile Details Question (when Profession, Specialty, or Setting is missing) -->
            <div
              v-if="needsProfileDetails"
              class="rounded-xl border border-sky-200 bg-sky-50/60 p-4 sm:p-5"
            >
              <div class="flex items-center gap-2 mb-1">
                <span class="rounded bg-[#065184] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  One-Time Profile Update
                </span>
              </div>
              <p class="text-[15px] font-semibold text-slate-900 leading-snug">
                Please confirm your Profession, Specialty, and Practice Setting
              </p>
              <p class="mt-1 text-xs text-slate-600 mb-4">
                This will be saved permanently to your Learner Profile so you won't need to answer it again.
              </p>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label for="survey-profession" class="block text-xs font-semibold text-slate-700 mb-1">
                    Profession <span class="text-red-500">*</span>
                  </label>
                  <select
                    id="survey-profession"
                    v-model="profileForm.profession"
                    class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#065184]"
                    @change="surveyError = ''"
                  >
                    <option value="">Select profession…</option>
                    <option v-for="opt in profileOptions.professions" :key="opt" :value="opt">{{ opt }}</option>
                  </select>
                </div>

                <div>
                  <label for="survey-specialty" class="block text-xs font-semibold text-slate-700 mb-1">
                    Specialty <span class="text-red-500">*</span>
                  </label>
                  <select
                    id="survey-specialty"
                    v-model="profileForm.specialty"
                    class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#065184]"
                    @change="surveyError = ''"
                  >
                    <option value="">Select specialty…</option>
                    <option v-for="opt in profileOptions.specialties" :key="opt" :value="opt">{{ opt }}</option>
                  </select>
                </div>

                <div class="sm:col-span-2">
                  <label for="survey-setting" class="block text-xs font-semibold text-slate-700 mb-1">
                    Setting <span class="text-red-500">*</span>
                  </label>
                  <select
                    id="survey-setting"
                    v-model="profileForm.setting"
                    class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#065184]"
                    @change="surveyError = ''"
                  >
                    <option value="">Select practice setting…</option>
                    <option v-for="opt in profileOptions.settings" :key="opt" :value="opt">{{ opt }}</option>
                  </select>
                </div>
              </div>
            </div>

            <div v-for="q in activeQuestions" :key="q.id">
              <p class="text-[15px] font-semibold text-slate-900 leading-snug mb-3">
                {{ q.prompt }}
              </p>

              <div class="space-y-2.5">
                <button
                  v-for="(option, optIdx) in q.options"
                  :key="optIdx"
                  type="button"
                  :class="[
                    'w-full text-left rounded-lg border px-4 py-3.5 text-sm leading-snug transition-colors flex items-center gap-3.5 cursor-pointer',
                    surveyAnswers[q.id] === optIdx
                      ? isPrism
                        ? 'bg-[#0b1f5e] border-[#0b1f5e] text-white font-medium'
                        : 'bg-[#1976d2] border-[#1976d2] text-white font-medium'
                      : 'bg-white border-slate-300 text-slate-800 hover:border-slate-400 hover:bg-slate-50'
                  ]"
                  @click="selectAnswer(q.id, optIdx)"
                >
                  <span
                    :class="[
                      'w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0',
                      surveyAnswers[q.id] === optIdx ? 'border-white' : 'border-slate-400'
                    ]"
                  >
                    <span
                      v-if="surveyAnswers[q.id] === optIdx"
                      class="w-2.5 h-2.5 rounded-full bg-white"
                    ></span>
                  </span>
                  <span>{{ option }}</span>
                </button>
              </div>
            </div>
          </div>

          <p v-if="surveyError" class="mt-4 text-xs font-medium text-red-600">
            {{ surveyError }}
          </p>

          <div class="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              class="rounded-md px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              @click="$emit('close')"
            >
              Cancel
            </button>
            <button
              type="button"
              :class="[
                'rounded-md px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer',
                isPrism ? 'bg-[#0b1f5e] hover:bg-[#142c7a]' : 'bg-[#1565c0] hover:bg-[#0d47a1]'
              ]"
              @click="handleSurveySubmit"
            >
              {{ isLive ? 'Complete Registration' : 'Continue to Activity' }}
            </button>
          </div>
        </template>

        <!-- STEP 3: REGISTRATION CONFIRMED (LIVE ONLY) -->
        <template v-else-if="step === 'confirmation'">
          <div class="text-center">
            <h2
              :id="headingId"
              :class="[
                'text-xl font-extrabold uppercase tracking-wide',
                isPrism ? 'text-[#0b1f5e]' : 'text-[#1a3668]'
              ]"
            >
              REGISTRATION CONFIRMED
            </h2>
            <p :class="['mt-1 text-base', isPrism ? 'text-[#0b1f5e]/80' : 'text-[#277FCB]']">
              We look forward to seeing you
            </p>

            <div class="mt-4 mb-5 flex items-center justify-center gap-2.5" aria-hidden="true">
              <span :class="['h-3 w-3 rounded-full', isPrism ? 'bg-[#0b1f5e]' : 'bg-[#065184]']"></span>
              <span class="h-3 w-3 rounded-full bg-[#9cb9db]"></span>
            </div>

            <hr class="border-slate-100 mb-5" />

            <h3 class="text-base font-extrabold uppercase tracking-wide text-slate-800">
              THANK YOU
            </h3>

            <p class="mt-3 text-sm text-slate-600">Your confirmation email has been sent to:</p>
            <p :class="['mt-1 text-sm font-medium', isPrism ? 'text-[#0b1f5e]' : 'text-[#1a66b3]']">
              {{ confirmedEmail }}
            </p>

            <!-- Add to Calendar -->
            <p class="mt-6 text-sm text-slate-600">add this event to your calendar:</p>
            <div class="mt-4 flex items-center justify-center gap-10">
              <button
                v-for="cal in calendarOptions"
                :key="cal.id"
                type="button"
                class="group flex flex-col items-center gap-1.5 cursor-pointer"
                @click="calendarNotice = `Added to ${cal.label} (prototype)`"
              >
                <span class="relative flex h-12 w-12 flex-col overflow-hidden rounded-lg border-2 border-slate-700 bg-white shadow-sm group-hover:scale-105 transition-transform">
                  <span :class="['h-3.5 w-full', cal.headerBg]"></span>
                  <span class="grid flex-1 grid-cols-3 gap-0.5 p-1.5">
                    <span v-for="n in 6" :key="n" class="rounded-full bg-slate-500"></span>
                  </span>
                </span>
                <span :class="['text-xs font-medium', isPrism ? 'text-[#0b1f5e]' : 'text-[#1a66b3]']">
                  {{ cal.label }}
                </span>
              </button>
            </div>
            <p v-if="calendarNotice" class="mt-2 text-xs text-emerald-700 font-medium">
              {{ calendarNotice }}
            </p>

            <!-- Social Share (Standard PRIME only — hidden in PRISM Lite) -->
            <template v-if="!isPrism">
              <p class="mt-7 text-sm text-slate-600">share this event with your peers:</p>
              <div class="mt-4 flex items-center justify-center gap-7">
                <button
                  type="button"
                  class="flex flex-col items-center gap-1.5 group cursor-pointer"
                  @click="shareNotice = 'Share link copied (prototype)'"
                >
                  <span class="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-200 text-slate-600 group-hover:scale-105 transition-transform">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <span class="text-xs font-medium text-[#1a66b3]">Email</span>
                </button>

                <button
                  type="button"
                  class="flex flex-col items-center gap-1.5 group cursor-pointer"
                  @click="shareNotice = 'Shared to X (prototype)'"
                >
                  <span class="flex h-11 w-11 items-center justify-center rounded-lg bg-black text-white font-bold text-lg group-hover:scale-105 transition-transform">
                    𝕏
                  </span>
                  <span class="text-xs font-medium text-[#1a66b3]">X</span>
                </button>

                <button
                  type="button"
                  class="flex flex-col items-center gap-1.5 group cursor-pointer"
                  @click="shareNotice = 'Shared to Facebook (prototype)'"
                >
                  <span class="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1877F2] text-white font-extrabold text-xl group-hover:scale-105 transition-transform">
                    f
                  </span>
                  <span class="text-xs font-medium text-[#1a66b3]">Facebook</span>
                </button>

                <button
                  type="button"
                  class="flex flex-col items-center gap-1.5 group cursor-pointer"
                  @click="shareNotice = 'Shared to LinkedIn (prototype)'"
                >
                  <span class="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0A66C2] text-white font-extrabold text-lg group-hover:scale-105 transition-transform">
                    in
                  </span>
                  <span class="text-xs font-medium text-[#1a66b3]">LinkedIn</span>
                </button>
              </div>
              <p v-if="shareNotice" class="mt-2 text-xs text-emerald-700 font-medium">
                {{ shareNotice }}
              </p>
            </template>

            <button
              type="button"
              :class="[
                'mt-7 rounded-md px-8 py-2.5 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition-colors cursor-pointer',
                isPrism ? 'bg-[#0b1f5e] hover:bg-[#142c7a]' : 'bg-[#215B21] hover:bg-[#194719]'
              ]"
              @click="finishLiveRegistration"
            >
              CLOSE
            </button>
          </div>
        </template>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAuth } from '../../composables/useAuth'
import { usePrismContext } from '../../composables/usePrismContext'
import { useAccreditation } from '../../composables/useAccreditation'
import { profileOptions } from '../../data/profileOptions'
import {
  mockApiSettings,
  getStoredProfile,
  saveProfileDetailsSync
} from '../../services/profileApi'

const props = defineProps({
  open: { type: Boolean, required: true },
  activity: { type: Object, default: null },
  subtitle: { type: String, default: '' },
  isLive: { type: Boolean, default: false },
  isOnDemand: { type: Boolean, default: true },
  participationMode: { type: String, default: 'On-Site Meeting' },
  liveSchedule: { type: String, default: 'SATURDAY, DECEMBER 26, 2026 AT 08:30 AM EASTERN' },
  initialMode: { type: String, default: 'register' },
  initialStep: { type: String, default: 'auth' }
})

const emit = defineEmits(['close', 'authenticated', 'completed'])

const { loginFull } = useAuth()
const { isPrism } = usePrismContext()
const { isAccredited } = useAccreditation()

const headingId = 'registration-modal-title'
const step = ref(props.initialStep)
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
const recoverySent = ref(false)
const prismLogoSrc = `${import.meta.env.BASE_URL}prism/prism-icon.png`

const surveyAnswers = ref({})
const surveyError = ref('')
const calendarNotice = ref('')
const shareNotice = ref('')
const needsProfileDetails = ref(false)
const profileForm = ref({
  profession: '',
  specialty: '',
  setting: ''
})

const syncMissingProfileState = () => {
  const stored = getStoredProfile()
  const missing = !stored.profession || !stored.specialty || !stored.setting
  needsProfileDetails.value = Boolean(mockApiSettings.enforceProfileInSurvey && missing)
  profileForm.value = {
    profession: stored.profession || '',
    specialty: stored.specialty || '',
    setting: stored.setting || ''
  }
}

const calendarOptions = [
  { id: 'ical', label: 'iCal', headerBg: 'bg-red-500' },
  { id: 'gmail', label: 'Gmail', headerBg: 'bg-emerald-500' },
  { id: 'outlook', label: 'Outlook', headerBg: 'bg-blue-600' }
]

const liveSurveyQuestions = [
  {
    id: 'q1',
    prompt:
      'How confident are you in selecting first-line ALK inhibitor therapy for patients with ALK+ metastatic NSCLC?',
    options: [
      'Not at all confident',
      'Slightly confident',
      'Moderately confident',
      'Very confident'
    ]
  },
  {
    id: 'q2',
    prompt:
      'What is your primary goal for attending this regional peer-to-peer session?',
    options: [
      'Review latest clinical trial updates and biomarker testing guidelines',
      'Learn practical strategies for proactive adverse event monitoring and dose modification',
      'Exchange workflow and care-coordination best practices with regional peers'
    ]
  }
]

const onDemandSurveyQuestions = [
  {
    id: 'q1',
    prompt:
      'How does the specific delivery mechanism of the Port Delivery System (PDS) directly address the treatment burden associated with the need for frequent injections of anti-VEGF agents?',
    options: [
      'It uses a bioerodible insert that slowly dissolves over 9 months, completely eliminating the need for future clinical interventions.',
      'It relies on a permanent, refillable surgical implant that provides continuous delivery of ranibizumab, extending the interval between treatments to 6 or 9 months.',
      'It employs a viral vector to deliver a transgene, allowing the eye to continuously manufacture its own anti-VEGF proteins without further treatment.',
      'It relies on a permanent, refillable surgical implant that provides continuous delivery of ranibizumab, extending the interval between treatments to 4 months.'
    ]
  },
  {
    id: 'q2',
    prompt:
      'Approximately what percentage of patients did NOT require supplemental intravitreal injections following placement of the PDS with ranibizumab?',
    options: ['~66%', '~75%', '~85%', '~95%']
  }
]

const activeQuestions = computed(() =>
  props.isLive ? liveSurveyQuestions : onDemandSurveyQuestions
)

const totalDots = computed(() => (props.isLive ? 3 : 2))

const isProfileStepComplete = computed(() =>
  Boolean(
    profileForm.value.profession &&
      profileForm.value.specialty &&
      profileForm.value.setting
  )
)

const surveyProgress = computed(() => {
  const questionCount = activeQuestions.value.length
  const total = questionCount + (needsProfileDetails.value ? 1 : 0)
  if (!total) return 0
  const answeredQuestions = activeQuestions.value.filter(
    (q) => surveyAnswers.value[q.id] !== undefined
  ).length
  const answered =
    answeredQuestions + (needsProfileDetails.value && isProfileStepComplete.value ? 1 : 0)
  return Math.round((answered / total) * 100)
})

const confirmedEmail = computed(() => email.value || 'l.sanchez@primeinc.org')

const isPasswordStrong = computed(() => {
  const val = password.value
  return val.length >= 8 && /[A-Z]/.test(val) && /[a-z]/.test(val) && /\d/.test(val)
})

const resetErrors = () => {
  emailError.value = ''
  passwordError.value = ''
  termsError.value = false
  recoverySent.value = false
  surveyError.value = ''
}

const openPasswordRecovery = () => {
  resetErrors()
  step.value = 'recovery'
}

const backToLogin = () => {
  resetErrors()
  mode.value = 'login'
  step.value = 'auth'
}

const handleRecoverySubmit = () => {
  emailError.value = ''
  recoverySent.value = false
  if (!email.value) {
    emailError.value = 'This field is required'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    emailError.value = 'Please enter a valid email address'
    return
  }
  recoverySent.value = true
}

const switchMode = (nextMode) => {
  mode.value = nextMode
  resetErrors()
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      step.value = props.initialStep
      mode.value = props.initialMode
      surveyAnswers.value = {}
      calendarNotice.value = ''
      shareNotice.value = ''
      syncMissingProfileState()
      resetErrors()
    }
  }
)

const selectAnswer = (questionId, optionIndex) => {
  surveyAnswers.value = { ...surveyAnswers.value, [questionId]: optionIndex }
  surveyError.value = ''
}

const handleAuthSubmit = () => {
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
    passwordError.value =
      'Password must be at least 8 characters with uppercase, lowercase, and a number'
    valid = false
  }

  if (mode.value === 'register' && !agreedToTerms.value) {
    termsError.value = true
    valid = false
  }

  if (!valid) return

  loginFull()
  emit('authenticated', { mode: mode.value, email: email.value })

  if (props.activity) {
    syncMissingProfileState()
    step.value = 'survey'
    return
  }

  emit('close')
}

const handleSurveySubmit = () => {
  if (needsProfileDetails.value && !isProfileStepComplete.value) {
    surveyError.value = 'Please select your Profession, Specialty, and Practice Setting.'
    return
  }

  const allAnswered = activeQuestions.value.every(
    (q) => surveyAnswers.value[q.id] !== undefined
  )
  if (!allAnswered) {
    surveyError.value = 'Please answer all survey questions to continue.'
    return
  }

  if (needsProfileDetails.value) {
    saveProfileDetailsSync(profileForm.value)
    needsProfileDetails.value = false
  }

  if (props.isLive) {
    step.value = 'confirmation'
  } else {
    emit('completed', { isLive: false })
    emit('close')
  }
}

const finishLiveRegistration = () => {
  emit('completed', { isLive: true })
  emit('close')
}
</script>
