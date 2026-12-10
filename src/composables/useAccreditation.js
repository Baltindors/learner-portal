import { ref } from 'vue'

const STORAGE_KEY = 'protoAccredited'

const stored = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(STORAGE_KEY) : null
const isAccredited = ref(stored === null ? true : stored === 'true')

const setAccredited = (enabled) => {
  isAccredited.value = Boolean(enabled)
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem(STORAGE_KEY, String(isAccredited.value))
  }
}

export function useAccreditation() {
  return {
    isAccredited,
    setAccredited
  }
}
