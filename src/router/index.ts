import { createRouter, createWebHistory } from 'vue-router'
import ReferencesView from '../views/ReferencesView.vue'
import SnackDetailView from '../views/SnackDetailView.vue'
import SnackListView from '../views/SnackListView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'snack-list', component: SnackListView },
    { path: '/references', name: 'references', component: ReferencesView },
    { path: '/:id', name: 'snack-detail', component: SnackDetailView },
  ],
})

export default router
