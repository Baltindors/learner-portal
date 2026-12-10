import { watch } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { profileRoutes, withPrefix } from './profileRoutes'
import { useAuth } from '../composables/useAuth'
import { usePrismContext, syncPrismFromRoute } from '../composables/usePrismContext'
import { syncSupporterPreviewFromRoute } from '../composables/useSupporterPreview'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue')
    },
    {
      path: '/search',
      name: 'search',
      component: () => import('../views/SearchView.vue')
    },
    {
      path: '/activity/:id',
      name: 'activity',
      component: () => import('../views/ActivityView.vue')
    },
    {
      path: '/activity/:id/info',
      name: 'activity-frontmatter',
      component: () => import('../views/ActivityFrontmatter.vue')
    },
    {
      path: '/center/:name',
      name: 'center',
      component: () => import('../views/CenterView.vue') 
    },
    {
      path: '/your-center',
      name: 'your-center',
      component: () => import('../views/YourCenterView.vue')
    },
    ...withPrefix(profileRoutes),
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue')
    }
  ],
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  }
})

const { isFullySignedIn, setSoftLogin } = useAuth()
const { isPrism } = usePrismContext()

function loginRedirectFor(to) {
  const query = { redirect: to.fullPath }
  if (isPrism.value) query.context = 'prism'
  return { name: 'login', query, replace: true }
}

// Runs before async route components resolve, so a blocked profile view is never loaded or fetched.
router.beforeEach((to, from) => {
  syncPrismFromRoute(to, from)
  syncSupporterPreviewFromRoute(to)

  const { muid, ...query } = to.query
  if (muid !== undefined) {
    // MUID soft login only applies when entering via an activity frontmatter overview email link
    if (to.name === 'activity-frontmatter' && typeof muid === 'string' && muid) {
      setSoftLogin(muid)
    }
    return { path: to.path, query, hash: to.hash, replace: true }
  }

  if (to.matched.some(record => record.meta.requiresFullAuth) && !isFullySignedIn.value) {
    return loginRedirectFor(to)
  }
});

router.beforeEach((to, from, next) => {
  const isCustomHomepage = localStorage.getItem('isCustomHomepage') === 'true';
  if (to.path === '/' && isCustomHomepage) {
    next({ name: 'your-center' });
  } else {
    next();
  }
});

watch(isFullySignedIn, signedIn => {
  const current = router.currentRoute.value
  if (!signedIn && current.matched.some(record => record.meta.requiresFullAuth)) {
    router.replace(loginRedirectFor(current))
  }
})

export default router
