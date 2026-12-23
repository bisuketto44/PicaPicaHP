import Vue from 'vue';
import Router from 'vue-router'
import { pageTitle } from '../site'

Vue.use(Router)

// meta.title: ブラウザのタブと検索結果に出る名前 / meta.description: 検索結果に出る紹介文
// meta.store: 1=空港店, 2=市役所店
export const routes = [{
    path: '/',
    name: 'Home',
    meta: {
      description: '大阪府八尾市の社会福祉法人ゆるり福祉会が運営するカフェ＆ベーカリー Pica Pica。空港店と八尾市役所地下1階の市役所店のご案内、メニュー、就労継続支援B型のメンバー募集。',
    },
    component: () => import( /* webpackChunkName: "about" */ '../views/Home.vue')
  },
  {
    path: '/store1',
    name: 'Store1',
    meta: {
      title: '空港店 八尾市空港のカフェ＆ベーカリー',
      description: '八尾市空港にあるカフェ＆ベーカリー Pica Pica 空港店。焼きたてパン、モーニング、ランチをご用意しています。テラス席や小屋の客席、駐車場あり。住所・電話・アクセスのご案内。',
      store: 1,
    },
    component: () => import( /* webpackChunkName: "about" */ '../views/Store1.vue')
  },
  {
    path: '/store1_menu',
    name: 'Store1_Menu',
    meta: {
      title: '空港店のモーニング・ランチメニュー',
      description: 'Pica Pica 空港店のメニュー。モーニングは8:00～11:00、ランチは11:30～14:15。日替わりランチ、週替わりパスタやハンバーグ、自家製ドリア、パン、プリン、お子様ランチなど。',
      store: 1,
    },
    component: () => import( /* webpackChunkName: "about" */ '../views/Store1_Menu.vue')
  },
  {
    path: '/store2',
    name: 'Store2',
    meta: {
      title: '市役所店 八尾市役所地下1階のカフェ',
      description: '八尾市役所の地下1階にある cafe rest pica pica 市役所店。モーニング、ランチ、日替わり弁当、手作りスイーツをどうぞ。近鉄バス 八尾市役所前下車すぐ。住所・電話・アクセスのご案内。',
      store: 2,
    },
    component: () => import( /* webpackChunkName: "about" */ '../views/Store2.vue')
  },
  {
    path: '/store2_menu',
    name: 'Store2_Menu',
    meta: {
      title: '市役所店のモーニング・ランチ・カフェメニュー',
      description: 'cafe rest pica pica 市役所店のメニュー。モーニング9:00～11:30、ランチ11:30～15:00、カフェ9:00～16:30。お店で焼く無添加の食パン、週替わりランチ、日替わり弁当、手作りスイーツ。',
      store: 2,
    },
    component: () => import( /* webpackChunkName: "about" */ '../views/Store2_Menu.vue')
  },
  {
    path: '/store2_info',
    name: 'Store2_Info',
    meta: {
      title: '市役所店 店内のご案内（お子様連れ・雑貨・貸し切り）',
      description: '赤ちゃんベッドと子供椅子があり、お子様連れでもゆっくり過ごせる八尾市役所地下1階のカフェ。空港店の焼きたてパン、手作り雑貨、季節のフルーツの販売や、土・祝の貸し切りのご案内。',
      store: 2,
    },
    component: () => import( /* webpackChunkName: "about" */ '../views/Store2_StoreInfo.vue')
  },
  {
    path: '/recruit-1',
    name: 'Recruit1',
    meta: {
      title: '空港店 メンバー募集（八尾市の就労継続支援B型）',
      description: '八尾市の就労継続支援B型 Pica Pica 作業所のメンバー募集。喫茶、厨房、配食弁当、パン・クッキー作り、軽作業、陶芸など、いろいろなお仕事があります。お気軽にお問い合わせください。',
      store: 1,
    },
    component: () => import( /* webpackChunkName: "about" */ '../views/Recruit_1.vue')
  },
  {
    path: '/recruit-2',
    name: 'Recruit2',
    meta: {
      title: '市役所店 メンバー募集（八尾市の就労継続支援B型）',
      description: '八尾市役所地下1階のカフェ cafe rest pica pica 市役所店で一緒に働くメンバーさんを募集しています。カフェ業務の中から、一人ひとりにできる作業を探します。作業見学もお気軽に。',
      store: 2,
    },
    component: () => import( /* webpackChunkName: "about" */ '../views/Recruit_2.vue')
  },
]

const inBrowser = typeof location !== 'undefined'

// GitHub Pages では /PicaPicaHP/ の下、Netlify では一番上に置かれる
const base = inBrowser && location.hostname.endsWith('github.io') ? '/PicaPicaHP/' : '/'

// 以前のアドレス(/#/store1 など)で来た人を、新しいアドレス(/store1)に案内する
if (inBrowser && location.hash.startsWith('#/')) {
  history.replaceState(null, '', base + location.hash.slice(2))
} else if (inBrowser && location.pathname.endsWith('.html')) {
  // /store1.html と開かれたときも /store1 として表示する
  history.replaceState(null, '', location.pathname.replace(/(index)?\.html$/, ''))
}

const router = new Router({
  mode: 'history',
  base,
  routes,

  // 戻る/進むでは元の位置、それ以外はページの先頭を表示する
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { x: 0, y: 0 };
  },
})

router.afterEach((to) => {
  document.title = pageTitle(to.meta);
})

export default router
