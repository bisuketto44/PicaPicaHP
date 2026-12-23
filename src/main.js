import Vue from 'vue'
import App from './App.vue'
import router from './router'
import './styles/main.css'

Vue.config.productionTip = false

const app = new Vue({
  router,
  render: h => h(App)
})

// ページの中身が読み込めてから差し替える(書き出し済みのHTMLが一瞬消えるのを防ぐ)
router.onReady(() => app.$mount('#app'))
