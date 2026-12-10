<template>
  <div class="max-w-3xl mx-auto py-10 px-4 text-center">
    <h1
      :class="[
        'text-2xl sm:text-3xl font-extrabold uppercase tracking-tight mb-8',
        isPrism ? 'text-[#0b1f5e]' : 'text-slate-800'
      ]"
    >
      SORRY, WE COULDN'T FIND WHAT YOU ARE LOOKING FOR.
    </h1>

    <!-- 404 Illustration (uses actual QA artwork with SVG fallback) -->
    <div class="max-w-md mx-auto mb-8">
      <img
        v-if="!imageError"
        src="https://qa.primeinc.org/cme/_ipx/_/images/404error.webp"
        alt="404 Page Not Found"
        class="w-full h-auto mx-auto"
        @error="imageError = true"
      />
      <svg v-else viewBox="0 0 420 260" class="w-full h-auto" aria-hidden="true">
        <!-- Monitor Frame -->
        <rect x="85" y="16" width="250" height="176" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="4" />
        <!-- Monitor Screen -->
        <rect
          x="93"
          y="24"
          width="234"
          height="132"
          rx="4"
          :fill="isPrism ? '#0b1f5e' : '#065184'"
        />
        <!-- Top screen bar accents -->
        <circle cx="108" cy="36" r="3" fill="#ffffff" opacity="0.7" />
        <line x1="230" y1="36" x2="250" y2="36" stroke="#ffffff" stroke-width="2" opacity="0.5" />
        <line x1="258" y1="36" x2="278" y2="36" stroke="#ffffff" stroke-width="2" opacity="0.5" />
        <line x1="286" y1="36" x2="306" y2="36" stroke="#ffffff" stroke-width="2" opacity="0.5" />
        <line x1="93" y1="46" x2="327" y2="46" stroke="#ffffff" stroke-width="1" opacity="0.25" />

        <!-- 404 Text -->
        <text x="112" y="88" fill="#ffffff" font-size="30" font-weight="800" font-family="Inter, sans-serif">404</text>
        <text x="112" y="108" fill="#e2e8f0" font-size="13" font-weight="600" letter-spacing="0.06em" font-family="Inter, sans-serif">PAGE NOT FOUND</text>

        <!-- Red X Badge -->
        <circle cx="282" cy="112" r="24" fill="#dc2626" stroke="#ffffff" stroke-width="3" />
        <path d="M273 103l18 18M291 103l-18 18" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />

        <!-- Monitor Chin & Stand -->
        <circle cx="210" cy="174" r="5" fill="none" stroke="#1e293b" stroke-width="2.5" />
        <path d="M188 192l-10 38h64l-10-38z" fill="#e2e8f0" stroke="#1e293b" stroke-width="3" stroke-linejoin="round" />
        <rect x="156" y="230" width="108" height="8" rx="3" fill="#cbd5e1" stroke="#1e293b" stroke-width="3" />

        <!-- Small Floating Browser Card (Left) -->
        <rect x="34" y="138" width="104" height="72" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="3" />
        <rect
          x="36"
          y="140"
          width="100"
          height="16"
          rx="2"
          :fill="isPrism ? '#3b82f6' : '#0ea5e9'"
        />
        <circle cx="46" cy="148" r="2.2" fill="#ffffff" />
        <circle cx="54" cy="148" r="2.2" fill="#ffffff" />
        <circle cx="62" cy="148" r="2.2" fill="#ffffff" />
        <line x1="48" y1="168" x2="112" y2="168" stroke="#475569" stroke-width="2.5" stroke-linecap="round" />
        <line x1="48" y1="178" x2="96" y2="178" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" />
        <line x1="48" y1="188" x2="118" y2="188" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" />
        <line x1="48" y1="198" x2="84" y2="198" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" />

        <!-- Coffee Cup (Right) -->
        <path d="M312 178h48l-6 58h-36l-6-58z" fill="#ffffff" stroke="#1e293b" stroke-width="3" stroke-linejoin="round" />
        <rect x="308" y="168" width="56" height="10" rx="3" fill="#e2e8f0" stroke="#1e293b" stroke-width="3" />
        <rect x="315" y="196" width="42" height="22" fill="#f1f5f9" stroke="#1e293b" stroke-width="2" />

        <!-- Ground Line -->
        <line x1="16" y1="242" x2="404" y2="242" stroke="#1e293b" stroke-width="2.5" stroke-dasharray="10 6" stroke-linecap="round" />
      </svg>
    </div>

    <!-- Debug Info Card -->
    <div class="max-w-lg mx-auto rounded-lg border border-slate-200 bg-slate-50 p-4 text-left shadow-sm">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs font-bold text-slate-800">Debug Info</span>
        <button
          type="button"
          class="rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          @click="copyDebugInfo"
        >
          {{ copied ? 'Copied' : 'Copy Details' }}
        </button>
      </div>

      <p class="font-mono text-xs text-red-600 leading-relaxed mb-3">
        The activity could not be found or may no longer be available. It may have been deleted, the link is invalid, or you do not have permission to view it.
      </p>

      <div class="space-y-1 text-xs text-slate-600 font-mono">
        <div><strong class="font-sans font-semibold text-slate-800">Status Code:</strong> 404</div>
        <div><strong class="font-sans font-semibold text-slate-800">Route:</strong> {{ route.fullPath }}</div>
        <div><strong class="font-sans font-semibold text-slate-800">Context:</strong> {{ isPrism ? 'PRISM Lite' : 'Standard PRIME' }}</div>
        <div><strong class="font-sans font-semibold text-slate-800">Time:</strong> {{ timestamp }}</div>
      </div>
    </div>

    <div class="mt-8">
      <router-link
        v-if="!isPrism"
        to="/"
        class="inline-flex items-center justify-center rounded-lg bg-[#065184] hover:bg-[#043d63] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors"
      >
        Return to Home
      </router-link>
      <button
        v-else
        type="button"
        class="inline-flex items-center justify-center rounded-lg bg-[#0b1f5e] hover:bg-[#142c7a] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
        @click="router.back()"
      >
        Go Back
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePrismContext } from '../composables/usePrismContext'

const route = useRoute()
const router = useRouter()
const { isPrism } = usePrismContext()

const timestamp = new Date().toISOString()
const copied = ref(false)
const imageError = ref(false)

const copyDebugInfo = async () => {
  const details = [
    'Status Code: 404',
    `Route: ${route.fullPath}`,
    `Context: ${isPrism.value ? 'PRISM Lite' : 'Standard PRIME'}`,
    `Time: ${timestamp}`
  ].join('\n')

  try {
    await navigator.clipboard.writeText(details)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = true
  }
}
</script>
