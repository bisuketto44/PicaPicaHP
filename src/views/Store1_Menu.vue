<template>
  <div>
    <page-hero
      title="メニュー"
      sub="空港店"
      :images="[
        require('../assets/airport_02.png'),
        require('../assets/airport_09.png'),
        require('../assets/airport_12.jpg'),
      ]"
      alt="空港店のモーニングセット"
      :store="1"
    />
    <store-nav :store="1" />

    <section class="band">
      <div class="inner">
        <h2 data-en="Morning">モーニングサービス<small>8:00～11:00</small></h2>
        <div class="photos photos-3">
          <photo-card title="モーニングAセット" :src="require('../assets/airport_01.png')" />
          <photo-card title="モーニングBセット" :src="require('../assets/airport_02.png')" />
          <photo-card title="モーニングCセット" :src="require('../assets/airport_03.png')" />
          <photo-card title="ピザトーストセット" :src="require('../assets/airport_04.png')" />
          <photo-card title="サンドイッチセット" :src="require('../assets/airport_05.png')" />
        </div>
      </div>
    </section>

    <section class="band band-pale">
      <div class="inner">
        <h2 data-en="Lunch">ランチタイム<small>11:30～14:15</small></h2>
        <div class="photos">
          <photo-card title="日替わりランチ" :src="require('../assets/airport_06.png')" />
          <photo-card title="週替わりパスタランチ" :src="require('../assets/airport_07.png')" />
          <photo-card title="週替わりハンバーグランチ" :src="require('../assets/airport_08.png')" />
          <photo-card title="自家製ミートソースドリアランチ" :src="require('../assets/airport_09.png')" />
          <photo-card title="自家製カツカレーランチ" :src="require('../assets/airport_10.png')" />
          <photo-card title="週替わりオムライスランチ" :src="require('../assets/airport_11.png')" />
          <photo-card
            title="週替わりミニハンバーグとミニドリアのコンビネーションランチ"
            :src="require('../assets/airport_12.jpg')"
          />
          <photo-card
            title="週替わりミニパスタとミニドリアのコンビネーションランチ"
            :src="require('../assets/airport_13.png')"
          />
        </div>
      </div>
    </section>

    <section class="band">
      <div class="inner">
        <h2 data-en="Sweets &amp; more">その他</h2>
        <p class="lead">
          その他、焼き菓子やプリン、パン、お子様ランチ等もご用意しております。
        </p>
        <div class="photos photos-3">
          <photo-card title="プリン" :src="require('../assets/airport_14.png')" />
          <photo-card title="パン" :src="require('../assets/airport_15.png')" />
          <photo-card title="お子様ランチ" :src="require('../assets/airport_16.png')" />
        </div>
      </div>
    </section>

    <section class="band band-pale">
      <div class="inner">
        <h2 data-en="This week">今週のメニュー・定休日</h2>
        <p class="lead">
          今週のメニュー、定休日、お知らせなどの詳しい情報は、空港店のSNSをご参照ください。
        </p>
        <sns-links :store="1" />
      </div>
    </section>
  </div>
</template>

<script>
import PageHero from "../components/PageHero.vue";
import StoreNav from "../components/StoreNav.vue";
import PhotoCard from "../components/PhotoCard.vue";
import SnsLinks from "../components/SnsLinks.vue";

export default {
  components: { PageHero, StoreNav, PhotoCard, SnsLinks },
};
</script>
