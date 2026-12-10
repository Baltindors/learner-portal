<template>
  <div class="min-h-[60vh]">
    <RegistrationModal
      :open="true"
      initial-mode="login"
      :subtitle="subtitle"
      @close="handleClose"
      @authenticated="handleAuthenticated"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '../../composables/useAuth'
import { getSafeRedirect } from '../../utils/safeRedirect'
import RegistrationModal from '../../components/auth/RegistrationModal.vue'

const route = useRoute()
const router = useRouter()
const { isFullySignedIn, isSoftSignedIn } = useAuth()

const target = computed(() => getSafeRedirect(router, route.query.redirect))

const subtitle = computed(() =>
  isSoftSignedIn.value
    ? 'We recognized you from your email link, but your Learner Profile contains personal and credential information. Please sign in to continue.'
    : 'Please sign in or create an account to access your Learner Profile and credit-claiming information.'
)

if (isFullySignedIn.value) {
  router.replace(target.value)
}

const handleAuthenticated = () => {
  router.replace(target.value)
}

const handleClose = () => {
  router.push({ name: 'home' })
}
</script>
