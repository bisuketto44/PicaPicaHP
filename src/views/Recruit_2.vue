<template>
  <div>
    <page-hero
      title="メンバーさん募集"
      sub="市役所店"
      :images="[
        require('../assets/city_6.png'),
        require('../assets/city_member01.png'),
        require('../assets/city_5.png'),
      ]"
      alt="料理を運ぶ市役所店のスタッフ"
      :store="2"
    >
      <p class="hero-lead">
        障がいを持たれた方で家で過ごされている方。一歩外に出て、ゆるり福祉会 cafe
        rest pica pica 市役所店で一緒に働いてみませんか？
      </p>
      <div class="btns">
        <a class="btn" href="tel:0729999922">電話 072-999-9922</a>
      </div>
    </page-hero>
    <store-nav :store="2" />

    <section class="band">
      <div class="inner two-col">
        <div>
          <h2 data-en="Our work">作業風景</h2>
          <p>カフェ業務全般の中から個々にできる作業を探していきます。</p>
          <p>気軽に作業見学にお申し込みください。</p>
        </div>
        <div class="photos photos-2">
          <photo-card alt="料理を運ぶ様子" :src="require('../assets/city_member01.png')" />
          <photo-card alt="カトラリーを準備する様子" :src="require('../assets/city_member02.png')" />
        </div>
      </div>
    </section>

    <section class="band band-pale">
      <div class="inner">
        <h2 data-en="Join us">空港店でも募集しています</h2>
        <router-link class="btn" to="/recruit-1">空港店の募集情報</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import PageHero from "../components/PageHero.vue";
import StoreNav from "../components/StoreNav.vue";
import PhotoCard from "../components/PhotoCard.vue";

export default {
  components: { PageHero, StoreNav, PhotoCard },
};
</script>
