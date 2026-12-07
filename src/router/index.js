import { createRouter, createWebHashHistory } from 'vue-router'
import Menu from '@/components/Menu.vue'
import TicTacToe from '@/components/TicTacToe.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'Menu',
      component: Menu
    },
    {
      path: '/TicTacToe/:type',
      name: 'TicTacToe',
      component: TicTacToe
    }
  ]
})
