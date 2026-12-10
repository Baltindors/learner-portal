<template>
  <div ref="menuRef" class="relative">
    <template v-if="isFullySignedIn">
      <button
        type="button"
        :class="buttonClass"
        :aria-expanded="open"
        aria-haspopup="menu"
        aria-label="Account menu"
        title="Account menu"
        @click="open = !open"
      >
        LS
      </button>

      <div
        v-if="open"
        role="menu"
        class="absolute right-0 mt-2 w-48 rounded-xl bg-white text-slate-700 shadow-xl border border-slate-200 py-1.5 z-50"
      >
        <router-link
          :to="{ name: 'learner-profile' }"
          role="menuitem"
          class="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#277FCB] transition-colors"
          @click="open = false"
        >
          <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          Profile
        </router-link>

        <button
          type="button"
          role="menuitem"
          class="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          @click="handleLogout"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Log out
        </button>
      </div>
    </template>

    <button
      v-else
      type="button"
      class="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#065184]"
      @click="loginModalOpen = true"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
      Log in
    </button>

    <RegistrationModal
      :open="loginModalOpen"
      initial-mode="login"
      @close="loginModalOpen = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useAuth } from '../../composables/useAuth'
import RegistrationModal from '../auth/RegistrationModal.vue'

defineProps({
  buttonClass: {
    type: String,
    default:
      'w-9 h-9 rounded-full bg-[#3b8cd6] text-white flex items-center justify-center font-bold text-xs hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#065184]'
  }
})

const { isFullySignedIn, logout } = useAuth()
const open = ref(false)
const loginModalOpen = ref(false)
const menuRef = ref(null)

const handleLogout = () => {
  logout()
  open.value = false
}

const onDocumentClick = (event) => {
  if (open.value && menuRef.value && !menuRef.value.contains(event.target)) {
    open.value = false
  }
}

const onKeydown = (event) => {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>
