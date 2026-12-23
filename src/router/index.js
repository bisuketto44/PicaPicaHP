import Vue from 'vue';
import Router from 'vue-router'

Vue.use(Router)

// meta.title: ブラウザのタブに出る名前 / meta.store: 1=空港店, 2=市役所店
export const routes = [{
    path: '/',
    name: 'Home',
    component: () => import( /* webpackChunkName: "about" */ '../views/Home.vue')
  },
  {
    path: '/store1',
    name: 'Store1',
    meta: { title: '空港店', store: 1 },
    component: () => import( /* webpackChunkName: "about" */ '../views/Store1.vue')
  },
  {
    path: '/store1_menu',
    name: 'Store1_Menu',
    meta: { title: '空港店 メニュー', store: 1 },
    component: () => import( /* webpackChunkName: "about" */ '../views/Store1_Menu.vue')
  },
  {
    path: '/store2',
    name: 'Store2',
    meta: { title: '市役所店', store: 2 },
    component: () => import( /* webpackChunkName: "about" */ '../views/Store2.vue')
  },
  {
    path: '/store2_menu',
    name: 'Store2_Menu',
    meta: { title: '市役所店 メニュー', store: 2 },
    component: () => import( /* webpackChunkName: "about" */ '../views/Store2_Menu.vue')
  },
  {
    path: '/store2_info',
    name: 'Store2_Info',
    meta: { title: '市役所店 店内のご案内', store: 2 },
    component: () => import( /* webpackChunkName: "about" */ '../views/Store2_StoreInfo.vue')
  },
  {
    path: '/recruit-1',
    name: 'Recruit1',
    meta: { title: '空港店 メンバー募集', store: 1 },
    component: () => import( /* webpackChunkName: "about" */ '../views/Recruit_1.vue')
  },
  {
    path: '/recruit-2',
    name: 'Recruit2',
    meta: { title: '市役所店 メンバー募集', store: 2 },
    component: () => import( /* webpackChunkName: "about" */ '../views/Recruit_2.vue')
  },
]

const router = new Router({
  base: '/PicaPicaHP/',
  routes,

  // 戻る/進むでは元の位置、それ以外はページの先頭を表示する
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { x: 0, y: 0 };
  },
})

const siteTitle = '社会福祉法人ゆるり福祉会 cafe & bakery Pica Pica'

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | Pica Pica ゆるり福祉会` : siteTitle;
})

export default router
