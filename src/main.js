import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './assets/styles/global.css'
import Login from './views/Login.vue'
import Dashboard from './views/Dashboard.vue'
import Documents from './views/Documents.vue'
import Upload from './views/Upload.vue'
import Approvals from './views/Approvals.vue'
import Academic from './views/Academic.vue'
import Users from './views/Users.vue'
import Profile from './views/Profile.vue'
import Assignments from './views/Assignments.vue'

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/login', component: Login },
  { path: '/dashboard', component: Dashboard },
  { path: '/documents', component: Documents },
  { path: '/upload', component: Upload },
  { path: '/approvals', component: Approvals },
  { path: '/academic', component: Academic },
  { path: '/users', component: Users },
  { path: '/profile', component: Profile },
  { path: '/assignments', component: Assignments },
  { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

createApp(App).use(router).mount('#app')
