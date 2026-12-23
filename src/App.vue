<template>
  <div class="app">
    <header class="site-head">
      <router-link to="/" class="logo">
        <img
          alt="社会福祉法人ゆるり福祉会 Pica Pica 作業所"
          src="./assets/PicapicaLogo-removebg-preview.png"
          width="401"
          height="101"
        />
      </router-link>
      <nav aria-label="メインメニュー">
        <router-link to="/" exact>ゆるり福祉会</router-link>
        <router-link to="/store1" :class="{ on: $route.meta.store === 1 }"
          >空港店</router-link
        >
        <router-link to="/store2" :class="{ on: $route.meta.store === 2 }"
          >市役所店</router-link
        >
      </nav>
    </header>

    <main><router-view @hook:mounted="onPage"></router-view></main>

    <footer class="site-foot">
      <div class="inner">
        <div>
          <h2>社会福祉法人ゆるり福祉会</h2>
          <p>就労継続支援B型 Pica Pica 作業所</p>
        </div>
        <div>
          <h2>空港店</h2>
          <p>
            大阪府八尾市空港1-146-2<br />
            <a href="tel:0729977475">072-997-7475</a>
          </p>
          <sns-links :store="1" plain />
        </div>
        <div>
          <h2>市役所店</h2>
          <p>
            大阪府八尾市本町1丁目1番1号 八尾市役所地下1階<br />
            <a href="tel:0729999922">072-999-9922</a>
          </p>
          <sns-links :store="2" plain />
        </div>
      </div>
      <p class="copy">© 2022 社会福祉法人ゆるり福祉会 Pica Pica</p>
    </footer>
  </div>
</template>

<script>
import SnsLinks from "./components/SnsLinks.vue";
import { reveal } from "./motion";

export default {
  components: { SnsLinks },
  methods: {
    // ページを開くたびに「ふわっと表示」を準備する
    onPage() {
      this.$nextTick(() => reveal(this.$el));
    },
  },
};
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}

.site-head {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 10px max(20px, calc((100vw - 1120px) / 2));
  background: #fff;
}

.logo img {
  width: 230px;
  height: auto;
}

.site-head nav {
  display: flex;
  gap: 8px;
}

.site-head nav a {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  color: var(--ink);
  font-weight: 700;
  text-decoration: none;
}

.site-head nav a:hover {
  background: var(--yellow-pale);
}

.site-head nav a.router-link-exact-active,
.site-head nav a.on {
  background: var(--yellow);
}

.site-foot {
  padding: 44px var(--gutter) 24px;
  color: #fff;
  background: var(--blue);
}

.site-foot .inner {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
}

.site-foot h2 {
  margin: 0 0 6px;
  font-size: 18px;
}

.site-foot p {
  font-size: 15px;
}

.site-foot a {
  display: inline-block;
  padding: 6px 0;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
}

.site-foot >>> .sns-plain a {
  display: inline-block;
  padding: 6px 0;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
}

.site-foot .copy {
  margin: 32px 0 0;
  font-size: 14px;
  text-align: center;
}

@media (max-width: 820px) {
  .site-head {
    flex-direction: column;
    gap: 4px;
    padding: 8px 12px;
  }

  .logo img {
    width: 180px;
  }

  .site-head nav {
    width: 100%;
    max-width: 460px;
    gap: 4px;
  }

  .site-head nav a {
    flex: 1 1 auto;
    padding: 0 8px;
    font-size: 15px;
    white-space: nowrap;
  }

  .site-foot .inner {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
