import { ref } from 'vue'

const STORAGE_KEY = 'supporterPreviewMode'

const isSupporterPreview = ref(
  typeof sessionStorage !== 'undefined' && sessionStorage.getItem(STORAGE_KEY) === 'true'
)

const setSupporterPreview = (enabled) => {
  isSupporterPreview.value = Boolean(enabled)
  if (typeof sessionStorage !== 'undefined') {
    if (isSupporterPreview.value) sessionStorage.setItem(STORAGE_KEY, 'true')
    else sessionStorage.removeItem(STORAGE_KEY)
  }
}

export function syncSupporterPreviewFromRoute(to) {
  const param = to.query.supporter_preview
  if (param === '1' || param === 'true') {
    setSupporterPreview(true)
  } else if (param === '0' || param === 'false') {
    setSupporterPreview(false)
  }
}

export function useSupporterPreview() {
  return {
    isSupporterPreview,
    setSupporterPreview
  }
}
