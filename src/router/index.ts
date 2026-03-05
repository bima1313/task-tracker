import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/app',
      component: () => import('../layouts/MainLayouts.vue'),
      children: [
        {
          path: '/dashboard',
          name: 'dashboard',
          component: () => import('../views/DashboardView.vue'),
        },
        {
          path: '/projects',
          name: 'projects',
          component: () => import('../views/ProjectView.vue'),
          children: [
            {
              path: '/projects/project-detail',
              name: 'project-detail',
              component: () => import('../views/ProjectDetail.vue'),
            },
          ],
        },
        {
          path: '/tasks',
          name: 'tasks',
          component: () => import('../views/TaskView.vue'),
        },
      ],
    },
  ],
})

export default router
