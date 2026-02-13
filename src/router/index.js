import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/vehiculo',
    name: 'vehiculo',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: function () {
      return import(/* webpackChunkName: "vehiculo" */ '../views/VehiculoView.vue')
    }
  },
  {
    path: '/token',
    name: 'token',
    component: function () {
      return import(/* webpackChunkName: "token" */ '../views/TokenView.vue')
    }
  },
  {
    path: '/listar',
    name: 'listar',
    component: function () {
      return import(/* webpackChunkName: "listar" */ '../views/ListarView.vue')
    }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
