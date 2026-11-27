import { createRouter, createWebHistory } from 'vue-router'
import SnackDetailView from '../views/SnackDetailView.vue'
import SnackListView from '../views/SnackListView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'snack-list', component: SnackListView },
    { path: '/:id', name: 'snack-detail', component: SnackDetailView },
  ],
})

export default router
