import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue'
import authRoute from '@/router/auth-route'

const routes = [
    {
      path: '/',
      component: Home
    },
    {
      path: '/login',
      component: () => import('@/views/Login.vue'),
      beforeEnter: authRoute.ifNotAuthenticated
    },
    {
      path: '/signup',
      component: () => import('@/views/Signup.vue'),
      beforeEnter: authRoute.ifNotAuthenticated
    },
    {
      path: '/novel',
      component: () => import('@/views/novel/NovelSearch.vue'),
      beforeEnter: authRoute.ifAuthenticated
    },
    {
      path: '/novel/:id',
      component: () => import('@/views/novel/NovelDetail.vue'),
      beforeEnter: authRoute.ifAuthenticated
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router;
