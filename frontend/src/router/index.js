import { createRouter, createWebHashHistory } from 'vue-router'
import AccountList from '../views/AccountList.vue'
import OrderList from '../views/OrderList.vue'
import ReturnResult from '../views/ReturnResult.vue'
import ReturnHistory from '../views/ReturnHistory.vue'
import MyTemplates from '../views/MyTemplates.vue'

const routes = [
  {
    path: '/',
    redirect: '/account-list'
  },
  {
    path: '/account-list',
    name: 'AccountList',
    component: AccountList,
    meta: { title: '账号列表', version: 'v1.4.7' }
  },
  {
    path: '/order-list',
    name: 'OrderList',
    component: OrderList,
    meta: { title: '订单列表', version: 'v1.4.7' }
  },
  {
    path: '/return-result',
    name: 'ReturnResult',
    component: ReturnResult,
    meta: { title: '退货结果', version: 'v1.4.7' }
  },
  {
    path: '/return-history',
    name: 'ReturnHistory',
    component: ReturnHistory,
    meta: { title: '退货历史', version: 'v1.4.7' }
  },
  {
    path: '/my-templates',
    name: 'MyTemplates',
    component: MyTemplates,
    meta: { title: '我的模板', version: 'v1.4.7' }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
