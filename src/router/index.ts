import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BasicsView from '../views/BasicsView.vue'
import FrontendView from '../views/FrontendView.vue'
import BackendView from '../views/BackendView.vue'
import MobileView from '../views/MobileView.vue'
import InfraView from '../views/InfraView.vue'
import AiView from '../views/AiView.vue'
import OpenCoursesView from '../views/OpenCoursesView.vue'
import SearchView from '../views/SearchView.vue'

const router = createRouter({
  history: createWebHashHistory('/learn-coding/'),
  routes: [
    { path: '/', component: HomeView },
    { path: '/basics', component: BasicsView },
    { path: '/frontend', component: FrontendView },
    { path: '/backend', component: BackendView },
    { path: '/mobile', component: MobileView },
    { path: '/infra', component: InfraView },
    { path: '/ai', component: AiView },
    { path: '/opencourses', component: OpenCoursesView },
    { path: '/search', component: SearchView },
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
