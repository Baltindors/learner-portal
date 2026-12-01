export const MIGRATION_PREFIX = '/cme' // set to '' once the migration completes

export const profileRoutes = [
  {
    path: 'profile',
    name: 'learner-profile',
    component: () => import('../views/profile/LearnerProfileView.vue'),
    meta: { requiresFullAuth: true }
  },
  {
    path: 'login',
    name: 'login',
    component: () => import('../views/auth/LoginView.vue')
  }
]

export function withPrefix(routes, prefix = MIGRATION_PREFIX) {
  return routes.map(route => ({ ...route, path: `${prefix}/${route.path}` }))
}
